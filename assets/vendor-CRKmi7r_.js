(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))f(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const t of s.addedNodes)t.tagName==="LINK"&&t.rel==="modulepreload"&&f(t)}).observe(document,{childList:!0,subtree:!0});function h(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function f(n){if(n.ep)return;n.ep=!0;const s=h(n);fetch(n.href,s)}})();const T="modulepreload",B=function(p){return"/game/trang-trai-hang-soc/"+p},P={},N=function(l,h,f){let n=Promise.resolve();if(h&&h.length>0){let t=function(r){return Promise.all(r.map(a=>Promise.resolve(a).then(e=>({status:"fulfilled",value:e}),e=>({status:"rejected",reason:e}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),i=o?.nonce||o?.getAttribute("nonce");n=t(h.map(r=>{if(r=B(r),r in P)return;P[r]=!0;const a=r.endsWith(".css"),e=a?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${r}"]${e}`))return;const c=document.createElement("link");if(c.rel=a?"stylesheet":T,a||(c.as="script"),c.crossOrigin="",c.href=r,i&&c.setAttribute("nonce",i),document.head.appendChild(c),a)return new Promise((m,y)=>{c.addEventListener("load",m),c.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${r}`)))})}))}function s(t){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=t,window.dispatchEvent(o),!o.defaultPrevented)throw t}return n.then(t=>{for(const o of t||[])o.status==="rejected"&&s(o.reason);return l().catch(s)})};(async()=>{if("switch"in HTMLInputElement.prototype)return;const p=matchMedia("(prefers-contrast: more)");let l=p.matches;p.addEventListener("change",t=>{l=t.matches});const h=Promise.resolve(`label:has(input[switch]),
input[switch] {
  animation: none;
}

/* Base styles for the polyfilled switch */
input.switch {
  /* Default fallback color */
  --switch-accent: #2196f3;
  --switch-background: rgba(192, 192, 192, 1);
  --switch-thumb: white;
  appearance: none;
  height: 1em;
  width: 2em;
  border-radius: 1em;
  box-shadow: inset -1em 0px 0px 0px var(--switch-background);
  background-color: var(--switch-thumb);
  border: 1px solid var(--switch-background);
  font-size: inherit;
  position: relative;
  top: 0.2em;
  touch-action: none;
}

input.switch:is(:hover, :active, :focus) {
  transition:
    box-shadow 0.2s,
    border 0.2s,
    opacity 0.2s;
}

[dir='rtl'] input.switch {
  transform: rotate(180deg);
}

.vertical-rl,
.vertical-lr {
  transform: rotate(90deg);
}

.sideways-rl {
  transform: rotate(90deg);
  right: 1.6em;
}

label:has(.sideways-rl) {
  margin-block-end: 0.8em;
}

.sideways-lr {
  transform: rotate(-90deg);
  left: 1.4em;
  margin-inline-start: 0.8em;
}

label:has(.sideways-lr) {
  margin-block-start: -1.2em;
}

input.switch:checked {
  box-shadow: inset 1em 0px 0px 0px var(--switch-accent);
  border: 1px solid var(--switch-accent);
}

input.switch[disabled] {
  opacity: 0.5;
}

@media (prefers-contrast: more) {
  input.switch {
    border: 1px solid ButtonText;
  }

  /* Shared styles for the indicator */
  input.switch::after {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50%;
    height: 100%;
    top: 0;
    font-size: 0.5em;
    font-family: Arial, sans-serif;
    line-height: 1;
  }

  /* Default (OFF) state: unchecked and not visually-on, OR visually-off */
  input.switch:not(:checked):not(.visually-on)::after,
  input.switch.visually-off::after {
    content: '◯';
    position: absolute;
    left: 50%;
  }

  /* Checked (ON) state: checked and not visually-off, OR visually-on */
  input.switch:checked:not(.visually-off),
  input.switch.visually-on {
    border-color: ButtonText;
  }

  input.switch:checked:not(.visually-off)::after,
  input.switch.visually-on::after {
    content: '❙';
    position: absolute;
    left: 0;
    color: contrast-color(var(--switch-accent));
  }
}

@media (forced-colors: active) {
  input.switch {
    forced-color-adjust: none;
    --switch-accent: Canvas;
    --switch-background: Canvas;
    --switch-thumb: ButtonText;
    border-color: ButtonText;
  }

  input.switch:checked {
    box-shadow: inset 1em 0px 0px 0px var(--switch-accent);
    border-color: ButtonText;
  }
}
`).then(t=>new CSSStyleSheet().replace(t));function f(t){if(t.classList.contains("switch"))return;t.classList.add("switch"),t.setAttribute("role","switch");const o=getComputedStyle(t),{"accent-color":i,"writing-mode":r}=o;r&&t.classList.add(r),i&&i!=="auto"&&t.style.setProperty("--switch-accent",i),t.addEventListener("pointerdown",a=>{if(t.disabled)return;const e=t;e.setPointerCapture(a.pointerId);const c=a.clientX,m=a.clientY,y=e.checked,x=getComputedStyle(e),L=parseFloat(x.fontSize),C=x.direction==="rtl",O=e.classList.contains("vertical-rl")||e.classList.contains("vertical-lr")||e.classList.contains("sideways-rl"),M=e.classList.contains("sideways-lr");let S=y?1:0,g=!1;const E=d=>{if(!e.hasPointerCapture(d.pointerId))return;if(!g)if(Math.abs(d.clientX-c)>5||Math.abs(d.clientY-m)>5)g=!0,e.style.transition="none";else return;d.preventDefault();let u=0;O?u=d.clientY-m:M?u=-(d.clientY-m):(u=d.clientX-c,C&&(u=-u));const b=u/L;let w=(y?1:0)+b;w=Math.max(0,Math.min(1,w)),S=w;const k=(2*w-1)*L;w>.5?(e.classList.add("visually-on"),e.classList.remove("visually-off"),e.style.boxShadow=`inset ${k}px 0px 0px 0px var(--switch-accent)`,e.style.border=`1px solid ${l?"ButtonText":"var(--switch-accent)"}`):(e.classList.add("visually-off"),e.classList.remove("visually-on"),e.style.boxShadow=`inset ${k}px 0px 0px 0px var(--switch-background)`,e.style.border=`1px solid ${l?"ButtonText":"var(--switch-background)"}`)},v=d=>{if(e.releasePointerCapture(d.pointerId),e.removeEventListener("pointermove",E),e.removeEventListener("pointerup",v),e.removeEventListener("pointercancel",v),e.style.transition="",e.style.boxShadow="",e.style.border="",e.classList.remove("visually-on"),e.classList.remove("visually-off"),g){const u=S>.5;u!==y&&(e.checked=u,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))),e.addEventListener("click",b=>{b.preventDefault(),b.stopPropagation()},{once:!0,capture:!0})}};e.addEventListener("pointermove",E),e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v)})}async function n(){document.querySelectorAll('input[type="checkbox"][switch]').forEach(f);const o=await h;document.adoptedStyleSheets.includes(o)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,o])}const s=new MutationObserver(t=>{t.forEach(o=>{o.type==="childList"&&o.addedNodes.forEach(i=>{i.nodeType===1&&(i.matches&&i.matches('input[type="checkbox"][switch]')&&f(i),(i.querySelectorAll?i.querySelectorAll('input[type="checkbox"][switch]'):[]).forEach(f))})})});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{n(),s.observe(document.body,{childList:!0,subtree:!0})}):(n(),s.observe(document.body,{childList:!0,subtree:!0}))})();const _=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{N as _,_ as i};
