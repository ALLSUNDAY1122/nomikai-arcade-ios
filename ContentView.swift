import Foundation
import SwiftUI
import UIKit
import WebKit

struct ContentView: View {
    @State private var loadError: String?
    @State private var reloadID = UUID()
    @State private var showingInvite = false

    var body: some View {
        ZStack {
            Color(red: 23 / 255, green: 20 / 255, blue: 35 / 255)
                .ignoresSafeArea()

            NomikaiWebView(onInvite: { showingInvite = true }) { message in
                loadError = message
            }
            .id(reloadID)
            .ignoresSafeArea(.container, edges: .horizontal)

            if let loadError {
                errorView(message: loadError)
            }
        }
        .preferredColorScheme(.dark)
        .statusBarHidden(true)
        .sheet(isPresented: $showingInvite) {
            InviteSheet()
        }
    }

    private func errorView(message: String) -> some View {
        VStack(spacing: 16) {
            Text("読み込みに失敗しました")
                .font(.headline)

            Text(message)
                .font(.footnote)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)

            Button("もう一度試す") {
                loadError = nil
                reloadID = UUID()
            }
            .buttonStyle(.borderedProminent)
        }
        .padding(24)
        .frame(maxWidth: 340)
        .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 20))
        .padding()
    }
}

private struct InviteSheet: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> UIActivityViewController {
        let message = "スマホ1台で2〜4人対戦！呑み処アーケードで遊ぼう。"
        let link = URL(string: "https://apps.apple.com/jp/app/id6794847479")!
        return UIActivityViewController(activityItems: [message, link], applicationActivities: nil)
    }

    func updateUIViewController(_ controller: UIActivityViewController, context: Context) {}
}

private struct NomikaiWebView: UIViewRepresentable {
    let onInvite: () -> Void
    let onError: (String) -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(onInvite: onInvite, onError: onError)
    }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .default()
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = []

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.backgroundColor = .clear
        webView.scrollView.bounces = false
        webView.scrollView.alwaysBounceVertical = false
        webView.allowsBackForwardNavigationGestures = false

        #if DEBUG
        if #available(iOS 16.4, *) {
            webView.isInspectable = true
        }
        #endif

        do {
            let installed = try WebContentInstaller.installBundledHTML()
            webView.loadFileURL(
                installed.htmlURL,
                allowingReadAccessTo: installed.readAccessURL
            )
        } catch {
            DispatchQueue.main.async {
                onError(error.localizedDescription)
            }
        }

        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        private let onInvite: () -> Void
        private let onError: (String) -> Void

        init(onInvite: @escaping () -> Void, onError: @escaping (String) -> Void) {
            self.onInvite = onInvite
            self.onError = onError
        }

        func webView(
            _ webView: WKWebView,
            decidePolicyFor navigationAction: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.cancel)
                return
            }

            let scheme = url.scheme?.lowercased()
            let isMainFrame = navigationAction.targetFrame?.isMainFrame ?? true

            if scheme == "nomikai" {
                decisionHandler(.cancel)
                if url.absoluteString == "nomikai://invite",
                   navigationAction.navigationType == .linkActivated,
                   navigationAction.sourceFrame.isMainFrame,
                   navigationAction.targetFrame?.isMainFrame == true,
                   webView.url?.isFileURL == true {
                    onInvite()
                }
                return
            }

            if url.isFileURL || scheme == "about" || scheme == "data" || scheme == "blob" {
                decisionHandler(.allow)
                return
            }

            if isMainFrame,
               let scheme,
               ["http", "https", "mailto", "tel"].contains(scheme) {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }

            decisionHandler(.allow)
        }

        func webView(
            _ webView: WKWebView,
            createWebViewWith configuration: WKWebViewConfiguration,
            for navigationAction: WKNavigationAction,
            windowFeatures: WKWindowFeatures
        ) -> WKWebView? {
            if let url = navigationAction.request.url {
                UIApplication.shared.open(url)
            }
            return nil
        }

        func webView(
            _ webView: WKWebView,
            didFail navigation: WKNavigation?,
            withError error: Error
        ) {
            report(error)
        }

        func webView(
            _ webView: WKWebView,
            didFailProvisionalNavigation navigation: WKNavigation?,
            withError error: Error
        ) {
            report(error)
        }

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.reload()
        }

        private func report(_ error: Error) {
            let nsError = error as NSError
            guard !(nsError.domain == NSURLErrorDomain &&
                    nsError.code == NSURLErrorCancelled) else {
                return
            }

            DispatchQueue.main.async {
                self.onError(nsError.localizedDescription)
            }
        }
    }
}

private enum WebContentInstaller {
    struct InstalledContent {
        let htmlURL: URL
        let readAccessURL: URL
    }

    enum InstallError: LocalizedError {
        case bundledHTMLMissing
        case bundledFontMissing(String)

        var errorDescription: String? {
            switch self {
            case .bundledHTMLMissing:
                return "nomikai-arcade.html がアプリに含まれていません。Target Membership と Copy Bundle Resources を確認してください。"
            case .bundledFontMissing(let filename):
                return "\(filename) がアプリに含まれていません。Copy Bundle Resources を確認してください。"
            }
        }
    }

    private static let bundledFonts = [
        "RocknRollOne-Regular.ttf",
        "ZenMaruGothic-Medium.ttf",
        "ZenMaruGothic-Bold.ttf",
        "ZenMaruGothic-Black.ttf"
    ]

    static func installBundledHTML() throws -> InstalledContent {
        guard let bundledURL = Bundle.main.url(
            forResource: "nomikai-arcade",
            withExtension: "html"
        ) else {
            throw InstallError.bundledHTMLMissing
        }

        let fileManager = FileManager.default
        let applicationSupport = try fileManager.url(
            for: .applicationSupportDirectory,
            in: .userDomainMask,
            appropriateFor: nil,
            create: true
        )
        let webContentDirectory = applicationSupport
            .appendingPathComponent("NomikaiArcade", isDirectory: true)
            .appendingPathComponent("WebContent", isDirectory: true)

        try fileManager.createDirectory(
            at: webContentDirectory,
            withIntermediateDirectories: true
        )

        let installedURL = webContentDirectory
            .appendingPathComponent("nomikai-arcade.html", isDirectory: false)
        let bundledData = try Data(contentsOf: bundledURL)
        let installedData = try? Data(contentsOf: installedURL)

        if installedData != bundledData {
            try bundledData.write(to: installedURL, options: .atomic)
            try? fileManager.setAttributes(
                [.protectionKey: FileProtectionType.completeUntilFirstUserAuthentication],
                ofItemAtPath: installedURL.path
            )
        }

        for filename in bundledFonts {
            let name = (filename as NSString).deletingPathExtension
            let fileExtension = (filename as NSString).pathExtension

            guard let bundledFontURL = Bundle.main.url(
                forResource: name,
                withExtension: fileExtension
            ) ?? Bundle.main.url(
                forResource: name,
                withExtension: fileExtension,
                subdirectory: "Fonts"
            ) else {
                throw InstallError.bundledFontMissing(filename)
            }

            let installedFontURL = webContentDirectory
                .appendingPathComponent(filename, isDirectory: false)
            let bundledFontData = try Data(contentsOf: bundledFontURL)
            let installedFontData = try? Data(contentsOf: installedFontURL)

            if installedFontData != bundledFontData {
                try bundledFontData.write(to: installedFontURL, options: .atomic)
                try? fileManager.setAttributes(
                    [.protectionKey: FileProtectionType.completeUntilFirstUserAuthentication],
                    ofItemAtPath: installedFontURL.path
                )
            }
        }

        return InstalledContent(
            htmlURL: installedURL,
            readAccessURL: webContentDirectory
        )
    }
}

#Preview {
    ContentView()
}
