import Cocoa
import WebKit
// Đo trong WebKit: thời gian nạp, số khung hình mỗi giây, thời gian mỗi bước. do <url> <js đo> <giây chờ tối đa>
let a = CommandLine.arguments
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let cfg = WKWebViewConfiguration(), win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 390, height: 760), styleMask: [.borderless], backing: .buffered, defer: false)
let w = WKWebView(frame: NSRect(x: 0, y: 0, width: 390, height: 760), configuration: cfg)
win.contentView = w; win.alphaValue = 0.02; win.ignoresMouseEvents = true; win.orderFrontRegardless(); let t0 = Date(); w.load(URLRequest(url: URL(string: a[1])!))
func wait(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func js(_ s: String) -> Any? { var r: Any?; var done = false; w.evaluateJavaScript(s) { v, e in r = v ?? (e.map { "LỖI JS \($0)" }); done = true }; while !done { wait(0.02) }; return r }
while (js("!!window.trai") as? Bool) != true && Date().timeIntervalSince(t0) < 25 { wait(0.1) }
print("vào game sau", String(format: "%.1f", Date().timeIntervalSince(t0)), "giây")
_ = js("window.n0 = 0; (function f(){ window.n0++; requestAnimationFrame(f); })(); 1"); let t1 = Date(), f0 = js("trai.info().frame") as? Int ?? 0; wait(4)
print("rAF mỗi giây", js("window.n0") as? Int ?? 0, "/", Date().timeIntervalSince(t1), "khung game", (js("trai.info().frame") as? Int ?? 0) - f0, "ẩn?", js("document.visibilityState + ' ' + devicePixelRatio") ?? "")
print(js(a[2]) ?? "")
