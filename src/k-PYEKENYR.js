import{A as Pr,Bb as ur,Cb as Hh,Db as kh,Lb as Pn,Ma as eo,Nb as Ha,Qa as Bh,a as ot,ab as zh,b as pt,bb as to,bc as Gh,c as Ir,d as et,e as gt,f as ti,g as Ut,h as Cn,i as In,j as Lh,k as Zr,kc as io,l as za,lc as ro,ld as qh,m as Ks,mc as ao,n as Dh,o as Nh,oc as Vh,p as Uh,pc as Wh,q as Oh,t as Je,u as $s,w as Jr,wc as Xh,y as Qs,z as Fh}from"./k-TBADZHMU.js";var $p=0,jh=1,Qp=2;var cs=1,ef=2,Ka=3,tr=0,Jt=1,li=2,ya=0,en=1,Ma=2,Yh=3,Zh=4,Ll=5;var ga=100,tf=101,rf=102,af=103,nf=104,Rs=200,Cs=201,sf=202,of=203,cu=204,uu=205,lf=206,hf=207,cf=208,uf=209,df=210,pf=211,ff=212,mf=213,gf=214,ko=0,Go=1,Vo=2,an=3,Wo=4,Xo=5,qo=6,jo=7,Dl=0,vf=1,_f=2,Qi=0,du=1,pu=2,fu=3,mu=4,gu=5,vu=6,_u=7;var yu=300,Sa=301,nn=302,no=303,so=304,Br=1e3,$i=1001,Yo=1002,Xt=1003,yf=1004;var Ln=1005;var Rt=1006,oo=1007;var ci=1008;var gi=1009,xu=1010,Mu=1011,sn=1012,Nl=1013,zi=1014,Ci=1015,Hi=1016,Ul=1017,Ol=1018,ba=1020,Su=35902,bu=35899,Eu=1021,wu=1022,Bt=1023,yr=1026,_r=1027,pn=1028,Fl=1029,zr=1030,Bl=1031;var zl=1033,us=33776,ds=33777,ps=33778,fs=33779,Zo=35840,Jo=35841,Ko=35842,$o=35843,Qo=36196,el=37492,tl=37496,il=37488,rl=37489,xs=37490,al=37491,nl=37808,sl=37809,ol=37810,ll=37811,hl=37812,cl=37813,ul=37814,dl=37815,pl=37816,fl=37817,ml=37818,gl=37819,vl=37820,_l=37821,yl=36492,xl=36494,Ml=36495,Sl=36283,bl=36284,Ms=36285,El=36286;var Ss=2300,wl=2301,lo=2302,Jh=2303,Kh=2400,$h=2401,Qh=2402;var xf=3200;var bs=0,Mf=1,hi="",oi="srgb",Es="srgb-linear",ws="linear",vt="srgb";var ho=7680;var Sf=519,bf=512,Ef=513,wf=514,Tu=515,Tf=516,Af=517,Au=518,Ru=519,Cu=35044,kr=35048;var ec="300 es",Ii=2e3,on=2001;function Rf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ln(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function If(){let e=ln("canvas");return e.style.display="block",e}var tc={},Ea=null;function Ts(...e){let t="THREE."+e.shift();Ea?Ea("log",t,...e):console.log(t,...e)}function Iu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function qe(...e){e=Iu(e);let t="THREE."+e.shift();if(Ea)Ea("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Xe(...e){e=Iu(e);let t="THREE."+e.shift();if(Ea)Ea("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ms(...e){let t=e.join(" ");t in tc||(tc[t]=!0,qe(...e))}function Pf(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Lf={[ko]:ko,[Vo]:qo,[Wo]:Wo,[an]:Xo,[Go]:Go,[qo]:Vo,[jo]:jo,[Xo]:an},Gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gs=Math.PI/180,Tl=180/Math.PI;function xr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Yt[e&255]+Yt[e>>8&255]+Yt[e>>16&255]+Yt[e>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[i&63|128]+Yt[i>>8&255]+"-"+Yt[i>>16&255]+Yt[i>>24&255]+Yt[r&255]+Yt[r>>8&255]+Yt[r>>16&255]+Yt[r>>24&255]).toLowerCase()}function nt(e,t,i){return Math.max(t,Math.min(i,e))}function Df(e,t){return(e%t+t)%t}function co(e,t,i){return(1-i)*e+i*t}function Nf(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Is(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(e,t){if(t.constructor===Float32Array)return e;let i=Is(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Lu(e,t){if(t.constructor===Float32Array)return e;let i=Is(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=a[n+0],c=a[n+1],p=a[n+2],g=a[n+3];if(u!==g||o!==d||l!==c||h!==p){let v=o*d+l*c+h*p+u*g;v<0&&(d=-d,c=-c,p=-p,g=-g,v=-v);let f=1-s;if(v<.9995){let m=Math.acos(v),x=Math.sin(m);f=Math.sin(f*m)/x,s=Math.sin(s*m)/x,o=o*f+d*s,l=l*f+c*s,h=h*f+p*s,u=u*f+g*s}else{o=o*f+d*s,l=l*f+c*s,h=h*f+p*s,u=u*f+g*s;let m=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=m,l*=m,h*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],u=a[n],d=a[n+1],c=a[n+2],p=a[n+3];return e[t]=s*p+h*u+o*c-l*d,e[t+1]=o*p+h*d+l*u-s*c,e[t+2]=l*p+h*c+s*d-o*u,e[t+3]=h*p-s*u-o*d-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),u=s(a/2),d=o(i/2),c=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*h*u+l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u-d*c*p;break;case"YXZ":this._x=d*h*u+l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u+d*c*p;break;case"ZXY":this._x=d*h*u-l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u-d*c*p;break;case"ZYX":this._x=d*h*u-l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u+d*c*p;break;case"YZX":this._x=d*h*u+l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u-d*c*p;break;case"XZY":this._x=d*h*u-l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u+d*c*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10],d=i+s+u;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(h-o)*c,this._y=(a-l)*c,this._z=(n-r)*c}else if(i>s&&i>u){let c=2*Math.sqrt(1+i-s-u);this._w=(h-o)/c,this._x=.25*c,this._y=(r+n)/c,this._z=(a+l)/c}else if(s>u){let c=2*Math.sqrt(1+s-i-u);this._w=(a-l)/c,this._x=(r+n)/c,this._y=.25*c,this._z=(o+h)/c}else{let c=2*Math.sqrt(1+u-i-s);this._w=(n-r)/c,this._x=(a+l)/c,this._y=(o+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),u=2*(a*i-n*t);return this.x=t+o*l+n*u-s*h,this.y=i+o*h+s*l-a*u,this.z=r+o*u+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new C,ic=new Dt,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],u=i[7],d=i[2],c=i[5],p=i[8],g=r[0],v=r[3],f=r[6],m=r[1],x=r[4],M=r[7],_=r[2],E=r[5],w=r[8];return a[0]=n*g+s*m+o*_,a[3]=n*v+s*x+o*E,a[6]=n*f+s*M+o*w,a[1]=l*g+h*m+u*_,a[4]=l*v+h*x+u*E,a[7]=l*f+h*M+u*w,a[2]=d*g+c*m+p*_,a[5]=d*v+c*x+p*E,a[8]=d*f+c*M+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],u=h*n-s*l,d=s*o-h*a,c=l*a-n*o,p=t*u+i*d+r*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(r*l-h*i)*g,e[2]=(s*i-r*n)*g,e[3]=d*g,e[4]=(h*t-r*o)*g,e[5]=(r*a-s*t)*g,e[6]=c*g,e[7]=(i*o-l*t)*g,e[8]=(n*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(po.makeScale(e,t)),this}rotate(e){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(po.makeRotation(-e)),this}translate(e,t){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},po=new je,rc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let e={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===vt&&(a.r=er(a.r),a.g=er(a.g),a.b=er(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(a.r=xa(a.r),a.g=xa(a.g),a.b=xa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===hi?ws:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Es]:{primaries:t,whitePoint:r,transfer:ws,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),e}var ht=Uf();function er(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function xa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Kr,Of=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Kr===void 0&&(Kr=ln("canvas")),Kr.width=e.width,Kr.height=e.height;let r=Kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Kr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ln("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=er(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,Hl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(fo(r[n].image)):a.push(fo(r[n]))}else a=fo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function fo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Of.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Bf=0,mo=new C,ai=class vs extends Gr{constructor(t=vs.DEFAULT_IMAGE,i=vs.DEFAULT_MAPPING,r=$i,a=$i,n=Rt,s=ci,o=Bt,l=gi,h=vs.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=xr(),this.name="",this.source=new Hl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){qe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){qe(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=yu;ai.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],u=n[5],d=n[9],c=n[2],p=n[6],g=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-c)<.01&&Math.abs(d-p)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+c)<.1&&Math.abs(d+p)<.1&&Math.abs(s+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(s+1)/2,m=(u+1)/2,x=(g+1)/2,M=(o+h)/4,_=(l+c)/4,E=(d+p)/4;return f>m&&f>x?f<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(f),r=M/i,a=_/i):m>x?m<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(m),i=M/r,a=E/r):x<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),i=_/a,r=E/a),this.set(i,r,a,t),this}let v=Math.sqrt((p-d)*(p-d)+(l-c)*(l-c)+(h-o)*(h-o));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(l-c)/v,this.z=(h-o)/v,this.w=Math.acos((s+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends Gr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new ai({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends zf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Du=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hf=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var He=class Nu{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,u,d,c,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,u,d,c,p,g,v,f)}set(t,i,r,a,n,s,o,l,h,u,d,c,p,g,v,f){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=d,m[14]=c,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nu().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/$r.setFromMatrixColumn(t,0).length(),n=1/$r.setFromMatrixColumn(t,1).length(),s=1/$r.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let c=s*u,p=s*d,g=o*u,v=o*d;i[0]=l*u,i[4]=-l*d,i[8]=h,i[1]=p+g*h,i[5]=c-v*h,i[9]=-o*l,i[2]=v-c*h,i[6]=g+p*h,i[10]=s*l}else if(t.order==="YXZ"){let c=l*u,p=l*d,g=h*u,v=h*d;i[0]=c+v*o,i[4]=g*o-p,i[8]=s*h,i[1]=s*d,i[5]=s*u,i[9]=-o,i[2]=p*o-g,i[6]=v+c*o,i[10]=s*l}else if(t.order==="ZXY"){let c=l*u,p=l*d,g=h*u,v=h*d;i[0]=c-v*o,i[4]=-s*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*u,i[9]=v-c*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let c=s*u,p=s*d,g=o*u,v=o*d;i[0]=l*u,i[4]=g*h-p,i[8]=c*h+v,i[1]=l*d,i[5]=v*h+c,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let c=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*u,i[4]=v-c*d,i[8]=g*d+p,i[1]=d,i[5]=s*u,i[9]=-o*u,i[2]=-h*u,i[6]=p*d+g,i[10]=c-v*d}else if(t.order==="XZY"){let c=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*u,i[4]=-d,i[8]=h*u,i[1]=c*d+v,i[5]=s*u,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*u,i[10]=v*d+c}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kf,t,Gf)}lookAt(t,i,r){let a=this.elements;return fi.subVectors(t,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),dr.crossVectors(r,fi),dr.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),dr.crossVectors(r,fi)),dr.normalize(),Dn.crossVectors(fi,dr),a[0]=dr.x,a[4]=Dn.x,a[8]=fi.x,a[1]=dr.y,a[5]=Dn.y,a[9]=fi.y,a[2]=dr.z,a[6]=Dn.z,a[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],u=r[1],d=r[5],c=r[9],p=r[13],g=r[2],v=r[6],f=r[10],m=r[14],x=r[3],M=r[7],_=r[11],E=r[15],w=a[0],y=a[4],S=a[8],A=a[12],P=a[1],I=a[5],D=a[9],k=a[13],L=a[2],z=a[6],Y=a[10],G=a[14],se=a[3],Z=a[7],B=a[11],V=a[15];return n[0]=s*w+o*P+l*L+h*se,n[4]=s*y+o*I+l*z+h*Z,n[8]=s*S+o*D+l*Y+h*B,n[12]=s*A+o*k+l*G+h*V,n[1]=u*w+d*P+c*L+p*se,n[5]=u*y+d*I+c*z+p*Z,n[9]=u*S+d*D+c*Y+p*B,n[13]=u*A+d*k+c*G+p*V,n[2]=g*w+v*P+f*L+m*se,n[6]=g*y+v*I+f*z+m*Z,n[10]=g*S+v*D+f*Y+m*B,n[14]=g*A+v*k+f*G+m*V,n[3]=x*w+M*P+_*L+E*se,n[7]=x*y+M*I+_*z+E*Z,n[11]=x*S+M*D+_*Y+E*B,n[15]=x*A+M*k+_*G+E*V,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],c=t[10],p=t[14],g=t[3],v=t[7],f=t[11],m=t[15],x=l*p-h*c,M=o*p-h*d,_=o*c-l*d,E=s*p-h*u,w=s*c-l*u,y=s*d-o*u;return i*(v*x-f*M+m*_)-r*(g*x-f*E+m*w)+a*(g*M-v*E+m*y)-n*(g*_-v*w+f*y)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return i*(s*u-o*h)-r*(n*u-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],c=t[10],p=t[11],g=t[12],v=t[13],f=t[14],m=t[15],x=i*o-r*s,M=i*l-a*s,_=i*h-n*s,E=r*l-a*o,w=r*h-n*o,y=a*h-n*l,S=u*v-d*g,A=u*f-c*g,P=u*m-p*g,I=d*f-c*v,D=d*m-p*v,k=c*m-p*f,L=x*k-M*D+_*I+E*P-w*A+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*k-l*D+h*I)*z,t[1]=(a*D-r*k-n*I)*z,t[2]=(v*y-f*w+m*E)*z,t[3]=(c*w-d*y-p*E)*z,t[4]=(l*P-s*k-h*A)*z,t[5]=(i*k-a*P+n*A)*z,t[6]=(f*_-g*y-m*M)*z,t[7]=(u*y-c*_+p*M)*z,t[8]=(s*D-o*P+h*S)*z,t[9]=(r*P-i*D-n*S)*z,t[10]=(g*w-v*_+m*x)*z,t[11]=(d*_-u*w-p*x)*z,t[12]=(o*A-s*I-l*S)*z,t[13]=(i*I-r*A+a*S)*z,t[14]=(v*M-g*E-f*x)*z,t[15]=(u*E-d*M+c*x)*z,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,u=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+r,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,u=s+s,d=o+o,c=n*h,p=n*u,g=n*d,v=s*u,f=s*d,m=o*d,x=l*h,M=l*u,_=l*d,E=r.x,w=r.y,y=r.z;return a[0]=(1-(v+m))*E,a[1]=(p+_)*E,a[2]=(g-M)*E,a[3]=0,a[4]=(p-_)*w,a[5]=(1-(c+m))*w,a[6]=(f+x)*w,a[7]=0,a[8]=(g+M)*y,a[9]=(f-x)*y,a[10]=(1-(c+v))*y,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=$r.set(a[0],a[1],a[2]).length(),o=$r.set(a[4],a[5],a[6]).length(),l=$r.set(a[8],a[9],a[10]).length();n<0&&(s=-s),wi.copy(this);let h=1/s,u=1/o,d=1/l;return wi.elements[0]*=h,wi.elements[1]*=h,wi.elements[2]*=h,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,i.setFromRotationMatrix(wi),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Ii,l=!1){let h=this.elements,u=2*n/(i-t),d=2*n/(r-a),c=(i+t)/(i-t),p=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===Ii)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===on)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ii,l=!1){let h=this.elements,u=2/(i-t),d=2/(r-a),c=-(i+t)/(i-t),p=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===Ii)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===on)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},$r=new C,wi=new He,kf=new C(0,0,0),Gf=new C(1,1,1),dr=new C,Dn=new C,fi=new C,nc=new He,sc=new Dt,zt=class Uu{constructor(t=0,i=0,r=0,a=Uu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],d=a[2],c=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return sc.setFromEuler(this),this.setFromQuaternion(sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var kl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vf=0,oc=new C,Qr=new Dt,ji=new He,Nn=new C,ka=new C,Wf=new C,Xf=new Dt,lc=new C(1,0,0),hc=new C(0,1,0),cc=new C(0,0,1),uc={type:"added"},qf={type:"removed"},ea={type:"childadded",child:null},go={type:"childremoved",child:null},ui=class _s extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_s.DEFAULT_UP.clone();let t=new C,i=new zt,r=new Dt,a=new C(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new He},normalMatrix:{value:new je}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=_s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Qr.setFromAxisAngle(t,i),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,i){return Qr.setFromAxisAngle(t,i),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,i){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Nn.copy(t):Nn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ka,Nn,this.up):ji.lookAt(Nn,ka,this.up),this.quaternion.setFromRotationMatrix(ji),a&&(ji.extractRotation(a.matrixWorld),Qr.setFromRotationMatrix(ji),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),ea.child=t,this.dispatchEvent(ea),ea.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(qf),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),d=s(t.shapes),c=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),c.length>0&&(r.skeletons=c),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ui.DEFAULT_UP=new C(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),c=.02,p=.005;l.inputState.pinching&&d>c+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=c-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Un={h:0,s:0,l:0};function _o(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Df(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=_o(n,a,e+1/3),this.g=_o(n,a,e),this.b=_o(n,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=oi){function i(a){a!==void 0&&parseFloat(a)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=Ou[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return ht.workingToColorSpace(Zt.copy(this),e),Math.round(nt(Zt.r*255,0,255))*65536+Math.round(nt(Zt.g*255,0,255))*256+Math.round(nt(Zt.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,r=Zt.g,a=Zt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=oi){ht.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,r=Zt.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(Un);let i=co(pr.h,Un.h,t),r=co(pr.s,Un.s,t),a=co(pr.l,Un.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new xe;xe.NAMES=Ou;var Yx=class Fu{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new xe(t),this.near=i,this.far=r}clone(){return new Fu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zx=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new C,Yi=new C,yo=new C,Zi=new C,ta=new C,ia=new C,dc=new C,xo=new C,Mo=new C,So=new C,bo=new _t,Eo=new _t,wo=new _t,Or=class va{constructor(t=new C,i=new C,r=new C){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ti.subVectors(t,i),a.cross(Ti);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ti.subVectors(a,i),Yi.subVectors(r,i),yo.subVectors(t,i);let s=Ti.dot(Ti),o=Ti.dot(Yi),l=Ti.dot(yo),h=Yi.dot(Yi),u=Yi.dot(yo),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let c=1/d,p=(h*l-o*u)*c,g=(s*u-o*l)*c;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Zi.x),l.addScaledVector(s,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return bo.setScalar(0),Eo.setScalar(0),wo.setScalar(0),bo.fromBufferAttribute(t,i),Eo.fromBufferAttribute(t,r),wo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(bo,n.x),s.addScaledVector(Eo,n.y),s.addScaledVector(wo,n.z),s}static isFrontFacing(t,i,r,a){return Ti.subVectors(r,i),Yi.subVectors(t,i),Ti.cross(Yi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ti.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return va.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return va.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return va.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return va.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return va.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;ta.subVectors(a,r),ia.subVectors(n,r),xo.subVectors(t,r);let l=ta.dot(xo),h=ia.dot(xo);if(l<=0&&h<=0)return i.copy(r);Mo.subVectors(t,a);let u=ta.dot(Mo),d=ia.dot(Mo);if(u>=0&&d<=u)return i.copy(a);let c=l*d-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),i.copy(r).addScaledVector(ta,s);So.subVectors(t,n);let p=ta.dot(So),g=ia.dot(So);if(g>=0&&p<=g)return i.copy(n);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(ia,o);let f=u*g-p*d;if(f<=0&&d-u>=0&&p-g>=0)return dc.subVectors(n,a),o=(d-u)/(d-u+(p-g)),i.copy(a).addScaledVector(dc,o);let m=1/(f+v+c);return s=v*m,o=c*m,i.copy(r).addScaledVector(ta,s).addScaledVector(ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ai):Ai.fromBufferAttribute(a,n),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),On.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),On.copy(i.boundingBox)),On.applyMatrix4(e.matrixWorld),this.union(On)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Fn.subVectors(this.max,Ga),ra.subVectors(e.a,Ga),aa.subVectors(e.b,Ga),na.subVectors(e.c,Ga),fr.subVectors(aa,ra),mr.subVectors(na,aa),Lr.subVectors(ra,na);let t=[0,-fr.z,fr.y,0,-mr.z,mr.y,0,-Lr.z,Lr.y,fr.z,0,-fr.x,mr.z,0,-mr.x,Lr.z,0,-Lr.x,-fr.y,fr.x,0,-mr.y,mr.x,0,-Lr.y,Lr.x,0];return!To(t,ra,aa,na,Fn)||(t=[1,0,0,0,1,0,0,0,1],!To(t,ra,aa,na,Fn))?!1:(Bn.crossVectors(fr,mr),t=[Bn.x,Bn.y,Bn.z],To(t,ra,aa,na,Fn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new C,new C,new C,new C,new C,new C,new C,new C],Ai=new C,On=new Pi,ra=new C,aa=new C,na=new C,fr=new C,mr=new C,Lr=new C,Ga=new C,Fn=new C,Bn=new C,Dr=new C;function To(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Dr.fromArray(e,n);let o=a.x*Math.abs(Dr.x)+a.y*Math.abs(Dr.y)+a.z*Math.abs(Dr.z),l=t.dot(Dr),h=i.dot(Dr),u=r.dot(Dr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Jx=Yf();function Yf(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,n[l]=h|u}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}var Ot=new C,zn=new pe,Zf=0,Ke=class extends Gr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Is(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXY(t,zn.x,zn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.array)}};var Bu=class extends Ke{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zu=class extends Ke{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends Ke{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jf=new Pi,Va=new C,Ao=new C,ir=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Ao)),this.expandByPoint(Va.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kf=0,xi=new He,Ro=new ui,sa=new C,mi=new Pi,Wa=new Pi,Vt=new C,$e=class Hu extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?zu:Bu)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new je().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,i,r){return xi.makeTranslation(t,i,r),this.applyMatrix4(xi),this}scale(t,i,r){return xi.makeScale(t,i,r),this.applyMatrix4(xi),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sa).negate(),this.translate(sa.x,sa.y,sa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new De(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];mi.setFromBufferAttribute(n),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let r=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(mi.min,Wa.min),mi.expandByPoint(Vt),Vt.addVectors(mi.max,Wa.max),mi.expandByPoint(Vt)):(mi.expandByPoint(Wa.min),mi.expandByPoint(Wa.max))}mi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Vt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Vt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Vt.fromBufferAttribute(o,h),l&&(sa.fromBufferAttribute(t,h),Vt.add(sa)),a=Math.max(a,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Ke(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let A=0;A<r.count;A++)o[A]=new C,l[A]=new C;let u=new C,d=new C,c=new C,p=new pe,g=new pe,v=new pe,f=new C,m=new C;function x(A,P,I){h[A]=h[P]=h[I]=1,u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,P),c.fromBufferAttribute(r,I),p.fromBufferAttribute(n,A),g.fromBufferAttribute(n,P),v.fromBufferAttribute(n,I),d.sub(u),c.sub(u),g.sub(p),v.sub(p);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(c,-g.y).multiplyScalar(D),m.copy(c).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(D),o[A].add(f),o[P].add(f),o[I].add(f),l[A].add(m),l[P].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,P=M.length;A<P;++A){let I=M[A],D=I.start,k=I.count;for(let L=D,z=D+k;L<z;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new C,E=new C,w=new C,y=new C;function S(A){w.fromBufferAttribute(a,A),y.copy(w);let P=o[A];_.copy(P),_.sub(w.multiplyScalar(w.dot(P))).normalize(),E.crossVectors(y,P);let I=E.dot(l[A])<0?-1:1;s.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,P=r.count;A<P;++A)h[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Ke(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let c=0,p=r.count;c<p;c++)r.setXYZ(c,0,0,0);let a=new C,n=new C,s=new C,o=new C,l=new C,h=new C,u=new C,d=new C;if(t)for(let c=0,p=t.count;c<p;c+=3){let g=t.getX(c+0),v=t.getX(c+1),f=t.getX(c+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,f),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,f),o.add(u),l.add(u),h.add(u),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let c=0,p=i.count;c<p;c+=3)a.fromBufferAttribute(i,c+0),n.fromBufferAttribute(i,c+1),s.fromBufferAttribute(i,c+2),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),r.setXYZ(c+0,u.x,u.y,u.z),r.setXYZ(c+1,u.x,u.y,u.z),r.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Vt.fromBufferAttribute(t,i),Vt.normalize(),t.setXYZ(i,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,d=o.normalized,c=new h.constructor(l.length*u),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let m=0;m<u;m++)c[g++]=h[p++]}return new Ke(c,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Hu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,d=h.length;u<d;u++){let c=h[u],p=t(c,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,c=h.length;d<c;d++){let p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(i))}let n=t.morphAttributes;for(let h in n){let u=[],d=n[h];for(let c=0,p=d.length;c<p;c++)u.push(d[c].clone(i));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cu,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=xr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var ii=new C,fc=class ku{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?Is(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ii.fromBufferAttribute(this,i),ii.applyMatrix4(t),this.setXYZ(i,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ii.fromBufferAttribute(this,i),ii.applyNormalMatrix(t),this.setXYZ(i,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ii.fromBufferAttribute(this,i),ii.transformDirection(t),this.setXYZ(i,ii.x,ii.y,ii.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Ts("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Ke(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ku(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ts("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):Pu(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):Lu(t,this.data.array)}},Co=new C,Qf=new C,em=new je,vr=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Co.subVectors(i,t).cross(Qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Co),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||em.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tm=0,Vr=class extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=en,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=uu,this.blendEquation=ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=an,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},im=class extends Vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa,Xa=new C,la=new C,ha=new C,ca=new pe,qa=new pe,Gu=new He,Hn=new C,ja=new C,kn=new C,mc=new pe,Io=new pe,gc=new pe,Kx=class extends ui{constructor(e=new im){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $f(t,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new fc(i,3,0,!1)),oa.setAttribute("uv",new fc(i,2,3,!1))}this.geometry=oa,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),la.setFromMatrixScale(this.matrixWorld),Gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ha.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Gn(Hn.set(-.5,-.5,0),ha,n,la,r,a),Gn(ja.set(.5,-.5,0),ha,n,la,r,a),Gn(kn.set(.5,.5,0),ha,n,la,r,a),mc.set(0,0),Io.set(1,0),gc.set(1,1);let s=e.ray.intersectTriangle(Hn,ja,kn,!1,Xa);if(s===null&&(Gn(ja.set(-.5,.5,0),ha,n,la,r,a),Io.set(0,1),s=e.ray.intersectTriangle(Hn,kn,ja,!1,Xa),s===null))return;let o=e.ray.origin.distanceTo(Xa);o<e.near||o>e.far||t.push({distance:o,point:Xa.clone(),uv:Or.getInterpolation(Xa,Hn,ja,kn,mc,Io,gc,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Gn(e,t,i,r,a,n){ca.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(qa.x=n*ca.x-a*ca.y,qa.y=a*ca.x+n*ca.y):qa.copy(ca),e.copy(t),e.x+=qa.x,e.y+=qa.y,e.applyMatrix4(Gu)}var $x=new C,Qx=new C;var Ki=new C,Po=new C,Vn=new C,Wn=new C,fn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Po.copy(e).add(t).multiplyScalar(.5),Vn.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Po);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Vn),s=Wn.dot(this.direction),o=-Wn.dot(Vn),l=Wn.lengthSq(),h=Math.abs(1-n*n),u,d,c,p;if(h>0)if(u=n*o-s,d=n*s-o,p=a*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,c=u*(u+n*d+2*s)+d*(n*u+d+2*o)+l}else d=a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;else d=-a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;else d<=-p?(u=Math.max(0,-(-n*a+s)),d=u>0?-a:Math.min(Math.max(-a,-o),a),c=-u*u+d*(d+2*o)+l):d<=p?(u=0,d=Math.min(Math.max(-a,-o),a),c=d*(d+2*o)+l):(u=Math.max(0,-(n*a+s)),d=u>0?a:Math.min(Math.max(-a,-o),a),c=-u*u+d*(d+2*o)+l);else d=n>0?-a:a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Po).addScaledVector(Vn,d),c}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(s=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,u=e.x-n.x,d=e.y-n.y,c=e.z-n.z,p=t.x-n.x,g=t.y-n.y,v=t.z-n.z,f=i.x-n.x,m=i.y-n.y,x=i.z-n.z,M=Math.abs(o),_=Math.abs(l),E=Math.abs(h),w,y,S,A,P,I,D,k,L,z,Y,G;if(M>=_&&M>=E?(S=o,I=u,L=p,G=f,o>=0?(w=l,y=h,A=d,P=c,D=g,k=v,z=m,Y=x):(w=h,y=l,A=c,P=d,D=v,k=g,z=x,Y=m)):_>=E?(S=l,I=d,L=g,G=m,l>=0?(w=h,y=o,A=c,P=u,D=v,k=p,z=x,Y=f):(w=o,y=h,A=u,P=c,D=p,k=v,z=f,Y=x)):(S=h,I=c,L=v,G=x,h>=0?(w=o,y=l,A=u,P=d,D=p,k=g,z=f,Y=m):(w=l,y=o,A=d,P=u,D=g,k=p,z=m,Y=f)),S===0)return null;let se=w/S,Z=y/S,B=1/S,V=A-se*I,me=P-Z*I,q=D-se*L,W=k-Z*L,oe=z-se*G,ge=Y-Z*G,he=oe*W-ge*q,ae=V*ge-me*oe,Se=q*me-W*V;if(r){if(he<0||ae<0||Se<0)return null}else if((he<0||ae<0||Se<0)&&(he>0||ae>0||Se>0))return null;let Oe=he+ae+Se;if(Oe===0)return null;let Ae=B*(he*I+ae*L+Se*G);return(Oe>0?Ae<0:Ae>0)?null:this.at(Ae/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rm=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vc=new He,Nr=new fn,Xn=new ir,_c=new C,qn=new C,jn=new C,Yn=new C,Lo=new C,Zn=new C,yc=new C,Jn=new C,It=class extends ui{constructor(e=new $e,t=new rm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Zn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],u=a[o];h!==0&&(Lo.fromBufferAttribute(u,e),n?Zn.addScaledVector(Lo,h):Zn.addScaledVector(Lo.sub(t),h))}t.add(Zn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xn.copy(i.boundingSphere),Xn.applyMatrix4(a),Nr.copy(e.ray).recast(e.near),!(Xn.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Xn,_c)===null||Nr.origin.distanceToSquared(_c)>(e.far-e.near)**2))&&(vc.copy(a).invert(),Nr.copy(e.ray).applyMatrix4(vc),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,c=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=n[v.materialIndex],m=Math.max(v.start,c.start),x=Math.min(s.count,Math.min(v.start+v.count,c.start+c.count));for(let M=m,_=x;M<_;M+=3){let E=s.getX(M),w=s.getX(M+1),y=s.getX(M+2);r=Kn(this,f,e,i,l,h,u,E,w,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,c.start),g=Math.min(s.count,c.start+c.count);for(let v=p,f=g;v<f;v+=3){let m=s.getX(v),x=s.getX(v+1),M=s.getX(v+2);r=Kn(this,n,e,i,l,h,u,m,x,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=n[v.materialIndex],m=Math.max(v.start,c.start),x=Math.min(o.count,Math.min(v.start+v.count,c.start+c.count));for(let M=m,_=x;M<_;M+=3){let E=M,w=M+1,y=M+2;r=Kn(this,f,e,i,l,h,u,E,w,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let v=p,f=g;v<f;v+=3){let m=v,x=v+1,M=v+2;r=Kn(this,n,e,i,l,h,u,m,x,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function am(e,t,i,r,a,n,s,o){let l;if(t.side===Jt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===tr,o),l===null)return null;Jn.copy(o),Jn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Jn);return h<i.near||h>i.far?null:{distance:h,point:Jn.clone(),object:e}}function Kn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,qn),e.getVertexPosition(l,jn),e.getVertexPosition(h,Yn);let u=am(e,t,i,r,qn,jn,Yn,yc);if(u){let d=new C;Or.getBarycoord(yc,qn,jn,Yn,d),a&&(u.uv=Or.getInterpolatedAttribute(a,o,l,h,d,new pe)),n&&(u.uv1=Or.getInterpolatedAttribute(n,o,l,h,d,new pe)),s&&(u.normal=Or.getInterpolatedAttribute(s,o,l,h,d,new C),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new C,materialIndex:0};Or.getNormal(qn,jn,Yn,c.normal),u.face=c,u.barycoord=d}return u}var eM=new _t,tM=new _t,iM=new _t,rM=new _t,aM=new He,nM=new C,sM=new ir,oM=new He,lM=new fn;var _i=class extends ai{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Xt,h=Xt,u,d){super(null,n,s,o,l,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hM=new He,cM=new He;var hn=class extends Ke{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ua=new He,xc=new He,$n=[],Mc=new Pi,nm=new He,Ya=new It,Za=new ir,Li=class extends It{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Mc.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(Mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Za.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ua),xc.multiplyMatrices(i,ua),Ya.matrixWorld=xc,Ya.raycast(e,$n);for(let n=0,s=$n.length;n<s;n++){let o=$n[n];o.instanceId=a,o.object=this,t.push(o)}$n.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(r*this.count),r,this.count,pn,Ci));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ur=new ir,sm=new pe(.5,.5),Qn=new C,wa=class{constructor(e=new vr,t=new vr,i=new vr,r=new vr,a=new vr,n=new vr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],u=a[5],d=a[6],c=a[7],p=a[8],g=a[9],v=a[10],f=a[11],m=a[12],x=a[13],M=a[14],_=a[15];if(r[0].setComponents(l-n,c-h,f-p,_-m).normalize(),r[1].setComponents(l+n,c+h,f+p,_+m).normalize(),r[2].setComponents(l+s,c+u,f+g,_+x).normalize(),r[3].setComponents(l-s,c-u,f-g,_-x).normalize(),i)r[4].setComponents(o,d,v,M).normalize(),r[5].setComponents(l-o,c-d,f-v,_-M).normalize();else if(r[4].setComponents(l-o,c-d,f-v,_-M).normalize(),t===Ii)r[5].setComponents(l+o,c+d,f+v,_+M).normalize();else if(t===on)r[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=sm.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Qn.x=r.normal.x>0?e.max.x:e.min.x,Qn.y=r.normal.y>0?e.max.y:e.min.y,Qn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sc=new He,Vu=class Wu{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Sc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new wa),r[a].setFromProjectionMatrix(Sc,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new wa),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Wu().copy(this)}};var om=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},uM=new He,dM=new xe(1,1,1),pM=new wa,fM=new Vu,mM=new Pi,gM=new ir,vM=new C,_M=new C,yM=new C,xM=new C,MM=new om,SM=new It;var bM=new C,EM=new C,wM=new He,TM=new fn,AM=new ir,RM=new C,CM=new C;var IM=new C,PM=new C;var LM=new He,DM=new fn,NM=new ir,UM=new C;var Xu=class extends ai{constructor(e=[],t=Sa,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends ai{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ta=class extends ai{constructor(e,t,i=zi,r,a,n,s=Xt,o=Xt,l,h=yr,u=1){if(h!==yr&&h!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qu=class extends Ta{constructor(e,t=zi,i=Sa,r,a,n=Xt,s=Xt,o,l=yr){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ju=class extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ca=class Yu extends $e{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],d=[],c=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function g(v,f,m,x,M,_,E,w,y,S,A){let P=_/y,I=E/S,D=_/2,k=E/2,L=w/2,z=y+1,Y=S+1,G=0,se=0,Z=new C;for(let B=0;B<Y;B++){let V=B*I-k;for(let me=0;me<z;me++){let q=me*P-D;Z[v]=q*x,Z[f]=V*M,Z[m]=L,h.push(Z.x,Z.y,Z.z),Z[v]=0,Z[f]=0,Z[m]=w>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(me/y),d.push(1-B/S),G+=1}}for(let B=0;B<S;B++)for(let V=0;V<y;V++){let me=c+V+z*B,q=c+V+z*(B+1),W=c+(V+1)+z*(B+1),oe=c+(V+1)+z*B;l.push(me,q,oe),l.push(q,W,oe),se+=6}o.addGroup(p,se,A),p+=se,c+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lm=class Zu extends $e{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],u=i/2,d=Math.PI/2*t,c=i,p=2*d+c,g=r*2+n,v=a+1,f=new C,m=new C;for(let x=0;x<=g;x++){let M=0,_=0,E=0,w=0;if(x<=r){let A=x/r,P=A*Math.PI/2;_=-u-t*Math.cos(P),E=t*Math.sin(P),w=-t*Math.cos(P),M=A*d}else if(x<=r+n){let A=(x-r)/n;_=-u+A*i,E=t,w=0,M=d+A*c}else{let A=(x-r-n)/r,P=A*Math.PI/2;_=u+t*Math.sin(P),E=t*Math.cos(P),w=t*Math.sin(P),M=d+c+A*d}let y=Math.max(0,Math.min(1,M/p)),S=0;x===0?S=.5/a:x===g&&(S=-.5/a);for(let A=0;A<=a;A++){let P=A/a,I=P*Math.PI*2,D=Math.sin(I),k=Math.cos(I);m.x=-E*k,m.y=_,m.z=E*D,o.push(m.x,m.y,m.z),f.set(-E*k,w,E*D),f.normalize(),l.push(f.x,f.y,f.z),h.push(P+S,y)}if(x>0){let A=(x-1)*v;for(let P=0;P<a;P++){let I=A+P,D=A+P+1,k=x*v+P,L=x*v+P+1;s.push(I,D,k),s.push(D,L,k)}}}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hm=class Ju extends $e{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new C,u=new pe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=i;d++,c+=3){let p=r+d/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(s[c]/t+1)/2,u.y=(s[c+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ju(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ls=class Ku extends $e{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],d=[],c=[],p=[],g=0,v=[],f=r/2,m=0;x(),s===!1&&(t>0&&M(!0),i>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(p,2));function x(){let _=new C,E=new C,w=0,y=(i-t)/r;for(let S=0;S<=n;S++){let A=[],P=S/n,I=P*(i-t)+t;for(let D=0;D<=a;D++){let k=D/a,L=k*l+o,z=Math.sin(L),Y=Math.cos(L);E.x=I*z,E.y=-P*r+f,E.z=I*Y,d.push(E.x,E.y,E.z),_.set(z,y,Y).normalize(),c.push(_.x,_.y,_.z),p.push(k,1-P),A.push(g++)}v.push(A)}for(let S=0;S<a;S++)for(let A=0;A<n;A++){let P=v[A][S],I=v[A+1][S],D=v[A+1][S+1],k=v[A][S+1];(t>0||A!==0)&&(u.push(P,I,k),w+=3),(i>0||A!==n-1)&&(u.push(I,D,k),w+=3)}h.addGroup(m,w,0),m+=w}function M(_){let E=g,w=new pe,y=new C,S=0,A=_===!0?t:i,P=_===!0?1:-1;for(let D=1;D<=a;D++)d.push(0,f*P,0),c.push(0,P,0),p.push(.5,.5),g++;let I=g;for(let D=0;D<=a;D++){let k=D/a*l+o,L=Math.cos(k),z=Math.sin(k);y.x=A*z,y.y=f*P,y.z=A*L,d.push(y.x,y.y,y.z),c.push(0,P,0),w.x=L*.5+.5,w.y=z*.5*P+.5,p.push(w.x,w.y),g++}for(let D=0;D<a;D++){let k=E+D,L=I+D;_===!0?u.push(L,L+1,k):u.push(L+1,L,k),S+=3}h.addGroup(m,S,_===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ku(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mn=class $u extends Ls{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new $u(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gn=class Qu extends $e{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),u(),this.setAttribute("position",new De(n,3)),this.setAttribute("normal",new De(n.slice(),3)),this.setAttribute("uv",new De(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new C,_=new C,E=new C;for(let w=0;w<i.length;w+=3)p(i[w+0],M),p(i[w+1],_),p(i[w+2],E),l(M,_,E,x)}function l(x,M,_,E){let w=E+1,y=[];for(let S=0;S<=w;S++){y[S]=[];let A=x.clone().lerp(_,S/w),P=M.clone().lerp(_,S/w),I=w-S;for(let D=0;D<=I;D++)D===0&&S===w?y[S][D]=A:y[S][D]=A.clone().lerp(P,D/I)}for(let S=0;S<w;S++)for(let A=0;A<2*(w-S)-1;A++){let P=Math.floor(A/2);A%2===0?(c(y[S][P+1]),c(y[S+1][P]),c(y[S][P])):(c(y[S][P+1]),c(y[S+1][P+1]),c(y[S+1][P]))}}function h(x){let M=new C;for(let _=0;_<n.length;_+=3)M.x=n[_+0],M.y=n[_+1],M.z=n[_+2],M.normalize().multiplyScalar(x),n[_+0]=M.x,n[_+1]=M.y,n[_+2]=M.z}function u(){let x=new C;for(let M=0;M<n.length;M+=3){x.x=n[M+0],x.y=n[M+1],x.z=n[M+2];let _=f(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;s.push(_,1-E)}g(),d()}function d(){for(let x=0;x<s.length;x+=6){let M=s[x+0],_=s[x+2],E=s[x+4],w=Math.max(M,_,E),y=Math.min(M,_,E);w>.9&&y<.1&&(M<.2&&(s[x+0]+=1),_<.2&&(s[x+2]+=1),E<.2&&(s[x+4]+=1))}}function c(x){n.push(x.x,x.y,x.z)}function p(x,M){let _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let x=new C,M=new C,_=new C,E=new C,w=new pe,y=new pe,S=new pe;for(let A=0,P=0;A<n.length;A+=9,P+=6){x.set(n[A+0],n[A+1],n[A+2]),M.set(n[A+3],n[A+4],n[A+5]),_.set(n[A+6],n[A+7],n[A+8]),w.set(s[P+0],s[P+1]),y.set(s[P+2],s[P+3]),S.set(s[P+4],s[P+5]),E.copy(x).add(M).add(_).divideScalar(3);let I=f(E);v(w,P+0,x,I),v(y,P+2,M,I),v(S,P+4,_,I)}}function v(x,M,_,E){E<0&&x.x===1&&(s[M]=x.x-1),_.x===0&&_.z===0&&(s[M]=E/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qu(t.vertices,t.indices,t.radius,t.detail)}},cm=class ed extends gn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new ed(t.radius,t.detail)}},es=new C,ts=new C,Do=new C,is=new Or,um=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(gs*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),u=new Map,d=[];for(let c=0;c<s;c+=3){a?(o[0]=a.getX(c),o[1]=a.getX(c+1),o[2]=a.getX(c+2)):(o[0]=c,o[1]=c+1,o[2]=c+2);let{a:p,b:g,c:v}=is;if(p.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),is.getNormal(Do),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let f=0;f<3;f++){let m=(f+1)%3,x=h[f],M=h[m],_=is[l[f]],E=is[l[m]],w=`${x}_${M}`,y=`${M}_${x}`,S=u.get(y);S?(Do.dot(S.normal)<=r&&(d.push(_.x,_.y,_.z),d.push(E.x,E.y,E.z)),u.set(y,null)):u.has(w)||u.set(w,{index0:o[f],index1:o[m],normal:Do.clone()})}}for(let c of u.values())if(c){let{index0:p,index1:g}=c;es.fromBufferAttribute(n,p),ts.fromBufferAttribute(n,g),d.push(es.x,es.y,es.z),d.push(ts.x,ts.y,ts.z)}this.setAttribute("position",new De(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],u=i[r+1]-h,d=(n-h)/u;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new pe:new C);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,r=[],a=[],n=[],s=new C,o=new He;for(let c=0;c<=e;c++){let p=c/e;r[c]=this.getTangentAt(p,new C)}a[0]=new C,n[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let c=1;c<=e;c++){if(a[c]=a[c-1].clone(),n[c]=n[c-1].clone(),s.crossVectors(r[c-1],r[c]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(nt(r[c-1].dot(r[c]),-1,1));a[c].applyMatrix4(o.makeRotationAxis(s,p))}n[c].crossVectors(r[c],a[c])}if(t===!0){let c=Math.acos(nt(a[0].dot(a[e]),-1,1));c/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(c=-c);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],c*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gl=class extends ki{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new pe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,c=l-this.aY;o=d*h-c*u+this.aX,l=d*u+c*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dm=class extends Gl{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,d){let c=(s-n)/h-(o-n)/(h+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+d)+(l-o)/d;c*=u,p*=u,a(s,o,c,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var bc=new C,Ec=new C,No=new Vl,Uo=new Vl,Oo=new Vl,pm=class extends ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new C){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Ec.subVectors(r[0],r[1]).add(r[0]),l=Ec);let u=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(bc.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),c),g=Math.pow(u.distanceToSquared(d),c),v=Math.pow(d.distanceToSquared(h),c);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),No.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,g,v),Uo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,g,v),Oo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,g,v)}else this.curveType==="catmullrom"&&(No.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Uo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Oo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(No.calc(o),Uo.calc(o),Oo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function fm(e,t){let i=1-e;return i*i*t}function mm(e,t){return 2*(1-e)*e*t}function gm(e,t){return e*e*t}function tn(e,t,i,r){return fm(e,t)+mm(e,i)+gm(e,r)}function vm(e,t){let i=1-e;return i*i*i*t}function _m(e,t){let i=1-e;return 3*i*i*e*t}function ym(e,t){return 3*(1-e)*e*e*t}function xm(e,t){return e*e*e*t}function rn(e,t,i,r,a){return vm(e,t)+_m(e,i)+ym(e,r)+xm(e,a)}var td=class extends ki{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(rn(e,r.x,a.x,n.x,s.x),rn(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mm=class extends ki{constructor(e=new C,t=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new C){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(rn(e,r.x,a.x,n.x,s.x),rn(e,r.y,a.y,n.y,s.y),rn(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends ki{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sm=class extends ki{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends ki{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(tn(e,r.x,a.x,n.x),tn(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends ki{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(tn(e,r.x,a.x,n.x),tn(e,r.y,a.y,n.y),tn(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return i.set(wc(s,o.x,l.x,h.x,u.x),wc(s,o.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},As=Object.freeze({__proto__:null,ArcCurve:dm,CatmullRomCurve3:pm,CubicBezierCurve:td,CubicBezierCurve3:Mm,EllipseCurve:Gl,LineCurve:id,LineCurve3:Sm,QuadraticBezierCurve:rd,QuadraticBezierCurve3:ad,SplineCurve:nd}),bm=class extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new As[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new As[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Tc=class extends bm{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new id(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new rd(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new td(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new nd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Gl(e,t,i,r,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sd=class extends Tc{constructor(e){super(e),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Tc().fromJSON(r))}return this}};function Em(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=od(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=Cm(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let u=o,d=l;for(let c=i;c<a;c+=i){let p=e[c],g=e[c+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}h=Math.max(u-o,d-l),h=h!==0?32767/h:0}return cn(n,s,i,o,l,h,0),s}function od(e,t,i,r,a){let n;if(a===Hm(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Ac(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Ac(s/r|0,e[s],e[s+1],n);return n&&Aa(n,n.next)&&(dn(n),n=n.next),n}function Hr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Aa(i,i.next)||Ct(i.prev,i,i.next)===0)){if(dn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function cn(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Nm(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?Tm(e,r,a,n):wm(e)){t.push(l.i,e.i,h.i),dn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Am(Hr(e),t),cn(e,t,i,r,a,n,2)):s===2&&Rm(e,t,i,r,a,n):cn(Hr(e),t,i,r,a,n,1);break}}}function wm(e){let t=e.prev,i=e,r=e.next;if(Ct(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,u=Math.min(a,n,s),d=Math.min(o,l,h),c=Math.max(a,n,s),p=Math.max(o,l,h),g=r.next;for(;g!==t;){if(g.x>=u&&g.x<=c&&g.y>=d&&g.y<=p&&$a(a,o,n,l,s,h,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tm(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Ct(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,d=n.y,c=s.y,p=Math.min(o,l,h),g=Math.min(u,d,c),v=Math.max(o,l,h),f=Math.max(u,d,c),m=Al(p,g,t,i,r),x=Al(v,f,t,i,r),M=e.prevZ,_=e.nextZ;for(;M&&M.z>=m&&_&&_.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==a&&M!==s&&$a(o,u,l,d,h,c,M.x,M.y)&&Ct(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==a&&_!==s&&$a(o,u,l,d,h,c,_.x,_.y)&&Ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==a&&M!==s&&$a(o,u,l,d,h,c,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==a&&_!==s&&$a(o,u,l,d,h,c,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Am(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Aa(r,a)&&hd(r,i,i.next,a)&&un(r,a)&&un(a,r)&&(t.push(r.i,i.i,a.i),dn(i),dn(i.next),i=e=a),i=i.next}while(i!==e);return Hr(i)}function Rm(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Fm(s,o)){let l=cd(s,o);s=Hr(s,s.next),l=Hr(l,l.next),cn(s,t,i,r,a,n,0),cn(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Cm(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=od(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Om(h))}a.sort(Im);for(let n=0;n<a.length;n++)i=Pm(a[n],i);return i}function Im(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Pm(e,t){let i=Lm(e,t);if(!i)return t;let r=cd(i,e);return Hr(r,r.next),Hr(i,i.next)}function Lm(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(Aa(e,i))return i;do{if(Aa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&ld(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);un(i,e)&&(d<u||d===u&&(i.x>s.x||i.x===s.x&&Dm(s,i)))&&(s=i,u=d)}i=i.next}while(i!==o);return s}function Dm(e,t){return Ct(e.prev,e,t.prev)<0&&Ct(t.next,e,e.next)<0}function Nm(e,t,i,r){let a=e;do a.z===0&&(a.z=Al(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Um(a)}function Um(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function Al(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Om(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function ld(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function $a(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&ld(e,t,i,r,a,n,s,o)}function Fm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Bm(e,t)&&(un(e,t)&&un(t,e)&&zm(e,t)&&(Ct(e.prev,e,t.prev)||Ct(e,t.prev,t))||Aa(e,t)&&Ct(e.prev,e,e.next)>0&&Ct(t.prev,t,t.next)>0)}function Ct(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Aa(e,t){return e.x===t.x&&e.y===t.y}function hd(e,t,i,r){let a=as(Ct(e,t,i)),n=as(Ct(e,t,r)),s=as(Ct(i,r,e)),o=as(Ct(i,r,t));return!!(a!==n&&s!==o||a===0&&rs(e,i,t)||n===0&&rs(e,r,t)||s===0&&rs(i,e,r)||o===0&&rs(i,t,r))}function rs(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function as(e){return e>0?1:e<0?-1:0}function Bm(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&hd(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function un(e,t){return Ct(e.prev,e,e.next)<0?Ct(e,t,e.next)>=0&&Ct(e,e.prev,t)>=0:Ct(e,t,e.prev)<0||Ct(e,e.next,t)<0}function zm(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function cd(e,t){let i=Rl(e.i,e.x,e.y),r=Rl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Ac(e,t,i,r){let a=Rl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function dn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Rl(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var km=class{static triangulate(e,t,i=2){return Em(e,t,i)}},Fr=class ud{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return ud.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Rc(t),Cc(r,t);let s=t.length;i.forEach(Rc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Cc(r,i[l]);let o=km.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Rc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Cc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Gm=class dd extends $e{constructor(t=new sd([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,c=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:Vm,M,_=!1,E,w,y,S;if(m){M=m.getSpacedPoints(u),_=!0,c=!1;let ue=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,ue),w=new C,y=new C,S=new C}c||(f=0,p=0,g=0,v=0);let A=o.extractPoints(h),P=A.shape,I=A.holes;if(!Fr.isClockWise(P)){P=P.reverse();for(let ue=0,ve=I.length;ue<ve;ue++){let ce=I[ue];Fr.isClockWise(ce)&&(I[ue]=ce.reverse())}}function D(ue){let ve=10000000000000001e-36,ce=ue[0];for(let Ie=1;Ie<=ue.length;Ie++){let Ce=Ie%ue.length,Ue=ue[Ce],ze=Ue.x-ce.x,Qe=Ue.y-ce.y,tt=ze*ze+Qe*Qe,ct=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ce.x),Math.abs(ce.y)),H=ve*ct*ct;if(tt<=H){ue.splice(Ce,1),Ie--;continue}ce=Ue}}D(P),I.forEach(D);let k=I.length,L=P;for(let ue=0;ue<k;ue++){let ve=I[ue];P=P.concat(ve)}function z(ue,ve,ce){return ve||Xe("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(ve,ce)}let Y=P.length;function G(ue,ve,ce){let Ie,Ce,Ue,ze=ue.x-ve.x,Qe=ue.y-ve.y,tt=ce.x-ue.x,ct=ce.y-ue.y,H=ze*ze+Qe*Qe,wt=ze*ct-Qe*tt;if(Math.abs(wt)>Number.EPSILON){let Ye=Math.sqrt(H),St=Math.sqrt(tt*tt+ct*ct),Me=ve.x-Qe/Ye,ft=ve.y+ze/Ye,Ve=ce.x-ct/St,j=ce.y+tt/St,ie=((Ve-Me)*ct-(j-ft)*tt)/(ze*ct-Qe*tt);Ie=Me+ze*ie-ue.x,Ce=ft+Qe*ie-ue.y;let T=Ie*Ie+Ce*Ce;if(T<=2)return new pe(Ie,Ce);Ue=Math.sqrt(T/2)}else{let Ye=!1;ze>Number.EPSILON?tt>Number.EPSILON&&(Ye=!0):ze<-Number.EPSILON?tt<-Number.EPSILON&&(Ye=!0):Math.sign(Qe)===Math.sign(ct)&&(Ye=!0),Ye?(Ie=-Qe,Ce=ze,Ue=Math.sqrt(H)):(Ie=ze,Ce=Qe,Ue=Math.sqrt(H/2))}return new pe(Ie/Ue,Ce/Ue)}let se=[];for(let ue=0,ve=L.length,ce=ve-1,Ie=ue+1;ue<ve;ue++,ce++,Ie++)ce===ve&&(ce=0),Ie===ve&&(Ie=0),se[ue]=G(L[ue],L[ce],L[Ie]);let Z=[],B,V=se.concat();for(let ue=0,ve=k;ue<ve;ue++){let ce=I[ue];B=[];for(let Ie=0,Ce=ce.length,Ue=Ce-1,ze=Ie+1;Ie<Ce;Ie++,Ue++,ze++)Ue===Ce&&(Ue=0),ze===Ce&&(ze=0),B[Ie]=G(ce[Ie],ce[Ue],ce[ze]);Z.push(B),V=V.concat(B)}let me;if(f===0)me=Fr.triangulateShape(L,I);else{let ue=[],ve=[];for(let ce=0;ce<f;ce++){let Ie=ce/f,Ce=p*Math.cos(Ie*Math.PI/2),Ue=g*Math.sin(Ie*Math.PI/2)+v;for(let ze=0,Qe=L.length;ze<Qe;ze++){let tt=z(L[ze],se[ze],Ue);ae(tt.x,tt.y,-Ce),Ie===0&&ue.push(tt)}for(let ze=0,Qe=k;ze<Qe;ze++){let tt=I[ze];B=Z[ze];let ct=[];for(let H=0,wt=tt.length;H<wt;H++){let Ye=z(tt[H],B[H],Ue);ae(Ye.x,Ye.y,-Ce),Ie===0&&ct.push(Ye)}Ie===0&&ve.push(ct)}}me=Fr.triangulateShape(ue,ve)}let q=me.length,W=g+v;for(let ue=0;ue<Y;ue++){let ve=c?z(P[ue],V[ue],W):P[ue];_?(y.copy(E.normals[0]).multiplyScalar(ve.x),w.copy(E.binormals[0]).multiplyScalar(ve.y),S.copy(M[0]).add(y).add(w),ae(S.x,S.y,S.z)):ae(ve.x,ve.y,0)}for(let ue=1;ue<=u;ue++)for(let ve=0;ve<Y;ve++){let ce=c?z(P[ve],V[ve],W):P[ve];_?(y.copy(E.normals[ue]).multiplyScalar(ce.x),w.copy(E.binormals[ue]).multiplyScalar(ce.y),S.copy(M[ue]).add(y).add(w),ae(S.x,S.y,S.z)):ae(ce.x,ce.y,d/u*ue)}for(let ue=f-1;ue>=0;ue--){let ve=ue/f,ce=p*Math.cos(ve*Math.PI/2),Ie=g*Math.sin(ve*Math.PI/2)+v;for(let Ce=0,Ue=L.length;Ce<Ue;Ce++){let ze=z(L[Ce],se[Ce],Ie);ae(ze.x,ze.y,d+ce)}for(let Ce=0,Ue=I.length;Ce<Ue;Ce++){let ze=I[Ce];B=Z[Ce];for(let Qe=0,tt=ze.length;Qe<tt;Qe++){let ct=z(ze[Qe],B[Qe],Ie);_?ae(ct.x,ct.y+M[u-1].y,M[u-1].x+ce):ae(ct.x,ct.y,d+ce)}}}oe(),ge();function oe(){let ue=a.length/3;if(c){let ve=0,ce=Y*ve;for(let Ie=0;Ie<q;Ie++){let Ce=me[Ie];Se(Ce[2]+ce,Ce[1]+ce,Ce[0]+ce)}ve=u+f*2,ce=Y*ve;for(let Ie=0;Ie<q;Ie++){let Ce=me[Ie];Se(Ce[0]+ce,Ce[1]+ce,Ce[2]+ce)}}else{for(let ve=0;ve<q;ve++){let ce=me[ve];Se(ce[2],ce[1],ce[0])}for(let ve=0;ve<q;ve++){let ce=me[ve];Se(ce[0]+Y*u,ce[1]+Y*u,ce[2]+Y*u)}}r.addGroup(ue,a.length/3-ue,0)}function ge(){let ue=a.length/3,ve=0;he(L,ve),ve+=L.length;for(let ce=0,Ie=I.length;ce<Ie;ce++){let Ce=I[ce];he(Ce,ve),ve+=Ce.length}r.addGroup(ue,a.length/3-ue,1)}function he(ue,ve){let ce=ue.length;for(;--ce>=0;){let Ie=ce,Ce=ce-1;Ce<0&&(Ce=ue.length-1);for(let Ue=0,ze=u+f*2;Ue<ze;Ue++){let Qe=Y*Ue,tt=Y*(Ue+1),ct=ve+Ie+Qe,H=ve+Ce+Qe,wt=ve+Ce+tt,Ye=ve+Ie+tt;Oe(ct,H,wt,Ye)}}}function ae(ue,ve,ce){l.push(ue),l.push(ve),l.push(ce)}function Se(ue,ve,ce){Ae(ue),Ae(ve),Ae(ce);let Ie=a.length/3,Ce=x.generateTopUV(r,a,Ie-3,Ie-2,Ie-1);st(Ce[0]),st(Ce[1]),st(Ce[2])}function Oe(ue,ve,ce,Ie){Ae(ue),Ae(ve),Ae(Ie),Ae(ve),Ae(ce),Ae(Ie);let Ce=a.length/3,Ue=x.generateSideWallUV(r,a,Ce-6,Ce-3,Ce-2,Ce-1);st(Ue[0]),st(Ue[1]),st(Ue[3]),st(Ue[1]),st(Ue[2]),st(Ue[3])}function Ae(ue){a.push(l[ue*3+0]),a.push(l[ue*3+1]),a.push(l[ue*3+2])}function st(ue){n.push(ue.x),n.push(ue.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Wm(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new As[a.type]().fromJSON(a)),new dd(r,t.options)}},Vm={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],u=t[a*3+1];return[new pe(n,s),new pe(o,l),new pe(h,u)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],u=t[r*3+1],d=t[r*3+2],c=t[a*3],p=t[a*3+1],g=t[a*3+2],v=t[n*3],f=t[n*3+1],m=t[n*3+2];return Math.abs(o-u)<Math.abs(s-h)?[new pe(s,1-l),new pe(h,1-d),new pe(c,1-g),new pe(v,1-m)]:[new pe(o,1-l),new pe(u,1-d),new pe(p,1-g),new pe(f,1-m)]}};function Wm(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var vn=class pd extends gn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new pd(t.radius,t.detail)}},Xm=class fd extends $e{constructor(t=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=nt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],u=1/i,d=new C,c=new pe,p=new C,g=new C,v=new C,f=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-f,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:f=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=i;x++){let M=r+x*u*a,_=Math.sin(M),E=Math.cos(M);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*_,d.y=t[w].y,d.z=t[w].x*E,s.push(d.x,d.y,d.z),c.x=x/i,c.y=w/(t.length-1),o.push(c.x,c.y);let y=l[3*w+0]*_,S=l[3*w+1],A=l[3*w+0]*E;h.push(y,S,A)}}for(let x=0;x<i;x++)for(let M=0;M<t.length-1;M++){let _=M+x*t.length,E=_,w=_+t.length,y=_+t.length+1,S=_+1;n.push(E,w,S),n.push(y,S,w)}this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fd(t.points,t.segments,t.phiStart,t.phiLength)}},qm=class md extends gn{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new md(t.radius,t.detail)}},rr=class gd extends $e{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,u=l+1,d=t/o,c=i/l,p=[],g=[],v=[],f=[];for(let m=0;m<u;m++){let x=m*c-s;for(let M=0;M<h;M++){let _=M*d-n;g.push(_,-x,0),v.push(0,0,1),f.push(M/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let M=x+h*m,_=x+h*(m+1),E=x+1+h*(m+1),w=x+1+h*m;p.push(M,_,w),p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gd(t.width,t.height,t.widthSegments,t.heightSegments)}},jm=class vd extends $e{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],u=[],d=t,c=(i-t)/a,p=new C,g=new pe;for(let v=0;v<=a;v++){for(let f=0;f<=r;f++){let m=n+f/r*s;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,u.push(g.x,g.y)}d+=c}for(let v=0;v<a;v++){let f=v*(r+1);for(let m=0;m<r;m++){let x=m+f,M=x,_=x+r+1,E=x+r+2,w=x+1;o.push(M,_,w),o.push(_,E,w)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ym=class _d extends $e{constructor(t=new sd([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(n,3)),this.setAttribute("uv",new De(s,2));function h(u){let d=a.length/3,c=u.extractPoints(i),p=c.shape,g=c.holes;Fr.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let x=g[f];Fr.isClockWise(x)===!0&&(g[f]=x.reverse())}let v=Fr.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let x=g[f];p=p.concat(x)}for(let f=0,m=p.length;f<m;f++){let x=p[f];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let f=0,m=v.length;f<m;f++){let x=v[f],M=x[0]+d,_=x[1]+d,E=x[2]+d;r.push(M,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Zm(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new _d(r,t.curveSegments)}};function Zm(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Wl=class yd extends $e{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,u=[],d=new C,c=new C,p=[],g=[],v=[],f=[];for(let m=0;m<=r;m++){let x=[],M=m/r,_=s+M*o,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E),y=0;m===0&&s===0?y=.5/i:m===r&&l===Math.PI&&(y=-.5/i);for(let S=0;S<=i;S++){let A=S/i,P=a+A*n;d.x=-w*Math.cos(P),d.y=E,d.z=w*Math.sin(P),g.push(d.x,d.y,d.z),c.copy(d).normalize(),v.push(c.x,c.y,c.z),f.push(A+y,1-M),x.push(h++)}u.push(x)}for(let m=0;m<r;m++)for(let x=0;x<i;x++){let M=u[m][x+1],_=u[m][x],E=u[m+1][x],w=u[m+1][x+1];(m!==0||s>0)&&p.push(M,_,w),(m!==r-1||l<Math.PI)&&p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Jm=class xd extends gn{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new xd(t.radius,t.detail)}},Xl=class Md extends $e{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],d=[],c=new C,p=new C,g=new C;for(let v=0;v<=r;v++){let f=s+v/r*o;for(let m=0;m<=a;m++){let x=m/a*n;p.x=(t+i*Math.cos(f))*Math.cos(x),p.y=(t+i*Math.cos(f))*Math.sin(x),p.z=i*Math.sin(f),h.push(p.x,p.y,p.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),g.subVectors(p,c).normalize(),u.push(g.x,g.y,g.z),d.push(m/a),d.push(v/r)}}for(let v=1;v<=r;v++)for(let f=1;f<=a;f++){let m=(a+1)*v+f-1,x=(a+1)*(v-1)+f-1,M=(a+1)*(v-1)+f,_=(a+1)*v+f;l.push(m,x,_),l.push(x,M,_)}this.setIndex(l),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Md(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Km=class Sd extends $e{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],u=[],d=new C,c=new C,p=new C,g=new C,v=new C,f=new C,m=new C;for(let M=0;M<=r;++M){let _=M/r*n*Math.PI*2;x(_,n,s,t,p),x(_+.01,n,s,t,g),f.subVectors(g,p),m.addVectors(g,p),v.crossVectors(f,m),m.crossVectors(v,f),v.normalize(),m.normalize();for(let E=0;E<=a;++E){let w=E/a*Math.PI*2,y=-i*Math.cos(w),S=i*Math.sin(w);d.x=p.x+(y*m.x+S*v.x),d.y=p.y+(y*m.y+S*v.y),d.z=p.z+(y*m.z+S*v.z),l.push(d.x,d.y,d.z),c.subVectors(d,p).normalize(),h.push(c.x,c.y,c.z),u.push(M/r),u.push(E/a)}}for(let M=1;M<=r;M++)for(let _=1;_<=a;_++){let E=(a+1)*(M-1)+(_-1),w=(a+1)*M+(_-1),y=(a+1)*M+_,S=(a+1)*(M-1)+_;o.push(E,w,S),o.push(w,y,S)}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2));function x(M,_,E,w,y){let S=Math.cos(M),A=Math.sin(M),P=E/_*M,I=Math.cos(P);y.x=w*(2+I)*.5*S,y.y=w*(2+I)*A*.5,y.z=w*Math.sin(P)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sd(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},$m=class bd extends $e{constructor(t=new ad(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new C,l=new C,h=new pe,u=new C,d=[],c=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(p,2));function v(){for(let M=0;M<i;M++)f(M);f(n===!1?i:0),x(),m()}function f(M){u=t.getPointAt(M/i,u);let _=s.normals[M],E=s.binormals[M];for(let w=0;w<=a;w++){let y=w/a*Math.PI*2,S=Math.sin(y),A=-Math.cos(y);l.x=A*_.x+S*E.x,l.y=A*_.y+S*E.y,l.z=A*_.z+S*E.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=i;M++)for(let _=1;_<=a;_++){let E=(a+1)*(M-1)+(_-1),w=(a+1)*M+(_-1),y=(a+1)*M+_,S=(a+1)*(M-1)+_;g.push(E,w,S),g.push(w,y,S)}}function x(){for(let M=0;M<=i;M++)for(let _=0;_<=a;_++)h.x=M/i,h.y=_/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new bd(new As[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Qm=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new C,a=new C;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let u=o[l],d=u.start,c=u.count;for(let p=d,g=d+c;p<g;p+=3)for(let v=0;v<3;v++){let f=s.getX(p+v),m=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,f),a.fromBufferAttribute(n,m),Ic(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,u=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,u),Ic(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ic(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var OM=Object.freeze({__proto__:null,BoxGeometry:Ca,CapsuleGeometry:lm,CircleGeometry:hm,ConeGeometry:mn,CylinderGeometry:Ls,DodecahedronGeometry:cm,EdgesGeometry:um,ExtrudeGeometry:Gm,IcosahedronGeometry:vn,LatheGeometry:Xm,OctahedronGeometry:qm,PlaneGeometry:rr,PolyhedronGeometry:gn,RingGeometry:jm,ShapeGeometry:Ym,SphereGeometry:Wl,TetrahedronGeometry:Jm,TorusGeometry:Xl,TorusKnotGeometry:Km,TubeGeometry:$m,WireframeGeometry:Qm});function Ra(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Pc(a))a.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Pc(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ri(e){let t={};for(let i=0;i<e.length;i++){let r=Ra(e[i]);for(let a in r)t[a]=r[a]}return t}function Pc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function e0(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Ed(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ht.workingColorSpace}var ql={clone:Ra,merge:ri},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new C().fromArray(r.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new He().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},r0=class extends vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ds=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wd=class extends Vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},a0=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},n0=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function da(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ns(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _n=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},s0=class extends _n{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case $h:a=e,s=2*t-i;break;case Qh:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case $h:n=e,o=2*i-t;break;case Qh:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,c=this._weightNext,p=(i-t)/(r-t),g=p*p,v=g*p,f=-d*v+2*d*g-d*p,m=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*p+1,x=(-1-c)*v+(1.5+c)*g+.5*p,M=c*v-c*g;for(let _=0;_!==s;++_)a[_]=f*n[h+_]+m*n[l+_]+x*n[o+_]+M*n[u+_];return a}},o0=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*u+n[o+d]*h;return a}},l0=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},h0=class extends _n{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(r-t),g=1-p;for(let v=0;v!==s;++v)a[v]=n[l+v]*g+n[o+v]*p;return a}let d=s*2,c=e-1;for(let p=0;p!==s;++p){let g=n[l+p],v=n[o+p],f=c*d+p*2,m=u[f],x=u[f+1],M=e*d+p*2,_=h[M],E=h[M+1],w=u0(i,t,m,_,r);a[p]=Td(w,g,x,E,v)}return a}};function Td(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function c0(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function u0(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Td(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=c0(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ns(e.settings)&&(i.settings={inTangents:da(e.settings.inTangents,Array),outTangents:da(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new l0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new o0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new h0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ns(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ns(this.settings)&&(Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Xe("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Cf(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lo,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let u=s*i,d=u-i,c=u+i;for(let p=0;p!==i;++p){let g=t[u+p];if(g!==t[d+p]||g!==t[c+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*i,d=n*i;for(let c=0;c!==i;++c)t[d+c]=t[u+c]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ns(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Lc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Dc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=wl;var yn=class extends Gi{constructor(e,t,i){super(e,t,i)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=Ss;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var d0=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}};d0.prototype.ValueTypeName="color";var p0=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}};p0.prototype.ValueTypeName="number";var f0=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Dt.slerpFlat(a,0,n,l-s,n,l,o);return a}},Ad=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new f0(this.times,this.values,this.getValueSize(),e)}};Ad.prototype.ValueTypeName="quaternion";Ad.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends Gi{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="string";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=Ss;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var m0=class extends Gi{constructor(e,t,i,r){super(e,t,i,r)}};m0.prototype.ValueTypeName="vector";var Fo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Nc(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Nc(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Nc(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var g0=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let c=l[u],p=l[u+1];if(c.global&&(c.lastIndex=0),c.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new g0,jl=class{constructor(e){this.manager=e!==void 0?e:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new WeakMap,_0=class extends jl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Fo.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let u=pa.get(n);u===void 0&&(u=[],pa.set(n,u)),u.push({onLoad:t,onError:r})}return n}let s=ln("img");function o(){h(),t&&t(this);let u=pa.get(this)||[];for(let d=0;d<u.length;d++){let c=u[d];c.onLoad&&c.onLoad(this)}pa.delete(this),a.manager.itemEnd(e)}function l(u){h(),r&&r(u),Fo.remove(`image:${e}`);let d=pa.get(this)||[];for(let c=0;c<d.length;c++){let p=d[c];p.onError&&p.onError(u)}pa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Fo.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}};var Rd=class extends jl{constructor(e){super(e)}load(e,t,i,r){let a=new ai,n=new _0(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Yl=class extends ui{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},FM=class extends Yl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bo=new He,Uc=new C,Oc=new C,Cd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bo,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===on||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ss=new C,os=new Dt,Ui=new C,Zl=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ss,os,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,os,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ss,os,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,os,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gr=new C,Fc=new pe,Bc=new pe,Ri=class extends Zl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,Fc,Bc),t.subVectors(Bc,Fc)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var y0=class extends Cd{constructor(){super(new Ri(90,1,.5,500)),this.isPointLightShadow=!0}},Id=class extends Yl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pd=class extends Zl{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},x0=class extends Cd{constructor(){super(new Pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},BM=class extends Yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new x0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zM=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var HM=new He,kM=new He,GM=new He;var fa=-90,ma=1,Cl=class extends ui{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ri(fa,ma,e,t);r.layers=this.layers,this.add(r);let a=new Ri(fa,ma,e,t);a.layers=this.layers,this.add(a);let n=new Ri(fa,ma,e,t);n.layers=this.layers,this.add(n);let s=new Ri(fa,ma,e,t);s.layers=this.layers,this.add(s);let o=new Ri(fa,ma,e,t);o.layers=this.layers,this.add(o);let l=new Ri(fa,ma,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===on)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,c),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},M0=class extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var VM=new C,WM=new Dt,XM=new C,qM=new C,jM=new C;var YM=new C,ZM=new Dt,JM=new C,KM=new C;var Jl="\\[\\]\\.:\\/",S0=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",b0="[^"+Jl.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Kl),w0=/(WCOD+)?/.source.replace("WCOD",b0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),R0=new RegExp("^"+E0+w0+T0+A0+"$"),C0=["material","materials","bones","map"],I0=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class _a{constructor(t,i,r){this.path=i,this.parsedPath=r||_a.parseTrackName(i),this.node=_a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new _a.Composite(t,i,r):new _a(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let i=R0.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);C0.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=_a.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;Xe("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=I0;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $M=new Float32Array(1);var zc=new He,QM=class{constructor(e,t,i=0,r=1/0){this.ray=new fn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zc),this}intersectObject(e,t=!0,i=[]){return Il(e,this,i,t),i.sort(Hc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Il(e[r],this,i,t);return i.sort(Hc),i}};function Hc(e,t){return e.distance-t.distance}function Il(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Il(n[s],t,i,!0)}}var eS=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},tS=new pe;var iS=new C,rS=new C,aS=new C,nS=new C,sS=new C,oS=new C,lS=new C;var hS=new C;var cS=new C,uS=new He,dS=new He;var pS=new C,fS=new xe,mS=new xe;var gS=new C,vS=new C,_S=new C;var yS=new C,xS=new Zl;var MS=new Pi;var SS=new C;function kc(e,t,i,r){let a=P0(r);switch(i){case Eu:return e*t;case pn:return e*t/a.components*a.byteLength;case Fl:return e*t/a.components*a.byteLength;case zr:return e*t*2/a.components*a.byteLength;case Bl:return e*t*2/a.components*a.byteLength;case wu:return e*t*3/a.components*a.byteLength;case Bt:return e*t*4/a.components*a.byteLength;case zl:return e*t*4/a.components*a.byteLength;case us:case ds:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ps:case fs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Jo:case $o:return Math.max(e,16)*Math.max(t,8)/4;case Zo:case Ko:return Math.max(e,8)*Math.max(t,8)/2;case Qo:case el:case il:case rl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tl:case xs:case al:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yl:case xl:case Ml:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sl:case bl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ms:case El:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function P0(e){switch(e){case gi:case xu:return{byteLength:1,components:1};case sn:case Mu:case Hi:return{byteLength:2,components:1};case Ul:case Ol:return{byteLength:2,components:4};case zi:case Nl:case Ci:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ld(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function L0(e){let t=new WeakMap;function i(o,l){let h=o.array,u=o.usage,d=h.byteLength,c=e.createBuffer();e.bindBuffer(l,c),e.bufferData(l,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,h){let u=l.array,d=l.updateRanges;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,u);else{d.sort((p,g)=>p.start-g.start);let c=0;for(let p=1;p<d.length;p++){let g=d[c],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++c,d[c]=v)}d.length=c+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];e.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,q0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,j0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,v1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,H1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,k1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,K1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ev=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:U0,alphamap_pars_fragment:O0,alphatest_fragment:F0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:H0,batching_pars_vertex:k0,batching_vertex:G0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:$0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ig,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:ng,emissivemap_fragment:sg,emissivemap_pars_fragment:og,colorspace_fragment:lg,colorspace_pars_fragment:hg,envmap_fragment:cg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Eg,envmap_vertex:fg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:vg,fog_pars_fragment:_g,gradientmap_pars_fragment:yg,lightmap_pars_fragment:xg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:kg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:jg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:$g,normal_pars_vertex:Qg,normal_vertex:e1,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:n1,opaque_fragment:s1,packing:o1,premultiplied_alpha_fragment:l1,project_vertex:h1,dithering_fragment:c1,dithering_pars_fragment:u1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:v1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:x1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:b1,tonemapping_fragment:E1,tonemapping_pars_fragment:w1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:R1,uv_pars_vertex:C1,uv_vertex:I1,worldpos_vertex:P1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:O1,cube_frag:F1,depth_vert:B1,depth_frag:z1,distance_vert:H1,distance_frag:k1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:j1,meshlambert_vert:Y1,meshlambert_frag:Z1,meshmatcap_vert:J1,meshmatcap_frag:K1,meshnormal_vert:$1,meshnormal_frag:Q1,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:iv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:nv,points_vert:sv,points_frag:ov,shadow_vert:lv,shadow_frag:hv,sprite_vert:cv,sprite_frag:uv},Te={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Fi={basic:{uniforms:ri([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ri([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ri([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ri([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ri([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new xe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ri([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ri([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ri([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ri([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ri([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ri([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:ri([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:ri([Te.lights,Te.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fi.physical={uniforms:ri([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ls={r:0,b:0,g:0},dv=new He,Dd=new je;Dd.set(-1,0,0,0,1,0,0,0,1);function pv(e,t,i,r,a,n){let s=new xe(0),o=a===!0?0:1,l,h,u=null,d=0,c=null;function p(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let _=x.backgroundBlurriness>0;M=t.get(M,_)}return M}function g(x){let M=!1,_=p(x);_===null?f(s,o):_&&_.isColor&&(f(_,1),M=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,n):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(x,M){let _=p(M);_&&_.isCubeTexture?(h===void 0&&(h=new It(new Ca(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Ra(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Dd),h.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,(u!==_||d!==_.version||c!==e.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,c=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new It(new rr(2,2),new vi({name:"BackgroundMaterial",uniforms:Ra(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||c!==e.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,c=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,M){x.getRGB(ls,Ed(e)),i.buffers.color.setClear(ls.r,ls.g,ls.b,M,n)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,M=1){s.set(x),o=M,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,f(s,o)},render:g,addToRenderList:v,dispose:m}}function fv(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=c(null),n=a,s=!1;function o(I,D,k,L,z){let Y=!1,G=d(I,L,k,D);n!==G&&(n=G,h(n.object)),Y=p(I,L,k,z),Y&&g(I,L,k,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(Y||s)&&(s=!1,_(I,D,k,L),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function h(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function d(I,D,k,L){let z=L.wireframe===!0,Y=r[D.id];Y===void 0&&(Y={},r[D.id]=Y);let G=I.isInstancedMesh===!0?I.id:0,se=Y[G];se===void 0&&(se={},Y[G]=se);let Z=se[k.id];Z===void 0&&(Z={},se[k.id]=Z);let B=Z[z];return B===void 0&&(B=c(l()),Z[z]=B),B}function c(I){let D=[],k=[],L=[];for(let z=0;z<i;z++)D[z]=0,k[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,D,k,L){let z=n.attributes,Y=D.attributes,G=0,se=k.getAttributes();for(let Z in se)if(se[Z].location>=0){let B=z[Z],V=Y[Z];if(V===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;G++}return n.attributesNum!==G||n.index!==L}function g(I,D,k,L){let z={},Y=D.attributes,G=0,se=k.getAttributes();for(let Z in se)if(se[Z].location>=0){let B=Y[Z];B===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(B=I.instanceColor));let V={};V.attribute=B,B&&B.data&&(V.data=B.data),z[Z]=V,G++}n.attributes=z,n.attributesNum=G,n.index=L}function v(){let I=n.newAttributes;for(let D=0,k=I.length;D<k;D++)I[D]=0}function f(I){m(I,0)}function m(I,D){let k=n.newAttributes,L=n.enabledAttributes,z=n.attributeDivisors;k[I]=1,L[I]===0&&(e.enableVertexAttribArray(I),L[I]=1),z[I]!==D&&(e.vertexAttribDivisor(I,D),z[I]=D)}function x(){let I=n.newAttributes,D=n.enabledAttributes;for(let k=0,L=D.length;k<L;k++)D[k]!==I[k]&&(e.disableVertexAttribArray(k),D[k]=0)}function M(I,D,k,L,z,Y,G){G===!0?e.vertexAttribIPointer(I,D,k,z,Y):e.vertexAttribPointer(I,D,k,L,z,Y)}function _(I,D,k,L){v();let z=L.attributes,Y=k.getAttributes(),G=D.defaultAttributeValues;for(let se in Y){let Z=Y[se];if(Z.location>=0){let B=z[se];if(B===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){let V=B.normalized,me=B.itemSize,q=t.get(B);if(q===void 0)continue;let W=q.buffer,oe=q.type,ge=q.bytesPerElement,he=oe===e.INT||oe===e.UNSIGNED_INT||B.gpuType===Nl;if(B.isInterleavedBufferAttribute){let ae=B.data,Se=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Oe=B.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ae=0;Ae<Z.locationSize;Ae++)m(Z.location+Ae,ae.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)f(Z.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,W);for(let Ae=0;Ae<Z.locationSize;Ae++)M(Z.location+Ae,me/Z.locationSize,oe,V,Se*ge,(Oe+me/Z.locationSize*Ae)*ge,he)}else{if(B.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)m(Z.location+ae,B.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ae=0;ae<Z.locationSize;ae++)f(Z.location+ae);e.bindBuffer(e.ARRAY_BUFFER,W);for(let ae=0;ae<Z.locationSize;ae++)M(Z.location+ae,me/Z.locationSize,oe,V,me*ge,me/Z.locationSize*ae*ge,he)}}else if(G!==void 0){let V=G[se];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(Z.location,V);break;case 3:e.vertexAttrib3fv(Z.location,V);break;case 4:e.vertexAttrib4fv(Z.location,V);break;default:e.vertexAttrib1fv(Z.location,V)}}}}x()}function E(){A();for(let I in r){let D=r[I];for(let k in D){let L=D[k];for(let z in L){let Y=L[z];for(let G in Y)u(Y[G].object),delete Y[G];delete L[z]}}delete r[I]}}function w(I){if(r[I.id]===void 0)return;let D=r[I.id];for(let k in D){let L=D[k];for(let z in L){let Y=L[z];for(let G in Y)u(Y[G].object),delete Y[G];delete L[z]}}delete r[I.id]}function y(I){for(let D in r){let k=r[D];for(let L in k){let z=k[L];if(z[I.id]===void 0)continue;let Y=z[I.id];for(let G in Y)u(Y[G].object),delete Y[G];delete z[I.id]}}}function S(I){for(let D in r){let k=r[D],L=I.isInstancedMesh===!0?I.id:0,z=k[L];if(z!==void 0){for(let Y in z){let G=z[Y];for(let se in G)u(G[se].object),delete G[se];delete z[Y]}delete k[L],Object.keys(k).length===0&&delete r[D]}}}function A(){P(),s=!0,n!==a&&(n=a,h(n.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function mv(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,u){u!==0&&(e.drawArraysInstanced(r,l,h,u),i.update(h,r,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,u);let d=0;for(let c=0;c<u;c++)d+=h[c];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function gv(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(y){return!(y!==Bt&&r.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==gi&&y!==Ci&&!S&&r.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",u=l(h);u!==h&&(qe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:w}}function vv(e){let t=this,i=null,r=0,a=!1,n=!1,s=new vr,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let p=d.length!==0||c||r!==0||a;return a=c,r=d.length,p},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,c){i=u(d,c,0)},this.setState=function(d,c,p){let g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=e.get(d);if(!a||g===null||g.length===0||n&&!f)n?u(null):h();else{let x=n?0:r,M=x*4,_=m.clippingState||null;l.value=_,_=u(g,c,M,p);for(let E=0;E!==M;++E)_[E]=i[E];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(d,c,p,g){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,x=c.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,_=p;M!==v;++M,_+=4)s.copy(d[M]).applyMatrix4(x,o),s.normal.toArray(f,_),f[_+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var $l=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ca(5,5,5),a=new vi({name:"CubemapFromEquirect",uniforms:Ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:ya});a.uniforms.tEquirect.value=t;let n=new It(r,a),s=t.minFilter;return t.minFilter===ci&&(t.minFilter=Rt),new Cl(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Gc=256,_v=3,yv=20,Nd=256,Ud=16,xv=3,Mv=new C,Sv=new xe,Vc=class Od{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cl(1,10,null),this._boxMesh=new It(new Ca(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=Mv}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,c=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Sv));let f=new Cl(r,a,u);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Gc,Nf(t))}_fromTexture(t,i){t.mapping===Sa||t.mapping===nn?this._setSize(t.image.length===0?Gc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Wc(t,!1,!1),r=Math.log2(t)-_v;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Wc(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,n=this._cubeCamera;a.material=r,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Sa||t.mapping===nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xc()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=Ev());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Ud);for(let s=0;s<=r;s++){let o=Od.lodToRoughness(s,r);if(s>r-xv)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Nd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=wv());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(n,0,r)}};function Wc(e,t,i){return new $l(e,{minFilter:ci,generateMipmaps:t,type:Hi,colorSpace:Es,depthBuffer:i})}function Mn(e,t,i){return new vi({name:e,uniforms:t,vertexShader:it.cube_vert,fragmentShader:i,side:Jt,blending:ya,depthTest:!1,depthWrite:!1})}function bv(){return Mn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ev(){return Mn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ud}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wv(){return Mn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Xc(){return Mn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qc(){return Mn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tv(e){let t=new WeakMap,i=new WeakMap,r=null;function a(c,p=!1){return c==null?null:p?s(c):n(c)}function n(c){if(c&&c.isTexture){let p=c.mapping;if(p===no||p===so)if(t.has(c)){let g=t.get(c).texture;return o(g,c.mapping)}else{let g=c.image;if(g&&g.height>0){let v=new $l(g.height);return v.fromEquirectangularTexture(e,c),t.set(c,v),c.addEventListener("dispose",h),o(v.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let p=c.mapping,g=p===no||p===so,v=p===Sa||p===nn;if(g||v){let f=i.get(c),m=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return r===null&&(r=new Vc(e)),f=g?r.fromEquirectangular(c,f):r.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,i.set(c,f),f.texture;if(f!==void 0)return f.texture;{let x=c.image;return g&&x&&x.height>0||v&&x&&l(x)?(r===null&&(r=new Vc(e)),f=g?r.fromEquirectangular(c):r.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,i.set(c,f),c.addEventListener("dispose",u),f.texture):null}}}return c}function o(c,p){return p===no?c.mapping=Sa:p===so&&(c.mapping=nn),c}function l(c){let p=0,g=6;for(let v=0;v<g;v++)c[v]!==void 0&&p++;return p===g}function h(c){let p=c.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(c){let p=c.target;p.removeEventListener("dispose",u);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Av(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ms("WebGLRenderer: "+r+" extension not supported."),a}}}function Rv(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(g=>delete a[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete a[g.id],s.unregister(g);let v=n.get(g);v&&(t.remove(v),n.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function h(g,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),s.register(v,v.id,v),i.memory.geometries++),v}function u(g){let v=g.attributes;for(let f in v)t.update(v[f],e.ARRAY_BUFFER)}function d(g){let v=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let x=v!==null?v.array.length:f.array.length/3-1,M=f.count>=65535?zu:Bu,_=new M(Math.ceil(x/3)*6,1),E=_.array;if(v!==null){let y=v.array;m=v.version;for(let S=0,A=0;S<x;S+=3){let P=y[S+0],I=y[S+1],D=y[S+2];E[A++]=P,E[A++]=I,E[A++]=I,E[A++]=D,E[A++]=D,E[A++]=P}}else{m=f.version;for(let y=0,S=0;y<x;y+=3){let A=y+0,P=y+1,I=y+2;E[S++]=A,E[S++]=P,E[S++]=P,E[S++]=I,E[S++]=I,E[S++]=A}}_.version=m;let w=n.get(g);w&&t.remove(w),n.set(g,_)}function c(g){let v=n.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&d(g)}else d(g);return n.get(g)}function p(){for(let g in a){let v=a[g].deref();v!==void 0&&l(v)}}return{get:h,update:u,getWireframeAttribute:c,dispose:p}}function Cv(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,c){e.drawElements(r,c,n,d*s),i.update(c,r,1)}function h(d,c,p){p!==0&&(e.drawElementsInstanced(r,c,n,d*s,p),i.update(c,r,p))}function u(d,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,c,0,n,d,0,p);let g=0;for(let v=0;v<p;v++)g+=c[v];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Iv(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Xe("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Pv(e,t,i){let r=new WeakMap,a=new _t;function n(s,o,l){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,c=r.get(o);if(c===void 0||c.count!==d){let p=function(){S.dispose(),r.delete(o),o.removeEventListener("dispose",p)};c!==void 0&&c.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;g===!0&&(_=1),v===!0&&(_=2),f===!0&&(_=3);let E=o.attributes.position.count*_,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let y=new Float32Array(E*w*4*d),S=new Du(y,E,w,d);S.type=Ci,S.needsUpdate=!0;let A=_*4;for(let P=0;P<d;P++){let I=m[P],D=x[P],k=M[P],L=E*w*4*P;for(let z=0;z<I.count;z++){let Y=z*A;g===!0&&(a.fromBufferAttribute(I,z),y[L+Y+0]=a.x,y[L+Y+1]=a.y,y[L+Y+2]=a.z,y[L+Y+3]=0),v===!0&&(a.fromBufferAttribute(D,z),y[L+Y+4]=a.x,y[L+Y+5]=a.y,y[L+Y+6]=a.z,y[L+Y+7]=0),f===!0&&(a.fromBufferAttribute(k,z),y[L+Y+8]=a.x,y[L+Y+9]=a.y,y[L+Y+10]=a.z,y[L+Y+11]=k.itemSize===4?a.w:1)}}c={count:d,texture:S,size:new pe(E,w)},r.set(o,c),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:n}}function Lv(e,t,i,r,a){let n=new WeakMap;function s(h){let u=a.render.frame,d=h.geometry,c=t.get(h,d);if(n.get(c)!==u&&(t.update(c),n.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==u&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;n.get(p)!==u&&(p.update(),n.set(p,u))}return c}function o(){n=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),r.releaseStatesOfObject(u),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:o}}var Dv={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function Nv(e,t,i,r,a,n){let s=new Bi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new $e;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new r0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new It(u,d),p=new Pd(-1,1,1,-1,0,1),g=null,v=null,f=!1,m,x=null,M=[],_=!1;this.setSize=function(E,w){s.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let y=0;y<M.length;y++){let S=M[y];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let w=s.width,y=s.height;M.length>0&&o===null&&(o=new Bi(w,y,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Bi(w,y,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let S=a===!0&&M.some(A=>A.needsDepthTexture===!0);S!==(s.depthTexture!==null)&&(S===!0&&h===null&&(h=new Ta(w,y),n===!0&&(h.format=_r,h.type=ba)),s.dispose(),s.depthTexture=S?h:null,s.resolveDepthBuffer=S,s.storeMultisampledDepthBuffer=S);for(let A=0;A<M.length;A++){let P=M[A];P.setSize&&P.setSize(w,y),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(E,w){if(f||E.toneMapping===Qi&&M.length===0)return!1;if(x=w,w!==null){let y=w.width,S=w.height;(s.width!==y||s.height!==S)&&this.setSize(y,S)}return _===!1&&E.setRenderTarget(s),m=E.toneMapping,E.toneMapping=Qi,!0},this.hasRenderPass=function(){return _},this.end=function(E,w){E.toneMapping=m,f=!0;let y=s,S=o;for(let A=0;A<M.length;A++){let P=M[A];P.enabled!==!1&&(P.render(E,S,y,w),P.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,d.defines={},ht.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");let A=Dv[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(x),E.render(c,p),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Fd=new ai,Bd=new Ta(1,1),zd=new qu(1),Hd=new Du,kd=new Hf,Gd=new Xu,jc=[],Yc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),Kc=new Float32Array(4);function Ia(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=jc[a];if(n===void 0&&(n=new Float32Array(a),jc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ht(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function kt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Ns(e,t){let i=Yc[t];i===void 0&&(i=new Int32Array(t),Yc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Uv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Ov(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ht(i,t))return;e.uniform2fv(this.addr,t),kt(i,t)}}function Fv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ht(i,t))return;e.uniform3fv(this.addr,t),kt(i,t)}}function Bv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ht(i,t))return;e.uniform4fv(this.addr,t),kt(i,t)}}function zv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ht(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),kt(i,t)}else{if(Ht(i,r))return;Kc.set(r),e.uniformMatrix2fv(this.addr,!1,Kc),kt(i,r)}}function Hv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ht(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),kt(i,t)}else{if(Ht(i,r))return;Jc.set(r),e.uniformMatrix3fv(this.addr,!1,Jc),kt(i,r)}}function kv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ht(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),kt(i,t)}else{if(Ht(i,r))return;Zc.set(r),e.uniformMatrix4fv(this.addr,!1,Zc),kt(i,r)}}function Gv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Vv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ht(i,t))return;e.uniform2iv(this.addr,t),kt(i,t)}}function Wv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ht(i,t))return;e.uniform3iv(this.addr,t),kt(i,t)}}function Xv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ht(i,t))return;e.uniform4iv(this.addr,t),kt(i,t)}}function qv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function jv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ht(i,t))return;e.uniform2uiv(this.addr,t),kt(i,t)}}function Yv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ht(i,t))return;e.uniform3uiv(this.addr,t),kt(i,t)}}function Zv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ht(i,t))return;e.uniform4uiv(this.addr,t),kt(i,t)}}function Us(e){return e.version===0&&(e.compareFunction=Ru,e.needsUpdate=!0),e}function Jv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Us(Bd):n=Fd,i.setTexture2D(t||n,a)}function Kv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||kd,a)}function $v(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Us(zd):n=Gd,i.setTextureCube(t||n,a)}function Qv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Hd,a)}function e_(e){switch(e){case 5126:return Uv;case 35664:return Ov;case 35665:return Fv;case 35666:return Bv;case 35674:return zv;case 35675:return Hv;case 35676:return kv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return jv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Qv}}function t_(e,t){e.uniform1fv(this.addr,t)}function i_(e,t){let i=Ia(t,this.size,2);e.uniform2fv(this.addr,i)}function r_(e,t){let i=Ia(t,this.size,3);e.uniform3fv(this.addr,i)}function a_(e,t){let i=Ia(t,this.size,4);e.uniform4fv(this.addr,i)}function n_(e,t){let i=Ia(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function s_(e,t){let i=Ia(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function o_(e,t){let i=Ia(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function l_(e,t){e.uniform1iv(this.addr,t)}function h_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function u_(e,t){e.uniform4iv(this.addr,t)}function d_(e,t){e.uniform1uiv(this.addr,t)}function p_(e,t){e.uniform2uiv(this.addr,t)}function f_(e,t){e.uniform3uiv(this.addr,t)}function m_(e,t){e.uniform4uiv(this.addr,t)}function g_(e,t,i){let r=this.cache,a=t.length,n=Ns(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Us(Bd):s=Fd;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function v_(e,t,i){let r=this.cache,a=t.length,n=Ns(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||kd,n[s])}function __(e,t,i){let r=this.cache,a=t.length,n=Ns(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Us(zd):s=Gd;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function y_(e,t,i){let r=this.cache,a=t.length,n=Ns(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Hd,n[s])}function x_(e){switch(e){case 5126:return t_;case 35664:return i_;case 35665:return r_;case 35666:return a_;case 35674:return n_;case 35675:return s_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return h_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return p_;case 36295:return f_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return y_}}var M_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},S_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},b_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},zo=/(\w+)(\])?(\[|\.)?/g;function $c(e,t){e.seq.push(t),e.map[t.id]=t}function E_(e,t,i){let r=e.name,a=r.length;for(zo.lastIndex=0;;){let n=zo.exec(r),s=zo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){$c(i,h===void 0?new M_(o,e,t):new S_(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new b_(o),$c(i,u)),i=u}}}var ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);E_(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Qc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var w_=37297,T_=0;function A_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var eu=new je;function R_(e){ht._getMatrix(eu,ht.workingColorSpace,e);let t=`mat3( ${eu.elements.map(i=>i.toFixed(4))} )`;switch(ht.getTransfer(e)){case ws:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function tu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+A_(e.getShaderSource(t),s)}else return a}function C_(e,t){let i=R_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[du]:"Linear",[pu]:"Reinhard",[fu]:"Cineon",[mu]:"ACESFilmic",[vu]:"AgX",[_u]:"Neutral",[gu]:"Custom"};function P_(e,t){let i=I_[t];return i===void 0?(qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var hs=new C;function L_(){ht.getLuminanceCoefficients(hs);let e=hs.x.toFixed(4),t=hs.y.toFixed(4),i=hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function N_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function U_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Qa(e){return e!==""}function iu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ru(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(e){return e.replace(O_,F_)}function F_(e,t){let i=it[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pl(i)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(e){return e.replace(B_,z_)}function z_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function nu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var H_={[cs]:"SHADOWMAP_TYPE_PCF",[Ka]:"SHADOWMAP_TYPE_VSM"};function k_(e){return H_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[nn]:"ENVMAP_MODE_REFRACTION"};function V_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function X_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":W_[e.combine]||"ENVMAP_BLENDING_NONE"}function q_(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=k_(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=V_(i),d=X_(i),c=D_(i),p=N_(n),g=a.createProgram(),v,f,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Qa).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Qa).join(`
`),f.length>0&&(f+=`
`)):(v=[nu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),f=[nu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Qi?"#define TONE_MAPPING":"",i.toneMapping!==Qi?it.tonemapping_pars_fragment:"",i.toneMapping!==Qi?P_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,C_("linearToOutputTexel",i.outputColorSpace),L_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Qa).join(`
`)),s=Pl(s),s=iu(s,i),s=ru(s,i),o=Pl(o),o=iu(o,i),o=ru(o,i),s=au(s),o=au(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",i.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+v+s,M=m+f+o,_=Qc(a,a.VERTEX_SHADER,x),E=Qc(a,a.FRAGMENT_SHADER,M);a.attachShader(g,_),a.attachShader(g,E),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function w(P){if(e.debug.checkShaderErrors){let I=a.getProgramInfoLog(g)||"",D=a.getShaderInfoLog(_)||"",k=a.getShaderInfoLog(E)||"",L=I.trim(),z=D.trim(),Y=k.trim(),G=!0,se=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,_,E);else{let Z=tu(a,_,"vertex"),B=tu(a,E,"fragment");Xe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+Z+`
`+B)}else L!==""?qe("WebGLProgram: Program Info Log:",L):(z===""||Y==="")&&(se=!1);se&&(P.diagnostics={runnable:G,programLog:L,vertexShader:{log:z,prefix:v},fragmentShader:{log:Y,prefix:f}})}a.deleteShader(_),a.deleteShader(E),y=new ys(a,g),S=U_(a,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(g,w_)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}var j_=0,Y_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Z_(e),t.set(e,i)),i}},Z_=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function J_(e){return e===zr||e===xs||e===Ms}function K_(e,t,i,r,a,n){let s=new kl,o=new Y_,l=new Set,h=[],u=new Map,d=r.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,A,P,I,D){let k=P.fog,L=I.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||z,Y),se=c[y.type],Z=r.precision;y.precision!==null&&(Z=r.getMaxPrecision(y.precision),Z!==y.precision&&qe("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,V=B!==void 0?B.length:0,me=0;L.morphAttributes.position!==void 0&&(me=1),L.morphAttributes.normal!==void 0&&(me=2),L.morphAttributes.color!==void 0&&(me=3);let q,W,oe,ge;if(se){let Le=Fi[se];q=Le.vertexShader,W=Le.fragmentShader}else{q=y.vertexShader,W=y.fragmentShader;let Le=o.getVertexShaderStage(y),Tt=o.getFragmentShaderStage(y);o.update(y,Le,Tt),oe=Le.id,ge=Tt.id}let he=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),Se=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,Ae=!!y.map,st=!!y.matcap,ue=!!G,ve=ue&&G.isPMREMTexture===!0,ce=!!y.aoMap,Ie=!!y.lightMap,Ce=!!y.bumpMap&&y.wireframe===!1,Ue=!!y.normalMap,ze=!!y.displacementMap,Qe=!!y.emissiveMap,tt=!!y.metalnessMap,ct=!!y.roughnessMap,H=y.anisotropy>0,wt=y.clearcoat>0,Ye=y.diffuseRoughness>0,St=y.dispersion>0,Me=y.retroreflectivity>0,ft=y.iridescence>0,Ve=y.sheen>0,j=y.transmission>0,ie=H&&!!y.anisotropyMap,T=wt&&!!y.clearcoatMap,b=wt&&!!y.clearcoatNormalMap,N=wt&&!!y.clearcoatRoughnessMap,J=Ye&&!!y.diffuseRoughnessMap,X=ft&&!!y.iridescenceMap,ee=ft&&!!y.iridescenceThicknessMap,re=Ve&&!!y.sheenColorMap,U=Ve&&!!y.sheenRoughnessMap,ne=!!y.specularMap,ye=!!y.specularColorMap,O=!!y.specularIntensityMap,Q=j&&!!y.transmissionMap,le=j&&!!y.thicknessMap,de=!!y.gradientMap,we=!!y.alphaMap,be=y.alphaTest>0,ke=!!y.alphaHash,fe=!!y.extensions,Ze=Qi;y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ze=e.toneMapping);let We=ve?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,lt={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:W,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:ge,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:Se,instancingColor:Se&&I.instanceColor!==null,instancingMorph:Se&&I.morphTexture!==null,outputColorSpace:he===null?e.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:st,envMap:ue,envMapMode:ue&&G.mapping,envMapPMREM:ve,envMapMaxLod:ve?We.length-1:null,envMapSize:ve?We[0].width:null,aoMap:ce,lightMap:Ie,bumpMap:Ce,normalMap:Ue,displacementMap:ze,emissiveMap:Qe,normalMapObjectSpace:Ue&&y.normalMapType===Mf,normalMapTangentSpace:Ue&&y.normalMapType===bs,packedNormalMap:Ue&&y.normalMapType===bs&&J_(y.normalMap.format),metalnessMap:tt,roughnessMap:ct,anisotropy:H,anisotropyMap:ie,clearcoat:wt,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:N,diffuseRoughness:Ye,diffuseRoughnessMap:J,dispersion:St,retroreflection:Me,iridescence:ft,iridescenceMap:X,iridescenceThicknessMap:ee,sheen:Ve,sheenColorMap:re,sheenRoughnessMap:U,specularMap:ne,specularColorMap:ye,specularIntensityMap:O,transmission:j,transmissionMap:Q,thicknessMap:le,gradientMap:de,opaque:y.transparent===!1&&y.blending===en&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:be,alphaHash:ke,combine:y.combine,mapUv:Ae&&p(y.map.channel),aoMapUv:ce&&p(y.aoMap.channel),lightMapUv:Ie&&p(y.lightMap.channel),bumpMapUv:Ce&&p(y.bumpMap.channel),normalMapUv:Ue&&p(y.normalMap.channel),displacementMapUv:ze&&p(y.displacementMap.channel),emissiveMapUv:Qe&&p(y.emissiveMap.channel),metalnessMapUv:tt&&p(y.metalnessMap.channel),roughnessMapUv:ct&&p(y.roughnessMap.channel),anisotropyMapUv:ie&&p(y.anisotropyMap.channel),clearcoatMapUv:T&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:X&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(y.sheenRoughnessMap.channel),specularMapUv:ne&&p(y.specularMap.channel),specularColorMapUv:ye&&p(y.specularColorMap.channel),specularIntensityMapUv:O&&p(y.specularIntensityMap.channel),transmissionMapUv:Q&&p(y.transmissionMap.channel),thicknessMapUv:le&&p(y.thicknessMap.channel),alphaMapUv:we&&p(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ue||H),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ae||we),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Le=>Le.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:Qe&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:fe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&y.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(f(S,y),m(S,y),S.push(e.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function f(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function x(y){let S=c[y.type],A;if(S){let P=Fi[S];A=ql.clone(P.uniforms)}else A=y.uniforms;return A}function M(y,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new q_(e,S,y,a),h.push(A),u.set(S,A)),A}function _(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:w}}function $_(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Q_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function su(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ou(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,g,v,f,m){let x=e[t];return x===void 0?(x={id:c.id,object:c,geometry:p,material:g,materialVariant:s(c),groupOrder:v,renderOrder:c.renderOrder,z:f,group:m},e[t]=x):(x.id=c.id,x.object=c,x.geometry=p,x.material=g,x.materialVariant=s(c),x.groupOrder=v,x.renderOrder=c.renderOrder,x.z=f,x.group=m),t++,x}function l(c,p,g,v,f,m,x){x.reversedDepth===!0&&(f=-f);let M=o(c,p,g,v,f,m);g.transmission>0?r.push(M):g.transparent===!0?a.push(M):i.push(M)}function h(c,p,g,v,f,m){let x=o(c,p,g,v,f,m);g.transmission>0?r.unshift(x):g.transparent===!0?a.unshift(x):i.unshift(x)}function u(c,p){i.length>1&&i.sort(c||Q_),r.length>1&&r.sort(p||su),a.length>1&&a.sort(p||su)}function d(){for(let c=t,p=e.length;c<p;c++){let g=e[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:u}}function ey(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new ou,e.set(r,[s])):a>=n.length?(s=new ou,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new C,color:new xe};break;case"SpotLight":i={position:new C,direction:new C,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new C,color:new xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new C,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":i={color:new xe,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=i,i}}}function iy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var ry=0;function ay(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ny(e){let t=new ty,i=iy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new C);let a=new C,n=new He,s=new He;function o(h){let u=0,d=0,c=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,x=0,M=0,_=0,E=0,w=0,y=0,S=0,A=0,P=0;h.sort(ay);for(let D=0,k=h.length;D<k;D++){let L=h[D],z=L.color,Y=L.intensity,G=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zr?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*Y,d+=z.g*Y,c+=z.b*Y;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(L.sh.coefficients[Z],Y);P++}else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,V=i.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),r.sunShadow[g]=V,r.sunShadowMap[g]=se;let me=B.getViewportCount();for(let q=0;q<me;q++)r.sunShadowMatrix[v+q]=B.getMatrix(q),r.sunShadowCascade[v+q]=B._cascadeData[q];v+=me,g++}r.sun[p]=Z,p++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,V=i.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,r.directionalShadow[f]=V,r.directionalShadowMap[f]=se,r.directionalShadowMatrix[f]=L.shadow.matrix,E++}r.directional[f]=Z,f++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(z).multiplyScalar(Y),Z.distance=G,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,r.spot[x]=Z;let B=L.shadow;if(L.map&&(r.spotLightMap[S]=L.map,S++,B.updateMatrices(L),L.castShadow&&A++),r.spotLightMatrix[x]=B.matrix,L.castShadow){let V=i.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,r.spotShadow[x]=V,r.spotShadowMap[x]=se,y++}x++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(z).multiplyScalar(Y),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),r.rectArea[M]=Z,M++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let B=L.shadow,V=i.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,r.pointShadow[m]=V,r.pointShadowMap[m]=se,r.pointShadowMatrix[m]=L.shadow.matrix,w++}r.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(Y),Z.groundColor.copy(L.groundColor).multiplyScalar(Y),r.hemi[_]=Z,_++}}M>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=c;let I=r.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==M||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==P)&&(r.sun.length=p,r.directional.length=f,r.spot.length=x,r.rectArea.length=M,r.point.length=m,r.hemi.length=_,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.directionalShadowMatrix.length=E,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+S-A,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=P,I.sunLength=p,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=M,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=P,r.version=ry++)}function l(h,u){let d=0,c=0,p=0,g=0,v=0,f=0,m=u.matrixWorldInverse;for(let x=0,M=h.length;x<M;x++){let _=h[x];if(_.isSunLight){let E=r.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let E=r.directional[c];E.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(m),c++}else if(_.isSpotLight){let E=r.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let E=r.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){let E=r.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let E=r.hemi[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:r}}function lu(e){let t=new ny(e),i=[],r=[],a=[];function n(d){u.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function h(d){t.setupView(i,d)}let u={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function sy(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new lu(e),t.set(a,[o])):n>=s.length?(o=new lu(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],cy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],hu=new He,Ja=new C,Ho=new C;function uy(e,t,i){let r=new wa,a=new pe,n=new pe,s=new _t,o=new a0,l=new n0,h={},u=i.maxTextureSize,d={[tr]:Jt,[Jt]:tr,[li]:li},c=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:oy,fragmentShader:ly}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new It(g,c),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let m=this.type;this.render=function(w,y,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===ef&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let A=e.getRenderTarget(),P=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),D=e.state;D.setBlending(ya),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=m!==this.type;k&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let Y=w[L],G=Y.shadow;if(G===void 0){qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let se=G.getFrameExtents();a.multiply(se),n.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/se.x),a.x=n.x*se.x,G.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/se.y),a.y=n.y*se.y,G.mapSize.y=n.y));let Z=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ka){if(Y.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Bi(a.x,a.y,{format:zr,type:Hi,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Ta(a.x,a.y,Ci),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=yr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt}else Y.isPointLight?(G.map=new $l(a.x),G.map.depthTexture=new qu(a.x,zi)):(G.map=new Bi(a.x,a.y),G.map.depthTexture=new Ta(a.x,a.y,zi)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=yr,this.type===cs?(G.map.depthTexture.compareFunction=Z?Au:Tu,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let B=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,S);let V=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let me=0;me<B;me++){let q=G.getCamera(me);if(Y.isPointLight){let W=G.camera,oe=G.matrix,ge=Y.distance||W.far;ge!==W.far&&(W.far=ge,W.updateProjectionMatrix()),Ja.setFromMatrixPosition(Y.matrixWorld),W.position.copy(Ja),Ho.copy(W.position),Ho.add(hy[me]),W.up.copy(cy[me]),W.lookAt(Ho),W.updateMatrixWorld(),oe.makeTranslation(-Ja.x,-Ja.y,-Ja.z),hu.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hu,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,me),e.clear();else{me===0&&(e.setRenderTarget(G.map),e.clear());let W=G.getViewport(me);s.set(n.x*W.x,n.y*W.y,n.x*W.z,n.y*W.w),D.viewport(s)}r=G.getFrustum(me),_(y,S,q,Y,V,this.type)}G.isPointLightShadow!==!0&&this.type===Ka&&x(G,S),G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(A,P,I)};function x(w,y){let S=t.update(v);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Bi(a.x,a.y,{format:zr,type:Hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(y,null,S,c,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(y,null,S,p,v,null)}function M(w,y,S,A){let P=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)P=I;else if(P=S.isPointLight===!0?l:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=P.uuid,k=y.uuid,L=h[D];L===void 0&&(L={},h[D]=L);let z=L[k];z===void 0&&(z=P.clone(),L[k]=z,y.addEventListener("dispose",E)),P=z}if(P.visible=y.visible,P.wireframe=y.wireframe,A===Ka?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:d[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=e.properties.get(P);D.light=S}return P}function _(w,y,S,A,P,I){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ka)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let k=t.update(w),L=w.material;if(Array.isArray(L)){let z=k.groups;for(let Y=0,G=z.length;Y<G;Y++){let se=z[Y],Z=L[se.materialIndex];if(Z&&Z.visible){let B=M(w,Z,A,I);w.onBeforeShadow(e,w,y,S,k,B,se),e.renderBufferDirect(S,null,k,B,w,se),w.onAfterShadow(e,w,y,S,k,B,se)}}}else if(L.visible){let z=M(w,L,A,I);w.onBeforeShadow(e,w,y,S,k,z,null),e.renderBufferDirect(S,null,k,z,w,null),w.onAfterShadow(e,w,y,S,k,z,null)}}let D=w.children;for(let k=0,L=D.length;k<L;k++)_(D[k],y,S,A,P,I)}function E(w){w.target.removeEventListener("dispose",E);for(let y in h){let S=h[y],A=w.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function dy(e,t){function i(){let O=!1,Q=new _t,le=null,de=new _t(0,0,0,0);return{setMask:function(we){le!==we&&!O&&(e.colorMask(we,we,we,we),le=we)},setLocked:function(we){O=we},setClear:function(we,be,ke,fe,Ze){Ze===!0&&(we*=fe,be*=fe,ke*=fe),Q.set(we,be,ke,fe),de.equals(Q)===!1&&(e.clearColor(we,be,ke,fe),de.copy(Q))},reset:function(){O=!1,le=null,de.set(-1,0,0,0)}}}function r(){let O=!1,Q=!1,le=null,de=null,we=null;return{setReversed:function(be){if(Q!==be){let ke=t.get("EXT_clip_control");be?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Q=be;let fe=we;we=null,this.setClear(fe)}},getReversed:function(){return Q},setTest:function(be){be?ae(e.DEPTH_TEST):Se(e.DEPTH_TEST)},setMask:function(be){le!==be&&!O&&(e.depthMask(be),le=be)},setFunc:function(be){if(Q&&(be=Lf[be]),de!==be){switch(be){case ko:e.depthFunc(e.NEVER);break;case Go:e.depthFunc(e.ALWAYS);break;case Vo:e.depthFunc(e.LESS);break;case an:e.depthFunc(e.LEQUAL);break;case Wo:e.depthFunc(e.EQUAL);break;case Xo:e.depthFunc(e.GEQUAL);break;case qo:e.depthFunc(e.GREATER);break;case jo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=be}},setLocked:function(be){O=be},setClear:function(be){we!==be&&(we=be,Q&&(be=1-be),e.clearDepth(be))},reset:function(){O=!1,le=null,de=null,we=null,Q=!1}}}function a(){let O=!1,Q=null,le=null,de=null,we=null,be=null,ke=null,fe=null,Ze=null;return{setTest:function(We){O||(We?ae(e.STENCIL_TEST):Se(e.STENCIL_TEST))},setMask:function(We){Q!==We&&!O&&(e.stencilMask(We),Q=We)},setFunc:function(We,lt,Le){(le!==We||de!==lt||we!==Le)&&(e.stencilFunc(We,lt,Le),le=We,de=lt,we=Le)},setOp:function(We,lt,Le){(be!==We||ke!==lt||fe!==Le)&&(e.stencilOp(We,lt,Le),be=We,ke=lt,fe=Le)},setLocked:function(We){O=We},setClear:function(We){Ze!==We&&(e.clearStencil(We),Ze=We)},reset:function(){O=!1,Q=null,le=null,de=null,we=null,be=null,ke=null,fe=null,Ze=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,u={},d={},c={},p=new WeakMap,g=[],v=null,f=!1,m=null,x=null,M=null,_=null,E=null,w=null,y=null,S=new xe(0,0,0),A=0,P=!1,I=null,D=null,k=null,L=null,z=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,se=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=se>=1):Z.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=se>=2);let B=null,V={},me=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),W=new _t().fromArray(me),oe=new _t().fromArray(q);function ge(O,Q,le,de){let we=new Uint8Array(4),be=e.createTexture();e.bindTexture(O,be),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ke=0;ke<le;ke++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(Q,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,we):e.texImage2D(Q+ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,we);return be}let he={};he[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),he[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),he[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ae(e.DEPTH_TEST),s.setFunc(an),Ce(!1),Ue(jh),ae(e.CULL_FACE),ce(ya);function ae(O){u[O]!==!0&&(e.enable(O),u[O]=!0)}function Se(O){u[O]!==!1&&(e.disable(O),u[O]=!1)}function Oe(O,Q){return c[O]!==Q?(e.bindFramebuffer(O,Q),c[O]=Q,O===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=Q),O===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ae(O,Q){let le=g,de=!1;if(O){le=p.get(Q),le===void 0&&(le=[],p.set(Q,le));let we=O.textures;if(le.length!==we.length||le[0]!==e.COLOR_ATTACHMENT0){for(let be=0,ke=we.length;be<ke;be++)le[be]=e.COLOR_ATTACHMENT0+be;le.length=we.length,de=!0}}else le[0]!==e.BACK&&(le[0]=e.BACK,de=!0);de&&e.drawBuffers(le)}function st(O){return v!==O?(e.useProgram(O),v=O,!0):!1}let ue={[ga]:e.FUNC_ADD,[tf]:e.FUNC_SUBTRACT,[rf]:e.FUNC_REVERSE_SUBTRACT};ue[af]=e.MIN,ue[nf]=e.MAX;let ve={[Rs]:e.ZERO,[Cs]:e.ONE,[sf]:e.SRC_COLOR,[cu]:e.SRC_ALPHA,[df]:e.SRC_ALPHA_SATURATE,[cf]:e.DST_COLOR,[lf]:e.DST_ALPHA,[of]:e.ONE_MINUS_SRC_COLOR,[uu]:e.ONE_MINUS_SRC_ALPHA,[uf]:e.ONE_MINUS_DST_COLOR,[hf]:e.ONE_MINUS_DST_ALPHA,[pf]:e.CONSTANT_COLOR,[ff]:e.ONE_MINUS_CONSTANT_COLOR,[mf]:e.CONSTANT_ALPHA,[gf]:e.ONE_MINUS_CONSTANT_ALPHA};function ce(O,Q,le,de,we,be,ke,fe,Ze,We){if(O===ya){f===!0&&(Se(e.BLEND),f=!1);return}if(f===!1&&(ae(e.BLEND),f=!0),O!==Ll){if(O!==m||We!==P){if((x!==ga||E!==ga)&&(e.blendEquation(e.FUNC_ADD),x=ga,E=ga),We)switch(O){case en:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ma:e.blendFunc(e.ONE,e.ONE);break;case Yh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",O);break}else switch(O){case en:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ma:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Yh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",O);break}M=null,_=null,w=null,y=null,S.set(0,0,0),A=0,m=O,P=We}return}we=we||Q,be=be||le,ke=ke||de,(Q!==x||we!==E)&&(e.blendEquationSeparate(ue[Q],ue[we]),x=Q,E=we),(le!==M||de!==_||be!==w||ke!==y)&&(e.blendFuncSeparate(ve[le],ve[de],ve[be],ve[ke]),M=le,_=de,w=be,y=ke),(fe.equals(S)===!1||Ze!==A)&&(e.blendColor(fe.r,fe.g,fe.b,Ze),S.copy(fe),A=Ze),m=O,P=!1}function Ie(O,Q){O.side===li?Se(e.CULL_FACE):ae(e.CULL_FACE);let le=O.side===Jt;Q&&(le=!le),Ce(le),O.blending===en&&O.transparent===!1?ce(ya):ce(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),n.setMask(O.colorWrite);let de=O.stencilWrite;o.setTest(de),de&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):Se(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(O){I!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),I=O)}function Ue(O){O!==$p?(ae(e.CULL_FACE),O!==D&&(O===jh?e.cullFace(e.BACK):O===Qp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Se(e.CULL_FACE),D=O}function ze(O){O!==k&&(G&&e.lineWidth(O),k=O)}function Qe(O,Q,le){O?(ae(e.POLYGON_OFFSET_FILL),(L!==Q||z!==le)&&(L=Q,z=le,s.getReversed()&&(Q=-Q,le=-le),e.polygonOffset(Q,le))):Se(e.POLYGON_OFFSET_FILL)}function tt(O){O?ae(e.SCISSOR_TEST):Se(e.SCISSOR_TEST)}function ct(O){O===void 0&&(O=e.TEXTURE0+Y-1),B!==O&&(e.activeTexture(O),B=O)}function H(O,Q,le){le===void 0&&(B===null?le=e.TEXTURE0+Y-1:le=B);let de=V[le];de===void 0&&(de={type:void 0,texture:void 0},V[le]=de),(de.type!==O||de.texture!==Q)&&(B!==le&&(e.activeTexture(le),B=le),e.bindTexture(O,Q||he[O]),de.type=O,de.texture=Q)}function wt(){let O=V[B];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ye(){try{e.compressedTexImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function St(){try{e.compressedTexImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function Me(){try{e.texSubImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function ft(){try{e.texSubImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function Ve(){try{e.compressedTexSubImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function j(){try{e.compressedTexSubImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function ie(){try{e.texStorage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function T(){try{e.texStorage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function b(){try{e.texImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function N(){try{e.texImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function J(O){return d[O]!==void 0?d[O]:e.getParameter(O)}function X(O,Q){d[O]!==Q&&(e.pixelStorei(O,Q),d[O]=Q)}function ee(O){W.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),W.copy(O))}function re(O){oe.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),oe.copy(O))}function U(O,Q){let le=h.get(Q);le===void 0&&(le=new WeakMap,h.set(Q,le));let de=le.get(O);de===void 0&&(de=e.getUniformBlockIndex(Q,O.name),e.uniformBlockBinding(Q,de,de),le.set(O,de))}function ne(O,Q,le){let de=h.get(Q).get(O);l[de]!==le&&(e.bindBufferBase(e.UNIFORM_BUFFER,de,le),l[de]=le)}function ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},B=null,V={},c={},l={},p=new WeakMap,g=[],v=null,f=!1,m=null,x=null,M=null,_=null,E=null,w=null,y=null,S=new xe(0,0,0),A=0,P=!1,I=null,D=null,k=null,L=null,z=null,W.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ae,disable:Se,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:st,setBlending:ce,setMaterial:Ie,setFlipSided:Ce,setCullFace:Ue,setLineWidth:ze,setPolygonOffset:Qe,setScissorTest:tt,activeTexture:ct,bindTexture:H,unbindTexture:wt,compressedTexImage2D:Ye,compressedTexImage3D:St,texImage2D:b,texImage3D:N,pixelStorei:X,getParameter:J,updateUBOMapping:U,uniformBlockBinding:ne,texStorage2D:ie,texStorage3D:T,texSubImage2D:Me,texSubImage3D:ft,compressedTexSubImage2D:Ve,compressedTexSubImage3D:j,scissor:ee,viewport:re,reset:ye}}function py(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pe,u=new WeakMap,d=new Set,c,p=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,b){return f?new OffscreenCanvas(T,b):ln("canvas")}function x(T,b,N){let J=1,X=ie(T);if((X.width>N||X.height>N)&&(J=N/Math.max(X.width,X.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ee=Math.floor(J*X.width),re=Math.floor(J*X.height);c===void 0&&(c=m(ee,re));let U=b?m(ee,re):c;return U.width=ee,U.height=re,U.getContext("2d").drawImage(T,0,0,ee,re),qe("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ee+"x"+re+")."),U}else return"data"in T&&qe("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),T;return T}function M(T){return T.generateMipmaps}function _(T){e.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(T,b,N,J,X,ee=!1){if(T!==null){if(e[T]!==void 0)return e[T];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let re;J&&(re=t.get("EXT_texture_norm16"),re||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=b;if(b===e.RED&&(N===e.FLOAT&&(U=e.R32F),N===e.HALF_FLOAT&&(U=e.R16F),N===e.UNSIGNED_BYTE&&(U=e.R8),N===e.UNSIGNED_SHORT&&re&&(U=re.R16_EXT),N===e.SHORT&&re&&(U=re.R16_SNORM_EXT)),b===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(U=e.R8UI),N===e.UNSIGNED_SHORT&&(U=e.R16UI),N===e.UNSIGNED_INT&&(U=e.R32UI),N===e.BYTE&&(U=e.R8I),N===e.SHORT&&(U=e.R16I),N===e.INT&&(U=e.R32I)),b===e.RG&&(N===e.FLOAT&&(U=e.RG32F),N===e.HALF_FLOAT&&(U=e.RG16F),N===e.UNSIGNED_BYTE&&(U=e.RG8),N===e.UNSIGNED_SHORT&&re&&(U=re.RG16_EXT),N===e.SHORT&&re&&(U=re.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(U=e.RG8UI),N===e.UNSIGNED_SHORT&&(U=e.RG16UI),N===e.UNSIGNED_INT&&(U=e.RG32UI),N===e.BYTE&&(U=e.RG8I),N===e.SHORT&&(U=e.RG16I),N===e.INT&&(U=e.RG32I)),b===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(U=e.RGB8UI),N===e.UNSIGNED_SHORT&&(U=e.RGB16UI),N===e.UNSIGNED_INT&&(U=e.RGB32UI),N===e.BYTE&&(U=e.RGB8I),N===e.SHORT&&(U=e.RGB16I),N===e.INT&&(U=e.RGB32I)),b===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),N===e.UNSIGNED_INT&&(U=e.RGBA32UI),N===e.BYTE&&(U=e.RGBA8I),N===e.SHORT&&(U=e.RGBA16I),N===e.INT&&(U=e.RGBA32I)),b===e.RGB&&(N===e.UNSIGNED_SHORT&&re&&(U=re.RGB16_EXT),N===e.SHORT&&re&&(U=re.RGB16_SNORM_EXT),N===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),b===e.RGBA){let ne=ee?ws:ht.getTransfer(X);N===e.FLOAT&&(U=e.RGBA32F),N===e.HALF_FLOAT&&(U=e.RGBA16F),N===e.UNSIGNED_BYTE&&(U=ne===vt?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT&&re&&(U=re.RGBA16_EXT),N===e.SHORT&&re&&(U=re.RGBA16_SNORM_EXT),N===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function y(T,b){let N;return T?b===null||b===zi||b===ba?N=e.DEPTH24_STENCIL8:b===Ci?N=e.DEPTH32F_STENCIL8:b===sn&&(N=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===ba?N=e.DEPTH_COMPONENT24:b===Ci?N=e.DEPTH_COMPONENT32F:b===sn&&(N=e.DEPTH_COMPONENT16),N}function S(T,b){return M(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==Rt?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){let b=new WeakRef(T);r.get(T).__ref=b,g.add(b),v.register(T,b,b)}function P(T){let b=r.get(T).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function I(T){k(T.target)}function D(T){L(T.target)}function k(T){T.removeEventListener("dispose",I),P(T),Y(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function L(T){T.removeEventListener("dispose",D),P(T),se(T)}function z(){for(let T of g){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):k(b))}g.clear(),d.clear()}function Y(T){let b=r.get(T);if(b.__webglInit===void 0)return;let N=T.source,J=p.get(N);if(J){let X=J[b.__cacheKey];X.usedTimes--,X.usedTimes===0&&G(T),Object.keys(J).length===0&&p.delete(N)}r.remove(T)}function G(T){let b=r.get(T);e.deleteTexture(b.__webglTexture);let N=T.source,J=p.get(N);delete J[b.__cacheKey],s.memory.textures--}function se(T){let b=r.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let N=T.depthTexture;if(N&&N.renderTarget===T&&k(N),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let ee=0;ee<b.__webglFramebuffer[X].length;ee++)e.deleteFramebuffer(b.__webglFramebuffer[X][ee]);else e.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)e.deleteFramebuffer(b.__webglFramebuffer[X]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let J=T.textures;for(let X=0,ee=J.length;X<ee;X++){let re=r.get(J[X]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),s.memory.textures--),r.remove(J[X])}r.remove(T)}let Z=0;function B(){Z=0}function V(){return Z}function me(T){Z=T}function q(){let T=Z;return T>=a.maxTextures&&qe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),Z+=1,T}function W(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function oe(T,b){let N=r.get(T);if(T.isVideoTexture&&Ve(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let J=T.image;if(J===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(N,T,b);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+b)}function ge(T,b){let N=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Ie(N,T,b);return}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+b)}function he(T,b){let N=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Ie(N,T,b);return}i.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+b)}function ae(T,b){let N=r.get(T);if(T.version>0&&N.__version!==T.version){Ce(N,T,b);return}i.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+b)}let Se={[Br]:e.REPEAT,[$i]:e.CLAMP_TO_EDGE,[Yo]:e.MIRRORED_REPEAT},Oe={[Xt]:e.NEAREST,[yf]:e.NEAREST_MIPMAP_NEAREST,[Ln]:e.NEAREST_MIPMAP_LINEAR,[Rt]:e.LINEAR,[oo]:e.LINEAR_MIPMAP_NEAREST,[ci]:e.LINEAR_MIPMAP_LINEAR},Ae={[bf]:e.NEVER,[Ru]:e.ALWAYS,[Ef]:e.LESS,[Tu]:e.LEQUAL,[wf]:e.EQUAL,[Au]:e.GEQUAL,[Tf]:e.GREATER,[Af]:e.NOTEQUAL};function st(T,b){if(b.type===Ci&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Rt||b.magFilter===oo||b.magFilter===Ln||b.magFilter===ci||b.minFilter===Rt||b.minFilter===oo||b.minFilter===Ln||b.minFilter===ci)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Se[b.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Se[b.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Se[b.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,Oe[b.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Oe[b.minFilter]),b.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xt||b.minFilter!==Ln&&b.minFilter!==ci||b.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function ue(T,b){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",I),A(b));let J=b.source,X=p.get(J);X===void 0&&(X={},p.set(J,X));let ee=W(b);if(ee!==T.__cacheKey){X[ee]===void 0&&(X[ee]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,N=!0),X[ee].usedTimes++;let re=X[T.__cacheKey];re!==void 0&&(X[T.__cacheKey].usedTimes--,re.usedTimes===0&&G(b)),T.__cacheKey=ee,T.__webglTexture=X[ee].texture}return N}function ve(T,b,N){return Math.floor(Math.floor(T/N)/b)}function ce(T,b,N,J){let X=T.updateRanges;if(X.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,N,J,b.data);else{X.sort((ye,O)=>ye.start-O.start);let ee=0;for(let ye=1;ye<X.length;ye++){let O=X[ee],Q=X[ye],le=O.start+O.count,de=ve(Q.start,b.width,4),we=ve(O.start,b.width,4);Q.start<=le+1&&de===we&&ve(Q.start+Q.count-1,b.width,4)===de?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++ee,X[ee]=Q)}X.length=ee+1;let re=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),ne=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let ye=0,O=X.length;ye<O;ye++){let Q=X[ye],le=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),we=le%b.width,be=Math.floor(le/b.width),ke=de;i.pixelStorei(e.UNPACK_SKIP_PIXELS,we),i.pixelStorei(e.UNPACK_SKIP_ROWS,be),i.texSubImage2D(e.TEXTURE_2D,0,we,be,ke,1,N,J,b.data)}T.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,re),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,ne)}}function Ie(T,b,N){let J=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=e.TEXTURE_3D);let X=ue(T,b),ee=b.source;i.bindTexture(J,T.__webglTexture,e.TEXTURE0+N);let re=r.get(ee);if(ee.version!==re.__version||X===!0){if(i.activeTexture(e.TEXTURE0+N),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let fe=ht.getPrimaries(ht.workingColorSpace),Ze=b.colorSpace===hi?null:ht.getPrimaries(b.colorSpace),We=b.colorSpace===hi||fe===Ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}i.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let U=x(b.image,!1,a.maxTextureSize);U=j(b,U);let ne=n.convert(b.format,b.colorSpace),ye=n.convert(b.type),O=w(b.internalFormat,ne,ye,b.normalized,b.colorSpace,b.isVideoTexture);st(J,b);let Q,le=b.mipmaps,de=b.isVideoTexture!==!0,we=re.__version===void 0||X===!0,be=ee.dataReady,ke=S(b,U);if(b.isDepthTexture)O=y(b.format===_r,b.type),we&&(de?i.texStorage2D(e.TEXTURE_2D,1,O,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,O,U.width,U.height,0,ne,ye,null));else if(b.isDataTexture)if(le.length>0){de&&we&&i.texStorage2D(e.TEXTURE_2D,ke,O,le[0].width,le[0].height);for(let fe=0,Ze=le.length;fe<Ze;fe++)Q=le[fe],de?be&&i.texSubImage2D(e.TEXTURE_2D,fe,0,0,Q.width,Q.height,ne,ye,Q.data):i.texImage2D(e.TEXTURE_2D,fe,O,Q.width,Q.height,0,ne,ye,Q.data);b.generateMipmaps=!1}else de?(we&&i.texStorage2D(e.TEXTURE_2D,ke,O,U.width,U.height),be&&ce(b,U,ne,ye)):i.texImage2D(e.TEXTURE_2D,0,O,U.width,U.height,0,ne,ye,U.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){de&&we&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ke,O,le[0].width,le[0].height,U.depth);for(let fe=0,Ze=le.length;fe<Ze;fe++)if(Q=le[fe],b.format!==Bt)if(ne!==null)if(de){if(be)if(b.layerUpdates.size>0){let We=kc(Q.width,Q.height,b.format,b.type);for(let lt of b.layerUpdates){let Le=Q.data.subarray(lt*We/Q.data.BYTES_PER_ELEMENT,(lt+1)*We/Q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,lt,Q.width,Q.height,1,ne,Le)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,U.depth,ne,Q.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,O,Q.width,Q.height,U.depth,0,Q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?be&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,U.depth,ne,ye,Q.data):i.texImage3D(e.TEXTURE_2D_ARRAY,fe,O,Q.width,Q.height,U.depth,0,ne,ye,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{de&&we&&i.texStorage2D(e.TEXTURE_2D,ke,O,le[0].width,le[0].height);for(let fe=0,Ze=le.length;fe<Ze;fe++)Q=le[fe],b.format!==Bt?ne!==null?de?be&&i.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,Q.width,Q.height,ne,Q.data):i.compressedTexImage2D(e.TEXTURE_2D,fe,O,Q.width,Q.height,0,Q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?be&&i.texSubImage2D(e.TEXTURE_2D,fe,0,0,Q.width,Q.height,ne,ye,Q.data):i.texImage2D(e.TEXTURE_2D,fe,O,Q.width,Q.height,0,ne,ye,Q.data)}else if(b.isDataArrayTexture)if(de){if(we&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ke,O,U.width,U.height,U.depth),be)if(b.layerUpdates.size>0){let fe=kc(U.width,U.height,b.format,b.type);for(let Ze of b.layerUpdates){let We=U.data.subarray(Ze*fe/U.data.BYTES_PER_ELEMENT,(Ze+1)*fe/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ze,U.width,U.height,1,ne,ye,We)}b.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,ne,ye,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,O,U.width,U.height,U.depth,0,ne,ye,U.data);else if(b.isData3DTexture)de?(we&&i.texStorage3D(e.TEXTURE_3D,ke,O,U.width,U.height,U.depth),be&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,ne,ye,U.data)):i.texImage3D(e.TEXTURE_3D,0,O,U.width,U.height,U.depth,0,ne,ye,U.data);else if(b.isFramebufferTexture){if(we)if(de)i.texStorage2D(e.TEXTURE_2D,ke,O,U.width,U.height);else{let fe=U.width,Ze=U.height;for(let We=0;We<ke;We++)i.texImage2D(e.TEXTURE_2D,We,O,fe,Ze,0,ne,ye,null),fe>>=1,Ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let fe=e.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),U.parentNode!==fe){fe.appendChild(U),d.add(b),fe.onpaint=Ze=>{let We=Ze.changedElements;for(let lt of d)We.includes(lt.image)&&(lt.needsUpdate=!0)},fe.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let Ze=e.RGBA,We=e.RGBA,lt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ze,We,lt,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(le.length>0){if(de&&we){let fe=ie(le[0]);i.texStorage2D(e.TEXTURE_2D,ke,O,fe.width,fe.height)}for(let fe=0,Ze=le.length;fe<Ze;fe++)Q=le[fe],de?be&&i.texSubImage2D(e.TEXTURE_2D,fe,0,0,ne,ye,Q):i.texImage2D(e.TEXTURE_2D,fe,O,ne,ye,Q);b.generateMipmaps=!1}else if(de){if(we){let fe=ie(U);i.texStorage2D(e.TEXTURE_2D,ke,O,fe.width,fe.height)}be&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ne,ye,U)}else i.texImage2D(e.TEXTURE_2D,0,O,ne,ye,U);M(b)&&b.mipmapsAutoUpdate===!0&&_(J),re.__version=ee.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ce(T,b,N){if(b.image.length!==6)return;let J=ue(T,b),X=b.source;i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+N);let ee=r.get(X);if(X.version!==ee.__version||J===!0){i.activeTexture(e.TEXTURE0+N);let re=ht.getPrimaries(ht.workingColorSpace),U=b.colorSpace===hi?null:ht.getPrimaries(b.colorSpace),ne=b.colorSpace===hi||re===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let Le=0;Le<6;Le++)!ye&&!O?Q[Le]=x(b.image[Le],!0,a.maxCubemapSize):Q[Le]=O?b.image[Le].image:b.image[Le],Q[Le]=j(b,Q[Le]);let le=Q[0],de=n.convert(b.format,b.colorSpace),we=n.convert(b.type),be=w(b.internalFormat,de,we,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,fe=ee.__version===void 0||J===!0,Ze=X.dataReady,We=S(b,le);st(e.TEXTURE_CUBE_MAP,b);let lt;if(b.isDepthTexture){if(be=y(b.format===_r,b.type),fe)if(ke)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,be,le.width,le.height);else for(let Le=0;Le<6;Le++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,le.width,le.height,0,de,we,null)}else if(ye){ke&&fe&&i.texStorage2D(e.TEXTURE_CUBE_MAP,We,be,le.width,le.height);for(let Le=0;Le<6;Le++){lt=Q[Le].mipmaps;for(let Tt=0;Tt<lt.length;Tt++){let At=lt[Tt];b.format!==Bt?de!==null?ke?Ze&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,0,0,At.width,At.height,de,At.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,be,At.width,At.height,0,At.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Ze&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,0,0,At.width,At.height,de,we,At.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,be,At.width,At.height,0,de,we,At.data)}}}else{if(lt=b.mipmaps,ke&&fe){lt.length>0&&We++;let Le=ie(Q[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,We,be,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(O){ke?Ze&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Q[Le].width,Q[Le].height,de,we,Q[Le].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,Q[Le].width,Q[Le].height,0,de,we,Q[Le].data);for(let Tt=0;Tt<lt.length;Tt++){let At=lt[Tt].image[Le].image;ke?Ze&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,0,0,At.width,At.height,de,we,At.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,be,At.width,At.height,0,de,we,At.data)}}else{ke?Ze&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,de,we,Q[Le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,de,we,Q[Le]);for(let Tt=0;Tt<lt.length;Tt++){let At=lt[Tt];ke?Ze&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,0,0,de,we,At.image[Le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,be,de,we,At.image[Le])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(e.TEXTURE_CUBE_MAP),ee.__version=X.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ue(T,b,N,J,X,ee){let re=n.convert(N.format,N.colorSpace),U=n.convert(N.type),ne=w(N.internalFormat,re,U,N.normalized,N.colorSpace),ye=r.get(b),O=r.get(N);if(O.__renderTarget=b,!ye.__hasExternalTextures){let Q=Math.max(1,b.width>>ee),le=Math.max(1,b.height>>ee);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?i.texImage3D(X,ee,ne,Q,le,b.depth,0,re,U,null):i.texImage2D(X,ee,ne,Q,le,0,re,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,T),ft(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,X,O.__webglTexture,0,Me(b)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,X,O.__webglTexture,ee),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ze(T,b,N){if(e.bindRenderbuffer(e.RENDERBUFFER,T),b.depthBuffer){let J=b.depthTexture,X=J&&J.isDepthTexture?J.type:null,ee=y(b.stencilBuffer,X),re=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(b),ee,b.width,b.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(b),ee,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ee,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,T)}else{let J=b.textures;for(let X=0;X<J.length;X++){let ee=J[X],re=n.convert(ee.format,ee.colorSpace),U=n.convert(ee.type),ne=w(ee.internalFormat,re,U,ee.normalized,ee.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(b),ne,b.width,b.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(b),ne,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ne,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Qe(T,b,N){let J=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=r.get(b.depthTexture);X.__renderTarget=b;let ee=J?b.depthTexture.image[0]:b.depthTexture.image;(!X.__webglTexture||ee.width!==b.width||ee.height!==b.height)&&(ee.width=b.width,ee.height=b.height,b.depthTexture.needsUpdate=!0),J?ae(b.depthTexture,0):oe(b.depthTexture,0);let re=X.__webglTexture,U=Me(b),ne=J?e.TEXTURE_CUBE_MAP_POSITIVE_X+N:e.TEXTURE_2D,ye=b.depthTexture.format===_r?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===yr)ft(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,ne,re,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,ye,ne,re,0);else if(b.depthTexture.format===_r)ft(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,ne,re,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,ye,ne,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(T){let b=r.get(T),N=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",X)};J.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=J}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let J=0;J<6;J++)Qe(b.__webglFramebuffer[J],T,J);else T.texture.mipmaps.length>0?Qe(b.__webglFramebuffer[0],T,0):Qe(b.__webglFramebuffer,T,0);else if(N){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=e.createRenderbuffer(),ze(b.__webglDepthbuffer[J],T,!1);else{let X=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ee)}}else if(T.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ze(b.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,X)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function ct(T,b,N){let J=r.get(T);b!==void 0&&Ue(J.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&tt(T)}function H(T){let b=T.texture,N=r.get(T),J=r.get(b);T.addEventListener("dispose",D),A(T);let X=T.textures,ee=T.isWebGLCubeRenderTarget===!0,re=X.length>1;if(re||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=b.version,s.memory.textures++),ee){N.__webglFramebuffer=[];for(let U=0;U<6;U++)if(b.mipmaps.length>0){N.__webglFramebuffer[U]=[];for(let ne=0;ne<b.mipmaps.length;ne++)N.__webglFramebuffer[U][ne]=e.createFramebuffer()}else N.__webglFramebuffer[U]=e.createFramebuffer()}else{if(b.mipmaps.length>0){N.__webglFramebuffer=[];for(let U=0;U<b.mipmaps.length;U++)N.__webglFramebuffer[U]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(re)for(let U=0,ne=X.length;U<ne;U++){let ye=r.get(X[U]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&ft(T)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let U=0;U<X.length;U++){let ne=X[U];N.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[U]);let ye=n.convert(ne.format,ne.colorSpace),O=n.convert(ne.type),Q=w(ne.internalFormat,ye,O,ne.normalized,ne.colorSpace,T.isXRRenderTarget===!0),le=Me(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,le,Q,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,N.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),ze(N.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ee){i.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),st(e.TEXTURE_CUBE_MAP,b);for(let U=0;U<6;U++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)Ue(N.__webglFramebuffer[U][ne],T,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,ne);else Ue(N.__webglFramebuffer[U],T,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);M(b)?_(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(re){for(let U=0,ne=X.length;U<ne;U++){let ye=X[U],O=r.get(ye),Q=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Q,O.__webglTexture),st(Q,ye),Ue(N.__webglFramebuffer,T,ye,e.COLOR_ATTACHMENT0+U,Q,0),M(ye)&&_(Q)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,J.__webglTexture),st(U,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)Ue(N.__webglFramebuffer[ne],T,b,e.COLOR_ATTACHMENT0,U,ne);else Ue(N.__webglFramebuffer,T,b,e.COLOR_ATTACHMENT0,U,0);M(b)?_(U):b.mipmaps.length>0&&e.texParameteri(U,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}T.depthBuffer&&tt(T)}function wt(T){let b=T.textures;for(let N=0,J=b.length;N<J;N++){let X=b[N];if(M(X)&&X.mipmapsAutoUpdate===!0){let ee=E(T),re=r.get(X).__webglTexture;i.bindTexture(ee,re),_(ee),i.unbindTexture()}}}let Ye=[];function St(T){if(T.samples>0){if(ft(T)===!1){let b=T.textures,N=T.width,J=T.height,X=e.COLOR_BUFFER_BIT,ee=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=r.get(T),U=b.length>1;if(U)for(let ne=0;ne<b.length;ne++)i.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ne=0;ne<b.length;ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ne]);let ye=r.get(b[ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ye,0)}e.blitFramebuffer(0,0,N,J,0,0,N,J,X,e.NEAREST),l===!0&&(Ye.length=0,Ye.push(e.COLOR_ATTACHMENT0+ne),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ye.push(ee),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ye))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let ne=0;ne<b.length;ne++){i.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,re.__webglColorRenderbuffer[ne]);let ye=r.get(b[ne]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,ye,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Me(T){return Math.min(a.maxSamples,T.samples)}function ft(T){let b=r.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(T){let b=s.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function j(T,b){let N=T.colorSpace,J=T.format,X=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Es&&N!==hi&&(ht.getTransfer(N)===vt?(J!==Bt||X!==gi)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",N)),b}function ie(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=me,this.setTexture2D=oe,this.setTexture2DArray=ge,this.setTexture3D=he,this.setTextureCube=ae,this.rebindTextures=ct,this.setupRenderTarget=H,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ft,this.dispose=z}function fy(e,t){function i(r,a=hi){let n,s=ht.getTransfer(a);if(r===gi)return e.UNSIGNED_BYTE;if(r===Ul)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Ol)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Su)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===bu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===xu)return e.BYTE;if(r===Mu)return e.SHORT;if(r===sn)return e.UNSIGNED_SHORT;if(r===Nl)return e.INT;if(r===zi)return e.UNSIGNED_INT;if(r===Ci)return e.FLOAT;if(r===Hi)return e.HALF_FLOAT;if(r===Eu)return e.ALPHA;if(r===wu)return e.RGB;if(r===Bt)return e.RGBA;if(r===yr)return e.DEPTH_COMPONENT;if(r===_r)return e.DEPTH_STENCIL;if(r===pn)return e.RED;if(r===Fl)return e.RED_INTEGER;if(r===zr)return e.RG;if(r===Bl)return e.RG_INTEGER;if(r===zl)return e.RGBA_INTEGER;if(r===us||r===ds||r===ps||r===fs)if(s===vt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===us)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ds)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ps)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===us)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ds)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ps)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zo||r===Jo||r===Ko||r===$o)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Zo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ko)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$o)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qo||r===el||r===tl||r===il||r===rl||r===xs||r===al)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Qo||r===el)return s===vt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===tl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===il)return n.COMPRESSED_R11_EAC;if(r===rl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===xs)return n.COMPRESSED_RG11_EAC;if(r===al)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===nl||r===sl||r===ol||r===ll||r===hl||r===cl||r===ul||r===dl||r===pl||r===fl||r===ml||r===gl||r===vl||r===_l)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===nl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ol)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ll)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ul)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ml)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vl)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_l)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===yl||r===xl||r===Ml)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===yl)return s===vt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ml)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sl||r===bl||r===Ms||r===El)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Sl)return n.COMPRESSED_RED_RGTC1_EXT;if(r===bl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ms)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===El)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ba?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ju(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vi({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_y=class extends Gr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,u=null,d=null,c=null,p=null,g=typeof XRWebGLBinding<"u",v=new vy,f={},m=t.getContextAttributes(),x=null,M=null,_=[],E=[],w=new pe,y=null,S=null,A=new Ri;A.viewport=new _t;let P=new Ri;P.viewport=new _t;let I=[A,P],D=new M0,k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let W=_[q];return W===void 0&&(W=new vo,_[q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(q){let W=_[q];return W===void 0&&(W=new vo,_[q]=W),W.getGripSpace()},this.getHand=function(q){let W=_[q];return W===void 0&&(W=new vo,_[q]=W),W.getHandSpace()};function z(q){let W=E.indexOf(q.inputSource);if(W===-1)return;let oe=_[W];oe!==void 0&&(oe.update(q.inputSource,q.frame,l||n),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",G);for(let q=0;q<_.length;q++){let W=E[q];W!==null&&(E[q]=null,_[q].disconnect(W))}k=null,L=null,v.reset();for(let q in f)delete f[q];if(e.setRenderTarget(x),c=null,d=null,u=null,r=null,M=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),S!==null){let q=S.camera;q.fov=S.fov,q.zoom=S.zoom,q.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,oe=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?_r:yr,oe=m.stencil?ba:zi);let he={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Bi(d.textureWidth,d.textureHeight,{format:Bt,type:gi,depthTexture:new Ta(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(r,t,W),r.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),M=new Bi(c.framebufferWidth,c.framebufferHeight,{format:Bt,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(q){for(let W=0;W<q.removed.length;W++){let oe=q.removed[W],ge=E.indexOf(oe);ge>=0&&(E[ge]=null,_[ge].disconnect(oe))}for(let W=0;W<q.added.length;W++){let oe=q.added[W],ge=E.indexOf(oe);if(ge===-1){for(let ae=0;ae<_.length;ae++)if(ae>=E.length){E.push(oe),ge=ae;break}else if(E[ae]===null){E[ae]=oe,ge=ae;break}if(ge===-1)break}let he=_[ge];he&&he.connect(oe)}}function se(q,W){W===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(W.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let W=q.near,oe=q.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),D.near=P.near=A.near=W,D.far=P.far=A.far=oe,(k!==D.near||L!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,L=D.far),D.layers.mask=q.layers.mask|6,A.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let ge=q.parent,he=D.cameras;se(D,ge);for(let ae=0;ae<he.length;ae++)se(he[ae],ge);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&q.isPerspectiveCamera&&(S={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,D,ge)};function Z(q,W,oe){oe===null?q.matrix.copy(W.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(W.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Tl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&c===null))return o},this.setFoveation=function(q){o=q,d!==null&&(d.fixedFoveation=q),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(q){return f[q]};let B=null;function V(q,W){if(h=W.getViewerPose(l||n),p=W,h!==null){let oe=h.views;c!==null&&(e.setRenderTargetFramebuffer(M,c.framebuffer),e.setRenderTarget(M));let ge=!1;oe.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let ae=0;ae<oe.length;ae++){let Se=oe[ae],Oe=null;if(c!==null)Oe=c.getViewport(Se);else{let st=u.getViewSubImage(d,Se);Oe=st.viewport,ae===0&&(e.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(M))}let Ae=I[ae];Ae===void 0&&(Ae=new Ri,Ae.layers.enable(ae),Ae.viewport=new _t,I[ae]=Ae),Ae.matrix.fromArray(Se.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Se.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ae===0&&(D.matrix.copy(Ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(Ae)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let ae=u.getDepthInformation(oe[0]);ae&&ae.isValid&&ae.texture&&v.init(ae,r.renderState)}if(he&&he.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let ae=0;ae<oe.length;ae++){let Se=oe[ae].camera;if(Se){let Oe=f[Se];Oe||(Oe=new ju,f[Se]=Oe);let Ae=u.getCameraImage(Se);Oe.sourceTexture=Ae}}}}for(let oe=0;oe<_.length;oe++){let ge=E[oe],he=_[oe];ge!==null&&he!==void 0&&he.update(ge,W,l||n)}B&&B(q,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),p=null}let me=new Ld;me.setAnimationLoop(V),this.setAnimationLoop=function(q){B=q},this.dispose=function(){}}},yy=new He,Vd=new je;Vd.set(-1,0,0,0,1,0,0,0,1);function xy(e,t){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,Ed(e)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,x,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),d(f,m)):m.isMeshPhongMaterial?(n(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),c(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),v(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,M):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Jt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Jt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,_=x.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Vd),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=M*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function c(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let x=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function My(e,t,i,r){let a={},n={};function s(x,M){let _=M.program;r.uniformBlockBinding(x,_,a[x.id])}function o(x,M){let _=a[x.id];_===void 0&&(g(x),_=l(x),a[x.id]=_,x.addEventListener("dispose",f));let E=M.program;r.updateUBOMapping(x,E);let w=t.render.frame;n[x.id]!==w&&(h(x),n[x.id]=w)}function l(x){let M=e.createBuffer(),_=x.__size,E=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function h(x){let M=a[x.id],_=x.uniforms,E=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let w=0,y=_.length;w<y;w++){let S=_[w];if(Array.isArray(S))for(let A=0,P=S.length;A<P;A++)u(S[A],w,A,E);else u(S,w,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,M,_,E){if(c(x,M,_,E)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let S=0;for(let A=0;A<y.length;A++){let P=y[A],I=v(P,!0);d(P,x.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,x.__data)}}function d(x,M,_){typeof x=="number"||typeof x=="boolean"?M[_]=x:x.isMatrix3?(M[_]=x.elements[0],M[_+1]=x.elements[1],M[_+2]=x.elements[2],M[_+3]=0,M[_+4]=x.elements[3],M[_+5]=x.elements[4],M[_+6]=x.elements[5],M[_+7]=0,M[_+8]=x.elements[6],M[_+9]=x.elements[7],M[_+10]=x.elements[8],M[_+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-_),_):x.toArray(M,_)}function c(x,M,_,E){let w=x.value,y=M+"_"+_;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);let S=E[y],A=!1;for(let P=0;P<w.length;P++)p(w[P],S,P)===!0&&(A=!0);return A}return p(w,E,y)}function p(x,M,_){if(M[_]===void 0)return typeof x=="number"||typeof x=="boolean"?M[_]=x:ArrayBuffer.isView(x)?M[_]=x.slice():M[_]=x.clone(),!0;{let E=M[_];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return M[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let M=x.uniforms,_=0,E=16;for(let y=0,S=M.length;y<S;y++){let A=Array.isArray(M[y])?M[y]:[M[y]];for(let P=0,I=A.length;P<I;P++){let D=A[P],k=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(M[y])||Array.isArray(D.value),z=_;for(let G=0,se=k.length;G<se;G++){let Z=k[G],B=v(Z,L),V=_%E,me=V%B.boundary,q=V+me;_+=me,q!==0&&E-q<B.storage&&(_+=E-q),G===0&&(z=_),_+=B.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let w=_%E;return w>0&&(_+=E-w),x.__size=_,x.__cache={},this}function v(x,M){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(x){let M=x.target;M.removeEventListener("dispose",f),e.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function m(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:o,dispose:m}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function by(){return Oi===null&&(Oi=new _i(Sy,16,16,zr,Hi),Oi.name="DFG_LUT",Oi.minFilter=Rt,Oi.magFilter=Rt,Oi.wrapS=$i,Oi.wrapT=$i,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var bS=class{constructor(e={}){let{canvas:t=If(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:c=gi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=c,v=new Set([zl,Bl,Fl]),f=new Set([gi,zi,sn,ba,Ul,Ol]),m=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},_=null,E=null,w=[],y=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,D=null,k=null,L=null;this._outputColorSpace=oi;let z=0,Y=0,G=null,se=-1,Z=null,B=new _t,V=new _t,me=null,q=new xe(0),W=0,oe=t.width,ge=t.height,he=1,ae=null,Se=null,Oe=new _t(0,0,oe,ge),Ae=new _t(0,0,oe,ge),st=!1,ue=new wa,ve=new Vu,ce=!1,Ie=!1,Ce=new He,Ue=new C,ze=new _t,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ct(){return G===null?he:1}let H=i;function wt(R,F){return t.getContext(R,F)}let Ye,St,Me,ft,Ve,j,ie,T,b,N,J,X,ee,re,U,ne,ye,O,Q,le,de,we,be;try{let R={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",lt,!1),H===null){let F="webgl2";if(H=wt(F,R),H===null)throw wt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(R){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),Xe("WebGLRenderer: "+R.message),R}function ke(){Ye=new Av(H),Ye.init(),de=new fy(H,Ye),St=new gv(H,Ye,e,de),Me=new dy(H,Ye),St.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),D=H.createFramebuffer(),k=H.createFramebuffer(),L=H.createFramebuffer(),ft=new Iv(H),Ve=new $_,j=new py(H,Ye,Me,Ve,St,de,ft),ie=new Tv(A),T=new L0(H),we=new fv(H,T),b=new Rv(H,T,ft,we),N=new Lv(H,b,T,we,ft),O=new Pv(H,St,j),U=new vv(Ve),J=new K_(A,ie,Ye,St,we,U),X=new xy(A,Ve),ee=new ey,re=new sy(Ye),ye=new pv(A,ie,Me,N,p,o),ne=new uy(A,N,St),be=new My(H,ft,St,Me),Q=new mv(H,Ye,ft),le=new Cv(H,Ye,ft),ft.programs=J.programs,A.capabilities=St,A.extensions=Ye,A.properties=Ve,A.renderLists=ee,A.shadowMap=ne,A.state=Me,A.info=ft}g!==gi&&(S=new Nv(g,t.width,t.height,s,r,a));let fe=new _y(A,H);this.xr=fe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(R){R!==void 0&&(he=R,this.setSize(oe,ge,!1))},this.getSize=function(R){return R.set(oe,ge)},this.setSize=function(R,F,te=!0){if(fe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=R,ge=F,t.width=Math.floor(R*he),t.height=Math.floor(F*he),te===!0&&(t.style.width=R+"px",t.style.height=F+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(oe*he,ge*he).floor()},this.setDrawingBufferSize=function(R,F,te){oe=R,ge=F,he=te,t.width=Math.floor(R*te),t.height=Math.floor(F*te),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(g===gi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(Oe)},this.setViewport=function(R,F,te,$){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,F,te,$),Me.viewport(B.copy(Oe).multiplyScalar(ct()).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,F,te,$){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,F,te,$),Me.scissor(V.copy(Ae).multiplyScalar(ct()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(R){Me.setScissorTest(st=R)},this.setOpaqueSort=function(R){ae=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,te=!0){let $=0;if(R){let K=!1;if(G!==null){let _e=G.texture.format;K=v.has(_e)}if(K){let _e=G.texture.type,Re=f.has(_e),Ee=ye.getClearColor(),Pe=ye.getClearAlpha(),Ge=Ee.r,at=Ee.g,ut=Ee.b;Re?(m[0]=Ge,m[1]=at,m[2]=ut,m[3]=Pe,H.clearBufferuiv(H.COLOR,0,m)):(x[0]=Ge,x[1]=at,x[2]=ut,x[3]=Pe,H.clearBufferiv(H.COLOR,0,x))}else $|=H.COLOR_BUFFER_BIT}F&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),ye.dispose(),ee.dispose(),re.dispose(),j.dispose(),Ve.dispose(),ie.dispose(),N.dispose(),b.dispose(),we.dispose(),be.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Sh),fe.removeEventListener("sessionend",bh),Tr.stop()};function Ze(R){R.preventDefault(),Ts("WebGLRenderer: Context Lost."),P=!0}function We(){Ts("WebGLRenderer: Context Restored."),P=!1;let R=ft.autoReset,F=ne.enabled,te=ne.autoUpdate,$=ne.needsUpdate,K=ne.type;ke(),ft.autoReset=R,ne.enabled=F,ne.autoUpdate=te,ne.needsUpdate=$,ne.type=K}function lt(R){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Le(R){let F=R.target;F.removeEventListener("dispose",Le),Tt(F)}function Tt(R){At(R),Ve.remove(R)}function At(R){let F=Ve.get(R).programs;F!==void 0&&(F.forEach(function(te){J.releaseProgram(te)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,te,$,K,_e){F===null&&(F=Qe);let Re=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=Zp(R,F,te,$,K);Me.setMaterial($,Re);let Pe=te.index,Ge=1;if($.wireframe===!0){if(Pe=b.getWireframeAttribute(te),Pe===void 0)return;Ge=2}let at=te.drawRange,ut=te.attributes.position,Ne=at.start*Ge,mt=(at.start+at.count)*Ge;_e!==null&&(Ne=Math.max(Ne,_e.start*Ge),mt=Math.min(mt,(_e.start+_e.count)*Ge)),Pe!==null?(Ne=Math.max(Ne,0),mt=Math.min(mt,Pe.count)):ut!=null&&(Ne=Math.max(Ne,0),mt=Math.min(mt,ut.count));let Nt=mt-Ne;if(Nt<0||Nt===1/0)return;we.setup(K,$,Ee,te,Pe);let xt,Mt=Q;if(Pe!==null&&(xt=T.get(Pe),Mt=le,Mt.setIndex(xt)),K.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*ct()),Mt.setMode(H.LINES)):Mt.setMode(H.TRIANGLES);else if(K.isLine){let Pt=$.linewidth;Pt===void 0&&(Pt=1),Me.setLineWidth(Pt*ct()),K.isLineSegments?Mt.setMode(H.LINES):K.isLineLoop?Mt.setMode(H.LINE_LOOP):Mt.setMode(H.LINE_STRIP)}else K.isPoints?Mt.setMode(H.POINTS):K.isSprite&&Mt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Pt=K._multiDrawStarts,Fe=K._multiDrawCounts,Qt=K._multiDrawCount,Ar=Pe?T.get(Pe).bytesPerElement:1,Rr=Ve.get($).currentProgram.getUniforms();for(let jt=0;jt<Qt;jt++)Rr.setValue(H,"_gl_DrawID",jt),Mt.render(Pt[jt]/Ar,Fe[jt])}else if(K.isInstancedMesh)Mt.renderInstances(Ne,Nt,K.count);else if(te.isInstancedBufferGeometry){let Pt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Fe=Math.min(te.instanceCount,Pt);Mt.renderInstances(Ne,Nt,Fe)}else Mt.render(Ne,Nt)};function Mh(R,F,te,$){I!==null&&R.isNodeMaterial&&I.setObject($,R),ce===!0&&U.setState(R,te,!1),R.transparent===!0&&R.side===li&&R.forceSinglePass===!1?(R.side=Jt,R.needsUpdate=!0,Ba(R,F,$),R.side=tr,R.needsUpdate=!0,Ba(R,F,$),R.side=li):Ba(R,F,$)}this.compile=function(R,F,te=null){te===null&&(te=R),I!==null&&I.renderStart(R,F,te),E=re.get(te),E.init(F),y.push(E),te.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),R!==te&&R.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,ce=U.init(this.clippingPlanes,Ie),ce===!0&&U.setGlobalState(this.clippingPlanes,F),I!==null&&ne.render(E.state.shadowsArray,te,F);let $=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _e=K.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Ee=_e[Re];Mh(Ee,te,F,K),$.add(Ee)}else Mh(_e,te,F,K),$.add(_e)}),E=y.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(R,F,te=null){let $=this.compile(R,F,te);return new Promise(K=>{function _e(){if($.forEach(function(Re){let Ee=Ve.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&$.delete(Re)}),$.size===0){K(R);return}setTimeout(_e,10)}Ye.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Zs=null;function jp(R){Zs&&Zs(R)}function Sh(){Tr.stop()}function bh(){Tr.start()}let Tr=new Ld;Tr.setAnimationLoop(jp),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(R){Zs=R,fe.setAnimationLoop(R),R===null?Tr.stop():Tr.start()},fe.addEventListener("sessionstart",Sh),fe.addEventListener("sessionend",bh),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(R,F);let te=fe.enabled===!0&&fe.isPresenting===!0,$=S!==null&&(G===null||te)&&S.begin(A,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,F,G),E=re.get(R,y.length),E.init(F),E.state.textureUnits=j.getTextureUnits(),y.push(E),Ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ve.setFromArrayCamera(F):ue.setFromProjectionMatrix(Ce,Ii,F.reversedDepth),Ie=this.localClippingEnabled,ce=U.init(this.clippingPlanes,Ie),_=ee.get(R,w.length),_.init(),w.push(_),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let _e=A.xr.getDepthSensingMesh();_e!==null&&Js(_e,F,-1/0,A.sortObjects)}Js(R,F,0,A.sortObjects),_.finish(),I!==null&&I.updateLights(E.state.lightsArray),A.sortObjects===!0&&_.sort(ae,Se),tt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,tt&&ye.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),ce===!0&&U.beginShadows();let K=E.state.shadowsArray;if(ne.render(K,R,F),ce===!0&&U.endShadows(),($&&S.hasRenderPass())===!1){let _e=_.opaque,Re=_.transmissive;if(E.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(Re.length>0)for(let Pe=0,Ge=Ee.length;Pe<Ge;Pe++){let at=Ee[Pe];wh(_e,Re,R,at)}tt&&ye.render(R);for(let Pe=0,Ge=Ee.length;Pe<Ge;Pe++){let at=Ee[Pe];Eh(_,R,at,at.viewport)}}else Re.length>0&&wh(_e,Re,R,F),tt&&ye.render(R),Eh(_,R,F)}G!==null&&Y===0&&(j.updateMultisampleRenderTarget(G),j.updateRenderTargetMipmap(G)),$&&S.end(A),R.isScene===!0&&R.onAfterRender(A,R,F),we.resetDefaultState(),se=-1,Z=null,y.pop(),y.length>0?(E=y[y.length-1],j.setTextureUnits(E.state.textureUnits),ce===!0&&U.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,I!==null&&I.renderEnd()};function Js(R,F,te,$){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let _e=F.isArrayCamera?ve:ue;if(!R.frustumCulled||R.intersectsFrustum(_e)){$&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);let Re=N.update(R),Ee=R.material;Ee.visible&&_.push(R,Re,Ee,te,ze.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let _e=F.isArrayCamera?ve:ue;if(!R.frustumCulled||R.intersectsFrustum(_e)){let Re=N.update(R),Ee=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ze.copy(Re.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ee)){let Pe=Re.groups;for(let Ge=0,at=Pe.length;Ge<at;Ge++){let ut=Pe[Ge],Ne=Ee[ut.materialIndex];Ne&&Ne.visible&&_.push(R,Re,Ne,te,ze.z,ut,F)}}else Ee.visible&&_.push(R,Re,Ee,te,ze.z,null,F)}}}let K=R.children;for(let _e=0,Re=K.length;_e<Re;_e++)Js(K[_e],F,te,$)}function Eh(R,F,te,$){let{opaque:K,transmissive:_e,transparent:Re}=R;E.setupLightsView(te),ce===!0&&U.setGlobalState(A.clippingPlanes,te),$&&Me.viewport(B.copy($)),K.length>0&&An(K,F,te),_e.length>0&&An(_e,F,te),Re.length>0&&An(Re,F,te),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function wh(R,F,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let ut=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Bi(1,1,{generateMipmaps:!0,type:ut?Hi:gi,minFilter:ci,samples:Math.max(4,St.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let K=E.state.transmissionRenderTarget[$.id],_e=$.viewport||B;K.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);let Re=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(K),A.getClearColor(q),W=A.getClearAlpha(),W<1&&A.setClearColor(16777215,.5),A.clear(),tt&&ye.render(te);let Ge=A.toneMapping;A.toneMapping=Qi;let at=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),ce===!0&&U.setGlobalState(A.clippingPlanes,$),An(R,te,$),j.updateMultisampleRenderTarget(K),j.updateRenderTargetMipmap(K),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ne=0,mt=F.length;Ne<mt;Ne++){let Nt=F[Ne],{object:xt,geometry:Mt,material:Pt,group:Fe}=Nt;if(Pt.side===li&&xt.layers.test($.layers)){let Qt=Pt.side;Pt.side=Jt,Pt.needsUpdate=!0,Th(xt,te,$,Mt,Pt,Fe),Pt.side=Qt,Pt.needsUpdate=!0,ut=!0}}ut===!0&&(j.updateMultisampleRenderTarget(K),j.updateRenderTargetMipmap(K))}A.setRenderTarget(Re,Ee,Pe),A.setClearColor(q,W),at!==void 0&&($.viewport=at),A.toneMapping=Ge}function An(R,F,te){let $=F.isScene===!0?F.overrideMaterial:null;for(let K=0,_e=R.length;K<_e;K++){let Re=R[K],{object:Ee,geometry:Pe,group:Ge}=Re,at=Re.material;at.allowOverride===!0&&$!==null&&(at=$),Ee.layers.test(te.layers)&&Th(Ee,F,te,Pe,at,Ge)}}function Th(R,F,te,$,K,_e){I!==null&&K.isNodeMaterial&&I.setObject(R,K),R.onBeforeRender(A,F,te,$,K,_e),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(A,F,te,$,R,_e),K.transparent===!0&&K.side===li&&K.forceSinglePass===!1?(K.side=Jt,K.needsUpdate=!0,A.renderBufferDirect(te,F,$,K,R,_e),K.side=tr,K.needsUpdate=!0,A.renderBufferDirect(te,F,$,K,R,_e),K.side=li):A.renderBufferDirect(te,F,$,K,R,_e),R.onAfterRender(A,F,te,$,K,_e)}function Ah(R){let F=0;for(let te of R)te.texture!==null&&F++;return F}function Ba(R,F,te){F.isScene!==!0&&(F=Qe);let $=Ve.get(R),K=E.state.lights,_e=E.state.shadowsArray,Re=K.state.version,Ee=J.getParameters(R,K.state,_e,F,te,E.state.lightProbeGridArray),Pe=J.getProgramCacheKey(Ee),Ge=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;let at=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=ie.get(R.envMap||$.environment,at),$.envMapRotation=$.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Le),Ge=new Map,$.programs=Ge,$.programVariants=new Map);let ut=Ge.get(Pe);if(ut!==void 0){if($.currentProgram===ut&&$.lightsStateVersion===Re)return Ch(R,Ee),ut}else Ee.uniforms=J.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,te,Ee),R.onBeforeCompile(Ee,A),ut=J.acquireProgram(Ee,Pe),Ge.set(Pe,ut),$.uniforms=Ee.uniforms;let Ne=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=U.uniform),Ch(R,Ee),$.needsLights=Kp(R),$.lightsStateVersion=Re,$.needsLights&&(Ne.ambientLightColor.value=K.state.ambient,Ne.lightProbe.value=K.state.probe,Ne.sunLights.value=K.state.sun,Ne.sunLightShadows.value=K.state.sunShadow,Ne.directionalLights.value=K.state.directional,Ne.directionalLightShadows.value=K.state.directionalShadow,Ne.spotLights.value=K.state.spot,Ne.spotLightShadows.value=K.state.spotShadow,Ne.rectAreaLights.value=K.state.rectArea,Ne.ltc_1.value=K.state.rectAreaLTC1,Ne.ltc_2.value=K.state.rectAreaLTC2,Ne.pointLights.value=K.state.point,Ne.pointLightShadows.value=K.state.pointShadow,Ne.hemisphereLights.value=K.state.hemi,Ne.sunShadowMatrix.value=K.state.sunShadowMatrix,Ne.sunShadowCascade.value=K.state.sunShadowCascade,Ne.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ne.spotLightMatrix.value=K.state.spotLightMatrix,Ne.spotLightMap.value=K.state.spotLightMap,Ne.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Ah(E.state.lightProbeGridArray),$.currentProgram=ut,$.uniformsList=null,ut}function Yp(R,F,te,$,K){let _e=Ve.get(R),Re=_e.currentProgram.id+","+$+","+K,Ee=_e.programVariants.get(Re);return Ee===void 0?(Ee=Ba(R,F,te),_e.programVariants.set(Re,Ee)):(_e.currentProgram=Ee,_e.uniformsList=null,_e.outputColorSpace=$,_e.toneMapping=K),Ee}function Rh(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=ys.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function Ch(R,F){let te=Ve.get(R);te.outputColorSpace=F.outputColorSpace,te.batching=F.batching,te.batchingColor=F.batchingColor,te.instancing=F.instancing,te.instancingColor=F.instancingColor,te.instancingMorph=F.instancingMorph,te.skinning=F.skinning,te.morphTargets=F.morphTargets,te.morphNormals=F.morphNormals,te.morphColors=F.morphColors,te.morphTargetsCount=F.morphTargetsCount,te.numClippingPlanes=F.numClippingPlanes,te.numIntersection=F.numClipIntersection,te.vertexAlphas=F.vertexAlphas,te.vertexTangents=F.vertexTangents,te.toneMapping=F.toneMapping}function Zp(R,F,te,$,K){F.isScene!==!0&&(F=Qe),j.resetTextureUnits();let _e=F.fog,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,Ee=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ht.workingColorSpace,Pe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ge=ie.get($.envMap||Re,Pe),at=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ut=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,Nt=!!te.morphAttributes.color,xt=Qi;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(xt=A.toneMapping);let Mt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Pt=Mt!==void 0?Mt.length:0,Fe=Ve.get($),Qt=E.state.lights;if(ce===!0&&(Ie===!0||R!==Z)){let bt=R===Z&&$.id===se;U.setState($,R,bt)}let Ar=!1,Rr=!1;$.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Qt.state.version||K.isBatchedMesh&&Fe.batching===!1||!K.isBatchedMesh&&Fe.batching===!0||K.isBatchedMesh&&Fe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Fe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Fe.instancing===!1||!K.isInstancedMesh&&Fe.instancing===!0||K.isSkinnedMesh&&Fe.skinning===!1||!K.isSkinnedMesh&&Fe.skinning===!0||K.isInstancedMesh&&Fe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Fe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Fe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Fe.instancingMorph===!1&&K.morphTexture!==null||Fe.envMap!==Ge||$.fog===!0&&Fe.fog!==_e||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==U.numPlanes||Fe.numIntersection!==U.numIntersection)||Fe.vertexAlphas!==at||Fe.vertexTangents!==ut||Fe.morphTargets!==Ne||Fe.morphNormals!==mt||Fe.morphColors!==Nt||Fe.morphTargetsCount!==Pt||Fe.numLightProbeGrids!==Ah(E.state.lightProbeGridArray)?Ar=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==xt)&&(Rr=!0):(Ar=!0,Fe.__version=$.version);let jt=Fe.currentProgram;(Ar===!0||Rr===!0)&&(jt=Rr===!0?Yp($,F,K,Ee,xt):Ba($,F,K),I&&$.isNodeMaterial&&I.onUpdateProgram($,jt,Fe));let Rn=!1,cr=!1,Cr=!1,dt=jt.getUniforms(),Wt=Fe.uniforms;if(Me.useProgram(jt.program)&&(Rn=!0,cr=!0,Cr=!0),$.id!==se&&(se=$.id,cr=!0),Rn||Z!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",R.projectionMatrix),dt.setValue(H,"viewMatrix",R.matrixWorldInverse);let bt=dt.map.cameraPosition;bt!==void 0&&bt.setValue(H,Ue.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&dt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,cr=!0,Cr=!0)}if(Fe.needsLights&&(Qt.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",Qt.state.sunShadowMap,j),Qt.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",Qt.state.directionalShadowMap,j),Qt.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",Qt.state.spotShadowMap,j),Qt.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",Qt.state.pointShadowMap,j)),K.isSkinnedMesh){dt.setOptional(H,K,"bindMatrix"),dt.setOptional(H,K,"bindMatrixInverse");let bt=K.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),dt.setValue(H,"boneTexture",bt.boneTexture,j))}K.isBatchedMesh&&(dt.setOptional(H,K,"batchingTexture"),dt.setValue(H,"batchingTexture",K._matricesTexture,j),dt.setOptional(H,K,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",K._indirectTexture,j),dt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",K._colorsTexture,j));let Ei=te.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&O.update(K,te,jt),(cr||Fe.receiveShadow!==K.receiveShadow)&&(Fe.receiveShadow=K.receiveShadow,dt.setValue(H,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(Wt.envMapIntensity.value=F.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=by()),cr){if(dt.setValue(H,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&Jp(Wt,Cr),_e&&$.fog===!0&&X.refreshFogUniforms(Wt,_e),X.refreshMaterialUniforms(Wt,$,he,ge,E.state.transmissionRenderTarget[R.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let bt=M,ei=0;for(let qi of E.state.lightProbeGridArray)qi.texture!==null&&(bt.textures[ei]=qi.texture,bt.min[ei]=qi.boundingBox.min,bt.max[ei]=qi.boundingBox.max,bt.resolution[ei]=qi.resolution,ei++);for(let qi in bt)bt[qi].length=ei;Wt.probesSH.value=bt.textures,Wt.probesMin.value=bt.min,Wt.probesMax.value=bt.max,Wt.probesResolution.value=bt.resolution}ys.upload(H,Rh(Fe),Wt,j)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ys.upload(H,Rh(Fe),Wt,j),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&dt.setValue(H,"center",K.center),dt.setValue(H,"modelViewMatrix",K.modelViewMatrix),dt.setValue(H,"normalMatrix",K.normalMatrix),dt.setValue(H,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let bt=$.uniformsGroups;for(let ei=0,qi=bt.length;ei<qi;ei++){let Ph=bt[ei];be.update(Ph,jt),be.bind(Ph,jt)}}return jt}function Jp(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Kp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,F,te){let $=Ve.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ve.get(R.texture).__webglTexture=F,Ve.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let te=Ve.get(R);te.__webglFramebuffer=F,te.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,te=0){G=R,z=F,Y=te;let $=null,K=!1,_e=!1;if(R){let Re=Ve.get(R);if(Re.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,Re.__webglFramebuffer),B.copy(R.viewport),V.copy(R.scissor),me=R.scissorTest,Me.viewport(B),Me.scissor(V),Me.setScissorTest(me),se=-1;return}else if(Re.__webglFramebuffer===void 0)j.setupRenderTarget(R);else if(Re.__hasExternalTextures)j.rebindTextures(R,Ve.get(R.texture).__webglTexture,Ve.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(Re.__boundDepthTexture!==Ge){if(Ge!==null&&Ve.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(R)}}let Ee=R.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let Pe=Ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Pe[F])?$=Pe[F][te]:$=Pe[F],K=!0):R.samples>0&&j.useMultisampledRTT(R)===!1?$=Ve.get(R).__webglMultisampledFramebuffer:Array.isArray(Pe)?$=Pe[te]:$=Pe,B.copy(R.viewport),V.copy(R.scissor),me=R.scissorTest}else B.copy(Oe).multiplyScalar(he).floor(),V.copy(Ae).multiplyScalar(he).floor(),me=st;if(te!==0&&($=D),Me.bindFramebuffer(H.FRAMEBUFFER,$)&&Me.drawBuffers(R,$),Me.viewport(B),Me.scissor(V),Me.setScissorTest(me),K){let Re=Ve.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+F,Re.__webglTexture,te)}else if(_e){let Re=F;for(let Ee=0;Ee<R.textures.length;Ee++){let Pe=Ve.get(R.textures[Ee]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ee,Pe.__webglTexture,te,Re)}}else if(R!==null&&te!==0){let Re=Ve.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,te)}se=-1};function Ih(R){let F=Ve.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=St.textureFormatReadable(R.format),F.__typeReadable=St.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,te,$,K,_e,Re,Ee=0){if(!(R&&R.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){Me.bindFramebuffer(H.FRAMEBUFFER,Pe);try{let Ge=R.textures[Ee],at=Ge.format,ut=Ge.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ee);let Ne=Ih(Ge);if(Ne.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-$&&te>=0&&te<=R.height-K&&H.readPixels(F,te,$,K,de.convert(at),de.convert(ut),_e)}finally{let Ge=G!==null?Ve.get(G).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,F,te,$,K,_e,Re,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(F>=0&&F<=R.width-$&&te>=0&&te<=R.height-K){Me.bindFramebuffer(H.FRAMEBUFFER,Pe);let Ge=R.textures[Ee],at=Ge.format,ut=Ge.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ee);let Ne=Ih(Ge);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.bufferData(H.PIXEL_PACK_BUFFER,_e.byteLength,H.STREAM_READ),H.readPixels(F,te,$,K,de.convert(at),de.convert(ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Nt=G!==null?Ve.get(G).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Nt);let xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Pf(H,xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_e),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(mt),H.deleteSync(xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,te=0){let $=Math.pow(2,-te),K=Math.floor(R.image.width*$),_e=Math.floor(R.image.height*$),Re=F!==null?F.x:0,Ee=F!==null?F.y:0;j.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Re,Ee,K,_e),Me.unbindTexture()},this.copyTextureToTexture=function(R,F,te=null,$=null,K=0,_e=0){let Re,Ee,Pe,Ge,at,ut,Ne,mt,Nt,xt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(te!==null)Re=te.max.x-te.min.x,Ee=te.max.y-te.min.y,Pe=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,at=te.min.y,ut=te.isBox3?te.min.z:0;else{let dt=Math.pow(2,-K);Re=Math.floor(xt.width*dt),Ee=Math.floor(xt.height*dt),R.isDataArrayTexture?Pe=xt.depth:R.isData3DTexture?Pe=Math.floor(xt.depth*dt):Pe=1,Ge=0,at=0,ut=0}$!==null?(Ne=$.x,mt=$.y,Nt=$.z):(Ne=0,mt=0,Nt=0);let Mt=de.convert(F.format),Pt=de.convert(F.type),Fe;F.isData3DTexture?(j.setTexture3D(F,0),Fe=H.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(j.setTexture2DArray(F,0),Fe=H.TEXTURE_2D_ARRAY):(j.setTexture2D(F,0),Fe=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,F.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,F.unpackAlignment);let Qt=Me.getParameter(H.UNPACK_ROW_LENGTH),Ar=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),Rr=Me.getParameter(H.UNPACK_SKIP_PIXELS),jt=Me.getParameter(H.UNPACK_SKIP_ROWS),Rn=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Ge),Me.pixelStorei(H.UNPACK_SKIP_ROWS,at),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ut);let cr=R.isDataArrayTexture||R.isData3DTexture,Cr=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let dt=Ve.get(R),Wt=Ve.get(F),Ei=Ve.get(dt.__renderTarget),bt=Ve.get(Wt.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ei=0;ei<Pe;ei++)cr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(R).__webglTexture,K,ut+ei),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(F).__webglTexture,_e,Nt+ei)),H.blitFramebuffer(Ge,at,Ge+Re,at+Ee,Ne,mt,Ne+Re,mt+Ee,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Ve.has(R)){let dt=Ve.get(R),Wt=Ve.get(F);Me.bindFramebuffer(H.READ_FRAMEBUFFER,k),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let Ei=0;Ei<Pe;Ei++)cr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,K,ut+Ei):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,K),Cr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.__webglTexture,_e,Nt+Ei):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Wt.__webglTexture,_e),K!==0?H.blitFramebuffer(Ge,at,Ge+Re,at+Ee,Ne,mt,Ne+Re,mt+Ee,H.COLOR_BUFFER_BIT,H.NEAREST):Cr?H.copyTexSubImage3D(Fe,_e,Ne,mt,Nt+Ei,Ge,at,Re,Ee):H.copyTexSubImage2D(Fe,_e,Ne,mt,Ge,at,Re,Ee);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Cr?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Fe,_e,Ne,mt,Nt,Re,Ee,Pe,Mt,Pt,xt.data):F.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,_e,Ne,mt,Nt,Re,Ee,Pe,Mt,xt.data):H.texSubImage3D(Fe,_e,Ne,mt,Nt,Re,Ee,Pe,Mt,Pt,xt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_e,Ne,mt,Re,Ee,Mt,Pt,xt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_e,Ne,mt,xt.width,xt.height,Mt,xt.data):H.texSubImage2D(H.TEXTURE_2D,_e,Ne,mt,Re,Ee,Mt,Pt,xt);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Qt),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ar),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Rr),Me.pixelStorei(H.UNPACK_SKIP_ROWS,jt),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Rn),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&H.generateMipmap(Fe),Me.unbindTexture()},this.initRenderTarget=function(R){Ve.get(R).__webglFramebuffer===void 0&&j.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?j.setTextureCube(R,0):R.isData3DTexture?j.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?j.setTexture2DArray(R,0):j.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){z=0,Y=0,G=null,Me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var yt=512;function Ql(e){let t=document.createElement("canvas");t.width=t.height=yt;let i=t.getContext("2d",{willReadFrequently:!0});i.fillStyle="#808080",i.fillRect(0,0,yt,yt),i.lineCap="round",i.lineJoin="round",e((o,l,h,u)=>{for(let d of[-yt,0,yt])for(let c of[-yt,0,yt])o+d<-h||o+d>yt+h||l+c<-h||l+c>yt+h||(i.save(),i.translate(o+d,l+c),u(i),i.restore())});let r=i.getImageData(0,0,yt,yt).data,a=new Float32Array(yt*yt),n=0,s=0;for(let o=0;o<a.length;o++)n+=a[o]=r[o*4];n/=a.length;for(let o=0;o<a.length;o++)s+=(a[o]-n)**2;return s=Math.sqrt(s/a.length),a.map(o=>Math.min(255,Math.max(0,128+(o-n)/s*44)))}function Ey(){let e=pt(77),t=o=>{let l=Math.round(40+e()*175);return`rgba(${l},${l},${l},${o})`},i=Ql(o=>{for(let l=0;l<620;l++){let h=50+e()*170,u=4+e()*11,d=(e()-.5)*.12,c=(e()-.5)*10;o(e()*yt,e()*yt,h,p=>{p.rotate(d);for(let g=0;g<4;g++){p.strokeStyle=t(.13+e()*.15),p.lineWidth=Math.max(1,u/3);let v=(g-1.5)*u*.3,f=e()*22;p.beginPath(),p.moveTo(-h/2+f,v),p.quadraticCurveTo(0,v+c,h/2-e()*22,v),p.stroke()}})}}),r=Ql(o=>{for(let l=0;l<190;l++){let h=18+e()*58,u=Array.from({length:9},()=>.7+e()*.5),d=t(.16+e()*.14),c=.55+e()*.5,p=e()*3;o(e()*yt,e()*yt,h*1.6,g=>{g.rotate(p),g.fillStyle=d,g.beginPath();for(let v=0;v<=18;v++){let f=v/18*6.283,m=u[Math.floor(v/2)%9];g.lineTo(Math.cos(f)*h*m,Math.sin(f)*h*m*c)}g.fill()})}}),a=Ql(o=>{for(let l=0;l<2400;l++){let h=9+e()*17,u=2.5+e()*3.5,d=-1.57+(e()-.5)*1.5,c=t(.3+e()*.3);o(e()*yt,e()*yt,h+6,p=>{p.rotate(d),p.fillStyle=c,p.beginPath(),p.moveTo(-h/2,0),p.quadraticCurveTo(0,-u,h/2,0),p.quadraticCurveTo(0,u,-h/2,0),p.fill()})}}),n=new Uint8Array(yt*yt*4);for(let o=0;o<yt*yt;o++)n[o*4]=i[o],n[o*4+1]=r[o],n[o*4+2]=a[o],n[o*4+3]=255;let s=new _i(n,yt,yt,Bt);return s.wrapS=s.wrapT=Br,s.magFilter=Rt,s.minFilter=ci,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var wy,eh=()=>wy??=Ey(),Wd=(e,t)=>{let i=eh().image.data,r=a=>Math.floor((a-Math.floor(a))*yt)%yt;return i[(r(t)*yt+r(e))*4+1]/255};var Gt=256,Si=e=>{let t=Math.round(Math.max(0,Math.min(255,e)));return`rgb(${t},${t},${t})`};function Os(e){let t=[0,1,2].map(i=>{let r=document.createElement("canvas");r.width=r.height=Gt;let a=r.getContext("2d",{willReadFrequently:!0});return a.fillStyle=i?"#000":"#747474",a.fillRect(0,0,Gt,Gt),a.translate(Gt/2,Gt/2),a.lineCap=a.lineJoin="round",e(a,i),a.getImageData(0,0,Gt,Gt).data});return i=>t.map(r=>r[i*4])}var Ty=(e,t,i)=>{e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*1.15,-t*.18,i*1.05,-t*.72,0,-t),e.bezierCurveTo(-i*1.05,-t*.72,-i*1.15,-t*.18,0,0)};function Xd(e){return(t,i)=>{let r=pt(e),a=[];for(let n=0;n<9;n++)a.push([n*.698+r()*.34,34+r()*14,66+r()*12,25+r()*6,104]);for(let n=0;n<6;n++)a.push([n*1.047+.4+r()*.4,8+r()*10,62+r()*12,25+r()*5,128]);for(let n=0;n<4;n++)a.push([n*1.57+.9+r()*.5,-10+r()*6,50+r()*10,22+r()*4,150]);for(let[n,s,o,l,h]of a){let u=h+(r()-.5)*22;if(t.save(),t.rotate(n),t.translate(0,-s),Ty(t,o,l),i===2){t.fillStyle="#000",t.fill(),t.restore();continue}if(i){t.fillStyle="#fff",t.fill(),t.restore();continue}let d=t.createLinearGradient(0,0,0,-o);d.addColorStop(0,Si(u-34)),d.addColorStop(.45,Si(u)),d.addColorStop(1,Si(u+20)),t.fillStyle=d,t.fill(),t.save(),t.clip(),t.fillStyle="rgba(255,255,255,.1)",t.fillRect(-l*1.2,-o,l*1.2,o),t.restore(),t.strokeStyle=Si(u-46),t.lineWidth=2.4,t.stroke(),t.strokeStyle=Si(u+34),t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-4),t.lineTo(0,-o*.84),t.stroke(),t.restore()}}}var Ay=(e,t)=>{let i=pt(9);for(let[r,a,n]of[[-52,-44,36],[44,-58,32],[4,6,40],[-62,48,31],[58,42,36],[0,80,29],[-4,-92,25]]){let s=i()*6;e.save(),e.translate(r,a),e.rotate(s);for(let o=0;o<5;o++){if(e.save(),e.rotate(o*1.2566),e.beginPath(),e.ellipse(0,-n*.56,n*.41,n*.5,0,0,6.3),t===2)e.fillStyle="#000";else if(t)e.fillStyle="#fff";else{let l=e.createLinearGradient(0,0,0,-n);l.addColorStop(0,Si(96)),l.addColorStop(.5,Si(134)),l.addColorStop(1,Si(158)),e.fillStyle=l}e.fill(),t||(e.strokeStyle=Si(98),e.lineWidth=2,e.stroke()),e.restore()}e.beginPath(),e.arc(0,0,n*.24,0,6.3),e.fillStyle=t?"#fff":Si(150),e.fill(),e.restore()}},Ry=(e,t)=>{let i=pt(31);if(e.translate(0,-Gt/2+4),t!==2){for(let r=0;r<3;r++)for(let a=0;a<30;a++)for(let n of[-1,1]){let s=a/29,o=8+s*196,l=(28+74*Math.sin(Math.min(1,s*1.25+.16)*2.5))*(.92-r*.24)*(.84+i()*.3),h=92+r*26+s*24+(i()-.5)*26;e.strokeStyle=t?"#fff":Si(h),e.lineWidth=9-r*1.4,e.beginPath(),e.moveTo(0,o-10),e.quadraticCurveTo(n*l*.55,o-2,n*l,o+26+i()*12),e.stroke()}e.strokeStyle=t?"#fff":Si(84),e.lineWidth=5,e.beginPath(),e.moveTo(0,0),e.lineTo(0,222),e.stroke()}};function Cy(){let e=[Os(Xd(5)),Os(Xd(23)),Os(Ay),Os(Ry)],t=new Uint8Array(Gt*Gt*16);for(let r=0;r<Gt;r++)for(let a=0;a<Gt;a++)for(let n=0;n<4;n++){let s=(((n>>1)*Gt+(Gt-1-r))*2*Gt+(n&1)*Gt+a)*4,o=e[n](r*Gt+a);t[s]=o[0],t[s+1]=o[1],t[s+2]=o[2],t[s+3]=255}let i=new _i(t,2*Gt,2*Gt,Bt);return i.magFilter=Rt,i.minFilter=ci,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}var Iy,qd=()=>Iy??=Cy();var rt={NONE:0,LEAF:1,GRASS:2,PINE:3,BLOOM:4,GLOW:5},Et={uTime:{value:0},uWind:{value:1},uSnow:{value:0},uNight:{value:0},uTint:{value:Array.from({length:6},()=>new xe(1,1,1))},uPush:{value:new C(0,0,0)},uBrush:{get value(){return eh()}},uLa:{get value(){return qd()}},uInk:{value:.0105},uSite:{value:null},uBongXa:{value:null},uBongDam:{value:.4},uDat:{value:null},uDatK:{value:0},uThu:{value:0},uChieu:{value:0},uMua:{value:0},uLuoi:{value:0},uO:{value:new _t(0,0,0,0)},uVong:{value:new _t(0,0,0,0)},uOk:{value:1},uAm:{value:new _t(0,0,0,0)},uDen:{value:Array.from({length:8},()=>new C(0,0,0))}},jd=(e,t)=>`const vec3 ${e}[${t.length}] = vec3[${t.length}](${t.map(i=>`vec3(${i.slice(0,3).map(r=>r.toFixed(3)).join(",")})`).join(", ")});`;function Ft({crop:e=!1,double:t=!1,water:i=!1,ground:r=!1,ink:a=!1,soil:n=!1,che:s=!1,la:o=!1,metal:l=!1}={}){let h={vertexColors:!0,side:a?Jt:t?li:tr,transparent:i,opacity:i?.9:1},u=a||r||n||o,d=u?new wd(h):new Ds({...h,roughness:1,metalness:1,envMapIntensity:i?1.5:l?1.45:e?.65:.55});return o&&Object.assign(d,{alphaToCoverage:!0,blending:Ll,blendSrc:Cs,blendDst:Rs,blendSrcAlpha:Rs,blendDstAlpha:Cs}),d.la=o,d.u={...Et,uMul:{value:new xe(1,1,1)},uGray:{value:0},uGlow:{value:1}},d.onBeforeCompile=c=>{Object.assign(c.uniforms,d.u),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        ${r||i?"#define aSway 0.":`attribute vec4 aMau, aT, aO;
        #define aSway (aMau.w*4.)`}
        ${s?"uniform sampler2D uSite; attribute vec3 aTam;":""}
        ${a?"uniform float uInk, uSnow;":""}
        ${e?"attribute vec3 aRipe; attribute vec4 aFruit, aTint; attribute vec2 aGrow;":""}
        uniform float uTime, uWind; uniform vec3 uPush;
        varying float vKind; varying vec3 vW; varying float vGust; varying vec4 vT; ${e?"varying float vChin;":""}`).replace("#include <color_vertex>",`${i?"#include <color_vertex>":`vColor = vec4(1.);
        #ifdef USE_INSTANCING_COLOR
        vColor.rgb *= instanceColor.rgb;
        #endif`}
        ${r||i?"vKind = 0.; vT = vec4(0.);":"vec3 mauGoc = aMau.rgb*2.; vColor.rgb *= mauGoc; vKind = aO.w*8.; vT = aT*16.;"}
        ${e?"/* gi\u1ED1ng l\u1EA1: ch\u1EC9 ph\u1EA7n qu\u1EA3 \u0111\u1ED5i m\xE0u; w l\xE0 ph\u1EA7n gi\u1EEF l\u1EA1i m\xE0u g\u1ED1c, n\xEAn kh\u1ED1i kh\xF4ng c\xF3 \xF4 n\xE0y th\xEC kh\xF4ng \u0111\u1ED5i */ float tn = (1. - aTint.w) * aFruit.w; vColor.rgb = mix(mix(mauGoc, aTint.rgb * (.35 + dot(mauGoc, vec3(.3,.5,.2))), tn * .4), mix(aRipe, aTint.rgb * (.62 + .75 * dot(aRipe, vec3(.3,.5,.2))), tn), smoothstep(.62, 1., aGrow.x + aGrow.y)); vChin = smoothstep(.96, 1., aGrow.x);":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${a?"transformed += aO.xyz * 2. * uInk * (1. - uSnow*.3);":""}
        ${e?"transformed = mix(transformed, mix(aFruit.xyz, transformed, smoothstep(.45,.95,aGrow.x)), aFruit.w);":""}`).replace("#include <project_vertex>",`
        vec4 wp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        ${s?"/* c\xF3 \u0111\u1ED3 \u0111\xE8 l\xEAn th\xEC c\u1EA3 vi\xEAn \u0111\xE1, c\u1EA3 kh\xF3m c\u1ECF \u1EA9n c\xF9ng l\xFAc: h\u1ECFi \u1EDF t\xE2m v\xE0 b\u1ED1n ph\xEDa c\u1EE7a n\xF3 ch\u1EE9 kh\xF4ng h\u1ECFi t\u1EEBng \u0111\u1EC9nh, kh\xF4ng th\xEC c\xF2n tr\u01A1 m\u1ED9t m\u1EA3nh v\u1EE1 */ if (max(abs(aTam.x), abs(aTam.y)) < 15.6) { vec2 tq = aTam.xy/32. + .5; float tr = aTam.z/32.; float dl0 = max(texture2D(uSite, tq).b, max(max(texture2D(uSite, tq + vec2(tr, 0.)).b, texture2D(uSite, tq - vec2(tr, 0.)).b), max(texture2D(uSite, tq + vec2(0., tr)).b, texture2D(uSite, tq - vec2(0., tr)).b))); wp.y -= 2.5*step(.5, dl0); }":""}
        float gust = sin(dot(wp.xz, vec2(.55,.32)) - uTime*1.7)*.5+.5;
        gust = gust*gust*uWind;
        vGust = gust*aSway;
        float jig = sin(uTime*3.3 + wp.x*2.1 + wp.z*1.7)*.035;
        wp.xz += aSway*(vec2(.95,.35)*(.05+gust*.2) + jig*uWind);
        vec2 dp = wp.xz - uPush.xz; float dl = dot(dp,dp);
        float ps = exp(-dl*1.5)*uPush.y*aSway;
        wp.xz += normalize(dp+vec2(1e-3))*ps*.45; wp.y -= ps*.22;
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;`);let p=a?`
        diffuseColor.rgb = mix(mix(base*.34, vec3(.2,.092,.042), .66), vec3(.3,.31,.4), uSnow*.55);`:r?`
        vec2 q = vW.xz;
        vec4 site = texture2D(uSite, q/32. + .5); float inside = step(max(abs(q.x), abs(q.y)), 15.8); site.rg *= inside;
        float big = texture2D(uBrush, q*.045).g, wash = texture2D(uBrush, q*.13 + .37).g, dab = texture2D(uBrush, q*vec2(.34,.27)).b, ba = texture2D(uBrush, q*.071 + .53).g;
        /* l\u1EDBp chi ti\u1EBFt: t\u1EA5m b\u1ED1n m\xE9t xoay cho ng\u1ECDn c\u1ECF h\u01B0\u1EDBng l\xEAn theo m\xE1y quay, tr\u1ED9n hai b\u1EA3n l\u1EC7ch nhau \u0111\u1EC3 m\u1EAFt kh\xF4ng th\u1EA5y ch\u1ED7 l\u1EB7p */
        vec2 r = vec2(q.x*.9737 - q.y*.2280, -q.x*.2280 - q.y*.9737)*.25; vec4 D1 = texture2D(uDat, r), D2 = texture2D(uDat, vec2(.37 - r.x*.87, r.y*.87 + .61));
        vec4 D = mix(vec4(.5), mix(D1, D2, smoothstep(.40,.60, big + (D2.r-D1.r)*.3)), uDatK);
        float v = .92 + (big-.5)*.25 + (wash-.5)*.18 + (dab-.5)*mix(.42,.12,uDatK);
        vec3 grass = uTint[2]*v*mix(vec3(.90,.986,1.02), vec3(1.035,1.007,.895), smoothstep(.06,.94, big*.6 + dab*.4));
        /* c\u1ECF cao m\u1ECDc th\xE0nh \u0111\xE1m, tr\xE1nh l\u1ED1i \u0111i v\xE0 ch\xE2n nh\xE0; ngo\xE0i b\xECa r\u1EEBng th\xEC r\u1EADm h\u01A1n. M\xE9p \u0111\xE1m c\u1ECF ho\xE0 r\u1ED9ng, v\u1EABn gi\u1EEF h\u01B0\u1EDBng c\u1ECD v\xE0 chi ti\u1EBFt ng\u1ECDn c\u1ECF */
        float bia = smoothstep(12.5,17., max(abs(q.x), -q.y)), cao = smoothstep(-.31,.31, (ba-.53 + bia*.10)*1.7 - site.g*.5 - site.r*.55 + (D.g-.5)*.34 + (dab-.5)*.14);
        float L = mix(D.r, D.g, cao); float kho = smoothstep(.26,.96, texture2D(uBrush, q*.031 + .19).g + (wash-.5)*.25)*(1. - cao); /* v\u1EA1t c\u1ECF n\u1EAFng ch\xE1y ng\u1EA3 v\xE0ng, v\u1EA1t c\u1ECF cao xanh s\u1EABm: nh\xECn t\u1EEB xa m\u1EB7t \u0111\u1EA5t c\xF3 m\u1EA3ng l\u1EDBn m\u1EA3ng nh\u1ECF */ grass *= mix(vec3(1.014,1.014,.944), vec3(.70,.90,.62), cao)*mix(vec3(1.), vec3(1.15,1.02,.68), kho*.56);
        grass *= mix(vec3(.55,.70,.68), vec3(1.), smoothstep(.10,.50, L))*mix(vec3(1.), vec3(1.30,1.22,.98), smoothstep(.50,.92, L));
        /* c\u1ECF b\u1ECB gi\u1EABm: th\u1EA5p v\xE0 ng\u1EA3 v\xE0ng s\xE1t l\u1ED1i \u0111i */
        grass = mix(grass, grass*vec3(1.13,1.03,.74), smoothstep(.10,.44, site.r)*.7);
        { vec2 hq = q*2.3, hi = floor(hq), hf = fract(hq) - .5; float h1 = fract(sin(dot(hi, vec2(127.1,311.7)))*43758.55), h2 = fract(h1*91.7), h3 = fract(h1*37.3); vec2 ho = hf - (vec2(h2, h3) - .5)*.55; float mo = smoothstep(.56,.68, texture2D(uBrush, q*.093 + .21).g)*step(.36, h1), hg = atan(ho.y, ho.x), hr = length(ho*vec2(1.,1.12)), hR = (.105 + h2*.05)*(.78 + .22*cos(hg*5. + h3*6.)), aa = max(fwidth(hr), .012);
          vec3 hm = h3 < .45 ? vec3(.93,.92,.84) : h3 < .72 ? vec3(.95,.74,.22) : mix(vec3(.80,.62,.90), uTint[4], .35); hm = mix(hm, vec3(.93,.62,.14), 1. - smoothstep(.03,.03 + aa, hr));
          /* m\xF9a thu hoa d\u1EA1i t\xE0n, thay b\u1EB1ng l\xE1 r\u1EE5ng: phi\u1EBFn nh\u1ECDn hai \u0111\u1EA7u c\xF3 g\xE2n, d\xE0y h\u01A1n quanh g\u1ED1c c\xE2y */
          if (uThu > .01) { float g2 = h2*6.283; vec2 lo = mat2(cos(g2), sin(g2), -sin(g2), cos(g2))*ho; float la = abs(lo.y) - .075*(1. - lo.x*lo.x/.0289); vec3 lm = mix(vec3(.80,.30,.07), vec3(.93,.60,.12), h3)*(lo.y > 0. ? 1.08 : .86); float cr = step(.30, h1)*step(abs(lo.x), .17); hm = mix(hm, lm, uThu); hr = mix(hr, la, uThu); hR = mix(hR, 0., uThu); mo = mix(mo, max(cr*smoothstep(.40,.56, ba), cr*smoothstep(.10,.4, site.g)), uThu); aa = max(fwidth(hr), .012); }
          float hd = (1. - smoothstep(hR - aa, hR + aa, hr))*mo*smoothstep(.16,.05, aa)*(1. - uSnow)*step(site.r, .3); grass = mix(grass, hm*(.86 + wash*.3), hd*.92); }
        /* \u0111\u1EA5t n\u1EC7n: m\u1EA3ng loang, s\u1ECFi n\u1ED5i c\xF3 s\xE1ng t\u1ED1i */
        vec3 dirt = mix(vec3(.34,.185,.075), vec3(.64,.385,.165), smoothstep(.10,.58, D.b)); dirt = mix(dirt, vec3(.80,.65,.45), smoothstep(.62,.88, D.b)); dirt *= .95 + (wash-.5)*.36 + (big-.5)*.2 + (dab-.5)*mix(.3,.1,uDatK);
        /* ch\xE2n nh\xE0, ch\xE2n r\xE0o, g\u1ED1c c\xE2y: c\u1ECF th\u01B0a d\u1EA7n l\u1ED9 \u0111\u1EA5t, r\u1ED3i t\u1EDBi v\u1EC7t t\u1ED1i s\xE1t ch\xE2n */
        float mon = smoothstep(.40,.86, site.g + (.5-D.r)*.7 + (dab-.5)*.3); grass = mix(grass, dirt*vec3(.80,.78,.74), mon*.62*(1. - uSnow));
        float xuanHa = (1. - uThu)*(1. - uSnow)*(1. - smoothstep(.05,.28,uNight))*(1. - clamp(uChieu*2.2, 0., 1.));
        grass = mix(vec3(dot(grass, vec3(.32,.56,.12))), grass, mix(.90, .80, xuanHa))*mix(vec3(.95,.965,.99), vec3(1.035,.995,1.045), xuanHa)*(1. - site.g*.40); /* d\u1ECBu b\u1EDBt xanh g\u1EAFt */
        /* l\u1ED1i \u0111i th\u1EA5p h\u01A1n c\u1ECF m\u1ED9t ch\xFAt: m\xE9p c\u1ECF r\u1EE7 xu\u1ED1ng, b\xEAn ph\xEDa n\u1EAFng c\xF3 v\u1EC7t b\xF3ng c\u1EE7a m\xE9p c\u1ECF */
        float rag = (.5-D.r)*.52 + (wash-.5)*.2, path = smoothstep(.49,.57, site.r + rag*.42 + (dab-.5)*mix(.24,.06,uDatK));
        float bo = texture2D(uSite, (q + vec2(-.150,.070))/32. + .5).r*inside; dirt *= 1. - .50*smoothstep(.60,.44, bo + rag*.42)*uDatK;
        float alongG = q.y - (-6.5 + sin(q.x*.32)*.75 + q.x*.1), zpG = cos(q.x*.32)*.24 + .1;
        vec2 oAoG = (q - vec2(8.1,-.9))*vec2(1.,1.3), gAoG = oAoG*vec2(1.,1.3); float lAoG = length(oAoG), dDat = min((abs(alongG) - 1.004)*inversesqrt(1. + zpG*zpG), (lAoG - 1.704)*lAoG*inversesqrt(dot(gAoG, gAoG) + 1e-6));
        /* b\u1EDD n\u01B0\u1EDBc: m\xE9p c\u1ECF r\u1EE7 \u0111\u1ED5 b\xF3ng xu\u1ED1ng d\u1EA3i \u0111\u1EA5t \u1EA9m s\u1EADm r\u1ED9ng 0,10..0,18 \u0111\u01A1n v\u1ECB (c\u1EA3 su\u1ED1i l\u1EABn ao) */
        float wDat = .14 + (wash - .5)*.08, mepCo = dDat - wDat + (.5 - D.r)*.058*uDatK + (dab - .5)*.018, bank = 1. - smoothstep(-.022,.022, mepCo);
        vec3 mud = mix(vec3(.135,.082,.040), vec3(.285,.190,.102), smoothstep(.15,.78, D.b + (wash-.5)*.36)); mud *= (.78 + .22*smoothstep(.0,.09, max(dDat, 0.)))*(1. - .38*smoothstep(-.065,-.004, mepCo)*uDatK);
        dirt *= mix(vec3(1.), vec3(.60,.58,.62), uMua); grass *= mix(vec3(1.), vec3(.86,.93,.94), uMua); { float vung = smoothstep(.56,.62, wash*.7 + big*.3 - (D.b-.5)*.12)*path*uMua; dirt = mix(dirt, vec3(.30,.40,.47), vung*.75); }
        base = mix(grass, dirt, path); base *= 1. - .22*path*(1.-path)*4.*(1.-bank);
        base = mix(base, mud, bank);
        /* tuy\u1EBFt: ph\u1EE7 d\xE0y, ch\u1ED7 c\u1ECF cao c\xF2n nh\xFA v\xE0i ng\u1ECDn */
        float cover = smoothstep(sn*.55, sn*.55+.4, uSnow) * (1. - bank*.6) * (1. - cao*smoothstep(.62,.9, D.g)*.55*uDatK);
        vec3 snowc = mix(vec3(.66,.75,.93), vec3(.9,.93,.98), smoothstep(.3,.66, wash*.55+big*.3+dab*.15 + (D.b-.5)*.10)) * (1. - site.g*.22);
        base = mix(base, snowc, cover);
        base *= mix(vec3(1.), mix(vec3(.56,.62,.72), vec3(.6,.68,.86), uSnow), texture2D(uBongXa, (q + vec2(42.,40.))/vec2(84.,64.)).r*uBongDam);
        if (uLuoi > 0.) { /* l\u01B0\u1EDBi \xF4 l\xFAc x\xE2y: k\u1EBB m\u1EA3nh, \xF4 c\u1EA5m s\u1EABm \u0111i, \xF4 \u0111ang ng\u1EAFm xanh ho\u1EB7c \u0111\u1ECF */
          vec2 c = (q - vec2(0., .29))/.73, f = abs(fract(c) - .5), fw = fwidth(c); float ke = max(smoothstep(.5 - .02 - fw.x, .5 - .01, f.x), smoothstep(.5 - .02 - fw.y, .5 - .01, f.y));
          float cam = step(.5, texture2D(uSite, ((floor(c) + .5)*.73 + vec2(0., .29))/32. + .5).a), trong = step(abs(q.x), 15.33)*step(abs(q.y + 2.), 12.52);
          vec3 v2 = mix(base, base*vec3(.62,.6,.66), cam*.75); v2 = mix(v2, vec3(1.,.98,.86), ke*(.34 - cam*.2)); base = mix(base, v2, uLuoi*trong);
          vec2 lo = step(uO.xy, q), hi = step(q, uO.zw); float o = lo.x*lo.y*hi.x*hi.y; base = mix(base, mix(vec3(.85,.12,.05), vec3(.25,.75,.18), uOk), o*.62*uLuoi);
          float dv = length(q - uVong.xy) - uVong.z; if (uVong.z > 0.) base = mix(base, vec3(1.,.86,.35), uLuoi*((1. - smoothstep(.0,.09, abs(dv)))*.8 + step(dv, 0.)*.1));
        }
        { vec2 dh = q - uAm.xy; float am = clamp(uAm.w, 0., 1.)*exp(-dot(dh,dh)*.045); base = mix(base, vec3(dot(base, vec3(.3,.5,.2)))*vec3(1.42,.92,.5), am*.8); }
        diffuseColor.rgb = base;`:i?`
        float edge = abs(vColor.r), sl = uTime*.045;
        float along = vW.z - (-6.5 + sin(vW.x*.32)*.75 + vW.x*.1), zp = cos(vW.x*.32)*.24 + .1; // u\u1ED1n theo d\xF2ng su\u1ED1i
        vec2 oAo = (vW.xz - vec2(8.1,-.9))*vec2(1.,1.3); float lAo = length(oAo), ao = step(lAo, 2.6); vec2 u = mix(vec2(vW.x, along), oAo*vec2(.8,.85), ao); sl *= 1. - ao*.8;
        float mep = mix(abs(along)/1.004, lAo/1.704, ao); // 0 gi\u1EEFa l\xF2ng n\u01B0\u1EDBc, 1 \u0111\xFAng ch\u1ED7 n\u01B0\u1EDBc ch\u1EA1m b\u1EDD
        float dBo = mix((1.004 - abs(along))*inversesqrt(1. + zp*zp), (1.704 - lAo)*lAo*inversesqrt(dot(oAo*vec2(1.,1.3), oAo*vec2(1.,1.3)) + 1e-6), ao);
        float aaBo = max(fwidth(dBo), .007), wA = smoothstep(-aaBo, aaBo*1.5, dBo);
        /* n\u01B0\u1EDBc c\xF3 \u0111\xE1y: tia nh\xECn kh\xFAc x\u1EA1 xu\u1ED1ng l\xF2ng s\u1ECFi, c\xE0ng s\xE2u m\xE0u \u1EA5m c\xE0ng m\u1EA5t, ch\u1EC9 c\xF2n xanh th\u1EB3m. N\u01B0\u1EDBc n\xF4ng th\xEC th\u1EA5y r\xF5 s\u1ECFi v\xE0 v\xE2n n\u1EAFng */
        vec3 vd = normalize((vec4(vViewPosition, 0.)*viewMatrix).xyz);
        float w1 = texture2D(uBrush, vec2(u.x*.075 - sl*1.2, u.y*.19)).g, w2 = texture2D(uBrush, vec2(u.x*.13 - sl*2.1, u.y*.33 + .37)).g, w3 = texture2D(uBrush, vec2(u.x*.05 - sl*.6, u.y*.11 + .7)).g, lang = texture2D(uBrush, vW.xz*.052 + .31).g;
        float sau = .035 + .60*(1. - smoothstep(.22, 1.03, mep + (lang-.5)*.55)); vec2 lay = (vec2(w1, w2) - .5)*(.10 + sau*.16);
        vec2 day = vW.xz - vd.xz/max(vd.y, .35)*sau*.66 + lay, rd = vec2(day.x*.9737 - day.y*.2280, -day.x*.2280 - day.y*.9737)*.25;
        float da = mix(.5, texture2D(uDat, rd).a, uDatK), reu = smoothstep(.48,.66, texture2D(uBrush, day*.11 + .6).g);
        vec3 longS = mix(vec3(.080,.066,.045), vec3(.60,.48,.30), smoothstep(.14,.90, da)); longS = mix(longS, longS*vec3(.55,.86,.40), reu*.75);
        if (ao > .5) { /* b\xF3ng l\xE1 s\xFAng n\u1EB1m d\u01B0\u1EDBi \u0111\xE1y ao, l\u1EC7ch theo n\u1EAFng */ vec2 pd = day - vec2(8.1,-.9) - vec2(.17,-.05); float bl = 0.; for (int i = 0; i < 6; i++) bl = max(bl, 1. - smoothstep(LA_SUNG[i].z*.80, LA_SUNG[i].z*1.16, length(pd - LA_SUNG[i].xy))); longS *= 1. - bl*.62*(1. - uNight*.5); }
        if (uNight < .95 && uMua < .95) { /* v\xE2n n\u1EAFng \u0111an l\u01B0\u1EDBi, ch\u1EC9 s\xE1ng \u1EDF ch\u1ED7 n\xF4ng */ vec2 cp = mod(day*2.6, 6.2832) - 25.1327, ci = cp; float cc = 1.; for (int n = 0; n < 3; n++) { float ct = uTime*.42*(1. - 3.5/float(n + 1)); ci = cp + vec2(cos(ct - ci.x) + sin(ct + ci.y), sin(ct - ci.y) + cos(ct + ci.x)); cc += 1./length(vec2(cp.x/(sin(ci.x + ct)/.05), cp.y/(cos(ci.y + ct)/.05))); } cc = pow(abs(1.17 - pow(cc/3., 1.4)), 8.); longS += longS*vec3(1.5,1.45,1.0)*min(cc, 1.2)*exp(-sau*2.6)*(1. - uNight)*(1. - uMua)*uDatK; }
        vec3 qua = exp(-sau*vec3(5.4,1.75,1.45)); base = longS*qua*1.12 + mix(vec3(.050,.40,.43), vec3(.010,.185,.315), smoothstep(.05,.60, sau))*(1. - exp(-sau*5.));
        { /* c\xE1: ao c\xF3 m\u1EA5y con v\xE0ng l\u01B0\u1EE3n v\xF2ng, su\u1ED1i c\xF3 c\xE1 s\u1EABm b\u01A1i ng\u01B0\u1EE3c d\xF2ng \u0111\u1EE9ng m\u1ED9t ch\u1ED7 */ vec2 cq = day - vW.xz; cq = vW.xz + cq*.55; float ca = 0.; vec3 cm = vec3(0.); int N = ao > .5 ? 4 : 1;
          for (int i = 0; i < N; i++) { float fi = float(i), ct, dai = 1.; vec2 c, h; if (ao > .5) { ct = uTime*(.15 + fi*.028) + fi*1.83; float ch = i == 1 || i == 3 ? -1. : 1.; vec2 e = vec2(.72 + fi*.13, .46 + fi*.085); c = vec2(8.1,-.86) + vec2(cos(ct)*ch, sin(ct))*e; h = normalize(vec2(-sin(ct)*ch, cos(ct))*e); dai = .86 + fi*.1; }
            else { float o = floor(vW.x/3.9), hs = fract(sin(o*12.9898)*43758.55); c.x = o*3.9 + 1.0 + hs*1.9 + sin(uTime*.23 + o)*.22; c.y = -6.5 + sin(c.x*.32)*.75 + c.x*.1 + (fract(hs*17.3) - .5)*.75 + sin(uTime*.31 + o*2.)*.10; h = normalize(vec2(-1., -(cos(c.x*.32)*.24 + .1))); dai = .95 + hs*.45; }
            vec2 q = cq - c; q = vec2(dot(q, h), dot(q, vec2(-h.y, h.x)))/dai; q.y += sin(q.x*15. + uTime*6.5 + fi)*.020*smoothstep(.09,-.18, q.x); float d = min(length(vec2((q.x - .01)/.135, q.y/.044)) - 1., max(max(-.235 - q.x, q.x + .10)*14., abs(q.y)*14. - (-.10 - q.x)*7.5 - .12)), k = 1. - smoothstep(-.10,.22, d);
            if (k > ca) { ca = k; float van = smoothstep(.46,.56, texture2D(uBrush, vec2(q.x*1.3 + fi*.3, q.y*1.7 + .2)).g); cm = ao > .5 ? mix(i == 2 ? vec3(.95,.86,.66) : vec3(.98,.42,.06), i == 1 ? vec3(.98,.90,.80) : vec3(.86,.22,.04), van) : mix(vec3(.10,.13,.10), vec3(.30,.32,.20), smoothstep(.02,-.03, abs(q.y) - .012)); } }
          base = mix(base, cm*mix(vec3(1.), qua, .45) + vec3(.0,.04,.05), ca*(ao > .5 ? .88 : .62)*(1. - uNight*.55)*(1. - uSnow)*step(mep, .97)); }
        /* m\u1EB7t n\u01B0\u1EDBc soi b\u1EDD ph\xEDa xa: d\u1EA3i \u0111\u1EA5t s\u1EABm r\u1ED3i t\u1EDBi c\u1ECF, xa n\u1EEFa l\xE0 b\xF3ng c\xE2y; m\u1EA3ng tr\u1EDDi s\xE1ng tr\xF4i ch\u1EADm */
        float xaB = mix(-along, -oAo.y/1.704, ao) + (w1-.5)*.30 + sin(u.y*34. + u.x*3. + uTime*1.1)*.016, soiB = smoothstep(.55,.74, xaB);
        base = mix(base, mix(vec3(.075,.135,.040), vec3(.080,.052,.030), smoothstep(.76,.90, xaB))*mix(vec3(1.), vec3(.7,.75,1.), uNight), soiB*.66);
        base = mix(base, base*vec3(.55,.74,.66), smoothstep(-.35,.55, xaB)*smoothstep(.44,.62, lang)*.55);
        base = mix(base, mix(vec3(.40,.70,.86), vec3(.10,.16,.32), uNight), smoothstep(.53,.70, w3)*(1. - soiB)*.26);
        float nong = smoothstep(.15,.95, mep + (w1-.5)*.5);
        /* g\u1EE3n m\u1EC1m u\u1ED1n theo d\xF2ng: t\u1EEBng qu\xE3ng ng\u1EAFn \u0111\u1EADm r\u1ED3i nh\u1EA1t, kh\xF4ng k\u1EBB k\xEDn m\u1EB7t n\u01B0\u1EDBc nh\u01B0 k\xEDnh r\u1EA1n */
        float pha = u.y*8.5 + sin(u.x*.85 - uTime*.32)*.9 + sin(u.x*1.9 + u.y*2.3 + uTime*.21)*.5 + (w3-.5)*3.2, song = sin(pha), quang = smoothstep(.12,.75, sin(u.x*1.25 - uTime*.5 + floor(pha/6.2832 + .25)*2.4)*.5 + .5);
        float ro = clamp(1.4 - fwidth(pha)*.9, 0., 1.), net = smoothstep(.86,.99, song)*quang*ro*(1. - ao*.55);
        base = mix(base, vec3(.52,.83,.88), net*.42*(1. - nong*.45)); base *= 1. - smoothstep(-.35,-.95, song)*.10*ro;
        float wFres = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.2);
        base = mix(base, mix(vec3(.36,.68,.92), vec3(.10,.16,.32), uNight), wFres * .42);
        float glint = smoothstep(.93, .985, sin(vW.x*5.3 - uTime*2.1 + w1*9.0)*sin(along*11. + uTime*1.6 + w3*9.0));
        base += vec3(1.0, .96, .82) * glint * (1. - uNight*.72) * .30 * (1. - uMua);
        /* vi\u1EC1n b\u1ECDt m\u1EC1m r\u1EA5t m\u1EA3nh s\xE1t b\u1EDD (0,03..0,05), l\xFAc r\u1ED9ng l\xFAc h\u1EB9p theo d\xF2ng ch\u1EA3y, c\u1EA3 su\u1ED1i l\u1EABn ao; quanh \u0111\xE1 gi\u1EEFa d\xF2ng th\xEC c\xF3 v\xF2ng b\u1ECDt v\xE0 v\u1EC7t n\u01B0\u1EDBc r\u1EBD \u0111\xF4i */
        float phaBo = ao > .5 ? oAo.x*3.4 + oAo.y*2.9 : u.x*3.3;
        float cum = smoothstep(.28,.74, texture2D(uBrush, vW.xz*.22 - vec2(sl*3.2, sl*.7)).g), ren = texture2D(uBrush, vW.xz*.64 - vec2(sl*5.5, sl*1.3)).g;
        float rBot = mix(.030, .050, cum), dBot = max(0., dBo + sin(phaBo + uTime*.65)*.003 + (ren - .5)*.006);
        float bot = min(.55, smoothstep(-.004, .008, dBo)*(1. - smoothstep(rBot*.34, rBot, dBot))*(.18 + .37*cum)*(.86 + .14*ren)), botDa = 0.;
        if (ao < .5) for (int i = 0; i < 6; i++) { vec2 q = vW.xz - DA_SUOI[i].xy; float R = DA_SUOI[i].z; if (abs(q.x - .6) > 1.6) continue; q = vec2(q.x + q.y*.12, q.y - q.x*.12); float d = length(q*vec2(.92,1.08)) + (ren-.5)*.09, v = abs(q.y) - R*.78 - q.x*.17; botDa += smoothstep(R*.80, R*1.0, d)*(1. - smoothstep(R*1.10, R*1.32, d))*.85 + step(0., q.x)*exp(-q.x*1.25)*smoothstep(.095,.01, abs(v + (ren-.5)*.10))*.75 + step(0., q.x)*exp(-q.x*2.1)*smoothstep(.02,-.10, v)*smoothstep(.46,.60, ren)*.7; }
        base = mix(base, vec3(.86,.95,.96), min(bot + botDa, 1.)*(1. - uNight*.3));
        if (uMua > .01) { /* gi\u1ECDt m\u01B0a r\u01A1i: v\xF2ng g\u1EE3n n\u1EDF ra r\u1ED3i tan */ float vg = 0.; for (int i = 0; i < 2; i++) { vec2 rq = vW.xz*(1.7 + float(i)*.6) + float(i)*7.3, ri = floor(rq), rf = fract(rq) - .5; float rh = fract(sin(dot(ri, vec2(12.99,78.23)))*43758.55), rt = fract(uTime*(.8 + rh*.5) + rh*9.), rd2 = length(rf - (vec2(rh, fract(rh*17.3)) - .5)*.4); vg += (1. - smoothstep(.02,.06, abs(rd2 - rt*.3)))*(1. - rt); } base = mix(base*mix(vec3(1.), vec3(.80,.88,.90), uMua), vec3(.80,.93,.97), min(vg, 1.)*.62*uMua); }
        base = mix(base, base*vec3(1.1,.92,.95) + vec3(.40,.17,.13)*(.22 + net*.8 + smoothstep(.45,.7, w3)*.75)*(1. - soiB*.6), uChieu);
        if (uSnow > .01) { /* b\u0103ng: m\u1EA3ng trong m\u1EA3ng \u0111\u1EE5c, v\u1EBFt n\u1EE9t m\u1EA3nh, tuy\u1EBFt d\u1ED3n v\xE0o s\xE1t b\u1EDD */ float b1 = texture2D(uBrush, vW.xz*.085 + .2).g, b2 = texture2D(uBrush, vW.xz*vec2(.24,.31)).g; vec2 vg = vW.xz*.85 + (vec2(b1, b2) - .5)*.9, vo = floor(vg), vf = fract(vg); float f1 = 9., f2 = 9.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = vec2(i, j), h = fract(sin(vec2(dot(vo + o, vec2(127.1,311.7)), dot(vo + o, vec2(269.5,183.3))))*43758.55); float d = length(o + h - vf); if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d; }
          float nut = 1. - smoothstep(.012,.012 + max(fwidth(f2 - f1), .022), f2 - f1); vec3 bang = mix(vec3(.36,.57,.72), vec3(.70,.84,.93), smoothstep(.34,.64, b1*.7 + b2*.3)); bang = mix(bang, vec3(.90,.96,.99), nut*.6*smoothstep(.40,.60, b2 + .06)); bang = mix(bang, vec3(.88,.92,.98), smoothstep(.66,.94, mep + (b2-.5)*.7 + (b1-.5)*.5)); base = mix(base, bang, uSnow*.94); }
        diffuseColor.rgb = base; diffuseColor.a *= wA;`:`
        float curved = step(8., vT.y);
        vec2 g = vec2(vT.x, vT.z) + seed*vec2(41.3, 17.9);
        float st = texture2D(uBrush, g*vec2(.24,.62)).r, wash = texture2D(uBrush, vW.xz*.16 + vec2(vW.y*.13, vW.y*.21) + seed).g;
        ${e?"st = .5 + (st-.5)*.6;":""}
        bool leafy = kd > 0 && kd < 5;
        base *= 1. + (st-.5)*(leafy ? .2 : .42) + (wash-.5)*.3;
        base *= mix(vec3(.93,.98,1.07), vec3(1.05,1.01,.91), smoothstep(.34,.66, wash));
        /* n\xE9t vi\u1EC1n m\u1EA3nh d\u1ECDc m\xE9p v\xE1n, m\xE9p ng\xF3i; b\xEAn trong c\xF3 v\u1EC7t s\xE1ng */
        float e = min(min(vT.x, vT.y), min(vT.z, vT.w)) + (st-.5)*.012, px = fwidth(e);
        float line = (1. - smoothstep(.002, .004 + max(px*1.5, .012), e)) * (1. - smoothstep(.02,.06,px)) * (1.-curved);
        base *= 1. + .16*(1.-curved)*smoothstep(.012,.03,e)*(1.-smoothstep(.03,.085,e));
        base = mix(base, base*vec3(.5,.38,.33), line*.75);
        /* m\u1EB7t cong t\u1ED1i d\u1EA7n \u1EDF r\xECa, nh\u01B0 kh\u1ED1i \u0111\u01B0\u1EE3c t\xF4 b\xF3ng */
        float rim = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        base *= 1. - curved*(leafy ? .3 : .42)*smoothstep(.5, .98, rim);
        ${n?"/* \u0111\u1EA5t c\xE0y: s\u01B0\u1EDDn khu\u1EA5t n\u1EAFng (+x) s\u1EADm h\u01A1n, tr\xEAn s\u1ED1ng lu\u1ED1ng \u0111i\u1EC3m c\u1EE5c \u0111\u1EA5t nh\u1ECF l\u1EA5m t\u1EA5m */ float songL = smoothstep(.09,.145, vW.y), khuat = smoothstep(-.05,.46, wn.x*.88 - wn.z*.25); base *= mix(1.10, .64, khuat)*(.75 + .32*smoothstep(.015,.155, vW.y)); { vec2 cq = vW.xz*11.5, ci = floor(cq), cf2 = fract(cq) - .5; float ch1 = fract(sin(dot(ci, vec2(127.1,311.7)))*43758.55), ch2 = fract(ch1*73.1); vec2 co = cf2 - (vec2(ch1, ch2) - .5)*.44; float cr = (.15 + ch2*.15)*step(.28, ch1), cd = length(co*vec2(1.,1.15)); float hatD = (1. - smoothstep(cr*.58, cr, cd))*songL; base *= 1. + hatD*(co.x - co.y*.5 < 0. ? .34 : -.27); }":""}
        ${o?"/* c\xE0nh th\xF4ng: tuy\u1EBFt \u0111\u1ECDng th\xE0nh m\u1EA3ng \u1EDF l\u01B0ng c\xE0nh, \u0111\u1EA7u c\xE0nh v\xE0 ch\u1ED7 khu\u1EA5t v\u1EABn xanh s\u1EABm */ float tuyetThong = smoothstep(.0,.09, vT.z*.55 + (laM.r-.42)*.7 + (seed-.5)*.62 + (sn-.5)*.9 - .3);":""}
        float cover = ${o?"(vT.w > 9.5 ? (kd == 3 ? tuyetThong : smoothstep(.52,.62, wn.y + (sn-.5)*.5 + (laM.r-.5)*.3)) : smoothstep(.3,.62, wn.y + (sn-.5)*.35))":"smoothstep(.3,.62, wn.y + (sn-.5)*.35)"} * smoothstep(sn*.55, sn*.55+.4, uSnow)${e?"*smoothstep(.42,.62,st*.5+wash*.5)*.6":n?"*smoothstep(.12,.158, vW.y + (texture2D(uBrush, vW.xz*.55 + .2).g-.5)*.14)*.9":""};
        base = mix(base, mix(vec3(.68,.77,.94), vec3(.9,.93,.98), smoothstep(.35,.62, wash*.6+st*.4)), kd==5 ? 0. : kd==3 && vT.w < 9.5 ? cover*.12 : cover);
        diffuseColor.rgb = base;`;c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uTint[6]; uniform vec3 uMul; uniform float uSnow, uNight, uGray, uGlow, uTime, uMua, uChieu; uniform sampler2D uBrush; ${o?"uniform sampler2D uLa;":""} ${r?"uniform sampler2D uSite, uBongXa, uDat; uniform float uLuoi, uOk, uBongDam, uDatK, uThu; uniform vec4 uO, uVong, uAm;":""} ${r||n?"uniform vec3 uDen[8];":""} ${i?`uniform sampler2D uDat; uniform float uDatK; ${jd("DA_SUOI",In)} ${jd("LA_SUNG",Cn)}`:""}
        varying float vKind; varying vec3 vW; varying float vGust; varying vec4 vT; ${e?"varying float vChin;":""}`).replace("#include <color_fragment>",`#include <color_fragment>
        int kd = int(floor(vKind + .02)); float seed = fract(vKind + .02);
        vec3 wn = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); float sn = uSnow > .001 ? texture2D(uBrush, vW.xz*.19 + .11).g : .5;
        vec3 base = diffuseColor.rgb * uMul;
        ${o?`float laO = floor(vT.w - 9.5); vec2 laU = clamp(vec2(vT.x, vT.z), .004, .996)*.5; vec4 laM = texture2D(uLa, laU + vec2(mod(laO, 2.), floor(laO*.5))*.5); float laA = 1.;
        if (laO > -.5) { /* nh\xECn xa th\xEC h\u1EA1 ng\u01B0\u1EE1ng, \u0111\u1EC3 t\xE1n kh\xF4ng th\u01B0a d\u1EA7n */ float xa = clamp(log2(max(1e-4, length(fwidth(laU))*512.))*.25, 0., 1.), ng = mix(.5, .3, xa); laA = clamp((laM.g - ng)/max(fwidth(laM.g), .04) + .5, 0., 1.); if (laA < .3) discard; base *= .4 + laM.r*1.2; base = mix(base, vec3(.95,.62,.12), laM.b); }`:""}
        if (kd > 0 && kd < 5) base *= uTint[kd];
        base *= 1. + vGust*.35;
        base = mix(base, vec3(dot(base, vec3(.3,.5,.2)))*vec3(.92,.95,.9), uGray);
        ${n?"base = mix(base, vec3(dot(base, vec3(.4,.45,.15)))*vec3(1.0,.80,.66), uSnow*.75); base *= mix(vec3(1.), vec3(.68,.66,.68), uMua);":e?"base = mix(base, vec3(dot(base, vec3(.3,.5,.2)))*vec3(.98,1.,.74), uSnow*.7*smoothstep(.0,.06, base.g - max(base.r, base.b))); base = mix(base, mix(base, vec3(dot(base, vec3(.3,.5,.2))), .10)*vec3(.75,.74,.89), uMua)*mix(1., mix(.24,.68,vChin), smoothstep(.35,1.,uNight));":""}${o?"if (laO > 1.5 && laO < 2.5) base = mix(base, uTint[1]*(.35 + laM.r*.5), uSnow); /* m\xF9a \u0111\xF4ng b\u1EE5i hoa ch\u1EC9 c\xF2n l\xE1 */":""}
        ${p}${o?`
        diffuseColor.a = laA;`:""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${r||n?"float hat = 0.; if (uNight > .01) for (int i = 0; i < 8; i++) { vec2 dq = vW.xz - uDen[i].xy; float d2 = dot(dq,dq); hat += uDen[i].z*(.62*exp(-d2*1.5) + .4*exp(-d2*.27)); } float lx = dot(diffuseColor.rgb, vec3(.3,.5,.2)); /* \xE1nh \u0111\xE8n \xE1t m\xE0u c\u1ECF, kh\xF4ng th\xEC cam tr\u1ED9n xanh ra v\xE0ng chanh */ totalEmissiveRadiance += mix(diffuseColor.rgb*vec3(.5), vec3(lx), .78)*vec3(2.1,.98,.3)*min(hat, 1.3)*uNight*1.35;":""}
        ${e?"totalEmissiveRadiance += diffuseColor.rgb*vec3(1.26,1.,.72)*smoothstep(.35,1.,uNight)*(.002 + vChin*.072);":""}
        ${a?"":"if (kd == 5) totalEmissiveRadiance += vColor.rgb*vec3(1.5,1.05,.55)*uGlow*(.12+uNight*1.5);"}`).replace("#include <roughnessmap_fragment>",u?"#include <roughnessmap_fragment>":`#include <roughnessmap_fragment>
        roughnessFactor = ${i?"mix(0.06, 0.28, uSnow)":l?"0.22":r?"mix(0.86, 0.90, uSnow)":n?"mix(0.78, 0.90, uSnow)":e?"kd == 6 ? .94 : .36":o?"0.68":"0.58"};`).replace("#include <metalnessmap_fragment>",u?"#include <metalnessmap_fragment>":`#include <metalnessmap_fragment>
        metalnessFactor = ${i?"mix(0.14, 0.02, uSnow)":l?"0.92":"0.0"};`).replace("#include <lights_fragment_maps>",u?`#include <lights_fragment_maps>
iblIrradiance *= 0.0;`:`#include <lights_fragment_maps>
iblIrradiance *= 0.05;
radiance *= ${i?"1.25":l?"1.35":e?"0.45":"0.32"};`).replace("#include <opaque_fragment>",`
        /* ch\u1ED7 s\xE1ng ng\u1EA3 \u1EA5m, ch\u1ED7 r\xE2m ng\u1EA3 l\u1EA1nh, gi\u1ED1ng c\xE1ch t\xF4 c\u1EE7a nh\xE2n v\u1EADt */
        float lit = dot(outgoingLight, vec3(.34)) / max(dot(diffuseColor.rgb, vec3(.34)), .02);
        outgoingLight *= mix(vec3(.98,.94,1.04), vec3(1.04,1.,.93), smoothstep(.4,1.35,lit));
        #include <opaque_fragment>`)},d.customProgramCacheKey=()=>`kit-${e}-${i}-${r}-${a}-${n}-${s}-${o}-${l}`,d}var Py,Wr=()=>Py??=Ft({la:!0}),Ly,ar=()=>Ly??=Ft({ink:!0}),Fs=new He,th=new je,Kt=new C,Dy=new Dt,Ny=new zt,Bs=new xe,Pa=new xe,Yd=new Set,ah=!0,Zd=e=>{let[t,i,r]=e.muc3;ah?e.setDrawRange(t,i+r):e.setDrawRange(0,t+i)};function N2(e){e!==ah&&(ah=e,Yd.forEach(Zd))}var ih=new Map;function Uy(e,t){if(e.index)return{lay:null,ix:e.index.array,goc:e.index.count};let i=e.parameters?.detail===void 0?"":`${e.type}${e.parameters.detail}${!!t}`;if(i&&ih.has(i))return ih.get(i);let r=e.attributes.position,a=e.attributes.normal,n=r.count,s=new Map,o=[],l=new Uint16Array(n),h=4096/(e.parameters?.radius??1),u=Math.round;for(let c=0;c<n;c++){let p=`${u(r.getX(c)*h)},${u(r.getY(c)*h)},${u(r.getZ(c)*h)}${t?"":`,${u(a.getX(c)*50)},${u(a.getY(c)*50)},${u(a.getZ(c)*50)}`}`,g=s.get(p);g===void 0&&(s.set(p,g=o.length),o.push(c)),l[c]=g}let d={lay:o,ix:l,goc:n};return i&&ih.set(i,d),d}var rh=(e,t)=>{let i=new Int16Array(e.length);for(let r=0;r<e.length;r++){let a=e[r]*t*32767;i[r]=a>32767?32767:a<-32767?-32767:Math.round(a)}return i},Be=class e{static min=!1;constructor(){this.tam=null,this.a={position:[],normal:[],mau:[],aT:[],vien:[],aRipe:[],aFruit:[]},this.ix=[[],[],[]],this.ink=[],this.dem=0,this.stack=[new He]}get dinh(){return this.a.mau.length/4}vat(t,i,r,a){let n=this.dinh;this.tam??=[],a();for(let s=n;s<this.dinh;s++)this.tam[s]=[t,i,r];return this}at(t,i,r,a,n,s=1){let o=new He().compose(new C(t,i,r),new Dt().setFromEuler(new zt(0,a,0)),new C(s,s,s));return this.stack.push(this.stack.at(-1).clone().multiply(o)),n(),this.stack.pop(),this}static edges(t,i,r,a,n,s,o,l){let h=t.parameters??{};if(i==="BoxGeometry"){let u=r>>3,d=u===0?h.depth*l[2]:h.width*l[0],c=u===1?h.depth*l[2]:h.height*l[1],p=a.getX(r)*d,g=a.getY(r)*c;return d>=c?[p,d-p,g,c-g]:[g,c-g,p,d-p]}if(i==="CylinderGeometry"||i==="ConeGeometry"){let u=h.height*l[1],d=((h.radiusTop??0)+(h.radiusBottom??h.radius??0))*.5*l[0],c=a.getY(r)*u,p=a.getX(r)*6.283*d;return u>d*1.2?[c,9,p,9]:[p,9,c,9]}return[n*l[0]*.9+o*l[2]*.4,9,s*l[1]+o*l[2]*.3,9]}add(t,i,r={}){let a=t.type,n=t.attributes.uv,s=ot(this.dem,5)*.9,o=Array.isArray(r.s)?r.s:[r.s??1,r.s??1,r.s??1],[l,h,u]=o,d=t.attributes.position,c=t.attributes.normal,p=this.a,{lay:g,ix:v,goc:f}=Uy(t,r.sm),m=g?g.length:d.count,x=this.dinh;Fs.compose(Kt.set(...r.p??[0,0,0]),Dy.setFromEuler(Ny.set(...r.r??[0,0,0])),new C(l,h,u)),Fs.premultiply(this.stack.at(-1)),th.getNormalMatrix(Fs),t.computeBoundingBox();let M=t.boundingBox.min.y,_=Math.max(1e-4,t.boundingBox.max.y-M),E=r.ao??.22;Bs.set(i),r.ripe!==void 0?Pa.set(r.ripe):Pa.copy(Bs);for(let y=0;y<m;y++){let S=g?g[y]:y,A=d.getX(S),P=d.getY(S),I=d.getZ(S),D=(P-M)/_,k=1-E+E*1.25*D;if(r.jit){let G=ot(Math.round(A*90),Math.round(P*90),Math.round(I*90))-.5,se=1+G*r.jit;A*=se,P*=se,I*=se}let L=r.cf?Bs.set(r.cf(A,P,I)):Bs;r.rf&&Pa.set(r.rf(A,P,I)),Kt.set(A,P,I).applyMatrix4(Fs),p.position.push(Kt.x,Kt.y,Kt.z);let z=typeof r.sway=="function"?r.sway(Kt.y):r.sway??0;r.sm?Kt.set(d.getX(S),d.getY(S),d.getZ(S)):Kt.set(c.getX(S),c.getY(S),c.getZ(S)),Kt.applyMatrix3(th).normalize(),p.normal.push(Kt.x,Kt.y,Kt.z,0);let Y=(r.k??0)+s;r.ink===!1?p.vien.push(0,0,0,Y/4):(a==="BoxGeometry"&&Kt.set(Math.sign(d.getX(S)),Math.sign(d.getY(S)),Math.sign(d.getZ(S))).applyMatrix3(th).normalize().multiplyScalar(1.5),p.vien.push(Kt.x,Kt.y,Kt.z,Y/4)),p.aT.push(...e.edges(t,a,S,n,A,P,I,o)),p.mau.push(L.r*k,L.g*k,L.b*k,z/2),p.aRipe.push(Pa.r*k,Pa.g*k,Pa.b*k),r.fruit?p.aFruit.push(...r.fruit,1):p.aFruit.push(0,0,0,0)}let w=this.ix[r.muc??1];for(let y=0;y<v.length;y++)w.push(v[y]+x);if(r.ink!==!1&&r.muc!==2)for(let y=0;y<v.length;y++)this.ink.push(v[y]+x);return this.dem+=f,this}box(t,i,r,a,n){return this.add(new Ca(t,i,r),a,n)}cyl(t,i,r,a,n,s){let o=Math.max(t,i);return s?.jit>.1||(a=Math.max(a,e.min?o>.28?26:o>.12?16:o>.05?8:a:o>.6?22:o>.28?16:o>.12?11:o>.05?7:a)),this.add(new Ls(t,i,r,a,1,o<.02&&r>o*6),n,s)}ball(t,i,r={}){let a=r.d??(t>.3?3:t>.1?2:1);return this.add(new vn(t,a),i,r)}qua(t,i,r={}){return this.add(new vn(t*1.07,0),i,{...r,sm:!0,muc:0}),this.add(new vn(t,1),i,{...r,muc:2})}cone(t,i,r,a,n){return r>5&&!n?.tho&&(r=Math.max(r,e.min?t>.28?24:12:t>.6?20:t>.28?14:8)),this.add(new mn(t,i,r),a,n)}geometry(t=!1){let i=new $e,r=this.a,a=this.dinh,n=o=>new Ke(a>65535?new Uint32Array(o):new Uint16Array(o),1),s=new Int8Array(a*4);for(let o=0;o<s.length;o++)s[o]=Math.round(r.normal[o]*127);if(i.setAttribute("position",new De(r.position,3)),i.setAttribute("normal",new Ke(s,4,!0)),i.setAttribute("aMau",new Ke(rh(r.mau,.5),4,!0)),i.setAttribute("aT",new Ke(rh(r.aT,1/16),4,!0)),i.setAttribute("aO",new Ke(rh(r.vien,.5),4,!0)),t&&(i.setAttribute("aRipe",new De(r.aRipe,3)),i.setAttribute("aFruit",new De(r.aFruit,4))),this.tam){let o=new Float32Array(a*3);for(let l=0;l<a;l++)o.set(this.tam[l]??[r.position[l*3],r.position[l*3+2],0],l*3);i.setAttribute("aTam",new Ke(o,3))}if(i.setIndex(n(this.ix.length===3&&!this.ix[0].length&&!this.ix[2].length?this.ix[1]:this.ix.flat())),i.computeBoundingSphere(),(this.ix[0].length||this.ix[2].length)&&(i.muc3=this.ix.map(o=>o.length),Yd.add(i),Zd(i)),this.ink.length){let o=new $e;for(let l of["position","normal","aMau","aT","aO"])o.setAttribute(l,i.attributes[l]);o.setIndex(this.ink.length===this.ix[1].length?i.index:n(this.ink)),o.boundingSphere=i.boundingSphere,i.muc=o}return i}mesh(t,{cast:i=!0,receive:r=!0,ink:a=!0}={}){let n=new It(this.geometry(),t);return n.castShadow=i,n.receiveShadow=r,a&&n.geometry.muc&&n.add(new It(n.geometry.muc,ar())),n}},Jd={back:e=>1+2.6*(e-1)**3+1.6*(e-1)**2,out:e=>1-(1-e)**3,io:e=>e<.5?4*e**3:1-(-2*e+2)**3/2};var $d={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},Oy=new Rd,Kd=!1,Fy=(async()=>{try{let e=document.createElement("canvas");e.width=1,e.height=2;let t=e.getContext("2d",{willReadFrequently:!0});t.fillStyle="#f00",t.fillRect(0,0,1,1),t.fillStyle="#00f",t.fillRect(0,1,1,1);let i=await createImageBitmap(await new Promise(a=>e.toBlob(a)),$d);t.clearRect(0,0,1,2),t.drawImage(i,0,0);let r=t.getImageData(0,0,1,1).data;return r[2]>200&&r[0]<60}catch{return!1}})();async function Qd(e,{srgb:t=!0,muot:i=4}={}){let r;if(!Kd&&await Fy)try{let a=await fetch(e,{credentials:"same-origin"});if(!a.ok)throw new Error(`${a.status} ${e}`);r=new ai(await createImageBitmap(await a.blob(),$d)),r.flipY=!1,r.needsUpdate=!0}catch(a){/^\d/.test(a?.message)||(Kd=!0)}return r||(r=await Oy.loadAsync(e),await r.image.decode?.().catch(()=>0)),r.colorSpace=t?oi:hi,r.anisotropy=i,r}var bn=(e,t=!1)=>Qd(e,{srgb:t,muot:8}),By={nha:()=>import("./k-T2LZWZ3W.js"),vuon:()=>import("./k-CLISEVVJ.js"),kyniem:()=>import("./k-XEARI4AM.js"),suasang:()=>import("./k-SZ7IWEI5.js"),hoimua:()=>import("./k-GDGQZ4N7.js"),chuongba:()=>import("./k-RPID3USM.js"),hoican:()=>import("./k-BNM6AW5F.js"),bepmolly:()=>import("./k-ADVFH3SZ.js"),bansuoi:()=>import("./k-CWGLAWO3.js"),cuoi:()=>import("./k-PKQ6XQPC.js"),anh:()=>import("./k-IWTN3IIY.js"),floo:()=>import("./k-CD4NP2QV.js"),giong:()=>import("./k-7DYZXQRD.js"),moccap:()=>import("./k-AXTEUFUD.js"),luatrai:()=>import("./k-C45FKA5M.js"),khudat:()=>import("./k-6CVPPQMV.js"),trangtri:()=>import("./k-E2CQNP7I.js"),lon1:()=>import("./k-3T3A3TAL.js"),lon2:()=>import("./k-AVLXOXIF.js"),mairom:()=>import("./k-7VYMYJV2.js"),maivay:()=>import("./k-525B2CGZ.js"),maico:()=>import("./k-K2YZGSMS.js"),xom1:()=>import("./k-XKHX23TQ.js"),xom2:()=>import("./k-HVPQAUPX.js"),minphale:()=>import("./k-E56KP4KN.js")};function rp(e,t,i){let r=(t?1:0)+(i?2:0);return r?(e.bt??=[])[r]??=Da(null,e,r):e}function Da(e,t,i=0){let{mau:r,noi:a,mat:n,pbr:s}=e??{mau:t.map,noi:t.normalMap},o=new Ds({map:r,normalMap:a,normalScale:new pe(1.22,1.22),roughness:1,metalness:1,envMapIntensity:1});return i&&(o.defines={...i&1?{XUYEN:1}:{},...i&2?{VUNG:1}:{}}),o.u=t?.u??{uMo:{value:1},uVung:{value:[]},uSnow:Et.uSnow,uNight:Et.uNight,uBrush:Et.uBrush,uMask:{value:n},uPbr:{value:s??Hy()},uMul:{value:new xe(1,1,1)},uGray:{value:0},uGlow:{value:1},uPhaLe:{value:0}},o.onBeforeCompile=l=>{Object.assign(l.uniforms,o.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
#ifdef VUNG
attribute vec4 aVung; varying float vVg;
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq = vec4(transformed, 1.);
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
vW = (modelMatrix * wq).xyz;
#ifdef VUNG
vVg = aVung.x;
#endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMask, uPbr, uBrush; uniform vec3 uMul; uniform float uSnow, uNight, uGray, uGlow, uMo, uPhaLe; varying vec3 vW;
#ifdef VUNG
uniform vec4 uVung[5]; varying float vVg;
#endif
float ca(vec2 a) { a = floor(a); return fract(a.x*.5 + a.y*a.y*.75); }`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef XUYEN
        if (ca(gl_FragCoord.xy*.5)*.25 + ca(gl_FragCoord.xy) >= uMo) discard;
        #endif
        vec3 mask = texture2D(uMask, vMapUv).rgb, pbrVal = texture2D(uPbr, vMapUv).rgb, own = diffuseColor.rgb;
        #ifdef VUNG
        vec4 ao = uVung[int(vVg + .5)]; float sg = dot(own, vec3(.3,.55,.15)); /* gi\u1EEF ch\u1ED7 \u0111\u1EADm ch\u1ED7 nh\u1EA1t c\u1EE7a tranh g\u1ED1c, th\xEAm ch\xFAt ng\u1EA3 m\xE0u cho kh\u1ECFi b\u1EC7t */
        diffuseColor.rgb = mix(own, min(ao.rgb * pow(sg, .85), vec3(1.05)) + (own - sg)*.12, ao.w);
        #endif
        diffuseColor.rgb *= uMul;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3,.5,.2)))*vec3(1.,.97,.9), uGray);
        float snCover = 0.;
        if (uSnow > .001) { float sn = texture2D(uBrush, vW.xz*.19 + .11).g, sn2 = texture2D(uBrush, vW.xz*.085 + .37).g, wash = texture2D(uBrush, vW.xz*.5 + vW.y*.3).g, ny = (vec4(normalize(vNormal), 0.) * viewMatrix).y;
        /* tuy\u1EBFt n\u1EB1m th\xE0nh m\u1EA3ng theo h\u01B0\u1EDBng m\u1EB7t v\xE0 nhi\u1EC5u m\u1EA3ng l\u1EDBn; m\u1EB7t n\u1EA1 l\u1EA5y th\u1EADt m\u1EDD \u0111\u1EC3 kh\xF4ng l\u1ED1m \u0111\u1ED1m theo t\u1EEBng vi\xEAn ng\xF3i */
        float hold = mix(texture2D(uMask, vMapUv, 4.0).b, smoothstep(.30, .52, ny), .78) * smoothstep(.006, .07, mask.b);
        snCover = smoothstep(.60,.72, hold + (sn-.5)*1.15 + (sn2-.5)) * smoothstep(sn*.55, sn*.55+.4, uSnow);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.66,.75,.93), vec3(.9,.93,.98), smoothstep(.34,.68, wash*.45+mask.r*.45)), snCover); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(mix(pbrVal.r, 0.88, snCover), 0.06, 0.96);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = clamp(mix(pbrVal.g, 0.0, snCover), 0.0, 0.96);`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        iblIrradiance *= 0.06;
        radiance *= mix(0.20, 1.35, pbrVal.b) * (1. - snCover * 0.85);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float am = smoothstep(-.04, .1, own.b - own.r); /* k\xEDnh c\u1EEDa s\u1ED5 ban ng\xE0y xanh, t\u1ED1i l\xEAn \u0111\xE8n v\xE0ng */
totalEmissiveRadiance += mix(own*vec3(1.5,1.05,.55), mix(own*.5, vec3(1.5,.84,.3)*(.22 + dot(own, vec3(.45))), uNight), am)*mask.g*uGlow*(.16+uNight*1.5);
if (uPhaLe > .5) { float isCrystal = smoothstep(.65, .92, pbrVal.b) * (1. - smoothstep(.35, .6, pbrVal.g)) * (1. - mask.g); totalEmissiveRadiance += own * isCrystal * uNight * 1.35; totalEmissiveRadiance += own * vec3(1.6, 1.15, .55) * mask.g * uNight * 1.1; }`).replace("#include <opaque_fragment>",`
        /* khe k\u1EBD ch\u1EC9 ch\u1EB7n \xE1nh s\xE1ng tr\u1EDDi, ch\u1ED7 n\u1EAFng r\u1ECDi v\u1EABn s\xE1ng */
        outgoingLight -= reflectedLight.indirectDiffuse * (1. - mask.r) * .42 * (1. - snCover * .8);
        float fres = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 3.2);
        float glossMask = smoothstep(0.45, 0.95, pbrVal.b) * (1. - snCover);
        outgoingLight += mix(vec3(1.0, .92, .74), vec3(.58, .78, 1.0), .35) * fres * glossMask * (.16 * (1. - uNight*.7));
        float lit = dot(outgoingLight, vec3(.34)) / max(dot(diffuseColor.rgb, vec3(.34)), .02);
        outgoingLight *= mix(vec3(.98,.94,1.04), vec3(1.04,1.,.93), smoothstep(.4,1.35,lit));
        #include <opaque_fragment>`)},o.shadowSide=li,o.customProgramCacheKey=()=>`nuong-pbr-${i}`,o}function zy(e,t,i){let r=t.o,a=x=>{let M=new Uint16Array(x);for(let _=0;_<x;_++)M[_]=e[r+_]|e[r+x+_]<<8;return r+=x*2,M},n=x=>{let M=0;for(let _=0;_<x.length;_++)x[_]=M+=x[_]>>>1^-(x[_]&1);return x},s=x=>{let M=0;for(let _=0;_<x.length;_++)x[_]=M-x[_],x[_]===M&&M++;return x},o=[0,1,2].map(()=>n(a(t.v))),l=s(a(t.d)),h=[0,1].map(()=>{let x=new Int8Array(t.d),M=0;for(let _=0;_<t.d;_++)x[_]=M=M+e[r+_]<<24>>24;return r+=t.d,x}),u=[0,1].map(()=>n(a(t.d))),d=s(a(t.c)),c=e.slice(r,r+=Math.ceil(t.c/8)),p=new Float32Array(t.d*3),g=new Int8Array(t.d*4),v=new Uint16Array(t.d*2),f=new C;for(let x=0;x<t.d;x++){for(let w=0;w<3;w++)p[x*3+w]=t.lo[w]+o[w][l[x]]*t.s;let M=h[0][x]/127,_=h[1][x]/127,E=1-Math.abs(M)-Math.abs(_);E<0&&([M,_]=[(1-Math.abs(_))*(M<0?-1:1),(1-Math.abs(M))*(_<0?-1:1)]),f.set(M,_,E).normalize(),g[x*4]=Math.round(f.x*127),g[x*4+1]=Math.round(f.y*127),g[x*4+2]=Math.round(f.z*127),v[x*2]=Math.round(u[0][x]/i*65535),v[x*2+1]=Math.round(u[1][x]/i*65535)}let m=new $e;if(m.setAttribute("position",new Ke(p,3)),m.setAttribute("normal",new Ke(g,4,!0)),m.setAttribute("uv",new Ke(v,2,!0)),m.setIndex(new Ke(d,1)),m.vien=ep(p,l,d,c),t.m!==void 0){let x=new Uint8Array(t.d*4),M=0;for(let _=0;_<t.d;_++)x[_*4]=M=M+e[r+_]&255;m.setAttribute("aVung",new Ke(x,4))}return t.m&&(m.khongMai=()=>{let x=new $e,M=d.slice(0,t.c-t.m);for(let _ in m.attributes)x.setAttribute(_,m.attributes[_]);return x.setIndex(new Ke(M,1)),x.boundingSphere=m.boundingSphere,x.vien=ep(p,l,M,c),x}),m}function ep(e,t,i,r){let a=new Map,n=[],s=new C,o=new C,l=new C,h=f=>{let[m,x,M]=[0,1,2].map(_=>i[f*3+_]*3);return o.set(e[x]-e[m],e[x+1]-e[m+1],e[x+2]-e[m+2]),l.set(e[M]-e[m],e[M+1]-e[m+1],e[M+2]-e[m+2]),s.crossVectors(o,l).normalize(),[s.x,s.y,s.z]};for(let f=0;f<i.length;f++){if(!(r[f>>3]&128>>(f&7)))continue;let m=Math.floor(f/3),x=i[f],M=i[m*3+(f+1)%3],_=t[x],E=t[M],w=Math.min(_,E)*65536+Math.max(_,E),y=a.get(w);if(y)y[3]=h(m),a.delete(w);else{let S=[x,M,h(m),null];a.set(w,S),n.push(S)}}if(!n.length)return null;let u=new Float32Array(n.length*12),d=new Float32Array(n.length*12),c=new Int8Array(n.length*16),p=new Int8Array(n.length*16),g=n.length*4>65535?new Uint32Array(n.length*6):new Uint16Array(n.length*6);n.forEach(([f,m,x,M],_)=>{for(let E=0;E<4;E++){let[w,y]=E<2?[f,m]:[m,f],S=_*4+E;for(let A=0;A<3;A++)u[S*3+A]=e[w*3+A],d[S*3+A]=e[y*3+A],c[S*4+A]=Math.round(x[A]*127),p[S*4+A]=M?Math.round(M[A]*127):0;c[S*4+3]=E===0||E===3?127:-127,p[S*4+3]=M?0:127}g.set([0,1,2,2,1,3].map(E=>_*4+E),_*6)});let v=new $e;return v.setAttribute("position",new Ke(u,3)),v.setAttribute("aB",new Ke(d,3)),v.setAttribute("aN1",new Ke(c,4,!0)),v.setAttribute("aN2",new Ke(p,4,!0)),v.setIndex(new Ke(g,1)),v}var tp=new vi({side:li,fog:!0,uniforms:{...ql.clone(Te.fog),uInk:Et.uInk,uNight:Et.uNight,uLui:{value:.055}},vertexShader:`attribute vec3 aB; attribute vec4 aN1, aN2; uniform float uInk, uLui; varying float vFogDepth;
    void main() {
      mat4 mv = modelViewMatrix;
      #ifdef USE_INSTANCING
      mv = modelViewMatrix * instanceMatrix;
      #endif
      vec3 a = (mv * vec4(position, 1.)).xyz, b = (mv * vec4(aB, 1.)).xyz; float s1 = dot(mat3(mv) * aN1.xyz, -a), s2 = dot(mat3(mv) * aN2.xyz, -a);
      vec2 d = a.xy/a.z - b.xy/b.z; float l = length(d); vFogDepth = -a.z;
      if (l < 1e-6 || !(aN2.w > .5 ? s1 > 0. : s1 * s2 <= 0.)) { gl_Position = vec4(2., 2., 2., 1.); return; }
      d /= l; a.xy += vec2(-d.y, d.x) * aN1.w * uInk * 0.62 - d * uInk * .32;
      vec4 p = projectionMatrix * vec4(a, 1.), q = projectionMatrix * vec4(a.xy, a.z - uLui, 1.); p.z = q.z / q.w * p.w; gl_Position = p;
    }`,fragmentShader:`uniform float uNight; varying float vFogDepth; uniform vec3 fogColor; uniform float fogNear, fogFar;
    void main() { gl_FragColor = vec4(mix(vec3(.20,.095,.048), vec3(.028,.024,.045), uNight), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth) * .8); }`});function Hs(e){let t=e.geometry.vien;if(!t)return e;let i,r=new $e;for(let a in t.attributes)r.setAttribute(a,t.attributes[a]);return r.setIndex(t.index),r.boundingSphere=e.geometry.boundingSphere,e.isInstancedMesh?(i=new Li(r,tp,1),i.instanceMatrix=e.instanceMatrix,Object.defineProperty(i,"count",{get:()=>e.count,set:()=>{}})):i=new It(r,tp),i.frustumCulled=e.frustumCulled,i.laVien=!0,i.du=t.index,e.add(i),e}function G2(e,t){if(e.geometry===t)return;let i=e.children.find(r=>r.laVien);i&&(e.geometry.khoiVien=i,e.remove(i)),e.geometry=t,t.khoiVien?e.add(t.khoiVien):Hs(e)}var Mr={ds:[],i:0},Sn=new C,zs=new He;function V2(e){Mr.ds=e.map(t=>t.children.find(i=>i.laVien)).filter(Boolean);for(let t of Mr.ds)t.huong=null}var ip=e=>{e.geometry.index!==e.du&&e.geometry.setIndex(e.du),e.geometry.setDrawRange(0,1/0),e.huong=null};function W2(e,t){let{ds:i}=Mr;if(t){Mr.du||(i.forEach(ip),Mr.du=!0);return}Mr.du=!1;for(let r=0;r<2&&i.length;r++){let a=i[Mr.i=(Mr.i+1)%i.length],n=a.parent;if(!n?.visible)continue;let s=n.isInstancedMesh?n.count:1;if(s>3){a.huong&&ip(a);continue}if(!s)continue;let o=[];for(let m=0;m<s;m++)n.isInstancedMesh?(n.getMatrixAt(m,zs),zs.premultiply(n.matrixWorld)):zs.copy(n.matrixWorld),Sn.copy(e.position).applyMatrix4(zs.invert()),o.push([Sn.x,Sn.y,Sn.z,Sn.length()]);if(a.huong?.length===s&&o.every((m,x)=>{let M=a.huong[x];return Math.hypot(m[0]-M[0],m[1]-M[1],m[2]-M[2])<M[3]*.045||m[0]*M[0]+m[1]*M[1]+m[2]*M[2]>.9992*m[3]*M[3]&&m[3]>M[3]*.8}))continue;a.huong=o;let{aN1:l,aN2:h,position:u}=a.geometry.attributes,d=l.array,c=h.array,p=u.array,g=d.length/16,v=a.loc??=new Ke(new a.du.array.constructor(a.du.array.length),1),f=0;v.usage!==kr&&v.setUsage(kr);for(let m=0;m<g;m++){let x=m*16,M=m*12,_=c[x+3]>0,E=!1;for(let[w,y,S,A]of o){let P=w-p[M],I=y-p[M+1],D=S-p[M+2],k=A*9,L=d[x]*P+d[x+1]*I+d[x+2]*D;if(_?L>-k:!(L>k&&c[x]*P+c[x+1]*I+c[x+2]*D>k||L<-k&&c[x]*P+c[x+1]*I+c[x+2]*D<-k)){E=!0;break}}if(E){let w=m*4;v.array[f]=w,v.array[f+1]=w+1,v.array[f+2]=w+2,v.array[f+3]=w+2,v.array[f+4]=w+1,v.array[f+5]=w+3,f+=6}}v.clearUpdateRanges(),v.addUpdateRange(0,f),v.needsUpdate=!0,a.geometry.index!==v&&a.geometry.setIndex(v),a.geometry.setDrawRange(0,f)}}var La;function Hy(){if(La)return La;let e=document.createElement("canvas");e.width=e.height=4;let t=e.getContext("2d");return t.fillStyle="rgb(155,0,56)",t.fillRect(0,0,4,4),La=new Ps(e),La.colorSpace=hi,La.flipY=!0,La}function ky(e,t){let i=document.createElement("canvas");i.width=i.height=4;let r=i.getContext("2d");r.fillStyle="rgb(155,0,56)",r.fillRect(0,0,4,4);let a=new Ps(i);a.colorSpace=hi,a.flipY=!0,a.anisotropy=4;let n=()=>bn(e).then(s=>{a.dispose(),a.source=s.source,a.flipY=s.flipY,a.needsUpdate=!0}).catch(()=>0);return t?t.push(n):n(),a}function Gy(e,t){let i=document.createElement("canvas");i.width=i.height=4;let r=i.getContext("2d");r.fillStyle="rgb(128,128,255)",r.fillRect(0,0,4,4);let a=new Ps(i);return a.colorSpace=hi,a.flipY=!0,a.anisotropy=8,t.push(()=>bn(e).then(n=>{a.dispose(),a.source=n.source,a.flipY=n.flipY,a.needsUpdate=!0}).catch(()=>0)),a}async function X2(e,t=null){let i=`assets/${e}`,[{default:r},a,n,s]=await Promise.all([By[e](),bn(`${i}/mau.webp`,!0),t?Gy(`${i}/noi.webp`,t):bn(`${i}/noi.webp`),bn(`${i}/mat.webp`)]),o=ky(`${i}/pbr.webp`,t),l=Uint8Array.from(atob(r.b64),d=>d.charCodeAt(0)),h=await Vy(l),u={};for(let[d,c]of Object.entries(r.nhom)){let p=Da({mau:a,noi:n,mat:s,pbr:o});e==="minphale"&&(p.u.uPhaLe.value=1);let g=new It(zy(h,c,r.uv),p);g.castShadow=g.receiveShadow=!0,u[d]=Hs(g)}return Object.assign(u,{anh:{mau:a,noi:n,mat:s,pbr:o}},r.sang&&{sang:r.sang})}async function Vy(e){let t=new DecompressionStream("deflate"),i=t.writable.getWriter(),r=t.readable.getReader(),a=[];i.write(e),i.close();let n=0;for(;;){let{done:l,value:h}=await r.read();if(l)break;a.push(h),n+=h.length}let s=new Uint8Array(n),o=0;for(let l of a)s.set(l,o),o+=l.length;return s}var ap=.23,nh=.77,si=new C(Math.sin(ap)*Math.cos(nh),Math.sin(nh),Math.cos(ap)*Math.cos(nh)),Wy=new C(-.5,.78,.38).normalize(),bi=new C,ni=new C,ks=new C,nr=new C,Sr=new C,Xy=[[0,0],[.8,.26],[1,.52],[0,1],[-1,.52],[-.8,.26]];function Vi(e,t,i,r,a,n,s,o,l,h=.75,u=s){bi.copy(si).multiplyScalar(h).add(i).normalize(),ni.copy(r).addScaledVector(bi,-r.dot(bi)),ni.lengthSq()<1e-4&&ni.set(.01,1,0).addScaledVector(bi,-bi.y),ni.normalize(),ks.crossVectors(ni,bi);let d=e.a,c=(o+ot(e.dem,5)*.9)/4,p=e.dinh;for(let[g,v]of Xy){Sr.copy(t).addScaledVector(ni,v*a).addScaledVector(ks,g*n),d.position.push(Sr.x,Sr.y,Sr.z),d.normal.push(i.x,i.y,i.z,0);let f=.8+v*.3+(g<0?.05:-.04);d.mau.push(s[0]*f,s[1]*f,s[2]*f,l/2),d.aRipe.push(u[0]*f,u[1]*f,u[2]*f),d.aFruit.push(0,0,0,0),d.aT.push(v*a,9,g*n,9),d.vien.push(0,0,0,c)}e.ix[1].push(p,p+2,p+3,p,p+3,p+4),e.ix[2].push(p,p+1,p+2,p,p+4,p+5),e.dem+=12}function Xr(e,t,i,r,a,n,s,o,l=0,{flat:h=.6,dir:u=null,dai:d=r}={}){bi.copy(si).multiplyScalar(h).add(i).normalize(),u?ni.copy(u).negate():ni.set(Math.sin(a),Math.cos(a),0),ni.addScaledVector(bi,-ni.dot(bi)),ni.lengthSq()<1e-4&&ni.set(0,0,-1).addScaledVector(bi,bi.z),ni.normalize(),ks.crossVectors(ni,bi);let c=e.a,p=(s+ot(e.dem,5)*.9)/4,g=e.dinh;for(let[v,f]of[[0,0],[1,0],[1,1],[0,1]])Sr.copy(t).addScaledVector(ks,(v-.5)*r).addScaledVector(ni,u?(f-1)*d:(f-.5)*r),c.position.push(Sr.x,Sr.y,Sr.z),c.normal.push(i.x,i.y,i.z,0),c.mau.push(...n,o/2),c.aRipe.push(...n),c.aFruit.push(0,0,0,0),c.aT.push(v,9,f,10+l),c.vien.push(0,0,0,p);e.ix[1].push(g,g+1,g+2,g,g+2,g+3,g,g+2,g+1,g,g+3,g+2),e.dem+=6}function qy(e,t,i,r,a){for(let n=0,s=Math.round(t*t*470*i);n<s;n++){let o=1-2*((n+.5)/s),l=n*2.39996,h=Math.sqrt(1-o*o);if(!(nr.set(Math.cos(l)*h,o,Math.sin(l)*h).dot(si)<-.34)){if(e(),e(),r&&e()<.42){e(),e(),e();continue}for(let u=a?6:5;u>0;u--)e()}}}function Ni(e,t,i,[r,a,n],s,o,{sway:l=0,L:h=.26,squash:u=.88,dense:d=1,mix:c=0,hoa:p=null,tranh:g=null,day:v=a-s,dinh:f=a+s,o:m=-1}={}){let x=p&&new xe(p),M=typeof l=="function"?l:()=>l,_=pt(Math.floor(ot(r*13.7,a*7.3,n*11.1)*1e6)+1),E=(_()-.5)*.3;qy(i,s,d,x,c);let w=P=>(.62+gt(-.45,.95,nr.dot(Wy))*.44)*(.84+.22*et((P-v)/(f-v)));e.ball(s*.86,"#fff",{d:s>.6?2:1,p:[r,a,n],s:[1,u,1],k:o,ao:0,sway:M,ink:!1,cf:(P,I,D)=>{nr.set(P,I,D).normalize();let k=Math.round(w(a+I*u)*.74*255);return`rgb(${k},${k},${k})`}});let y=Math.max(h*1.75,s*.5),S=Math.max(9,Math.round(12.57*s*s/(y*y)*2.1*Math.min(1.5,Math.max(1,d)))),A=P=>g?.some(([I,D])=>D!==s&&(P.x-I[0])**2+((P.y-I[1])/u)**2+(P.z-I[2])**2<(D*.8)**2);for(let P=0;P<S;P++){let I=1-2*((P+.5)/S),D=P*2.39996+_()*.3,k=Math.sqrt(1-I*I);if(nr.set(Math.cos(D)*k,I,Math.sin(D)*k),nr.dot(si)<-.34)continue;let L=s*(.86+_()*.12),z=new C(r+nr.x*L,a+nr.y*L*u,n+nr.z*L),Y=w(z.y)*(.95+_()*.12),G=(Y-.85)*.5+E,se=c&&_()<c,Z=_(),B=m<0?_()<.5?0:1:(_(),m),V=y*(.86+_()*.3),me=_()*6.283;if(A(z))continue;let q=nr.clone();if(Xr(t,z,q,V,me,se?[Y*.95,Y,Y*.9]:[Y*(1+G*.4),Y,Y*(1-G*.5)],se?rt.LEAF:o,M(z.y),B),x&&Z<.42&&q.y>-.25){let W=.62+Y*.42;Xr(t,z.addScaledVector(q,s*.09+.02),q,y*(.62+Z*.3),me*1.7,[x.r*W,x.g*W,x.b*W],rt.NONE,M(z.y),2,{flat:.9})}}}function sr(e,t,i,r,a,{L:n=.16,W:s=.06,leaves:o=3,spread:l=1.1,color:h,ripe:u=h,sway:d=()=>0,tilt:c=.35}){let p=new xe(h),g=new xe(u),v=new C(Math.cos(a)*c,1,Math.sin(a)*c).normalize();for(let f=0;f<o;f++){let m=a+(o>1?f/(o-1)-.5:0)*l*2,x=.86+ot(f,a)*.3;Vi(e,new C(t,i,r),v,new C(Math.cos(m),-.25,Math.sin(m)),n*(1-Math.abs(f-(o-1)/2)*.1),s,[p.r*x,p.g*x,p.b*x],rt.NONE,d(i),0,[g.r*x,g.g*x,g.b*x])}}function np(e=[.5,1,.72,.42],t=5){let i=e.length,r=[],a=(s,o)=>{if(s<0)return[0,-1,0];if(s>=i)return[0,1,0];let l=(o+s%2*.5)/t*6.283;return[Math.cos(l)*e[s],-.72+(i>1?s/(i-1):.46)*1.4,Math.sin(l)*e[s]]};for(let s=-1;s<i;s++)for(let o=0;o<t;o++){let l=a(s,o),h=a(s,o+1),u=a(s+1,o),d=a(s+1,o+1);s>=0&&r.push(...l,...u,...h),s<i-1&&r.push(...h,...u,...d)}let n=new $e;return n.setAttribute("position",new De(r,3)),n.computeVertexNormals(),n}function qr(e,t,i,r,a,{h:n=.3,blades:s=5,kind:o=rt.GRASS,w:l=.032,mau:h=[.98,1,.82]}={}){let u=new C(0,1,0);for(let d=0;d<s;d++){let c=(d/s-.5)*1.5+(t()-.5)*.4,p=.66+t()*.44,g=n*(.75+t()*.5),v=new C(i+c*.07,r-.01,a+(t()-.5)*.08),f=e.dinh;Vi(e,v,u,new C(Math.sin(c),1,(t()-.5)*.3),g,l,[p*h[0],p*h[1],p*h[2]],o,0,.9);for(let m=f;m<e.dinh;m++){let x=e.a.position[m*3+1]-r,M=.6+.4*et(x/n*1.3);e.a.mau[m*4+3]=et(x*1.1)/2;for(let _=0;_<3;_++)e.a.mau[m*4+_]*=M}}}function sh(e,t,i,r,a,n){let s=new xe(n),o=new C(0,1,0),l=.2+t()*.1,h=new C(1,0,0),u=t()*6;Vi(e,new C(i,r,a),o,o,l,.012,[.16,.33,.06],rt.NONE,.12,.9);for(let d=0;d<5;d++){let c=u+d*1.2566,p=.86+t()*.2;Vi(e,new C(i,r+l,a),o,h.set(Math.cos(c),Math.sin(c)*.72,-Math.sin(c)*.7),.075,.03,[s.r*p,s.g*p,s.b*p],rt.NONE,.22,3)}Vi(e,new C(i-.018,r+l-.01,a+.02),o,o,.036,.018,[.85,.42,.06],rt.NONE,.22,3)}var jy=["#b8ab9a","#a89c8c","#c2b6a4","#9d948a"];function Na(e,t,i,r,a,n,s=t()<.6){let o=[1.12+t()*.2,.74+t()*.12,.95+t()*.12],l=t()*6;if(e.ball(n,jy[Math.floor(t()*4)],{d:1,p:[i,r,a],s:o,r:[0,l,0],jit:.2,ao:.4}),!s){t();return}for(let[h,u]of[[1,0],[2,2]])e.ball(n*.86,"#c4c4c4",{d:h,muc:u,p:[i-n*.12,r+n*.44,a-n*.16],s:[o[0]*.84,.5,o[2]*.8],r:[0,l+.5,0],jit:.12,k:rt.GRASS,ao:.3,ink:!1});n>.24?e.ball(n*.3,"#b4b4b4",{d:0,sm:!0,p:[i+n*.62*(t()<.5?1:-1),r+n*.12,a+n*.66],s:[1.2,.5,.8],jit:.1,k:rt.GRASS,ao:.3,ink:!1}):t()}var Gs=new C(0,1,0),dp=Object.fromEntries(Object.entries(Pr).map(([e,t])=>{let i=new xe(t[3]);return[e,[i.r,i.g,i.b]]})),pp=e=>dp[e]??null,Wi=2.72,oh={lua:5,dau:5,bi:3,man:4,ken:6,nhay:4,dautay:5,sam:3},Yy={lua:9},Zy={lua:.62,dau:.6,bi:.72,man:.62,ken:.55,nhay:.62,dautay:.6,sam:.74},Jy={lua:.52,dau:.52,bi:.95,man:.72,ken:.55,nhay:.75,dautay:.6,sam:.92};function En(e,t,i,r,a,{L:n=.17,W:s=.08,cong:o=.045,ru:l=.055,khum:h=.016,nghieng:u=.22,c1:d="#529a42",c2:c="#39782f",r1:p=d,r2:g=c,gan:v=null,ganR:f=v,gon:m=!1,sway:x=()=>0}={}){let M=Math.cos(a),_=Math.sin(a),E=-_,w=M,y=typeof x=="function"?x(i+o):x,S=[0,.24,.36,.54,.72,.84,1],A=S.map(B=>n*B*(1-.13*B*B)),P=S.map(B=>Math.sin(B*Math.PI*.82)*o-B*B*l),I=e.a,D=(6+ot(e.dem,5)*.9)/4,k=new xe,L=new xe,z=new xe,Y=new xe,G=new xe,se=new xe,Z=(B,V,me,q,W,oe,ge,he,ae,Se)=>{let Oe=Math.hypot(q,W,oe)||1;I.position.push(B,V,me),I.normal.push(q/Oe,W/Oe,oe/Oe,0),I.mau.push(ge.r,ge.g,ge.b,y/2),I.aRipe.push(he.r,he.g,he.b),I.aFruit.push(0,0,0,0),I.aT.push(ae,9,Se,9),I.vien.push(0,0,0,D)};for(let B of[1,-1]){let V=e.dinh;if(k.set(B>0?d:c),z.set(B>0?p:g),m){for(let W of[0,3,6]){let oe=S[W],ge=W<6?(P[W+1]-P[Math.max(0,W-1)])/Math.max(.03,A[W+1]-A[Math.max(0,W-1)]):-.4,he=.84+.17*Math.sin(oe*Math.PI*.85);L.copy(k).multiplyScalar(he),Y.copy(z).multiplyScalar(he),Z(t+M*A[W],i+P[W],r+_*A[W],E*B*u-M*ge*.45,1,w*B*u-_*ge*.45,L,Y,oe*n,0)}for(let[W,oe]of[[1,.84],[3,1],[5,.7]]){let ge=S[W],he=(P[W+1]-P[W-1])/Math.max(.03,A[W+1]-A[W-1]),ae=h*oe*(.35+.65*Math.sin(ge*Math.PI)),Se=.78+.21*ge;L.copy(k).multiplyScalar(Se),Y.copy(z).multiplyScalar(Se),Z(t+M*A[W]+E*B*s*oe,i+P[W]-ae,r+_*A[W]+w*B*s*oe,E*B*(u+.16)-M*he*.45,.96,w*B*(u+.16)-_*he*.45,L,Y,ge*n,B*s*oe)}B>0?(e.ix[1].push(V,V+4,V+1,V+1,V+4,V+2),e.ix[0].push(V,V+3,V+4),e.ix[2].push(V,V+3,V+4,V+4,V+5,V+2)):(e.ix[1].push(V,V+1,V+4,V+1,V+2,V+4),e.ix[0].push(V,V+4,V+3),e.ix[2].push(V,V+4,V+3,V+4,V+2,V+5)),e.dem+=6;continue}let me=[0,2,4,6],q=[[1,.84],[3,1],[5,.68]];for(let W of me){let oe=S[W],ge=W<6?(P[W+1]-P[Math.max(0,W-1)])/Math.max(.03,A[W+1]-A[Math.max(0,W-1)]):-.4,he=.84+.18*Math.sin(oe*Math.PI*.85);L.copy(k).multiplyScalar(he),Y.copy(z).multiplyScalar(he),v&&(L.lerp(G.set(v),.38*(1-oe*.45)),Y.lerp(se.set(f),.38*(1-oe*.45))),Z(t+M*A[W],i+P[W],r+_*A[W],E*B*u-M*ge*.45,1,w*B*u-_*ge*.45,L,Y,oe*n,0)}for(let[W,oe]of q){let ge=S[W],he=(P[W+1]-P[W-1])/Math.max(.03,A[W+1]-A[W-1]),ae=h*oe*(.35+.65*Math.sin(ge*Math.PI)),Se=.78+.22*ge;L.copy(k).multiplyScalar(Se),Y.copy(z).multiplyScalar(Se),Z(t+M*A[W]+E*B*s*oe,i+P[W]-ae,r+_*A[W]+w*B*s*oe,E*B*(u+.16)-M*he*.45,.96,w*B*(u+.16)-_*he*.45,L,Y,ge*n,B*s*oe)}B>0?e.ix[1].push(V,V+4,V+1,V+4,V+5,V+1,V+1,V+5,V+2,V+5,V+6,V+2,V+2,V+6,V+3):e.ix[1].push(V,V+1,V+4,V+1,V+5,V+4,V+1,V+2,V+5,V+2,V+6,V+5,V+2,V+3,V+6),e.dem+=7}if(v){let B=e.dinh;G.set(v),se.set(f);for(let V=0;V<3;V++){let me=V*2,q=S[me],W=s*(.14-V*.04),oe=.008*(1-V*.25),ge=.94+V*.04;for(let he of[-1,1])L.copy(G).multiplyScalar(ge),Y.copy(se).multiplyScalar(ge),Z(t+M*A[me]+E*he*W,i+P[me]+oe,r+_*A[me]+w*he*W,0,1,0,L,Y,q*n,he*W)}L.copy(G).multiplyScalar(.98),Y.copy(se).multiplyScalar(.98),Z(t+M*A[6],i+P[6]+.003,r+_*A[6],0,1,0,L,Y,n,0),e.ix[1].push(B,B+1,B+2,B+1,B+3,B+2,B+2,B+3,B+4,B+3,B+5,B+4,B+4,B+5,B+6),e.dem+=5}}var fp="C",mp={A:[.055,.2],B:[.066,.23],C:[.09,.288]};function sp(e,[t,i]=mp[fp]){let r=[],a=[],n=[],s=[],o=(d,c,p,g,v,f,m)=>{let x=Math.hypot(g,v,f)||1;r.push(d,c,p),a.push(g/x,v/x,f/x),n.push(m)};for(let d=0;d<10;d++){let c=d%2?1:-1,p=d>>1,g=d/9,v=-i+(p*.365+d%2*.14)*i,f=.52*i,m=.88+.15*Math.sin(Math.PI*(.15+.72*g)),x=r.length/3,M=c*.22*t*m,_=v+f*.44;if(e){o(c*.04*t,v,-.04*t,-c*.15,-.55,.35,0),o(c*.08*t*m,v+f*.54,.26*t*m,-c*.1,.15,.85,0),o(c*.52*t*m,v+f*.48,.92*t*m,c*.28,.32,.9,2),o(c*.98*t*m,v+f*.38,.2*t*m,c*.82,-.1,.55,1),o(c*1.02*t*m,v+f*.76,.16*t*m,c*.72,.48,.5,2),o(c*.46*t*m,v+f*.48,-.66*t*m,c*.35,.1,-.9,0);for(let[E,w,y]of[[0,3,2],[3,4,2],[4,1,2],[0,2,1],[0,5,3],[3,5,4],[4,5,1],[0,1,5]])s.push(x+E,x+(c>0?w:y),x+(c>0?y:w))}else{o(c*.08*t,v,0,-c*.15,-.5,.4,0),o(c*1.04*t*m,v+f*.66,.12*t,c*.78,.35,.5,1),o(c*.5*t*m,v+f*.48,.9*t*m,c*.25,.32,.91,2),o(c*.46*t*m,v+f*.48,-.65*t*m,c*.35,.1,-.9,0);for(let[E,w,y]of[[0,1,2],[2,1,3],[3,1,0],[0,2,3]])s.push(x+E,x+(c>0?w:y),x+(c>0?y:w))}}let l=e?[[-.52,.38,-.78,.38],[.52,.52,.78,.4],[-.36,.72,-.54,.42],[.36,.84,.54,.42],[-.04,.96,-.08,.44]]:[[-.45,.55,-.68,.4],[.45,.72,.68,.4],[0,.95,-.05,.43]],h=(e?.1:.14)*t;for(let[d,c,p,g]of l){let v=r.length/3,f=c*i;o(d*t-h*.5,f,.14*t+h,0,.45,.89,1),o(d*t+h*.5,f,.14*t-h,0,.45,.89,1),o(p*t,f+g*i,.2*t,0,.5,.86,2),s.push(v,v+2,v+1,v,v+1,v+2)}let u=new $e;return u.setAttribute("position",new De(r,3)),u.setAttribute("normal",new De(a,3)),u.setIndex(s),u.loai=n,u}var Ky=[.76,2.38,1.56,-1.02,-2.14],$y=[.36,.43,.45,.33,.41];function Qy(e=fp){let[t,i]=mp[e],r=new Be,a=pt(5),n=sp(1,[t,i]),s=sp(0,[t,i]),o=[.68,.78,.61,.86,.81],l=new C,h=new C(-.08,.86,.5).normalize(),u=new C,d=new C,c=new He,p=new zt,g=new mn(.078,.48,3,1,!0),v=new xe,f=new xe,m=new xe,x=new xe("#ffe36e"),M=new xe("#f5be3e"),_=new xe("#c68624"),E=(S,A)=>{let P=0;return()=>{let I=S.loai[P++]??1;return f.copy(I===2?x:I===1?M:_).multiplyScalar((I===2?1.26:I===1?1.08:.88)*A),f.b*=.84,f}},w=(S,A)=>{let P=0;return()=>f.set(A).multiplyScalar([.76,.98,1.14][S.loai[P++]??1])},y=[[-.072,-.015],[.075,.015],[0,.11],[-.055,-.085],[.058,-.065]];for(let S=0;S<5;S++){let A=S?(S-1)*1.5708+.35+(a()-.5)*.22:0,P=o[S]+(a()-.5)*.024,I=Oe=>et(Oe*Oe*.9,0,1.15),D=$y[S],k=Ky[S],L=Math.cos(k),z=Math.sin(k),Y=y[S][0]-L*.025,G=y[S][1],se=P*.54,Z=P*.46,B=.11,V=.26+(D-.4)*.34,me=Y+L*Math.sin(B)*se,q=Math.cos(B)*se,W=G+z*Math.sin(B)*se,oe=me+L*Math.sin(V)*Z,ge=q+Math.cos(V)*Z,he=W+z*Math.sin(V)*Z;r.cyl(.014,.0195,se,3,"#558e30",{p:[(Y+me)/2,q/2,(G+W)/2],r:[B*z,0,-B*L],rf:(Oe,Ae)=>m.copy(v.set("#6b7a2e")).lerp(f.set("#969d36"),et(Ae/se+.5,0,1)),sway:I,ao:.16}),r.cyl(.011,.014,Z,3,"#6aa63c",{p:[(me+oe)/2,(q+ge)/2,(W+he)/2],r:[V*z,0,-V*L],rf:(Oe,Ae)=>m.copy(v.set("#969d36")).lerp(f.set("#e8c246"),et(Ae/Z+.5,0,1)),sway:I,ao:.12}),l.set(L*Math.sin(D),Math.cos(D),z*Math.sin(D)).normalize(),u.crossVectors(l,h).normalize(),d.crossVectors(u,l).normalize(),p.setFromRotationMatrix(c.makeBasis(u,l,d));let ae=.96+S%3*.04,Se={p:[oe+l.x*i,ge+l.y*i,he+l.z*i],r:[p.x,p.y,p.z],fruit:[oe,ge,he],sway:I,ao:.04};if(r.add(s,"#8fb648",{...Se,cf:w(s,"#8fb648"),rf:E(s,ae),muc:0}),r.add(n,"#8fb648",{...Se,cf:w(n,S%2?"#8fb648":"#a4c456"),rf:E(n,ae),muc:2}),S<4){let Oe=[.42,2.72,1.32,1.82][S];r.add(g,"#588f32",{p:[Y+Math.cos(Oe)*.055,.18,G+Math.sin(Oe)*.055],r:[Math.sin(Oe)*.58,Oe,-Math.cos(Oe)*.58],s:[1,1,.44],rf:(Ae,st)=>m.copy(v.set("#64742a")).lerp(f.set("#849033"),et(st/.48+.5,0,1)),sway:I,ao:.14})}}return r.geometry(!0)}function op(e){let t=[[.14,.044,1],[.27,.029,0],[.39,.045,1],[.51,.029,0],[.625,.045,1],[.74,.028,0],[.855,.042,1]],i=t.length,r=[-.075,.028,0],a=[],n=[0,.85,.52];for(let[l,h,u]of t){let d=Math.sin(l*Math.PI*.9)*.03+(u?.005:-.002),c=-.3*l;for(let p=0;p<e;p++){let g=p/e*6.2832,v=Math.cos(g),f=Math.sin(g),m=Math.hypot(v,.38,f)||1;r.push(d+v*h,c,f*h*.88),n.push(v/m,.38/m,f/m)}}let s=1+i*e;r.push(.012,-.3,0),n.push(.15,-.95,.25);for(let l=0;l<e;l++){let h=(l+1)%e;a.push(0,1+h,1+l,1+(i-1)*e+l,1+(i-1)*e+h,s)}for(let l=0;l<i-1;l++)for(let h=0;h<e;h++){let u=(h+1)%e,d=1+l*e+h,c=1+l*e+u,p=d+e,g=c+e;a.push(d,c,p,c,g,p)}let o=new $e;return o.setAttribute("position",new De(r,3)),o.setAttribute("normal",new De(n,3)),o.setIndex(a),o}function ex(){let e=new Be,t=c=>et(c*.35,0,.5),i=op(4),r=op(5),a=new xe,n=new xe,s=new xe;e.cyl(.015,.0195,.77,4,"#a9814f",{p:[0,.385,0],sway:t,ao:.38}),e.cone(.016,.11,3,"#589c3c",{p:[-.005,.8,.006],r:[.14,0,.22],ripe:"#4e8c36",sway:t,k:6});for(let[c,p]of[[.5,.77],[3.65,.785]])En(e,Math.cos(c)*.016,p,Math.sin(c)*.016,c,{L:.125,W:.068,cong:.032,ru:.04,c1:"#5aa044",c2:"#418032",r1:"#4c8638",r2:"#356a28",gon:!0,sway:t});for(let c=0;c<13;c++){let p=c/12,g=Math.sin(Math.PI*(.12+.8*p))*(1-.22*p),v=c*2.39996+.25,f=.12+p*.58,m=.015+g*.028,[x,M,_,E]=[["#4b903a","#35702a","#3c752d","#295920"],["#569c43","#3d7b31","#458034","#306325"],["#60a54a","#448336","#4d883b","#376b2a"]][c%3];En(e,Math.cos(v)*m,f,Math.sin(v)*m,v,{L:.134+.02*g,W:.082+.012*g,cong:.04,ru:.055,khum:.016,c1:x,c2:M,r1:_,r2:E,gon:!0,sway:t})}let o=c=>Math.max(0,Math.cos((c/-.3-.14)/.238*6.2832)),l=(c,p,g)=>gt(.62,.98,1-Math.abs(g)/(Math.hypot(c-.02,g)+.001))*.88+gt(-.032,.015,p)*.82+gt(-.268,-.3,p)*.85,h=(c,p,g)=>s.copy(a.set("#84bc52")).lerp(n.set("#446d22"),et(l(c,p,g),0,.9)).multiplyScalar(.88+.18*o(p)),u=(c,p,g)=>{let v=o(p),f=et(l(c,p,g)*(1-v*.15),0,.96);return s.copy(a.set("#cfe063")).lerp(n.set("#f0fa92"),v*.56).lerp(n.set("#425715"),f*.9)},d=[[-.08,.61,.228,.25],[.58,.42,.246,-.25],[1.46,.5,.24,-1.1],[2.42,.41,.248,-2.55],[3.16,.6,.23,-3.1]];for(let[c,p,g,v]of d){let f=Math.cos(c)*g,m=Math.sin(c)*g,x=Math.cos(c)*(g-.075),M=Math.sin(c)*(g-.075),_={p:[f,p,m],r:[0,v,0],cf:h,rf:u,fruit:[x,p+.02,M],sway:t,ao:.03};e.add(i,"#84bc52",{..._,muc:0}),e.add(r,"#84bc52",{..._,muc:2})}{let v=e.a.aFruit.length;for(let f=0;f<3;f++)sr(e,.055,.68,.085,.8+(f-1)*1.15,{L:f===1?.058:.048,W:.032,leaves:1,color:"#c4a0e0",ripe:"#498638",sway:t,tilt:.45});for(let f=v;f<e.a.aFruit.length;f+=4)e.a.aFruit[f]=.055,e.a.aFruit[f+1]=.68,e.a.aFruit[f+2]=.085,e.a.aFruit[f+3]=1}return e.geometry(!0)}function tx(e,t,i={}){let r=new Wl(t,24,9),a=r.attributes.position;for(let n=0;n<a.count;n++){let s=a.getX(n),o=a.getY(n),l=a.getZ(n),h=Math.atan2(l,s),u=.86+.15*Math.sqrt(Math.abs(Math.cos(h*4)));a.setXYZ(n,s*u,o*.74-Math.exp(-(s*s+l*l)*40)*.05*Math.sign(o),l*u)}r.computeVertexNormals(),e.add(r,i.c??"#7f9d45",{...i,ao:.4})}function ix(){let e=new Be,t=pt(3),i=a=>et(a*.25,0,.16);for(let a=0;a<8;a++){let n=a*.8+t()*.3,s=.3+a%2*.14,o=.16+a%3*.07;sr(e,Math.cos(n)*s*.72,o+.03,Math.sin(n)*s*.72,n,{L:.3,W:.095,leaves:5,spread:1.25,color:a%2?"#4f9640":"#67ab4a",ripe:a%3?"#5f9a42":"#93a349",sway:i,tilt:.3}),e.cyl(.014,.018,o,3,"#7fae4d",{p:[Math.cos(n)*s*.9,o/2,Math.sin(n)*s*.9]})}for(let a=0;a<7;a++){let n=a*.9+.4,s=a%2?-.13:.03;sr(e,Math.cos(n)*s,.12+a%3*.05,Math.sin(n)*s,n,{L:.29,W:.13,leaves:3,spread:.7,color:a%2?"#5fa845":"#7cbb52",ripe:"#5f9a42",sway:i,tilt:.25})}let r=[.02,.05,.02];return tx(e,.34,{p:[.02,.25,.02],ripe:"#f27a14",fruit:r}),e.cyl(.03,.05,.14,5,"#5e7a35",{p:[.03,.54,.02],r:[.2,0,-.25],fruit:r}),e.geometry(!0)}function rx(){let e=new Be,t=pt(21),i=r=>et(r*.5,0,.7);for(let r=0;r<9;r++){let a=r*.72+t()*.3,n=.12+r%3*.07,s=.12+r%3*.06;sr(e,Math.cos(a)*n,s,Math.sin(a)*n,a,{L:.24,W:.075,leaves:4,spread:1.1,color:r%2?"#3f8f56":"#5aa765",ripe:r%3?"#4d9a58":"#7cb258",sway:i,tilt:.4})}for(let r=0;r<7;r++){let a=r*2.4+.4,n=r?.1+r%3*.07:0,s=.5+r*5%7*.075,o=Math.cos(a)*n,l=Math.sin(a)*n,h=[o,s,l];e.cyl(.008,.013,s-.1,3,"#79a852",{p:[o*.75,(s+.1)/2,l*.75],r:[l*.3,0,-o*.3],sway:i}),e.qua(.092,"#9fbf62",{p:[o,s+.1,l],s:[1,1.05,1],ripe:r%2?"#f58a26":"#f7a13a",fruit:h,sway:i,ao:.25}),e.cone(.05,.13,6,"#a9c56a",{p:[o,s+.235,l],ripe:"#e8662a",fruit:h,sway:i});for(let u of[0,2.1,4.2])ax(e,o,s+.01,l,u+a,.1,.03,"#4d9a4c",i)}return e.geometry(!0)}function ax(e,t,i,r,a,n,s,o,l){sr(e,t,i,r,a,{L:n,W:s,leaves:1,color:o,ripe:o,sway:l,tilt:.5})}function nx(){let e=new Be,t=pt(31),i=l=>et(l*l*.9,0,.9);for(let l=0;l<5;l++){let h=l*1.26,u=.34+t()*.14;e.cone(.03,u,3,"#4f9a48",{p:[Math.cos(h)*.06,u/2,Math.sin(h)*.06],r:[Math.sin(h)*.32,h,-Math.cos(h)*.32],s:[1,1,.4],ripe:"#69a84c",sway:i})}let r=new C,a=new C,n=new C,s=new xe,o=new xe;for(let[l,h,u,d,c]of[[.03,.05,.64,.32,.42],[-.09,-.03,.47,-.12,.55]]){let p=u+.02,g=[l,p,h];r.set(Math.sin(d)*Math.cos(c),Math.sin(c),Math.cos(d)*Math.cos(c)),a.crossVectors(Gs,r).normalize(),n.crossVectors(r,a),e.cyl(.013,.017,u,4,"#5fa04a",{p:[l*.6,u/2,h*.6],sway:i,ao:.35});for(let m=0;m<6;m++){let x=m*Math.PI/3+.26,M=a.clone().multiplyScalar(Math.cos(x)).addScaledVector(n,Math.sin(x));s.set("#b9cf7a"),o.set(m%2?"#ffd42e":"#ffe869"),Vi(e,new C(l,p,h).addScaledVector(M,.018).addScaledVector(r,m%2?.012:0),r.clone(),M,.17,.062,s.toArray(),rt.NONE,i(p),.15,o.toArray())}let v=[Math.atan2(r.z,r.y),0,Math.asin(-r.x)],f=m=>[l+r.x*m,p+r.y*m,h+r.z*m];e.cyl(.082,.036,.14,10,"#a9b84a",{p:f(.075),r:v,ripe:"#ff9416",fruit:g,sway:i,ao:.1}),e.cyl(.09,.082,.02,10,"#b9c45a",{p:f(.15),r:v,ripe:"#ffc04a",fruit:g,sway:i,ao:0}),e.cyl(.066,.066,.008,9,"#8f8a3a",{p:f(.163),r:v,ripe:"#c4500c",fruit:g,sway:i,ao:0})}return e.geometry(!0)}function sx(){let e=new Be,t=r=>et((r-.3)*.7,0,.6),i=[0,.05,0];e.ball(.23,"#8f9a5e",{d:2,p:[0,.17,0],s:[1.05,.88,1.05],ripe:"#8a4fc0",fruit:i,ao:.4});for(let[r,a,n]of[[.1,.225,"#6d37a0"],[.19,.238,"#a873d8"],[.27,.19,"#7a42b0"]])e.cyl(a,a*1.01,.02,14,"#7f8a50",{p:[0,r,0],ripe:n,fruit:i,ao:0});e.cone(.1,.16,8,"#a9b36a",{p:[0,.4,0],ripe:"#b98be0",fruit:i});for(let r=0;r<7;r++){let a=r*.9;sr(e,Math.cos(a)*.03,.42,Math.sin(a)*.03,a,{L:.25,W:.05,leaves:1,color:r%2?"#4f9a58":"#6fb060",ripe:r%2?"#56a65c":"#8cc062",sway:t,tilt:.15})}for(let r=0;r<5;r++){let a=r*1.26+.3;e.cyl(.007,.012,.12,3,"#cdb98a",{p:[Math.cos(a)*.2,.03,Math.sin(a)*.2],r:[Math.sin(a)*1,0,-Math.cos(a)*1]})}return e.geometry(!0)}function gp(e,t,i,r,a,n={}){let o=Math.sin(t*40)*.24,l=new C(o,-Math.cos(.3),Math.sin(.3)).normalize(),h=M=>[t+l.x*M*a,i+l.y*M*a,r+l.z*M*a],u=new Dt().setFromUnitVectors(Gs,l),d=new zt().setFromQuaternion(u),c=new C;e.add(np([.8,1,.8,.42],8),n.non??"#dfe3b0",{sm:!0,p:[t,i,r],s:[.076*a,.112*a,.076*a],r:[d.x,d.y,d.z],ripe:"#f2342c",fruit:n.f,sway:n.sway,ao:.16});for(let M=0;M<12;M++){let _=M*2.4,E=M%4*.034-.04,w=.072-Math.max(0,E+.01)*.52;c.set(Math.cos(_)*w*a,E*a,Math.sin(_)*w*a).applyQuaternion(u),e.ball(.0085*a,"#e8d98a",{muc:2,d:0,p:[t+c.x,i+c.y,r+c.z],ripe:"#ffd86a",fruit:n.f,sway:n.sway,ao:0,ink:!1})}let p=new C(...h(-.117)),g=l.clone().negate(),v=new xe("#6fae43"),f=new xe("#4f9238"),m=n.sway?n.sway(i):0,x=e.a.aFruit.length;for(let M=0;M<5;M++){let _=M*1.257+.5;c.set(Math.cos(_),0,Math.sin(_)).applyQuaternion(u),Vi(e,p.clone(),g.clone().addScaledVector(c,.5).normalize(),c.clone().addScaledVector(g,-.36).normalize(),.09*a,.026*a,v.toArray(),rt.NONE,m,.1,f.toArray())}if(n.f)for(let M=x;M<e.a.aFruit.length;M+=4)for(let _=0;_<4;_++)e.a.aFruit[M+_]=_<3?n.f[_]:1;e.cyl(.006*a,.009*a,.05*a,3,"#8fb65a",{p:h(-.135),r:[d.x,d.y,d.z],ripe:"#7ba84a",fruit:n.f,sway:n.sway,ao:0,ink:!1})}function ox(){let e=new Be,t=pt(17),i=r=>et(r*.3,0,.2);for(let r=0;r<4;r++){let a=r*1.5708+.35+(t()-.5)*.22,n=.235+r%2*.018;En(e,Math.cos(a+3.14)*.035,n,Math.sin(a+3.14)*.035,a,{L:.165,W:.082,cong:.038,ru:.045,c1:"#59a648",c2:"#3e8636",r1:"#5aa546",r2:"#3e8435",gan:"#7bc05a",sway:i})}for(let r=0;r<14;r++){let a=r>=6,n=a?(r-6)*.7854+.18+(t()-.5)*.16:r*1.0472+.52,s=a?.145+r%2*.028:.075+r%2*.02,o=(a?.155:.205)+(t()-.5)*.022;e.cyl(.006,.009,o,3,"#7da84e",{p:[Math.cos(n)*s*.6,o/2,Math.sin(n)*s*.6],r:[Math.sin(n)*.45,0,-Math.cos(n)*.45],sway:i,ink:!1});let[l,h]=r%2?["#54a044","#3a8034"]:["#64b04e","#468e3c"];En(e,Math.cos(n)*s,o,Math.sin(n)*s,n,{L:a?.175:.16,W:a?.088:.08,cong:.036,ru:.052,c1:l,c2:h,r1:l,r2:h,gan:"#7ec25c",sway:i})}for(let r=0;r<7;r++){let a=r<3,n=a?r*2.0944+.85:(r-3)*1.5708+.28,s=a?.11:.225+r%2*.018,o=Math.cos(n)*s,l=Math.sin(n)*s+(a?.02:0),h=a?.295+r*.014:.175+r%2*.016;gp(e,o,h,l,a?1.12:1.04,{f:[o*.85,.2,l*.85],sway:i})}for(let r=0;r<2;r++){let a=r*3.1+2.15,n=Math.cos(a)*.115,s=Math.sin(a)*.115;for(let o=0;o<5;o++)sr(e,n,.285,s,o*1.257,{L:.044,W:.021,leaves:1,color:"#ffffff",ripe:"#ffffff",sway:i,tilt:.55});e.ball(.016,"#ffd23a",{d:1,p:[n,.294,s],sway:i,ink:!1})}return e.geometry(!0)}function lx(){let e=new Be;for(let t=0;t<5;t++){let i=t*1.26;gp(e,Math.cos(i)*.13,.1+t%2*.1,Math.sin(i)*.13,1.25,{})}return e.geometry(!0)}function lh(e,t,i=6){let r=[],a=new C,n=new C,s=new C,o=e.map(c=>new C(...c)),l=e.length,h=c=>(a.subVectors(o[Math.min(l-1,c+1)],o[Math.max(0,c-1)]).normalize(),n.set(.3,.2,1).cross(a).normalize(),s.crossVectors(a,n),Array.from({length:i},(p,g)=>{let v=g/i*6.2832,f=t[c]*(1+Math.sin(g*2.6+c*1.7)*.13);return[o[c].x+(n.x*Math.cos(v)+s.x*Math.sin(v))*f,o[c].y+(n.y*Math.cos(v)+s.y*Math.sin(v))*f,o[c].z+(n.z*Math.cos(v)+s.z*Math.sin(v))*f]})),u=o.map((c,p)=>h(p));for(let c=0;c<l-1;c++)for(let p=0;p<i;p++){let g=u[c][p],v=u[c][(p+1)%i],f=u[c+1][p],m=u[c+1][(p+1)%i];r.push(...g,...v,...f,...v,...m,...f)}let d=new $e;return d.setAttribute("position",new De(r,3)),d.computeVertexNormals(),d}function hx(){let e=[[-.2,.02],[-.17,.1],[-.11,.178],[-.03,.222],[.05,.218],[.115,.188],[.175,.188],[.24,.198],[.31,.18],[.37,.135],[.415,.06],[.43,.012]],t=18,i=[],r=[];for(let n=0;n<e.length;n++)for(let s=0;s<t;s++){let o=s/t*6.2832,[l,h]=e[n],u=gt(.45,.85,Math.sin(o))*gt(.06,.13,l)*(1-gt(.3,.36,l)),d=(Math.sin(o*3+l*7)*.05+Math.sin(o*5-l*16+1)*.045+(ot(n,s)-.5)*.09)*(1-u);r.push([Math.cos(o)*h*(1+d),l+(ot(s,n)-.5)*.016*(1-u),Math.sin(o)*h*(.95+d)])}for(let n=0;n<e.length-1;n++)for(let s=0;s<t;s++){let o=r[n*t+s],l=r[n*t+(s+1)%t],h=r[(n+1)*t+s],u=r[(n+1)*t+(s+1)%t];i.push(...o,...h,...l,...l,...h,...u)}let a=new $e;return a.setAttribute("position",new De(i,3)),a.computeVertexNormals(),a}function cx(){let e=new Be,t=_=>et((_-.42)*.6,0,.5),i=[0,-.16,0],r={fruit:i,k:6},a=new xe,n=new xe,s=new xe,o=(_,E,w)=>(y,S,A)=>{let P=Math.atan2(A,y),I=gt(.45,.85,Math.sin(P))*gt(.06,.13,S)*(1-gt(.3,.36,S)),D=gt(.35,.9,Math.sin(P*5-S*16+4.2))*.5+gt(.72,.98,Math.sin(S*58+Math.sin(P*2.3)*2.2))*.55;return s.copy(a.set(_)).lerp(n.set(E),D*(1-I)).lerp(n.set(w),gt(.02,-.17,S)*.75).lerp(n.set("#efd3a2"),I*.35)};e.add(hx(),"#a8946a",{...r,sm:!0,cf:o("#b09c70","#86734a","#6f5a38"),rf:o("#cda46c","#8d6236","#6e4524"),ao:.26});for(let _ of[-1,1]){let E=(w,y,S,A)=>e.add(lh(w.map(([P,I,D])=>[P*_,I,D]),y,S),"#a08c60",{...r,muc:A,sm:!0,rf:P=>s.copy(a.set("#bd9059")).lerp(n.set("#7d5430"),gt(.24,.42,Math.abs(P))),ao:.2});E([[.15,.1,.03],[.24,.1,.07],[.31,.05,.1],[.36,.06,.11],[.42,.1,.1]],[.062,.05,.036,.024,.006],7),E([[.31,.055,.1],[.37,.02,.13],[.41,-.01,.13]],[.022,.014,.004],5,2),E([[.33,.055,.1],[.385,.05,.15],[.42,.06,.18]],[.018,.012,.004],5,2),E([[.09,-.12,.08],[.15,-.17,.13],[.17,-.19,.2],[.21,-.17,.25]],[.075,.055,.036,.008],7)}for(let _=0;_<7;_++){let E=_*.93+.5,w=Math.cos(E),y=Math.sin(E),S=-.02+_%3*.05;y>.55||e.add(lh([[w*.2,S,y*.2],[w*.27,S-.02,y*.27],[w*.31,S+.015,y*.31]],[.012,.007,.002],4),"#a08c60",{...r,ripe:"#8d6236",ink:!1,muc:2})}let l={fruit:i,k:6,ao:0,ink:!1},h=_=>.183-_*_*2.3;for(let _ of[-1,1])e.ball(.036,"#b9a678",{...l,d:1,sm:!0,p:[_*.076,.246,h(.076)-.004],r:[0,_*.36,0],s:[1.05,.72,.42],ripe:"#dcb27c"}),e.add(lh([-1,-.6,0,.6,1].map(E=>[_*.076+E*.04,.238-(1-E*E)*.019,h(_*.076+E*.04)+.014-E*E*.003]),[.0028,.0062,.0072,.0062,.0028],5),"#4a2c16",{...l,ripe:"#43250f"}),e.ball(.03,"#c9a678",{...l,d:1,p:[_*.122,.196,h(.122)-.003],r:[0,_*.55,0],s:[1.05,.7,.32],ripe:"#d99068"});e.ball(.03,"#a8946a",{...l,d:1,sm:!0,p:[0,.158,.184],s:[1,1.05,.36],ripe:"#b07a4a"}),e.ball(.021,"#4a2c16",{...l,d:1,p:[0,.157,.193],s:[1,1.12,.32],ripe:"#4a2114"}),e.ball(.024,"#b9a678",{...l,d:1,sm:!0,p:[0,.207,.194],s:[1.05,.85,.75],ripe:"#d8a86e"}),[[.18,.34,.094,.096,.132],[2.94,.33,.092,.096,.128],[-.62,.35,.098,.102,.14],[-2.52,.35,.098,.102,.14],[-1.55,.315,.09,.104,.115],[1.56,.255,.082,.096,.046]].forEach(([_,E,w,y,S],A)=>{let[P,I]=A%2?["#57a850","#35783c"]:["#64b458","#3e8644"];En(e,Math.cos(_)*.008,.416+A%2*.006,Math.sin(_)*.008-.008,_,{L:E,W:w,cong:y,ru:S,khum:.022,nghieng:.26,c1:P,c2:I,r1:P,r2:I,gan:"#92d468",ganR:"#92d468",sway:t})});for(let _=0;_<5;_++)sr(e,.035,.495,.035,_*1.257,{L:.055,W:.024,leaves:1,color:"#b9a8e0",ripe:"#8f6fd0",sway:t,tilt:.48});e.ball(.017,"#ffe27a",{d:1,p:[.035,.504,.035],sway:t,ink:!1});let d=e.geometry(!0),c=()=>new He,p=c().makeScale(1.12,1.12,1.12),g=c().makeTranslation(0,0,.07).multiply(c().makeRotationX(-.72)).multiply(p),v=c().makeTranslation(0,.37,-.2).multiply(c().makeRotationX(-.16)).multiply(p).multiply(c().makeTranslation(0,-.43,0)),f=new C,m=d.attributes.position,x=d.attributes.normal,M=d.attributes.aFruit;for(let _=0;_<M.count;_++){let E=M.getW(_)>.5?g:v;f.fromBufferAttribute(m,_).applyMatrix4(E),m.setXYZ(_,f.x,f.y,f.z),f.fromBufferAttribute(x,_).transformDirection(E),x.setXYZ(_,f.x,f.y,f.z),f.set(M.getX(_),M.getY(_),M.getZ(_)).applyMatrix4(E),M.setXYZ(_,f.x,f.y,f.z)}return d}var Vs={lua:Qy,dau:ex,bi:ix,man:rx,ken:nx,nhay:sx,dautay:ox,sam:cx},iE={...Vs,dautay:lx};function ux(e){let t=Wi+.07,i=new rr(t,t,42,16);i.rotateX(-Math.PI/2);let r=i.attributes.position;for(let o=0;o<r.count;o++){let l=r.getX(o),h=r.getZ(o),u=Math.abs(l)/(t/2),d=Math.abs(h)/(t/2),c=Math.max(u,d),p=ot(o,e)-.5;c<.96&&(l+=p*.022*(1-c),h+=(ot(e,o)-.5)*.05*(1-c));let g=l/Wi+Math.sin(h*2.1+e*1.7)*.014,v=g*Math.PI*2*5+Math.PI,f=(.5+.5*Math.cos(v))**.88,m=gt(.92,1,d),x=gt(.95,1,c),M=.016+f*.15*(1-m*.55)+p*.007*(.4+f*.6);r.setXYZ(o,l,et(Ir(M,.045,x),.014,.167),h)}i.computeVertexNormals();let a=new Be,n=new xe,s=pt(e*19+7);a.add(i,"#ffffff",{ao:0,cf:(o,l,h)=>{let u=(o/Wi+Math.sin(h*2.1+e*1.7)*.014)*Math.PI*10+Math.PI,d=Math.sin(u),c=(.68+et((l-.016)/.15,0,1)*.5)*(1-Math.max(0,d)*.24+Math.max(0,-d)*.08)+(ot(Math.round(o*9),Math.round(h*9))-.5)*.09;return n.set("#a3673e").multiplyScalar(c)}});for(let o of[-.47,-.3,-.1,.1,.3,.47])for(let l=0;l<7;l++){if(Math.abs(o)>.4&&l%2)continue;let h=((l+.18+s()*.64)/7-.5)*(Wi-.28),u=(o-Math.sin(h*2.1+e*1.7)*.014)*Wi+(s()-.5)*.095,d=.026+s()*.017,c=.147-Math.abs(u-o*Wi)*.22;a.ball(d,s()<.55?"#c48658":"#8d532e",{d:0,p:[u,Math.min(c,.167-d*.56),h],s:[1.18,.48,.96],r:[0,s()*6,0],jit:.22,ao:.46,ink:!1})}return a.geometry()}var dx=["#d9c7ae","#c2a283","#a57d5f","#86604a"].map(e=>new xe(e)),jr=new He,lp=new C,hp=new Dt,cp=new C,up=class{constructor(t){this.mat=Ft({crop:!0}),this.mesh={},this.cells={};for(let n of Object.keys(oh)){let s=oh[n],o=Yy[n]??s,l=s*o,h=Vs[n](),u=l*Pn,d=new hn(new Float32Array(u*2),2);h.setAttribute("aGrow",d);let c=new hn(new Float32Array(u*4).fill(1),4);c.setUsage(kr),h.setAttribute("aTint",c);let p=new Li(h,this.mat,u);p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,p.instanceMatrix.setUsage(kr),d.setUsage(kr),t.add(p),this.mesh[n]=p,this.cells[n]=Array.from({length:l},(g,v)=>{let f=Wi-Jy[n],m=s>1?v%s/(s-1)-.5:0,x=o>1?Math.floor(v/s)/(o-1)-.5:0;return n==="lua"?{x:m*2.04+.12+(ot(v,1)-.5)*.05,z:Ir(-.29,1.21,x+.5)+(ot(v,2)-.5)*.04,ry:(ot(v,3)-.5)*.2,s:.94+ot(v,4)*.12,late:(ot(v,5)-.5)*.16}:{x:m*f+(ot(v,1)-.5)*.12,z:x*f+(ot(v,2)-.5)*.12,ry:n==="dau"?(ot(v,3)-.5)*.52:n==="ken"||n==="sam"?(ot(v,3)-.5)*.8:n==="dautay"?(ot(v,3)-.5)*1.5:ot(v,3)*6.3,s:.88+ot(v,4)*.26,late:(ot(v,5)-.5)*.16}})}let i=new Be;for(let n=0;n<5;n++)i.cyl(.014,.018,.14,3,"#cfa652",{p:[Math.cos(n*1.3)*.07,.06,Math.sin(n*1.3)*.07],r:[.1*n-.2,0,.15]});this.stub=new Li(i.geometry(),Ft(),64*Pn),this.stub.receiveShadow=!0,this.stub.frustumCulled=!1,this.stub.count=0,this.stub.visible=!1,t.add(this.stub);let r=new Be,a=Wi/2+.045;for(let n of[-1,1]){r.box(a*2,.2,.1,"#b8742f",{p:[0,.05,n*a]}),r.box(.1,.2,a*2,"#ad6a2a",{p:[n*a,.05,0]});for(let s of[-1,1])r.box(.17,.27,.17,"#a4622a",{p:[n*a,.075,s*a]}),r.box(.13,.05,.13,"#c98a44",{p:[n*a,.225,s*a],ink:!1})}this.khungGeo=r.geometry(),this.khung=[Ft(),ar()].map((n,s)=>{let o=new Li(s?this.khungGeo.muc:this.khungGeo,n,Pn);return o.castShadow=o.receiveShadow=!s,o.frustumCulled=!1,o.count=0,t.add(o),o}),this.scene=t,this.plots=[],this.zero(),this.acc=9}soilGeo(t){return(this.geo??={})[t]??=ux(t)}layout(t,i=-1){for(;this.plots.length<t.plots.length;){let r=this.plots.length,a=new It(this.soilGeo(r%3+1),Ft({soil:!0}));r%6>2&&(a.rotation.y=Math.PI),a.receiveShadow=!0,this.scene.add(a),this.plots.push({x:0,z:0,soil:a,cut:null,crop:null,born:-9})}for(;this.plots.length>t.plots.length;)this.scene.remove(this.plots.pop().soil);this.plots.forEach((r,a)=>{[r.x,r.z]=Jr(ur.luong,t.plots[a]),r.hide=a===i,r.soil.visible=!r.hide,r.soil.position.set(r.x,0,r.z),this.setStub(a,null)}),this.khung.forEach(r=>{let a=0;for(let n of this.plots)n.hide||r.setMatrixAt(a++,jr.makeTranslation(n.x,0,n.z));r.count=a,r.instanceMatrix.needsUpdate=!0}),this.acc=9}zero(){jr.makeScale(0,0,0);for(let t of Object.values(this.mesh)){for(let i=0;i<t.count;i++)t.setMatrixAt(i,jr);t.instanceMatrix.needsUpdate=!0}}at(t,i,r=.06){return this.plots.findIndex(a=>Math.abs(t-a.x)<Wi/2+r&&Math.abs(i-a.z)<Wi/2+r)}planted(t,i,r,a,n){let s=this.plots[t];s.crop=i,s.cut=new Uint8Array(this.cells[i].length),s.born=n,s.from=[r-s.x,a-s.z],s.stub=!1,this.setStub(t,null)}cutAt(t,i,r,a,n=Zy[i]*(this.liem??1)){let s=this.plots[t],o=[],l=this.cells[i];return s.crop=i,s.cut??=new Uint8Array(l.length),l.forEach((h,u)=>{s.cut[u]||Math.hypot(s.x+h.x-r,s.z+h.z-a)>n||(s.cut[u]=1,o.push([s.x+h.x,s.z+h.z]))}),o.length&&(this.acc=9,i==="lua"&&this.setStub(t,s.cut)),o}cutShare(t){let i=this.plots[t].cut;return i?i.reduce((r,a)=>r+a,0)/i.length:0}leftover(t){let i=this.plots[t];return this.cells[i.crop].filter((r,a)=>!i.cut?.[a]).map(r=>[i.x+r.x,i.z+r.z])}cleared(t){let i=this.plots[t];i.cut=null,i.crop=null}setStub(t,i){this.goc??=[],this.goc[t]=i;let r=0;this.plots.forEach((a,n)=>{a.hide||this.goc[n]?.forEach((s,o)=>{if(!s)return;let l=this.cells.lua[o];jr.compose(lp.set(a.x+l.x,.1,a.z+l.z),hp.setFromAxisAngle(Gs,l.ry),cp.setScalar(1)),this.stub.setMatrixAt(r++,jr)})}),this.stub.count=r,this.stub.visible=r>0,this.stub.instanceMatrix.needsUpdate=!0}update(t,i,r){this.plots.forEach((s,o)=>{let l=t.plots[o],h=l.wet>0?.56+.12*(1-Math.min(1,l.wet*2)):1,u=s.soil.material.u.uMul.value,d=dx[l.soil],c=1-Math.exp(-r*5);u.r+=(d.r*h*1.75-u.r)*c,u.g+=(d.g*h*1.75-u.g)*c,u.b+=(d.b*h*1.8-u.b)*c}),this.acc+=r;let a=this.plots.some(s=>i-s.born<1.3),n=!a&&this.plots.some((s,o)=>["nhay","sam"].includes(t.plots[o].crop)&&t.plots[o].g>=1&&!s.hide);if(!(this.acc<(a||n?0:.12))){this.acc=0;for(let s of Object.keys(oh)){let o=this.mesh[s],l=this.cells[s],h=o.geometry.attributes.aGrow,u=o.geometry.attributes.aTint,d=0,c=!1,p=s==="lua"?1:1-.26*Et.uSnow.value;this.plots.forEach((g,v)=>{let f=t.plots[v];if(f.crop!==s||g.hide)return;let m=dp[f.giong],[x,M,_]=m??[1,1,1],E=m?0:1,w=eo[s].luot&&(f.hai??0)<eo[s].luot-1,y=w||f.hai?Ir(.86,1,et((f.g-.35)/.65)):1-(1-f.g)**1.6;l.forEach((S,A)=>{let P=f.g;if(g.cut?.[A]){if(!w)return;P=.35}let I=1;i-g.born<1.3&&g.from&&(I=Jd.back(et((i-g.born)*2.4-Math.hypot(S.x-g.from[0],S.z-g.from[1])*.42)));let D=(f.hurt?.86:1)*p,k=Ir(.42,1,y)*S.s*I*D,L=Ir(.17,1,y)*S.s*I*D,z=.09,Y=1;if(s==="nhay"&&P>=1){let G=Math.max(0,Math.sin(i*5.2+A*1.9+v))*(Math.sin(i*.9+A*2.7+v)>.1?1:.12);z+=G*.3,Y=G<.12?.9:1.05}s==="sam"&&(z-=.16*(1-gt(.7,1,P)),P>=1&&(Y=1+Math.sin(i*1.6+A*1.3+v)*.035)),jr.compose(lp.set(g.x+S.x,z,g.z+S.z),hp.setFromAxisAngle(Gs,S.ry),cp.set(k/Math.sqrt(Y),L*Y,k/Math.sqrt(Y))),o.setMatrixAt(d,jr),h.setXY(d,P,P>=1?.1:S.late),(u.getW(d)!==E||m&&u.getX(d)!==Math.fround(x))&&(u.setXYZW(d,x,M,_,E),c=!0),d++})}),o.count=Math.max(d,0),o.visible=d>0,o.instanceMatrix.needsUpdate=!0,h.needsUpdate=!0,c&&(u.needsUpdate=!0)}}}};var _p=new _i(new Uint8Array([128,128,128,128]),1,1,Bt);_p.needsUpdate=!0;Et.uDat.value=_p;var px=()=>new Promise(e=>setTimeout(e,0)),vp=null,yp=!1;function sE(){return vp??=(async()=>{let e=new Image;e.crossOrigin="anonymous",e.src="assets/dat/dat.webp",await e.decode();let t=e.width,i=document.createElement("canvas"),r=i.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(t*t*4);i.width=i.height=t;for(let s=0;s<4;s++){r.drawImage(e,0,-s*t);let o=r.getImageData(0,0,t,t).data;for(let l=0;l<t;l++)for(let h=(t-1-l)*t*4+s,u=l*t*4,d=u+t*4;u<d;u+=4,h+=4)a[h]=o[u];await px()}let n=new _i(a,t,t,Bt);n.wrapS=n.wrapT=Br,n.magFilter=Rt,n.minFilter=ci,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,Et.uDat.value=n,yp=!0})().catch(e=>{throw vp=null,e})}function xp(e){yp&&Et.uDatK.value<1&&(Et.uDatK.value=Math.min(1,Et.uDatK.value+e*2))}var br=["bach","duongcot","lieu","soigia"],Mp={bach:[.8,4],duongcot:[.62,4.6],lieu:[1.35,3.3],soigia:[1.6,3.2]},Sp={bach:[[[.1,1.98,.06],.52,.92],[[.3,2.5,0],.48,1],[[-.22,2.62,.02],.47,1.05],[[.06,3.14,.02],.44,1.12],[[0,3.68,0],.27,1.5]],duongcot:[[[0,1.12,.04],.44,1.05],[[.05,1.72,0],.54,1.12],[[-.05,2.4,.03],.52,1.2],[[.04,3.1,0],.44,1.28],[[-.01,3.76,.02],.32,1.4],[[.01,4.3,0],.18,1.7]],lieu:[[[.1,2.62,0],.78,.72],[[-.56,2.42,.1],.56,.72],[[.78,2.36,.06],.54,.72],[[.14,2.32,.56],.5,.72]],soigia:[[[0,2.12,-.1],.86,.8],[[-1.02,1.86,.02],.62,.78],[[1.04,1.94,-.04],.62,.78],[[-.52,2.6,-.02],.58,.8],[[.5,2.68,0],.6,.8],[[.1,1.66,.62],.5,.74],[[-1.5,1.56,.16],.36,.76],[[1.52,1.6,.14],.38,.76],[[.02,3.02,-.04],.4,.8]]},fx={bach:[1.1,1.22,.86],duongcot:[.9,1.05,.82],lieu:[.98,1.02,.6],soigia:[.8,.86,.72]},mx={bach:[1.12,1.78,.9],duongcot:[1,1.4,.9],lieu:[.78,1.42,1.1],soigia:[.84,.66,.7]},wn=e=>et((e-.8)*.11,0,.32);function yi(e,t,i,r={}){let a=new C,n=new C,s=new zt,o=new Dt,l=new C(0,1,0);for(let h=1;h<t.length;h++){a.set(...t[h-1]),n.set(...t[h]);let u=t[h-1][3],d=t[h][3],c=n.clone().sub(a),p=c.length();s.setFromQuaternion(o.setFromUnitVectors(l,c.divideScalar(p))),e.cyl(d,u,p*1.05,u>.1?10:6,typeof i=="function"?i(h):i,{p:a.add(n).multiplyScalar(.5).toArray(),r:[s.x,s.y,s.z],sway:wn,ao:.12,jit:.04,ink:u>.05,...r})}}function hh(e,t,i,r,a){for(let n=0;n<r;n++){let s=n/r*6.283+t()*.6,o=i*(1.5+t()*.7);yi(e,[[Math.cos(s)*i*.4,i*1.15,Math.sin(s)*i*.4,i*.42],[Math.cos(s)*o,.02,Math.sin(s)*o,i*.13]],a)}}var gx={bach(e,t){let i="#e9e3d6",r="#3a332e",a=[[0,-.05,0,.13],[.03,.75,.01,.105],[-.03,1.6,.02,.088],[.05,2.6,0,.062],[.02,3.5,0,.034]],n=[[.1,-.05,.05,.08],[.26,.8,.08,.066],[.4,1.7,.04,.045],[.44,2.4,0,.026]];yi(e,a,i,{jit:.02}),yi(e,n,"#dfd8ca",{jit:.02}),yi(e,[[-.02,1.7,.02,.05],[-.42,2.35,0,.026]],i),yi(e,[[.03,2.3,0,.042],[.34,3,0,.022]],i);let s=(o,l)=>{for(let h=0;h<l;h++){let u=.1+(h+t()*.7)/l*2.3,d=1;for(;d<o.length-1&&o[d][1]<u;)d++;let[c,p]=[o[d-1],o[d]],g=et((u-c[1])/(p[1]-c[1])),v=c[3]+(p[3]-c[3])*g,f=1.34+(t()-.5)*2.4;e.ball(1,r,{d:0,sm:!0,p:[c[0]+(p[0]-c[0])*g+Math.cos(f)*v*.9,u,c[2]+(p[2]-c[2])*g+Math.sin(f)*v*.9],s:[v*(.36+t()*.4),.012+t()*.016,v*.2],r:[0,-f+Math.PI/2,0],ao:0,ink:!1,sway:wn})}};s(a,11),s(n,6),e.cyl(.135,.17,.2,9,"#5a4e44",{p:[0,.05,0],ao:.2})},duongcot(e,t){yi(e,[[0,-.05,0,.16],[.02,.5,0,.12],[0,1.6,0,.09],[0,3.2,0,.04]],"#7d6a55"),hh(e,t,.13,4,"#6f5c49")},lieu(e,t){let i="#75583e";yi(e,[[-.12,-.05,0,.27],[-.06,.5,.02,.21],[.08,1.15,0,.17],[.12,1.75,0,.14]],i),yi(e,[[.08,1.2,0,.13],[-.36,1.85,.06,.08],[-.6,2.4,.08,.05]],i),yi(e,[[.1,1.5,0,.12],[.55,2,.04,.07],[.8,2.4,.05,.045]],i),hh(e,t,.24,6,"#6a4f37")},soigia(e,t){let i="#6e4f37";yi(e,[[0,-.05,0,.34],[0,.45,0,.26],[.02,1,0,.23],[0,1.6,-.04,.17]],i),yi(e,[[-.05,.92,0,.17],[-.52,1.35,.03,.115],[-1.05,1.7,.04,.07]],i),yi(e,[[.05,1,0,.17],[.56,1.45,0,.115],[1.08,1.8,0,.07]],i),yi(e,[[0,1.05,.05,.11],[.06,1.5,.42,.06]],i),hh(e,t,.3,7,"#644631"),e.ball(.085,"#2c1e14",{d:1,p:[.07,.66,.235],s:[.72,1.1,.35],ink:!1,ao:0})}};function bp(e,t,i,r){let a=new Be,n=new Be,s=pt(t),o=Sp[e],l=o.reduce((g,[v,f])=>Math.min(g,v[1]-f),9),h=o.reduce((g,[v,f])=>Math.max(g,v[1]+f),0),[u,d,c]=(r?mx:fx)[e],p={bach:.19,duongcot:.2,lieu:.2,soigia:.25}[e];for(let[g,v,f=.88]of o)Ni(a,n,s,g,v,rt.LEAF,{sway:wn,L:p,dense:1.15,squash:f,tranh:o.map(([m,x])=>[m,x]),day:l,dinh:h});if(e==="lieu"){let g=new C,v=new C,f=new C,m=new C,x=new C,M=new C,_=5;for(let[E,w,y,S]of[[0,17,1.48,.96],[0,9,1.08,.62],[1,11,1.42,.92],[2,11,1.42,.92],[3,8,1.32,.95]]){let[[A,P,I],D]=o[E];for(let k=0;k<w;k++){let L=(k+s()*.65)/w*6.283,z=Math.cos(L),Y=Math.sin(L);if(g.set(z*.8,.5,Y*.8).normalize(),z*si.x+Y*si.z<-.55)continue;let G=S*(.84+.26*et(-z*.6+Y*.3+.4)+s()*.12),se=y*(.74+s()*.4),Z=(s()-.5)*.18,B=(s()-.5)*.11,V=P+(.04+s()*.2)*D,me=wn(V),q=(he,ae)=>{let Se=D*(.38+.76*Math.sin(he*1.32)+.08*he);return ae.set(A+z*Se+Z*he*he,V+.06*Math.sin(he*2.1)*(1-he)-se*(.16*he+.84*he*he),I+Y*Se*.96+B*he*he)},W=a.dinh,oe=a.a;for(let he=0;he<=_;he++){let ae=he/_,Se=(.012-.007*ae)*.5,Oe=me*(1-ae*.3)+ae*.24,Ae=(.74+.28*et(-z*.5+.35))*(1.04-ae*.14);q(ae,f),q(Math.min(1,ae+.08),m).sub(q(Math.max(0,ae-.08),x)),m.lengthSq()<1e-6&&m.set(0,-1,0),m.normalize(),x.crossVectors(m,si),x.lengthSq()<1e-6&&x.set(1,0,0),x.normalize(),M.set(si.x*.7+z*.3,.24+(1-ae)*.25,si.z*.7+Y*.3).normalize();let st=.31*Ae/u,ue=.36*Ae/d,ve=.17*Ae/c;for(let ce of[-1,1])oe.position.push(f.x+x.x*ce*Se,f.y+x.y*ce*Se,f.z+x.z*ce*Se),oe.normal.push(M.x,M.y,M.z,0),oe.mau.push(st,ue,ve,Oe/2),oe.aRipe.push(st,ue,ve),oe.aFruit.push(0,0,0,0),oe.aT.push(ae*se,9,ce*Se,9),oe.vien.push(0,0,0,0);if(he){let ce=W+(he-1)*2;a.ix[1].push(ce,ce+1,ce+3,ce,ce+3,ce+2),a.dem+=6}}let ge=Math.max(8,Math.round(se*8.1));for(let he=0;he<ge;he++){let ae=.11+.86*((he+he%2*.12)/Math.max(1,ge-1))**1.58,Se=he%2?1:-1,Oe=me*(1-ae*.3)+ae*.24,Ae=G*(1.06-ae*.22)*(.94+s()*.12);q(ae,f),q(Math.min(1,ae+.06),m).sub(q(Math.max(0,ae-.06),x)).normalize(),x.crossVectors(m,si).normalize(),v.copy(m).addScaledVector(x,Se*(.38-ae*.1)).normalize(),Vi(n,f,g,v,.225-ae*.068,.032-ae*.008,[Ae*.96,Ae*1.02,Ae*.8],rt.LEAF,Oe,.5)}}}}if(e==="bach"){let g=new C;for(let v=0;v<30;v++){let f=s()*6.283,m=1.62+s()*1.95,x=.62*(1-((m-1.62)/2.6)**1.6)*(.92+s()*.2),M=Math.cos(f),_=Math.sin(f),E=.7+.32*et(-M*.5+(m-1.6)*.3+.25)+s()*.1;g.set(M*.85,.5,_*.85).normalize(),!(g.dot(si)<-.3)&&Xr(n,new C(.04+M*x,m,_*x),g.clone(),.24+s()*.08,0,[E,E,E*.94],rt.LEAF,wn(m),s()<.5?0:1,{flat:.4,dir:new C(M*.75,-1,_*.75),dai:.34+s()*.16})}}for(let g of[a,n])for(let v=0;v<g.dinh;v++)g.a.mau[v*4]*=u,g.a.mau[v*4+1]*=d,g.a.mau[v*4+2]*=c;return[[a.geometry(),i],[n.geometry(),Wr()]]}function vx(e,t,i,r){let a=Sp[e].filter(([,w])=>e!=="soigia"||w>.45).map(([w,y])=>[w,y]),n={bach:[0,1.6,.02],duongcot:[0,.9,0],lieu:[.1,1.7,0],soigia:[0,1.4,0]}[e],s=r(t,i,a,[],n,{bach:.5,duongcot:.55,lieu:.8,soigia:1.15}[e]);if(e!=="lieu")return s;let o=s[0][0],l=o.attributes.position,h=o.index.array,u=Array.from({length:l.count},()=>[]),d=new Uint8Array(l.count),c=[];for(let w=0;w<h.length;w+=3){let y=h[w],S=h[w+1],A=h[w+2];u[y].push(S,A),u[S].push(y,A),u[A].push(y,S)}for(let w=0;w<l.count;w++)if(!d[w]){let y=[w];d[w]=1;for(let q=0;q<y.length;q++)for(let W of u[y[q]])d[W]||(d[W]=1,y.push(W));if(y.length<12)continue;let S=0,A=0,P=0;for(let q of y)S+=l.getX(q),A+=l.getY(q),P+=l.getZ(q);S/=y.length,A/=y.length,P/=y.length;let I=y[0],D=-1;for(let q of y){let W=(l.getX(q)-S)**2+(l.getY(q)-A)**2+(l.getZ(q)-P)**2;W>D&&(D=W,I=q)}let k=Math.sqrt(D)||1,L=(l.getX(I)-S)/k,z=(l.getY(I)-A)/k,Y=(l.getZ(I)-P)/k,G=9,se=-9;for(let q of y){let W=(l.getX(q)-S)*L+(l.getY(q)-A)*z+(l.getZ(q)-P)*Y;W<G&&(G=W),W>se&&(se=W)}let Z=[0,0,0,0],B=[0,0,0,0];for(let q of y){let W=(l.getX(q)-S)*L+(l.getY(q)-A)*z+(l.getZ(q)-P)*Y;W<G+.03&&(Z[0]+=l.getX(q),Z[1]+=l.getY(q),Z[2]+=l.getZ(q),Z[3]++),W>se-.03&&(B[0]+=l.getX(q),B[1]+=l.getY(q),B[2]+=l.getZ(q),B[3]++)}let V=[Z[0]/Z[3],Z[1]/Z[3],Z[2]/Z[3]],me=[B[0]/B[3],B[1]/B[3],B[2]/B[3]];V[1]>me[1]&&([V,me]=[me,V]),me[1]>1.98&&Math.hypot(me[0]-.1,me[2])>.4&&c.push([V,me,Math.atan2(me[2],me[0]-.1)])}c.sort((w,y)=>w[2]-y[2]);let p=new Be,g=pt(t+5),v=new C,f=new C,m=new C,x=new C,M=5,_=Math.min(35,c.length),E=p.a;for(let w=0;w<_;w++){let[y,S]=c[Math.floor((w+g()*.6)/_*c.length)%c.length],A=.5+g()*.48,P=y[0]+(S[0]-y[0])*A,I=y[1]+(S[1]-y[1])*A,D=y[2]+(S[2]-y[2])*A,k=P-.1+(S[0]-y[0])*.5,L=D+(S[2]-y[2])*.5,z=Math.hypot(k,L)||1;k/=z,L/=z;let Y=.85+g()*.65,G=.16+g()*.14,se=(g()-.5)*.2+(k>0?.06:-.06),Z=(g()-.5)*.13,B=et((I-.9)*.08,0,.2),V=g()<.5?[.34,.33,.17]:[.27,.28,.14],me=(W,oe)=>{let ge=G*Math.sin(W*1.3)+.09*W;return oe.set(P+k*ge+se*W*W,I+.03*Math.sin(W*2.2)*(1-W)-Y*(.18*W+.82*W*W),D+L*ge+Z*W*W)},q=p.dinh;for(let W=0;W<=M;W++){let oe=W/M,ge=(.012-.007*oe)*.5,he=B+oe*.14,ae=1.04-oe*.16;me(oe,v),me(Math.min(1,oe+.08),f).sub(me(Math.max(0,oe-.08),m)),f.lengthSq()<1e-6&&f.set(0,-1,0),f.normalize(),m.crossVectors(f,si),m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize(),x.set(si.x*.75+k*.25,.16+(1-oe)*.18,si.z*.75+L*.25).normalize();for(let Se of[-1,1])E.position.push(v.x+m.x*Se*ge,v.y+m.y*Se*ge,v.z+m.z*Se*ge),E.normal.push(x.x,x.y,x.z,0),E.mau.push(V[0]*ae,V[1]*ae,V[2]*ae,he/2),E.aRipe.push(V[0]*ae,V[1]*ae,V[2]*ae),E.aFruit.push(0,0,0,0),E.aT.push(oe*Y,9,Se*ge,9),E.vien.push(0,0,0,0);if(W){let Se=q+(W-1)*2;p.ix[1].push(Se,Se+1,Se+3,Se,Se+3,Se+2),p.dem+=6}}}return[...s,[p.geometry(),i]]}function Ep(e){let t={};return br.forEach((i,r)=>{let a=new Be;gx[i](a,pt(300+r)),t[`than_${i}`]=[[a.geometry(),e]],t[`tan${i}`]=bp(i,320+r,e)}),t}var wp=(e,t)=>Object.fromEntries(br.map((i,r)=>[`tru${i}`,vx(i,340+r,e,t)])),Tp=e=>Object.fromEntries(br.map((t,i)=>[`thu${t}`,bp(t,320+i,e,!0)]));function Ap(e,t,i){let r=i(Math.floor((e+60)/6.5),Math.floor((t+60)/7.5)),a=i(e*1.7,t*2.3);return r<.24?a<.72?0:null:r<.36?a<.62?3:null:r<.47&&a<.6?1:null}var _x=new Set(["luong","da","duonggach","hoa","bon","ghe","rao","raotrang","bien","boncham","tuonglun","thungthu","chuongcu"]),ch=Object.fromEntries(Object.entries(zh).map(([e,t])=>[t.mon,e])),Ua=new He,Ws=new C,uh=new Dt,dh=new C,Rp=new C(0,1,0),ME=new He().makeScale(0,0,0),Yr=new Pi,Xs={lo:-.3,xebi:.75,bunhin:.12},Cp={da:.73,rao:.974,bi:.95,goc:.92,song:.974,cupnha:.75,bomnuoc:.95,uphan:1.05,tuhat:1.02,conghoa:.95,duhe:.92,caythong:.98,raotrang:.974,dagach:.73,que:.95,giachoi:.86,banan:1.02,xichdu:.96,leutrai:.98,leucuoi:1.05,sannhay:1,banhcuoi:1.15,dongho10:1,giaanh:.98,mayanh:.84,cotco:1.1,vong:.86,daiphun:.95,kinhthienvan:1.08,phuonghoang:1.2,cupvang:.95},yx={xebi:[-.3,.12],lo:[-.12,.1],ga:[-.05,-.15]},xx=["#f29ab4","#ffd35a","#c58be6","#ffffff","#ef6f7e"],Mx={da:160,rao:160,song:24,raotrang:60,dagach:80},Sx={nhacay:-.45,tiemweasley:-.3},Ip={choitra:[[-.56,1.32,1.19,1.1],[.05,.8,.5,.9]],thapcu:[[.17,.95,1,1]],nhacay:[[-.72,2.45,.3,1.3]],nhahagrid:[[-.46,.9,1.3,1.3],[.2,.7,1.1,.9]],tiemweasley:[[-1.55,1.4,.69,1],[.82,1.4,1.42,1],[-1,.8,.95,1.2],[.35,.8,1.35,1.2]]},Pp={coixay:[[],["coixay","coixay1"],["coixay","coixay2"],["coixay","coixay2","coixay3"]],guong:[[],["guong"],["guong","guong2"],["guong","guong2","guong3"]],nhakinh:[[],["nhakinh"],["nhakinh","nhakinh2"],["nhakinh","nhakinh2","nhakinh3"]],sanbong:[[],["sanbong"],["sanbong","sanbong2"],["sanbong","sanbong2","sanbong3"]]},Lp={minphale:[1.42,1.42,.95],kegiavi:[.68,.28,.85,.45],bando:[.56,.3,.7,.4],beca:[.66,.62,.92],choitra:[1.12,1.12,.95],thapcu:[.86,.86,1],nhacay:[.9,.86,.85,.7],nhahagrid:[1.42,1,1],tiemweasley:[1.28,.98,1],cotco:[.5,.45,.9],vong:[1.35,.32,.7,.4],daiphun:[.95,.92,.95],kinhthienvan:[.55,.5,.7,.4],phuonghoang:[.55,.5,.9],cupvang:[.66,.62,.95],kehat:[.85,.3,.9],bunhinhoa:[.42,.3,.8,.4],lofloo:[.85,.42,.9],giaanh:[.45,.35,.8],mayanh:[.3,.28,.75],leucuoi:[1.7,1.25,.95],sannhay:[1.35,1.3,.3,.3],banhcuoi:[.6,.55,.95],dongho10:[.4,.3,.95],raotrang:[.72,.04,.5,.3],thungthu:[.14,.14,.8,.4],chongchong:[.14,.14,.8,.4],boncham:[.26,.26,.85,.4],tuonglun:[.2,.2,.85,.35],giachoi:[.66,.14,.75,.35],banan:[.8,.5,.75,.4],xichdu:[.9,.35,.8,.4],leutrai:[1,.85,.95],que:[.42,.42,.85,.4],coixay:[1.15,1.1,1],nhakinh:[1.85,1.1,.95],sanbong:[2.2,.2,.3],bigiai:[.85,.8,.95],vac:[.95,.75,.85],dentroi:[.4,.4,.8],conghoa:[.95,.25,.75],duhe:[.8,.7,.8],thapbi:[.6,.5,.95],caythong:[.6,.55,1,.75],kebanh:[1,.25,.9],bomnuoc:[.45,.45,.8],khomco:[.85,.25,.8],uphan:[.5,.4,.9],tuhat:[.62,.22,.95],chuongcu:[.14,.14,.8,.6],bien:[.75,.08,.5,.3],lo:[.95,.95,.9],ga:[.95,.75,1],kho:[1.4,1,1],gieng:[.55,.55,.9],xebi:[.75,.45,.8],bunhin:[.1,.1,.8],cay:[.24,.24,.85,.95],rao:[.72,.04,.6,.3],den:[.1,.1,.8,.4],ghe:[.55,.2,.7,.3],bi:[.5,.2,.8,.3],tong:[.4,.25,.7,.35],bon:[.28,.28,.85,.35],goc:[.3,.3,.8,.4],coden:[.16,.16,.85,.35],quanco:[.4,.4,.9,.35],tunho:[.48,.2,.75,.3],bunhin2:[.16,.12,.8,.35],kinhlup:[.14,.14,.8,.35],dongho:[.38,.38,.85,.3],otrung:[.45,.45,.85,.3],odenmau:[.12,.12,.8,.35],cupnha:[1.12,.2,.85,.3],hoa:[.22,.22,.8,.45],da:[.3,.3,.25,.2],luong:[1.32,1.32,.9,.3]},or=[[[[0,1.98,.02],.8],[[.6,1.62,.22],.56],[[-.55,1.72,-.18],.55],[[-.14,2.52,.08],.47],[[.12,1.6,.52],.44],[[-.42,1.42,.32],.36]],[[[.06,1.9,0],.78],[[-.62,1.58,.2],.52],[[.58,1.8,-.14],.56],[[.2,2.44,.06],.48],[[-.2,1.52,.52],.42],[[.5,1.4,.34],.38]],[[[0,1.62,0],.72],[[.03,2.3,0],.6],[[-.04,2.92,.02],.41],[[.5,1.46,.24],.44],[[-.5,1.54,.06],.45],[[.02,1.32,.46],.4]]];or[2]=[[[-.14,1.7,.04],.74],[[.24,2.22,-.06],.6],[[.02,2.72,.02],.42],[[.56,1.62,.16],.46],[[-.62,1.96,.02],.42],[[-.1,1.4,.48],.4],[[.42,2.66,.1],.3]];or[3]=[[[0,1.92,-.04],.74],[[-.78,1.78,.06],.54],[[.8,1.86,-.02],.52],[[-.36,2.28,.04],.5],[[.4,2.36,0],.5],[[.2,1.56,.54],.44],[[-.44,1.5,.44],.38],[[1.12,1.62,.12],.34]];or[4]=[[[-.3,1.72,.06],.6],[[.34,1.6,.04],.56],[[-.42,2.34,0],.5],[[-.36,2.84,.04],.34],[[.44,2.14,0],.46],[[.48,2.56,.04],.3],[[.04,1.38,.46],.4]];var bx=e=>e%3<2?e%3:2+Math.floor(e/3)%3,Dp=[[[.02,3.98,-1.28],.74],[[-.72,3.7,-1.2],.56],[[.78,3.72,-1.2],.56],[[-1.32,3.1,-.98],.6],[[1.32,3.14,-1.02],.6],[[-1.66,2.42,-.82],.42],[[1.66,2.46,-.86],.42],[[.04,3.22,-1.42],.66],[[-.68,3.04,-1.34],.55],[[.72,3.08,-1.36],.55]],Np=(e,t)=>Math.max(0,...e.map(([[i,r,a],n])=>{let s=[-i,1.75-r,-a],o=t[0]*s[0]+t[1]*s[1]/.774+t[2]*s[2],l=t[0]**2+t[1]**2/.774+t[2]**2,h=o*o-l*(s[0]**2+s[1]**2/.774+s[2]**2-n*n);return h<0?0:(-o+Math.sqrt(h))/l}));function Oa(e,t,i,r=or[{21:0,47:1}[t]??2],a=.95,n=t===33?3.25:2.95){let s=new Be,o=new Be,l=pt(t),h={sway:u=>et((u-.8)*.13,0,.3),L:.24,W:.085,dense:1.3,core:.5,mix:e===rt.BLOOM?.13:0};for(let[u,d]of r)Ni(s,o,l,u,d,e,{...h,tranh:r,day:a,dinh:n});return[[s.geometry(),i],[o.geometry(),Wr()]]}function Up(e,t,i,r){for(let[a]of e){let n=a.attributes.aMau;for(let s=0;s<n.count;s++)n.setXYZ(s,Math.min(1,n.getX(s)*t),Math.min(1,n.getY(s)*i),Math.min(1,n.getZ(s)*r))}return e}function Op(e,t,i,r=.5,a=.4){let n=new Be,s=new Be;return Ni(n,s,pt(t),[0,r*a*1.24,0],a,rt.LEAF,{L:.16,W:.06,dense:1.8,hoa:e}),[[n.geometry(),i],[s.geometry(),Wr()]]}function Tn(e,t=18){let i=[],r=[];for(let[n,s]of e)for(let o=0;o<t;o++){let l=o/t*Math.PI*2;i.push(Math.cos(l)*n,s,Math.sin(l)*n)}for(let n=0;n<e.length-1;n++)for(let s=0;s<t;s++){let o=(s+1)%t,l=n*t+s,h=n*t+o,u=l+t,d=h+t;r.push(l,u,h,h,u,d)}let a=new $e;return a.setAttribute("position",new De(i,3)),a.setIndex(r),a.computeVertexNormals(),a}function Ex(e){let t=new Be,i=new xe,r=new xe;t.add(Tn([[.006,.004],[.192,.004],[.204,.032],[.22,.12],[.242,.22],[.26,.305]],18),"#c8683a",{ao:.28,cf:(n,s,o)=>i.set("#a84a24").lerp(r.set("#d5723e"),et(s/.3+Math.sin(n*9+o*7)*.06,0,1))}),t.cyl(.251,.245,.024,18,"#b5552b",{p:[0,.232,0],ao:.12,ink:!1}),t.add(Tn([[.258,.302],[.312,.318],[.32,.35],[.308,.365],[.264,.365],[.252,.332]],18),"#df824e",{ao:.14}),t.add(Tn([[.255,.334],[.185,.348],[.095,.356],[.005,.359]],16),"#5b381f",{ao:.1,ink:!1,cf:(n,s,o)=>i.set("#4e2f19").lerp(r.set("#714628"),et(.5+(n-o)*1.4,0,1))});for(let[n,s,o]of[[-.11,.09,.022],[.12,.07,.019],[.03,-.12,.021]])t.ball(o,"#7a4d2c",{d:0,p:[n,.35,s],s:[1.2,.55,1],ao:.3,ink:!1});let a=t.geometry();return[[a,e],...a.muc?[[a.muc,ar()]]:[]]}var wx={lua:[.42,.33,0,0,4,.07],dau:[.8,.33,0,0,3,.06],bi:[.9,.34,-.015,-.015],man:[.47,.315,0,0],ken:[.69,.33,.02,-.02],nhay:[1.16,.34,0,0],dautay:[1.22,.34,0,0],sam:[1.1,.36,0,.04]};function Tx(e,t,i){let r=new $e,a=e.attributes.position.count,n={position:i,normal:0,aFruit:i};for(let[l,h]of Object.entries(e.attributes)){let u=h.itemSize,d=new h.array.constructor(h.array.length*t),c=new Ke(d,u,h.normalized);for(let p=0;p<t;p++){if(d.set(h.array,p*h.array.length),!(l in n))continue;let g=p/t*Math.PI*2+.4,v=Math.cos(g),f=Math.sin(g),m=n[l];for(let x=0;x<a;x++){let M=p*a+x,_=h.getX(x),E=h.getZ(x);l==="aFruit"&&!h.getW(x)||(c.setX(M,_*v+E*f+m*v),c.setZ(M,E*v-_*f-m*f))}}r.setAttribute(l,c)}let s=e.index.array,o=new Uint32Array(s.length*t);for(let l=0;l<t;l++)for(let h=0;h<s.length;h++)o[l*s.length+h]=s[h]+l*a;return r.setIndex(new Ke(o,1)),r}function Ax(e,t){let[i]=Pr[e],[r,a,n,s,o=1,l=0]=wx[i],h=Vs[i]();o>1&&(h=Tx(h,o,l/r));let u=h.attributes.position,d=h.attributes.aFruit,c=u.count;for(let x=0;x<c;x++){let M=u.getX(x)*r+n,_=u.getY(x)*r+a,E=u.getZ(x)*r+s;if(_<.34){_=Math.max(.05,_);let w=Math.hypot(M,E),y=.16+_*.22;w>y&&(M*=y/w,E*=y/w)}u.setXYZ(x,M,_,E),d.getW(x)>0&&d.setXYZ(x,d.getX(x)*r+n,d.getY(x)*r+a,d.getZ(x)*r+s)}let p=new Float32Array(c*2),g=new Float32Array(c*4),[v,f,m]=pp(e)??[1,1,1];for(let x=0;x<c;x++)p[x*2]=1,p[x*2+1]=.1,g[x*4]=v,g[x*4+1]=f,g[x*4+2]=m,g[x*4+3]=0;return h.setAttribute("aGrow",new De(p,2)),h.setAttribute("aTint",new De(g,4)),h.computeBoundingSphere(),[[h,t]]}function Rx(e){let t=e.attributes.position,i=e.index.array,r=new Map,a=new Int32Array(t.count),n=[],s=(c,p,g)=>`${Math.round(c*1024)},${Math.round(p*1024)},${Math.round(g*1024)}`;for(let c=0;c<t.count;c++){let p=t.getX(c),g=t.getY(c),v=t.getZ(c),f=s(p,g,v),m=r.get(f);m===void 0&&(r.set(f,m=n.length),n.push([p,g,v,f])),a[c]=m}let o=Array.from({length:n.length},()=>[]);for(let c=0;c<i.length;c+=3){let p=a[i[c]],g=a[i[c+1]],v=a[i[c+2]];o[p].push(g,v),o[g].push(p,v),o[v].push(p,g)}let l=new Uint8Array(n.length),h=new Uint8Array(n.length),u=new Set;for(let c=0;c<n.length;c++){if(l[c]||!o[c].length)continue;let p=[c],g=[];l[c]=1;let v=1e9,f=-1e9,m=1e9,x=-1e9,M=1e9,_=-1e9;for(;p.length;){let E=p.pop(),[w,y,S]=n[E];g.push(E),v=Math.min(v,w),f=Math.max(f,w),m=Math.min(m,y),x=Math.max(x,y),M=Math.min(M,S),_=Math.max(_,S);for(let A of o[E])l[A]||(l[A]=1,p.push(A))}if(x<1.36&&_>-.17&&(v>-.78&&f<.78&&_<.3||f-v>1.5||M<-.15&&_>.24&&x-m<.12))for(let E of g)h[E]=1,u.add(n[E][3])}let d=[];for(let c=0;c<i.length;c+=3)h[a[i[c]]]||d.push(i[c],i[c+1],i[c+2]);if(e.setIndex(new Ke(new i.constructor(d),1)),e.vien){let{position:c,aB:p,aN1:g,aN2:v}=e.vien.attributes,f=c.count/4,m=[];for(let y=0;y<f;y++){let S=y*4;!u.has(s(c.getX(S),c.getY(S),c.getZ(S)))&&!u.has(s(c.getX(S+2),c.getY(S+2),c.getZ(S+2)))&&m.push(y)}let x=new Float32Array(m.length*12),M=new Float32Array(m.length*12),_=new Int8Array(m.length*16),E=new Int8Array(m.length*16),w=new(m.length*4>65535?Uint32Array:Uint16Array)(m.length*6);m.forEach((y,S)=>{x.set(c.array.subarray(y*12,y*12+12),S*12),M.set(p.array.subarray(y*12,y*12+12),S*12),_.set(g.array.subarray(y*16,y*16+16),S*16),E.set(v.array.subarray(y*16,y*16+16),S*16),w.set([0,1,2,2,1,3].map(A=>S*4+A),S*6)}),e.vien.setAttribute("position",new Ke(x,3)),e.vien.setAttribute("aB",new Ke(M,3)),e.vien.setAttribute("aN1",new Ke(_,4,!0)),e.vien.setAttribute("aN2",new Ke(E,4,!0)),e.vien.setIndex(new Ke(w,1))}}var Fp=[[.08,.52,.22],[.36,.45,.16],[.64,.38,.1],[.92,.32,.05]];function Cx(e){let t=new Be;Fp.forEach(([r,a],n)=>{t.box(1.68,.046,a,n%2?"#a96e35":"#b77b40",{p:[0,r,-.18+a/2],ao:.2}),t.box(1.68,.058,.028,"#875327",{p:[0,r-.008,-.18+a],ao:.18});for(let s of[-1,1])t.box(.065,.052,.44,"#7d4c24",{p:[s*.82,r-.03,.04],ao:.25})});let i=t.geometry();return[[i,e],...i.muc?[[i.muc,ar()]]:[]]}function Ix(e,t){let i=new Be,r=Tn([[.004,0],[.074,0],[.088,.02],[.09,.118],[.066,.148],[.058,.164]],14),a=Tn([[.0915,.056],[.0915,.078]],14),n=["#d9604a","#e8b04a","#6f9a4a","#c98a5a"];e.forEach((o,l)=>{let h=l>>2,u=l%4,[d,,c]=Fp[h],p=-.54+u*.36,g=d+.023,v=c+((u+h)%2?.014:-.012),f=Pr[o][3];i.at(p,g,v,(l*1.7%1-.5)*.4,()=>{i.add(r,f,{ao:.22}),i.add(a,"#f7ecd0",{ao:.05,ink:!1}),i.cyl(.066,.066,.014,12,"#7a4c24",{p:[0,.156,0],ao:.1,ink:!1}),i.ball(.08,n[(l+h)%4],{d:1,sm:!0,p:[0,.172,0],s:[1,.44,1],ao:.18})},.96)});let s=i.geometry();return[[s,t],...s.muc?[[s.muc,ar()]]:[]]}function ph(e,t,i,r=[],a=[0,1.02,0],n=1){let s=new Be,o=pt(e),l=new C,h=new C,u=new Dt,d=new zt,c=new C(0,1,0),p=_=>et((_-.9)*.08,0,.2),g=(_,E,w,y,S,A=5)=>{l.set(..._),h.set(...E);let P=h.clone().sub(l),I=P.length();I<.03||(d.setFromQuaternion(u.setFromUnitVectors(c,P.divideScalar(I))),s.cyl(y,w,I*1.04,A,S,{p:l.add(h).multiplyScalar(.5).toArray(),r:[d.x,d.y,d.z],sway:p,ao:.1,ink:w>.03}))},v=(_,E,w,y)=>_.map((S,A)=>S+(E[A]-S)*w+(o()-.5)*y),f=["#6f4e38","#7a5840","#64452f"],m=()=>f[Math.floor(o()*3)],x=i.map(([_,E])=>({p:_,R:E})),M=(_,E,w,y)=>{let S=v(_,E,.5,.1);if(S[1]+=.04,g(_,S,w,w*.74,m()),g(S,E,w*.74,w*.4,m()),y>0)for(let A=0;A<2;A++){let P=A?S:v(S,E,.55,0),I=[E[0]-_[0],E[1]-_[1],E[2]-_[2]],D=Math.hypot(...I)*(.42+o()*.2),k=.9*(A?1:-1)+(o()-.5)*.5,L=I[0]*Math.cos(k)-I[2]*Math.sin(k),z=I[0]*Math.sin(k)+I[2]*Math.cos(k),Y=Math.hypot(L,I[1],z)||1;M(P,[P[0]+L/Y*D,P[1]+Math.abs(I[1])/Y*D*.8+D*.45,P[2]+z/Y*D],w*.42,y-1)}};for(let{p:_,R:E}of x){let w=[_[0]*.75,_[1]-E*.2,_[2]*.75],y=v(a,w,.5,.12);g(a,y,.1*n,.075*n,m(),6),g(y,w,.075*n,.05*n,m(),6);for(let S=0;S<5;S++){let A=S*1.257+o()*.8,P=.15+o()*.75,I=Math.sqrt(1-P*P);M(S%2?w:v(y,w,.6,0),[_[0]+Math.cos(A)*I*E*.92,_[1]+P*E*.86,_[2]+Math.sin(A)*I*E*.92],.036*n,1)}}for(let _ of r){let E=x.reduce((w,y)=>Math.hypot(...y.p.map((S,A)=>S-_[A]))<Math.hypot(...w.p.map((S,A)=>S-_[A]))?y:w);g(v(E.p,_,.25,.05),[_[0],_[1]+.06,_[2]],.02,.011,m(),4)}return[[s.geometry(),t]]}var qs=class{constructor(t,i,r,a){this.scene=t,this.anh={},this.moi=r,this.nav=new Fh,this.im={},this.parts={},this.khac=[],this.art=i,this.nhaMua={},this.base=a;for(let[l,h]of Object.entries(i))h.isMesh&&(this.parts[l]=[[h.geometry,h.material]]);this.tan=[Oa(rt.BLOOM,21,a),Oa(rt.BLOOM,47,a),Oa(rt.LEAF,33,a),Up(Oa(rt.LEAF,34,a,or[3],.95,2.8),1.14,1.03,.78),Up(Oa(rt.LEAF,35,a,or[4],.95,3.05),.8,.93,1.02)];let n=[],s=new Be,o=pt(8);for(let l=0,h=0;l<26&&h<900;h++){let u=o()*6.3,d=o()*1.15-.4,c=Math.sqrt(1-d*d),p=[Math.cos(u)*c,d,Math.sin(u)*c],[g,v]=[Np(or[0],p),Np(or[1],p)];if(Math.abs(g-v)>.07||Math.min(g,v)<.4)continue;let f=(g+v)/2+.035;s.qua(.08,o()<.78?"#d8402c":"#e8a03a",{p:[p[0]*f,1.75+p[1]*f,p[2]*f],ink:!1}),n.push([p[0]*f,1.75+p[1]*f,p[2]*f]),l++}this.tan.forEach((l,h)=>{this.parts[`tan${h}`]=l}),this.dungTru=()=>{this.dungTru=null,or.forEach((l,h)=>{this.tan[h]&&(this.parts[`tru${h}`]=ph(140+h,a,l,h<2?n:[]))}),Object.assign(this.parts,wp(a,ph))},this.parts.tao=[[s.geometry(),a]],Object.assign(this.parts,Ep(a)),xx.forEach((l,h)=>{this.parts[`hoa${h}`]=Op(l,60+h,a),this.parts[`bonla${h}`]=Op(l,80+h,a,1.15,.33)}),this.quang=new Li(new rr(1,1),new vi({transparent:!0,depthWrite:!1,blending:Ma,uniforms:{uNight:Et.uNight},vertexShader:"varying vec2 vUv; void main() { vUv = uv - .5; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz); gl_Position = projectionMatrix * (c + vec4(position.xy * s, .5, 0.)); }",fragmentShader:"varying vec2 vUv; uniform float uNight; void main() { float d = 1. - min(1., length(vUv)*2.); gl_FragColor = vec4(vec3(1., .66, .26)*d*d*uNight*.85, 1.); }"}),24),this.quang.frustumCulled=!1,this.quang.renderOrder=3,t.add(this.quang),this.ghostMat={},this.site=new Uint8Array(256*256*4),this.tex=new _i(this.site,256,256,Bt),this.tex.magFilter=this.tex.minFilter=Rt,Et.uSite.value=this.tex}them(t){for(let[i,r]of Object.entries(t))if(r.isMesh){let a=r.material;Xh.includes(i)&&(this.nhaMua[i]={goc:a=Da(t.anh),sang:t.sang?.[i]}),i==="kehat"&&(Rx(r.geometry),this.parts.kehat_ngan??=Cx(this.base),this.keHatKy=null),this.parts[i]=[[r.geometry,a]],this.anh[i]=t.anh,i==="nhacay"&&(this.parts.tansoi??=Oa(rt.LEAF,91,this.base,Dp,1.7,4.4),this.parts.trusoi??=ph(151,this.base,Dp,[],[0,1.5,-.5],1.5))}}damBaoChau(t){let i=t.slice(5);Object.hasOwn(Pr,i)&&(this.parts.chau_gom??=Ex(this.base),this.parts[t]||(this.cropMat??=Object.assign(Ft({crop:!0}),{crop:!0}),this.parts[t]=Ax(i,this.cropMat)))}mesh(t,i){let r=this.im[t];if(r&&r.cap>=i)return r;r?.list.forEach(s=>{this.scene.remove(s),s.dispose()});let a=Math.max(4,Mx[t]??0,Math.ceil(i*1.5)),n=this.parts[t].map(([s,o],l)=>{let h=o===ar(),u=new Li(s,o,a);return u.castShadow=!h&&!(l===1&&/^(tan|thu(?!ng)|hoa|bonla)/.test(t))&&t!=="tao"&&t!=="da",u.receiveShadow=!h,u.frustumCulled=!1,this.scene.add(h?u:Hs(u)),u});return this.im[t]={cap:a,list:n}}bits(t,i,r,a,n=0,s=1){let o=Je(i,r),l=(Xs[t]??0)-a*Math.PI/2,[h,u]=yx[t]??[0,0];if(t==="cay"&&n>=1e3){let c=br[(n-1e3)%br.length];return[[`than_${c}`,i,o,r,0,s],[`${this.tro?"tru":this.thu?"thu":"tan"}${c}`,i,o,r,0,s]]}if(t==="cay")return[["cay",i,o,r,n*1.7,s],[`${this.tro?"tru":"tan"}${bx(n)}`,i,o-.02,r,0,s],["tao",i,o,r,0,n%3===2?0:s]];if(t==="hoa")return[[`hoa${n%5}`,i,o,r,0,s]];if(t==="bon")return[["bon",i,o,r,0,.9],[`bonla${n%5}`,i,o,r,0,.9]];if(t.startsWith("chau_"))return this.damBaoChau(t),[["chau_gom",i,o,r,l,1],[t,i,o,r,l+n%7*.45,1]];if(t==="kehat")return[["kehat",i,o,r,l,1],["kehat_ngan",i,o,r,l,1],...this.parts.kehat_lo?[["kehat_lo",i,o,r,l,1]]:[]];if(t==="nhacay")return[[t,i,o,r,l,1],["nhacayt",i,o,r,0,1],[this.tro?"trusoi":"tansoi",i,o,r,0,1]];if(Pp[t])return Pp[t][this.mauBac??Ha(this.day,t)].map(c=>[c,i,o,r,0,1]);let d=ch[t]?to(this.day,ch[t]):1;return ch[t]?[t,`${t}2`,`${t}3`].slice(0,Math.max(1,d)).filter(c=>this.parts[c]).map(c=>[c,i,o,r,l,Cp[t]??1]):[[t,i+h,o,r+u,l,Cp[t]??1]]}laThu(t){let i=Gh(t);return i===2||i===3&&!this.tro}apply(t,i){if(this.thu=this.laThu(t),this.thu&&!this.parts.thubach&&Object.assign(this.parts,Tp(this.base)),this.tro?this.dungTru?.():this.thu&&setTimeout(()=>this.dungTru?.(),6e3),this.parts.kehat){let h=(Array.isArray(t.lai?.co)?t.lai.co:[]).filter(d=>Object.hasOwn(Pr,d)).slice(0,16),u=h.join(",");u!==this.keHatKy&&(this.keHatKy=u,this.im.kehat_lo?.list.forEach(d=>{this.scene.remove(d),d.dispose()}),delete this.im.kehat_lo,this.parts.kehat_lo?.forEach(([d])=>d.dispose()),this.parts.kehat_lo=h.length?Ix(h,this.base):null)}let r={},a=h=>{this.parts[h[0]]&&(r[h[0]]??=[]).push(h)},n=[],s=this.nenBong.filter(h=>!h.an&&(!h.khu||!t.khu?.includes(h.khu)));this.day=t;let o=(h,u,d,c)=>{let p=Lp[d]??(d.startsWith("chau_")?Lp.bon:null);p&&s.push([h,u,c%2?p[1]:p[0],c%2?p[0]:p[1],Xs[d]??Sx[d]??0,p[2],p[3]??.55])};for(let h of io(t)){let u=ro(t,h),d=ao(t,h),[c,p]=Jr(ur[u],d);if(!(i&&i.luong===h.luong&&i.do===h.do)){if(o(c,p,u,d.r??0),u==="ga"||u==="kho"){let g=this.moi[u];g.visible=!0,g.position.set(c,Je(c,p),p),g.rotation.y=Xs[u]??0}else if(u==="chuong"){this.chuong(c,p).forEach(a);for(let[g,v,f,m]of[[c,p-1.46,2.19,.03],[c,p+1.46,2.19,.03],[c-2.19,p,.03,1.46],[c+2.19,p,.03,1.46]])s.push([g,v,f,m,0,.6,.3])}else if(u==="chuongcuu"){this.baiCuu(c,p).forEach(a);for(let[g,v,f,m]of[[c,p+1.82,2.19,.03],[c-2.19,p+.36,.03,1.46],[c+2.19,p+.36,.03,1.46]])s.push([g,v,f,m,0,.6,.3]);s.push([c,p-1.05,1.15,.6,0,.95,.5])}else u!=="luong"&&this.bits(u,c,p,d.r,Math.abs(d.i*7+d.j*3)).forEach(a);if(u==="den"){let g=-(d.r*Math.PI)/2;n.push([c+Math.cos(g)*.399,.979+Je(c,p),p-Math.sin(g)*.399,1,c,p])}if(u==="ghe"){let g=-(d.r*Math.PI)/2,v=Math.cos(g),f=Math.sin(g);n.push([c+1.058*v-.334*f,.841+Je(c,p),p-1.058*f-.334*v,.6,c+.72*v-.3*f,p-.72*f-.3*v])}if(u==="bi"&&n.push([c,.3+Je(c,p),p+.25,.45]),u==="lo"&&n.push([c-.52,.85+Je(c,p),p+.43,.6,c-.6,p+.7]),Ip[u]){let g=-(d.r*Math.PI)/2,v=Math.cos(g),f=Math.sin(g);for(let[m,x,M,_]of Ip[u])n.push([c+m*v+M*f,x+Je(c,p),p-m*f+M*v,_])}if(u==="lofloo"&&n.push([c-.5,1.3+Je(c,p),p+.3,.9]),u==="phuonghoang"&&n.push([c,1.35+Je(c,p),p+.35,1.5]),u==="minphale"){let g=-(d.r*Math.PI)/2,v=Math.cos(g),f=Math.sin(g),m=Je(c,p);n.push([c,2.76+m,p,2.6],[c-.98*v+.35*f,1.08+m,p+.98*f+.35*v,1.45],[c+.98*v+.35*f,1.08+m,p-.98*f+.35*v,1.45],[c+.96*f,.78+m,p+.96*v,1.45])}if(u==="leucuoi"&&n.push([c,.95+Je(c,p),p+.4,1.9]),u==="sannhay")for(let[g,v]of[[-.95,-.95],[.95,-.95],[.95,.95],[-.95,.95]])n.push([c+g,1.15+Je(c,p),p+v,.8]);if(u==="leutrai"&&n.push([c,.75+Je(c,p),p+.5,1.2]),u==="nhakinh"&&Ha(t,u)>1&&n.push([c+.3,.9+Je(c,p),p+.4,2.1]),u==="coixay"&&Ha(t,u)>1&&n.push([c,1.1+Je(c,p),p+1.4,1.1]),u==="vac"&&n.push([c-.12,.95+Je(c,p),p+.1,1]),u==="dentroi"&&n.push([c,1.45+Je(c,p),p+.1,1.5]),u==="thapbi"&&n.push([c,.6+Je(c,p),p+.4,1.1]),u==="caythong"&&n.push([c,1+Je(c,p),p+.2,1.5]),u==="kebanh"&&to(t,"lo")>2&&n.push([c+.66,1+Je(c,p),p+.42,.7]),u==="coden"&&n.push([c,1.84+Je(c,p),p,1.15]),u==="odenmau"){let g=-(d.r*Math.PI)/2;n.push([c+Math.cos(g)*.44,1.3+Je(c,p),p-Math.sin(g)*.44,1,c,p])}}}for(let[h,u,d,c,p]of this.cayXa)p&&t.khu?.includes(p)||this.bits("cay",h,u,0,c,d).forEach(a);a(["cau",-1,0,fh,.06,1]),n.push(...this.denCau??=(()=>{let h=this.art.cau?.geometry?.attributes?.position,u=Math.cos(.06),d=Math.sin(.06),c=[];if(h)for(let[p,g]of[[-1,1],[1,1],[1,-1]]){let v=9,f=-9,m=9,x=-9,M=9,_=-9,E=0;for(let w=0;w<h.count;w++){let y=h.getX(w),S=h.getY(w),A=h.getZ(w);S>.95&&S<1.25&&y*p>.2&&A*g>.5&&(v=Math.min(v,y),f=Math.max(f,y),m=Math.min(m,S),x=Math.max(x,S),M=Math.min(M,A),_=Math.max(_,A),E++)}E&&c.push([-1+(v+f)/2*u+(M+_)/2*d,(m+x)/2,fh-(v+f)/2*d+(M+_)/2*u,.78])}return c.length?c:[[-2,1.2,fh+1.5,.9]]})());for(let[h,u]of Object.entries(this.im))r[h]||u.list.forEach(d=>{d.count=0,d.visible=!1});for(let[h,u]of Object.entries(r)){let{list:d}=this.mesh(h,u.length);u.forEach((c,p)=>{Ua.compose(Ws.set(c[1],c[2],c[3]),uh.setFromAxisAngle(Rp,c[4]),dh.setScalar(c[5]));for(let g of d)g.setMatrixAt(p,Ua)});for(let c of d)c.count=u.length,c.visible=!0,c.instanceMatrix.needsUpdate=!0}let l=h=>(h[4]??h[0])**2+((h[5]??h[2])+2)**2;n.sort((h,u)=>u[3]-h[3]||l(h)-l(u)),n.forEach((h,u)=>{u<24&&this.quang.setMatrixAt(u,Ua.compose(Ws.set(h[0],h[1],h[2]),uh.identity(),dh.setScalar(1.7*h[3]+.3)))}),this.quang.count=Math.min(24,n.length),this.quang.instanceMatrix.needsUpdate=!0,Et.uDen.value.forEach((h,u)=>{let d=n[u];d?h.set(d[4]??d[0],d[5]??d[2],d[3]):h.set(0,0,0)}),Ha(t,"guong")>2&&n.push([$s.x-1.4,1.2,-4.2,.9]),this.den=n,this.map(t,s,i),this.taoL=r.tao??[],this.quaTao(t)}quaTao(t){let i=this.im.tao?.list[0];if(!i)return;let r=Bh(t,"tao")?t.do.filter(a=>a.k==="cay").map(a=>[...Jr(ur.cay,a),qh(t,a)]):[];this.taoL.forEach((a,n)=>{let s=r.find(([l,h])=>Math.hypot(l-a[1],h-a[3])<.06),o=s?s[2]?a[5]||1:0:this.tro?0:a[5];i.setMatrixAt(n,Ua.compose(Ws.set(a[1],a[2],a[3]),uh.setFromAxisAngle(Rp,a[4]),dh.setScalar(o)))}),i.instanceMatrix.needsUpdate=!0}trung(t){let i=null,r=1e9;for(let a of Object.keys(this.nhaMua)){let n=this.im[a]?.list[0];if(!n?.count||!n.visible)continue;let s=n.geometry;s.boundingBox||s.computeBoundingBox(),n.getMatrixAt(0,Ua),Yr.copy(s.boundingBox),Yr.min.x*=.82,Yr.max.x*=.82,Yr.min.z*=.82,Yr.max.z*=.82,Yr.applyMatrix4(Ua);let o=t.intersectBox(Yr,Ws);if(o){let l=o.distanceTo(t.origin);l<r&&(r=l,i=a)}}return i}chuong(t,i){let r=[];for(let n=-1;n<=1;n++)r.push(["song",t+n*1.46,0,i-1.46,Math.PI,.974],["song",t+n*1.46,0,i+1.46,0,.974]);for(let n of[-.5,.5])r.push(["song",t-1.5*1.46,0,i+n*1.46,-Math.PI/2,.974],["song",t+1.5*1.46,0,i+n*1.46,Math.PI/2,.974]);return r.push(["mang",t+1.15,0,i-1,0,1]),r}baiCuu(t,i){let r=[["leucuu",t,Je(t,i),i-1.12,0,1]],a=1.46,n=i+.365;for(let s=-1;s<=1;s++)s&&r.push(["song",t+s*a,0,n-a,Math.PI,.974]),r.push(["song",t+s*a,0,n+a,0,.974]);for(let s of[-.5,.5])r.push(["song",t-1.5*a,0,n+s*a,-Math.PI/2,.974],["song",t+1.5*a,0,n+s*a,Math.PI/2,.974]);return r.push(["mang",t+1.2,0,n+.95,0,1]),r}map(t,i,r){let n=this.site,s=[],o=[],l=[];for(let u=0;u<n.length;u+=4)n[u]=this.duong[u>>2],n[u+1]=0,n[u+2]=this.loiMoi?this.loiMoi[u>>2]:0,n[u+3]=0;for(let[u,d,c,p,g=0,v=1,f=.55]of i){let m=Math.cos(g),x=Math.sin(g),M=Math.hypot(c,p)+f,_=w=>Math.max(0,Math.floor(((w-M)/32+.5)*256)),E=w=>Math.min(255,Math.ceil(((w+M)/32+.5)*256));for(let w=_(d);w<=E(d);w++)for(let y=_(u);y<=E(u);y++){let S=((y+.5)/256-.5)*32,A=((w+.5)/256-.5)*32,P=Math.abs((S-u)*m-(A-d)*x)-c,I=Math.abs((S-u)*x+(A-d)*m)-p,D=Math.hypot(Math.max(P,0),Math.max(I,0));if(D<f){let k=(w*256+y)*4+1;n[k]=Math.max(n[k],255*v*(1-gt(-.1,f,D)))}}}for(let u of io(t)){if(r&&r.luong===u.luong&&r.do===u.do)continue;let d=ro(t,u),c=ao(t,u);for(let p of Hh(d,c))s.push([p,d]),d!=="da"&&o.push(p);d==="hangsoc"?l.push(...Qs(ur[d],c),...kh(c)):d==="xebay"&&l.push(...Qs(ur[d],c))}let h=(u,d,c,p)=>{let g=v=>Math.round((v/32+.5)*256);for(let v=g(Ks+d*za);v<g(Ks+(d+1)*za);v++)for(let f=g(u*za);f<g((u+1)*za);f++)f>=0&&f<256&&v>=0&&v<256&&(n[(v*256+f)*4+c]=p)};for(let u=Uh;u<=Oh;u++)for(let d=Dh;d<=Nh;d++)Wh(t,d,u)||h(d,u,3,255);for(let[u,d]of l)h(u,d,3,255);for(let[[u,d],c]of s)h(u,d,3,255),["cay","den","rao","hoa","bunhin","ghe","chuong","coden","bunhin2","kinhlup","odenmau","bien","chuongcu","conghoa","raotrang","thungthu","chongchong","boncham","tuonglun","chuongcuu"].includes(c)||h(u,d,2,255);if(Vh(t))for(let[u,d]of $s.o)o.push([u,d]),h(u,d,2,255);this.nav.cao=new Set(s.filter(([,u])=>!_x.has(u)&&!u.startsWith("chau_")).map(([[u,d]])=>this.nav.ten(u,d))),this.nav.cay=t.do.filter(u=>u.k==="cay").map(u=>Jr(ur.cay,u)),this.tex.needsUpdate=!0,this.nav.ruong=new Set(s.filter(([,u])=>u==="luong").map(([[u,d]])=>this.nav.ten(u,d))),this.nav.set(o,t.khu)}ghost(t,i){if(this.nhacCa?.[t]){let s=this.nhacCa[t]();return this.scene.add(s),s}let r=new qt;r.k=t;let a=(s,o)=>{let l=new It(s,o);return l.castShadow=!0,r.add(l),l},n=s=>this.ghostMat[s.uuid]??=(()=>{let o=s.u.uSite?Ft({la:s.la,crop:s.crop}):Da(this.anh[t]??this.art.anh);if(s===this.moi.kho.material||s===this.moi.ga.material||this.nhaMua[t]&&s===this.parts[t][0][1]){let l=Da(this.nhaMua[t]?this.anh[t]:this.moi.anh);return l.u.uVung=s.u.uVung,rp(l,!1,!!s.defines?.VUNG)}return o})();if(t==="luong"){let s=a(i.soilGeo(1),Ft({soil:!0}));a(i.khungGeo,Ft()),s.material.u.uMul.value.set("#c2a283").multiplyScalar(1.5)}else if(t==="ga"||t==="kho")a(this.moi[t].geometry,n(this.moi[t].material)).rotation.y=Xs[t]??0;else for(let s of t==="chuong"?this.chuong(0,0):t==="chuongcuu"?this.baiCuu(0,0):this.bits(t,0,0,0,this.v??0))for(let[o,l]of this.parts[s[0]]??[])if(l!==ar()){let h=a(o,n(l));h.position.set(s[1],t==="chuong"?s[2]:s[2]-Je(0,0),s[3]),h.rotation.y=s[4],h.scale.setScalar(s[5])}if(t==="chongchong"&&this.parts.chongchongc)for(let[s,o]of this.parts.chongchongc)a(s,n(o)).position.set(0,1.36,.1);return r.tint=s=>r.traverse(o=>{if(o.isMesh&&!o.laVien){let l=o.material.u;t==="luong"?l.uMul.value.set(s?"#c2a283":"#d0483a").multiplyScalar(1.5):s?l.uMul.value.setRGB(1.06,1.12,1.02):l.uMul.value.setRGB(1.35,.5,.42)}}),this.scene.add(r),r}},fh=-6.5+Math.sin(-.32)*.75-.1;var di={oven:new C(-3.15,0,-2.75),cow:new C(2.5,0,-2.9),nha:new C(.7,0,-11.5),molly:new C(.28,0,-8.3),vac:new C(-3,0,-.6),kho:new C(-7.2,0,-12.4),xe:new C(-5.9,0,-10.2),arthur:new C(-4.35,0,-9.7),ga:new C(-7.6,0,-1.3),tiec:new C(3.75,0,-8.55),cu:new C(-2.75,1.17,-9.17)},lr=Object.fromEntries(Object.entries(di).map(([e,t])=>[e,t.clone()])),Px={nha:["nha","molly","tiec","cu"],xe:["xe","arthur"]},Fa={nha:[0,0],xe:[0,0]},Er={x0:0,x1:4.38,z0:-4.09,z1:-1.17},mh=[],Bp=[[-.95,-8.35],[-4.35,-9.7],[1.5,-8.25],[.5,-7.75],[2.35,-7.1],[5.15,-7],[6.35,-8.35],[3.6,-7]],Xi=[[-.2,9.5],[0,.2],[-.6,-1.4],[-1.05,-4.9],[-1,-6.6],[-.75,-8.3],[-.25,-9.6]],wr=[[-.75,-8.3],[-2.4,-8.35],[-4.6,-9.9]],_h=[[-.6,-1.4],[-4.2,-1.4],[-6.6,.3]],Lx=[Xi.slice(1,6),_h],Wp=Lx,Dx=[Xi.slice(5)],hr={loi:[Xi.slice(1),_h,wr],moi:[]};function Nx(e,t){let i=di.nha.x-2.95,r=di.nha.x+4.5,a=di.nha.z-2.9,n=di.nha.z+1.6,s=([l,h],[u,d])=>{for(let c=1;c<40;c++){let p=c/40,g=l+(u-l)*p,v=h+(d-h)*p;if(g>i&&g<r&&v>a&&v<n)return!0}return!1};if(!s(e,t))return[e,t];let o=[];for(let[l,h]of[[i-.45,1],[r+.45,1]])for(let u of[[[l,n+.4]],[[l,a-.4]],[[l,n+.4],[l,a-.4]],[[l,a-.4],[l,n+.4]]]){let d=[e,...u,t];d.slice(1).some((c,p)=>s(d[p],c))||o.push([d.slice(1).reduce((c,p,g)=>c+Math.hypot(p[0]-d[g][0],p[1]-d[g][1]),0)*h,d])}return o.sort((l,h)=>l[0]-h[0])[0]?.[1]??[e,t]}var Ux=e=>e.slice(1).reduce((t,i,r)=>t+Math.hypot(i[0]-e[r][0],i[1]-e[r][1]),0);function zp(e){let[t,i]=e.at(-1),r=i<ti(t),a=null,n=1e9;for(let o of Wp)for(let l=1;l<o.length;l++)for(let h=0;h<=8;h++){let u=o[l-1][0]+(o[l][0]-o[l-1][0])*h/8,d=o[l-1][1]+(o[l][1]-o[l-1][1])*h/8;if(Math.hypot(u-t,d-i)>=n||d<ti(u)!==r||Math.abs(d-ti(u))<1.45)continue;let p=Nx([t,i],[u,d]),g=Ux(p);g<n&&(n=g,a=p)}let s=[...e];if(a)for(let o=1;o<a.length;o++){let[l,h]=a[o-1],[u,d]=a[o],c=Math.hypot(u-l,d-h),p=Math.max(1,Math.round(c/.8));for(let g=1;g<=p;g++){let v=g/p,f=l+(u-l)*v,m=h+(d-h)*v+Math.sin(v*Math.PI)*Math.sin(v*9+t)*Math.min(.35,c*.05),x=ti(f),M=f,_=r?Math.min(m,x-1.5):Math.max(m,x+1.5),E=Zr(M,_);if(E<.9){let w=M-Ut.x,y=(_-Ut.z)*Ut.k,S=Math.hypot(w,y)||1;M+=w/S*(.9-E),_+=y/S*(.9-E)/Ut.k}s.push([M,_])}}return s}var vh=[];function Hp(){let[e,t]=Fa.nha,[i,r]=Fa.xe,a=[];(e||t)&&a.push(zp([[Xi[6][0]+e,Xi[6][1]+t],[Xi[5][0]+e,Xi[5][1]+t]])),(i||r)&&a.push(zp([[wr[2][0]+i,wr[2][1]+r],[wr[2][0]+i+.35,wr[2][1]+r+.75]])),hr.loi=[...Wp,...e||t?[]:Dx,...i||r?[]:[wr],...a],hr.loi.push(...vh),hr.moi=[...a,...vh]}function js(e,t,i=hr.loi){let r=99;for(let a of i)for(let n=1;n<a.length;n++){let[s,o]=a[n-1],[l,h]=a[n],u=et(((e-s)*(l-s)+(t-o)*(h-o))/((l-s)**2+(h-o)**2));r=Math.min(r,Math.hypot(e-s-(l-s)*u,t-o-(h-o)*u))}return r}function gh(){let t=new Uint8Array(65536);for(let i=0;i<256;i++)for(let r=0;r<256;r++)t[i*256+r]=255*et(.5+(.56-js(((r+.5)/256-.5)*32,((i+.5)/256-.5)*32))*.75);return t}function kp(){if(!hr.moi.length)return null;let e=256,t=new Uint8Array(e*e),i=99,r=-99,a=99,n=-99;for(let o of hr.moi)for(let[l,h]of o)i=Math.min(i,l),r=Math.max(r,l),a=Math.min(a,h),n=Math.max(n,h);let s=o=>et(Math.floor((o/32+.5)*e),0,e-1);for(let o=s(a-1);o<=s(n+1);o++)for(let l=s(i-1);l<=s(r+1);l++)js(((l+.5)/e-.5)*32,((o+.5)/e-.5)*32,hr.moi)<.55&&(t[o*e+l]=255);return t}function Ox(e){let t=(c,p,g,v,f,m)=>{let x=[];for(let M=c;M<p-.01;M+=M>=g-.01&&M<v-.01?f:Math.min(m,Math.max(f,M<g?g-M:p-M)))x.push(M);return x.push(p),x},i=t(-42,42,-23,23,.56,1.45),r=t(-40,24,-10.2,1.5,.36,1.45),a=i.length*r.length,n=new Float32Array(a*3),s=[],o=i.length,l=(c,p)=>{let g=(ti(c)+6.5)*(1-gt(1.45,13.5,Math.abs(p+6.5)));return p+g*gt(.2,3.8,Zr(c,p+g*.4))},h=(c,p)=>{let g=Je(c,p),v=Math.abs(p-ti(c)),f=Zr(c,p),m=-.75*(1-gt(.55,1.35,v)),x=f<.4?1:gt(1.02,1.45,v);return m+(g-m)*x-.03*(1-gt(.85,1.22,v))-.03*(1-gt(-.14,.18,f))};r.forEach((c,p)=>i.forEach((g,v)=>{let f=l(g,c);if(n.set([g,h(g,f),f],(p*o+v)*3),v&&p){let m=p*o+v;s.push(m-o-1,m-1,m-o,m-1,m,m-o)}}));let u=new $e;u.setAttribute("position",new Ke(n,3)),u.setIndex(s),u.computeVertexNormals();let d=new It(u,e);return d.receiveShadow=!0,d.renderOrder=1,d}function Fx(){let e=[],t=[],i=[],a=u=>{let d=u/140-.5,c=Math.abs(d)*2;return Math.sign(d)*(c<.8?c/.8*24:24+(c-.8)/.2*18)};for(let u=0;u<140;u++){let d=a(u),c=a(u+1),p=f=>[-1.15,0,1.15].map(m=>[f,-.3,ti(f)+m,Math.abs(m)/1.15]),g=p(d),v=p(c);for(let f=0;f<2;f++)for(let m of[g[f],g[f+1],v[f],v[f],g[f+1],v[f+1]])e.push(m[0],m[1],m[2]),i.push(0,1,0),t.push(m[3],m[3],m[3])}let n=60,s=Ut.r+.2,o=(u,d)=>[Ut.x+Math.cos(u/n*6.2832)*s*d,-.3,Ut.z+Math.sin(u/n*6.2832)*s*d/Ut.k,d>.9?1:.15];for(let u=0;u<n;u++)for(let d of[[o(u,0),o(u+1,.72),o(u,.72)],[o(u,.72),o(u+1,.72),o(u,1)],[o(u,1),o(u+1,.72),o(u+1,1)]])for(let c of d)e.push(c[0],c[1],c[2]),i.push(0,1,0),t.push(c[3],c[3],c[3]);let l=new $e;l.setAttribute("position",new De(e,3)),l.setAttribute("normal",new De(i,3)),l.setAttribute("color",new De(t,3));let h=new It(l,Ft({water:!0}));return h.receiveShadow=!0,h}var Ys=[];function Bx(e,t,i,r,a,n){let s=Je(i,r)-.05,o=(n()-.5)*.5,l=3.3+n()*.7,h=d=>et((d-1)*.05,0,.16),u=[[o*.9,l*.98,0,.5],[o*.7-.42,l*.84,.05,.44],[o*.7+.46,l*.76,0,.46],[o*.6-.3,l*.66,.12,.3]];Ys.push([i,r,.62*a,(l+.2)*a]),e.at(i,s,r,0,()=>{e.cyl(.1,.17,l*.42,9,"#7a5440",{p:[o*.1,l*.2,0],r:[0,0,-o*.1],sway:h,ao:.2}),e.cyl(.055,.1,l*.56,8,"#b56a42",{p:[o*.46,l*.66,0],r:[0,0,-o*.2],sway:h,ao:.1});for(let[d,c,p]of u.slice(1)){let g=[o*.5,c-.42,0],v=[d-g[0],c-g[1],p],f=Math.hypot(...v);e.cyl(.025,.045,f,6,"#a5613e",{p:[g[0]+v[0]/2,g[1]+v[1]/2,v[2]/2],r:[0,0,-Math.atan2(v[0],v[1])],sway:h,ao:.1,ink:!1})}},a);for(let[d,c,p,g]of u)Ni(e,t,n,[i+d*a,s+c*a,r+p*a],g*a,rt.PINE,{sway:v=>h((v-s)/a),L:.2*a,squash:.52,dense:1.3,day:s+l*.55*a,dinh:s+l*1.1*a,o:3})}function Gp(e,t,i,r,a,n,s){let o=r>-20&&Math.abs(i)<18,l=pt(Math.floor(ot(i*3.1,r*5.7)*1e6)+3);for(let E=o?90:60;E>0;E--)n();let h=s?Ap(i,r,ot):null;if(h!==null){let[E,w]=Mp[br[h]],y=a*.92;s.push([i,r,y,1e3+h]),Ys.push([i,r,E*y,w*y,!0]);return}if(ot(i*2.9,r*1.3)<.2){Bx(e,t,i,r,a,l);return}ot(i*5.3,r*4.1)<.24&&(a*=.5);let u=Je(i,r)-.05,d=new C,c=l(),p=(c<.36?.58:c<.72?.92:1.2)*(.94+l()*.12),g=(c<.36?3.7:c<.72?2.9:2.35)*(.93+l()*.14),v=(l()-.5)*.16,f=(l()-.5)*.14,m=(l()-.5)*.36,x=.84+l()*.28;Ys.push([i,r,p*a,(g+.35)*a]),e.at(i,u,r,l()*6,()=>{e.cyl(.08,.15,.8,7,"#6d4a34",{p:[0,.38,0],ink:o}),e.cone(p*.56,g*.96,o?12:8,"#a2a2a2",{tho:!0,p:[0,.5+g*.46,0],k:rt.PINE,ao:.25,ink:!1,sway:E=>et(E*.02,0,.12)})},a);let M=o?8:6,_=E=>.02+E*.09;for(let E=0;E<M;E++){let w=E/(M-1),y=p*(1-w*.86)*(.95+l()*.1),S=.62+g*.9*w*(1.02-w*.04),A=Math.max(o?5:4,Math.round((o?11:7)*(1-w*.62))),P=l()*.5,I=.8+.24*w;for(let D=0;D<A;D++){let k=1.34-((D+.5+(l()-.5)*.5)/A-.5)*4.1+P*.4,L=.95+w*1.7,z=y*(.96+l()*.26)+g*.1,Y=(.42+y*.4)*(.92+l()*.2),G=x*I*(.72+.34*gt(-.6,.9,-Math.cos(k)*.7+Math.sin(k)*.4)+(l()-.5)*.14);d.set(Math.cos(k)*.85,.5,Math.sin(k)*.85).normalize(),Xr(t,new C(i+(Math.cos(k)*y*.2+f*w)*a,u+(S+g*.13)*a,r+(Math.sin(k)*y*.2+v*w)*a),d.clone(),Y*a,0,[G*(.95-m),G,G*(.95+m)],rt.PINE,_(w),3,{flat:.22,dir:new C(Math.cos(k),-L,Math.sin(k)),dai:z*a*Math.sqrt(1+L*L)*.74})}}for(let E=0;E<3;E++){let w=1.34+(E-1)*1.1;d.set(Math.cos(w)*.8,.6,Math.sin(w)*.8).normalize();let y=x*(1.02+(E===0?.1:0));Xr(t,new C(i+f*a,u+(.62+g*1.06)*a,r+v*a),d.clone(),.2*a,0,[y*(.95-m),y,y*(.95+m)],rt.PINE,.11,3,{flat:.15,dir:new C(Math.cos(w)*.3,-1,Math.sin(w)*.3),dai:.5*a})}}var $t={x:-42,z:-40,w:84,d:64,N:512,M:390};function zx(){let e=document.createElement("canvas");e.width=$t.N,e.height=$t.M;let t=e.getContext("2d",{willReadFrequently:!0}),i=new Uint8Array($t.N*$t.M),r=new _i(i,$t.N,$t.M,pn);r.magFilter=r.minFilter=Rt,r.unpackAlignment=1,Et.uBongXa.value=r;let a=[9,9];return n=>{let s=-n.x/n.y,o=-n.z/n.y;if(Math.hypot(s-a[0],o-a[1])<.045)return;a=[s,o];let l=$t.N/$t.w,h=$t.M/$t.d;t.fillStyle="#000",t.fillRect(0,0,$t.N,$t.M),t.globalCompositeOperation="lighter",t.fillStyle="rgba(255,255,255,.27)";for(let[d,c,p,g]of Ys)for(let v=0;v<4;v++){let f=1.02-v*.17,m=(d-$t.x)*l,x=(c-$t.z)*h,M=Math.hypot(s,o)||1,_=Math.min(g,3.4/M),E=-o/M*p*f,w=s/M*p*f;t.beginPath(),t.moveTo(m+E*l,x+w*h),t.lineTo(m+s*_*f*l,x+o*_*f*h),t.lineTo(m-E*l,x-w*h),t.fill(),t.beginPath(),t.ellipse(m+.12*p*l,x+.12*p*h,p*f*1.34*l,p*f*1.12*h,0,0,6.3),t.fill()}t.globalCompositeOperation="source-over";let u=t.getImageData(0,0,$t.N,$t.M).data;for(let d=0;d<i.length;d++)i[d]=u[d*4];r.needsUpdate=!0}}function Hx(e,t,i,r,a,n,s,o={}){Ni(e,t,i,[r,Je(r,a)+n*.62,a],n,rt.LEAF,{L:.17,W:.062,dense:1.7,hoa:s,core:.42,...o})}function kx(e,t,i,r){for(let a=0;a<30;a++){let n=a/30*6.2832+(i()-.5)*.08,s=Ut.r+.2+i()*.06,o=Ut.x+Math.cos(n)*s,l=Ut.z+Math.sin(n)*s/Ut.k;Na(e,i,o,Je(o,l)+.06,l,.15+i()*.1,i()<.25)}for(let a=0;a<34;a++){let n=2.2+i()*3.6,s=Ut.x+Math.cos(n)*(Ut.r+.1+i()*.35),o=Ut.z+Math.sin(n)*(Ut.r+.1+i()*.35)/Ut.k,l=Je(s,o);if(qr(t,i,s,l,o,{h:.95,blades:7,w:.045,kind:rt.LEAF}),a%3===0){let h=.85+i()*.35;e.cyl(.016,.02,h,5,"#7f9a3c",{p:[s,l+h/2,o],sway:u=>(u-l)*.06}),e.cyl(.05,.05,.25,8,"#9a5a2c",{p:[s,l+h,o],sway:u=>(u-l)*.06})}}Cn.forEach(([a,n,s,o],l)=>{let h=Ut.x+a,u=Ut.z+n,d=r;if(d.cyl(s,s*.96,.03,16,"#7fbf45",{p:[h,-.27,u]}),d.cyl(s*.62,s*.62,.032,14,"#94d056",{p:[h,-.268,u],ink:!1}),o===1)for(let[c,p,g,v]of[[8,.14,.05,"#ef7fae"],[6,.09,.09,"#f9a9c8"],[4,.045,.12,"#ffd9e6"]])for(let f=0;f<c;f++){let m=f/c*6.283+p*9;d.ball(.075,v,{d:1,p:[h+Math.cos(m)*p,-.235+g,u+Math.sin(m)*p],s:[.5,1.15,.42],r:[Math.sin(m)*(.35+p*5),-m,-Math.cos(m)*(.35+p*5)],ao:.1,ink:c===8})}if(o===2){let c="#6fb23a";d.at(h,-.25,u,l*1.3-4.2,()=>{d.ball(.1,c,{d:2,p:[0,.075,0],s:[1,.78,1.15]}),d.ball(.075,"#d8e6a0",{d:1,p:[0,.06,.06],s:[.9,.7,.8],ink:!1});for(let p of[-1,1])d.ball(.036,c,{d:1,p:[p*.05,.165,.055]}),d.ball(.02,"#1d1a12",{d:1,p:[p*.053,.172,.083],ink:!1}),d.ball(.055,c,{d:1,p:[p*.1,.035,-.02],s:[.7,.7,1.4]})})}})}function Gx(e,t,i,r,a){e.at(i,Je(i,r)-.05,r,a,()=>{for(let[n,s]of[[-1.35,2.7],[0,3.5],[1.35,3]])e.cyl(.05,.075,s,14,"#cfa042",{p:[n,s/2,0]}),e.add(new Xl(.44,.055,14,36),"#ffd152",{p:[n,s+.46,0],ao:.04})}),t.at(i,Je(i,r)-.05,r,a,()=>{for(let[n]of[[-1.35],[0],[1.35]])t.cyl(.2,.24,.16,12,"#a39b8f",{p:[n,.08,0]})})}function Vx(e){let t=new Li(new rr(1,1),new vi({transparent:!0,depthWrite:!1,blending:Ma,uniforms:{uNight:Et.uNight,uTime:Et.uTime},vertexShader:"uniform float uTime; varying vec2 vUv; varying float vK; void main() { vUv = uv - .5; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float n = instanceMatrix[3].x*7. + instanceMatrix[3].z*5.; vK = .9 + .1*sin(uTime*7. + n)*sin(uTime*3.1 + n*2.); gl_Position = projectionMatrix * (c + vec4(position.xy*.95*vK, .12, 0.)); }",fragmentShader:"varying vec2 vUv; varying float vK; uniform float uNight; void main() { float d = 1. - min(1., length(vUv)*2.); gl_FragColor = vec4(vec3(1., .56, .17)*(d*d*.3 + pow(d, 6.)*.55)*uNight*vK, 1.); }"}),e.length);t.frustumCulled=!1,t.renderOrder=3;let i=new He;return e.forEach((r,a)=>t.setMatrixAt(a,i.makeTranslation(...r))),t}function PE(e,t,i){let r=Ft(),a=Wr(),n=pt(11),s=new Be,o=new Be,l=new Be,h=new Be,u=lr.nha.clone(),d=new Be,c=new Be,p=new Be,g=new Be,v=new qs(e,i,t,r),f=v.nenBong=[[u.x,u.z,2.1,1.6],[u.x+2.7,u.z+.1,.8,1.2],[u.x-2.5,u.z-.1,.5,1]];v.quang.material.vertexShader="varying vec2 vUv; void main() { vUv = uv - .5; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz); vec4 p = projectionMatrix * (c + vec4(position.xy * s, 0., 0.)), q = projectionMatrix * (c + vec4(0., 0., .35, 0.)); p.z = q.z / q.w * p.w; gl_Position = p; }",v.duong=gh(),v.cayXa=[...Lh];for(let[j,ie,T,,b]of v.cayXa)f.push(Object.assign([j,ie,.24*T,.24*T,0,.85,.95*T],{khu:b}));e.add(Ox(Ft({ground:!0})),Fx());let m=new Be,x=new Be,M=[];for(let j=0;j<46;j++){let ie=(n()-.5)*50,T=-16.5-n()*19,b=T<-19,N=.95+n()*.9;if(Math.abs(T-ti(ie))<2.4){for(let J=T>-20&&Math.abs(ie)<18?90:60;J>0;J--)n();continue}Gp(b?m:s,b?x:o,ie,T,N,n,M)}for(let j=0;j<26;j++){let ie=n()<.5?-1:1,T=14+n()*13,b=13-n()*27,N=ie*(T<16.6?T+2.6:T),J=.95+n()*.8;if(Math.abs(b-ti(N))<2.4){for(let X=b>-20&&Math.abs(N)<18?90:60;X>0;X--)n();continue}Gp(s,o,N,b,J,n,M)}v.cayXa.push(...M);let _=new Be;kx(s,o,n,_);let E=_.mesh(r);e.add(E);let w=zx(),y=new Be,S=new Be;Gx(y,S,0,0,.55);let A=new qt;A.add(y.mesh(Ft({metal:!0})),S.mesh(r)),A.position.set(-11.6,Je(-11.6,-7.6)-Je(0,0),-7.6),e.add(A);for(let[j,ie,T,b]of[[u.x-3.4,u.z+1.2,.42,"#ef6f7e"],[u.x+5.2,u.z+.9,.45,"#ffd35a"],[u.x+4.5,u.z-.1,.55,"#c58be6"]])Hx(d,c,n,j,ie,T,b),f.push([j,ie,T*.5,T*.5,0,.8,T]);let P=[0,1,2,...[-3,-2,-1].map(j=>f.length+j)].map(j=>[f[j],f[j][0],f[j][1]]);for(let j=0;j<860;j++){let ie=(n()-.5)*30,T=12.5-n()*27,b=n();if(js(ie,T)<.75||Math.abs(T-ti(ie))<1.25||Zr(ie,T)<.45||Math.abs(ie-u.x-.5)<3.9&&Math.abs(T-u.z)<1.9||Math.hypot(ie-di.xe.x,T-di.xe.z)<1.1||Math.hypot(ie-di.tiec.x,(T-di.tiec.z)*1.4)<1.7)continue;let N=Je(ie,T);if(b<.76)h.vat(ie,T,.12,()=>qr(h,n,ie,N,T,{h:.22+n()*.2,blades:4+Math.floor(n()*3)}));else if(b<.95)h.vat(ie,T,.08,()=>sh(h,n,ie,N,T,["#ffcf4a","#ff8f6b","#fff3e0","#c98be0"][Math.floor(n()*4)]));else{if(Bp.some(([J,X])=>Math.hypot(ie-J,T-X)<.9))continue;if(ie>Er.x0&&ie<Er.x1&&T>Er.z0&&T<Er.z1)n(),n(),n();else{let J=.18+n()*.2;J>.24&&mh.push([ie,T,J]),l.vat(ie,T,J*.8,()=>Na(l,n,ie,N+.04,T,J))}}}for(let j=0;j<64;j++){let ie=j%2?1:-1,T=j>>1,b=Math.floor(T/4),N=T%4,J=ie<0&&b>3&&b<7,X=-15.6+b*4+(ie>0?1.7:0)+(ot(b,ie+5)-.5)*1.5+[0,.5,.92,1.24][N]*(.85+ot(j,3)*.3)+n()*.1,ee=ti(X)+ie*((J?.98:1.04)+[0,.16,-.04,.2][N]*(J?.4:1)+n()*.12);if(!(Math.abs(X+1)<.95||Bp.some(([re,U])=>Math.hypot(X-re,ee-U)<.75))){{let re=[.36,.22,.29,.15][(N+b)%4]*(.86+n()*.3)*(J?.6:1);mh.push([X,ee,re]),Na(s,n,X,Je(X,ee)+.05,ee,re)}j%3===0&&qr(o,n,X+.25,Je(X+.25,ee+ie*.18),ee+ie*.18,{h:.34,blades:6})}}{let j=pt(77);for(let[ie,T,b]of In)Na(s,j,ie,-.3+b*.1,T,b,b>.24),b>.24&&Na(s,j,ie-b*1.05,-.34,T+b*.5,b*.48,!1)}{let j=pt(123);for(let ie=0;ie<640;ie++){let T=(j()-.5)*34,b=11.5-j()*29,N=j(),J=j(),X=j();Wd(T*.071+.53,b*.071+.53)<.585||js(T,b)<1.1||Math.abs(b-ti(T))<1.35||Zr(T,b)<.5||Math.abs(T-u.x-.5)<3.9&&Math.abs(b-u.z)<1.9||Math.hypot(T-di.xe.x,b-di.xe.z)<1.3||T>Er.x0&&T<Er.x1&&b>Er.z0&&b<Er.z1||h.vat(T,b,.14,()=>qr(h,j,T,Je(T,b),b,{h:.24+J*.17,blades:4+Math.floor(X*3),w:.026+N*.012,mau:[.7,.9,.56]}))}}{let j=pt(77);for(let ie=0;ie<74;ie++){let T=ie<62,b=T?-2.05+j()*7:-7.1+j()*1.9,N=T?-14.1+j()*4.05:-10.5+j()*1.2,J=Je(b,N),X=j();h.vat(b,N,.1,()=>{X<.8?qr(h,j,b,J,N,{h:.22+j()*.2,blades:4+Math.floor(j()*3)}):sh(h,j,b,J,N,["#ffcf4a","#ff8f6b","#fff3e0","#c98be0"][Math.floor(j()*4)])})}}let I=(j,ie,T,b)=>j.vat(T,b,.14,()=>j.cyl(.2+ie()*.08,.24,.07,7,ie()<.5?"#c9bca8":"#b8ab98",{p:[T,.02,b],r:[0,ie()*6,0],jit:.25,s:[1.15,1,.85]}));for(let j of[Xi.slice(1,5),Xi.slice(4),_h,wr])for(let ie=1;ie<j.length;ie++){let[T,b]=j[ie-1],[N,J]=j[ie],X=Math.round(Math.hypot(N-T,J-b)/.55);for(let ee=0;ee<X;ee++){let re=(ee+.5)/X,U=T+(N-T)*re+(n()-.5)*.3,ne=b+(J-b)*re+(n()-.5)*.12;Math.abs(ne-ti(U))<1.9||I(j===wr?g:j[0]===Xi[4]?p:l,n,U,ne)}}let D=Ft({che:!0}),k=s.mesh(r);e.add(m.mesh(r,{cast:!1,ink:!1}),x.mesh(a,{cast:!1,ink:!1}),k,o.mesh(a,{cast:!1,ink:!1}),l.mesh(D,{cast:!1,ink:!1}),h.mesh(D,{cast:!1,ink:!1}));let L=new qt,z=p.mesh(D,{cast:!1,ink:!1}),Y=g.mesh(D,{cast:!1,ink:!1});L.add(d.mesh(r),c.mesh(a,{cast:!1,ink:!1})),e.add(L,z,Y);let G=new qt,se=new qt,Z=new qt,B=new qt,V=new qt;G.position.copy(u),G.scale.setScalar(Vp),G.add(t.than,t.mai,B,se,Z,V),V.position.set(0,4.45,0),t.tang.position.set(0,-4.45,0),V.add(t.tang),se.add(t.mo),Z.add(t.hien),B.add(t.dong);{let j=t.mo.geometry,ie=j.index.array;if(ie.length!==10308)console.error("l\u01B0\u1EDBi g\xF2 \u0111\xE3 \u0111\u1ED5i: d\xF2 l\u1EA1i \u0111o\u1EA1n heo c\u0169 trong world.js");else{let ee=new ie.constructor(ie.length-2031);ee.set(ie.subarray(0,1566*3)),ee.set(ie.subarray(2243*3),1566*3),j.setIndex(new Ke(ee,1)),t.mo.traverse(re=>{if(!re.laVien)return;let{aN1:U,aN2:ne}=re.geometry.attributes;for(let ye=5676;ye<7612;ye++)U.setXYZ(ye,0,0,0),ne.setXYZW(ye,0,0,0,1);U.needsUpdate=ne.needsUpdate=!0})}let T=new Be,b=new Be,N="#f0a79a",J="#e58a80";T.ball(.35,N,{d:3,sm:!0,p:[2.21,.59,1.16],s:[.78,.66,1.08],r:[.08,-.14,0],ao:.14});for(let[ee,re,U]of[[1.96,1.63,-.15],[2.28,1.74,.22]])T.ball(.082,N,{d:2,sm:!0,p:[ee,.61,re],s:[.85,.72,1.45],r:[.18,U,0],ao:.1}),T.ball(.048,"#d47c72",{d:1,sm:!0,p:[ee+Math.sin(U)*.08,.595,re+.09],s:[.95,.78,.9],ao:.06,ink:!1});b.ball(.256,N,{d:3,sm:!0,p:[0,0,0],s:[1.02,.98,.98],ao:.13}),b.ball(.122,J,{d:2,sm:!0,p:[0,-.032,.215],s:[1.1,.88,.62],ao:.06});for(let ee of[-1,1])b.ball(.025,"#4d1f1d",{d:1,sm:!0,p:[ee*.045,-.03,.282],s:[.82,1.18,.5],ao:0,ink:!1}),b.ball(.038,"#241312",{d:1,sm:!0,p:[ee*.112,.096,.21],s:[.95,1.08,.65],ao:0,ink:!1}),b.ball(.014,"#ffffff",{d:0,p:[ee*.112+.012,.11,.234],ao:0,ink:!1}),b.ball(.082,N,{d:2,sm:!0,p:[ee*.185,.175,.02],s:[1.05,.65,.9],r:[.25,ee*.2,-ee*.35],ao:.1}),b.ball(.125,N,{d:2,sm:!0,p:[ee*.248,.112,.115],s:[.95,.34,1.18],r:[.62,ee*.28,-ee*.52],ao:.1}),b.ball(.078,J,{d:1,sm:!0,p:[ee*.252,.096,.126],s:[.82,.22,.95],r:[.62,ee*.28,-ee*.52],ao:0,ink:!1});let X=b.mesh(r);X.position.set(2.14,.79,1.52),X.rotation.set(-.46,.2,0,"YXZ"),se.add(T.mesh(r),X)}let me=(j,ie)=>{let T=new Be;T.box(2.24,ie-j,1.77,"#4a3220",{p:[-.02,(j+ie)/2,.505],ink:!1,ao:0});let b=T.mesh(r,{cast:!1,ink:!1});return b.position.z=-.4,b.rotation.y=-.5,b.scale.set(.93,1.023,.93),b};for(let[j,ie,T]of[[t.than,2.2,4.4],[t.tang,4.4,5.86]]){let b=me(ie,T);b.laLot=!0,j.add(b)}let q=(j,ie,T=2.2)=>[.93*(.878*j-.479*T),ie,.93*(.479*j+.878*T)-.4],W=new Be,oe=new Be;for(let j=0;j<12;j++)Ni(oe,W,n,q(j<6?-2+n()*.4:1.65+n()*.4,.3+j%6*.3),.19+n()*.1,rt.LEAF,{L:.19,W:.07,dense:3,core:.4});for(let j=0;j<12;j++){let[ie,,T]=q(-2.1+j*.38,0,2.35+n()*.5);qr(W,n,ie,0,T,{h:.6,blades:6,w:.045})}B.add(oe.mesh(r),W.mesh(a,{cast:!1,ink:!1}));let ge=new Be,he=new Be;for(let j=0;j<9;j++)Ni(ge,he,n,q(1.95+Math.sin(j*1.7)*.14+(j>6?-.2*(j-6):0),.3+j*.16,2.16+(j>5?.12:0)),.17+n()*.07,rt.LEAF,{L:.13,W:.05,dense:3,core:.4,hoa:"#f0607a"});se.add(ge.mesh(r,{cast:!1}),he.mesh(a,{cast:!1,ink:!1}));let ae=new Be,Se=new Be;for(let[j,ie,T]of[[-2.1,1.9,"#ef6f7e"],[1.75,2.35,"#ffd35a"]])Ni(ae,Se,n,[j,.62,ie],.38,rt.LEAF,{L:.16,W:.06,dense:2,hoa:T});Z.add(ae.mesh(r,{cast:!1}),Se.mesh(a,{cast:!1,ink:!1}));let Oe=new qt,Ae=[];for(let j=0;j<3;j++){let ie=new Be,T=[];for(let N=0;N<6;N++){let J=(N*3+j+.5)/18,X=1.15+J*4.2,ee=3.3+n()*1.15,re=1.9+n()*1.7,U=.2+n()*.12;n(),ie.cyl(.042,.047,U,8,"#c9b594",{p:[X,ee,re],ao:.62}),ie.cyl(.043,.043,.05,8,"#b98a4e",{p:[X,ee+U/2-.02,re],ao:.3,k:rt.GLOW,ink:!1}),ie.cyl(.006,.006,.04,4,"#3a2414",{p:[X,ee+U/2+.02,re],ink:!1});let ne=ee+U/2+.1;ie.ball(.05,"#f08a24",{d:1,p:[X,ne-.012,re],s:[.85,1,.85],k:rt.GLOW,ao:0,ink:!1}),ie.cone(.042,.13,8,"#f08a24",{p:[X,ne+.07,re],k:rt.GLOW,ao:0,ink:!1}),ie.ball(.03,"#fff0b8",{d:1,p:[X,ne-.004,re+.028],s:[.8,1.5,.8],k:rt.GLOW,ao:0,ink:!1}),T.push([X,ne+.01,re])}let b=ie.mesh(Ft(),{cast:!1});b.add(Vx(T)),Ae.push(b),Oe.add(b)}let st=new Be,ue=(j,ie,T,b)=>{for(let N=0;N<T;N++){let J=(N+.5)/T,X=[0,1,2].map(Q=>j[Q]+(ie[Q]-j[Q])*J);X[1]-=Math.sin(J*Math.PI)*b,st.cone(.13,.27,3,N%2?"#f2b53a":"#a8322e",{p:[X[0],X[1]-.14,X[2]],r:[Math.PI,0,0],s:[1,1,.25],ink:!1});let ee=Q=>{let le=[0,1,2].map(de=>j[de]+(ie[de]-j[de])*Q);return le[1]-=Math.sin(Q*Math.PI)*b,new C(...le)},re=ee(N/T),U=ee((N+1)/T),ne=U.clone().sub(re),ye=ne.length(),O=new zt().setFromQuaternion(new Dt().setFromUnitVectors(new C(0,1,0),ne.normalize()));st.cyl(.014,.014,ye*1.02,5,"#7a4a28",{p:re.add(U).multiplyScalar(.5).toArray(),r:[O.x,O.y,O.z],ink:!1})}};st.cyl(.045,.06,2.9,8,"#8a5b36",{p:[6.7,1.42,1.7]}),ue([2.72,2.42,-.3],[6.7,2.85,1.7],16,.42),Oe.add(st.mesh(Ft())),G.add(Oe);let ve=new Id("#ffb35c",0,12,1.6);ve.position.set(1.9,2.3,5),G.add(ve),e.add(G);let ce=new qt;ce.add(t.xe),ce.position.copy(di.xe),e.add(t.kho,t.ga,ce);let Ie=new Be;for(let j=0;j<2;j++)Ie.box(.3,.16,.62,j?"#a9774a":"#8a5b36",{p:[.52,.09+j*.13,0],r:[0,(j-.5)*.2,0]});let Ce=new qt;Ce.add(Ie.mesh(r)),Ce.position.copy(di.xe),Ce.rotation.y=Wx,e.add(Ce);let Ue=(j,ie)=>Math.min(...[[-2,1.6],[.5,1.9],[3,1.6],[-2,-1.4],[3,-1.4]].map(([T,b])=>Je(j+T,ie+b))),ze=(j,ie,T=0)=>{let b=Math.hypot(j-lr.nha.x,ie-lr.nha.z)>.001,N=(b?Ue(j,ie):0)+T;G.position.set(j,N,ie),L.position.set(j-lr.nha.x,N,ie-lr.nha.z)},Qe=(j,ie,T)=>{let b=lr[j],N=re=>Math.abs(re)<.001?0:re,J=N(ie-b.x),X=N(T-b.z);if(J===Fa[j][0]&&X===Fa[j][1])return!1;Fa[j][0]=J,Fa[j][1]=X;let ee=J||X?j==="nha"?Ue(ie,T):Je(ie,T):0;for(let re of Px[j])di[re].set(lr[re].x+J,lr[re].y+(re==="cu"?ee:0),lr[re].z+X);if(j==="nha"){z.visible=!J&&!X;for(let[re,U,ne]of P)re[0]=U+J,re[1]=ne+X}else Y.visible=!J&&!X,Ce.position.set(ie,ee,T);return Hp(),v.duong=gh(),v.loiMoi=kp(),!0},tt="",ct=j=>{let ie=j.map(T=>T.map(b=>b.map(N=>N.toFixed(1)))).join("|");ie!==tt&&(tt=ie,vh=j,Hp(),v.duong=gh(),v.loiMoi=kp())},H=j=>{for(let[ie]of P)ie.an=!j},wt=null,Ye=j=>{if(wt&&(e.remove(wt),wt.geometry.dispose(),wt=null),!hr.moi.length)return;let ie=pt(5),T=new Be,b=0;for(let N of hr.moi)for(let J=1;J<N.length;J++){let[X,ee]=N[J-1],[re,U]=N[J],ne=Math.max(1,Math.round(Math.hypot(re-X,U-ee)/.55));for(let ye=0;ye<ne;ye++){let O=(ye+.5)/ne,Q=X+(re-X)*O+(ie()-.5)*.3,le=ee+(U-ee)*O+(ie()-.5)*.12;if(j(Q,le)||Math.abs(le-ti(Q))<1.4)continue;let de=Je(Q,le);T.at(0,de,0,0,()=>I(T,ie,Q,le)),b++}}b&&(wt=T.mesh(r,{cast:!1,ink:!1}),e.add(wt))},St=null,Me=()=>{St||(St=[se,Z].map(T=>{let b=new Map,N=new C,J=new He;return T.traverse(X=>{let ee=X.geometry?.attributes?.position;if(ee){J.identity();for(let re=X;re&&re!==G;re=re.parent)re.updateMatrix(),re!==T&&J.premultiply(re.matrix);for(let re=0;re<ee.count;re++)if(N.fromBufferAttribute(ee,re).applyMatrix4(J).multiplyScalar(Vp),N.y>.12&&N.y<1.5){let U=`${Math.round(N.x*5)},${Math.round(N.z*5)}`;b.set(U,[N.x,N.z,N.y>.95||b.get(U)?.[2]])}}}),[T,[...b.values()]]}));let j=new Map,ie=new Set;for(let[T,b]of St)if(T.visible)for(let[N,J,X]of b){let ee=v.nav.cell(N+G.position.x,J+G.position.z);j.set(`${ee}`,ee),X&&ie.add(v.nav.ten(...ee))}return v.nav.caoSan=ie,[...j.values()]},ft=(j,ie,T=0)=>{xp(T),w(j),Et.uBongDam.value=ie,E.visible=Et.uSnow.value<.35};return v.nav.da=mh,{aoLen:j=>t.mo.traverse(ie=>{let T=ie.geometry,b=T?.attributes?.position;if(!b||!T.index||j&&!ie.aoDu)return;let N=J=>{let X=b.getX(J),ee=b.getY(J),re=b.getZ(J);return X>3.2&&X<6&&re>1.4&&re<2.1&&ee<1.8};if(ie.laVien){let{aN1:J,aN2:X}=T.attributes;if(ie.aoDu??=[J.array.slice(),X.array.slice()],J.array.set(ie.aoDu[0]),X.array.set(ie.aoDu[1]),!j)for(let ee=0;ee<b.count;ee++)N(ee)&&(J.setXYZ(ee,0,0,0),X.setXYZW(ee,0,0,0,1));J.needsUpdate=X.needsUpdate=!0;return}if(!ie.aoDu){ie.aoDu=T.index;let J=T.index.array,X=[];for(let ee=0;ee<J.length;ee+=3)N(J[ee])&&N(J[ee+1])&&N(J[ee+2])||X.push(J[ee],J[ee+1],J[ee+2]);ie.aoBot=new Ke(new J.constructor(X),1)}T.setIndex(j?ie.aoDu:ie.aoBot)}),doSan:Me,troi:ft,datNha:ze,doiCho:Qe,loiToi:ct,bongDuoi:H,latDa:Ye,bui:L,base:r,vuon:v,gon:A,nha:G,mo:se,tiec:Z,hoi:Oe,nen:Ae,dongG:B,tang:V,moi:t,warm:ve,xe:ce,ban:Ce,stat:k}}var Vp=.9,Wx=.75,LE=[0,-1.43,0];var Xp="hang-soc-cai-dat",yh={chu:0,dong:"tuy",hinh:"tuy",rung:!0,bao:!0,gio:!0,meo:""},pi={...yh};try{let e=JSON.parse(localStorage.getItem(Xp)??"{}");for(let t in yh)typeof e[t]==typeof yh[t]&&(pi[t]=e[t])}catch{}var xh=()=>{try{localStorage.setItem(Xp,JSON.stringify(pi))}catch{}},Xx=matchMedia("(prefers-reduced-motion:reduce)"),qx=()=>pi.dong==="it"||pi.dong==="tuy"&&Xx.matches,qp=()=>{let e=document.documentElement.classList;e.toggle("chuTo",pi.chu===1),e.toggle("chuRatTo",pi.chu===2),e.toggle("itDong",qx())};qp();function UE(e){let t=pi.meo?pi.meo.split(","):[];return t.includes(e)?!1:(pi.meo=[...t,e].join(","),xh(),!0)}var OE=e=>pi.meo.split(",").includes(e),jx=[["M\u0169i t\xEAn","Ch\u1ECDn lu\u1ED1ng"],["Enter","L\xE0m vi\u1EC7c \u1EDF lu\u1ED1ng \u0111ang ch\u1ECDn"],["1 t\u1EDBi 9","Ch\u1ECDn h\u1EA1t gi\u1ED1ng"],["B","X\xE2y"],["R","G\u1ECDi m\u01B0a"],["N","Ng\u1EE7 (b\u1EA3n th\u1EED)"],["M","\u0110\u1ED5i \xE2m thanh"],["Q v\xE0 E","Xoay g\xF3c nh\xECn"],["Chu\u1ED9t ph\u1EA3i","K\xE9o ngang \u0111\u1EC3 xoay"],["L\u0103n chu\u1ED9t","Ph\xF3ng to, thu nh\u1ECF"],["C","C\xE0i \u0111\u1EB7t"],["Esc","\u0110\xF3ng b\u1EA3ng"]];function FE(e){let t=(n,s)=>`<div class="chonCd" role="group" aria-label="${{chu:"C\u1EE1 ch\u1EEF",dong:"Chuy\u1EC3n \u0111\u1ED9ng",hinh:"\u0110\u1ED9 n\xE9t"}[n]}">${s.map(([o,l])=>`<button data-cd="${n}" data-v="${o}" aria-pressed="${String(pi[n])===String(o)}">${l}</button>`).join("")}</div>`,i=(n,s,o)=>`<label class="batCd"><span><b>${s}</b><small>${o}</small></span><input type="checkbox" data-bat="${n}" ${pi[n]?"checked":""}><i></i></label>`,r=(n,s)=>`<label class="amCd"><b>${s}</b><input type="range" min="0" max="100" step="5" value="${Math.round(e.snd.to(n)*100)}" data-am="${n}" aria-label="${s}"><output>${Math.round(e.snd.to(n)*100)}</output></label>`,a=e.soLoi();e.open(`<h2>C\xE0i \u0111\u1EB7t</h2>${r("nhac","Nh\u1EA1c")}${r("tieng","Ti\u1EBFng \u0111\u1ED9ng")}
    <h3 class="tieu">C\u1EE1 ch\u1EEF</h3>${t("chu",[[0,"V\u1EEBa"],[1,"L\u1EDBn"],[2,"R\u1EA5t l\u1EDBn"]])}
    <h3 class="tieu">Chuy\u1EC3n \u0111\u1ED9ng</h3>${t("dong",[["tuy","Theo m\xE1y"],["du","\u0110\u1EA7y \u0111\u1EE7"],["it","Gi\u1EA3m b\u1EDBt"]])}<p class="phu">Gi\u1EA3m b\u1EDBt th\xEC m\xE1y quay \u0111\u1EE9ng y\xEAn, bong b\xF3ng kh\xF4ng n\u1EA3y.</p>
    <h3 class="tieu">\u0110\u1ED9 n\xE9t</h3>${t("hinh",[["tuy","T\u1EF1 ch\u1EC9nh"],["net","N\xE9t nh\u1EA5t"],["nhe","Nh\u1EB9 m\xE1y"]])}<p class="phu">M\xE1y n\xF3ng ho\u1EB7c hao pin th\xEC ch\u1ECDn Nh\u1EB9 m\xE1y.</p>
    ${i("gio","Hi\u1EC7n gi\u1EDD c\xF2n l\u1EA1i tr\xEAn tr\u1EA1i","Th\u1EBB gi\u1EDD nh\u1ECF \u1EDF lu\u1ED1ng, chu\u1ED3ng v\xE0 l\xF2. T\u1EAFt \u0111i th\xEC v\u1EABn xem \u0111\u01B0\u1EE3c \u1EDF n\xFAt \u0111\u1ED3ng h\u1ED3 c\xE1t")}${i("rung","Rung khi g\u1EB7t","Ch\u1EC9 c\xF3 tr\xEAn \u0111i\u1EC7n tho\u1EA1i h\u1ED7 tr\u1EE3")}${i("bao","B\xE1o l\u1ED7i cho ng\u01B0\u1EDDi l\xE0m game",e.mang?"G\u1EEDi t\xEAn l\u1ED7i v\xE0 lo\u1EA1i m\xE1y, kh\xF4ng g\u1EEDi t\xEAn b\u1EA1n hay tr\u1EA1i c\u1EE7a b\u1EA1n":"B\u1EA3n th\u1EED kh\xF4ng g\u1EEDi \u0111i \u0111\xE2u, ch\u1EC9 ghi tr\xEAn m\xE1y n\xE0y")}
    ${matchMedia("(pointer:fine)").matches?`<h3 class="tieu">Ph\xEDm t\u1EAFt</h3><dl class="phimCd">${jx.map(([n,s])=>`<div><dt>${n}</dt><dd>${s}</dd></div>`).join("")}</dl>`:'<h3 class="tieu">Nh\xECn quanh tr\u1EA1i</h3><p class="phu">M\u1ED9t ng\xF3n k\xE9o \u0111\u1EC3 \u0111i, hai ng\xF3n ch\u1EE5m \u0111\u1EC3 ph\xF3ng, v\u1EB7n hai ng\xF3n \u0111\u1EC3 xoay.</p>'}
    ${a.length?`<h3 class="tieu">L\u1ED7i g\u1EA7n \u0111\xE2y tr\xEAn m\xE1y n\xE0y</h3><ul class="loiCd">${a.slice(-5).map(n=>`<li>${n.t.replace(/[<>&]/g,"")}${n.n>1?`, ${n.n} l\u1EA7n`:""}</li>`).join("")}</ul>`:""}`,n=>{n.querySelectorAll("[data-am]").forEach(s=>{s.oninput=()=>{e.snd.start(),e.snd.datTo(s.dataset.am,+s.value/100),s.nextElementSibling.value=s.value,e.khi("am")},s.onchange=()=>{s.dataset.am==="tieng"&&e.snd.pop()}}),n.querySelectorAll("[data-cd]").forEach(s=>{s.onclick=()=>{let o=s.dataset.cd;pi[o]=o==="chu"?+s.dataset.v:s.dataset.v,xh(),qp(),e.snd.pop(),n.querySelectorAll(`[data-cd=${o}]`).forEach(l=>l.setAttribute("aria-pressed",l===s)),e.khi(o)}}),n.querySelectorAll("[data-bat]").forEach(s=>{s.onchange=()=>{pi[s.dataset.bat]=s.checked,xh(),e.snd.pop(),e.khi(s.dataset.bat)}})})}export{cs as a,tr as b,Jt as c,li as d,en as e,Ma as f,Ll as g,Rs as h,Cs as i,cu as j,uu as k,_u as l,oi as m,kr as n,pe as o,Dt as p,C as q,_t as r,He as s,zt as t,qt as u,xe as v,Yx as w,Zx as x,Pi as y,De as z,$e as A,vr as B,im as C,Kx as D,fn as E,rm as F,It as G,hn as H,Li as I,Ps as J,hm as K,Ls as L,pm as M,sd as N,vn as O,Xm as P,qm as Q,rr as R,jm as S,Ym as T,Wl as U,Xl as V,ql as W,vi as X,Ds as Y,wd as Z,Rd as _,FM as $,Ri as aa,Id as ba,BM as ca,zM as da,QM as ea,Te as fa,Vc as ga,bS as ha,rt as ia,Et as ja,Ft as ka,Wr as la,ar as ma,N2 as na,Be as oa,Jd as pa,Ni as qa,qr as ra,Na as sa,Qd as ta,rp as ua,Da as va,Hs as wa,G2 as xa,V2 as ya,W2 as za,X2 as Aa,pp as Ba,Wi as Ca,tx as Da,iE as Ea,up as Fa,Pp as Ga,sE as Ha,di as Ia,Fa as Ja,Er as Ka,Lx as La,js as Ma,PE as Na,Wx as Oa,LE as Pa,pi as Qa,qx as Ra,UE as Sa,OE as Ta,FE as Ua};
