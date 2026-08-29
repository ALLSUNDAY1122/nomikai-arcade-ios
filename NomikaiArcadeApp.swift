import SwiftUI
import UIKit
import WebKit
import GoogleMobileAds
import UserMessagingPlatform

final class AppDelegate: NSObject, UIApplicationDelegate {
    private let privacyConsent = PrivacyConsentCoordinator()
    private lazy var sponsorAds = SponsorAdOverlayController(
        onPrivacyOptions: { [weak self] in
            self?.presentPrivacyOptionsIfPossible()
        },
        isPrivacyOptionsRequired: {
            ConsentInformation.shared.privacyOptionsRequirementStatus == .required
        }
    )

    private var didRequestConsentThisLaunch = false
    private var didStartAds = false
    private var consentBootstrapWorkItem: DispatchWorkItem?

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
    ) -> Bool {
        // App content must be allowed to boot independently from ad/consent SDKs.
        true
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        if didStartAds {
            sponsorAds.start()
            return
        }
        scheduleConsentBootstrap()
    }

    func applicationWillResignActive(_ application: UIApplication) {
        consentBootstrapWorkItem?.cancel()
        consentBootstrapWorkItem = nil
        sponsorAds.pause()
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        .portrait
    }

    private func scheduleConsentBootstrap(after delay: TimeInterval = 1.5) {
        guard !didRequestConsentThisLaunch, consentBootstrapWorkItem == nil else { return }

        let work = DispatchWorkItem { [weak self] in
            guard let self else { return }
            self.consentBootstrapWorkItem = nil

            guard UIApplication.shared.applicationState == .active else { return }
            guard let presenter = self.activePresenter() else {
                self.scheduleConsentBootstrap(after: 0.5)
                return
            }

            self.didRequestConsentThisLaunch = true
            self.privacyConsent.gatherConsentAndStartIfAllowed(from: presenter) { [weak self] in
                guard let self, !self.didStartAds else { return }
                self.didStartAds = true
                MobileAds.shared.start()
                self.sponsorAds.start()
            }
        }

        consentBootstrapWorkItem = work
        DispatchQueue.main.asyncAfter(deadline: .now() + delay, execute: work)
    }

    private func presentPrivacyOptionsIfPossible() {
        guard let presenter = activePresenter() else { return }
        privacyConsent.presentPrivacyOptions(from: presenter)
    }

    private func activePresenter() -> UIViewController? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let window = scenes.flatMap(\.windows).first { $0.isKeyWindow }
            ?? scenes.flatMap(\.windows).first
        guard let root = window?.rootViewController else { return nil }
        return topPresenter(from: root)
    }

    private func topPresenter(from controller: UIViewController) -> UIViewController {
        if let presented = controller.presentedViewController {
            return topPresenter(from: presented)
        }
        if let navigation = controller as? UINavigationController,
           let visible = navigation.visibleViewController {
            return topPresenter(from: visible)
        }
        if let tab = controller as? UITabBarController,
           let selected = tab.selectedViewController {
            return topPresenter(from: selected)
        }
        return controller
    }
}

@main
struct NomikaiArcadeApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) private var appDelegate

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}

private final class PrivacyConsentCoordinator {
    private var completionFired = false

    func gatherConsentAndStartIfAllowed(
        from presenter: UIViewController,
        onReady: @escaping () -> Void
    ) {
        completionFired = false
        let parameters = RequestParameters()

        ConsentInformation.shared.requestConsentInfoUpdate(with: parameters) { [weak self, weak presenter] requestError in
            DispatchQueue.main.async {
                guard let self else { return }

                if let requestError {
                    print("Nomidokoro UMP consent info update failed: \(requestError.localizedDescription)")
                    self.finishIfAdsAllowed(onReady)
                    return
                }

                guard let presenter else {
                    print("Nomidokoro UMP skipped: presenter disappeared before consent form")
                    self.finishIfAdsAllowed(onReady)
                    return
                }

                ConsentForm.loadAndPresentIfRequired(from: presenter) { [weak self] formError in
                    DispatchQueue.main.async {
                        if let formError {
                            print("Nomidokoro UMP consent form failed: \(formError.localizedDescription)")
                        }
                        self?.finishIfAdsAllowed(onReady)
                    }
                }
            }
        }
    }

    func presentPrivacyOptions(from presenter: UIViewController) {
        ConsentForm.presentPrivacyOptionsForm(from: presenter) { error in
            if let error {
                print("Nomidokoro privacy options failed: \(error.localizedDescription)")
            }
        }
    }

    private func finishIfAdsAllowed(_ onReady: @escaping () -> Void) {
        guard !completionFired, ConsentInformation.shared.canRequestAds else { return }
        completionFired = true
        onReady()
    }
}

private final class SponsorAdOverlayController: NSObject, NativeAdLoaderDelegate, NativeAdDelegate {
    private static let testNativeAdUnitID = "ca-app-pub-3940256099942544/3986624511"
    private let adHeight: CGFloat = 132
    private let onPrivacyOptions: () -> Void
    private let isPrivacyOptionsRequired: () -> Bool

    private weak var webView: WKWebView?
    private var overlay: UIView?
    private var privacyButton: UIButton?
    private var nativeAdView: NativeAdView?
    private var adLoader: AdLoader?
    private var timer: Timer?
    private var loadedAd: NativeAd?
    private var isHome = false

    init(onPrivacyOptions: @escaping () -> Void, isPrivacyOptionsRequired: @escaping () -> Bool) {
        self.onPrivacyOptions = onPrivacyOptions
        self.isPrivacyOptionsRequired = isPrivacyOptionsRequired
        super.init()
    }

    func start() {
        guard timer == nil else { return }
        attachWhenReady()
        timer = Timer.scheduledTimer(withTimeInterval: 0.7, repeats: true) { [weak self] _ in
            self?.refreshHomeState()
        }
    }

    func pause() {
        timer?.invalidate()
        timer = nil
    }

    private func attachWhenReady() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { [weak self] in
            guard let self else { return }
            guard let root = self.activeRootViewController(),
                  let foundWebView = self.findWebView(in: root.view) else {
                self.attachWhenReady()
                return
            }

            self.webView = foundWebView
            self.installOverlayIfNeeded(on: root.view)
            self.loadAdIfNeeded(rootViewController: root)
            self.refreshHomeState()
        }
    }

    private func loadAdIfNeeded(rootViewController: UIViewController) {
        guard ConsentInformation.shared.canRequestAds,
              loadedAd == nil,
              adLoader == nil else { return }

        let loader = AdLoader(
            adUnitID: Self.testNativeAdUnitID,
            rootViewController: rootViewController,
            adTypes: [.native],
            options: nil
        )
        loader.delegate = self
        adLoader = loader
        loader.load(Request())
    }

    func adLoader(_ adLoader: AdLoader, didReceive nativeAd: NativeAd) {
        nativeAd.delegate = self
        loadedAd = nativeAd
        self.adLoader = nil
        populate(nativeAd)
        applyVisibility()
    }

    func adLoader(_ adLoader: AdLoader, didFailToReceiveAdWithError error: Error) {
        print("Nomidokoro native ad load failed: \(error.localizedDescription)")
        self.adLoader = nil
    }

    private func installOverlayIfNeeded(on host: UIView) {
        guard overlay == nil else { return }

        let card = UIView()
        card.translatesAutoresizingMaskIntoConstraints = false
        card.backgroundColor = UIColor(red: 36/255, green: 31/255, blue: 56/255, alpha: 0.98)
        card.layer.cornerRadius = 16
        card.layer.borderWidth = 1
        card.layer.borderColor = UIColor(red: 74/255, green: 61/255, blue: 91/255, alpha: 1).cgColor
        card.layer.shadowColor = UIColor.black.cgColor
        card.layer.shadowOpacity = 0.24
        card.layer.shadowRadius = 10
        card.layer.shadowOffset = CGSize(width: 0, height: -2)
        card.isHidden = true

        host.addSubview(card)
        NSLayoutConstraint.activate([
            card.leadingAnchor.constraint(equalTo: host.leadingAnchor, constant: 14),
            card.trailingAnchor.constraint(equalTo: host.trailingAnchor, constant: -14),
            card.bottomAnchor.constraint(equalTo: host.safeAreaLayoutGuide.bottomAnchor, constant: -8),
            card.heightAnchor.constraint(equalToConstant: adHeight)
        ])

        let eyebrow = UILabel()
        eyebrow.translatesAutoresizingMaskIntoConstraints = false
        eyebrow.text = "今夜のおすすめ  ・  PR"
        eyebrow.font = .systemFont(ofSize: 10, weight: .bold)
        eyebrow.textColor = UIColor(red: 242/255, green: 179/255, blue: 61/255, alpha: 1)
        card.addSubview(eyebrow)

        let privacy = UIButton(type: .system)
        privacy.translatesAutoresizingMaskIntoConstraints = false
        privacy.setTitle("広告・プライバシー", for: .normal)
        privacy.titleLabel?.font = .systemFont(ofSize: 9, weight: .semibold)
        privacy.setTitleColor(UIColor(red: 180/255, green: 172/255, blue: 202/255, alpha: 1), for: .normal)
        privacy.addTarget(self, action: #selector(openPrivacyOptions), for: .touchUpInside)
        privacy.isHidden = true
        card.addSubview(privacy)

        NSLayoutConstraint.activate([
            eyebrow.leadingAnchor.constraint(equalTo: card.leadingAnchor, constant: 14),
            eyebrow.topAnchor.constraint(equalTo: card.topAnchor, constant: 8),
            privacy.trailingAnchor.constraint(equalTo: card.trailingAnchor, constant: -12),
            privacy.centerYAnchor.constraint(equalTo: eyebrow.centerYAnchor)
        ])

        let adView = NativeAdView()
        adView.translatesAutoresizingMaskIntoConstraints = false
        adView.backgroundColor = .clear
        card.addSubview(adView)
        NSLayoutConstraint.activate([
            adView.leadingAnchor.constraint(equalTo: card.leadingAnchor, constant: 10),
            adView.trailingAnchor.constraint(equalTo: card.trailingAnchor, constant: -10),
            adView.topAnchor.constraint(equalTo: eyebrow.bottomAnchor, constant: 3),
            adView.bottomAnchor.constraint(equalTo: card.bottomAnchor, constant: -8)
        ])

        let icon = UIImageView()
        icon.translatesAutoresizingMaskIntoConstraints = false
        icon.contentMode = .scaleAspectFill
        icon.clipsToBounds = true
        icon.layer.cornerRadius = 10
        icon.backgroundColor = UIColor(red: 46/255, green: 40/255, blue: 72/255, alpha: 1)

        let headline = UILabel()
        headline.translatesAutoresizingMaskIntoConstraints = false
        headline.font = .systemFont(ofSize: 14, weight: .bold)
        headline.textColor = UIColor(red: 247/255, green: 241/255, blue: 227/255, alpha: 1)
        headline.numberOfLines = 2

        let advertiser = UILabel()
        advertiser.translatesAutoresizingMaskIntoConstraints = false
        advertiser.font = .systemFont(ofSize: 10, weight: .medium)
        advertiser.textColor = UIColor(red: 155/255, green: 147/255, blue: 184/255, alpha: 1)
        advertiser.numberOfLines = 1

        let body = UILabel()
        body.translatesAutoresizingMaskIntoConstraints = false
        body.font = .systemFont(ofSize: 10, weight: .regular)
        body.textColor = UIColor(red: 205/255, green: 198/255, blue: 219/255, alpha: 1)
        body.numberOfLines = 1

        let cta = UIButton(type: .system)
        cta.translatesAutoresizingMaskIntoConstraints = false
        cta.titleLabel?.font = .systemFont(ofSize: 11, weight: .bold)
        cta.setTitleColor(UIColor(red: 58/255, green: 44/255, blue: 8/255, alpha: 1), for: .normal)
        cta.backgroundColor = UIColor(red: 242/255, green: 179/255, blue: 61/255, alpha: 1)
        cta.layer.cornerRadius = 9
        cta.isUserInteractionEnabled = false

        [icon, headline, advertiser, body, cta].forEach(adView.addSubview)

        NSLayoutConstraint.activate([
            icon.leadingAnchor.constraint(equalTo: adView.leadingAnchor),
            icon.centerYAnchor.constraint(equalTo: adView.centerYAnchor),
            icon.widthAnchor.constraint(equalToConstant: 54),
            icon.heightAnchor.constraint(equalToConstant: 54),

            cta.trailingAnchor.constraint(equalTo: adView.trailingAnchor),
            cta.centerYAnchor.constraint(equalTo: adView.centerYAnchor),
            cta.widthAnchor.constraint(greaterThanOrEqualToConstant: 66),
            cta.heightAnchor.constraint(equalToConstant: 34),

            headline.leadingAnchor.constraint(equalTo: icon.trailingAnchor, constant: 10),
            headline.trailingAnchor.constraint(equalTo: cta.leadingAnchor, constant: -8),
            headline.topAnchor.constraint(equalTo: adView.topAnchor, constant: 2),

            advertiser.leadingAnchor.constraint(equalTo: headline.leadingAnchor),
            advertiser.trailingAnchor.constraint(equalTo: headline.trailingAnchor),
            advertiser.topAnchor.constraint(equalTo: headline.bottomAnchor, constant: 2),

            body.leadingAnchor.constraint(equalTo: headline.leadingAnchor),
            body.trailingAnchor.constraint(equalTo: headline.trailingAnchor),
            body.topAnchor.constraint(equalTo: advertiser.bottomAnchor, constant: 2)
        ])

        adView.iconView = icon
        adView.headlineView = headline
        adView.advertiserView = advertiser
        adView.bodyView = body
        adView.callToActionView = cta

        overlay = card
        privacyButton = privacy
        nativeAdView = adView
    }

    @objc private func openPrivacyOptions() {
        onPrivacyOptions()
    }

    private func populate(_ ad: NativeAd) {
        guard let adView = nativeAdView else { return }
        (adView.headlineView as? UILabel)?.text = ad.headline
        (adView.bodyView as? UILabel)?.text = ad.body
        adView.bodyView?.isHidden = ad.body == nil
        (adView.advertiserView as? UILabel)?.text = ad.advertiser ?? "スポンサー"
        (adView.iconView as? UIImageView)?.image = ad.icon?.image
        adView.iconView?.isHidden = ad.icon == nil
        (adView.callToActionView as? UIButton)?.setTitle(ad.callToAction ?? "見る", for: .normal)
        adView.callToActionView?.isHidden = ad.callToAction == nil
        adView.nativeAd = ad
    }

    private func refreshHomeState() {
        guard let webView else {
            attachWhenReady()
            return
        }

        webView.evaluateJavaScript("Boolean(document.querySelector('.site-title'))") { [weak self] value, _ in
            guard let self else { return }
            self.isHome = (value as? Bool) ?? false
            self.applyVisibility()
        }
    }

    private func applyVisibility() {
        guard let overlay, let webView else { return }
        let shouldShow = isHome && loadedAd != nil
        overlay.isHidden = !shouldShow
        privacyButton?.isHidden = !isPrivacyOptionsRequired()

        var contentInset = webView.scrollView.contentInset
        contentInset.bottom = shouldShow ? adHeight + 18 : 0
        webView.scrollView.contentInset = contentInset
        webView.scrollView.scrollIndicatorInsets = contentInset
    }

    private func activeRootViewController() -> UIViewController? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let window = scenes.flatMap(\.windows).first { $0.isKeyWindow }
            ?? scenes.flatMap(\.windows).first
        return window?.rootViewController
    }

    private func findWebView(in view: UIView) -> WKWebView? {
        if let web = view as? WKWebView { return web }
        for child in view.subviews {
            if let found = findWebView(in: child) { return found }
        }
        return nil
    }

    func nativeAdDidRecordImpression(_ nativeAd: NativeAd) {
        print("Nomidokoro sponsor ad impression")
    }

    func nativeAdDidRecordClick(_ nativeAd: NativeAd) {
        print("Nomidokoro sponsor ad click")
    }
}
