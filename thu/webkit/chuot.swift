import Cocoa
import WebKit
// chuot <url> <ảnh> <rộng> <cao> <kichban.js> <thuong|matnha>: chơi một trò bằng chuột thật của WebKit, tám lượt.
// matnha: cứ hai lượt thì một lượt nhấc chuột mà hệ thống còn báo nút đang giữ, như lúc bấm nhanh trên máy bận. Khi đó WebKit đổi pointerup, rồi cả pointerdown kế tiếp, thành pointermove.
var giu = 0
extension NSEvent { @objc class func nutGia() -> Int { return giu } }
method_exchangeImplementations(class_getClassMethod(NSEvent.self, #selector(getter: NSEvent.pressedMouseButtons))!, class_getClassMethod(NSEvent.self, #selector(NSEvent.nutGia))!)
let a = CommandLine.arguments, W = Double(a[3])!, H = Double(a[4])!, kb = try! String(contentsOfFile: a[5], encoding: .utf8), kieu = a[6]
class D: NSObject, WKScriptMessageHandler { func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) { print("  [trang]", m.body) } }
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let d = D(), cfg = WKWebViewConfiguration(), uc = cfg.userContentController; uc.add(d, name: "log")
uc.addUserScript(WKUserScript(source: """
addEventListener('error', e => webkit.messageHandlers.log.postMessage('LỖI ' + (e.message || (e.target && (e.target.src || e.target.href))) + ' ' + (e.filename||'') + ':' + (e.lineno||'')), true);
addEventListener('unhandledrejection', e => webkit.messageHandlers.log.postMessage('LỖI HỨA ' + (e.reason && (e.reason.stack || e.reason.message) || e.reason)));
const Q=[],MC=new MessageChannel();let TL=0;MC.port1.onmessage=()=>{const n=performance.now();if(n-TL<14){MC.port2.postMessage(0);return}TL=n;for(const f of Q.splice(0))f(n)};window.requestAnimationFrame=f=>{Q.push(f);MC.port2.postMessage(0);return Q.length};
window.NK=[];for(const t of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','mousedown','mouseup','click'])addEventListener(t,e=>NK.push(t.replace('pointer','p.').replace('mouse','m.')+(t==='pointermove'?e.buttons:'')+(e.isTrusted?'':'*')),true);
""", injectionTime: .atDocumentStart, forMainFrameOnly: false))
uc.addUserScript(WKUserScript(source: kb, injectionTime: .atDocumentStart, forMainFrameOnly: false))
let win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: W, height: H), styleMask: [.borderless], backing: .buffered, defer: false)
let w = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H), configuration: cfg)
win.contentView = w; win.alphaValue = 0.02; win.ignoresMouseEvents = true; win.orderFrontRegardless(); w.load(URLRequest(url: URL(string: a[1])!))
func wait(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func js(_ s: String) -> Any? { var r: Any?; var done = false; w.evaluateJavaScript(s) { v, e in r = v ?? (e.map { "LỖI JS \($0)" }); done = true }; while !done { wait(0.01) }; return r }
func ev(_ t: NSEvent.EventType, _ x: Double, _ y: Double, _ nut: Int) { giu = nut; let e = NSEvent.mouseEvent(with: t, location: NSPoint(x: x, y: H - y), modifierFlags: [], timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: win.windowNumber, context: nil, eventNumber: 0, clickCount: 1, pressure: 1)!
  switch t { case .leftMouseDown: w.mouseDown(with: e); case .leftMouseUp: w.mouseUp(with: e); default: w.mouseDragged(with: e) }; wait(0.03) }
var cho0 = 0; while cho0 < 80, (js("(() => { try { return document.readyState === 'complete' && window.__thu && String(__thu.mo()) !== 'false' ? 1 : 0; } catch { return 0; } })()") as? NSNumber)?.intValue != 1 { wait(0.25); cho0 += 1 }; wait(1.2)
// mỗi bước: { viec: [[x,y],...] } (một điểm: chạm, nhiều điểm: kéo), rồi kiem() trả về số tiến triển
print("  mở:", js("String(__thu.mo())") ?? ""); wait(0.6)
var an = 0, tong = 0
for i in 0..<8 {
  guard let V = js("JSON.stringify(__thu.viec(\(i)) ?? null)") as? String, let O = try? JSONSerialization.jsonObject(with: V.data(using: .utf8)!, options: .fragmentsAllowed) as? [[NSNumber]], !O.isEmpty else { print("  hết việc ở bước", i); break }
  let truoc = js("NK.length=0; String(__thu.dem())") as? String ?? "", P = O.map { ($0[0].doubleValue, $0[1].doubleValue) }
  let mat = kieu != "thuong" && i % 2 == 0
  ev(.leftMouseDown, P[0].0, P[0].1, 1); var c = P[0]
  for p in P.dropFirst() { for k in 1...5 { let f = Double(k) / 5; ev(.leftMouseDragged, c.0 + (p.0 - c.0) * f, c.1 + (p.1 - c.1) * f, 1) }; c = p }
  ev(.leftMouseUp, c.0, c.1, mat ? 1 : 0); wait(P.count > 1 ? 0.5 : 0.35); if let n = js("__thu.cho ?? 0") as? NSNumber { wait(n.doubleValue) }
  let sau = js("String(__thu.dem())") as? String ?? ""; tong += 1; if sau != truoc { an += 1 }
  print("   ", i, mat ? "mất " : "đủ  ", sau != truoc ? "ăn      " : "KHÔNG ĂN", truoc, "→", sau, "|", js("NK.join(' ').replace(/(p\\.move\\d ?)+/g, m => 'mv' + [...new Set(m.match(/\\d/g))].join('') + ' ')") ?? "")
}
print("  ăn \(an)/\(tong)")
var fin = false; w.takeSnapshot(with: nil) { im, e in if let im, let t = im.tiffRepresentation, let b = NSBitmapImageRep(data: t), let j = b.representation(using: .jpeg, properties: [.compressionFactor: 0.8]) { try? j.write(to: URL(fileURLWithPath: a[2])) }; fin = true }
while !fin { wait(0.05) }
