var Fe=Object.defineProperty;var Be=(i,e,o)=>e in i?Fe(i,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):i[e]=o;var l=(i,e,o)=>Be(i,typeof e!="symbol"?e+"":e,o);import{Z as ke,g as Ee,G as be}from"./game-data-DqF11jq7.js";import{M as he,a as We,e as Ie,b as ue,d as Ve,W as Ne,i as He,T as ce,f as de,G as fe,h as J,P as ee,j as xe,k as Ge,l as Xe,u as Oe,m as ve,n as ze,r as Ye,o as Ke,p as qe,q as me,s as Qe,v as je,L as $e}from"./engine-C5ZjLj_g.js";import{g as Ze,b as Je,s as et,w as ae,E as Ae,T as ie,a as re}from"./sim-foundation-B9qdCC9e.js";import{i as tt,m as ot,n as at,s as it,k as we,O as st,l as rt,f as lt,h as nt}from"./sim-core-WdohNC2K.js";import"./hpvn-platform-fFPtn9QD.js";import"./sim-world-DsWIxpot.js";import"./sim-data-nqZZb3yU.js";const ct={low:{tier:"low",maxGrassInstances:800,maxPointLights:4,bloomEnabled:!1,dprCap:1.35},medium:{tier:"medium",maxGrassInstances:2500,maxPointLights:8,bloomEnabled:!0,dprCap:1.75},high:{tier:"high",maxGrassInstances:6e3,maxPointLights:16,bloomEnabled:!0,dprCap:2}};class ht{constructor(e){l(this,"preference","webgl");l(this,"canvas");l(this,"gl");l(this,"supportsHalfFloatHdr");l(this,"contextLost",!1);l(this,"handleLost");l(this,"handleRestored");this.canvas=e.canvas;const o=e.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1});if(!o)throw new Error("[PixiGpuDevice] Thiết bị không hỗ trợ WebGL2.");this.gl=o;const a=o.getExtension("EXT_color_buffer_float"),s=o.getExtension("OES_texture_float_linear");this.supportsHalfFloatHdr=!!(a&&s),this.handleLost=n=>{n.preventDefault(),this.contextLost=!0,e.onContextLost?.()},this.handleRestored=()=>{this.contextLost=!1,e.onContextRestored?.()},this.canvas.addEventListener("webglcontextlost",this.handleLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleRestored,!1)}resetSharedGlState(){this.gl.bindVertexArray(null)}destroy(){this.canvas.removeEventListener("webglcontextlost",this.handleLost,!1),this.canvas.removeEventListener("webglcontextrestored",this.handleRestored,!1)}}const ye=/greenhouse|glass|conservatory|observatory|ice|crystal|fountain|pond|lake|boat|lantern|candle|lamp|brazier|goblet|candelabra|mirror|jar|elixir|potion|cauldron|honeydukes|clock|star_arch|patronus|snitch|red_lacquer/,ut=/bakery|burrow_house|house_|broomsticks|windmill|waterwheel|bridge|shed|shop|emporium|marquee|castle|arch|bell|coop|apiary|loom|oven|hearth|floo|owl_post|hut|brass|wrought_iron|pagoda_red_rail|red_brick_pillar/,dt=/crop_plot_|farmland_plot|env_tree|env_bush|env_flower|env_mossy|snowy_pines|env_pine|pasture|pumpkin_gnomes|flower_garden|grass|hay|compost|picket_fence|hedge_fence|scarecrow|fence_white_picket|fence_bamboo_zen|fence_split_rail|fence_rose_trellis|fence_wisteria_vine|fence_mushroom_log|fence_driftwood_rope|fence_cactus_adobe|fence_candy_wafer|fence_slate_dry_stone|fence_pumpkin_hay|fence_sunflower_wattle|fence_nordic_timber|fence_topiary_spiral/;function pe(i,e){return e===2?ye.test(i)?.84:.66:i.includes("rice_paddy")?.78:i.includes("red_lacquer")?.72:dt.test(i)?.08:ye.test(i)?.76:i.startsWith("beast_")||i.startsWith("villager_")||i.startsWith("staff_")||i.startsWith("guest_")?.18:ut.test(i)||e===1?.42:.14}function ft(i,e,o,a,s){const n=Math.max(0,o*a),u=new Uint8ClampedArray(n*4),t=Math.max(0,Math.min(255,Math.round(s*255)));for(let h=0;h<n;h++){const r=h*4;u[r]=i?i[r]??128:128,u[r+1]=i?i[r+1]??128:128,u[r+2]=e?e[r+1]??t:t,u[r+3]=e?e[r]??0:0}return u}function Se(){const i=typeof import.meta<"u"&&"/game/trang-trai-hang-soc/";return i&&i!=="/"?i.endsWith("/")?i:`${i}/`:"/game/trang-trai-hang-soc/"}const vt=48,mt=4;class pt{constructor(e){l(this,"manifestLoaded",!1);l(this,"manifestLoading",!1);l(this,"maxCachedEntries");l(this,"maxConcurrentLoads");l(this,"evictedCount",0);l(this,"manifestEntries",new Map);l(this,"loaded",new Map);l(this,"pendingLoads",new Set);l(this,"loadQueue",[]);l(this,"queuedSet",new Set);l(this,"deferredKeys",new Set);l(this,"onMaterialReady",null);this.maxCachedEntries=Math.max(1,Math.floor(e?.maxCachedEntries??vt)),this.maxConcurrentLoads=Math.max(1,Math.floor(e?.maxConcurrentLoads??mt))}setCacheLimits(e){e.maxCachedEntries!==void 0&&(this.maxCachedEntries=Math.max(1,Math.floor(e.maxCachedEntries)),this.evictOverflow()),e.maxConcurrentLoads!==void 0&&(this.maxConcurrentLoads=Math.max(1,Math.floor(e.maxConcurrentLoads)),this.drainLoadQueue())}registerManifest(e){if(this.manifestEntries.clear(),this.manifestLoaded=!0,!e||e.version!==1||!e.entries){this.deferredKeys.clear();return}for(const[o,a]of Object.entries(e.entries))a&&(a.normal||a.mask)&&this.manifestEntries.set(o,a);if(this.deferredKeys.size>0){const o=Array.from(this.deferredKeys);this.deferredKeys.clear();for(const a of o)this.manifestEntries.has(a)&&this.requestLoad(a)}}async preloadManifest(){if(!(this.manifestLoaded||this.manifestLoading||typeof fetch>"u")){this.manifestLoading=!0;try{const e=`${Se()}materials/materials-manifest.json`,o=await fetch(e,{cache:"default"});if(!o.ok){this.manifestLoaded=!0;return}const a=await o.json();this.registerManifest(a)}catch{this.manifestLoaded=!0}finally{this.manifestLoading=!1}}}hasAuthoredEntry(e){return this.manifestEntries.has(e)}getLoaded(e){const o=this.loaded.get(e);if(o)return this.loaded.delete(e),this.loaded.set(e,o),o}putLoaded(e){this.loaded.has(e.key)&&this.loaded.delete(e.key),this.loaded.set(e.key,e),this.evictOverflow()}releaseCached(e){return this.loaded.delete(e)}clearCache(){this.loaded.clear(),this.loadQueue.length=0,this.queuedSet.clear(),this.deferredKeys.clear()}evictOverflow(){for(;this.loaded.size>this.maxCachedEntries;){const e=this.loaded.keys().next().value;if(e===void 0)break;this.loaded.delete(e),this.evictedCount+=1}}requestLoad(e){if(!this.manifestLoaded){this.deferredKeys.add(e);return}if(this.manifestEntries.get(e)){if(this.loaded.has(e)){this.getLoaded(e);return}this.pendingLoads.has(e)||this.queuedSet.has(e)||typeof Image>"u"||(this.queuedSet.add(e),this.loadQueue.push(e),this.drainLoadQueue())}}drainLoadQueue(){if(typeof Image>"u")return;const e=`${Se()}materials/`;for(;this.pendingLoads.size<this.maxConcurrentLoads&&this.loadQueue.length>0;){const o=this.loadQueue.shift();this.queuedSet.delete(o);const a=this.manifestEntries.get(o);if(!a||this.loaded.has(o)||this.pendingLoads.has(o))continue;this.pendingLoads.add(o);const s=n=>new Promise(u=>{if(!n){u(null);return}const t=new Image;t.decoding="async",t.onload=()=>u(t),t.onerror=()=>u(null),t.src=`${e}${n}`});Promise.all([s(a.normal),s(a.mask)]).then(([n,u])=>{this.pendingLoads.delete(o),(n||u)&&(this.putLoaded({key:o,normalImg:n,maskImg:u,authoredRes:a.authoredRes??Math.max(n?.naturalWidth??0,u?.naturalWidth??0)}),this.onMaterialReady?.(o)),this.drainLoadQueue()})}}getEntryCount(){return this.manifestEntries.size}getCachedCount(){return this.loaded.size}getMaxCachedEntries(){return this.maxCachedEntries}getQueuedCount(){return this.loadQueue.length}getInFlightCount(){return this.pendingLoads.size}getEvictedCount(){return this.evictedCount}}const gt=new Uint8Array([171,75,84,88,32,50,48,187,13,10,26,10]);function bt(i){if(!i)return{preferredFamily:"rgba8-fallback",astc4x4Srgb:null,bc7Srgb:null,etc2Rgba8Srgb:null,s3tcDxt5Srgb:null};const e=i.getExtension("WEBGL_compressed_texture_astc"),o=i.getExtension("EXT_texture_compression_bptc"),a=i.getExtension("WEBGL_compressed_texture_etc"),s=i.getExtension("WEBGL_compressed_texture_s3tc_srgb"),n=e?e.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:null,u=o?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:null,t=a?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:null,h=s?s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT:null;return{preferredFamily:n?"astc":u?"bc7":t?"etc2":h?"s3tc":"rgba8-fallback",astc4x4Srgb:n,bc7Srgb:u,etc2Rgba8Srgb:t,s3tcDxt5Srgb:h}}function Le(i){if(i.byteLength<80)return null;const e=new Uint8Array(i,0,12);for(let d=0;d<12;d++)if(e[d]!==gt[d])return null;const o=new DataView(i),a=o.getUint32(12,!0),s=o.getUint32(20,!0),n=o.getUint32(24,!0),u=Math.max(1,o.getUint32(32,!0)),t=Math.max(1,o.getUint32(40,!0)),h=o.getUint32(44,!0);if(i.byteLength<104)return null;const r=Number(o.getBigUint64(80,!0)),g=Number(o.getBigUint64(88,!0));return r+g>i.byteLength?null:{vkFormat:a,pixelWidth:s,pixelHeight:n,layerCount:u,levelCount:t,supercompressionScheme:h,level0ByteOffset:r,level0ByteLength:g}}function xt(i){const e=Le(i);if(!e)return[];const o=new DataView(i),a=[],s=Math.min(e.levelCount,12);for(let n=0;n<s;n++){const u=80+n*24;if(u+24>i.byteLength)break;const t=Number(o.getBigUint64(u,!0)),h=Number(o.getBigUint64(u+8,!0)),r=Number(o.getBigUint64(u+16,!0));if(h<=0||t+h>i.byteLength)break;a.push({level:n,byteOffset:t,byteLength:h,uncompressedByteLength:r,width:Math.max(1,e.pixelWidth>>n),height:Math.max(1,e.pixelHeight>>n)})}return a}function At(i,e){const o=i?.ktx2Layers;return o?e.astc4x4Srgb&&o.astc&&o.astc.length>=i.layers?{family:"astc",internalFormat:e.astc4x4Srgb,urls:o.astc}:e.bc7Srgb&&o.bc7&&o.bc7.length>=i.layers?{family:"bc7",internalFormat:e.bc7Srgb,urls:o.bc7}:e.etc2Rgba8Srgb&&o.etc2&&o.etc2.length>=i.layers?{family:"etc2",internalFormat:e.etc2Rgba8Srgb,urls:o.etc2}:null:null}function wt(i,e,o,a,s){const n=Le(s);if(!n||n.supercompressionScheme!==0)return!1;const u=xt(s);if(u.length===0)return!1;i.bindTexture(i.TEXTURE_2D_ARRAY,e);for(let t=0;t<u.length;t++){const h=u[t],r=new Uint8Array(s,h.byteOffset,h.byteLength);i.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,h.level,0,0,o,h.width,h.height,1,a,r)}return!0}function yt(i,e,o,a){let s=0;const n=(t,h,r,g)=>{if(s<a.length){const d=a[s];d.kind=t,d.firstInstance=h,d.instanceCount=r,d.skeletalSlotIndex=g}else a.push({kind:t,firstInstance:h,instanceCount:r,skeletalSlotIndex:g});s++};if(i<=0)return 0;if(o<=0)return n("instanced_range",0,i,-1),s;let u=0;for(let t=0;t<o;t++){const h=e[t];h<u||h>=i||(h>u&&n("instanced_range",u,h-u,-1),n("skeletal_slot",h,1,t),u=h+1)}return u<i&&n("instanced_range",u,i-u,-1),s}const St=`#version 300 es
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
`,Tt=`#version 300 es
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
`,Rt=`#version 300 es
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
`,Ct=`#version 300 es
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
`;function Te(i,e,o,a){const s=i.createShader(i.VERTEX_SHADER),n=i.createShader(i.FRAGMENT_SHADER);if(!s||!n)return s&&i.deleteShader(s),n&&i.deleteShader(n),console.warn(`[SpineSlotAdapter] Failed to allocate shaders for ${a}`),null;if(i.shaderSource(s,e),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS))return console.warn(`[SpineSlotAdapter] VS compile failed (${a}):`,i.getShaderInfoLog(s)),i.deleteShader(s),i.deleteShader(n),null;if(i.shaderSource(n,o),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))return console.warn(`[SpineSlotAdapter] FS compile failed (${a}):`,i.getShaderInfoLog(n)),i.deleteShader(s),i.deleteShader(n),null;const u=i.createProgram();return u?(i.attachShader(u,s),i.attachShader(u,n),i.linkProgram(u),i.deleteShader(s),i.deleteShader(n),i.getProgramParameter(u,i.LINK_STATUS)?u:(console.warn(`[SpineSlotAdapter] Program link failed (${a}):`,i.getProgramInfoLog(u)),i.deleteProgram(u),null)):(i.deleteShader(s),i.deleteShader(n),console.warn(`[SpineSlotAdapter] Failed to allocate program for ${a}`),null)}class Pt{constructor(e){l(this,"gl");l(this,"prog",null);l(this,"vao",null);l(this,"vbo",null);l(this,"ibo",null);l(this,"indexCount",0);l(this,"uAlbedoLoc",null);l(this,"uUvTableLoc",null);l(this,"uCameraLoc",null);l(this,"uViewportLoc",null);l(this,"uPoseRectLoc",null);l(this,"uBoneParamsLoc",null);l(this,"uPoseExtraLoc",null);l(this,"uAmbientTintLoc",null);l(this,"uAlphaLoc",null);l(this,"spineProg",null);l(this,"spineVao",null);l(this,"spineVbo",null);l(this,"spineIbo",null);l(this,"uSpineAtlasLoc",null);l(this,"uSpineCameraLoc",null);l(this,"uSpineViewportLoc",null);l(this,"uSpineAmbientLoc",null);l(this,"uSpineAlphaLoc",null);l(this,"spineVertData",new Float32Array(he*4*6));l(this,"evaluator",new We);l(this,"spineAtlasTextures",new Map);l(this,"externalSpineLoaded",!1);l(this,"disabled",!1);this.gl=e,this.initGpuResources(),this.disabled||(Ie(),ue("workshops"),ue("beasts"))}rebuildGpuResources(){this.spineAtlasTextures.clear(),this.externalSpineLoaded=!1,this.disabled=!1,this.initGpuResources()}initGpuResources(){const e=this.gl,o=Te(e,St,Tt,"puppet");if(!o){this.prog=null,this.spineProg=null,this.disabled=!0;return}this.prog=o,this.uAlbedoLoc=e.getUniformLocation(o,"uAlbedo"),this.uUvTableLoc=e.getUniformLocation(o,"uUvTable"),this.uCameraLoc=e.getUniformLocation(o,"uCamera"),this.uViewportLoc=e.getUniformLocation(o,"uViewport"),this.uPoseRectLoc=e.getUniformLocation(o,"uPoseRect"),this.uBoneParamsLoc=e.getUniformLocation(o,"uBoneParams"),this.uPoseExtraLoc=e.getUniformLocation(o,"uPoseExtra"),this.uAmbientTintLoc=e.getUniformLocation(o,"uAmbientTint"),this.uAlphaLoc=e.getUniformLocation(o,"uAlpha");const a=8,s=10,n=[],u=[];for(let f=0;f<=s;f++){const v=f/s;for(let c=0;c<=a;c++){const x=c/a-.5;n.push(x,v)}}const t=a+1;for(let f=0;f<s;f++)for(let v=0;v<a;v++){const c=f*t+v,x=c+1,b=c+t,m=b+1;u.push(c,x,b,x,m,b)}this.indexCount=u.length,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.vbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(u),e.STATIC_DRAW),e.bindVertexArray(null);const h=Te(e,Rt,Ct,"spine-multi");if(this.spineProg=h,!h)return;this.uSpineAtlasLoc=e.getUniformLocation(h,"uSpineAtlas"),this.uSpineCameraLoc=e.getUniformLocation(h,"uCamera"),this.uSpineViewportLoc=e.getUniformLocation(h,"uViewport"),this.uSpineAmbientLoc=e.getUniformLocation(h,"uAmbientTint"),this.uSpineAlphaLoc=e.getUniformLocation(h,"uAlpha");const r=new Uint16Array(he*6);for(let f=0;f<he;f++){const v=f*4,c=f*6;r[c]=v,r[c+1]=v+1,r[c+2]=v+2,r[c+3]=v,r[c+4]=v+2,r[c+5]=v+3}this.spineVao=e.createVertexArray(),e.bindVertexArray(this.spineVao),this.spineVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.spineVbo),e.bufferData(e.ARRAY_BUFFER,this.spineVertData.byteLength,e.DYNAMIC_DRAW);const g=4,d=6*g;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,d,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,d,2*g),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,d,4*g),this.spineIbo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.spineIbo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW),e.bindVertexArray(null)}ensureSpineAtlasTexture(e,o){const a=this.spineAtlasTextures.get(e);if(a)return a;const s=this.gl,n=s.createTexture();return s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,n),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.activeTexture(s.TEXTURE0),this.spineAtlasTextures.set(e,n),this.externalSpineLoaded=!0,n}renderArticulatedSlot(e,o,a,s,n,u,t,h,r,g){if(this.disabled||!this.prog||!this.vao)return;const d=this.gl,f=e.bundleGroup??"villagers",v=ue(f);if(this.spineProg&&this.spineVao&&this.spineVbo&&v.ready&&v.skeleton&&v.atlasImage){const x=this.evaluator.evaluate(v.skeleton,e,t);if(x>0){const b=this.ensureSpineAtlasTexture(f,v.atlasImage),m=this.evaluator.quads,p=this.spineVertData;for(let P=0;P<x;P++){const A=P*Ve,w=P*24,I=m[A+8],T=m[A+9],U=m[A+10],L=m[A+11],q=m[A+12],Z=m[A+13];p[w]=m[A],p[w+1]=m[A+1],p[w+2]=I,p[w+3]=T,p[w+4]=q,p[w+5]=Z,p[w+6]=m[A+2],p[w+7]=m[A+3],p[w+8]=U,p[w+9]=T,p[w+10]=q,p[w+11]=Z,p[w+12]=m[A+4],p[w+13]=m[A+5],p[w+14]=U,p[w+15]=L,p[w+16]=q,p[w+17]=Z,p[w+18]=m[A+6],p[w+19]=m[A+7],p[w+20]=I,p[w+21]=L,p[w+22]=q,p[w+23]=Z}d.useProgram(this.spineProg),d.activeTexture(d.TEXTURE3),d.bindTexture(d.TEXTURE_2D,b),d.uniform1i(this.uSpineAtlasLoc,3),d.uniform3f(this.uSpineCameraLoc,o,a,s),d.uniform2f(this.uSpineViewportLoc,n,u),d.uniform3fv(this.uSpineAmbientLoc,h),d.uniform1f(this.uSpineAlphaLoc,e.alpha),d.bindVertexArray(this.spineVao),d.bindBuffer(d.ARRAY_BUFFER,this.spineVbo),d.bufferSubData(d.ARRAY_BUFFER,0,p.subarray(0,x*24)),d.drawElements(d.TRIANGLES,x*6,d.UNSIGNED_SHORT,0),d.activeTexture(d.TEXTURE0);return}}if(f!=="villagers")return;d.useProgram(this.prog),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D_ARRAY,r),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,g),d.uniform1i(this.uAlbedoLoc,0),d.uniform1i(this.uUvTableLoc,2),d.uniform3f(this.uCameraLoc,o,a,s),d.uniform2f(this.uViewportLoc,n,u),d.uniform4f(this.uPoseRectLoc,e.wx,e.wy,e.drawW,e.drawH),d.uniform4f(this.uBoneParamsLoc,t,e.walkPhase,e.isWalking?1:0,e.spriteId);const c=Math.max(e.greetWave??0,e.cheerWeight??0,(e.waveWeight??0)*.75);d.uniform4f(this.uPoseExtraLoc,c,e.tendingLean??0,e.phaseSeed??0,e.rainHuddleWeight??0),d.uniform3fv(this.uAmbientTintLoc,h),d.uniform1f(this.uAlphaLoc,e.alpha),d.bindVertexArray(this.vao),d.drawElements(d.TRIANGLES,this.indexCount,d.UNSIGNED_SHORT,0)}destroy(){const e=this.gl;this.prog&&e.deleteProgram(this.prog),this.vao&&e.deleteVertexArray(this.vao),this.vbo&&e.deleteBuffer(this.vbo),this.ibo&&e.deleteBuffer(this.ibo),this.spineProg&&e.deleteProgram(this.spineProg),this.spineVao&&e.deleteVertexArray(this.spineVao),this.spineVbo&&e.deleteBuffer(this.spineVbo),this.spineIbo&&e.deleteBuffer(this.spineIbo),this.prog=null,this.vao=null,this.vbo=null,this.ibo=null,this.spineProg=null,this.spineVao=null,this.spineVbo=null,this.spineIbo=null;for(const o of this.spineAtlasTextures.values())e.deleteTexture(o);this.spineAtlasTextures.clear()}}const C=2048,Et=new Set(["yule_floating_candelabra","yule_goblet_blue_brazier","yule_hogwarts_boathouse_ice","yule_snowdrop_moss_log","yule_hermione_bluebell_jars","yule_glowing_puffapod_bush"]);function Re(i){return i.startsWith("conn:")||i.startsWith("yule_")||i.startsWith("ui_icon_")||i.startsWith("m3_")||i.startsWith("beast_")||i.startsWith("vehicle_")||i.startsWith("staff_")||i.startsWith("guest_")||i.startsWith("prop_")||i.startsWith("crop_plot_")||i==="snowy_pines"||i==="env_pine_snow"||i==="catalog_floating_candles_post"||i==="catalog_patronus_ward_lantern"?!1:Qe(i)}function Ce(i){return Et.has(i)}const Lt=8,_t=4,ge=C>>1,_e=4,te=768,W=4,Mt=8,Ut=8;function Dt(i,e){if(e>256)return e;if(i.includes("_walk")||i.includes("_idle")||i.startsWith("beast_")||i.startsWith("villager_")||i.startsWith("staff_")||i.startsWith("guest_")||i.startsWith("ui_icon_")||i.startsWith("m3_")||i.startsWith("catalog_")||i.startsWith("env_")||i.startsWith("fence_")||i.startsWith("npc_")||i.startsWith("prop_")&&i!=="prop_construction_site"&&i!=="prop_hay_cart_decor"||i==="vehicle_lake_boat")return Math.min(e,128);if(i.startsWith("conn:")||i.startsWith("crop_plot_")||i.startsWith("house_")||i==="prop_construction_site"||i==="prop_hay_cart_decor")return Math.min(e,160);const o=Ee(i);if(o){if(o.width<=1&&o.height<=1)return Math.min(e,128);if(o.width<=2&&o.height<=2&&o.category==="decor")return Math.min(e,160)}return e}function Ft(i,e){const o=i?_t:Lt,a=i?256:512,s=!i&&e,u=o*(C*C*4/(1024*1024))*1.328125,t=o*(ge*ge*4/(1024*1024));return{atlasSize:C,normalAtlasSize:ge,atlasLayers:o,albedoMipLevels:_e,spriteMaxDim:a,useHalfFloatFbo:s,allocatedAtlasVramMb:Number((u+t).toFixed(1))}}function Pe(i,e,o){const a=i.createShader(e);if(i.shaderSource(a,o),i.compileShader(a),!i.getShaderParameter(a,i.COMPILE_STATUS)){const s=i.getShaderInfoLog(a)||"Unknown shader compile error";throw i.deleteShader(a),new Error(`[WebGL2 Shader] ${s}`)}return a}function Y(i,e,o){const a=Pe(i,i.VERTEX_SHADER,e),s=Pe(i,i.FRAGMENT_SHADER,o),n=i.createProgram();if(i.attachShader(n,a),i.attachShader(n,s),i.linkProgram(n),i.deleteShader(a),i.deleteShader(s),!i.getProgramParameter(n,i.LINK_STATUS)){const u=i.getProgramInfoLog(n)||"Unknown program link error";throw i.deleteProgram(n),new Error(`[WebGL2 Link] ${u}`)}return n}const se=`#version 300 es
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
`,kt=`#version 300 es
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
  vec2 offset = vec2(aCorner.x * ${ie*.5*1.036}, aCorner.y * ${re*.5*1.036});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vColor = iBaseColor;
  vMeta = iMeta;
}
`,It=`#version 300 es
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

// Seamless procedural road primitives (world-space continuous, 0 tile-edge seams)
vec4 evalVoronoiRoad(vec2 uv, float jitterScale) {
  vec2 baseCell = floor(uv);
  vec2 fracCell = fract(uv);
  float minDist = 8.0;
  float secondDist = 8.0;
  vec2 bestVec = vec2(0.0);
  float stoneHue = 0.5;
  float jOff = (1.0 - jitterScale) * 0.5;
  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 neighbor = vec2(float(ox), float(oy));
      vec2 cid = baseCell + neighbor;
      vec2 jitter = vec2(hash(cid), hash(cid + vec2(37.0, 19.0))) * jitterScale + jOff;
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
  float bevel = clamp(0.88 + (-bestVec.x * 0.55 - bestVec.y * 0.75) * 0.60, 0.68, 1.18);
  return vec4(edgeGap, stoneHue, bevel, minDist);
}

vec4 evalBrickRoad(vec2 gridUv, vec2 scale, float mortarW, float staggerAmt) {
  vec2 p = gridUv * scale;
  float row = floor(p.y);
  float px = p.x + mod(row, 2.0) * staggerAmt;
  vec2 cid = vec2(floor(px), row);
  vec2 f = fract(vec2(px, p.y));
  float ex = min(f.x, 1.0 - f.x) * (scale.y / max(scale.x, 0.01));
  float ey = min(f.y, 1.0 - f.y);
  float edgeMin = min(ex, ey);
  float mask = smoothstep(mortarW, mortarW + 0.065, edgeMin);
  float hue = hash(cid + vec2(31.0, 71.0));
  float bevel = clamp(0.88 + ((0.5 - f.x) * 0.34 + (0.5 - f.y) * 0.46), 0.72, 1.18);
  return vec4(mask, hue, bevel, edgeMin);
}

vec4 evalBasketweaveRoad(vec2 gridUv, float scale, float mortarW) {
  vec2 p = gridUv * scale;
  vec2 macro = floor(p);
  vec2 f = fract(p);
  float parity = mod(macro.x + macro.y, 2.0);
  vec2 bf = parity < 0.5 ? vec2(f.x, fract(f.y * 2.0)) : vec2(f.y, fract(f.x * 2.0));
  float sub = parity < 0.5 ? floor(f.y * 2.0) : floor(f.x * 2.0);
  float ex = min(bf.x, 1.0 - bf.x) * 2.0;
  float ey = min(bf.y, 1.0 - bf.y);
  float mask = smoothstep(mortarW, mortarW + 0.065, min(ex, ey));
  float hue = hash(macro * 3.0 + vec2(sub * 11.0, parity * 23.0));
  float bevel = clamp(0.88 + ((0.5 - bf.x) * 0.34 + (0.5 - bf.y) * 0.44), 0.72, 1.18);
  return vec4(mask, hue, bevel, parity);
}

vec4 evalHexRoad(vec2 p) {
  const vec2 r = vec2(1.0, 1.7320508);
  const vec2 h = r * 0.5;
  const vec2 hexN = vec2(0.5, 0.8660254);
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = floor((p - gv) * 2.0 + 0.5);
  vec2 av = abs(gv);
  float hexDist = max(dot(av, hexN), av.x);
  float edgeDist = 0.5 - hexDist;
  float hue = hash(id + vec2(17.0, 53.0));
  float bevel = clamp(0.90 + (-gv.x * 0.65 - gv.y * 0.85) * 0.65, 0.72, 1.18);
  return vec4(edgeDist, hue, bevel, length(gv));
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

  // Sculpted 2.5D Procedural Paths (24 distinct styles: 1..4 classic + 5..24 varied collection) — 100% Seamless!
  int rawPath = int(vMeta.x + 0.5);
  int basePathKind = rawPath & 31;
  int curbMask = rawPath >> 5;
  vec3 pathEmissive = vec3(0.0);
  if (basePathKind > 0) {
    // u in [-1..1] along rx, v in [-1..1] along ry; fade ONLY on outer curb edges where neighbor is non-path!
    float u = vLocal.x + vLocal.y;
    float v = vLocal.y - vLocal.x;
    float curbDist = 2.0;
    if ((curbMask & 1) != 0) curbDist = min(curbDist, 1.0 + v); // ry - 1 grass bank
    if ((curbMask & 4) != 0) curbDist = min(curbDist, 1.0 - v); // ry + 1 grass bank
    if ((curbMask & 8) != 0) curbDist = min(curbDist, 1.0 + u); // rx - 1 grass bank
    if ((curbMask & 2) != 0) curbDist = min(curbDist, 1.0 - u); // rx + 1 grass bank

    bool crispBorder = (basePathKind == 4 || basePathKind == 10 || basePathKind == 11 || basePathKind == 12
                     || basePathKind == 15 || basePathKind == 18 || basePathKind == 23 || basePathKind == 24);
    float edgeWave = (vnoise(isoPos * 0.15) - 0.5) * (crispBorder ? 0.065 : 0.18);
    float warpedCurb = curbDist + edgeWave;
    float earthVerge = smoothstep(0.02, 0.34, warpedCurb);
    float roadMask = smoothstep(0.12, 0.38, warpedCurb);

    // Continuous isometric grid-axis coordinates (1.0 = 1 tile along rx/ry) + organic Voronoi UVs
    vec2 gridUv = vec2(
      vWorldPos.x / ${ie.toFixed(1)} + vWorldPos.y / ${re.toFixed(1)},
      vWorldPos.y / ${re.toFixed(1)} - vWorldPos.x / ${ie.toFixed(1)}
    );
    vec2 cellUv = vec2(vWorldPos.x * 0.125, vWorldPos.y * 0.235);

    vec3 roadCol = vec3(0.70, 0.60, 0.45);
    vec3 vergeCol = vec3(0.50, 0.40, 0.26);
    float stoneMask = 1.0;
    float mossAllowed = 1.0;
    float wetBoost = 1.0;
    vec3 pathGlow = vec3(0.0);

    if (basePathKind <= 3) {
      // 1=cobble, 2=wood_pier, 3=snow_brick — preserved faithfully!
      vec4 vor = evalVoronoiRoad(cellUv, 0.72);
      stoneMask = smoothstep(0.055, 0.14, vor.x);
      vec3 mortarCol = vec3(0.28, 0.21, 0.14);
      vec3 baseStone = basePathKind == 1
        ? mix(vec3(0.62, 0.49, 0.34), vec3(0.79, 0.65, 0.47), vor.y)
        : basePathKind == 2
          ? mix(vec3(0.52, 0.36, 0.20), vec3(0.66, 0.47, 0.28), vor.y)
          : mix(vec3(0.72, 0.69, 0.63), vec3(0.85, 0.82, 0.76), vor.y);
      roadCol = mix(mortarCol, baseStone * vor.z, stoneMask);
    } else if (basePathKind == 4) {
      // 4=queue_gold: crimson velvet queue lane with woven gold trim
      float weave = vnoise(gridUv * 12.0) * 0.08 + vnoise(isoPos * 0.35) * 0.05;
      roadCol = vec3(0.64, 0.12, 0.15) + vec3(0.14, 0.05, 0.04) * weave;
      float goldBand = smoothstep(0.54, 0.46, warpedCurb) * smoothstep(0.32, 0.40, warpedCurb);
      roadCol = mix(roadCol, vec3(0.98, 0.80, 0.24), goldBand * 0.92);
      vergeCol = vec3(0.56, 0.40, 0.14);
      mossAllowed = 0.0;
      wetBoost = 0.55;
    } else if (basePathKind == 5) {
      // 5=terracotta_brick: warm Mediterranean interlocking basketweave kiln-fired brick
      vec4 bw = evalBasketweaveRoad(gridUv, 2.25, 0.085);
      stoneMask = bw.x;
      float clayGrain = (vnoise(isoPos * 0.32) - 0.5) * 0.08;
      vec3 brickCol = mix(vec3(0.72, 0.30, 0.18), vec3(0.90, 0.49, 0.30), bw.y) + vec3(clayGrain);
      vec3 limeMortar = vec3(0.84, 0.76, 0.63);
      roadCol = mix(limeMortar, brickCol * bw.z, stoneMask);
      vergeCol = vec3(0.64, 0.43, 0.28);
    } else if (basePathKind == 6) {
      // 6=sakura_flagstone: pale rose-quartz flagstones with scattered cherry-blossom petals
      vec4 vor = evalVoronoiRoad(cellUv * 0.82, 0.68);
      stoneMask = smoothstep(0.05, 0.13, vor.x);
      vec3 flagCol = mix(vec3(0.83, 0.76, 0.79), vec3(0.95, 0.89, 0.92), vor.y);
      roadCol = mix(vec3(0.56, 0.47, 0.51), flagCol * vor.z, stoneMask);
      // Scatter delicate two-lobe sakura petals across stones & seams
      vec2 pUv = isoPos * 0.23;
      vec2 pCell = floor(pUv);
      vec2 pF = fract(pUv) - vec2(hash(pCell + vec2(3.0, 9.0)), hash(pCell + vec2(17.0, 5.0))) * 0.60 - 0.20;
      float pChance = step(0.62, hash(pCell + vec2(41.0, 29.0)));
      float petalD = min(length(pF * vec2(1.0, 1.55)), length((pF - vec2(0.11, -0.05)) * vec2(1.4, 1.0)));
      float petalMask = smoothstep(0.18, 0.07, petalD) * pChance;
      vec3 petalCol = mix(vec3(1.0, 0.66, 0.79), vec3(1.0, 0.86, 0.92), hash(pCell + vec2(7.0, 61.0)));
      roadCol = mix(roadCol, petalCol, petalMask * 0.92);
      vergeCol = vec3(0.68, 0.58, 0.60);
    } else if (basePathKind == 7) {
      // 7=moss_stepping: big rounded limestone stepping stones bedded in lush velvety clover moss
      vec4 vor = evalVoronoiRoad(cellUv * 0.74, 0.76);
      stoneMask = smoothstep(0.145, 0.265, vor.x);
      float mossTex = fbm3(isoPos * 0.18);
      vec3 mossBed = mix(vec3(0.20, 0.47, 0.16), vec3(0.41, 0.68, 0.24), mossTex);
      vec3 stepStone = mix(vec3(0.66, 0.65, 0.58), vec3(0.84, 0.82, 0.74), vor.y);
      float rimShadow = smoothstep(0.08, 0.16, vor.x) * (1.0 - stoneMask);
      mossBed *= 1.0 - rimShadow * 0.25;
      roadCol = mix(mossBed, stepStone * vor.z, stoneMask);
      vergeCol = vec3(0.32, 0.54, 0.20);
    } else if (basePathKind == 8) {
      // 8=golden_yellow_brick: fairytale sunlit golden yellow-brick road with warm glints
      vec4 br = evalBrickRoad(gridUv, vec2(2.6, 5.0), 0.085, 0.5);
      stoneMask = br.x;
      vec3 goldBrick = mix(vec3(0.88, 0.65, 0.13), vec3(1.0, 0.87, 0.31), br.y);
      float glint = smoothstep(0.88, 0.98, vnoise(isoPos * 0.45 + vec2(uTime * 0.25, 0.0))) * stoneMask;
      goldBrick += vec3(0.16, 0.14, 0.05) * glint;
      roadCol = mix(vec3(0.52, 0.33, 0.10), goldBrick * br.z, stoneMask);
      vergeCol = vec3(0.70, 0.53, 0.20);
    } else if (basePathKind == 9) {
      // 9=blue_slate: architectural Cornish blue-slate rectangular slabs with cleavage striations
      vec4 br = evalBrickRoad(gridUv, vec2(1.95, 3.4), 0.068, 0.5);
      stoneMask = br.x;
      float grain = (vnoise(vec2(isoPos.x * 0.09, isoPos.y * 0.32)) - 0.5) * 0.10;
      vec3 slateCol = mix(vec3(0.29, 0.40, 0.52), vec3(0.49, 0.60, 0.71), br.y) + vec3(grain);
      roadCol = mix(vec3(0.16, 0.21, 0.28), slateCol * br.z, stoneMask);
      vergeCol = vec3(0.35, 0.42, 0.47);
      wetBoost = 1.35;
    } else if (basePathKind == 10) {
      // 10=bamboo_boardwalk: Zen golden-olive bamboo culm slats with dark nodes & rattan bindings
      vec2 bp = vec2(gridUv.x * 1.15, gridUv.y * 5.6);
      float slatRow = floor(bp.y);
      float slatX = bp.x + mod(slatRow, 2.0) * 0.5;
      vec2 slatF = fract(vec2(slatX, bp.y));
      float seamY = smoothstep(0.06, 0.15, min(slatF.y, 1.0 - slatF.y));
      float seamX = smoothstep(0.015, 0.045, min(slatF.x, 1.0 - slatF.x));
      stoneMask = seamY * seamX;
      float cylShade = 0.80 + 0.28 * sin(slatF.y * 3.14159);
      float nodeLine = smoothstep(0.055, 0.012, abs(fract(slatX * 2.0 + 0.25) - 0.5));
      float slatHue = hash(vec2(floor(slatX), slatRow) + vec2(13.0, 47.0));
      vec3 bambooBase = mix(vec3(0.62, 0.66, 0.29), vec3(0.83, 0.80, 0.42), slatHue);
      bambooBase += vec3((vnoise(vec2(slatX * 2.5, bp.y * 12.0)) - 0.5) * 0.06);
      bambooBase = mix(bambooBase, vec3(0.37, 0.35, 0.14), nodeLine * 0.78);
      // Woven dark twine binding near outer curb shoulders
      float twine = smoothstep(0.49, 0.42, warpedCurb) * smoothstep(0.34, 0.40, warpedCurb);
      bambooBase = mix(bambooBase, vec3(0.32, 0.21, 0.11), twine * 0.70);
      roadCol = mix(vec3(0.17, 0.19, 0.08), bambooBase * cylShade, stoneMask);
      vergeCol = vec3(0.43, 0.46, 0.21);
      mossAllowed = 0.45;
    } else if (basePathKind == 11) {
      // 11=marble_checker: polished alternating Carrara ivory & charcoal marble checkerboard with veins
      vec2 mp = gridUv * 2.0;
      vec2 mid = floor(mp);
      vec2 mf = fract(mp);
      float parity = mod(mid.x + mid.y, 2.0);
      float grout = smoothstep(0.032, 0.075, min(min(mf.x, 1.0 - mf.x), min(mf.y, 1.0 - mf.y)));
      stoneMask = grout;
      float veinWave = sin(isoPos.x * 0.10 + isoPos.y * 0.07 + fbm3(isoPos * 0.048) * 5.6);
      float vein = smoothstep(0.68, 0.96, abs(veinWave));
      vec3 lightMarble = mix(vec3(0.94, 0.92, 0.89), vec3(0.76, 0.74, 0.72), vein * 0.55);
      vec3 darkMarble = mix(vec3(0.20, 0.23, 0.29), vec3(0.44, 0.47, 0.53), vein * 0.48);
      float tileBevel = clamp(0.93 + ((0.5 - mf.x) * 0.18 + (0.5 - mf.y) * 0.22), 0.82, 1.10);
      vec3 marbleCol = (parity < 0.5 ? lightMarble : darkMarble) * tileBevel;
      roadCol = mix(vec3(0.55, 0.53, 0.49), marbleCol, stoneMask);
      vergeCol = vec3(0.62, 0.60, 0.56);
      mossAllowed = 0.20;
      wetBoost = 1.45;
    } else if (basePathKind == 12) {
      // 12=sandstone_mosaic: ornamental Sahara sandstone border + terracotta diamond + turquoise inlay
      vec2 sp = gridUv * 1.85;
      vec2 sid = floor(sp);
      vec2 sf = fract(sp);
      vec2 ad = abs(sf - 0.5);
      float grout = smoothstep(0.035, 0.075, 0.5 - max(ad.x, ad.y));
      stoneMask = grout;
      float tileRand = hash(sid + vec2(23.0, 59.0));
      vec3 sandBase = mix(vec3(0.86, 0.72, 0.47), vec3(0.94, 0.82, 0.58), tileRand);
      float outerFrame = smoothstep(0.35, 0.38, max(ad.x, ad.y));
      float innerRing = smoothstep(0.29, 0.25, ad.x + ad.y);
      float jewelCenter = smoothstep(0.15, 0.11, ad.x + ad.y);
      vec3 mosCol = mix(sandBase, vec3(0.73, 0.42, 0.24), outerFrame * 0.88);
      mosCol = mix(mosCol, vec3(0.70, 0.36, 0.20), innerRing * 0.90);
      mosCol = mix(mosCol, vec3(0.17, 0.64, 0.62), jewelCenter * 0.95);
      float bevel = clamp(0.92 + ((0.5 - sf.x) * 0.20 + (0.5 - sf.y) * 0.24), 0.80, 1.12);
      roadCol = mix(vec3(0.47, 0.35, 0.22), mosCol * bevel, stoneMask);
      vergeCol = vec3(0.74, 0.60, 0.38);
      mossAllowed = 0.35;
    } else if (basePathKind == 13) {
      // 13=autumn_leaf_trail: warm cinnamon woodland path blanketed in maple crimson/amber/gold leaves
      float dirtFbm = fbm3(isoPos * 0.045);
      float grain = vnoise(isoPos * 0.28);
      roadCol = mix(vec3(0.51, 0.35, 0.20), vec3(0.68, 0.49, 0.31), dirtFbm) + vec3((grain - 0.5) * 0.05);
      // Embedded trail stepping-pebble hints
      float trackWear = smoothstep(0.38, 0.68, vnoise(isoPos * 0.11 + vec2(9.1, 4.2)));
      roadCol = mix(roadCol, vec3(0.74, 0.58, 0.38), trackWear * 0.22);
      // Layer 1 & 2 scattered autumn leaves (crimson, pumpkin orange, harvest gold)
      vec2 lUv1 = isoPos * 0.165;
      vec2 lC1 = floor(lUv1);
      vec2 lF1 = fract(lUv1) - vec2(hash(lC1 + vec2(11.0, 2.0)), hash(lC1 + vec2(5.0, 23.0))) * 0.58 - 0.21;
      float lHit1 = smoothstep(0.24, 0.10, length(lF1 * vec2(1.0, 1.35))) * step(0.38, hash(lC1 + vec2(37.0, 17.0)));
      float lHue1 = hash(lC1 + vec2(83.0, 19.0));
      vec3 leafCol1 = lHue1 < 0.34
        ? vec3(0.84, 0.22, 0.12)
        : lHue1 < 0.68 ? vec3(0.95, 0.51, 0.13) : vec3(0.96, 0.77, 0.19);
      roadCol = mix(roadCol, leafCol1, lHit1 * 0.90);
      vec2 lUv2 = isoPos * 0.27 + vec2(7.3, 13.7);
      vec2 lC2 = floor(lUv2);
      vec2 lF2 = fract(lUv2) - vec2(hash(lC2 + vec2(19.0, 7.0)), hash(lC2 + vec2(3.0, 41.0))) * 0.56 - 0.22;
      float lHit2 = smoothstep(0.22, 0.09, length(lF2 * vec2(1.3, 1.0))) * step(0.46, hash(lC2 + vec2(61.0, 11.0)));
      float lHue2 = hash(lC2 + vec2(29.0, 71.0));
      vec3 leafCol2 = lHue2 < 0.5 ? vec3(0.90, 0.34, 0.12) : vec3(0.97, 0.72, 0.18);
      roadCol = mix(roadCol, leafCol2, lHit2 * 0.85);
      vergeCol = vec3(0.46, 0.31, 0.17);
      wetBoost = 0.65;
    } else if (basePathKind == 14) {
      // 14=river_pebble: dense plump multi-toned wet stream pebbles in river sand
      vec4 vor = evalVoronoiRoad(cellUv * 1.75, 0.74);
      stoneMask = smoothstep(0.065, 0.17, vor.x);
      vec3 pebCol = vor.y < 0.25
        ? vec3(0.84, 0.80, 0.72)
        : vor.y < 0.50
          ? vec3(0.51, 0.61, 0.54)
          : vor.y < 0.75
            ? vec3(0.77, 0.61, 0.44)
            : vec3(0.47, 0.56, 0.65);
      float dome = clamp(0.82 + smoothstep(0.42, 0.04, vor.w) * 0.32, 0.78, 1.18);
      roadCol = mix(vec3(0.25, 0.24, 0.21), pebCol * dome * (0.86 + vor.z * 0.14), stoneMask);
      vergeCol = vec3(0.44, 0.42, 0.36);
      wetBoost = 1.45;
    } else if (basePathKind == 15) {
      // 15=red_carpet_royal: imperial scarlet velvet runner + damask center weave + double gold brocade borders
      float pile = (vnoise(isoPos * 0.42) - 0.5) * 0.06;
      vec2 df = abs(fract(gridUv * 2.5) - 0.5);
      float damask = smoothstep(0.26, 0.22, df.x + df.y) - smoothstep(0.18, 0.14, df.x + df.y);
      vec3 crimson = vec3(0.72, 0.09, 0.15) + vec3(pile) + vec3(0.14, 0.04, 0.03) * max(0.0, damask);
      float outerGold = smoothstep(0.54, 0.47, warpedCurb) * smoothstep(0.35, 0.41, warpedCurb);
      float innerGold = smoothstep(0.66, 0.61, warpedCurb) * smoothstep(0.57, 0.60, warpedCurb);
      float edgePipe = smoothstep(0.40, 0.34, warpedCurb);
      vec3 goldCol = vec3(0.99, 0.82, 0.26);
      roadCol = mix(crimson, goldCol, clamp(outerGold * 0.94 + innerGold * 0.75, 0.0, 1.0));
      roadCol = mix(roadCol, vec3(0.36, 0.04, 0.08), edgePipe * 0.75);
      vergeCol = vec3(0.48, 0.14, 0.12);
      mossAllowed = 0.0;
      wetBoost = 0.45;
    } else if (basePathKind == 16) {
      // 16=hex_honeycomb: seamless interlocking hexagonal honeycomb golden pavers
      vec4 hx = evalHexRoad(isoPos * 0.072);
      stoneMask = smoothstep(0.032, 0.085, hx.x);
      vec3 hexCol = mix(vec3(0.83, 0.58, 0.19), vec3(0.98, 0.81, 0.36), hx.y);
      hexCol = mix(hexCol, vec3(0.75, 0.46, 0.16), step(0.80, hx.y) * 0.55);
      roadCol = mix(vec3(0.36, 0.23, 0.11), hexCol * hx.z, stoneMask);
      vergeCol = vec3(0.66, 0.49, 0.22);
    } else if (basePathKind == 17) {
      // 17=amethyst_rune: deep violet obsidian flagstones inlaid with pulsing arcane lavender runes
      vec2 rp = gridUv * 1.45;
      vec2 rid = floor(rp);
      vec2 rf = fract(rp);
      float grout = smoothstep(0.035, 0.08, min(min(rf.x, 1.0 - rf.x), min(rf.y, 1.0 - rf.y)));
      stoneMask = grout;
      float rHue = hash(rid + vec2(43.0, 19.0));
      vec3 obsStone = mix(vec3(0.21, 0.15, 0.33), vec3(0.34, 0.23, 0.49), rHue);
      float bevel = clamp(0.90 + ((0.5 - rf.x) * 0.24 + (0.5 - rf.y) * 0.30), 0.76, 1.14);
      roadCol = mix(vec3(0.10, 0.07, 0.17), obsStone * bevel, stoneMask);
      vec2 rc = rf - 0.5;
      float ring = smoothstep(0.042, 0.012, abs(length(rc) - 0.26));
      float diamond = smoothstep(0.036, 0.010, abs(abs(rc.x) + abs(rc.y) - 0.22));
      float dotC = smoothstep(0.075, 0.03, length(rc));
      float hasRune = step(0.32, hash(rid + vec2(77.0, 31.0)));
      float pulse = 0.72 + 0.28 * sin(uTime * 2.1 + rHue * 6.283);
      float runeMask = clamp((ring + diamond * 0.8 + dotC) * hasRune * stoneMask, 0.0, 1.0);
      vec3 runeCol = mix(vec3(0.82, 0.48, 1.0), vec3(0.98, 0.84, 1.0), dotC);
      roadCol = mix(roadCol, runeCol, runeMask * 0.90);
      pathGlow = runeCol * (runeMask * 0.34 * pulse);
      vergeCol = vec3(0.24, 0.18, 0.35);
      mossAllowed = 0.15;
    } else if (basePathKind == 18) {
      // 18=pastel_candy: glossy Honeydukes macaron sugar-wafer tiles with vanilla icing & sprinkles
      vec2 cp = gridUv * 2.25;
      vec2 cid = floor(cp);
      vec2 cf = fract(cp);
      vec2 dEdge = abs(cf - 0.5);
      // Rounded-corner wafer tile SDF
      float rDist = length(max(dEdge - vec2(0.31), vec2(0.0))) - 0.11;
      stoneMask = smoothstep(0.03, -0.02, rDist);
      float idx = mod(cid.x + cid.y * 2.0, 4.0);
      vec3 candyCol = idx < 0.5
        ? vec3(0.98, 0.69, 0.81)
        : idx < 1.5
          ? vec3(0.64, 0.93, 0.81)
          : idx < 2.5
            ? vec3(0.99, 0.91, 0.60)
            : vec3(0.69, 0.86, 0.99);
      float glaze = smoothstep(0.24, 0.04, length(cf - vec2(0.33, 0.31))) * 0.18;
      candyCol = min(vec3(1.0), candyCol * (0.94 + (0.5 - cf.y) * 0.14) + vec3(glaze));
      roadCol = mix(vec3(0.98, 0.95, 0.90), candyCol, stoneMask);
      // Tiny rainbow sprinkles
      vec2 sUv = isoPos * 0.34;
      vec2 sC = floor(sUv);
      vec2 sF = fract(sUv) - 0.5;
      float sHit = smoothstep(0.16, 0.06, length(sF * vec2(1.0, 1.8))) * step(0.80, hash(sC + vec2(11.0, 39.0)));
      float sH = hash(sC + vec2(53.0, 7.0));
      vec3 sprCol = sH < 0.34 ? vec3(0.98, 0.40, 0.58) : sH < 0.67 ? vec3(0.30, 0.82, 0.72) : vec3(1.0, 0.78, 0.24);
      roadCol = mix(roadCol, sprCol, sHit * stoneMask * 0.90);
      vergeCol = vec3(0.94, 0.86, 0.84);
      mossAllowed = 0.0;
    } else if (basePathKind == 19) {
      // 19=basalt_ember: cracked dark volcanic basalt plates with glowing molten ember crevices
      vec4 vor = evalVoronoiRoad(cellUv * 1.05, 0.78);
      stoneMask = smoothstep(0.065, 0.155, vor.x);
      float rockTex = (vnoise(isoPos * 0.36) - 0.5) * 0.06;
      vec3 basalt = mix(vec3(0.16, 0.15, 0.18), vec3(0.26, 0.23, 0.27), vor.y) + vec3(rockTex);
      float lavaCrack = smoothstep(0.14, 0.015, vor.x);
      float lavaCore = smoothstep(0.055, 0.005, vor.x);
      float pulse = 0.76 + 0.24 * sin(uTime * 2.6 + vor.y * 6.283 + isoPos.x * 0.02);
      vec3 emberCol = mix(vec3(0.98, 0.28, 0.04), vec3(1.0, 0.80, 0.22), lavaCore);
      roadCol = mix(emberCol, basalt * vor.z, stoneMask);
      roadCol += emberCol * lavaCrack * (1.0 - stoneMask) * 0.35;
      pathGlow = emberCol * (lavaCrack * 0.42 * pulse);
      vergeCol = vec3(0.22, 0.18, 0.19);
      mossAllowed = 0.0;
    } else if (basePathKind == 20) {
      // 20=beach_shell_sand: sunlit wind-rippled ivory coastal sand dotted with pastel sea shells
      float dune = fbm3(isoPos * 0.045 + vec2(5.1, 14.2));
      float ripple = 0.5 + 0.5 * sin(isoPos.x * 0.20 + isoPos.y * 0.09 + dune * 3.8);
      roadCol = mix(vec3(0.89, 0.80, 0.60), vec3(0.99, 0.94, 0.79), dune * 0.68 + ripple * 0.32);
      vec2 shUv = isoPos * 0.21;
      vec2 shC = floor(shUv);
      vec2 shF = fract(shUv) - vec2(hash(shC + vec2(4.0, 17.0)), hash(shC + vec2(29.0, 8.0))) * 0.58 - 0.21;
      float shHit = smoothstep(0.20, 0.08, length(shF * vec2(1.0, 1.3))) * step(0.68, hash(shC + vec2(71.0, 13.0)));
      float shHue = hash(shC + vec2(19.0, 57.0));
      vec3 shCol = shHue < 0.34 ? vec3(0.99, 0.68, 0.63) : shHue < 0.67 ? vec3(0.99, 0.97, 0.92) : vec3(0.66, 0.86, 0.89);
      roadCol = mix(roadCol, shCol, shHit * 0.92);
      vergeCol = vec3(0.91, 0.83, 0.64);
      mossAllowed = 0.0;
      wetBoost = 0.65;
    } else if (basePathKind == 21) {
      // 21=lavender_cobble: Provence lilac-cream limestone cobblestones with fragrant purple lavender sprigs
      vec4 vor = evalVoronoiRoad(cellUv * 1.15, 0.72);
      stoneMask = smoothstep(0.055, 0.145, vor.x);
      vec3 provStone = mix(vec3(0.76, 0.70, 0.83), vec3(0.90, 0.85, 0.93), vor.y);
      roadCol = mix(vec3(0.45, 0.36, 0.56), provStone * vor.z, stoneMask);
      float lavTuft = smoothstep(0.46, 0.76, vnoise(isoPos * 0.26 + vec2(12.3, 4.7)))
                    * (1.0 - stoneMask * 0.78);
      vec3 lavFlower = mix(vec3(0.55, 0.30, 0.86), vec3(0.76, 0.58, 0.98), vnoise(isoPos * 0.55));
      roadCol = mix(roadCol, lavFlower, lavTuft * 0.86);
      vergeCol = vec3(0.55, 0.45, 0.62);
    } else if (basePathKind == 22) {
      // 22=timber_log_slices: round cedar tree-trunk stepping slices with concentric growth rings & bark in mulch
      vec4 vor = evalVoronoiRoad(cellUv * 0.88, 0.64);
      float r = vor.w;
      float woodMask = smoothstep(0.32, 0.27, r);
      float barkMask = smoothstep(0.39, 0.34, r) * (1.0 - woodMask);
      stoneMask = smoothstep(0.39, 0.32, r);
      float mulchTex = fbm3(isoPos * 0.22);
      vec3 mulchCol = mix(vec3(0.28, 0.21, 0.13), vec3(0.36, 0.44, 0.19), smoothstep(0.52, 0.78, mulchTex) * (1.0 - uWinterSnow));
      float rings = 0.5 + 0.5 * sin(r * 54.0 + vor.y * 6.28);
      vec3 cutWood = mix(vec3(0.62, 0.42, 0.22), vec3(0.89, 0.72, 0.47), smoothstep(0.22, 0.78, rings));
      cutWood = mix(cutWood, vec3(0.54, 0.35, 0.18), smoothstep(0.10, 0.0, r) * 0.45);
      vec3 barkCol = vec3(0.31, 0.19, 0.10) * vor.z;
      roadCol = mix(mulchCol, barkCol, barkMask);
      roadCol = mix(roadCol, cutWood * vor.z, woodMask);
      vergeCol = vec3(0.38, 0.30, 0.18);
    } else if (basePathKind == 23) {
      // 23=crystal_ice_tile: translucent faceted glacial crystal tiles with frost edges & diamond sparkles
      vec2 ip = gridUv * 2.1;
      vec2 iid = floor(ip);
      vec2 ifrac = fract(ip);
      float grout = smoothstep(0.032, 0.075, min(min(ifrac.x, 1.0 - ifrac.x), min(ifrac.y, 1.0 - ifrac.y)));
      stoneMask = grout;
      float iHue = hash(iid + vec2(17.0, 89.0));
      float diagFacet = smoothstep(-0.08, 0.12, (ifrac.x - 0.5) * 0.75 + (ifrac.y - 0.5) * 0.90 + (iHue - 0.5) * 0.30);
      vec3 iceCol = mix(vec3(0.56, 0.86, 0.99), vec3(0.87, 0.97, 1.0), diagFacet * 0.75 + iHue * 0.25);
      float rimFrost = smoothstep(0.24, 0.06, min(min(ifrac.x, 1.0 - ifrac.x), min(ifrac.y, 1.0 - ifrac.y)));
      iceCol = mix(iceCol, vec3(0.97, 0.99, 1.0), rimFrost * 0.52);
      roadCol = mix(vec3(0.28, 0.58, 0.84), iceCol, stoneMask);
      float tw = 0.5 + 0.5 * sin(uTime * 2.4 + iHue * 31.0);
      float sparkle = smoothstep(0.13, 0.02, length(ifrac - vec2(0.32 + iHue * 0.34, 0.30 + (1.0 - iHue) * 0.34)))
                    * smoothstep(0.55, 0.98, tw) * stoneMask;
      roadCol += vec3(0.28, 0.34, 0.40) * sparkle;
      pathGlow = vec3(0.45, 0.82, 1.0) * (sparkle * 0.42 + rimFrost * stoneMask * 0.06);
      vergeCol = vec3(0.78, 0.92, 0.99);
      mossAllowed = 0.0;
      wetBoost = 1.5;
    } else {
      // 24=emerald_garden_tile: botanical carved stone courtyard frame + glazed jade-emerald tile + gold clover heart
      vec2 ep = gridUv * 1.9;
      vec2 eid = floor(ep);
      vec2 ef = fract(ep);
      vec2 ad = abs(ef - 0.5);
      float grout = smoothstep(0.036, 0.080, 0.5 - max(ad.x, ad.y));
      stoneMask = grout;
      float eHue = hash(eid + vec2(61.0, 29.0));
      vec3 jadeInner = mix(vec3(0.19, 0.57, 0.38), vec3(0.35, 0.75, 0.50), eHue);
      vec3 creamFrame = vec3(0.77, 0.87, 0.73);
      float frameMask = smoothstep(0.31, 0.35, max(ad.x, ad.y));
      float cloverHeart = smoothstep(0.17, 0.12, ad.x + ad.y);
      vec3 gardenCol = mix(jadeInner, creamFrame, frameMask * 0.90);
      gardenCol = mix(gardenCol, vec3(0.87, 0.79, 0.40), cloverHeart * 0.88);
      float bevel = clamp(0.92 + ((0.5 - ef.x) * 0.22 + (0.5 - ef.y) * 0.26), 0.78, 1.14);
      roadCol = mix(vec3(0.13, 0.34, 0.20), gardenCol * bevel, stoneMask);
      vergeCol = vec3(0.34, 0.56, 0.30);
    }

    // Pillar 4: Painterly moss/clover creeping into outer stone/brick road edges (spring/summer)
    // + glistening rain-wet sheen & dark damp mortar seams during rain!
    if (mossAllowed > 0.01) {
      float edgeMoss = smoothstep(0.55, 0.20, warpedCurb)
                     * smoothstep(0.42, 0.72, vnoise(isoPos * 0.24 + vec2(17.1, 8.3)))
                     * (1.0 - stoneMask * 0.65)
                     * (1.0 - uWinterSnow)
                     * mossAllowed;
      roadCol = mix(roadCol, vec3(0.32, 0.50, 0.22), edgeMoss * 0.68);
    }
    if (uRainWetness > 0.01) {
      float puddleNoise = vnoise(isoPos * 0.065 + vec2(3.1, 14.7));
      float puddleMask = smoothstep(0.56, 0.78, puddleNoise) * stoneMask;
      float wetSheen = (0.14 + puddleMask * 0.26) * uRainWetness * wetBoost;
      roadCol *= mix(1.0, 0.78 + stoneMask * 0.12, uRainWetness * 0.85);
      roadCol = mix(roadCol, vec3(0.56, 0.70, 0.86), clamp(wetSheen, 0.0, 0.62));
    }

    vec3 finalVerge = mix(vergeCol, vec3(0.88, 0.93, 0.99), uWinterSnow * 0.92);
    col = mix(col, mix(col * 0.90, finalVerge, 0.58), earthVerge * (1.0 - roadMask) * 0.80);
    col = mix(col, roadCol, roadMask * 0.98);
    pathEmissive = pathGlow * roadMask;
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
  vec3 lit = col * uAmbientTint + pathEmissive;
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
`;function Me(){return{skyZenith:[.3,.64,.95],skyHorizon:[.62,.86,.99],cloudReflect:[.98,.99,.97],sunDir:[-.42,-.52,.74],rainAmount:0,frostSheen:0,glintStrength:1.05,motionScale:1}}function Vt(i,e,o,a,s=Me()){let n=.3,u=.64,t=.95,h=.62,r=.86,g=.99,d=.98,f=.99,v=.97,c=-.42,x=-.52,b=.74,m=1.05;i==="dawn"?(n=.38,u=.6,t=.88,h=.98,r=.78,g=.58,d=1,f=.92,v=.8,c=.66,x=-.38,b=.65,m=1.24):i==="dusk"?(n=.32,u=.34,t=.66,h=.96,r=.64,g=.44,d=1,f=.78,v=.6,c=-.72,x=-.35,b=.6,m=1.32):i==="night"&&(n=.1,u=.18,t=.38,h=.26,r=.44,g=.7,d=.46,f=.6,v=.84,c=.36,x=-.52,b=.77,m=1.55);const p=e==="rain"||e==="storm",P=e==="snow",A=P||o==="winter"&&!p,w=e==="storm"?1:e==="rain"?.78:0,I=P?.9:A?.62:0;if(p){const T=e==="storm"?.52:.42;n=n*(1-T)+.34*T,u=u*(1-T)+.44*T,t=t*(1-T)+.56*T,h=h*(1-T)+.54*T,r=r*(1-T)+.64*T,g=g*(1-T)+.74*T,d=d*(1-T)+.52*T,f=f*(1-T)+.59*T,v=v*(1-T)+.68*T,m*=e==="storm"?.34:.44}else A?(n=n*.86+.42*.14,u=u*.86+.7*.14,t=t*.86+.96*.14,h=h*.82+.82*.18,r=r*.82+.92*.18,g=g*.82+1*.18,m*=.94):(e==="cloudy"||e==="fog")&&(m*=.68);return s.skyZenith[0]=n,s.skyZenith[1]=u,s.skyZenith[2]=t,s.skyHorizon[0]=h,s.skyHorizon[1]=r,s.skyHorizon[2]=g,s.cloudReflect[0]=d,s.cloudReflect[1]=f,s.cloudReflect[2]=v,s.sunDir[0]=c,s.sunDir[1]=x,s.sunDir[2]=b,s.rainAmount=w,s.frostSheen=I,s.glintStrength=a?m*.75:m,s.motionScale=a?0:1,s}const Nt=`#version 300 es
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
  vec2 offset = vec2(aCorner.x * ${ie*.5*1.045}, aCorner.y * ${re*.5*1.045});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vWaterMeta = iWaterMeta;
  vScreenUv = clamp(sp / max(uViewport, vec2(1.0)), vec2(0.0), vec2(1.0));
}
`,Ht=`#version 300 es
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
`,Gt=`#version 300 es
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
`,qt=`#version 300 es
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
`,Qt=`#version 300 es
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
`,jt=`#version 300 es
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
`,Zt=`#version 300 es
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
`;class lo{constructor(e,o){l(this,"canvas");l(this,"gpuDevice");l(this,"gl");l(this,"sprites");l(this,"snapshot",new Ne);l(this,"spineAdapter");l(this,"materialMaps",new pt);l(this,"gpuCompressedSupport");l(this,"ktx2ActiveFamily",null);l(this,"spriteAtlasRects",new Map);l(this,"rangeSlices",[]);l(this,"bakeNormalProg");l(this,"skyProg");l(this,"terrainProg");l(this,"waterProg");l(this,"grassProg");l(this,"shadowProg");l(this,"sceneProg");l(this,"particleProg");l(this,"bloomExtractProg");l(this,"bloomBlurProg");l(this,"compositeProg");l(this,"emptyVao");l(this,"diamondBuf");l(this,"uprightBuf");l(this,"centeredBuf");l(this,"terrainVao");l(this,"terrainInstanceBuf");l(this,"waterVao");l(this,"waterInstanceBuf");l(this,"grassVao");l(this,"grassInstanceBuf");l(this,"sceneVao");l(this,"sceneInstanceBuf");l(this,"particleVao");l(this,"particleInstanceBuf");l(this,"albedoArrayTex");l(this,"normalEmissiveArrayTex");l(this,"bakeFbo");l(this,"uvTableTex");l(this,"particleAtlasTex",null);l(this,"particleAtlasImg",null);l(this,"particleAtlasReady",!1);l(this,"uvTableData",new Float32Array(te*2*4));l(this,"uvTableDirty",!1);l(this,"albedoMipDirty",!1);l(this,"hasGeneratedInitialMipmaps",!1);l(this,"framesSinceLastMipGen",0);l(this,"uploadsThisFrame",0);l(this,"frameUploadBudget",Number.POSITIVE_INFINITY);l(this,"initialPackDone",!1);l(this,"spriteHandles",new Map);l(this,"overflowedSpriteKeys",new Set);l(this,"dynamicShelfExhausted",!1);l(this,"shelf",{layer:0,curX:W,curY:W,rowH:0});l(this,"uploadScratchCanvas");l(this,"uploadScratchCtx");l(this,"unlockedZonesScratch",new Set);l(this,"atlasBudget");l(this,"nextSpriteId",0);l(this,"contextRestoreCount",0);l(this,"observedCssW",0);l(this,"observedCssH",0);l(this,"resizeObserver",null);l(this,"useHalfFloatFbo");l(this,"fboW",0);l(this,"fboH",0);l(this,"sceneFbo",null);l(this,"sceneColorTex",null);l(this,"bloomFboA",null);l(this,"bloomTexA",null);l(this,"bloomFboB",null);l(this,"bloomTexB",null);l(this,"uploadedStaticGen",-1);l(this,"uniformLocs",new WeakMap);l(this,"lightPosUniform",new Float32Array(64));l(this,"lightColUniform",new Float32Array(64));l(this,"sunShadowScratch",tt());l(this,"waterReflScratch",Me());l(this,"shadowTintUniform",new Float32Array(3));l(this,"fordPoseScratch",ot());l(this,"owlPoseScratch",at());l(this,"cachedReducedMotion",null);l(this,"reducedMotionMq",null);l(this,"handleReducedMotionChange",e=>{this.cachedReducedMotion=e.matches});l(this,"fpsAccumMs",0);l(this,"fpsFrames",0);l(this,"currentFps",60);l(this,"lastFrameTs",0);l(this,"atlasLoadEpoch",0);l(this,"bakedAtlasLoading",!1);l(this,"destroyed",!1);l(this,"requestedAuthoredMaterials",new Set);l(this,"stats",{backend:"webgl2",fps:60,cpuCollectMs:0,drawCalls:0,terrainTiles:0,waterTiles:0,grassInstances:0,sortedSprites:0,particleInstances:0,activeLights:0,atlasLayers:1,atlasSpritesPacked:0,vramEstimateMb:0});this.canvas=e,this.sprites=o,this.gpuDevice=new ht({canvas:e,preserveDrawingBuffer:!1,onContextRestored:()=>{this.handleContextRestored()}});const a=this.gpuDevice.gl;this.gl=a;const s=He();if(this.atlasBudget=Ft(s,this.gpuDevice.supportsHalfFloatHdr),this.useHalfFloatFbo=this.atlasBudget.useHalfFloatFbo,this.gpuCompressedSupport=bt(a),this.spineAdapter=new Pt(a),this.materialMaps.setCacheLimits(s?{maxCachedEntries:28,maxConcurrentLoads:3}:{maxCachedEntries:64,maxConcurrentLoads:6}),this.materialMaps.onMaterialReady=n=>{this.uploadAuthoredMaterialForKey(n)},this.materialMaps.preloadManifest(),this.sprites.isToonEnabled()?this.sprites.loadDeferredWorldSprites():this.tryPreloadKtx2AtlasBundle(),this.preloadParticleAtlas(),this.uploadScratchCanvas=document.createElement("canvas"),this.uploadScratchCanvas.width=256,this.uploadScratchCanvas.height=256,this.uploadScratchCtx=this.uploadScratchCanvas.getContext("2d"),typeof ResizeObserver<"u"&&typeof Element<"u"){const n=e.parentElement??e;n instanceof Element&&(this.resizeObserver=new ResizeObserver(u=>{for(const t of u){const h=t.contentRect;h.width>0&&h.height>0&&(this.observedCssW=h.width,this.observedCssH=h.height)}}),this.resizeObserver.observe(n))}this.initGpuResources()}isReducedMotion(){if(this.cachedReducedMotion===null){const e=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):void 0;this.cachedReducedMotion=!!e?.matches,e&&!this.reducedMotionMq&&(this.reducedMotionMq=e,e.addEventListener?.("change",this.handleReducedMotionChange))}return this.cachedReducedMotion}getAtlasBudget(){return this.atlasBudget}getContextRestoreCount(){return this.contextRestoreCount}handleContextRestored(){this.contextRestoreCount+=1,this.atlasLoadEpoch+=1,this.bakedAtlasLoading=!1,this.uniformLocs=new WeakMap,this.fboW=0,this.fboH=0,this.sceneFbo=null,this.sceneColorTex=null,this.bloomFboA=null,this.bloomTexA=null,this.bloomFboB=null,this.bloomTexB=null,this.uploadedStaticGen=-1,this.particleAtlasTex=null,this.particleAtlasReady=!1,this.ktx2ActiveFamily=null,this.invalidateSpriteAtlas();try{this.initGpuResources()}catch{return}this.particleAtlasImg&&this.uploadParticleAtlasTexture(this.particleAtlasImg),this.spineAdapter.rebuildGpuResources(),this.sprites.isToonEnabled()?this.sprites.loadDeferredWorldSprites():this.tryPreloadKtx2AtlasBundle()}initGpuResources(){const e=this.gl;this.bakeNormalProg=Y(e,se,Bt),this.skyProg=Y(e,se,kt),this.terrainProg=Y(e,Wt,It),this.waterProg=Y(e,Nt,Ht),this.grassProg=Y(e,Gt,Xt),this.shadowProg=Y(e,Ot,zt),this.sceneProg=Y(e,Yt,Kt),this.particleProg=Y(e,qt,Qt),this.bloomExtractProg=Y(e,se,jt),this.bloomBlurProg=Y(e,se,$t),this.compositeProg=Y(e,se,Zt),this.emptyVao=e.createVertexArray();const o=new Float32Array([-1,0,0,-1,0,1,1,0]),a=e.createBuffer();this.diamondBuf=a,e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,o,e.STATIC_DRAW),this.terrainVao=e.createVertexArray(),this.terrainInstanceBuf=e.createBuffer(),e.bindVertexArray(this.terrainVao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.terrainInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,ce*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,ce*4,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,ce*4,20),e.vertexAttribDivisor(3,1),this.waterVao=e.createVertexArray(),this.waterInstanceBuf=e.createBuffer(),e.bindVertexArray(this.waterVao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.waterInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,de*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,de*4,8),e.vertexAttribDivisor(2,1);const s=new Float32Array([-.5,0,.5,0,-.5,1,.5,1]),n=e.createBuffer();this.uprightBuf=n,e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),this.grassVao=e.createVertexArray(),this.grassInstanceBuf=e.createBuffer(),e.bindVertexArray(this.grassVao),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.grassInstanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,fe*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,fe*4,8),e.vertexAttribDivisor(2,1),this.sceneVao=e.createVertexArray(),this.sceneInstanceBuf=e.createBuffer(),e.bindVertexArray(this.sceneVao),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.sceneInstanceBuf),e.bufferData(e.ARRAY_BUFFER,this.snapshot.sceneData.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,J*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,J*4,16),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,J*4,32),e.vertexAttribDivisor(3,1);const u=new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),t=e.createBuffer();this.centeredBuf=t,e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,u,e.STATIC_DRAW),this.particleVao=e.createVertexArray(),this.particleInstanceBuf=e.createBuffer(),e.bindVertexArray(this.particleVao),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.particleInstanceBuf),e.bufferData(e.ARRAY_BUFFER,this.snapshot.particleData.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,ee*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,ee*4,12),e.vertexAttribDivisor(2,1),e.bindVertexArray(null);const{atlasSize:h,normalAtlasSize:r,atlasLayers:g,albedoMipLevels:d}=this.atlasBudget;this.albedoArrayTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.albedoArrayTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,d,e.RGBA8,h,h,g),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.normalEmissiveArrayTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,r,r,g),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bakeFbo=e.createFramebuffer(),this.uvTableTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.uvTableTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,te,2,0,e.RGBA,e.FLOAT,this.uvTableData),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}uLoc(e,o){let a=this.uniformLocs.get(e);a||(a=new Map,this.uniformLocs.set(e,a));let s=a.get(o);return s===void 0&&(s=this.gl.getUniformLocation(e,o),a.set(o,s)),s}async tryPreloadKtx2AtlasBundle(){if(typeof fetch>"u"){this.sprites.loadDeferredWorldSprites();return}if(this.sprites.isToonEnabled()){this.sprites.loadDeferredWorldSprites();return}const e=this.atlasLoadEpoch,o=()=>this.destroyed||this.gpuDevice.contextLost||this.atlasLoadEpoch!==e;let a=!1;this.bakedAtlasLoading=!0;try{const s=typeof import.meta<"u"&&"/game/trang-trai-hang-soc/",n=s&&s!=="/"?s.endsWith("/")?s:`${s}/`:"/game/trang-trai-hang-soc/",u=xe(`${n}atlases/atlas-manifest.json`,Ge()),t=await fetch(u,{cache:"no-cache"});if(!t.ok||o())return;const h=await t.json();if(o()||h.layers<=0||h.atlasSize!==C)return;const r=this.gl;let g=null,d=!1;const f=this.gpuCompressedSupport.preferredFamily!=="rgba8-fallback"?At(h,this.gpuCompressedSupport):null;if(f){const c=await Promise.all(f.urls.slice(0,h.layers).map(async x=>{const b=await fetch(xe(`${n}atlases/${x}`,h.buildHash),{cache:"default"});return b.ok?b.arrayBuffer():null}));if(o())return;if(!c.some(x=>!x)){const x=Math.max(1,Math.min(h.ktx2MipLevels??_e,12)),b=r.createTexture();if(b){r.bindTexture(r.TEXTURE_2D_ARRAY,b),r.texStorage3D(r.TEXTURE_2D_ARRAY,x,f.internalFormat,h.atlasSize,h.atlasSize,h.layers),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let m=!0;for(let p=0;p<h.layers;p++)if(!wt(r,b,p,f.internalFormat,c[p])){m=!1;break}m?(r.deleteTexture(this.albedoArrayTex),this.albedoArrayTex=b,this.ktx2ActiveFamily=f.family,g=h.entries,d=!0):r.deleteTexture(b)}}}if(!g&&Array.isArray(h.pages)&&h.pages.length>0){if(h.layers>this.atlasBudget.atlasLayers)return;const c=await Xe({manifest:h,baseUrl:n});if(!c)return;if(o()){c.dispose();return}const{uploadedLayers:x,entries:b}=Oe(r,this.albedoArrayTex,c,this.atlasBudget.atlasLayers);if(c.dispose(),x<=0||b.length===0)return;if(x>=this.atlasBudget.atlasLayers){const m=x-1;let p=W;for(const A of b)if(A.layer===m){const w=A.y+A.h;w>p&&(p=w)}const P=p+W;P+128<C?(this.dynamicShelfExhausted=!1,this.shelf.layer=m,this.shelf.curX=W,this.shelf.curY=P,this.shelf.rowH=0):(this.dynamicShelfExhausted=!0,this.shelf.layer=this.atlasBudget.atlasLayers-1,this.shelf.curX=C,this.shelf.curY=C,this.shelf.rowH=0)}else this.dynamicShelfExhausted=!1,this.shelf.layer=x,this.shelf.curX=W,this.shelf.curY=W,this.shelf.rowH=0;g=b}if(!g||g.length===0)return;this.spriteHandles.clear(),this.spriteAtlasRects.clear(),this.overflowedSpriteKeys.clear(),this.requestedAuthoredMaterials.clear(),this.uvTableData.fill(0),this.nextSpriteId=0;for(const c of g){if(this.nextSpriteId>=te)break;const x=this.nextSpriteId++,b=x*4;this.uvTableData[b]=(c.x+.5)/C,this.uvTableData[b+1]=(c.y+.5)/C,this.uvTableData[b+2]=(c.x+c.w-.5)/C,this.uvTableData[b+3]=(c.y+c.h-.5)/C;const m=(te+x)*4;this.uvTableData[m]=c.layer,this.uvTableData[m+1]=c.origW/Math.max(1,c.origH),this.uvTableData[m+2]=Re(c.key)?1:0,this.uvTableData[m+3]=Ce(c.key)?1:0,this.spriteAtlasRects.set(c.key,{x:c.x,y:c.y,pw:c.w,ph:c.h,layer:c.layer}),this.spriteHandles.set(c.key,{id:x,width:c.origW,height:c.origH})}this.uvTableDirty=!0,this.albedoMipDirty=!d,d&&(this.hasGeneratedInitialMipmaps=!0);const v=this.atlasBudget.normalAtlasSize;r.bindFramebuffer(r.FRAMEBUFFER,this.bakeFbo),r.enable(r.SCISSOR_TEST),r.disable(r.BLEND),r.useProgram(this.bakeNormalProg),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D_ARRAY,this.albedoArrayTex),d||r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR),r.uniform1i(this.uLoc(this.bakeNormalProg,"uAlbedo"),0),r.uniform2f(this.uLoc(this.bakeNormalProg,"uTexel"),1/C,1/C),r.viewport(0,0,v,v),r.bindVertexArray(this.emptyVao);try{for(const c of g){if(c.layer>=this.atlasBudget.atlasLayers)continue;const x=ve(c.key),b=pe(c.key,x),m=Math.max(0,Math.floor(c.x*.5)-1),p=Math.max(0,Math.floor(c.y*.5)-1),P=Math.min(v-m,Math.ceil(c.w*.5)+2),A=Math.min(v-p,Math.ceil(c.h*.5)+2);r.framebufferTextureLayer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,this.normalEmissiveArrayTex,0,c.layer),r.scissor(m,p,P,A),r.uniform1f(this.uLoc(this.bakeNormalProg,"uLayer"),c.layer),r.uniform1i(this.uLoc(this.bakeNormalProg,"uLightingProfile"),x),r.uniform1f(this.uLoc(this.bakeNormalProg,"uBaseSpecular"),b),r.uniform4f(this.uLoc(this.bakeNormalProg,"uSpriteBounds"),c.x/C,c.y/C,c.w/C,c.h/C),r.drawArrays(r.TRIANGLES,0,3)}}finally{d||r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.disable(r.SCISSOR_TEST),r.bindFramebuffer(r.FRAMEBUFFER,null)}a=!0}catch{}finally{this.atlasLoadEpoch===e&&(this.bakedAtlasLoading=!1),!a&&!o()&&this.sprites.loadDeferredWorldSprites()}}preloadParticleAtlas(){if(typeof Image>"u")return;const e=typeof import.meta<"u"&&"/game/trang-trai-hang-soc/",o=e&&e!=="/"?e.endsWith("/")?e:`${e}/`:"/game/trang-trai-hang-soc/",a=new Image;a.decoding="async",a.onload=()=>{a.naturalWidth>0&&(this.particleAtlasImg=a,this.uploadParticleAtlasTexture(a))},a.src=`${o}paintings/fx_particle_atlas.webp`}uploadParticleAtlasTexture(e){const o=this.gl;this.particleAtlasTex&&o.deleteTexture(this.particleAtlasTex);const a=o.createTexture();a&&(o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,a),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.activeTexture(o.TEXTURE0),this.particleAtlasTex=a,this.particleAtlasReady=!0)}getActiveCompressedTextureFamily(){return this.ktx2ActiveFamily??"rgba8-fallback"}invalidateSpriteAtlas(){this.atlasLoadEpoch+=1,this.bakedAtlasLoading=!1,this.spriteHandles.clear(),this.spriteAtlasRects.clear(),this.overflowedSpriteKeys.clear(),this.requestedAuthoredMaterials.clear(),this.dynamicShelfExhausted=!1,this.shelf.layer=0,this.shelf.curX=W,this.shelf.curY=W,this.shelf.rowH=0,this.nextSpriteId=0,this.uvTableData.fill(0),this.uvTableDirty=!0,this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!1,this.framesSinceLastMipGen=0,this.initialPackDone=!1}resolve(e){const o=this.spriteHandles.get(e);if(o)return!this.requestedAuthoredMaterials.has(e)&&this.materialMaps.hasAuthoredEntry(e)&&(this.requestedAuthoredMaterials.add(e),this.uploadAuthoredMaterialForKey(e)||this.materialMaps.requestLoad(e)),o;if(this.bakedAtlasLoading&&this.sprites.isKeyInBakedAtlas(e)||this.overflowedSpriteKeys.has(e))return;if(this.nextSpriteId>=te){this.overflowedSpriteKeys.add(e);return}if(this.uploadsThisFrame>=this.frameUploadBudget)return;if(e.startsWith("conn:")){const s=e.split(":"),n=s[1],u=Number(s[2]??0);if(n&&Number.isFinite(u)&&u>0){const t=this.sprites.getConnectedFarmlandSprite(n,u,372);if(t)return this.packSpriteIntoArray(e,t)}return}const a=this.sprites.get(e);if(a)return this.packSpriteIntoArray(e,a)}packSpriteIntoArray(e,o){if(this.ktx2ActiveFamily!==null)return;if(this.dynamicShelfExhausted){this.overflowedSpriteKeys.add(e);return}const a=o.width,s=o.height;if(!a||!s)return;const n=Dt(e,this.atlasBudget.spriteMaxDim),u=Math.min(1,n/Math.max(a,s)),t=Math.max(4,Math.round(a*u)),h=Math.max(4,Math.round(s*u));if(this.shelf.curX+t+W>C&&(this.shelf.curX=W,this.shelf.curY+=this.shelf.rowH+W,this.shelf.rowH=0),this.shelf.curY+h+W>C){if(this.shelf.layer+1>=this.atlasBudget.atlasLayers){this.overflowedSpriteKeys.add(e);return}this.shelf.layer+=1,this.shelf.curX=W,this.shelf.curY=W,this.shelf.rowH=0}const r=this.shelf.curX,g=this.shelf.curY,d=this.shelf.layer;this.shelf.curX+=t+W,this.shelf.rowH=Math.max(this.shelf.rowH,h);const f=this.gl;let v=o;u<1&&(this.uploadScratchCanvas.width!==t||this.uploadScratchCanvas.height!==h?(this.uploadScratchCanvas.width=t,this.uploadScratchCanvas.height=h):this.uploadScratchCtx.clearRect(0,0,t,h),this.uploadScratchCtx.imageSmoothingEnabled=!0,this.uploadScratchCtx.imageSmoothingQuality="high",this.uploadScratchCtx.drawImage(o,0,0,t,h),v=this.uploadScratchCanvas),f.bindTexture(f.TEXTURE_2D_ARRAY,this.albedoArrayTex),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),f.texSubImage3D(f.TEXTURE_2D_ARRAY,0,r,g,d,t,h,1,f.RGBA,f.UNSIGNED_BYTE,v),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),this.albedoMipDirty=!0,this.uploadsThisFrame+=1;const c=this.atlasBudget.normalAtlasSize,x=ve(e),b=pe(e,x);if(this.spriteAtlasRects.set(e,{x:r,y:g,pw:t,ph:h,layer:d}),!this.uploadAuthoredMaterialForKey(e)){this.materialMaps.requestLoad(e);const I=Math.max(0,Math.floor(r*.5)-1),T=Math.max(0,Math.floor(g*.5)-1),U=Math.min(c-I,Math.ceil(t*.5)+2),L=Math.min(c-T,Math.ceil(h*.5)+2);f.bindFramebuffer(f.FRAMEBUFFER,this.bakeFbo),f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,this.normalEmissiveArrayTex,0,d),f.enable(f.SCISSOR_TEST),f.scissor(I,T,U,L),f.disable(f.BLEND),f.useProgram(this.bakeNormalProg),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D_ARRAY,this.albedoArrayTex),f.texParameteri(f.TEXTURE_2D_ARRAY,f.TEXTURE_MIN_FILTER,f.LINEAR),f.uniform1i(this.uLoc(this.bakeNormalProg,"uAlbedo"),0),f.uniform1f(this.uLoc(this.bakeNormalProg,"uLayer"),d),f.uniform2f(this.uLoc(this.bakeNormalProg,"uTexel"),1/C,1/C),f.uniform1i(this.uLoc(this.bakeNormalProg,"uLightingProfile"),x),f.uniform1f(this.uLoc(this.bakeNormalProg,"uBaseSpecular"),b),f.uniform4f(this.uLoc(this.bakeNormalProg,"uSpriteBounds"),r/C,g/C,t/C,h/C),f.viewport(0,0,c,c),f.bindVertexArray(this.emptyVao),f.drawArrays(f.TRIANGLES,0,3),f.texParameteri(f.TEXTURE_2D_ARRAY,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.disable(f.SCISSOR_TEST),f.bindFramebuffer(f.FRAMEBUFFER,null)}const p=this.nextSpriteId++,P=p*4;this.uvTableData[P]=(r+.5)/C,this.uvTableData[P+1]=(g+.5)/C,this.uvTableData[P+2]=(r+t-.5)/C,this.uvTableData[P+3]=(g+h-.5)/C;const A=(te+p)*4;this.uvTableData[A]=d,this.uvTableData[A+1]=a/s,this.uvTableData[A+2]=Re(e)?1:0,this.uvTableData[A+3]=Ce(e)?1:0,this.uvTableDirty=!0;const w={id:p,width:a,height:s};return this.spriteHandles.set(e,w),w}uploadAuthoredMaterialForKey(e){const o=this.materialMaps.getLoaded(e),a=this.spriteAtlasRects.get(e);if(!o||!a||!o.normalImg&&!o.maskImg)return!1;const s=this.atlasBudget.normalAtlasSize,n=Math.max(0,Math.floor(a.x*.5)),u=Math.max(0,Math.floor(a.y*.5)),t=Math.max(2,Math.min(s-n,Math.ceil(a.pw*.5))),h=Math.max(2,Math.min(s-u,Math.ceil(a.ph*.5))),r=g=>g?(this.uploadScratchCanvas.width!==t||this.uploadScratchCanvas.height!==h?(this.uploadScratchCanvas.width=t,this.uploadScratchCanvas.height=h):this.uploadScratchCtx.clearRect(0,0,t,h),this.uploadScratchCtx.imageSmoothingEnabled=!0,this.uploadScratchCtx.imageSmoothingQuality="high",this.uploadScratchCtx.drawImage(g,0,0,t,h),this.uploadScratchCtx.getImageData(0,0,t,h).data):null;try{const g=r(o.normalImg),d=r(o.maskImg),f=pe(e,ve(e)),v=ft(g,d,t,h,f),c=this.gl;return c.bindTexture(c.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),c.texSubImage3D(c.TEXTURE_2D_ARRAY,0,n,u,a.layer,t,h,1,c.RGBA,c.UNSIGNED_BYTE,v),!0}catch{return!1}}ensureRenderTargets(e,o){if(this.fboW===e&&this.fboH===o&&this.sceneFbo)return;const a=this.gl;this.fboW=e,this.fboH=o;const s=(d,f)=>{d&&a.deleteFramebuffer(d),f&&a.deleteTexture(f)};s(this.sceneFbo,this.sceneColorTex),s(this.bloomFboA,this.bloomTexA),s(this.bloomFboB,this.bloomTexB);const n=(d,f)=>{const v=a.createTexture();a.bindTexture(a.TEXTURE_2D,v),this.useHalfFloatFbo?a.texImage2D(a.TEXTURE_2D,0,a.RGBA16F,d,f,0,a.RGBA,a.HALF_FLOAT,null):a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,d,f,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const c=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,c),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,v,0),{fbo:c,tex:v}},u=Math.max(2,e>>1),t=Math.max(2,o>>1),h=n(e,o);this.sceneFbo=h.fbo,this.sceneColorTex=h.tex;const r=n(u,t);this.bloomFboA=r.fbo,this.bloomTexA=r.tex;const g=n(u,t);this.bloomFboB=g.fbo,this.bloomTexB=g.tex,a.bindFramebuffer(a.FRAMEBUFFER,null)}drawInstancedSceneRange(e,o){if(o<=0)return;const a=this.gl,s=e*J*4;a.bindBuffer(a.ARRAY_BUFFER,this.sceneInstanceBuf),a.vertexAttribPointer(1,4,a.FLOAT,!1,J*4,s),a.vertexAttribPointer(2,4,a.FLOAT,!1,J*4,s+16),a.vertexAttribPointer(3,4,a.FLOAT,!1,J*4,s+32),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,o)}syncInteractiveHotspots(e,o,a,s,n,u,t){t.length=0;const h=o.viewRot??0,r=Math.max(.25,o.zoom),g=e.getActiveFestival(),d=this.unlockedZonesScratch;d.clear();for(let v=0;v<e.state.unlockedZones.length;v++)d.add(e.state.unlockedZones[v]);if(!e.state.sandboxMode&&!e.isVisitingNeighbor)for(const v of ke){if(d.has(v.id))continue;const c=(v.x1+v.x2+1)*.5,x=(v.y1+v.y2+1)*.5,b=Ze(c,x,o,a,s,14);if(b.sx>=-140&&b.sx<=a+140&&b.sy>=-100&&b.sy<=s+100){const m=Math.max(186,Math.ceil((v.name.length+3)*7.5)+28),p=je(b.sx,b.sy,m,56,a,s);t.push({kind:"zone_plaque",id:v.id,sx:p.sx,sy:p.sy,radius:Math.max(36,56*Math.min(1,r+.15))})}}const f=e.isVisitingNeighbor?[]:e.ensureNeighborSocial().homeLanternMarks;for(const v of e.state.buildings){const c=Ee(v.itemId);if(!c)continue;const{bw:x,bh:b}=e.getBuildingFootprint(c,v.rotation),{rx0:m,ry0:p,rbw:P,rbh:A}=Je(v.gx,v.gy,x,b,h),w=e.grid[v.gy]?.[v.gx]?.elevation??0,I=(m-p+(P-A)*.5)*(ie*.5),T=(m+P+p+A)*(re*.5)-w*Ae,U=a*.5+(I-o.x)*r,L=s*.5+(T-o.y)*r;if(U<-220||U>a+220||L<-60||L>s+280)continue;const q=(x+b)*(ie*.5)*r,Z=n<v.constructEndsAt?1.04:ze(c),M=n<v.constructEndsAt?"prop_construction_site":c.isFarmlandPlot?Ye(c.spriteKey).tilled:Ke(c.id,c.spriteKey),O=M?this.spriteHandles.get(M):void 0,F=!O&&M&&!(this.bakedAtlasLoading&&this.sprites.isKeyInBakedAtlas(M))?this.sprites.get(M):void 0,Q=O&&O.width>0&&O.height>0?O.height/O.width:F&&F.width>0&&F.height>0?F.height/F.width:null,H=Math.max(28,q*Z),B=!!(c.connectableGroup||c.isFarmlandPlot),z=Q!==null?H*Q:Math.max(26,(B?.55:1.05)*q),j=L-z*.45,$=et(v.rotation,h,c.width!==c.height,B);if(t.push({kind:"building",id:v.uid,sx:U,sy:j,radius:Math.max(26,Math.max(H,z)*.52),spriteKey:M,flipX:$,boxLeft:U-H*.5,boxTop:L-z+4*r,boxW:H,boxH:z}),e.isVisitingNeighbor){e.getVisitedBuildingHelpStatus(v).canHelp&&t.push({kind:"neighbor_help",id:v.uid,sx:U,sy:L-z*.85,radius:Math.max(22,28*r)});continue}const oe=qe(v,c,n,g,u===v.uid);oe?.interactiveHotspotKind&&t.push({kind:oe.interactiveHotspotKind,id:v.uid,sx:U,sy:L-z*.82,radius:Math.max(22,28*r)}),((v.readyBubbles??0)>0||(v.readyFarmGoods?.length??0)>0)&&t.push({kind:"bubble",id:v.uid,sx:U,sy:L-z*.88,radius:Math.max(24,30*r)});const le=f.find(ne=>ne.buildingUid===v.uid);le&&t.push({kind:"home_lantern",id:le.id,sx:U,sy:L-z*.92,radius:Math.max(22,28*r)})}for(const v of e.villagers){const c=ae(v.gx,v.gy,h),x=Math.max(0,Math.min(be-1,Math.floor(v.gx))),b=Math.max(0,Math.min(be-1,Math.floor(v.gy))),m=e.grid[b]?.[x]?.elevation??0,p=a*.5+(c.wx-o.x)*r,P=s*.5+(c.wy-m*Ae-24-o.y)*r;p>=-60&&p<=a+60&&P>=-60&&P<=s+60&&t.push({kind:"villager",id:v.id,sx:p,sy:P,radius:Math.max(20,26*r)})}for(const v of e.escapedCreatures){const c=ae(v.gx,v.gy,h),x=a*.5+(c.wx-o.x)*r,b=s*.5+(c.wy-18-o.y)*r;t.push({kind:"escaped",id:v.id,sx:x,sy:b,radius:Math.max(22,28*r)})}}renderFrame(e,o,a,s,n,u){if(this.gpuDevice.contextLost)return;const t=this.gl,h=ct[a.qualityTier];let r=this.observedCssW,g=this.observedCssH;(r<=0||g<=0)&&(r=Math.max(1,this.canvas.parentElement?.clientWidth||window.innerWidth),g=Math.max(1,this.canvas.parentElement?.clientHeight||window.innerHeight),this.observedCssW=r,this.observedCssH=g);const d=u?.adaptiveDprCap?Math.min(h.dprCap,u.adaptiveDprCap):h.dprCap,f=Math.min(d,window.devicePixelRatio||1),v=Math.max(2,Math.round(r*f)),c=Math.max(2,Math.round(g*f));if((this.canvas.width!==v||this.canvas.height!==c)&&(this.canvas.width=v,this.canvas.height=c),this.lastFrameTs>0){const S=n-this.lastFrameTs;S>0&&S<250&&(this.fpsAccumMs+=S,this.fpsFrames+=1,this.fpsAccumMs>=350&&(this.currentFps=Math.round(this.fpsFrames*1e3/this.fpsAccumMs),this.fpsAccumMs=0,this.fpsFrames=0))}this.lastFrameTs=n;const x=performance.now();this.uploadsThisFrame=0,this.frameUploadBudget=this.initialPackDone?Mt:Number.POSITIVE_INFINITY,this.snapshot.collect(e,o,r,g,n,this,h.maxGrassInstances,h.maxPointLights,s,a.lumosWandEnabled,u),this.frameUploadBudget=Number.POSITIVE_INFINITY,!this.initialPackDone&&this.nextSpriteId>0&&(this.initialPackDone=!0),u?.hotspotsOut&&this.syncInteractiveHotspots(e,o,r,g,n,u.selectedBuildingUid??null,u.hotspotsOut);const b=performance.now()-x;if(this.albedoMipDirty){this.framesSinceLastMipGen+=1;const S=!this.hasGeneratedInitialMipmaps||this.uploadsThisFrame===0||this.framesSinceLastMipGen>=Ut;t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),S?(t.generateMipmap(t.TEXTURE_2D_ARRAY),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),this.albedoMipDirty=!1,this.hasGeneratedInitialMipmaps=!0,this.framesSinceLastMipGen=0):t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR)}this.uvTableDirty&&(t.bindTexture(t.TEXTURE_2D,this.uvTableTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,te,2,t.RGBA,t.FLOAT,this.uvTableData),this.uvTableDirty=!1),this.uploadedStaticGen!==this.snapshot.staticDirtyGeneration&&(this.uploadedStaticGen=this.snapshot.staticDirtyGeneration,t.bindBuffer(t.ARRAY_BUFFER,this.terrainInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.terrainData.subarray(0,this.snapshot.terrainCount*ce),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.waterInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.waterData.subarray(0,this.snapshot.waterCount*de),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.grassInstanceBuf),t.bufferData(t.ARRAY_BUFFER,this.snapshot.grassData.subarray(0,this.snapshot.grassCount*fe),t.STATIC_DRAW)),this.snapshot.sceneCount>0&&(t.bindBuffer(t.ARRAY_BUFFER,this.sceneInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.sceneData.subarray(0,this.snapshot.sceneCount*J))),this.snapshot.particleCount>0&&(t.bindBuffer(t.ARRAY_BUFFER,this.particleInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.particleData.subarray(0,this.snapshot.particleCount*ee)));let m=this.snapshot.lightCount;for(let S=0;S<m;S++){const y=S*$e,V=S*4;this.lightPosUniform[V]=this.snapshot.lightData[y],this.lightPosUniform[V+1]=this.snapshot.lightData[y+1],this.lightPosUniform[V+2]=this.snapshot.lightData[y+2],this.lightPosUniform[V+3]=this.snapshot.lightData[y+3],this.lightColUniform[V]=this.snapshot.lightData[y+4],this.lightColUniform[V+1]=this.snapshot.lightData[y+5],this.lightColUniform[V+2]=this.snapshot.lightData[y+6],this.lightColUniform[V+3]=this.snapshot.lightData[y+7]}const p=this.isReducedMotion(),P=it.getActiveEffects();let A=this.snapshot.particleCount;if(P.length>0){const S=o.viewRot??0,y=this.snapshot.particleData;for(let V=0;V<P.length;V++){const _=P[V];if(_.kind==="ford_anglia_flyover"){const D=we(_,this.fordPoseScratch,p?.05:void 0),k=ae(D.gx,D.gy,S);if(m<16&&D.alpha>.05){const R=m*4;this.lightPosUniform[R]=k.wx,this.lightPosUniform[R+1]=k.wy,this.lightPosUniform[R+2]=D.altPx*.65,this.lightPosUniform[R+3]=225,this.lightColUniform[R]=.42,this.lightColUniform[R+1]=.96,this.lightColUniform[R+2]=.88,this.lightColUniform[R+3]=1.25*D.alpha,m++}if(!p)for(let R=1;R<=8&&A<me;R++){const E=D.progress-R*.016;if(E<=.01)continue;const K=we(_,this.fordPoseScratch,E),G=ae(K.gx,K.gy,S),X=A*ee,N=1-R/9;y[X]=G.wx+Math.sin(R*2.7+_.elapsedSec*8)*6,y[X+1]=G.wy-K.altPx+Math.cos(R*2.1+_.elapsedSec*7)*4,y[X+2]=4.5+N*4.5,R%2===0?(y[X+3]=6+.35*N,y[X+4]=1.65*N,y[X+5]=1.45*N):(y[X+3]=6+1.75*N,y[X+4]=1.4*N,y[X+5]=.42*N),A++}}else if(_.kind==="owl_flock"){const D=Math.min(1,_.elapsedSec/Math.max(.001,_.durationSec)),k=Math.sin(D*Math.PI);if(!p&&k>.05)for(let R=0;R<st&&A<me;R++){const E=rt(_,R,this.owlPoseScratch,!1);if(E.alpha<=.05)continue;const K=ae(E.gx,E.gy,S),G=A*ee;y[G]=K.wx,y[G+1]=K.wy-E.altPx,y[G+2]=3.8+E.scale*2.2,y[G+3]=6+1.35*E.alpha,y[G+4]=1.25*E.alpha,y[G+5]=.92*E.alpha,A++}}else if(_.kind==="windmill_gust"||_.kind==="burrow_clock_chime"){const D=Math.min(1,_.elapsedSec/Math.max(.001,_.durationSec)),k=Math.sin(D*Math.PI),R=ae(_.originGx,_.originGy,S);if(m<16&&k>.05){const E=m*4;this.lightPosUniform[E]=R.wx,this.lightPosUniform[E+1]=R.wy,this.lightPosUniform[E+2]=52,this.lightPosUniform[E+3]=_.kind==="windmill_gust"?210:190,this.lightColUniform[E]=1,this.lightColUniform[E+1]=.84,this.lightColUniform[E+2]=.36,this.lightColUniform[E+3]=1.15*k,m++}if(!p&&k>.05){const E=_.kind==="windmill_gust"?10:8;for(let K=0;K<E&&A<me;K++){const G=K/E*Math.PI*2+_.seed+D*3.8,X=16+D*(_.kind==="windmill_gust"?76:48),N=A*ee;y[N]=R.wx+Math.cos(G)*X,y[N+1]=R.wy-(42+D*36)+Math.sin(G)*X*.45,y[N+2]=3.8+k*3.4,y[N+3]=6+1.85*k,y[N+4]=1.45*k,y[N+5]=.4*k,A++}}}}A>this.snapshot.particleCount&&(this.snapshot.particleCount=A,t.bindBuffer(t.ARRAY_BUFFER,this.particleInstanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.snapshot.particleData.subarray(0,A*ee)))}const w=this.snapshot.period,I=this.snapshot.weatherKind,T=I==="rain"||I==="storm",U=I==="snow",L=U||this.snapshot.seasonId==="winter"&&!T?1:0,q=w==="dawn"?0:w==="dusk"?2:w==="night"?3:1,Z=T?1:U||this.snapshot.seasonId==="winter"?2:0;let M=[1.03,1.03,1.01],O=[-.42,-.52,.74],F=[.22,.2,.14],Q=.2;w==="dawn"?(M=[1,.97,.92],O=[.68,-.38,.62],F=[.3,.24,.15],Q=.3):w==="dusk"?(M=[.92,.85,.89],O=[-.74,-.35,.57],F=[.4,.26,.16],Q=.68):w==="night"&&(M=L>.5?[.8,.87,.99]:[.74,.81,.95],O=[.35,-.55,.75],F=[.16,.22,.36],Q=.82),T&&(M=[M[0]*.92,M[1]*.94,M[2]*.97],F=[F[0]*.65,F[1]*.68,F[2]*.75],Q=Math.max(Q,.55));const H=n*.001;let B=0;const z=1/Math.max(.15,o.zoom),j=o.x-(u?.shakeX??0)*z,$=o.y-(u?.shakeY??0)*z,oe=this.useHalfFloatFbo&&h.bloomEnabled&&a.bloomIntensity>.02;oe?(this.ensureRenderTargets(v,c),t.bindFramebuffer(t.FRAMEBUFFER,this.sceneFbo)):t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,v,c),t.disable(t.BLEND),t.useProgram(this.skyProg),t.uniform1f(this.uLoc(this.skyProg,"uTime"),H),t.uniform1i(this.uLoc(this.skyProg,"uPeriod"),q),t.uniform1i(this.uLoc(this.skyProg,"uWeather"),Z),t.bindVertexArray(this.emptyVao),t.drawArrays(t.TRIANGLES,0,3),B++;const le=w==="night"||L>.5?0:T?.055:I==="cloudy"?.13:w==="day"?.11:.095;if(this.snapshot.terrainCount>0&&(t.useProgram(this.terrainProg),t.uniform3f(this.uLoc(this.terrainProg,"uCamera"),j,$,o.zoom),t.uniform2f(this.uLoc(this.terrainProg,"uViewport"),r,g),t.uniform1f(this.uLoc(this.terrainProg,"uTime"),H),t.uniform1f(this.uLoc(this.terrainProg,"uWinterSnow"),L),t.uniform1f(this.uLoc(this.terrainProg,"uRainWetness"),T?1:0),t.uniform1f(this.uLoc(this.terrainProg,"uCloudShadowStrength"),le),t.uniform3fv(this.uLoc(this.terrainProg,"uAmbientTint"),M),t.uniform1i(this.uLoc(this.terrainProg,"uLightCount"),m),m>0&&(t.uniform4fv(this.uLoc(this.terrainProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.terrainProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.terrainVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.terrainCount),B++),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),this.snapshot.waterCount>0){const S=Vt(w,I,this.snapshot.seasonId,p,this.waterReflScratch);t.useProgram(this.waterProg),t.uniform3f(this.uLoc(this.waterProg,"uCamera"),j,$,o.zoom),t.uniform2f(this.uLoc(this.waterProg,"uViewport"),r,g),t.uniform1f(this.uLoc(this.waterProg,"uTime"),p?0:H),t.uniform1f(this.uLoc(this.waterProg,"uWinterSnow"),L),t.uniform3fv(this.uLoc(this.waterProg,"uAmbientTint"),M),t.uniform3fv(this.uLoc(this.waterProg,"uSkyZenithColor"),S.skyZenith),t.uniform3fv(this.uLoc(this.waterProg,"uSkyReflectColor"),S.skyHorizon),t.uniform3fv(this.uLoc(this.waterProg,"uCloudReflectColor"),S.cloudReflect),t.uniform3fv(this.uLoc(this.waterProg,"uSunColor"),F),t.uniform3fv(this.uLoc(this.waterProg,"uWaterSunDir"),S.sunDir),t.uniform4f(this.uLoc(this.waterProg,"uWaterWeatherParams"),S.rainAmount,S.frostSheen,S.glintStrength,S.motionScale),t.uniform1i(this.uLoc(this.waterProg,"uInteractorCount"),this.snapshot.interactorCount),this.snapshot.interactorCount>0&&t.uniform4fv(this.uLoc(this.waterProg,"uInteractors"),this.snapshot.interactorData),t.uniform1i(this.uLoc(this.waterProg,"uLightCount"),m),m>0&&(t.uniform4fv(this.uLoc(this.waterProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.waterProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.waterVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.waterCount),B++}if(this.snapshot.grassCount>0&&(t.useProgram(this.grassProg),t.uniform3f(this.uLoc(this.grassProg,"uCamera"),j,$,o.zoom),t.uniform2f(this.uLoc(this.grassProg,"uViewport"),r,g),t.uniform1f(this.uLoc(this.grassProg,"uTime"),H),t.uniform1f(this.uLoc(this.grassProg,"uWindStrength"),a.windStrength),t.uniform1f(this.uLoc(this.grassProg,"uWinterSnow"),L),t.uniform3fv(this.uLoc(this.grassProg,"uAmbientTint"),M),t.uniform3fv(this.uLoc(this.grassProg,"uSunColor"),F),t.uniform1i(this.uLoc(this.grassProg,"uInteractorCount"),this.snapshot.interactorCount),this.snapshot.interactorCount>0&&t.uniform4fv(this.uLoc(this.grassProg,"uInteractors"),this.snapshot.interactorData),t.uniform1i(this.uLoc(this.grassProg,"uLightCount"),m),m>0&&(t.uniform4fv(this.uLoc(this.grassProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.grassProg,"uLightColInt"),this.lightColUniform)),t.bindVertexArray(this.grassVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.grassCount),B++),this.snapshot.sceneCount>0){t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,this.albedoArrayTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D_ARRAY,this.normalEmissiveArrayTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.uvTableTex),t.bindVertexArray(this.sceneVao);const S=lt(nt(e,n,p),this.sunShadowScratch),y=L*.45;this.shadowTintUniform[0]=S.tintR*(1-y)+.08*y,this.shadowTintUniform[1]=S.tintG*(1-y)+.14*y,this.shadowTintUniform[2]=S.tintB*(1-y)+.24*y;const V=Math.max(.18,Math.min(.46,S.alpha*1.48))*(L>.5?.78:1);t.useProgram(this.shadowProg),t.uniform3f(this.uLoc(this.shadowProg,"uCamera"),j,$,o.zoom),t.uniform2f(this.uLoc(this.shadowProg,"uViewport"),r,g),t.uniform1i(this.uLoc(this.shadowProg,"uAlbedo"),0),t.uniform1i(this.uLoc(this.shadowProg,"uUvTable"),2),t.uniform2f(this.uLoc(this.shadowProg,"uShadowSkew"),S.dx,S.dy),t.uniform1f(this.uLoc(this.shadowProg,"uShadowLengthScale"),S.lengthScale),t.uniform1f(this.uLoc(this.shadowProg,"uShadowAlphaScale"),V),t.uniform1f(this.uLoc(this.shadowProg,"uTime"),H),t.uniform1f(this.uLoc(this.shadowProg,"uWindStrength"),p?0:a.windStrength),t.uniform3fv(this.uLoc(this.shadowProg,"uShadowTint"),this.shadowTintUniform),this.drawInstancedSceneRange(0,this.snapshot.sceneCount),B++,t.useProgram(this.sceneProg),t.uniform3f(this.uLoc(this.sceneProg,"uCamera"),j,$,o.zoom),t.uniform2f(this.uLoc(this.sceneProg,"uViewport"),r,g),t.uniform1i(this.uLoc(this.sceneProg,"uAlbedo"),0),t.uniform1i(this.uLoc(this.sceneProg,"uNormalEmissive"),1),t.uniform1i(this.uLoc(this.sceneProg,"uUvTable"),2),t.uniform1f(this.uLoc(this.sceneProg,"uTime"),H),t.uniform1f(this.uLoc(this.sceneProg,"uWindStrength"),a.windStrength),t.uniform3fv(this.uLoc(this.sceneProg,"uAmbientTint"),M),t.uniform3fv(this.uLoc(this.sceneProg,"uSunDir"),O),t.uniform3fv(this.uLoc(this.sceneProg,"uSunColor"),F),t.uniform1f(this.uLoc(this.sceneProg,"uNormalStrength"),a.normalStrength),t.uniform1f(this.uLoc(this.sceneProg,"uWindowGlowStrength"),Q),t.uniform1f(this.uLoc(this.sceneProg,"uWinterSnow"),L),t.uniform1f(this.uLoc(this.sceneProg,"uRainWetness"),T?1:0),t.uniform1i(this.uLoc(this.sceneProg,"uLightCount"),m),m>0&&(t.uniform4fv(this.uLoc(this.sceneProg,"uLightPosRad"),this.lightPosUniform),t.uniform4fv(this.uLoc(this.sceneProg,"uLightColInt"),this.lightColUniform));const _=yt(this.snapshot.sceneCount,this.snapshot.skeletalSortedIndices,this.snapshot.skeletalCount,this.rangeSlices);let D=!0;for(let k=0;k<_;k++){const R=this.rangeSlices[k];if(R.kind==="instanced_range")D||(t.useProgram(this.sceneProg),t.bindVertexArray(this.sceneVao),D=!0),this.drawInstancedSceneRange(R.firstInstance,R.instanceCount),B++;else{const E=this.snapshot.skeletalPoses[R.skeletalSlotIndex];E&&(this.spineAdapter.renderArticulatedSlot(E,j,$,o.zoom,r,g,H,M,this.albedoArrayTex,this.uvTableTex),D=!1,B++)}}}if(this.snapshot.particleCount>0){const S=L>.5||U;t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(this.particleProg),t.uniform3f(this.uLoc(this.particleProg,"uCamera"),j,$,o.zoom),t.uniform2f(this.uLoc(this.particleProg,"uViewport"),r,g),t.uniform1f(this.uLoc(this.particleProg,"uIsSnow"),S?1:0),t.uniform1f(this.uLoc(this.particleProg,"uWinterSnow"),L),t.uniform1f(this.uLoc(this.particleProg,"uHasParticleAtlas"),this.particleAtlasReady&&this.particleAtlasTex?1:0),this.particleAtlasReady&&this.particleAtlasTex&&(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.particleAtlasTex),t.uniform1i(this.uLoc(this.particleProg,"uParticleAtlas"),4)),t.bindVertexArray(this.particleVao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,this.snapshot.particleCount),t.activeTexture(t.TEXTURE0),B++}if(oe&&this.sceneColorTex&&this.bloomFboA&&this.bloomFboB&&this.bloomTexA&&this.bloomTexB){t.disable(t.BLEND);const S=Math.max(2,v>>1),y=Math.max(2,c>>1);t.bindVertexArray(this.emptyVao),t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboA),t.viewport(0,0,S,y),t.useProgram(this.bloomExtractProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneColorTex),t.uniform1i(this.uLoc(this.bloomExtractProg,"uScene"),0),t.drawArrays(t.TRIANGLES,0,3),B++,t.useProgram(this.bloomBlurProg),t.uniform1i(this.uLoc(this.bloomBlurProg,"uTex"),0),t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboB),t.bindTexture(t.TEXTURE_2D,this.bloomTexA),t.uniform2f(this.uLoc(this.bloomBlurProg,"uOffset"),1.5/S,1.5/y),t.drawArrays(t.TRIANGLES,0,3),B++,t.bindFramebuffer(t.FRAMEBUFFER,this.bloomFboA),t.bindTexture(t.TEXTURE_2D,this.bloomTexB),t.uniform2f(this.uLoc(this.bloomBlurProg,"uOffset"),3.2/S,3.2/y),t.drawArrays(t.TRIANGLES,0,3),B++,t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,v,c),t.useProgram(this.compositeProg),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneColorTex),t.uniform1i(this.uLoc(this.compositeProg,"uScene"),0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.bloomTexA),t.uniform1i(this.uLoc(this.compositeProg,"uBloom"),1),t.uniform1f(this.uLoc(this.compositeProg,"uBloomIntensity"),a.bloomIntensity),t.drawArrays(t.TRIANGLES,0,3),B++}t.bindVertexArray(null);const ne=this.shelf.layer+1,Ue=this.useHalfFloatFbo?8:4,De=oe?v*c*1.5*Ue/(1024*1024):0;this.stats={backend:"webgl2",fps:this.currentFps,cpuCollectMs:Number(b.toFixed(2)),drawCalls:B,terrainTiles:this.snapshot.terrainCount,waterTiles:this.snapshot.waterCount,grassInstances:this.snapshot.grassCount,sortedSprites:this.snapshot.sceneCount,particleInstances:this.snapshot.particleCount,activeLights:m,atlasLayers:ne,atlasSpritesPacked:this.nextSpriteId,vramEstimateMb:Number((this.atlasBudget.allocatedAtlasVramMb+De).toFixed(1))}}destroy(){this.destroyed=!0,this.atlasLoadEpoch+=1,this.bakedAtlasLoading=!1,this.resizeObserver?.disconnect(),this.resizeObserver=null,this.reducedMotionMq?.removeEventListener?.("change",this.handleReducedMotionChange),this.reducedMotionMq=null,this.snapshot.destroy(),this.materialMaps.clearCache(),this.uploadScratchCanvas.width=1,this.uploadScratchCanvas.height=1;const e=this.gl;this.spineAdapter.destroy(),e.deleteProgram(this.bakeNormalProg),e.deleteProgram(this.skyProg),e.deleteProgram(this.terrainProg),e.deleteProgram(this.waterProg),e.deleteProgram(this.grassProg),e.deleteProgram(this.shadowProg),e.deleteProgram(this.sceneProg),e.deleteProgram(this.particleProg),e.deleteProgram(this.bloomExtractProg),e.deleteProgram(this.bloomBlurProg),e.deleteProgram(this.compositeProg),e.deleteVertexArray(this.emptyVao),e.deleteVertexArray(this.terrainVao),e.deleteVertexArray(this.waterVao),e.deleteVertexArray(this.grassVao),e.deleteVertexArray(this.sceneVao),e.deleteVertexArray(this.particleVao),e.deleteBuffer(this.diamondBuf),e.deleteBuffer(this.uprightBuf),e.deleteBuffer(this.centeredBuf),e.deleteBuffer(this.terrainInstanceBuf),e.deleteBuffer(this.waterInstanceBuf),e.deleteBuffer(this.grassInstanceBuf),e.deleteBuffer(this.sceneInstanceBuf),e.deleteBuffer(this.particleInstanceBuf),e.deleteTexture(this.albedoArrayTex),e.deleteTexture(this.normalEmissiveArrayTex),e.deleteTexture(this.uvTableTex),this.particleAtlasTex&&(e.deleteTexture(this.particleAtlasTex),this.particleAtlasTex=null),this.sceneColorTex&&e.deleteTexture(this.sceneColorTex),this.bloomTexA&&e.deleteTexture(this.bloomTexA),this.bloomTexB&&e.deleteTexture(this.bloomTexB),e.deleteFramebuffer(this.bakeFbo),this.sceneFbo&&e.deleteFramebuffer(this.sceneFbo),this.bloomFboA&&e.deleteFramebuffer(this.bloomFboA),this.bloomFboB&&e.deleteFramebuffer(this.bloomFboB),this.gpuDevice.destroy()}}export{te as MAX_PACKED_SPRITES,Ht as WATER_FS,lo as WebGL2WorldRenderer,Re as canSpriteReceiveWinterSnowCap,Vt as computeWaterReflectionUniforms,Ft as computeWebGL2AtlasBudget,Me as createWaterReflectionUniforms,Dt as resolveWebGL2SpriteMaxDim,Ce as shouldCleanseSpriteBakedHalo};
