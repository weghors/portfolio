(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qc="172",od=0,wl=1,rd=2,Zh=1,$h=2,hi=3,wi=0,hn=1,we=2,Bi=0,Es=1,Is=2,Sl=3,bl=4,ad=5,Qi=100,cd=101,ld=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,Ya=204,qa=205,gd=206,vd=207,xd=208,_d=209,yd=210,Md=211,wd=212,Sd=213,bd=214,ja=0,Ka=1,Za=2,Ds=3,$a=4,Ja=5,Qa=6,tc=7,Jh=0,Td=1,Ad=2,vi=0,Ed=1,Cd=2,Rd=3,Qh=4,Pd=5,Id=6,Dd=7,Tl="attached",Ld="detached",tu=300,Ls=301,Ns=302,ec=303,nc=304,Br=306,Fe=1e3,$n=1001,Ar=1002,nn=1003,eu=1004,uo=1005,He=1006,vr=1007,Jn=1008,Si=1009,nu=1010,iu=1011,Ao=1012,jc=1013,Oi=1014,Gn=1015,Vi=1016,Kc=1017,Zc=1018,Us=1020,su=35902,ou=1021,ru=1022,yn=1023,au=1024,cu=1025,es=1026,Fs=1027,$c=1028,Jc=1029,lu=1030,Qc=1031,tl=1033,xr=33776,_r=33777,yr=33778,Mr=33779,ic=35840,sc=35841,oc=35842,rc=35843,ac=36196,cc=37492,lc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,_c=37817,yc=37818,Mc=37819,wc=37820,Sc=37821,wr=36492,bc=36494,Tc=36495,hu=36283,Ac=36284,Ec=36285,Cc=36286,Nd=2200,Ud=2201,Fd=2202,Eo=2300,Co=2301,ta=2302,bs=2400,Ts=2401,Er=2402,el=2500,zd=2501,Bd=0,uu=1,Rc=2,Od=3200,Cr=3201,nl=0,kd=1,Ni="",Te="srgb",Mn="srgb-linear",Rr="linear",Ee="srgb",rs=7680,Al=519,Vd=512,Gd=513,Hd=514,du=515,Wd=516,Xd=517,Yd=518,qd=519,Pc=35044,El="300 es",gi=2e3,Pr=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cl=1234567;const vo=Math.PI/180,zs=180/Math.PI;function Hn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[o&255]+sn[o>>8&255]+sn[o>>16&255]+sn[o>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ce(o,t,e){return Math.max(t,Math.min(e,o))}function il(o,t){return(o%t+t)%t}function jd(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Kd(o,t,e){return o!==t?(e-o)/(t-o):0}function xo(o,t,e){return(1-e)*o+e*t}function Zd(o,t,e,n){return xo(o,t,1-Math.exp(-e*n))}function $d(o,t=1){return t-Math.abs(il(o,t*2)-t)}function Jd(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Qd(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function tf(o,t){return o+Math.floor(Math.random()*(t-o+1))}function ef(o,t){return o+Math.random()*(t-o)}function nf(o){return o*(.5-Math.random())}function sf(o){o!==void 0&&(Cl=o);let t=Cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function of(o){return o*vo}function rf(o){return o*zs}function af(o){return(o&o-1)===0&&o!==0}function cf(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function lf(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function hf(o,t,e,n,i){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+n)/2),h=r((t+n)/2),u=s((t-n)/2),d=r((t-n)/2),f=s((n-t)/2),m=r((n-t)/2);switch(i){case"XYX":o.set(a*h,c*u,c*d,a*l);break;case"YZY":o.set(c*d,a*h,c*u,a*l);break;case"ZXZ":o.set(c*u,c*d,a*h,a*l);break;case"XZX":o.set(a*h,c*m,c*f,a*l);break;case"YXY":o.set(c*f,a*h,c*m,a*l);break;case"ZYZ":o.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function be(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Ct={DEG2RAD:vo,RAD2DEG:zs,generateUUID:Hn,clamp:ce,euclideanModulo:il,mapLinear:jd,inverseLerp:Kd,lerp:xo,damp:Zd,pingpong:$d,smoothstep:Jd,smootherstep:Qd,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:sf,degToRad:of,radToDeg:rf,isPowerOfTwo:af,ceilPowerOfTwo:cf,floorPowerOfTwo:lf,setQuaternionFromProperEuler:hf,normalize:be,denormalize:kn};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,n,i,s,r,a,c,l){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l)}set(t,e,n,i,s,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],M=i[4],y=i[7],R=i[2],w=i[5],A=i[8];return s[0]=r*v+a*x+c*R,s[3]=r*g+a*M+c*w,s[6]=r*p+a*y+c*A,s[1]=l*v+h*x+u*R,s[4]=l*g+h*M+u*w,s[7]=l*p+h*y+u*A,s[2]=d*v+f*x+m*R,s[5]=d*g+f*M+m*w,s[8]=d*p+f*y+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*s,f=l*s-r*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new ae;function fu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ro(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function uf(){const o=Ro("canvas");return o.style.display="block",o}const Rl={};function Ss(o){o in Rl||(Rl[o]=!0,console.warn(o))}function df(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ff(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pf(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pl=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){const o={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ee&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ee&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?Rr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Mn]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),o}const me=mf();function xi(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Cs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let as;class gf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Ro("canvas")),as.width=t.width,as.height=t.height;const n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=xi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vf=0;class pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(na(i[r].image)):s.push(na(i[r]))}else s=na(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function na(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?gf.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xf=0;class je extends is{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=$n,i=$n,s=He,r=Jn,a=yn,c=Si,l=je.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Hn(),this.name="",this.source=new pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=tu;je.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,i=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,y=(f+1)/2,R=(p+1)/2,w=(h+d)/4,A=(u+v)/4,T=(m+g)/4;return M>y&&M>R?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=w/n,s=A/n):y>R?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=T/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=A/s,i=T/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new je(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new pu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends _f{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yf extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],m=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==m){let g=1-a;const p=c*d+l*f+h*m+u*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),w=Math.atan2(R,p*x);g=Math.sin(g*w)/R,a=Math.sin(a*w)/R}const y=a*x;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+v*y,g===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],m=s[r+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),m=c(s/2);switch(r){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new P,Dl=new cn;class Ti{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,zn):zn.fromBufferAttribute(s,r),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),zo.subVectors(this.max,to),cs.subVectors(t.a,to),ls.subVectors(t.b,to),hs.subVectors(t.c,to),Ai.subVectors(ls,cs),Ei.subVectors(hs,ls),Wi.subVectors(cs,hs);let e=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!sa(e,cs,ls,hs,zo)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,cs,ls,hs,zo))?!1:(Bo.crossVectors(Ai,Ei),e=[Bo.x,Bo.y,Bo.z],sa(e,cs,ls,hs,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const si=[new P,new P,new P,new P,new P,new P,new P,new P],zn=new P,Fo=new Ti,cs=new P,ls=new P,hs=new P,Ai=new P,Ei=new P,Wi=new P,to=new P,zo=new P,Bo=new P,Xi=new P;function sa(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Xi.fromArray(o,s);const a=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),c=t.dot(Xi),l=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Mf=new Ti,eo=new P,oa=new P;class Qn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);const e=eo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(eo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(oa)),this.expandByPoint(eo.copy(t.center).sub(oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new P,ra=new P,Oo=new P,Ci=new P,aa=new P,ko=new P,ca=new P;class Or{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ra.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(ra);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Oo),a=Ci.dot(this.direction),c=-Ci.dot(Oo),l=Ci.lengthSq(),h=Math.abs(1-r*r);let u,d,f,m;if(h>0)if(u=r*c-a,d=r*a-c,m=s*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ra).addScaledVector(Oo,d),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const n=oi.dot(this.direction),i=oi.dot(oi)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,i,s){aa.subVectors(e,t),ko.subVectors(n,t),ca.crossVectors(aa,ko);let r=this.direction.dot(ca),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ci.subVectors(this.origin,t);const c=a*this.direction.dot(ko.crossVectors(Ci,ko));if(c<0)return null;const l=a*this.direction.dot(aa.cross(Ci));if(l<0||c+l>r)return null;const h=-a*Ci.dot(ca);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,i,s,r,a,c,l,h,u,d,f,m,v,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l,h,u,d,f,m,v,g)}set(t,e,n,i,s,r,a,c,l,h,u,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/us.setFromMatrixColumn(t,0).length(),s=1/us.setFromMatrixColumn(t,1).length(),r=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,m=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=m+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,v=l*u;e[0]=d+v*a,e[4]=m*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,m=a*h,v=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,f=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Sf)}lookAt(t,e,n){const i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ri.crossVectors(n,An),Ri.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ri.crossVectors(n,An)),Ri.normalize(),Vo.crossVectors(An,Ri),i[0]=Ri.x,i[4]=Vo.x,i[8]=An.x,i[1]=Ri.y,i[5]=Vo.y,i[9]=An.y,i[2]=Ri.z,i[6]=Vo.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],M=n[7],y=n[11],R=n[15],w=i[0],A=i[4],T=i[8],b=i[12],S=i[1],C=i[5],U=i[9],N=i[13],z=i[2],D=i[6],_=i[10],O=i[14],k=i[3],st=i[7],lt=i[11],ht=i[15];return s[0]=r*w+a*S+c*z+l*k,s[4]=r*A+a*C+c*D+l*st,s[8]=r*T+a*U+c*_+l*lt,s[12]=r*b+a*N+c*O+l*ht,s[1]=h*w+u*S+d*z+f*k,s[5]=h*A+u*C+d*D+f*st,s[9]=h*T+u*U+d*_+f*lt,s[13]=h*b+u*N+d*O+f*ht,s[2]=m*w+v*S+g*z+p*k,s[6]=m*A+v*C+g*D+p*st,s[10]=m*T+v*U+g*_+p*lt,s[14]=m*b+v*N+g*O+p*ht,s[3]=x*w+M*S+y*z+R*k,s[7]=x*A+M*C+y*D+R*st,s[11]=x*T+M*U+y*_+R*lt,s[15]=x*b+M*N+y*O+R*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+v*(+e*c*f-e*l*d+s*r*d-i*r*f+i*l*h-s*c*h)+g*(+e*l*u-e*a*f-s*r*u+n*r*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=u*g*l-v*d*l+v*c*f-a*g*f-u*c*p+a*d*p,M=m*d*l-h*g*l-m*c*f+r*g*f+h*c*p-r*d*p,y=h*v*l-m*u*l+m*a*f-r*v*f-h*a*p+r*u*p,R=m*u*c-h*v*c-m*a*d+r*v*d+h*a*g-r*u*g,w=e*x+n*M+i*y+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=x*A,t[1]=(v*d*s-u*g*s-v*i*f+n*g*f+u*i*p-n*d*p)*A,t[2]=(a*g*s-v*c*s+v*i*l-n*g*l-a*i*p+n*c*p)*A,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*A,t[4]=M*A,t[5]=(h*g*s-m*d*s+m*i*f-e*g*f-h*i*p+e*d*p)*A,t[6]=(m*c*s-r*g*s-m*i*l+e*g*l+r*i*p-e*c*p)*A,t[7]=(r*d*s-h*c*s+h*i*l-e*d*l-r*i*f+e*c*f)*A,t[8]=y*A,t[9]=(m*u*s-h*v*s-m*n*f+e*v*f+h*n*p-e*u*p)*A,t[10]=(r*v*s-m*a*s+m*n*l-e*v*l-r*n*p+e*a*p)*A,t[11]=(h*a*s-r*u*s-h*n*l+e*u*l+r*n*f-e*a*f)*A,t[12]=R*A,t[13]=(h*v*i-m*u*i+m*n*d-e*v*d-h*n*g+e*u*g)*A,t[14]=(m*a*i-r*v*i-m*n*c+e*v*c+r*n*g-e*a*g)*A,t[15]=(r*u*i-h*a*i+h*n*c-e*u*c-r*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,h=r+r,u=a+a,d=s*l,f=s*h,m=s*u,v=r*h,g=r*u,p=a*u,x=c*l,M=c*h,y=c*u,R=n.x,w=n.y,A=n.z;return i[0]=(1-(v+p))*R,i[1]=(f+y)*R,i[2]=(m-M)*R,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(m+M)*A,i[9]=(g-x)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=us.set(i[0],i[1],i[2]).length();const r=us.set(i[4],i[5],i[6]).length(),a=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Bn.copy(this);const l=1/s,h=1/r,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=gi){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(a===gi)f=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Pr)f=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=gi){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-s),d=(e+t)*l,f=(n+i)*h;let m,v;if(a===gi)m=(r+s)*u,v=-2*u;else if(a===Pr)m=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new P,Bn=new oe,wf=new P(0,0,0),Sf=new P(1,1,1),Ri=new P,Vo=new P,An=new P,Ll=new oe,Nl=new cn;class Yn{constructor(t=0,e=0,n=0,i=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bf=0;const Ul=new P,ds=new cn,ri=new oe,Go=new P,no=new P,Tf=new P,Af=new cn,Fl=new P(1,0,0),zl=new P(0,1,0),Bl=new P(0,0,1),Ol={type:"added"},Ef={type:"removed"},fs={type:"childadded",child:null},la={type:"childremoved",child:null};class Ae extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new P,e=new Yn,n=new cn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new ae}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Go.copy(t):Go.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(no,Go,this.up):ri.lookAt(Go,no,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(ri),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ef),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,Tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new P,ai=new P,ha=new P,ci=new P,ps=new P,ms=new P,kl=new P,ua=new P,da=new P,fa=new P,pa=new xe,ma=new xe,ga=new xe;class Vn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){On.subVectors(i,e),ai.subVectors(n,e),ha.subVectors(t,e);const r=On.dot(On),a=On.dot(ai),c=On.dot(ha),l=ai.dot(ai),h=ai.dot(ha),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(r*h-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,i,s,r,a,c){return this.getBarycoord(t,e,n,i,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ci.x),c.addScaledVector(r,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(pa,s.x),r.addScaledVector(ma,s.y),r.addScaledVector(ga,s.z),r}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ai.subVectors(t,e),On.cross(ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;ps.subVectors(i,n),ms.subVectors(s,n),ua.subVectors(t,n);const c=ps.dot(ua),l=ms.dot(ua);if(c<=0&&l<=0)return e.copy(n);da.subVectors(t,i);const h=ps.dot(da),u=ms.dot(da);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ps,r);fa.subVectors(t,s);const f=ps.dot(fa),m=ms.dot(fa);if(m>=0&&f<=m)return e.copy(s);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ms,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return kl.subVectors(s,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(kl,a);const p=1/(g+v+d);return r=v*p,a=d*p,e.copy(n).addScaledVector(ps,r).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function va(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=il(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=va(r,s,t+1/3),this.g=va(r,s,t),this.b=va(r,s,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=Te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return me.fromWorkingColorSpace(on.copy(this),t),Math.round(ce(on.r*255,0,255))*65536+Math.round(ce(on.g*255,0,255))*256+Math.round(ce(on.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(on.copy(this),e);const n=on.r,i=on.g,s=on.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Te){me.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,i=on.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ho);const n=xo(Pi.h,Ho.h,e),i=xo(Pi.s,Ho.s,e),s=xo(Pi.l,Ho.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new tt;tt.NAMES=vu;let Cf=0;class Wn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=qa,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const di=Rf();function Rf(){const o=new ArrayBuffer(4),t=new Float32Array(o),e=new Uint32Array(o),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:a}}function Pf(o){Math.abs(o)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),o=ce(o,-65504,65504),di.floatView[0]=o;const t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function If(o){const t=o>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(o&1023)]+di.exponentTable[t],di.floatView[0]}const fo={toHalfFloat:Pf,fromHalfFloat:If},Ve=new P,Wo=new It;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}}class xu extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _u extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Df=0;const Nn=new oe,xa=new Ae,gs=new P,En=new Ti,io=new Ti,$e=new P;class Ce extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?_u:xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];En.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];io.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(En.min,io.min),En.expandByPoint($e),$e.addVectors(En.max,io.max),En.expandByPoint($e)):(En.expandByPoint(io.min),En.expandByPoint(io.max))}En.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)$e.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared($e));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),$e.add(gs)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new P,c[T]=new P;const l=new P,h=new P,u=new P,d=new It,f=new It,m=new It,v=new P,g=new P;function p(T,b,S){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[T].add(v),a[b].add(v),a[S].add(v),c[T].add(g),c[b].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,b=x.length;T<b;++T){const S=x[T],C=S.start,U=S.count;for(let N=C,z=C+U;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new P,y=new P,R=new P,w=new P;function A(T){R.fromBufferAttribute(i,T),w.copy(R);const b=a[T];M.copy(b),M.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(w,b);const C=y.dot(c[T])<0?-1:1;r.setXYZW(T,M.x,M.y,M.z,C)}for(let T=0,b=x.length;T<b;++T){const S=x[T],C=S.start,U=S.count;for(let N=C,z=C+U;N<z;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,s=new P,r=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new oe,Yi=new Or,Xo=new Qn,Gl=new P,Yo=new P,qo=new P,jo=new P,_a=new P,Ko=new P,Hl=new P,Zo=new P;class G extends Ae{constructor(t=new Ce,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ko.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(_a.fromBufferAttribute(u,t),r?Ko.addScaledVector(_a,h):Ko.addScaledVector(_a.sub(e),h))}e.add(Ko)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Yi.copy(t.ray).recast(t.near),!(Xo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Xo,Gl)===null||Yi.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Vl.copy(s).invert(),Yi.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,R=M;y<R;y+=3){const w=a.getX(y),A=a.getX(y+1),T=a.getX(y+2);i=$o(this,p,t,n,l,h,u,w,A,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);i=$o(this,r,t,n,l,h,u,x,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,R=M;y<R;y+=3){const w=y,A=y+1,T=y+2;i=$o(this,p,t,n,l,h,u,w,A,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=g,M=g+1,y=g+2;i=$o(this,r,t,n,l,h,u,x,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Lf(o,t,e,n,i,s,r,a){let c;if(t.side===hn?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,t.side===wi,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:o}}function $o(o,t,e,n,i,s,r,a,c,l){o.getVertexPosition(a,Yo),o.getVertexPosition(c,qo),o.getVertexPosition(l,jo);const h=Lf(o,t,e,n,Yo,qo,jo,Hl);if(h){const u=new P;Vn.getBarycoord(Hl,Yo,qo,jo,u),i&&(h.uv=Vn.getInterpolatedAttribute(i,a,c,l,u,new It)),s&&(h.uv1=Vn.getInterpolatedAttribute(s,a,c,l,u,new It)),r&&(h.normal=Vn.getInterpolatedAttribute(r,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};Vn.getNormal(Yo,qo,jo,d.normal),h.face=d,h.barycoord=u}return h}class ue extends Ce{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function m(v,g,p,x,M,y,R,w,A,T,b){const S=y/A,C=R/T,U=y/2,N=R/2,z=w/2,D=A+1,_=T+1;let O=0,k=0;const st=new P;for(let lt=0;lt<_;lt++){const ht=lt*C-N;for(let Mt=0;Mt<D;Mt++){const wt=Mt*S-U;st[v]=wt*x,st[g]=ht*M,st[p]=z,l.push(st.x,st.y,st.z),st[v]=0,st[g]=0,st[p]=w>0?1:-1,h.push(st.x,st.y,st.z),u.push(Mt/A),u.push(1-lt/T),O+=1}}for(let lt=0;lt<T;lt++)for(let ht=0;ht<A;ht++){const Mt=d+ht+D*lt,wt=d+ht+D*(lt+1),$=d+(ht+1)+D*(lt+1),H=d+(ht+1)+D*lt;c.push(Mt,wt,H),c.push(wt,$,H),k+=6}a.addGroup(f,k,b),f+=k,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function mn(o){const t={};for(let e=0;e<o.length;e++){const n=Bs(o[e]);for(const i in n)t[i]=n[i]}return t}function Nf(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function yu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Uf={clone:Bs,merge:mn};var Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ze extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mu extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new P,Wl=new It,Xl=new It;class _n extends Mu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vs=-90,xs=1;class Bf extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new _n(vs,xs,t,e);i.layers=this.layers,this.add(i);const s=new _n(vs,xs,t,e);s.layers=this.layers,this.add(s);const r=new _n(vs,xs,t,e);r.layers=this.layers,this.add(r);const a=new _n(vs,xs,t,e);a.layers=this.layers,this.add(a);const c=new _n(vs,xs,t,e);c.layers=this.layers,this.add(c);const l=new _n(vs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class wu extends je{constructor(t,e,n,i,s,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,i,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Of extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ue(5,5,5),s=new ze({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Bi});s.uniforms.tEquirect.value=e;const r=new G(i,s),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=He),new Bf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class sl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(t),this.near=e,this.far=n}clone(){return new sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Po extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new P;class ol{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ol(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Yl=new P,ql=new xe,jl=new xe,Vf=new P,Kl=new oe,Jo=new P,ya=new Qn,Zl=new oe,Ma=new Or;class Gf extends G{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jo),this.boundingSphere.expandByPoint(Jo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1&&(Zl.copy(i).invert(),Ma.copy(t.ray).applyMatrix4(Zl),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ma)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ql.fromBufferAttribute(i.attributes.skinIndex,t),jl.fromBufferAttribute(i.attributes.skinWeight,t),Yl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=jl.getComponent(s);if(r!==0){const a=ql.getComponent(s);Kl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vf.copy(Yl).applyMatrix4(Kl),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Su extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Io extends je{constructor(t=null,e=1,n=1,i,s,r,a,c,l=nn,h=nn,u,d){super(null,r,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $l=new oe,Hf=new oe;class rl{constructor(t=[],e=[]){this.uuid=Hn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new oe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:Hf;$l.multiplyMatrices(a,e[s]),$l.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new rl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Io(e,t,t,yn,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Su),this.bones.push(r),this.boneInverses.push(new oe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const r=e[i];t.bones.push(r.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Tn extends Pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new oe,Jl=new oe,Qo=[],Ql=new Ti,Wf=new oe,so=new G,oo=new Qn;class Xe extends G{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Ql.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),oo.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),t.ray.intersectsSphere(oo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,_s),Jl.multiplyMatrices(n,_s),so.matrixWorld=Jl,so.raycast(t,Qo);for(let r=0,a=Qo.length;r<a;r++){const c=Qo[r];c.instanceId=s,c.object=this,e.push(c)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(i*this.count),i,this.count,$c,Gn));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const wa=new P,Xf=new P,Yf=new ae;class $i{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wa.subVectors(n,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yf.getNormalMatrix(t),i=this.coplanarPoint(wa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new Qn,tr=new P;class al{constructor(t=new $i,e=new $i,n=new $i,i=new $i,s=new $i,r=new $i){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){const n=this.planes,i=t.elements,s=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],x=i[13],M=i[14],y=i[15];if(n[0].setComponents(c-s,d-l,g-f,y-p).normalize(),n[1].setComponents(c+s,d+l,g+f,y+p).normalize(),n[2].setComponents(c+r,d+h,g+m,y+x).normalize(),n[3].setComponents(c-r,d-h,g-m,y-x).normalize(),n[4].setComponents(c-a,d-u,g-v,y-M).normalize(),e===gi)n[5].setComponents(c+a,d+u,g+v,y+M).normalize();else if(e===Pr)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(tr.x=i.normal.x>0?t.max.x:t.min.x,tr.y=i.normal.y>0?t.max.y:t.min.y,tr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bu extends Wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ir=new P,Dr=new P,th=new oe,ro=new Or,er=new Qn,Sa=new P,eh=new P;class cl extends Ae{constructor(t=new Ce,e=new bu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ir.fromBufferAttribute(e,i-1),Dr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ir.distanceTo(Dr);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(i),er.radius+=s,t.ray.intersectsSphere(er)===!1)return;th.copy(i).invert(),ro.copy(t.ray).applyMatrix4(th);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=h.getX(v),x=h.getX(v+1),M=nr(this,t,ro,c,p,x);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=nr(this,t,ro,c,v,g);p&&e.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=nr(this,t,ro,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=nr(this,t,ro,c,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nr(o,t,e,n,i,s){const r=o.geometry.attributes.position;if(Ir.fromBufferAttribute(r,i),Dr.fromBufferAttribute(r,s),e.distanceSqToSegment(Ir,Dr,Sa,eh)>n)return;Sa.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Sa);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const nh=new P,ih=new P;class qf extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nh.distanceTo(ih);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jf extends cl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Tu extends Wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sh=new oe,Ic=new Or,ir=new Qn,sr=new P;class Kf extends Ae{constructor(t=new Ce,e=new Tu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(i),ir.radius+=s,t.ray.intersectsSphere(ir)===!1)return;sh.copy(i).invert(),Ic.copy(t.ray).applyMatrix4(sh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=d,v=f;m<v;m++){const g=l.getX(m);sr.fromBufferAttribute(u,g),oh(sr,g,c,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,v=f;m<v;m++)sr.fromBufferAttribute(u,m),oh(sr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function oh(o,t,e,n,i,s,r){const a=Ic.distanceSqToPoint(o);if(a<e){const c=new P;Ic.closestPointToPoint(o,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Jt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Pn extends je{constructor(t,e,n,i,s,r,a,c,l){super(t,e,n,i,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ll extends je{constructor(t,e,n,i,s,r,a,c,l,h=es){if(h!==es&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Oi),n===void 0&&h===Fs&&(n=Us),super(null,i,s,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),c=e||(r.isVector2?new It:new P);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],r=[],a=new P,c=new oe;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ce(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ce(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hl extends ti{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zf extends hl{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let o=0,t=0,e=0,n=0;function i(s,r,a,c){o=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){i(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,u){let d=(r-s)/l-(a-s)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const or=new P,ba=new ul,Ta=new ul,Aa=new ul;class Au extends ti{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(or.subVectors(i[0],i[1]).add(i[0]),l=or);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(or.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ba.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,v,g),Ta.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,v,g),Aa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ta.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Aa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ba.calc(c),Ta.calc(c),Aa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rh(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,c=o*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*o+e}function $f(o,t){const e=1-o;return e*e*t}function Jf(o,t){return 2*(1-o)*o*t}function Qf(o,t){return o*o*t}function _o(o,t,e,n){return $f(o,t)+Jf(o,e)+Qf(o,n)}function tp(o,t){const e=1-o;return e*e*e*t}function ep(o,t){const e=1-o;return 3*e*e*o*t}function np(o,t){return 3*(1-o)*o*o*t}function ip(o,t){return o*o*o*t}function yo(o,t,e,n,i){return tp(o,t)+ep(o,e)+np(o,n)+ip(o,i)}class Eu extends ti{constructor(t=new It,e=new It,n=new It,i=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new It){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(yo(t,i.x,s.x,r.x,a.x),yo(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sp extends ti{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(yo(t,i.x,s.x,r.x,a.x),yo(t,i.y,s.y,r.y,a.y),yo(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cu extends ti{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class op extends ti{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends ti{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(_o(t,i.x,s.x,r.x),_o(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rp extends ti{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(_o(t,i.x,s.x,r.x),_o(t,i.y,s.y,r.y),_o(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pu extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(rh(a,c.x,l.x,h.x,u.x),rh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new It().fromArray(i))}return this}}var ah=Object.freeze({__proto__:null,ArcCurve:Zf,CatmullRomCurve3:Au,CubicBezierCurve:Eu,CubicBezierCurve3:sp,EllipseCurve:hl,LineCurve:Cu,LineCurve3:op,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:rp,SplineCurve:Pu});class ap extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ah[i.type]().fromJSON(i))}return this}}class cp extends ap{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Cu(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Ru(this.currentPoint.clone(),new It(t,e),new It(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new Eu(this.currentPoint.clone(),new It(t,e),new It(n,i),new It(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,r,a,c),this}absellipse(t,e,n,i,s,r,a,c){const l=new hl(t,e,n,i,s,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class kr extends Ce{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ce(i,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],h=1/e,u=new P,d=new It,f=new P,m=new P,v=new P;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=e;x++){const M=n+x*h*i,y=Math.sin(M),R=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*R,r.push(u.x,u.y,u.z),d.x=x/e,d.y=w/(t.length-1),a.push(d.x,d.y);const A=c[3*w+0]*y,T=c[3*w+1],b=c[3*w+0]*R;l.push(A,T,b)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const y=M+x*t.length,R=y,w=y+t.length,A=y+t.length+1,T=y+1;s.push(R,w,T),s.push(A,T,w)}this.setIndex(s),this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kr(t.points,t.segments,t.phiStart,t.phiLength)}}class _i extends kr{constructor(t=1,e=1,n=4,i=8){const s=new cp;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new _i(t.radius,t.length,t.capSegments,t.radialSegments)}}class Zt extends Ce{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function x(){const y=new P,R=new P;let w=0;const A=(e-t)/n;for(let T=0;T<=s;T++){const b=[],S=T/s,C=S*(e-t)+t;for(let U=0;U<=i;U++){const N=U/i,z=N*c+a,D=Math.sin(z),_=Math.cos(z);R.x=C*D,R.y=-S*n+g,R.z=C*_,u.push(R.x,R.y,R.z),y.set(D,A,_).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-S),b.push(m++)}v.push(b)}for(let T=0;T<i;T++)for(let b=0;b<s;b++){const S=v[b][T],C=v[b+1][T],U=v[b+1][T+1],N=v[b][T+1];(t>0||b!==0)&&(h.push(S,C,N),w+=3),(e>0||b!==s-1)&&(h.push(C,U,N),w+=3)}l.addGroup(p,w,0),p+=w}function M(y){const R=m,w=new It,A=new P;let T=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const C=m;for(let U=0;U<=i;U++){const z=U/i*c+a,D=Math.cos(z),_=Math.sin(z);A.x=b*_,A.y=g*S,A.z=b*D,u.push(A.x,A.y,A.z),d.push(0,S,0),w.x=D*.5+.5,w.y=_*.5*S+.5,f.push(w.x,w.y),m++}for(let U=0;U<i;U++){const N=R+U,z=C+U;y===!0?h.push(z,z+1,N):h.push(z+1,z,N),T+=3}l.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ge extends Zt{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ge(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Do extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),l(n),h(),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(s.slice(),3)),this.setAttribute("uv",new ie(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new P,y=new P,R=new P;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],y),f(e[w+2],R),c(M,y,R,x)}function c(x,M,y,R){const w=R+1,A=[];for(let T=0;T<=w;T++){A[T]=[];const b=x.clone().lerp(y,T/w),S=M.clone().lerp(y,T/w),C=w-T;for(let U=0;U<=C;U++)U===0&&T===w?A[T][U]=b:A[T][U]=b.clone().lerp(S,U/C)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){const S=Math.floor(b/2);b%2===0?(d(A[T][S+1]),d(A[T+1][S]),d(A[T][S])):(d(A[T][S+1]),d(A[T+1][S+1]),d(A[T+1][S]))}}function l(x){const M=new P;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(x),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){const x=new P;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const y=g(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;r.push(y,1-R)}m(),u()}function u(){for(let x=0;x<r.length;x+=6){const M=r[x+0],y=r[x+2],R=r[x+4],w=Math.max(M,y,R),A=Math.min(M,y,R);w>.9&&A<.1&&(M<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),R<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,M){const y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){const x=new P,M=new P,y=new P,R=new P,w=new It,A=new It,T=new It;for(let b=0,S=0;b<s.length;b+=9,S+=6){x.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),w.set(r[S+0],r[S+1]),A.set(r[S+2],r[S+3]),T.set(r[S+4],r[S+5]),R.copy(x).add(M).add(y).divideScalar(3);const C=g(R);v(w,S+0,x,C),v(A,S+2,M,C),v(T,S+4,y,C)}}function v(x,M,y,R){R<0&&x.x===1&&(r[M]=x.x-1),y.x===0&&y.z===0&&(r[M]=R/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.vertices,t.indices,t.radius,t.details)}}class Vr extends Do{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vr(t.radius,t.detail)}}class Gr extends Do{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gr(t.radius,t.detail)}}class Xn extends Do{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xn(t.radius,t.detail)}}class ln extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*d-r;for(let M=0;M<l;M++){const y=M*u-s;m.push(y,-x,0),v.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,y=x+l*(p+1),R=x+1+l*(p+1),w=x+1+l*p;f.push(M,y,w),f.push(y,R,w)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Hr extends Ce{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new P,m=new It;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=s+g/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const x=p+g,M=x,y=x+n+1,R=x+n+2,w=x+1;a.push(M,y,w),a.push(y,R,w)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class se extends Ce{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new P,d=new P,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const w=R/e;u.x=-t*Math.cos(i+w*s)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(i+w*s)*Math.sin(r+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(w+y,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],y=h[p][x],R=h[p+1][x],w=h[p+1][x+1];(p!==0||r>0)&&f.push(M,y,w),(p!==n-1||c<Math.PI)&&f.push(y,R,w)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rn extends Ce{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const v=m/i*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;r.push(v,g,x),r.push(g,p,x)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class he extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ei extends he{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lp extends Wn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new tt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Lr extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hp extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function rr(o,t,e){return!o||!e&&o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function up(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function dp(o){function t(i,s){return o[i]-o[s]}const e=o.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ch(o,t,e){const n=o.length,i=new o.constructor(n);for(let s=0,r=0;r!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[r++]=o[a+c]}return i}function Iu(o,t,e,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(t.push(s.time),e.push.apply(e,r)),s=o[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(t.push(s.time),r.toArray(e,e.length)),s=o[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(t.push(s.time),e.push(r)),s=o[i++];while(s!==void 0)}class Lo{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let r;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}r=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fp extends Lo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bs,endingEnd:bs}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,r=t+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ts:s=t,a=2*e-n;break;case Er:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ts:r=t,c=2*n-e;break;case Er:r=1,c=n+i[1]-i[0];break;default:r=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let R=0;R!==a;++R)s[R]=p*r[h+R]+x*r[l+R]+M*r[c+R]+y*r[u+R];return s}}class Du extends Lo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[c+d]*h;return s}}class pp extends Lo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ni{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fp(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(i!==void 0&&up(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ta,s=t.length-1;let r=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Co;class Ws extends ni{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Eo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Lu extends ni{}Lu.prototype.ValueTypeName="color";class Os extends ni{}Os.prototype.ValueTypeName="number";class mp extends Lo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(s,0,r,l-a,r,l,c);return s}}class ks extends ni{InterpolantFactoryMethodLinear(t){return new mp(this.times,this.values,this.getValueSize(),t)}}ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends ni{constructor(t,e,n){super(t,e,n)}}Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Eo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends ni{}Vs.prototype.ValueTypeName="vector";class Dc{constructor(t="",e=-1,n=[],i=el){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Hn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(vp(n[r]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,r=n.length;s!==r;++s)e.push(ni.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,r=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=dp(c);c=ch(c,1,h),l=ch(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new Os(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,v){if(f.length!==0){const g=[],p=[];Iu(f,g,p,m),g.length!==0&&v.push(new u(d,g,p))}},i=[],s=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(const v in f){const g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){const M=d[m];g.push(M.time),p.push(M.morphTarget===v?1:0)}i.push(new Os(".morphTargetInfluence["+v+"]",g,p))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(Vs,f+".position",d,"pos",i),n(ks,f+".quaternion",d,"rot",i),n(Vs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function gp(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return Vs;case"color":return Lu;case"quaternion":return ks;case"bool":case"boolean":return Ws;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function vp(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=gp(o.type);if(o.times===void 0){const e=[],n=[];Iu(o.keys,e,n,"value"),o.times=e,o.values=n}return t.parse!==void 0?t.parse(o):new t(o.name,o.times,o.values,o.interpolation)}const Ui={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class xp{constructor(t,e,n){const i=this;let s=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const _p=new xp;class Ys{constructor(t){this.manager=t!==void 0?t:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const li={};class yp extends Error{constructor(t,e){super(t),this.response=e}}class Nu extends Ys{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Ui.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(li[t]!==void 0){li[t].push({onLoad:e,onProgress:n,onError:i});return}li[t]=[],li[t].push({onLoad:e,onProgress:n,onError:i});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=li[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let w=0,A=h.length;w<A;w++){const T=h[w];T.onProgress&&T.onProgress(R)}p.enqueue(y),x()}},M=>{p.error(M)})}}});return new Response(g)}else throw new yp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ui.add(t,l);const h=li[t];delete li[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=li[t];if(h===void 0)throw this.manager.itemError(t),l;delete li[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Mp extends Ys{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Ui.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=Ro("img");function c(){h(),Ui.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class wp extends Ys{constructor(t){super(t)}load(t,e,n,i){const s=new je,r=new Mp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Wr extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Sp extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ea=new oe,lh=new P,hh=new P;class dl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(lh),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class bp extends dl{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=zs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Tp extends Wr{constructor(t,e,n=0,i=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new bp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const uh=new oe,ao=new P,Ca=new P;class Ap extends dl{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ao.setFromMatrixPosition(t.matrixWorld),n.position.copy(ao),Ca.copy(n.position),Ca.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ca),n.updateMatrixWorld(),i.makeTranslation(-ao.x,-ao.y,-ao.z),uh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh)}}class fl extends Wr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xr extends Mu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ep extends dl{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pl extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ep}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mo{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Uu extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Cp extends Ys{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Ui.get(t);if(r!==void 0){if(s.manager.itemStart(t),r.then){r.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ui.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Ui.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Ui.add(t,c),s.manager.itemStart(t)}}class Rp extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=dh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function dh(){return performance.now()}class Ip{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,r;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-s,e)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,r=i;s!==r;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)t[e+r]=t[n+r]}_slerp(t,e,n,i){cn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const r=this._workIndex*s;cn.multiplyQuaternionsFlat(t,r,t,e,t,n),cn.slerpFlat(t,e,t,e,t,r,i)}_lerp(t,e,n,i,s){const r=1-i;for(let a=0;a!==s;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let r=0;r!==s;++r){const a=e+r;t[a]=t[a]+t[n+r]*i}}}const ml="\\[\\]\\.:\\/",Dp=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",Lp="[^"+ml.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",gl),Up=/(WCOD+)?/.source.replace("WCOD",Lp),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),zp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),Bp=new RegExp("^"+Np+Up+Fp+zp+"$"),Op=["material","materials","bones","map"];class kp{constructor(t,e,n){const i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Me{constructor(t,e,n){this.path=e,this.parsedPath=n||Me.parseTrackName(e),this.node=Me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Me.Composite(t,e,n):new Me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){const e=Bp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Op.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=Me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[i];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Me.Composite=kp;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Vp{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,r=s.length,a=new Array(r),c={endingStart:bs,endingEnd:bs};for(let l=0;l!==r;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ud,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,r=s/i,a=i/s;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const c=(t-s)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case zd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(r),l[h].accumulateAdditive(a);break;case el:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(r),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const r=n===Fd;if(t===0)return s===-1?i:r&&(s&1)===1?e-i:i;if(n===Nd){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(r&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ts,i.endingEnd=Ts):(t?i.endingStart=this.zeroSlopeAtStart?Ts:bs:i.endingStart=Er,e?i.endingEnd=this.zeroSlopeAtEnd?Ts:bs:i.endingEnd=Er)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=s,c[0]=e,a[1]=s+t,c[1]=n,this}}const Gp=new Float32Array(1);class Hp extends is{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let m=h[f];if(m!==void 0)++m.referenceCount,r[u]=m;else{if(m=r[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;m=new Ip(Me.create(n,f,v),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),r[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let r=s[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,r=this._actionsByClip,a=r[s],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],c.length===0&&delete r[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let r=i[e];r===void 0&&(r={},i[e]=r),r[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[s],Object.keys(a).length===0&&delete r[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Du(new Float32Array(2),new Float32Array(2),1,Gp),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let r=typeof t=="string"?Dc.findByName(i,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=el),c!==void 0){const u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const h=new Vp(this,r,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Dc.findByName(n,t):t,r=s?s.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,s,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const r=s.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const h=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const r in s){const a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function fh(o,t,e,n){const i=Wp(n);switch(e){case ou:return o*t;case au:return o*t;case cu:return o*t*2;case $c:return o*t/i.components*i.byteLength;case Jc:return o*t/i.components*i.byteLength;case lu:return o*t*2/i.components*i.byteLength;case Qc:return o*t*2/i.components*i.byteLength;case ru:return o*t*3/i.components*i.byteLength;case yn:return o*t*4/i.components*i.byteLength;case tl:return o*t*4/i.components*i.byteLength;case xr:case _r:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sc:case rc:return Math.max(o,16)*Math.max(t,8)/4;case ic:case oc:return Math.max(o,8)*Math.max(t,8)/2;case ac:case cc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case lc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case wr:case bc:case Tc:return Math.ceil(o/4)*Math.ceil(t/4)*16;case hu:case Ac:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ec:case Cc:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wp(o){switch(o){case Si:case nu:return{byteLength:1,components:1};case Ao:case iu:case Vi:return{byteLength:2,components:1};case Kc:case Zc:return{byteLength:2,components:4};case Oi:case jc:case Gn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fu(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Xp(o){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=o.createBuffer();o.bindBuffer(c,d),o.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=o.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=o.SHORT;else if(l instanceof Uint32Array)f=o.UNSIGNED_INT;else if(l instanceof Int32Array)f=o.INT;else if(l instanceof Int8Array)f=o.BYTE;else if(l instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(o.bindBuffer(l,a),u.length===0)o.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];o.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(o.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:r}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,m0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,v0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,B0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,W0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,X0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qm=`#define DISTANCE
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
}`,tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,vg=`#define TOON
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
}`,xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,wg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Yp,alphahash_pars_fragment:qp,alphamap_fragment:jp,alphamap_pars_fragment:Kp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Jp,aomap_pars_fragment:Qp,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:o0,bumpmap_pars_fragment:r0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:v0,displacementmap_pars_vertex:x0,displacementmap_vertex:_0,emissivemap_fragment:y0,emissivemap_pars_fragment:M0,colorspace_fragment:w0,colorspace_pars_fragment:S0,envmap_fragment:b0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:B0,envmap_vertex:C0,fog_vertex:R0,fog_pars_vertex:P0,fog_fragment:I0,fog_pars_fragment:D0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:z0,lights_toon_fragment:O0,lights_toon_pars_fragment:k0,lights_phong_fragment:V0,lights_phong_pars_fragment:G0,lights_physical_fragment:H0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:Y0,lights_fragment_end:q0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:$0,map_fragment:J0,map_pars_fragment:Q0,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:om,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:cm,normal_fragment_begin:lm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:vm,iridescence_pars_fragment:xm,opaque_fragment:_m,packing:ym,premultiplied_alpha_fragment:Mm,project_vertex:wm,dithering_fragment:Sm,dithering_pars_fragment:bm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Cm,shadowmap_vertex:Rm,shadowmask_pars_fragment:Pm,skinbase_vertex:Im,skinning_pars_vertex:Dm,skinning_vertex:Lm,skinnormal_vertex:Nm,specularmap_fragment:Um,specularmap_pars_fragment:Fm,tonemapping_fragment:zm,tonemapping_pars_fragment:Bm,transmission_fragment:Om,transmission_pars_fragment:km,uv_pars_fragment:Vm,uv_pars_vertex:Gm,uv_vertex:Hm,worldpos_vertex:Wm,background_vert:Xm,background_frag:Ym,backgroundCube_vert:qm,backgroundCube_frag:jm,cube_vert:Km,cube_frag:Zm,depth_vert:$m,depth_frag:Jm,distanceRGBA_vert:Qm,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:og,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:vg,meshtoon_frag:xg,points_vert:_g,points_frag:yg,shadow_vert:Mg,shadow_frag:wg,sprite_vert:Sg,sprite_frag:bg},Bt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},jn={basic:{uniforms:mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new tt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:mn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:mn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new tt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:mn([Bt.points,Bt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:mn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:mn([Bt.common,Bt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:mn([Bt.sprite,Bt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:mn([Bt.common,Bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:mn([Bt.lights,Bt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};jn.physical={uniforms:mn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const ar={r:0,b:0,g:0},ji=new Yn,Tg=new oe;function Ag(o,t,e,n,i,s,r){const a=new tt(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const R=m(M);R===null?p(a,c):R&&R.isColor&&(p(R,1),y=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(M,y){const R=m(y);R&&(R.isCubeTexture||R.mapping===Br)?(h===void 0&&(h=new G(new ue(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Bs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(ji)),h.material.toneMapped=me.getTransfer(R.colorSpace)!==Ee,(u!==R||d!==R.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new G(new ln(2,2),new ze({name:"BackgroundMaterial",uniforms:Bs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=me.getTransfer(R.colorSpace)!==Ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==o.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=o.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(ar,yu(o)),n.buffers.color.setClear(ar.r,ar.g,ar.b,y,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:g,dispose:x}}function Eg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(S,C,U,N,z){let D=!1;const _=u(N,U,C);s!==_&&(s=_,l(s.object)),D=f(S,N,U,z),D&&m(S,N,U,z),z!==null&&t.update(z,o.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,y(S,C,U,N),z!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return o.createVertexArray()}function l(S){return o.bindVertexArray(S)}function h(S){return o.deleteVertexArray(S)}function u(S,C,U){const N=U.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let D=z[C.id];D===void 0&&(D={},z[C.id]=D);let _=D[N];return _===void 0&&(_=d(c()),D[N]=_),_}function d(S){const C=[],U=[],N=[];for(let z=0;z<e;z++)C[z]=0,U[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,C,U,N){const z=s.attributes,D=C.attributes;let _=0;const O=U.getAttributes();for(const k in O)if(O[k].location>=0){const lt=z[k];let ht=D[k];if(ht===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor)),lt===void 0||lt.attribute!==ht||ht&&lt.data!==ht.data)return!0;_++}return s.attributesNum!==_||s.index!==N}function m(S,C,U,N){const z={},D=C.attributes;let _=0;const O=U.getAttributes();for(const k in O)if(O[k].location>=0){let lt=D[k];lt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));const ht={};ht.attribute=lt,lt&&lt.data&&(ht.data=lt.data),z[k]=ht,_++}s.attributes=z,s.attributesNum=_,s.index=N}function v(){const S=s.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const U=s.newAttributes,N=s.enabledAttributes,z=s.attributeDivisors;U[S]=1,N[S]===0&&(o.enableVertexAttribArray(S),N[S]=1),z[S]!==C&&(o.vertexAttribDivisor(S,C),z[S]=C)}function x(){const S=s.newAttributes,C=s.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==S[U]&&(o.disableVertexAttribArray(U),C[U]=0)}function M(S,C,U,N,z,D,_){_===!0?o.vertexAttribIPointer(S,C,U,z,D):o.vertexAttribPointer(S,C,U,N,z,D)}function y(S,C,U,N){v();const z=N.attributes,D=U.getAttributes(),_=C.defaultAttributeValues;for(const O in D){const k=D[O];if(k.location>=0){let st=z[O];if(st===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const lt=st.normalized,ht=st.itemSize,Mt=t.get(st);if(Mt===void 0)continue;const wt=Mt.buffer,$=Mt.type,H=Mt.bytesPerElement,J=$===o.INT||$===o.UNSIGNED_INT||st.gpuType===jc;if(st.isInterleavedBufferAttribute){const Q=st.data,at=Q.stride,ft=st.offset;if(Q.isInstancedInterleavedBuffer){for(let X=0;X<k.locationSize;X++)p(k.location+X,Q.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let X=0;X<k.locationSize;X++)g(k.location+X);o.bindBuffer(o.ARRAY_BUFFER,wt);for(let X=0;X<k.locationSize;X++)M(k.location+X,ht/k.locationSize,$,lt,at*H,(ft+ht/k.locationSize*X)*H,J)}else{if(st.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,st.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Q=0;Q<k.locationSize;Q++)g(k.location+Q);o.bindBuffer(o.ARRAY_BUFFER,wt);for(let Q=0;Q<k.locationSize;Q++)M(k.location+Q,ht/k.locationSize,$,lt,ht*H,ht/k.locationSize*Q*H,J)}}else if(_!==void 0){const lt=_[O];if(lt!==void 0)switch(lt.length){case 2:o.vertexAttrib2fv(k.location,lt);break;case 3:o.vertexAttrib3fv(k.location,lt);break;case 4:o.vertexAttrib4fv(k.location,lt);break;default:o.vertexAttrib1fv(k.location,lt)}}}}x()}function R(){T();for(const S in n){const C=n[S];for(const U in C){const N=C[U];for(const z in N)h(N[z].object),delete N[z];delete C[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const U in C){const N=C[U];for(const z in N)h(N[z].object),delete N[z];delete C[U]}delete n[S.id]}function A(S){for(const C in n){const U=n[C];if(U[S.id]===void 0)continue;const N=U[S.id];for(const z in N)h(N[z].object),delete N[z];delete U[S.id]}}function T(){b(),r=!0,s!==i&&(s=i,l(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Cg(o,t,e){let n;function i(l){n=l}function s(l,h){o.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(o.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)r(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rg(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==yn&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const T=A===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Si&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gn&&!T)}function c(A){if(A==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,w=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:R,maxSamples:w}}function Pg(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new $i,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=o.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const x=s?0:n,M=x*4;let y=p.clippingState||null;c.value=y,y=h(m,d,M,f);for(let R=0;R!==M;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)r.copy(u[M]).applyMatrix4(x,a),r.normal.toArray(g,y),g[y+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Ig(o){let t=new WeakMap;function e(r,a){return a===ec?r.mapping=Ls:a===nc&&(r.mapping=Ns),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ec||a===nc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Of(c.height);return l.fromEquirectangularTexture(o,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const As=4,ph=[.125,.215,.35,.446,.526,.582],ts=20,Ra=new Xr,mh=new tt;let Pa=null,Ia=0,Da=0,La=!1;const Ji=(1+Math.sqrt(5))/2,ys=1/Ji,gh=[new P(-Ji,ys,0),new P(Ji,ys,0),new P(-ys,0,Ji),new P(ys,0,Ji),new P(0,Ji,-ys),new P(0,Ji,ys),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Ia,Da),this._renderer.xr.enabled=La,t.scissorTest=!1,cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:Vi,format:yn,colorSpace:Mn,depthBuffer:!1},i=vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dg(s)),this._blurMaterial=Lg(s,t,e)}return i}_compileMaterial(t){const e=new G(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,i){const a=new _n(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(mh),h.toneMapping=vi,h.autoClear=!1;const f=new tn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new G(new ue,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(mh),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;cr(i,x*M,p>2?M:0,M,M),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ls||t.mapping===Ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new G(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;cr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gh[(i-s-1)%gh.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new G(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ts-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):ts;g>ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ts}`);const p=[];let x=0;for(let A=0;A<ts;++A){const T=A/v,b=Math.exp(-T*T/2);p.push(b),A===0?x+=b:A<g&&(x+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;const y=this._sizeLods[i],R=3*y*(i>M-As?i-M+As:0),w=4*(this._cubeSize-y);cr(e,R,w,3*y,2*y),c.setRenderTarget(e),c.render(u,Ra)}}function Dg(o){const t=[],e=[],n=[];let i=o;const s=o-As+1+ph.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>o-As?c=ph[r-o+As-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,T=w>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];x.set(b,v*m*w),M.set(d,g*m*w);const S=[w,w,w,w,w,w];y.set(S,p*m*w)}const R=new Ce;R.setAttribute("position",new Pe(x,v)),R.setAttribute("uv",new Pe(M,g)),R.setAttribute("faceIndex",new Pe(y,p)),t.push(R),i>As&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vh(o,t,e){const n=new bi(o,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Lg(o,t,e){const n=new Float32Array(ts),i=new P(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function xh(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function _h(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ng(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ec||c===nc,h=c===Ls||c===Ns;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Lc(o)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Lc(o)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ug(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fg(o,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let M=0,y=x.length;M<y;M+=3){const R=x[M+0],w=x[M+1],A=x[M+2];d.push(R,w,w,A,A,R)}}else if(m!==void 0){const x=m.array;v=m.version;for(let M=0,y=x.length/3-1;M<y;M+=3){const R=M+0,w=M+1,A=M+2;d.push(R,w,w,A,A,R)}}else return;const g=new(fu(d)?_u:xu)(d,1);g.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function zg(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function c(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function l(d,f,m){m!==0&&(o.drawElementsInstanced(n,f,s,d*r,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bg(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Og(o,t,e){const n=new WeakMap,i=new xe;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let R=a.attributes.position.count*y,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*w*4*u),T=new mu(A,R,w,u);T.type=Gn,T.needsUpdate=!0;const b=y*4;for(let C=0;C<u;C++){const U=p[C],N=x[C],z=M[C],D=R*w*4*C;for(let _=0;_<U.count;_++){const O=_*b;m===!0&&(i.fromBufferAttribute(U,_),A[D+O+0]=i.x,A[D+O+1]=i.y,A[D+O+2]=i.z,A[D+O+3]=0),v===!0&&(i.fromBufferAttribute(N,_),A[D+O+4]=i.x,A[D+O+5]=i.y,A[D+O+6]=i.z,A[D+O+7]=0),g===!0&&(i.fromBufferAttribute(z,_),A[D+O+8]=i.x,A[D+O+9]=i.y,A[D+O+10]=i.z,A[D+O+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new It(R,w)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(o,"morphTargetBaseInfluence",v),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function kg(o,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}const zu=new je,yh=new ll(1,1),Bu=new mu,Ou=new yf,ku=new wu,Mh=[],wh=[],Sh=new Float32Array(16),bh=new Float32Array(9),Th=new Float32Array(4);function qs(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Mh[i];if(s===void 0&&(s=new Float32Array(i),Mh[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Ke(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function Ze(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Yr(o,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Vg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Gg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;o.uniform2fv(this.addr,t),Ze(e,t)}}function Hg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;o.uniform3fv(this.addr,t),Ze(e,t)}}function Wg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;o.uniform4fv(this.addr,t),Ze(e,t)}}function Xg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Th.set(n),o.uniformMatrix2fv(this.addr,!1,Th),Ze(e,n)}}function Yg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;bh.set(n),o.uniformMatrix3fv(this.addr,!1,bh),Ze(e,n)}}function qg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Sh.set(n),o.uniformMatrix4fv(this.addr,!1,Sh),Ze(e,n)}}function jg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Kg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;o.uniform2iv(this.addr,t),Ze(e,t)}}function Zg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;o.uniform3iv(this.addr,t),Ze(e,t)}}function $g(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;o.uniform4iv(this.addr,t),Ze(e,t)}}function Jg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Qg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;o.uniform2uiv(this.addr,t),Ze(e,t)}}function tv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;o.uniform3uiv(this.addr,t),Ze(e,t)}}function ev(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;o.uniform4uiv(this.addr,t),Ze(e,t)}}function nv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(yh.compareFunction=du,s=yh):s=zu,e.setTexture2D(t||s,i)}function iv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ou,i)}function sv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ku,i)}function ov(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bu,i)}function rv(o){switch(o){case 5126:return Vg;case 35664:return Gg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return Yg;case 35676:return qg;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Zg;case 35669:case 35673:return $g;case 5125:return Jg;case 36294:return Qg;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return ov}}function av(o,t){o.uniform1fv(this.addr,t)}function cv(o,t){const e=qs(t,this.size,2);o.uniform2fv(this.addr,e)}function lv(o,t){const e=qs(t,this.size,3);o.uniform3fv(this.addr,e)}function hv(o,t){const e=qs(t,this.size,4);o.uniform4fv(this.addr,e)}function uv(o,t){const e=qs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function dv(o,t){const e=qs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function fv(o,t){const e=qs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function pv(o,t){o.uniform1iv(this.addr,t)}function mv(o,t){o.uniform2iv(this.addr,t)}function gv(o,t){o.uniform3iv(this.addr,t)}function vv(o,t){o.uniform4iv(this.addr,t)}function xv(o,t){o.uniform1uiv(this.addr,t)}function _v(o,t){o.uniform2uiv(this.addr,t)}function yv(o,t){o.uniform3uiv(this.addr,t)}function Mv(o,t){o.uniform4uiv(this.addr,t)}function wv(o,t,e){const n=this.cache,i=t.length,s=Yr(e,i);Ke(n,s)||(o.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||zu,s[r])}function Sv(o,t,e){const n=this.cache,i=t.length,s=Yr(e,i);Ke(n,s)||(o.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Ou,s[r])}function bv(o,t,e){const n=this.cache,i=t.length,s=Yr(e,i);Ke(n,s)||(o.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||ku,s[r])}function Tv(o,t,e){const n=this.cache,i=t.length,s=Yr(e,i);Ke(n,s)||(o.uniform1iv(this.addr,s),Ze(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Bu,s[r])}function Av(o){switch(o){case 5126:return av;case 35664:return cv;case 35665:return lv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return vv;case 5125:return xv;case 36294:return _v;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Tv}}class Ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rv(e.type)}}class Cv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Av(e.type)}}class Rv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function Ah(o,t){o.seq.push(t),o.map[t.id]=t}function Pv(o,t,e){const n=o.name,i=n.length;for(Na.lastIndex=0;;){const s=Na.exec(n),r=Na.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Ah(e,l===void 0?new Ev(a,o,t):new Cv(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new Rv(a),Ah(e,u)),e=u}}}class Sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Pv(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Eh(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const Iv=37297;let Dv=0;function Lv(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Ch=new ae;function Nv(o){me._getMatrix(Ch,me.workingColorSpace,o);const t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(o)){case Rr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Rh(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Lv(o.getShaderSource(t),r)}else return i}function Uv(o,t){const e=Nv(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fv(o,t){let e;switch(t){case Ed:e="Linear";break;case Cd:e="Reinhard";break;case Rd:e="Cineon";break;case Qh:e="ACESFilmic";break;case Id:e="AgX";break;case Dd:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lr=new P;function zv(){me.getLuminanceCoefficients(lr);const o=lr.x.toFixed(4),t=lr.y.toFixed(4),e=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Ov(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kv(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function po(o){return o!==""}function Ph(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(o){return o.replace(Vv,Hv)}const Gv=new Map;function Hv(o,t){let e=le[t];if(e===void 0){const n=Gv.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}const Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(o){return o.replace(Wv,Xv)}function Xv(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lh(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yv(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function qv(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ls:case Ns:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function Kv(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Ad:t="ENVMAP_BLENDING_ADD";break}return t}function Zv(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $v(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Yv(e),l=qv(e),h=jv(e),u=Kv(e),d=Zv(e),f=Bv(e),m=Ov(s),v=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?le.tonemapping_pars_fragment:"",e.toneMapping!==vi?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),r=Nc(r),r=Ph(r,e),r=Ih(r,e),a=Nc(a),a=Ph(a,e),a=Ih(a,e),r=Dh(r),a=Dh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+r,y=x+p+a,R=Eh(i,i.VERTEX_SHADER,M),w=Eh(i,i.FRAGMENT_SHADER,y);i.attachShader(v,R),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(C){if(o.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(R).trim(),z=i.getShaderInfoLog(w).trim();let D=!0,_=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(D=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,R,w);else{const O=Rh(i,R,"vertex"),k=Rh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+O+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||z==="")&&(_=!1);_&&(C.diagnostics={runnable:D,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:z,prefix:p}})}i.deleteShader(R),i.deleteShader(w),T=new Sr(i,v),b=kv(i,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,Iv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let Jv=0;class Qv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tx(t),e.set(t,n)),n}}class tx{constructor(t){this.id=Jv++,this.code=t,this.usedTimes=0}}function ex(o,t,e,n,i,s,r){const a=new gu,c=new Qv,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,C,U,N){const z=U.fog,D=N.geometry,_=b.isMeshStandardMaterial?U.environment:null,O=(b.isMeshStandardMaterial?e:t).get(b.envMap||_),k=O&&O.mapping===Br?O.image.height:null,st=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const lt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ht=lt!==void 0?lt.length:0;let Mt=0;D.morphAttributes.position!==void 0&&(Mt=1),D.morphAttributes.normal!==void 0&&(Mt=2),D.morphAttributes.color!==void 0&&(Mt=3);let wt,$,H,J;if(st){const ve=jn[st];wt=ve.vertexShader,$=ve.fragmentShader}else wt=b.vertexShader,$=b.fragmentShader,c.update(b),H=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);const Q=o.getRenderTarget(),at=o.state.buffers.depth.getReversed(),ft=N.isInstancedMesh===!0,X=N.isBatchedMesh===!0,K=!!b.map,ot=!!b.matcap,St=!!O,B=!!b.aoMap,Kt=!!b.lightMap,Pt=!!b.bumpMap,Rt=!!b.normalMap,Et=!!b.displacementMap,te=!!b.emissiveMap,Wt=!!b.metalnessMap,L=!!b.roughnessMap,E=b.anisotropy>0,Z=b.clearcoat>0,nt=b.dispersion>0,pt=b.iridescence>0,j=b.sheen>0,gt=b.transmission>0,yt=E&&!!b.anisotropyMap,bt=Z&&!!b.clearcoatMap,Yt=Z&&!!b.clearcoatNormalMap,xt=Z&&!!b.clearcoatRoughnessMap,Lt=pt&&!!b.iridescenceMap,Xt=pt&&!!b.iridescenceThicknessMap,jt=j&&!!b.sheenColorMap,Nt=j&&!!b.sheenRoughnessMap,ne=!!b.specularMap,ee=!!b.specularColorMap,ge=!!b.specularIntensityMap,W=gt&&!!b.transmissionMap,Ot=gt&&!!b.thicknessMap,ct=!!b.gradientMap,_t=!!b.alphaMap,Ft=b.alphaTest>0,Vt=!!b.alphaHash,re=!!b.extensions;let Ie=vi;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ie=o.toneMapping);const Ne={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:wt,fragmentShader:$,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:X,batchingColor:X&&N._colorsTexture!==null,instancing:ft,instancingColor:ft&&N.instanceColor!==null,instancingMorph:ft&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?o.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Mn,alphaToCoverage:!!b.alphaToCoverage,map:K,matcap:ot,envMap:St,envMapMode:St&&O.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:Kt,bumpMap:Pt,normalMap:Rt,displacementMap:d&&Et,emissiveMap:te,normalMapObjectSpace:Rt&&b.normalMapType===kd,normalMapTangentSpace:Rt&&b.normalMapType===nl,metalnessMap:Wt,roughnessMap:L,anisotropy:E,anisotropyMap:yt,clearcoat:Z,clearcoatMap:bt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:xt,dispersion:nt,iridescence:pt,iridescenceMap:Lt,iridescenceThicknessMap:Xt,sheen:j,sheenColorMap:jt,sheenRoughnessMap:Nt,specularMap:ne,specularColorMap:ee,specularIntensityMap:ge,transmission:gt,transmissionMap:W,thicknessMap:Ot,gradientMap:ct,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ft,alphaHash:Vt,combine:b.combine,mapUv:K&&v(b.map.channel),aoMapUv:B&&v(b.aoMap.channel),lightMapUv:Kt&&v(b.lightMap.channel),bumpMapUv:Pt&&v(b.bumpMap.channel),normalMapUv:Rt&&v(b.normalMap.channel),displacementMapUv:Et&&v(b.displacementMap.channel),emissiveMapUv:te&&v(b.emissiveMap.channel),metalnessMapUv:Wt&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:yt&&v(b.anisotropyMap.channel),clearcoatMapUv:bt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(b.sheenRoughnessMap.channel),specularMapUv:ne&&v(b.specularMap.channel),specularColorMapUv:ee&&v(b.specularColorMap.channel),specularIntensityMapUv:ge&&v(b.specularIntensityMap.channel),transmissionMapUv:W&&v(b.transmissionMap.channel),thicknessMapUv:Ot&&v(b.thicknessMap.channel),alphaMapUv:_t&&v(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Rt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(K||_t),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:N.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ie,decodeVideoTexture:K&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===Ee,decodeVideoTextureEmissive:te&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===Ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===we,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:re&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&b.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(S,b),M(S,b),S.push(o.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const S=m[b.type];let C;if(S){const U=jn[S];C=Uf.clone(U.uniforms)}else C=b.uniforms;return C}function R(b,S){let C;for(let U=0,N=h.length;U<N;U++){const z=h[U];if(z.cacheKey===S){C=z,++C.usedTimes;break}}return C===void 0&&(C=new $v(o,S,b,s),h.push(C)),C}function w(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:T}}function nx(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,c){o.get(r)[a]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function ix(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Nh(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Uh(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,m,v,g){let p=o[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},o[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,d,f,m,v,g){const p=r(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,v,g){const p=r(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(d||Nh),i.length>1&&i.sort(d||Nh)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function sx(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new Uh,o.set(n,[r])):i>=s.length?(r=new Uh,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function ox(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new tt};break;case"SpotLight":e={position:new P,direction:new P,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new P,halfWidth:new P,halfHeight:new P};break}return o[t.id]=e,e}}}function rx(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let ax=0;function cx(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function lx(o){const t=new ox,e=rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,s=new oe,r=new oe;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,M=0,y=0,R=0,w=0,A=0;l.sort(cx);for(let b=0,S=l.length;b<S;b++){const C=l[b],U=C.color,N=C.intensity,z=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let _=0;_<9;_++)n.probe[_].addScaledVector(C.sh.coefficients[_],N);A++}else if(C.isDirectionalLight){const _=t.get(C);if(_.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,k=e.get(C);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=_,f++}else if(C.isSpotLight){const _=t.get(C);_.position.setFromMatrixPosition(C.matrixWorld),_.color.copy(U).multiplyScalar(N),_.distance=z,_.coneCos=Math.cos(C.angle),_.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),_.decay=C.decay,n.spot[v]=_;const O=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,O.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=O.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=D,y++}v++}else if(C.isRectAreaLight){const _=t.get(C);_.color.copy(U).multiplyScalar(N),_.halfWidth.set(C.width*.5,0,0),_.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=_,g++}else if(C.isPointLight){const _=t.get(C);if(_.color.copy(C.color).multiplyScalar(C.intensity),_.distance=C.distance,_.decay=C.decay,C.castShadow){const O=C.shadow,k=e.get(C);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=_,m++}else if(C.isHemisphereLight){const _=t.get(C);_.skyColor.copy(C.color).multiplyScalar(N),_.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=_,p++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==M||T.numSpotShadows!==y||T.numSpotMaps!==R||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=f,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=M,T.numSpotShadows=y,T.numSpotMaps=R,T.numLightProbes=A,n.version=ax++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(M.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Fh(o){const t=new lx(o),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function hx(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new Fh(o),t.set(i,[a])):s>=r.length?(a=new Fh(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fx(o,t,e){let n=new al;const i=new It,s=new It,r=new xe,a=new Lr({depthPacking:Cr}),c=new hp,l={},h=e.maxTextureSize,u={[wi]:hn,[hn]:wi,[we]:we},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ce;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new G(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(w,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=o.getRenderTarget(),S=o.getActiveCubeFace(),C=o.getActiveMipmapLevel(),U=o.state;U.setBlending(Bi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==hi&&this.type===hi,z=p===hi&&this.type!==hi;for(let D=0,_=w.length;D<_;D++){const O=w[D],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const st=k.getFrameExtents();if(i.multiply(st),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,k.mapSize.y=s.y)),k.map===null||N===!0||z===!0){const ht=this.type!==hi?{minFilter:nn,magFilter:nn}:{};k.map!==null&&k.map.dispose(),k.map=new bi(i.x,i.y,ht),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const lt=k.getViewportCount();for(let ht=0;ht<lt;ht++){const Mt=k.getViewport(ht);r.set(s.x*Mt.x,s.y*Mt.y,s.x*Mt.z,s.y*Mt.w),U.viewport(r),k.updateMatrices(O,ht),n=k.getFrustum(),y(A,T,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===hi&&x(k,T),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,o.setRenderTarget(b,S,C)};function x(w,A){const T=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(A,null,T,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(A,null,T,f,v,null)}function M(w,A,T,b){let S=null;const C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?c:a,o.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=S.uuid,N=A.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let D=z[N];D===void 0&&(D=S.clone(),z[N]=D,A.addEventListener("dispose",R)),S=D}if(S.visible=A.visible,S.wireframe=A.wireframe,b===hi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=o.properties.get(S);U.light=T}return S}function y(w,A,T,b,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===hi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const N=t.update(w),z=w.material;if(Array.isArray(z)){const D=N.groups;for(let _=0,O=D.length;_<O;_++){const k=D[_],st=z[k.materialIndex];if(st&&st.visible){const lt=M(w,st,b,S);w.onBeforeShadow(o,w,A,T,N,lt,k),o.renderBufferDirect(T,null,N,lt,w,k),w.onAfterShadow(o,w,A,T,N,lt,k)}}}else if(z.visible){const D=M(w,z,b,S);w.onBeforeShadow(o,w,A,T,N,D,null),o.renderBufferDirect(T,null,N,D,w,null),w.onAfterShadow(o,w,A,T,N,D,null)}}const U=w.children;for(let N=0,z=U.length;N<z;N++)y(U[N],A,T,b,S)}function R(w){w.target.removeEventListener("dispose",R);for(const T in l){const b=l[T],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const px={[ja]:Ka,[Za]:Qa,[$a]:tc,[Ds]:Ja,[Ka]:ja,[Qa]:Za,[tc]:$a,[Ja]:Ds};function mx(o,t){function e(){let W=!1;const Ot=new xe;let ct=null;const _t=new xe(0,0,0,0);return{setMask:function(Ft){ct!==Ft&&!W&&(o.colorMask(Ft,Ft,Ft,Ft),ct=Ft)},setLocked:function(Ft){W=Ft},setClear:function(Ft,Vt,re,Ie,Ne){Ne===!0&&(Ft*=Ie,Vt*=Ie,re*=Ie),Ot.set(Ft,Vt,re,Ie),_t.equals(Ot)===!1&&(o.clearColor(Ft,Vt,re,Ie),_t.copy(Ot))},reset:function(){W=!1,ct=null,_t.set(-1,0,0,0)}}}function n(){let W=!1,Ot=!1,ct=null,_t=null,Ft=null;return{setReversed:function(Vt){if(Ot!==Vt){const re=t.get("EXT_clip_control");Ot?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);const Ie=Ft;Ft=null,this.setClear(Ie)}Ot=Vt},getReversed:function(){return Ot},setTest:function(Vt){Vt?Q(o.DEPTH_TEST):at(o.DEPTH_TEST)},setMask:function(Vt){ct!==Vt&&!W&&(o.depthMask(Vt),ct=Vt)},setFunc:function(Vt){if(Ot&&(Vt=px[Vt]),_t!==Vt){switch(Vt){case ja:o.depthFunc(o.NEVER);break;case Ka:o.depthFunc(o.ALWAYS);break;case Za:o.depthFunc(o.LESS);break;case Ds:o.depthFunc(o.LEQUAL);break;case $a:o.depthFunc(o.EQUAL);break;case Ja:o.depthFunc(o.GEQUAL);break;case Qa:o.depthFunc(o.GREATER);break;case tc:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Vt}},setLocked:function(Vt){W=Vt},setClear:function(Vt){Ft!==Vt&&(Ot&&(Vt=1-Vt),o.clearDepth(Vt),Ft=Vt)},reset:function(){W=!1,ct=null,_t=null,Ft=null,Ot=!1}}}function i(){let W=!1,Ot=null,ct=null,_t=null,Ft=null,Vt=null,re=null,Ie=null,Ne=null;return{setTest:function(ve){W||(ve?Q(o.STENCIL_TEST):at(o.STENCIL_TEST))},setMask:function(ve){Ot!==ve&&!W&&(o.stencilMask(ve),Ot=ve)},setFunc:function(ve,wn,un){(ct!==ve||_t!==wn||Ft!==un)&&(o.stencilFunc(ve,wn,un),ct=ve,_t=wn,Ft=un)},setOp:function(ve,wn,un){(Vt!==ve||re!==wn||Ie!==un)&&(o.stencilOp(ve,wn,un),Vt=ve,re=wn,Ie=un)},setLocked:function(ve){W=ve},setClear:function(ve){Ne!==ve&&(o.clearStencil(ve),Ne=ve)},reset:function(){W=!1,Ot=null,ct=null,_t=null,Ft=null,Vt=null,re=null,Ie=null,Ne=null}}}const s=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,M=null,y=null,R=null,w=null,A=new tt(0,0,0),T=0,b=!1,S=null,C=null,U=null,N=null,z=null;const D=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _=!1,O=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),_=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),_=O>=2);let st=null,lt={};const ht=o.getParameter(o.SCISSOR_BOX),Mt=o.getParameter(o.VIEWPORT),wt=new xe().fromArray(ht),$=new xe().fromArray(Mt);function H(W,Ot,ct,_t){const Ft=new Uint8Array(4),Vt=o.createTexture();o.bindTexture(W,Vt),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let re=0;re<ct;re++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(Ot,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ft):o.texImage2D(Ot+re,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ft);return Vt}const J={};J[o.TEXTURE_2D]=H(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=H(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=H(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=H(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(o.DEPTH_TEST),r.setFunc(Ds),Pt(!1),Rt(wl),Q(o.CULL_FACE),B(Bi);function Q(W){h[W]!==!0&&(o.enable(W),h[W]=!0)}function at(W){h[W]!==!1&&(o.disable(W),h[W]=!1)}function ft(W,Ot){return u[W]!==Ot?(o.bindFramebuffer(W,Ot),u[W]=Ot,W===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=Ot),W===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=Ot),!0):!1}function X(W,Ot){let ct=f,_t=!1;if(W){ct=d.get(Ot),ct===void 0&&(ct=[],d.set(Ot,ct));const Ft=W.textures;if(ct.length!==Ft.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Vt=0,re=Ft.length;Vt<re;Vt++)ct[Vt]=o.COLOR_ATTACHMENT0+Vt;ct.length=Ft.length,_t=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ct)}function K(W){return m!==W?(o.useProgram(W),m=W,!0):!1}const ot={[Qi]:o.FUNC_ADD,[cd]:o.FUNC_SUBTRACT,[ld]:o.FUNC_REVERSE_SUBTRACT};ot[hd]=o.MIN,ot[ud]=o.MAX;const St={[dd]:o.ZERO,[fd]:o.ONE,[pd]:o.SRC_COLOR,[Ya]:o.SRC_ALPHA,[yd]:o.SRC_ALPHA_SATURATE,[xd]:o.DST_COLOR,[gd]:o.DST_ALPHA,[md]:o.ONE_MINUS_SRC_COLOR,[qa]:o.ONE_MINUS_SRC_ALPHA,[_d]:o.ONE_MINUS_DST_COLOR,[vd]:o.ONE_MINUS_DST_ALPHA,[Md]:o.CONSTANT_COLOR,[wd]:o.ONE_MINUS_CONSTANT_COLOR,[Sd]:o.CONSTANT_ALPHA,[bd]:o.ONE_MINUS_CONSTANT_ALPHA};function B(W,Ot,ct,_t,Ft,Vt,re,Ie,Ne,ve){if(W===Bi){v===!0&&(at(o.BLEND),v=!1);return}if(v===!1&&(Q(o.BLEND),v=!0),W!==ad){if(W!==g||ve!==b){if((p!==Qi||y!==Qi)&&(o.blendEquation(o.FUNC_ADD),p=Qi,y=Qi),ve)switch(W){case Es:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Is:o.blendFunc(o.ONE,o.ONE);break;case Sl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bl:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Es:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Is:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Sl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bl:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,M=null,R=null,w=null,A.set(0,0,0),T=0,g=W,b=ve}return}Ft=Ft||Ot,Vt=Vt||ct,re=re||_t,(Ot!==p||Ft!==y)&&(o.blendEquationSeparate(ot[Ot],ot[Ft]),p=Ot,y=Ft),(ct!==x||_t!==M||Vt!==R||re!==w)&&(o.blendFuncSeparate(St[ct],St[_t],St[Vt],St[re]),x=ct,M=_t,R=Vt,w=re),(Ie.equals(A)===!1||Ne!==T)&&(o.blendColor(Ie.r,Ie.g,Ie.b,Ne),A.copy(Ie),T=Ne),g=W,b=!1}function Kt(W,Ot){W.side===we?at(o.CULL_FACE):Q(o.CULL_FACE);let ct=W.side===hn;Ot&&(ct=!ct),Pt(ct),W.blending===Es&&W.transparent===!1?B(Bi):B(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),s.setMask(W.colorWrite);const _t=W.stencilWrite;a.setTest(_t),_t&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),te(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Q(o.SAMPLE_ALPHA_TO_COVERAGE):at(o.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(W){S!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),S=W)}function Rt(W){W!==od?(Q(o.CULL_FACE),W!==C&&(W===wl?o.cullFace(o.BACK):W===rd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):at(o.CULL_FACE),C=W}function Et(W){W!==U&&(_&&o.lineWidth(W),U=W)}function te(W,Ot,ct){W?(Q(o.POLYGON_OFFSET_FILL),(N!==Ot||z!==ct)&&(o.polygonOffset(Ot,ct),N=Ot,z=ct)):at(o.POLYGON_OFFSET_FILL)}function Wt(W){W?Q(o.SCISSOR_TEST):at(o.SCISSOR_TEST)}function L(W){W===void 0&&(W=o.TEXTURE0+D-1),st!==W&&(o.activeTexture(W),st=W)}function E(W,Ot,ct){ct===void 0&&(st===null?ct=o.TEXTURE0+D-1:ct=st);let _t=lt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},lt[ct]=_t),(_t.type!==W||_t.texture!==Ot)&&(st!==ct&&(o.activeTexture(ct),st=ct),o.bindTexture(W,Ot||J[W]),_t.type=W,_t.texture=Ot)}function Z(){const W=lt[st];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function nt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{o.texSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{o.texSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{o.texStorage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{o.texStorage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{o.texImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(){try{o.texImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function jt(W){wt.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),wt.copy(W))}function Nt(W){$.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),$.copy(W))}function ne(W,Ot){let ct=l.get(Ot);ct===void 0&&(ct=new WeakMap,l.set(Ot,ct));let _t=ct.get(W);_t===void 0&&(_t=o.getUniformBlockIndex(Ot,W.name),ct.set(W,_t))}function ee(W,Ot){const _t=l.get(Ot).get(W);c.get(Ot)!==_t&&(o.uniformBlockBinding(Ot,_t,W.__bindingPointIndex),c.set(Ot,_t))}function ge(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},st=null,lt={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,M=null,y=null,R=null,w=null,A=new tt(0,0,0),T=0,b=!1,S=null,C=null,U=null,N=null,z=null,wt.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Q,disable:at,bindFramebuffer:ft,drawBuffers:X,useProgram:K,setBlending:B,setMaterial:Kt,setFlipSided:Pt,setCullFace:Rt,setLineWidth:Et,setPolygonOffset:te,setScissorTest:Wt,activeTexture:L,bindTexture:E,unbindTexture:Z,compressedTexImage2D:nt,compressedTexImage3D:pt,texImage2D:Lt,texImage3D:Xt,updateUBOMapping:ne,uniformBlockBinding:ee,texStorage2D:Yt,texStorage3D:xt,texSubImage2D:j,texSubImage3D:gt,compressedTexSubImage2D:yt,compressedTexSubImage3D:bt,scissor:jt,viewport:Nt,reset:ge}}function gx(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return f?new OffscreenCanvas(L,E):Ro("canvas")}function v(L,E,Z){let nt=1;const pt=Wt(L);if((pt.width>Z||pt.height>Z)&&(nt=Z/Math.max(pt.width,pt.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor(nt*pt.width),gt=Math.floor(nt*pt.height);u===void 0&&(u=m(j,gt));const yt=E?m(j,gt):u;return yt.width=j,yt.height=gt,yt.getContext("2d").drawImage(L,0,0,j,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+j+"x"+gt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){o.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(L,E,Z,nt,pt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=E;if(E===o.RED&&(Z===o.FLOAT&&(j=o.R32F),Z===o.HALF_FLOAT&&(j=o.R16F),Z===o.UNSIGNED_BYTE&&(j=o.R8)),E===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(j=o.R8UI),Z===o.UNSIGNED_SHORT&&(j=o.R16UI),Z===o.UNSIGNED_INT&&(j=o.R32UI),Z===o.BYTE&&(j=o.R8I),Z===o.SHORT&&(j=o.R16I),Z===o.INT&&(j=o.R32I)),E===o.RG&&(Z===o.FLOAT&&(j=o.RG32F),Z===o.HALF_FLOAT&&(j=o.RG16F),Z===o.UNSIGNED_BYTE&&(j=o.RG8)),E===o.RG_INTEGER&&(Z===o.UNSIGNED_BYTE&&(j=o.RG8UI),Z===o.UNSIGNED_SHORT&&(j=o.RG16UI),Z===o.UNSIGNED_INT&&(j=o.RG32UI),Z===o.BYTE&&(j=o.RG8I),Z===o.SHORT&&(j=o.RG16I),Z===o.INT&&(j=o.RG32I)),E===o.RGB_INTEGER&&(Z===o.UNSIGNED_BYTE&&(j=o.RGB8UI),Z===o.UNSIGNED_SHORT&&(j=o.RGB16UI),Z===o.UNSIGNED_INT&&(j=o.RGB32UI),Z===o.BYTE&&(j=o.RGB8I),Z===o.SHORT&&(j=o.RGB16I),Z===o.INT&&(j=o.RGB32I)),E===o.RGBA_INTEGER&&(Z===o.UNSIGNED_BYTE&&(j=o.RGBA8UI),Z===o.UNSIGNED_SHORT&&(j=o.RGBA16UI),Z===o.UNSIGNED_INT&&(j=o.RGBA32UI),Z===o.BYTE&&(j=o.RGBA8I),Z===o.SHORT&&(j=o.RGBA16I),Z===o.INT&&(j=o.RGBA32I)),E===o.RGB&&Z===o.UNSIGNED_INT_5_9_9_9_REV&&(j=o.RGB9_E5),E===o.RGBA){const gt=pt?Rr:me.getTransfer(nt);Z===o.FLOAT&&(j=o.RGBA32F),Z===o.HALF_FLOAT&&(j=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(j=gt===Ee?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT_4_4_4_4&&(j=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(j=o.RGB5_A1)}return(j===o.R16F||j===o.R32F||j===o.RG16F||j===o.RG32F||j===o.RGBA16F||j===o.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(L,E){let Z;return L?E===null||E===Oi||E===Us?Z=o.DEPTH24_STENCIL8:E===Gn?Z=o.DEPTH32F_STENCIL8:E===Ao&&(Z=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Oi||E===Us?Z=o.DEPTH_COMPONENT24:E===Gn?Z=o.DEPTH_COMPONENT32F:E===Ao&&(Z=o.DEPTH_COMPONENT16),Z}function R(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==He?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){const E=L.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&h.delete(E)}function A(L){const E=L.target;E.removeEventListener("dispose",A),S(E)}function T(L){const E=n.get(L);if(E.__webglInit===void 0)return;const Z=L.source,nt=d.get(Z);if(nt){const pt=nt[E.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&b(L),Object.keys(nt).length===0&&d.delete(Z)}n.remove(L)}function b(L){const E=n.get(L);o.deleteTexture(E.__webglTexture);const Z=L.source,nt=d.get(Z);delete nt[E.__cacheKey],r.memory.textures--}function S(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let pt=0;pt<E.__webglFramebuffer[nt].length;pt++)o.deleteFramebuffer(E.__webglFramebuffer[nt][pt]);else o.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)o.deleteFramebuffer(E.__webglFramebuffer[nt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Z=L.textures;for(let nt=0,pt=Z.length;nt<pt;nt++){const j=n.get(Z[nt]);j.__webglTexture&&(o.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(Z[nt])}n.remove(L)}let C=0;function U(){C=0}function N(){const L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L}function z(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function D(L,E){const Z=n.get(L);if(L.isVideoTexture&&Et(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,L,E);return}}e.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+E)}function _(L,E){const Z=n.get(L);if(L.version>0&&Z.__version!==L.version){$(Z,L,E);return}e.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+E)}function O(L,E){const Z=n.get(L);if(L.version>0&&Z.__version!==L.version){$(Z,L,E);return}e.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+E)}function k(L,E){const Z=n.get(L);if(L.version>0&&Z.__version!==L.version){H(Z,L,E);return}e.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+E)}const st={[Fe]:o.REPEAT,[$n]:o.CLAMP_TO_EDGE,[Ar]:o.MIRRORED_REPEAT},lt={[nn]:o.NEAREST,[eu]:o.NEAREST_MIPMAP_NEAREST,[uo]:o.NEAREST_MIPMAP_LINEAR,[He]:o.LINEAR,[vr]:o.LINEAR_MIPMAP_NEAREST,[Jn]:o.LINEAR_MIPMAP_LINEAR},ht={[Vd]:o.NEVER,[qd]:o.ALWAYS,[Gd]:o.LESS,[du]:o.LEQUAL,[Hd]:o.EQUAL,[Yd]:o.GEQUAL,[Wd]:o.GREATER,[Xd]:o.NOTEQUAL};function Mt(L,E){if(E.type===Gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===He||E.magFilter===vr||E.magFilter===uo||E.magFilter===Jn||E.minFilter===He||E.minFilter===vr||E.minFilter===uo||E.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,st[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,st[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,st[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,lt[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==uo&&E.minFilter!==Jn||E.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function wt(L,E){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",w));const nt=E.source;let pt=d.get(nt);pt===void 0&&(pt={},d.set(nt,pt));const j=z(E);if(j!==L.__cacheKey){pt[j]===void 0&&(pt[j]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),pt[j].usedTimes++;const gt=pt[L.__cacheKey];gt!==void 0&&(pt[L.__cacheKey].usedTimes--,gt.usedTimes===0&&b(E)),L.__cacheKey=j,L.__webglTexture=pt[j].texture}return Z}function $(L,E,Z){let nt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=o.TEXTURE_3D);const pt=wt(L,E),j=E.source;e.bindTexture(nt,L.__webglTexture,o.TEXTURE0+Z);const gt=n.get(j);if(j.version!==gt.__version||pt===!0){e.activeTexture(o.TEXTURE0+Z);const yt=me.getPrimaries(me.workingColorSpace),bt=E.colorSpace===Ni?null:me.getPrimaries(E.colorSpace),Yt=E.colorSpace===Ni||yt===bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let xt=v(E.image,!1,i.maxTextureSize);xt=te(E,xt);const Lt=s.convert(E.format,E.colorSpace),Xt=s.convert(E.type);let jt=M(E.internalFormat,Lt,Xt,E.colorSpace,E.isVideoTexture);Mt(nt,E);let Nt;const ne=E.mipmaps,ee=E.isVideoTexture!==!0,ge=gt.__version===void 0||pt===!0,W=j.dataReady,Ot=R(E,xt);if(E.isDepthTexture)jt=y(E.format===Fs,E.type),ge&&(ee?e.texStorage2D(o.TEXTURE_2D,1,jt,xt.width,xt.height):e.texImage2D(o.TEXTURE_2D,0,jt,xt.width,xt.height,0,Lt,Xt,null));else if(E.isDataTexture)if(ne.length>0){ee&&ge&&e.texStorage2D(o.TEXTURE_2D,Ot,jt,ne[0].width,ne[0].height);for(let ct=0,_t=ne.length;ct<_t;ct++)Nt=ne[ct],ee?W&&e.texSubImage2D(o.TEXTURE_2D,ct,0,0,Nt.width,Nt.height,Lt,Xt,Nt.data):e.texImage2D(o.TEXTURE_2D,ct,jt,Nt.width,Nt.height,0,Lt,Xt,Nt.data);E.generateMipmaps=!1}else ee?(ge&&e.texStorage2D(o.TEXTURE_2D,Ot,jt,xt.width,xt.height),W&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,xt.width,xt.height,Lt,Xt,xt.data)):e.texImage2D(o.TEXTURE_2D,0,jt,xt.width,xt.height,0,Lt,Xt,xt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ee&&ge&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,jt,ne[0].width,ne[0].height,xt.depth);for(let ct=0,_t=ne.length;ct<_t;ct++)if(Nt=ne[ct],E.format!==yn)if(Lt!==null)if(ee){if(W)if(E.layerUpdates.size>0){const Ft=fh(Nt.width,Nt.height,E.format,E.type);for(const Vt of E.layerUpdates){const re=Nt.data.subarray(Vt*Ft/Nt.data.BYTES_PER_ELEMENT,(Vt+1)*Ft/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Vt,Nt.width,Nt.height,1,Lt,re)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Nt.width,Nt.height,xt.depth,Lt,Nt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,jt,Nt.width,Nt.height,xt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?W&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Nt.width,Nt.height,xt.depth,Lt,Xt,Nt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,ct,jt,Nt.width,Nt.height,xt.depth,0,Lt,Xt,Nt.data)}else{ee&&ge&&e.texStorage2D(o.TEXTURE_2D,Ot,jt,ne[0].width,ne[0].height);for(let ct=0,_t=ne.length;ct<_t;ct++)Nt=ne[ct],E.format!==yn?Lt!==null?ee?W&&e.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Nt.width,Nt.height,Lt,Nt.data):e.compressedTexImage2D(o.TEXTURE_2D,ct,jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?W&&e.texSubImage2D(o.TEXTURE_2D,ct,0,0,Nt.width,Nt.height,Lt,Xt,Nt.data):e.texImage2D(o.TEXTURE_2D,ct,jt,Nt.width,Nt.height,0,Lt,Xt,Nt.data)}else if(E.isDataArrayTexture)if(ee){if(ge&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,jt,xt.width,xt.height,xt.depth),W)if(E.layerUpdates.size>0){const ct=fh(xt.width,xt.height,E.format,E.type);for(const _t of E.layerUpdates){const Ft=xt.data.subarray(_t*ct/xt.data.BYTES_PER_ELEMENT,(_t+1)*ct/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,xt.width,xt.height,1,Lt,Xt,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Xt,xt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,jt,xt.width,xt.height,xt.depth,0,Lt,Xt,xt.data);else if(E.isData3DTexture)ee?(ge&&e.texStorage3D(o.TEXTURE_3D,Ot,jt,xt.width,xt.height,xt.depth),W&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Xt,xt.data)):e.texImage3D(o.TEXTURE_3D,0,jt,xt.width,xt.height,xt.depth,0,Lt,Xt,xt.data);else if(E.isFramebufferTexture){if(ge)if(ee)e.texStorage2D(o.TEXTURE_2D,Ot,jt,xt.width,xt.height);else{let ct=xt.width,_t=xt.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(o.TEXTURE_2D,Ft,jt,ct,_t,0,Lt,Xt,null),ct>>=1,_t>>=1}}else if(ne.length>0){if(ee&&ge){const ct=Wt(ne[0]);e.texStorage2D(o.TEXTURE_2D,Ot,jt,ct.width,ct.height)}for(let ct=0,_t=ne.length;ct<_t;ct++)Nt=ne[ct],ee?W&&e.texSubImage2D(o.TEXTURE_2D,ct,0,0,Lt,Xt,Nt):e.texImage2D(o.TEXTURE_2D,ct,jt,Lt,Xt,Nt);E.generateMipmaps=!1}else if(ee){if(ge){const ct=Wt(xt);e.texStorage2D(o.TEXTURE_2D,Ot,jt,ct.width,ct.height)}W&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,Xt,xt)}else e.texImage2D(o.TEXTURE_2D,0,jt,Lt,Xt,xt);g(E)&&p(nt),gt.__version=j.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function H(L,E,Z){if(E.image.length!==6)return;const nt=wt(L,E),pt=E.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+Z);const j=n.get(pt);if(pt.version!==j.__version||nt===!0){e.activeTexture(o.TEXTURE0+Z);const gt=me.getPrimaries(me.workingColorSpace),yt=E.colorSpace===Ni?null:me.getPrimaries(E.colorSpace),bt=E.colorSpace===Ni||gt===yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,xt=E.image[0]&&E.image[0].isDataTexture,Lt=[];for(let _t=0;_t<6;_t++)!Yt&&!xt?Lt[_t]=v(E.image[_t],!0,i.maxCubemapSize):Lt[_t]=xt?E.image[_t].image:E.image[_t],Lt[_t]=te(E,Lt[_t]);const Xt=Lt[0],jt=s.convert(E.format,E.colorSpace),Nt=s.convert(E.type),ne=M(E.internalFormat,jt,Nt,E.colorSpace),ee=E.isVideoTexture!==!0,ge=j.__version===void 0||nt===!0,W=pt.dataReady;let Ot=R(E,Xt);Mt(o.TEXTURE_CUBE_MAP,E);let ct;if(Yt){ee&&ge&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,ne,Xt.width,Xt.height);for(let _t=0;_t<6;_t++){ct=Lt[_t].mipmaps;for(let Ft=0;Ft<ct.length;Ft++){const Vt=ct[Ft];E.format!==yn?jt!==null?ee?W&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,0,0,Vt.width,Vt.height,jt,Vt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,ne,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?W&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,0,0,Vt.width,Vt.height,jt,Nt,Vt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,ne,Vt.width,Vt.height,0,jt,Nt,Vt.data)}}}else{if(ct=E.mipmaps,ee&&ge){ct.length>0&&Ot++;const _t=Wt(Lt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,ne,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(xt){ee?W&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Lt[_t].width,Lt[_t].height,jt,Nt,Lt[_t].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ne,Lt[_t].width,Lt[_t].height,0,jt,Nt,Lt[_t].data);for(let Ft=0;Ft<ct.length;Ft++){const re=ct[Ft].image[_t].image;ee?W&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,0,0,re.width,re.height,jt,Nt,re.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,ne,re.width,re.height,0,jt,Nt,re.data)}}else{ee?W&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,jt,Nt,Lt[_t]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ne,jt,Nt,Lt[_t]);for(let Ft=0;Ft<ct.length;Ft++){const Vt=ct[Ft];ee?W&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,0,0,jt,Nt,Vt.image[_t]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,ne,jt,Nt,Vt.image[_t])}}}g(E)&&p(o.TEXTURE_CUBE_MAP),j.__version=pt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function J(L,E,Z,nt,pt,j){const gt=s.convert(Z.format,Z.colorSpace),yt=s.convert(Z.type),bt=M(Z.internalFormat,gt,yt,Z.colorSpace),Yt=n.get(E),xt=n.get(Z);if(xt.__renderTarget=E,!Yt.__hasExternalTextures){const Lt=Math.max(1,E.width>>j),Xt=Math.max(1,E.height>>j);pt===o.TEXTURE_3D||pt===o.TEXTURE_2D_ARRAY?e.texImage3D(pt,j,bt,Lt,Xt,E.depth,0,gt,yt,null):e.texImage2D(pt,j,bt,Lt,Xt,0,gt,yt,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),Rt(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,nt,pt,xt.__webglTexture,0,Pt(E)):(pt===o.TEXTURE_2D||pt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,nt,pt,xt.__webglTexture,j),e.bindFramebuffer(o.FRAMEBUFFER,null)}function Q(L,E,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const nt=E.depthTexture,pt=nt&&nt.isDepthTexture?nt.type:null,j=y(E.stencilBuffer,pt),gt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=Pt(E);Rt(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,yt,j,E.width,E.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,yt,j,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,j,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,L)}else{const nt=E.textures;for(let pt=0;pt<nt.length;pt++){const j=nt[pt],gt=s.convert(j.format,j.colorSpace),yt=s.convert(j.type),bt=M(j.internalFormat,gt,yt,j.colorSpace),Yt=Pt(E);Z&&Rt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,bt,E.width,E.height):Rt(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt,bt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,bt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function at(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),D(E.depthTexture,0);const pt=nt.__webglTexture,j=Pt(E);if(E.depthTexture.format===es)Rt(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,pt,0,j):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,pt,0);else if(E.depthTexture.format===Fs)Rt(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,pt,0,j):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function ft(L){const E=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const pt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",pt)};nt.addEventListener("dispose",pt),E.__depthDisposeCallback=pt}E.__boundDepthTexture=nt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");at(E.__webglFramebuffer,L)}else if(Z){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=o.createRenderbuffer(),Q(E.__webglDepthbuffer[nt],L,!1);else{const pt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[nt];o.bindRenderbuffer(o.RENDERBUFFER,j),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,j)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Q(E.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,nt,o.RENDERBUFFER,pt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function X(L,E,Z){const nt=n.get(L);E!==void 0&&J(nt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&ft(L)}function K(L){const E=L.texture,Z=n.get(L),nt=n.get(E);L.addEventListener("dispose",A);const pt=L.textures,j=L.isWebGLCubeRenderTarget===!0,gt=pt.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=o.createTexture()),nt.__version=E.version,r.memory.textures++),j){Z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[yt]=[];for(let bt=0;bt<E.mipmaps.length;bt++)Z.__webglFramebuffer[yt][bt]=o.createFramebuffer()}else Z.__webglFramebuffer[yt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)Z.__webglFramebuffer[yt]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(gt)for(let yt=0,bt=pt.length;yt<bt;yt++){const Yt=n.get(pt[yt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=o.createTexture(),r.memory.textures++)}if(L.samples>0&&Rt(L)===!1){Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let yt=0;yt<pt.length;yt++){const bt=pt[yt];Z.__webglColorRenderbuffer[yt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[yt]);const Yt=s.convert(bt.format,bt.colorSpace),xt=s.convert(bt.type),Lt=M(bt.internalFormat,Yt,xt,bt.colorSpace,L.isXRRenderTarget===!0),Xt=Pt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Xt,Lt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.RENDERBUFFER,Z.__webglColorRenderbuffer[yt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),Q(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(j){e.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture),Mt(o.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)J(Z.__webglFramebuffer[yt][bt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt);else J(Z.__webglFramebuffer[yt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(E)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let yt=0,bt=pt.length;yt<bt;yt++){const Yt=pt[yt],xt=n.get(Yt);e.bindTexture(o.TEXTURE_2D,xt.__webglTexture),Mt(o.TEXTURE_2D,Yt),J(Z.__webglFramebuffer,L,Yt,o.COLOR_ATTACHMENT0+yt,o.TEXTURE_2D,0),g(Yt)&&p(o.TEXTURE_2D)}e.unbindTexture()}else{let yt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),Mt(yt,E),E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)J(Z.__webglFramebuffer[bt],L,E,o.COLOR_ATTACHMENT0,yt,bt);else J(Z.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,yt,0);g(E)&&p(yt),e.unbindTexture()}L.depthBuffer&&ft(L)}function ot(L){const E=L.textures;for(let Z=0,nt=E.length;Z<nt;Z++){const pt=E[Z];if(g(pt)){const j=x(L),gt=n.get(pt).__webglTexture;e.bindTexture(j,gt),p(j),e.unbindTexture()}}}const St=[],B=[];function Kt(L){if(L.samples>0){if(Rt(L)===!1){const E=L.textures,Z=L.width,nt=L.height;let pt=o.COLOR_BUFFER_BIT;const j=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=n.get(L),yt=E.length>1;if(yt)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(o.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pt|=o.STENCIL_BUFFER_BIT)),yt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,gt.__webglColorRenderbuffer[bt]);const Yt=n.get(E[bt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Yt,0)}o.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,pt,o.NEAREST),c===!0&&(St.length=0,B.length=0,St.push(o.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(St.push(j),B.push(j),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,B)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),yt)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(o.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.RENDERBUFFER,gt.__webglColorRenderbuffer[bt]);const Yt=n.get(E[bt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.TEXTURE_2D,Yt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Pt(L){return Math.min(i.maxSamples,L.samples)}function Rt(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(L){const E=r.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function te(L,E){const Z=L.colorSpace,nt=L.format,pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Mn&&Z!==Ni&&(me.getTransfer(Z)===Ee?(nt!==yn||pt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=_,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=X,this.setupRenderTarget=K,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Rt}function vx(o,t){function e(n,i=Ni){let s;const r=me.getTransfer(i);if(n===Si)return o.UNSIGNED_BYTE;if(n===Kc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===su)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return o.BYTE;if(n===iu)return o.SHORT;if(n===Ao)return o.UNSIGNED_SHORT;if(n===jc)return o.INT;if(n===Oi)return o.UNSIGNED_INT;if(n===Gn)return o.FLOAT;if(n===Vi)return o.HALF_FLOAT;if(n===ou)return o.ALPHA;if(n===ru)return o.RGB;if(n===yn)return o.RGBA;if(n===au)return o.LUMINANCE;if(n===cu)return o.LUMINANCE_ALPHA;if(n===es)return o.DEPTH_COMPONENT;if(n===Fs)return o.DEPTH_STENCIL;if(n===$c)return o.RED;if(n===Jc)return o.RED_INTEGER;if(n===lu)return o.RG;if(n===Qc)return o.RG_INTEGER;if(n===tl)return o.RGBA_INTEGER;if(n===xr||n===_r||n===yr||n===Mr)if(r===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===oc||n===rc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===cc||n===lc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ac||n===cc)return r===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===_c||n===yc||n===Mc||n===wc||n===Sc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===bc||n===Tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===wr)return r===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===Ac||n===Ec||n===Cc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const xx={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`;class Mx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new je,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ze({vertexShader:_x,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wx extends is{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const v=new Mx,g=e.getContextAttributes();let p=null,x=null;const M=[],y=[],R=new It;let w=null;const A=new _n;A.viewport=new xe;const T=new _n;T.viewport=new xe;const b=[A,T],S=new Rp;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let H=M[$];return H===void 0&&(H=new Ua,M[$]=H),H.getTargetRaySpace()},this.getControllerGrip=function($){let H=M[$];return H===void 0&&(H=new Ua,M[$]=H),H.getGripSpace()},this.getHand=function($){let H=M[$];return H===void 0&&(H=new Ua,M[$]=H),H.getHandSpace()};function N($){const H=y.indexOf($.inputSource);if(H===-1)return;const J=M[H];J!==void 0&&(J.update($.inputSource,$.frame,l||r),J.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",D);for(let $=0;$<M.length;$++){const H=y[$];H!==null&&(y[$]=null,M[$].disconnect(H))}C=null,U=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",z),i.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let J=null,Q=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?Fs:es,Q=g.stencil?Us:Oi);const ft={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new bi(d.textureWidth,d.textureHeight,{format:yn,type:Si,depthTexture:new ll(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new bi(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function D($){for(let H=0;H<$.removed.length;H++){const J=$.removed[H],Q=y.indexOf(J);Q>=0&&(y[Q]=null,M[Q].disconnect(J))}for(let H=0;H<$.added.length;H++){const J=$.added[H];let Q=y.indexOf(J);if(Q===-1){for(let ft=0;ft<M.length;ft++)if(ft>=y.length){y.push(J),Q=ft;break}else if(y[ft]===null){y[ft]=J,Q=ft;break}if(Q===-1)break}const at=M[Q];at&&at.connect(J)}}const _=new P,O=new P;function k($,H,J){_.setFromMatrixPosition(H.matrixWorld),O.setFromMatrixPosition(J.matrixWorld);const Q=_.distanceTo(O),at=H.projectionMatrix.elements,ft=J.projectionMatrix.elements,X=at[14]/(at[10]-1),K=at[14]/(at[10]+1),ot=(at[9]+1)/at[5],St=(at[9]-1)/at[5],B=(at[8]-1)/at[0],Kt=(ft[8]+1)/ft[0],Pt=X*B,Rt=X*Kt,Et=Q/(-B+Kt),te=Et*-B;if(H.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(te),$.translateZ(Et),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),at[10]===-1)$.projectionMatrix.copy(H.projectionMatrix),$.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const Wt=X+Et,L=K+Et,E=Pt-te,Z=Rt+(Q-te),nt=ot*K/L*Wt,pt=St*K/L*Wt;$.projectionMatrix.makePerspective(E,Z,nt,pt,Wt,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function st($,H){H===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(H.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let H=$.near,J=$.far;v.texture!==null&&(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(J=v.depthFar)),S.near=T.near=A.near=H,S.far=T.far=A.far=J,(C!==S.near||U!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,U=S.far),A.layers.mask=$.layers.mask|2,T.layers.mask=$.layers.mask|4,S.layers.mask=A.layers.mask|T.layers.mask;const Q=$.parent,at=S.cameras;st(S,Q);for(let ft=0;ft<at.length;ft++)st(at[ft],Q);at.length===2?k(S,A,T):S.projectionMatrix.copy(A.projectionMatrix),lt($,S,Q)};function lt($,H,J){J===null?$.matrix.copy(H.matrixWorld):($.matrix.copy(J.matrixWorld),$.matrix.invert(),$.matrix.multiply(H.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(H.projectionMatrix),$.projectionMatrixInverse.copy(H.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let ht=null;function Mt($,H){if(h=H.getViewerPose(l||r),m=H,h!==null){const J=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Q=!1;J.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let ft=0;ft<J.length;ft++){const X=J[ft];let K=null;if(f!==null)K=f.getViewport(X);else{const St=u.getViewSubImage(d,X);K=St.viewport,ft===0&&(t.setRenderTargetTextures(x,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(x))}let ot=b[ft];ot===void 0&&(ot=new _n,ot.layers.enable(ft),ot.viewport=new xe,b[ft]=ot),ot.matrix.fromArray(X.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(X.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(K.x,K.y,K.width,K.height),ft===0&&(S.matrix.copy(ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push(ot)}const at=i.enabledFeatures;if(at&&at.includes("depth-sensing")){const ft=u.getDepthInformation(J[0]);ft&&ft.isValid&&ft.texture&&v.init(t,ft,i.renderState)}}for(let J=0;J<M.length;J++){const Q=y[J],at=M[J];Q!==null&&at!==void 0&&at.update(Q,H,l||r)}ht&&ht($,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}const wt=new Fu;wt.setAnimationLoop(Mt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}}const Ki=new Yn,Sx=new oe;function bx(o,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yu(o)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,Ki.copy(y),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Ki)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tx(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const y=M.program;n.uniformBlockBinding(x,y)}function l(x,M){let y=i[x.id];y===void 0&&(m(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));const R=M.program;n.updateUBOMapping(x,R);const w=t.render.frame;s[x.id]!==w&&(d(x),s[x.id]=w)}function h(x){const M=u();x.__bindingPointIndex=M;const y=o.createBuffer(),R=x.__size,w=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,y),o.bufferData(o.UNIFORM_BUFFER,R,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,y),y}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],y=x.uniforms,R=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let w=0,A=y.length;w<A;w++){const T=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,S=T.length;b<S;b++){const C=T[b];if(f(C,w,b,R)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let D=0;D<N.length;D++){const _=N[D],O=v(_);typeof _=="number"||typeof _=="boolean"?(C.__data[0]=_,o.bufferSubData(o.UNIFORM_BUFFER,U+z,C.__data)):_.isMatrix3?(C.__data[0]=_.elements[0],C.__data[1]=_.elements[1],C.__data[2]=_.elements[2],C.__data[3]=0,C.__data[4]=_.elements[3],C.__data[5]=_.elements[4],C.__data[6]=_.elements[5],C.__data[7]=0,C.__data[8]=_.elements[6],C.__data[9]=_.elements[7],C.__data[10]=_.elements[8],C.__data[11]=0):(_.toArray(C.__data,z),z+=O.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,U,C.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,M,y,R){const w=x.value,A=M+"_"+y;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const T=R[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return R[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(x){const M=x.uniforms;let y=0;const R=16;for(let A=0,T=M.length;A<T;A++){const b=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,C=b.length;S<C;S++){const U=b[S],N=Array.isArray(U.value)?U.value:[U.value];for(let z=0,D=N.length;z<D;z++){const _=N[z],O=v(_),k=y%R,st=k%O.boundary,lt=k+st;y+=st,lt!==0&&R-lt<O.storage&&(y+=R-lt),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=O.storage}}}const w=y%R;return w>0&&(y+=R-w),x.__size=y,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:c,update:l,dispose:p}}class Ax{constructor(t={}){const{canvas:e=uf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=vi,this.toneMappingExposure=1;const y=this;let R=!1,w=0,A=0,T=null,b=-1,S=null;const C=new xe,U=new xe;let N=null;const z=new tt(0);let D=0,_=e.width,O=e.height,k=1,st=null,lt=null;const ht=new xe(0,0,_,O),Mt=new xe(0,0,_,O);let wt=!1;const $=new al;let H=!1,J=!1;this.transmissionResolutionScale=1;const Q=new oe,at=new oe,ft=new P,X=new xe,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function St(){return T===null?k:1}let B=n;function Kt(I,Y){return e.getContext(I,Y)}try{const I={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qc}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),B===null){const Y="webgl2";if(B=Kt(Y,I),B===null)throw Kt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Pt,Rt,Et,te,Wt,L,E,Z,nt,pt,j,gt,yt,bt,Yt,xt,Lt,Xt,jt,Nt,ne,ee,ge,W;function Ot(){Pt=new Ug(B),Pt.init(),ee=new vx(B,Pt),Rt=new Rg(B,Pt,t,ee),Et=new mx(B,Pt),Rt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),te=new Bg(B),Wt=new nx,L=new gx(B,Pt,Et,Wt,Rt,ee,te),E=new Ig(y),Z=new Ng(y),nt=new Xp(B),ge=new Eg(B,nt),pt=new Fg(B,nt,te,ge),j=new kg(B,pt,nt,te),jt=new Og(B,Rt,L),xt=new Pg(Wt),gt=new ex(y,E,Z,Pt,Rt,ge,xt),yt=new bx(y,Wt),bt=new sx,Yt=new hx(Pt),Xt=new Ag(y,E,Z,Et,j,f,c),Lt=new fx(y,j,Rt),W=new Tx(B,te,Rt,Et),Nt=new Cg(B,Pt,te),ne=new zg(B,Pt,te),te.programs=gt.programs,y.capabilities=Rt,y.extensions=Pt,y.properties=Wt,y.renderLists=bt,y.shadowMap=Lt,y.state=Et,y.info=te}Ot();const ct=new wx(y,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const I=Pt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Pt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(_,O,!1))},this.getSize=function(I){return I.set(_,O)},this.setSize=function(I,Y,et=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_=I,O=Y,e.width=Math.floor(I*k),e.height=Math.floor(Y*k),et===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(_*k,O*k).floor()},this.setDrawingBufferSize=function(I,Y,et){_=I,O=Y,k=et,e.width=Math.floor(I*et),e.height=Math.floor(Y*et),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(ht)},this.setViewport=function(I,Y,et,it){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,Y,et,it),Et.viewport(C.copy(ht).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(Mt)},this.setScissor=function(I,Y,et,it){I.isVector4?Mt.set(I.x,I.y,I.z,I.w):Mt.set(I,Y,et,it),Et.scissor(U.copy(Mt).multiplyScalar(k).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(I){Et.setScissorTest(wt=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){lt=I},this.getClearColor=function(I){return I.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(I=!0,Y=!0,et=!0){let it=0;if(I){let q=!1;if(T!==null){const Tt=T.texture.format;q=Tt===tl||Tt===Qc||Tt===Jc}if(q){const Tt=T.texture.type,zt=Tt===Si||Tt===Oi||Tt===Ao||Tt===Us||Tt===Kc||Tt===Zc,F=Xt.getClearColor(),V=Xt.getClearAlpha(),rt=F.r,ut=F.g,dt=F.b;zt?(m[0]=rt,m[1]=ut,m[2]=dt,m[3]=V,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=rt,v[1]=ut,v[2]=dt,v[3]=V,B.clearBufferiv(B.COLOR,0,v))}else it|=B.COLOR_BUFFER_BIT}Y&&(it|=B.DEPTH_BUFFER_BIT),et&&(it|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Xt.dispose(),bt.dispose(),Yt.dispose(),Wt.dispose(),E.dispose(),Z.dispose(),j.dispose(),ge.dispose(),W.dispose(),gt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",js),ct.removeEventListener("sessionend",Ks),ii.stop()};function _t(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const I=te.autoReset,Y=Lt.enabled,et=Lt.autoUpdate,it=Lt.needsUpdate,q=Lt.type;Ot(),te.autoReset=I,Lt.enabled=Y,Lt.autoUpdate=et,Lt.needsUpdate=it,Lt.type=q}function Vt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function re(I){const Y=I.target;Y.removeEventListener("dispose",re),Ie(Y)}function Ie(I){Ne(I),Wt.remove(I)}function Ne(I){const Y=Wt.get(I).programs;Y!==void 0&&(Y.forEach(function(et){gt.releaseProgram(et)}),I.isShaderMaterial&&gt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,et,it,q,Tt){Y===null&&(Y=K);const zt=q.isMesh&&q.matrixWorld.determinant()<0,F=Uo(I,Y,et,it,q);Et.setMaterial(it,zt);let V=et.index,rt=1;if(it.wireframe===!0){if(V=pt.getWireframeAttribute(et),V===void 0)return;rt=2}const ut=et.drawRange,dt=et.attributes.position;let mt=ut.start*rt,vt=(ut.start+ut.count)*rt;Tt!==null&&(mt=Math.max(mt,Tt.start*rt),vt=Math.min(vt,(Tt.start+Tt.count)*rt)),V!==null?(mt=Math.max(mt,0),vt=Math.min(vt,V.count)):dt!=null&&(mt=Math.max(mt,0),vt=Math.min(vt,dt.count));const Dt=vt-mt;if(Dt<0||Dt===1/0)return;ge.setup(q,it,F,et,V);let Gt,kt=Nt;if(V!==null&&(Gt=nt.get(V),kt=ne,kt.setIndex(Gt)),q.isMesh)it.wireframe===!0?(Et.setLineWidth(it.wireframeLinewidth*St()),kt.setMode(B.LINES)):kt.setMode(B.TRIANGLES);else if(q.isLine){let At=it.linewidth;At===void 0&&(At=1),Et.setLineWidth(At*St()),q.isLineSegments?kt.setMode(B.LINES):q.isLineLoop?kt.setMode(B.LINE_LOOP):kt.setMode(B.LINE_STRIP)}else q.isPoints?kt.setMode(B.POINTS):q.isSprite&&kt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)kt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))kt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const At=q._multiDrawStarts,qt=q._multiDrawCounts,Qt=q._multiDrawCount,_e=V?nt.get(V).bytesPerElement:1,ke=Wt.get(it).currentProgram.getUniforms();for(let Be=0;Be<Qt;Be++)ke.setValue(B,"_gl_DrawID",Be),kt.render(At[Be]/_e,qt[Be])}else if(q.isInstancedMesh)kt.renderInstances(mt,Dt,q.count);else if(et.isInstancedBufferGeometry){const At=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,qt=Math.min(et.instanceCount,At);kt.renderInstances(mt,Dt,qt)}else kt.render(mt,Dt)};function ve(I,Y,et){I.transparent===!0&&I.side===we&&I.forceSinglePass===!1?(I.side=hn,I.needsUpdate=!0,os(I,Y,et),I.side=wi,I.needsUpdate=!0,os(I,Y,et),I.side=we):os(I,Y,et)}this.compile=function(I,Y,et=null){et===null&&(et=I),p=Yt.get(et),p.init(Y),M.push(p),et.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==et&&I.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const it=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let zt=0;zt<Tt.length;zt++){const F=Tt[zt];ve(F,et,q),it.add(F)}else ve(Tt,et,q),it.add(Tt)}),M.pop(),p=null,it},this.compileAsync=function(I,Y,et=null){const it=this.compile(I,Y,et);return new Promise(q=>{function Tt(){if(it.forEach(function(zt){Wt.get(zt).currentProgram.isReady()&&it.delete(zt)}),it.size===0){q(I);return}setTimeout(Tt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let wn=null;function un(I){wn&&wn(I)}function js(){ii.stop()}function Ks(){ii.start()}const ii=new Fu;ii.setAnimationLoop(un),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(I){wn=I,ct.setAnimationLoop(I),I===null?ii.stop():ii.start()},ct.addEventListener("sessionstart",js),ct.addEventListener("sessionend",Ks),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Y),Y=ct.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Y,T),p=Yt.get(I,M.length),p.init(Y),M.push(p),at.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),$.setFromProjectionMatrix(at),J=this.localClippingEnabled,H=xt.init(this.clippingPlanes,J),g=bt.get(I,x.length),g.init(),x.push(g),ct.enabled===!0&&ct.isPresenting===!0){const Tt=y.xr.getDepthSensingMesh();Tt!==null&&qn(Tt,Y,-1/0,y.sortObjects)}qn(I,Y,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(st,lt),ot=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ot&&Xt.addToRenderList(g,I),this.info.render.frame++,H===!0&&xt.beginShadows();const et=p.state.shadowsArray;Lt.render(et,I,Y),H===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=g.opaque,q=g.transmissive;if(p.setupLights(),Y.isArrayCamera){const Tt=Y.cameras;if(q.length>0)for(let zt=0,F=Tt.length;zt<F;zt++){const V=Tt[zt];$s(it,q,I,V)}ot&&Xt.render(I);for(let zt=0,F=Tt.length;zt<F;zt++){const V=Tt[zt];Zs(g,I,V,V.viewport)}}else q.length>0&&$s(it,q,I,Y),ot&&Xt.render(I),Zs(g,I,Y);T!==null&&A===0&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(y,I,Y),ge.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],H===!0&&xt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function qn(I,Y,et,it){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||$.intersectsSprite(I)){it&&X.setFromMatrixPosition(I.matrixWorld).applyMatrix4(at);const zt=j.update(I),F=I.material;F.visible&&g.push(I,zt,F,et,X.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||$.intersectsObject(I))){const zt=j.update(I),F=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),X.copy(I.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),X.copy(zt.boundingSphere.center)),X.applyMatrix4(I.matrixWorld).applyMatrix4(at)),Array.isArray(F)){const V=zt.groups;for(let rt=0,ut=V.length;rt<ut;rt++){const dt=V[rt],mt=F[dt.materialIndex];mt&&mt.visible&&g.push(I,zt,mt,et,X.z,dt)}}else F.visible&&g.push(I,zt,F,et,X.z,null)}}const Tt=I.children;for(let zt=0,F=Tt.length;zt<F;zt++)qn(Tt[zt],Y,et,it)}function Zs(I,Y,et,it){const q=I.opaque,Tt=I.transmissive,zt=I.transparent;p.setupLightsView(et),H===!0&&xt.setGlobalState(y.clippingPlanes,et),it&&Et.viewport(C.copy(it)),q.length>0&&ss(q,Y,et),Tt.length>0&&ss(Tt,Y,et),zt.length>0&&ss(zt,Y,et),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function $s(I,Y,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new bi(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?Vi:Si,minFilter:Jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[it.id],zt=it.viewport||C;Tt.setSize(zt.z*y.transmissionResolutionScale,zt.w*y.transmissionResolutionScale);const F=y.getRenderTarget();y.setRenderTarget(Tt),y.getClearColor(z),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),ot&&Xt.render(et);const V=y.toneMapping;y.toneMapping=vi;const rt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),H===!0&&xt.setGlobalState(y.clippingPlanes,it),ss(I,et,it),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let dt=0,mt=Y.length;dt<mt;dt++){const vt=Y[dt],Dt=vt.object,Gt=vt.geometry,kt=vt.material,At=vt.group;if(kt.side===we&&Dt.layers.test(it.layers)){const qt=kt.side;kt.side=hn,kt.needsUpdate=!0,Js(Dt,et,it,Gt,kt,At),kt.side=qt,kt.needsUpdate=!0,ut=!0}}ut===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}y.setRenderTarget(F),y.setClearColor(z,D),rt!==void 0&&(it.viewport=rt),y.toneMapping=V}function ss(I,Y,et){const it=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Tt=I.length;q<Tt;q++){const zt=I[q],F=zt.object,V=zt.geometry,rt=it===null?zt.material:it,ut=zt.group;F.layers.test(et.layers)&&Js(F,Y,et,V,rt,ut)}}function Js(I,Y,et,it,q,Tt){I.onBeforeRender(y,Y,et,it,q,Tt),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(y,Y,et,it,I,Tt),q.transparent===!0&&q.side===we&&q.forceSinglePass===!1?(q.side=hn,q.needsUpdate=!0,y.renderBufferDirect(et,Y,it,q,I,Tt),q.side=wi,q.needsUpdate=!0,y.renderBufferDirect(et,Y,it,q,I,Tt),q.side=we):y.renderBufferDirect(et,Y,it,q,I,Tt),I.onAfterRender(y,Y,et,it,q,Tt)}function os(I,Y,et){Y.isScene!==!0&&(Y=K);const it=Wt.get(I),q=p.state.lights,Tt=p.state.shadowsArray,zt=q.state.version,F=gt.getParameters(I,q.state,Tt,Y,et),V=gt.getProgramCacheKey(F);let rt=it.programs;it.environment=I.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(I.isMeshStandardMaterial?Z:E).get(I.envMap||it.environment),it.envMapRotation=it.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,rt===void 0&&(I.addEventListener("dispose",re),rt=new Map,it.programs=rt);let ut=rt.get(V);if(ut!==void 0){if(it.currentProgram===ut&&it.lightsStateVersion===zt)return Qs(I,F),ut}else F.uniforms=gt.getUniforms(I),I.onBeforeCompile(F,y),ut=gt.acquireProgram(F,V),rt.set(V,ut),it.uniforms=F.uniforms;const dt=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(dt.clippingPlanes=xt.uniform),Qs(I,F),it.needsLights=Kr(I),it.lightsStateVersion=zt,it.needsLights&&(dt.ambientLightColor.value=q.state.ambient,dt.lightProbe.value=q.state.probe,dt.directionalLights.value=q.state.directional,dt.directionalLightShadows.value=q.state.directionalShadow,dt.spotLights.value=q.state.spot,dt.spotLightShadows.value=q.state.spotShadow,dt.rectAreaLights.value=q.state.rectArea,dt.ltc_1.value=q.state.rectAreaLTC1,dt.ltc_2.value=q.state.rectAreaLTC2,dt.pointLights.value=q.state.point,dt.pointLightShadows.value=q.state.pointShadow,dt.hemisphereLights.value=q.state.hemi,dt.directionalShadowMap.value=q.state.directionalShadowMap,dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,dt.spotShadowMap.value=q.state.spotShadowMap,dt.spotLightMatrix.value=q.state.spotLightMatrix,dt.spotLightMap.value=q.state.spotLightMap,dt.pointShadowMap.value=q.state.pointShadowMap,dt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=ut,it.uniformsList=null,ut}function Dn(I){if(I.uniformsList===null){const Y=I.currentProgram.getUniforms();I.uniformsList=Sr.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Qs(I,Y){const et=Wt.get(I);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Uo(I,Y,et,it,q){Y.isScene!==!0&&(Y=K),L.resetTextureUnits();const Tt=Y.fog,zt=it.isMeshStandardMaterial?Y.environment:null,F=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Mn,V=(it.isMeshStandardMaterial?Z:E).get(it.envMap||zt),rt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ut=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),dt=!!et.morphAttributes.position,mt=!!et.morphAttributes.normal,vt=!!et.morphAttributes.color;let Dt=vi;it.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Dt=y.toneMapping);const Gt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,kt=Gt!==void 0?Gt.length:0,At=Wt.get(it),qt=p.state.lights;if(H===!0&&(J===!0||I!==S)){const fn=I===S&&it.id===b;xt.setState(it,I,fn)}let Qt=!1;it.version===At.__version?(At.needsLights&&At.lightsStateVersion!==qt.state.version||At.outputColorSpace!==F||q.isBatchedMesh&&At.batching===!1||!q.isBatchedMesh&&At.batching===!0||q.isBatchedMesh&&At.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&At.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&At.instancing===!1||!q.isInstancedMesh&&At.instancing===!0||q.isSkinnedMesh&&At.skinning===!1||!q.isSkinnedMesh&&At.skinning===!0||q.isInstancedMesh&&At.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&At.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&At.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&At.instancingMorph===!1&&q.morphTexture!==null||At.envMap!==V||it.fog===!0&&At.fog!==Tt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==xt.numPlanes||At.numIntersection!==xt.numIntersection)||At.vertexAlphas!==rt||At.vertexTangents!==ut||At.morphTargets!==dt||At.morphNormals!==mt||At.morphColors!==vt||At.toneMapping!==Dt||At.morphTargetsCount!==kt)&&(Qt=!0):(Qt=!0,At.__version=it.version);let _e=At.currentProgram;Qt===!0&&(_e=os(it,Y,q));let ke=!1,Be=!1,Le=!1;const ye=_e.getUniforms(),dn=At.uniforms;if(Et.useProgram(_e.program)&&(ke=!0,Be=!0,Le=!0),it.id!==b&&(b=it.id,Be=!0),ke||S!==I){Et.buffers.depth.getReversed()?(Q.copy(I.projectionMatrix),ff(Q),pf(Q),ye.setValue(B,"projectionMatrix",Q)):ye.setValue(B,"projectionMatrix",I.projectionMatrix),ye.setValue(B,"viewMatrix",I.matrixWorldInverse);const Sn=ye.map.cameraPosition;Sn!==void 0&&Sn.setValue(B,ft.setFromMatrixPosition(I.matrixWorld)),Rt.logarithmicDepthBuffer&&ye.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ye.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Be=!0,Le=!0)}if(q.isSkinnedMesh){ye.setOptional(B,q,"bindMatrix"),ye.setOptional(B,q,"bindMatrixInverse");const fn=q.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),ye.setValue(B,"boneTexture",fn.boneTexture,L))}q.isBatchedMesh&&(ye.setOptional(B,q,"batchingTexture"),ye.setValue(B,"batchingTexture",q._matricesTexture,L),ye.setOptional(B,q,"batchingIdTexture"),ye.setValue(B,"batchingIdTexture",q._indirectTexture,L),ye.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ye.setValue(B,"batchingColorTexture",q._colorsTexture,L));const Ln=et.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&jt.update(q,et,_e),(Be||At.receiveShadow!==q.receiveShadow)&&(At.receiveShadow=q.receiveShadow,ye.setValue(B,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(dn.envMap.value=V,dn.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Y.environment!==null&&(dn.envMapIntensity.value=Y.environmentIntensity),Be&&(ye.setValue(B,"toneMappingExposure",y.toneMappingExposure),At.needsLights&&jr(dn,Le),Tt&&it.fog===!0&&yt.refreshFogUniforms(dn,Tt),yt.refreshMaterialUniforms(dn,it,k,O,p.state.transmissionRenderTarget[I.id]),Sr.upload(B,Dn(At),dn,L)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Sr.upload(B,Dn(At),dn,L),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ye.setValue(B,"center",q.center),ye.setValue(B,"modelViewMatrix",q.modelViewMatrix),ye.setValue(B,"normalMatrix",q.normalMatrix),ye.setValue(B,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const fn=it.uniformsGroups;for(let Sn=0,Qr=fn.length;Sn<Qr;Sn++){const Hi=fn[Sn];W.update(Hi,_e),W.bind(Hi,_e)}}return _e}function jr(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Kr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,Y,et){Wt.get(I.texture).__webglTexture=Y,Wt.get(I.depthTexture).__webglTexture=et;const it=Wt.get(I);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=et===void 0,it.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){const et=Wt.get(I);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0};const Zr=B.createFramebuffer();this.setRenderTarget=function(I,Y=0,et=0){T=I,w=Y,A=et;let it=!0,q=null,Tt=!1,zt=!1;if(I){const V=Wt.get(I);if(V.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),it=!1;else if(V.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(V.__hasExternalTextures)L.rebindTextures(I,Wt.get(I.texture).__webglTexture,Wt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const dt=I.depthTexture;if(V.__boundDepthTexture!==dt){if(dt!==null&&Wt.has(dt)&&(I.width!==dt.image.width||I.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}const rt=I.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(zt=!0);const ut=Wt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ut[Y])?q=ut[Y][et]:q=ut[Y],Tt=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?q=Wt.get(I).__webglMultisampledFramebuffer:Array.isArray(ut)?q=ut[et]:q=ut,C.copy(I.viewport),U.copy(I.scissor),N=I.scissorTest}else C.copy(ht).multiplyScalar(k).floor(),U.copy(Mt).multiplyScalar(k).floor(),N=wt;if(et!==0&&(q=Zr),Et.bindFramebuffer(B.FRAMEBUFFER,q)&&it&&Et.drawBuffers(I,q),Et.viewport(C),Et.scissor(U),Et.setScissorTest(N),Tt){const V=Wt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,V.__webglTexture,et)}else if(zt){const V=Wt.get(I.texture),rt=Y;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,V.__webglTexture,et,rt)}else if(I!==null&&et!==0){const V=Wt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,V.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(I,Y,et,it,q,Tt,zt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F=Wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(F=F[zt]),F){Et.bindFramebuffer(B.FRAMEBUFFER,F);try{const V=I.texture,rt=V.format,ut=V.type;if(!Rt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-it&&et>=0&&et<=I.height-q&&B.readPixels(Y,et,it,q,ee.convert(rt),ee.convert(ut),Tt)}finally{const V=T!==null?Wt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,V)}}},this.readRenderTargetPixelsAsync=async function(I,Y,et,it,q,Tt,zt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F=Wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(F=F[zt]),F){const V=I.texture,rt=V.format,ut=V.type;if(!Rt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-it&&et>=0&&et<=I.height-q){Et.bindFramebuffer(B.FRAMEBUFFER,F);const dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,Tt.byteLength,B.STREAM_READ),B.readPixels(Y,et,it,q,ee.convert(rt),ee.convert(ut),0);const mt=T!==null?Wt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,mt);const vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await df(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Tt),B.deleteBuffer(dt),B.deleteSync(vt),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,et=0){I.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);const it=Math.pow(2,-et),q=Math.floor(I.image.width*it),Tt=Math.floor(I.image.height*it),zt=Y!==null?Y.x:0,F=Y!==null?Y.y:0;L.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,zt,F,q,Tt),Et.unbindTexture()};const $r=B.createFramebuffer(),Jr=B.createFramebuffer();this.copyTextureToTexture=function(I,Y,et=null,it=null,q=0,Tt=null){I.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,I=arguments[1],Y=arguments[2],Tt=arguments[3]||0,et=null),Tt===null&&(q!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=q,q=0):Tt=0);let zt,F,V,rt,ut,dt,mt,vt,Dt;const Gt=I.isCompressedTexture?I.mipmaps[Tt]:I.image;if(et!==null)zt=et.max.x-et.min.x,F=et.max.y-et.min.y,V=et.isBox3?et.max.z-et.min.z:1,rt=et.min.x,ut=et.min.y,dt=et.isBox3?et.min.z:0;else{const Ln=Math.pow(2,-q);zt=Math.floor(Gt.width*Ln),F=Math.floor(Gt.height*Ln),I.isDataArrayTexture?V=Gt.depth:I.isData3DTexture?V=Math.floor(Gt.depth*Ln):V=1,rt=0,ut=0,dt=0}it!==null?(mt=it.x,vt=it.y,Dt=it.z):(mt=0,vt=0,Dt=0);const kt=ee.convert(Y.format),At=ee.convert(Y.type);let qt;Y.isData3DTexture?(L.setTexture3D(Y,0),qt=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(L.setTexture2DArray(Y,0),qt=B.TEXTURE_2D_ARRAY):(L.setTexture2D(Y,0),qt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const Qt=B.getParameter(B.UNPACK_ROW_LENGTH),_e=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ke=B.getParameter(B.UNPACK_SKIP_PIXELS),Be=B.getParameter(B.UNPACK_SKIP_ROWS),Le=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Gt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Gt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,rt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ut),B.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);const ye=I.isDataArrayTexture||I.isData3DTexture,dn=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){const Ln=Wt.get(I),fn=Wt.get(Y),Sn=Wt.get(Ln.__renderTarget),Qr=Wt.get(fn.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let Hi=0;Hi<V;Hi++)ye&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(I).__webglTexture,q,dt+Hi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(Y).__webglTexture,Tt,Dt+Hi)),B.blitFramebuffer(rt,ut,zt,F,mt,vt,zt,F,B.DEPTH_BUFFER_BIT,B.NEAREST);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||Wt.has(I)){const Ln=Wt.get(I),fn=Wt.get(Y);Et.bindFramebuffer(B.READ_FRAMEBUFFER,$r),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jr);for(let Sn=0;Sn<V;Sn++)ye?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,q,dt+Sn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,q),dn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,Tt,Dt+Sn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,Tt),q!==0?B.blitFramebuffer(rt,ut,zt,F,mt,vt,zt,F,B.COLOR_BUFFER_BIT,B.NEAREST):dn?B.copyTexSubImage3D(qt,Tt,mt,vt,Dt+Sn,rt,ut,zt,F):B.copyTexSubImage2D(qt,Tt,mt,vt,rt,ut,zt,F);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dn?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(qt,Tt,mt,vt,Dt,zt,F,V,kt,At,Gt.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(qt,Tt,mt,vt,Dt,zt,F,V,kt,Gt.data):B.texSubImage3D(qt,Tt,mt,vt,Dt,zt,F,V,kt,At,Gt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Tt,mt,vt,zt,F,kt,At,Gt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Tt,mt,vt,Gt.width,Gt.height,kt,Gt.data):B.texSubImage2D(B.TEXTURE_2D,Tt,mt,vt,zt,F,kt,At,Gt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Qt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ke),B.pixelStorei(B.UNPACK_SKIP_ROWS,Be),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Le),Tt===0&&Y.generateMipmaps&&B.generateMipmap(qt),Et.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,et=null,it=null,q=0){return I.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,it=arguments[1]||null,I=arguments[2],Y=arguments[3],q=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,et,it,q)},this.initRenderTarget=function(I){Wt.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,Et.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}function In(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,e}function Gi(o){let t=o;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Vu(){const t=In(512,512),e=t.getContext("2d");e.clearRect(0,0,512,512);const n=Gi(2026),i=512/2,s=512/2;e.strokeStyle="#4c3522",e.lineCap="round";for(let l=0;l<7;l++){const h=l/7*Math.PI*2+(n()-.5)*.4;e.lineWidth=4+n()*3,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(i+Math.cos(h+.25)*75,s+Math.sin(h+.25)*75,i+Math.cos(h)*165,s+Math.sin(h)*165),e.stroke()}const r=(l,h,u,d,f,m,v,g)=>{e.save(),e.translate(l,h),e.rotate(f);const p=e.createLinearGradient(-u*.4,0,u*.55,0);p.addColorStop(0,m),p.addColorStop(1,v),e.fillStyle=p,e.beginPath(),e.moveTo(-u*.5,0),e.bezierCurveTo(-u*.15,-d,u*.25,-d*.78,u*.56,0),e.bezierCurveTo(u*.25,d*.78,-u*.15,d,-u*.5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(18, 42, 22, 0.32)",e.lineWidth=1.6,e.stroke(),e.strokeStyle=g,e.lineWidth=1.5,e.beginPath(),e.moveTo(-u*.42,0),e.lineTo(u*.44,0),e.stroke(),e.lineWidth=1;for(let x=-.18;x<=.22;x+=.18)e.beginPath(),e.moveTo(u*x,0),e.lineTo(u*(x+.15),-d*.42),e.moveTo(u*x,0),e.lineTo(u*(x+.15),d*.42),e.stroke();e.restore()};[{count:16,rMin:32,rMax:158,base:"#21542b",tip:"#3c803b",vein:"rgba(98,154,78,0.52)",sizeScale:1.15},{count:20,rMin:22,rMax:178,base:"#367f3a",tip:"#64b244",vein:"rgba(148,210,96,0.58)",sizeScale:1.06},{count:16,rMin:16,rMax:170,base:"#58a842",tip:"#9dd654",vein:"rgba(208,242,130,0.65)",sizeScale:.94}].forEach(l=>{for(let h=0;h<l.count;h++){const u=h/l.count*Math.PI*2+(n()-.5)*.42,d=l.rMin+Math.pow(n(),.78)*(l.rMax-l.rMin),f=i+Math.cos(u)*d,m=s+Math.sin(u)*d,v=(64+n()*34)*l.sizeScale,g=(24+n()*12)*l.sizeScale,p=u+(n()-.5)*.75;r(f,m,v,g,p,l.base,l.tip,l.vein)}});const c=new Pn(t);return c.colorSpace=Te,c.anisotropy=8,c}function Ex(){const t=In(512,512),e=t.getContext("2d");e.clearRect(0,0,512,512);const n=Gi(8080),i=512/2,s=512/2,r=(c,l,h,u,d,f,m)=>{e.save(),e.translate(c,l),e.rotate(h),e.strokeStyle="#5c4028",e.lineWidth=3.2,e.beginPath(),e.moveTo(0,0),e.lineTo(u,0),e.stroke();const v=19;for(let g=1;g<=v;g++){const p=g/v,x=p*u,M=(30+n()*15)*(1-p*.45);for(const y of[-1,1]){const R=n();e.strokeStyle=p>.68&&R>.35?m:R>.4?f:d,e.lineWidth=2.4+n()*1.2,e.beginPath(),e.moveTo(x,0),e.lineTo(x+M*.54,y*M*.84),e.stroke()}}e.restore()};for(let c=0;c<2;c++){const l=c===0?10:9,h=c===0?"#2b663e":"#3d854a",u=c===0?"#458c4e":"#68b358",d=c===0?"#5fa856":"#8ed168";for(let f=0;f<l;f++){const m=f/l*Math.PI*2+c*.28+(n()-.5)*.24,v=148+n()*64;r(i+Math.cos(m)*12,s+Math.sin(m)*12,m,v,h,u,d)}}const a=new Pn(t);return a.colorSpace=Te,a.anisotropy=8,a}function Cx(){const t=In(512,512),e=t.getContext("2d"),n=In(512,512),i=n.getContext("2d");e.fillStyle="#b49e84",e.fillRect(0,0,512,512),i.fillStyle="#808080",i.fillRect(0,0,512,512);const s=Gi(404);for(let c=0;c<460;c++){const l=s()*512,h=s()*512,u=12+s()*34,d=s(),f=d>.64?"rgba(216, 194, 162, 0.22)":d>.28?"rgba(132, 108, 82, 0.24)":"rgba(164, 142, 110, 0.20)";for(const m of[-512,0,512])for(const v of[-512,0,512])l+m<-u||l+m>512+u||h+v<-u||h+v>512+u||(e.fillStyle=f,e.beginPath(),e.arc(l+m,h+v,u,0,Math.PI*2),e.fill())}for(let c=0;c<3600;c++){const l=s()*512,h=s()*512,u=3+s()*8,d=s()*Math.PI*2,f=s();e.strokeStyle=f>.72?"rgba(226, 206, 174, 0.42)":f>.34?"rgba(148, 124, 96, 0.46)":"rgba(98, 78, 58, 0.48)",e.lineWidth=1.2+s()*1.4,i.strokeStyle=f>.5?"rgba(218,218,218,0.48)":"rgba(58,58,58,0.48)",i.lineWidth=1.5;for(const m of[0,l>496?-512:l<16?512:9999])m!==9999&&(e.beginPath(),e.moveTo(l+m,h),e.lineTo(l+m+Math.cos(d)*u,h+Math.sin(d)*u),e.stroke(),i.beginPath(),i.moveTo(l+m,h),i.lineTo(l+m+Math.cos(d)*u,h+Math.sin(d)*u),i.stroke())}for(let c=0;c<520;c++){const l=s()*512,h=s()*512,u=1.6+s()*4.2,d=1.2+s()*3.2,f=148+Math.floor(s()*56);e.fillStyle=`rgba(${f+14}, ${f+4}, ${f-10}, 0.46)`,e.beginPath(),e.ellipse(l,h,u,d,s()*Math.PI,0,Math.PI*2),e.fill(),i.fillStyle="rgba(230,230,230,0.42)",i.beginPath(),i.ellipse(l,h,u,d,0,0,Math.PI*2),i.fill()}const r=new Pn(t);r.wrapS=Fe,r.wrapT=Fe,r.repeat.set(36,36),r.colorSpace=Te,r.anisotropy=8;const a=new Pn(n);return a.wrapS=Fe,a.wrapT=Fe,a.repeat.set(36,36),{map:r,bumpMap:a}}function Rx(){const t=In(512,512),e=t.getContext("2d"),n=Gi(717);e.fillStyle="#b49468",e.fillRect(0,0,512,512);for(let s=0;s<450;s++){const r=n()*512,a=n()*512,c=10+n()*32,l=n();e.fillStyle=l>.65?"rgba(218, 190, 144, 0.18)":l>.3?"rgba(138, 102, 66, 0.16)":"rgba(98, 74, 48, 0.14)",e.beginPath(),e.ellipse(r,a,c,c*(.55+n()*.5),n()*Math.PI,0,Math.PI*2),e.fill()}for(let s=0;s<720;s++){const r=n()*512,a=n()*512,c=2+n()*6.5,l=1.6+n()*4.8,h=130+Math.floor(n()*75);e.fillStyle=`rgba(${h+12}, ${h+4}, ${h-10}, 0.58)`,e.beginPath(),e.ellipse(r,a,c,l,n()*Math.PI,0,Math.PI*2),e.fill()}const i=new Pn(t);return i.wrapS=Fe,i.wrapT=Fe,i.colorSpace=Te,i.anisotropy=8,i}function Px(){const t=In(256,256),e=t.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle="#3b6e2d",e.lineWidth=4,e.beginPath(),e.moveTo(128,248),e.quadraticCurveTo(128,130,128,16),e.stroke();const n=15;for(let s=0;s<n;s++){const r=s/(n-1),a=232-r*204,c=(1-Math.abs(r-.34)*1.25)*92+12,l=(1-r*.5)*13;for(const h of[-1,1]){const u=e.createLinearGradient(128,a,128+h*c,a-14);u.addColorStop(0,"#2d6328"),u.addColorStop(.65,"#4c9638"),u.addColorStop(1,"#84c74c"),e.fillStyle=u,e.beginPath(),e.moveTo(128,a),e.quadraticCurveTo(128+h*c*.55,a-l,128+h*c,a-14),e.quadraticCurveTo(128+h*c*.55,a+l*.65,128,a+4),e.closePath(),e.fill()}}const i=new Pn(t);return i.colorSpace=Te,i.anisotropy=4,i}function Ix(){const t=In(1024,1024),e=t.getContext("2d"),n=In(1024,1024),i=n.getContext("2d");i.fillStyle="#000000",i.fillRect(0,0,1024,1024);const s=1024/2,r=1024/2,a=Gi(901),c=e.createRadialGradient(s,r,40,s,r,1024*.52);c.addColorStop(0,"#78808a"),c.addColorStop(.55,"#666f78"),c.addColorStop(1,"#4c555f"),e.fillStyle=c,e.fillRect(0,0,1024,1024);for(let f=0;f<2400;f++){const m=a()*1024,v=a()*1024,g=4+a()*18;e.fillStyle=a()>.5?"rgba(225,232,240,0.05)":"rgba(22,28,34,0.065)",e.beginPath(),e.ellipse(m,v,g,g*(.5+a()*.6),a()*Math.PI,0,Math.PI*2),e.fill()}const l=[110,210,315,420,488];e.strokeStyle="rgba(20, 26, 34, 0.76)",e.lineWidth=6,l.forEach(f=>{e.beginPath(),e.arc(s,r,f,0,Math.PI*2),e.stroke()});for(let f=0;f<16;f++){const m=f/16*Math.PI*2,v=f%2===0?110:210;e.beginPath(),e.moveTo(s+Math.cos(m)*v,r+Math.sin(m)*v),e.lineTo(s+Math.cos(m)*488,r+Math.sin(m)*488),e.stroke()}for(let f=0;f<280;f++){const m=a()*Math.PI*2,v=340+a()*155;e.fillStyle=`rgba(88, 138, 64, ${.18+a()*.28})`,e.beginPath(),e.arc(s+Math.cos(m)*v,r+Math.sin(m)*v,5+a()*14,0,Math.PI*2),e.fill()}const h=(f,m,v)=>{f.save(),f.strokeStyle=m,f.fillStyle=m,v&&(f.shadowColor="#3deaff",f.shadowBlur=18),f.lineWidth=5,[145,255,368].forEach(g=>{f.beginPath(),f.arc(s,r,g,0,Math.PI*2),f.stroke()}),f.lineWidth=9;for(let g=0;g<8;g++){const p=g/8*Math.PI*2+.08;f.beginPath(),f.arc(s,r,312,p,p+.48),f.stroke();const x=g/8*Math.PI*2;f.save(),f.translate(s+Math.cos(x)*255,r+Math.sin(x)*255),f.rotate(x+Math.PI/4),f.fillRect(-10,-10,20,20),f.restore()}f.lineWidth=6,f.beginPath(),f.ellipse(s,r,78,44,0,0,Math.PI*2),f.stroke(),f.beginPath(),f.arc(s,r,24,0,Math.PI*2),f.fill(),f.restore()};h(e,"#5ceeff",!1),h(i,"#4ae8ff",!0);const u=new Pn(t);u.colorSpace=Te,u.anisotropy=8;const d=new Pn(n);return d.colorSpace=Te,{map:u,emissiveMap:d}}function Uc(){const t=In(512,512),e=t.getContext("2d"),n=Gi(313);e.fillStyle="#7c838a",e.fillRect(0,0,512,512);const i=8,s=512/i;for(let a=0;a<i;a++){const h=a%2*64;for(let u=-1;u<=4;u++){const d=u*128+h,f=a*s,m=116+Math.floor((n()-.5)*26);e.fillStyle=`rgb(${m}, ${m+4}, ${m+9})`,e.fillRect(d+2,f+2,124,s-4),e.fillStyle="rgba(255,255,255,0.1)",e.fillRect(d+2,f+2,124,4),e.fillStyle="rgba(18,22,28,0.28)",e.fillRect(d+2,f+s-5,124,3)}}for(let a=0;a<340;a++){const c=n()*512,l=n()*512,h=n()<.28;e.fillStyle=h?`rgba(82, 128, 58, ${.14+n()*.18})`:`rgba(28, 34, 40, ${.07+n()*.09})`,e.beginPath(),e.ellipse(c,l,4+n()*14,3+n()*9,n()*Math.PI,0,Math.PI*2),e.fill()}const r=new Pn(t);return r.wrapS=Fe,r.wrapT=Fe,r.colorSpace=Te,r.anisotropy=8,r}function Gu(){const t=In(512,512),e=t.getContext("2d"),n=Gi(777);e.fillStyle="#8b5e38",e.fillRect(0,0,512,512);const i=8,s=512/i;for(let a=0;a<i;a++){const c=a*s,l=(n()-.5)*24;e.fillStyle=`rgb(${Math.floor(146+l)}, ${Math.floor(98+l*.7)}, ${Math.floor(58+l*.5)})`,e.fillRect(0,c+2,512,s-4),e.strokeStyle="rgba(58, 34, 16, 0.25)",e.lineWidth=2;for(let h=0;h<6;h++){const u=c+6+n()*(s-12);e.beginPath(),e.moveTo(0,u),e.bezierCurveTo(512*.33,u+(n()-.5)*8,512*.66,u+(n()-.5)*8,512,u),e.stroke()}e.fillStyle="#36302c",e.beginPath(),e.arc(22,c+s*.5,4.5,0,Math.PI*2),e.arc(490,c+s*.5,4.5,0,Math.PI*2),e.fill(),e.fillStyle="rgba(26, 16, 8, 0.7)",e.fillRect(0,c+s-3,512,3)}const r=new Pn(t);return r.wrapS=Fe,r.wrapT=Fe,r.colorSpace=Te,r.anisotropy=8,r}function Dx(){const t=In(512,512),e=t.getContext("2d");e.fillStyle="#f3e8ce",e.fillRect(0,0,512,512),e.strokeStyle="rgba(182, 158, 118, 0.16)",e.lineWidth=1;for(let i=0;i<512;i+=8)e.beginPath(),e.moveTo(i,0),e.lineTo(i,512),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();e.strokeStyle="#2d8da6",e.lineWidth=24,e.strokeRect(20,20,472,472),e.strokeStyle="#d49a3a",e.lineWidth=8,e.strokeRect(42,42,428,428),e.save(),e.translate(512/2,512/2),e.fillStyle="#c9872b",e.beginPath(),e.moveTo(0,-110),e.lineTo(42,-20),e.lineTo(155,-55),e.lineTo(95,25),e.lineTo(135,78),e.lineTo(28,45),e.lineTo(0,118),e.lineTo(-28,45),e.lineTo(-135,78),e.lineTo(-95,25),e.lineTo(-155,-55),e.lineTo(-42,-20),e.closePath(),e.fill(),e.fillStyle="#38d8f0",e.beginPath(),e.moveTo(0,-34),e.lineTo(26,0),e.lineTo(0,34),e.lineTo(-26,0),e.closePath(),e.fill(),e.restore();const n=new Pn(t);return n.colorSpace=Te,n.anisotropy=8,n}function Lx(){const t=In(256,256),e=t.getContext("2d"),n=In(256,256),i=n.getContext("2d"),s=Gi(551);e.fillStyle="#684a32",e.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let c=0;c<160;c++){const l=s()*256,h=2+s()*7,u=s()>.42;e.fillStyle=u?"rgba(34, 20, 11, 0.44)":"rgba(148, 116, 86, 0.28)",e.fillRect(l,0,h,256),i.fillStyle=u?"rgba(35,35,35,0.55)":"rgba(215,215,215,0.45)",i.fillRect(l,0,h,256)}for(let c=0;c<28;c++){const l=s()*256,h=s()*256;e.fillStyle="rgba(32, 20, 12, 0.35)",e.beginPath(),e.ellipse(l,h,8+s()*10,3+s()*4,0,0,Math.PI*2),e.fill()}const r=new Pn(t);r.wrapS=Fe,r.wrapT=Fe,r.colorSpace=Te,r.anisotropy=4;const a=new Pn(n);return a.wrapS=Fe,a.wrapT=Fe,{map:r,bumpMap:a}}function Nx(o,t,e,n=[],i=null){const c=new P,l=new Uint16Array(512*512*4);for(let u=0;u<512;u++){const f=(u/511-.5)*e;for(let m=0;m<512;m++){const g=(m/511-.5)*e,p=o(g,f);t(g,f,c);const x=i?i(g,f):0;let M=p>1.2&&c.y>.68?Math.max(0,1-x*1.1):0;if(M>0)for(let R=0;R<n.length;R++){const w=n[R];if(Math.hypot(g-w.x,f-w.z)<w.r){M=0;break}}const y=(u*512+m)*4;l[y]=fo.toHalfFloat(p),l[y+1]=fo.toHalfFloat(c.y),l[y+2]=fo.toHalfFloat(M),l[y+3]=fo.toHalfFloat(x)}}const h=new Io(l,512,512,yn,Vi);return h.minFilter=He,h.magFilter=He,h.wrapS=$n,h.wrapT=$n,h.needsUpdate=!0,{texture:h,minH:-10,maxH:44,worldSize:e}}const Gs=320,Ux=Gs/2,Se=0;function hr(o,t){const e=Math.sin(o*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function vn(o,t){const e=Math.floor(o),n=Math.floor(t),i=o-e,s=t-n,r=i*i*(3-2*i),a=s*s*(3-2*s),c=hr(e,n),l=hr(e+1,n),h=hr(e,n+1),u=hr(e+1,n+1);return c+(l-c)*r+(h-c)*a+(c-l-h+u)*r*a}function Nr(o,t,e=4){let n=0,i=.5,s=1;for(let r=0;r<e;r++)n+=i*(vn(o*s,t*s)*2-1),s*=2.04,i*=.5;return n}function rn(o,t,e){const n=Math.max(0,Math.min(1,(e-o)/(t-o)));return n*n*(3-2*n)}function co(o,t,e,n,i){const s=o-e,r=t-n;return Math.exp(-(s*s+r*r)/(2*i*i))}function Fx(o,t,e,n,i,s){const r=i-e,a=s-n,c=o-e,l=t-n,h=r*r+a*a,u=h>1e-5?Math.max(0,Math.min(1,(c*r+l*a)/h)):0,d=e+u*r,f=n+u*a;return Math.hypot(o-d,t-f)}const zh=[[0,14,-4,-14],[-4,-14,-14,-36],[-14,-36,-16,-52],[-16,-52,-16,-72],[-4,-14,-24,-18],[-24,-18,-42,-22],[-4,-14,18,-20],[18,-20,38,-26],[0,32,16,48],[16,48,32,68]];function Rs(o,t){const e=o+Nr(o*.045+3.1,t*.045-1.7,2)*3.8,n=t+Nr(o*.045-6.4,t*.045+5.2,2)*3.8;let i=999;for(let a=0;a<zh.length;a++){const[c,l,h,u]=zh[a],d=Fx(e,n,c,l,h,u);d<i&&(i=d)}const r=2.45+vn(o*.22,t*.22)*.85;return 1-rn(r*.58,r*1.35,i)}function $t(o,t){const e=Math.hypot(o,t),n=1-rn(108,152,e);let i=4.5+Nr(o*.014,t*.014,4)*11.5;i+=Nr(o*.042+17.3,t*.042-9.1,3)*2.6;const s=Math.hypot(o-0,t-24),r=1-rn(16,36,s);i=i*(1-r*.72)+21.5*r;const a=1-rn(7,13,s);i=i*(1-a)+22*a;const c=co(o,t,-12,-70,34);i=i*(1-c*.65)+5.2*c;const l=1-rn(6,13,Math.hypot(o+16,t+76));i=i*(1-l)+7.4*l;const h=Math.hypot(o-80,t+28),u=1-rn(14,34,h);i+=u*28;const d=1-rn(8,15,h);i=i*(1-d*.8)+33.5*d;const f=Math.hypot(o+74,t+24),m=1-rn(26,46,f);i-=m*14.5;const v=Math.hypot(o+78,t+26),g=1-rn(9,17,v);i=i*(1-g)+9.2*g,i+=co(o,t,34,72,22)*14.5,i+=co(o,t,-44,58,22)*12,i+=co(o,t,42,-96,19)*23,i+=co(o,t,-68,-92,20)*19;let p=i*n-(1-n)*6.5;if(p<0){const x=-p;p=-(x*1.55+1.35*rn(0,.95,x))}return p}const zx=new P;function Ye(o,t,e=zx){const i=$t(o-.6,t),s=$t(o+.6,t),r=$t(o,t-.6),a=$t(o,t+.6);return e.set(i-s,2*.6,r-a).normalize(),e}const ns=[];function Fc(o,t,e,n,i,s,r=!0){const a={type:"box",cx:o,cy:t,cz:e,minX:o-n/2,maxX:o+n/2,minY:t-i/2,maxY:t+i/2,minZ:e-s/2,maxZ:e+s/2,climbable:r};return ns.push(a),a}function gn(o,t,e,n,i,s=!0){const r={type:"cylinder",x:o,z:t,radius:e,minY:n,maxY:i,climbable:s};return ns.push(r),r}function Bx(o){if(o.userData._triVerts)return o.userData._triVerts;const t=o.attributes.position,e=o.index;let n;if(e){n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){const s=e.getX(i);n[i*3]=t.getX(s),n[i*3+1]=t.getY(s),n[i*3+2]=t.getZ(s)}}else n=new Float32Array(t.array);return o.userData._triVerts=n,n}function Hu(o,t,e,n,i,s,r,a){let c=a?-1:1/0,l=!1;for(let h=0;h<o.length;h+=9){const u=o[h],d=o[h+1],f=o[h+2],m=o[h+3]-u,v=o[h+4]-d,g=o[h+5]-f,p=o[h+6]-u,x=o[h+7]-d,M=o[h+8]-f,y=s*M-r*x,R=r*p-i*M,w=i*x-s*p,A=m*y+v*R+g*w;if(A>-1e-7&&A<1e-7)continue;const T=1/A,b=t-u,S=e-d,C=n-f,U=(b*y+S*R+C*w)*T;if(U<-1e-4||U>1.0001)continue;const N=S*g-C*v,z=C*m-b*g,D=b*v-S*m,_=(i*N+s*z+r*D)*T;if(_<-1e-4||U+_>1.0001)continue;const O=(p*N+x*z+M*D)*T;O<0||(a?O>c&&(c=O,l=!0):O<c&&(c=O,l=!0))}return l?c:null}function Wu(o,t,e){const n=o.invMatrix.elements,i=o.maxY+1,s=n[0]*t+n[4]*i+n[8]*e+n[12],r=n[1]*t+n[5]*i+n[9]*e+n[13],a=n[2]*t+n[6]*i+n[10]*e+n[14],c=-n[4],l=-n[5],h=-n[6],u=Hu(o.verts,s,r,a,c,l,h,!1);return u!==null?i-u:null}function zc(o,t,e=!0){const n=Bx(t),i=o.clone(),s=i.clone().invert(),r=i.elements;let a=1/0,c=-1/0,l=1/0,h=-1/0,u=1/0,d=-1/0;for(let m=0;m<n.length;m+=3){const v=n[m],g=n[m+1],p=n[m+2],x=r[0]*v+r[4]*g+r[8]*p+r[12],M=r[1]*v+r[5]*g+r[9]*p+r[13],y=r[2]*v+r[6]*g+r[10]*p+r[14];x<a&&(a=x),x>c&&(c=x),M<l&&(l=M),M>h&&(h=M),y<u&&(u=y),y>d&&(d=y)}const f={type:"rock",cx:r[12],cy:r[13],cz:r[14],minX:a,maxX:c,minY:l,maxY:h,minZ:u,maxZ:d,invMatrix:s,verts:n,climbable:e};return ns.push(f),f}function Fa(o,t,e){let n=$t(o,t);const i=1.15;for(let s=0;s<ns.length;s++){const r=ns[s];if(r.type==="box")o>=r.minX-.25&&o<=r.maxX+.25&&t>=r.minZ-.25&&t<=r.maxZ+.25&&e+i>=r.maxY&&r.maxY>n&&(n=r.maxY);else if(r.type==="cylinder")Math.hypot(o-r.x,t-r.z)<=r.radius+.25&&e+i>=r.maxY&&r.maxY>n&&(n=r.maxY);else if(r.type==="rock"){if(o<r.minX-.28||o>r.maxX+.28||t<r.minZ-.28||t>r.maxZ+.28||r.maxY<=n)continue;const a=[[0,0],[.22,0],[-.22,0],[0,.22],[0,-.22]];for(let c=0;c<a.length;c++){const l=Wu(r,o+a[c][0],t+a[c][1]);l!==null&&e+i>=l&&l+.02>n&&(n=l+.02)}}}return n}function ur(o,t,e){let n=null;const i=o.y+.25,s=o.y+e-.1;for(let r=0;r<ns.length;r++){const a=ns[r];if(!(s<=a.minY||i>=a.maxY-.12)){if(a.type==="box"){const c=Math.max(a.minX,Math.min(o.x,a.maxX)),l=Math.max(a.minZ,Math.min(o.z,a.maxZ)),h=o.x-c,u=o.z-l,d=h*h+u*u;if(d<t*t){let f=0,m=0,v=0;if(d>1e-6){const g=Math.sqrt(d);f=h/g,m=u/g,v=t-g}else{const g=Math.abs(o.x-a.minX),p=Math.abs(a.maxX-o.x),x=Math.abs(o.z-a.minZ),M=Math.abs(a.maxZ-o.z),y=Math.min(g,p,x,M);y===g?(f=-1,v=g+t):y===p?(f=1,v=p+t):y===x?(m=-1,v=x+t):(m=1,v=M+t)}o.x+=f*v,o.z+=m*v,a.climbable&&(n={normal:new P(f,0,m),topY:a.maxY,collider:a})}}else if(a.type==="cylinder"){const c=o.x-a.x,l=o.z-a.z,h=Math.hypot(c,l),u=a.radius+t;if(h<u){const d=h>1e-5?c/h:1,f=h>1e-5?l/h:0,m=u-h;o.x+=d*m,o.z+=f*m,a.climbable&&(n={normal:new P(d,0,f),topY:a.maxY,collider:a})}}else if(a.type==="rock"){if(o.x<a.minX-t||o.x>a.maxX+t||o.z<a.minZ-t||o.z>a.maxZ+t)continue;const c=Wu(a,o.x,o.z);if(c!==null&&o.y>=c-.68)continue;const l=a.invMatrix.elements,h=o.x-a.cx,u=o.z-a.cz,d=Math.hypot(h,u),f=d>1e-4?h/d:1,m=d>1e-4?u/d:0;let v=0;const g=[o.y+.48,o.y+1.05];for(let p=0;p<g.length;p++){const x=g[p]-a.cy,M=Math.hypot(h,x,u);if(M<1e-4)continue;const y=l[0]*h+l[4]*x+l[8]*u,R=l[1]*h+l[5]*x+l[9]*u,w=l[2]*h+l[6]*x+l[10]*u,A=Hu(a.verts,0,0,0,y,R,w,!0);if(A!==null){const T=(A-1)*M+t;T>v&&(v=T)}}v>0&&(o.x+=f*v,o.z+=m*v,a.climbable&&(n={normal:new P(f,0,m),topY:a.maxY,collider:a}))}}}return n}function Ox(){const t=new Uint8Array([102,108,126,255,162,168,178,255,222,226,224,255,255,255,248,255]),e=new Io(t,4,1,yn);return e.minFilter=nn,e.magFilter=nn,e.generateMipmaps=!1,e.needsUpdate=!0,e}function kx(){const t=new ln(Gs,Gs,216,216);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(e.count*3),i=new Float32Array(e.count),s=new tt("#ad8e68"),r=new tt("#8a6d4f"),a=new tt("#6c543c"),c=new tt("#bda077"),l=new tt("#d9be92"),h=new tt("#9298a1"),u=new tt("#606773"),d=new tt("#ebd59e"),f=new tt,m=new P;for(let R=0;R<e.count;R++){const w=e.getX(R),A=e.getZ(R);e.setY(R,$t(w,A))}t.computeVertexNormals();const v=t.attributes.normal;for(let R=0;R<e.count;R++){const w=e.getX(R),A=e.getY(R),T=e.getZ(R);m.set(v.getX(R),v.getY(R),v.getZ(R));const b=1-m.y,S=vn(w*.042+4.1,T*.042-2.7),C=vn(w*.095-11.4,T*.095+6.3),U=vn(w*.19+2.2,T*.19-5.1);f.copy(r).lerp(s,rn(.24,.78,S)),f.lerp(a,rn(.54,.86,C)*.48),f.lerp(c,rn(.68,.92,U)*.34);const N=A>1.8&&b<.22?Rs(w,T):0;if(i[R]=N,N>.01&&f.lerp(l,N*.92),A<2.3){const D=1-rn(-.5,2.3,A);f.lerp(d,D*.95)}const z=rn(.15,.33,b);if(z>.01){const D=h.clone().lerp(u,rn(.3,.75,S));f.lerp(D,z)}n[R*3]=f.r,n[R*3+1]=f.g,n[R*3+2]=f.b}t.setAttribute("color",new Pe(n,3)),t.setAttribute("aPath",new Pe(i,1));const{map:g,bumpMap:p}=Cx(),x=Rx(),M=new he({vertexColors:!0,map:g,bumpMap:p,bumpScale:.42,roughness:.92,metalness:0});M.onBeforeCompile=R=>{R.uniforms.uDirtPathMap={value:x},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
        attribute float aPath;
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNorm;
        varying float vPathWeight;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 tWorld = modelMatrix * vec4(transformed, 1.0);
        vTerrainWorldPos = tWorld.xyz;
        vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
        vPathWeight = aPath;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uDirtPathMap;
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNorm;
        varying float vPathWeight;

        float tHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float tNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x),
            mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float tFbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 3; i++) {
            v += a * tNoise(p);
            p = p * 2.07 + vec2(5.2, -3.1);
            a *= 0.5;
          }
          return v;
        }
        // Soil Studio (GrassSystemThreeJS): Warped Worley cellular dry-crack plate edge distance (F2 - F1)
        vec2 tHash2(vec2 p) {
          p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
          return fract(sin(p) * 43758.5453);
        }
        float tWorleyEdge(vec2 x) {
          vec2 n = floor(x);
          vec2 f = fract(x);
          float md1 = 8.0;
          float md2 = 8.0;
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = vec2(float(i), float(j));
              vec2 o = tHash2(n + g);
              vec2 r = g + o - f;
              float d = dot(r, r);
              if (d < md1) { md2 = md1; md1 = d; }
              else if (d < md2) { md2 = d; }
            }
          }
          return sqrt(md2) - sqrt(md1);
        }
        float vSoilCrackMask;
        float vSoilDampMask;
        float vSoilMossMask;`).replace("#include <map_fragment>",`#ifdef USE_MAP
          vec4 meadowSample = texture2D( map, vMapUv );
          vec4 dirtSample = texture2D( uDirtPathMap, vTerrainWorldPos.xz * 0.14 );

          float slopeAmtMap = 1.0 - clamp(vTerrainWorldNorm.y, 0.0, 1.0);
          float shoreMask = 1.0 - smoothstep(0.6, 2.3, vTerrainWorldPos.y);
          float cliffMask = smoothstep(0.15, 0.33, slopeAmtMap);

          // Blend natural humus topsoil with warm pebbly dirt texture on footpaths, shorelines, and dry patches
          float soilBreakup = smoothstep(0.56, 0.86, tNoise(vTerrainWorldPos.xz * 0.18));
          float dirtBlend = clamp(max(max(vPathWeight, shoreMask * 0.88), soilBreakup * 0.45), 0.0, 1.0);

          vec3 groundTex = mix(meadowSample.rgb * 1.28, dirtSample.rgb * 1.15, dirtBlend);

          // Neutral mineral rock grain on steep cliffs
          float rockLum = dot(dirtSample.rgb, vec3(0.3, 0.59, 0.11));
          groundTex = mix(groundTex, vec3(rockLum * 1.25 + 0.18), cliffMask);

          diffuseColor.rgb *= groundTex;
        #endif`).replace("#include <color_fragment>",`#include <color_fragment>
        // === Soil Studio (GrassSystemThreeJS) procedural soil, Worley fissures, dampness & FBM moss ===
        float slopeAmt = 1.0 - clamp(vTerrainWorldNorm.y, 0.0, 1.0);
        vec2 soilWarp = vec2(tFbm(vTerrainWorldPos.xz * 0.25), tFbm(vTerrainWorldPos.xz * 0.25 + vec2(7.4, -4.1)));

        // 1. Warped Worley cellular dry-soil fissures carved along sun-baked dirt trails & dry highlands
        float edgeDist = tWorleyEdge(vTerrainWorldPos.xz * 0.72 + soilWarp * 0.65);
        float dryZone = clamp(vPathWeight * 0.95 + smoothstep(14.0, 26.0, vTerrainWorldPos.y) * 0.45, 0.0, 1.0) * (1.0 - smoothstep(0.18, 0.34, slopeAmt));
        float crackGroove = (1.0 - smoothstep(0.02, 0.14, edgeDist)) * dryZone;
        vSoilCrackMask = crackGroove;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.46, 0.40, 0.34), crackGroove * 0.72);

        // 2. Damp moisture patches near Mirage Lake, shorelines & valley hollows (darkens albedo + glossy wet sheen!)
        float shoreDamp = 1.0 - smoothstep(-0.2, 2.6, vTerrainWorldPos.y);
        float patchDamp = smoothstep(0.62, 0.84, tFbm(vTerrainWorldPos.xz * 0.065 + vec2(-3.2, 8.1))) * (1.0 - smoothstep(4.0, 18.0, vTerrainWorldPos.y));
        float dampMask = clamp(max(shoreDamp, patchDamp * 0.85), 0.0, 1.0);
        vSoilDampMask = dampMask;
        diffuseColor.rgb *= mix(1.0, 0.66, dampMask * 0.78);

        // 3. Subtle earthy olive-moss clinging only to damp hollows & cool soil pockets (keeps ground natural earth, never green paint!)
        float mossNoise = tFbm(vTerrainWorldPos.xz * 0.16 + soilWarp * 0.45);
        float mossMask = smoothstep(0.66, 0.84, mossNoise) * (1.0 - vPathWeight * 0.92) * smoothstep(0.6, 2.4, vTerrainWorldPos.y) * (0.35 + dampMask * 0.65);
        vSoilMossMask = mossMask;
        vec3 mossCol = mix(vec3(0.26, 0.29, 0.18), vec3(0.35, 0.38, 0.22), tNoise(vTerrainWorldPos.xz * 1.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, mossCol, mossMask * 0.30);

        // Subtle storybook painterly color dappled variation across hills
        float dapple = tNoise(vTerrainWorldPos.xz * 0.085) - 0.5;
        diffuseColor.rgb *= (1.0 + dapple * 0.14);

        // Rich craggy multi-strata granite cliffs: vertical fissures, ochre-mineral bands, creeping cliff moss & dark crevices!
        float rockMask = smoothstep(0.15, 0.33, slopeAmt);
        if (rockMask > 0.01) {
          vec2 cliffUv = vec2(vTerrainWorldPos.x * 0.78 + vTerrainWorldPos.z * 0.62, vTerrainWorldPos.y * 0.85);
          float strata = sin(vTerrainWorldPos.y * 1.45 + tFbm(vTerrainWorldPos.xz * 0.14) * 5.2);
          float strataStep = smoothstep(-0.4, 0.55, strata);
          float microStrata = tFbm(cliffUv * 0.65);

          // Worley angular rock fracture crevices & crags
          float cliffCrackDist = tWorleyEdge(cliffUv * 0.42 + soilWarp * 0.35);
          float cliffCrack = (1.0 - smoothstep(0.02, 0.16, cliffCrackDist)) * rockMask;
          vSoilCrackMask = max(vSoilCrackMask, cliffCrack * 0.95);

          // Multi-tone weathered cliff granite (cool slate-blue shadows + warm sandstone-ochre ledges + dark fissures)
          vec3 slateTone = vec3(0.56, 0.61, 0.68);
          vec3 ochreLedge = vec3(0.98, 0.88, 0.74);
          vec3 cliffTint = mix(slateTone, ochreLedge, strataStep * 0.55 + microStrata * 0.45);
          cliffTint *= mix(1.0, 0.38, cliffCrack * 0.85);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * cliffTint * 1.18, rockMask);

          // Trailing vertical emerald-olive moss & golden lichen streaks clinging along cliff crevices!
          float mossTrail = tFbm(vec2(vTerrainWorldPos.x * 0.28 - vTerrainWorldPos.z * 0.24, vTerrainWorldPos.y * 0.08));
          float cliffMoss = smoothstep(0.54, 0.78, mossTrail) * rockMask * smoothstep(1.2, 4.5, vTerrainWorldPos.y);
          vec3 cliffMossCol = mix(vec3(0.22, 0.38, 0.17), vec3(0.46, 0.56, 0.24), tNoise(cliffUv * 1.1));
          diffuseColor.rgb = mix(diffuseColor.rgb, cliffMossCol, cliffMoss * 0.62);
          vSoilMossMask = max(vSoilMossMask, cliffMoss * 0.75);

          // Subtle warm golden-ochre mineral lichen flecks on dry granite faces
          float lichen = smoothstep(0.76, 0.90, tNoise(cliffUv * 1.65)) * rockMask * (1.0 - cliffMoss);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.64, 0.34), lichen * 0.45);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // Dynamic moisture gloss + velvety moss roughness contrast (Soil Studio)
        roughnessFactor = mix(roughnessFactor, 0.24, vSoilDampMask * 0.82);
        roughnessFactor = mix(roughnessFactor, 0.96, vSoilMossMask * 0.75);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Screen-space derivative relief carving Worley dry soil cracks & raised moss carpet height!
        float soilRelief = -vSoilCrackMask * 0.85 + vSoilMossMask * 0.42;
        vec3 dPosX = dFdx( vViewPosition );
        vec3 dPosY = dFdy( vViewPosition );
        float dRelX = dFdx( soilRelief );
        float dRelY = dFdy( soilRelief );
        vec3 reliefPerturb = normalize( normal - (dPosX * dRelX + dPosY * dRelY) * 1.8 );
        normal = normalize( mix( normal, reliefPerturb, clamp(vSoilCrackMask + vSoilMossMask * 0.65, 0.0, 0.85) ) );`)};const y=new G(t,M);return y.receiveShadow=!0,y.castShadow=!0,y}function Vx(){const t=new Uint8Array(262144),e=new Float32Array(256*256),n=Math.PI*2,i=[[2,1,.34,.4],[-3,2,.25,1.3],[4,-3,.18,2.7],[-5,-4,.14,.9],[7,5,.1,3.8],[-8,6,.08,2.1],[11,-7,.06,4.9],[-13,-9,.045,1.7],[17,11,.03,.6]];for(let a=0;a<256;a++){const c=a/256*n;for(let l=0;l<256;l++){const h=l/256*n;let u=0;for(let d=0;d<i.length;d++){const[f,m,v,g]=i[d];u+=Math.sin(h*f+c*m+g)*v}e[a*256+l]=u}}const s=2.8;for(let a=0;a<256;a++){const c=(a-1+256)%256,l=(a+1)%256;for(let h=0;h<256;h++){const u=(h-1+256)%256,d=(h+1)%256,f=(e[a*256+d]-e[a*256+u])*s,m=(e[l*256+h]-e[c*256+h])*s,v=-f,g=-m,p=1,x=1/Math.hypot(v,g,p),M=(a*256+h)*4;t[M]=Math.round((v*x*.5+.5)*255),t[M+1]=Math.round((g*x*.5+.5)*255),t[M+2]=Math.round((p*x*.5+.5)*255),t[M+3]=255}}const r=new Io(t,256,256,yn);return r.wrapS=Fe,r.wrapT=Fe,r.minFilter=Jn,r.magFilter=He,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Gx(o,t,e=0){const n=Vx(),i=new ln(820,820,180,180);i.rotateX(-Math.PI/2);const s={uTime:{value:0},uTerrainData:{value:t.texture},uWorldSize:{value:t.worldSize},uNormalMap:{value:n},tSceneColor:{value:null},tSceneDepth:{value:null},uHasPrePass:{value:0},uResolution:{value:new It(1280,720)},uNear:{value:.25},uFar:{value:600},uViewMatrix:{value:new oe},uProjMatrix:{value:new oe},uSunDir:{value:new P(.62,.62,-.48).normalize()},uSunColor:{value:new tt("#fff2cf")},uSkyTop:{value:new tt("#226ed4")},uSkyReflect:{value:new tt("#c2e9fa")},uShallowTint:{value:new tt("#3fd8ce")},uDeepTint:{value:new tt("#0a325e")},uFoamColor:{value:new tt("#f6fdff")},uFogColor:{value:new tt("#bce4f7")},uFogNear:{value:110},uFogFar:{value:360},uPlayerPos:{value:new P(0,40,24)},uPlayerSpeed:{value:0}},r=new ze({uniforms:s,transparent:!1,side:we,vertexShader:`
      uniform float uTime;
      uniform sampler2D uTerrainData;
      uniform float uWorldSize;

      varying vec3 vWorldPos;
      varying vec3 vViewPos;
      varying vec3 vWaveNormal;
      varying float vCrest;
      varying float vFogDepth;

      vec3 gerstner(vec2 pos, vec2 dir, float steepness, float wavelength, float speed, inout vec3 tangent, inout vec3 binormal) {
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k) * speed;
        vec2 d = normalize(dir);
        float f = k * (dot(d, pos) - c * uTime);
        float a = steepness / k;

        tangent += vec3(
          -d.x * d.x * (steepness * sin(f)),
          d.x * (steepness * cos(f)),
          -d.x * d.y * (steepness * sin(f))
        );
        binormal += vec3(
          -d.x * d.y * (steepness * sin(f)),
          d.y * (steepness * cos(f)),
          -d.y * d.y * (steepness * sin(f))
        );
        return vec3(d.x * (a * cos(f)), a * sin(f), d.y * (a * cos(f)));
      }

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);

        vec2 hUv = (wp.xz / uWorldSize) + 0.5;
        float inlandPond = 1.0 - smoothstep(82.0, 128.0, length(wp.xz));
        float depthScale = 1.0;
        if (hUv.x >= 0.0 && hUv.x <= 1.0 && hUv.y >= 0.0 && hUv.y <= 1.0) {
          float th = texture2D(uTerrainData, hUv).r;
          float d = max(0.0, -th);
          // Lively visible ripples & wavelets in ponds/Mirror Lake; full rolling ocean swells in open sea!
          float pondCalm = mix(1.0, 0.40, inlandPond);
          depthScale = clamp(d / 1.5, 0.34, 1.0) * pondCalm;
        }

        vec3 tangent = vec3(1.0, 0.0, 0.0);
        vec3 binormal = vec3(0.0, 0.0, 1.0);
        vec3 disp = vec3(0.0);

        disp += gerstner(wp.xz, vec2( 0.85,  0.52), 0.13 * depthScale, 28.0, 0.72, tangent, binormal);
        disp += gerstner(wp.xz, vec2(-0.42,  0.90), 0.10 * depthScale, 19.0, 0.82, tangent, binormal);
        disp += gerstner(wp.xz, vec2( 0.25, -0.96), 0.08 * depthScale, 13.5, 0.90, tangent, binormal);
        disp += gerstner(wp.xz, vec2(-0.88, -0.46), 0.07 * depthScale,  9.2, 1.02, tangent, binormal);
        disp += gerstner(wp.xz, vec2( 0.96, -0.24), 0.06 * depthScale,  6.4, 1.15, tangent, binormal);
        disp += gerstner(wp.xz, vec2(-0.22,  0.97), 0.05 * depthScale,  4.3, 1.25, tangent, binormal);

        wp.xyz += disp;
        vWorldPos = wp.xyz;
        vWaveNormal = normalize(cross(binormal, tangent));
        vCrest = clamp(disp.y * 1.45 + 0.25, 0.0, 1.0);

        vec4 mv = viewMatrix * wp;
        vViewPos = mv.xyz;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uTerrainData;
      uniform float uWorldSize;
      uniform sampler2D uNormalMap;
      uniform sampler2D tSceneColor;
      uniform sampler2D tSceneDepth;
      uniform float uHasPrePass;
      uniform vec2 uResolution;
      uniform float uNear;
      uniform float uFar;
      uniform mat4 uViewMatrix;
      uniform mat4 uProjMatrix;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyReflect;
      uniform vec3 uShallowTint;
      uniform vec3 uDeepTint;
      uniform vec3 uFoamColor;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;
      uniform vec3 uPlayerPos;
      uniform float uPlayerSpeed;

      varying vec3 vWorldPos;
      varying vec3 vViewPos;
      varying vec3 vWaveNormal;
      varying float vCrest;
      varying float vFogDepth;

      vec2 hash22(vec2 p) {
        p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
        return fract(sin(p) * 43758.5453);
      }

      float vNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
        float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
        float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
        float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbmFoam(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * vNoise(p);
          p = p * 2.08 + vec2(3.7, -2.3);
          a *= 0.5;
        }
        return v;
      }

      float voronoi(vec2 x, float t) {
        vec2 n = floor(x);
        vec2 f = fract(x);
        float md = 1.0;
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = hash22(n + g);
            o = 0.5 + 0.45 * sin(t + 6.2831 * o);
            vec2 r = g + o - f;
            md = min(md, dot(r, r));
          }
        }
        return sqrt(md);
      }

      float linearizeDepth(float z) {
        float ndc = z * 2.0 - 1.0;
        return (2.0 * uNear * uFar) / (uFar + uNear - ndc * (uFar - uNear));
      }

      // Compact Screen-Space Reflection (SSR) raymarch against pre-water scene depth
      vec4 traceSSR(vec3 viewOrigin, vec3 viewRefl) {
        if (uHasPrePass < 0.5) return vec4(0.0);
        // Rays pointing toward camera or steeply down won't hit above-water landmarks cleanly
        if (viewRefl.z > 0.35) return vec4(0.0);

        float stepSize = 1.65;
        vec3 rayPos = viewOrigin + viewRefl * 0.65;
        vec2 hitUv = vec2(0.0);
        bool hit = false;

        for (int i = 0; i < 18; i++) {
          rayPos += viewRefl * stepSize;
          stepSize *= 1.18;

          vec4 clip = uProjMatrix * vec4(rayPos, 1.0);
          if (clip.w <= 0.0) break;
          vec2 uv = (clip.xy / clip.w) * 0.5 + 0.5;
          if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.01 || uv.y > 0.99) break;

          float rayDepth = -rayPos.z;
          float sceneDepth = linearizeDepth(texture2D(tSceneDepth, uv).x);
          float diff = rayDepth - sceneDepth;

          // Valid hit on solid geometry (skip distant sky dome depth near uFar)
          if (diff > 0.0 && diff < stepSize * 2.2 && sceneDepth < uFar * 0.85) {
            // 3-step binary search refinement for crisp reflections
            vec3 lo = rayPos - viewRefl * (stepSize / 1.18);
            vec3 hi = rayPos;
            for (int b = 0; b < 3; b++) {
              vec3 mid = 0.5 * (lo + hi);
              vec4 mc = uProjMatrix * vec4(mid, 1.0);
              vec2 muv = (mc.xy / mc.w) * 0.5 + 0.5;
              float md = linearizeDepth(texture2D(tSceneDepth, clamp(muv, 0.002, 0.998)).x);
              if (-mid.z > md) {
                hi = mid;
                hitUv = muv;
              } else {
                lo = mid;
              }
            }
            hit = true;
            break;
          }
        }

        if (!hit) return vec4(0.0);

        // Smooth edge fade near viewport boundaries so reflections never pop sharply
        vec2 edge = smoothstep(0.0, 0.14, hitUv) * (1.0 - smoothstep(0.86, 1.0, hitUv));
        float confidence = edge.x * edge.y;
        vec3 reflCol = texture2D(tSceneColor, clamp(hitUv, 0.002, 0.998)).rgb;
        return vec4(reflCol, confidence);
      }

      void main() {
        vec2 screenUv = gl_FragCoord.xy / uResolution;
        float surfaceDepth = -vViewPos.z;

        // 1. Exact water column depth: combine terrain heightmap & screen-space pre-pass depth
        vec2 hUv = (vWorldPos.xz / uWorldSize) + 0.5;
        float terrainDepth = 16.0;
        if (hUv.x >= 0.0 && hUv.x <= 1.0 && hUv.y >= 0.0 && hUv.y <= 1.0) {
          float terrainH = texture2D(uTerrainData, hUv).r;
          terrainDepth = max(0.0, vWorldPos.y - terrainH);
        }

        float sceneDepthCenter = surfaceDepth + terrainDepth;
        if (uHasPrePass > 0.5) {
          sceneDepthCenter = linearizeDepth(texture2D(tSceneDepth, screenUv).x);
        }
        float rayWaterThickness = max(0.0, sceneDepthCenter - surfaceDepth);
        float inlandPond = 1.0 - smoothstep(82.0, 128.0, length(vWorldPos.xz));

        // True physical water column thickness (zero opaque bias — crystal-clear ponds!)
        float trueDepth = max(0.0, min(terrainDepth, rayWaterThickness + 0.25));
        float shoreFeather = smoothstep(0.0, 0.08, trueDepth);

        // 2. 3-Tier Cascaded Detail Normals + Lively Wind Ripples + Player Swim/Wade Concentric Ripples
        vec2 uvCoarse = vWorldPos.xz * 0.036 + vec2( uTime * 0.022,  uTime * 0.015);
        vec2 uvMedium = vWorldPos.xz * 0.125 + vec2(-uTime * 0.032,  uTime * 0.026);
        vec2 uvFine   = vWorldPos.xz * 0.380 + vec2( uTime * 0.048, -uTime * 0.040);

        vec3 nCoarse = texture2D(uNormalMap, uvCoarse).rgb * 2.0 - 1.0;
        vec3 nMedium = texture2D(uNormalMap, uvMedium).rgb * 2.0 - 1.0;
        vec3 nFine   = texture2D(uNormalMap, uvFine).rgb * 2.0 - 1.0;

        float medFade  = 1.0 - smoothstep(65.0, 260.0, vFogDepth);
        float fineFade = 1.0 - smoothstep(16.0, 105.0, vFogDepth);
        // Keep lively shimmering wavelets & ripples across BOTH calm ponds and open ocean!
        vec2 rippleXZ = (nCoarse.xy * 0.28 * mix(1.0, 0.58, inlandPond)
                      + nMedium.xy * 0.24 * medFade * mix(1.0, 0.92, inlandPond)
                      + nFine.xy   * 0.20 * fineFade * mix(1.0, 1.15, inlandPond)) * shoreFeather;

        // Expanding concentric water rings & splash wake around wading/swimming player!
        float playerInWater = 1.0 - smoothstep(-0.05, 0.35, uPlayerPos.y);
        float swimmerWakeFoam = 0.0;
        if (playerInWater > 0.01) {
          vec2 toPl = vWorldPos.xz - uPlayerPos.xz;
          float dPl = length(toPl);
          if (dPl < 6.0 && dPl > 0.05) {
            vec2 rDir = toPl / dPl;
            float ringEnv = (1.0 - smoothstep(0.25, 5.5, dPl)) * playerInWater;
            float amp = 0.45 + clamp(uPlayerSpeed * 0.14, 0.0, 0.65);
            float ringWave = cos(dPl * 6.8 - uTime * 6.4) * ringEnv * amp;
            rippleXZ += rDir * ringWave * 0.34;
            float splashRing = smoothstep(0.55, 0.96, sin(dPl * 6.8 - uTime * 6.4)) * (1.0 - smoothstep(0.3, 2.4, dPl)) * playerInWater;
            swimmerWakeFoam = splashRing * (0.32 + clamp(uPlayerSpeed * 0.1, 0.0, 0.45));
          }
        }

        vec3 N = normalize(vWaveNormal + vec3(rippleXZ.x, 0.0, rippleXZ.y));

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        // 3. Crystal-Clear Physical Beer-Lambert Transparency for BOTH Ponds AND Open Ocean!
        // Open ocean keeps full wave energy while remaining crystal-clear through coastal shallows & kelp beds!
        vec3 sigmaOcean = vec3(0.19, 0.068, 0.036);
        vec3 sigmaPond  = vec3(0.14, 0.062, 0.044);
        vec3 sigma = mix(sigmaOcean, sigmaPond, inlandPond);
        vec3 transmittance = exp(-trueDepth * sigma);
        vec3 waterScatter = mix(uDeepTint, uShallowTint, clamp(transmittance.g, 0.0, 1.0));

        vec3 refractedScene = vec3(0.68, 0.60, 0.46);
        if (uHasPrePass > 0.5) {
          float refractStrength = clamp(trueDepth * 0.016, 0.0, 0.030) * (1.0 - smoothstep(55.0, 210.0, vFogDepth));
          vec2 refrUv = clamp(screenUv + N.xz * refractStrength, vec2(0.002), vec2(0.998));
          float refrDepth = linearizeDepth(texture2D(tSceneDepth, refrUv).x);
          // Guard: if distorted UV lands on an object ABOVE the water surface, fall back to undistorted UV
          if (refrDepth < surfaceDepth - 0.04) {
            refrUv = screenUv;
          }
          refractedScene = texture2D(tSceneColor, refrUv).rgb;
        }

        // Crisp dual Voronoi sunlight caustics dancing visibly across submerged pond beds & clear ocean shallows
        vec2 cUv = vWorldPos.xz * mix(0.30, 0.46, inlandPond) + N.xz * 0.72;
        float v1 = voronoi(cUv + vec2(uTime * 0.16, uTime * 0.11), uTime * 1.2);
        float v2 = voronoi(cUv * 1.45 - vec2(uTime * 0.13, -uTime * 0.14), uTime * 0.95);
        float causticNet = pow(clamp((v1 + v2) * 0.56, 0.0, 1.0), 2.7);
        float causticVis = exp(-trueDepth * 0.18) * shoreFeather * max(dot(vec3(0.0, 1.0, 0.0), L), 0.18);
        refractedScene += uSunColor * causticNet * causticVis * mix(0.92, 0.96, inlandPond);

        // True Beer-Lambert composition: crystal-clear underwater transmission + luminous sapphire depth scatter in deep sea
        float scatterWeight = mix(0.46, 0.22, inlandPond);
        vec3 refracted = refractedScene * transmittance + waterScatter * (vec3(1.0) - transmittance) * scatterWeight;

        // 4. Wave-Crest Subsurface Scattering (SSS) — vivid emerald-aqua sunlight glowing through rolling ocean wave crests!
        float backLight = pow(clamp(dot(V, -L + N * 0.45), 0.0, 1.0), 3.6);
        float sssMask = clamp(vCrest * 0.90 + 0.15, 0.0, 1.0) * mix(1.0, 0.28, inlandPond);
        refracted += vec3(0.10, 0.80, 0.74) * uSunColor * backLight * sssMask * 0.82;

        // 5. Real Screen-Space Reflections (SSR) with smooth atmospheric Sky fallback
        vec3 R = reflect(-V, N);
        vec3 skyRef = mix(uSkyReflect, uSkyTop, pow(max(R.y, 0.0), 0.65));

        vec3 viewN = normalize(mat3(uViewMatrix) * normalize(mix(vWaveNormal, N, 0.62)));
        vec3 viewV = normalize(vViewPos);
        vec3 viewR = reflect(viewV, viewN);
        vec4 ssr = traceSSR(vViewPos, viewR);
        vec3 reflectionCol = mix(skyRef, ssr.rgb, ssr.a * 0.92);

        // Physical Schlick Fresnel (F0 = 0.02): crystal-clear looking down, shimmering sky reflection at grazing angles!
        float NdotV = max(dot(N, V), 0.001);
        float fresnel = (0.02 + 0.98 * pow(1.0 - NdotV, 5.0)) * shoreFeather;
        vec3 col = mix(refracted, reflectionCol, clamp(fresnel * 0.92, 0.0, 0.92));

        // 6. Crisp GGX-style Sun Specular Glitter across lively ripples & ocean waves
        vec3 H = normalize(L + V);
        float NdotH = max(dot(N, H), 0.0);
        float specSharp = pow(NdotH, 320.0) * 2.9 * shoreFeather;
        float specBroad = pow(NdotH, 40.0) * 0.26 * shoreFeather;
        col += uSunColor * (specSharp + specBroad);

        // 7. Ocean Surf & Whitecap Foam (open sea keeps lively breaking waves & whitecaps; ponds get only subtle swimmer ripples!)
        float oceanExposure = 1.0 - inlandPond;
        vec2 flowUv = vWorldPos.xz * 0.42 + vec2(uTime * 0.28, -uTime * 0.18) + N.xz * 0.9;
        float lace = fbmFoam(flowUv);
        float laceFine = fbmFoam(flowUv * 2.3 - vec2(uTime * 0.22, uTime * 0.15));
        float featherPattern = lace * 0.65 + laceFine * 0.35;

        float shoreEdge = (1.0 - smoothstep(0.02, 0.26 + featherPattern * 0.24, terrainDepth)) * oceanExposure;
        float surfWave = sin(terrainDepth * 6.0 - uTime * 2.6 + featherPattern * 4.2);
        float surfLace = smoothstep(0.36, 0.86, surfWave) * smoothstep(0.42, 0.74, featherPattern) * (1.0 - smoothstep(0.18, 1.85, terrainDepth)) * oceanExposure;

        float crestTrigger = smoothstep(0.62, 0.92, vCrest + (featherPattern - 0.5) * 0.38);
        float whitecapLace = crestTrigger * smoothstep(0.38, 0.72, laceFine) * smoothstep(0.85, 3.0, terrainDepth) * oceanExposure;

        float foam = clamp(max(max(max(shoreEdge * 0.72, surfLace * 0.76), whitecapLace * 0.64), swimmerWakeFoam), 0.0, 1.0);
        vec3 litFoam = uFoamColor * (0.82 + 0.28 * max(dot(N, L), 0.0));
        col = mix(col, litFoam, foam);

        // 8. Atmospheric distance fog
        float fogFactor = smoothstep(uFogNear, uFogFar, vFogDepth);
        col = mix(col, uFogColor, fogFactor);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),a=new G(i,r);a.position.y=e,o.add(a);const c=110,l=new se(.085,6,6),h=new he({color:"#e8fbff",emissive:new tt("#7adfff"),emissiveIntensity:.35,transparent:!0,opacity:.85,roughness:.15,metalness:.05,depthWrite:!1}),u=new Xe(l,h,c);u.frustumCulled=!1,o.add(u);const d=[];for(let w=0;w<c;w++)d.push({active:!1,isBubble:!1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:1});let f=0;const m=8,v=[],g=new Hr(.32,.56,24);g.rotateX(-Math.PI/2);for(let w=0;w<m;w++){const A=new tn({color:"#f2fcff",transparent:!0,opacity:0,depthWrite:!1,side:we}),T=new G(g,A);T.visible=!1,o.add(T),v.push({mesh:T,mat:A,active:!1,life:0,maxLife:.85,maxScale:4.5})}let p=0;const x=new Ae;return{mesh:a,uniforms:s,emitSplash:(w,A=1)=>{const T=Math.min(28,Math.max(6,Math.round(A*20)));for(let S=0;S<T;S++){const C=d[f];f=(f+1)%c;const U=Math.random()*Math.PI*2,N=(1.1+Math.random()*2.4)*Math.min(1.5,A);C.active=!0,C.isBubble=!1,C.x=w.x+(Math.random()-.5)*.45,C.y=e+.08,C.z=w.z+(Math.random()-.5)*.45,C.vx=Math.cos(U)*N,C.vy=(2.2+Math.random()*3.4)*Math.min(1.45,A),C.vz=Math.sin(U)*N,C.life=0,C.maxLife=.45+Math.random()*.42,C.size=(.65+Math.random()*.85)*Math.min(1.3,.7+A*.45)}const b=v[p];p=(p+1)%m,b.active=!0,b.life=0,b.maxLife=.65+A*.35,b.maxScale=2.4+A*3.2,b.mesh.position.set(w.x,e+.06,w.z),b.mesh.visible=!0},emitBubbles:(w,A=3)=>{for(let T=0;T<A;T++){const b=d[f];f=(f+1)%c,b.active=!0,b.isBubble=!0,b.x=w.x+(Math.random()-.5)*.55,b.y=w.y+.75+(Math.random()-.5)*.35,b.z=w.z+(Math.random()-.5)*.55,b.vx=(Math.random()-.5)*.35,b.vy=1.15+Math.random()*1.1,b.vz=(Math.random()-.5)*.35,b.life=0,b.maxLife=1.4+Math.random()*1.1,b.size=.55+Math.random()*.65}},updateFX:w=>{for(let A=0;A<c;A++){const T=d[A];if(!T.active){x.position.set(0,-500,0),x.scale.setScalar(.001),x.updateMatrix(),u.setMatrixAt(A,x.matrix);continue}if(T.life+=w,T.life>=T.maxLife||T.isBubble&&T.y>=e-.04){T.active=!1,x.position.set(0,-500,0),x.scale.setScalar(.001),x.updateMatrix(),u.setMatrixAt(A,x.matrix);continue}T.isBubble?(T.x+=(T.vx+Math.sin(T.life*8+A)*.25)*w,T.z+=(T.vz+Math.cos(T.life*7+A)*.25)*w,T.y+=T.vy*w):(T.vy-=12.8*w,T.x+=T.vx*w,T.y+=T.vy*w,T.z+=T.vz*w,T.y<e-.05&&(T.active=!1));const b=1-T.life/T.maxLife;x.position.set(T.x,T.y,T.z),x.scale.setScalar(Math.max(.01,T.size*(T.isBubble?.8+(1-b)*.45:b))),x.updateMatrix(),u.setMatrixAt(A,x.matrix)}u.instanceMatrix.needsUpdate=!0;for(let A=0;A<m;A++){const T=v[A];if(!T.active)continue;T.life+=w;const b=T.life/T.maxLife;if(b>=1){T.active=!1,T.mesh.visible=!1;continue}const S=1-Math.pow(1-b,2.2);T.mesh.scale.setScalar(.55+S*T.maxScale),T.mat.opacity=(1-b)*.68}}}}function Hx(o){let t=o;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Ms(o,t,e,n,i,s){const r=new Au(t),a=o.pos.length/3,c=[],l=[],h=[];for(let M=0;M<=i;M++)c.push(r.getTangent(M/i).normalize());const u=Math.abs(c[0].y)<.9?new P(0,1,0):new P(1,0,0),d=new P().crossVectors(c[0],u).normalize();l.push(d),h.push(new P().crossVectors(c[0],d).normalize());const f=new P,m=new oe;for(let M=1;M<=i;M++){const y=l[M-1].clone();if(f.crossVectors(c[M-1],c[M]),f.lengthSq()>1e-8){f.normalize();const R=Math.acos(Ct.clamp(c[M-1].dot(c[M]),-1,1));m.makeRotationAxis(f,R),y.applyMatrix4(m).normalize()}l.push(y),h.push(new P().crossVectors(c[M],y).normalize())}const v=new P,g=new P,p=r.getLength();for(let M=0;M<=i;M++){const y=M/i;r.getPoint(y,v);const R=y<.14&&e>.25?Math.pow(1-y/.14,2)*e*.42:0,w=Ct.lerp(e,n,Math.pow(y,.85))+R,A=l[M],T=h[M];for(let b=0;b<=s;b++){const S=b/s,C=S*Math.PI*2,U=Math.cos(C),N=Math.sin(C);g.set(A.x*U+T.x*N,A.y*U+T.y*N,A.z*U+T.z*N).normalize(),o.pos.push(v.x+g.x*w,v.y+g.y*w,v.z+g.z*w),o.nrm.push(g.x,g.y,g.z),o.uv.push(S*2,y*p*.65)}}const x=s+1;for(let M=0;M<i;M++)for(let y=0;y<s;y++){const R=a+M*x+y,w=a+(M+1)*x+y,A=a+(M+1)*x+(y+1),T=a+M*x+(y+1);o.idx.push(R,w,T,w,A,T)}return r}function Wx(){const o=[0,0,0,-.25,.05,.25,0,-.01,.27,.25,.05,.25,-.28,.07,.6,0,.02,.63,.28,.07,.6,0,-.06,1.02],t=[.5,0,.05,.3,.5,.3,.95,.3,.08,.68,.5,.68,.92,.68,.5,1],e=[0,1,2,0,2,3,1,4,5,1,5,2,2,5,6,2,6,3,4,7,5,5,7,6],n=new Ce;return n.setAttribute("position",new ie(o,3)),n.setAttribute("uv",new ie(t,2)),n.setIndex(e),n.computeVertexNormals(),n}function Xu(o=2.05){const t=(d,f,m)=>{const v=new ln(o,o,2,2),g=v.attributes.position;for(let p=0;p<g.count;p++){const x=g.getX(p),M=g.getY(p);g.setZ(p,-(x*x+M*M)*.14)}return v.rotateX(d),v.rotateY(f),v.rotateZ(m),v.computeVertexNormals(),v},e=[t(.18,0,0),t(-.22,Math.PI*.34,.15),t(.28,-Math.PI*.34,-.15)];let n=0,i=0;e.forEach(d=>{n+=d.attributes.position.count,i+=d.index.count});const s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*2),c=new Uint16Array(i);let l=0,h=0;e.forEach(d=>{s.set(d.attributes.position.array,l*3),r.set(d.attributes.normal.array,l*3),a.set(d.attributes.uv.array,l*2);const f=d.index.array;for(let m=0;m<f.length;m++)c[h+m]=f[m]+l;l+=d.attributes.position.count,h+=f.length});const u=new Ce;return u.setAttribute("position",new Pe(s,3)),u.setAttribute("normal",new Pe(r,3)),u.setAttribute("uv",new Pe(a,2)),u.setIndex(new Pe(c,1)),u}function Xx(o=2.4){const t=(d,f)=>{const m=new ln(o,o,2,2);m.rotateX(-Math.PI/2);const v=m.attributes.position;for(let g=0;g<v.count;g++){const p=v.getX(g),x=v.getZ(g);v.setY(g,-(p*p+x*x)*.16)}return m.rotateX(f),m.rotateY(d),m.computeVertexNormals(),m},e=[t(0,.24),t(Math.PI*.45,-.2)];let n=0,i=0;e.forEach(d=>{n+=d.attributes.position.count,i+=d.index.count});const s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*2),c=new Uint16Array(i);let l=0,h=0;e.forEach(d=>{s.set(d.attributes.position.array,l*3),r.set(d.attributes.normal.array,l*3),a.set(d.attributes.uv.array,l*2);const f=d.index.array;for(let m=0;m<f.length;m++)c[h+m]=f[m]+l;l+=d.attributes.position.count,h+=f.length});const u=new Ce;return u.setAttribute("position",new Pe(s,3)),u.setAttribute("normal",new Pe(r,3)),u.setAttribute("uv",new Pe(a,2)),u.setIndex(new Pe(c,1)),u}const Yu=`
vec2 getForestWind(vec3 wp, float t) {
  float gust = sin(wp.x * 0.042 - wp.z * 0.034 + t * 1.35) * 0.5 + 0.5;
  float wave = sin(wp.x * 0.085 + wp.z * 0.065 + t * 1.85);
  float strength = (wave * 0.34 + gust * 0.46);
  return vec2(strength, strength * 0.55);
}
`;function Yx(o,t="#4b9e36"){const e=new he({color:t,roughness:.64,metalness:.02,side:we});return e.onBeforeCompile=n=>{n.uniforms.uTime=o.uTime,n.uniforms.uSunDir=o.uSunDir,n.uniforms.uSunColor=o.uSunColor,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aCanopyInfo; // xyz = outward canopy radial normal, w = 0(inner core)..1(outer sunlit shell)
        uniform float uTime;
        varying vec3 vLeafWorldPos;
        varying vec4 vCanopyInfo;
        varying vec2 vLeafUv;
        ${Yu}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLeafUv = uv;
        vCanopyInfo = aCanopyInfo;
        vec3 instOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float phase = instOrigin.x * 0.65 + instOrigin.z * 0.55 + instOrigin.y * 0.9;
        float pitch = sin(uTime * 3.4 + phase) * 0.34 + sin(uTime * 6.2 + phase * 1.7) * 0.1;
        float roll  = cos(uTime * 2.7 + phase * 1.3) * 0.26;

        float cp = cos(pitch), sp = sin(pitch);
        float cr = cos(roll),  sr = sin(roll);

        vec3 p = transformed;
        p = vec3(p.x, p.y * cp - p.z * sp, p.y * sp + p.z * cp);
        p = vec3(p.x * cr - p.y * sr, p.x * sr + p.y * cr, p.z);

        vec2 mw = getForestWind(instOrigin, uTime);
        transformed = p + vec3(mw.x * 0.42, 0.0, mw.y * 0.42);
        vLeafWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vLeafWorldPos;
        varying vec4 vCanopyInfo;
        varying vec2 vLeafUv;`).replace("#include <color_fragment>",`#include <color_fragment>
        // Strong volumetric crown light/shadow sculpting (sunlit side bright, inner & shaded side deep emerald!)
        vec3 cNorm = normalize(vCanopyInfo.xyz);
        float cLit = clamp(dot(cNorm, normalize(uSunDir)) * 0.5 + 0.5, 0.0, 1.0);
        float sunSide = smoothstep(0.18, 0.85, cLit);
        float shellAO = mix(0.32, 1.08, vCanopyInfo.w);
        float midrib = 1.0 - smoothstep(0.0, 0.06, abs(vLeafUv.x - 0.5));
        vec3 shadeTint = mix(vec3(0.32, 0.48, 0.46), vec3(1.16, 1.14, 0.96), sunSide);
        diffuseColor.rgb *= shadeTint * shellAO * mix(0.76, 1.16, vLeafUv.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.18, midrib * 0.35);`).replace("#include <dithering_fragment>",`// Selective tight sun-cone leaf translucency (ONLY glows when looking toward the sun on outer leaves!)
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vLeafWorldPos);
        float sunCone = pow(clamp(dot(-V, L), 0.0, 1.0), 5.5);
        float outerMask = smoothstep(0.35, 0.95, vCanopyInfo.w);
        gl_FragColor.rgb += uSunColor * vec3(0.42, 0.78, 0.14) * sunCone * outerMask * (0.4 + 0.6 * vLeafUv.y) * 0.48;
        #include <dithering_fragment>`)},e}function Ur(o,t,e=!1,n=!1){const i=new he({map:o,alphaTest:.44,side:we,roughness:e?.84:.78,metalness:0});return i.onBeforeCompile=s=>{s.uniforms.uTime=t.uTime,s.uniforms.uSunDir=t.uSunDir,s.uniforms.uSunColor=t.uSunColor,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        ${n?"attribute vec4 aCanopyInfo;":""}
        uniform float uTime;
        varying vec3 vLeafWorldPos;
        varying vec4 vCanopyInfo;
        varying vec3 vCanopyViewNorm;
        varying float vLeafTip;
        ${Yu}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLeafTip = clamp(length(uv - vec2(0.5)) * 2.0, 0.0, 1.0);
        vCanopyInfo = ${n?"aCanopyInfo":"vec4(0.0, 1.0, 0.0, 0.78)"};
        vec3 cViewRaw = (viewMatrix * vec4(vCanopyInfo.xyz, 0.0)).xyz;
        vCanopyViewNorm = length(cViewRaw) > 1e-4 ? normalize(cViewRaw) : vec3(0.0, 1.0, 0.0);
        vec3 instOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec2 mw = getForestWind(instOrigin, uTime);
        float flutter = sin(uTime * 3.1 + instOrigin.x * 0.62 + instOrigin.z * 0.48 + transformed.y * 2.4) * 0.22 * vLeafTip;
        transformed.x += mw.x * 0.56 + flutter;
        transformed.z += mw.y * 0.56 + flutter * 0.58;
        transformed.y += cos(uTime * 3.5 + instOrigin.x * 0.55 + transformed.x * 2.0) * 0.09 * vLeafTip;
        vLeafWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vLeafWorldPos;
        varying vec4 vCanopyInfo;
        varying vec3 vCanopyViewNorm;
        varying float vLeafTip;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        // Blend card normal toward outward 3D canopy normal safely (guards zero-length opposing vectors!)
        vec3 cvnSafe = length(vCanopyViewNorm) > 1e-4 ? normalize(vCanopyViewNorm) : normal;
        vec3 blendedN = mix(normal, cvnSafe, ${e?"0.72":"0.45"});
        normal = length(blendedN) > 1e-4 ? normalize(blendedN) : cvnSafe;`).replace("#include <color_fragment>",`#include <color_fragment>
        // Volumetric 3D canopy shading: sunlit left/upper crown vs rich cool shaded interior (never crushed black!)
        vec3 cNorm = length(vCanopyInfo.xyz) > 1e-4 ? normalize(vCanopyInfo.xyz) : vec3(0.0, 1.0, 0.0);
        vec3 Lsun = normalize(uSunDir);
        float cNdotL = clamp(dot(cNorm, Lsun) * 0.5 + 0.5, 0.0, 1.0);
        float sunMask = smoothstep(0.14, 0.84, cNdotL);
        float topMask = smoothstep(-0.55, 0.72, cNorm.y);
        float coreAO = mix(${e?"0.62, 1.14":"0.38, 1.10"}, vCanopyInfo.w);

        // Rich forest emerald in shadow -> warm sunlit green on sun-facing outer boughs
        vec3 shadeColor = mix(
          vec3(${e?"0.52, 0.72, 0.62":"0.32, 0.46, 0.44"}),
          vec3(${e?"1.30, 1.28, 1.02":"1.20, 1.16, 0.96"}),
          sunMask * 0.72 + topMask * 0.28
        );
        float sprigDepth = mix(${e?"0.82, 1.16":"0.76, 1.12"}, vLeafTip);
        diffuseColor.rgb *= shadeColor * coreAO * sprigDepth;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        // Subtle forest sky/canopy bounce in shadows so shadowed pine boughs read as deep rich green, never pitch black!
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(${e?"0.16, 0.26, 0.18":"0.07, 0.11, 0.08"}) * (0.45 + 0.55 * vCanopyInfo.w);
        // Sun-through-foliage subsurface transmission (NaN-safe pow guard for Windows ANGLE/D3D11!)
        vec3 Ltr = normalize(uSunDir);
        vec3 Vtr = normalize(cameraPosition - vLeafWorldPos + vec3(1e-5));
        float backDot = dot(-Vtr, Ltr);
        float backSun = backDot > 0.001 ? pow(clamp(backDot, 1e-4, 1.0), 2.4) : 0.0;
        vec3 cNormTr = length(vCanopyInfo.xyz) > 1e-4 ? normalize(vCanopyInfo.xyz) : vec3(0.0, 1.0, 0.0);
        float sideSun = smoothstep(0.18, 0.92, dot(cNormTr, Ltr) * 0.5 + 0.5);
        float tipTrans = (0.35 + 0.65 * vLeafTip) * smoothstep(0.22, 0.92, vCanopyInfo.w);
        vec3 transTint = vec3(${e?"0.34, 0.76, 0.20":"0.46, 0.82, 0.16"});
        reflectedLight.directDiffuse += uSunColor * transTint * (backSun * ${e?"0.92":"0.68"} + sideSun * ${e?"0.26":"0.14"}) * tipTrans;`)},i}function qx(o,t,e,n){const{map:i,bumpMap:s}=Lx(),r=Vu(),a=Ex(),c=new he({color:"#b59476",map:i,bumpMap:s,bumpScale:.28,roughness:.92,metalness:0}),l=new he({color:"#38542a",roughness:.86,metalness:0}),h={pos:[],nrm:[],uv:[],idx:[]},u={pos:[],nrm:[],uv:[],idx:[]},d=[],f=[],m=[],v=[],g=[],p=[],x=[],M=[],y=[],R=[],w=Hx(4242),A=new P,T=new Ae,b=new tt,S=new P,C=152,U=e.x,N=e.z;for(let H=0;H<C;H++){const J=w()*Math.PI*2,Q=14+Math.sqrt(w())*108,at=Math.cos(J)*Q,ft=Math.sin(J)*Q;if(Math.hypot(at-U,ft-N)<12.5||Math.hypot(at+16,ft+76)<13||Math.hypot(at-80,ft+28)<12||Math.hypot(at+78,ft+26)<12||Math.abs(at)<10&&ft<19&&ft>-42)continue;const X=$t(at,ft);if(X<2.2||(Ye(at,ft,A),A.y<.82))continue;const K=.88+w()*.68,ot=w()*Math.PI*2,St=new P(at,X-.35,ft);if(X>14.5||w()<.4){const Kt=(w()-.5)*.55*K,Pt=(w()-.5)*.55*K,Rt=7.8*K,Et=Ms(h,[St.clone(),St.clone().add(new P(Kt*.35,Rt*.35,Pt*.35)),St.clone().add(new P(Kt*.8,Rt*.72,Pt*.8)),St.clone().add(new P(Kt,Rt,Pt))],.44*K,.07*K,6,6),te=St.clone().add(new P(Kt*.6,Rt*.56,Pt*.6)),Wt=[{t:.28,r:1.25,s:1.48,n:6},{t:.4,r:1.08,s:1.36,n:6},{t:.52,r:.9,s:1.22,n:5},{t:.64,r:.72,s:1.08,n:5},{t:.75,r:.52,s:.92,n:4},{t:.86,r:.3,s:.74,n:3},{t:.95,r:.06,s:.56,n:2}],L=new P;Wt.forEach((E,Z)=>{Et.getPoint(E.t,L);const nt=Z/(Wt.length-1);for(let pt=0;pt<E.n;pt++){const j=pt/E.n*Math.PI*2+Z*.75+ot+(w()-.5)*.3,gt=L.x+Math.cos(j)*E.r*K,yt=L.y+(w()-.5)*.22*K,bt=L.z+Math.sin(j)*E.r*K;T.position.set(gt,yt,bt),T.rotation.set(Math.sin(j)*.32+(w()-.5)*.22,j+w()*.5,-Math.cos(j)*.32+(w()-.5)*.22),T.scale.setScalar(E.s*K*(.88+w()*.22)),T.updateMatrix(),v.push(T.matrix.clone()),S.set(gt-te.x,(yt-te.y)*.65+.45*K,bt-te.z).normalize(),p.push(S.x,S.y,S.z,.44+nt*.56),b.setRGB(.84+nt*.24+(w()-.5)*.08,.94+nt*.16,.84+nt*.14),g.push(b.clone())}})}else{const Kt=4*K,Pt=(w()-.5)*.85*K,Rt=(w()-.5)*.85*K,Et=St.clone().add(new P(Pt,Kt,Rt)),te=Et.clone().add(new P(0,1.35*K,0)),Wt=Ms(h,[St.clone(),St.clone().add(new P(Pt*.2,Kt*.35,Rt*.2)),St.clone().add(new P(Pt*.68,Kt*.72,Rt*.68)),Et],.5*K,.22*K,6,7);for(let nt=0;nt<3;nt++){const pt=ot+nt/3*Math.PI*2+(w()-.5)*.5,j=Math.cos(pt),gt=Math.sin(pt);Ms(h,[St.clone().add(new P(j*.2*K,.88*K,gt*.2*K)),St.clone().add(new P(j*.68*K,.36*K,gt*.68*K)),St.clone().add(new P(j*1.2*K,-.1*K,gt*1.2*K))],.19*K,.06*K,3,5)}const L=(w()-.5)*.06,E=(nt,pt,j,gt,yt=0)=>{for(let bt=0;bt<j;bt++){const Yt=bt/j*Math.PI*2+w()*.9,xt=(w()-.32)*1.15,Lt=bt===0,Xt=Lt?pt*.14:pt*(.38+w()*.62),jt=nt.x+Math.cos(Yt)*Math.cos(xt)*Xt,Nt=nt.y+Math.sin(xt)*Xt*.82+yt,ne=nt.z+Math.sin(Yt)*Math.cos(xt)*Xt;T.position.set(jt,Nt,ne),T.rotation.set((w()-.5)*1.1,w()*Math.PI*2,(w()-.5)*1.1),T.scale.setScalar((.88+w()*.52)*K),T.updateMatrix(),d.push(T.matrix.clone()),S.set((jt-nt.x)*.55+(jt-te.x)*.45,(Nt-nt.y)*.6+(Nt-te.y)*.4,(ne-nt.z)*.55+(ne-te.z)*.45),S.lengthSq()<1e-4?S.set(0,1,0):S.normalize();const ee=Ct.clamp((Nt-(X+3*K))/(3.8*K),0,1),ge=Lt?.18+ee*.28:.48+ee*.52;m.push(S.x,S.y,S.z,ge),b.setRGB(.84+L+(w()-.5)*.1,.92+(w()-.5)*.08,.8+(w()-.5)*.08),f.push(b.clone())}for(let bt=0;bt<gt;bt++){const Yt=bt/gt*Math.PI*2+w()*.6,xt=pt*(.45+w()*.75),Lt=nt.x+Math.cos(Yt)*xt,Xt=nt.y+(w()-.25)*pt*.9+yt,jt=nt.z+Math.sin(Yt)*xt;T.position.set(Lt,Xt,jt),T.rotation.set((w()-.5)*.95,Yt+(w()-.5)*.65,(w()-.5)*.65),T.scale.setScalar((.46+w()*.36)*K),T.updateMatrix(),x.push(T.matrix.clone()),S.set(Lt-te.x,Xt-te.y,jt-te.z),S.lengthSq()<1e-4?S.set(0,1,0):S.normalize();const Nt=Ct.clamp((Xt-(X+3*K))/(3.8*K),0,1);y.push(S.x,S.y,S.z,.55+Nt*.45),b.setRGB(.86+L,.94,.8),M.push(b.clone())}};E(Et.clone().add(new P(0,1.55*K,0)),1.55*K,5,14,.3*K);const Z=4+(w()>.45?1:0);for(let nt=0;nt<Z;nt++){const pt=ot+nt/Z*Math.PI*2+(w()-.5)*.5,j=Wt.getPoint(.72+nt%2*.16),gt=(2.05+w()*1.05)*K,yt=(1.55+w()*.95)*K,bt=Math.cos(pt),Yt=Math.sin(pt),xt=j.clone().add(new P(bt*gt*.55,yt*.72,Yt*gt*.55)),Lt=j.clone().add(new P(bt*gt,yt,Yt*gt)),Xt=Ms(h,[j,xt,Lt],.19*K,.06*K,4,5);E(Lt,1.35*K,4,10,.15*K),nt===0&&R.push({pos:Xt.getPoint(.46).add(new P(0,.08*K,0)),scale:K});for(let jt=0;jt<2;jt++){const Nt=Xt.getPoint(.46+jt*.28),ne=pt+(jt===0?.68:-.68)+(w()-.5)*.3,ee=(1.05+w()*.55)*K,ge=(.65+w()*.55)*K,W=Nt.clone().add(new P(Math.cos(ne)*ee,ge,Math.sin(ne)*ee));Ms(h,[Nt,Nt.clone().lerp(W,.5).add(new P(0,.2*K,0)),W],.075*K,.025*K,3,4),E(W,.95*K,2,6,.08*K)}}}gn(at,ft,.45*K,X-.5,X+3.4*K,!0)}const z=(H,J=24,Q=.055)=>{const at=Ms(u,H,Q,Q*.35,14,5),ft=new P,X=new P;for(let K=1;K<J;K++){const ot=K/J;at.getPoint(ot,ft),at.getTangent(ot,X);for(const St of[-1,1]){if(w()<.2)continue;T.position.copy(ft);const B=Math.atan2(X.x,X.z)+St*(.85+w()*.55);T.rotation.set(.25+(w()-.5)*.45,B,(w()-.5)*.35),T.scale.setScalar(.26+(1-ot*.35)*.22+w()*.1),T.updateMatrix(),x.push(T.matrix.clone()),y.push(Math.sin(B),.55,Math.cos(B),.65),b.setRGB(.68+w()*.22,.88+w()*.14,.6+w()*.16),M.push(b.clone())}}},D=e.z-e.deckRadius+.55,_=3.9;for(const H of[-1,1]){const J=e.x+H*(_/2);z([new P(J+H*.44,e.topY+.3,D+.32),new P(J+H*.46,e.topY+1.7,D-.28),new P(J+H*.42,e.topY+3.2,D+.3),new P(J+H*.22,e.topY+4.75,D+.42),new P(J-H*.65,e.topY+5.25,D+.46),new P(J-H*.95,e.topY+4.25,D+.52)],28,.055)}for(let H=0;H<4;H++){const J=H/4*Math.PI*2+.4,Q=[];for(let at=0;at<=6;at++){const ft=at/6,X=J+ft*1.45,K=e.radius*(1.16-ft*.22);Q.push(new P(e.x+Math.cos(X)*K,e.baseY+ft*(e.topY-e.baseY-1.5),e.z+Math.sin(X)*K))}z(Q,32,.075)}n.forEach(H=>{const J=$t(H.x,H.z),Q=5.4*H.scale,at=7.2*H.scale,ft=Math.cos(H.rot),X=Math.sin(H.rot),K=(ot,St,B)=>new P(H.x+ot*ft+B*X,J+St,H.z-ot*X+B*ft);z([K(-Q/2-.65,.2,.45),K(-Q/2-.68,at*.45,-.45),K(-Q/2-.55,at*.88,.5),K(-Q*.15,at+.72,.55),K(Q*.15,at+.55,.65),K(Q*.22,at-.95,.72)],30,.07)});const O=(H,J)=>{const Q=new Ce;Q.setAttribute("position",new ie(H.pos,3)),Q.setAttribute("normal",new ie(H.nrm,3)),Q.setAttribute("uv",new ie(H.uv,2)),Q.setIndex(H.idx);const at=new G(Q,J);return at.castShadow=!0,at.receiveShadow=!0,at};o.add(O(h,c)),o.add(O(u,l));const k=(H,J,Q,at,ft,X=null)=>{H.setAttribute("aCanopyInfo",new Tn(new Float32Array(ft),4));const K=new Xe(H,J,Q.length);K.castShadow=!0,K.receiveShadow=!0,X&&(K.customDepthMaterial=new Lr({depthPacking:Cr,map:X,alphaTest:.45}));for(let ot=0;ot<Q.length;ot++)K.setMatrixAt(ot,Q[ot]),K.setColorAt(ot,at[ot]);return K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0),o.add(K),K},st=Xu(2.05),lt=Ur(r,t,!1,!0);k(st,lt,d,f,m,r);const ht=Xx(2.4),Mt=Ur(a,t,!0,!0);k(ht,Mt,v,g,p,a);const wt=Wx(),$=Yx(t,"#5cb53d");return k(wt,$,x,M,y),{treeForks:R}}function en(o,t,e,n,i,s){o.push(e[0],e[1],e[2],n[0],n[1],n[2],i[0],i[1],i[2]),t.push(s.r,s.g,s.b,s.r,s.g,s.b,s.r,s.g,s.b)}function Di(o,t,e,n,i,s,r){en(o,t,e,n,i,r),en(o,t,e,i,s,r)}function dr(o){const{span:t=1,chord:e=.3,bodyLen:n=.58,bodyR:i=.11,neckLen:s=0,tailLen:r=.34,tailSpread:a=.18,forkedTail:c=!1,sweep:l=.16,bodyColor:h="#f4f6f8",bellyColor:u="#e2e8ee",wingColor:d="#f2f5f8",tipColor:f="#2b313a",beakColor:m="#e8a832",tailColor:v="#3a424d"}=o,g=new tt(h),p=new tt(u),x=new tt(d),M=new tt(f),y=new tt(m),R=new tt(v),w=[],A=[],T=n*.55+s,b=n*.25,S=-n*.48,C=[0,i*.85,.02],U=[0,-i*.72,.04],N=[-i,0,.04],z=[i,0,.04],D=[0,i*.52,b+s*.55],_=[0,-i*.22,b+s*.55],O=[-i*.52,i*.15,b+s*.55],k=[i*.52,i*.15,b+s*.55],st=[0,i*.28,T],lt=[0,i*.16,T+.18],ht=[0,.02,S];Di(w,A,C,N,O,D,g),Di(w,A,z,C,D,k,g),Di(w,A,N,U,_,O,p),Di(w,A,U,z,k,_,p),en(w,A,D,O,st,g),en(w,A,k,D,st,g),en(w,A,O,_,st,p),en(w,A,_,k,st,p);const Mt=[-i*.22,i*.22,T-.04],wt=[i*.22,i*.22,T-.04],$=[0,i*.34,T-.04];if(en(w,A,$,Mt,lt,y),en(w,A,wt,$,lt,y),en(w,A,Mt,wt,lt,y),en(w,A,C,ht,N,g),en(w,A,z,ht,C,g),en(w,A,N,ht,U,p),en(w,A,U,ht,z,p),c){const ft=[0,.02,S-r*.42],X=[-a,.03,S-r],K=[a,.03,S-r];en(w,A,ht,X,ft,R),en(w,A,ht,ft,K,R)}else{const ft=[-a,.03,S-r],X=[0,.04,S-r*1.08],K=[a,.03,S-r];en(w,A,ht,ft,X,R),en(w,A,ht,X,K,R)}const H=.11,J=t*.52,Q=t;for(const ft of[-1,1]){const X=ft*H,K=ft*J,ot=ft*Q,St=[X,.04,e*.52],B=[X,.01,-e*.48],Kt=[K,.08,e*.36-l*.35],Pt=[K,.03,-e*.42-l*.35],Rt=[ot,.02,-l*.85],Et=[ot*.94,0,-e*.24-l*1.12];ft>0?(Di(w,A,St,Kt,Pt,B,x),Di(w,A,Kt,Rt,Et,Pt,M)):(Di(w,A,Kt,St,B,Pt,x),Di(w,A,Rt,Kt,Pt,Et,M))}const at=new Ce;return at.setAttribute("position",new ie(w,3)),at.setAttribute("color",new ie(A,3)),at.computeVertexNormals(),at}function fr(o=.52,t=0){const e=new he({vertexColors:!0,roughness:.68,metalness:.02,side:we,emissive:new tt("#eef6ff"),emissiveIntensity:t});return e.onBeforeCompile=n=>{n.uniforms.uElbowX={value:o},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aWingState;
        uniform float uElbowX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float ax = abs(transformed.x);
        if (ax > 0.115) {
          float sideSign = sign(transformed.x);
          float shoulderX = 0.115;
          float innerAng = aWingState.x;
          float outerAng = aWingState.y;

          float dx = ax - shoulderX;
          float innerLen = min(dx, max(0.05, uElbowX - shoulderX));
          float outerLen = max(0.0, dx - (uElbowX - shoulderX));

          float ci = cos(innerAng);
          float si = sin(innerAng);
          float elbowPosX = shoulderX + innerLen * ci;
          float elbowPosY = innerLen * si;

          float co = cos(innerAng + outerAng);
          float so = sin(innerAng + outerAng);
          float finalAx = elbowPosX + outerLen * co;
          float finalY = transformed.y + elbowPosY + outerLen * so;

          transformed.x = sideSign * finalAx;
          transformed.y = finalY;
        }`)},e}function jx(o,t,e){const n=Math.max(0,Math.min(1,(o-t)/(e-t)));return n*n*(3-2*n)}function Kx(o){const t=new Jt,e=dr({span:1.24,chord:.3,bodyLen:.68,bodyR:.11,neckLen:.38,tailLen:.24,tailSpread:.12,sweep:.1,bodyColor:"#ffffff",bellyColor:"#f0f5f8",wingColor:"#ffffff",tipColor:"#2c3440",beakColor:"#e69838",tailColor:"#303845"}),n=9,i=new Tn(new Float32Array(n*2),2);e.setAttribute("aWingState",i);const s=new Xe(e,fr(.64,.22),n);s.frustumCulled=!1,t.add(s);const r={heading:.58,y:58,speed:11.5,progress:-25,lateral:-8},a=[];for(let H=0;H<n;H++){const J=H===0?0:H%2===1?-1:1,Q=Math.ceil(H/2);a.push({sideOffset:J*Q*2.25,backOffset:-Q*2.15,yOffset:Q%2===0?.18:-.18,scale:H===0?1.18:1.06,flapPhase:Q*.48+(J>0?.12:0)})}const c=dr({span:.98,chord:.26,bodyLen:.56,bodyR:.1,tailLen:.28,tailSpread:.17,sweep:.22,bodyColor:"#ffffff",bellyColor:"#edf3f8",wingColor:"#ffffff",tipColor:"#2c3440",beakColor:"#f2b63d",tailColor:"#f2f6fa"}),l=[{cx:18,cz:-18,rx:92,rz:66,y:34,speed:.115,dir:1,phase:.4},{cx:-24,cz:22,rx:86,rz:76,y:42,speed:.105,dir:-1,phase:3.5}],h=[{side:0,back:0,up:0,phase:0,sc:1.08},{side:-2.3,back:-1.8,up:.45,phase:.55,sc:1},{side:2.5,back:-2,up:-.35,phase:.85,sc:1.02},{side:-4.4,back:-3.7,up:.2,phase:1.25,sc:.96},{side:4.6,back:-4.1,up:.6,phase:1.6,sc:.98},{side:.5,back:-4.8,up:-.5,phase:2.05,sc:.95}],u=l.length*h.length,d=new Tn(new Float32Array(u*2),2);c.setAttribute("aWingState",d);const f=new Xe(c,fr(.51,.24),u);f.frustumCulled=!1,t.add(f);const m=dr({span:.64,chord:.2,bodyLen:.44,bodyR:.08,tailLen:.34,tailSpread:.16,forkedTail:!0,sweep:.28,bodyColor:"#2c446e",bellyColor:"#f6eedc",wingColor:"#345080",tipColor:"#1d2d4a",beakColor:"#3a342e",tailColor:"#233659"}),v=9,g=new Tn(new Float32Array(v*2),2);m.setAttribute("aWingState",g);const p=new Xe(m,fr(.33,.06),v);p.frustumCulled=!1,t.add(p);const x=[];for(let H=0;H<v;H++){const J=H===0?0:H%2===1?-1:1;x.push({lagSec:H*.16,sideShift:J*(.85+Math.floor(H/2)*.55),upShift:(H%3-1)*.48,scale:.94+H%3*.06,flapPhase:H*.62})}const M=dr({span:1.42,chord:.44,bodyLen:.76,bodyR:.14,tailLen:.44,tailSpread:.3,sweep:.12,bodyColor:"#664328",bellyColor:"#a87d4e",wingColor:"#754e2e",tipColor:"#332216",beakColor:"#e8b03a",tailColor:"#875632"}),y=[{cx:0,cz:24,r:30,y:54,speed:.145,dir:1,phase:0,bobAmp:1.6,scale:1.24,flapPhase:.2},{cx:0,cz:24,r:33,y:57,speed:.145,dir:1,phase:-.42,bobAmp:1.6,scale:1.16,flapPhase:2.4},{cx:64,cz:-30,r:36,y:66,speed:.125,dir:-1,phase:1.8,bobAmp:2,scale:1.32,flapPhase:4.1}],R=y.length,w=new Tn(new Float32Array(R*2),2);M.setAttribute("aWingState",w);const A=new Xe(M,fr(.74,.05),R);A.frustumCulled=!1,t.add(A),o.add(t);const T=new P,b=new P,S=new P,C=new P,U=new P,N=new P,z=new P,D=new P,_=new P,O=new P,k=new oe,st=new P,lt=new P(0,1,0),ht=(H,J,Q,at)=>{if(H.normalize(),Q.crossVectors(lt,H),Q.lengthSq()<1e-5?Q.set(1,0,0):Q.normalize(),at.crossVectors(H,Q).normalize(),Math.abs(J)>.001){const ft=Math.cos(J),X=Math.sin(J),K=Q.x*ft+at.x*X,ot=Q.y*ft+at.y*X,St=Q.z*ft+at.z*X,B=at.x*ft-Q.x*X,Kt=at.y*ft-Q.y*X,Pt=at.z*ft-Q.z*X;Q.set(K,ot,St),at.set(B,Kt,Pt)}},Mt=(H,J,Q,at,ft,X)=>{D.copy(at),ht(D,ft,_,O),k.makeBasis(_,O,D),st.setScalar(X),k.scale(st),k.setPosition(Q),H.setMatrixAt(J,k)},wt=(H,J,Q)=>{const at=J*H.speed*H.dir+H.phase;Q.set(H.cx+Math.cos(at)*H.rx,H.y+Math.sin(at*2)*3,H.cz+Math.sin(at)*H.rz)},$=(H,J)=>{const Q=H*.24;J.set(-8+Math.cos(Q)*66+Math.sin(Q*2)*14,23+Math.sin(Q*2)*4.5,-10+Math.sin(Q)*56)};return{group:t,update(H,J){r.progress+=r.speed*H,r.progress>210&&(r.progress=-210,r.heading+=1.12,r.lateral=Math.sin(r.heading*2.7)*34);const Q=Math.sin(r.heading),at=Math.cos(r.heading),ft=at,X=-Q;for(let ot=0;ot<n;ot++){const St=a[ot],B=r.progress+St.backOffset,Kt=r.lateral+St.sideOffset+Math.sin(J*.9+St.flapPhase)*.18;N.set(Q*B+ft*Kt,r.y+St.yOffset+Math.sin(J*1.4+St.flapPhase)*.28,at*B+X*Kt),D.set(Q,0,at),Mt(s,ot,N,D,0,St.scale);const Pt=Math.sin(J*3.9+St.flapPhase),Rt=Math.sin(J*3.9+St.flapPhase-.72);i.setXY(ot,Pt*.46+.05,Rt*.34)}s.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0;let K=0;for(let ot=0;ot<l.length;ot++){const St=l[ot];wt(St,J,T),wt(St,J+.12,b),S.subVectors(b,T);const B=-.24*St.dir;ht(S,B,C,U);const Kt=jx(Math.sin(J*.55+ot*2.1)*.5+.5,.36,.74);for(let Pt=0;Pt<h.length;Pt++){const Rt=h[Pt],Et=Math.sin(J*1.1+Rt.phase)*.25,te=Math.cos(J*1.3+Rt.phase)*.22;N.copy(T).addScaledVector(C,Rt.side+Et).addScaledVector(S,Rt.back).addScaledVector(U,Rt.up+te),Mt(f,K,N,S,B,Rt.sc);const Wt=Math.sin(J*4.7+Rt.phase),L=Math.sin(J*4.7+Rt.phase-.75),E=Ct.lerp(.14,Wt*.5+.05,Kt),Z=Ct.lerp(-.08,L*.38,Kt);d.setXY(K,E,Z),K++}}f.instanceMatrix.needsUpdate=!0,d.needsUpdate=!0;for(let ot=0;ot<v;ot++){const St=x[ot],B=J-St.lagSec;$(B,N),$(B+.06,z),D.subVectors(z,N);const Kt=-.32;ht(D,Kt,_,O),N.addScaledVector(_,St.sideShift+Math.sin(J*2.2+St.flapPhase)*.28).addScaledVector(O,St.upShift+Math.cos(J*2.5+St.flapPhase)*.22),Mt(p,ot,N,D,Kt,St.scale);const Pt=Math.sin(J*8.6+St.flapPhase),Rt=Math.sin(J*8.6+St.flapPhase-.65);g.setXY(ot,Pt*.56,Rt*.42)}p.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;for(let ot=0;ot<R;ot++){const St=y[ot],B=J*St.speed*St.dir+St.phase;N.set(St.cx+Math.cos(B)*St.r,St.y+Math.sin(J*.28+St.phase)*St.bobAmp,St.cz+Math.sin(B)*St.r);const Kt=B+.05*St.dir;z.set(St.cx+Math.cos(Kt)*St.r,St.y+Math.sin((J+.22)*.28+St.phase)*St.bobAmp,St.cz+Math.sin(Kt)*St.r),D.subVectors(z,N),Mt(A,ot,N,D,-.32*St.dir,St.scale);const Pt=Math.pow(Math.max(0,Math.sin(J*.3+St.flapPhase)),6),Rt=.16+Math.sin(J*3.4+St.flapPhase)*.42*Pt,Et=-.05+Math.sin(J*3.4+St.flapPhase-.8)*.34*Pt;w.setXY(ot,Rt,Et)}A.instanceMatrix.needsUpdate=!0,w.needsUpdate=!0}}}function Zx(o){let t=o;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function fe(o,t=.78,e=.02){return new he({color:o,roughness:t,metalness:e})}function za(o="mallard",t=1){const e=new Jt,n=o==="duckling",i=o==="white",s=fe(n?"#f5d442":i?"#f5f6f2":"#7b6b5c",.74),r=fe(n?"#f7dc52":i?"#f8f8f5":"#1b6b45",.56),a=fe(n?"#e8c130":i?"#e8ebe6":"#574a3e",.78),c=fe(n?"#e8952c":"#e69828",.45),l=fe("#11161c",.2),h=new G(new se(.24,12,10),s);h.scale.set(.88,.72,1.38),h.position.set(0,.06,0),h.castShadow=!0,e.add(h);const u=new G(new Ge(.11,.24,6),a);u.position.set(0,.14,-.31),u.rotation.x=-.95,e.add(u);for(const x of[-1,1]){const M=new G(new se(.16,8,8),a);M.scale.set(.35,.62,1.32),M.position.set(x*.19,.09,-.02),e.add(M)}const d=new Jt;d.position.set(0,.16,.24);const f=new G(new Zt(.065,.088,.19,8),r);if(f.position.set(0,.06,.02),f.rotation.x=.22,d.add(f),!n&&!i){const x=new G(new Rn(.072,.014,6,12),fe("#f4f4f0",.7));x.rotation.x=Math.PI/2,x.position.set(0,.03,.02),d.add(x)}const m=new G(new se(.115,10,10),r);m.position.set(0,.17,.05),m.castShadow=!0,d.add(m);const v=new G(new ue(.095,.036,.15),c);v.position.set(0,.15,.17),d.add(v);for(const x of[-1,1]){const M=new G(new se(.018,6,6),l);M.position.set(x*.082,.19,.105),d.add(M)}e.add(d);const g=new tn({color:"#eef9ff",transparent:!0,opacity:.34,depthWrite:!1,side:we}),p=new G(new Hr(.28,.36,18),g);return p.rotation.x=-Math.PI/2,p.position.y=.025,e.add(p),e.scale.setScalar(t),{root:e,headGrp:d,ripple:p,rippleMat:g}}function Bh(o="#f2ede4",t="#d8cfc0",e=!1){const n=new Jt,i=fe(o,.84),s=fe("#e8b2b6",.72),r=fe(t,.82),a=fe("#ffffff",.88),c=fe("#e38a94",.55),l=fe("#161414",.2),h=new Jt;n.add(h);const u=new G(new se(.2,12,10),i);u.scale.set(e?.82:.92,e?.84:.88,e?1.38:1.24),u.position.set(0,.2,0),u.castShadow=!0,h.add(u);const d=new G(new se(.085,8,8),a);d.position.set(0,.2,e?-.27:-.24),h.add(d);const f=new Jt;f.position.set(0,.31,e?.2:.17);const m=new G(new se(.135,10,10),i);m.scale.set(.92,.94,1.12),m.castShadow=!0,f.add(m);const v=new G(new se(.026,6,6),c);v.position.set(0,-.01,.145),f.add(v);for(const x of[-1,1]){const M=new G(new se(.022,6,6),l);M.position.set(x*.088,.03,.09),f.add(M)}const g=e?.34:.26,p=[];for(const x of[-1,1]){const M=new Jt;M.position.set(x*.055,.1,-.02);const y=new G(new _i(.034,g,4,8),i);y.scale.set(.85,1,.45),y.position.y=g*.52,y.castShadow=!0,M.add(y);const R=new G(new _i(.02,g*.72,4,6),s);if(R.scale.set(.8,1,.25),R.position.set(0,g*.5,.012),M.add(R),e){const w=new G(new se(.032,6,6),r);w.position.y=g+.01,M.add(w)}M.rotation.z=-x*.18,M.rotation.x=-.15,f.add(M),p.push(M)}h.add(f);for(const x of[-1,1]){const M=new G(new se(.11,8,8),i);M.scale.set(.65,.85,1.25),M.position.set(x*.13,.11,-.09),h.add(M);const y=new G(new _i(.035,.12,4,6),i);y.position.set(x*.09,.08,.14),h.add(y)}return{root:n,bodyGrp:h,headGrp:f,ears:p}}function $x(){const o=new Jt,t=fe("#4d382a",.88),e=fe("#2e2018",.92),n=fe("#7d5a48",.74),i=fe("#f2ead2",.42),s=fe("#1f1a17",.65),r=new Jt;o.add(r);const a=new G(new se(.46,14,12),t);a.scale.set(.86,.92,1.48),a.position.set(0,.62,0),a.castShadow=!0,a.receiveShadow=!0,r.add(a);const c=new G(new ue(.14,.18,.88),e);c.position.set(0,1.03,.08),c.castShadow=!0,r.add(c);const l=new Jt;l.position.set(0,.68,.56);const h=new G(new se(.31,12,10),t);h.scale.set(.92,.92,1.18),h.castShadow=!0,l.add(h);const u=new G(new Zt(.11,.17,.34,10),n);u.rotation.x=Math.PI/2+.15,u.position.set(0,-.07,.34),u.castShadow=!0,l.add(u);for(const v of[-1,1]){const g=new G(new Ge(.032,.22,6),i);g.position.set(v*.12,-.04,.36),g.rotation.z=-v*.48,g.rotation.x=.25,l.add(g);const p=new G(new Ge(.075,.18,5),e);p.position.set(v*.18,.24,-.02),p.rotation.z=-v*.42,l.add(p);const x=new G(new se(.028,6,6),s);x.position.set(v*.2,.08,.16),l.add(x)}r.add(l);const d=new G(new Zt(.022,.015,.3,5),e);d.position.set(0,.68,-.68),d.rotation.x=-.65,r.add(d);const f=[];return[[-.22,.42,.36],[.22,.42,.36],[-.22,.42,-.34],[.22,.42,-.34]].forEach(([v,g,p])=>{const x=new Jt;x.position.set(v,g,p);const M=new G(new Zt(.075,.055,.44,7),t);M.position.y=-.2,M.castShadow=!0,x.add(M);const y=new G(new Zt(.058,.062,.07,7),s);y.position.y=-.41,x.add(y),r.add(x),f.push(x)}),{root:o,bodyGrp:r,headGrp:l,legs:f,tail:d}}function Jx(o,t=["#3d7a36","#6da344"]){const n=fe(t[0],.46,.06),i=fe(t[1],.5,.04),s=fe("#f2c830",.25),r=fe("#d92b3a",.4),a=[],c=[.068,.062,.06,.056,.05,.044,.036,.026,.016];for(let l=0;l<9;l++){const h=new Jt;if(l===0){const u=new G(new se(.072,10,8),n);u.scale.set(1.05,.62,1.55),u.castShadow=!0,h.add(u);for(const f of[-1,1]){const m=new G(new se(.016,6,6),s);m.position.set(f*.048,.024,.045),h.add(m)}const d=new G(new ue(.012,.008,.11),r);d.position.set(0,-.005,.14),h.add(d),h.userData.tongue=d}else{const u=c[l],d=new G(new _i(u,.16,4,8),l%2===0?n:i);d.rotation.x=Math.PI/2,d.scale.set(1,1,.78),d.castShadow=!0,h.add(d)}o.add(h),a.push({grp:h,r:c[l]})}return a}function Qx(){const o=new Jt,t=fe("#7d7268",.85),e=fe("#e0a6ac",.72),n=fe("#bfa09c",.68),i=fe("#121212",.2),s=new G(new se(.095,10,8),t);s.scale.set(.85,.78,1.38),s.position.set(0,.075,0),s.castShadow=!0,o.add(s);const r=new G(new Ge(.055,.12,7),t);r.rotation.x=Math.PI/2,r.position.set(0,.07,.15),o.add(r);const a=new G(new se(.015,6,6),e);a.position.set(0,.072,.21),o.add(a);for(const l of[-1,1]){const h=new G(new Zt(.044,.044,.014,10),t);h.rotation.x=Math.PI/2-.35,h.rotation.z=-l*.3,h.position.set(l*.058,.14,.07),o.add(h);const u=new G(new Zt(.028,.028,.016,8),e);u.rotation.copy(h.rotation),u.position.set(l*.058,.14,.074),o.add(u);const d=new G(new se(.013,6,6),i);d.position.set(l*.042,.095,.13),o.add(d)}const c=new G(new Zt(.012,.005,.28,6),n);return c.rotation.x=Math.PI/2+.18,c.position.set(0,.05,-.22),o.add(c),{root:o,tail:c}}function t_(o="#d9a45b"){const t=new Jt,e=fe(o,.84),n=fe("#f7eedc",.86),i=fe("#e8a3aa",.68),s=fe("#111111",.18),r=new Jt;t.add(r);const a=new G(new se(.145,12,10),e);a.scale.set(1.06,.92,1.18),a.position.set(0,.13,0),a.castShadow=!0,r.add(a);const c=new G(new se(.12,10,8),n);c.scale.set(.96,.72,1.05),c.position.set(0,.1,.03),r.add(c);for(const u of[-1,1]){const d=new G(new se(.068,8,8),n);d.position.set(u*.088,.14,.12),r.add(d);const f=new G(new se(.036,7,7),e);f.scale.set(1,1,.55),f.position.set(u*.078,.25,.08),r.add(f);const m=new G(new se(.018,6,6),s);m.position.set(u*.056,.185,.145),r.add(m);const v=new G(new se(.026,6,6),i);v.position.set(u*.055,.08,.155),r.add(v)}const l=new G(new se(.018,6,6),i);l.position.set(0,.16,.185),r.add(l);const h=new G(new se(.032,6,6),n);return h.position.set(0,.12,-.17),r.add(h),{root:t,bodyGrp:r}}function e_(o){const t=new Jt,e=fe("#694b2e",.94),n=fe("#4c341f",.96),i=fe("#b8e6f0",.35),s=new G(new Zt(.38,.24,.22,10),e);s.position.y=.08,s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=new G(new Rn(.34,.085,6,12),n);r.rotation.x=Math.PI/2,r.position.y=.18,r.castShadow=!0,t.add(r);for(let R=0;R<10;R++){const w=R/10*Math.PI*2+o()*.4,A=new G(new Zt(.016,.022,.62,4),R%2===0?e:n);A.position.set(Math.cos(w)*.24,.12+(o()-.5)*.08,Math.sin(w)*.24),A.rotation.set(Math.PI/2+(o()-.5)*.35,0,w+.65),t.add(A)}[[-.08,.16,.04],[.09,.16,.02],[0,.16,-.08]].forEach(([R,w,A])=>{const T=new G(new se(.055,8,8),i);T.scale.set(.85,1.18,.85),T.position.set(R,w,A),t.add(T)});const c=[{body:"#3b6ca8",breast:"#e87838",wing:"#264978"},{body:"#e8b82e",breast:"#f5dc6e",wing:"#38342e"},{body:"#8f5e3e",breast:"#e6d8c5",wing:"#593a26"},{body:"#c73e3a",breast:"#d94c48",wing:"#8c2826"}],l=c[Math.floor(o()*c.length)],h=new Jt,u=fe(l.body,.72),d=fe(l.breast,.74),f=fe(l.wing,.76),m=fe("#f0ae32",.45),v=new G(new se(.115,10,8),u);v.scale.set(.88,.92,1.25),v.castShadow=!0,h.add(v);const g=new G(new se(.095,8,8),d);g.position.set(0,-.01,.06),h.add(g);const p=new G(new se(.082,8,8),u);p.position.set(0,.11,.08),h.add(p);const x=new G(new Ge(.024,.085,5),m);x.rotation.x=Math.PI/2,x.position.set(0,.1,.18),h.add(x);const M=new G(new ue(.06,.016,.18),f);M.position.set(0,.03,-.17),M.rotation.x=.35,h.add(M);const y=[];for(const R of[-1,1]){const w=new Jt;w.position.set(R*.09,.03,0);const A=new G(new ue(.18,.018,.12),f);A.position.x=R*.08,w.add(A),w.rotation.z=-R*1.15,h.add(w),y.push(w)}return h.position.set(.32,.28,.02),h.rotation.y=o()*Math.PI*2,t.add(h),{root:t,bird:h,wings:y,phase:o()*Math.PI*2}}function n_(o){const t=new Jt,e=new tn({color:"#0c0b0a"}),n=fe("#85684a",.94),i=new G(new Zt(.66,.72,1.35,10),e);i.rotation.x=Math.PI/2,i.scale.set(1.05,1,.82),i.position.set(0,.48,-.15),t.add(i);const s=[[-.68,.34,.14,.42,.48,.46],[.68,.34,.14,.42,.48,.46],[-.45,.88,.18,.44,.38,.48],[.45,.88,.18,.44,.38,.48],[0,1.04,.16,.62,.36,.52]],r=new Vr(1,1);s.forEach(([c,l,h,u,d,f],m)=>{const v=new G(r,o);v.position.set(c,l,h),v.scale.set(u,d,f),v.rotation.set(m*.7,m*1.1,m*.4),v.castShadow=!0,v.receiveShadow=!0,t.add(v)});const a=new G(new Zt(.95,1.25,.24,10),n);return a.scale.set(1.15,1,.95),a.position.set(0,-.04,.62),a.receiveShadow=!0,t.add(a),t}function i_(o,t=[],e=null){const n=new Jt,i=Zx(90210),s=new P,r=[],a=[];for(let C=0;C<600&&a.length<5;C++){const U=i()*Math.PI*2,N=12+i()*84,z=Math.cos(U)*N,D=Math.sin(U)*N;if($t(z,D)>-.55)continue;let _=!0;for(let O=0;O<6;O++){const k=O/6*Math.PI*2;if($t(z+Math.cos(k)*3.4,D+Math.sin(k)*3.4)>-.25){_=!1;break}}_&&(a.some(O=>Math.hypot(O.x-z,O.z-D)<16)||a.push({x:z,z:D,radius:2.6+i()*1.4}))}a.length===0&&a.push({x:-66,z:-18,radius:4.5}),a.forEach((C,U)=>{const N=U%2===0?1:-1,z=.28+i()*.14,D=i()*Math.PI*2,_=U%2===0?"white":"mallard",O=za(_,1.15);if(n.add(O.root),r.push({...O,pool:C,dir:N,speed:z,phase:D,bobOffset:i()*6}),U<2)for(let k=1;k<=3;k++){const st=za("duckling",.62);n.add(st.root),r.push({...st,pool:{x:C.x,z:C.z,radius:C.radius*(.98+k%2*.04)},dir:N,speed:z,phase:D-N*k*.24,bobOffset:k*1.3})}else{const k=za(_==="white"?"mallard":"white",1.08);n.add(k.root),r.push({...k,pool:{x:C.x,z:C.z,radius:C.radius*.72},dir:-N,speed:z*.9,phase:D+2.4,bobOffset:2.1})}});const c=[],l=[["#f4f0e8","#dfd7c8"],["#d8be98","#a6875e"],["#b59876","#6e563c"],["#ede8df","#c7b8a3"]];for(let C=0;C<400&&c.length<10;C++){const U=i()*Math.PI*2,N=16+i()*78,z=Math.cos(U)*N,D=Math.sin(U)*N;if($t(z,D)<2.2||(Ye(z,D,s),s.y<.86)||Math.hypot(z,D-24)<11)continue;const[O,k]=l[c.length%l.length],st=Bh(O,k,!1);st.root.scale.setScalar(.95+i()*.25),n.add(st.root),c.push({...st,homeX:z,homeZ:D,x:z,z:D,yaw:i()*Math.PI*2,hopTimer:i()*2.5,hopPhase:0,hopping:!1,fleeing:!1,dirX:Math.cos(U),dirZ:Math.sin(U)})}const h=[];for(let C=0;C<400&&h.length<6;C++){const U=i()*Math.PI*2,N=24+i()*72,z=Math.cos(U)*N,D=Math.sin(U)*N;if($t(z,D)<2.5||(Ye(z,D,s),s.y<.85)||Math.hypot(z,D-24)<18||h.some(k=>Math.hypot(k.homeX-z,k.homeZ-D)<22))continue;const O=$x();O.root.scale.setScalar(.92+i()*.22),n.add(O.root),h.push({...O,homeX:z,homeZ:D,x:z,z:D,yaw:i()*Math.PI*2,stateTimer:2+i()*3,mode:"walk",trotPhase:i()*6,targetYaw:i()*Math.PI*2})}const u=[],d=[["#3c7d36","#6da844"],["#7a6838","#bfa358"],["#4f6e34","#8fb556"]];for(let C=0;C<400&&u.length<7;C++){const U=i()*Math.PI*2,N=16+i()*78,z=Math.cos(U)*N,D=Math.sin(U)*N;if($t(z,D)<2||(Ye(z,D,s),s.y<.84)||Math.hypot(z,D-24)<12)continue;const O=Jx(n,d[u.length%d.length]);u.push({segs:O,cx:z,cz:D,loopR:3.2+i()*2.4,speed:.42+i()*.18,dir:u.length%2===0?1:-1,phase:i()*Math.PI*2})}const f=[];for(let C=0;C<450&&f.length<10;C++){const U=i()*Math.PI*2,N=14+i()*76,z=Math.cos(U)*N,D=Math.sin(U)*N;if($t(z,D)<2||(Ye(z,D,s),s.y<.85)||Rs(z,D)<.1&&C<220)continue;const k=Qx();k.root.scale.setScalar(1.15+i()*.25),n.add(k.root),f.push({...k,homeX:z,homeZ:D,x:z,z:D,yaw:i()*Math.PI*2,timer:i()*2,scurrying:!1,dirX:1,dirZ:0})}const m=[],v=[];for(let C=0;C<t.length&&v.length<12;C++){const U=t[C];if(v.some(z=>z.pos.distanceTo(U.pos)<14))continue;v.push(U);const N=e_(i);N.root.position.copy(U.pos),N.root.scale.setScalar(.95+(U.scale-1)*.25),n.add(N.root),m.push(N)}const g=e||fe("#7f858e",.9),p=[],x=[];for(let C=0;C<1600&&x.length<6;C++){const U=i()*Math.PI*2,N=18+i()*78,z=Math.cos(U)*N,D=Math.sin(U)*N,_=$t(z,D);if(_<3.5||_>24||(Ye(z,D,s),s.y<.42||s.y>.7)||x.some(ft=>Math.hypot(ft.x-z,ft.z-D)<22))continue;const O=s.x,k=s.z,st=Math.hypot(O,k);if(st<.2)continue;const lt=O/st,ht=k/st,Mt=Math.atan2(lt,ht),wt=n_(g);wt.position.set(z-lt*.25,_-.15,D-ht*.25),wt.rotation.y=Mt,n.add(wt);const $=ht,H=-lt;gn(z+$*.72,D+H*.72,.42,_-.6,_+1.15,!0),gn(z-$*.72,D-H*.72,.42,_-.6,_+1.15,!0);const J={x:z,y:_,z:D,nx:lt,nz:ht,yaw:Mt};x.push(J);const Q=["#dba358","#e6c28a","#c98842"];for(let ft=0;ft<2;ft++){const X=t_(Q[(x.length+ft)%Q.length]);X.root.scale.setScalar(1.05+i()*.22),n.add(X.root),p.push({kind:"hamster",...X,site:J,sideOff:ft===0?-.32:.34,phase:i()*Math.PI*2,emerge:.4+i()*.6,outDist:.55+i()*.75})}const at=Bh("#b39570","#2b241e",!0);at.root.scale.setScalar(1.05),n.add(at.root),p.push({kind:"hare",...at,site:J,sideOff:(i()-.5)*.35,phase:i()*Math.PI*2,emerge:.5,outDist:1.45+i()*.9})}const M=[],y=new se(.065,6,6),R=new he({color:"#ffcf54",emissive:new tt("#ffaa28"),emissiveIntensity:.75,roughness:.35}),w=new Xn(.12,0),A=new he({color:"#ff7aa8",emissive:new tt("#ff5590"),emissiveIntensity:1.4,roughness:.25,transparent:!0,opacity:.92}),T={ducks:0,boars:0,rabbits:0,burrows:0};let b=1.8;const S=(C,U)=>{for(let N=0;N<6;N++){const z=new G(y,R);z.position.set(C.x,C.y+1.15,C.z),n.add(z);const D=.45+Math.random()*.25;M.push({mesh:z,kind:"grain",sx:C.x,sy:C.y+1.15,sz:C.z,tx:U.x+(Math.random()-.5)*.9,ty:U.y+.12,tz:U.z+(Math.random()-.5)*.9,life:0,dur:D})}for(let N=0;N<4;N++){const z=new G(w,A);z.position.set(U.x+(Math.random()-.5)*.8,U.y+.6+N*.22,U.z+(Math.random()-.5)*.8),n.add(z),M.push({mesh:z,kind:"happy",life:-.25-N*.12,dur:1.35,vy:.85+Math.random()*.4})}};return o.add(n),{group:n,getNearestFeedTarget(C){if(!C)return null;let U=null,N=7.2;for(let z=0;z<r.length;z++){const D=r[z].root.position,_=Math.hypot(D.x-C.x,D.z-C.z);_<N&&Math.abs(D.y-C.y)<3.5&&(N=_,U={type:"feed",kind:"duck",label:"投喂鸭群",pos:D.clone(),idx:z})}for(let z=0;z<h.length;z++){const D=h[z],_=Math.hypot(D.x-C.x,D.z-C.z);_<Math.min(N,7)&&(N=_,U={type:"feed",kind:"boar",label:"投喂野猪",pos:D.root.position.clone(),idx:z})}for(let z=0;z<m.length;z++){const D=m[z].root.position,_=Math.hypot(D.x-C.x,D.z-C.z);_<Math.min(N,6.2)&&Math.abs(D.y-C.y)<7.5&&(N=_,U={type:"feed",kind:"nest",label:"投喂巢中小鸟",pos:D.clone(),idx:z})}for(let z=0;z<c.length;z++){const D=c[z],_=Math.hypot(D.x-C.x,D.z-C.z);_<Math.min(N,5.8)&&(N=_,U={type:"feed",kind:"rabbit",label:"投喂草地小兔",pos:D.root.position.clone(),idx:z})}for(let z=0;z<x.length;z++){const D=x[z],_=Math.hypot(D.x-C.x,D.z-C.z);_<Math.min(N,6)&&Math.abs(D.y-C.y)<3.5&&(N=_,U={type:"feed",kind:"burrow",label:"投喂洞口仓鼠与野兔",pos:new P(D.x,D.y+.2,D.z),idx:z})}return U},feedTarget(C,U,N){if(!C||!U)return null;if(S(U,C.pos),N&&N.playFeedChime(),C.kind==="duck")return T.ducks=14,N&&N.playDuckQuack(1),{sub:"WILDLIFE FEED",title:"投喂了水塘鸭群",desc:"小鸭子们欢快地嘎嘎游了过来"};if(C.kind==="boar"){T.boars=16;const z=h[C.idx];return z&&(z.mode="root",z.stateTimer=8),N&&N.playBoarGrunt(1),{sub:"WILDLIFE FEED",title:"投喂了林间野猪",desc:"野猪放下戒备低头拱食起来"}}return C.kind==="nest"?(N&&N.playBirdChirp(1),{sub:"WILDLIFE FEED",title:"投喂了树巢小鸟",desc:"巢边的小鸟清脆鸣叫并振翅回应"}):C.kind==="rabbit"?(T.rabbits=14,N&&N.playSmallSqueak(.95),{sub:"WILDLIFE FEED",title:"投喂了草地小兔",desc:"小兔子竖起耳朵开心啃食"}):C.kind==="burrow"?(T.burrows=16,N&&N.playSmallSqueak(1),{sub:"WILDLIFE FEED",title:"投喂了岩洞仓鼠与野兔",desc:"小家伙们放心钻出洞口大快朵颐"}):null},update(C,U,N=null,z=null){T.ducks=Math.max(0,T.ducks-C),T.boars=Math.max(0,T.boars-C),T.rabbits=Math.max(0,T.rabbits-C),T.burrows=Math.max(0,T.burrows-C);for(let D=M.length-1;D>=0;D--){const _=M[D];if(_.life+=C,_.life>=_.dur){n.remove(_.mesh),M.splice(D,1);continue}if(_.kind==="grain"){const O=Math.max(0,_.life/_.dur);_.mesh.position.set(Ct.lerp(_.sx,_.tx,O),Ct.lerp(_.sy,_.ty,O)+Math.sin(O*Math.PI)*1.1,Ct.lerp(_.sz,_.tz,O))}else if(_.life>=0){_.mesh.visible=!0,_.mesh.position.y+=_.vy*C,_.mesh.rotation.y+=C*4.5;const O=Math.sin(_.life/_.dur*Math.PI);_.mesh.scale.setScalar(Math.max(.01,O))}else _.mesh.visible=!1}if(N&&z&&(b-=C,b<=0)){let D=!1;for(let _=0;_<r.length&&!D;_++){const O=r[_].root.position.distanceTo(N);O<24&&(z.playDuckQuack(1-O/28),D=!0)}for(let _=0;_<h.length&&!D;_++){const O=h[_].root.position.distanceTo(N);O<20&&(z.playBoarGrunt(1-O/24),D=!0)}for(let _=0;_<m.length&&!D;_++){const O=m[_].root.position.distanceTo(N);O<22&&(z.playBirdChirp(1-O/26),D=!0)}for(let _=0;_<x.length&&!D;_++){const O=x[_],k=Math.hypot(O.x-N.x,O.z-N.z);k<14&&(z.playSmallSqueak(1-k/18),D=!0)}b=D?3.2+Math.random()*3.8:1.4}for(let D=0;D<r.length;D++){const _=r[D],O=U*_.speed*_.dir+_.phase,k=_.pool.x+Math.cos(O)*_.pool.radius,st=_.pool.z+Math.sin(O)*_.pool.radius,lt=-Math.sin(O)*_.dir,ht=Math.cos(O)*_.dir,Mt=Math.sin(U*3.2+_.bobOffset)*.032;_.root.position.set(k,Se+Mt,st),_.root.rotation.y=Math.atan2(lt,ht),_.root.rotation.z=Math.sin(U*2.4+_.bobOffset)*.055,_.headGrp.rotation.x=Math.sin(U*2.1+_.bobOffset)*.14;const wt=(U*.75+_.bobOffset)%1;_.ripple.scale.setScalar(.85+wt*1.45),_.rippleMat.opacity=(1-wt)*.34}for(let D=0;D<c.length;D++){const _=c[D],O=N?Math.hypot(_.x-N.x,_.z-N.z):99;if(_.fleeing=O<6.5&&T.rabbits<=0,_.fleeing&&!_.hopping){_.hopping=!0,_.hopPhase=0;const lt=_.x-N.x,ht=_.z-N.z,Mt=Math.hypot(lt,ht)||1;_.dirX=lt/Mt,_.dirZ=ht/Mt,_.yaw=Math.atan2(_.dirX,_.dirZ)}else if(!_.hopping&&(_.hopTimer-=C,_.hopTimer<=0)){_.hopping=!0,_.hopPhase=0;const lt=_.homeX-_.x,ht=_.homeZ-_.z,wt=Math.hypot(lt,ht)>7.5?Math.atan2(ht,lt)+Math.sin(U+D)*.6:_.yaw+Math.sin(U*1.7+D*3.1)*1.6;_.dirX=Math.cos(wt),_.dirZ=Math.sin(wt),_.yaw=Math.atan2(_.dirX,_.dirZ)}let k=0;if(_.hopping){const lt=_.fleeing?3.2:2.1;if(_.hopPhase+=C*lt,_.hopPhase>=1)_.hopping=!1,_.hopPhase=0,_.hopTimer=_.fleeing?.06:1+(D*.73+U)%2.4;else{const ht=_.fleeing?5.2:2.2,Mt=_.x+_.dirX*ht*C,wt=_.z+_.dirZ*ht*C;$t(Mt,wt)>1.8?(_.x=Mt,_.z=wt):(_.dirX=-_.dirX,_.dirZ=-_.dirZ,_.yaw=Math.atan2(_.dirX,_.dirZ)),k=Math.sin(_.hopPhase*Math.PI)*(_.fleeing?.56:.34),_.bodyGrp.rotation.x=Math.cos(_.hopPhase*Math.PI)*-.42}}else _.bodyGrp.rotation.x*=Math.max(0,1-C*10),_.headGrp.rotation.y=Math.sin(U*2.2+D*1.9)*.25;_.ears[0].rotation.x=-.15+Math.sin(U*5.2+D)*.14,_.ears[1].rotation.x=-.15+Math.cos(U*4.8+D)*.14;const st=$t(_.x,_.z);_.root.position.set(_.x,st+k,_.z),_.root.rotation.y=_.yaw}for(let D=0;D<h.length;D++){const _=h[D];if((N?Math.hypot(_.x-N.x,_.z-N.z):99)<7.8&&T.boars<=0)_.mode="flee",_.targetYaw=Math.atan2(_.x-N.x,_.z-N.z),_.stateTimer=2;else if(_.stateTimer-=C,_.stateTimer<=0)if(_.mode==="walk"||_.mode==="flee")_.mode="root",_.stateTimer=2.4+(D*1.3+U)%2.6;else{_.mode="walk",_.stateTimer=3.2+(D*.9+U)%3;const lt=Math.hypot(_.homeX-_.x,_.homeZ-_.z);_.targetYaw=lt>12?Math.atan2(_.homeX-_.x,_.homeZ-_.z):_.yaw+Math.sin(U*1.1+D*2.3)*1.8}let k=_.targetYaw-_.yaw;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;if(_.yaw+=k*Math.min(1,C*(_.mode==="flee"?6.5:2.5)),_.mode==="walk"||_.mode==="flee"){const lt=_.mode==="flee"?6.4:1.75,ht=_.x+Math.sin(_.yaw)*lt*C,Mt=_.z+Math.cos(_.yaw)*lt*C;$t(ht,Mt)>2?(_.x=ht,_.z=Mt):_.targetYaw+=Math.PI*.8,_.trotPhase+=C*(_.mode==="flee"?14:6.2);const wt=Math.sin(_.trotPhase)*(_.mode==="flee"?.65:.38);_.legs[0].rotation.x=wt,_.legs[3].rotation.x=wt,_.legs[1].rotation.x=-wt,_.legs[2].rotation.x=-wt,_.headGrp.rotation.x=Ct.lerp(_.headGrp.rotation.x,.05,C*6)}else{for(let lt=0;lt<4;lt++)_.legs[lt].rotation.x*=Math.max(0,1-C*8);_.headGrp.rotation.x=.56+Math.sin(U*6.5+D)*.14}_.tail.rotation.z=Math.sin(U*8+D)*.35;const st=$t(_.x,_.z);_.root.position.set(_.x,st,_.z),_.root.rotation.y=_.yaw}for(let D=0;D<u.length;D++){const _=u[D],O=.21;for(let k=0;k<_.segs.length;k++){const st=U*_.speed*_.dir+_.phase-k*(O/_.loopR)*_.dir,lt=_.cx+Math.cos(st)*_.loopR,ht=_.cz+Math.sin(st)*_.loopR,Mt=Math.cos(st),wt=Math.sin(st),$=Math.sin(U*5.8-k*.72+_.phase)*.22,H=lt+Mt*$,J=ht+wt*$,Q=$t(H,J)+_.segs[k].r*.82,at=st+.04*_.dir,ft=Math.sin(U*5.8-(k-.2)*.72+_.phase)*.22,X=_.cx+Math.cos(at)*(_.loopR+ft),K=_.cz+Math.sin(at)*(_.loopR+ft),ot=_.segs[k].grp;if(ot.position.set(H,Q,J),ot.rotation.y=Math.atan2(X-H,K-J),k===0&&ot.userData.tongue){const St=Math.sin(U*3.2+D)>.65?1:.05;ot.userData.tongue.scale.z=St}}}for(let D=0;D<f.length;D++){const _=f[D];if(_.timer-=C,_.timer<=0&&(_.scurrying=!_.scurrying,_.timer=_.scurrying?.55+(D*.37+U)%.75:.9+(D*.61+U)%1.8,_.scurrying)){const lt=Math.hypot(_.homeX-_.x,_.homeZ-_.z)>5.5?Math.atan2(_.homeZ-_.z,_.homeX-_.x):_.yaw+Math.sin(U*4.1+D*2.7)*2.2;_.dirX=Math.cos(lt),_.dirZ=Math.sin(lt),_.yaw=Math.atan2(_.dirX,_.dirZ)}if(_.scurrying){const st=_.x+_.dirX*3.1*C,lt=_.z+_.dirZ*3.1*C;$t(st,lt)>1.8&&(_.x=st,_.z=lt)}const O=$t(_.x,_.z),k=_.scurrying?Math.abs(Math.sin(U*22+D))*.035:0;_.root.position.set(_.x,O+k,_.z),_.root.rotation.y=_.yaw,_.tail.rotation.y=Math.sin(U*(_.scurrying?18:4)+D)*.28}for(let D=0;D<m.length;D++){const _=m[D],O=U+_.phase,k=Math.pow(Math.max(0,Math.sin(O*.9)),8),st=Math.abs(Math.sin(O*3.4))*.08*(k>.1?1.8:.35);_.bird.position.y=.28+st+k*.28,_.bird.rotation.y=_.phase+Math.sin(O*.85)*.85;const lt=k>.05?Math.sin(O*28)*.85:0;_.wings[0].rotation.z=Ct.lerp(1.15,lt,k>.05?1:0),_.wings[1].rotation.z=Ct.lerp(-1.15,-lt,k>.05?1:0)}for(let D=0;D<p.length;D++){const _=p[D],O=_.site,k=N?Math.hypot(O.x-N.x,O.z-N.z):99,lt=T.burrows>0&&k<12?.96:k<4.5?.05:.35+.65*(Math.sin(U*(_.kind==="hamster"?.55:.42)+_.phase)*.5+.5);_.emerge=Ct.lerp(_.emerge,lt,Math.min(1,C*(k<4.5?5.5:1.4)));const ht=O.nz,Mt=-O.nx,wt=-.25+_.emerge*_.outDist,$=_.sideOff*(.4+_.emerge*.8),H=O.x+O.nx*wt+ht*$,J=O.z+O.nz*wt+Mt*$,Q=_.emerge<.35?O.y+.02:Math.max(O.y-.35,$t(H,J)),at=_.kind==="hare"&&_.emerge>.45?Math.abs(Math.sin(U*4.5+_.phase))*.16*(_.emerge-.4):0;_.root.position.set(H,Q+at,J);const ft=lt<_.emerge-.15;_.root.rotation.y=O.yaw+(ft?Math.PI:Math.sin(U*1.4+_.phase)*.45),_.kind==="hamster"?_.bodyGrp.rotation.x=Math.sin(U*8.5+_.phase)*.08:_.ears&&(_.ears[0].rotation.x=-.15+Math.sin(U*4.5+_.phase)*.16,_.ears[1].rotation.x=-.15+Math.cos(U*4.2+_.phase)*.16)}}}}const Bc=[{x:38,z:-26,radius:6.2,height:34,strength:16.5},{x:-38,z:-20,radius:6,height:26,strength:15},{x:16,z:12,radius:5.5,height:28,strength:16},{x:24,z:44,radius:5.8,height:26,strength:15}],Ht={x:0,z:24,baseY:22,topY:38,radius:3.2,deckRadius:6.2};function mo(o=101,t=2){let e=o;const n=()=>(e=e*16807%2147483647,(e-1)/2147483646),i=[];for(let c=0;c<10;c++){const l=new P(n()*2-1,n()*2-1,n()*2-1).normalize();i.push({dir:l,cut:.68+n()*.34,strength:.24+n()*.22})}const s=new Gr(1,t),r=s.attributes.position,a=new P;for(let c=0;c<r.count;c++){a.fromBufferAttribute(r,c);const l=a.clone().normalize();let h=1.05;for(let d=0;d<i.length;d++){const f=i[d],m=l.dot(f.dir);m>f.cut&&(h-=(m-f.cut)*f.strength*1.45)}const u=Math.abs(Math.sin(l.x*5.2+o)*Math.cos(l.y*4.7-o)*Math.sin(l.z*5.6));h+=(u-.22)*.18,a.copy(l).multiplyScalar(Math.max(.55,h)),a.y<-.45&&(a.y=-.45+(a.y+.45)*.32),r.setXYZ(c,a.x,a.y,a.z)}return s.computeVertexNormals(),s}function qu(o){const t=new he({color:"#b8bec2",map:o,bumpMap:o,bumpScale:.4,roughness:.86,metalness:.06});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRockWorldNorm;
        varying vec3 vRockWorldPos;
        varying vec3 vRockLocalPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vRockLocalPos = position;
        vec4 rwp = vec4(position, 1.0);
        vec3 rockN = objectNormal;
        #ifdef USE_INSTANCING
          rwp = instanceMatrix * rwp;
          rockN = mat3(instanceMatrix) * rockN;
        #endif
        vRockWorldPos = (modelMatrix * rwp).xyz;
        vRockWorldNorm = normalize(mat3(modelMatrix) * rockN);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRockWorldNorm;
        varying vec3 vRockWorldPos;
        varying vec3 vRockLocalPos;
        float rHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float rNoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(rHash(i), rHash(i + vec2(1.0, 0.0)), f.x), mix(rHash(i + vec2(0.0, 1.0)), rHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 rUv = vRockWorldPos.xz * 0.95 + vec2(vRockWorldPos.y * 0.65, -vRockWorldPos.y * 0.45);
        float grain = rNoise(rUv * 2.2) * 0.6 + rNoise(rUv * 5.8) * 0.4;
        // Fine mineral veins & weathered crevice darkening
        float vein = 1.0 - smoothstep(0.0, 0.14, abs(rNoise(rUv * 1.45) - 0.5));
        float creviceShade = smoothstep(-0.62, 0.42, vRockLocalPos.y);
        diffuseColor.rgb *= mix(0.56, 1.12, creviceShade) * (0.86 + grain * 0.28);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.52, 0.50, 0.48), vein * 0.36);

        // Natural weathered ochre & pale-sage lichen patches clinging to rock sides
        float lichenNoise = rNoise(rUv * 1.65 + vec2(4.2, -3.1));
        float lichenMask = smoothstep(0.68, 0.84, lichenNoise) * smoothstep(-0.1, 0.72, vRockWorldNorm.y);
        vec3 lichenCol = mix(vec3(0.64, 0.58, 0.30), vec3(0.48, 0.58, 0.44), rNoise(rUv * 3.1));
        diffuseColor.rgb = mix(diffuseColor.rgb, lichenCol, lichenMask * 0.48);

        // Rich velvety emerald-moss cap on upward-facing granite facets
        float mossVar = rNoise(rUv * 1.3 - vec2(2.7, 5.4));
        float topMoss = smoothstep(0.42, 0.82, vRockWorldNorm.y + (mossVar - 0.5) * 0.28);
        vec3 mossCol = mix(vec3(0.24, 0.46, 0.18), vec3(0.42, 0.64, 0.24), grain);
        diffuseColor.rgb = mix(diffuseColor.rgb, mossCol, topMoss * 0.64);`)},t}let Ba=null;function ju(){return Ba||(Ba=Nx($t,Ye,Gs,[{x:Ht.x,z:Ht.z,r:7.2},{x:-16,z:-76,r:6.8},{x:80,z:-28,r:6.8},{x:-78,z:-26,r:6.8}],Rs)),Ba}function s_(o){const t=new se(420,32,20),e={uTopColor:{value:new tt("#2774d4")},uHorizonColor:{value:new tt("#bde7f8")},uBottomColor:{value:new tt("#8ec8e8")},uSunDir:{value:new P(.58,.68,-.45).normalize()},uSunColor:{value:new tt("#fff6d6")},uStarVisibility:{value:0},uTime:{value:0}},n=new ze({side:hn,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uStarVisibility;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = dir.y;
        vec3 col = mix(uHorizonColor, uTopColor, pow(max(h, 0.0), 0.55));
        if (h < 0.0) {
          col = mix(uHorizonColor, uBottomColor, min(-h * 3.0, 1.0));
        }

        vec3 sunDirN = normalize(uSunDir);
        float sunDot = max(dot(dir, sunDirN), 0.0);
        float daySun = 1.0 - uStarVisibility * 0.82;

        // Wide radiant atmospheric glow + scorching inner corona around the grand sun
        float wideGlow = sunDot > 0.001 ? pow(clamp(sunDot, 1e-4, 1.0), 6.0) : 0.0;
        float midCorona = sunDot > 0.001 ? pow(clamp(sunDot, 1e-4, 1.0), 26.0) : 0.0;
        float innerCorona = sunDot > 0.001 ? pow(clamp(sunDot, 1e-4, 1.0), 150.0) : 0.0;

        // Grand luminous sun orb (~2.4x larger visual presence with warm golden limb & blazing HDR core!)
        float sunDiscOuter = smoothstep(0.9905, 0.9952, sunDot);
        float sunDiscCore = smoothstep(0.9942, 0.9978, sunDot);
        vec3 warmLimb = mix(uSunColor, vec3(1.0, 0.82, 0.44), 0.35 * daySun);
        vec3 hotCore = mix(uSunColor * 1.15, vec3(1.0, 0.99, 0.94), 0.65);

        // Soft 12-ray solar starburst corona aligned to sun tangent plane
        vec3 sunUpRef = abs(sunDirN.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 sunRight = normalize(cross(sunUpRef, sunDirN));
        vec3 sunUp = cross(sunDirN, sunRight);
        vec2 sunLocal = vec2(dot(dir, sunRight), dot(dir, sunUp));
        float sunAng = atan(sunLocal.y, sunLocal.x);
        float sunRad = length(sunLocal);
        float ray1 = pow(clamp(0.5 + 0.5 * cos(sunAng * 6.0 + uTime * 0.14), 1e-4, 1.0), 6.0);
        float ray2 = pow(clamp(0.5 + 0.5 * cos(sunAng * 12.0 - uTime * 0.22), 1e-4, 1.0), 10.0);
        float rayFalloff = exp(-sunRad * 9.5) * smoothstep(0.02, 0.08, sunRad);
        float starRays = (ray1 * 0.65 + ray2 * 0.45) * rayFalloff * daySun;

        // Delicate prismatic ice-crystal rainbow ring hugging the outer sun corona
        float haloR = exp(-pow((sunRad - 0.175) * 32.0, 2.0));
        float haloG = exp(-pow((sunRad - 0.164) * 32.0, 2.0));
        float haloB = exp(-pow((sunRad - 0.153) * 32.0, 2.0));
        vec3 rainbowHalo = vec3(haloR, haloG, haloB) * vec3(1.0, 0.94, 1.05) * 0.22 * daySun;

        col += uSunColor * (wideGlow * 0.30 + midCorona * 0.68 + innerCorona * 1.45) * (0.45 + 0.55 * daySun);
        col += warmLimb * starRays * 1.15 + rainbowHalo;
        col += warmLimb * sunDiscOuter * (1.55 * daySun + 0.75) + hotCore * sunDiscCore * (1.85 * daySun + 0.55);

        float horizonBand = exp(-abs(h) * 8.0);
        col = mix(col, uHorizonColor * 1.08, horizonBand * 0.28);

        if (uStarVisibility > 0.01 && h > 0.05) {
          vec3 grid = floor(dir * 135.0);
          float r = hash31(grid);
          if (r > 0.993) {
            float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + r * 90.0);
            col += vec3(0.95, 0.97, 1.0) * uStarVisibility * twinkle * smoothstep(0.05, 0.3, h);
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),i=new G(t,n);o.add(i);const s=new Jt,r={uSunDir:e.uSunDir,uSunColor:e.uSunColor,uTime:e.uTime,uTopLit:{value:new tt("#fffcf5")},uBottomShade:{value:new tt("#8eaad4")},uFogColor:{value:new tt("#bce4f7")}},a=new ze({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying float vFogDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mv = viewMatrix * wp;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uTime;
      uniform vec3 uTopLit;
      uniform vec3 uBottomShade;
      uniform vec3 uFogColor;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying float vFogDepth;

      float cHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float cNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(cHash(i), cHash(i + vec2(1.0, 0.0)), f.x),
          mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Painterly billow mottling across cloud puffs
        float billow = cNoise(vWorldPos.xz * 0.045 + vec2(uTime * 0.02, 0.0)) * 0.55
                     + cNoise(vWorldPos.xy * 0.09 - vec2(0.0, uTime * 0.015)) * 0.45;

        // Rich sunlit crest vs cool lavender-azure shaded belly
        float sunWrap = clamp(dot(N, L) * 0.58 + 0.52, 0.0, 1.0);
        float topGrad = smoothstep(-0.48, 0.72, N.y + (billow - 0.5) * 0.28);
        float litMix = clamp(sunWrap * 0.58 + topGrad * 0.50, 0.0, 1.0);
        vec3 warmCrest = mix(uTopLit, uTopLit * uSunColor * 1.16 + vec3(0.06, 0.02, -0.02), 0.45);
        vec3 col = mix(uBottomShade, warmCrest, litMix);

        // Radiant silver-lining & peach-gold iridescent rim forward scatter near the sun (NaN-safe pow!)
        float backDot = dot(-V, L);
        float backSun = backDot > 0.001 ? pow(clamp(backDot, 1e-4, 1.0), 3.2) : 0.0;
        float rimBase = clamp(1.0 - abs(dot(N, V)), 0.0, 1.0);
        float rim = rimBase > 0.001 ? pow(rimBase, 2.0) : 0.0;
        vec3 iridTint = mix(uSunColor, vec3(1.0, 0.78, 0.62), 0.35);
        col += iridTint * (backSun * 0.52 + rim * (0.24 + backSun * 0.78));

        // Soft wispy alpha & atmospheric horizon blend
        float edgeAlpha = smoothstep(0.06, 0.54, abs(dot(N, V)));
        float fog = smoothstep(180.0, 440.0, vFogDepth);
        col = mix(col, uFogColor, fog * 0.65);
        float alpha = (0.64 + edgeAlpha * 0.28) * (0.86 + billow * 0.16) * (1.0 - fog * 0.42);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
      }
    `}),c=[],l=[{count:16,yMin:60,yMax:76,rMin:48,rMax:210,puffsMin:3,puffsMax:5,sx:1.55,sy:.48,sz:1.05,spd:1.5},{count:30,yMin:82,yMax:116,rMin:35,rMax:235,puffsMin:5,puffsMax:8,sx:1.85,sy:.74,sz:1.25,spd:1.15},{count:16,yMin:128,yMax:162,rMin:55,rMax:250,puffsMin:4,puffsMax:6,sx:3.2,sy:.26,sz:.95,spd:.75}];let h=0;return l.forEach((u,d)=>{for(let f=0;f<u.count;f++){h++;const m=new Jt,v=u.puffsMin+Math.floor(vn(h*3.1,7.2+d)*(u.puffsMax-u.puffsMin+1));for(let x=0;x<v;x++){const M=(d===1?5.6:4.4)+vn(h*1.7+x,x*4.3)*(d===1?6.8:5),y=new Gr(M,2);y.scale(u.sx,u.sy*(x===Math.floor(v/2)&&d===1?1.35:1),u.sz);const R=new G(y,a);R.position.set((x-(v-1)/2)*(d===2?7.8:5.4),x===Math.floor(v/2)&&d===1?2.4:(vn(x,h)-.35)*2.8,(vn(h,x*2.1)-.5)*(d===2?3.5:6.2)),m.add(R)}const g=f/u.count*Math.PI*2+d*.7+vn(h,2.1)*.45,p=u.rMin+vn(h*2.3,9.1)*(u.rMax-u.rMin);m.position.set(Math.cos(g)*p,u.yMin+vn(h,5.4)*(u.yMax-u.yMin),Math.sin(g)*p),m.rotation.y=g+(d===2?.35:0),s.add(m),c.push({mesh:m,speed:u.spd+vn(h,1.1)*1.1})}}),o.add(s),{skyMesh:i,skyUniforms:e,clouds:c,cloudMat:a,cloudUniforms:r}}function o_(o){return Gx(o,ju(),Se)}function r_(o){const t=ju(),e=620,n=276,i=n/e,s=[],r=[],a=[],c=[],l=(ht,Mt,wt,$,H,J,Q=2)=>{const at=s.length/3,ft=.122*H,X=.98*$,K=Math.cos(ht),ot=Math.sin(ht);for(let Kt=0;Kt<=Q;Kt++){const Pt=Kt/Q,Rt=Pt*X,Et=Pt*Pt*J,te=Mt+Et*ot,Wt=wt+Et*K,L=ot*.34,E=.89,Z=K*.34;if(Kt<Q){const nt=ft*.5*(1-Pt*.74);s.push(te-nt*K,Rt,Wt+nt*ot),s.push(te+nt*K,Rt,Wt-nt*ot),r.push(0,Pt,1,Pt),a.push(L,E,Z,L,E,Z)}else s.push(te,Rt,Wt),r.push(.5,1),a.push(L,E,Z)}for(let Kt=0;Kt<Q-1;Kt++){const Pt=at+Kt*2,Rt=Pt+1,Et=Pt+2,te=Pt+3;c.push(Pt,Rt,Et,Rt,te,Et)}const St=at+(Q-1)*2,B=at+Q*2;c.push(St,St+1,B)};l(0,0,0,1.1,1.04,.25,2),l(2.12,.12,-.09,.96,1,.28,2),l(4.22,-.11,.1,1.02,.98,.23,2),l(1.06,-.16,-.11,.74,1.24,.34,1),l(3.18,.17,.12,.78,1.22,.36,1),l(5.26,.02,-.18,.68,1.26,.32,1);let h=2468;const u=()=>(h=h*16807%2147483647,(h-1)/2147483646),d=512,f=t.texture.image.data,m=fo.fromHalfFloat,v=[],g=[];for(let ht=0;ht<e;ht++)for(let Mt=0;Mt<e;Mt++){const wt=-n*.5+(Mt+u())*i,$=-n*.5+(ht+u())*i,H=wt/Gs+.5,J=$/Gs+.5;if(H<=.01||H>=.99||J<=.01||J>=.99)continue;const Q=Math.min(d-1,Math.max(0,Math.floor(H*d))),ft=(Math.min(d-1,Math.max(0,Math.floor(J*d)))*d+Q)*4,X=m(f[ft+2]);if(X<.26)continue;const K=$t(wt,$);K<1.2||(v.push(wt,K-.05,$),g.push(u()*Math.PI*2,(.78+u()*.64)*Math.min(1.06,.42+X*.85),u(),u()*Math.PI*2))}const p=v.length/3,x=new Uu;x.setAttribute("position",new ie(s,3)),x.setAttribute("uv",new ie(r,2)),x.setAttribute("normal",new ie(a,3)),x.setIndex(c),x.instanceCount=p,x.setAttribute("aAnchor",new Tn(new Float32Array(v),3)),x.setAttribute("aRand",new Tn(new Float32Array(g),4));const M=[];for(let ht=0;ht<6;ht++)M.push(new xe(0,40,24,0));const y={uTime:{value:0},uPlayerPos:{value:new P(0,40,24)},uPlayerVel:{value:new It(0,0)},uPlayerSpeed:{value:0},uTrail:{value:M},uSunDir:{value:new P(-.76,.5,-.42).normalize()},uSunColor:{value:new tt("#fff9ed")},uFogColor:{value:new tt("#c2e5f5")},uFogNear:{value:135},uFogFar:{value:345},uSunTint:{value:new tt("#9cd64c")},uBaseColor:{value:new tt("#245423")},uShadowMap:{value:null},uShadowMatrix:{value:new oe},uHasShadowMap:{value:0}},R=new ze({side:we,uniforms:y,vertexShader:`
      attribute vec3 aAnchor;
      attribute vec4 aRand;

      uniform float uTime;
      uniform vec3 uPlayerPos;
      uniform vec2 uPlayerVel;
      uniform float uPlayerSpeed;
      uniform vec4 uTrail[6];

      varying float vHeight;
      varying float vGust;
      varying float vColorVar;
      varying float vFogDepth;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vHeight = uv.y;
        vColorVar = aRand.z;

        float finalScale = aRand.y;
        float yaw = aRand.x;
        float cy = cos(yaw);
        float sy = sin(yaw);

        vec3 localP = position * finalScale;
        vec3 rotP = vec3(localP.x * cy - localP.z * sy, localP.y, localP.x * sy + localP.z * cy);
        vec3 rotN = vec3(normal.x * cy - normal.z * sy, normal.y, normal.x * sy + normal.z * cy);

        vec3 worldPos = aAnchor + rotP;
        vec2 wrappedXZ = aAnchor.xz;
        float terrainY = aAnchor.y;

        // Strong travelling natural wind waves synced across the ENTIRE island from 0m to horizon!
        float primary = sin(wrappedXZ.x * 0.085 + wrappedXZ.y * 0.065 + uTime * 1.85 + aRand.w * 0.35);
        float flutter = sin(wrappedXZ.x * 0.48 - wrappedXZ.y * 0.42 + uTime * 4.2 + aRand.w) * 0.25;
        float gustBand = sin(wrappedXZ.x * 0.042 - wrappedXZ.y * 0.034 + uTime * 1.35) * 0.5 + 0.5;
        gustBand = smoothstep(0.16, 0.90, gustBand);
        vGust = gustBand;

        float hSq = uv.y * uv.y;
        float bend = (primary * 0.36 + flutter * 0.14 + gustBand * 0.52) * hSq * finalScale;
        worldPos.x += bend;
        worldPos.z += bend * 0.55;
        worldPos.y -= abs(bend) * 0.22;

        // Elastic sway following character movement (no flattening/crushing!)
        vec2 swayTotal = vec2(0.0);
        float moveWeight = clamp(uPlayerSpeed / 5.5, 0.0, 1.35);
        vec2 moveDir = uPlayerSpeed > 0.15 ? normalize(uPlayerVel) : vec2(0.0, 0.0);

        // Live body brush around the moving character: blades bend with stride rhythm & recoil elastically
        vec2 toP = wrappedXZ - uPlayerPos.xz;
        float dP = length(toP);
        float vDiff = abs(terrainY - uPlayerPos.y);
        if (dP < 2.65 && vDiff < 2.5) {
          float falloff = 1.0 - smoothstep(0.1, 2.65, dP);
          vec2 radial = dP > 0.001 ? toP / dP : vec2(1.0, 0.0);
          // Subtle upright clearance when standing; lively directional + oscillating brush sway when moving
          float strideOsc = sin(uTime * 11.5 - dP * 2.4 + aRand.w);
          vec2 lateral = vec2(-radial.y, radial.x) * strideOsc * 0.24 * moveWeight;
          vec2 brushDir = radial * (0.14 + 0.34 * moveWeight) + moveDir * (0.42 * moveWeight) + lateral;
          swayTotal += brushDir * falloff;
        }

        // Damped harmonic spring oscillation trailing behind the walking character (sways back & forth, stays tall!)
        for (int i = 0; i < 6; i++) {
          vec4 tr = uTrail[i];
          if (tr.w > 0.02) {
            vec2 toT = wrappedXZ - tr.xz;
            float dT = length(toT);
            if (dT < 2.35 && abs(terrainY - tr.y) < 2.4) {
              float tf = (1.0 - dT / 2.35) * tr.w;
              vec2 tDir = dT > 0.001 ? toT / dT : vec2(0.0, 1.0);
              float age = 1.0 - tr.w;
              // True damped pendulum oscillation (swings positive then rebounds negative!)
              float pendulum = sin(age * 15.5 + aRand.w * 0.85) * exp(-age * 1.4);
              vec2 tangent = vec2(-tDir.y, tDir.x);
              swayTotal += (tDir * pendulum * 0.56 + tangent * cos(age * 12.0 + aRand.w) * 0.24) * tf;
            }
          }
        }

        // Clamp horizontal sway so blades bend gracefully without ever looking crushed flat
        float swayMag = length(swayTotal);
        if (swayMag > 0.72) {
          swayTotal = (swayTotal / swayMag) * 0.72;
          swayMag = 0.72;
        }

        worldPos.xz += swayTotal * hSq * finalScale;
        // Natural subtle arc-length preservation only (zero flattening!)
        worldPos.y -= swayMag * swayMag * 0.14 * hSq * finalScale;

        vWorldPos = worldPos;
        vWorldNormal = normalize(rotN + vec3(swayTotal.x * 0.45, 0.0, swayTotal.y * 0.45));

        vec4 mvPosition = viewMatrix * vec4(worldPos, 1.0);
        vFogDepth = -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uBaseColor;
      uniform vec3 uSunTint;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;
      uniform sampler2D uShadowMap;
      uniform mat4 uShadowMatrix;
      uniform float uHasShadowMap;

      varying float vHeight;
      varying float vGust;
      varying float vColorVar;
      varying float vFogDepth;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      const vec4 UNPACK_DEPTH = vec4(
        (255.0 / 256.0) / 1.0,
        (255.0 / 256.0) / 256.0,
        (255.0 / 256.0) / 65536.0,
        1.0 / 16777216.0
      );

      float sampleGrassShadow(vec3 wp) {
        if (uHasShadowMap < 0.5) return 1.0;
        vec4 sc = uShadowMatrix * vec4(wp + vec3(0.0, 0.14, 0.0), 1.0);
        vec3 proj = sc.xyz / sc.w;
        if (proj.x < 0.01 || proj.x > 0.99 || proj.y < 0.01 || proj.y > 0.99 || proj.z < 0.0 || proj.z > 1.0) {
          return 1.0;
        }
        float curD = proj.z - 0.0009;
        float texel = 1.0 / 4096.0;
        float lit = 0.0;
        lit += step(curD, dot(texture2D(uShadowMap, proj.xy + vec2(-texel, -texel)), UNPACK_DEPTH));
        lit += step(curD, dot(texture2D(uShadowMap, proj.xy + vec2( texel, -texel)), UNPACK_DEPTH));
        lit += step(curD, dot(texture2D(uShadowMap, proj.xy + vec2(-texel,  texel)), UNPACK_DEPTH));
        lit += step(curD, dot(texture2D(uShadowMap, proj.xy + vec2( texel,  texel)), UNPACK_DEPTH));
        return lit * 0.25;
      }

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Realistic high-contrast sunlight vs deep cool cast shadow separation!
        float shadowFactor = sampleGrassShadow(vWorldPos);
        float ndl = dot(N, L) * 0.5 + 0.5;
        float sunLit = smoothstep(0.24, 0.80, ndl) * shadowFactor;

        vec3 variedTip = uSunTint * mix(vec3(0.84, 0.96, 0.82), vec3(1.16, 1.08, 0.78), vColorVar);
        // Distinct rolling sunlit gust sheen ribbons clearly visible across distant hills!
        vec3 gustTip = mix(variedTip, variedTip * 1.36 + vec3(0.11, 0.09, -0.02), vGust * 0.72 * shadowFactor);

        // Deep root AO -> sunlit tips; shaded grass under trees drops into realistic rich cool shadow
        vec3 baseCol = mix(uBaseColor * 0.56, gustTip, pow(max(vHeight, 1e-4), 0.72));
        vec3 shaded = baseCol * mix(vec3(0.18, 0.28, 0.40), uSunColor * 1.24, sunLit);

        // Translucent warm backlit sun scatter through directly sunlit grass tips
        float blDot = dot(-V, L);
        float backlit = (blDot > 0.001 ? pow(clamp(blDot, 1e-4, 1.0), 3.2) : 0.0) * shadowFactor;
        shaded += uSunColor * variedTip * backlit * 0.52 * vHeight;

        float fogFactor = smoothstep(uFogNear, uFogFar, vFogDepth);
        shaded = mix(shaded, uFogColor, fogFactor);
        gl_FragColor = vec4(shaded, 1.0);
      }
    `}),w=new G(x,R);w.frustumCulled=!1,o.add(w);const A=2600,T=[],b=[],S=(ht,Mt,wt,$)=>{T.push(...ht,...Mt,...wt),b.push($,$,$)};S([-.014,0,0],[.014,0,0],[0,.58,0],0),S([0,0,-.014],[0,0,.014],[0,.58,0],0);for(let ht=0;ht<5;ht++){const Mt=ht/5*Math.PI*2,wt=Mt-.42,$=Mt+.42,H=.095,J=.052,Q=[0,.56,0],at=[Math.cos(wt)*J,.59,Math.sin(wt)*J],ft=[Math.cos($)*J,.59,Math.sin($)*J],X=[Math.cos(Mt)*H,.62,Math.sin(Mt)*H];S(Q,at,X,1),S(Q,X,ft,1)}for(let ht=0;ht<4;ht++){const Mt=ht/4*Math.PI*2,wt=(ht+1)/4*Math.PI*2;S([0,.61,0],[Math.cos(Mt)*.026,.585,Math.sin(Mt)*.026],[Math.cos(wt)*.026,.585,Math.sin(wt)*.026],2)}const C=new Ce;C.setAttribute("position",new ie(T,3)),C.setAttribute("aPart",new ie(b,1));const U=new ze({side:we,uniforms:{uTime:y.uTime,uPlayerPos:y.uPlayerPos,uPlayerVel:y.uPlayerVel,uPlayerSpeed:y.uPlayerSpeed,uFogColor:y.uFogColor,uFogNear:y.uFogNear,uFogFar:y.uFogFar},vertexShader:`
      attribute float aPart;
      uniform float uTime;
      uniform vec3 uPlayerPos;
      uniform vec2 uPlayerVel;
      uniform float uPlayerSpeed;
      varying vec3 vColor;
      varying float vFogDepth;

      void main() {
        vec3 stemCol = vec3(0.24, 0.54, 0.19);
        vec3 centerCol = vec3(1.0, 0.84, 0.24);
        vColor = aPart < 0.5 ? stemCol : (aPart > 1.5 ? centerCol : instanceColor);

        vec4 instPos = instanceMatrix * vec4(position, 1.0);
        vec4 wp = modelMatrix * instPos;
        float hFrac = clamp(position.y / 0.62, 0.0, 1.0);
        float bend = hFrac * hFrac;
        float sway = sin(wp.x * 0.16 + wp.z * 0.12 + uTime * 2.3) * 0.22 * bend;
        wp.x += sway;
        wp.z += sway * 0.5;
        vec2 toP = wp.xz - uPlayerPos.xz;
        float dP = length(toP);
        if (dP < 2.4 && abs(wp.y - uPlayerPos.y) < 2.4 && uPlayerSpeed > 0.2) {
          float mw = clamp(uPlayerSpeed / 6.0, 0.0, 1.2);
          float osc = sin(uTime * 11.5 - dP * 2.5 + wp.x) * 0.36;
          vec2 dir = normalize(uPlayerVel);
          wp.xz += (dir * 0.32 + vec2(-dir.y, dir.x) * osc) * (1.0 - dP / 2.4) * mw * bend;
        }
        vec4 mv = viewMatrix * wp;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;
      varying vec3 vColor;
      varying float vFogDepth;

      void main() {
        float fog = smoothstep(uFogNear, uFogFar, vFogDepth);
        gl_FragColor = vec4(mix(vColor, uFogColor, fog), 1.0);
      }
    `}),N=new Xe(C,U,A);N.frustumCulled=!1;const z=new Ae,D=new P,_=[new tt("#fffaf0"),new tt("#ffe252"),new tt("#8cd4ff"),new tt("#f7b5d8")];let O=0,k=0;for(;O<A&&k<A*5;){k++;const ht=u()*Math.PI*2,Mt=Math.sqrt(u())*118,wt=Math.cos(ht)*Mt,$=Math.sin(ht)*Mt;if(vn(wt*.08,$*.08)<.42||Math.hypot(wt-Ht.x,$-Ht.z)<8)continue;const H=$t(wt,$);H<2||(Ye(wt,$,D),!(D.y<.84)&&(z.position.set(wt,H,$),z.rotation.set(0,u()*Math.PI*2,0),z.scale.setScalar(.75+u()*.85),z.updateMatrix(),N.setMatrixAt(O,z.matrix),N.setColorAt(O,_[Math.floor(u()*_.length)]),O++))}N.count=O,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),o.add(N);let st=0,lt=0;return{mesh:w,flowerMesh:N,uniforms:y,updateTrail(ht,Mt,wt,$=0,H=0){y.uPlayerPos.value.copy(Mt),y.uPlayerSpeed.value=wt,y.uPlayerVel.value.x=Ct.lerp(y.uPlayerVel.value.x,$,Math.min(1,ht*10)),y.uPlayerVel.value.y=Ct.lerp(y.uPlayerVel.value.y,H,Math.min(1,ht*10));for(let J=0;J<M.length;J++)M[J].w=Math.max(0,M[J].w-ht*.52);wt>.6&&(lt+=ht*wt,lt>.8&&(lt=0,M[st].set(Mt.x,Mt.y,Mt.z,1),st=(st+1)%M.length))}}}function a_(o){const t=new Jt,{map:e,emissiveMap:n}=Ix(),i=Uc();i.repeat.set(2,2);const s=Gu(),r=new he({color:"#ced4d9",map:i,bumpMap:i,bumpScale:.18,roughness:.86,metalness:.04}),a=new he({color:"#6e7682",map:i,bumpMap:i,bumpScale:.2,roughness:.82,metalness:.08}),c=new he({color:"#d4b28e",map:s,bumpMap:s,bumpScale:.14,roughness:.84,metalness:.02}),l=new he({color:"#3e8c3c",roughness:.78,side:we}),h=new he({color:"#25a8c9",roughness:.65,side:we}),u=new he({color:"#e5b74a",roughness:.32,metalness:.65}),d=new tn({color:new tt(.42,1.95,2.25),toneMapped:!1}),f={uTime:{value:0},uSunDir:{value:new P(.58,.68,-.45).normalize()},uSunColor:{value:new tt("#fff5d4")},uFogColor:{value:new tt("#b6e0f5")},uLightScale:{value:1}},m=new Jt,v=Ht.baseY,g=Ht.topY-Ht.baseY,p=Ht.x,x=Ht.z,M=Ht.deckRadius,y=new G(new Zt(Ht.radius*1.34,Ht.radius*1.62,4.4,8),r);y.position.set(p,v-.5,x),y.castShadow=!0,y.receiveShadow=!0,m.add(y),gn(p,x,Ht.radius*1.44,v-2.8,v+1.7,!0);const R=g-.65,w=new G(new Zt(Ht.radius*.9,Ht.radius*1.18,R,8),a);w.position.set(p,v+R/2,x),w.castShadow=!0,w.receiveShadow=!0,m.add(w),gn(p,x,Ht.radius,v-2,Ht.topY,!0);for(let F=0;F<4;F++){const V=F*Math.PI/2+Math.PI/4,rt=new G(new ue(.75,R-.4,1.15),r);rt.position.set(p+Math.cos(V)*Ht.radius,v+R/2,x+Math.sin(V)*Ht.radius),rt.rotation.y=-V,rt.castShadow=!0,m.add(rt)}for(let F=0;F<3;F++){const V=new G(new Rn(Ht.radius*(1.1-F*.055),.11,8,28),d);V.rotation.x=Math.PI/2,V.position.set(p,v+4.2+F*4.4,x),m.add(V)}const A=new G(new Zt(M*.96,Ht.radius*1.05,1.8,12),a);A.position.set(p,Ht.topY-1.5,x),A.castShadow=!0,A.receiveShadow=!0,m.add(A);const T=new G(new Zt(M,M*.96,.85,12),r);T.position.set(p,Ht.topY-.44,x),T.castShadow=!0,T.receiveShadow=!0,m.add(T),gn(p,x,M,Ht.topY-1.2,Ht.topY,!1);const b=new he({map:e,emissive:new tt("#38e6ff"),emissiveMap:n,emissiveIntensity:1.55,roughness:.76,metalness:.12}),S=new G(new Zt(M-.3,M-.24,.14,32),b);S.position.set(p,Ht.topY-.05,x),S.receiveShadow=!0,m.add(S);const C=16;for(let F=0;F<C;F++){const V=F/C*Math.PI*2,rt=Math.sin(V),ut=Math.cos(V);if(rt<-.78&&Math.abs(ut)<.62)continue;const dt=p+ut*(M-.35),mt=x+rt*(M-.35),vt=new G(new ue(.42,.92,.42),r);vt.position.set(dt,Ht.topY+.46,mt),vt.rotation.y=-V,vt.castShadow=!0,vt.receiveShadow=!0,m.add(vt),gn(dt,mt,.3,Ht.topY,Ht.topY+1.06,!1);const Dt=new G(new ue(.56,.16,.56),a);Dt.position.set(dt,Ht.topY+.98,mt),Dt.rotation.y=-V,Dt.castShadow=!0,m.add(Dt);const Gt=(F+1)/C*Math.PI*2;if(!(Math.sin(Gt)<-.78&&Math.abs(Math.cos(Gt))<.62)){const kt=V+Math.PI/C,At=2*(M-.35)*Math.sin(Math.PI/C),qt=new G(new ue(.28,.18,At),r);qt.position.set(p+Math.cos(kt)*(M-.35),Ht.topY+.88,x+Math.sin(kt)*(M-.35)),qt.rotation.y=-kt,qt.castShadow=!0,m.add(qt)}}const U=x-M+.55,N=3.9;for(const F of[-1,1]){const V=p+F*(N/2),rt=new G(new ue(1.1,.65,1.1),a);rt.position.set(V,Ht.topY+.32,U),rt.castShadow=!0,rt.receiveShadow=!0,m.add(rt);const ut=new G(new ue(.82,4.4,.82),r);ut.position.set(V,Ht.topY+2.5,U),ut.castShadow=!0,ut.receiveShadow=!0,m.add(ut),gn(V,U,.56,Ht.topY,Ht.topY+5.2,!0);const dt=new G(new ue(.08,3.2,.14),d);dt.position.set(V-F*.42,Ht.topY+2.4,U),m.add(dt);for(let mt=0;mt<4;mt++){const vt=new G(new Vr(.24,0),l);vt.position.set(V+F*(.38+mt%2*.08),Ht.topY+3.2+mt*.35,U+(mt-1.5)*.22),vt.castShadow=!0,m.add(vt)}}const z=new G(new ue(N+1.6,.72,1.05),r);z.position.set(p,Ht.topY+4.95,U),z.castShadow=!0,z.receiveShadow=!0,m.add(z);const D=new G(new Xn(.45,0),d);D.position.set(p,Ht.topY+4.95,U-.55),m.add(D);const _=[];for(const F of[-1,1]){const V=p+F*2.55,rt=x-M+1.45,ut=new G(new Zt(.36,.48,.88,6),a);ut.position.set(V,Ht.topY+.44,rt),ut.castShadow=!0,ut.receiveShadow=!0,m.add(ut);const dt=new G(new Zt(.62,.34,.42,8),a);dt.position.set(V,Ht.topY+1.05,rt),dt.castShadow=!0,m.add(dt),gn(V,rt,.58,Ht.topY,Ht.topY+1.32,!1);const mt=new G(new Zt(.46,.4,.14,8),new tn({color:"#ff5d1a"}));mt.position.set(V,Ht.topY+1.24,rt),m.add(mt);const vt=new G(new Ge(.34,.95,6),new tn({color:new tt(2.2,.85,.18),transparent:!0,opacity:.88,toneMapped:!1}));vt.position.set(V,Ht.topY+1.66,rt),m.add(vt);const Dt=new G(new Ge(.2,.62,6),new tn({color:new tt(2.8,2.3,.95),toneMapped:!1}));Dt.position.set(V,Ht.topY+1.54,rt),m.add(Dt);const Gt=new fl("#ff9b3d",2.4,14);Gt.position.set(V,Ht.topY+2.1,rt),m.add(Gt),_.push({flameOuter:vt,flameInner:Dt,fireLight:Gt,phase:F*2.1})}const O=5.4,k=2.9,st=x-M-O/2+.4,lt=new G(new ue(k,.28,O),c);lt.position.set(p,Ht.topY-.1,st),lt.castShadow=!0,lt.receiveShadow=!0,m.add(lt),Fc(p,Ht.topY-.1,st,k,.4,O,!1);for(const F of[-1,1]){const V=new G(new ue(.26,.34,O+.3),c);V.position.set(p+F*(k/2-.26),Ht.topY-.36,st+.1),V.castShadow=!0,m.add(V);const rt=new G(new ue(.24,3.8,.24),c);rt.position.set(p+F*(k/2-.26),Ht.topY-1.5,st+.9),rt.rotation.x=-.68,rt.castShadow=!0,m.add(rt)}const ht=[];for(const F of[-1,1]){const V=x-M-O+.7,rt=p+F*(k/2-.12),ut=new G(new Zt(.11,.14,2.75,7),c);ut.position.set(rt,Ht.topY+1.32,V),ut.castShadow=!0,m.add(ut);const dt=new G(new Xn(.18,0),u);dt.position.set(rt,Ht.topY+2.78,V),m.add(dt);const mt=new G(new Zt(.04,.04,.68,6),c);mt.rotation.x=Math.PI/2,mt.position.set(rt,Ht.topY+2.66,V-.3),mt.castShadow=!0,m.add(mt);const vt=new G(new ln(.45,2.15,1,5),h);vt.position.set(rt,Ht.topY+1.62,V-.36),vt.rotation.y=Math.PI/2,vt.castShadow=!0,m.add(vt),ht.push({mesh:vt,phase:F*1.35})}const Mt=p+3.8,wt=x+1.6,$=new G(new Zt(.55,.72,1.25,6),a);$.position.set(Mt,Ht.topY+.62,wt),$.castShadow=!0,$.receiveShadow=!0,m.add($),gn(Mt,wt,.68,Ht.topY,Ht.topY+1.28,!1);const H=new G(new Rn(.42,.045,6,20),d);H.position.set(Mt,Ht.topY+1.65,wt),m.add(H),t.add(m);const J=[{x:-16,z:-50,rot:.1,scale:1.15},{x:34,z:68,rot:-.55,scale:1},{x:-34,z:46,rot:.9,scale:.9},{x:48,z:-48,rot:-.2,scale:1}];J.forEach(F=>{const V=$t(F.x,F.z),rt=new Jt;rt.position.set(F.x,V,F.z),rt.rotation.y=F.rot;const ut=5.4*F.scale,dt=7.2*F.scale,mt=1.45*F.scale;for(const Be of[-1,1]){const Le=new G(new ue(mt*1.36,2.8,mt*1.36),a);Le.position.set(Be*(ut/2),-1,0),Le.castShadow=!0,Le.receiveShadow=!0,rt.add(Le)}const vt=new G(new ue(mt,dt,mt),r);vt.position.set(-ut/2,dt/2-.4,0),vt.castShadow=!0,vt.receiveShadow=!0,rt.add(vt);const Dt=new G(new ue(mt,dt,mt),r);Dt.position.set(ut/2,dt/2-.4,0),Dt.castShadow=!0,Dt.receiveShadow=!0,rt.add(Dt);const Gt=new G(new ue(ut+mt*1.25,1.35*F.scale,mt*1.15),r);Gt.position.set(0,dt+.1,0),Gt.castShadow=!0,Gt.receiveShadow=!0,rt.add(Gt),t.add(rt);const kt=Math.cos(F.rot),At=Math.sin(F.rot);gn(F.x-ut/2*kt,F.z+ut/2*At,mt*.65,V-2.4,V+dt+.8*F.scale,!0),gn(F.x+ut/2*kt,F.z-ut/2*At,mt*.65,V-2.4,V+dt+.8*F.scale,!0);const qt=ut+mt*1.15,Qt=mt*1.15,_e=Math.abs(kt)*qt+Math.abs(At)*Qt,ke=Math.abs(At)*qt+Math.abs(kt)*Qt;Fc(F.x,V+dt+.1,F.z,_e,1.35*F.scale,ke,!1)}),[[-26,-64,5.5],[-4,-62,4.2],[22,60,6.2],[44,62,4.8],[16,-24,5],[-24,6,4.5],[64,-10,5.8],[-52,-48,5.2]].forEach(([F,V,rt])=>{const ut=$t(F,V),dt=new G(new Zt(1.18,1.42,2.4,8),a);dt.position.set(F,ut-.8,V),dt.castShadow=!0,dt.receiveShadow=!0,t.add(dt);const mt=new G(new Zt(.85,1.05,rt,8),r);mt.position.set(F,ut+rt/2-.4,V),mt.castShadow=!0,mt.receiveShadow=!0,t.add(mt),gn(F,V,1.02,ut-2,ut+rt-.4,!0)});const at=qx(t,f,Ht,J);let ft=4242;const X=()=>(ft=ft*16807%2147483647,(ft-1)/2147483646),K=new P,ot=new Ae,St=qu(i),B=mo(307,2),Kt=[],Pt=[],Rt=new tt;for(let F=0;F<3200&&Kt.length<460;F++){const V=X()*Math.PI*2,rt=8+Math.sqrt(X())*106,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt,mt=$t(ut,dt),vt=mt<=.15&&mt>-3.6&&rt<96;if(mt<.15&&!vt)continue;const Dt=Rs(ut,dt),Gt=mt>=.15&&mt<2.3;if(Dt<.28&&!Gt&&!vt||(Ye(ut,dt,K),K.y<.76))continue;const kt=Dt>.62&&!Gt&&!vt,At=kt?.32+X()*.24:vt?.36+X()*.62:.45+X()*.65,qt=kt?At*(.48+X()*.22):vt?At*(.44+X()*.32):At*(.68+X()*.44),Qt=At*(.95+X()*.35),_e=At*(.85+X()*.4);ot.position.set(ut,mt+qt*.26,dt),ot.rotation.set((X()-.5)*.35,X()*Math.PI*2,(X()-.5)*.35),ot.scale.set(Qt,qt,_e),ot.updateMatrix(),Kt.push(ot.matrix.clone());const ke=vt?.68+X()*.28:.78+X()*.34;Rt.setRGB(ke*1.02,ke*.99,ke*.94),Pt.push(Rt.clone()),!kt&&!vt&&At>.36&&zc(ot.matrix,B,At>.55)}const Et=new Xe(B,St,Kt.length);Et.castShadow=!0,Et.receiveShadow=!0;for(let F=0;F<Kt.length;F++)Et.setMatrixAt(F,Kt[F]),Et.setColorAt(F,Pt[F]);Et.instanceMatrix.needsUpdate=!0,Et.instanceColor&&(Et.instanceColor.needsUpdate=!0),t.add(Et);const te=Px(),L=(()=>{const F=[],V=[],rt=[],ut=[];for(let vt=0;vt<4;vt++){const Dt=vt/4*Math.PI*2+.3,Gt=new ln(.95,1.15,1,3);Gt.translate(0,.55,0);const kt=Gt.attributes.position;for(let qt=0;qt<kt.count;qt++){const Qt=kt.getY(qt);kt.setZ(qt,Qt*Qt*.52)}Gt.rotateX(.32),Gt.rotateY(Dt),Gt.computeVertexNormals();const At=F.length/3;F.push(...Gt.attributes.position.array),V.push(...Gt.attributes.normal.array),rt.push(...Gt.attributes.uv.array);for(let qt=0;qt<Gt.index.array.length;qt++)ut.push(Gt.index.array[qt]+At)}const mt=new Ce;return mt.setAttribute("position",new ie(F,3)),mt.setAttribute("normal",new ie(V,3)),mt.setAttribute("uv",new ie(rt,2)),mt.setIndex(ut),mt})(),E=Ur(te,f),Z=[],nt=[],pt=new tt;for(let F=0;F<2400&&Z.length<520;F++){const V=X()*Math.PI*2,rt=10+Math.sqrt(X())*112,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt;if(Math.hypot(ut-p,dt-x)<8.5)continue;const mt=$t(ut,dt);if(mt<1.8||(Ye(ut,dt,K),K.y<.8))continue;const vt=Rs(ut,dt);if(vt>.55||vn(ut*.09+5.1,dt*.09-3.3)<.42&&vt<.12)continue;ot.position.set(ut,mt-.05,dt),ot.rotation.set(0,X()*Math.PI*2,0);const Dt=.65+X()*.78;ot.scale.set(Dt,Dt*(.75+X()*.4),Dt),ot.updateMatrix(),Z.push(ot.matrix.clone()),pt.setRGB(.82+X()*.3,.88+X()*.22,.76+X()*.2),nt.push(pt.clone())}const j=new Xe(L,E,Z.length);j.castShadow=!0,j.receiveShadow=!0,j.customDepthMaterial=new Lr({depthPacking:Cr,map:te,alphaTest:.45});for(let F=0;F<Z.length;F++)j.setMatrixAt(F,Z[F]),j.setColorAt(F,nt[F]);j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),t.add(j);const gt=[mo(501,2),mo(733,2),mo(919,2)];for(let F=0;F<84;F++){const V=X()*Math.PI*2,rt=14+X()*104,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt,mt=$t(ut,dt);if(mt<.4||Math.hypot(ut-p,dt-x)<10.5||Rs(ut,dt)>.42)continue;const vt=1.05+X()*2.15,Dt=vt*(1+X()*.42),Gt=vt*(.78+X()*.48),kt=vt*(.95+X()*.42),At=gt[F%gt.length],qt=new G(At,St);qt.position.set(ut,mt+Gt*.28,dt),qt.scale.set(Dt,Gt,kt),qt.rotation.set((X()-.5)*.35,X()*Math.PI*2,(X()-.5)*.35),qt.castShadow=!0,qt.receiveShadow=!0,qt.updateMatrix(),t.add(qt),zc(qt.matrix,At,!0)}const yt=[],bt=[],Yt=[];for(let F=0;F<2400&&yt.length<85;F++){const V=X()*Math.PI*2,rt=12+Math.sqrt(X())*112,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt,mt=$t(ut,dt);if(mt<2.2||(Ye(ut,dt,K),K.y<.22||K.y>.68))continue;const vt=Math.hypot(K.x,K.z)||1,Dt=K.x/vt,Gt=K.z/vt;Yt.push({x:ut,y:mt,z:dt,nx:Dt,nz:Gt});const kt=1.2+X()*2.1,At=.65+X()*1.4,qt=1+X()*1.8;ot.position.set(ut-Dt*.35,mt,dt-Gt*.35),ot.rotation.set((X()-.5)*.45,Math.atan2(Dt,Gt)+(X()-.5)*.7,(X()-.5)*.45),ot.scale.set(kt,At,qt),ot.updateMatrix(),yt.push(ot.matrix.clone());const Qt=.8+X()*.28;Rt.setRGB(Qt*1.04,Qt*1,Qt*.94),bt.push(Rt.clone())}if(yt.length>0){const F=new Xe(gt[1],St,yt.length);F.castShadow=!0,F.receiveShadow=!0;for(let V=0;V<yt.length;V++)F.setMatrixAt(V,yt[V]),F.setColorAt(V,bt[V]);F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),t.add(F)}const xt=Vu(),Lt=Ur(xt,f,!1,!0),Xt=new Lr({depthPacking:Cr,map:xt,alphaTest:.44}),Nt=(()=>{const F=[],V=[],rt=[],ut=[],dt=[[0,0,.04,1.35,1.35,0],[-.24,-.28,.08,1.05,1.05,.25],[.24,.22,.08,1,1,-.22]];for(let vt=0;vt<dt.length;vt++){const[Dt,Gt,kt,At,qt,Qt]=dt[vt],_e=new ln(At,qt,2,2),ke=_e.attributes.position;for(let Le=0;Le<ke.count;Le++){const ye=ke.getX(Le),dn=ke.getY(Le);ke.setZ(Le,Math.max(0,.14-(ye*ye+dn*dn)*.1))}_e.rotateZ(Qt),_e.translate(Dt,Gt,kt),_e.computeVertexNormals();const Be=F.length/3;F.push(..._e.attributes.position.array),V.push(..._e.attributes.normal.array),rt.push(..._e.attributes.uv.array);for(let Le=0;Le<_e.index.array.length;Le++)ut.push(_e.index.array[Le]+Be)}const mt=new Ce;return mt.setAttribute("position",new ie(F,3)),mt.setAttribute("normal",new ie(V,3)),mt.setAttribute("uv",new ie(rt,2)),mt.setIndex(ut),mt})(),ne=[],ee=[],ge=[],W=new P(0,0,1),Ot=new P(0,1,0),ct=new P,_t=new P,Ft=new P;for(let F=0;F<2600&&ne.length<72;F++){const V=X()*Math.PI*2,rt=12+Math.sqrt(X())*108,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt,mt=$t(ut,dt);if(mt<4.2||(Ye(ut,dt,K),K.y<.24||K.y>.65))continue;const vt=.72+X()*.55;if(Ft.set(ut+K.x*.3,mt+K.y*.3,dt+K.z*.3),ct.crossVectors(Ot,K),ct.lengthSq()<1e-4)continue;ct.normalize(),_t.crossVectors(K,ct).normalize();const Dt=.62*vt;let Gt=!1;const kt=[[Dt,0],[-Dt,0],[0,Dt],[0,-Dt]];for(let At=0;At<kt.length;At++){const qt=Ft.x+ct.x*kt[At][0]+_t.x*kt[At][1],Qt=Ft.y+ct.y*kt[At][0]+_t.y*kt[At][1],_e=Ft.z+ct.z*kt[At][0]+_t.z*kt[At][1];if(Qt<$t(qt,_e)+.08){Gt=!0;break}}Gt||(ot.position.copy(Ft),ot.quaternion.setFromUnitVectors(W,K),ot.rotateZ((X()-.5)*.6),ot.scale.set(vt,vt,vt),ot.updateMatrix(),ne.push(ot.matrix.clone()),pt.setRGB(.84+X()*.22,.94+X()*.16,.78+X()*.18),ee.push(pt.clone()),ge.push(K.x,Math.min(1,K.y+.25),K.z,.72+X()*.22))}if(ne.length>0){Nt.setAttribute("aCanopyInfo",new Tn(new Float32Array(ge),4));const F=new Xe(Nt,Lt,ne.length);F.castShadow=!0,F.receiveShadow=!0,F.customDepthMaterial=Xt;for(let V=0;V<ne.length;V++)F.setMatrixAt(V,ne[V]),F.setColorAt(V,ee[V]);F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),t.add(F)}const Vt=Xu(1.16),re=new Xn(.11,0),Ie=new he({color:"#ffe264",emissive:new tt("#ffbe2e"),emissiveIntensity:.35,roughness:.5}),Ne=[],ve=[],wn=[],un=[];let js=0;for(let F=0;F<2800&&js<115;F++){const V=X()*Math.PI*2,rt=10+Math.sqrt(X())*112,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt,mt=$t(ut,dt);if(mt<2.2||(Ye(ut,dt,K),K.y<.28||K.y>.72))continue;const vt=.62+X()*.68,Dt=ut+K.x*(.44*vt),Gt=mt+K.y*(.44*vt)+.08,kt=dt+K.z*(.44*vt);if(Gt<$t(Dt,kt)+.14)continue;js++;const At=2+(X()>.45?1:0);for(let qt=0;qt<At;qt++){const Qt=Dt+(qt===0?0:(X()-.5)*.55*vt),_e=Gt+(qt===0?0:(X()-.35)*.42*vt),ke=kt+(qt===0?0:(X()-.5)*.55*vt),Be=vt*(qt===0?1:.74+X()*.22);ot.position.set(Qt,Math.max(_e,$t(Qt,ke)+.12),ke),ot.rotation.set((X()-.5)*.6,X()*Math.PI*2,(X()-.5)*.6),ot.scale.set(Be*1.08,Be*.88,Be*1.08),ot.updateMatrix(),Ne.push(ot.matrix.clone()),pt.setRGB(.84+X()*.26,.92+X()*.18,.76+X()*.2),ve.push(pt.clone());const Le=Math.min(1,K.y+.38),ye=Math.hypot(K.x,Le,K.z)||1;wn.push(K.x/ye,Le/ye,K.z/ye,qt===0?.62+X()*.18:.78+X()*.2)}X()>.42&&(ot.position.set(Dt+K.x*(.36*vt),Gt+.26*vt,kt+K.z*(.36*vt)),ot.rotation.set(0,X()*Math.PI*2,0),ot.scale.setScalar(.75+X()*.55),ot.updateMatrix(),un.push(ot.matrix.clone()))}if(Ne.length>0){Vt.setAttribute("aCanopyInfo",new Tn(new Float32Array(wn),4));const F=new Xe(Vt,Lt,Ne.length);F.castShadow=!0,F.receiveShadow=!0,F.customDepthMaterial=Xt;for(let V=0;V<Ne.length;V++)F.setMatrixAt(V,Ne[V]),F.setColorAt(V,ve[V]);F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),t.add(F)}if(un.length>0){const F=new Xe(re,Ie,un.length);for(let V=0;V<un.length;V++)F.setMatrixAt(V,un[V]);F.instanceMatrix.needsUpdate=!0,t.add(F)}const Ks=new Ge(.18,.95,6);Ks.translate(0,.42,0);const ii=new he({color:"#6ce8ff",emissive:new tt("#28b8e0"),emissiveIntensity:.75,roughness:.16,metalness:.25}),qn=[],Zs=[];for(let F=0;F<Yt.length&&qn.length<108;F+=2){const V=Yt[F],rt=F%4===0;for(let ut=0;ut<3;ut++){ot.position.set(V.x+V.nx*.15+(X()-.5)*.35,V.y+(X()-.5)*.25,V.z+V.nz*.15+(X()-.5)*.35),ot.rotation.set(.55+(X()-.5)*.5,Math.atan2(V.nx,V.nz)+(ut-1)*.55,(ut-1)*.35);const dt=.55+X()*.75;ot.scale.set(dt,dt*(.85+X()*.55),dt),ot.updateMatrix(),qn.push(ot.matrix.clone()),Rt.set(rt?"#ffb845":"#6cecff"),Zs.push(Rt.clone())}}if(qn.length>0){const F=new Xe(Ks,ii,qn.length);F.castShadow=!0;for(let V=0;V<qn.length;V++)F.setMatrixAt(V,qn[V]),F.setColorAt(V,Zs[V]);F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),t.add(F)}const $s=new Ge(.14,.14,7);$s.translate(0,.18,0);const ss=new he({color:"#d94838",roughness:.62}),Js=new Zt(.038,.048,.16,6);Js.translate(0,.08,0);const os=new he({color:"#f2e8d5",roughness:.82}),Dn=[],Qs=[];for(let F=0;F<900&&Dn.length<90;F++){const V=X()*Math.PI*2,rt=12+Math.sqrt(X())*100,ut=Math.cos(V)*rt,dt=Math.sin(V)*rt;if(!($t(ut,dt)<1.8)&&(Ye(ut,dt,K),!(K.y<.82)))for(let vt=0;vt<2&&Dn.length<90;vt++){const Dt=ut+(X()-.5)*.45,Gt=dt+(X()-.5)*.45;ot.position.set(Dt,$t(Dt,Gt)-.01,Gt),ot.rotation.set((X()-.5)*.25,X()*Math.PI*2,(X()-.5)*.25),ot.scale.setScalar(.65+X()*.85),ot.updateMatrix(),Dn.push(ot.matrix.clone()),Rt.set(X()>.45?"#d94c38":"#e0a248"),Qs.push(Rt.clone())}}if(Dn.length>0){const F=new Xe($s,ss,Dn.length),V=new Xe(Js,os,Dn.length);for(let rt=0;rt<Dn.length;rt++)F.setMatrixAt(rt,Dn[rt]),F.setColorAt(rt,Qs[rt]),V.setMatrixAt(rt,Dn[rt]);F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),V.instanceMatrix.needsUpdate=!0,t.add(F,V)}const Uo=[],jr=new ze({uniforms:{uTime:f.uTime,uSunColor:f.uSunColor},transparent:!0,blending:Is,depthWrite:!1,side:we,vertexShader:`
      varying vec2 vUv;
      varying vec3 vViewN;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewN = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunColor;
      varying vec2 vUv;
      varying vec3 vViewN;
      varying vec3 vViewDir;

      void main() {
        // Silky Fresnel feather so edges vanish softly with zero plastic tube look
        float facing = abs(dot(normalize(vViewN + vec3(1e-5)), normalize(vViewDir + vec3(1e-5))));
        float softEdge = facing > 0.001 ? pow(clamp(facing, 1e-4, 1.0), 1.4) : 0.0;
        float vFade = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));

        // 3 intertwining helical rising wind ribbons scrolling smoothly upward!
        float angle = vUv.x * 6.2831853;
        float h1 = sin(angle * 3.0 - vUv.y * 16.0 + uTime * 3.2);
        float h2 = sin(angle * 2.0 - vUv.y * 11.0 + uTime * 2.4 + 2.1);
        float wisp = smoothstep(0.58, 0.96, h1) * 0.65 + smoothstep(0.68, 0.98, h2) * 0.45;
        float shimmer = 0.72 + 0.28 * sin(vUv.y * 22.0 - uTime * 5.0 + angle * 2.0);

        float alpha = softEdge * vFade * wisp * shimmer * 0.42;
        if (alpha < 0.004) discard;
        vec3 col = mix(vec3(0.76, 0.98, 0.95), uSunColor * 1.15, 0.28);
        gl_FragColor = vec4(col, alpha);
      }
    `}),Kr=new ln(.24,.12),Zr=new he({color:"#9ce668",emissive:new tt("#4ca848"),emissiveIntensity:.25,side:we,roughness:.65});Bc.forEach(F=>{const V=Math.max(Se+.3,$t(F.x,F.z));F.baseY=V;const rt=new Jt;rt.position.set(F.x,V,F.z);const ut=new Zt(F.radius*.92,F.radius*.44,F.height,28,1,!0);ut.translate(0,F.height*.5,0);const dt=new G(ut,jr);dt.renderOrder=2,rt.add(dt);const mt=[],vt=new Xe(Kr,Zr,22);for(let Dt=0;Dt<22;Dt++)mt.push({offset:Dt/22,speed:.18+Dt%4*.045,ang:Dt/22*Math.PI*2*3,radScale:.35+Dt%5*.14,spin:2.5+Dt%3*1.4});rt.add(vt),t.add(rt),Uo.push({u:F,veil:dt,leafInst:vt,leaves:mt})});const $r=new Zt(.95,3.65,24,14,1,!0),Jr=new ze({uniforms:{uTime:f.uTime,uSunColor:f.uSunColor,uLightScale:f.uLightScale},transparent:!0,blending:Is,depthWrite:!1,side:we,vertexShader:`
      varying vec2 vUv;
      varying vec3 vViewN;
      varying vec3 vViewDir;
      varying float vDist;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewN = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunColor;
      uniform float uLightScale;
      varying vec2 vUv;
      varying vec3 vViewN;
      varying vec3 vViewDir;
      varying float vDist;

      void main() {
        // Silky Fresnel feathering (NaN-safe pow guard for Windows ANGLE/D3D11!)
        float facing = abs(dot(normalize(vViewN + vec3(1e-5)), normalize(vViewDir + vec3(1e-5))));
        float edgeSoft = facing > 0.001 ? pow(clamp(facing, 1e-4, 1.0), 1.85) : 0.0;
        // Smooth vertical attenuation at canopy top & sunlit ground landing
        float vFade = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.68, 1.0, vUv.y));
        // Animated dappled leaf-gap light streaks drifting subtly in the forest breeze
        float streak1 = 0.62 + 0.38 * sin(vUv.x * 25.13 + sin(vUv.y * 4.5 - uTime * 0.42) * 1.4);
        float streak2 = 0.72 + 0.28 * cos(vUv.x * 43.98 - uTime * 0.35 + vUv.y * 6.0);
        float nearFade = smoothstep(4.5, 16.0, vDist);
        float farFade = 1.0 - smoothstep(115.0, 210.0, vDist);

        float alpha = edgeSoft * vFade * streak1 * streak2 * nearFade * farFade * 0.16 * uLightScale;
        if (alpha < 0.002) discard;
        vec3 beamCol = mix(uSunColor, vec3(1.0, 0.94, 0.76), 0.35);
        gl_FragColor = vec4(beamCol, alpha);
      }
    `}),I=[],Y=new P(0,1,0),et=new P,it=new cn,q=[];for(let F=0;F<at.treeForks.length&&q.length<24;F++){const V=at.treeForks[F];q.some(rt=>rt.distanceTo(V.pos)<13.5)||q.push(V.pos.clone().add(new P(0,3.2*V.scale,0)))}J.forEach(F=>{q.push(new P(F.x,$t(F.x,F.z)+7.5*F.scale,F.z))}),q.forEach((F,V)=>{const rt=new G($r,Jr),ut=.85+V%4*.18;rt.scale.set(ut,1+V%3*.18,ut),rt.renderOrder=3,t.add(rt),I.push({mesh:rt,anchor:F})});const Tt=Kx(o),zt=i_(o,at.treeForks,St);return o.add(t),{group:t,foliageUniforms:f,wildlife:zt,update(F,V,rt=null,ut=null){f.uTime.value=V,Tt.update(F,V),zt.update(F,V,rt,ut),et.copy(f.uSunDir.value).normalize(),it.setFromUnitVectors(Y,et);const dt=f.uLightScale.value>.24&&et.y>.08;for(let mt=0;mt<I.length;mt++){const vt=I[mt];vt.mesh.visible=dt,dt&&(vt.mesh.quaternion.copy(it),vt.mesh.position.copy(vt.anchor).addScaledVector(et,-7.2))}ht.forEach(mt=>{mt.mesh.rotation.x=.22+Math.sin(V*4.8+mt.phase)*.14,mt.mesh.rotation.z=Math.sin(V*3.4+mt.phase)*.18}),_.forEach(mt=>{const vt=Math.sin(V*13.5+mt.phase),Dt=Math.cos(V*19.2+mt.phase*1.7);mt.flameOuter.scale.set(.92+vt*.1,.9+Dt*.18,.92-vt*.08),mt.flameOuter.rotation.z=vt*.12,mt.flameInner.scale.set(.9+Dt*.1,.88+vt*.16,.9),mt.fireLight.intensity=2.2+vt*.35+Dt*.2}),H.rotation.y=V*1.4,H.rotation.x=Math.sin(V*1.8)*.28,H.position.y=Ht.topY+1.68+Math.sin(V*2.4)*.08,Uo.forEach(({u:mt,leafInst:vt,leaves:Dt})=>{for(let Gt=0;Gt<Dt.length;Gt++){const kt=Dt[Gt],At=(V*kt.speed+kt.offset)%1,qt=kt.ang+V*2.1,Qt=mt.radius*(.32+At*.52)*kt.radScale;ot.position.set(Math.cos(qt)*Qt,At*mt.height,Math.sin(qt)*Qt),ot.rotation.set(V*kt.spin,qt,V*kt.spin*.7);const _e=Math.sin(At*Math.PI)*1.15;ot.scale.setScalar(Math.max(.01,_e)),ot.updateMatrix(),vt.setMatrixAt(Gt,ot.matrix)}vt.instanceMatrix.needsUpdate=!0})}}}function c_(o){let t=o;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function l_(){const e=[],n=[],i=[];for(let r=0;r<=14;r++){const a=r/14,c=Math.sin(Math.pow(a,.72)*Math.PI)*.42+.04,l=c*.65*Math.sin(a*Math.PI),h=Math.sin(a*20)*l,u=Math.sin(a*20+2.35)*l;e.push(-c,a,h),e.push(0,a,Math.sin(a*6.5)*.04),e.push(c,a,u),n.push(0,a,.5,a,1,a)}for(let r=0;r<14;r++){const a=r*3,c=(r+1)*3;i.push(a,a+1,c,a+1,c+1,c),i.push(a+1,a+2,c+1,a+2,c+2,c+1)}const s=new Ce;return s.setAttribute("position",new ie(e,3)),s.setAttribute("uv",new ie(n,2)),s.setIndex(i),s.computeVertexNormals(),s}function h_(){const o=[0,0,.34,0,.075,.06,0,-.065,.06,-.042,.005,.06,.042,.005,.06,0,0,-.22,0,.095,-.38,0,-.085,-.38],t=[0,1,3,0,4,1,0,3,2,0,2,4,1,5,3,4,5,1,3,5,2,2,5,4,5,6,7,5,7,6],e=new Ce;return e.setAttribute("position",new ie(o,3)),e.setIndex(t),e.computeVertexNormals(),e}function u_(o){const t=new Jt,e=c_(1717),n=l_(),i=new Uu;i.setAttribute("position",n.attributes.position),i.setAttribute("normal",n.attributes.normal),i.setAttribute("uv",n.attributes.uv),i.setIndex(n.index);const s=720,r=[],a=[];let c=0;for(;r.length<s&&c<s*14;){c++;let y,R;if(r.length<280){const S=e()*Math.PI*2,C=10+Math.sqrt(e())*34;y=-74+Math.cos(S)*C,R=-24+Math.sin(S)*C}else{const S=e()*Math.PI*2,C=98+e()*54;y=Math.cos(S)*C,R=Math.sin(S)*C}const w=$t(y,R);if(w>Se-.85||w<Se-7.8)continue;const A=Se-w,T=Math.min(A-.28,1.3+e()*(A*.78));if(T<.7)continue;const b=2+(e()>.5?1:0);for(let S=0;S<b&&r.length<s;S++)r.push(y+(e()-.5)*.9,w-.08,R+(e()-.5)*.9),a.push(T*(.78+e()*.3),.85+e()*.65,e()*Math.PI*2,e()*Math.PI*2)}const l=r.length/3;i.instanceCount=l,i.setAttribute("aAnchor",new Tn(new Float32Array(r),3)),i.setAttribute("aMeta",new Tn(new Float32Array(a),4));const h={uTime:{value:0},uPlayerPos:{value:new P(0,40,24)},uSunDir:{value:new P(.62,.62,-.48).normalize()},uSunColor:{value:new tt("#fff2cf")},uFogColor:{value:new tt("#bce4f7")},uFogNear:{value:100},uFogFar:{value:300}},u=new ze({side:we,uniforms:h,vertexShader:`
      attribute vec3 aAnchor;
      attribute vec4 aMeta; // x=height, y=widthScale, z=yaw, w=phase

      uniform float uTime;
      uniform vec3 uPlayerPos;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vFogDepth;

      void main() {
        vUv = uv;
        float h = aMeta.x;
        float w = aMeta.y;
        float yaw = aMeta.z;
        float phase = aMeta.w;

        // Scale frond height & buckled margin width
        vec3 p = vec3(position.x * w, position.y * h, position.z * w);

        // Rotate around holdfast anchor
        float cy = cos(yaw), sy = sin(yaw);
        vec3 rotP = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);
        vec3 rotN = vec3(normal.x * cy - normal.z * sy, normal.y, normal.x * sy + normal.z * cy);

        vec3 wp = aAnchor + rotP;

        // Travelling underwater current thin-shell sway (lagging from holdfast root -> streaming buoyant tips!)
        float v = uv.y;
        float curr1 = sin(uTime * 1.45 - v * 3.6 + phase + aAnchor.x * 0.12);
        float curr2 = cos(uTime * 1.15 - v * 2.8 + phase * 1.4 + aAnchor.z * 0.12);
        float marginFlutter = sin(uTime * 3.4 + v * 12.0 + phase) * abs(uv.x - 0.5) * 0.18;

        float bend = v * v;
        wp.x += (curr1 * 0.72 + marginFlutter) * bend * (0.4 + h * 0.16);
        wp.z += (curr2 * 0.65 + marginFlutter * 0.7) * bend * (0.4 + h * 0.16);
        wp.y -= abs(curr1) * 0.12 * bend;

        // Interactive current stir when player swims or glides low over the kelp!
        vec2 toP = wp.xz - uPlayerPos.xz;
        float dP = length(toP);
        if (dP < 4.5 && abs(wp.y - uPlayerPos.y) < 5.0) {
          float stir = (1.0 - dP / 4.5) * v;
          vec2 dir = dP > 0.001 ? toP / dP : vec2(1.0, 0.0);
          wp.xz += dir * stir * 1.35;
        }

        vWorldPos = wp;
        vWorldNorm = normalize(rotN);

        vec4 mv = viewMatrix * vec4(wp, 1.0);
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vFogDepth;

      void main() {
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Thin-lamina Beer-Lambert pigment model (17-kelp signature!):
        // Older/central midrib tissue = higher optical depth (deep kelp olive-emerald)
        // Young tips & thin ruffled margins = lower optical depth (vibrant glowing lemon-chartreuse!)
        float centerThick = 1.0 - abs(vUv.x - 0.5) * 1.65;
        float tissueDepth = (1.0 - vUv.y * 0.68) * (0.65 + centerThick * 0.55);

        vec3 pigmentAbsorption = vec3(1.85, 0.52, 2.25); // absorbs red & blue strongly -> lush yellow-green transmission
        vec3 transmitted = exp(-tissueDepth * pigmentAbsorption);

        vec3 deepOlive = vec3(0.08, 0.30, 0.17);
        vec3 youngLemon = vec3(0.58, 0.86, 0.22);
        vec3 col = mix(deepOlive, youngLemon, clamp(vUv.y * 0.78 + (1.0 - centerThick) * 0.26, 0.0, 1.0));

        float ndl = dot(N, L) * 0.5 + 0.5;
        col *= mix(vec3(0.45, 0.62, 0.64), uSunColor * 1.12, ndl);

        // Translucent sunlit thin-lamina glow shining right through the ruffled kelp blades!
        float backScatter = pow(clamp(dot(-V, L), 0.0, 1.0), 2.2) * 0.65 + 0.22;
        col += transmitted * uSunColor * backScatter * 0.42;

        // Subtle underwater blue-teal depth attenuation
        float subDepth = max(0.0, -vWorldPos.y);
        col = mix(col, vec3(0.06, 0.28, 0.36), clamp(subDepth * 0.075, 0.0, 0.45));

        float fog = smoothstep(uFogNear, uFogFar, vFogDepth);
        col = mix(col, uFogColor, fog);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),d=new G(i,u);d.frustumCulled=!1,t.add(d);const f=240,m=h_(),v=new he({color:"#b8d8eb",roughness:.22,metalness:.78});v.onBeforeCompile=y=>{y.uniforms.uTime=h.uTime,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float tailMask = clamp((0.12 - transformed.z) * 2.2, 0.0, 1.0);
        vec3 fOrigin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        transformed.x += sin(uTime * 16.0 - transformed.z * 14.0 + fOrigin.x * 1.7) * 0.065 * tailMask;`)};const g=new Xe(m,v,f);g.frustumCulled=!1;const p=[{cx:-60,cz:-20,r:9.5,y:-1.1,dir:1},{cx:-86,cz:-34,r:8.5,y:-1.25,dir:-1},{cx:-72,cz:-10,r:7,y:-.95,dir:1},{cx:14,cz:-124,r:14,y:-1.5,dir:1},{cx:-118,cz:22,r:13,y:-1.4,dir:-1}],x=[];for(let y=0;y<f;y++){const R=p[y%p.length];x.push({shoal:R,angle:e()*Math.PI*2,radOffset:(e()-.5)*4.2,yOffset:(e()-.5)*.65,speed:(.28+e()*.16)*R.dir,bobPhase:e()*Math.PI*2,scale:.72+e()*.48})}t.add(g),o.add(t);const M=new Ae;return{group:t,kelpMesh:d,fishMesh:g,uniforms:h,update(y,R,w){h.uTime.value=R,h.uPlayerPos.value.copy(w);for(let A=0;A<f;A++){const T=x[A];T.angle+=T.speed*y;const b=Math.max(3,T.shoal.r+T.radOffset+Math.sin(R*.9+T.bobPhase)*1.1),S=T.shoal.cx+Math.cos(T.angle)*b,C=T.shoal.cz+Math.sin(T.angle)*b,U=Math.min(Se-.42,T.shoal.y+T.yOffset+Math.sin(R*1.8+T.bobPhase)*.18),N=-Math.sin(T.angle)*Math.sign(T.speed),z=Math.cos(T.angle)*Math.sign(T.speed);M.position.set(S,U,C),M.rotation.set(0,Math.atan2(N,z),0),M.scale.setScalar(T.scale),M.updateMatrix(),g.setMatrixAt(A,M.matrix)}g.instanceMatrix.needsUpdate=!0}}}function Oh(o,t){if(t===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(t===Rc||t===uu){let e=o.getIndex();if(e===null){const r=[],a=o.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);o.setIndex(r),e=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=e.count-2,i=[];if(t===Rc)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),o}class d_ extends Ys{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new v_(e)}),this.register(function(e){return new x_(e)}),this.register(function(e){return new E_(e)}),this.register(function(e){return new C_(e)}),this.register(function(e){return new R_(e)}),this.register(function(e){return new y_(e)}),this.register(function(e){return new M_(e)}),this.register(function(e){return new w_(e)}),this.register(function(e){return new S_(e)}),this.register(function(e){return new g_(e)}),this.register(function(e){return new b_(e)}),this.register(function(e){return new __(e)}),this.register(function(e){return new A_(e)}),this.register(function(e){return new T_(e)}),this.register(function(e){return new p_(e)}),this.register(function(e){return new P_(e)}),this.register(function(e){return new I_(e)})}load(t,e,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Mo.extractUrlBase(t);r=Mo.resolveURL(l,this.path)}else r=Mo.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Nu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,r,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const r={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Ku){try{r[pe.KHR_BINARY_GLTF]=new D_(t)}catch(u){i&&i(u);return}s=JSON.parse(r[pe.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new X_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case pe.KHR_MATERIALS_UNLIT:r[u]=new m_;break;case pe.KHR_DRACO_MESH_COMPRESSION:r[u]=new L_(s,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:r[u]=new N_;break;case pe.KHR_MESH_QUANTIZATION:r[u]=new U_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function f_(){let o={};return{get:function(t){return o[t]},add:function(t,e){o[t]=e},remove:function(t){delete o[t]},removeAll:function(){o={}}}}const pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class p_{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new tt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Mn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new pl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fl(h),l.distance=u;break;case"spot":l=new Tp(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class m_{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(t,e,n){const i=[];t.color=new tt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],Mn),t.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Te))}return Promise.all(i)}}class g_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class v_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new It(a,a)}return Promise.all(s)}}class x_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class __{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class y_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new tt(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Mn)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",r.sheenColorTexture,Te)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class M_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class w_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return e.attenuationColor=new tt().setRGB(a[0],a[1],a[2],Mn),Promise.all(s)}}class S_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class b_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return e.specularColor=new tt().setRGB(a[0],a[1],a[2],Mn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",r.specularColorTexture,Te)),Promise.all(s)}}class T_{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(s)}}class A_{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class E_{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,r)}}class C_{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const r=s.extensions[e],a=i.images[r.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class R_{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const r=s.extensions[e],a=i.images[r.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class P_{constructor(t){this.name=pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class I_{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],c={};for(const l in r)a.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const m of u){const v=new oe,g=new P,p=new cn,x=new P(1,1,1),M=new Xe(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,v.compose(g,p,x));for(const y in c)if(y==="_COLOR_0"){const R=c[y];M.instanceColor=new Tn(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);Ae.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Ku="glTF",lo=12,kh={JSON:1313821514,BIN:5130562};class D_{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ku)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-lo,s=new DataView(t,lo);let r=0;for(;r<i;){const a=s.getUint32(r,!0);r+=4;const c=s.getUint32(r,!0);if(r+=4,c===kh.JSON){const l=new Uint8Array(t,lo+r,a);this.content=n.decode(l)}else if(c===kh.BIN){const l=lo+r;this.body=t.slice(l,l+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class L_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,a={},c={},l={};for(const h in r){const u=Oc[h]||h.toLowerCase();a[u]=r[h]}for(const h in t.attributes){const u=Oc[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ps[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const v=f.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(f)},a,l,Mn,d)})})}}class N_{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class U_{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}}class Zu extends Lo{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let r=0;r!==i;r++)e[r]=n[s+r];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,m=t*l,v=m-l,g=-2*f+3*d,p=f-d,x=1-g,M=p-d+u;for(let y=0;y!==a;y++){const R=r[v+y+a],w=r[v+y+c]*h,A=r[m+y+a],T=r[m+y]*h;s[y]=x*R+M*w+g*A+p*T}return s}}const F_=new cn;class z_ extends Zu{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return F_.fromArray(s).normalize().toArray(s),s}}const Un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vh={9728:nn,9729:He,9984:eu,9985:vr,9986:uo,9987:Jn},Gh={33071:$n,33648:Ar,10497:Fe},Oa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B_={CUBICSPLINE:void 0,LINEAR:Co,STEP:Eo},ka={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O_(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new he({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),o.DefaultMaterial}function Zi(o,t,e){for(const n in e.extensions)o[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ui(o,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(o.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function k_(o,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const r=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):o.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):o.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):o.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=u),s&&(o.morphAttributes.color=d),o.morphTargetsRelative=!0,o})}function V_(o,t){if(o.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)o.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(o.morphTargetInfluences.length===e.length){o.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)o.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(o){let t;const e=o.extensions&&o.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Va(e.attributes):t=o.indices+":"+Va(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)t+=":"+Va(o.targets[n]);return t}function Va(o){let t="";const e=Object.keys(o).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+o[e[n]]+";";return t}function kc(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function H_(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const W_=new oe;class X_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new f_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new wp(this.options.manager):this.textureLoader=new Cp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Zi(s,a,i),ui(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const r=e[i].joints;for(let a=0,c=r.length;a<c;a++)t[r[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const r=t[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(r,a)=>{const c=this.associations.get(r);c!=null&&this.associations.set(a,c);for(const[l,h]of r.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,r){return n.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(Mo.resolveURL(e.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const r=Oa[i.type],a=Ps[i.componentType],c=i.normalized===!0,l=new a(i.count*r);return Promise.resolve(new Pe(l,r,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],c=Oa[i.type],l=Ps[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(f&&f!==u){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=e.cache.get(x);M||(v=new l(a,p*f,i.count*f/h),M=new kf(v,f/h),e.cache.add(x,M)),g=new ol(M,c,d%f/h,m)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),g=new Pe(v,c,m);if(i.sparse!==void 0){const p=Oa.SCALAR,x=Ps[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,R=new x(r[1],M,i.sparse.count*p),w=new l(r[2],y,i.sparse.count*c);a!==null&&(g=new Pe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=R.length;A<T;A++){const b=R[A];if(g.setX(b,w[A*c]),c>=2&&g.setY(b,w[A*c+1]),c>=3&&g.setZ(b,w[A*c+2]),c>=4&&g.setW(b,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,r=e.images[s];let a=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,r=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[r.sampler]||{};return h.magFilter=Vh[d.magFilter]||He,h.minFilter=Vh[d.minFilter]||Jn,h.wrapS=Gh[d.wrapS]||Fe,h.wrapT=Gh[d.wrapT]||Fe,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==He,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const r=i.images[t],a=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:r.mimeType});return c=a.createObjectURL(d),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(v){const g=new je(v);g.needsUpdate=!0,d(g)}),e.load(Mo.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ui(u,r),u.userData.mimeType=r.mimeType||H_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[pe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(r);r=s.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Tu,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new bu,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return he}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let r;const a={},c=s.extensions||{},l=[];if(c[pe.KHR_MATERIALS_UNLIT]){const u=i[pe.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new tt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Mn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Te)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=we);const h=s.alphaMode||ka.OPAQUE;if(h===ka.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ka.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==tn&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new It(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==tn&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==tn){const u=s.emissiveFactor;a.emissive=new tt().setRGB(u[0],u[1],u[2],Mn)}return s.emissiveTexture!==void 0&&r!==tn&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Te)),Promise.all(l).then(function(){const u=new r(a);return s.name&&(u.name=s.name),ui(u,s),e.associations.set(u,{materials:t}),s.extensions&&Zi(i,u,s),u})}createUniqueName(t){const e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Hh(c,a,e)})}const r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=G_(l),u=i[h];if(u)r.push(u.promise);else{let d;l.extensions&&l.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Hh(new Ce,l,e),i[h]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],r=s.primitives,a=[];for(let c=0,l=r.length;c<l;c++){const h=r[c].material===void 0?O_(this.cache):this.getDependency("material",r[c].material);a.push(h)}return a.push(e.loadGeometries(r)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const v=h[f],g=r[f];let p;const x=l[f];if(g.mode===Un.TRIANGLES||g.mode===Un.TRIANGLE_STRIP||g.mode===Un.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Gf(v,x):new G(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Un.TRIANGLE_STRIP?p.geometry=Oh(p.geometry,uu):g.mode===Un.TRIANGLE_FAN&&(p.geometry=Oh(p.geometry,Rc));else if(g.mode===Un.LINES)p=new qf(v,x);else if(g.mode===Un.LINE_STRIP)p=new cl(v,x);else if(g.mode===Un.LINE_LOOP)p=new jf(v,x);else if(g.mode===Un.POINTS)p=new Kf(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&V_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),ui(p,s),g.extensions&&Zi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&Zi(i,u[0],s),u[0];const d=new Jt;s.extensions&&Zi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new _n(Ct.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Xr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ui(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,a=[],c=[];for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u){a.push(u);const d=new oe;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new rl(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,r=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],v=f.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(v))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let x=0,M=d.length;x<M;x++){const y=d[x],R=f[x],w=m[x],A=v[x],T=g[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,R,w,A,T);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new Dc(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),r=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)r.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,W_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],r=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Su:l.length>1?h=new Jt:l.length===1?h=l[0]:h=new Ae,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=r),ui(h,s),s.extensions&&Zi(n,h,s),s.matrix!==void 0){const u=new oe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Jt;n.name&&(s.name=i.createUniqueName(n.name)),ui(s,n),n.extensions&&Zi(e,s,n);const r=n.nodes||[],a=[];for(let c=0,l=r.length;c<l;c++)a.push(i.getDependency("node",r[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Wn||d instanceof je)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const r=[],a=t.name?t.name:t.uuid,c=[];Li[s.path]===Li.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Li[s.path]){case Li.weights:l=Os;break;case Li.rotation:l=ks;break;case Li.position:case Li.scale:l=Vs;break;default:switch(n.itemSize){case 1:l=Os;break;case 2:case 3:default:l=Vs;break}break}const h=i.interpolation!==void 0?B_[i.interpolation]:Co,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const m=new l(c[d]+"."+Li[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=kc(e.constructor),i=new Float32Array(e.length);for(let s=0,r=e.length;s<r;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ks?z_:Zu;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Y_(o,t,e){const n=t.attributes,i=new Ti;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){const h=kc(Ps[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new P,c=new P;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const v=kc(Ps[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}o.boundingBox=i;const r=new Qn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=r}function Hh(o,t,e){const n=t.attributes,i=[];function s(r,a){return e.getDependency("accessor",r).then(function(c){o.setAttribute(a,c)})}for(const r in n){const a=Oc[r]||r.toLowerCase();a in o.attributes||i.push(s(n[r],a))}if(t.indices!==void 0&&!o.index){const r=e.getDependency("accessor",t.indices).then(function(a){o.setIndex(a)});i.push(r)}return me.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${me.workingColorSpace}" not supported.`),ui(o,t),Y_(o,t,e),Promise.all(i).then(function(){return t.targets!==void 0?k_(o,t.targets,e):o})}const ho=.48,pr=1.8;function Cn(o,t=.68,e=.04,n={}){return new he({color:o,roughness:t,metalness:e,...n})}class q_{constructor(t,e,n,i){this.scene=t,this.camera=e,this.audio=i,this.position=new P(Ht.x,Ht.topY,Ht.z+1.8),this.velocity=new P,this.facingYaw=Math.PI,this.state="ground",this.inUpdraft=!1,this.coyoteTimer=0,this.airTime=0,this.jumpCooldown=0,this.climbCooldown=0,this.footstepTimer=0,this.climbNormal=new P(0,0,1),this.climbSource="terrain",this.climbWallTopY=1/0,this.climbAnimPhase=0,this.baseMaxStamina=100,this.maxStamina=100,this.stamina=100,this.staminaDelay=0,this.exhausted=!1,this.camYaw=0,this.camPitch=.2,this.camDist=6.2,this.camTarget=new P,this.currentCamPos=new P(0,Ht.topY+2.8,Ht.z+8),this.currentFov=56,this.gliderOpen=0,this.walkPhase=0,this.swimPhase=0,this.swimStrokeTimer=0,this.submerged=!1,this.flightBoost=0,this.flightSpeedFactor=0,this.wetness=0,this.onWaterSplash=null,this.onWaterBubble=null,this.bankAngle=0,this.lightUniforms={uSunDir:{value:new P(-.76,.5,-.42).normalize()},uSunColor:{value:new tt("#fff9ed")},uRimColor:{value:new tt("#ffe8c4")},uLightScale:{value:1},uWetness:{value:0}},this.mesh=this._buildCharacterMesh(),this.scene.add(this.mesh),this._wingTrails=this._buildWingTrails(),this._wingTrailAlpha=0,this.atlasRig=null,this._loadAtlasModel(),this._tmpVec=new P,this._tmpNorm=new P,this._camDir=new P,this._camRight=new P,this._moveDir=new P}_buildCharacterMesh(){const t=new Jt,e=Cn("#228cad",.72,.04),n=Cn("#175f78",.75,.04),i=Cn("#efe4cb",.78,.02),s=Cn("#6e4427",.48,.08),r=Cn("#3a2416",.44,.1),a=Cn("#f5c89e",.56,.02),c=Cn("#e2ac42",.42,.08),l=Cn("#be8526",.46,.06),h=Cn("#ecc04c",.26,.85),u=Cn("#d2dce6",.28,.88),d=Cn("#1f4d96",.42,.25),f=Cn("#1c647c",.74,.04,{side:we}),m=new tn({color:"#4cf2ff"}),v=new he({color:"#1b5f9e",roughness:.15,metalness:.1}),g=new tn({color:"#111a26"}),p=new he({color:"#ffffff",roughness:.2});this.bodyRig=new Jt,t.add(this.bodyRig);const x=[new It(.32,.46),new It(.28,.62),new It(.21,.78),new It(.255,1.04),new It(.275,1.24),new It(.16,1.34)],M=new G(new kr(x,18),e);M.scale.set(1.06,1,.84),M.castShadow=!0,M.receiveShadow=!0,this.bodyRig.add(M);const y=new G(new Rn(.325,.017,8,24),h);y.rotation.x=Math.PI/2,y.scale.set(1.06,.84,1),y.position.y=.47,this.bodyRig.add(y);const R=new G(new Rn(.155,.04,8,18),i);R.rotation.x=Math.PI/2+.14,R.position.set(0,1.33,.02),R.castShadow=!0,this.bodyRig.add(R);const w=new G(new Rn(.18,.016,8,18),h);w.rotation.x=Math.PI/2+.14,w.position.set(0,1.31,.02),this.bodyRig.add(w);for(const j of[-1,1]){const gt=new G(new se(.125,12,10),n);gt.scale.set(1.05,.88,1),gt.position.set(j*.27,1.25,0),gt.castShadow=!0,gt.receiveShadow=!0,this.bodyRig.add(gt)}const A=new G(new Zt(.228,.242,.11,16),s);A.scale.set(1.06,1,.86),A.position.y=.78,A.castShadow=!0,A.receiveShadow=!0,this.bodyRig.add(A);const T=new G(new ue(.105,.09,.055),h);T.position.set(0,.78,.215),T.castShadow=!0,this.bodyRig.add(T);const b=new G(new Rn(.275,.026,8,22),s);b.position.set(0,1.05,0),b.rotation.set(.36,.42,.72),b.scale.set(.92,1.18,.82),b.castShadow=!0,this.bodyRig.add(b);const S=new Jt;S.position.set(-.27,.72,.03),S.rotation.set(.1,.15,.22);const C=new G(new ue(.055,.22,.14),r);C.castShadow=!0;const U=new G(new ue(.06,.18,.11),h),N=new G(new ue(.064,.095,.072),m);S.add(C,U,N),this.bodyRig.add(S);const z=new G(new ue(.12,.14,.14),s);z.position.set(.26,.74,.04),z.castShadow=!0,this.bodyRig.add(z);const D=new Jt;D.position.y=1.54,this.headGroup=D;const _=new G(new Zt(.072,.086,.16,12),a);_.position.y=-.17,_.castShadow=!0,D.add(_);const O=new G(new se(.205,18,16),a);O.scale.set(.94,1.05,.96),O.castShadow=!0,O.receiveShadow=!0,D.add(O);const k=new G(new Ge(.024,.06,6),a);k.position.set(0,-.02,.195),k.rotation.x=Math.PI/2-.25,D.add(k);for(const j of[-1,1]){const gt=new G(new se(.036,10,10),p);gt.scale.set(1.12,1.22,.45),gt.position.set(j*.074,.018,.18),D.add(gt);const yt=new G(new se(.025,10,10),v);yt.scale.set(1,1.18,.48),yt.position.set(j*.074,.018,.192),D.add(yt);const bt=new G(new se(.013,8,8),g);bt.position.set(j*.074,.018,.199),D.add(bt);const Yt=new G(new ue(.068,.014,.018),l);Yt.position.set(j*.074,.068,.184),Yt.rotation.z=-j*.1,D.add(Yt);const xt=new G(new Ge(.044,.175,8),a);xt.position.set(j*.215,-.01,-.01),xt.rotation.z=-j*1.28,xt.rotation.y=-j*.25,xt.castShadow=!0,D.add(xt)}const st=new G(new se(.228,16,14,0,Math.PI*2,0,Math.PI*.68),c);st.position.set(0,.028,-.015),st.rotation.x=-.22,st.castShadow=!0,st.receiveShadow=!0,D.add(st),[[-.085,.1,.168,.24,.16,.36,.062,.19],[.078,.11,.168,.22,-.18,-.38,.058,.18],[0,.13,.175,.3,0,.14,.048,.16],[-.175,-.03,.08,.1,.2,.18,.052,.25],[.175,-.03,.08,.1,-.2,-.18,.052,.25],[-.14,.02,-.14,-.18,.3,.25,.068,.22],[.14,.02,-.14,-.18,-.3,-.25,.068,.22]].forEach(([j,gt,yt,bt,Yt,xt,Lt,Xt])=>{const jt=new G(new Ge(Lt,Xt,8),c);jt.position.set(j,gt,yt),jt.rotation.set(bt+Math.PI,Yt,xt),jt.castShadow=!0,D.add(jt)}),this.ponytail=new Jt,this.ponytail.position.set(0,-.02,-.2);const ht=new G(new Rn(.046,.018,8,12),n);this.ponytail.add(ht);const Mt=new G(new Ge(.076,.35,9),c);Mt.position.set(0,-.12,-.09),Mt.rotation.x=-.78,Mt.castShadow=!0,this.ponytail.add(Mt);const wt=new G(new Ge(.054,.27,8),l);wt.position.set(.03,-.14,-.06),wt.rotation.set(-.65,0,-.25),wt.castShadow=!0,this.ponytail.add(wt),D.add(this.ponytail),this.bodyRig.add(D),this.scarf=new Jt,this.scarf.position.set(0,1.24,-.34),this.scarfSeg1=new G(new ln(.28,.36),f),this.scarfSeg1.position.y=-.18,this.scarfSeg1.castShadow=!0,this.scarf.add(this.scarfSeg1),this.scarfSeg2=new G(new ln(.23,.34),f),this.scarfSeg2.position.y=-.34,this.scarfSeg2.castShadow=!0,this.scarfSeg1.add(this.scarfSeg2),this.bodyRig.add(this.scarf);const $=new Jt;$.position.set(0,1.05,-.24);const H=new Jt;H.position.set(-.04,0,-.04),H.rotation.z=.08;const J=new G(new Zt(.29,.21,.055,6),d);J.rotation.x=Math.PI/2,J.scale.set(.92,1,1.24),J.castShadow=!0,J.receiveShadow=!0,H.add(J);const Q=new G(new Rn(.26,.025,8,6),u);Q.scale.set(.92,1.22,1),Q.position.z=-.015,Q.castShadow=!0,H.add(Q);const at=new G(new Xn(.088,0),h);at.scale.set(1.1,1.4,.45),at.position.set(0,.02,-.036),H.add(at),$.add(H);const ft=new Jt;ft.position.set(.04,.06,-.01),ft.rotation.z=-.58;const X=new G(new ue(.08,.84,.045),r);X.castShadow=!0,ft.add(X);const K=new G(new Ge(.05,.12,4),h);K.position.y=-.47,K.rotation.z=Math.PI,ft.add(K);const ot=new G(new ue(.27,.055,.062),h);ot.position.y=.44,ot.castShadow=!0,ft.add(ot);const St=new G(new Zt(.028,.032,.22,8),d);St.position.y=.57,ft.add(St);const B=new G(new Xn(.048,0),h);B.position.y=.69,ft.add(B),$.add(ft);const Kt=new Jt;Kt.position.set(-.2,.12,.02),Kt.rotation.z=.34;const Pt=new G(new Zt(.072,.055,.44,8),s);Pt.castShadow=!0,Kt.add(Pt);for(let j=0;j<3;j++){const gt=new G(new Ge(.024,.11,5),i);gt.position.set((j-1)*.028,.27,j%2*.02),Kt.add(gt)}$.add(Kt),this.bodyRig.add($);const Rt=j=>{const gt=new Jt;gt.position.set(j*.3,1.25,0);const yt=new G(new _i(.072,.22,6,10),e);yt.position.y=-.14,yt.castShadow=!0,yt.receiveShadow=!0,gt.add(yt);const bt=new G(new Zt(.062,.056,.22,10),s);bt.position.y=-.34,bt.castShadow=!0,bt.receiveShadow=!0,gt.add(bt);const Yt=new G(new Rn(.06,.012,6,12),h);Yt.rotation.x=Math.PI/2,Yt.position.y=-.24,gt.add(Yt);const xt=new G(new se(.058,10,10),a);return xt.position.y=-.48,xt.castShadow=!0,gt.add(xt),gt};this.leftArm=Rt(-1),this.rightArm=Rt(1),this.bodyRig.add(this.leftArm,this.rightArm);const Et=j=>{const gt=new Jt;gt.position.set(j*.125,.64,0);const yt=new G(new _i(.088,.22,6,10),i);yt.position.y=-.16,yt.castShadow=!0,yt.receiveShadow=!0,gt.add(yt);const bt=new G(new Zt(.098,.085,.085,10),s);bt.position.y=-.31,bt.castShadow=!0,gt.add(bt);const Yt=new G(new Zt(.082,.074,.26,10),r);Yt.position.y=-.45,Yt.castShadow=!0,Yt.receiveShadow=!0,gt.add(Yt);const xt=new G(new ue(.13,.09,.25),r);return xt.position.set(0,-.59,.048),xt.castShadow=!0,xt.receiveShadow=!0,gt.add(xt),gt};this.leftLeg=Et(-1),this.rightLeg=Et(1),this.bodyRig.add(this.leftLeg,this.rightLeg),this.gliderGroup=new Jt,this.gliderGroup.position.set(0,1.97,.08),this.gliderGroup.scale.setScalar(.001);const te=Dx(),Wt=new he({map:te,roughness:.72,metalness:.02,side:we}),L=Cn("#7a4e2c",.78,.04),E=new G(new Zt(.032,.032,.92,8),L);E.rotation.z=Math.PI/2,E.position.y=-.3,this.gliderGroup.add(E);for(const j of[-.26,.26]){const gt=new G(new Zt(.04,.04,.16,8),r);gt.rotation.z=Math.PI/2,gt.position.set(j,-.3,0),this.gliderGroup.add(gt);const yt=new G(new Zt(.024,.028,.48,8),L);yt.position.set(j,-.08,0),yt.rotation.z=j>0?-.14:.14,this.gliderGroup.add(yt)}const Z=new G(new Zt(.035,.03,1.45,8),L);Z.rotation.x=Math.PI/2,Z.position.set(0,.22,-.14),this.gliderGroup.add(Z);for(const j of[-1,1]){const gt=new G(new Zt(.026,.022,1.65,8),L);gt.rotation.z=Math.PI/2-j*.18,gt.rotation.y=j*.22,gt.position.set(j*.78,.1,.22),this.gliderGroup.add(gt)}const nt=new ln(3.15,1.38,12,4);nt.rotateX(-Math.PI/2);const pt=nt.attributes.position;for(let j=0;j<pt.count;j++){const gt=pt.getX(j),yt=pt.getZ(j),bt=.26-gt*gt*.14+Math.cos(yt*2.2)*.04,Yt=yt-Math.abs(gt)*.24;pt.setY(j,bt),pt.setZ(j,Yt)}return nt.computeVertexNormals(),this.canopyMesh=new G(nt,Wt),this.canopyMesh.castShadow=!0,this.canopyMesh.receiveShadow=!0,this.gliderGroup.add(this.canopyMesh),this.bodyRig.add(this.gliderGroup),t}_loadAtlasModel(){new d_().load("./models/atlas/atlas.glb",e=>{const n=e.scene,i={faceNormal:[],faceAttack:[],faceOther:[],handOpen:[],handClose:[],handOther:[]};let s=null;n.traverse(_=>{if(!_.isMesh||s)return;const O=Array.isArray(_.material)?_.material:[_.material];for(const k of O)if(k&&k.map){s=k.map,s.colorSpace=Te,s.anisotropy=8;break}});const r=this.lightUniforms,a=(_,O,k,st,lt="#ffffff",ht=!0)=>{const Mt=new he({map:ht?s:null,color:lt,roughness:_,metalness:O,envMapIntensity:k,side:we});return Mt.onBeforeCompile=wt=>{wt.uniforms.uSunDir=r.uSunDir,wt.uniforms.uSunColor=r.uSunColor,wt.uniforms.uRimColor=r.uRimColor,wt.uniforms.uLightScale=r.uLightScale,wt.uniforms.uWetness=r.uWetness,wt.vertexShader=wt.vertexShader.replace("#include <common>",`#include <common>
                varying vec3 vCharWorldPos;
                varying vec3 vCharWorldNorm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
                vCharWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
                vCharWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`),wt.fragmentShader=wt.fragmentShader.replace("#include <common>",`#include <common>
                uniform vec3 uSunDir;
                uniform vec3 uSunColor;
                uniform vec3 uRimColor;
                uniform float uLightScale;
                uniform float uWetness;
                varying vec3 vCharWorldPos;
                varying vec3 vCharWorldNorm;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
                // Glossy wet sheen on boots, legs & dress when wading, swimming, or emerging from water!
                float waterWet = clamp(max(uWetness, 1.0 - smoothstep(-0.15, 0.35, vCharWorldPos.y)), 0.0, 1.0);
                roughnessFactor = mix(roughnessFactor, 0.14, waterWet * 0.82);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
                // Dynamic Sun / Sunset / Moonlight directional Fresnel rim adapting automatically to time of day!
                vec3 cwN = length(vCharWorldNorm) > 1e-4 ? normalize(vCharWorldNorm) : vec3(0.0, 1.0, 0.0);
                vec3 cwV = normalize(cameraPosition - vCharWorldPos + vec3(1e-5));
                vec3 cwL = normalize(uSunDir);
                float rimBase = clamp(1.0 - abs(dot(cwN, cwV)), 0.0, 1.0);
                float fresRim = rimBase > 0.001 ? pow(rimBase, 2.6) : 0.0;
                float sunSide = smoothstep(-0.25, 0.78, dot(cwN, cwL));
                float rimGain = mix(0.24, 0.42, uLightScale) * ${st.toFixed(2)};
                reflectedLight.directDiffuse += uRimColor * fresRim * (0.28 + 0.72 * sunSide) * rimGain;
                // Subtle darkening when soaked with water
                float wetDark = clamp(max(uWetness, 1.0 - smoothstep(-0.15, 0.35, vCharWorldPos.y)), 0.0, 1.0);
                reflectedLight.directDiffuse *= mix(1.0, 0.82, wetDark * 0.45);
                reflectedLight.indirectDiffuse *= mix(1.0, 0.85, wetDark * 0.35);`)},Mt},c=a(.26,.62,1.35,1.15),l=a(.34,.24,1.15,.95),h=a(.5,.04,1,1.2),u=a(.74,0,.82,.55),d=a(.85,.02,.88,.85);n.traverse(_=>{if(!_.isMesh)return;_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1;const O=(_.name||"").toLowerCase();O.includes("face_normal")?i.faceNormal.push(_):O.includes("face_attack")?(i.faceAttack.push(_),_.visible=!1):O.includes("face_")?(i.faceOther.push(_),_.visible=!1):O.includes("hand_open")?i.handOpen.push(_):O.includes("hand_close")?(i.handClose.push(_),_.visible=!1):O.includes("hand_")&&(i.handOther.push(_),_.visible=!1),O.includes("rockat")||O.includes("rocket")?_.material=c:O.includes("domshoes")?_.material=l:O.includes("hair")?_.material=h:O.includes("face")?_.material=u:_.material=d});const f=new Jt;f.scale.setScalar(1.88/3.196),f.add(n),this.bodyRig.children.forEach(_=>{_!==this.gliderGroup&&(_.visible=!1)}),this.bodyRig.add(f);const m=new Hp(n),v={},g=_=>e.animations.find(O=>_.test(O.name)),p=(_,O)=>{const k=g(O);if(!k)return;const st=k.clone();st.tracks=st.tracks.filter(lt=>!/^world_joint_00\.position$/i.test(lt.name)),v[_]=m.clipAction(st)};p("idle",/idle_a$/i),p("run",/_run$/i),p("boost",/_boost$/i),p("jump",/jump_end$/i),p("climb",/_flagget$/i);const x=_=>n.getObjectByName(_)||null,M={tail1:x("tail_01_050"),tail2:x("tail_02_051"),tail3:x("tail_03_052"),tail4:x("tail_04_053")},y={},R={};Object.keys(M).forEach(_=>{y[_]=M[_]?M[_].quaternion.clone():new cn,R[_]=y[_].clone()});let w=null;v.idle&&(v.idle.play(),w="idle");const A=a(.76,.04,.9,.65,"#f0e9e2",!1),T=a(.86,.05,.85,.55,"#342732",!1),b=a(.9,.04,.8,.45,"#221922",!1),S=a(.55,.12,.95,.75,"#c83462",!1),C=_=>{const O=new Jt;O.position.set(_*.01,-.256,-.003);const k=new G(new Zt(.545,.552,.11,24),T);k.scale.set(1,1,1.035),k.position.y=.064,O.add(k);const st=new G(new Zt(.562,.554,.046,24),A);st.scale.set(1,1,1.036),st.position.y=.028,st.castShadow=!0,st.receiveShadow=!0,O.add(st);const lt=new G(new Zt(.546,.514,.036,24),T);lt.scale.set(1,1,1.036),lt.position.y=-.006,lt.castShadow=!0,lt.receiveShadow=!0,O.add(lt),[{z:.36,w:.52,d:.085},{z:.21,w:.76,d:.09},{z:.05,w:.84,d:.09},{z:-.22,w:.76,d:.095},{z:-.37,w:.54,d:.09}].forEach(({z:wt,w:$,d:H})=>{const J=new G(new ue($,.018,H),b);J.position.set(0,-.026,wt),O.add(J)});const Mt=new G(new Zt(.17,.16,.014,16),S);return Mt.scale.set(1.25,1,.65),Mt.position.set(0,-.023,-.085),O.add(Mt),O},U=x("LFoot_Heel_041"),N=x("RFoot_Heel_046");U&&U.add(C(1)),N&&N.add(C(-1));const z={pelvis:x("Body_Pelvis_01"),chest:x("Body_Chest_05"),neck:x("Head_Neck_08"),lClav:x("LArm_Clavicle_022"),lUpper:x("LArm_Upper_023"),lFore:x("LArm_Fore_024"),lPalm:x("LHand_Palm_026"),rClav:x("RArm_Clavicle_028"),rUpper:x("RArm_Upper_029"),rFore:x("RArm_Fore_030"),rPalm:x("RHand_Palm_032"),lThigh:x("LLeg_Thigh_038"),lCalf:x("LLeg_Calf_039"),rThigh:x("RLeg_Thigh_043"),rCalf:x("RLeg_Calf_044")},D={};Object.keys(z).forEach(_=>{D[_]=new cn}),this.atlasRig={holder:f,model:n,mixer:m,actions:v,activeKey:w,swapMeshes:i,bones:z,smoothQuats:D,tailBones:M,tailRest:y,tailSmoothQuats:R,poseWeight:1,faceMode:"normal",handMode:"open",_euler:new Yn(0,0,0,"ZYX"),_quat:new cn,_tailTargetQuat:new cn}},void 0,e=>{console.warn("Atlas GLB load failed, keeping fallback hero:",e)})}_setAtlasBonePose(t,e,n,i,s,r,a,c="ZYX"){const l=t.bones[e];!l||r<=.001||(t._euler.set(n,i,s,c),t._quat.setFromEuler(t._euler),t.smoothQuats[e].slerp(t._quat,Math.min(1,a*14)),l.quaternion.slerp(t.smoothQuats[e],r))}_updateAtlasCharacter(t,e,n,i,s){const r=this.atlasRig;if(!r)return;const a=this.state==="ground"&&n&&s>.55,c=a&&r.actions.run?"run":"idle",l=a?i?1.38:.92:.85,h=r.actions[c];if(h&&c!==r.activeKey){const v=r.actions[r.activeKey];h.reset(),h.enabled=!0,h.setEffectiveWeight(1),h.play(),v&&v!==h&&v.crossFadeTo(h,.16,!1),r.activeKey=c}h&&(h.timeScale=l),r.mixer.update(t);const u=a?0:1;r.poseWeight=Ct.lerp(r.poseWeight,u,Math.min(1,t*12));const d=r.poseWeight;if(d>.01)if(this.state==="glide"){const v=this.flightBoost,g=Ct.clamp(-this.velocity.y/8,0,1),p=4.4+v*6.5,x=Math.sin(e*p)*(.1+v*.14),M=Ct.clamp(this.bankAngle*.42,-.25,.25);this._setAtlasBonePose(r,"chest",.12+v*.14+g*.16,0,0,d,t),this._setAtlasBonePose(r,"neck",-.24-v*.16-g*.12,0,0,d,t),this._setAtlasBonePose(r,"lClav",0,0,.24,d,t),this._setAtlasBonePose(r,"lUpper",0,-.18,1.04,d,t),this._setAtlasBonePose(r,"lFore",0,-.16,.1,d,t),this._setAtlasBonePose(r,"lPalm",0,0,.2,d,t),this._setAtlasBonePose(r,"rClav",0,0,-.24,d,t),this._setAtlasBonePose(r,"rUpper",0,.18,-1.04,d,t),this._setAtlasBonePose(r,"rFore",0,.16,-.1,d,t),this._setAtlasBonePose(r,"rPalm",0,0,-.2,d,t);const y=.06+v*.12+g*.1,R=.22+v*.16;this._setAtlasBonePose(r,"lThigh",y+x*.55,0,.12-M*.65,d,t),this._setAtlasBonePose(r,"lCalf",Math.max(.08,R+x*.28),0,0,d,t),this._setAtlasBonePose(r,"rThigh",y+.05-x*.55,0,-.12-M*.65,d,t),this._setAtlasBonePose(r,"rCalf",Math.max(.08,R+.05-x*.28),0,0,d,t)}else if(this.state==="climb"){const v=Math.sin(this.climbAnimPhase);this._setAtlasBonePose(r,"chest",.16,v*.12,0,d,t),this._setAtlasBonePose(r,"neck",-.44,0,0,d,t),this._setAtlasBonePose(r,"lClav",0,-.18,.16+v*.12,d,t),this._setAtlasBonePose(r,"lUpper",0,-1.24,.72+v*.38,d,t),this._setAtlasBonePose(r,"lFore",0,-.42,.28-v*.22,d,t),this._setAtlasBonePose(r,"lPalm",-.45,0,0,d,t),this._setAtlasBonePose(r,"rClav",0,.18,-.16+v*.12,d,t),this._setAtlasBonePose(r,"rUpper",0,1.24,-.72+v*.38,d,t),this._setAtlasBonePose(r,"rFore",0,.42,-.28-v*.22,d,t),this._setAtlasBonePose(r,"rPalm",-.45,0,0,d,t),this._setAtlasBonePose(r,"lThigh",-.82+v*.38,0,.26,d,t),this._setAtlasBonePose(r,"lCalf",1.12-v*.34,0,0,d,t),this._setAtlasBonePose(r,"rThigh",-.82-v*.38,0,-.26,d,t),this._setAtlasBonePose(r,"rCalf",1.12+v*.34,0,0,d,t)}else if(this.state==="swim"){const v=n&&s>.35||Math.abs(this.velocity.y)>.5,g=Math.sin(this.swimPhase),p=Math.cos(this.swimPhase);if(this._setAtlasBonePose(r,"chest",.08,0,0,d,t),this._setAtlasBonePose(r,"neck",v?-.78:-.12,0,0,d,t),v&&i){this._setAtlasBonePose(r,"lClav",0,-.12,.15,d,t),this._setAtlasBonePose(r,"lUpper",0,-1.15-g*.45,.35+p*.85,d,t),this._setAtlasBonePose(r,"lFore",0,-.45,.15,d,t),this._setAtlasBonePose(r,"rClav",0,.12,-.15,d,t),this._setAtlasBonePose(r,"rUpper",0,1.15-g*.45,-.35+p*.85,d,t),this._setAtlasBonePose(r,"rFore",0,.45,-.15,d,t);const x=Math.sin(this.swimPhase*2)*.42;this._setAtlasBonePose(r,"lThigh",.14+x,0,.06,d,t),this._setAtlasBonePose(r,"lCalf",.28+Math.max(0,-x)*.45,0,0,d,t),this._setAtlasBonePose(r,"rThigh",.14-x,0,-.06,d,t),this._setAtlasBonePose(r,"rCalf",.28+Math.max(0,x)*.45,0,0,d,t)}else if(v){const x=.5+.5*g;this._setAtlasBonePose(r,"lClav",0,-.15,.1,d,t),this._setAtlasBonePose(r,"lUpper",0,-.35-x*1.12,-.32+p*.42,d,t),this._setAtlasBonePose(r,"lFore",0,-.42-(1-x)*.45,.12,d,t),this._setAtlasBonePose(r,"rClav",0,.15,-.1,d,t),this._setAtlasBonePose(r,"rUpper",0,.35+x*1.12,.32-p*.42,d,t),this._setAtlasBonePose(r,"rFore",0,.42+(1-x)*.45,-.12,d,t);const M=Math.sin(this.swimPhase+.6);this._setAtlasBonePose(r,"lThigh",-.25*Math.max(0,-M)+.16,0,.18*Math.max(0,-M)+.06,d,t),this._setAtlasBonePose(r,"lCalf",.72*Math.max(0,-M)+.18,0,0,d,t),this._setAtlasBonePose(r,"rThigh",-.25*Math.max(0,-M)+.16,0,-.18*Math.max(0,-M)-.06,d,t),this._setAtlasBonePose(r,"rCalf",.72*Math.max(0,-M)+.18,0,0,d,t)}else this._setAtlasBonePose(r,"lClav",0,0,-.05,d,t),this._setAtlasBonePose(r,"lUpper",0,-.35+p*.28,-.58+g*.25,d,t),this._setAtlasBonePose(r,"lFore",0,-.45,.1,d,t),this._setAtlasBonePose(r,"rClav",0,0,.05,d,t),this._setAtlasBonePose(r,"rUpper",0,.35+p*.28,.58-g*.25,d,t),this._setAtlasBonePose(r,"rFore",0,.45,-.1,d,t),this._setAtlasBonePose(r,"lThigh",-.2+g*.32,0,.08,d,t),this._setAtlasBonePose(r,"lCalf",.42,0,0,d,t),this._setAtlasBonePose(r,"rThigh",-.2-g*.32,0,-.08,d,t),this._setAtlasBonePose(r,"rCalf",.42,0,0,d,t)}else if(this.state==="air")this._setAtlasBonePose(r,"chest",.1,0,0,d,t),this._setAtlasBonePose(r,"neck",-.08,0,0,d,t),this._setAtlasBonePose(r,"lClav",0,0,.1,d,t),this._setAtlasBonePose(r,"lUpper",0,-.35,-.22,d,t),this._setAtlasBonePose(r,"lFore",0,-.55,.12,d,t),this._setAtlasBonePose(r,"rClav",0,0,-.1,d,t),this._setAtlasBonePose(r,"rUpper",0,.35,.22,d,t),this._setAtlasBonePose(r,"rFore",0,.55,-.12,d,t),this._setAtlasBonePose(r,"lThigh",-.68,0,.06,d,t),this._setAtlasBonePose(r,"lCalf",.92,0,0,d,t),this._setAtlasBonePose(r,"rThigh",.24,0,-.06,d,t),this._setAtlasBonePose(r,"rCalf",.35,0,0,d,t);else{const v=Math.sin(e*2.1);this._setAtlasBonePose(r,"chest",v*.025,0,0,d,t),this._setAtlasBonePose(r,"neck",-v*.02,Math.sin(e*.65)*.1,0,d,t),this._setAtlasBonePose(r,"lClav",0,0,-.08,d,t),this._setAtlasBonePose(r,"lUpper",0,-.08,-1.24+v*.03,d,t),this._setAtlasBonePose(r,"lFore",0,-.22,.06,d,t),this._setAtlasBonePose(r,"lPalm",0,0,-.1,d,t),this._setAtlasBonePose(r,"rClav",0,0,.08,d,t),this._setAtlasBonePose(r,"rUpper",0,.08,1.24-v*.03,d,t),this._setAtlasBonePose(r,"rFore",0,.22,-.06,d,t),this._setAtlasBonePose(r,"rPalm",0,0,.1,d,t),this._setAtlasBonePose(r,"lThigh",0,0,.04,d,t),this._setAtlasBonePose(r,"lCalf",.02,0,0,d,t),this._setAtlasBonePose(r,"rThigh",0,0,-.04,d,t),this._setAtlasBonePose(r,"rCalf",.02,0,0,d,t)}this._updateAtlasTail(r,t,e,n,i,s);const f=i||this.state==="glide"||this.state==="air"?"attack":"normal";f!==r.faceMode&&(r.faceMode=f,r.swapMeshes.faceNormal.forEach(v=>{v.visible=f==="normal"}),r.swapMeshes.faceAttack.forEach(v=>{v.visible=f==="attack"}));const m=this.state==="glide"||i?"close":"open";m!==r.handMode&&(r.handMode=m,r.swapMeshes.handOpen.forEach(v=>{v.visible=m==="open"}),r.swapMeshes.handClose.forEach(v=>{v.visible=m==="close"}))}_updateAtlasTail(t,e,n,i,s,r){const a=["tail1","tail2","tail3","tail4"];let c=[0,0,0,0],l=[0,0,0,0];if(this.state==="glide"){const u=this.flightBoost,d=Ct.clamp(-this.velocity.y/8,0,1),f=6.2+u*5.8+this.flightSpeedFactor*2.4,m=.13+u*.11+this.flightSpeedFactor*.05,v=Ct.clamp(this.bankAngle,-.56,.56);c=[.54+u*.24+d*.14+Math.sin(n*f*.7)*.05,.22+u*.1+Math.sin(n*f-.8)*.08,.08+Math.sin(n*f-1.65)*.1,-.02+Math.sin(n*f-2.5)*.12],l=[-v*.44+Math.sin(n*f)*m,-v*.28+Math.sin(n*f-.85)*(m*1.45),Math.sin(n*f-1.7)*(m*1.85),Math.sin(n*f-2.55)*(m*2.15)]}else if(this.state==="ground"&&i&&r>.55){const u=s?.3:.2,d=s?.38:.22,f=this.walkPhase,m=Math.abs(Math.sin(f))*(s?.12:.07);c=[d+m,.1+Math.sin(f*2-.7)*.06,.04+Math.sin(f*2-1.4)*.08,Math.sin(f*2-2.1)*.09],l=[Math.sin(f)*u,Math.sin(f-.8)*(u*1.3),Math.sin(f-1.6)*(u*1.55),Math.sin(f-2.4)*(u*1.75)]}else if(this.state==="swim"){const u=this.swimPhase;c=[.32,.12,.04,-.02],l=[Math.sin(u)*.18,Math.sin(u-.85)*.24,Math.sin(u-1.7)*.28,Math.sin(u-2.55)*.32]}else if(this.state==="climb"){const u=this.climbAnimPhase;c=[.2,.08,0,-.04],l=[Math.sin(u)*.14,Math.sin(u-.7)*.18,Math.sin(u-1.4)*.2,Math.sin(u-2.1)*.22]}else this.state==="air"?(c=[.44+Math.sin(n*5.2)*.06,.16+Math.sin(n*5.2-.8)*.08,.05+Math.sin(n*5.2-1.6)*.1,Math.sin(n*5.2-2.4)*.11],l=[Math.sin(n*4.4)*.14,Math.sin(n*4.4-.8)*.19,Math.sin(n*4.4-1.6)*.23,Math.sin(n*4.4-2.4)*.26]):(c=[.12+Math.sin(n*1.8)*.04,.04+Math.sin(n*1.8-.7)*.04,Math.sin(n*1.8-1.4)*.05,Math.sin(n*1.8-2.1)*.05],l=[Math.sin(n*2.1)*.1,Math.sin(n*2.1-.75)*.14,Math.sin(n*2.1-1.5)*.17,Math.sin(n*2.1-2.25)*.2]);const h=Math.min(1,e*13);for(let u=0;u<4;u++){const d=a[u],f=t.tailBones[d];f&&(t._euler.set(c[u],l[u],0,"YXZ"),t._quat.setFromEuler(t._euler),t._tailTargetQuat.copy(t.tailRest[d]).multiply(t._quat),t.tailSmoothQuats[d].slerp(t._tailTargetQuat,h),f.quaternion.copy(t.tailSmoothQuats[d]))}}_buildWingTrails(){const e=[],n=new ze({uniforms:{uOpacity:{value:0},uBoost:{value:0}},transparent:!0,blending:Is,depthWrite:!1,side:we,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        uniform float uBoost;
        varying vec2 vUv;
        void main() {
          float headFade = smoothstep(0.0, 0.10, vUv.x);
          float tailFade = 1.0 - smoothstep(0.18, 1.0, vUv.x);
          float edgeSoft = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
          edgeSoft = edgeSoft * edgeSoft;
          float a = headFade * tailFade * edgeSoft * uOpacity;
          if (a < 0.003) discard;
          vec3 col = mix(vec3(0.84, 0.96, 1.0), vec3(0.95, 1.0, 1.0), uBoost);
          gl_FragColor = vec4(col, a);
        }
      `});for(const i of[-1,1]){const s=new Float32Array(168),r=new Float32Array(112),a=[];for(let u=0;u<28;u++){const d=u/27;if(r[u*4+0]=d,r[u*4+1]=0,r[u*4+2]=d,r[u*4+3]=1,u<27){const f=u*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}}const c=new Ce;c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(r,2)),c.setIndex(a);const l=new G(c,n);l.frustumCulled=!1,l.visible=!1,l.renderOrder=3,this.scene.add(l);const h=[];for(let u=0;u<28;u++)h.push(new P);e.push({side:i,mesh:l,geo:c,points:h,initialized:!1})}return this._wingTrailMat=n,this._wingTipTmp=new P,this._wingTanTmp=new P,this._wingSideTmp=new P,this._wingCamDirTmp=new P,e}_updateWingTrails(t){if(!this._wingTrails)return;const e=this.state==="glide"&&this.gliderOpen>.35,n=e?.24+this.flightBoost*.28+this.flightSpeedFactor*.12:0;if(this._wingTrailAlpha=Ct.lerp(this._wingTrailAlpha,n,Math.min(1,t*(e?7:10))),this._wingTrailMat.uniforms.uOpacity.value=this._wingTrailAlpha,this._wingTrailMat.uniforms.uBoost.value=this.flightBoost,this._wingTrailAlpha<.005){for(let s=0;s<this._wingTrails.length;s++)this._wingTrails[s].mesh.visible=!1,this._wingTrails[s].initialized=!1;return}this.mesh.updateMatrixWorld(!0);const i=.038+this.flightBoost*.036;for(let s=0;s<this._wingTrails.length;s++){const r=this._wingTrails[s];if(r.mesh.visible=!0,this._wingTipTmp.set(r.side*1.52,.03,-.32),this.gliderGroup.localToWorld(this._wingTipTmp),r.initialized){for(let h=r.points.length-1;h>0;h--)r.points[h].lerp(r.points[h-1],Math.min(1,t*38));r.points[0].copy(this._wingTipTmp)}else{for(let h=0;h<r.points.length;h++)r.points[h].copy(this._wingTipTmp);r.initialized=!0}const a=r.geo.attributes.position,c=a.array,l=r.points.length;for(let h=0;h<l;h++){const u=r.points[h],d=r.points[Math.max(0,h-1)],f=r.points[Math.min(l-1,h+1)];this._wingTanTmp.subVectors(d,f),this._wingTanTmp.lengthSq()<1e-6?this._wingTanTmp.set(Math.sin(this.facingYaw),0,Math.cos(this.facingYaw)):this._wingTanTmp.normalize(),this._wingCamDirTmp.subVectors(this.camera.position,u).normalize(),this._wingSideTmp.crossVectors(this._wingTanTmp,this._wingCamDirTmp),this._wingSideTmp.lengthSq()<1e-6?this._wingSideTmp.set(0,1,0):this._wingSideTmp.normalize();const m=h/(l-1),v=i*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)*(1-m*.55),g=h*6;c[g+0]=u.x+this._wingSideTmp.x*v,c[g+1]=u.y+this._wingSideTmp.y*v,c[g+2]=u.z+this._wingSideTmp.z*v,c[g+3]=u.x-this._wingSideTmp.x*v,c[g+4]=u.y-this._wingSideTmp.y*v,c[g+5]=u.z-this._wingSideTmp.z*v}a.needsUpdate=!0}}resetToTower(){this.position.set(Ht.x,Ht.topY+.05,Ht.z+1.8),this.velocity.set(0,0,0),this.state="ground",this.facingYaw=Math.PI,this.camYaw=0,this.camPitch=.2,this.stamina=this.maxStamina,this.exhausted=!1,this.inUpdraft=!1}upgradeMaxStamina(t=25){this.maxStamina+=t,this.stamina=this.maxStamina,this.exhausted=!1}rotateCamera(t,e){this.camYaw-=t*.0026,this.camPitch=Math.max(-.55,Math.min(1.18,this.camPitch+e*.0024))}zoomCamera(t){this.camDist=Math.max(3.8,Math.min(12,this.camDist+t*.004))}consumeStamina(t){this.stamina=Math.max(0,this.stamina-t),this.staminaDelay=.45,this.stamina<=.01&&(this.stamina=0,this.exhausted=!0,this.state==="climb"&&(this.state="air",this.climbCooldown=.7))}onJumpPressed(){if(!(this.jumpCooldown>0)){if(this.state==="ground"||this.coyoteTimer>0){this.velocity.y=9.4,this.state="air",this.coyoteTimer=0,this.airTime=0,this.jumpCooldown=.16,this.audio.playJump();return}if(this.state==="swim"){this.position.y<Se-1.28?(this.velocity.y=Math.max(this.velocity.y,6.2),this.audio.playSwimStroke(!0,!0),this.onWaterBubble&&this.onWaterBubble(this.position,5)):(this.position.y=Math.max(this.position.y,Se-.25),this.velocity.y=9.4,this.state="air",this.submerged=!1,this.airTime=.05,this.jumpCooldown=.18,this.audio.playWaterSplash(.85),this.audio.playJump(),this.onWaterSplash&&this.onWaterSplash(this.position,.85));return}if(this.state==="climb"){!this.exhausted&&this.stamina>8&&(this.consumeStamina(18),this.position.y+=1.65,this.climbAnimPhase+=2.2,this.jumpCooldown=.26,this.audio.playJump());return}if(this.state==="air"&&this.airTime>.12){this.state="glide",this.velocity.y<.5&&(this.velocity.y=.5),this.jumpCooldown=.22,this.audio.playGliderOpen();return}this.state==="glide"&&(this.state="air",this.jumpCooldown=.22,this.audio.playGliderClose())}}onCancelClimbPressed(){this.state==="climb"&&(this.state="air",this.climbCooldown=.45,this.position.x+=this.climbNormal.x*.45,this.position.z+=this.climbNormal.z*.45,this.velocity.set(this.climbNormal.x*2.4,1.5,this.climbNormal.z*2.4))}update(t,e,n){const i=Math.min(t,.05);this.jumpCooldown>0&&(this.jumpCooldown-=i),this.climbCooldown>0&&(this.climbCooldown-=i);const s=(e.forward?1:0)-(e.backward?1:0),r=(e.right?1:0)-(e.left?1:0),a=s!==0||r!==0;this._camDir.set(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)).normalize(),this._camRight.set(Math.cos(this.camYaw),0,-Math.sin(this.camYaw)).normalize(),this._moveDir.set(0,0,0).addScaledVector(this._camDir,s).addScaledVector(this._camRight,r),this._moveDir.lengthSq()>1e-4&&this._moveDir.normalize(),this.inUpdraft=!1;let c=0;for(let v=0;v<Bc.length;v++){const g=Bc[v],p=Math.hypot(this.position.x-g.x,this.position.z-g.z);if(p<g.radius&&this.position.y>=g.baseY-1.5&&this.position.y<=g.baseY+g.height){this.inUpdraft=!0,c=g.strength*(1-p/g.radius*.35);break}}const l=e.sprint&&a&&!this.exhausted&&this.state==="ground",h=e.sprint&&a&&!this.exhausted&&this.state==="swim";this.state==="climb"?this._updateClimb(i,s,r):this.state==="glide"?this._updateGlide(i,a,c,e,n):this.state==="swim"?this._updateSwim(i,a,h,e,n):this._updateGroundOrAir(i,a,l),this.state!=="glide"&&(this.flightBoost=Ct.lerp(this.flightBoost,0,Math.min(1,i*6)),this.flightSpeedFactor=Ct.lerp(this.flightSpeedFactor,0,Math.min(1,i*6))),this.state==="swim"||this.position.y<Se-.05?this.wetness=Math.min(1,this.wetness+i*3):this.wetness=Math.max(0,this.wetness-i*.16),this.lightUniforms.uWetness.value=this.wetness;const u=Math.hypot(this.position.x,this.position.z),d=Ux-18;if(u>d){const v=d/u;this.position.x*=v,this.position.z*=v}if(!(l||this.state==="climb"||this.state==="swim"&&a)){if(this.staminaDelay>0)this.staminaDelay-=i;else if(this.stamina<this.maxStamina){const v=this.state==="ground"||this.state==="glide"?32:12;this.stamina=Math.min(this.maxStamina,this.stamina+v*i),this.exhausted&&this.stamina>=this.maxStamina*.99&&(this.exhausted=!1)}}this._updateCharacterAnimation(i,n,a,l||h),this._updateCamera(i);const m=Math.hypot(this.velocity.x,this.velocity.z);this.audio.updateWind(this.position.y,this.state==="glide"?m*(1.45+this.flightBoost*.75):m,(this.inUpdraft||this.flightBoost>.35)&&this.state==="glide")}_updateGroundOrAir(t,e,n){const i=this.exhausted?4.4:n?11.4:7.2,s=this.state==="ground"?16:6.5;n&&this.consumeStamina(17*t);const r=e?this._moveDir.x*i:0,a=e?this._moveDir.z*i:0,c=Math.min(1,s*t);if(this.velocity.x+=(r-this.velocity.x)*c,this.velocity.z+=(a-this.velocity.z)*c,e){const f=Math.atan2(this._moveDir.x,this._moveDir.z);this.facingYaw=Ga(this.facingYaw,f,Math.min(1,11*t))}this.velocity.y-=23*t,this.velocity.y<-32&&(this.velocity.y=-32),this.position.x+=this.velocity.x*t,this.position.y+=this.velocity.y*t,this.position.z+=this.velocity.z*t;const l=ur(this.position,ho,pr);if(l&&e&&!this.exhausted&&this.climbCooldown<=0&&-(this._moveDir.x*l.normal.x+this._moveDir.z*l.normal.z)>.35&&this.position.y<l.topY-.9){this._enterClimb(l.normal,"solid",l.topY);return}const h=Fa(this.position.x,this.position.z,this.position.y),u=$t(this.position.x,this.position.z);if(Math.abs(h-u)<.08&&e&&!this.exhausted&&this.climbCooldown<=0){Ye(this.position.x,this.position.z,this._tmpNorm);const f=this._tmpNorm.y<.72,m=$t(this.position.x+this._moveDir.x*.7,this.position.z+this._moveDir.z*.7);if(f&&m>u+.38&&this.position.y<=u+1.1){const v=new P(this._tmpNorm.x,0,this._tmpNorm.z).normalize();this._enterClimb(v,"terrain",1/0);return}}if(this.position.y<=h+.04&&this.velocity.y<=.1){if(h<Se-1.15){const m=Math.min(1.6,.55+Math.abs(this.velocity.y)*.1);this.position.y=Math.min(this.position.y,Se-1.18),this.velocity.y=0,this.state="swim",this.audio.playWaterSplash(m),this.onWaterSplash&&this.onWaterSplash(this.position,m);return}this.state==="air"&&this.airTime>.32&&this.audio.playLand(),this.position.y=h,this.velocity.y=0,this.state="ground",this.coyoteTimer=.14,this.airTime=0,Math.hypot(this.velocity.x,this.velocity.z)>1.2&&(this.footstepTimer-=t*(n?1.55:1),this.footstepTimer<=0&&(this.footstepTimer=.36,this.position.y<Se-.05?(this.audio.playSwimStroke(!1,n),this.onWaterSplash&&this.onWaterSplash(this.position,.42)):this.audio.playFootstep(n)))}else{if(this.position.y<Se-1.15){const f=Math.min(1.6,.65+Math.abs(this.velocity.y)*.11);this.position.y=Se-1.18,this.velocity.y=0,this.state="swim",this.audio.playWaterSplash(f),this.onWaterSplash&&this.onWaterSplash(this.position,f);return}this.state="air",this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.airTime+=t}}_updateGlide(t,e,n,i,s){const r=!!(i&&i.sprint),a=!!(i&&i.backward);this.flightBoost=Ct.lerp(this.flightBoost,r?1:0,Math.min(1,t*6.5));const c=-Math.sin(this.camYaw),l=-Math.cos(this.camYaw),h=(i&&i.right?1:0)-(i&&i.left?1:0),u=c+Math.cos(this.camYaw)*h*.45,d=l-Math.sin(this.camYaw)*h*.45,f=Math.atan2(u,d),m=$u(this.facingYaw,f);this.facingYaw=Ga(this.facingYaw,f,Math.min(1,5.4*t)),this.bankAngle=Ct.lerp(this.bankAngle,Ct.clamp(m*1.75-h*.25,-.56,.56),t*6.5);const v=Ct.clamp(-(this.camPitch-.14),-.82,.82),g=a?3.8:this.inUpdraft?14.5:13,p=r?22.5:g,x=Math.cos(v),M=Math.sin(v),y=a?p*Math.max(.55,x):p*x,R=Math.sin(this.facingYaw)*y,w=Math.cos(this.facingYaw)*y;let A=M*p+Math.sin(s*2)*.22;a&&(A=(v<.05?3.2:Math.max(3,M*p*.85))+Math.sin(s*2.2)*.16),this.inUpdraft&&(A=Math.max(A,Math.min(13,n*.68))),this.velocity.x+=(R-this.velocity.x)*Math.min(1,4.6*t),this.velocity.y+=(A-this.velocity.y)*Math.min(1,5.2*t),this.velocity.z+=(w-this.velocity.z)*Math.min(1,4.6*t);const T=Math.hypot(this.velocity.x*t,this.velocity.y*t,this.velocity.z*t),b=Math.min(4,Math.max(1,Math.ceil(T/.45))),S=t/b,C=ho+.18,U=[[0,0],[C,0],[-C,0],[0,C],[0,-C]];for(let D=0;D<b;D++){const _=this.position.x,O=this.position.z;this.position.x+=this.velocity.x*S,this.position.y+=this.velocity.y*S,this.position.z+=this.velocity.z*S,this.position.y>148&&(this.position.y=148,this.velocity.y>0&&(this.velocity.y=0));const k=ur(this.position,ho,pr);if(k&&!this.exhausted&&this.climbCooldown<=0&&this.position.y<k.topY-.8){this._enterClimb(k.normal,"solid",k.topY);return}let st=-1/0,lt=this.position.x,ht=this.position.z;for(let H=0;H<U.length;H++){const J=this.position.x+U[H][0],Q=this.position.z+U[H][1],at=$t(J,Q);at>st&&(st=at,lt=J,ht=Q)}const Mt=$t(this.position.x,this.position.z);Ye(lt,ht,this._tmpNorm);const wt=this._tmpNorm.y<.74;if(st>this.position.y+.34||wt&&st>this.position.y-.05){const H=this._tmpNorm.x,J=this._tmpNorm.z,Q=Math.hypot(H,J);if(Q>.01){const at=H/Q,ft=J/Q,X=-(this.velocity.x*at+this.velocity.z*ft);if(wt&&i&&i.forward&&X>2&&!this.exhausted&&this.climbCooldown<=0){this.position.x=_+at*.12,this.position.z=O+ft*.12,this.position.y=Math.max(this.position.y,$t(this.position.x,this.position.z)+.1),this._enterClimb(new P(at,0,ft),"terrain",1/0);return}this.position.x=_+at*.12,this.position.z=O+ft*.12;const K=this.velocity.x*at+this.velocity.z*ft;K<0&&(this.velocity.x-=at*K,this.velocity.z-=ft*K),this.velocity.y<1.2&&(this.velocity.y=Math.max(this.velocity.y,.5))}}const $=Fa(this.position.x,this.position.z,this.position.y+.45);if(Ye(this.position.x,this.position.z,this._tmpNorm),this.position.y<=$+.1){if($<Se-1.15){this.position.y=Se-1.18,this.velocity.y=0,this.state="swim",this.audio.playWaterSplash(1.25),this.onWaterSplash&&this.onWaterSplash(this.position,1.25);return}if(this.velocity.y<=1.2&&this._tmpNorm.y>=.72){this.position.y=$,this.velocity.y=0,this.state="ground",this.audio.playLand();return}this.position.y=Math.max(this.position.y,Math.max($,Mt)+.16)}else if(this.position.y<Se-1.15){this.position.y=Se-1.18,this.velocity.y=0,this.state="swim",this.audio.playWaterSplash(1.15),this.onWaterSplash&&this.onWaterSplash(this.position,1.15);return}}const N=$t(this.position.x,this.position.z);N>=Se-1.15&&this.position.y<N+.06&&(this.position.y=N+.06);const z=Math.hypot(this.velocity.x,this.velocity.y,this.velocity.z);this.flightSpeedFactor=Ct.clamp((z-9)/13.5,0,1)}_enterClimb(t,e,n){this.state="climb",this.climbNormal.copy(t).normalize(),this.climbSource=e,this.climbWallTopY=n,this.velocity.set(0,0,0),this.facingYaw=Math.atan2(-this.climbNormal.x,-this.climbNormal.z),this.audio.playClimbGrab()}_updateClimb(t,e,n){const i=e!==0||n!==0,s=4.2;if(i?(this.consumeStamina(11.5*t),this.climbAnimPhase+=t*7.5):this.consumeStamina(1.2*t),this.state!=="climb")return;const r=-this.climbNormal.z,a=this.climbNormal.x;if(this.position.y+=e*s*t,this.position.x+=r*n*s*.75*t,this.position.z+=a*n*s*.75*t,this.climbSource==="solid"){this.position.x-=this.climbNormal.x*1.4*t,this.position.z-=this.climbNormal.z*1.4*t;const c=ur(this.position,ho,pr);if(c)this.climbNormal.lerp(c.normal,Math.min(1,t*12)).normalize(),this.climbWallTopY=c.topY,this.facingYaw=Math.atan2(-this.climbNormal.x,-this.climbNormal.z);else if(this.position.y+1.25>=this.climbWallTopY){this.position.y=this.climbWallTopY+.08,this.position.x-=this.climbNormal.x*.75,this.position.z-=this.climbNormal.z*.75,this.state="ground",this.velocity.set(0,0,0),this.audio.playLand();return}else{this.state="air",this.climbCooldown=.25;return}if(e>0&&this.position.y+1.15>=this.climbWallTopY){this.position.y=this.climbWallTopY+.08,this.position.x-=this.climbNormal.x*.85,this.position.z-=this.climbNormal.z*.85,this.state="ground",this.audio.playLand();return}const l=$t(this.position.x,this.position.z);e<0&&this.position.y<=l+.15&&(this.position.y=l,this.state="ground")}else{const c=e*1.9*t;this.position.x-=this.climbNormal.x*c,this.position.z-=this.climbNormal.z*c;const l=$t(this.position.x,this.position.z);Ye(this.position.x,this.position.z,this._tmpNorm),this.position.y=Ct.lerp(this.position.y,l,Math.min(1,t*10));const h=new P(this._tmpNorm.x,0,this._tmpNorm.z);h.lengthSq()>.01&&(h.normalize(),this.climbNormal.lerp(h,Math.min(1,t*8)).normalize(),this.facingYaw=Math.atan2(-this.climbNormal.x,-this.climbNormal.z)),this._tmpNorm.y>.78&&(this.position.y=l+.05,this.state="ground",this.climbCooldown=.28,this.audio.playLand())}}_updateSwim(t,e,n,i,s){const r=this.exhausted?2.4:n?6.4:4.4;if(e){this.consumeStamina((n?16:8)*t);const y=Math.atan2(this._moveDir.x,this._moveDir.z);this.facingYaw=Ga(this.facingYaw,y,Math.min(1,6.5*t)),this.velocity.x+=(this._moveDir.x*r-this.velocity.x)*Math.min(1,4.5*t),this.velocity.z+=(this._moveDir.z*r-this.velocity.z)*Math.min(1,4.5*t)}else this.velocity.x*=Math.max(0,1-4*t),this.velocity.z*=Math.max(0,1-4*t);const a=this.position.x,c=this.position.z;this.position.x+=this.velocity.x*t,this.position.z+=this.velocity.z*t;const l=Math.sin(s*2.6+this.position.x*.22+this.position.z*.18)*.05,h=Math.hypot(this.velocity.x,this.velocity.z),u=Ct.clamp(h/3,0,1),d=Ct.lerp(Se-1.1,Se-.48,u)+l,f=!!(i&&i.dive),m=!!(i&&i.ascend);if(f)this.velocity.y=Ct.lerp(this.velocity.y,-4.6,Math.min(1,t*8)),this.position.y+=this.velocity.y*t;else if(m)this.velocity.y=Ct.lerp(this.velocity.y,6.5,Math.min(1,t*9)),this.position.y+=this.velocity.y*t;else if(this.position.y>Se-1.48)this.velocity.y*=Math.max(0,1-6*t),this.position.y=Ct.lerp(this.position.y,d,Math.min(1,t*6.5));else{const y=e&&Math.abs(this.camPitch)>.22?-Math.sin(this.camPitch)*r*.55:0;this.velocity.y=Ct.lerp(this.velocity.y,y,Math.min(1,t*5)),this.position.y+=this.velocity.y*t+Math.sin(s*2.1)*.004}this.position.y>d+.1&&(this.position.y=d+.1,this.velocity.y>0&&(this.velocity.y=0));const v=$t(this.position.x,this.position.z);Ye(this.position.x,this.position.z,this._tmpNorm);const g=this._tmpNorm.y<.78,p=this.position.y+.85;if(v>p||v>this.position.y+.35&&(f||this.position.y<Se-1.35||g)){if(!f&&this.position.y>Se-1.35&&v>Se-.2&&e&&!this.exhausted&&this.climbCooldown<=0){const A=new P(this._tmpNorm.x,0,this._tmpNorm.z);if(A.lengthSq()>.01){A.normalize(),this.position.x=a,this.position.z=c,this.position.y=Math.max(this.position.y,Se-.15),this.submerged=!1,this._enterClimb(A,"terrain",1/0);return}}const y=this._tmpNorm.x,R=this._tmpNorm.z,w=Math.hypot(y,R);if(this.position.x=a,this.position.z=c,w>.01){const A=y/w,T=R/w,b=this.velocity.x*A+this.velocity.z*T;b<0&&(this.velocity.x-=A*b,this.velocity.z-=T*b),this.position.x+=this.velocity.x*t+A*.06,this.position.z+=this.velocity.z*t+T*.06,$t(this.position.x,this.position.z)>this.position.y+.55&&(this.position.x=a+A*.08,this.position.z=c+T*.08)}}ur(this.position,ho,pr);const x=Fa(this.position.x,this.position.z,this.position.y+.6);if(this.position.y<x+.12&&(this.position.y=x+.12,this.velocity.y<0&&(this.velocity.y=0)),!f&&x>Se-.94&&this.position.y>=x-.1){this.position.y=x,this.state="ground",this.submerged=!1;return}this.submerged=this.position.y<Se-1.32,e||f||m?(this.swimStrokeTimer-=t*(n?1.55:1),this.swimStrokeTimer<=0&&(this.swimStrokeTimer=.52,this.audio.playSwimStroke(this.submerged,n),this.submerged?this.onWaterBubble&&this.onWaterBubble(this.position,n?5:3):this.onWaterSplash&&this.onWaterSplash(this.position,n?.52:.32))):this.submerged&&Math.random()<t*2.4&&this.onWaterBubble&&this.onWaterBubble(this.position,1)}_updateCharacterAnimation(t,e,n,i){this.mesh.position.copy(this.position),this.mesh.rotation.y=this.facingYaw;const s=Math.hypot(this.velocity.x,this.velocity.z),r=this.state==="glide"?1:0;if(this.gliderOpen=Ct.lerp(this.gliderOpen,r,Math.min(1,t*14)),this.gliderGroup.visible=this.gliderOpen>.02,this.gliderGroup.scale.setScalar(this.gliderOpen),this.state==="glide"){const c=.035+this.flightBoost*.055;this.canopyMesh.rotation.x=Math.sin(e*(7.5+this.flightBoost*6.5))*c}const a=this.state==="glide"?1.15:.22+s*.055;if(this.scarf.rotation.x=.24+a*.58+Math.sin(e*9)*.1,this.scarfSeg2.rotation.x=.14+Math.sin(e*11.5-.8)*(.14+a*.15),this.ponytail.rotation.x=Math.sin(e*6.5)*.08+a*.28,this.state==="swim"){const c=n&&s>.35||Math.abs(this.velocity.y)>.5;this.swimPhase+=t*(c?i?8.2:5.4:2.8);const l=Ct.clamp(-this.velocity.y*.12,-.35,.45),h=(c?1.04:.18)+l;if(this.bodyRig.rotation.x=Ct.lerp(this.bodyRig.rotation.x,h,Math.min(1,t*7.5)),this.headGroup&&(this.headGroup.rotation.x=Ct.lerp(this.headGroup.rotation.x,c?-.78:-.06,Math.min(1,t*8))),c&&i){const u=Math.sin(this.swimPhase),d=Math.cos(this.swimPhase);this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,u*.24,Math.min(1,t*10)),this.leftArm.rotation.x=-1.85+u*1.38,this.rightArm.rotation.x=-1.85-u*1.38,this.leftArm.rotation.z=.34+Math.max(0,d)*.35,this.rightArm.rotation.z=-.34-Math.max(0,-d)*.35;const f=Math.sin(this.swimPhase*2)*.52;this.leftLeg.rotation.x=.16+f,this.rightLeg.rotation.x=.16-f,this.leftLeg.rotation.z=.08,this.rightLeg.rotation.z=-.08}else if(c){const u=Math.sin(this.swimPhase),d=.5-.5*u;this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,Math.sin(this.swimPhase*.5)*.06,Math.min(1,t*8)),this.leftArm.rotation.x=-1.62-u*.88,this.rightArm.rotation.x=-1.62-u*.88,this.leftArm.rotation.z=.24+d*1.08,this.rightArm.rotation.z=-.24-d*1.08;const f=Math.sin(this.swimPhase+.5);this.leftLeg.rotation.x=.22+f*.44,this.rightLeg.rotation.x=.22+f*.44,this.leftLeg.rotation.z=.1+Math.max(0,-f)*.32,this.rightLeg.rotation.z=-.1-Math.max(0,-f)*.32}else{const u=Math.sin(this.swimPhase),d=Math.cos(this.swimPhase);this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,d*.04,Math.min(1,t*6)),this.leftArm.rotation.x=-.52+d*.26,this.rightArm.rotation.x=-.52-d*.26,this.leftArm.rotation.z=.72+u*.34,this.rightArm.rotation.z=-.72-u*.34,this.leftLeg.rotation.x=.12+u*.38,this.rightLeg.rotation.x=.12-u*.38,this.leftLeg.rotation.z=.14,this.rightLeg.rotation.z=-.14}}else if(this.state==="glide"){this.headGroup&&(this.headGroup.rotation.x=Ct.lerp(this.headGroup.rotation.x,0,Math.min(1,t*8))),this.leftLeg.rotation.z=Ct.lerp(this.leftLeg.rotation.z,0,Math.min(1,t*8)),this.rightLeg.rotation.z=Ct.lerp(this.rightLeg.rotation.z,0,Math.min(1,t*8));const c=.2+this.flightBoost*.14+Ct.clamp(-this.velocity.y*.032,-.22,.28);this.bodyRig.rotation.x=Ct.lerp(this.bodyRig.rotation.x,c,t*7),this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,-this.bankAngle,t*8),this.leftArm.rotation.x=-2.85,this.rightArm.rotation.x=-2.85,this.leftArm.rotation.z=.14,this.rightArm.rotation.z=-.14;const l=Math.sin(e*4.5)*.08;this.leftLeg.rotation.x=.28+l,this.rightLeg.rotation.x=.36-l}else if(this.state==="climb"){this.headGroup&&(this.headGroup.rotation.x=Ct.lerp(this.headGroup.rotation.x,0,Math.min(1,t*8))),this.leftLeg.rotation.z=Ct.lerp(this.leftLeg.rotation.z,0,Math.min(1,t*8)),this.rightLeg.rotation.z=Ct.lerp(this.rightLeg.rotation.z,0,Math.min(1,t*8)),this.bodyRig.rotation.x=Ct.lerp(this.bodyRig.rotation.x,.22,t*10),this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,0,t*10);const c=Math.sin(this.climbAnimPhase);this.leftArm.rotation.x=-2.1+c*.55,this.rightArm.rotation.x=-2.1-c*.55,this.leftArm.rotation.z=.28,this.rightArm.rotation.z=-.28,this.leftLeg.rotation.x=-.4-c*.45,this.rightLeg.rotation.x=-.4+c*.45}else if(this.state==="air")this.headGroup&&(this.headGroup.rotation.x=Ct.lerp(this.headGroup.rotation.x,0,Math.min(1,t*8))),this.leftLeg.rotation.z=Ct.lerp(this.leftLeg.rotation.z,0,Math.min(1,t*8)),this.rightLeg.rotation.z=Ct.lerp(this.rightLeg.rotation.z,0,Math.min(1,t*8)),this.bodyRig.rotation.x=Ct.lerp(this.bodyRig.rotation.x,.08,t*6),this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,0,t*8),this.leftArm.rotation.x=-.5,this.rightArm.rotation.x=-.5,this.leftArm.rotation.z=.42,this.rightArm.rotation.z=-.42,this.leftLeg.rotation.x=-.25,this.rightLeg.rotation.x=.32;else{this.headGroup&&(this.headGroup.rotation.x=Ct.lerp(this.headGroup.rotation.x,0,Math.min(1,t*8))),this.leftLeg.rotation.z=Ct.lerp(this.leftLeg.rotation.z,0,Math.min(1,t*8)),this.rightLeg.rotation.z=Ct.lerp(this.rightLeg.rotation.z,0,Math.min(1,t*8));const c=i?14:9.5;if(n&&s>.6){this.walkPhase+=t*c;const l=Math.sin(this.walkPhase)*(i?.92:.62);this.leftLeg.rotation.x=l,this.rightLeg.rotation.x=-l,this.leftArm.rotation.x=-l*.85,this.rightArm.rotation.x=l*.85,this.leftArm.rotation.z=.08,this.rightArm.rotation.z=-.08,this.bodyRig.rotation.x=Ct.lerp(this.bodyRig.rotation.x,i?.22:.09,t*10)}else this.leftLeg.rotation.x=Ct.lerp(this.leftLeg.rotation.x,0,t*10),this.rightLeg.rotation.x=Ct.lerp(this.rightLeg.rotation.x,0,t*10),this.leftArm.rotation.x=Ct.lerp(this.leftArm.rotation.x,Math.sin(e*2)*.04,t*8),this.rightArm.rotation.x=Ct.lerp(this.rightArm.rotation.x,-Math.sin(e*2)*.04,t*8),this.leftArm.rotation.z=.06,this.rightArm.rotation.z=-.06,this.bodyRig.rotation.x=Ct.lerp(this.bodyRig.rotation.x,0,t*10);this.bodyRig.rotation.z=Ct.lerp(this.bodyRig.rotation.z,0,t*10)}this._updateAtlasCharacter(t,e,n,i,s),this._updateWingTrails(t)}_updateCamera(t){const e=this.state==="glide"?64+this.flightBoost*10+(this.inUpdraft?4:0)+this.flightSpeedFactor*3:this.state==="ground"&&Math.hypot(this.velocity.x,this.velocity.z)>9?61:56;this.currentFov=Ct.lerp(this.currentFov,e,Math.min(1,t*5.5)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const n=this.position.y+(this.state==="glide"?1.85:1.5);this.camTarget.set(this.position.x,n,this.position.z);const i=Math.cos(this.camPitch)*this.camDist,s=Math.sin(this.camPitch)*this.camDist,r=this.camTarget.x+Math.sin(this.camYaw)*i,a=this.camTarget.z+Math.cos(this.camYaw)*i;let c=this.camTarget.y+s;const l=$t(r,a);c<l+.95&&(c=l+.95),this._tmpVec.set(r,c,a),this.currentCamPos.lerp(this._tmpVec,Math.min(1,t*12)),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.camTarget)}}function $u(o,t){let e=t-o;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Ga(o,t,e){return o+$u(o,t)*e}const j_=[{id:"valley",name:"翠风神庙",sub:"GALE VALLEY SHRINE",x:-16,z:-76},{id:"peak",name:"苍崖神庙",sub:"SKYCREST PEAK SHRINE",x:80,z:-28},{id:"lake",name:"镜湖神庙",sub:"MIRAGE LAKE SHRINE",x:-78,z:-26}],K_=[{id:"tower-ring",type:"ring",label:"发光石环",x:10,z:11},{id:"valley-arch",type:"pinwheel",label:"遗迹风车",x:-16,z:-50,yOffset:8.6},{id:"south-flower",type:"flower",label:"灵光金花",x:34,z:72,hops:[[29,64],[39,60]]},{id:"west-ring",type:"ring",label:"松林石阵",x:-44,z:58},{id:"east-pillar",type:"pinwheel",label:"断柱风车",x:64,z:-10,yOffset:5.5}];class Z_{constructor(t,e){this.scene=t,this.toonGradient=e,this.shrines=[],this.sprites=[],this.bursts=[],this._buildShrines(),this._buildSprites()}_buildShrines(){const t=Uc();t.repeat.set(2,2);const e=new he({color:"#464e5c",map:t,bumpMap:t,bumpScale:.22,roughness:.82,metalness:.14}),n=new he({color:"#707b8c",map:t,bumpMap:t,bumpScale:.18,roughness:.78,metalness:.12});j_.forEach(i=>{const s=$t(i.x,i.z),r=new Jt;r.position.set(i.x,s,i.z);const a=new G(new Zt(5.6,6.4,3.2,8),e);a.position.y=-1.35,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const c=new G(new Zt(5.2,5.8,.9,8),n);c.position.y=.25,c.receiveShadow=!0,c.castShadow=!0,r.add(c),gn(i.x,i.z,5.35,s-2.9,s+.7,!1);const l=new G(new Ge(2.85,7.6,4),e);l.position.y=4.2,l.rotation.y=Math.PI/4,l.castShadow=!0,l.receiveShadow=!0,r.add(l);for(let x=0;x<4;x++){const M=x*Math.PI/2,y=new G(new ue(.65,5.2,1.3),e);y.position.set(Math.cos(M)*2.1,3,Math.sin(M)*2.1),y.rotation.y=-M,y.rotation.z=.16,y.castShadow=!0,y.receiveShadow=!0,r.add(y)}const h=new he({color:"#ff9638",emissive:new tt("#ff8824"),emissiveIntensity:2.3,roughness:.25,metalness:.2});for(let x=0;x<4;x++){const M=x*Math.PI/2+Math.PI/4,y=new G(new ue(.18,4.6,.18),h);y.position.set(Math.cos(M)*1.45,3.3,Math.sin(M)*1.45),r.add(y)}const u=new G(new Xn(.85,0),h);u.position.y=9.2,r.add(u);const d=new G(new ue(.95,1.35,.95),e);d.position.set(0,1.1,3.5),d.castShadow=!0,d.receiveShadow=!0,r.add(d),Fc(i.x,s+1.1,i.z+3.5,1,1.4,1,!1);const f=new G(new Zt(.38,.38,.12,12),h);f.position.set(0,1.82,3.5),r.add(f);const m={uColor:{value:new tt("#ff9638")},uTime:{value:0},uIntensity:{value:1.55}},v=new ze({uniforms:m,transparent:!0,blending:Is,depthWrite:!1,side:we,vertexShader:`
          varying vec2 vUv;
          varying vec3 vNormalView;
          varying vec3 vViewDir;
          void main() {
            vUv = uv;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormalView = normalize(normalMatrix * normal);
            vViewDir = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          uniform vec3 uColor;
          uniform float uTime;
          uniform float uIntensity;
          varying vec2 vUv;
          varying vec3 vNormalView;
          varying vec3 vViewDir;
          void main() {
            // Soft Fresnel edge feathering: bright core, transparent silhouette edges
            float facing = abs(dot(normalize(vNormalView), normalize(vViewDir)));
            float core = pow(facing, 1.85);
            // Smooth vertical fade at bottom & top
            float vFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
            // Upward rising energy pulse bands
            float pulse = 0.72 + 0.28 * sin(vUv.y * 26.0 - uTime * 3.6);
            float alpha = core * vFade * pulse * 0.42;
            gl_FragColor = vec4(uColor * uIntensity * (0.75 + core * 0.85), alpha);
          }
        `}),g=new G(new Zt(.45,1.35,76,16,1,!0),v);g.position.y=43,r.add(g);const p=new fl("#ff8a2b",3,26);p.position.set(0,4.5,0),r.add(p),this.scene.add(r),gn(i.x,i.z,2.3,s,s+7.5,!1),this.shrines.push({...i,position:new P(i.x,s,i.z),interactPos:new P(i.x,s+1,i.z+3.5),activated:!1,group:r,crystal:u,runeMat:h,beamMat:v,beamUniforms:m,beam:g,glowLight:p})})}_buildSprites(){const t=Uc(),e=Gu(),n=qu(t),i=mo(823,2),s=new he({color:"#a8764a",map:e,roughness:.82,metalness:.04}),r=new he({color:"#ffe875",emissive:new tt("#ffcf3d"),emissiveIntensity:1.85,roughness:.25,metalness:.5}),a=new he({color:"#f26658",roughness:.65,side:we});K_.forEach(c=>{const l=$t(c.x,c.z),h=c.yOffset?l+c.yOffset:l,u=new Jt;u.position.set(c.x,h,c.z);let d=null,f=null;if(c.type==="ring"){for(let v=0;v<7;v++){const g=v/7*Math.PI*2,p=2.45,x=.56+v%3*.08,M=.62+(v+1)%3*.14,y=.52+(v+2)%3*.08,R=Math.cos(g)*p,w=Math.sin(g)*p,A=new G(i,n);A.position.set(R,M*.42,w),A.scale.set(x,M,y),A.rotation.set(0,g+v*.9,0),A.castShadow=!0,A.receiveShadow=!0,u.add(A),u.updateMatrixWorld(!0),zc(A.matrixWorld,i,!0)}f=new G(new Xn(.42,0),r),f.position.y=1.2,u.add(f)}else if(c.type==="pinwheel"){const v=new G(new Zt(.22,.3,.26,7),n);v.position.y=.08,v.castShadow=!0,u.add(v);const g=new G(new Zt(.06,.08,1.5,6),s);g.position.y=.75,g.castShadow=!0,u.add(g),d=new Jt,d.position.set(0,1.48,.14);const p=new G(new se(.09,8,8),r);d.add(p);for(let x=0;x<4;x++){const M=new Jt;M.rotation.z=x*Math.PI/2;const y=new G(new ue(.24,.62,.032),a);y.position.y=.34,y.rotation.y=.32,y.castShadow=!0,M.add(y),d.add(M)}u.add(d),f=d}else if(c.type==="flower"){f=new Jt;const v=new G(new Zt(.05,.06,.7,5),new lp({color:"#46a346",gradientMap:this.toonGradient}));v.position.y=.35,f.add(v);for(let g=0;g<5;g++){const p=g/5*Math.PI*2,x=new G(new se(.22,6,6),r);x.scale.set(1.2,.4,.8),x.position.set(Math.cos(p)*.28,.75,Math.sin(p)*.28),f.add(x)}u.add(f)}const m=this._createForestSpriteMesh();m.visible=!1,m.position.y=1.1,u.add(m),this.scene.add(u),this.sprites.push({...c,position:new P(c.x,h,c.z),found:!1,hopStage:0,group:u,marker:f,spinner:d,spriteMesh:m})})}_createForestSpriteMesh(){const t=new Jt,e=new he({color:"#8f653c",roughness:.86}),n=new he({color:"#78d44a",roughness:.62}),i=new tn({color:"#241a10"}),s=new G(new _i(.24,.34,4,8),e);t.add(s);const r=new G(new Zt(.32,.26,.08,6),n);r.rotation.x=Math.PI/2,r.position.set(0,.14,.24),t.add(r);for(const c of[-.09,.09]){const l=new G(new se(.035,6,6),i);l.position.set(c,.16,.29),t.add(l)}const a=new G(new Ge(.12,.34,5),n);return a.position.set(0,.52,0),a.rotation.z=.28,t.add(a),t}spawnCelebrationBurst(t,e="#52f2ff",n=34){const i=new Xn(.18,0),s=new tn({color:e}),r=[];for(let a=0;a<n;a++){const c=new G(i,s);c.position.copy(t).add(new P(0,1.2,0));const l=Math.random()*Math.PI*2,h=2.5+Math.random()*6.5;c.userData={vx:Math.cos(l)*h,vy:4.5+Math.random()*7.5,vz:Math.sin(l)*h,life:1.4+Math.random()*.8},this.scene.add(c),r.push(c)}this.bursts.push(r)}checkProximity(t,e,n){let i=null;for(const s of this.shrines){if(s.activated)continue;if(Math.hypot(t.x-s.position.x,t.z-s.position.z)<6.8&&Math.abs(t.y-s.position.y)<4.5){i={kind:"shrine",target:s,text:`激活 ${s.name}`};break}}for(const s of this.sprites){if(s.found)continue;const r=t.distanceTo(s.position);if(s.type==="flower"&&r<2.6)if(s.hopStage<s.hops.length){const[a,c]=s.hops[s.hopStage];s.hopStage++;const l=$t(a,c);s.position.set(a,l,c),s.group.position.copy(s.position),this.spawnCelebrationBurst(s.position,"#ffe566",14),e.playFlowerHop();continue}else{this._revealSprite(s,e,n);continue}r<3.4&&!i&&(i={kind:"sprite",target:s,text:`调查 ${s.label}`})}return i}activateShrine(t,e){return t.activated?!1:(t.activated=!0,t.runeMat.color.set("#5ef4ff"),t.runeMat.emissive.set("#38ecff"),t.runeMat.emissiveIntensity=2.6,t.beamUniforms.uColor.value.set("#44f2ff"),t.beamUniforms.uIntensity.value=1.25,t.glowLight.color.set("#44f2ff"),this.spawnCelebrationBurst(t.position.clone().add(new P(0,2.5,0)),"#44f2ff",42),e.playShrineActivate(),!0)}_revealSprite(t,e,n){return t.found?!1:(t.found=!0,t.marker&&t.type!=="pinwheel"&&(t.marker.visible=!1),t.spriteMesh.visible=!0,this.spawnCelebrationBurst(t.position,"#a8ff60",28),e.playSpriteFound(),n&&n(t),!0)}interact(t,e,n,i){t&&(t.kind==="shrine"?this.activateShrine(t.target,e)&&n&&n(t.target):t.kind==="sprite"&&this._revealSprite(t.target,e,i))}getActivatedShrineCount(){return this.shrines.filter(t=>t.activated).length}getFoundSpriteCount(){return this.sprites.filter(t=>t.found).length}update(t,e){for(const n of this.shrines)n.crystal.rotation.y=e*(n.activated?2.4:1.1),n.crystal.position.y=9.2+Math.sin(e*2.2+n.x)*.35,n.beam.rotation.y=e*.4,n.beamUniforms.uTime.value=e;for(const n of this.sprites)n.spinner&&(n.spinner.rotation.z=e*5.2),n.marker&&n.type==="ring"&&!n.found&&(n.marker.rotation.y=e*2.6,n.marker.position.y=1.2+Math.sin(e*3.4)*.25),n.marker&&n.type==="flower"&&!n.found&&(n.marker.rotation.y=e*1.4,n.marker.scale.setScalar(1+Math.sin(e*4.5)*.08)),n.found&&(n.spriteMesh.position.y=1.25+Math.sin(e*3.6+n.x)*.22,n.spriteMesh.rotation.y=Math.sin(e*1.8)*.5);for(let n=this.bursts.length-1;n>=0;n--){const i=this.bursts[n];let s=0;for(let r=i.length-1;r>=0;r--){const a=i[r];if(a.userData.life-=t,a.userData.life<=0){this.scene.remove(a),i.splice(r,1);continue}s++,a.userData.vy-=11.5*t,a.position.x+=a.userData.vx*t,a.position.y+=a.userData.vy*t,a.position.z+=a.userData.vz*t,a.rotation.x+=t*4,a.rotation.y+=t*5,a.scale.setScalar(Math.min(1,a.userData.life))}s===0&&this.bursts.splice(n,1)}}}class $_{constructor(){this.ctx=null,this.muted=!1,this.windGain=null,this.windFilter=null,this.pianoTimer=3.5,this.ready=!1}init(){if(this.ready){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.72,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);let s=0;for(let a=0;a<e;a++){const c=Math.random()*2-1;s=(s+.04*c)/1.04,i[a]=s*3}const r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=1.4,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.04,r.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),r.start(),this.noiseBuffer=n,this.ready=!0}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.06),this.muted}updateWind(t,e,n){if(!this.ready||!this.ctx||!this.windGain)return;const i=this.ctx.currentTime,s=Math.max(0,Math.min(1,t/45)),r=Math.max(0,Math.min(1,e/14)),a=.025+s*.045+r*.095+(n?.08:0),c=260+s*260+r*520+(n?480:0);this.windGain.gain.setTargetAtTime(a,i,.12),this.windFilter.frequency.setTargetAtTime(c,i,.12)}updateAmbience(t){!this.ready||this.muted||!this.ctx||this.ctx.state!=="running"||(this.pianoTimer-=t,this.pianoTimer<=0&&(this.pianoTimer=5.5+Math.random()*6.5,this._playAmbientPianoPhrase()))}_playAmbientPianoPhrase(){const t=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99],e=2+Math.floor(Math.random()*2);let n=Math.floor(Math.random()*(t.length-2));for(let i=0;i<e;i++){const s=t[Math.max(0,Math.min(t.length-1,n))];this._playTone(s,"triangle",.055,1.9,i*.42),this._playTone(s*2,"sine",.015,1.2,i*.42),n+=Math.random()<.5?1:-1}}_playTone(t,e,n,i,s=0){if(!this.ready||!this.ctx||this.muted)return;const r=this.ctx.currentTime+s,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=e,a.frequency.setValueAtTime(t,r),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(n,r+.018),c.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(c),c.connect(this.master),a.start(r),a.stop(r+i+.04)}playFootstep(t){this._playTone(t?145+Math.random()*25:115+Math.random()*20,"triangle",.05,.07)}playJump(){if(!this.ready||!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(420,t+.14),n.gain.setValueAtTime(.09,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.18)}playLand(){this._playTone(92,"sine",.09,.12)}playClimbGrab(){this._playTone(170,"triangle",.06,.08)}playGliderOpen(){if(!this.ready||!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(540,t+.18),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.26)}playGliderClose(){this._playTone(230,"sine",.06,.1)}playShrineActivate(){[293.66,440,587.33,739.99,880,1174.66].forEach((e,n)=>{this._playTone(e,"sine",.11,2.2,n*.11),this._playTone(e*.5,"triangle",.06,2.5,n*.11)})}playSpriteFound(){[523.25,659.25,783.99,1046.5,1318.5].forEach((e,n)=>{this._playTone(e,"triangle",.13,.42,n*.085),this._playTone(e*2,"sine",.04,.3,n*.085)})}playFlowerHop(){this._playTone(680,"sine",.1,.22),this._playTone(910,"sine",.08,.24,.08)}_playFilteredNoise(t,e,n,i,s=0,r="bandpass",a=null){if(!this.ready||!this.ctx||this.muted||!this.noiseBuffer)return;const c=this.ctx.currentTime+s,l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;const h=this.ctx.createBiquadFilter();h.type=r,h.frequency.setValueAtTime(t,c),a!==null&&h.frequency.exponentialRampToValueAtTime(Math.max(40,a),c+i),h.Q.value=e;const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+Math.min(.03,i*.25)),u.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),h.connect(u),u.connect(this.master),l.start(c,Math.random()*1.2),l.stop(c+i+.05)}playWaterSplash(t=1){if(!this.ready||!this.ctx||this.muted)return;const e=Math.max(.45,Math.min(1.6,t));this._playTone(135*e,"sine",.14*e,.22),this._playFilteredNoise(950,1.1,.22*e,.48,0,"bandpass",280),this._playFilteredNoise(2400,.8,.11*e,.34,.03,"highpass",900);for(let n=0;n<3;n++){const i=this.ctx.currentTime+.08+n*.07,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine";const a=320+Math.random()*240;s.frequency.setValueAtTime(a,i),s.frequency.exponentialRampToValueAtTime(a*1.9,i+.08),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.045*e,i+.015),r.gain.exponentialRampToValueAtTime(1e-4,i+.09),s.connect(r),r.connect(this.master),s.start(i),s.stop(i+.11)}}playSwimStroke(t=!1,e=!1){if(!(!this.ready||!this.ctx||this.muted))if(t){this._playFilteredNoise(260,1.8,e?.12:.08,.34,0,"lowpass",140);const n=this.ctx.currentTime+.04,i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine";const r=260+Math.random()*180;i.frequency.setValueAtTime(r,n),i.frequency.exponentialRampToValueAtTime(r*2.1,n+.09),s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.04,n+.02),s.gain.exponentialRampToValueAtTime(1e-4,n+.1),i.connect(s),s.connect(this.master),i.start(n),i.stop(n+.12)}else this._playFilteredNoise(e?1150:780,1.3,e?.14:.09,.28,0,"bandpass",340),this._playTone(150+Math.random()*40,"sine",.035,.12,.02)}playDuckQuack(t=1){if(!this.ready||!this.ctx||this.muted)return;const e=Math.max(.15,Math.min(1,t));for(let n=0;n<2;n++){const i=this.ctx.currentTime+n*.21,s=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();s.type="sawtooth";const c=340+Math.random()*55;s.frequency.setValueAtTime(c*1.15,i),s.frequency.exponentialRampToValueAtTime(c*.78,i+.14),r.type="bandpass",r.frequency.setValueAtTime(1150,i),r.frequency.exponentialRampToValueAtTime(720,i+.14),r.Q.value=3.2,a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.11*e,i+.02),a.gain.exponentialRampToValueAtTime(1e-4,i+.15),s.connect(r),r.connect(a),a.connect(this.master),s.start(i),s.stop(i+.17)}}playBoarGrunt(t=1){if(!this.ready||!this.ctx||this.muted)return;const e=Math.max(.15,Math.min(1,t));for(let n=0;n<2;n++){const i=this.ctx.currentTime+n*.18,s=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(125+Math.random()*20,i),s.frequency.exponentialRampToValueAtTime(72,i+.13),r.type="lowpass",r.frequency.value=420,a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.14*e,i+.025),a.gain.exponentialRampToValueAtTime(1e-4,i+.14),s.connect(r),r.connect(a),a.connect(this.master),s.start(i),s.stop(i+.16)}}playBirdChirp(t=1){if(!this.ready||!this.ctx||this.muted)return;const e=Math.max(.15,Math.min(1,t));[1750+Math.random()*350,2280+Math.random()*420,1980+Math.random()*300].forEach((i,s)=>{const r=this.ctx.currentTime+s*.095,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(i*.88,r),a.frequency.exponentialRampToValueAtTime(i*1.18,r+.055),a.frequency.exponentialRampToValueAtTime(i*.96,r+.085),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.065*e,r+.015),c.gain.exponentialRampToValueAtTime(1e-4,r+.09),a.connect(c),c.connect(this.master),a.start(r),a.stop(r+.11)})}playSmallSqueak(t=1){if(!this.ready||!this.ctx||this.muted)return;const e=Math.max(.15,Math.min(1,t));for(let n=0;n<2;n++){const i=this.ctx.currentTime+n*.11,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle";const a=1350+Math.random()*450;s.frequency.setValueAtTime(a,i),s.frequency.exponentialRampToValueAtTime(a*1.45,i+.05),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.055*e,i+.012),r.gain.exponentialRampToValueAtTime(1e-4,i+.075),s.connect(r),r.connect(this.master),s.start(i),s.stop(i+.09)}}playFeedChime(){[587.33,739.99,880,1174.66].forEach((e,n)=>{this._playTone(e,"triangle",.085,.32,n*.065)})}}const J_=24,Wh=2*Math.PI*J_,Q_=18,Xh=2*Math.PI*Q_;class ty{constructor(){this.staminaWrap=document.getElementById("stamina-wrap"),this.staminaRing=document.getElementById("stamina-ring"),this.staminaExtra=document.getElementById("stamina-extra"),this.shrineCountEl=document.getElementById("shrine-count"),this.spriteCountEl=document.getElementById("sprite-count"),this.timeLabelEl=document.getElementById("time-label"),this.interactPrompt=document.getElementById("interact-prompt"),this.interactText=document.getElementById("interact-text"),this.stateBadge=document.getElementById("state-badge"),this.toastBanner=document.getElementById("toast-banner"),this.toastSub=document.getElementById("toast-sub"),this.toastTitle=document.getElementById("toast-title"),this.toastDesc=document.getElementById("toast-desc"),this.reticle=document.getElementById("reticle"),this.compassTrack=document.getElementById("compass-track"),this.compassMarkers=document.getElementById("compass-markers"),this.startOverlay=document.getElementById("start-overlay"),this.victoryOverlay=document.getElementById("victory-overlay"),this.victorySummary=document.getElementById("victory-summary"),this.staminaRing.style.strokeDasharray=`${Wh}`,this.staminaExtra.style.strokeDasharray=`${Xh}`,this.staminaVisibleTimer=0,this.toastTimer=0,this._projVec=new P,this._initCompassLabels()}_initCompassLabels(){this.cardinals=[{deg:0,label:"N",major:!0},{deg:45,label:"NE",major:!1},{deg:90,label:"E",major:!0},{deg:135,label:"SE",major:!1},{deg:180,label:"S",major:!0},{deg:225,label:"SW",major:!1},{deg:270,label:"W",major:!0},{deg:315,label:"NW",major:!1}],this.cardinalEls=this.cardinals.map(t=>{const e=document.createElement("span");return e.className=t.major?"compass-cardinal major":"compass-cardinal",e.textContent=t.label,this.compassTrack.appendChild(e),e})}hideStartOverlay(){this.startOverlay.classList.add("hidden")}setPointerLocked(t){this.reticle.classList.toggle("hidden",!t)}setTimeLabel(t){this.timeLabelEl.textContent=t}updateCounts(t,e,n,i){this.shrineCountEl.textContent=`${t} / ${e}`,this.spriteCountEl.textContent=`${n} / ${i}`}showToast(t,e,n,i=3.6){this.toastSub.textContent=t,this.toastTitle.textContent=e,this.toastDesc.textContent=n,this.toastBanner.classList.remove("hidden"),this.toastTimer=i}showVictory(t,e){this.victorySummary.textContent=`全部 3 座古代神庙已点亮！当前已寻觅 ${t} / ${e} 位森之精灵，可继续乘风探索整片高地。`,this.victoryOverlay.classList.remove("hidden")}hideVictory(){this.victoryOverlay.classList.add("hidden")}update(t,e,n,i,s){if(this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.toastBanner.classList.add("hidden")),e.stamina>=e.maxStamina-.2&&!e.exhausted?this.staminaVisibleTimer>0&&(this.staminaVisibleTimer-=t):this.staminaVisibleTimer=1.4,this.staminaVisibleTimer>0){this.staminaWrap.classList.remove("hidden"),this._projVec.copy(e.position).add(new P(0,1.55,0)),this._projVec.project(n);const m=(this._projVec.x*.5+.5)*window.innerWidth+52,v=(-this._projVec.y*.5+.5)*window.innerHeight-16,g=Math.max(46,Math.min(window.innerWidth-46,m)),p=Math.max(84,Math.min(window.innerHeight-84,v));this.staminaWrap.style.transform=`translate(${g-30}px, ${p-30}px)`;const x=Math.max(0,Math.min(1,e.stamina/e.baseMaxStamina));this.staminaRing.style.strokeDashoffset=`${Wh*(1-x)}`;const M=Math.max(1,e.maxStamina-e.baseMaxStamina),y=e.maxStamina>e.baseMaxStamina,R=Math.max(0,e.stamina-e.baseMaxStamina),w=y?Math.min(1,R/M):0;this.staminaExtra.style.opacity=y?"1":"0",this.staminaExtra.style.strokeDashoffset=`${Xh*(1-w)}`;const A=e.exhausted||e.stamina<25;this.staminaWrap.classList.toggle("low",A)}else this.staminaWrap.classList.add("hidden");s?(this.interactText.textContent=s.text,this.interactPrompt.classList.remove("hidden")):this.interactPrompt.classList.add("hidden");let a="";e.state==="glide"?a=e.flightBoost>.35?"高速自由飞翔 · 鼠标控制上下左右 · S 缓升 · Space 收起":e.inUpdraft?"上升气流 · 自由飞翔":"自由飞翔 · 鼠标控制上下左右 · Shift 加速 · S 缓升 · Space 收起":e.state==="climb"?a="攀爬中 · Space 跃升 · C 松手":e.state==="swim"?a=e.submerged?"水下潜泳 · Space 上浮 · Shift 加速":"水面游泳 · C/Ctrl 潜入水下 · Shift 加速":e.exhausted&&(a="精力耗尽 · 恢复中"),a?(this.stateBadge.textContent=a,this.stateBadge.classList.remove("hidden")):this.stateBadge.classList.add("hidden");const c=-Math.sin(e.camYaw),l=-Math.cos(e.camYaw);let h=Math.atan2(c,-l)*180/Math.PI;h<0&&(h+=360);const u=this.compassTrack.clientWidth||340,d=140,f=m=>{let v=m-h;for(;v>180;)v-=360;for(;v<-180;)v+=360;return v};this.cardinals.forEach((m,v)=>{const g=f(m.deg),p=this.cardinalEls[v];if(Math.abs(g)<=d*.55){const x=u/2+g/d*u;p.style.left=`${x}px`,p.style.opacity=`${Math.max(0,1-Math.abs(g)/(d*.55))}`}else p.style.opacity="0"}),this.shrineMarkerEls||(this.shrineMarkerEls=i.shrines.map(m=>{const v=document.createElement("span");return v.className="compass-shrine",v.textContent="◆",v.title=m.name,this.compassMarkers.appendChild(v),v})),i.shrines.forEach((m,v)=>{const g=m.position.x-e.position.x,p=m.position.z-e.position.z;let x=Math.atan2(g,-p)*180/Math.PI;x<0&&(x+=360);const M=f(x),y=this.shrineMarkerEls[v];y.classList.toggle("done",m.activated);const R=Math.max(-d*.48,Math.min(d*.48,M)),w=u/2+R/d*u;y.style.left=`${w}px`,y.style.opacity=Math.abs(M)>d*.48?"0.45":"1"})}}const Hs=[{label:"晨光",topColor:new tt("#226ed4"),horizonColor:new tt("#c7ebfa"),bottomColor:new tt("#90c7e8"),fogColor:new tt("#c2e5f5"),sunColor:new tt("#fff9ed"),sunDir:new P(-.76,.5,-.42).normalize(),sunIntensity:3.65,hemiSky:new tt("#8bc4f7"),hemiGround:new tt("#2e4028"),hemiIntensity:.5,bounceColor:new tt("#8ac0f0"),bounceIntensity:.26,envIntensity:.42,grassTip:new tt("#9cd64c"),grassBase:new tt("#245423"),starVis:0,cloudTop:new tt("#ffffff"),cloudBottom:new tt("#8daed4"),moteColor:new tt("#fff8d6"),bloomStrength:.3,hazeStrength:.24,hazeColor:new tt("#fff0cc")},{label:"落日",topColor:new tt("#24386c"),horizonColor:new tt("#f79656"),bottomColor:new tt("#c96a4a"),fogColor:new tt("#e8a478"),sunColor:new tt("#ffae58"),sunDir:new P(-.84,.23,-.49).normalize(),sunIntensity:3.85,hemiSky:new tt("#f2ae7e"),hemiGround:new tt("#2d201c"),hemiIntensity:.42,bounceColor:new tt("#7a74c4"),bounceIntensity:.24,envIntensity:.36,grassTip:new tt("#d8b24c"),grassBase:new tt("#2e401e"),starVis:.24,cloudTop:new tt("#ffd8b0"),cloudBottom:new tt("#6a5070"),moteColor:new tt("#ffe08c"),bloomStrength:.42,hazeStrength:.36,hazeColor:new tt("#ffaa5e")},{label:"星夜",topColor:new tt("#081229"),horizonColor:new tt("#163055"),bottomColor:new tt("#0d1c33"),fogColor:new tt("#152b4a"),sunColor:new tt("#bddcff"),sunDir:new P(-.66,.62,-.42).normalize(),sunIntensity:1.75,hemiSky:new tt("#345b8f"),hemiGround:new tt("#0f1d17"),hemiIntensity:.32,bounceColor:new tt("#3567a3"),bounceIntensity:.2,envIntensity:.26,grassTip:new tt("#45865a"),grassBase:new tt("#122a1e"),starVis:1,cloudTop:new tt("#6484ad"),cloudBottom:new tt("#192a42"),moteColor:new tt("#a6ff9e"),bloomStrength:.54,hazeStrength:.18,hazeColor:new tt("#3f6ba0")}],yi=document.getElementById("game-canvas"),Re=new Ax({canvas:yi,antialias:!0,powerPreference:"high-performance"}),xl=Math.min(window.devicePixelRatio,2);Re.setPixelRatio(xl);Re.setSize(window.innerWidth,window.innerHeight);Re.shadowMap.enabled=!0;Re.shadowMap.type=$h;Re.toneMapping=Qh;Re.toneMappingExposure=1.06;const We=new Po;We.fog=new sl("#b8dff4",135,345);const Je=new _n(56,window.innerWidth/window.innerHeight,.25,600);function ey(o){const t=new Lc(Re),e=new Po,n=new se(20,20,14),i=new ze({side:hn,uniforms:{uTop:{value:o.topColor},uHor:{value:o.horizonColor},uGnd:{value:o.hemiGround},uSunDir:{value:o.sunDir},uSunCol:{value:o.sunColor}},vertexShader:"varying vec3 vPos; void main() { vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uHor;
      uniform vec3 uGnd;
      uniform vec3 uSunDir;
      uniform vec3 uSunCol;
      varying vec3 vPos;
      void main() {
        vec3 d = normalize(vPos);
        vec3 sky = mix(uHor, uTop, pow(max(d.y, 0.0), 0.55));
        float sunGlow = pow(max(dot(d, normalize(uSunDir)), 0.0), 10.0);
        sky += uSunCol * sunGlow * 0.65;
        vec3 col = d.y >= 0.0 ? sky : mix(uHor * 0.85, uGnd, min(-d.y * 2.5, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `});e.add(new G(n,i));const s=t.fromScene(e,.04);return t.dispose(),n.dispose(),i.dispose(),s.texture}const Ju=Hs.map(o=>ey(o));We.environment=Ju[0];We.environmentIntensity=Hs[0].envIntensity;const br=new Sp("#8bc4f7","#2e4028",.5);We.add(br);const qe=new pl("#fff9ed",3.65);qe.castShadow=!0;qe.shadow.mapSize.set(4096,4096);qe.shadow.camera.near=6;qe.shadow.camera.far=235;const No=68,ws=No*2/4096;qe.shadow.camera.left=-No;qe.shadow.camera.right=No;qe.shadow.camera.top=No;qe.shadow.camera.bottom=-No;qe.shadow.bias=-42e-5;qe.shadow.normalBias=.068;We.add(qe);We.add(qe.target);const wo=new pl("#8ac0f0",.26);wo.castShadow=!1;We.add(wo);let mr=!0,go=!0;function Fr(o,t){const e=new ll(o,t);return e.type=Oi,e.format=es,new bi(o,t,{minFilter:He,magFilter:He,type:Vi,depthTexture:e})}function zr(o,t){return new bi(o,t,{minFilter:He,magFilter:He,type:Vi,depthBuffer:!1})}let Kn=Math.max(1,Math.floor(window.innerWidth*xl)),Zn=Math.max(1,Math.floor(window.innerHeight*xl)),fi=Fr(Kn,Zn),Vc=Math.max(1,Math.floor(Kn*.7)),Gc=Math.max(1,Math.floor(Zn*.7)),So=Fr(Vc,Gc),pi=Math.max(1,Math.floor(Kn*.25)),mi=Math.max(1,Math.floor(Zn*.25)),bo=zr(pi,mi),To=zr(pi,mi);const _l=new ln(2,2),Ha=new Xr(-1,1,1,-1,0,1),yl=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Hc={tColor:{value:fi.texture},uTexel:{value:new It(1/pi,1/mi)},uThreshold:{value:1.08}},Qu=new Po;Qu.add(new G(_l,new ze({uniforms:Hc,depthTest:!1,depthWrite:!1,vertexShader:yl,fragmentShader:`
        uniform sampler2D tColor;
        uniform vec2 uTexel;
        uniform float uThreshold;
        varying vec2 vUv;

        vec3 sanitizeHDR(vec3 c) {
          float r = (c.r >= 0.0 && c.r < 65000.0) ? c.r : 0.0;
          float g = (c.g >= 0.0 && c.g < 65000.0) ? c.g : 0.0;
          float b = (c.b >= 0.0 && c.b < 65000.0) ? c.b : 0.0;
          return vec3(r, g, b);
        }

        vec3 extractBright(vec2 uv) {
          vec3 c = sanitizeHDR(texture2D(tColor, clamp(uv, vec2(0.002), vec2(0.998))).rgb);
          float lum = max(c.r, max(c.g, c.b));
          float soft = smoothstep(uThreshold - 0.18, uThreshold + 0.52, lum);
          return c * soft * clamp((lum - (uThreshold - 0.2)) / max(lum, 0.001), 0.0, 1.5);
        }

        void main() {
          vec3 sum = extractBright(vUv) * 0.227027;
          sum += (extractBright(vUv + vec2(uTexel.x * 1.3846, 0.0)) + extractBright(vUv - vec2(uTexel.x * 1.3846, 0.0))) * 0.316216;
          sum += (extractBright(vUv + vec2(uTexel.x * 3.2308, 0.0)) + extractBright(vUv - vec2(uTexel.x * 3.2308, 0.0))) * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `})));const Wc={tBloom:{value:bo.texture},uTexel:{value:new It(1/pi,1/mi)}},td=new Po;td.add(new G(_l,new ze({uniforms:Wc,depthTest:!1,depthWrite:!1,vertexShader:yl,fragmentShader:`
        uniform sampler2D tBloom;
        uniform vec2 uTexel;
        varying vec2 vUv;

        void main() {
          vec3 sum = texture2D(tBloom, vUv).rgb * 0.227027;
          sum += (texture2D(tBloom, clamp(vUv + vec2(0.0, uTexel.y * 1.3846), 0.002, 0.998)).rgb
                + texture2D(tBloom, clamp(vUv - vec2(0.0, uTexel.y * 1.3846), 0.002, 0.998)).rgb) * 0.316216;
          sum += (texture2D(tBloom, clamp(vUv + vec2(0.0, uTexel.y * 3.2308), 0.002, 0.998)).rgb
                + texture2D(tBloom, clamp(vUv - vec2(0.0, uTexel.y * 3.2308), 0.002, 0.998)).rgb) * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `})));const ed=new Po,Ue={tColor:{value:fi.texture},tDepth:{value:fi.depthTexture},tBloom:{value:To.texture},uResolution:{value:new It(Kn,Zn)},uNear:{value:Je.near},uFar:{value:Je.far},uFocusDist:{value:122},uBlurRange:{value:210},uMaxBlur:{value:1.95},uDofEnabled:{value:1},uCineEnabled:{value:1},uBloomStrength:{value:.38},uHazeStrength:{value:.34},uHazeColor:{value:new tt("#ffe5b4")},uSunDir:{value:new P(.62,.62,-.48).normalize()},uSunColor:{value:new tt("#fff9ed")},uSunFlareStrength:{value:1},uCamForward:{value:new P(0,0,-1)},uCamRight:{value:new P(1,0,0)},uCamUp:{value:new P(0,1,0)},uTanHalfFov:{value:Math.tan(Ct.degToRad(56*.5))},uAspect:{value:window.innerWidth/window.innerHeight},uUnderwater:{value:0},uFlightBoost:{value:0},uTime:{value:0}},ny=new ze({uniforms:Ue,depthTest:!1,depthWrite:!1,vertexShader:yl,fragmentShader:`
    uniform sampler2D tColor;
    uniform sampler2D tDepth;
    uniform sampler2D tBloom;
    uniform vec2 uResolution;
    uniform float uNear;
    uniform float uFar;
    uniform float uFocusDist;
    uniform float uBlurRange;
    uniform float uMaxBlur;
    uniform float uDofEnabled;
    uniform float uCineEnabled;
    uniform float uBloomStrength;
    uniform float uHazeStrength;
    uniform vec3 uHazeColor;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform float uSunFlareStrength;
    uniform vec3 uCamForward;
    uniform vec3 uCamRight;
    uniform vec3 uCamUp;
    uniform float uTanHalfFov;
    uniform float uAspect;
    uniform float uUnderwater;
    uniform float uFlightBoost;
    uniform float uTime;

    varying vec2 vUv;

    float getLinearDepth(vec2 uv) {
      float z = texture2D(tDepth, uv).x;
      float ndc = z * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - ndc * (uFar - uNear));
    }

    vec3 acesToneMap(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    vec3 sanitizeColor(vec3 c) {
      float r = (c.r >= 0.0 && c.r < 65000.0) ? c.r : 0.0;
      float g = (c.g >= 0.0 && c.g < 65000.0) ? c.g : 0.0;
      float b = (c.b >= 0.0 && c.b < 65000.0) ? c.b : 0.0;
      return vec3(r, g, b);
    }

    void main() {
      vec3 centerCol = sanitizeColor(texture2D(tColor, vUv).rgb);
      float centerDepth = getLinearDepth(vUv);
      vec2 texel = 1.0 / uResolution;

      // 1. Far-only cinematic Bokeh Depth of Field (near & mid world stay 100% razor sharp!)
      float coc = clamp((centerDepth - uFocusDist) / uBlurRange, 0.0, 1.0);
      coc = coc * coc * uDofEnabled;

      vec3 col = centerCol;
      if (coc > 0.015) {
        float radius = coc * uMaxBlur;
        vec3 acc = centerCol;
        float wSum = 1.0;

        const float GOLDEN = 2.39996323;
        for (int i = 1; i <= 12; i++) {
          float fi = float(i);
          float r = sqrt(fi / 12.0) * radius;
          float a = fi * GOLDEN;
          vec2 offset = vec2(cos(a), sin(a)) * r * texel;
          vec2 sUv = clamp(vUv + offset, vec2(0.001), vec2(0.999));

          float sDepth = getLinearDepth(sUv);
          float sCoc = clamp((sDepth - uFocusDist) / uBlurRange, 0.0, 1.0);
          float w = smoothstep(0.0, 0.25, sCoc);
          if (w > 0.001) {
            acc += sanitizeColor(texture2D(tColor, sUv).rgb) * w;
            wSum += w;
          }
        }
        col = acc / wSum;
      }

      if (uCineEnabled > 0.5) {
        // 2. Lightweight 6-tap Depth Contact AO (deepens pillar bases, terrace corners, rock seams & foot contact!)
        if (centerDepth < 72.0) {
          float aoOcc = 0.0;
          float aoRad = mix(2.8, 1.4, clamp(centerDepth / 55.0, 0.0, 1.0));
          float rangeThreshold = 0.22 + centerDepth * 0.025;
          for (int k = 0; k < 6; k++) {
            float ang = float(k) * 1.0471975;
            vec2 oUv = clamp(vUv + vec2(cos(ang), sin(ang)) * aoRad * texel, vec2(0.002), vec2(0.998));
            float nDepth = getLinearDepth(oUv);
            float dz = centerDepth - nDepth;
            if (dz > 0.04 && dz < rangeThreshold) {
              aoOcc += (1.0 - dz / rangeThreshold);
            }
          }
          float aoFade = 1.0 - smoothstep(45.0, 72.0, centerDepth);
          float ao = 1.0 - clamp((aoOcc / 6.0) * 0.42 * aoFade, 0.0, 0.24);
          col *= ao;
        }

        // 3. Depth-aware Mie Sun In-Scattering Aerial Haze (unifies sunlit peaks, valleys & sky!)
        if (centerDepth < uFar * 0.92) {
          vec2 ndcPos = vUv * 2.0 - 1.0;
          vec3 rayDir = normalize(
            uCamForward
            + uCamRight * (ndcPos.x * uTanHalfFov * uAspect)
            + uCamUp * (ndcPos.y * uTanHalfFov)
          );
          float sunAlign = pow(max(dot(rayDir, normalize(uSunDir)), 0.0), 5.0);
          float distFactor = smoothstep(44.0, 240.0, centerDepth);
          col += uHazeColor * sunAlign * distFactor * uHazeStrength;
        }

        // 4. Add Selective 1/4-res HDR Bloom (glowing Sheikah runes, braziers, shrine beacons, sun glint!)
        vec3 bloom = sanitizeColor(texture2D(tBloom, vUv).rgb);
        col += bloom * uBloomStrength;

        // 4a. Physically Depth-Occluded Grand Sun Iridescent Halo & Prismatic Optical Lens Flare!
        if (uSunFlareStrength > 0.02 && uUnderwater < 0.5) {
          vec3 sunDirN = normalize(uSunDir);
          float sunFwd = dot(sunDirN, uCamForward);
          if (sunFwd > 0.10) {
            vec2 sunNdc = vec2(
              dot(sunDirN, uCamRight) / (sunFwd * uTanHalfFov * uAspect),
              dot(sunDirN, uCamUp) / (sunFwd * uTanHalfFov)
            );
            vec2 sunUv = sunNdc * 0.5 + 0.5;
            float edgeFade = smoothstep(1.38, 0.74, max(abs(sunNdc.x), abs(sunNdc.y)));
            float lookAlign = smoothstep(0.16, 0.86, sunFwd);
            if (edgeFade > 0.001 && lookAlign > 0.001) {
              // 5-tap depth visibility so mountains, watchtower & dense tree trunks occlude the sun naturally!
              float sunVis = 0.0;
              vec2 cSunUv = clamp(sunUv, vec2(0.004), vec2(0.996));
              sunVis += step(uFar * 0.78, getLinearDepth(cSunUv));
              sunVis += step(uFar * 0.78, getLinearDepth(clamp(cSunUv + vec2(0.014, 0.0), vec2(0.004), vec2(0.996))));
              sunVis += step(uFar * 0.78, getLinearDepth(clamp(cSunUv - vec2(0.014, 0.0), vec2(0.004), vec2(0.996))));
              sunVis += step(uFar * 0.78, getLinearDepth(clamp(cSunUv + vec2(0.0, 0.018), vec2(0.004), vec2(0.996))));
              sunVis += step(uFar * 0.78, getLinearDepth(clamp(cSunUv - vec2(0.0, 0.018), vec2(0.004), vec2(0.996))));
              sunVis *= 0.2;

              float flareAmt = sunVis * edgeFade * lookAlign * uSunFlareStrength;
              if (flareAmt > 0.002) {
                vec2 aspectVec = vec2(uAspect, 1.0);
                vec2 p = (vUv - sunUv) * aspectVec;
                float d = length(p);
                float ang = atan(p.y, p.x);

                // (i) Warm blazing sunburst + prismatic diffraction rays + horizontal anamorphic streak
                float coreGlow = exp(-d * 4.4) * 0.42 + exp(-d * 14.0) * 0.55;
                float spike6 = pow(clamp(0.5 + 0.5 * cos(ang * 6.0 + 0.22), 1e-4, 1.0), 14.0);
                float spike12 = pow(clamp(0.5 + 0.5 * cos(ang * 12.0 - 0.15), 1e-4, 1.0), 22.0);
                float starburst = (spike6 * 0.55 + spike12 * 0.40) * exp(-d * 3.6);
                float anamorphic = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 2.1) * 0.34;
                vec3 flareCol = uSunColor * (coreGlow + starburst * 0.72)
                              + mix(uSunColor, vec3(0.70, 0.92, 1.0), 0.45) * anamorphic;

                // (ii) Large luminous iridescent rainbow halo ring around the sun (R/G/B spectral split!)
                float rRing = exp(-pow((d - 0.295) * 24.0, 2.0));
                float gRing = exp(-pow((d - 0.278) * 24.0, 2.0));
                float bRing = exp(-pow((d - 0.261) * 24.0, 2.0));
                float ringMod = 0.72 + 0.28 * sin(ang * 4.0 + uTime * 0.5);
                flareCol += vec3(rRing * 1.08, gRing * 0.96, bRing * 1.16) * ringMod * 0.30;

                // (iii) Chromatic optical lens ghosts gliding along the sun-to-center diagonal axis
                vec2 axis = vec2(0.5) - sunUv;

                // Ghost 1: Warm golden-peach soft bokeh near sun
                vec2 g1p = (vUv - (sunUv + axis * 0.36)) * aspectVec;
                float g1 = smoothstep(0.068, 0.015, length(g1p));
                flareCol += vec3(1.0, 0.78, 0.42) * g1 * 0.18;

                // Ghost 2: Iridescent cyan-mint optical ring
                vec2 g2p = (vUv - (sunUv + axis * 0.68)) * aspectVec;
                float g2d = length(g2p);
                float g2 = exp(-pow((g2d - 0.095) * 42.0, 2.0)) * 0.30 + smoothstep(0.095, 0.02, g2d) * 0.06;
                flareCol += vec3(0.42, 0.96, 0.88) * g2 * 0.72;

                // Ghost 3: Jewel-like magenta-violet disc past center
                vec2 g3p = (vUv - (sunUv + axis * 1.24)) * aspectVec;
                float g3d = length(g3p);
                float g3 = smoothstep(0.055, 0.012, g3d);
                flareCol += vec3(0.88, 0.52, 1.0) * g3 * 0.16;

                // Ghost 4: Large chromatic rainbow-edged outer bokeh ring opposite the sun
                vec2 g4p = (vUv - (sunUv + axis * 1.62)) * aspectVec;
                float g4d = length(g4p);
                float g4R = exp(-pow((g4d - 0.152) * 32.0, 2.0));
                float g4G = exp(-pow((g4d - 0.143) * 32.0, 2.0));
                float g4B = exp(-pow((g4d - 0.134) * 32.0, 2.0));
                flareCol += vec3(g4R * 1.05, g4G * 0.95, g4B * 1.15) * 0.34;

                // Ghost 5: Crisp small aqua-gold accent orb at far opposite end
                vec2 g5p = (vUv - (sunUv + axis * 1.92)) * aspectVec;
                float g5 = smoothstep(0.042, 0.008, length(g5p));
                flareCol += vec3(0.55, 0.88, 1.0) * g5 * 0.22;

                col += flareCol * flareAmt;
              }
            }
          }
        }
      }

      // 4b. Serene underwater aqua absorption & gentle caustic shimmer when camera dives below water surface
      if (uUnderwater > 0.01) {
        float uwDepth = clamp(centerDepth / 34.0, 0.0, 1.0);
        vec3 uwTint = vec3(0.14, 0.58, 0.68);
        col = mix(col * vec3(0.68, 0.94, 1.02), uwTint * 0.78, uwDepth * 0.68 * uUnderwater);
        float rays = sin(vUv.x * 26.0 + uTime * 2.2 + sin(vUv.y * 12.0 - uTime * 1.4)) * 0.5 + 0.5;
        col += vec3(0.08, 0.24, 0.28) * pow(rays, 3.0) * (1.0 - vUv.y * 0.4) * 0.28 * uUnderwater;
      }

      // 4c. Crisp subtle screen-space radial wind speed lines during high-speed gliding (outer perimeter only!)
      if (uFlightBoost > 0.02) {
        vec2 sc = (vUv - 0.5) * vec2(uAspect, 1.0);
        float rad = length(sc);
        float edgeMask = smoothstep(0.46, 0.92, rad);
        if (edgeMask > 0.001) {
          float ang = atan(sc.y, sc.x);
          float s1 = sin(ang * 38.0 + floor(uTime * 18.0) * 1.7) * 0.5 + 0.5;
          float s2 = sin(ang * 64.0 - uTime * 9.0 + rad * 6.0) * 0.5 + 0.5;
          float streak = smoothstep(0.82, 0.99, s1 * s2);
          float dash = smoothstep(0.25, 0.85, fract(rad * 3.2 - uTime * 4.2 + s1));
          col += vec3(0.86, 0.96, 1.0) * streak * dash * edgeMask * uFlightBoost * 0.32;
        }
      }

      // 5. Natural Daylight ACES Filmic Tone Mapping + clean micro-contrast
      col = acesToneMap(col * 1.04);

      if (uCineEnabled > 0.5) {
        col = clamp((col - 0.5) * 1.04 + 0.5, 0.0, 1.0);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        vec3 coolShadow = vec3(0.96, 0.99, 1.03);
        vec3 warmHigh = vec3(1.02, 1.01, 0.98);
        col *= mix(coolShadow, warmHigh, smoothstep(0.18, 0.84, lum));

        col = mix(vec3(lum), col, 1.04);

        vec2 vigUv = vUv * 2.0 - 1.0;
        float vig = 1.0 - dot(vigUv, vigUv) * 0.08;
        col *= clamp(vig, 0.88, 1.0);
      }

      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `});ed.add(new G(_l,ny));const nd=Ox(),iy=kx();We.add(iy);const Fn=s_(We),Oe=o_(We),Tr=u_(We),bn=r_(We),Fi=a_(We),an=new Z_(We,nd),Mi=new $_,de=new q_(We,Je,nd,Mi);de.onWaterSplash=(o,t)=>Oe.emitSplash(o,t);de.onWaterBubble=(o,t)=>Oe.emitBubbles(o,t);const Qe=new ty;Qe.updateCounts(0,an.shrines.length,0,an.sprites.length);let gr=0,Ut=sy(Hs[0]),De=Hs[0];function sy(o){return{topColor:o.topColor.clone(),horizonColor:o.horizonColor.clone(),bottomColor:o.bottomColor.clone(),fogColor:o.fogColor.clone(),sunColor:o.sunColor.clone(),sunDir:o.sunDir.clone(),sunIntensity:o.sunIntensity,hemiSky:o.hemiSky.clone(),hemiGround:o.hemiGround.clone(),hemiIntensity:o.hemiIntensity,bounceColor:o.bounceColor.clone(),bounceIntensity:o.bounceIntensity,envIntensity:o.envIntensity,grassTip:o.grassTip.clone(),grassBase:o.grassBase.clone(),starVis:o.starVis,cloudTop:o.cloudTop.clone(),cloudBottom:o.cloudBottom.clone(),moteColor:o.moteColor.clone(),bloomStrength:o.bloomStrength,hazeStrength:o.hazeStrength,hazeColor:o.hazeColor.clone()}}function oy(o){const t=Math.min(1,o*2.2);Ut.topColor.lerp(De.topColor,t),Ut.horizonColor.lerp(De.horizonColor,t),Ut.bottomColor.lerp(De.bottomColor,t),Ut.fogColor.lerp(De.fogColor,t),Ut.sunColor.lerp(De.sunColor,t),Ut.sunDir.lerp(De.sunDir,t).normalize(),Ut.sunIntensity=Ct.lerp(Ut.sunIntensity,De.sunIntensity,t),Ut.hemiSky.lerp(De.hemiSky,t),Ut.hemiGround.lerp(De.hemiGround,t),Ut.hemiIntensity=Ct.lerp(Ut.hemiIntensity,De.hemiIntensity,t),Ut.bounceColor.lerp(De.bounceColor,t),Ut.bounceIntensity=Ct.lerp(Ut.bounceIntensity,De.bounceIntensity,t),Ut.envIntensity=Ct.lerp(Ut.envIntensity,De.envIntensity,t),Ut.grassTip.lerp(De.grassTip,t),Ut.grassBase.lerp(De.grassBase,t),Ut.starVis=Ct.lerp(Ut.starVis,De.starVis,t),Ut.cloudTop.lerp(De.cloudTop,t),Ut.cloudBottom.lerp(De.cloudBottom,t),Ut.moteColor.lerp(De.moteColor,t),Ut.bloomStrength=Ct.lerp(Ut.bloomStrength,De.bloomStrength,t),Ut.hazeStrength=Ct.lerp(Ut.hazeStrength,De.hazeStrength,t),Ut.hazeColor.lerp(De.hazeColor,t),We.fog.color.copy(Ut.fogColor),We.environmentIntensity=Ut.envIntensity,Fn.skyUniforms.uTopColor.value.copy(Ut.topColor),Fn.skyUniforms.uHorizonColor.value.copy(Ut.horizonColor),Fn.skyUniforms.uBottomColor.value.copy(Ut.bottomColor),Fn.skyUniforms.uSunDir.value.copy(Ut.sunDir),Fn.skyUniforms.uSunColor.value.copy(Ut.sunColor),Fn.skyUniforms.uStarVisibility.value=Ut.starVis,Fn.cloudUniforms.uTopLit.value.copy(Ut.cloudTop),Fn.cloudUniforms.uBottomShade.value.copy(Ut.cloudBottom),Fn.cloudUniforms.uFogColor.value.copy(Ut.fogColor),Oe.uniforms.uFogColor.value.copy(Ut.fogColor),Oe.uniforms.uSunDir.value.copy(Ut.sunDir),Oe.uniforms.uSunColor.value.copy(Ut.sunColor),Oe.uniforms.uSkyTop.value.copy(Ut.topColor),Oe.uniforms.uSkyReflect.value.copy(Ut.horizonColor),bn.uniforms.uFogColor.value.copy(Ut.fogColor),bn.uniforms.uSunDir.value.copy(Ut.sunDir),bn.uniforms.uSunColor.value.copy(Ut.sunColor),bn.uniforms.uSunTint.value.copy(Ut.grassTip),bn.uniforms.uBaseColor.value.copy(Ut.grassBase),Fi.foliageUniforms.uSunDir.value.copy(Ut.sunDir),Fi.foliageUniforms.uSunColor.value.copy(Ut.sunColor),Fi.foliageUniforms.uFogColor.value.copy(Ut.fogColor);const e=Ct.clamp((Ut.sunIntensity-.8)/2.3,.18,1);Fi.foliageUniforms.uLightScale.value=e,de.lightUniforms.uSunDir.value.copy(Ut.sunDir),de.lightUniforms.uSunColor.value.copy(Ut.sunColor),de.lightUniforms.uLightScale.value=e,de.lightUniforms.uRimColor.value.copy(Ut.sunColor).lerp(Ut.hemiSky,1-e),Tr.uniforms.uSunDir.value.copy(Ut.sunDir),Tr.uniforms.uSunColor.value.copy(Ut.sunColor),Tr.uniforms.uFogColor.value.copy(Ut.fogColor),qe.color.copy(Ut.sunColor),qe.intensity=Ut.sunIntensity,br.color.copy(Ut.hemiSky),br.groundColor.copy(Ut.hemiGround),br.intensity=Ut.hemiIntensity,wo.color.copy(Ut.bounceColor),wo.intensity=Ut.bounceIntensity,wo.position.set(-Ut.sunDir.x*40,26,-Ut.sunDir.z*40),Ue.uBloomStrength.value=Ut.bloomStrength,Ue.uHazeStrength.value=Ut.hazeStrength,Ue.uHazeColor.value.copy(Ut.hazeColor),Ue.uSunDir.value.copy(Ut.sunDir),Ue.uSunColor.value.copy(Ut.sunColor),Ue.uSunFlareStrength.value=Ct.lerp(1.05,.22,Ut.starVis)}let ki=!1,Yh=!1,zi=null,Ml=!1,Xc=0,Yc=0;const xn={forward:!1,backward:!1,left:!1,right:!1,sprint:!1,dive:!1,ascend:!1};function ry(o){de.upgradeMaxStamina(25);const t=an.getActivatedShrineCount(),e=an.shrines.length;Qe.updateCounts(t,e,an.getFoundSpriteCount(),an.sprites.length),Qe.showToast(o.sub,`${o.name}已激活`,`精力上限提升（${t} / ${e}）`,4),t===e&&!Yh&&(Yh=!0,setTimeout(()=>{document.pointerLockElement&&document.exitPointerLock(),Qe.showVictory(an.getFoundSpriteCount(),an.sprites.length)},1800))}function id(o){const t=an.getFoundSpriteCount(),e=an.sprites.length;Qe.updateCounts(an.getActivatedShrineCount(),an.shrines.length,t,e),Qe.showToast("FOREST SPRITE FOUND","呀哈哈！被你找到了",`${o.label} · 已发现 ${t} / ${e}`,3.4)}function qr(){var o;try{const t=(o=yi.requestPointerLock)==null?void 0:o.call(yi);t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}document.getElementById("start-btn").addEventListener("click",()=>{ki=!0,Qe.hideStartOverlay(),Mi.init(),qr(),Qe.showToast("ORIGIN WATCHTOWER","始源之塔","从木栈台跃下并按 Space 展开滑翔伞",4.2)});document.getElementById("continue-btn").addEventListener("click",()=>{Qe.hideVictory(),qr()});document.getElementById("restart-btn").addEventListener("click",()=>{Qe.hideVictory(),de.resetToTower(),qr()});yi.addEventListener("mousedown",o=>{ki&&(Mi.init(),(o.button===0&&!document.pointerLockElement||o.button===2)&&(Ml=!0,Xc=o.clientX,Yc=o.clientY))});yi.addEventListener("dblclick",()=>{ki&&!document.pointerLockElement&&qr()});yi.addEventListener("contextmenu",o=>o.preventDefault());window.addEventListener("mouseup",()=>{Ml=!1});window.addEventListener("mousemove",o=>{if(ki){if(document.pointerLockElement===yi)de.rotateCamera(o.movementX,o.movementY);else if(Ml){const t=o.clientX-Xc,e=o.clientY-Yc;Xc=o.clientX,Yc=o.clientY,de.rotateCamera(t*1.35,e*1.35)}}});window.addEventListener("wheel",o=>{ki&&de.zoomCamera(o.deltaY)},{passive:!0});document.addEventListener("pointerlockchange",()=>{Qe.setPointerLocked(document.pointerLockElement===yi)});window.addEventListener("keydown",o=>{if(!ki){(o.code==="Enter"||o.code==="Space")&&document.getElementById("start-btn").click();return}switch(o.code){case"KeyW":case"ArrowUp":xn.forward=!0;break;case"KeyS":case"ArrowDown":xn.backward=!0;break;case"KeyA":case"ArrowLeft":xn.left=!0;break;case"KeyD":case"ArrowRight":xn.right=!0;break;case"ShiftLeft":case"ShiftRight":xn.sprint=!0;break;case"Space":o.preventDefault(),xn.ascend=!0,de.onJumpPressed();break;case"KeyC":case"ControlLeft":xn.dive=!0,de.onCancelClimbPressed();break;case"KeyE":if(zi)if(zi.type==="feed"){const t=Fi.wildlife.feedTarget(zi.target,de.position,Mi);t&&Qe.showToast(t.sub,t.title,t.desc,2.8)}else an.interact(zi,Mi,ry,id);break;case"KeyT":gr=(gr+1)%Hs.length,De=Hs[gr],We.environment=Ju[gr],Qe.setTimeLabel(De.label);break;case"KeyB":mr=!mr,Ue.uDofEnabled.value=mr?1:0,Qe.showToast("CAMERA DOF",mr?"远景景深已开启":"远景景深已关闭","按 B 切换",1.8);break;case"KeyG":go=!go,Ue.uCineEnabled.value=go?1:0,Qe.showToast("CINEMATIC LIGHTING",go?"光影泛光与大气散射已开启":"光影后处理已关闭","按 G 对比切换",1.8);break;case"KeyM":{const t=Mi.toggleMute();Qe.showToast("AUDIO",t?"音效已静音":"音效已开启","按 M 切换",1.8);break}case"KeyR":de.resetToTower(),Qe.showToast("FAST TRAVEL","传送回始源之塔","俯瞰旷野重新出发",2.2);break;case"KeyQ":o.repeat||document.body.classList.toggle("ui-hidden");break}});window.addEventListener("keyup",o=>{switch(o.code){case"KeyW":case"ArrowUp":xn.forward=!1;break;case"KeyS":case"ArrowDown":xn.backward=!1;break;case"KeyA":case"ArrowLeft":xn.left=!1;break;case"KeyD":case"ArrowRight":xn.right=!1;break;case"ShiftLeft":case"ShiftRight":xn.sprint=!1;break;case"Space":xn.ascend=!1;break;case"KeyC":case"ControlLeft":xn.dive=!1;break}});window.addEventListener("resize",()=>{const o=Math.min(window.devicePixelRatio,2);Re.setPixelRatio(o),Re.setSize(window.innerWidth,window.innerHeight),Je.aspect=window.innerWidth/window.innerHeight,Je.updateProjectionMatrix(),Kn=Math.max(1,Math.floor(window.innerWidth*o)),Zn=Math.max(1,Math.floor(window.innerHeight*o)),fi.dispose(),fi=Fr(Kn,Zn),Ue.tColor.value=fi.texture,Ue.tDepth.value=fi.depthTexture,Ue.uResolution.value.set(Kn,Zn),Hc.tColor.value=fi.texture,Vc=Math.max(1,Math.floor(Kn*.7)),Gc=Math.max(1,Math.floor(Zn*.7)),So.dispose(),So=Fr(Vc,Gc),pi=Math.max(1,Math.floor(Kn*.25)),mi=Math.max(1,Math.floor(Zn*.25)),bo.dispose(),To.dispose(),bo=zr(pi,mi),To=zr(pi,mi),Hc.uTexel.value.set(1/pi,1/mi),Wc.tBloom.value=bo.texture,Wc.uTexel.value.set(1/pi,1/mi),Ue.tBloom.value=To.texture});const qh=new Pp,Wa=new P,jh=new P,Kh=new P,Xa=new P;function sd(){requestAnimationFrame(sd);const o=Math.min(qh.getDelta(),.05),t=qh.elapsedTime;if(oy(o),Fn.skyUniforms.uTime.value=t,Fn.skyMesh.position.copy(Je.position),Fn.clouds.forEach(s=>{s.mesh.position.x+=s.speed*o,s.mesh.position.x>250&&(s.mesh.position.x=-250)}),Oe.uniforms.uTime.value=t,Oe.updateFX(o),bn.uniforms.uTime.value=t,Tr.update(o,t,de.position),Fi.update(o,t,de.position,ki?Mi:null),an.update(o,t),ki){if(de.update(o,xn,t),Mi.updateAmbience(o),zi=an.checkProximity(de.position,Mi,id),!zi&&Fi.wildlife){const s=Fi.wildlife.getNearestFeedTarget(de.position);s&&(zi={type:"feed",target:s,text:s.label})}Qe.update(o,de,Je,an,zi)}else{const s=Math.sin(t*.16)*.42;de.camYaw=s,de.camPitch=.2,de.update(.001,{forward:!1,backward:!1,left:!1,right:!1,sprint:!1,dive:!1,ascend:!1},t)}const e=Math.hypot(de.velocity.x,de.velocity.z),n=de.state==="ground";bn.updateTrail(o,de.position,n?e:0,n?de.velocity.x:0,n?de.velocity.z:0),Xa.set(Math.round(de.position.x/ws)*ws,Math.round(de.position.y/ws)*ws,Math.round(de.position.z/ws)*ws),qe.target.position.copy(Xa),qe.position.copy(Xa).addScaledVector(Ut.sunDir,96),Je.updateMatrixWorld(),Je.matrixWorld.extractBasis(jh,Kh,Wa),Wa.negate(),Ue.uCamForward.value.copy(Wa),Ue.uCamRight.value.copy(jh),Ue.uCamUp.value.copy(Kh),Ue.uTanHalfFov.value=Math.tan(Ct.degToRad(Je.fov*.5)),Ue.uAspect.value=Je.aspect,Ue.uFocusDist.value=de.camDist+115,Ue.uUnderwater.value=Je.position.y<-.05?1:0,Ue.uFlightBoost.value=de.state==="glide"?Ct.clamp(de.flightBoost*.92+de.flightSpeedFactor*.28,0,1):0,Ue.uTime.value=t,qe.shadow.map&&(bn.uniforms.uShadowMap.value=qe.shadow.map.texture,bn.uniforms.uShadowMatrix.value.copy(qe.shadow.matrix),bn.uniforms.uHasShadowMap.value=1);const i=Re.toneMapping;Re.toneMapping=vi,Re.shadowMap.autoUpdate=!1,Oe.mesh.visible=!1,bn.mesh.visible=!1,bn.flowerMesh.visible=!1,Re.setRenderTarget(So),Re.clear(),Re.render(We,Je),Re.shadowMap.autoUpdate=!0,Re.shadowMap.needsUpdate=!0,Oe.mesh.visible=!0,bn.mesh.visible=!0,bn.flowerMesh.visible=!0,Oe.uniforms.tSceneColor.value=So.texture,Oe.uniforms.tSceneDepth.value=So.depthTexture,Oe.uniforms.uHasPrePass.value=1,Oe.uniforms.uResolution.value.set(Kn,Zn),Oe.uniforms.uNear.value=Je.near,Oe.uniforms.uFar.value=Je.far,Oe.uniforms.uViewMatrix.value.copy(Je.matrixWorldInverse),Oe.uniforms.uProjMatrix.value.copy(Je.projectionMatrix),Oe.uniforms.uPlayerPos.value.copy(de.position),Oe.uniforms.uPlayerSpeed.value=e,Re.setRenderTarget(fi),Re.clear(),Re.render(We,Je),go&&(Re.setRenderTarget(bo),Re.render(Qu,Ha),Re.setRenderTarget(To),Re.render(td,Ha)),Re.setRenderTarget(null),Re.render(ed,Ha),Re.toneMapping=i}sd();
