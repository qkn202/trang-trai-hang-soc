var jt=Object.defineProperty;var Jt=(s,e,o)=>e in s?jt(s,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):s[e]=o;var r=(s,e,o)=>Jt(s,typeof e!="symbol"?e+"":e,o);import{G as Se,g as et,F as xt,P as Ft,Z as eo}from"./game-data-CiBq2Is-.js";import{M as bt,a as to,e as oo,g as ht,b as ao,d as io,r as Tt,f as Rt,h as so,j as wt,k as nt,l as ro,W as no,m as lo,n as co,o as ho,i as uo,p as yt,q as fo,s as po,u as mo}from"./engine-3l2WXi_6.js";import{i as vo,b as Xe,w as Ye,E as Be,h as go,s as Pt,f as At,T as Fe,a as Oe,g as xo}from"./sim-foundation-B_f4ddca.js";import"./sim-world-DG4XU4jG.js";import"./sim-data-Czhy71CA.js";import"./hpvn-platform-DBkICZrK.js";const bo={low:{tier:"low",maxGrassInstances:800,maxPointLights:4,bloomEnabled:!1,dprCap:1.35},medium:{tier:"medium",maxGrassInstances:2500,maxPointLights:8,bloomEnabled:!0,dprCap:1.75},high:{tier:"high",maxGrassInstances:6e3,maxPointLights:16,bloomEnabled:!0,dprCap:2}};class wo{constructor(e){r(this,"preference","webgl");r(this,"canvas");r(this,"gl");r(this,"supportsHalfFloatHdr");r(this,"contextLost",!1);r(this,"handleLost");r(this,"handleRestored");this.canvas=e.canvas;const o=e.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1});if(!o)throw new Error("[PixiGpuDevice] Thiết bị không hỗ trợ WebGL2.");this.gl=o;const i=o.getExtension("EXT_color_buffer_float"),c=o.getExtension("OES_texture_float_linear");this.supportsHalfFloatHdr=!!(i&&c),this.handleLost=n=>{n.preventDefault(),this.contextLost=!0,e.onContextLost?.()},this.handleRestored=()=>{this.contextLost=!1,e.onContextRestored?.()},this.canvas.addEventListener("webglcontextlost",this.handleLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleRestored,!1)}resetSharedGlState(){this.gl.bindVertexArray(null)}destroy(){this.canvas.removeEventListener("webglcontextlost",this.handleLost,!1),this.canvas.removeEventListener("webglcontextrestored",this.handleRestored,!1)}}const Bt=/greenhouse|glass|conservatory|ice|crystal|fountain|pond|lake|boat|lantern|candle|lamp|brazier|goblet|candelabra|mirror|jar|elixir|potion|cauldron|honeydukes|clock|star_arch|patronus|snitch/,yo=/bakery|burrow_house|broomsticks|windmill|waterwheel|bridge|shed|shop|emporium|marquee|castle|arch|bell|coop|apiary|loom|oven|hearth|floo|owl_post|hut/,Ao=/crop_plot_|farmland_plot|env_tree|env_bush|env_flower|env_mossy|snowy_pines|env_pine|pasture|pumpkin_gnomes|flower_garden|grass|hay|compost/;function St(s,e){return e===2?Bt.test(s)?.84:.66:Ao.test(s)?.08:Bt.test(s)?.76:s.startsWith("beast_")||s.startsWith("villager_")||s.startsWith("staff_")||s.startsWith("guest_")?.18:yo.test(s)||e===1?.42:.14}function So(s,e,o,i,c){const n=Math.max(0,o*i),d=new Uint8ClampedArray(n*4),t=Math.max(0,Math.min(255,Math.round(c*255)));for(let y=0;y<n;y++){const v=y*4;d[v]=s?s[v]??128:128,d[v+1]=s?s[v+1]??128:128,d[v+2]=e?e[v+1]??t:t,d[v+3]=e?e[v]??0:0}return d}function Ut(){const s=typeof import.meta<"u"&&"/trang-trai-hang-soc/";return s&&s!=="/"?s.endsWith("/")?s:`${s}/`:"/trang-trai-hang-soc/"}class _o{constructor(){r(this,"manifestLoaded",!1);r(this,"manifestLoading",!1);r(this,"manifestEntries",new Map);r(this,"loaded",new Map);r(this,"pendingLoads",new Set);r(this,"deferredKeys",new Set);r(this,"onMaterialReady",null)}registerManifest(e){if(this.manifestEntries.clear(),this.manifestLoaded=!0,!e||e.version!==1||!e.entries){this.deferredKeys.clear();return}for(const[o,i]of Object.entries(e.entries))i&&(i.normal||i.mask)&&this.manifestEntries.set(o,i);if(this.deferredKeys.size>0){const o=Array.from(this.deferredKeys);this.deferredKeys.clear();for(const i of o)this.manifestEntries.has(i)&&this.requestLoad(i)}}async preloadManifest(){if(!(this.manifestLoaded||this.manifestLoading||typeof fetch>"u")){this.manifestLoading=!0;try{const e=`${Ut()}materials/materials-manifest.json`,o=await fetch(e,{cache:"default"});if(!o.ok){this.manifestLoaded=!0;return}const i=await o.json();this.registerManifest(i)}catch{this.manifestLoaded=!0}finally{this.manifestLoading=!1}}}hasAuthoredEntry(e){return this.manifestEntries.has(e)}getLoaded(e){return this.loaded.get(e)}requestLoad(e){if(!this.manifestLoaded){this.deferredKeys.add(e);return}const o=this.manifestEntries.get(e);if(!o||this.loaded.has(e)||this.pendingLoads.has(e)||typeof Image>"u")return;this.pendingLoads.add(e);const i=`${Ut()}materials/`,c=n=>new Promise(d=>{if(!n){d(null);return}const t=new Image;t.decoding="async",t.onload=()=>d(t),t.onerror=()=>d(null),t.src=`${i}${n}`});Promise.all([c(o.normal),c(o.mask)]).then(([n,d])=>{this.pendingLoads.delete(e),!(!n&&!d)&&(this.loaded.set(e,{key:e,normalImg:n,maskImg:d,authoredRes:o.authoredRes??Math.max(n?.naturalWidth??0,d?.naturalWidth??0)}),this.onMaterialReady?.(e))})}getEntryCount(){return this.manifestEntries.size}}const To=new Uint8Array([171,75,84,88,32,50,48,187,13,10,26,10]);function Ro(s){if(!s)return{preferredFamily:"rgba8-fallback",astc4x4Srgb:null,bc7Srgb:null,etc2Rgba8Srgb:null,s3tcDxt5Srgb:null};const e=s.getExtension("WEBGL_compressed_texture_astc"),o=s.getExtension("EXT_texture_compression_bptc"),i=s.getExtension("WEBGL_compressed_texture_etc"),c=s.getExtension("WEBGL_compressed_texture_s3tc_srgb"),n=e?e.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:null,d=o?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:null,t=i?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:null,y=c?c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT:null;return{preferredFamily:n?"astc":d?"bc7":t?"etc2":y?"s3tc":"rgba8-fallback",astc4x4Srgb:n,bc7Srgb:d,etc2Rgba8Srgb:t,s3tcDxt5Srgb:y}}function Kt(s){if(s.byteLength<80)return null;const e=new Uint8Array(s,0,12);for(let l=0;l<12;l++)if(e[l]!==To[l])return null;const o=new DataView(s),i=o.getUint32(12,!0),c=o.getUint32(20,!0),n=o.getUint32(24,!0),d=Math.max(1,o.getUint32(32,!0)),t=Math.max(1,o.getUint32(40,!0)),y=o.getUint32(44,!0);if(s.byteLength<104)return null;const v=Number(o.getBigUint64(80,!0)),g=Number(o.getBigUint64(88,!0));return v+g>s.byteLength?null:{vkFormat:i,pixelWidth:c,pixelHeight:n,layerCount:d,levelCount:t,supercompressionScheme:y,level0ByteOffset:v,level0ByteLength:g}}function Po(s){const e=Kt(s);if(!e)return[];const o=new DataView(s),i=[],c=Math.min(e.levelCount,12);for(let n=0;n<c;n++){const d=80+n*24;if(d+24>s.byteLength)break;const t=Number(o.getBigUint64(d,!0)),y=Number(o.getBigUint64(d+8,!0)),v=Number(o.getBigUint64(d+16,!0));if(y<=0||t+y>s.byteLength)break;i.push({level:n,byteOffset:t,byteLength:y,uncompressedByteLength:v,width:Math.max(1,e.pixelWidth>>n),height:Math.max(1,e.pixelHeight>>n)})}return i}function Eo(s,e){const o=s?.ktx2Layers;return o?e.astc4x4Srgb&&o.astc&&o.astc.length>=s.layers?{family:"astc",internalFormat:e.astc4x4Srgb,urls:o.astc}:e.bc7Srgb&&o.bc7&&o.bc7.length>=s.layers?{family:"bc7",internalFormat:e.bc7Srgb,urls:o.bc7}:e.etc2Rgba8Srgb&&o.etc2&&o.etc2.length>=s.layers?{family:"etc2",internalFormat:e.etc2Rgba8Srgb,urls:o.etc2}:null:null}function Co(s,e,o,i,c){const n=Kt(c);if(!n||n.supercompressionScheme!==0)return!1;const d=Po(c);if(d.length===0)return!1;s.bindTexture(s.TEXTURE_2D_ARRAY,e);for(let t=0;t<d.length;t++){const y=d[t],v=new Uint8Array(c,y.byteOffset,y.byteLength);s.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,y.level,0,0,o,y.width,y.height,1,i,v)}return!0}function Lo(s,e,o,i){let c=0;const n=(t,y,v,g)=>{if(c<i.length){const l=i[c];l.kind=t,l.firstInstance=y,l.instanceCount=v,l.skeletalSlotIndex=g}else i.push({kind:t,firstInstance:y,instanceCount:v,skeletalSlotIndex:g});c++};if(s<=0)return 0;if(o<=0)return n("instanced_range",0,s,-1),c;let d=0;for(let t=0;t<o;t++){const y=e[t];y<d||y>=s||(y>d&&n("instanced_range",d,y-d,-1),n("skeletal_slot",y,1,t),d=y+1)}return d<s&&n("instanced_range",d,s-d,-1),c}const Mo=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aLocal; // x in [-0.5..0.5], y in [0..1] (0 = feet, 1 = crown)

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform vec4 uPoseRect;    // (wx, wy, signedDrawW, drawH)
uniform vec4 uBoneParams;  // (timeSec, walkPhase, isWalking, spriteId)
uniform vec4 uPoseExtra;   // (greetWave, tendingLean, phaseSeed, 0.0)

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

  // 5-Zone Anatomical 2.5D Rig (8x10 grid): L/R Alternating Feet, Hip Bob, Counter Arms, Torso Breath, Greet Wave & Tending Nod
  float idleMask = 1.0 - walking;
  float upperWeight = smoothstep(0.35, 0.72, h);
  float breath = sin(t * 2.4 + pSeed) * (0.4 + 0.75 * idleMask);
  float chestIdleWave = sin(t * 2.4 + pSeed) * 1.15 * idleMask * upperWeight;
  float hipBob = abs(sin(phase)) * 2.4 * walking * smoothstep(0.05, 0.35, h);
  float greetHop = abs(sin(t * 8.5)) * 4.5 * greetWave * smoothstep(0.05, 0.35, h);

  // Zone 1 & 2: Left vs Right foot alternating stride + vertical lift
  float legWeight = 1.0 - smoothstep(0.08, 0.30, h);
  float sideSign = clamp(aLocal.x * 6.0, -1.0, 1.0);
  float legSwing = sin(phase) * sideSign;
  float footLiftY = max(0.0, legSwing) * 3.2 * walking * legWeight;
  float footStrideX = legSwing * 2.6 * walking * legWeight;

  // Zone 3: Outer arms & cloak sleeves counter-swinging opposite legs + cheerful greet wave
  float armMask =
    smoothstep(0.24, 0.38, h) *
    (1.0 - smoothstep(0.64, 0.76, h)) *
    smoothstep(0.12, 0.28, abs(aLocal.x));
  float headArmMask = max(armMask, smoothstep(0.55, 0.90, h));
  float armSwingX = -sin(phase) * sideSign * 3.0 * walking * armMask;
  float waveOscX = sin(t * 11.0 + pSeed) * 4.2 * greetWave * headArmMask;
  float waveLiftY = max(0.0, sin(t * 11.0 + pSeed)) * 2.4 * greetWave * armMask;
  float tendNodX = sin(t * 3.2 + pSeed) * 1.8 * tendingLean * idleMask * upperWeight;

  // Zone 4 & 5: Torso breath stretch + head/hat follow-through tilt
  float verticalStretch = 1.0 + breath * 0.022 * smoothstep(0.20, 0.95, h);
  float headMask = smoothstep(0.66, 0.92, h);
  float headTiltX = (walking * sin(phase * 1.05 - 0.38) * 2.3 + breath * 0.7) * headMask;

  vec2 deformed = vec2(
    aLocal.x * uPoseRect.z + footStrideX + armSwingX + headTiltX + chestIdleWave + waveOscX + tendNodX,
    -aLocal.y * uPoseRect.w * verticalStretch - hipBob - footLiftY - greetHop - waveLiftY
  );

  vec2 wp = uPoseRect.xy + deformed;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  vLocalUv = vec2(aLocal.x + 0.5, 1.0 - aLocal.y);
  vSpriteId = uBoneParams.w;
  float dirSign = uPoseRect.z < 0.0 ? -1.0 : 1.0;
  float sunRim = clamp(0.5 - aLocal.x * dirSign, 0.0, 1.0) * smoothstep(0.35, 0.95, h);
  vShade = 0.95 + 0.06 * h + 0.05 * sunRim;
}
`,Do=`#version 300 es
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
`,Io=`#version 300 es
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
`,Fo=`#version 300 es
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
`;function Wt(s,e,o,i){const c=s.createShader(s.VERTEX_SHADER),n=s.createShader(s.FRAGMENT_SHADER);if(!c||!n)return c&&s.deleteShader(c),n&&s.deleteShader(n),console.warn(`[SpineSlotAdapter] Failed to allocate shaders for ${i}`),null;if(s.shaderSource(c,e),s.compileShader(c),!s.getShaderParameter(c,s.COMPILE_STATUS))return console.warn(`[SpineSlotAdapter] VS compile failed (${i}):`,s.getShaderInfoLog(c)),s.deleteShader(c),s.deleteShader(n),null;if(s.shaderSource(n,o),s.compileShader(n),!s.getShaderParameter(n,s.COMPILE_STATUS))return console.warn(`[SpineSlotAdapter] FS compile failed (${i}):`,s.getShaderInfoLog(n)),s.deleteShader(c),s.deleteShader(n),null;const d=s.createProgram();return d?(s.attachShader(d,c),s.attachShader(d,n),s.linkProgram(d),s.deleteShader(c),s.deleteShader(n),s.getProgramParameter(d,s.LINK_STATUS)?d:(console.warn(`[SpineSlotAdapter] Program link failed (${i}):`,s.getProgramInfoLog(d)),s.deleteProgram(d),null)):(s.deleteShader(c),s.deleteShader(n),console.warn(`[SpineSlotAdapter] Failed to allocate program for ${i}`),null)}class Bo{constructor(e){r(this,"gl");r(this,"prog",null);r(this,"vao",null);r(this,"vbo",null);r(this,"ibo",null);r(this,"indexCount",0);r(this,"uAlbedoLoc",null);r(this,"uUvTableLoc",null);r(this,"uCameraLoc",null);r(this,"uViewportLoc",null);r(this,"uPoseRectLoc",null);r(this,"uBoneParamsLoc",null);r(this,"uPoseExtraLoc",null);r(this,"uAmbientTintLoc",null);r(this,"uAlphaLoc",null);r(this,"spineProg",null);r(this,"spineVao",null);r(this,"spineVbo",null);r(this,"spineIbo",null);r(this,"uSpineAtlasLoc",null);r(this,"uSpineCameraLoc",null);r(this,"uSpineViewportLoc",null);r(this,"uSpineAmbientLoc",null);r(this,"uSpineAlphaLoc",null);r(this,"spineVertData",new Float32Array(bt*4*6));r(this,"evaluator",new to);r(this,"spineAtlasTextures",new Map);r(this,"externalSpineLoaded",!1);r(this,"disabled",!1);this.gl=e,this.initGpuResources(),this.disabled||(oo(),ht("workshops"),ht("beasts"))}rebuildGpuResources(){this.spineAtlasTextures.clear(),this.externalSpineLoaded=!1,this.disabled=!1,this.initGpuResources()}initGpuResources(){const e=this.gl,o=Wt(e,Mo,Do,"puppet");if(!o){this.prog=null,this.spineProg=null,this.disabled=!0;return}this.prog=o,this.uAlbedoLoc=e.getUniformLocation(o,"uAlbedo"),this.uUvTableLoc=e.getUniformLocation(o,"uUvTable"),this.uCameraLoc=e.getUniformLocation(o,"uCamera"),this.uViewportLoc=e.getUniformLocation(o,"uViewport"),this.uPoseRectLoc=e.getUniformLocation(o,"uPoseRect"),this.uBoneParamsLoc=e.getUniformLocation(o,"uBoneParams"),this.uPoseExtraLoc=e.getUniformLocation(o,"uPoseExtra"),this.uAmbientTintLoc=e.getUniformLocation(o,"uAmbientTint"),this.uAlphaLoc=e.getUniformLocation(o,"uAlpha");const i=8,c=10,n=[],d=[];for(let m=0;m<=c;m++){const h=m/c;for(let u=0;u<=i;u++){const x=u/i-.5;n.push(x,h)}}const t=i+1;for(let m=0;m<c;m++)for(let h=0;h<i;h++){const u=m*t+h,x=u+1,S=u+t,p=S+1;d.push(u,x,S,x,p,S)}this.indexCount=d.length,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.vbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(d),e.STATIC_DRAW),e.bindVertexArray(null);const y=Wt(e,Io,Fo,"spine-multi");if(this.spineProg=y,!y)return;this.uSpineAtlasLoc=e.getUniformLocation(y,"uSpineAtlas"),this.uSpineCameraLoc=e.getUniformLocation(y,"uCamera"),this.uSpineViewportLoc=e.getUniformLocation(y,"uViewport"),this.uSpineAmbientLoc=e.getUniformLocation(y,"uAmbientTint"),this.uSpineAlphaLoc=e.getUniformLocation(y,"uAlpha");const v=new Uint16Array(bt*6);for(let m=0;m<bt;m++){const h=m*4,u=m*6;v[u]=h,v[u+1]=h+1,v[u+2]=h+2,v[u+3]=h,v[u+4]=h+2,v[u+5]=h+3}this.spineVao=e.createVertexArray(),e.bindVertexArray(this.spineVao),this.spineVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.spineVbo),e.bufferData(e.ARRAY_BUFFER,this.spineVertData.byteLength,e.DYNAMIC_DRAW);const g=4,l=6*g;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,l,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,l,2*g),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,l,4*g),this.spineIbo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.spineIbo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,v,e.STATIC_DRAW),e.bindVertexArray(null)}ensureSpineAtlasTexture(e,o){const i=this.spineAtlasTextures.get(e);if(i)return i;const c=this.gl,n=c.createTexture();return c.activeTexture(c.TEXTURE3),c.bindTexture(c.TEXTURE_2D,n),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.activeTexture(c.TEXTURE0),this.spineAtlasTextures.set(e,n),this.externalSpineLoaded=!0,n}renderArticulatedSlot(e,o,i,c,n,d,t,y,v,g){if(this.disabled||!this.prog||!this.vao)return;const l=this.gl,m=e.bundleGroup??"villagers",h=ht(m);if(this.spineProg&&this.spineVao&&this.spineVbo&&h.ready&&h.skeleton&&h.atlasImage){const u=this.evaluator.evaluate(h.skeleton,e,t);if(u>0){const x=this.ensureSpineAtlasTexture(m,h.atlasImage),S=this.evaluator.quads,p=this.spineVertData;for(let w=0;w<u;w++){const A=w*ao,T=w*24,Z=S[A+8],q=S[A+9],k=S[A+10],M=S[A+11],D=S[A+12],V=S[A+13];p[T]=S[A],p[T+1]=S[A+1],p[T+2]=Z,p[T+3]=q,p[T+4]=D,p[T+5]=V,p[T+6]=S[A+2],p[T+7]=S[A+3],p[T+8]=k,p[T+9]=q,p[T+10]=D,p[T+11]=V,p[T+12]=S[A+4],p[T+13]=S[A+5],p[T+14]=k,p[T+15]=M,p[T+16]=D,p[T+17]=V,p[T+18]=S[A+6],p[T+19]=S[A+7],p[T+20]=Z,p[T+21]=M,p[T+22]=D,p[T+23]=V}l.useProgram(this.spineProg),l.activeTexture(l.TEXTURE3),l.bindTexture(l.TEXTURE_2D,x),l.uniform1i(this.uSpineAtlasLoc,3),l.uniform3f(this.uSpineCameraLoc,o,i,c),l.uniform2f(this.uSpineViewportLoc,n,d),l.uniform3fv(this.uSpineAmbientLoc,y),l.uniform1f(this.uSpineAlphaLoc,e.alpha),l.bindVertexArray(this.spineVao),l.bindBuffer(l.ARRAY_BUFFER,this.spineVbo),l.bufferSubData(l.ARRAY_BUFFER,0,p.subarray(0,u*24)),l.drawElements(l.TRIANGLES,u*6,l.UNSIGNED_SHORT,0),l.activeTexture(l.TEXTURE0);return}}m==="villagers"&&(l.useProgram(this.prog),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D_ARRAY,v),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,g),l.uniform1i(this.uAlbedoLoc,0),l.uniform1i(this.uUvTableLoc,2),l.uniform3f(this.uCameraLoc,o,i,c),l.uniform2f(this.uViewportLoc,n,d),l.uniform4f(this.uPoseRectLoc,e.wx,e.wy,e.drawW,e.drawH),l.uniform4f(this.uBoneParamsLoc,t,e.walkPhase,e.isWalking?1:0,e.spriteId),l.uniform4f(this.uPoseExtraLoc,e.greetWave??0,e.tendingLean??0,e.phaseSeed??0,0),l.uniform3fv(this.uAmbientTintLoc,y),l.uniform1f(this.uAlphaLoc,e.alpha),l.bindVertexArray(this.vao),l.drawElements(l.TRIANGLES,this.indexCount,l.UNSIGNED_SHORT,0))}destroy(){const e=this.gl;this.prog&&e.deleteProgram(this.prog),this.vao&&e.deleteVertexArray(this.vao),this.vbo&&e.deleteBuffer(this.vbo),this.ibo&&e.deleteBuffer(this.ibo),this.spineProg&&e.deleteProgram(this.spineProg),this.spineVao&&e.deleteVertexArray(this.spineVao),this.spineVbo&&e.deleteBuffer(this.spineVbo),this.spineIbo&&e.deleteBuffer(this.spineIbo),this.prog=null,this.vao=null,this.vbo=null,this.ibo=null,this.spineProg=null,this.spineVao=null,this.spineVbo=null,this.spineIbo=null;for(const o of this.spineAtlasTextures.values())e.deleteTexture(o);this.spineAtlasTextures.clear()}}const tt=8,st=6,ot=6,Ie=12,Et=8,kt=4,Qe=6,fe=2048,Nt=8e3,Vt=16,Gt=16,lt=320,Ht=24,at=4,ct=ho(),Uo=new Set(["burrow_house_canon","molly_apple_bakery","burrow_broomsticks_canon","burrow_honeydukes_canon","three_broomsticks","hagrid_pumpkin_hut","hagrid_bowtruckle","owlery_elf_hut"]),Wo=(()=>{const s=[.24,.5,.76],e=[];let o=0;for(let i=0;i<s.length;i++)for(let c=0;c<s.length;c++){const n=s[i],d=s[c];e.push([(n-d)*.455,-.4888+(n+d-1)*.395,o++])}return e.sort((i,c)=>i[1]-c[1]||i[0]-c[0]),e})(),ko=[[0,-.4888-.52*.395,0],[-.2366,-.4888,2],[.2366,-.4888,6],[0,-.4888,4],[0,-.4888+.52*.395,8]],No=new Set(["yule_goblet_blue_brazier","yule_hermione_bluebell_jars","yule_stag_patronus_topiary","yule_ice_phoenix_fountain","yule_ice_stag_sculpture","yule_ice_swan_arch","yule_sword_frozen_pool","yule_mirror_of_erised","yule_castle_snowglobe","yule_crystal_banquet_table","yule_crystal_lotus_fountain_pot","yule_blue_spruce_starlight","yule_hogwarts_boathouse_ice"]),Vo=new Set(["yule_glowing_puffapod_bush","yule_birch_fairy_grove","yule_weasley_wheezes_facade","yule_poinsettia_cauldron","yule_sugarplum_tower"]),Go=new Set(["yule_slytherin_serpent_mascot","yule_four_house_hourglasses"]);function Xt(s){if(!s.startsWith("yule_"))return null;if(No.has(s))return{family:"ice-patronus",rgb:[.28,.8,1],radius:175,intensity:1.38,emissiveBoost:1.28,activeInDaySnow:!0};if(Vo.has(s))return{family:"fairy-violet",rgb:[.94,.52,1],radius:170,intensity:1.25,emissiveBoost:1.18,activeInDaySnow:!1};if(Go.has(s))return{family:"slytherin-emerald",rgb:[.2,.94,.62],radius:155,intensity:1.16,emissiveBoost:1.12,activeInDaySnow:!1};const e=s==="yule_mini_hogwarts_castle"||s==="yule_great_hall_tree"||s==="yule_gringotts_dragon_dome"||s==="yule_hogwarts_snow_loco";return{family:"festive-gold",rgb:[1,.76,.3],radius:e?215:162,intensity:e?1.44:1.08,emissiveBoost:e?1.26:1.05,activeInDaySnow:!1,secondaryLakePool:s==="yule_mini_hogwarts_castle"}}const Ho=new Set(["molly_apple_bakery","burrow_cider_apiary","burrow_self_knitting_loom","burrow_windmill_canon","burrow_broomsticks_canon","burrow_reed_pond_mill"]),Xo={beast_hen:"hen",beast_sheep:"sheep",beast_cow:"cow",beast_puffskein:"puffskein",beast_niffler:"niffler",beast_phoenix:"phoenix"},qe=72,Yo=[[2,17,"env_bush_flowers",1.02,!1],[2,20,"env_mossy_rock",.96,!0],[2,24,"env_bush_flowers",1.05,!0],[2,28,"env_flower_patch",.98,!1],[5,19,"env_mossy_rock",.92,!1],[5,25,"env_mossy_rock",.95,!0],[7,17,"env_bush_flowers",.98,!1],[7,21,"env_flower_patch",1.04,!0],[7,27,"env_bush_flowers",1.02,!0],[8,19,"env_flower_patch",.96,!1],[11,21,"env_bush_flowers",.95,!1],[15,28,"env_flower_patch",1,!0],[22,21,"env_bush_flowers",1.02,!0],[22,26,"env_flower_patch",.98,!1],[24,17,"env_bush_flowers",1.04,!1],[28,18,"env_mossy_rock",.94,!0],[30,23,"env_bush_flowers",1.05,!1],[33,21,"env_flower_patch",1.02,!0]],Oo=[[4,22,4.18,22.25],[4,34,4.55,34.25]];function we(s,e){let o=s*374761393+e*668265263|0;return o=(o^o>>>13)*1274126177|0,((o^o>>>16)>>>0)/4294967295}function zo(s,e){if(!s)return e;const o=s.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);return o?[Number(o[1])/255,Number(o[2])/255,Number(o[3])/255]:e}class Ko{constructor(){r(this,"terrainData",new Float32Array(Se*Se*tt));r(this,"terrainCount",0);r(this,"waterData",new Float32Array(Se*Se*st));r(this,"waterCount",0);r(this,"grassData",new Float32Array(Nt*ot));r(this,"grassCount",0);r(this,"staticDirtyGeneration",0);r(this,"cachedStaticKey","");r(this,"buildingByUidScratch",new Map);r(this,"cachedReducedMotion",null);r(this,"reducedMotionMq",null);r(this,"handleReducedMotionChange",e=>{this.cachedReducedMotion=e.matches});r(this,"sceneData",new Float32Array(fe*Ie));r(this,"sceneSpriteIds",new Uint16Array(fe));r(this,"sceneTintFlags",new Uint8Array(fe));r(this,"sceneCount",0);r(this,"skeletalSortedIndices",new Int32Array(qe));r(this,"skeletalPoses",Array.from({length:qe},()=>({villagerId:"molly",bundleGroup:"villagers",skinId:void 0,wx:0,wy:0,drawW:0,drawH:0,spriteId:0,walkPhase:0,isWalking:!1,facingLeft:!1,alpha:1,greetWave:0,tendingLean:0,phaseSeed:0})));r(this,"rawSkeletalPoses",Array.from({length:qe},()=>({villagerId:"molly",bundleGroup:"villagers",skinId:void 0,wx:0,wy:0,drawW:0,drawH:0,spriteId:0,walkPhase:0,isWalking:!1,facingLeft:!1,alpha:1,greetWave:0,tendingLean:0,phaseSeed:0})));r(this,"skeletalCount",0);r(this,"chimneyEmitters",new Float32Array(Ht*at));r(this,"chimneyCount",0);r(this,"lightData",new Float32Array(Vt*Et));r(this,"lightCount",0);r(this,"interactorData",new Float32Array(Gt*kt));r(this,"interactorCount",0);r(this,"particleData",new Float32Array(lt*Qe));r(this,"particleCount",0);r(this,"footprintRing",new Float32Array(128));r(this,"footprintCursor",0);r(this,"footprintCount",0);r(this,"lastFootprintPosByVillager",new Map);r(this,"period","day");r(this,"weatherKind","sunny");r(this,"seasonId","spring");r(this,"sunShadowDx",9);r(this,"sunShadowDy",4.5);r(this,"lockedScenery",io());r(this,"unlockedZonesSet",new Set);r(this,"slots",Array.from({length:fe},()=>({rxMin:0,ryMin:0,rxMax:0,ryMax:0,depth:0,wx:0,wy:0,drawW:0,drawH:0,spriteId:0,swayAmp:0,rotRad:0,pivotY:0,alpha:1,tintFlag:0,skeletalPoseIdx:-1,shadowScale:1,emissiveBoost:0,phaseSeed:0,extraCount:0,extraStart:0})));r(this,"extras",Array.from({length:fe},()=>({wx:0,wy:0,drawW:0,drawH:0,spriteId:0,swayAmp:0,rotRad:0,pivotY:0,alpha:1,tintFlag:0,shadowScale:0,emissiveBoost:0,phaseSeed:0})));r(this,"topoHead",new Int32Array(fe));r(this,"topoTail",new Int32Array(fe));r(this,"topoInDeg",new Int32Array(fe));r(this,"topoReady",new Int32Array(fe));r(this,"topoEmitted",new Uint8Array(fe));r(this,"topoSweepOrder",new Int32Array(fe));r(this,"topoIsoL",new Float32Array(fe));r(this,"topoIsoR",new Float32Array(fe));r(this,"topoEdgeCap",8192);r(this,"topoNext",new Int32Array(8192));r(this,"topoTo",new Int32Array(8192));r(this,"lightCandidates",Array.from({length:128},()=>({distSq:0,wx:0,wy:0,z:0,radius:0,r:1,g:1,b:1,intensity:1})))}isReducedMotion(){if(this.cachedReducedMotion===null){const e=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):void 0;this.cachedReducedMotion=!!e?.matches,e&&!this.reducedMotionMq&&(this.reducedMotionMq=e,e.addEventListener?.("change",this.handleReducedMotionChange))}return this.cachedReducedMotion}destroy(){this.reducedMotionMq?.removeEventListener?.("change",this.handleReducedMotionChange),this.reducedMotionMq=null}get terrainRevision(){return this.staticDirtyGeneration}ensureEdgeCap(e){if(e<=this.topoEdgeCap)return;this.topoEdgeCap=Math.max(this.topoEdgeCap*2,e);const o=new Int32Array(this.topoEdgeCap),i=new Int32Array(this.topoEdgeCap);o.set(this.topoNext),i.set(this.topoTo),this.topoNext=o,this.topoTo=i}collect(e,o,i,c,n,d,t,y,v,g,l){const m=o.viewRot??0;this.period=e.getRealTimePeriod();const h=e.getCurrentWeather(n);this.weatherKind=h.kind;const u=e.state?.settings?.yuleThemeMode??"auto",x=u==="off"?!1:typeof e.isWinterMainMapActive=="function"&&e.isWinterMainMapActive()||e.getActiveFestival()==="christmas"||typeof e.isYuleVisualThemeActive=="function"&&e.isYuleVisualThemeActive(),S=vo(e.state.level??1,x?"winter":"auto");this.seasonId=u==="off"&&S.id==="winter"?"autumn":S.id,this.period==="dawn"?(this.sunShadowDx=14,this.sunShadowDy=5.5):this.period==="dusk"?(this.sunShadowDx=-15,this.sunShadowDy=6):this.period==="night"?(this.sunShadowDx=8,this.sunShadowDy=4.5):(this.sunShadowDx=9.5,this.sunShadowDy=4.2),this.unlockedZonesSet.clear();for(const w of e.state.unlockedZones)this.unlockedZonesSet.add(w);const p=`${e.stateRevision}|${m}|${S.id}|${x?1:0}|${e.state.sandboxMode?1:0}|${t}`;this.cachedStaticKey!==p&&(this.cachedStaticKey=p,this.rebuildStaticValleyBuffers(e,m,x,S.id,t),this.staticDirtyGeneration++),this.collectInteractors(e,m,v),this.collectSortedSceneAndLights(e,o,i,c,n,d,y,v,g,l),this.collectAtmosphericParticles(o,n)}rebuildStaticValleyBuffers(e,o,i,c,n){let d=0,t=0;const y=[];for(let h=0;h<Se;h++){const u=e.grid[h];for(let x=0;x<Se;x++){const S=u[x],p=e.state.sandboxMode||this.unlockedZonesSet.has(S.zoneId),{rx0:w,ry0:A}=Xe(x,h,1,1,o),T=S.elevation??0,Z=(w-A)*(Fe*.5),q=(w+A+1)*(Oe*.5)-T*Be,k=we(x,h);if(S.terrain==="water"){let N=0;const pe=[[x,h-1],[x+1,h],[x,h+1],[x-1,h]];for(const[Ae,Ue]of pe)if(e.grid[Ue]?.[Ae]?.terrain!=="water"){const{rx0:ze,ry0:Le}=Xe(Ae,Ue,1,1,o),We=ze-w,_=Le-A;_===-1?N|=1:We===1?N|=2:_===1?N|=4:We===-1&&(N|=8)}const ee=N===0?1:.42,ae=t*st;this.waterData[ae]=Z,this.waterData[ae+1]=q,this.waterData[ae+2]=N,this.waterData[ae+3]=ee,this.waterData[ae+4]=p?1:.55,this.waterData[ae+5]=k,t++;continue}let M=.36,D=.63,V=.175,se=0;const ne=S.terrain;ne==="snow"?(M=.92,D=.95,V=.99,se=3):ne==="stone"?(M=.82+(k-.5)*.03,D=.74+(k-.5)*.03,V=.61+(k-.5)*.025,se=2):ne==="forest"?(M=.26,D=.55,V=.175,se=1):(se=0,c==="autumn"?(M=.42,D=.63,V=.165):(M=.365,D=.655,V=.168)),p||(M=M*.9+.06,D=D*.91+.06,V=V*.92+.07);let ue=0;S.path==="cobble"?ue=1:S.path==="wood_pier"?ue=2:S.path!=="none"&&(ue=3);let de=0;if(ue>0){let N=0;const pe=[[x,h-1],[x+1,h],[x,h+1],[x-1,h]];for(const[ee,ae]of pe){const Ae=e.grid[ae]?.[ee];if(!Ae||Ae.path==="none"){const{rx0:Ue,ry0:ze}=Xe(ee,ae,1,1,o),Le=Ue-w,We=ze-A;We===-1?N|=1:Le===1?N|=2:We===1?N|=4:Le===-1&&(N|=8)}}de=ue+N*4}const I=d*tt;this.terrainData[I]=Z,this.terrainData[I+1]=q,this.terrainData[I+2]=M,this.terrainData[I+3]=D,this.terrainData[I+4]=V,this.terrainData[I+5]=de,this.terrainData[I+6]=T+(p?0:10),this.terrainData[I+7]=se,d++,p&&(S.terrain==="grass"||S.terrain==="forest")&&S.path==="none"&&!S.buildingUid&&y.push([Z,q,k])}}this.terrainCount=d,this.waterCount=t;const v=i||c==="winter",g=Math.min(Nt,Math.max(0,n)),l=v?Math.round(g*.28):g;let m=0;if(y.length>0&&l>0){const h=v?2:Math.max(2,Math.min(5,Math.ceil(l*1.65/y.length)));for(let u=0;u<y.length&&m<l;u++){const[x,S,p]=y[u],w=S*1.9,A=Math.sin(x*.017+w*.015)+Math.cos(x*.026-w*.021)+.55*Math.sin(x*.051+w*.043),T=v?.42:-.05;if(A<T){if(!v&&we(u*19,311)>.9&&m<l){const V=(we(u*7,41)-.5)*(Fe*.45),se=(we(u*11,83)-1)*(Oe*.45),ne=m*ot;this.grassData[ne]=x+V,this.grassData[ne+1]=S+se,this.grassData[ne+2]=6.5+p*2.5,this.grassData[ne+3]=p,this.grassData[ne+4]=p*6.28318,this.grassData[ne+5]=0,m++}continue}const Z=Math.min(1,(A-T)/(v?1.45:1.85)),q=Math.max(1,Math.round(1+Z*(h-1))),k=.25+we(u*5,67)*.5,M=.25+we(u*9,131)*.5,D=v?A>1.08&&we(u*17,257)>.85:A>.58&&we(u*17,257)>.42;for(let V=0;V<q&&m<l;V++){const se=we(u*13+V*7,91),ne=we(u*29+V*11,173),ue=Math.max(.08,Math.min(.92,k+(se-.5)*.58)),de=Math.max(.08,Math.min(.92,M+(ne-.5)*.58)),I=(ue-de)*(Fe*.42),N=(ue+de-1)*(Oe*.42),pe=D&&we(u+V*31,409)>(v?.78:.56)?1:0,ee=m*ot;this.grassData[ee]=x+I,this.grassData[ee+1]=S+N,this.grassData[ee+2]=v?(pe>.5?6.4:5.6)+we(u*3+V,53)*2.8:(pe>.5?8.2:7.2)+we(u*3+V,53)*4.4,this.grassData[ee+3]=we(u*23+V*17,509),this.grassData[ee+4]=(se*6.28318+ne*3.14159)%6.28318,this.grassData[ee+5]=pe,m++}}}this.grassCount=m}collectInteractors(e,o,i){let c=0;i.active&&(this.interactorData[0]=i.wx,this.interactorData[1]=i.wy,this.interactorData[2]=66,this.interactorData[3]=1.35,c=1);for(let n=0;n<e.villagers.length&&c<Gt;n++){const d=e.villagers[n],t=Math.max(0,Math.min(Se-1,Math.floor(d.gx))),y=Math.max(0,Math.min(Se-1,Math.floor(d.gy))),v=e.grid[y]?.[t]?.elevation??0,g=Ye(d.gx,d.gy,o),l=c*kt;this.interactorData[l]=g.wx,this.interactorData[l+1]=g.wy-v*Be,this.interactorData[l+2]=34,this.interactorData[l+3]=.95,c++}this.interactorCount=c}collectSortedSceneAndLights(e,o,i,c,n,d,t,y,v,g){const l=o.viewRot??0,m=!!e.state.settings.cutawayMode,h=this.isReducedMotion(),u=!h&&ht("beasts").ready,x=(_,a,b,$,z,L,F,U,X,K,C,Y,O,G,W,j)=>{if(!u||k>=fe||D>=qe)return!1;const _e=Xo[_];if(!_e)return!1;const oe=D++,H=this.rawSkeletalPoses[oe];H.villagerId="molly",H.bundleGroup="beasts",H.skinId=_e,H.wx=a,H.wy=b,H.drawW=L?-$:$,H.drawH=z,H.spriteId=j,H.walkPhase=U,H.isWalking=F,H.facingLeft=L,H.alpha=1,H.greetWave=X,H.tendingLean=0,H.phaseSeed=K;const ie=this.slots[k++];return ie.rxMin=C+O-.12,ie.ryMin=Y+G-.12,ie.rxMax=C+O-.02,ie.ryMax=Y+G-.02,ie.depth=W,ie.wx=a,ie.wy=b,ie.drawW=H.drawW,ie.drawH=z,ie.spriteId=j,ie.swayAmp=0,ie.rotRad=0,ie.pivotY=0,ie.alpha=0,ie.tintFlag=0,ie.skeletalPoseIdx=oe,ie.shadowScale=0,ie.emissiveBoost=0,ie.phaseSeed=K,ie.extraCount=0,ie.extraStart=0,!0},S=1/Math.max(.15,o.zoom),p=(i*.5+380)*S,w=(c*.5+420)*S,A=o.x-p,T=o.x+p,Z=o.y-w,q=o.y+w;let k=0,M=0,D=0,V=0;this.chimneyCount=0;const se=!!(e.state.supply.activeBrew&&e.state.supply.activeBrew.endsAt>n),ne=g?.bulldozerActive&&g.hoverTile?e.grid[g.hoverTile.gy]?.[g.hoverTile.gx]?.buildingUid??null:null,ue=go(o),de=Ye(ue.fgx,ue.fgy,l),I=(_,a,b,$,z,L,F,U)=>{if(V>=this.lightCandidates.length)return;const X=_-de.wx,K=a-de.wy,C=this.lightCandidates[V++];C.distSq=X*X+K*K,C.wx=_,C.wy=a,C.z=b,C.radius=$,C.r=z,C.g=L,C.b=F,C.intensity=U},N=this.period==="night"||this.period==="dusk",pe=d.resolve("hogsmeade_stone_bridge");if(pe)for(const[_,a,b,$]of Oo){const z=e.grid[a]?.[_];if(!z||z.buildingUid||z.terrain!=="water"||!e.state.sandboxMode&&!this.unlockedZonesSet.has(z.zoneId))continue;const L=Ye(b,$,l),F=L.wy-z.elevation*Be+12;if(L.wx<A||L.wx>T||F<Z||F>q)continue;if(k>=fe)break;const{rx0:U,ry0:X,rbw:K,rbh:C}=Xe(_-1,a,3,1,l),Y=148,O=Y*(pe.height/pe.width),G=this.slots[k++];G.rxMin=U+.05,G.ryMin=X+.05,G.rxMax=U+K-.05,G.ryMax=X+C-.05,G.depth=U+K+X+C-.12,G.wx=L.wx,G.wy=F,G.drawW=Y,G.drawH=O,G.spriteId=pe.id,G.swayAmp=0,G.rotRad=0,G.pivotY=0,G.alpha=1,G.tintFlag=0,G.skeletalPoseIdx=-1,G.shadowScale=.85,G.emissiveBoost=.35,G.phaseSeed=_*.7+a,G.extraCount=0,G.extraStart=0,N&&I(L.wx,F-14,30,155,1,.76,.3,1.25)}const ee=this.buildingByUidScratch;ee.clear();for(let _=0;_<e.state.buildings.length;_++){const a=e.state.buildings[_];ee.set(a.uid,a)}let ae=null;if(g?.hoverTile&&!g.bulldozerActive){const _=g.movingBuildingUid?ee.get(g.movingBuildingUid):void 0,a=g.selectedCatalogItem??(_?et(_.itemId):void 0);if(a?.connectableGroup){const b=g.rotation??0;if(e.canPlaceItem(a,g.hoverTile.gx,g.hoverTile.gy,b,g.movingBuildingUid??void 0).ok){const{bw:$,bh:z}=e.getBuildingFootprint(a,b);ae={gx:g.hoverTile.gx,gy:g.hoverTile.gy,bw:$,bh:z,elev:e.grid[g.hoverTile.gy]?.[g.hoverTile.gx]?.elevation??0,group:a.connectableGroup}}}}const Ae=(_,a,b,$,z,L)=>{const{rx0:F,ry0:U}=Xe(_,a,b,$,l),X=(C,Y)=>{const{gx:O,gy:G}=co(C,Y,l);if(O<0||G<0||O>=Se||G>=Se)return!1;if(ae&&ae.group===L&&ae.elev===z&&O>=ae.gx&&O<ae.gx+ae.bw&&G>=ae.gy&&G<ae.gy+ae.bh)return!0;const W=e.grid[G]?.[O];if(!W||!W.buildingUid||W.buildingUid===g?.movingBuildingUid||(W.elevation??0)!==z)return!1;const j=ee.get(W.buildingUid);return!j||n<j.constructEndsAt?!1:et(j.itemId)?.connectableGroup===L};let K=0;return X(F-1,U)&&(K|=1),X(F-1,U+1)&&(K|=2),X(F,U-1)&&(K|=4),X(F+1,U-1)&&(K|=8),X(F+2,U)&&(K|=16),X(F+2,U+1)&&(K|=32),X(F,U+2)&&(K|=64),X(F+1,U+2)&&(K|=128),X(F-1,U-1)&&(K|=256),X(F+2,U-1)&&(K|=512),X(F+2,U+2)&&(K|=1024),X(F-1,U+2)&&(K|=2048),K};for(let _=0;_<e.state.buildings.length&&k<fe;_++){const a=e.state.buildings[_],b=et(a.itemId);if(!b)continue;const{bw:$,bh:z}=e.getBuildingFootprint(b,a.rotation),{rx0:L,ry0:F,rbw:U,rbh:X}=Xe(a.gx,a.gy,$,z,l),K=e.grid[a.gy]?.[a.gx]?.elevation??0,C=(L-F+(U-X)*.5)*(Fe*.5),Y=(L+U+F+X)*(Oe*.5)-K*Be;if(C<A||C>T||Y<Z||Y>q)continue;const O=n<a.constructEndsAt;let G=O?"prop_construction_site":Tt(b.id,b.spriteKey),W=0;if(!O&&b.isFarmlandPlot)if(!a.cropId)G="crop_plot_tilled";else{const R=a.cropPlantedAt??n-1e4,f=a.cropReadyAt??n,P=Math.max(1e3,f-R);W=n>=f?1:Math.max(0,Math.min(.99,(n-R)/P)),G=W>=.25&&W<.66?"crop_plot_sprouts":"crop_plot_tilled"}if(!G)continue;const j=!!b.connectableGroup,_e=!O&&b.connectableGroup?Ae(a.gx,a.gy,$,z,K,b.connectableGroup):0,oe=(_e>0?d.resolve(`conn:${G}:${_e}`):void 0)??d.resolve(G);if(!oe)continue;const H=b.width!==b.height,ie=O?1.04:Rt(b),le=($+z)*(Fe*.5)*ie,ce=le*(oe.height/oe.width),J=so(b,a,n,h,se),je=Pt(a.rotation,l,H,j),$t=!!G.startsWith("env_")&&G!=="env_mossy_rock",Qt=m&&!j&&($>=2||z>=2||ce>95),Zt=g?.movingBuildingUid===a.uid,ut=ne===a.uid?4:g?.selectedBuildingUid===a.uid?3:0;let dt=1,ft=1,pt=1,mt=0,Ct=J.scaleX,Lt=J.scaleY,vt=1,gt=1;if(!h){const R=g?.squashMap?.get(a.uid);if(R!==void 0){const P=n-R;if(P>=460||P<0)g?.squashMap?.delete(a.uid);else{const B=P/460,ye=.145*Math.exp(-5.4*B)*Math.sin(B*Math.PI*3);dt=1+ye,ft=1/(1+ye*.92)}}const f=g?.completionPopMap?.get(a.uid);if(f!==void 0){const P=(n-f)/1300;if(P>=1||P<0)g?.completionPopMap?.delete(a.uid);else{const B=Math.sin(P*Math.PI*2.8)*Math.exp(-P*3.4);pt=P<.11?.72+P/.11*.34:1+B*.13,mt=P<.36?Math.sin(P/.36*Math.PI)*14:0}}if(J.isActive){const P=J.pulsePhase,B=Math.sin(P)*.032+Math.sin(P*2+.45)*.0055;Ct=1+B,Lt=1/(1+B*1.04)}if(!O&&!a.awaitingUnveil&&!a.isBrokenDown&&((a.readyBubbles??0)>0||!!(a.readyFarmGoods&&a.readyFarmGoods.length>0)||!!(b.isFarmlandPlot&&a.cropId&&a.cropReadyAt&&n>=a.cropReadyAt)||!!(b.isAnimalPasturePlot&&a.pastureAnimalId&&a.pastureReadyAt&&n>=a.pastureReadyAt))){const B=n*.0026+a.gx*1.93+a.gy*2.71,ye=J.isActive?.008:.016,me=Math.sin(B)*ye;vt=1-me*.88,gt=1+me}}const E=this.slots[k++];E.rxMin=L+.04,E.ryMin=F+.04,E.rxMax=L+U-.04,E.ryMax=F+X-.04,E.depth=L+U+F+X-.05,E.wx=C,E.wy=Y+4-mt;const rt=le*Ct*vt*dt*pt,Mt=ce*Lt*gt*ft*pt;E.drawW=je?-rt:rt,E.drawH=Mt,E.spriteId=oe.id,E.swayAmp=$t?3.8:b.category==="creature"?1.4:0,E.rotRad=0,E.pivotY=0,E.alpha=Zt?.35:Qt?.3:1,E.tintFlag=ut,E.skeletalPoseIdx=-1;const Pe=Xt(b.id);if(E.shadowScale=j?0:1,E.emissiveBoost=(b.isFlooPortal?1.35:Pe?Pe.emissiveBoost:j?0:.85)+J.furnaceGlowBoost,E.phaseSeed=a.gx*1.7+a.gy*2.3,E.extraStart=M,E.extraCount=0,!O&&!a.isBrokenDown&&!h&&this.chimneyCount<Ht){if(J.smokeIntensity>0){const R=Math.min(5,Math.max(1,a.workshopQueue?.length??1)),f=this.chimneyCount*at;this.chimneyEmitters[f]=b.id==="burrow_house_canon"?C-le*.04:C+le*.14,this.chimneyEmitters[f+1]=Y-ce*.8,this.chimneyEmitters[f+2]=E.phaseSeed,this.chimneyEmitters[f+3]=R,this.chimneyCount++}else if(Uo.has(b.id)){const R=this.chimneyCount*at;this.chimneyEmitters[R]=b.id==="burrow_house_canon"?C-le*.04:C+le*.14,this.chimneyEmitters[R+1]=Y-ce*(b.id==="burrow_house_canon"?.92:.82),this.chimneyEmitters[R+2]=E.phaseSeed,this.chimneyEmitters[R+3]=0,this.chimneyCount++}}if(O){const R=d.resolve("ui_icon_hammer_wand");if(R&&M<this.extras.length){const f=this.extras[M++],P=Math.min(36,Math.max(22,le*.28));f.wx=C+le*.2,f.wy=Y-ce*.62+Math.sin(n*.006+E.phaseSeed)*3,f.drawW=P,f.drawH=P*(R.height/R.width),f.spriteId=R.id,f.swayAmp=0,f.rotRad=Math.sin(n*.008+a.gx)*.24,f.pivotY=.5,f.alpha=.95,f.tintFlag=0,f.shadowScale=0,f.emissiveBoost=.85,f.phaseSeed=E.phaseSeed,E.extraCount++}}else if(a.awaitingUnveil){const R=d.resolve("prop_ribbon_unveil");if(R&&M<this.extras.length){const f=this.extras[M++],P=Math.sin(n*.005+E.phaseSeed)*4.5,B=Math.min(54,Math.max(32,le*.42));f.wx=C,f.wy=Y-ce*.55+P,f.drawW=B,f.drawH=B*(R.height/R.width),f.spriteId=R.id,f.swayAmp=0,f.rotRad=Math.sin(n*.0035)*.06,f.pivotY=.5,f.alpha=1,f.tintFlag=0,f.shadowScale=0,f.emissiveBoost=1.15,f.phaseSeed=E.phaseSeed,E.extraCount++}}if(!O&&!a.awaitingUnveil&&!a.isBrokenDown&&!h&&Ho.has(b.id)&&(J.isActive||a.readyFarmGoods&&a.readyFarmGoods.length>0)&&k<fe&&D<qe){const R=D++,f=this.rawSkeletalPoses[R],P=!!(a.readyFarmGoods&&a.readyFarmGoods.length>0);f.villagerId="molly",f.bundleGroup="workshops",f.skinId=b.id,f.wx=C,f.wy=Y+4-mt,f.drawW=je?-rt:rt,f.drawH=Mt,f.spriteId=oe.id,f.walkPhase=(n*.0052+E.phaseSeed)%(Math.PI*2),f.isWalking=J.isActive,f.facingLeft=je,f.alpha=E.alpha,f.greetWave=P?.55+.45*Math.sin(n*.005+E.phaseSeed):0,f.tendingLean=0,f.phaseSeed=E.phaseSeed;const B=this.slots[k++];B.rxMin=L+U-.14,B.ryMin=F+X-.14,B.rxMax=L+U-.01,B.ryMax=F+X-.01,B.depth=E.depth+.04,B.wx=f.wx,B.wy=f.wy,B.drawW=f.drawW,B.drawH=f.drawH,B.spriteId=oe.id,B.swayAmp=0,B.rotRad=0,B.pivotY=0,B.alpha=0,B.tintFlag=0,B.skeletalPoseIdx=R,B.shadowScale=0,B.emissiveBoost=0,B.phaseSeed=E.phaseSeed,B.extraCount=0,B.extraStart=0}const Dt=je?-1:1;if(!O&&b.id==="burrow_windmill_canon"){const R=d.resolve("prop_windmill_sails");if(R&&M<this.extras.length){const f=this.extras[M++],P=le*.78;f.wx=C-le*.06*Dt,f.wy=Y+4-ce*.67,f.drawW=je?-P:P,f.drawH=P,f.spriteId=R.id,f.swayAmp=0,f.rotRad=h?.38:(n*.0013+J.extraRotorRad)%6.28318,f.pivotY=.5,f.alpha=E.alpha,f.tintFlag=ut,f.shadowScale=0,f.emissiveBoost=.1,f.phaseSeed=E.phaseSeed,E.extraCount++}}else if(!O&&b.id==="burrow_reed_pond_mill"){const R=d.resolve("prop_waterwheel_rotor");if(R&&M<this.extras.length){const f=this.extras[M++],P=le*.44;f.wx=C+le*.18*Dt,f.wy=Y+4-ce*.34,f.drawW=je?-P:P,f.drawH=P,f.spriteId=R.id,f.swayAmp=0,f.rotRad=h?.2:(n*.0018+J.extraRotorRad)%6.28318,f.pivotY=.5,f.alpha=E.alpha,f.tintFlag=ut,f.shadowScale=0,f.emissiveBoost=.05,f.phaseSeed=E.phaseSeed,E.extraCount++}}if(!O&&J.isActive&&J.activeGoodIconKey&&!(a.readyFarmGoods&&a.readyFarmGoods.length>0)&&!(a.readyBubbles&&a.readyBubbles>0)&&M<this.extras.length){const R=d.resolve(J.activeGoodIconKey);if(R){const f=this.extras[M++],P=h?0:Math.sin(n*.0052+E.phaseSeed)*2.8,B=Math.min(26,Math.max(18,le*.2));f.wx=C,f.wy=Y-Math.max(30,ce*.72)+P,f.drawW=B,f.drawH=B*(R.height/R.width),f.spriteId=R.id,f.swayAmp=0,f.rotRad=0,f.pivotY=.5,f.alpha=.9*E.alpha,f.tintFlag=0,f.shadowScale=0,f.emissiveBoost=.65,f.phaseSeed=E.phaseSeed,E.extraCount++}}if(!O&&b.isFarmlandPlot&&a.cropId&&W>=.45){const R=xt[a.cropId],f=R?d.resolve(R.iconKey):void 0;if(f){const P=W>=1,B=P?1:.56+Math.max(0,Math.min(1,(W-.45)/.55))*.38,ye=o.zoom>=.68&&M<fe-480,me=ye?Wo:ko;let Q=.285;a.cropId==="garden_pumpkin"||a.cropId==="crisp_cabbage"||a.cropId==="ruby_strawberry"||a.cropId==="dew_blueberry"||a.cropId==="blush_peony"||a.cropId==="honey_carrot"?Q=.295:a.cropId==="burrow_apple"||a.cropId==="golden_corn"||a.cropId==="ruby_tomato"||a.cropId==="hedge_sunflower"?Q=.305:a.cropId==="baby_mandrake"&&(Q=.275);const ke=ye?1:1.12,Ee=le*Q*B*ke,ve=f.height/Math.max(1,f.width),Ne=a.cropId==="garden_pumpkin"||a.cropId==="crisp_cabbage"||a.cropId==="baby_mandrake"||a.cropId==="glow_mushroom",ge=h?0:Ne?.95:2.85,Ve=a.gx*7+a.gy*13,xe=Y+4;for(let Ce=0;Ce<me.length&&M<this.extras.length;Ce++){const Te=me[Ce],te=Te[2],be=.94+(te*7+Math.abs(Ve))%5*.025,Ge=Ee*be,Ke=Ge*ve,He=(we(a.gx*13+te,a.gy*7+3)-.5)*3.4,Je=(we(a.gx*5+11,a.gy*17+te)-.5)*2,re=this.extras[M++];re.wx=C+Te[0]*le+He,re.wy=xe+Te[1]*ce+Ke*.1+Je,re.drawW=Ge*dt*(P?vt:1),re.drawH=Ke*ft*(P?gt:1),re.spriteId=f.id,re.swayAmp=ge,re.rotRad=0,re.pivotY=0,re.alpha=1,re.tintFlag=0,re.shadowScale=.55,re.emissiveBoost=R?.nocturnalGlowColor?1.15:.08,re.phaseSeed=E.phaseSeed+te*.65,E.extraCount++}}}if(!O&&b.isAnimalPasturePlot&&a.pastureAnimalId){const R=Ft[a.pastureAnimalId];if(R){const f=(_e&204)!==0,P=(_e&51)!==0,B=le*(f?.3:.21),ye=ce*(P?.14:.09),me=a.pastureAnimalId==="daisy_cow"||a.pastureAnimalId==="silver_hippogriff"||a.pastureAnimalId==="shadow_thestral"||a.pastureAnimalId==="moon_unicorn"||a.pastureAnimalId==="vn_noel_brocade_calf"?48:a.pastureAnimalId==="ottery_sheep"||a.pastureAnimalId==="yule_holly_unicorn"||a.pastureAnimalId==="vn_noel_bac_ha_dog"?44:39,Q=Y+4,ke=!!(a.pastureReadyAt&&n>=a.pastureReadyAt),Ee=this.period==="night"&&!ke,ve=R.spritePair[0],Ne=wt(ve);for(let ge=0;ge<2&&M<this.extras.length;ge++){const Ve=a.gx*19.3+a.gy*31.7+ge*53.1,xe=nt(ve,n,Ve,B,ye,Ee,h,ct),Ce=d.resolve(xe.spriteKey),Te=Ce??d.resolve(ve);if(!Te)continue;const te=Ce?xe.flipX:xe.facingLeft!==(Ne?.idleFacingLeft??!1),be=C+(ge===0?-le*.05:le*.07),Ge=Q-ce*(ge===0?.43:.31),Ke=ge===0?1:.84,He=me*Ke*xe.scaleX,Je=me*Ke*(Te.height/Te.width)*xe.scaleY,re=be+xe.offsetX,It=Ge+xe.offsetY-xe.liftY;if(x(ve,re,It,He,Je,te,xe.isWalking,xe.strideCyclePhase*Math.PI*2,ke?.65:0,E.phaseSeed+ge*1.7,L,F,U,X,E.depth+.025+ge*.004,Te.id))continue;const Re=this.extras[M++];Re.wx=re,Re.wy=It,Re.drawW=te?-He:He,Re.drawH=Je,Re.spriteId=Te.id,Re.swayAmp=0,Re.rotRad=xe.rotRad,Re.pivotY=0,Re.alpha=1,Re.tintFlag=0,Re.shadowScale=xe.shadowScale,Re.emissiveBoost=a.pastureAnimalId==="moon_unicorn"||a.pastureAnimalId==="yule_star_phoenix"?.55:.1,Re.phaseSeed=E.phaseSeed+ge*1.7,E.extraCount++}}}if(!O&&(b.id==="burrow_chicken_coop"||b.id==="burrow_puffskein_pasture")){const R=b.id==="burrow_chicken_coop"?[{baseKey:"beast_hen",scale:36,offXFrac:.02,offYFrac:.34}]:[{baseKey:"beast_puffskein",scale:35,offXFrac:-.07,offYFrac:.42},{baseKey:"beast_niffler",scale:36,offXFrac:.08,offYFrac:.3}],f=Y+4,P=this.period==="night",B=le*(b.id==="burrow_puffskein_pasture"?.22:.18),ye=ce*.09;for(let me=0;me<R.length&&M<this.extras.length;me++){const Q=R[me],ke=wt(Q.baseKey),Ee=a.gx*29.7+a.gy*17.3+me*47.9,ve=nt(Q.baseKey,n,Ee,B,ye,P,h,ct),Ne=d.resolve(ve.spriteKey),ge=Ne??d.resolve(Q.baseKey);if(!ge)continue;const Ve=Ne?ve.flipX:ve.facingLeft!==(ke?.idleFacingLeft??!1),xe=Q.scale*ve.scaleX,Ce=Q.scale*(ge.height/ge.width)*ve.scaleY,Te=C+le*Q.offXFrac+ve.offsetX,te=f-ce*Q.offYFrac+ve.offsetY-ve.liftY;if(x(Q.baseKey,Te,te,xe,Ce,Ve,ve.isWalking,ve.strideCyclePhase*Math.PI*2,(a.readyFarmGoods?.length??0)>0||(a.readyBubbles??0)>0?.55:0,E.phaseSeed+me*1.9,L,F,U,X,E.depth+.028+me*.004,ge.id))continue;const be=this.extras[M++];be.wx=Te,be.wy=te,be.drawW=Ve?-xe:xe,be.drawH=Ce,be.spriteId=ge.id,be.swayAmp=0,be.rotRad=ve.rotRad,be.pivotY=0,be.alpha=1,be.tintFlag=0,be.shadowScale=ve.shadowScale,be.emissiveBoost=.08,be.phaseSeed=E.phaseSeed+me*1.9,E.extraCount++}}if(!O&&b.isCreatureHabitat&&!b.isRuralFarmstead&&!a.isEscaped){const R=ro(b.id);if(R&&M<this.extras.length){const f=wt(R),P=le*.24,B=ce*.1,ye=Y+4,me=a.gx*23.1+a.gy*17.9+5,Q=nt(R,n,me,P,B,!1,h,ct),ke=d.resolve(Q.spriteKey),Ee=ke??d.resolve(R);if(Ee){const ve=a.creatureStage==="baby"?.6:a.creatureStage==="legendary"?1.08:.88,Ne=ke?Q.flipX:Q.facingLeft!==(f?.idleFacingLeft??!1),ge=42*ve*Q.scaleX,Ve=42*ve*(Ee.height/Ee.width)*Q.scaleY,xe=C+Q.offsetX,Ce=ye-ce*.22+Q.offsetY-Q.liftY;if(!x(R,xe,Ce,ge,Ve,Ne,Q.isWalking,Q.strideCyclePhase*Math.PI*2,(a.readyBubbles??0)>0?.6:0,E.phaseSeed,L,F,U,X,E.depth+.03,Ee.id)){const te=this.extras[M++];te.wx=xe,te.wy=Ce,te.drawW=Ne?-ge:ge,te.drawH=Ve,te.spriteId=Ee.id,te.swayAmp=0,te.rotRad=Q.rotRad,te.pivotY=0,te.alpha=1,te.tintFlag=0,te.shadowScale=Q.shadowScale,te.emissiveBoost=a.creatureMorph==="radiant"||a.creatureMorph==="mystic"?.85:.14,te.phaseSeed=E.phaseSeed,E.extraCount++}if(a.hasBabyOffspring&&M<this.extras.length){const te=nt(R,Math.max(0,n-650),me,P*.92,B*.92,!1,h,ct),be=d.resolve(te.spriteKey),Ge=be??Ee,Ke=be?te.flipX:te.facingLeft!==(f?.idleFacingLeft??!1),He=24*te.scaleX,Je=24*(Ge.height/Ge.width)*te.scaleY,re=this.extras[M++];re.wx=C+te.offsetX,re.wy=ye-ce*.16+te.offsetY-te.liftY,re.drawW=Ke?-He:He,re.drawH=Je,re.spriteId=Ge.id,re.swayAmp=0,re.rotRad=te.rotRad,re.pivotY=0,re.alpha=1,re.tintFlag=0,re.shadowScale=te.shadowScale,re.emissiveBoost=.14,re.phaseSeed=E.phaseSeed+2.3,E.extraCount++}}}}else if(!O&&b.id==="black_lake_boats"){const R=d.resolve("vehicle_lake_boat");if(R){const f=Y+4;for(let P=0;P<2&&M<this.extras.length;P++){const B=n*.0015+P*Math.PI,ye=36,me=ye*(R.height/R.width),Q=this.extras[M++];Q.wx=C+Math.cos(B)*le*.34,Q.wy=f-ce*.16+Math.sin(B)*ce*.11+me*.25,Q.drawW=-Math.sin(B)<0?-ye:ye,Q.drawH=me,Q.spriteId=R.id,Q.swayAmp=0,Q.rotRad=0,Q.pivotY=0,Q.alpha=1,Q.tintFlag=0,Q.shadowScale=.55,Q.emissiveBoost=.25,Q.phaseSeed=E.phaseSeed+P,E.extraCount++}}}if(!g?.skipReadyBubbleSprites&&!O&&!a.awaitingUnveil&&M<this.extras.length){let R;b.isFarmlandPlot&&a.cropId&&W>=1?R=xt[a.cropId]?.iconKey:b.isAnimalPasturePlot&&a.pastureAnimalId&&a.pastureReadyAt&&n>=a.pastureReadyAt?R=Ft[a.pastureAnimalId]?.iconKey:((a.readyFarmGoods?.length??0)>0||(a.readyBubbles??0)>0)&&(R="ui_icon_golden_sickle");const f=R?d.resolve(R):void 0;if(f){const P=this.extras[M++],B=Math.sin(n*.0046+E.phaseSeed)*3.8;P.wx=C,P.wy=Y-Math.max(34,ce*.78)+B,P.drawW=24,P.drawH=24*(f.height/f.width),P.spriteId=f.id,P.swayAmp=0,P.rotRad=0,P.pivotY=.5,P.alpha=.98,P.tintFlag=0,P.shadowScale=0,P.emissiveBoost=1.18,P.phaseSeed=E.phaseSeed,E.extraCount++}}if(!O){if(b.isFlooPortal){const R=.92+Math.sin(n*.006+a.gx)*.12;I(C,Y-8,34,195,.16,.96,.64,(N?1.65:.95)*R)}else if(b.isFarmlandPlot&&a.cropId){const R=xt[a.cropId]?.nocturnalGlowColor;if(R){const[f,P,B]=zo(R,[.35,.82,.98]);I(C,Y-10,20,96,f,P,B,N?1.15:.45)}}else if(Pe){const R=this.weatherKind==="snow"||this.seasonId==="winter";if(N||Pe.activeInDaySnow&&R){const f=.94+Math.sin(n*.0052+a.gx*1.9+a.gy*1.3)*.06,P=N?1:.38;I(C,Y-(Pe.secondaryLakePool?24:12),Pe.secondaryLakePool?52:36,Pe.radius,Pe.rgb[0],Pe.rgb[1],Pe.rgb[2],Pe.intensity*P*f),N&&Pe.secondaryLakePool&&I(C+18,Y-4,22,135,.3,.78,1,.98*f)}}else if($>=2||z>=2||b.category==="shop"||b.category==="decor"){const R=b.id==="burrow_house_canon"||b.id==="molly_apple_bakery"||b.id==="burrow_broomsticks_canon"||b.id==="burrow_honeydukes_canon"||b.id==="burrow_feast_marquee";if(N){const f=.95+Math.sin(n*.0045+a.gx*2.1)*.06;I(C,Y-(b.id==="burrow_house_canon"?26:14),b.id==="burrow_house_canon"?56:42,R?200:140,1,.72,.26,(R?1.35:.85)*f),b.id==="burrow_house_canon"&&I(C-16,Y-6,28,130,.14,.95,.52,1.15*(.92+Math.sin(n*.0068)*.08))}else if(J.isActive){const f=Math.min(5,Math.max(1,a.workshopQueue?.length??1)),P=.9+Math.sin(n*(.008+f*.0014)+a.gx*1.7)*.1;I(C,Y-12,36,138+f*14,1,.68,.24,(.62+f*.13)*P)}}}}const Ue=this.seasonId==="winter"||this.weatherKind==="snow",ze=Ue?no:Yo;for(const[_,a,b,$,z]of ze){if(k>=fe)break;const L=e.grid[a]?.[_];if(!L||L.buildingUid||L.path!=="none"||L.terrain!=="grass"||!e.state.sandboxMode&&!this.unlockedZonesSet.has(L.zoneId)||$>=1.4&&(e.grid[a-1]?.[_]?.buildingUid||e.grid[a+1]?.[_]?.buildingUid||e.grid[a]?.[_-1]?.buildingUid||e.grid[a]?.[_+1]?.buildingUid))continue;const F=Ye(_+.5,a+.5,l),U=F.wy-L.elevation*Be;if(F.wx<A||F.wx>T||U<Z||U>q)continue;const X=d.resolve(b);if(!X)continue;const{rx:K,ry:C}=At(_+.5,a+.5,l),O=(b==="env_flower_patch"||b==="env_bush_flowers"||b==="env_mossy_rock"||b==="yule_holly_hedgerow"||b==="yule_snowdrop_moss_log"||b==="yule_edelweiss_alpine_rockery"||b==="yule_puffskein_snowballs"?36:58)*$,G=O*(X.height/X.width),W=Xt(b),j=this.slots[k++];j.rxMin=K-.22,j.ryMin=C-.22,j.rxMax=K+.22,j.ryMax=C+.22,j.depth=K+C+.28,j.wx=F.wx,j.wy=U,j.drawW=z?-O:O,j.drawH=G,j.spriteId=X.id,j.swayAmp=b==="env_mossy_rock"||b.startsWith("yule_")?0:2.8,j.rotRad=0,j.pivotY=0,j.alpha=1,j.tintFlag=0,j.skeletalPoseIdx=-1,j.shadowScale=.72,j.emissiveBoost=W?W.emissiveBoost:0,j.phaseSeed=_*1.3+a*.9,j.extraCount=0,j.extraStart=0,W&&(N||W.activeInDaySnow)&&I(F.wx,U-12,36,W.radius*.82,W.rgb[0],W.rgb[1],W.rgb[2],W.intensity*(N?.58:.24))}if(g?.hoverTile&&k<fe){const _=g.movingBuildingUid?ee.get(g.movingBuildingUid):void 0,a=g.selectedCatalogItem??(_?et(_.itemId):void 0),b=a?Tt(a.id,a.spriteKey):void 0;if(a&&b){const $=g.rotation??0,z=d.resolve(b);if(z){const{gx:L,gy:F}=g.hoverTile,{bw:U,bh:X}=e.getBuildingFootprint(a,$),{rx0:K,ry0:C,rbw:Y,rbh:O}=Xe(L,F,U,X,l),G=e.grid[F]?.[L]?.elevation??0,W=(K-C+(Y-O)*.5)*(Fe*.5),j=(K+Y+C+O)*(Oe*.5)-G*Be,_e=a.width!==a.height,oe=!!a.connectableGroup,H=Rt(a),ie=(U+X)*(Fe*.5)*H,Ze=ie*(z.height/z.width),le=Pt($,l,_e,oe),ce=e.canPlaceItem(a,L,F,$,g.movingBuildingUid??void 0).ok,J=this.slots[k++];J.rxMin=K+.04,J.ryMin=C+.04,J.rxMax=K+Y-.04,J.ryMax=C+O-.04,J.depth=K+Y+C+O+.02,J.wx=W,J.wy=j+4-Math.abs(Math.sin(n*.005))*2.5,J.drawW=le?-ie:ie,J.drawH=Ze,J.spriteId=z.id,J.swayAmp=0,J.rotRad=0,J.pivotY=0,J.alpha=.82,J.tintFlag=ce?1:2,J.skeletalPoseIdx=-1,J.shadowScale=.5,J.emissiveBoost=.45,J.phaseSeed=L+F,J.extraCount=0,J.extraStart=0}}}for(let _=0;_<e.villagers.length&&k<fe;_++){const a=e.villagers[_],b=Math.max(0,Math.min(Se-1,Math.floor(a.gx))),$=Math.max(0,Math.min(Se-1,Math.floor(a.gy))),z=e.grid[$]?.[b]?.elevation??0,L=Ye(a.gx,a.gy,l),F=L.wy-z*Be;if(L.wx<A||L.wx>T||F<Z||F>q)continue;const U=a.state==="walking";if(U&&!h&&(this.weatherKind==="snow"||this.seasonId==="winter"||this.weatherKind==="rain"||this.weatherKind==="storm")){const H=this.lastFootprintPosByVillager.get(a.id),ie=H?L.wx-H.wx:999,Ze=H?F-H.wy:999;if(!H||ie*ie+Ze*Ze>=256&&n-H.at>=420){const le=H?Math.atan2(Ze,ie)+Math.PI*.5:a.facingLeft?-.45:.45,ce=this.footprintCursor*4;this.footprintRing[ce]=L.wx,this.footprintRing[ce+1]=F,this.footprintRing[ce+2]=le,this.footprintRing[ce+3]=n,this.footprintCursor=(this.footprintCursor+1)%32,this.footprintCount<32&&this.footprintCount++,H?(H.wx=L.wx,H.wy=F,H.at=n):this.lastFootprintPosByVillager.set(a.id,{wx:L.wx,wy:F,at:n})}}const X=U&&Math.floor(a.walkPhase*1.4)%2===1,K=d.resolve(X?a.walkSprite:a.idleSprite)??d.resolve(a.idleSprite);if(!K)continue;const C=a.id==="hagrid"?62:52,Y=C*(K.width/K.height),O=U?Math.abs(Math.sin(a.walkPhase*2.1))*2.8:Math.sin(n*.003+a.gx*1.7)*.7,G=U?Math.sin(a.walkPhase*1.05)*.045:0,{rx:W,ry:j}=At(a.gx,a.gy,l);let _e=-1;if(D<qe){_e=D++;const H=this.rawSkeletalPoses[_e];H.villagerId=a.id,H.bundleGroup="villagers",H.skinId=a.id,H.wx=L.wx,H.wy=F-O,H.drawW=a.facingLeft?-Y:Y,H.drawH=C,H.spriteId=K.id,H.walkPhase=a.walkPhase,H.isWalking=U,H.facingLeft=!!a.facingLeft,H.alpha=1,H.greetWave=h?0:Math.min(1,Math.max(0,(a.greetReactTimer??0)/.6)),H.tendingLean=!h&&!U&&(a.tendingSpotTimer??0)>0?1:0,H.phaseSeed=_*2.1}const oe=this.slots[k++];oe.rxMin=W-.18,oe.ryMin=j-.18,oe.rxMax=W+.18,oe.ryMax=j+.18,oe.depth=W+j+.3,oe.wx=L.wx,oe.wy=F-O,oe.drawW=a.facingLeft?-Y:Y,oe.drawH=C,oe.spriteId=K.id,oe.swayAmp=.8,oe.rotRad=G,oe.pivotY=0,oe.alpha=1,oe.tintFlag=0,oe.skeletalPoseIdx=_e,oe.shadowScale=.72,oe.emissiveBoost=.12,oe.phaseSeed=_*2.1,oe.extraCount=0,oe.extraStart=0}if(!e.state.sandboxMode)for(let _=0;_<this.lockedScenery.length&&k<fe;_++){const a=this.lockedScenery[_];if(this.unlockedZonesSet.has(a.zoneId))continue;const b=Math.max(0,Math.min(Se-1,Math.round(a.gx))),$=Math.max(0,Math.min(Se-1,Math.round(a.gy))),z=e.grid[$]?.[b]?.elevation??0,L=Ye(a.gx+.5,a.gy+.5,l),F=L.wy-z*Be;if(L.wx<A||L.wx>T||F<Z||F>q)continue;const U=Ue?lo(a):a.spriteKey,X=d.resolve(U);if(!X)continue;const K=U==="env_flower_patch"||U==="env_bush_flowers"||U==="env_mossy_rock"||U==="yule_holly_hedgerow"||U==="yule_snowdrop_moss_log"||U==="yule_edelweiss_alpine_rockery",C=(K?34:58)*a.scale,Y=C*(X.height/X.width),{rx:O,ry:G}=At(a.gx+.5,a.gy+.5,l),W=this.slots[k++];W.rxMin=O-.32,W.ryMin=G-.32,W.rxMax=O+.32,W.ryMax=G+.32,W.depth=O+G+.42,W.wx=L.wx,W.wy=F,W.drawW=a.flipX?-C:C,W.drawH=Y,W.spriteId=X.id,W.swayAmp=a.spriteKey==="env_mossy_rock"?0:K?2.6:4.8,W.rotRad=0,W.pivotY=0,W.alpha=1,W.tintFlag=0,W.skeletalPoseIdx=-1,W.shadowScale=.85,W.emissiveBoost=a.spriteKey==="env_tree_magic"?.55:0,W.phaseSeed=a.gx*.9+a.gy*1.4,W.extraCount=0,W.extraStart=0}this.sortAndPackSceneInstances(k);let Le=0;const We=Math.min(Vt,Math.max(0,t));for(let _=0;_<V&&Le<We;_++){let a=_,b=this.lightCandidates[_].distSq;for(let L=_+1;L<V;L++)this.lightCandidates[L].distSq<b&&(b=this.lightCandidates[L].distSq,a=L);if(a!==_){const L=this.lightCandidates[_];this.lightCandidates[_]=this.lightCandidates[a],this.lightCandidates[a]=L}const $=this.lightCandidates[_];if($.intensity<=.02)continue;const z=Le*Et;this.lightData[z]=$.wx,this.lightData[z+1]=$.wy,this.lightData[z+2]=$.z,this.lightData[z+3]=$.radius,this.lightData[z+4]=$.r,this.lightData[z+5]=$.g,this.lightData[z+6]=$.b,this.lightData[z+7]=$.intensity,Le++}this.lightCount=Le}sortAndPackSceneInstances(e){if(this.skeletalCount=0,e===0){this.sceneCount=0;return}this.topoHead.fill(-1,0,e),this.topoTail.fill(-1,0,e),this.topoInDeg.fill(0,0,e),this.topoEmitted.fill(0,0,e);let o=0;const i=.04,c=(h,u)=>{this.ensureEdgeCap(o+1);const x=o++;this.topoTo[x]=u,this.topoNext[x]=-1,this.topoHead[h]===-1?(this.topoHead[h]=x,this.topoTail[h]=x):(this.topoNext[this.topoTail[h]]=x,this.topoTail[h]=x),this.topoInDeg[u]++},n=this.topoSweepOrder,d=this.topoIsoL,t=this.topoIsoR;for(let h=0;h<e;h++){const u=this.slots[h];n[h]=h,d[h]=u.rxMin-u.ryMax,t[h]=u.rxMax-u.ryMin}const y=[701,301,132,57,23,10,4,1];for(let h=0;h<y.length;h++){const u=y[h];if(!(u>=e))for(let x=u;x<e;x++){const S=n[x],p=d[S];let w=x;for(;w>=u&&d[n[w-u]]>p;)n[w]=n[w-u],w-=u;n[w]=S}}for(let h=0;h<e;h++){const u=n[h],x=this.slots[u],S=t[u];for(let p=h+1;p<e;p++){const w=n[p];if(d[w]>=S-i)break;const A=this.slots[w];if(t[w]<=d[u]+i)continue;const T=x.rxMax<=A.rxMin+i&&x.ryMin<A.ryMax-i||x.ryMax<=A.ryMin+i&&x.rxMin<A.rxMax-i,Z=A.rxMax<=x.rxMin+i&&A.ryMin<x.ryMax-i||A.ryMax<=x.ryMin+i&&A.rxMin<x.rxMax-i;T&&!Z?c(u,w):Z&&!T&&c(w,u)}}let v=0,g=0;for(let h=0;h<e;h++)if(this.topoInDeg[h]===0){const u=this.slots[h].depth;let x=v,S=g;for(;x<S;){const p=x+S>>1;this.slots[this.topoReady[p]].depth<=u?x=p+1:S=p}x<g&&this.topoReady.copyWithin(x+1,x,g),this.topoReady[x]=h,g++}let l=0;const m=h=>{if(l>=fe)return;const u=this.slots[h];if(u.skeletalPoseIdx>=0&&this.skeletalCount<qe){const S=this.skeletalCount++;this.skeletalSortedIndices[S]=l;const p=this.rawSkeletalPoses[u.skeletalPoseIdx],w=this.skeletalPoses[S];w.villagerId=p.villagerId,w.bundleGroup=p.bundleGroup??"villagers",w.skinId=p.skinId,w.wx=p.wx,w.wy=p.wy,w.drawW=p.drawW,w.drawH=p.drawH,w.spriteId=p.spriteId,w.walkPhase=p.walkPhase,w.isWalking=p.isWalking,w.facingLeft=p.facingLeft,w.alpha=p.alpha,w.greetWave=p.greetWave??0,w.tendingLean=p.tendingLean??0,w.phaseSeed=p.phaseSeed??0}const x=l*Ie;this.sceneSpriteIds[l]=u.spriteId,this.sceneTintFlags[l]=u.tintFlag,this.sceneData[x]=u.wx,this.sceneData[x+1]=u.wy,this.sceneData[x+2]=u.drawW,this.sceneData[x+3]=u.drawH,this.sceneData[x+4]=u.spriteId,this.sceneData[x+5]=u.swayAmp,this.sceneData[x+6]=u.rotRad,this.sceneData[x+7]=u.pivotY,this.sceneData[x+8]=u.alpha+u.tintFlag*2,this.sceneData[x+9]=u.shadowScale,this.sceneData[x+10]=u.emissiveBoost,this.sceneData[x+11]=u.phaseSeed,l++;for(let S=0;S<u.extraCount&&l<fe;S++){const p=this.extras[u.extraStart+S];this.sceneSpriteIds[l]=p.spriteId,this.sceneTintFlags[l]=p.tintFlag;const w=l*Ie;this.sceneData[w]=p.wx,this.sceneData[w+1]=p.wy,this.sceneData[w+2]=p.drawW,this.sceneData[w+3]=p.drawH,this.sceneData[w+4]=p.spriteId,this.sceneData[w+5]=p.swayAmp,this.sceneData[w+6]=p.rotRad,this.sceneData[w+7]=p.pivotY,this.sceneData[w+8]=p.alpha+p.tintFlag*2,this.sceneData[w+9]=p.shadowScale,this.sceneData[w+10]=p.emissiveBoost,this.sceneData[w+11]=p.phaseSeed,l++}};for(;v<g;){const h=this.topoReady[v++];this.topoEmitted[h]=1,m(h);for(let u=this.topoHead[h];u!==-1;u=this.topoNext[u]){const x=this.topoTo[u];if(this.topoInDeg[x]--,this.topoInDeg[x]===0){const S=this.slots[x].depth;let p=v,w=g;for(;p<w;){const A=p+w>>1;this.slots[this.topoReady[A]].depth<=S?p=A+1:w=A}p<g&&this.topoReady.copyWithin(p+1,p,g),this.topoReady[p]=x,g++}}}for(let h=0;h<e;h++)this.topoEmitted[h]||m(h);this.sceneCount=l}collectAtmosphericParticles(e,o){const i=o*.001,c=this.period==="night"||this.period==="dusk",n=this.weatherKind==="rain"||this.weatherKind==="storm"||this.weatherKind==="fog",d=!n&&(this.weatherKind==="snow"||this.seasonId==="winter");let t=0;for(let A=0;A<this.chimneyCount;A++){const T=this.chimneyEmitters[A*at+3];if(T<=0)t+=3;else{const Z=Math.min(5,Math.max(1,T));t+=Math.min(7,Math.max(4,Math.round(3+Z)))}}const y=Math.min(128,t),v=Math.max(0,lt-y-this.footprintCount),l=Math.min(n?0:d?190:c?160:110,v),m=Math.max(.42,e.zoom),h=Math.max(920,780/m),u=Math.max(580,500/m),x=1/Math.max(.65,Math.min(1.25,e.zoom)),S=!c&&!d&&!n&&this.seasonId==="spring",p=!c&&!d&&!n&&this.seasonId==="autumn";for(let A=0;A<l;A++){const T=we(A,17),Z=we(A,89),q=we(A,233),k=(S||p)&&A%3===0,M=k?22+Z*18:38+Z*34,D=d?i*(14+T*10)+Math.sin(i*(.85+q*.55)+A)*26:k?i*(18+T*14)+Math.sin(i*(1.2+q*.6)+A)*32:Math.sin(i*.65+A*1.7)*38,V=d||k?i*M:-i*12+Math.cos(i*.8+A*1.3)*24,se=T*h*2+D,ne=Z*u*2+V,ue=e.x-h+(se%(h*2)+h*2)%(h*2),de=e.y-u+(ne%(u*2)+u*2)%(u*2),I=A*Qe;if(this.particleData[I]=ue,this.particleData[I+1]=de,d){const N=(1.5+q*1.9)*x;this.particleData[I+2]=N,this.particleData[I+3]=(q+i*(.07+T*.06))%1,this.particleData[I+4]=T,this.particleData[I+5]=.8+.18*Z}else if(k)this.particleData[I+2]=(2.8+q*2.2)*x,this.particleData[I+3]=p?4:3,this.particleData[I+4]=(q+i*(.22+T*.18))%1,this.particleData[I+5]=.72+.22*Z;else{const N=.45+.55*Math.sin(i*(2.2+q*2)+A*3.1);this.particleData[I+2]=(2.6+q*4.2)*N,A%5===0?(this.particleData[I+3]=.25,this.particleData[I+4]=1.35,this.particleData[I+5]=.82):(this.particleData[I+3]=1.45,this.particleData[I+4]=1.12,this.particleData[I+5]=.36)}}let w=l;for(let A=0;A<this.footprintCount&&w<lt;A++){const T=A*4,Z=o-this.footprintRing[T+3];if(Z<0||Z>7500)continue;const q=(1-Z/7500)*.34;if(q<=.015)continue;const k=w*Qe;this.particleData[k]=this.footprintRing[T],this.particleData[k+1]=this.footprintRing[T+1],this.particleData[k+2]=4.6,this.particleData[k+3]=-2,this.particleData[k+4]=q,this.particleData[k+5]=this.footprintRing[T+2],w++}for(let A=0;A<this.chimneyCount;A++){const T=A*at,Z=this.chimneyEmitters[T],q=this.chimneyEmitters[T+1],k=this.chimneyEmitters[T+2],M=this.chimneyEmitters[T+3],D=M<=0,V=D?0:Math.min(5,Math.max(1,M)),se=D?3:Math.min(7,Math.max(4,Math.round(3+V))),ne=D?.34:.42+V*.11,ue=D?22:26+V*6,de=D?.28:.34+V*.05,I=D?.32:.52+V*.09;for(let N=0;N<se&&w<lt;N++){const pe=(i*ne+N/se+k*.17)%1,ee=w*Qe;this.particleData[ee]=Z+Math.sin(i*(1.6+V*.18)+k+N*1.6)*(3+pe*(7+V*1.2)),this.particleData[ee+1]=q-pe*ue,this.particleData[ee+2]=(D?3.2:4.2)+pe*(D?4.8:6.5+V*.85),this.particleData[ee+3]=-1,this.particleData[ee+4]=Math.sin(pe*Math.PI)*de,this.particleData[ee+5]=I,w++}}this.particleCount=w}}const he=2048,qo=new Set(["yule_floating_candelabra","yule_goblet_blue_brazier","yule_hogwarts_boathouse_ice","yule_snowdrop_moss_log","yule_hermione_bluebell_jars","yule_glowing_puffapod_bush"]);function Yt(s){return s.startsWith("conn:")||s.startsWith("yule_")||s.startsWith("ui_icon_")||s.startsWith("m3_")||s.startsWith("beast_")||s.startsWith("vehicle_")||s.startsWith("staff_")||s.startsWith("guest_")||s.startsWith("prop_")||s.startsWith("crop_plot_")||s==="snowy_pines"||s==="env_pine_snow"||s==="catalog_floating_candles_post"||s==="catalog_patronus_ward_lantern"?!1:po(s)}function Ot(s){return qo.has(s)}const $o=8,Qo=4,_t=he>>1,qt=4,$e=768,Me=4,Zo=8,jo=8;function Jo(s,e){if(e>256)return e;if(s.includes("_walk")||s.includes("_idle")||s.startsWith("beast_")||s.startsWith("villager_")||s.startsWith("staff_")||s.startsWith("guest_")||s.startsWith("ui_icon_")||s.startsWith("m3_")||s.startsWith("catalog_")||s.startsWith("env_")||s==="vehicle_lake_boat"||s==="prop_windmill_sails"||s==="prop_waterwheel_rotor"||s==="prop_ribbon_unveil")return Math.min(e,128);if(s.startsWith("conn:")||s.startsWith("crop_plot_")||s==="prop_construction_site")return Math.min(e,160);const o=et(s);if(o){if(o.width<=1&&o.height<=1)return Math.min(e,128);if(o.width<=2&&o.height<=2&&o.category==="decor")return Math.min(e,160)}return e}function ea(s,e){const o=s?Qo:$o,i=s?256:512,c=!s&&e,d=o*(he*he*4/(1024*1024))*1.328125,t=o*(_t*_t*4/(1024*1024));return{atlasSize:he,normalAtlasSize:_t,atlasLayers:o,albedoMipLevels:qt,spriteMaxDim:i,useHalfFloatFbo:c,allocatedAtlasVramMb:Number((d+t).toFixed(1))}}function zt(s,e,o){const i=s.createShader(e);if(s.shaderSource(i,o),s.compileShader(i),!s.getShaderParameter(i,s.COMPILE_STATUS)){const c=s.getShaderInfoLog(i)||"Unknown shader compile error";throw s.deleteShader(i),new Error(`[WebGL2 Shader] ${c}`)}return i}function De(s,e,o){const i=zt(s,s.VERTEX_SHADER,e),c=zt(s,s.FRAGMENT_SHADER,o),n=s.createProgram();if(s.attachShader(n,i),s.attachShader(n,c),s.linkProgram(n),s.deleteShader(i),s.deleteShader(c),!s.getProgramParameter(n,s.LINK_STATUS)){const d=s.getProgramInfoLog(n)||"Unknown program link error";throw s.deleteProgram(n),new Error(`[WebGL2 Link] ${d}`)}return n}const it=`#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = pos;
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`,ta=`#version 300 es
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
`,oa=`#version 300 es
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
`,aa=`#version 300 es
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
  vec2 offset = vec2(aCorner.x * ${Fe*.5*1.036}, aCorner.y * ${Oe*.5*1.036});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vColor = iBaseColor;
  vMeta = iMeta;
}
`,ia=`#version 300 es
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
`,sa=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec4 iWaterMeta; // [shoreMask, depthFactor, unlocked, seed]

uniform vec3 uCamera;
uniform vec2 uViewport;

out vec2 vLocal;
out vec2 vWorldPos;
out vec4 vWaterMeta;

void main() {
  vec2 offset = vec2(aCorner.x * ${Fe*.5*1.045}, aCorner.y * ${Oe*.5*1.045});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vWaterMeta = iWaterMeta;
}
`,ra=`#version 300 es
precision highp float;
in vec2 vLocal;
in vec2 vWorldPos;
in vec4 vWaterMeta;

uniform float uTime;
uniform float uWinterSnow;
uniform vec3 uAmbientTint;
uniform vec3 uSkyReflectColor;
uniform vec3 uSunColor;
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

  // Dual-octave flow-mapped water normal
  vec2 flowUv = vec2(vWorldPos.x * 0.038, vWorldPos.y * 0.068);
  float n1 = vnoise(flowUv + vec2(uTime * 0.55, uTime * 0.85));
  float n2 = vnoise(flowUv * 2.1 - vec2(uTime * 0.42, -uTime * 0.62));
  vec2 waveGrad = vec2(n1 - n2, (n1 + n2) - 1.0) * 0.55;

  // Interactive concentric ripples around cursor & riverside villagers!
  float interactiveRing = 0.0;
  for (int i = 0; i < 16; i++) {
    if (i >= uInteractorCount) break;
    vec4 intr = uInteractors[i];
    float d = length((vWorldPos - intr.xy) * vec2(1.0, 1.7));
    if (d < intr.z * 1.35) {
      float falloff = smoothstep(intr.z * 1.35, 0.0, d);
      float ring = sin(d * 0.36 - uTime * 6.8) * falloff * intr.w;
      interactiveRing += ring;
      waveGrad += normalize(vWorldPos - intr.xy + vec2(0.001)) * ring * 0.35;
    }
  }

  vec3 waterDeep = mix(vec3(0.06, 0.44, 0.64), vec3(0.05, 0.34, 0.56), uWinterSnow);
  vec3 waterShallow = mix(vec3(0.16, 0.72, 0.80), vec3(0.32, 0.76, 0.92), uWinterSnow);
  vec3 baseWater = mix(waterShallow, waterDeep, vWaterMeta.y);

  // Refractive sunlit caustics dancing on shallow pebbles
  float caus = causticPattern(vWorldPos + waveGrad * 22.0, uTime);
  baseWater += uSunColor * caus * (1.25 - vWaterMeta.y * 0.55) * 0.42;

  // Sky reflection + sparkling sun/moon specular glints
  vec3 normal = normalize(vec3(waveGrad.x, waveGrad.y, 1.0));
  vec3 sunDir = normalize(vec3(-0.45, -0.55, 0.70));
  float spec = pow(max(dot(normal, sunDir), 0.0), 22.0);
  vec3 col = mix(baseWater * uAmbientTint, uSkyReflectColor, 0.12);
  col += uSunColor * spec * 0.95;
  col += vec3(0.75, 0.96, 1.0) * max(0.0, interactiveRing) * 0.28;

  // Subtle crystalline glacier ice floes drifting along River Ottery in Winter Christmas mode!
  if (uWinterSnow > 0.01) {
    vec2 floeUv = vec2(vWorldPos.x * 0.052, vWorldPos.y * 0.088 + uTime * 0.05);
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
    float waveNoise = vnoise(vWorldPos * 0.09 + vec2(uTime * 0.9, -uTime * 0.6)) * 0.14;
    float lap = sin(uTime * 2.6 + (vWorldPos.x + vWorldPos.y) * 0.065) * 0.06 + waveNoise;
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
      float shimmer = 0.65 + 0.35 * sin(waveGrad.x * 9.0 + uTime * 5.0);
      col += lc.rgb * att * lc.w * shimmer * 0.72;
    }
  }

  fragColor = vec4(col, 0.96);
}
`,na=`#version 300 es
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
`,la=`#version 300 es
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
`,ca=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // x in [-0.5..0.5], y in [0..1] (0 = bottom, 1 = top)
layout(location = 1) in vec4 iRect; // [wx, wy, drawW, drawH]
layout(location = 2) in vec4 iAnim; // [spriteId, swayAmp, rotRad, pivotY]
layout(location = 3) in vec4 iShade; // [alpha, shadowScale, emissiveBoost, phaseSeed]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform sampler2D uUvTable;
uniform vec2 uShadowSkew; // directional sun shadow offset per unit height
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
  // Project upright silhouette onto the isometric ground plane with sun skew
  vec2 groundOffset = vec2(
    aQuad.x * absW * 0.92 + uShadowSkew.x * yNorm * (h * 0.018) + sway * 0.6,
    -yNorm * h * 0.28 + uShadowSkew.y * yNorm * (h * 0.018)
  );

  vec2 wp = iRect.xy + groundOffset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  float uCoord = flipSign < 0.0 ? (0.5 - aQuad.x) : (aQuad.x + 0.5);
  vUv = mix(uvRect.xy, uvRect.zw, vec2(uCoord, 1.0 - yNorm));
  vLayer = meta.x;
  vShadowAlpha = 0.38 * iShade.y * (1.0 - yNorm * 0.48);
}
`,ha=`#version 300 es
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
`,ua=`#version 300 es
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
`,da=`#version 300 es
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
`,fa=`#version 300 es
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
`,pa=`#version 300 es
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
`,ma=`#version 300 es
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
`,va=`#version 300 es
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
`,ga=`#version 300 es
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
`;class Ta{constructor(e,o){r(this,"canvas");r(this,"gpuDevice");r(this,"gl");r(this,"sprites");r(this,"snapshot",new Ko);r(this,"spineAdapter");r(this,"materialMaps",new _o);r(this,"gpuCompressedSupport");r(this,"ktx2ActiveFamily",null);r(this,"spriteAtlasRects",new Map);r(this,"rangeSlices",[]);r(this,"bakeNormalProg");r(this,"skyProg");r(this,"terrainProg");r(this,"waterProg");r(this,"grassProg");r(this,"shadowProg");r(this,"sceneProg");r(this,"particleProg");r(this,"bloomExtractProg");r(this,"bloomBlurProg");r(this,"compositeProg");r(this,"emptyVao");r(this,"diamondBuf");r(this,"uprightBuf");r(this,"centeredBuf");r(this,"terrainVao");r(this,"terrainInstanceBuf");r(this,"waterVao");r(this,"waterInstanceBuf");r(this,"grassVao");r(this,"grassInstanceBuf");r(this,"sceneVao");r(this,"sceneInstanceBuf");r(this,"particleVao");r(this,"particleInstanceBuf");r(this,"albedoArrayTex");r(this,"normalEmissiveArrayTex");r(this,"bakeFbo");r(this,"uvTableTex");r(this,"particleAtlasTex",null);r(this,"particleAtlasImg",null);r(this,"particleAtlasReady",!1);r(this,"uvTableData",new Float32Array($e*2*4));r(this,"uvTableDirty",!1);r(this,"albedoMipDirty",!1);r(this,"hasGeneratedInitialMipmaps",!1);r(this,"framesSinceLastMipGen",0);r(this,"uploadsThisFrame",0);r(this,"frameUploadBudget",Number.POSITIVE_INFINITY);r(this,"initialPackDone",!1);r(this,"spriteHandles",new Map);r(this,"overflowedSpriteKeys",new Set);r(this,"shelf",{layer:0,curX:Me,curY:Me,rowH:0});r(this,"uploadScratchCanvas");r(this,"uploadScratchCtx");r(this,"unlockedZonesScratch",new Set);r(this,"atlasBudget");r(this,"nextSpriteId",0);r(this,"contextRestoreCount",0);r(this,"observedCssW",0);r(this,"observedCssH",0);r(this,"resizeObserver",null);r(this,"useHalfFloatFbo");r(this,"fboW",0);r(this,"fboH",0);r(this,"sceneFbo",null);r(this,"sceneColorTex",null);r(this,"bloomFboA",null);r(this,"bloomTexA",null);r(this,"bloomFboB",null);r(this,"bloomTexB",null);r(this,"uploadedStaticGen",-1);r(this,"uniformLocs",new WeakMap);r(this,"lightPosUniform",new Float32Array(64));r(this,"lightColUniform",new Float32Array(64));r(this,"fpsAccumMs",0);r(this,"fpsFrames",0);r(this,"currentFps",60);r(this,"lastFrameTs",0);r(this,"stats",{backend:"webgl2",fps:60,cpuCollectMs:0,drawCalls:0,terrainTiles:0,waterTiles:0,grassInstances:0,sortedSprites:0,particleInstances:0,activeLights:0,atlasLayers:1,atlasSpritesPacked:0,vramEstimateMb:0});this.canvas=e,this.sprites=o,this.gpuDevice=new wo({canvas:e,preserveDrawingBuffer:!1,onContextRestored:()=>{this.handleContextRestored()}});const i=this.gpuDevice.gl;if(this.gl=i,this.atlasBudget=ea(uo(),this.gpuDevice.supportsHalfFloatHdr),this.useHalfFloatFbo=this.atlasBudget.useHalfFloatFbo,this.gpuCompressedSupport=Ro(i),this.spineAdapter=new Bo(i),this.materialMaps.onMaterialReady=c=>{this.uploadAuthoredMaterialForKey(c)},this.materialMaps.preloadManifest(),this.tryPreloadKtx2AtlasBundle(),this.preloadParticleAtlas(),this.uploadScratchCanvas=document.createElement("canvas"),this.uploadScratchCanvas.width=256,this.uploadScratchCanvas.height=256,this.uploadScratchCtx=this.uploadScratchCanvas.getContext("2d"),typeof ResizeObserver<"u"&&typeof Element<"u"){const c=e.parentElement??e;c instanceof Element&&(this.resizeObserver=new ResizeObserver(n=>{for(const d of n){const t=d.contentRect;t.width>0&&t.height>0&&(this.observedCssW=t.width,this.observedCssH=t.height)}}),this.resizeObserver.observe(c))}this.initGpuResources()}getAtlasBudget(){return this.atlasBudget}getContextRestoreCount(){return this.contextRestoreCount}handleContextRestored(){this.contextRestoreCount+=1,this.uniformLocs=new WeakMap,this.fboW=0,this.fboH=0,this.sceneFbo=null,this.sceneColorTex=null,this.bloomFboA=null,this.bloomTexA=null,this.bloomFboB=null,this.bloomTexB=null,this.uploadedStaticGen=-1,this.particleAtlasTex=null,this.particleAtlasReady=!1,this.ktx2ActiveFamily=null,this.invalidateSpriteAtlas(),this.initGpuResources(),this.particleAtlasImg&&this.uploadParticleAtlasTexture(this.particleAtlasImg),this.spineAdapter.rebuildGpuResources()}initGpuResources(){const e=this.gl;this.bakeNormalProg=De(e,it,ta),this.skyProg=De(e,it,oa),this.terrainProg=De(e,aa,ia),this.waterProg=De(e,sa,ra),this.grassProg=De(e,na,la),this.shadowProg=De(e,ca,ha),this.sceneProg=De(e,ua,da),this.particleProg=De(e,fa,pa),this.bloomExtractProg=De(e,it,ma),this.bloomBlurProg=De(e,it,va),this.compositeProg=De(e,it,ga),this.emptyVao=e.createVertexArray();const o=new Float32Array([-1,0,0,-1,0,1,1,0]),i=e.createBuffer();this.diamondBuf=i,e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,o,e.STATIC_DRAW),this.terrainVao=e.createVertexArray(),this.terrainInstanceBuf=e.createBuffer(),e.bindVertexArray(this.terrainVao),e.bindBuffer(e.ARRAY_BUFFER,i),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.terrainInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,tt*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,tt*4,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,tt*4,20),e.vertexAttribDivisor(3,1),this.waterVao=e.createVertexArray(),this.waterInstanceBuf=e.createBuffer(),e.bindVertexArray(this.waterVao),e.bindBuffer(e.ARRAY_BUFFER,i),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.waterInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,st*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,st*4,8),e.vertexAttribDivisor(2,1);const c=new Float32Array([-.5,0,.5,0,-.5,1,.5,1]),n=e.createBuffer();this.uprightBuf=n,e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW),this.grassVao=e.createVertexArray(),this.grassInstanceBuf=e.createBuffer(),e.bindVertexArray(this.grassVao),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.grassInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,ot*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ot*4,8),e.vertexAttribDivisor(2,1),this.sceneVao=e.createVertexArray(),this.sceneInstanceBuf=e.createBuffer(),e.bindVertexArray(this.sceneVao),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.sceneInstanceBuf),e.bufferData(e.ARRAY_BUFFER,this.snapshot.sceneData.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ie*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Ie*4,16),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,Ie*4,32),e.vertexAttribDivisor(3,1);const d=new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),t=e.createBuffer();this.centeredBuf=t,e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,d,e.STATIC_DRAW),this.particleVao=e.createVertexArray(),this.particleInstanceBuf=e.createBuffer(),e.bindVertexArray(this.particleVao),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.particleInstanceBuf),e.bufferData(e.ARRAY_BUFFER,this.snapshot.particleData.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,Qe*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,Qe*4,12),e.vertexAttribDivisor(2,1),e.bindVertexArray(null);const{atlasSize:y,normalAtlasSize:v,atlasLayers:g,albedoMipLevels:l}=this.atlasBudget;this.albedoArrayTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.albedoArrayTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,l,e.RGBA8,y,y,g),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.normalEmissiveArrayTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,v,v,g),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bakeFbo=e.createFramebuffer(),this.uvTableTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.uvTableTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,$e,2,0,e.RGBA,e.FLOAT,this.uvTableData),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}uLoc(e,o){let i=this.uniformLocs.get(e);i||(i=new Map,this.uniformLocs.set(e,i));let c=i.get(o);return c===void 0&&(c=this.gl.getUniformLocation(e,o),i.set(o,c)),c}async tryPreloadKtx2AtlasBundle(){if(!(typeof fetch>"u"||this.gpuCompressedSupport.preferredFamily==="rgba8-fallback"))try{const e=typeof import.meta<"u"&&"/trang-trai-hang-soc/",o=e&&e!=="/"?e.endsWith("/")?e:`${e}/`:"/trang-trai-hang-soc/",i=await fetch(`${o}atlases/atlas-manifest.json`,{cache:"default"});if(!i.ok)return;const c=await i.json(),n=Eo(c,this.gpuCompressedSupport);if(!n||c.layers<=0||c.atlasSize!==he)return;const d=await Promise.all(n.urls.slice(0,c.layers).map(async l=>{const m=await fetch(`${o}atlases/${l}`,{cache:"default"});return m.ok?m.arrayBuffer():null}));if(d.some(l=>!l))return;const t=this.gl,y=Math.max(1,Math.min(c.ktx2MipLevels??qt,12)),v=t.createTexture();if(!v)return;t.bindTexture(t.TEXTURE_2D_ARRAY,v),t.texStorage3D(t.TEXTURE_2D_ARRAY,y,n.internalFormat,c.atlasSize,c.atlasSize,c.layers),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);for(let l=0;l<c.layers;l++)if(!Co(t,v,l,n.internalFormat,d[l])){t.deleteTexture(v);return}t.deleteTexture(this.albedoArrayTex),this.albedoArrayTex=v,this.ktx2ActiveFamily=n.family,this.spriteHandles.clear(),this.spriteAtlasRects.clear(),this.nextSpriteId=0;for(const l of c.entries){if(this.nextSpriteId>=$e)break;const m=this.nextSpriteId++,h=m*4;this.uvTableData[h]=(l.x+.5)/he,this.uvTableData[h+1]=(l.y+.5)/he,this.uvTableData[h+2]=(l.x+l.w-.5)/he,this.uvTableData[h+3]=(l.y+l.h-.5)/he;const u=($e+m)*4;this.uvTableData[u]=l.layer,this.uvTableData[u+1]=l.origW/Math.max(1,l.origH),this.uvTableData[u+2]=Yt(l.key)?1:0,this.uvTableData[u+3]=Ot(l.key)?1:0,this.spriteAtlasRects.set(l.key,{x:l.x,y:l.y,pw:l.w,ph:l.h,layer:l.layer}),this.spriteHandles.set(l.key,{id:m,width:l.origW,height:l.origH})}this.uvTableDirty=!0,this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!0;const g=this.atlasBudget.normalAtlasSize;t.bindFramebuffer(t.FRAMEBUFFER,this.bakeFbo),t.enable(t.SCISSOR_TEST),t.disable(t.BLEND),t.useProgram(this.bakeNormalProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),t.uniform1i(this.uLoc(this.bakeNormalProg,"uAlbedo"),0),t.uniform2f(this.uLoc(this.bakeNormalProg,"uTexel"),1/he,1/he),t.viewport(0,0,g,g),t.bindVertexArray(this.emptyVao);for(const l of c.entries){if(l.layer>=this.atlasBudget.atlasLayers)continue;const m=yt(l.key),h=St(l.key,m),u=Math.max(0,Math.floor(l.x*.5)-1),x=Math.max(0,Math.floor(l.y*.5)-1),S=Math.min(g-u,Math.ceil(l.w*.5)+2),p=Math.min(g-x,Math.ceil(l.h*.5)+2);t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,this.normalEmissiveArrayTex,0,l.layer),t.scissor(u,x,S,p),t.uniform1f(this.uLoc(this.bakeNormalProg,"uLayer"),l.layer),t.uniform1i(this.uLoc(this.bakeNormalProg,"uLightingProfile"),m),t.uniform1f(this.uLoc(this.bakeNormalProg,"uBaseSpecular"),h),t.uniform4f(this.uLoc(this.bakeNormalProg,"uSpriteBounds"),l.x/he,l.y/he,l.w/he,l.h/he),t.drawArrays(t.TRIANGLES,0,3)}t.disable(t.SCISSOR_TEST),t.bindFramebuffer(t.FRAMEBUFFER,null)}catch{}}preloadParticleAtlas(){if(typeof Image>"u")return;const e=typeof import.meta<"u"&&"/trang-trai-hang-soc/",o=e&&e!=="/"?e.endsWith("/")?e:`${e}/`:"/trang-trai-hang-soc/",i=new Image;i.decoding="async",i.onload=()=>{i.naturalWidth>0&&(this.particleAtlasImg=i,this.uploadParticleAtlasTexture(i))},i.src=`${o}paintings/fx_particle_atlas.webp`}uploadParticleAtlasTexture(e){const o=this.gl;this.particleAtlasTex&&o.deleteTexture(this.particleAtlasTex);const i=o.createTexture();i&&(o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,i),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.activeTexture(o.TEXTURE0),this.particleAtlasTex=i,this.particleAtlasReady=!0)}getActiveCompressedTextureFamily(){return this.ktx2ActiveFamily??"rgba8-fallback"}invalidateSpriteAtlas(){this.spriteHandles.clear(),this.spriteAtlasRects.clear(),this.overflowedSpriteKeys.clear(),this.shelf.layer=0,this.shelf.curX=Me,this.shelf.curY=Me,this.shelf.rowH=0,this.nextSpriteId=0,this.uvTableData.fill(0),this.uvTableDirty=!0,this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!1,this.framesSinceLastMipGen=0,this.initialPackDone=!1}resolve(e){const o=this.spriteHandles.get(e);if(o)return o;if(this.overflowedSpriteKeys.has(e))return;if(this.nextSpriteId>=$e){this.overflowedSpriteKeys.add(e);return}if(this.uploadsThisFrame>=this.frameUploadBudget)return;if(e.startsWith("conn:")){const c=e.split(":"),n=c[1],d=Number(c[2]??0);if(n&&Number.isFinite(d)&&d>0){const t=this.sprites.getConnectedFarmlandSprite(n,d,372);if(t)return this.packSpriteIntoArray(e,t)}return}const i=this.sprites.get(e);if(i)return this.packSpriteIntoArray(e,i)}packSpriteIntoArray(e,o){if(this.ktx2ActiveFamily!==null)return;const i=o.width,c=o.height;if(!i||!c)return;const n=Jo(e,this.atlasBudget.spriteMaxDim),d=Math.min(1,n/Math.max(i,c)),t=Math.max(4,Math.round(i*d)),y=Math.max(4,Math.round(c*d));if(this.shelf.curX+t+Me>he&&(this.shelf.curX=Me,this.shelf.curY+=this.shelf.rowH+Me,this.shelf.rowH=0),this.shelf.curY+y+Me>he){if(this.shelf.layer+1>=this.atlasBudget.atlasLayers){this.overflowedSpriteKeys.add(e);return}this.shelf.layer+=1,this.shelf.curX=Me,this.shelf.curY=Me,this.shelf.rowH=0}const v=this.shelf.curX,g=this.shelf.curY,l=this.shelf.layer;this.shelf.curX+=t+Me,this.shelf.rowH=Math.max(this.shelf.rowH,y);const m=this.gl;let h=o;d<1&&(this.uploadScratchCanvas.width!==t||this.uploadScratchCanvas.height!==y?(this.uploadScratchCanvas.width=t,this.uploadScratchCanvas.height=y):this.uploadScratchCtx.clearRect(0,0,t,y),this.uploadScratchCtx.imageSmoothingEnabled=!0,this.uploadScratchCtx.imageSmoothingQuality="high",this.uploadScratchCtx.drawImage(o,0,0,t,y),h=this.uploadScratchCanvas),m.bindTexture(m.TEXTURE_2D_ARRAY,this.albedoArrayTex),m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),m.texSubImage3D(m.TEXTURE_2D_ARRAY,0,v,g,l,t,y,1,m.RGBA,m.UNSIGNED_BYTE,h),m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),this.albedoMipDirty=!0,this.uploadsThisFrame+=1;const u=this.atlasBudget.normalAtlasSize,x=yt(e),S=St(e,x);if(this.spriteAtlasRects.set(e,{x:v,y:g,pw:t,ph:y,layer:l}),!this.uploadAuthoredMaterialForKey(e)){this.materialMaps.requestLoad(e);const q=Math.max(0,Math.floor(v*.5)-1),k=Math.max(0,Math.floor(g*.5)-1),M=Math.min(u-q,Math.ceil(t*.5)+2),D=Math.min(u-k,Math.ceil(y*.5)+2);m.bindFramebuffer(m.FRAMEBUFFER,this.bakeFbo),m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,this.normalEmissiveArrayTex,0,l),m.enable(m.SCISSOR_TEST),m.scissor(q,k,M,D),m.disable(m.BLEND),m.useProgram(this.bakeNormalProg),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D_ARRAY,this.albedoArrayTex),m.texParameteri(m.TEXTURE_2D_ARRAY,m.TEXTURE_MIN_FILTER,m.LINEAR),m.uniform1i(this.uLoc(this.bakeNormalProg,"uAlbedo"),0),m.uniform1f(this.uLoc(this.bakeNormalProg,"uLayer"),l),m.uniform2f(this.uLoc(this.bakeNormalProg,"uTexel"),1/he,1/he),m.uniform1i(this.uLoc(this.bakeNormalProg,"uLightingProfile"),x),m.uniform1f(this.uLoc(this.bakeNormalProg,"uBaseSpecular"),S),m.uniform4f(this.uLoc(this.bakeNormalProg,"uSpriteBounds"),v/he,g/he,t/he,y/he),m.viewport(0,0,u,u),m.bindVertexArray(this.emptyVao),m.drawArrays(m.TRIANGLES,0,3),m.texParameteri(m.TEXTURE_2D_ARRAY,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR),m.disable(m.SCISSOR_TEST),m.bindFramebuffer(m.FRAMEBUFFER,null)}const w=this.nextSpriteId++,A=w*4;this.uvTableData[A]=(v+.5)/he,this.uvTableData[A+1]=(g+.5)/he,this.uvTableData[A+2]=(v+t-.5)/he,this.uvTableData[A+3]=(g+y-.5)/he;const T=($e+w)*4;this.uvTableData[T]=l,this.uvTableData[T+1]=i/c,this.uvTableData[T+2]=Yt(e)?1:0,this.uvTableData[T+3]=Ot(e)?1:0,this.uvTableDirty=!0;const Z={id:w,width:i,height:c};return this.spriteHandles.set(e,Z),Z}uploadAuthoredMaterialForKey(e){const o=this.materialMaps.getLoaded(e),i=this.spriteAtlasRects.get(e);if(!o||!i||!o.normalImg&&!o.maskImg)return!1;const c=this.atlasBudget.normalAtlasSize,n=Math.max(0,Math.floor(i.x*.5)),d=Math.max(0,Math.floor(i.y*.5)),t=Math.max(2,Math.min(c-n,Math.ceil(i.pw*.5))),y=Math.max(2,Math.min(c-d,Math.ceil(i.ph*.5))),v=g=>g?(this.uploadScratchCanvas.width!==t||this.uploadScratchCanvas.height!==y?(this.uploadScratchCanvas.width=t,this.uploadScratchCanvas.height=y):this.uploadScratchCtx.clearRect(0,0,t,y),this.uploadScratchCtx.imageSmoothingEnabled=!0,this.uploadScratchCtx.imageSmoothingQuality="high",this.uploadScratchCtx.drawImage(g,0,0,t,y),this.uploadScratchCtx.getImageData(0,0,t,y).data):null;try{const g=v(o.normalImg),l=v(o.maskImg),m=St(e,yt(e)),h=So(g,l,t,y,m),u=this.gl;return u.bindTexture(u.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,n,d,i.layer,t,y,1,u.RGBA,u.UNSIGNED_BYTE,h),!0}catch{return!1}}ensureRenderTargets(e,o){if(this.fboW===e&&this.fboH===o&&this.sceneFbo)return;const i=this.gl;this.fboW=e,this.fboH=o;const c=(l,m)=>{l&&i.deleteFramebuffer(l),m&&i.deleteTexture(m)};c(this.sceneFbo,this.sceneColorTex),c(this.bloomFboA,this.bloomTexA),c(this.bloomFboB,this.bloomTexB);const n=(l,m)=>{const h=i.createTexture();i.bindTexture(i.TEXTURE_2D,h),this.useHalfFloatFbo?i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,l,m,0,i.RGBA,i.HALF_FLOAT,null):i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,l,m,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const u=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,u),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,h,0),{fbo:u,tex:h}},d=Math.max(2,e>>1),t=Math.max(2,o>>1),y=n(e,o);this.sceneFbo=y.fbo,this.sceneColorTex=y.tex;const v=n(d,t);this.bloomFboA=v.fbo,this.bloomTexA=v.tex;const g=n(d,t);this.bloomFboB=g.fbo,this.bloomTexB=g.tex,i.bindFramebuffer(i.FRAMEBUFFER,null)}drawInstancedSceneRange(e,o){if(o<=0)return;const i=this.gl,c=e*Ie*4;i.bindBuffer(i.ARRAY_BUFFER,this.sceneInstanceBuf),i.vertexAttribPointer(1,4,i.FLOAT,!1,Ie*4,c),i.vertexAttribPointer(2,4,i.FLOAT,!1,Ie*4,c+16),i.vertexAttribPointer(3,4,i.FLOAT,!1,Ie*4,c+32),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,o)}syncInteractiveHotspots(e,o,i,c,n,d,t){t.length=0;const y=o.viewRot??0,v=Math.max(.25,o.zoom),g=e.getActiveFestival(),l=this.unlockedZonesScratch;l.clear();for(let h=0;h<e.state.unlockedZones.length;h++)l.add(e.state.unlockedZones[h]);if(!e.state.sandboxMode&&!e.isVisitingNeighbor)for(const h of eo){if(l.has(h.id))continue;const u=(h.x1+h.x2+1)*.5,x=(h.y1+h.y2+1)*.5,S=xo(u,x,o,i,c,14);if(S.sx>=-140&&S.sx<=i+140&&S.sy>=-100&&S.sy<=c+100){const p=Math.max(186,Math.ceil((h.name.length+3)*7.5)+28),w=mo(S.sx,S.sy,p,56,i,c);t.push({kind:"zone_plaque",id:h.id,sx:w.sx,sy:w.sy,radius:Math.max(36,56*Math.min(1,v+.15))})}}const m=e.isVisitingNeighbor?[]:e.ensureNeighborSocial().homeLanternMarks;for(const h of e.state.buildings){const u=et(h.itemId);if(!u)continue;const{bw:x,bh:S}=e.getBuildingFootprint(u,h.rotation),{rx0:p,ry0:w,rbw:A,rbh:T}=Xe(h.gx,h.gy,x,S,y),Z=e.grid[h.gy]?.[h.gx]?.elevation??0,q=(p-w+(A-T)*.5)*(Fe*.5),k=(p+A+w+T)*(Oe*.5)-Z*Be,M=i*.5+(q-o.x)*v,D=c*.5+(k-o.y)*v;if(M<-220||M>i+220||D<-60||D>c+280)continue;const V=(x+S)*(Fe*.5)*v,se=n<h.constructEndsAt?1.04:Rt(u),ne=n<h.constructEndsAt?"prop_construction_site":u.isFarmlandPlot?"crop_plot_tilled":Tt(u.id,u.spriteKey),ue=ne?this.sprites.get(ne):void 0,de=Math.max(28,V*se),I=ue?de*(ue.height/ue.width):Math.max(26,(u.connectableGroup?.55:1.05)*V),N=D-I*.45,pe=Pt(h.rotation,y,u.width!==u.height,!!u.connectableGroup);if(t.push({kind:"building",id:h.uid,sx:M,sy:N,radius:Math.max(26,Math.max(de,I)*.52),spriteKey:ne,flipX:pe,boxLeft:M-de*.5,boxTop:D-I+4*v,boxW:de,boxH:I}),e.isVisitingNeighbor){e.getVisitedBuildingHelpStatus(h).canHelp&&t.push({kind:"neighbor_help",id:h.uid,sx:M,sy:D-I*.85,radius:Math.max(22,28*v)});continue}const ee=fo(h,u,n,g,d===h.uid);ee?.interactiveHotspotKind&&t.push({kind:ee.interactiveHotspotKind,id:h.uid,sx:M,sy:D-I*.82,radius:Math.max(22,28*v)}),((h.readyBubbles??0)>0||(h.readyFarmGoods?.length??0)>0)&&t.push({kind:"bubble",id:h.uid,sx:M,sy:D-I*.88,radius:Math.max(24,30*v)});const ae=m.find(Ae=>Ae.buildingUid===h.uid);ae&&t.push({kind:"home_lantern",id:ae.id,sx:M,sy:D-I*.92,radius:Math.max(22,28*v)})}for(const h of e.villagers){const u=Ye(h.gx,h.gy,y),x=Math.max(0,Math.min(71,Math.floor(h.gx))),S=Math.max(0,Math.min(71,Math.floor(h.gy))),p=e.grid[S]?.[x]?.elevation??0,w=i*.5+(u.wx-o.x)*v,A=c*.5+(u.wy-p*Be-24-o.y)*v;w>=-60&&w<=i+60&&A>=-60&&A<=c+60&&t.push({kind:"villager",id:h.id,sx:w,sy:A,radius:Math.max(20,26*v)})}for(const h of e.escapedCreatures){const u=Ye(h.gx,h.gy,y),x=i*.5+(u.wx-o.x)*v,S=c*.5+(u.wy-18-o.y)*v;t.push({kind:"escaped",id:h.id,sx:x,sy:S,radius:Math.max(22,28*v)})}}renderFrame(e,o,i,c,n,d){if(this.gpuDevice.contextLost)return;const t=this.gl,y=bo[i.qualityTier];let v=this.observedCssW,g=this.observedCssH;(v<=0||g<=0)&&(v=Math.max(1,this.canvas.parentElement?.clientWidth||window.innerWidth),g=Math.max(1,this.canvas.parentElement?.clientHeight||window.innerHeight),this.observedCssW=v,this.observedCssH=g);const l=d?.adaptiveDprCap?Math.min(y.dprCap,d.adaptiveDprCap):y.dprCap,m=Math.min(l,window.devicePixelRatio||1),h=Math.max(2,Math.round(v*m)),u=Math.max(2,Math.round(g*m));if((this.canvas.width!==h||this.canvas.height!==u)&&(this.canvas.width=h,this.canvas.height=u),this.lastFrameTs>0){const _=n-this.lastFrameTs;_>0&&_<250&&(this.fpsAccumMs+=_,this.fpsFrames+=1,this.fpsAccumMs>=350&&(this.currentFps=Math.round(this.fpsFrames*1e3/this.fpsAccumMs),this.fpsAccumMs=0,this.fpsFrames=0))}this.lastFrameTs=n;const x=performance.now();this.uploadsThisFrame=0,this.frameUploadBudget=this.initialPackDone?Zo:Number.POSITIVE_INFINITY,this.snapshot.collect(e,o,v,g,n,this,y.maxGrassInstances,y.maxPointLights,c,i.lumosWandEnabled,d),this.frameUploadBudget=Number.POSITIVE_INFINITY,!this.initialPackDone&&this.nextSpriteId>0&&(this.initialPackDone=!0),d?.hotspotsOut&&this.syncInteractiveHotspots(e,o,v,g,n,d.selectedBuildingUid??null,d.hotspotsOut);const S=performance.now()-x;if(this.albedoMipDirty){this.framesSinceLastMipGen+=1;const _=!this.hasGeneratedInitialMipmaps||this.uploadsThisFrame===0||this.framesSinceLastMipGen>=jo;t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),_?(t.generateMipmap(t.TEXTURE_2D_ARRAY),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!0,this.framesSinceLastMipGen=0):t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR)}this.uvTableDirty&&(t.bindTexture(t.TEXTURE_2D,this.uvTableTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,$e,2,t.RGBA,t.FLOAT,this.uvTableData),this.uvTableDirty=!1),this.uploadedStaticGen!==this.snapshot.staticDirtyGeneration&&(this.uploadedStaticGen=this.snapshot.staticDirtyGeneration,t.bindBuffer(t.ARRAY_BUFFER,this.terrainInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.terrainData.subarray(0,this.snapshot.terrainCount*tt),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.waterInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.waterData.subarray(0,this.snapshot.waterCount*st),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.grassInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.grassData.subarray(0,this.snapshot.grassCount*ot),t.STATIC_DRAW)),this.snapshot.sceneCount>0&&(t.bindBuffer(t.ARRAY_BUFFER,this.sceneInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.sceneData.subarray(0,this.snapshot.sceneCount*Ie))),this.snapshot.particleCount>0&&(t.bindBuffer(t.ARRAY_BUFFER,this.particleInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.particleData.subarray(0,this.snapshot.particleCount*Qe)));const p=this.snapshot.lightCount;for(let _=0;_<p;_++){const a=_*Et,b=_*4;this.lightPosUniform[b]=this.snapshot.lightData[a],this.lightPosUniform[b+1]=this.snapshot.lightData[a+1],this.lightPosUniform[b+2]=this.snapshot.lightData[a+2],this.lightPosUniform[b+3]=this.snapshot.lightData[a+3],this.lightColUniform[b]=this.snapshot.lightData[a+4],this.lightColUniform[b+1]=this.snapshot.lightData[a+5],this.lightColUniform[b+2]=this.snapshot.lightData[a+6],this.lightColUniform[b+3]=this.snapshot.lightData[a+7]}const w=this.snapshot.period,A=this.snapshot.weatherKind,T=A==="rain"||A==="storm",Z=A==="snow",q=Z||this.snapshot.seasonId==="winter"&&!T?1:0,k=w==="dawn"?0:w==="dusk"?2:w==="night"?3:1,M=T?1:Z||this.snapshot.seasonId==="winter"?2:0;let D=[1.03,1.03,1.01],V=[-.42,-.52,.74],se=[.22,.2,.14],ne=[.38,.76,.98],ue=[.06,.12,.18],de=.2;w==="dawn"?(D=[1,.97,.92],V=[.68,-.38,.62],se=[.3,.24,.15],ne=[.46,.76,.95],ue=[.06,.11,.16],de=.3):w==="dusk"?(D=[.92,.85,.89],V=[-.74,-.35,.57],se=[.4,.26,.16],ne=[.84,.58,.52],ue=[.07,.06,.16],de=.68):w==="night"&&(D=q>.5?[.8,.87,.99]:[.74,.81,.95],V=[.35,-.55,.75],se=[.16,.22,.36],ne=[.28,.48,.74],ue=[.04,.06,.14],de=.82),T&&(D=[D[0]*.92,D[1]*.94,D[2]*.97],se=[se[0]*.65,se[1]*.68,se[2]*.75],de=Math.max(de,.55));const I=n*.001;let N=0;const pe=1/Math.max(.15,o.zoom),ee=o.x-(d?.shakeX??0)*pe,ae=o.y-(d?.shakeY??0)*pe,Ae=y.bloomEnabled&&i.bloomIntensity>.02;Ae?(this.ensureRenderTargets(h,u),t.bindFramebuffer(t.FRAMEBUFFER,this.sceneFbo)):t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,h,u),t.disable(t.BLEND),t.useProgram(this.skyProg),t.uniform1f(this.uLoc(this.skyProg,"uTime"),I),t.uniform1i(this.uLoc(this.skyProg,"uPeriod"),k),t.uniform1i(this.uLoc(this.skyProg,"uWeather"),M),t.bindVertexArray(this.emptyVao),t.drawArrays(t.TRIANGLES,0,3),N++;const Ue=w==="night"||q>.5?0:T?.055:A==="cloudy"?.13:w==="day"?.11:.095;if(this.snapshot.terrainCount>0&&(t.useProgram(this.terrainProg),t.uniform3f(this.uLoc(this.terrainProg,"uCamera"),ee,ae,o.zoom),t.uniform2f(this.uLoc(this.terrainProg,"uViewport"),v,g),t.uniform1f(this.uLoc(this.terrainProg,"uTime"),I),t.uniform1f(this.uLoc(this.terrainProg,"uWinterSnow"),q),t.uniform1f(this.uLoc(this.terrainProg,"uRainWetness"),T?1:0),t.uniform1f(this.uLoc(this.terrainProg,"uCloudShadowStrength"),Ue),t.uniform3fv(this.uLoc(this.terrainProg,"uAmbientTint"),D),t.uniform1i(this.uLoc(this.terrainProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.terrainProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.terrainProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.terrainVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.terrainCount),N++),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),this.snapshot.waterCount>0&&(t.useProgram(this.waterProg),t.uniform3f(this.uLoc(this.waterProg,"uCamera"),ee,ae,o.zoom),t.uniform2f(this.uLoc(this.waterProg,"uViewport"),v,g),t.uniform1f(this.uLoc(this.waterProg,"uTime"),I),t.uniform1f(this.uLoc(this.waterProg,"uWinterSnow"),q),t.uniform3fv(this.uLoc(this.waterProg,"uAmbientTint"),D),t.uniform3fv(this.uLoc(this.waterProg,"uSkyReflectColor"),ne),t.uniform3fv(this.uLoc(this.waterProg,"uSunColor"),se),t.uniform1i(this.uLoc(this.waterProg,"uInteractorCount"),this.snapshot.interactorCount),this.snapshot.interactorCount>0&&t.uniform4fv(this.uLoc(this.waterProg,"uInteractors"),this.snapshot.interactorData),t.uniform1i(this.uLoc(this.waterProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.waterProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.waterProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.waterVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.waterCount),N++),this.snapshot.grassCount>0&&(t.useProgram(this.grassProg),t.uniform3f(this.uLoc(this.grassProg,"uCamera"),ee,ae,o.zoom),t.uniform2f(this.uLoc(this.grassProg,"uViewport"),v,g),t.uniform1f(this.uLoc(this.grassProg,"uTime"),I),t.uniform1f(this.uLoc(this.grassProg,"uWindStrength"),i.windStrength),t.uniform1f(this.uLoc(this.grassProg,"uWinterSnow"),q),t.uniform3fv(this.uLoc(this.grassProg,"uAmbientTint"),D),t.uniform3fv(this.uLoc(this.grassProg,"uSunColor"),se),t.uniform1i(this.uLoc(this.grassProg,"uInteractorCount"),this.snapshot.interactorCount),this.snapshot.interactorCount>0&&t.uniform4fv(this.uLoc(this.grassProg,"uInteractors"),this.snapshot.interactorData),t.uniform1i(this.uLoc(this.grassProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.grassProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.grassProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.grassVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.grassCount),N++),this.snapshot.sceneCount>0){t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.uvTableTex),t.bindVertexArray(this.sceneVao),t.useProgram(this.shadowProg),t.uniform3f(this.uLoc(this.shadowProg,"uCamera"),ee,ae,o.zoom),t.uniform2f(this.uLoc(this.shadowProg,"uViewport"),v,g),t.uniform1i(this.uLoc(this.shadowProg,"uAlbedo"),0),t.uniform1i(this.uLoc(this.shadowProg,"uUvTable"),2),t.uniform2f(this.uLoc(this.shadowProg,"uShadowSkew"),this.snapshot.sunShadowDx,this.snapshot.sunShadowDy),t.uniform1f(this.uLoc(this.shadowProg,"uTime"),I),t.uniform1f(this.uLoc(this.shadowProg,"uWindStrength"),i.windStrength),t.uniform3fv(this.uLoc(this.shadowProg,"uShadowTint"),ue),this.drawInstancedSceneRange(0,this.snapshot.sceneCount),N++,t.useProgram(this.sceneProg),t.uniform3f(this.uLoc(this.sceneProg,"uCamera"),ee,ae,o.zoom),t.uniform2f(this.uLoc(this.sceneProg,"uViewport"),v,g),t.uniform1i(this.uLoc(this.sceneProg,"uAlbedo"),0),t.uniform1i(this.uLoc(this.sceneProg,"uNormalEmissive"),1),t.uniform1i(this.uLoc(this.sceneProg,"uUvTable"),2),t.uniform1f(this.uLoc(this.sceneProg,"uTime"),I),t.uniform1f(this.uLoc(this.sceneProg,"uWindStrength"),i.windStrength),t.uniform3fv(this.uLoc(this.sceneProg,"uAmbientTint"),D),t.uniform3fv(this.uLoc(this.sceneProg,"uSunDir"),V),t.uniform3fv(this.uLoc(this.sceneProg,"uSunColor"),se),t.uniform1f(this.uLoc(this.sceneProg,"uNormalStrength"),i.normalStrength),t.uniform1f(this.uLoc(this.sceneProg,"uWindowGlowStrength"),de),t.uniform1f(this.uLoc(this.sceneProg,"uWinterSnow"),q),t.uniform1f(this.uLoc(this.sceneProg,"uRainWetness"),T?1:0),t.uniform1i(this.uLoc(this.sceneProg,"uLightCount"),p),p>0&&(t.uniform4fv(this.uLoc(this.sceneProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.sceneProg,"uLightColInt"),this.lightColUniform));const _=Lo(this.snapshot.sceneCount,this.snapshot.skeletalSortedIndices,this.snapshot.skeletalCount,this.rangeSlices);let a=!0;for(let b=0;b<_;b++){const $=this.rangeSlices[b];if($.kind==="instanced_range")a||(t.useProgram(this.sceneProg),t.bindVertexArray(this.sceneVao),a=!0),this.drawInstancedSceneRange($.firstInstance,$.instanceCount),N++;else{const z=this.snapshot.skeletalPoses[$.skeletalSlotIndex];z&&(this.spineAdapter.renderArticulatedSlot(z,ee,ae,o.zoom,v,g,I,D,this.albedoArrayTex,this.uvTableTex),a=!1,N++)}}}if(this.snapshot.particleCount>0){const _=q>.5||Z;t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(this.particleProg),t.uniform3f(this.uLoc(this.particleProg,"uCamera"),ee,ae,o.zoom),t.uniform2f(this.uLoc(this.particleProg,"uViewport"),v,g),t.uniform1f(this.uLoc(this.particleProg,"uIsSnow"),_?1:0),t.uniform1f(this.uLoc(this.particleProg,"uWinterSnow"),q),t.uniform1f(this.uLoc(this.particleProg,"uHasParticleAtlas"),this.particleAtlasReady&&this.particleAtlasTex?1:0),this.particleAtlasReady&&this.particleAtlasTex&&(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.particleAtlasTex),t.uniform1i(this.uLoc(this.particleProg,"uParticleAtlas"),4)),t.bindVertexArray(this.particleVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.particleCount),t.activeTexture(t.TEXTURE0),N++}if(Ae&&this.sceneColorTex&&this.bloomFboA&&this.bloomFboB&&this.bloomTexA&&this.bloomTexB){t.disable(t.BLEND);const _=Math.max(2,h>>1),a=Math.max(2,u>>1);t.bindVertexArray(this.emptyVao),t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboA),t.viewport(0,0,_,a),t.useProgram(this.bloomExtractProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneColorTex),t.uniform1i(this.uLoc(this.bloomExtractProg,"uScene"),0),t.drawArrays(t.TRIANGLES,0,3),N++,t.useProgram(this.bloomBlurProg),t.uniform1i(this.uLoc(this.bloomBlurProg,"uTex"),0),t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboB),t.bindTexture(t.TEXTURE_2D,this.bloomTexA),t.uniform2f(this.uLoc(this.bloomBlurProg,"uOffset"),1.5/_,1.5/a),t.drawArrays(t.TRIANGLES,0,3),N++,t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboA),t.bindTexture(t.TEXTURE_2D,this.bloomTexB),t.uniform2f(this.uLoc(this.bloomBlurProg,"uOffset"),3.2/_,3.2/a),t.drawArrays(t.TRIANGLES,0,3),N++,t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,h,u),t.useProgram(this.compositeProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneColorTex),t.uniform1i(this.uLoc(this.compositeProg,"uScene"),0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.bloomTexA),t.uniform1i(this.uLoc(this.compositeProg,"uBloom"),1),t.uniform1f(this.uLoc(this.compositeProg,"uBloomIntensity"),i.bloomIntensity),t.drawArrays(t.TRIANGLES,0,3),N++}t.bindVertexArray(null);const ze=this.shelf.layer+1,Le=this.useHalfFloatFbo?8:4,We=Ae?h*u*1.5*Le/(1024*1024):0;this.stats={backend:"webgl2",fps:this.currentFps,cpuCollectMs:Number(S.toFixed(2)),drawCalls:N,terrainTiles:this.snapshot.terrainCount,waterTiles:this.snapshot.waterCount,grassInstances:this.snapshot.grassCount,sortedSprites:this.snapshot.sceneCount,particleInstances:this.snapshot.particleCount,activeLights:p,atlasLayers:ze,atlasSpritesPacked:this.nextSpriteId,vramEstimateMb:Number((this.atlasBudget.allocatedAtlasVramMb+We).toFixed(1))}}destroy(){this.resizeObserver?.disconnect(),this.resizeObserver=null,this.snapshot.destroy(),this.uploadScratchCanvas.width=1,this.uploadScratchCanvas.height=1;const e=this.gl;this.spineAdapter.destroy(),e.deleteProgram(this.bakeNormalProg),e.deleteProgram(this.skyProg),e.deleteProgram(this.terrainProg),e.deleteProgram(this.waterProg),e.deleteProgram(this.grassProg),e.deleteProgram(this.shadowProg),e.deleteProgram(this.sceneProg),e.deleteProgram(this.particleProg),e.deleteProgram(this.bloomExtractProg),e.deleteProgram(this.bloomBlurProg),e.deleteProgram(this.compositeProg),e.deleteVertexArray(this.emptyVao),e.deleteVertexArray(this.terrainVao),e.deleteVertexArray(this.waterVao),e.deleteVertexArray(this.grassVao),e.deleteVertexArray(this.sceneVao),e.deleteVertexArray(this.particleVao),e.deleteBuffer(this.diamondBuf),e.deleteBuffer(this.uprightBuf),e.deleteBuffer(this.centeredBuf),e.deleteBuffer(this.terrainInstanceBuf),e.deleteBuffer(this.waterInstanceBuf),e.deleteBuffer(this.grassInstanceBuf),e.deleteBuffer(this.sceneInstanceBuf),e.deleteBuffer(this.particleInstanceBuf),e.deleteTexture(this.albedoArrayTex),e.deleteTexture(this.normalEmissiveArrayTex),e.deleteTexture(this.uvTableTex),this.particleAtlasTex&&(e.deleteTexture(this.particleAtlasTex),this.particleAtlasTex=null),this.sceneColorTex&&e.deleteTexture(this.sceneColorTex),this.bloomTexA&&e.deleteTexture(this.bloomTexA),this.bloomTexB&&e.deleteTexture(this.bloomTexB),e.deleteFramebuffer(this.bakeFbo),this.sceneFbo&&e.deleteFramebuffer(this.sceneFbo),this.bloomFboA&&e.deleteFramebuffer(this.bloomFboA),this.bloomFboB&&e.deleteFramebuffer(this.bloomFboB),this.gpuDevice.destroy()}}export{Ta as WebGL2WorldRenderer,Yt as canSpriteReceiveWinterSnowCap,ea as computeWebGL2AtlasBudget,Jo as resolveWebGL2SpriteMaxDim,Ot as shouldCleanseSpriteBakedHalo};
