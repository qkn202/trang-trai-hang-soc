var De=Object.defineProperty;var Fe=(i,e,o)=>e in i?De(i,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):i[e]=o;var n=(i,e,o)=>Fe(i,typeof e!="symbol"?e+"":e,o);import{Z as Be,g as ye}from"./game-data-Bnc17ToB.js";import{M as ne,d as Ie,e as We,f as le,h as ke,W as Ve,i as Ne,T as ie,j as ce,G as ue,k as j,P as J,l as pe,m as Ge,n as He,u as Xe,o as he,p as Oe,r as ze,a as Ye,q as Ke,s as Qe,v as fe,w as qe,x as Ze,L as $e}from"./engine-OEBJLGp1.js";import{g as je,b as Je,s as et,w as te,E as ge,T as re,a as me}from"./sim-foundation-B1w4gPmX.js";import{i as tt,m as ot,n as at,s as it,k as xe,O as rt,l as st,f as nt,h as lt}from"./sim-core-BASFwZR_.js";import"./hpvn-platform-DuFGijCi.js";import"./sim-world-Di6tw7qb.js";import"./sim-data-d9EqnRoF.js";const ct={low:{tier:"low",maxGrassInstances:800,maxPointLights:4,bloomEnabled:!1,dprCap:1.35},medium:{tier:"medium",maxGrassInstances:2500,maxPointLights:8,bloomEnabled:!0,dprCap:1.75},high:{tier:"high",maxGrassInstances:6e3,maxPointLights:16,bloomEnabled:!0,dprCap:2}};class ut{constructor(e){n(this,"preference","webgl");n(this,"canvas");n(this,"gl");n(this,"supportsHalfFloatHdr");n(this,"contextLost",!1);n(this,"handleLost");n(this,"handleRestored");this.canvas=e.canvas;const o=e.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1});if(!o)throw new Error("[PixiGpuDevice] Thiết bị không hỗ trợ WebGL2.");this.gl=o;const a=o.getExtension("EXT_color_buffer_float"),s=o.getExtension("OES_texture_float_linear");this.supportsHalfFloatHdr=!!(a&&s),this.handleLost=c=>{c.preventDefault(),this.contextLost=!0,e.onContextLost?.()},this.handleRestored=()=>{this.contextLost=!1,e.onContextRestored?.()},this.canvas.addEventListener("webglcontextlost",this.handleLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleRestored,!1)}resetSharedGlState(){this.gl.bindVertexArray(null)}destroy(){this.canvas.removeEventListener("webglcontextlost",this.handleLost,!1),this.canvas.removeEventListener("webglcontextrestored",this.handleRestored,!1)}}const be=/greenhouse|glass|conservatory|ice|crystal|fountain|pond|lake|boat|lantern|candle|lamp|brazier|goblet|candelabra|mirror|jar|elixir|potion|cauldron|honeydukes|clock|star_arch|patronus|snitch/,ht=/bakery|burrow_house|broomsticks|windmill|waterwheel|bridge|shed|shop|emporium|marquee|castle|arch|bell|coop|apiary|loom|oven|hearth|floo|owl_post|hut/,ft=/crop_plot_|farmland_plot|env_tree|env_bush|env_flower|env_mossy|snowy_pines|env_pine|pasture|pumpkin_gnomes|flower_garden|grass|hay|compost/;function de(i,e){return e===2?be.test(i)?.84:.66:ft.test(i)?.08:be.test(i)?.76:i.startsWith("beast_")||i.startsWith("villager_")||i.startsWith("staff_")||i.startsWith("guest_")?.18:ht.test(i)||e===1?.42:.14}function dt(i,e,o,a,s){const c=Math.max(0,o*a),r=new Uint8ClampedArray(c*4),t=Math.max(0,Math.min(255,Math.round(s*255)));for(let f=0;f<c;f++){const d=f*4;r[d]=i?i[d]??128:128,r[d+1]=i?i[d+1]??128:128,r[d+2]=e?e[d+1]??t:t,r[d+3]=e?e[d]??0:0}return r}function Ae(){const i=typeof import.meta<"u"&&"/game/trang-trai-hang-soc/";return i&&i!=="/"?i.endsWith("/")?i:`${i}/`:"/game/trang-trai-hang-soc/"}const vt=48,mt=4;class pt{constructor(e){n(this,"manifestLoaded",!1);n(this,"manifestLoading",!1);n(this,"maxCachedEntries");n(this,"maxConcurrentLoads");n(this,"evictedCount",0);n(this,"manifestEntries",new Map);n(this,"loaded",new Map);n(this,"pendingLoads",new Set);n(this,"loadQueue",[]);n(this,"queuedSet",new Set);n(this,"deferredKeys",new Set);n(this,"onMaterialReady",null);this.maxCachedEntries=Math.max(1,Math.floor(e?.maxCachedEntries??vt)),this.maxConcurrentLoads=Math.max(1,Math.floor(e?.maxConcurrentLoads??mt))}setCacheLimits(e){e.maxCachedEntries!==void 0&&(this.maxCachedEntries=Math.max(1,Math.floor(e.maxCachedEntries)),this.evictOverflow()),e.maxConcurrentLoads!==void 0&&(this.maxConcurrentLoads=Math.max(1,Math.floor(e.maxConcurrentLoads)),this.drainLoadQueue())}registerManifest(e){if(this.manifestEntries.clear(),this.manifestLoaded=!0,!e||e.version!==1||!e.entries){this.deferredKeys.clear();return}for(const[o,a]of Object.entries(e.entries))a&&(a.normal||a.mask)&&this.manifestEntries.set(o,a);if(this.deferredKeys.size>0){const o=Array.from(this.deferredKeys);this.deferredKeys.clear();for(const a of o)this.manifestEntries.has(a)&&this.requestLoad(a)}}async preloadManifest(){if(!(this.manifestLoaded||this.manifestLoading||typeof fetch>"u")){this.manifestLoading=!0;try{const e=`${Ae()}materials/materials-manifest.json`,o=await fetch(e,{cache:"default"});if(!o.ok){this.manifestLoaded=!0;return}const a=await o.json();this.registerManifest(a)}catch{this.manifestLoaded=!0}finally{this.manifestLoading=!1}}}hasAuthoredEntry(e){return this.manifestEntries.has(e)}getLoaded(e){const o=this.loaded.get(e);if(o)return this.loaded.delete(e),this.loaded.set(e,o),o}putLoaded(e){this.loaded.has(e.key)&&this.loaded.delete(e.key),this.loaded.set(e.key,e),this.evictOverflow()}releaseCached(e){return this.loaded.delete(e)}clearCache(){this.loaded.clear(),this.loadQueue.length=0,this.queuedSet.clear(),this.deferredKeys.clear()}evictOverflow(){for(;this.loaded.size>this.maxCachedEntries;){const e=this.loaded.keys().next().value;if(e===void 0)break;this.loaded.delete(e),this.evictedCount+=1}}requestLoad(e){if(!this.manifestLoaded){this.deferredKeys.add(e);return}if(this.manifestEntries.get(e)){if(this.loaded.has(e)){this.getLoaded(e);return}this.pendingLoads.has(e)||this.queuedSet.has(e)||typeof Image>"u"||(this.queuedSet.add(e),this.loadQueue.push(e),this.drainLoadQueue())}}drainLoadQueue(){if(typeof Image>"u")return;const e=`${Ae()}materials/`;for(;this.pendingLoads.size<this.maxConcurrentLoads&&this.loadQueue.length>0;){const o=this.loadQueue.shift();this.queuedSet.delete(o);const a=this.manifestEntries.get(o);if(!a||this.loaded.has(o)||this.pendingLoads.has(o))continue;this.pendingLoads.add(o);const s=c=>new Promise(r=>{if(!c){r(null);return}const t=new Image;t.decoding="async",t.onload=()=>r(t),t.onerror=()=>r(null),t.src=`${e}${c}`});Promise.all([s(a.normal),s(a.mask)]).then(([c,r])=>{this.pendingLoads.delete(o),(c||r)&&(this.putLoaded({key:o,normalImg:c,maskImg:r,authoredRes:a.authoredRes??Math.max(c?.naturalWidth??0,r?.naturalWidth??0)}),this.onMaterialReady?.(o)),this.drainLoadQueue()})}}getEntryCount(){return this.manifestEntries.size}getCachedCount(){return this.loaded.size}getMaxCachedEntries(){return this.maxCachedEntries}getQueuedCount(){return this.loadQueue.length}getInFlightCount(){return this.pendingLoads.size}getEvictedCount(){return this.evictedCount}}const gt=new Uint8Array([171,75,84,88,32,50,48,187,13,10,26,10]);function xt(i){if(!i)return{preferredFamily:"rgba8-fallback",astc4x4Srgb:null,bc7Srgb:null,etc2Rgba8Srgb:null,s3tcDxt5Srgb:null};const e=i.getExtension("WEBGL_compressed_texture_astc"),o=i.getExtension("EXT_texture_compression_bptc"),a=i.getExtension("WEBGL_compressed_texture_etc"),s=i.getExtension("WEBGL_compressed_texture_s3tc_srgb"),c=e?e.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:null,r=o?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:null,t=a?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:null,f=s?s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT:null;return{preferredFamily:c?"astc":r?"bc7":t?"etc2":f?"s3tc":"rgba8-fallback",astc4x4Srgb:c,bc7Srgb:r,etc2Rgba8Srgb:t,s3tcDxt5Srgb:f}}function Ee(i){if(i.byteLength<80)return null;const e=new Uint8Array(i,0,12);for(let l=0;l<12;l++)if(e[l]!==gt[l])return null;const o=new DataView(i),a=o.getUint32(12,!0),s=o.getUint32(20,!0),c=o.getUint32(24,!0),r=Math.max(1,o.getUint32(32,!0)),t=Math.max(1,o.getUint32(40,!0)),f=o.getUint32(44,!0);if(i.byteLength<104)return null;const d=Number(o.getBigUint64(80,!0)),m=Number(o.getBigUint64(88,!0));return d+m>i.byteLength?null:{vkFormat:a,pixelWidth:s,pixelHeight:c,layerCount:r,levelCount:t,supercompressionScheme:f,level0ByteOffset:d,level0ByteLength:m}}function bt(i){const e=Ee(i);if(!e)return[];const o=new DataView(i),a=[],s=Math.min(e.levelCount,12);for(let c=0;c<s;c++){const r=80+c*24;if(r+24>i.byteLength)break;const t=Number(o.getBigUint64(r,!0)),f=Number(o.getBigUint64(r+8,!0)),d=Number(o.getBigUint64(r+16,!0));if(f<=0||t+f>i.byteLength)break;a.push({level:c,byteOffset:t,byteLength:f,uncompressedByteLength:d,width:Math.max(1,e.pixelWidth>>c),height:Math.max(1,e.pixelHeight>>c)})}return a}function At(i,e){const o=i?.ktx2Layers;return o?e.astc4x4Srgb&&o.astc&&o.astc.length>=i.layers?{family:"astc",internalFormat:e.astc4x4Srgb,urls:o.astc}:e.bc7Srgb&&o.bc7&&o.bc7.length>=i.layers?{family:"bc7",internalFormat:e.bc7Srgb,urls:o.bc7}:e.etc2Rgba8Srgb&&o.etc2&&o.etc2.length>=i.layers?{family:"etc2",internalFormat:e.etc2Rgba8Srgb,urls:o.etc2}:null:null}function St(i,e,o,a,s){const c=Ee(s);if(!c||c.supercompressionScheme!==0)return!1;const r=bt(s);if(r.length===0)return!1;i.bindTexture(i.TEXTURE_2D_ARRAY,e);for(let t=0;t<r.length;t++){const f=r[t],d=new Uint8Array(s,f.byteOffset,f.byteLength);i.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,f.level,0,0,o,f.width,f.height,1,a,d)}return!0}function Tt(i,e,o,a){let s=0;const c=(t,f,d,m)=>{if(s<a.length){const l=a[s];l.kind=t,l.firstInstance=f,l.instanceCount=d,l.skeletalSlotIndex=m}else a.push({kind:t,firstInstance:f,instanceCount:d,skeletalSlotIndex:m});s++};if(i<=0)return 0;if(o<=0)return c("instanced_range",0,i,-1),s;let r=0;for(let t=0;t<o;t++){const f=e[t];f<r||f>=i||(f>r&&c("instanced_range",r,f-r,-1),c("skeletal_slot",f,1,t),r=f+1)}return r<i&&c("instanced_range",r,i-r,-1),s}const wt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aLocal; // x in [-0.5..0.5], y in [0..1] (0 = feet, 1 = crown)

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform vec4 uPoseRect;    // (wx, wy, signedDrawW, drawH)
uniform vec4 uBoneParams;  // (timeSec, walkPhase, isWalking, spriteId)
uniform vec4 uPoseExtra;   // (greetOrEmoteWave, tendingLean, phaseSeed, rainHuddle)

out vec2 vLocalUv;
out float vSpriteId;
out float vShade;

void main() {
  float h = aLocal.y; // 0 feet -> 1 head
  float t = uBoneParams.x;
  float phase = uBoneParams.y;
  float walking = uBoneParams.z;
  float greetWave = uPoseExtra.x;
  float tendingLean = uPoseExtra.y;
  float pSeed = uPoseExtra.z;
  float rainHuddle = uPoseExtra.w;

  // 5-Zone Anatomical 2.5D Rig (8x10 grid): L/R Alternating Feet, Hip Bob, Counter Arms, Torso Breath, Greet/Cheer/Wave & Rain Huddle Fallback
  float idleMask = 1.0 - walking;
  float upperWeight = smoothstep(0.35, 0.72, h);
  float breath = sin(t * 2.4 + pSeed) * (0.4 + 0.75 * idleMask);
  float chestIdleWave = sin(t * 2.4 + pSeed) * 1.15 * idleMask * upperWeight;
  float hipBob = abs(sin(phase)) * 2.4 * walking * smoothstep(0.05, 0.35, h);
  float greetHop = abs(sin(t * 8.5)) * 4.8 * greetWave * smoothstep(0.05, 0.35, h);
  float rainBounce = sin(t * 4.5 + pSeed) * 0.85 * rainHuddle * smoothstep(0.08, 0.40, h);

  // Zone 1 & 2: Left vs Right foot alternating stride + vertical lift
  float legWeight = 1.0 - smoothstep(0.08, 0.30, h);
  float sideSign = clamp(aLocal.x * 6.0, -1.0, 1.0);
  float legSwing = sin(phase) * sideSign;
  float footLiftY = max(0.0, legSwing) * 3.2 * walking * legWeight;
  float footStrideX = legSwing * 2.6 * walking * legWeight;

  // Zone 3: Outer arms & cloak sleeves counter-swinging opposite legs + cheerful greet/wave
  float armMask =
    smoothstep(0.24, 0.38, h) *
    (1.0 - smoothstep(0.64, 0.76, h)) *
    smoothstep(0.12, 0.28, abs(aLocal.x));
  float headArmMask = max(armMask, smoothstep(0.55, 0.90, h));
  float armSwingX = -sin(phase) * sideSign * 3.0 * walking * armMask;
  float waveOscX = sin(t * 11.0 + pSeed) * 4.2 * greetWave * headArmMask;
  float waveLiftY = max(0.0, sin(t * 11.0 + pSeed)) * 2.4 * greetWave * armMask;
  float tendNodX = sin(t * 3.2 + pSeed) * 1.8 * tendingLean * idleMask * upperWeight;

  // Zone 4 & 5: Torso breath stretch + cozy rain huddle hunch + head/hat follow-through tilt
  float dirSign = uPoseRect.z < 0.0 ? -1.0 : 1.0;
  float rainHunchX = upperWeight * 2.4 * rainHuddle * dirSign;
  float rainDropY = -upperWeight * 2.4 * rainHuddle + rainBounce;
  float verticalStretch = (1.0 + breath * 0.022 * smoothstep(0.20, 0.95, h)) * (1.0 - rainHuddle * 0.035);
  float headMask = smoothstep(0.66, 0.92, h);
  float headTiltX = (walking * sin(phase * 1.05 - 0.38) * 2.3 + breath * 0.7) * headMask;

  vec2 deformed = vec2(
    aLocal.x * uPoseRect.z + footStrideX + armSwingX + headTiltX + chestIdleWave + waveOscX + tendNodX + rainHunchX,
    -aLocal.y * uPoseRect.w * verticalStretch - hipBob - footLiftY - greetHop - waveLiftY - rainDropY
  );

  vec2 wp = uPoseRect.xy + deformed;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  vLocalUv = vec2(aLocal.x + 0.5, 1.0 - aLocal.y);
  vSpriteId = uBoneParams.w;
  float sunRim = clamp(0.5 - aLocal.x * dirSign, 0.0, 1.0) * smoothstep(0.35, 0.95, h);
  float rainHoodGlint = smoothstep(0.76, 0.98, h) * rainHuddle * 0.10;
  vShade = 0.95 + 0.06 * h + 0.05 * sunRim + rainHoodGlint;
}
`,Rt=`#version 300 es
precision highp float;
precision highp sampler2DArray;

in vec2 vLocalUv;
in float vSpriteId;
in float vShade;

uniform sampler2DArray uAlbedo;
uniform sampler2D uUvTable;
uniform vec3 uAmbientTint;
uniform float uAlpha;

out vec4 fragColor;

void main() {
  int id = int(vSpriteId + 0.5);
  vec4 uvRect = texelFetch(uUvTable, ivec2(id, 0), 0);
  vec4 meta = texelFetch(uUvTable, ivec2(id, 1), 0);
  vec2 uv = mix(uvRect.xy, uvRect.zw, clamp(vLocalUv, vec2(0.0), vec2(1.0)));
  vec4 texel = texture(uAlbedo, vec3(uv, meta.x));
  if (texel.a < 0.015) discard;
  vec3 lit = texel.rgb * uAmbientTint * vShade;
  fragColor = vec4(lit * uAlpha, texel.a * uAlpha);
}
`,yt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aWorldPos;
layout(location = 1) in vec2 aUv;
layout(location = 2) in vec2 aShadeEmissive;

uniform vec3 uCamera;
uniform vec2 uViewport;

out vec2 vUv;
out float vShade;
out float vEmissive;

void main() {
  vec2 sp = uViewport * 0.5 + (aWorldPos - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vUv = aUv;
  vShade = aShadeEmissive.x;
  vEmissive = aShadeEmissive.y;
}
`,Et=`#version 300 es
precision highp float;

in vec2 vUv;
in float vShade;
in float vEmissive;

uniform sampler2D uSpineAtlas;
uniform vec3 uAmbientTint;
uniform float uAlpha;

out vec4 fragColor;

void main() {
  vec4 texel = texture(uSpineAtlas, vUv);
  if (texel.a < 0.012) discard;
  vec3 tint = mix(uAmbientTint * vShade, vec3(1.08, 0.95, 0.74), clamp(vEmissive, 0.0, 1.0));
  fragColor = vec4(texel.rgb * tint * uAlpha, texel.a * uAlpha);
}
`;function Se(i,e,o,a){const s=i.createShader(i.VERTEX_SHADER),c=i.createShader(i.FRAGMENT_SHADER);if(!s||!c)return s&&i.deleteShader(s),c&&i.deleteShader(c),console.warn(`[SpineSlotAdapter] Failed to allocate shaders for ${a}`),null;if(i.shaderSource(s,e),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS))return console.warn(`[SpineSlotAdapter] VS compile failed (${a}):`,i.getShaderInfoLog(s)),i.deleteShader(s),i.deleteShader(c),null;if(i.shaderSource(c,o),i.compileShader(c),!i.getShaderParameter(c,i.COMPILE_STATUS))return console.warn(`[SpineSlotAdapter] FS compile failed (${a}):`,i.getShaderInfoLog(c)),i.deleteShader(s),i.deleteShader(c),null;const r=i.createProgram();return r?(i.attachShader(r,s),i.attachShader(r,c),i.linkProgram(r),i.deleteShader(s),i.deleteShader(c),i.getProgramParameter(r,i.LINK_STATUS)?r:(console.warn(`[SpineSlotAdapter] Program link failed (${a}):`,i.getProgramInfoLog(r)),i.deleteProgram(r),null)):(i.deleteShader(s),i.deleteShader(c),console.warn(`[SpineSlotAdapter] Failed to allocate program for ${a}`),null)}class Pt{constructor(e){n(this,"gl");n(this,"prog",null);n(this,"vao",null);n(this,"vbo",null);n(this,"ibo",null);n(this,"indexCount",0);n(this,"uAlbedoLoc",null);n(this,"uUvTableLoc",null);n(this,"uCameraLoc",null);n(this,"uViewportLoc",null);n(this,"uPoseRectLoc",null);n(this,"uBoneParamsLoc",null);n(this,"uPoseExtraLoc",null);n(this,"uAmbientTintLoc",null);n(this,"uAlphaLoc",null);n(this,"spineProg",null);n(this,"spineVao",null);n(this,"spineVbo",null);n(this,"spineIbo",null);n(this,"uSpineAtlasLoc",null);n(this,"uSpineCameraLoc",null);n(this,"uSpineViewportLoc",null);n(this,"uSpineAmbientLoc",null);n(this,"uSpineAlphaLoc",null);n(this,"spineVertData",new Float32Array(ne*4*6));n(this,"evaluator",new Ie);n(this,"spineAtlasTextures",new Map);n(this,"externalSpineLoaded",!1);n(this,"disabled",!1);this.gl=e,this.initGpuResources(),this.disabled||(We(),le("workshops"),le("beasts"))}rebuildGpuResources(){this.spineAtlasTextures.clear(),this.externalSpineLoaded=!1,this.disabled=!1,this.initGpuResources()}initGpuResources(){const e=this.gl,o=Se(e,wt,Rt,"puppet");if(!o){this.prog=null,this.spineProg=null,this.disabled=!0;return}this.prog=o,this.uAlbedoLoc=e.getUniformLocation(o,"uAlbedo"),this.uUvTableLoc=e.getUniformLocation(o,"uUvTable"),this.uCameraLoc=e.getUniformLocation(o,"uCamera"),this.uViewportLoc=e.getUniformLocation(o,"uViewport"),this.uPoseRectLoc=e.getUniformLocation(o,"uPoseRect"),this.uBoneParamsLoc=e.getUniformLocation(o,"uBoneParams"),this.uPoseExtraLoc=e.getUniformLocation(o,"uPoseExtra"),this.uAmbientTintLoc=e.getUniformLocation(o,"uAmbientTint"),this.uAlphaLoc=e.getUniformLocation(o,"uAlpha");const a=8,s=10,c=[],r=[];for(let h=0;h<=s;h++){const u=h/s;for(let v=0;v<=a;v++){const T=v/a-.5;c.push(T,u)}}const t=a+1;for(let h=0;h<s;h++)for(let u=0;u<a;u++){const v=h*t+u,T=v+1,R=v+t,p=R+1;r.push(v,T,R,T,p,R)}this.indexCount=r.length,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.vbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(r),e.STATIC_DRAW),e.bindVertexArray(null);const f=Se(e,yt,Et,"spine-multi");if(this.spineProg=f,!f)return;this.uSpineAtlasLoc=e.getUniformLocation(f,"uSpineAtlas"),this.uSpineCameraLoc=e.getUniformLocation(f,"uCamera"),this.uSpineViewportLoc=e.getUniformLocation(f,"uViewport"),this.uSpineAmbientLoc=e.getUniformLocation(f,"uAmbientTint"),this.uSpineAlphaLoc=e.getUniformLocation(f,"uAlpha");const d=new Uint16Array(ne*6);for(let h=0;h<ne;h++){const u=h*4,v=h*6;d[v]=u,d[v+1]=u+1,d[v+2]=u+2,d[v+3]=u,d[v+4]=u+2,d[v+5]=u+3}this.spineVao=e.createVertexArray(),e.bindVertexArray(this.spineVao),this.spineVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.spineVbo),e.bufferData(e.ARRAY_BUFFER,this.spineVertData.byteLength,e.DYNAMIC_DRAW);const m=4,l=6*m;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,l,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,l,2*m),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,l,4*m),this.spineIbo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.spineIbo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,d,e.STATIC_DRAW),e.bindVertexArray(null)}ensureSpineAtlasTexture(e,o){const a=this.spineAtlasTextures.get(e);if(a)return a;const s=this.gl,c=s.createTexture();return s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,c),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.activeTexture(s.TEXTURE0),this.spineAtlasTextures.set(e,c),this.externalSpineLoaded=!0,c}renderArticulatedSlot(e,o,a,s,c,r,t,f,d,m){if(this.disabled||!this.prog||!this.vao)return;const l=this.gl,h=e.bundleGroup??"villagers",u=le(h);if(this.spineProg&&this.spineVao&&this.spineVbo&&u.ready&&u.skeleton&&u.atlasImage){const T=this.evaluator.evaluate(u.skeleton,e,t);if(T>0){const R=this.ensureSpineAtlasTexture(h,u.atlasImage),p=this.evaluator.quads,g=this.spineVertData;for(let C=0;C<T;C++){const A=C*ke,x=C*24,B=p[A+8],w=p[A+9],U=p[A+10],L=p[A+11],Q=p[A+12],Z=p[A+13];g[x]=p[A],g[x+1]=p[A+1],g[x+2]=B,g[x+3]=w,g[x+4]=Q,g[x+5]=Z,g[x+6]=p[A+2],g[x+7]=p[A+3],g[x+8]=U,g[x+9]=w,g[x+10]=Q,g[x+11]=Z,g[x+12]=p[A+4],g[x+13]=p[A+5],g[x+14]=U,g[x+15]=L,g[x+16]=Q,g[x+17]=Z,g[x+18]=p[A+6],g[x+19]=p[A+7],g[x+20]=B,g[x+21]=L,g[x+22]=Q,g[x+23]=Z}l.useProgram(this.spineProg),l.activeTexture(l.TEXTURE3),l.bindTexture(l.TEXTURE_2D,R),l.uniform1i(this.uSpineAtlasLoc,3),l.uniform3f(this.uSpineCameraLoc,o,a,s),l.uniform2f(this.uSpineViewportLoc,c,r),l.uniform3fv(this.uSpineAmbientLoc,f),l.uniform1f(this.uSpineAlphaLoc,e.alpha),l.bindVertexArray(this.spineVao),l.bindBuffer(l.ARRAY_BUFFER,this.spineVbo),l.bufferSubData(l.ARRAY_BUFFER,0,g.subarray(0,T*24)),l.drawElements(l.TRIANGLES,T*6,l.UNSIGNED_SHORT,0),l.activeTexture(l.TEXTURE0);return}}if(h!=="villagers")return;l.useProgram(this.prog),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D_ARRAY,d),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,m),l.uniform1i(this.uAlbedoLoc,0),l.uniform1i(this.uUvTableLoc,2),l.uniform3f(this.uCameraLoc,o,a,s),l.uniform2f(this.uViewportLoc,c,r),l.uniform4f(this.uPoseRectLoc,e.wx,e.wy,e.drawW,e.drawH),l.uniform4f(this.uBoneParamsLoc,t,e.walkPhase,e.isWalking?1:0,e.spriteId);const v=Math.max(e.greetWave??0,e.cheerWeight??0,(e.waveWeight??0)*.75);l.uniform4f(this.uPoseExtraLoc,v,e.tendingLean??0,e.phaseSeed??0,e.rainHuddleWeight??0),l.uniform3fv(this.uAmbientTintLoc,f),l.uniform1f(this.uAlphaLoc,e.alpha),l.bindVertexArray(this.vao),l.drawElements(l.TRIANGLES,this.indexCount,l.UNSIGNED_SHORT,0)}destroy(){const e=this.gl;this.prog&&e.deleteProgram(this.prog),this.vao&&e.deleteVertexArray(this.vao),this.vbo&&e.deleteBuffer(this.vbo),this.ibo&&e.deleteBuffer(this.ibo),this.spineProg&&e.deleteProgram(this.spineProg),this.spineVao&&e.deleteVertexArray(this.spineVao),this.spineVbo&&e.deleteBuffer(this.spineVbo),this.spineIbo&&e.deleteBuffer(this.spineIbo),this.prog=null,this.vao=null,this.vbo=null,this.ibo=null,this.spineProg=null,this.spineVao=null,this.spineVbo=null,this.spineIbo=null;for(const o of this.spineAtlasTextures.values())e.deleteTexture(o);this.spineAtlasTextures.clear()}}const E=2048,Lt=new Set(["yule_floating_candelabra","yule_goblet_blue_brazier","yule_hogwarts_boathouse_ice","yule_snowdrop_moss_log","yule_hermione_bluebell_jars","yule_glowing_puffapod_bush"]);function Te(i){return i.startsWith("conn:")||i.startsWith("yule_")||i.startsWith("ui_icon_")||i.startsWith("m3_")||i.startsWith("beast_")||i.startsWith("vehicle_")||i.startsWith("staff_")||i.startsWith("guest_")||i.startsWith("prop_")||i.startsWith("crop_plot_")||i==="snowy_pines"||i==="env_pine_snow"||i==="catalog_floating_candles_post"||i==="catalog_patronus_ward_lantern"?!1:qe(i)}function we(i){return Lt.has(i)}const Ct=8,_t=4,ve=E>>1,Pe=4,ee=768,G=4,Ut=8,Mt=8;function Dt(i,e){if(e>256)return e;if(i.includes("_walk")||i.includes("_idle")||i.startsWith("beast_")||i.startsWith("villager_")||i.startsWith("staff_")||i.startsWith("guest_")||i.startsWith("ui_icon_")||i.startsWith("m3_")||i.startsWith("catalog_")||i.startsWith("env_")||i==="vehicle_lake_boat"||i==="prop_windmill_sails"||i==="prop_waterwheel_rotor"||i==="prop_ribbon_unveil")return Math.min(e,128);if(i.startsWith("conn:")||i.startsWith("crop_plot_")||i==="prop_construction_site")return Math.min(e,160);const o=ye(i);if(o){if(o.width<=1&&o.height<=1)return Math.min(e,128);if(o.width<=2&&o.height<=2&&o.category==="decor")return Math.min(e,160)}return e}function Ft(i,e){const o=i?_t:Ct,a=i?256:512,s=!i&&e,r=o*(E*E*4/(1024*1024))*1.328125,t=o*(ve*ve*4/(1024*1024));return{atlasSize:E,normalAtlasSize:ve,atlasLayers:o,albedoMipLevels:Pe,spriteMaxDim:a,useHalfFloatFbo:s,allocatedAtlasVramMb:Number((r+t).toFixed(1))}}function Re(i,e,o){const a=i.createShader(e);if(i.shaderSource(a,o),i.compileShader(a),!i.getShaderParameter(a,i.COMPILE_STATUS)){const s=i.getShaderInfoLog(a)||"Unknown shader compile error";throw i.deleteShader(a),new Error(`[WebGL2 Shader] ${s}`)}return a}function O(i,e,o){const a=Re(i,i.VERTEX_SHADER,e),s=Re(i,i.FRAGMENT_SHADER,o),c=i.createProgram();if(i.attachShader(c,a),i.attachShader(c,s),i.linkProgram(c),i.deleteShader(a),i.deleteShader(s),!i.getProgramParameter(c,i.LINK_STATUS)){const r=i.getProgramInfoLog(c)||"Unknown program link error";throw i.deleteProgram(c),new Error(`[WebGL2 Link] ${r}`)}return c}const ae=`#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = pos;
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`,Bt=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 vUv;
uniform sampler2DArray uAlbedo;
uniform float uLayer;
uniform vec2 uTexel;
uniform int uLightingProfile; // 0 = non-emissive organic/dome, 1 = framed architectural windows, 2 = magic/lantern glow
uniform float uBaseSpecular;  // PBR-Lite base specular/gloss weight [0..1]
uniform vec4 uSpriteBounds;   // (x0, y0, w, h) in normalized atlas space
out vec4 fragColor;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec4 samplePremulUnpacked(vec2 uv) {
  vec4 s = texture(uAlbedo, vec3(clamp(uv, vec2(0.0), vec2(1.0)), uLayer));
  if (s.a > 0.004) {
    s.rgb /= s.a;
  }
  return s;
}

void main() {
  vec4 c = samplePremulUnpacked(vUv);
  if (c.a < 0.02) {
    fragColor = vec4(0.5, 0.5, 1.0, 0.0);
    return;
  }

  // Multi-scale silhouette bevel + interior painterly relief
  vec2 r1 = uTexel * 2.0;
  vec2 r2 = uTexel * 6.5;

  float aL1 = texture(uAlbedo, vec3(vUv - vec2(r1.x, 0.0), uLayer)).a;
  float aR1 = texture(uAlbedo, vec3(vUv + vec2(r1.x, 0.0), uLayer)).a;
  float aU1 = texture(uAlbedo, vec3(vUv - vec2(0.0, r1.y), uLayer)).a;
  float aD1 = texture(uAlbedo, vec3(vUv + vec2(0.0, r1.y), uLayer)).a;

  float aL2 = texture(uAlbedo, vec3(vUv - vec2(r2.x, 0.0), uLayer)).a;
  float aR2 = texture(uAlbedo, vec3(vUv + vec2(r2.x, 0.0), uLayer)).a;
  float aU2 = texture(uAlbedo, vec3(vUv - vec2(0.0, r2.y), uLayer)).a;
  float aD2 = texture(uAlbedo, vec3(vUv + vec2(0.0, r2.y), uLayer)).a;

  float lL = luma(samplePremulUnpacked(vUv - vec2(r1.x, 0.0)).rgb);
  float lR = luma(samplePremulUnpacked(vUv + vec2(r1.x, 0.0)).rgb);
  float lU = luma(samplePremulUnpacked(vUv - vec2(0.0, r1.y)).rgb);
  float lD = luma(samplePremulUnpacked(vUv + vec2(0.0, r1.y)).rgb);

  // Screen Y points downward: silhouette empty above -> normal points UP (negative screen Y)
  float nx = (aL1 - aR1) * 0.85 + (aL2 - aR2) * 1.15 + (lL - lR) * 0.45;
  float ny = (aU1 - aD1) * 0.85 + (aU2 - aD2) * 1.15 + (lU - lD) * 0.45;
  if (uLightingProfile == 0) {
    vec2 localUv = clamp((vUv - uSpriteBounds.xy) / max(uSpriteBounds.zw, vec2(0.0001)), vec2(0.0), vec2(1.0));
    vec2 dome = vec2(localUv.x - 0.5, localUv.y - 0.45) * 0.85;
    nx = mix(nx, nx + dome.x, 0.35);
    ny = mix(ny, ny + dome.y, 0.35);
  }
  vec3 n = normalize(vec3(nx, ny, 1.0));

  // Detect warm lit cottage windows & magical cores with lighting-profile discipline
  float lum = luma(c.rgb);
  float warmth = c.r * 0.58 + c.g * 0.42 - c.b * 0.72;
  float emissive = 0.0;
  if (uLightingProfile == 2) {
    float warmGlow = smoothstep(0.20, 0.46, warmth) * smoothstep(0.54, 0.82, lum);
    float magicCore = smoothstep(0.18, 0.46, max(c.g, c.b) - c.r * 0.78) * smoothstep(0.52, 0.85, lum);
    emissive = clamp(max(warmGlow, magicCore * 0.96), 0.0, 1.0);
  } else if (uLightingProfile == 1) {
    float minNeighborLum = min(min(lL, lR), min(lU, lD));
    float localContrast = clamp((lum - minNeighborLum - 0.08) / 0.24, 0.0, 1.0);
    float warmWindow = smoothstep(0.24, 0.50, warmth) * smoothstep(0.64, 0.90, lum);
    float magicPane = smoothstep(0.20, 0.48, max(c.g, c.b) - c.r * 0.78) * smoothstep(0.60, 0.88, lum);
    emissive = clamp(max(warmWindow, magicPane * 0.92) * mix(0.14, 1.0, localContrast), 0.0, 1.0);
  }

  // Pack PBR-Lite Specular/Glossiness into B channel (normal Z is reconstructed analytically in SCENE_FS -> 0 extra VRAM!)
  float slopeBoost = smoothstep(0.15, -0.55, n.y) * 0.20;
  float specGloss = clamp(
    uBaseSpecular * (0.68 + 0.48 * smoothstep(0.30, 0.88, lum)) + slopeBoost * uBaseSpecular,
    0.04,
    0.96
  );

  fragColor = vec4(n.x * 0.5 + 0.5, n.y * 0.5 + 0.5, specGloss, emissive);
}
`,It=`#version 300 es
precision highp float;
in vec2 vUv;
uniform float uTime;
uniform int uPeriod; // 0 dawn, 1 day, 2 dusk, 3 night
uniform int uWeather; // 0 clear, 1 rain/storm, 2 snow
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float skyNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float skyFbm(vec2 p) {
  float v = 0.0;
  v += 0.56 * skyNoise(p);
  v += 0.29 * skyNoise(p * 2.08 + vec2(13.1, 7.7));
  v += 0.15 * skyNoise(p * 4.15 + vec2(29.4, 19.3));
  return v;
}

void main() {
  float y = 1.0 - vUv.y; // 0 top -> 1 bottom
  vec3 topCol;
  vec3 botCol;
  if (uPeriod == 0) {
    topCol = vec3(0.36, 0.64, 0.94);
    botCol = vec3(0.99, 0.88, 0.72);
  } else if (uPeriod == 2) {
    topCol = vec3(0.32, 0.34, 0.64);
    botCol = vec3(0.98, 0.68, 0.48);
  } else if (uPeriod == 3) {
    topCol = vec3(0.11, 0.19, 0.40);
    botCol = vec3(0.24, 0.38, 0.64);
  } else {
    topCol = vec3(0.36, 0.68, 0.96);
    botCol = vec3(0.90, 0.96, 1.0);
  }

  if (uWeather == 1) {
    topCol = mix(topCol, vec3(0.38, 0.48, 0.60), 0.42);
    botCol = mix(botCol, vec3(0.62, 0.70, 0.80), 0.42);
  }

  vec3 col = mix(topCol, botCol, smoothstep(0.0, 1.0, y));

  // Soft glowing Sun / Moon orb + volumetric golden-hour diagonal sunbeams
  float orbVisibility = uWeather == 1 ? 0.22 : (uWeather == 2 ? 0.58 : 1.0);
  vec2 orbCenter = uPeriod == 0
    ? vec2(0.80, 0.22)
    : uPeriod == 2
      ? vec2(0.19, 0.25)
      : uPeriod == 3
        ? vec2(0.78, 0.19)
        : vec2(0.22, 0.16);
  vec2 aspectDelta = (vec2(vUv.x, y) - orbCenter) * vec2(1.6, 1.0);
  float orbDist = length(aspectDelta);

  if (uPeriod == 3) {
    float moonCore = smoothstep(0.046, 0.026, orbDist);
    float moonHalo = exp(-orbDist * 7.2) * 0.34;
    col += vec3(0.86, 0.93, 1.08) * (moonCore * 0.82 + moonHalo) * orbVisibility;
  } else {
    float sunCore = smoothstep(0.056, 0.024, orbDist);
    float sunHalo = exp(-orbDist * 4.4) * (uPeriod == 1 ? 0.26 : 0.42);
    vec3 sunTint = uPeriod == 0
      ? vec3(1.0, 0.86, 0.56)
      : uPeriod == 2
        ? vec3(1.0, 0.68, 0.36)
        : vec3(1.0, 0.96, 0.82);
    col += sunTint * (sunCore * 0.78 + sunHalo) * orbVisibility;

    // Subtle diagonal volumetric golden-hour god-rays (strongest at dawn/dusk, whisper-soft in clear day)
    float rayStrength = uPeriod == 0 ? 0.16 : uPeriod == 2 ? 0.19 : 0.065;
    if (uWeather != 1 && y < 0.78) {
      float ang = atan(aspectDelta.y, aspectDelta.x);
      float rays = 0.5 + 0.5 * sin(ang * 9.0 + uTime * 0.16);
      float raysFine = 0.5 + 0.5 * sin(ang * 17.0 - uTime * 0.11 + 1.4);
      float shaft = pow(rays * 0.65 + raysFine * 0.35, 2.4);
      float downBias = smoothstep(-0.08, 0.24, y - orbCenter.y + 0.12);
      float falloff = exp(-orbDist * 2.15) * smoothstep(0.78, 0.12, y);
      col += sunTint * shaft * downBias * falloff * rayStrength * orbVisibility;
    }
  }

  // Gently drifting painterly cumulus sky clouds across the upper horizon
  if (y < 0.62) {
    float cloudBand = smoothstep(0.62, 0.26, y) * smoothstep(0.0, 0.12, y);
    vec2 cUv1 = vec2(vUv.x * 3.4 + uTime * 0.011, y * 4.2);
    vec2 cUv2 = vec2(vUv.x * 5.8 - uTime * 0.006 + 4.3, y * 6.5 + 2.1);
    float puff1 = smoothstep(0.50, 0.78, skyFbm(cUv1));
    float puff2 = smoothstep(0.56, 0.82, skyFbm(cUv2));
    float cloudMask = clamp((puff1 * 0.72 + puff2 * 0.42) * cloudBand, 0.0, 1.0);
    vec3 cloudCol = uPeriod == 0
      ? vec3(1.0, 0.93, 0.84)
      : uPeriod == 2
        ? vec3(1.0, 0.78, 0.62)
        : uPeriod == 3
          ? vec3(0.32, 0.44, 0.66)
          : vec3(0.99, 0.99, 0.97);
    if (uWeather == 1) {
      cloudCol = mix(cloudCol, vec3(0.54, 0.61, 0.70), 0.55);
    }
    float cloudAlpha = uPeriod == 3 ? 0.22 : (uWeather == 1 ? 0.44 : 0.34);
    col = mix(col, cloudCol, cloudMask * cloudAlpha);
  }

  // Twinkling pinpoint night/dusk stars & subtle emerald-violet aurora ribbon
  if (uPeriod == 3 || uPeriod == 2) {
    float starStrength = uPeriod == 3 ? 1.0 : 0.35;
    vec2 starUv = vUv * vec2(140.0, 82.0);
    vec2 grid = floor(starUv);
    vec2 f = fract(starUv);
    float h = hash(grid);
    if (h > 0.945 && y < 0.68) {
      vec2 starCenter = vec2(hash(grid + vec2(13.7, 5.3)), hash(grid + vec2(29.1, 41.9))) * 0.56 + 0.22;
      float d = length(f - starCenter);
      float pinpoint = smoothstep(0.14, 0.015, d);
      float tw = 0.45 + 0.55 * sin(uTime * (2.2 + h * 4.5) + h * 40.0);
      col += vec3(0.95, 0.98, 1.25) * pinpoint * tw * starStrength;
    }
    if (uPeriod == 3) {
      float auroraWave = sin(vUv.x * 5.5 + uTime * 0.28) * 0.05 + sin(vUv.x * 11.0 - uTime * 0.19) * 0.025;
      float band = exp(-pow((y - (0.24 + auroraWave)) * 9.5, 2.0));
      float yuleBoost = uWeather == 2 ? 1.85 : 1.0;
      col += mix(vec3(0.06, 0.52, 0.38), vec3(0.28, 0.18, 0.58), vUv.x) * band * 0.28 * yuleBoost;
      if (uWeather == 2) {
        float highCurtain = exp(-pow((y - (0.14 - auroraWave * 0.7)) * 11.0, 2.0));
        col += mix(vec3(0.14, 0.58, 0.82), vec3(0.56, 0.24, 0.72), 1.0 - vUv.x) * highCurtain * 0.30;
      }
    }
  }

  fragColor = vec4(col, 1.0);
}
`,Wt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner; // [-1..1] diamond corner
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec3 iBaseColor;
layout(location = 3) in vec3 iMeta; // [pathCode, elevAndUnlock, terrainKindCode]

uniform vec3 uCamera; // (camX, camY, zoom)
uniform vec2 uViewport;

out vec2 vLocal;
out vec2 vWorldPos;
out vec3 vColor;
out vec3 vMeta;

void main() {
  // Expand diamond by 1.036 so adjacent tiles fuse seamlessly without hairline gaps or grid lines
  vec2 offset = vec2(aCorner.x * ${re*.5*1.036}, aCorner.y * ${me*.5*1.036});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vColor = iBaseColor;
  vMeta = iMeta;
}
`,kt=`#version 300 es
precision highp float;
in vec2 vLocal;
in vec2 vWorldPos;
in vec3 vColor;
in vec3 vMeta;

uniform float uTime;
uniform float uWinterSnow;
uniform float uRainWetness;
uniform float uCloudShadowStrength;
uniform vec3 uAmbientTint;
uniform int uLightCount;
uniform vec4 uLightPosRad[16]; // (wx, wy, z, radius)
uniform vec4 uLightColInt[16]; // (r, g, b, intensity)

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm3(vec2 p) {
  float v = 0.0;
  v += 0.55 * vnoise(p);
  v += 0.30 * vnoise(p * 2.07 + vec2(19.3, 7.1));
  v += 0.15 * vnoise(p * 4.13 + vec2(43.7, 29.5));
  return v;
}

vec3 evalSculptedWinterSnow(vec2 isoPos, float brushBroad, float timeSec) {
  // Wind-swept snowdrift coordinate frame (gentle NE-SW rolling drifts + sculpted sastrugi cushions)
  vec2 windPos = vec2(isoPos.x * 0.86 + isoPos.y * 0.44, isoPos.y * 1.12 - isoPos.x * 0.34);
  float macroDrift = fbm3(windPos * 0.0050 + vec2(41.3, 17.8));
  float midDrift = fbm3(windPos * 0.0132 + vec2(71.2, 19.6));
  float driftH = macroDrift * 0.60 + midDrift * 0.40;

  // Directional 2.5D relief slope (sunlight grazing top-left crests, cool periwinkle leeward troughs)
  vec2 slopeStep = windPos + vec2(9.5, 8.5);
  float driftHNext = fbm3(slopeStep * 0.0050 + vec2(41.3, 17.8)) * 0.60
                   + fbm3(slopeStep * 0.0132 + vec2(71.2, 19.6)) * 0.40;
  float slope = clamp((driftH - driftHNext) * 4.4, -1.0, 1.0);

  // Subtle wind-carved snow ripples across rolling dunes
  float ripple = 0.5 + 0.5 * sin(windPos.y * 0.048 + midDrift * 4.8);
  float troughMask = clamp(smoothstep(0.50, 0.18, driftH) * 0.65 + clamp(-slope, 0.0, 1.0) * 0.44, 0.0, 1.0);
  float crestMask = clamp(
    smoothstep(0.34, 0.74, driftH) * 0.72 + clamp(slope, 0.0, 1.0) * 0.40 + smoothstep(0.68, 0.96, ripple) * 0.14,
    0.0,
    1.0
  );

  // Rich tonal snow palette: soft sky-periwinkle trough shadows vs sunlit warm-ivory crests (zero flat blowout!)
  vec3 snowTrough = vec3(0.84, 0.90, 0.97);
  vec3 snowMid = vec3(0.925, 0.955, 0.988);
  vec3 snowCrest = vec3(0.99, 0.985, 0.97);
  vec3 snow = mix(snowMid, snowTrough, troughMask * 0.90);
  snow = mix(snow, snowCrest, crestMask * 0.92);
  snow += (brushBroad - 0.5) * vec3(0.018, 0.020, 0.024);

  // Delicate sunlit diamond snow-crystal micro-sparkle glints on bright crests
  vec2 spUv = isoPos * 0.135;
  vec2 spCell = floor(spUv);
  vec2 spFrac = fract(spUv) - 0.5;
  float spRand = hash(spCell);
  float spTwinkle = 0.5 + 0.5 * sin(timeSec * 1.7 + spRand * 47.0);
  float spGlint = smoothstep(0.17, 0.02, length(spFrac))
                * step(0.962, spRand)
                * smoothstep(0.68, 0.98, spTwinkle)
                * smoothstep(0.44, 0.68, driftH);
  snow += vec3(0.11, 0.13, 0.16) * spGlint;
  return snow;
}

void main() {
  float manhattan = abs(vLocal.x) + abs(vLocal.y);
  if (manhattan > 1.038) discard;

  // Isometric ground-plane projection (2:1 foreshortening correction) so meadow patches look round in 2.5D
  vec2 isoPos = vec2(vWorldPos.x, vWorldPos.y * 1.92);
  float terrainKind = vMeta.z; // 0 = meadow, 1 = forest, 2 = stone, 3 = snow
  vec3 col = vColor;

  if (terrainKind < 1.5) {
    // 1. Continuous Zero-Seam Rolling Meadow Glades (Playrix Township / Hay Day Cozy 2.5D)
    float hill = fbm3(isoPos * 0.0052);
    float glade = fbm3(isoPos * 0.0145 + vec2(31.4, 12.8));

    // Vibrant emerald valley hollows -> rich meadow lawn -> warm sun-kissed golden-chartreuse hilltops
    vec3 deepHollow = vColor * vec3(0.76, 0.88, 0.78);
    vec3 sunlitCrest = min(vec3(1.0), vColor * vec3(1.42, 1.24, 1.06) + vec3(0.06, 0.05, 0.0));
    col = mix(deepHollow, vColor, smoothstep(0.22, 0.50, hill));
    col = mix(col, sunlitCrest, smoothstep(0.46, 0.78, hill * 0.68 + glade * 0.32) * 0.85);

    // 2. Soft Organic Clover Cushions with subtle top-left sunlit 2.5D rim
    float clover = vnoise(isoPos * 0.026 + vec2(11.0, 27.0)) * 0.65 + vnoise(isoPos * 0.058) * 0.35;
    float cloverNeighbor = vnoise((isoPos + vec2(3.5, 3.5)) * 0.026 + vec2(11.0, 27.0)) * 0.65
                         + vnoise((isoPos + vec2(3.5, 3.5)) * 0.058) * 0.35;
    float cloverMask = smoothstep(0.56, 0.73, clover);
    float cloverRim = clamp((clover - cloverNeighbor) * 2.2, -0.12, 0.22) * cloverMask;
    vec3 cloverHue = col * vec3(0.86, 1.05, 0.84) + vec3(0.02, 0.05, 0.01) + cloverRim * vec3(0.24, 0.28, 0.05);
    col = mix(col, cloverHue, cloverMask * 0.50);

    // 3. Velvety Gouache Directional Brushstroke Micro-Fiber (replaces flat plastic fill up close)
    float brushBroad = vnoise(vec2(vWorldPos.x * 0.19, vWorldPos.y * 0.46));
    float brushFine = vnoise(vec2(vWorldPos.x * 0.46 + 9.2, vWorldPos.y * 1.08));
    float stroke = (brushBroad - 0.5) * 0.07 + (brushFine - 0.5) * 0.04;
    col += stroke * vec3(0.10, 0.12, 0.02);

    // 4. Sculpted 2.5D Rolling Winter Snowdrifts (directional warm-ivory crests vs sky-periwinkle trough shadows!)
    if (uWinterSnow > 0.01) {
      float snowCover = mix(0.96, 1.0, smoothstep(0.12, 0.48, hill));
      vec3 sculptedSnow = evalSculptedWinterSnow(isoPos, brushBroad, uTime);
      col = mix(col, sculptedSnow, snowCover * uWinterSnow * 0.99);
    }
  } else if (terrainKind > 3.5) {
    // 5. Golden Sunlit Cornish Beach Sand (gentle rolling dunes + subtle pearlescent shell sparkle)
    float dune = fbm3(isoPos * 0.0085 + vec2(7.2, 19.4));
    float ripple = vnoise(vec2(vWorldPos.x * 0.12, vWorldPos.y * 0.34));
    vec3 warmGold = vec3(0.96, 0.87, 0.65);
    vec3 coolDune = vec3(0.84, 0.72, 0.49);
    col = mix(coolDune, warmGold, smoothstep(0.24, 0.76, dune));
    col += (ripple - 0.5) * vec3(0.05, 0.04, 0.025);
    // Warm sunlit beach keeps a coastal breeze even during Yule (light frost dusting only)
    if (uWinterSnow > 0.01) {
      col = mix(col, vec3(0.92, 0.90, 0.86), uWinterSnow * 0.25);
    }
  } else if (terrainKind > 2.5) {
    float brushBroad = vnoise(vec2(vWorldPos.x * 0.19, vWorldPos.y * 0.46));
    col = evalSculptedWinterSnow(isoPos, brushBroad, uTime);
  } else {
    float macro = vnoise(isoPos * 0.018);
    float detail = vnoise(isoPos * 0.095);
    col = vColor * (0.94 + macro * 0.11 + (detail - 0.5) * 0.05);
  }

  // Sculpted 2.5D Voronoi Cobblestone / Timber / Flagstone Paths — 100% Seamless Across Connected Tiles!
  int rawPath = int(vMeta.x + 0.5);
  int basePathKind = rawPath & 3;
  int curbMask = rawPath >> 2;
  if (basePathKind > 0) {
    // u in [-1..1] along rx, v in [-1..1] along ry; fade ONLY on outer curb edges where neighbor is grass!
    float u = vLocal.x + vLocal.y;
    float v = vLocal.y - vLocal.x;
    float curbDist = 2.0;
    if ((curbMask & 1) != 0) curbDist = min(curbDist, 1.0 + v); // ry - 1 grass bank
    if ((curbMask & 4) != 0) curbDist = min(curbDist, 1.0 - v); // ry + 1 grass bank
    if ((curbMask & 8) != 0) curbDist = min(curbDist, 1.0 + u); // rx - 1 grass bank
    if ((curbMask & 2) != 0) curbDist = min(curbDist, 1.0 - u); // rx + 1 grass bank

    float edgeWave = (vnoise(isoPos * 0.15) - 0.5) * 0.18;
    float warpedCurb = curbDist + edgeWave;
    float earthVerge = smoothstep(0.02, 0.34, warpedCurb);
    float roadMask = smoothstep(0.12, 0.38, warpedCurb);

    vec2 cellUv = vec2(vWorldPos.x * 0.125, vWorldPos.y * 0.235);
    vec2 baseCell = floor(cellUv);
    vec2 fracCell = fract(cellUv);
    float minDist = 8.0;
    float secondDist = 8.0;
    vec2 bestVec = vec2(0.0);
    float stoneHue = 0.5;
    for (int oy = -1; oy <= 1; oy++) {
      for (int ox = -1; ox <= 1; ox++) {
        vec2 neighbor = vec2(float(ox), float(oy));
        vec2 cid = baseCell + neighbor;
        vec2 jitter = vec2(hash(cid), hash(cid + vec2(37.0, 19.0))) * 0.72 + 0.14;
        vec2 diff = neighbor + jitter - fracCell;
        float d = length(diff);
        if (d < minDist) {
          secondDist = minDist;
          minDist = d;
          bestVec = diff;
          stoneHue = hash(cid + vec2(91.0, 13.0));
        } else if (d < secondDist) {
          secondDist = d;
        }
      }
    }
    float edgeGap = secondDist - minDist;
    float stoneMask = smoothstep(0.055, 0.14, edgeGap);
    float bevel = clamp(0.88 + (-bestVec.x * 0.55 - bestVec.y * 0.75) * 0.60, 0.68, 1.18);
    vec3 mortarCol = vec3(0.28, 0.21, 0.14);
    vec3 baseStone = basePathKind == 1
      ? mix(vec3(0.62, 0.49, 0.34), vec3(0.79, 0.65, 0.47), stoneHue)
      : basePathKind == 2
        ? mix(vec3(0.52, 0.36, 0.20), vec3(0.66, 0.47, 0.28), stoneHue)
        : mix(vec3(0.72, 0.69, 0.63), vec3(0.85, 0.82, 0.76), stoneHue);
    vec3 roadCol = mix(mortarCol, baseStone * bevel, stoneMask);

    // Pillar 4: Painterly moss/clover creeping into outer cobblestone edges (spring/summer)
    // + glistening rain-wet cobblestone sheen & dark damp mortar seams during rain!
    float edgeMoss = smoothstep(0.55, 0.20, warpedCurb)
                   * smoothstep(0.42, 0.72, vnoise(isoPos * 0.24 + vec2(17.1, 8.3)))
                   * (1.0 - stoneMask * 0.65)
                   * (1.0 - uWinterSnow);
    roadCol = mix(roadCol, vec3(0.32, 0.50, 0.22), edgeMoss * 0.68);
    if (uRainWetness > 0.01) {
      float puddleNoise = vnoise(isoPos * 0.065 + vec2(3.1, 14.7));
      float puddleMask = smoothstep(0.56, 0.78, puddleNoise) * stoneMask;
      float wetSheen = (0.14 + puddleMask * 0.26) * uRainWetness;
      roadCol *= mix(1.0, 0.78 + stoneMask * 0.12, uRainWetness * 0.85);
      roadCol = mix(roadCol, vec3(0.56, 0.70, 0.86), wetSheen);
    }

    vec3 vergeCol = mix(vec3(0.50, 0.40, 0.26), vec3(0.88, 0.93, 0.99), uWinterSnow * 0.92);
    col = mix(col, mix(col * 0.90, vergeCol, 0.58), earthVerge * (1.0 - roadMask) * 0.80);
    col = mix(col, roadCol, roadMask * 0.98);
  } else if (terrainKind > 1.5 && terrainKind < 2.5) {
    // Subtle plaza slab bevel ONLY on stone terrain — NEVER draw diamond grid seams on grass/snow!
    float edge = smoothstep(0.88, 1.0, manhattan);
    col *= 1.0 - edge * 0.045;
  }

  // Subtle sunlit elevation contour shading so terraced hills feel sculpted and alive
  float elevVal = vMeta.y >= 9.5 ? (vMeta.y - 10.0) : vMeta.y;
  if (elevVal > 0.05 && terrainKind < 2.5) {
    float slopeShade = clamp(-vLocal.x * 0.35 - vLocal.y * 0.45, -0.4, 0.5);
    float contourLift = clamp(elevVal * 0.045, 0.0, 0.14) + slopeShade * 0.036;
    col *= 1.0 + contourLift * (1.0 - uWinterSnow * 0.65);
  }

  // Multi-octave soft dappled cumulus shadow bands (0.09-0.13 daylight/cloudy, 0 at night or winter snow)
  if (uCloudShadowStrength > 0.005) {
    vec2 cloudUv = isoPos * 0.0018 + vec2(uTime * 0.026, -uTime * 0.015);
    float c1 = vnoise(cloudUv);
    float c2 = vnoise(cloudUv * 2.15 + vec2(17.4, -9.2) + vec2(uTime * 0.012, uTime * 0.006));
    float c3 = vnoise(cloudUv * 4.30 + vec2(-11.8, 23.1));
    float cumulus = c1 * 0.58 + c2 * 0.28 + c3 * 0.14;
    float dapple = smoothstep(0.46, 0.78, cumulus);
    float shadowAmt = dapple * uCloudShadowStrength * (1.0 - uWinterSnow);
    col = mix(col, col * vec3(0.84, 0.90, 0.98), shadowAmt);
    col *= 1.0 + (1.0 - dapple) * (uCloudShadowStrength * 0.22) * (1.0 - uWinterSnow);
  }

  // Apply time-of-day ambient & soft-compressed dynamic 2.5D ground light spill (prevents multi-lamp blowout on snow!)
  vec3 lit = col * uAmbientTint;
  vec3 pointSum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    vec2 d = (vWorldPos - lp.xy) * vec2(1.0, 1.65); // Isometric ground ellipse correction
    float dist = length(d);
    float att = pow(clamp(1.0 - dist / lp.w, 0.0, 1.0), 2.15);
    pointSum += lc.rgb * (att * lc.w * 0.52);
  }
  pointSum = pointSum / (vec3(1.0) + pointSum * 1.15);
  lit += col * pointSum * 0.55 + pointSum * 0.08;

  // Bright pastel frost glaze over locked outer zones (never dark!)
  if (vMeta.y >= 9.5) {
    lit = mix(lit, uAmbientTint * vec3(0.94, 0.97, 1.0), 0.14);
  }

  fragColor = vec4(lit, 1.0);
}
`;function Le(){return{skyZenith:[.3,.64,.95],skyHorizon:[.62,.86,.99],cloudReflect:[.98,.99,.97],sunDir:[-.42,-.52,.74],rainAmount:0,frostSheen:0,glintStrength:1.05,motionScale:1}}function Vt(i,e,o,a,s=Le()){let c=.3,r=.64,t=.95,f=.62,d=.86,m=.99,l=.98,h=.99,u=.97,v=-.42,T=-.52,R=.74,p=1.05;i==="dawn"?(c=.38,r=.6,t=.88,f=.98,d=.78,m=.58,l=1,h=.92,u=.8,v=.66,T=-.38,R=.65,p=1.24):i==="dusk"?(c=.32,r=.34,t=.66,f=.96,d=.64,m=.44,l=1,h=.78,u=.6,v=-.72,T=-.35,R=.6,p=1.32):i==="night"&&(c=.1,r=.18,t=.38,f=.26,d=.44,m=.7,l=.46,h=.6,u=.84,v=.36,T=-.52,R=.77,p=1.55);const g=e==="rain"||e==="storm",C=e==="snow",A=C||o==="winter"&&!g,x=e==="storm"?1:e==="rain"?.78:0,B=C?.9:A?.62:0;if(g){const w=e==="storm"?.52:.42;c=c*(1-w)+.34*w,r=r*(1-w)+.44*w,t=t*(1-w)+.56*w,f=f*(1-w)+.54*w,d=d*(1-w)+.64*w,m=m*(1-w)+.74*w,l=l*(1-w)+.52*w,h=h*(1-w)+.59*w,u=u*(1-w)+.68*w,p*=e==="storm"?.34:.44}else A?(c=c*.86+.42*.14,r=r*.86+.7*.14,t=t*.86+.96*.14,f=f*.82+.82*.18,d=d*.82+.92*.18,m=m*.82+1*.18,p*=.94):(e==="cloudy"||e==="fog")&&(p*=.68);return s.skyZenith[0]=c,s.skyZenith[1]=r,s.skyZenith[2]=t,s.skyHorizon[0]=f,s.skyHorizon[1]=d,s.skyHorizon[2]=m,s.cloudReflect[0]=l,s.cloudReflect[1]=h,s.cloudReflect[2]=u,s.sunDir[0]=v,s.sunDir[1]=T,s.sunDir[2]=R,s.rainAmount=x,s.frostSheen=B,s.glintStrength=a?p*.75:p,s.motionScale=a?0:1,s}const Nt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec4 iWaterMeta; // [shoreMask, depthFactor, unlocked, seed]

uniform vec3 uCamera;
uniform vec2 uViewport;

out vec2 vLocal;
out vec2 vWorldPos;
out vec4 vWaterMeta;
out vec2 vScreenUv;

void main() {
  vec2 offset = vec2(aCorner.x * ${re*.5*1.045}, aCorner.y * ${me*.5*1.045});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vWaterMeta = iWaterMeta;
  vScreenUv = clamp(sp / max(uViewport, vec2(1.0)), vec2(0.0), vec2(1.0));
}
`,Gt=`#version 300 es
precision highp float;
in vec2 vLocal;
in vec2 vWorldPos;
in vec4 vWaterMeta;
in vec2 vScreenUv;

uniform float uTime;
uniform float uWinterSnow;
uniform vec3 uAmbientTint;
uniform vec3 uSkyZenithColor;
uniform vec3 uSkyReflectColor;
uniform vec3 uCloudReflectColor;
uniform vec3 uSunColor;
uniform vec3 uWaterSunDir;
uniform vec4 uWaterWeatherParams; // (rainAmount, frostSheen, glintStrength, motionScale)
uniform int uInteractorCount;
uniform vec4 uInteractors[16]; // (wx, wy, radius, strength)
uniform int uLightCount;
uniform vec4 uLightPosRad[16];
uniform vec4 uLightColInt[16];

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float causticPattern(vec2 uv, float t) {
  vec2 p1 = uv * 0.075 + vec2(t * 0.35, t * 0.22);
  vec2 p2 = uv * 0.092 - vec2(t * 0.28, -t * 0.31);
  float w1 = sin(p1.x * 6.283 + sin(p1.y * 6.283));
  float w2 = cos(p2.y * 6.283 + cos(p2.x * 6.283));
  return pow(clamp((w1 * w2) * 0.5 + 0.5, 0.0, 1.0), 3.2);
}

void main() {
  float manhattan = abs(vLocal.x) + abs(vLocal.y);
  if (manhattan > 1.04) discard;

  float rainAmt = uWaterWeatherParams.x;
  float frostSheen = uWaterWeatherParams.y;
  float glintStrength = uWaterWeatherParams.z;
  float motionScale = uWaterWeatherParams.w;
  float animT = uTime * motionScale;

  // Dual-octave flow-mapped water normal
  vec2 flowUv = vec2(vWorldPos.x * 0.038, vWorldPos.y * 0.068);
  float n1 = vnoise(flowUv + vec2(animT * 0.55, animT * 0.85));
  float n2 = vnoise(flowUv * 2.1 - vec2(animT * 0.42, -animT * 0.62));
  vec2 waveGrad = vec2(n1 - n2, (n1 + n2) - 1.0) * (0.55 + rainAmt * 0.18);

  // Lightweight tiled raindrop ripple rings (0 ALU when clear)
  float rainRingGlow = 0.0;
  if (rainAmt > 0.01) {
    vec2 rUv = vWorldPos * 0.095;
    vec2 rCell = floor(rUv);
    vec2 rFrac = fract(rUv) - 0.5;
    float rSeed = hash(rCell);
    float rLife = fract(animT * (0.72 + rSeed * 0.46) + rSeed * 7.3);
    float rDist = length(rFrac * vec2(1.0, 1.45));
    float rRing = smoothstep(0.085, 0.0, abs(rDist - rLife * 0.42)) * (1.0 - rLife);
    waveGrad += normalize(rFrac + vec2(0.001)) * rRing * 0.44 * rainAmt;
    rainRingGlow = rRing * rainAmt;
  }

  // Interactive concentric ripples around cursor & riverside villagers!
  float interactiveRing = 0.0;
  for (int i = 0; i < 16; i++) {
    if (i >= uInteractorCount) break;
    vec4 intr = uInteractors[i];
    float d = length((vWorldPos - intr.xy) * vec2(1.0, 1.7));
    if (d < intr.z * 1.35) {
      float falloff = smoothstep(intr.z * 1.35, 0.0, d);
      float ring = sin(d * 0.36 - animT * 6.8) * falloff * intr.w;
      interactiveRing += ring;
      waveGrad += normalize(vWorldPos - intr.xy + vec2(0.001)) * ring * 0.35;
    }
  }

  float seaMix = smoothstep(1.12, 1.48, vWaterMeta.y);
  float localDepth = mix(clamp(vWaterMeta.y, 0.0, 1.0), clamp((vWaterMeta.y - 1.25) / 0.70, 0.0, 1.0), seaMix);
  vec3 lakeDeep = mix(vec3(0.06, 0.44, 0.64), vec3(0.05, 0.34, 0.56), uWinterSnow);
  vec3 lakeShallow = mix(vec3(0.16, 0.72, 0.80), vec3(0.32, 0.76, 0.92), uWinterSnow);
  vec3 seaDeep = mix(vec3(0.03, 0.28, 0.54), vec3(0.03, 0.22, 0.44), uWinterSnow);
  vec3 seaShallow = mix(vec3(0.10, 0.66, 0.84), vec3(0.22, 0.68, 0.88), uWinterSnow);
  vec3 waterDeep = mix(lakeDeep, seaDeep, seaMix);
  vec3 waterShallow = mix(lakeShallow, seaShallow, seaMix);
  vec3 baseWater = mix(waterShallow, waterDeep, localDepth);

  // Rolling turquoise whitecap surf swells across the Cornish Sea!
  if (seaMix > 0.05) {
    float swell = sin(vWorldPos.y * 0.055 - animT * 2.1 + vnoise(vWorldPos * 0.025) * 4.5);
    float whitecap = smoothstep(0.76, 0.96, swell) * (0.45 + 0.55 * vnoise(vWorldPos * 0.14 + vec2(animT * 0.4, 0.0)));
    baseWater = mix(baseWater, vec3(0.86, 0.97, 1.0), whitecap * seaMix * 0.36);
  }

  // Refractive sunlit caustics dancing on shallow pebbles & coastal sandbars
  float caus = causticPattern(vWorldPos + waveGrad * 22.0, animT);
  baseWater += uSunColor * caus * (1.25 - localDepth * 0.55) * (0.42 * (1.0 - rainAmt * 0.55));

  // Procedural sky-gradient + drifting cloud reflection sheared along Ottery River ripples (1 vnoise + 1 sin!)
  vec3 normal = normalize(vec3(waveGrad.x, waveGrad.y, 1.0));
  float skyGradT = clamp(vScreenUv.y * 0.78 + 0.14 + waveGrad.y * 0.16, 0.0, 1.0);
  vec3 reflectedSky = mix(uSkyZenithColor, uSkyReflectColor, skyGradT);
  vec2 cloudReflUv = vec2(vWorldPos.x * 0.0052 + animT * 0.052, vWorldPos.y * 0.0092 - animT * 0.020) + waveGrad * 0.24;
  float cBase = vnoise(cloudReflUv);
  float cPuff = 0.5 + 0.5 * sin(cloudReflUv.x * 5.2 + cBase * 3.6 - cloudReflUv.y * 3.1);
  float cloudRefl = smoothstep(0.50, 0.80, cBase * 0.68 + cPuff * 0.32);
  float cloudBlend = cloudRefl * mix(0.36, 0.22, rainAmt) * (1.0 - frostSheen * 0.32);
  reflectedSky = mix(reflectedSky, uCloudReflectColor, cloudBlend);
  reflectedSky += vec3(0.16, 0.20, 0.28) * rainRingGlow;

  // Depth & grazing Fresnel sky reflection + Sun/Moon glint ripple sparkle
  float fresnel = clamp(0.16 + vWaterMeta.y * 0.16 + (1.0 - normal.z) * 0.44 + frostSheen * 0.06, 0.14, 0.48);
  vec3 col = mix(baseWater * uAmbientTint, reflectedSky, fresnel);

  vec3 sunDir = normalize(uWaterSunDir);
  vec3 halfVec = normalize(sunDir + vec3(0.0, 0.18, 0.984));
  float nDotH = max(dot(normal, halfVec), 0.0);
  float specBroad = pow(nDotH, 18.0) * 0.48;
  float glintTwinkle = mix(
    0.72,
    0.55 + 0.45 * sin(vWorldPos.x * 0.16 + vWorldPos.y * 0.24 + animT * 3.6 + n1 * 6.283),
    motionScale
  );
  float specPinpoint = pow(nDotH, 52.0) * (0.85 + 0.95 * glintTwinkle);
  col += uSunColor * (specBroad + specPinpoint) * glintStrength;
  col += vec3(0.75, 0.96, 1.0) * max(0.0, interactiveRing) * 0.28;

  // Gentle crystalline frost sheen across winter/snowy River Ottery
  if (frostSheen > 0.01) {
    float frostMask = smoothstep(0.42, 0.84, n1 * 0.6 + n2 * 0.4) * (0.24 + 0.36 * (1.0 - normal.z));
    vec3 frostCol = vec3(0.84, 0.94, 1.0) * max(uAmbientTint, vec3(0.55));
    col = mix(col, frostCol, frostMask * frostSheen * 0.40);
  }

  // Subtle crystalline glacier ice floes drifting along River Ottery in Winter Christmas mode!
  if (uWinterSnow > 0.01) {
    vec2 floeUv = vec2(vWorldPos.x * 0.052, vWorldPos.y * 0.088 + animT * 0.05);
    float floeField = vnoise(floeUv) * 0.72 + vnoise(floeUv * 2.4 + vec2(7.3, 19.1)) * 0.28;
    float floeRim = smoothstep(0.74, 0.78, floeField);
    float floeCore = smoothstep(0.78, 0.84, floeField);
    vec3 iceRimCol = vec3(0.56, 0.86, 0.99) * max(uAmbientTint, vec3(0.45));
    vec3 iceTopCol = vec3(0.95, 0.985, 1.0) * max(uAmbientTint, vec3(0.52));
    col = mix(col, iceRimCol, floeRim * uWinterSnow * 0.85);
    col = mix(col, iceTopCol, floeCore * uWinterSnow * 0.92);
  }

  // Organic SDF shoreline foam / crystalline snowy frost shelf where water meets riverbanks
  int mask = int(vWaterMeta.x + 0.5);
  if (mask > 0) {
    // vLocal.x = drx - dry, vLocal.y = drx + dry  =>  u = 2*drx [-1..1], v = 2*dry [-1..1]
    float u = (vLocal.x + vLocal.y); // [-1..1] along rx
    float v = (vLocal.y - vLocal.x); // [-1..1] along ry
    float shoreDist = 2.0;
    if ((mask & 1) != 0) shoreDist = min(shoreDist, 1.0 + v); // ry - 1 bank
    if ((mask & 4) != 0) shoreDist = min(shoreDist, 1.0 - v); // ry + 1 bank
    if ((mask & 8) != 0) shoreDist = min(shoreDist, 1.0 + u); // rx - 1 bank
    if ((mask & 2) != 0) shoreDist = min(shoreDist, 1.0 - u); // rx + 1 bank
    float waveNoise = vnoise(vWorldPos * 0.09 + vec2(animT * 0.9, -animT * 0.6)) * 0.14;
    float lap = sin(animT * 2.6 + (vWorldPos.x + vWorldPos.y) * 0.065) * 0.06 + waveNoise;
    float foamWidth = mix(0.28, 0.42, uWinterSnow);
    float foam = smoothstep(foamWidth + lap * (1.0 - uWinterSnow * 0.55), 0.04, shoreDist);
    vec3 shoreCol = mix(vec3(0.90, 0.98, 1.0), vec3(0.95, 0.985, 1.0), uWinterSnow);
    col = mix(col, shoreCol * max(uAmbientTint, vec3(0.48)), foam * mix(0.72, 0.92, uWinterSnow));
  }

  // Shimmering reflections of nearby 2.5D lanterns, Floo fire & Lumos wand on water!
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    vec2 d = (vWorldPos - lp.xy) * vec2(1.0, 1.55);
    float dist = length(d);
    if (dist < lp.w * 1.15) {
      float att = pow(clamp(1.0 - dist / (lp.w * 1.15), 0.0, 1.0), 1.8);
      float shimmer = mix(0.78, 0.65 + 0.35 * sin(waveGrad.x * 9.0 + animT * 5.0), motionScale);
      col += lc.rgb * att * lc.w * shimmer * 0.72;
    }
  }

  fragColor = vec4(col, 0.96);
}
`,Ht=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuadVert; // x in [-0.5..0.5], y in [0..1] (0 = root, 1 = crown)
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec4 iGrassMeta; // [height, hueVar, phase, isFlower]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform float uTime;
uniform float uWindStrength;
uniform int uInteractorCount;
uniform vec4 uInteractors[16];

out vec2 vTuftUv;
out float vHueVar;
out float vFlower;
out vec2 vWorldPos;

void main() {
  float t = aQuadVert.y;
  float bendWeight = t * t;

  // Gentle rolling meadow wind gusts sweeping across the valley
  float gust = sin(iWorldPos.x * 0.015 + iWorldPos.y * 0.012 - uTime * 2.15 + iGrassMeta.z)
             + 0.42 * sin(iWorldPos.x * 0.038 - uTime * 3.6 + iGrassMeta.z * 1.7);
  vec2 bendOffset = vec2(gust * 3.1 * uWindStrength, abs(gust) * 0.65 * uWindStrength) * bendWeight;

  // Interactive proximity bending away from cursor & walking villagers!
  for (int i = 0; i < 16; i++) {
    if (i >= uInteractorCount) break;
    vec4 intr = uInteractors[i];
    vec2 diff = iWorldPos - intr.xy;
    vec2 isoDiff = diff * vec2(1.0, 1.65);
    float dist = length(isoDiff);
    if (dist < intr.z && dist > 0.001) {
      float push = smoothstep(intr.z, 0.0, dist) * intr.w;
      vec2 dir = normalize(diff);
      bendOffset += vec2(dir.x * 10.5, dir.y * 5.0 + 2.6) * push * bendWeight;
    }
  }

  float quadWidth = iGrassMeta.w > 0.5 ? 11.5 : (11.5 + iGrassMeta.y * 3.5);
  float quadHeight = iGrassMeta.x;
  vec2 localOffset = vec2(aQuadVert.x * quadWidth, -t * quadHeight) + bendOffset;
  vec2 wp = iWorldPos + localOffset;

  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  vTuftUv = aQuadVert; // x in [-0.5..0.5], y in [0..1]
  vHueVar = iGrassMeta.y;
  vFlower = iGrassMeta.w;
  vWorldPos = iWorldPos;
}
`,Xt=`#version 300 es
precision highp float;
in vec2 vTuftUv;
in float vHueVar;
in float vFlower;
in vec2 vWorldPos;

uniform float uWinterSnow;
uniform vec3 uAmbientTint;
uniform vec3 uSunColor;
uniform int uLightCount;
uniform vec4 uLightPosRad[16];
uniform vec4 uLightColInt[16];

out vec4 fragColor;

float bladeShape(vec2 uv, float baseX, float lean, float h, float wBase) {
  if (uv.y > h || uv.y < 0.0) return 0.0;
  float yn = uv.y / h;
  float center = baseX + lean * yn * yn;
  // Soft rounded painterly blade (tapers gently with rounded tip, never needle-sharp)
  float halfW = wBase * (1.0 - 0.72 * yn * yn) * smoothstep(1.0, 0.84, yn);
  float d = abs(uv.x - center);
  return smoothstep(halfW + 0.032, max(0.0, halfW - 0.025), d);
}

void main() {
  vec2 uv = vTuftUv;
  float alpha = 0.0;
  vec3 col = vec3(0.0);
  float shadeGrad = clamp(uv.y, 0.0, 1.0);

  if (vFlower < 0.5) {
    // Unified Plump 3-Leaf Fanned Meadow Cushion (overlapping leaves = zero comb-teeth, warmer/brighter than turf!)
    float flip = vHueVar > 0.5 ? -1.0 : 1.0;
    float leafL = bladeShape(uv, -0.11 * flip, -0.19 * flip, 0.78, 0.185);
    float leafC = bladeShape(uv,  0.00,         0.02 * flip, 0.96, 0.205);
    float leafR = bladeShape(uv,  0.11 * flip,  0.19 * flip, 0.74, 0.180);
    float mask = max(leafC, max(leafL, leafR));
    float rootFade = smoothstep(0.04, 0.34, uv.y);
    alpha = mask * rootFade * 0.88;
    if (alpha < 0.02) discard;

    vec3 baseCol = mix(vec3(0.36, 0.66, 0.17), vec3(0.42, 0.71, 0.19), vHueVar);
    vec3 tipCol = mix(vec3(0.56, 0.83, 0.24), vec3(0.68, 0.88, 0.28), vHueVar);
    col = mix(baseCol, tipCol, smoothstep(0.18, 0.90, uv.y));

    if (uWinterSnow > 0.01) {
      vec3 frostBase = vec3(0.76, 0.85, 0.94);
      vec3 frostTip = vec3(0.98, 0.99, 1.0);
      vec3 winterTuft = mix(frostBase, frostTip, smoothstep(0.24, 0.86, uv.y));
      col = mix(col, winterTuft, uWinterSnow * 0.95);
      alpha *= mix(1.0, 0.44, uWinterSnow);
    }
  } else {
    // Cozy 5-Petal Cottage Wildflower (Summer) -> Delicate Frosted Snowdrop / Ice-Crystal Glint (Winter)
    float stem = bladeShape(uv, 0.0, (vHueVar - 0.5) * 0.10, 0.68, 0.068);
    float leafL = bladeShape(uv, -0.08, -0.18, 0.44, 0.075);
    float leafR = bladeShape(uv,  0.08,  0.18, 0.42, 0.075);
    float foliageMask = max(stem, max(leafL, leafR)) * smoothstep(0.02, 0.22, uv.y);

    vec2 bp = vec2(uv.x - (vHueVar - 0.5) * 0.04, (uv.y - 0.70) * 1.12);
    float r = length(bp);
    float ang = atan(bp.y, bp.x) + vHueVar * 6.283;
    float petalRadius = 0.205 + 0.055 * cos(ang * 5.0);
    float petalMask = smoothstep(petalRadius + 0.032, petalRadius - 0.025, r);
    float centerMask = smoothstep(0.095, 0.055, r);

    alpha = max(foliageMask * 0.85, petalMask * 0.96);
    if (alpha < 0.02) discard;

    bool isRareWinterBerry = vHueVar > 0.90;
    vec3 winterStemCol = isRareWinterBerry ? vec3(0.24, 0.46, 0.40) : vec3(0.56, 0.72, 0.82);
    vec3 stemCol = mix(vec3(0.30, 0.58, 0.16), winterStemCol, uWinterSnow * 0.94);
    vec3 summerPetalCol = vHueVar < 0.38
      ? vec3(0.99, 0.98, 0.92) // Cream cottage daisy
      : vHueVar < 0.68
        ? vec3(0.99, 0.84, 0.22) // Golden buttercup
        : vHueVar < 0.85
          ? vec3(0.84, 0.70, 0.99) // Soft lavender
          : vec3(0.99, 0.74, 0.85); // Blush rose
    vec3 winterPetalCol = isRareWinterBerry
      ? vec3(0.76, 0.22, 0.24) // Ultra-rare subtle winterberry accent
      : vec3(0.93, 0.965, 1.0); // Delicate pearl-white / glacier-blue snowdrop crystal
    vec3 petalCol = mix(summerPetalCol, winterPetalCol, uWinterSnow);
    vec3 summerHeartCol = vHueVar < 0.38 ? vec3(0.96, 0.65, 0.12) : vec3(0.99, 0.93, 0.58);
    vec3 winterHeartCol = vec3(1.0, 0.99, 0.97); // Soft diamond snow glint
    vec3 heartCol = mix(summerHeartCol, winterHeartCol, uWinterSnow);
    vec3 bloomCol = mix(petalCol, heartCol, centerMask);
    col = mix(stemCol, bloomCol, petalMask);
    alpha *= mix(1.0, isRareWinterBerry ? 0.82 : 0.62, uWinterSnow);
    shadeGrad = mix(uv.y, 0.95, petalMask);
  }

  // Translucent sunlit tip rim + dynamic 2.5D point lights
  vec3 lit = col * uAmbientTint + uSunColor * (shadeGrad * shadeGrad * 0.10);
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    float dist = length((vWorldPos - lp.xy) * vec2(1.0, 1.65));
    float att = pow(clamp(1.0 - dist / lp.w, 0.0, 1.0), 2.0);
    lit += col * lc.rgb * (att * lc.w * 1.05);
  }

  fragColor = vec4(lit, alpha);
}
`,Ot=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // x in [-0.5..0.5], y in [0..1] (0 = bottom, 1 = top)
layout(location = 1) in vec4 iRect; // [wx, wy, drawW, drawH]
layout(location = 2) in vec4 iAnim; // [spriteId, swayAmp, rotRad, pivotY]
layout(location = 3) in vec4 iShade; // [alpha, shadowScale, emissiveBoost, phaseSeed]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform sampler2D uUvTable;
uniform vec2 uShadowSkew; // directional sun shadow offset (dx, dy)
uniform float uShadowLengthScale; // 0.85 at noon -> 1.45 at dawn/dusk
uniform float uShadowAlphaScale;  // dynamic time-of-day shadow opacity multiplier
uniform float uTime;
uniform float uWindStrength;

out vec2 vUv;
flat out float vLayer;
out float vShadowAlpha;

void main() {
  if (iShade.y <= 0.01 || iShade.x <= 0.35) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    vUv = vec2(0.0);
    vLayer = 0.0;
    vShadowAlpha = 0.0;
    return;
  }

  int sid = int(iAnim.x + 0.5);
  vec4 uvRect = texelFetch(uUvTable, ivec2(sid, 0), 0);
  vec4 meta = texelFetch(uUvTable, ivec2(sid, 1), 0);

  float flipSign = iRect.z < 0.0 ? -1.0 : 1.0;
  float absW = abs(iRect.z);
  float h = iRect.w;
  float yNorm = aQuad.y;

  float sway = sin(uTime * 1.9 + iShade.w) * iAnim.y * uWindStrength * (yNorm * yNorm);
  // Project upright silhouette onto the isometric ground plane with dynamic sun angle & length scale
  float projLen = h * 0.28 * uShadowLengthScale;
  vec2 groundOffset = vec2(
    aQuad.x * absW * 0.92 + uShadowSkew.x * yNorm * (h * 0.018) * uShadowLengthScale + sway * 0.6,
    -yNorm * projLen + uShadowSkew.y * yNorm * (h * 0.016) * uShadowLengthScale
  );

  vec2 wp = iRect.xy + groundOffset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  float uCoord = flipSign < 0.0 ? (0.5 - aQuad.x) : (aQuad.x + 0.5);
  vUv = mix(uvRect.xy, uvRect.zw, vec2(uCoord, 1.0 - yNorm));
  vLayer = meta.x;
  vShadowAlpha = uShadowAlphaScale * iShade.y * (1.0 - yNorm * 0.48);
}
`,zt=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 vUv;
flat in float vLayer;
in float vShadowAlpha;

uniform sampler2DArray uAlbedo;
uniform vec3 uShadowTint;
out vec4 fragColor;

void main() {
  float a = texture(uAlbedo, vec3(vUv, vLayer)).a;
  if (a < 0.08) discard;
  float sa = a * vShadowAlpha;
  fragColor = vec4(uShadowTint * sa, sa);
}
`,Yt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // x in [-0.5..0.5], y in [0..1] (0 = bottom, 1 = top)
layout(location = 1) in vec4 iRect; // [wx, wy, drawW, drawH]
layout(location = 2) in vec4 iAnim; // [spriteId, swayAmp, rotRad, pivotY]
layout(location = 3) in vec4 iShade; // [alpha, shadowScale, emissiveBoost, phaseSeed]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform sampler2D uUvTable;
uniform float uTime;
uniform float uWindStrength;

out vec2 vUv;
flat out float vLayer;
flat out float vFlipSign;
flat out float vTintFlag;
flat out float vSnowCapEligible;
flat out float vHaloCleanse;
out vec2 vWorldPos;
out float vHeightPx;
out float vYNorm;
out float vAlpha;
out float vEmissiveBoost;

void main() {
  int sid = int(iAnim.x + 0.5);
  vec4 uvRect = texelFetch(uUvTable, ivec2(sid, 0), 0);
  vec4 meta = texelFetch(uUvTable, ivec2(sid, 1), 0);

  float flipSign = iRect.z < 0.0 ? -1.0 : 1.0;
  float absW = abs(iRect.z);
  float h = iRect.w;
  float yNorm = aQuad.y;

  // Local sprite coordinates anchored at (0, pivotY)
  vec2 local = vec2(aQuad.x * absW, -(yNorm - iAnim.w) * h);
  if (abs(iAnim.z) > 0.0001) {
    float c = cos(iAnim.z);
    float s = sin(iAnim.z);
    local = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  }

  // Base-pinned organic wind sway on trees, bushes & mature crops!
  float sway = (sin(uTime * 2.05 + iShade.w) + 0.4 * sin(uTime * 3.7 + iShade.w * 1.9))
             * iAnim.y * uWindStrength * (yNorm * yNorm);
  local.x += sway;

  vec2 wp = iRect.xy + local;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  float uCoord = flipSign < 0.0 ? (0.5 - aQuad.x) : (aQuad.x + 0.5);
  vUv = mix(uvRect.xy, uvRect.zw, vec2(uCoord, 1.0 - yNorm));
  vLayer = meta.x;
  vSnowCapEligible = meta.z;
  vHaloCleanse = meta.w;
  vFlipSign = flipSign;
  float decodedTint = floor(iShade.x * 0.5);
  vTintFlag = decodedTint;
  // Ground-projected world coordinate + vertical pixel elevation for accurate 2.5D 3D light vectors!
  vWorldPos = vec2(iRect.x + local.x, iRect.y);
  vHeightPx = yNorm * h * 0.72;
  vYNorm = yNorm;
  vAlpha = clamp(iShade.x - decodedTint * 2.0, 0.0, 1.0);
  vEmissiveBoost = iShade.z;
}
`,Kt=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 vUv;
flat in float vLayer;
flat in float vFlipSign;
flat in float vTintFlag;
flat in float vSnowCapEligible;
flat in float vHaloCleanse;
in vec2 vWorldPos;
in float vHeightPx;
in float vYNorm;
in float vAlpha;
in float vEmissiveBoost;

uniform sampler2DArray uAlbedo;
uniform sampler2DArray uNormalEmissive;
uniform vec3 uAmbientTint;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNormalStrength;
uniform float uWindowGlowStrength;
uniform float uWinterSnow;
uniform float uRainWetness;
uniform int uLightCount;
uniform vec4 uLightPosRad[16];
uniform vec4 uLightColInt[16];

out vec4 fragColor;

void main() {
  vec4 tex = texture(uAlbedo, vec3(vUv, vLayer));
  if (tex.a < 0.012) discard;

  // Un-premultiply BEFORE optional outer halo refinement so edge colors stay pure
  vec3 albedo = tex.rgb / max(tex.a, 0.004);
  if (vHaloCleanse > 0.5 && tex.a < 0.85) {
    tex.a = mix(tex.a, smoothstep(0.24, 0.80, tex.a), 0.76);
    if (tex.a < 0.015) discard;
  }

  vec4 ne = texture(uNormalEmissive, vec3(vUv, vLayer));
  float rawNy = ne.g * 2.0 - 1.0;

  // Procedural 2.5D Winter Roof & Bough Snow Cap on canon Hang Sóc structures (0 extra PNGs!)
  if (uWinterSnow > 0.01 && vSnowCapEligible > 0.5) {
    float drift = sin(vWorldPos.x * 0.19) * 0.5 + sin(vWorldPos.x * 0.47 + vHeightPx * 0.09) * 0.5;
    float upwardMask = smoothstep(-0.10 + drift * 0.08, -0.44 + drift * 0.06, rawNy);
    float heightGate = smoothstep(0.22, 0.44, vYNorm);
    float lumBase = dot(albedo, vec3(0.299, 0.587, 0.114));
    // Preserve dark painted outlines & warm glowing cottage windows
    float inkProtect = smoothstep(0.16, 0.34, lumBase);
    float windowProtect = 1.0 - smoothstep(0.16, 0.42, ne.a);
    float snowAmt = clamp(upwardMask * heightGate * inkProtect * windowProtect * uWinterSnow * 0.88, 0.0, 0.90);
    albedo = mix(albedo, vec3(0.94, 0.97, 1.0), snowAmt);
  }

  float rawNx = (ne.r * 2.0 - 1.0) * vFlipSign * uNormalStrength;
  float rawNyScaled = rawNy * uNormalStrength;
  float nz = sqrt(max(0.14, 1.0 - clamp(rawNx * rawNx + rawNyScaled * rawNyScaled, 0.0, 0.86)));
  vec3 normal = normalize(vec3(rawNx, rawNyScaled, nz));
  float baseGloss = ne.b;

  // 1. Energy-Conserving 2.5D Directional Shading (bright, clean Playrix storybook interior)
  float nDotSun = max(dot(normal, uSunDir), 0.0);
  float baseAo = mix(0.96, 1.0, clamp(vHeightPx / 26.0, 0.0, 1.0));
  vec3 totalLight = (uAmbientTint + uSunColor * (nDotSun * 0.56)) * baseAo;

  // 2. Dynamic 2.5D Point Lights (Floo Emerald Hearth, Yule Ice/Patronus, Warm Windows, Lumos Wand Cursor!)
  vec3 pointLightAccum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    vec3 delta = vec3(
      lp.x - vWorldPos.x,
      (lp.y - vWorldPos.y) * 1.45,
      lp.z - vHeightPx
    );
    float dist = length(delta);
    if (dist < lp.w) {
      vec3 lDir = delta / max(dist, 0.001);
      float att = pow(clamp(1.0 - dist / lp.w, 0.0, 1.0), 2.05);
      float nDotL = mix(0.35, max(dot(normal, lDir), 0.0), clamp(uNormalStrength * 0.7, 0.0, 1.0));
      pointLightAccum += lc.rgb * (att * lc.w * nDotL * 1.18);
    }
  }
  totalLight += pointLightAccum / (vec3(1.0) + pointLightAccum * 0.72);

  vec3 lit = albedo * totalLight;

  // 2b. PBR-Lite Blinn-Phong Sun/Moon Specular Catchlight + Rain-Wetness Sheen + Subtle Sun Rim Separation
  float effGloss = clamp(baseGloss + uRainWetness * (0.34 - baseGloss * 0.24), 0.04, 0.96);
  vec3 halfVec = normalize(uSunDir + vec3(0.0, 0.16, 0.987));
  float specPow = mix(18.0, 44.0, effGloss);
  float specAmt = pow(max(dot(normal, halfVec), 0.0), specPow) * effGloss * (0.26 + uRainWetness * 0.24);
  float rimAlign = max(dot(normalize(normal.xy + vec2(0.0001)), normalize(uSunDir.xy + vec2(0.0001))), 0.0);
  float fresnelRim = pow(clamp(1.0 - normal.z, 0.0, 1.0), 2.15) * rimAlign;
  float snowDampen = 1.0 - clamp(uWinterSnow * vSnowCapEligible * 0.55, 0.0, 0.55);
  lit += (uSunColor + vec3(0.14, 0.13, 0.10)) * (specAmt + fresnelRim * (0.12 + effGloss * 0.10)) * snowDampen;

  // 3. Self-Illuminated Warm Cottage Windows & Cool Magical Emissive Cores (preserves sapphire/emerald flames!)
  float winMask = ne.a * vEmissiveBoost * uWindowGlowStrength;
  if (winMask > 0.01) {
    float coolMagic = clamp(max(albedo.b, albedo.g) - albedo.r * 0.82, 0.0, 1.0);
    vec3 coolHue = albedo * 1.18 + vec3(0.06, 0.16, 0.24);
    vec3 targetHue = mix(vec3(1.0, 0.78, 0.34), coolHue, smoothstep(0.04, 0.24, coolMagic));
    vec3 glowHue = mix(albedo, targetHue, 0.50);
    lit += glowHue * (winMask * 1.75);
  }

  // 4. Gameplay Build-Mode Ghost / Selection / Bulldoze Tinting (Track B3 Parity)
  if (vTintFlag > 0.5) {
    if (vTintFlag < 1.5) {
      // Valid placement: crisp emerald aura
      lit = mix(lit, vec3(0.32, 1.18, 0.62), 0.42);
    } else if (vTintFlag < 2.5) {
      // Blocked placement: warm crimson warning
      lit = mix(lit, vec3(1.25, 0.26, 0.24), 0.52);
    } else if (vTintFlag < 3.5) {
      // Selected building: golden highlight rim
      lit = lit * 1.12 + vec3(0.16, 0.12, 0.02);
    } else {
      // Bulldoze hover: warning amber-crimson pulse
      lit = mix(lit, vec3(1.30, 0.36, 0.18), 0.48);
    }
  }

  float outA = tex.a * vAlpha;
  fragColor = vec4(lit * outA, outA);
}
`,Qt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // [-0.5..0.5] x [-0.5..0.5]
layout(location = 1) in vec3 iPosSize; // [wx, wy, radius]
layout(location = 2) in vec3 iColor;

uniform vec3 uCamera;
uniform vec2 uViewport;

out vec2 vLocal;
out vec3 vColor;

void main() {
  vec2 wp = iPosSize.xy + aQuad * (iPosSize.z * 2.4);
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aQuad * 2.0;
  vColor = iColor;
}
`,qt=`#version 300 es
precision highp float;
in vec2 vLocal;
in vec3 vColor;
uniform float uIsSnow;
uniform float uWinterSnow;
uniform float uHasParticleAtlas;
uniform sampler2D uParticleAtlas;
out vec4 fragColor;

vec4 sampleAtlasCell(int cellIdx, vec2 localPt, float rotRad) {
  float c = cos(rotRad);
  float s = sin(rotRad);
  vec2 rotP = vec2(localPt.x * c - localPt.y * s, localPt.x * s + localPt.y * c);
  vec2 cellUv = rotP * 0.5 + 0.5;
  if (cellUv.x < 0.0 || cellUv.x > 1.0 || cellUv.y < 0.0 || cellUv.y > 1.0) {
    return vec4(0.0);
  }
  float colIdx = float(cellIdx & 3);
  float rowIdx = float(cellIdx >> 2);
  vec2 uv = (vec2(colIdx, rowIdx) + clamp(cellUv, vec2(0.02), vec2(0.98))) * 0.25;
  return texture(uParticleAtlas, uv);
}

void main() {
  // Dual-blend premultiplied output (blendFunc ONE, ONE_MINUS_SRC_ALPHA):
  // - Alpha-blended particles (footprints, smoke, snow, petals/leaves): vec4(rgb * a, a)
  // - Additive HDR glowing motes (fireflies, Floo sparks): vec4(rgb * a, 0.0)

  // 1) World-space fading snow / rain-mud footprints behind walking villagers (vColor = [-2.0, alpha, angleRad])
  if (vColor.x < -1.5) {
    vec3 printTint = mix(vec3(0.36, 0.27, 0.18), vec3(0.56, 0.70, 0.88), uWinterSnow);
    if (uHasParticleAtlas > 0.5) {
      vec4 tex = sampleAtlasCell(13, vLocal, vColor.z);
      float a = tex.a * vColor.y;
      if (a < 0.01) discard;
      fragColor = vec4(printTint * a, a);
    } else {
      float d = length(vLocal * vec2(1.25, 0.9));
      if (d > 1.0) discard;
      float a = smoothstep(1.0, 0.2, d) * vColor.y * 0.65;
      fragColor = vec4(printTint * a, a);
    }
    return;
  }

  // 2) Painterly rising chimney smoke / bakery steam puff (vColor = [-1.0, alpha, warmth])
  if (vColor.x < -0.5) {
    vec3 smokeCol = mix(vec3(0.92, 0.90, 0.88), vec3(1.0, 0.90, 0.76), vColor.z);
    if (uHasParticleAtlas > 0.5) {
      int smokeCell = int(floor(fract(vColor.z * 7.3) * 4.0));
      vec4 tex = sampleAtlasCell(smokeCell, vLocal, vColor.z * 6.283);
      float a = tex.a * vColor.y;
      if (a < 0.01) discard;
      vec3 outCol = mix(tex.rgb * smokeCol, smokeCol, 0.35);
      fragColor = vec4(outCol * a, a);
    } else {
      float d = length(vLocal);
      if (d > 1.0) discard;
      float puff = pow(1.0 - d, 1.85) * vColor.y;
      fragColor = vec4(smokeCol * puff, puff);
    }
    return;
  }

  // 2b) Forced Additive HDR Magic Sparkles (Map Easter Eggs: Ford Anglia exhaust, golden pollen, starbursts — bypasses uIsSnow!)
  if (vColor.x > 5.0) {
    vec3 hdrCol = vec3(vColor.x - 6.0, vColor.y, vColor.z);
    if (uHasParticleAtlas > 0.5) {
      vec4 tex = sampleAtlasCell(7, vLocal, 0.0);
      float a = tex.a;
      if (a < 0.01) discard;
      fragColor = vec4(hdrCol * tex.rgb * a, 0.0);
    } else {
      float d = length(vLocal);
      if (d > 1.0) discard;
      float glow = pow(1.0 - d, 2.2);
      fragColor = vec4(hdrCol * glow, 0.0);
    }
    return;
  }

  // 3) Seasonal painterly Spring blossom petals (vColor.x ~ 3.0) & Autumn maple leaves (vColor.x ~ 4.0)
  if (vColor.x > 2.5) {
    int leafCell = vColor.x > 3.5 ? 9 : 8;
    float spin = vColor.y * 6.2831853;
    float aScale = vColor.z;
    if (uHasParticleAtlas > 0.5) {
      vec4 tex = sampleAtlasCell(leafCell, vLocal, spin);
      float a = tex.a * aScale;
      if (a < 0.015) discard;
      fragColor = vec4(tex.rgb * a, a);
    } else {
      float d = length(vLocal * vec2(1.4, 0.9));
      if (d > 1.0) discard;
      vec3 fallbackCol = leafCell == 9 ? vec3(0.92, 0.56, 0.22) : vec3(1.0, 0.84, 0.88);
      float a = smoothstep(1.0, 0.2, d) * aScale;
      fragColor = vec4(fallbackCol * a, a);
    }
    return;
  }

  // 4) Winter crystalline snowflakes (vColor = [spinPhase, styleSeed, alpha])
  if (uIsSnow > 0.5) {
    if (uHasParticleAtlas > 0.5) {
      int snowCell = vColor.y < 0.28 ? 4 : (vColor.y < 0.52 ? 5 : 6);
      vec4 tex = sampleAtlasCell(snowCell, vLocal, vColor.x * 6.2831853);
      float a = tex.a * vColor.z;
      if (a < 0.015) discard;
      fragColor = vec4(tex.rgb * a, a);
      return;
    }
    float d = length(vLocal);
    if (d > 1.0) discard;
    float style = vColor.y;
    vec2 pBody = vLocal + vec2(0.06, 0.08);
    vec2 pShadow = vLocal - vec2(0.14, 0.18);
    if (style < 0.36) {
      float angB = atan(pBody.y, pBody.x) + vColor.x * 6.2831853;
      float starRB = mix(0.22, 0.86, pow(0.5 + 0.5 * cos(angB * 6.0), 2.6));
      float body = 1.0 - smoothstep(starRB * 0.45, starRB, length(pBody));
      float angS = atan(pShadow.y, pShadow.x) + vColor.x * 6.2831853;
      float starRS = mix(0.24, 0.88, pow(0.5 + 0.5 * cos(angS * 6.0), 2.6));
      float sh = (1.0 - smoothstep(starRS * 0.40, starRS, length(pShadow))) * 0.34;
      float alpha = clamp(body * 0.96 + sh * (1.0 - body), 0.0, 1.0) * vColor.z;
      vec3 col = mix(vec3(0.45, 0.66, 0.88), vec3(1.0, 1.0, 1.0), clamp(body * 1.15, 0.0, 1.0));
      fragColor = vec4(col * alpha, alpha);
    } else {
      float body = 1.0 - smoothstep(0.22, 0.62, length(pBody));
      float sh = (1.0 - smoothstep(0.20, 0.66, length(pShadow))) * 0.30;
      float alpha = clamp(body * 0.94 + sh * (1.0 - body), 0.0, 1.0) * vColor.z;
      vec3 col = mix(vec3(0.48, 0.69, 0.90), vec3(1.0, 1.0, 1.0), clamp(body * 1.15, 0.0, 1.0));
      fragColor = vec4(col * alpha, alpha);
    }
    return;
  }

  // 5) Additive HDR Fireflies & Floo Emerald Sparks (alpha = 0.0 -> pure additive glow!)
  if (uHasParticleAtlas > 0.5) {
    vec4 tex = sampleAtlasCell(7, vLocal, 0.0);
    float a = tex.a;
    if (a < 0.01) discard;
    fragColor = vec4(vColor * tex.rgb * a, 0.0);
  } else {
    float d = length(vLocal);
    if (d > 1.0) discard;
    float glow = pow(1.0 - d, 2.4);
    fragColor = vec4(vColor * glow, 0.0);
  }
}
`,Zt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
out vec4 fragColor;

void main() {
  vec3 c = texture(uScene, vUv).rgb;
  float brightness = max(max(c.r, c.g), c.b);
  // Threshold > 1.12 ensures white painted walls in daylight NEVER bleed milky haze; only true HDR lights bloom!
  float soft = clamp((brightness - 1.12) / 0.85, 0.0, 1.9);
  fragColor = vec4(c * soft * 0.62, 1.0);
}
`,$t=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uOffset;
out vec4 fragColor;

void main() {
  vec3 sum = texture(uTex, vUv).rgb * 0.28;
  sum += texture(uTex, vUv + vec2(uOffset.x, uOffset.y)).rgb * 0.18;
  sum += texture(uTex, vUv + vec2(-uOffset.x, uOffset.y)).rgb * 0.18;
  sum += texture(uTex, vUv + vec2(uOffset.x, -uOffset.y)).rgb * 0.18;
  sum += texture(uTex, vUv + vec2(-uOffset.x, -uOffset.y)).rgb * 0.18;
  fragColor = vec4(sum, 1.0);
}
`,jt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomIntensity;
out vec4 fragColor;

// Preserves 1:1 sRGB blacks & midtones in [0..0.86] so hand-painted outlines never look washed out,
// while smoothly rolling off HDR highlights (> 0.86) without harsh clipping!
vec3 srgbHdrShoulder(vec3 x) {
  const float k = 0.94;
  vec3 over = max(x - k, vec3(0.0));
  vec3 compressed = k + (1.0 - k) * (1.0 - exp(-over / (1.0 - k)));
  return clamp(mix(x, compressed, step(vec3(k), x)), 0.0, 1.0);
}

void main() {
  vec3 hdr = texture(uScene, vUv).rgb;
  vec3 bloom = texture(uBloom, vUv).rgb * uBloomIntensity;
  vec3 combined = hdr + bloom;

  // Bright, unvignetted Playrix-style composite (zero corner darkening or shadow crush!)
  vec3 col = srgbHdrShoulder(combined);
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = clamp(mix(vec3(lum), col, 1.06), 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`;class no{constructor(e,o){n(this,"canvas");n(this,"gpuDevice");n(this,"gl");n(this,"sprites");n(this,"snapshot",new Ve);n(this,"spineAdapter");n(this,"materialMaps",new pt);n(this,"gpuCompressedSupport");n(this,"ktx2ActiveFamily",null);n(this,"spriteAtlasRects",new Map);n(this,"rangeSlices",[]);n(this,"bakeNormalProg");n(this,"skyProg");n(this,"terrainProg");n(this,"waterProg");n(this,"grassProg");n(this,"shadowProg");n(this,"sceneProg");n(this,"particleProg");n(this,"bloomExtractProg");n(this,"bloomBlurProg");n(this,"compositeProg");n(this,"emptyVao");n(this,"diamondBuf");n(this,"uprightBuf");n(this,"centeredBuf");n(this,"terrainVao");n(this,"terrainInstanceBuf");n(this,"waterVao");n(this,"waterInstanceBuf");n(this,"grassVao");n(this,"grassInstanceBuf");n(this,"sceneVao");n(this,"sceneInstanceBuf");n(this,"particleVao");n(this,"particleInstanceBuf");n(this,"albedoArrayTex");n(this,"normalEmissiveArrayTex");n(this,"bakeFbo");n(this,"uvTableTex");n(this,"particleAtlasTex",null);n(this,"particleAtlasImg",null);n(this,"particleAtlasReady",!1);n(this,"uvTableData",new Float32Array(ee*2*4));n(this,"uvTableDirty",!1);n(this,"albedoMipDirty",!1);n(this,"hasGeneratedInitialMipmaps",!1);n(this,"framesSinceLastMipGen",0);n(this,"uploadsThisFrame",0);n(this,"frameUploadBudget",Number.POSITIVE_INFINITY);n(this,"initialPackDone",!1);n(this,"spriteHandles",new Map);n(this,"overflowedSpriteKeys",new Set);n(this,"dynamicShelfExhausted",!1);n(this,"shelf",{layer:0,curX:G,curY:G,rowH:0});n(this,"uploadScratchCanvas");n(this,"uploadScratchCtx");n(this,"unlockedZonesScratch",new Set);n(this,"atlasBudget");n(this,"nextSpriteId",0);n(this,"contextRestoreCount",0);n(this,"observedCssW",0);n(this,"observedCssH",0);n(this,"resizeObserver",null);n(this,"useHalfFloatFbo");n(this,"fboW",0);n(this,"fboH",0);n(this,"sceneFbo",null);n(this,"sceneColorTex",null);n(this,"bloomFboA",null);n(this,"bloomTexA",null);n(this,"bloomFboB",null);n(this,"bloomTexB",null);n(this,"uploadedStaticGen",-1);n(this,"uniformLocs",new WeakMap);n(this,"lightPosUniform",new Float32Array(64));n(this,"lightColUniform",new Float32Array(64));n(this,"sunShadowScratch",tt());n(this,"waterReflScratch",Le());n(this,"shadowTintUniform",new Float32Array(3));n(this,"fordPoseScratch",ot());n(this,"owlPoseScratch",at());n(this,"cachedReducedMotion",null);n(this,"reducedMotionMq",null);n(this,"handleReducedMotionChange",e=>{this.cachedReducedMotion=e.matches});n(this,"fpsAccumMs",0);n(this,"fpsFrames",0);n(this,"currentFps",60);n(this,"lastFrameTs",0);n(this,"stats",{backend:"webgl2",fps:60,cpuCollectMs:0,drawCalls:0,terrainTiles:0,waterTiles:0,grassInstances:0,sortedSprites:0,particleInstances:0,activeLights:0,atlasLayers:1,atlasSpritesPacked:0,vramEstimateMb:0});this.canvas=e,this.sprites=o,this.gpuDevice=new ut({canvas:e,preserveDrawingBuffer:!1,onContextRestored:()=>{this.handleContextRestored()}});const a=this.gpuDevice.gl;this.gl=a;const s=Ne();if(this.atlasBudget=Ft(s,this.gpuDevice.supportsHalfFloatHdr),this.useHalfFloatFbo=this.atlasBudget.useHalfFloatFbo,this.gpuCompressedSupport=xt(a),this.spineAdapter=new Pt(a),this.materialMaps.setCacheLimits(s?{maxCachedEntries:28,maxConcurrentLoads:3}:{maxCachedEntries:64,maxConcurrentLoads:6}),this.materialMaps.onMaterialReady=c=>{this.uploadAuthoredMaterialForKey(c)},this.materialMaps.preloadManifest(),this.tryPreloadKtx2AtlasBundle(),this.preloadParticleAtlas(),this.uploadScratchCanvas=document.createElement("canvas"),this.uploadScratchCanvas.width=256,this.uploadScratchCanvas.height=256,this.uploadScratchCtx=this.uploadScratchCanvas.getContext("2d"),typeof ResizeObserver<"u"&&typeof Element<"u"){const c=e.parentElement??e;c instanceof Element&&(this.resizeObserver=new ResizeObserver(r=>{for(const t of r){const f=t.contentRect;f.width>0&&f.height>0&&(this.observedCssW=f.width,this.observedCssH=f.height)}}),this.resizeObserver.observe(c))}this.initGpuResources()}isReducedMotion(){if(this.cachedReducedMotion===null){const e=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):void 0;this.cachedReducedMotion=!!e?.matches,e&&!this.reducedMotionMq&&(this.reducedMotionMq=e,e.addEventListener?.("change",this.handleReducedMotionChange))}return this.cachedReducedMotion}getAtlasBudget(){return this.atlasBudget}getContextRestoreCount(){return this.contextRestoreCount}handleContextRestored(){this.contextRestoreCount+=1,this.uniformLocs=new WeakMap,this.fboW=0,this.fboH=0,this.sceneFbo=null,this.sceneColorTex=null,this.bloomFboA=null,this.bloomTexA=null,this.bloomFboB=null,this.bloomTexB=null,this.uploadedStaticGen=-1,this.particleAtlasTex=null,this.particleAtlasReady=!1,this.ktx2ActiveFamily=null,this.invalidateSpriteAtlas(),this.initGpuResources(),this.particleAtlasImg&&this.uploadParticleAtlasTexture(this.particleAtlasImg),this.spineAdapter.rebuildGpuResources()}initGpuResources(){const e=this.gl;this.bakeNormalProg=O(e,ae,Bt),this.skyProg=O(e,ae,It),this.terrainProg=O(e,Wt,kt),this.waterProg=O(e,Nt,Gt),this.grassProg=O(e,Ht,Xt),this.shadowProg=O(e,Ot,zt),this.sceneProg=O(e,Yt,Kt),this.particleProg=O(e,Qt,qt),this.bloomExtractProg=O(e,ae,Zt),this.bloomBlurProg=O(e,ae,$t),this.compositeProg=O(e,ae,jt),this.emptyVao=e.createVertexArray();const o=new Float32Array([-1,0,0,-1,0,1,1,0]),a=e.createBuffer();this.diamondBuf=a,e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,o,e.STATIC_DRAW),this.terrainVao=e.createVertexArray(),this.terrainInstanceBuf=e.createBuffer(),e.bindVertexArray(this.terrainVao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.terrainInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,ie*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,ie*4,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,ie*4,20),e.vertexAttribDivisor(3,1),this.waterVao=e.createVertexArray(),this.waterInstanceBuf=e.createBuffer(),e.bindVertexArray(this.waterVao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.waterInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,ce*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ce*4,8),e.vertexAttribDivisor(2,1);const s=new Float32Array([-.5,0,.5,0,-.5,1,.5,1]),c=e.createBuffer();this.uprightBuf=c,e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),this.grassVao=e.createVertexArray(),this.grassInstanceBuf=e.createBuffer(),e.bindVertexArray(this.grassVao),e.bindBuffer(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.grassInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,ue*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ue*4,8),e.vertexAttribDivisor(2,1),this.sceneVao=e.createVertexArray(),this.sceneInstanceBuf=e.createBuffer(),e.bindVertexArray(this.sceneVao),e.bindBuffer(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.sceneInstanceBuf),e.bufferData(e.ARRAY_BUFFER,this.snapshot.sceneData.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,j*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,j*4,16),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,j*4,32),e.vertexAttribDivisor(3,1);const r=new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),t=e.createBuffer();this.centeredBuf=t,e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),this.particleVao=e.createVertexArray(),this.particleInstanceBuf=e.createBuffer(),e.bindVertexArray(this.particleVao),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.particleInstanceBuf),e.bufferData(e.ARRAY_BUFFER,this.snapshot.particleData.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,J*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,J*4,12),e.vertexAttribDivisor(2,1),e.bindVertexArray(null);const{atlasSize:f,normalAtlasSize:d,atlasLayers:m,albedoMipLevels:l}=this.atlasBudget;this.albedoArrayTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.albedoArrayTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,l,e.RGBA8,f,f,m),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.normalEmissiveArrayTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,d,d,m),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bakeFbo=e.createFramebuffer(),this.uvTableTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.uvTableTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,ee,2,0,e.RGBA,e.FLOAT,this.uvTableData),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}uLoc(e,o){let a=this.uniformLocs.get(e);a||(a=new Map,this.uniformLocs.set(e,a));let s=a.get(o);return s===void 0&&(s=this.gl.getUniformLocation(e,o),a.set(o,s)),s}async tryPreloadKtx2AtlasBundle(){if(!(typeof fetch>"u"))try{const e=typeof import.meta<"u"&&"/game/trang-trai-hang-soc/",o=e&&e!=="/"?e.endsWith("/")?e:`${e}/`:"/game/trang-trai-hang-soc/",a=pe(`${o}atlases/atlas-manifest.json`,Ge()),s=await fetch(a,{cache:"no-cache"});if(!s.ok)return;const c=await s.json();if(c.layers<=0||c.atlasSize!==E)return;const r=this.gl;let t=null,f=!1;const d=this.gpuCompressedSupport.preferredFamily!=="rgba8-fallback"?At(c,this.gpuCompressedSupport):null;if(d){const l=await Promise.all(d.urls.slice(0,c.layers).map(async h=>{const u=await fetch(pe(`${o}atlases/${h}`,c.buildHash),{cache:"default"});return u.ok?u.arrayBuffer():null}));if(!l.some(h=>!h)){const h=Math.max(1,Math.min(c.ktx2MipLevels??Pe,12)),u=r.createTexture();if(u){r.bindTexture(r.TEXTURE_2D_ARRAY,u),r.texStorage3D(r.TEXTURE_2D_ARRAY,h,d.internalFormat,c.atlasSize,c.atlasSize,c.layers),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let v=!0;for(let T=0;T<c.layers;T++)if(!St(r,u,T,d.internalFormat,l[T])){v=!1;break}v?(r.deleteTexture(this.albedoArrayTex),this.albedoArrayTex=u,this.ktx2ActiveFamily=d.family,t=c.entries,f=!0):r.deleteTexture(u)}}}if(!t&&Array.isArray(c.pages)&&c.pages.length>0){if(c.layers>this.atlasBudget.atlasLayers)return;const l=await He({manifest:c,baseUrl:o});if(!l)return;const{uploadedLayers:h,entries:u}=Xe(r,this.albedoArrayTex,l,this.atlasBudget.atlasLayers);if(l.dispose(),h<=0||u.length===0)return;h>=this.atlasBudget.atlasLayers?(this.dynamicShelfExhausted=!0,this.shelf.layer=this.atlasBudget.atlasLayers-1,this.shelf.curX=E,this.shelf.curY=E,this.shelf.rowH=0):(this.dynamicShelfExhausted=!1,this.shelf.layer=h,this.shelf.curX=G,this.shelf.curY=G,this.shelf.rowH=0),t=u}if(!t||t.length===0)return;this.spriteHandles.clear(),this.spriteAtlasRects.clear(),this.overflowedSpriteKeys.clear(),this.uvTableData.fill(0),this.nextSpriteId=0;for(const l of t){if(this.nextSpriteId>=ee)break;const h=this.nextSpriteId++,u=h*4;this.uvTableData[u]=(l.x+.5)/E,this.uvTableData[u+1]=(l.y+.5)/E,this.uvTableData[u+2]=(l.x+l.w-.5)/E,this.uvTableData[u+3]=(l.y+l.h-.5)/E;const v=(ee+h)*4;this.uvTableData[v]=l.layer,this.uvTableData[v+1]=l.origW/Math.max(1,l.origH),this.uvTableData[v+2]=Te(l.key)?1:0,this.uvTableData[v+3]=we(l.key)?1:0,this.spriteAtlasRects.set(l.key,{x:l.x,y:l.y,pw:l.w,ph:l.h,layer:l.layer}),this.spriteHandles.set(l.key,{id:h,width:l.origW,height:l.origH})}this.uvTableDirty=!0,this.albedoMipDirty=!f,f&&(this.hasGeneratedInitialMipmaps=!0);const m=this.atlasBudget.normalAtlasSize;r.bindFramebuffer(r.FRAMEBUFFER,this.bakeFbo),r.enable(r.SCISSOR_TEST),r.disable(r.BLEND),r.useProgram(this.bakeNormalProg),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D_ARRAY,this.albedoArrayTex),f||r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR),r.uniform1i(this.uLoc(this.bakeNormalProg,"uAlbedo"),0),r.uniform2f(this.uLoc(this.bakeNormalProg,"uTexel"),1/E,1/E),r.viewport(0,0,m,m),r.bindVertexArray(this.emptyVao);try{for(const l of t){if(l.layer>=this.atlasBudget.atlasLayers)continue;const h=he(l.key),u=de(l.key,h),v=Math.max(0,Math.floor(l.x*.5)-1),T=Math.max(0,Math.floor(l.y*.5)-1),R=Math.min(m-v,Math.ceil(l.w*.5)+2),p=Math.min(m-T,Math.ceil(l.h*.5)+2);r.framebufferTextureLayer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,this.normalEmissiveArrayTex,0,l.layer),r.scissor(v,T,R,p),r.uniform1f(this.uLoc(this.bakeNormalProg,"uLayer"),l.layer),r.uniform1i(this.uLoc(this.bakeNormalProg,"uLightingProfile"),h),r.uniform1f(this.uLoc(this.bakeNormalProg,"uBaseSpecular"),u),r.uniform4f(this.uLoc(this.bakeNormalProg,"uSpriteBounds"),l.x/E,l.y/E,l.w/E,l.h/E),r.drawArrays(r.TRIANGLES,0,3)}}finally{f||r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.disable(r.SCISSOR_TEST),r.bindFramebuffer(r.FRAMEBUFFER,null)}}catch{}}preloadParticleAtlas(){if(typeof Image>"u")return;const e=typeof import.meta<"u"&&"/game/trang-trai-hang-soc/",o=e&&e!=="/"?e.endsWith("/")?e:`${e}/`:"/game/trang-trai-hang-soc/",a=new Image;a.decoding="async",a.onload=()=>{a.naturalWidth>0&&(this.particleAtlasImg=a,this.uploadParticleAtlasTexture(a))},a.src=`${o}paintings/fx_particle_atlas.webp`}uploadParticleAtlasTexture(e){const o=this.gl;this.particleAtlasTex&&o.deleteTexture(this.particleAtlasTex);const a=o.createTexture();a&&(o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,a),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.activeTexture(o.TEXTURE0),this.particleAtlasTex=a,this.particleAtlasReady=!0)}getActiveCompressedTextureFamily(){return this.ktx2ActiveFamily??"rgba8-fallback"}invalidateSpriteAtlas(){this.spriteHandles.clear(),this.spriteAtlasRects.clear(),this.overflowedSpriteKeys.clear(),this.dynamicShelfExhausted=!1,this.shelf.layer=0,this.shelf.curX=G,this.shelf.curY=G,this.shelf.rowH=0,this.nextSpriteId=0,this.uvTableData.fill(0),this.uvTableDirty=!0,this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!1,this.framesSinceLastMipGen=0,this.initialPackDone=!1}resolve(e){const o=this.spriteHandles.get(e);if(o)return o;if(this.overflowedSpriteKeys.has(e))return;if(this.nextSpriteId>=ee){this.overflowedSpriteKeys.add(e);return}if(this.uploadsThisFrame>=this.frameUploadBudget)return;if(e.startsWith("conn:")){const s=e.split(":"),c=s[1],r=Number(s[2]??0);if(c&&Number.isFinite(r)&&r>0){const t=this.sprites.getConnectedFarmlandSprite(c,r,372);if(t)return this.packSpriteIntoArray(e,t)}return}if(!this.sprites.isLoaded(e)){this.sprites.requestLazy(e);return}const a=this.sprites.get(e);if(a)return this.packSpriteIntoArray(e,a)}packSpriteIntoArray(e,o){if(this.ktx2ActiveFamily!==null)return;if(this.dynamicShelfExhausted){this.overflowedSpriteKeys.add(e);return}const a=o.width,s=o.height;if(!a||!s)return;const c=Dt(e,this.atlasBudget.spriteMaxDim),r=Math.min(1,c/Math.max(a,s)),t=Math.max(4,Math.round(a*r)),f=Math.max(4,Math.round(s*r));if(this.shelf.curX+t+G>E&&(this.shelf.curX=G,this.shelf.curY+=this.shelf.rowH+G,this.shelf.rowH=0),this.shelf.curY+f+G>E){if(this.shelf.layer+1>=this.atlasBudget.atlasLayers){this.overflowedSpriteKeys.add(e);return}this.shelf.layer+=1,this.shelf.curX=G,this.shelf.curY=G,this.shelf.rowH=0}const d=this.shelf.curX,m=this.shelf.curY,l=this.shelf.layer;this.shelf.curX+=t+G,this.shelf.rowH=Math.max(this.shelf.rowH,f);const h=this.gl;let u=o;r<1&&(this.uploadScratchCanvas.width!==t||this.uploadScratchCanvas.height!==f?(this.uploadScratchCanvas.width=t,this.uploadScratchCanvas.height=f):this.uploadScratchCtx.clearRect(0,0,t,f),this.uploadScratchCtx.imageSmoothingEnabled=!0,this.uploadScratchCtx.imageSmoothingQuality="high",this.uploadScratchCtx.drawImage(o,0,0,t,f),u=this.uploadScratchCanvas),h.bindTexture(h.TEXTURE_2D_ARRAY,this.albedoArrayTex),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),h.texSubImage3D(h.TEXTURE_2D_ARRAY,0,d,m,l,t,f,1,h.RGBA,h.UNSIGNED_BYTE,u),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),this.albedoMipDirty=!0,this.uploadsThisFrame+=1;const v=this.atlasBudget.normalAtlasSize,T=he(e),R=de(e,T);if(this.spriteAtlasRects.set(e,{x:d,y:m,pw:t,ph:f,layer:l}),!this.uploadAuthoredMaterialForKey(e)){this.materialMaps.requestLoad(e);const B=Math.max(0,Math.floor(d*.5)-1),w=Math.max(0,Math.floor(m*.5)-1),U=Math.min(v-B,Math.ceil(t*.5)+2),L=Math.min(v-w,Math.ceil(f*.5)+2);h.bindFramebuffer(h.FRAMEBUFFER,this.bakeFbo),h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,this.normalEmissiveArrayTex,0,l),h.enable(h.SCISSOR_TEST),h.scissor(B,w,U,L),h.disable(h.BLEND),h.useProgram(this.bakeNormalProg),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D_ARRAY,this.albedoArrayTex),h.texParameteri(h.TEXTURE_2D_ARRAY,h.TEXTURE_MIN_FILTER,h.LINEAR),h.uniform1i(this.uLoc(this.bakeNormalProg,"uAlbedo"),0),h.uniform1f(this.uLoc(this.bakeNormalProg,"uLayer"),l),h.uniform2f(this.uLoc(this.bakeNormalProg,"uTexel"),1/E,1/E),h.uniform1i(this.uLoc(this.bakeNormalProg,"uLightingProfile"),T),h.uniform1f(this.uLoc(this.bakeNormalProg,"uBaseSpecular"),R),h.uniform4f(this.uLoc(this.bakeNormalProg,"uSpriteBounds"),d/E,m/E,t/E,f/E),h.viewport(0,0,v,v),h.bindVertexArray(this.emptyVao),h.drawArrays(h.TRIANGLES,0,3),h.texParameteri(h.TEXTURE_2D_ARRAY,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR),h.disable(h.SCISSOR_TEST),h.bindFramebuffer(h.FRAMEBUFFER,null)}const g=this.nextSpriteId++,C=g*4;this.uvTableData[C]=(d+.5)/E,this.uvTableData[C+1]=(m+.5)/E,this.uvTableData[C+2]=(d+t-.5)/E,this.uvTableData[C+3]=(m+f-.5)/E;const A=(ee+g)*4;this.uvTableData[A]=l,this.uvTableData[A+1]=a/s,this.uvTableData[A+2]=Te(e)?1:0,this.uvTableData[A+3]=we(e)?1:0,this.uvTableDirty=!0;const x={id:g,width:a,height:s};return this.spriteHandles.set(e,x),x}uploadAuthoredMaterialForKey(e){const o=this.materialMaps.getLoaded(e),a=this.spriteAtlasRects.get(e);if(!o||!a||!o.normalImg&&!o.maskImg)return!1;const s=this.atlasBudget.normalAtlasSize,c=Math.max(0,Math.floor(a.x*.5)),r=Math.max(0,Math.floor(a.y*.5)),t=Math.max(2,Math.min(s-c,Math.ceil(a.pw*.5))),f=Math.max(2,Math.min(s-r,Math.ceil(a.ph*.5))),d=m=>m?(this.uploadScratchCanvas.width!==t||this.uploadScratchCanvas.height!==f?(this.uploadScratchCanvas.width=t,this.uploadScratchCanvas.height=f):this.uploadScratchCtx.clearRect(0,0,t,f),this.uploadScratchCtx.imageSmoothingEnabled=!0,this.uploadScratchCtx.imageSmoothingQuality="high",this.uploadScratchCtx.drawImage(m,0,0,t,f),this.uploadScratchCtx.getImageData(0,0,t,f).data):null;try{const m=d(o.normalImg),l=d(o.maskImg),h=de(e,he(e)),u=dt(m,l,t,f,h),v=this.gl;return v.bindTexture(v.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),v.texSubImage3D(v.TEXTURE_2D_ARRAY,0,c,r,a.layer,t,f,1,v.RGBA,v.UNSIGNED_BYTE,u),!0}catch{return!1}}ensureRenderTargets(e,o){if(this.fboW===e&&this.fboH===o&&this.sceneFbo)return;const a=this.gl;this.fboW=e,this.fboH=o;const s=(l,h)=>{l&&a.deleteFramebuffer(l),h&&a.deleteTexture(h)};s(this.sceneFbo,this.sceneColorTex),s(this.bloomFboA,this.bloomTexA),s(this.bloomFboB,this.bloomTexB);const c=(l,h)=>{const u=a.createTexture();a.bindTexture(a.TEXTURE_2D,u),this.useHalfFloatFbo?a.texImage2D(a.TEXTURE_2D,0,a.RGBA16F,l,h,0,a.RGBA,a.HALF_FLOAT,null):a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,l,h,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const v=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,v),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,u,0),{fbo:v,tex:u}},r=Math.max(2,e>>1),t=Math.max(2,o>>1),f=c(e,o);this.sceneFbo=f.fbo,this.sceneColorTex=f.tex;const d=c(r,t);this.bloomFboA=d.fbo,this.bloomTexA=d.tex;const m=c(r,t);this.bloomFboB=m.fbo,this.bloomTexB=m.tex,a.bindFramebuffer(a.FRAMEBUFFER,null)}drawInstancedSceneRange(e,o){if(o<=0)return;const a=this.gl,s=e*j*4;a.bindBuffer(a.ARRAY_BUFFER,this.sceneInstanceBuf),a.vertexAttribPointer(1,4,a.FLOAT,!1,j*4,s),a.vertexAttribPointer(2,4,a.FLOAT,!1,j*4,s+16),a.vertexAttribPointer(3,4,a.FLOAT,!1,j*4,s+32),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,o)}syncInteractiveHotspots(e,o,a,s,c,r,t){t.length=0;const f=o.viewRot??0,d=Math.max(.25,o.zoom),m=e.getActiveFestival(),l=this.unlockedZonesScratch;l.clear();for(let u=0;u<e.state.unlockedZones.length;u++)l.add(e.state.unlockedZones[u]);if(!e.state.sandboxMode&&!e.isVisitingNeighbor)for(const u of Be){if(l.has(u.id))continue;const v=(u.x1+u.x2+1)*.5,T=(u.y1+u.y2+1)*.5,R=je(v,T,o,a,s,14);if(R.sx>=-140&&R.sx<=a+140&&R.sy>=-100&&R.sy<=s+100){const p=Math.max(186,Math.ceil((u.name.length+3)*7.5)+28),g=Ze(R.sx,R.sy,p,56,a,s);t.push({kind:"zone_plaque",id:u.id,sx:g.sx,sy:g.sy,radius:Math.max(36,56*Math.min(1,d+.15))})}}const h=e.isVisitingNeighbor?[]:e.ensureNeighborSocial().homeLanternMarks;for(const u of e.state.buildings){const v=ye(u.itemId);if(!v)continue;const{bw:T,bh:R}=e.getBuildingFootprint(v,u.rotation),{rx0:p,ry0:g,rbw:C,rbh:A}=Je(u.gx,u.gy,T,R,f),x=e.grid[u.gy]?.[u.gx]?.elevation??0,B=(p-g+(C-A)*.5)*(re*.5),w=(p+C+g+A)*(me*.5)-x*ge,U=a*.5+(B-o.x)*d,L=s*.5+(w-o.y)*d;if(U<-220||U>a+220||L<-60||L>s+280)continue;const Q=(T+R)*(re*.5)*d,Z=c<u.constructEndsAt?1.04:Oe(v),D=c<u.constructEndsAt?"prop_construction_site":v.isFarmlandPlot?ze(e.getPlotEffectiveSoilTier(u),!1):Ye(Ke(v.id,v.spriteKey),u.stars),$=D?this.sprites.get(D):void 0,I=Math.max(28,Q*Z),W=$?I*($.height/$.width):Math.max(26,(v.connectableGroup?.55:1.05)*Q),q=L-W*.45,k=et(u.rotation,f,v.width!==v.height,!!v.connectableGroup);if(t.push({kind:"building",id:u.uid,sx:U,sy:q,radius:Math.max(26,Math.max(I,W)*.52),spriteKey:D,flipX:k,boxLeft:U-I*.5,boxTop:L-W+4*d,boxW:I,boxH:W}),e.isVisitingNeighbor){e.getVisitedBuildingHelpStatus(u).canHelp&&t.push({kind:"neighbor_help",id:u.uid,sx:U,sy:L-W*.85,radius:Math.max(22,28*d)});continue}const oe=Qe(u,v,c,m,r===u.uid);oe?.interactiveHotspotKind&&t.push({kind:oe.interactiveHotspotKind,id:u.uid,sx:U,sy:L-W*.82,radius:Math.max(22,28*d)}),((u.readyBubbles??0)>0||(u.readyFarmGoods?.length??0)>0)&&t.push({kind:"bubble",id:u.uid,sx:U,sy:L-W*.88,radius:Math.max(24,30*d)});const z=h.find(Y=>Y.buildingUid===u.uid);z&&t.push({kind:"home_lantern",id:z.id,sx:U,sy:L-W*.92,radius:Math.max(22,28*d)})}for(const u of e.villagers){const v=te(u.gx,u.gy,f),T=Math.max(0,Math.min(71,Math.floor(u.gx))),R=Math.max(0,Math.min(71,Math.floor(u.gy))),p=e.grid[R]?.[T]?.elevation??0,g=a*.5+(v.wx-o.x)*d,C=s*.5+(v.wy-p*ge-24-o.y)*d;g>=-60&&g<=a+60&&C>=-60&&C<=s+60&&t.push({kind:"villager",id:u.id,sx:g,sy:C,radius:Math.max(20,26*d)})}for(const u of e.escapedCreatures){const v=te(u.gx,u.gy,f),T=a*.5+(v.wx-o.x)*d,R=s*.5+(v.wy-18-o.y)*d;t.push({kind:"escaped",id:u.id,sx:T,sy:R,radius:Math.max(22,28*d)})}}renderFrame(e,o,a,s,c,r){if(this.gpuDevice.contextLost)return;const t=this.gl,f=ct[a.qualityTier];let d=this.observedCssW,m=this.observedCssH;(d<=0||m<=0)&&(d=Math.max(1,this.canvas.parentElement?.clientWidth||window.innerWidth),m=Math.max(1,this.canvas.parentElement?.clientHeight||window.innerHeight),this.observedCssW=d,this.observedCssH=m);const l=r?.adaptiveDprCap?Math.min(f.dprCap,r.adaptiveDprCap):f.dprCap,h=Math.min(l,window.devicePixelRatio||1),u=Math.max(2,Math.round(d*h)),v=Math.max(2,Math.round(m*h));if((this.canvas.width!==u||this.canvas.height!==v)&&(this.canvas.width=u,this.canvas.height=v),this.lastFrameTs>0){const S=c-this.lastFrameTs;S>0&&S<250&&(this.fpsAccumMs+=S,this.fpsFrames+=1,this.fpsAccumMs>=350&&(this.currentFps=Math.round(this.fpsFrames*1e3/this.fpsAccumMs),this.fpsAccumMs=0,this.fpsFrames=0))}this.lastFrameTs=c;const T=performance.now();this.uploadsThisFrame=0,this.frameUploadBudget=this.initialPackDone?Ut:Number.POSITIVE_INFINITY,this.snapshot.collect(e,o,d,m,c,this,f.maxGrassInstances,f.maxPointLights,s,a.lumosWandEnabled,r),this.frameUploadBudget=Number.POSITIVE_INFINITY,!this.initialPackDone&&this.nextSpriteId>0&&(this.initialPackDone=!0),r?.hotspotsOut&&this.syncInteractiveHotspots(e,o,d,m,c,r.selectedBuildingUid??null,r.hotspotsOut);const R=performance.now()-T;if(this.albedoMipDirty){this.framesSinceLastMipGen+=1;const S=!this.hasGeneratedInitialMipmaps||this.uploadsThisFrame===0||this.framesSinceLastMipGen>=Mt;t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),S?(t.generateMipmap(t.TEXTURE_2D_ARRAY),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!0,this.framesSinceLastMipGen=0):t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR)}this.uvTableDirty&&(t.bindTexture(t.TEXTURE_2D,this.uvTableTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,ee,2,t.RGBA,t.FLOAT,this.uvTableData),this.uvTableDirty=!1),this.uploadedStaticGen!==this.snapshot.staticDirtyGeneration&&(this.uploadedStaticGen=this.snapshot.staticDirtyGeneration,t.bindBuffer(t.ARRAY_BUFFER,this.terrainInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.terrainData.subarray(0,this.snapshot.terrainCount*ie),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.waterInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.waterData.subarray(0,this.snapshot.waterCount*ce),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.grassInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.grassData.subarray(0,this.snapshot.grassCount*ue),t.STATIC_DRAW)),this.snapshot.sceneCount>0&&(t.bindBuffer(t.ARRAY_BUFFER,this.sceneInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.sceneData.subarray(0,this.snapshot.sceneCount*j))),this.snapshot.particleCount>0&&(t.bindBuffer(t.ARRAY_BUFFER,this.particleInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.particleData.subarray(0,this.snapshot.particleCount*J)));let p=this.snapshot.lightCount;for(let S=0;S<p;S++){const b=S*$e,V=S*4;this.lightPosUniform[V]=this.snapshot.lightData[b],this.lightPosUniform[V+1]=this.snapshot.lightData[b+1],this.lightPosUniform[V+2]=this.snapshot.lightData[b+2],this.lightPosUniform[V+3]=this.snapshot.lightData[b+3],this.lightColUniform[V]=this.snapshot.lightData[b+4],this.lightColUniform[V+1]=this.snapshot.lightData[b+5],this.lightColUniform[V+2]=this.snapshot.lightData[b+6],this.lightColUniform[V+3]=this.snapshot.lightData[b+7]}const g=this.isReducedMotion(),C=it.getActiveEffects();let A=this.snapshot.particleCount;if(C.length>0){const S=o.viewRot??0,b=this.snapshot.particleData;for(let V=0;V<C.length;V++){const _=C[V];if(_.kind==="ford_anglia_flyover"){const M=xe(_,this.fordPoseScratch,g?.05:void 0),F=te(M.gx,M.gy,S);if(p<16&&M.alpha>.05){const y=p*4;this.lightPosUniform[y]=F.wx,this.lightPosUniform[y+1]=F.wy,this.lightPosUniform[y+2]=M.altPx*.65,this.lightPosUniform[y+3]=225,this.lightColUniform[y]=.42,this.lightColUniform[y+1]=.96,this.lightColUniform[y+2]=.88,this.lightColUniform[y+3]=1.25*M.alpha,p++}if(!g)for(let y=1;y<=8&&A<fe;y++){const P=M.progress-y*.016;if(P<=.01)continue;const K=xe(_,this.fordPoseScratch,P),H=te(K.gx,K.gy,S),X=A*J,N=1-y/9;b[X]=H.wx+Math.sin(y*2.7+_.elapsedSec*8)*6,b[X+1]=H.wy-K.altPx+Math.cos(y*2.1+_.elapsedSec*7)*4,b[X+2]=4.5+N*4.5,y%2===0?(b[X+3]=6+.35*N,b[X+4]=1.65*N,b[X+5]=1.45*N):(b[X+3]=6+1.75*N,b[X+4]=1.4*N,b[X+5]=.42*N),A++}}else if(_.kind==="owl_flock"){const M=Math.min(1,_.elapsedSec/Math.max(.001,_.durationSec)),F=Math.sin(M*Math.PI);if(!g&&F>.05)for(let y=0;y<rt&&A<fe;y++){const P=st(_,y,this.owlPoseScratch,!1);if(P.alpha<=.05)continue;const K=te(P.gx,P.gy,S),H=A*J;b[H]=K.wx,b[H+1]=K.wy-P.altPx,b[H+2]=3.8+P.scale*2.2,b[H+3]=6+1.35*P.alpha,b[H+4]=1.25*P.alpha,b[H+5]=.92*P.alpha,A++}}else if(_.kind==="windmill_gust"||_.kind==="burrow_clock_chime"){const M=Math.min(1,_.elapsedSec/Math.max(.001,_.durationSec)),F=Math.sin(M*Math.PI),y=te(_.originGx,_.originGy,S);if(p<16&&F>.05){const P=p*4;this.lightPosUniform[P]=y.wx,this.lightPosUniform[P+1]=y.wy,this.lightPosUniform[P+2]=52,this.lightPosUniform[P+3]=_.kind==="windmill_gust"?210:190,this.lightColUniform[P]=1,this.lightColUniform[P+1]=.84,this.lightColUniform[P+2]=.36,this.lightColUniform[P+3]=1.15*F,p++}if(!g&&F>.05){const P=_.kind==="windmill_gust"?10:8;for(let K=0;K<P&&A<fe;K++){const H=K/P*Math.PI*2+_.seed+M*3.8,X=16+M*(_.kind==="windmill_gust"?76:48),N=A*J;b[N]=y.wx+Math.cos(H)*X,b[N+1]=y.wy-(42+M*36)+Math.sin(H)*X*.45,b[N+2]=3.8+F*3.4,b[N+3]=6+1.85*F,b[N+4]=1.45*F,b[N+5]=.4*F,A++}}}}A>this.snapshot.particleCount&&(this.snapshot.particleCount=A,t.bindBuffer(t.ARRAY_BUFFER,this.particleInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.particleData.subarray(0,A*J)))}const x=this.snapshot.period,B=this.snapshot.weatherKind,w=B==="rain"||B==="storm",U=B==="snow",L=U||this.snapshot.seasonId==="winter"&&!w?1:0,Q=x==="dawn"?0:x==="dusk"?2:x==="night"?3:1,Z=w?1:U||this.snapshot.seasonId==="winter"?2:0;let D=[1.03,1.03,1.01],$=[-.42,-.52,.74],I=[.22,.2,.14],W=.2;x==="dawn"?(D=[1,.97,.92],$=[.68,-.38,.62],I=[.3,.24,.15],W=.3):x==="dusk"?(D=[.92,.85,.89],$=[-.74,-.35,.57],I=[.4,.26,.16],W=.68):x==="night"&&(D=L>.5?[.8,.87,.99]:[.74,.81,.95],$=[.35,-.55,.75],I=[.16,.22,.36],W=.82),w&&(D=[D[0]*.92,D[1]*.94,D[2]*.97],I=[I[0]*.65,I[1]*.68,I[2]*.75],W=Math.max(W,.55));const q=c*.001;let k=0;const oe=1/Math.max(.15,o.zoom),z=o.x-(r?.shakeX??0)*oe,Y=o.y-(r?.shakeY??0)*oe,se=f.bloomEnabled&&a.bloomIntensity>.02;se?(this.ensureRenderTargets(u,v),t.bindFramebuffer(t.FRAMEBUFFER,this.sceneFbo)):t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,u,v),t.disable(t.BLEND),t.useProgram(this.skyProg),t.uniform1f(this.uLoc(this.skyProg,"uTime"),q),t.uniform1i(this.uLoc(this.skyProg,"uPeriod"),Q),t.uniform1i(this.uLoc(this.skyProg,"uWeather"),Z),t.bindVertexArray(this.emptyVao),t.drawArrays(t.TRIANGLES,0,3),k++;const Ce=x==="night"||L>.5?0:w?.055:B==="cloudy"?.13:x==="day"?.11:.095;if(this.snapshot.terrainCount>0&&(t.useProgram(this.terrainProg),t.uniform3f(this.uLoc(this.terrainProg,"uCamera"),z,Y,o.zoom),t.uniform2f(this.uLoc(this.terrainProg,"uViewport"),d,m),t.uniform1f(this.uLoc(this.terrainProg,"uTime"),q),t.uniform1f(this.uLoc(this.terrainProg,"uWinterSnow"),L),t.uniform1f(this.uLoc(this.terrainProg,"uRainWetness"),w?1:0),t.uniform1f(this.uLoc(this.terrainProg,"uCloudShadowStrength"),Ce),t.uniform3fv(this.uLoc(this.terrainProg,"uAmbientTint"),D),t.uniform1i(this.uLoc(this.terrainProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.terrainProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.terrainProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.terrainVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.terrainCount),k++),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),this.snapshot.waterCount>0){const S=Vt(x,B,this.snapshot.seasonId,g,this.waterReflScratch);t.useProgram(this.waterProg),t.uniform3f(this.uLoc(this.waterProg,"uCamera"),z,Y,o.zoom),t.uniform2f(this.uLoc(this.waterProg,"uViewport"),d,m),t.uniform1f(this.uLoc(this.waterProg,"uTime"),g?0:q),t.uniform1f(this.uLoc(this.waterProg,"uWinterSnow"),L),t.uniform3fv(this.uLoc(this.waterProg,"uAmbientTint"),D),t.uniform3fv(this.uLoc(this.waterProg,"uSkyZenithColor"),S.skyZenith),t.uniform3fv(this.uLoc(this.waterProg,"uSkyReflectColor"),S.skyHorizon),t.uniform3fv(this.uLoc(this.waterProg,"uCloudReflectColor"),S.cloudReflect),t.uniform3fv(this.uLoc(this.waterProg,"uSunColor"),I),t.uniform3fv(this.uLoc(this.waterProg,"uWaterSunDir"),S.sunDir),t.uniform4f(this.uLoc(this.waterProg,"uWaterWeatherParams"),S.rainAmount,S.frostSheen,S.glintStrength,S.motionScale),t.uniform1i(this.uLoc(this.waterProg,"uInteractorCount"),this.snapshot.interactorCount),this.snapshot.interactorCount>0&&t.uniform4fv(this.uLoc(this.waterProg,"uInteractors"),this.snapshot.interactorData),t.uniform1i(this.uLoc(this.waterProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.waterProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.waterProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.waterVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.waterCount),k++}if(this.snapshot.grassCount>0&&(t.useProgram(this.grassProg),t.uniform3f(this.uLoc(this.grassProg,"uCamera"),z,Y,o.zoom),t.uniform2f(this.uLoc(this.grassProg,"uViewport"),d,m),t.uniform1f(this.uLoc(this.grassProg,"uTime"),q),t.uniform1f(this.uLoc(this.grassProg,"uWindStrength"),a.windStrength),t.uniform1f(this.uLoc(this.grassProg,"uWinterSnow"),L),t.uniform3fv(this.uLoc(this.grassProg,"uAmbientTint"),D),t.uniform3fv(this.uLoc(this.grassProg,"uSunColor"),I),t.uniform1i(this.uLoc(this.grassProg,"uInteractorCount"),this.snapshot.interactorCount),this.snapshot.interactorCount>0&&t.uniform4fv(this.uLoc(this.grassProg,"uInteractors"),this.snapshot.interactorData),t.uniform1i(this.uLoc(this.grassProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.grassProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.grassProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.grassVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.grassCount),k++),this.snapshot.sceneCount>0){t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.uvTableTex),t.bindVertexArray(this.sceneVao);const S=nt(lt(e,c,g),this.sunShadowScratch),b=L*.45;this.shadowTintUniform[0]=S.tintR*(1-b)+.08*b,this.shadowTintUniform[1]=S.tintG*(1-b)+.14*b,this.shadowTintUniform[2]=S.tintB*(1-b)+.24*b;const V=Math.max(.18,Math.min(.46,S.alpha*1.48))*(L>.5?.78:1);t.useProgram(this.shadowProg),t.uniform3f(this.uLoc(this.shadowProg,"uCamera"),z,Y,o.zoom),t.uniform2f(this.uLoc(this.shadowProg,"uViewport"),d,m),t.uniform1i(this.uLoc(this.shadowProg,"uAlbedo"),0),t.uniform1i(this.uLoc(this.shadowProg,"uUvTable"),2),t.uniform2f(this.uLoc(this.shadowProg,"uShadowSkew"),S.dx,S.dy),t.uniform1f(this.uLoc(this.shadowProg,"uShadowLengthScale"),S.lengthScale),t.uniform1f(this.uLoc(this.shadowProg,"uShadowAlphaScale"),V),t.uniform1f(this.uLoc(this.shadowProg,"uTime"),q),t.uniform1f(this.uLoc(this.shadowProg,"uWindStrength"),g?0:a.windStrength),t.uniform3fv(this.uLoc(this.shadowProg,"uShadowTint"),this.shadowTintUniform),this.drawInstancedSceneRange(0,this.snapshot.sceneCount),k++,t.useProgram(this.sceneProg),t.uniform3f(this.uLoc(this.sceneProg,"uCamera"),z,Y,o.zoom),t.uniform2f(this.uLoc(this.sceneProg,"uViewport"),d,m),t.uniform1i(this.uLoc(this.sceneProg,"uAlbedo"),0),t.uniform1i(this.uLoc(this.sceneProg,"uNormalEmissive"),1),t.uniform1i(this.uLoc(this.sceneProg,"uUvTable"),2),t.uniform1f(this.uLoc(this.sceneProg,"uTime"),q),t.uniform1f(this.uLoc(this.sceneProg,"uWindStrength"),a.windStrength),t.uniform3fv(this.uLoc(this.sceneProg,"uAmbientTint"),D),t.uniform3fv(this.uLoc(this.sceneProg,"uSunDir"),$),t.uniform3fv(this.uLoc(this.sceneProg,"uSunColor"),I),t.uniform1f(this.uLoc(this.sceneProg,"uNormalStrength"),a.normalStrength),t.uniform1f(this.uLoc(this.sceneProg,"uWindowGlowStrength"),W),t.uniform1f(this.uLoc(this.sceneProg,"uWinterSnow"),L),t.uniform1f(this.uLoc(this.sceneProg,"uRainWetness"),w?1:0),t.uniform1i(this.uLoc(this.sceneProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.sceneProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.sceneProg,"uLightColInt"),this.lightColUniform));const _=Tt(this.snapshot.sceneCount,this.snapshot.skeletalSortedIndices,this.snapshot.skeletalCount,this.rangeSlices);let M=!0;for(let F=0;F<_;F++){const y=this.rangeSlices[F];if(y.kind==="instanced_range")M||(t.useProgram(this.sceneProg),t.bindVertexArray(this.sceneVao),M=!0),this.drawInstancedSceneRange(y.firstInstance,y.instanceCount),k++;else{const P=this.snapshot.skeletalPoses[y.skeletalSlotIndex];P&&(this.spineAdapter.renderArticulatedSlot(P,z,Y,o.zoom,d,m,q,D,this.albedoArrayTex,this.uvTableTex),M=!1,k++)}}}if(this.snapshot.particleCount>0){const S=L>.5||U;t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(this.particleProg),t.uniform3f(this.uLoc(this.particleProg,"uCamera"),z,Y,o.zoom),t.uniform2f(this.uLoc(this.particleProg,"uViewport"),d,m),t.uniform1f(this.uLoc(this.particleProg,"uIsSnow"),S?1:0),t.uniform1f(this.uLoc(this.particleProg,"uWinterSnow"),L),t.uniform1f(this.uLoc(this.particleProg,"uHasParticleAtlas"),this.particleAtlasReady&&this.particleAtlasTex?1:0),this.particleAtlasReady&&this.particleAtlasTex&&(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.particleAtlasTex),t.uniform1i(this.uLoc(this.particleProg,"uParticleAtlas"),4)),t.bindVertexArray(this.particleVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.particleCount),t.activeTexture(t.TEXTURE0),k++}if(se&&this.sceneColorTex&&this.bloomFboA&&this.bloomFboB&&this.bloomTexA&&this.bloomTexB){t.disable(t.BLEND);const S=Math.max(2,u>>1),b=Math.max(2,v>>1);t.bindVertexArray(this.emptyVao),t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboA),t.viewport(0,0,S,b),t.useProgram(this.bloomExtractProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneColorTex),t.uniform1i(this.uLoc(this.bloomExtractProg,"uScene"),0),t.drawArrays(t.TRIANGLES,0,3),k++,t.useProgram(this.bloomBlurProg),t.uniform1i(this.uLoc(this.bloomBlurProg,"uTex"),0),t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboB),t.bindTexture(t.TEXTURE_2D,this.bloomTexA),t.uniform2f(this.uLoc(this.bloomBlurProg,"uOffset"),1.5/S,1.5/b),t.drawArrays(t.TRIANGLES,0,3),k++,t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboA),t.bindTexture(t.TEXTURE_2D,this.bloomTexB),t.uniform2f(this.uLoc(this.bloomBlurProg,"uOffset"),3.2/S,3.2/b),t.drawArrays(t.TRIANGLES,0,3),k++,t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,u,v),t.useProgram(this.compositeProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneColorTex),t.uniform1i(this.uLoc(this.compositeProg,"uScene"),0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.bloomTexA),t.uniform1i(this.uLoc(this.compositeProg,"uBloom"),1),t.uniform1f(this.uLoc(this.compositeProg,"uBloomIntensity"),a.bloomIntensity),t.drawArrays(t.TRIANGLES,0,3),k++}t.bindVertexArray(null);const _e=this.shelf.layer+1,Ue=this.useHalfFloatFbo?8:4,Me=se?u*v*1.5*Ue/(1024*1024):0;this.stats={backend:"webgl2",fps:this.currentFps,cpuCollectMs:Number(R.toFixed(2)),drawCalls:k,terrainTiles:this.snapshot.terrainCount,waterTiles:this.snapshot.waterCount,grassInstances:this.snapshot.grassCount,sortedSprites:this.snapshot.sceneCount,particleInstances:this.snapshot.particleCount,activeLights:p,atlasLayers:_e,atlasSpritesPacked:this.nextSpriteId,vramEstimateMb:Number((this.atlasBudget.allocatedAtlasVramMb+Me).toFixed(1))}}destroy(){this.resizeObserver?.disconnect(),this.resizeObserver=null,this.reducedMotionMq?.removeEventListener?.("change",this.handleReducedMotionChange),this.reducedMotionMq=null,this.snapshot.destroy(),this.materialMaps.clearCache(),this.uploadScratchCanvas.width=1,this.uploadScratchCanvas.height=1;const e=this.gl;this.spineAdapter.destroy(),e.deleteProgram(this.bakeNormalProg),e.deleteProgram(this.skyProg),e.deleteProgram(this.terrainProg),e.deleteProgram(this.waterProg),e.deleteProgram(this.grassProg),e.deleteProgram(this.shadowProg),e.deleteProgram(this.sceneProg),e.deleteProgram(this.particleProg),e.deleteProgram(this.bloomExtractProg),e.deleteProgram(this.bloomBlurProg),e.deleteProgram(this.compositeProg),e.deleteVertexArray(this.emptyVao),e.deleteVertexArray(this.terrainVao),e.deleteVertexArray(this.waterVao),e.deleteVertexArray(this.grassVao),e.deleteVertexArray(this.sceneVao),e.deleteVertexArray(this.particleVao),e.deleteBuffer(this.diamondBuf),e.deleteBuffer(this.uprightBuf),e.deleteBuffer(this.centeredBuf),e.deleteBuffer(this.terrainInstanceBuf),e.deleteBuffer(this.waterInstanceBuf),e.deleteBuffer(this.grassInstanceBuf),e.deleteBuffer(this.sceneInstanceBuf),e.deleteBuffer(this.particleInstanceBuf),e.deleteTexture(this.albedoArrayTex),e.deleteTexture(this.normalEmissiveArrayTex),e.deleteTexture(this.uvTableTex),this.particleAtlasTex&&(e.deleteTexture(this.particleAtlasTex),this.particleAtlasTex=null),this.sceneColorTex&&e.deleteTexture(this.sceneColorTex),this.bloomTexA&&e.deleteTexture(this.bloomTexA),this.bloomTexB&&e.deleteTexture(this.bloomTexB),e.deleteFramebuffer(this.bakeFbo),this.sceneFbo&&e.deleteFramebuffer(this.sceneFbo),this.bloomFboA&&e.deleteFramebuffer(this.bloomFboA),this.bloomFboB&&e.deleteFramebuffer(this.bloomFboB),this.gpuDevice.destroy()}}export{ee as MAX_PACKED_SPRITES,Gt as WATER_FS,no as WebGL2WorldRenderer,Te as canSpriteReceiveWinterSnowCap,Vt as computeWaterReflectionUniforms,Ft as computeWebGL2AtlasBudget,Le as createWaterReflectionUniforms,Dt as resolveWebGL2SpriteMaxDim,we as shouldCleanseSpriteBakedHalo};
