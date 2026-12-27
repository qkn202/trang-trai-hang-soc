import Cocoa
import WebKit
// Mở game bằng WebKit (nhân của Safari và iPhone) trong cửa sổ ẩn, gặt lúa bằng chuột, in lỗi.
let a = CommandLine.arguments, url = URL(string: a[1])!, out = a[2], W = Double(a[3])!, H = Double(a[4])!
class D: NSObject, WKScriptMessageHandler, WKNavigationDelegate { func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) { print("  [trang]", m.body) } 
  func webViewWebContentProcessDidTerminate(_ w: WKWebView) { print("  TIẾN TRÌNH TRANG BỊ TẮT") } }
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let d = D(), cfg = WKWebViewConfiguration(), uc = cfg.userContentController; uc.add(d, name: "log")
uc.addUserScript(WKUserScript(source: """
addEventListener('error', e => webkit.messageHandlers.log.postMessage('LỖI ' + (e.message || (e.target && (e.target.src || e.target.href))) + ' ' + (e.filename||'') + ':' + (e.lineno||'')), true);
const Q=[],MC=new MessageChannel();let TL=0;MC.port1.onmessage=()=>{const n=performance.now();if(n-TL<14){MC.port2.postMessage(0);return}TL=n;for(const f of Q.splice(0))f(n)};window.requestAnimationFrame=f=>{Q.push(f);MC.port2.postMessage(0);return 1};
addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#boot{transition:none!important}#boot.gone{display:none!important}#hud,#canh,#canh::before,#canh::after{transition:none!important}';document.head.append(s)});
addEventListener('unhandledrejection', e => webkit.messageHandlers.log.postMessage('LỖI HỨA ' + (e.reason && (e.reason.stack || e.reason.message) || e.reason)));
addEventListener('securitypolicyviolation', e => webkit.messageHandlers.log.postMessage('CHẶN ' + e.violatedDirective + ' ' + e.blockedURI));
for (const k of ['error','warn']) { const o = console[k]; console[k] = (...x) => { webkit.messageHandlers.log.postMessage(k + ' ' + x.map(String).join(' ').slice(0,400)); o(...x); }; }
""", injectionTime: .atDocumentStart, forMainFrameOnly: false))
let win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: W, height: H), styleMask: [.borderless], backing: .buffered, defer: false)
let w = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H), configuration: cfg); w.navigationDelegate = d
if #available(macOS 13.3, *) { w.isInspectable = true }
win.contentView = w; win.alphaValue = 0.02; win.ignoresMouseEvents = true; win.orderFrontRegardless(); w.load(URLRequest(url: url))
func wait(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func js(_ s: String) -> Any? { var r: Any?; var done = false; w.evaluateJavaScript(s) { v, e in r = v ?? (e.map { "LỖI JS \($0.localizedDescription)" }); done = true }; while !done { wait(0.02) }; return r }
func ev(_ t: NSEvent.EventType, _ x: Double, _ y: Double) { let e = NSEvent.mouseEvent(with: t, location: NSPoint(x: x, y: H - y), modifierFlags: [], timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: win.windowNumber, context: nil, eventNumber: 0, clickCount: 1, pressure: 1)!
  switch t { case .leftMouseDown: w.mouseDown(with: e); case .leftMouseUp: w.mouseUp(with: e); default: w.mouseDragged(with: e) }; wait(0.016) }
wait(a.count > 5 ? Double(a[5])! : 6)
print("  UA", js("navigator.userAgent") ?? "")
let canh = js("window.trai ? String(trai.dang) + ' ' + (document.querySelector('#loi')?.innerText ?? '') : ''"); print("  cảnh mở đầu:", canh ?? "")
_ = js("document.querySelector('#qua')?.click()"); wait(2.6)
if let s = js("window.trai ? JSON.stringify([innerWidth, innerHeight, trai.S.t, trai.field.plots.slice(0,trai.S.plots.length).map((p,i)=>[trai.S.plots[i].g, [[-1,-.8],[1,-.4],[-1,.1],[1,.5],[-1,.95]].map(([a,b])=>trai.toScreen(p.x+a,.15,p.z+b))])]) : (document.querySelector('#boot p') ? 'chưa vào được game' : 'game nằm trong khung, xem ảnh')") as? String {
  if let o = try? JSONSerialization.jsonObject(with: s.data(using: .utf8)!) as? [Any] { print("  khung", o[0], o[1], "giờ", o[2])
    for p in o[3] as! [[Any]] where (p[0] as! NSNumber).doubleValue >= 1 { let P = p[1] as! [[NSNumber]]; ev(.leftMouseDown, P[0][0].doubleValue, P[0][1].doubleValue)
      for i in 1..<P.count { for k in 1...6 { let f = Double(k) / 6, x0 = P[i-1][0].doubleValue, y0 = P[i-1][1].doubleValue; ev(.leftMouseDragged, x0 + (P[i][0].doubleValue - x0) * f, y0 + (P[i][1].doubleValue - y0) * f) } }
      ev(.leftMouseUp, P[4][0].doubleValue, P[4][1].doubleValue); wait(0.3) }
    wait(0.6); print("  sau khi gặt [lúa, luống gặt, giờ, bước vẽ]:", js("JSON.stringify([trai.S.bag.lua, trai.S.stats.harvests, trai.S.t, trai.info().frame])") ?? "") 
  } else { print("  ", s) } }
var fin = false; w.takeSnapshot(with: nil) { im, e in if let im, let t = im.tiffRepresentation, let b = NSBitmapImageRep(data: t), let j = b.representation(using: .jpeg, properties: [.compressionFactor: 0.8]) { try? j.write(to: URL(fileURLWithPath: out)) } else { print("  chụp hỏng", e as Any) }; fin = true }
while !fin { wait(0.05) }