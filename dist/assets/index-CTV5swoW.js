(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od="169",zr={ROTATE:0,DOLLY:1,PAN:2},Fr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tv=0,$f=1,nv=2,bg=1,Eg=2,Oi=3,Ki=0,Tn=1,Gn=2,_s=0,Vr=1,Xf=2,jf=3,qf=4,iv=5,Fs=100,sv=101,rv=102,ov=103,av=104,lv=200,cv=201,hv=202,uv=203,qh=204,Yh=205,dv=206,fv=207,pv=208,mv=209,gv=210,_v=211,vv=212,yv=213,xv=214,Kh=0,Jh=1,Zh=2,Jr=3,Qh=4,eu=5,tu=6,nu=7,Tg=0,Mv=1,wv=2,vs=0,Sv=1,bv=2,Ev=3,Ag=4,Tv=5,Av=6,Cv=7,Yf="attached",Rv="detached",Cg=300,Zr=301,Qr=302,iu=303,su=304,pc=306,Ks=1e3,ps=1001,Hl=1002,En=1003,Rg=1004,Go=1005,kn=1006,Rl=1007,Hi=1008,Ji=1009,Pg=1010,Ig=1011,ca=1012,ad=1013,Js=1014,ni=1015,xa=1016,ld=1017,cd=1018,eo=1020,Lg=35902,Dg=1021,Ng=1022,$n=1023,Ug=1024,Og=1025,Hr=1026,to=1027,hd=1028,ud=1029,kg=1030,dd=1031,fd=1033,Pl=33776,Il=33777,Ll=33778,Dl=33779,ru=35840,ou=35841,au=35842,lu=35843,cu=36196,hu=37492,uu=37496,du=37808,fu=37809,pu=37810,mu=37811,gu=37812,_u=37813,vu=37814,yu=37815,xu=37816,Mu=37817,wu=37818,Su=37819,bu=37820,Eu=37821,Nl=36492,Tu=36494,Au=36495,Fg=36283,Cu=36284,Ru=36285,Pu=36286,ha=2300,ua=2301,zc=2302,Kf=2400,Jf=2401,Zf=2402,Pv=2500,Iv=0,Bg=1,Iu=2,Lv=3200,Dv=3201,zg=0,Nv=1,fs="",vn="srgb",un="srgb-linear",pd="display-p3",mc="display-p3-linear",Gl="linear",Ut="srgb",Wl="rec709",$l="p3",mr=7680,Qf=519,Uv=512,Ov=513,kv=514,Vg=515,Fv=516,Bv=517,zv=518,Vv=519,Lu=35044,ep="300 es",Gi=2e3,Xl=2001;class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tp=1234567;const jo=Math.PI/180,no=180/Math.PI;function si(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function md(i,e){return(i%e+e)%e}function Hv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gv(i,e,t){return i!==e?(t-i)/(e-i):0}function qo(i,e,t){return(1-t)*i+t*e}function Wv(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))}function $v(i,e=1){return e-Math.abs(md(i,e*2)-e)}function Xv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yv(i,e){return i+Math.random()*(e-i)}function Kv(i){return i*(.5-Math.random())}function Jv(i){i!==void 0&&(tp=i);let e=tp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zv(i){return i*jo}function Qv(i){return i*no}function ey(i){return(i&i-1)===0&&i!==0}function ty(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ny(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function iy(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+n)/2),d=o((e+n)/2),c=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*c,l*f,a*h);break;case"YZY":i.set(l*f,a*d,l*c,a*h);break;case"ZXZ":i.set(l*c,l*f,a*d,a*h);break;case"XZX":i.set(a*d,l*_,l*p,a*h);break;case"YXY":i.set(l*p,a*d,l*_,a*h);break;case"ZYZ":i.set(l*_,l*p,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hg={DEG2RAD:jo,RAD2DEG:no,generateUUID:si,clamp:Xt,euclideanModulo:md,mapLinear:Hv,inverseLerp:Gv,lerp:qo,damp:Wv,pingpong:$v,smoothstep:Xv,smootherstep:jv,randInt:qv,randFloat:Yv,randFloatSpread:Kv,seededRandom:Jv,degToRad:Zv,radToDeg:Qv,isPowerOfTwo:ey,ceilPowerOfTwo:ty,floorPowerOfTwo:ny,setQuaternionFromProperEuler:iy,normalize:wt,denormalize:ti};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,n,s,r,o,a,l,h){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],d=n[4],c=n[7],f=n[2],p=n[5],_=n[8],M=s[0],g=s[3],v=s[6],T=s[1],A=s[4],R=s[7],k=s[2],U=s[5],E=s[8];return r[0]=o*M+a*T+l*k,r[3]=o*g+a*A+l*U,r[6]=o*v+a*R+l*E,r[1]=h*M+d*T+c*k,r[4]=h*g+d*A+c*U,r[7]=h*v+d*R+c*E,r[2]=f*M+p*T+_*k,r[5]=f*g+p*A+_*U,r[8]=f*v+p*R+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-n*r*d+n*a*l+s*r*h-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],c=d*o-a*h,f=a*l-d*r,p=h*r-o*l,_=t*c+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=c*M,e[1]=(s*h-d*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(d*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*l-h*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vc=new Qe;function Gg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sy(){const i=da("canvas");return i.style.display="block",i}const np={};function Ul(i){i in np||(np[i]=!0,console.warn(i))}function ry(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function oy(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ay(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ip=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sp=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ro={[un]:{transfer:Gl,primaries:Wl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[vn]:{transfer:Ut,primaries:Wl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[mc]:{transfer:Gl,primaries:$l,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(sp),fromReference:i=>i.applyMatrix3(ip)},[pd]:{transfer:Ut,primaries:$l,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(sp),fromReference:i=>i.applyMatrix3(ip).convertLinearToSRGB()}},ly=new Set([un,mc]),mt={enabled:!0,_workingColorSpace:un,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ly.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Ro[e].toReference,s=Ro[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ro[i].primaries},getTransfer:function(i){return i===fs?Gl:Ro[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Ro[e].luminanceCoefficients)}};function Gr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gr;class cy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gr===void 0&&(gr=da("canvas")),gr.width=e.width,gr.height=e.height;const n=gr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gr(t[n]/255)*255):t[n]=Gr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hy=0;class Wg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cy.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uy=0;class Qt extends rr{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=ps,s=ps,r=kn,o=Hi,a=$n,l=Ji,h=Qt.DEFAULT_ANISOTROPY,d=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=si(),this.name="",this.source=new Wg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Cg;Qt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,h=l[0],d=l[4],c=l[8],f=l[1],p=l[5],_=l[9],M=l[2],g=l[6],v=l[10];if(Math.abs(d-f)<.01&&Math.abs(c-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(c+M)<.1&&Math.abs(_+g)<.1&&Math.abs(h+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(h+1)/2,R=(p+1)/2,k=(v+1)/2,U=(d+f)/4,E=(c+M)/4,b=(_+g)/4;return A>R&&A>k?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=U/n,r=E/n):R>k?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=U/s,r=b/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=E/r,s=b/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-_)*(g-_)+(c-M)*(c-M)+(f-d)*(f-d));return Math.abs(T)<.001&&(T=1),this.x=(g-_)/T,this.y=(c-M)/T,this.z=(f-d)/T,this.w=Math.acos((h+p+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dy extends rr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Wg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zs extends dy{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $g extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fy extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],d=n[s+2],c=n[s+3];const f=r[o+0],p=r[o+1],_=r[o+2],M=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=d,e[t+3]=c;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=M;return}if(c!==M||l!==f||h!==p||d!==_){let g=1-a;const v=l*f+h*p+d*_+c*M,T=v>=0?1:-1,A=1-v*v;if(A>Number.EPSILON){const k=Math.sqrt(A),U=Math.atan2(k,v*T);g=Math.sin(g*U)/k,a=Math.sin(a*U)/k}const R=a*T;if(l=l*g+f*R,h=h*g+p*R,d=d*g+_*R,c=c*g+M*R,g===1-a){const k=1/Math.sqrt(l*l+h*h+d*d+c*c);l*=k,h*=k,d*=k,c*=k}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],h=n[s+2],d=n[s+3],c=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+d*c+l*p-h*f,e[t+1]=l*_+d*f+h*c-a*p,e[t+2]=h*_+d*p+a*f-l*c,e[t+3]=d*_-a*c-l*f-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(s/2),c=a(r/2),f=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*d*c+h*p*_,this._y=h*p*c-f*d*_,this._z=h*d*_+f*p*c,this._w=h*d*c-f*p*_;break;case"YXZ":this._x=f*d*c+h*p*_,this._y=h*p*c-f*d*_,this._z=h*d*_-f*p*c,this._w=h*d*c+f*p*_;break;case"ZXY":this._x=f*d*c-h*p*_,this._y=h*p*c+f*d*_,this._z=h*d*_+f*p*c,this._w=h*d*c-f*p*_;break;case"ZYX":this._x=f*d*c-h*p*_,this._y=h*p*c+f*d*_,this._z=h*d*_-f*p*c,this._w=h*d*c+f*p*_;break;case"YZX":this._x=f*d*c+h*p*_,this._y=h*p*c+f*d*_,this._z=h*d*_-f*p*c,this._w=h*d*c-f*p*_;break;case"XZY":this._x=f*d*c-h*p*_,this._y=h*p*c-f*d*_,this._z=h*d*_+f*p*c,this._w=h*d*c+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],d=t[6],c=t[10],f=n+a+c;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>c){const p=2*Math.sqrt(1+n-a-c);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>c){const p=2*Math.sqrt(1+a-n-c);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+c-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,d=t._w;return this._x=n*d+o*a+s*h-r*l,this._y=s*d+o*l+r*a-n*h,this._z=r*d+o*h+n*l-s*a,this._w=o*d-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),d=Math.atan2(h,a),c=Math.sin((1-t)*d)/h,f=Math.sin(t*d)/h;return this._w=o*c+this._w*f,this._x=n*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),d=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+l*h+o*c-a*d,this.y=n+l*d+a*h-r*c,this.z=s+l*c+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wc=new F,rp=new yi;class wi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),Xa.subVectors(this.max,Po),_r.subVectors(e.a,Po),vr.subVectors(e.b,Po),yr.subVectors(e.c,Po),ss.subVectors(vr,_r),rs.subVectors(yr,vr),Rs.subVectors(_r,yr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Rs.z,Rs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Rs.z,0,-Rs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Rs.y,Rs.x,0];return!$c(t,_r,vr,yr,Xa)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,_r,vr,yr,Xa))?!1:(ja.crossVectors(ss,rs),t=[ja.x,ja.y,ja.z],$c(t,_r,vr,yr,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pi=[new F,new F,new F,new F,new F,new F,new F,new F],Kn=new F,$a=new wi,_r=new F,vr=new F,yr=new F,ss=new F,rs=new F,Rs=new F,Po=new F,Xa=new F,ja=new F,Ps=new F;function $c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);const a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),h=t.dot(Ps),d=n.dot(Ps);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}const py=new wi,Io=new F,Xc=new F;class Si{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):py.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);const t=Io.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Xc)),this.expandByPoint(Io.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new F,jc=new F,qa=new F,os=new F,qc=new F,Ya=new F,Yc=new F;class uo{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),os.copy(this.origin).sub(jc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=os.dot(this.direction),l=-os.dot(qa),h=os.lengthSq(),d=Math.abs(1-o*o);let c,f,p,_;if(d>0)if(c=o*l-a,f=o*a-l,_=r*d,c>=0)if(f>=-_)if(f<=_){const M=1/d;c*=M,f*=M,p=c*(c+o*f+2*a)+f*(o*c+f+2*l)+h}else f=r,c=Math.max(0,-(o*f+a)),p=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(o*f+a)),p=-c*c+f*(f+2*l)+h;else f<=-_?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-l),r),p=-c*c+f*(f+2*l)+h):f<=_?(c=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+h):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-l),r),p=-c*c+f*(f+2*l)+h);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),p=-c*c+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(jc).addScaledVector(qa,f),p}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const h=1/this.direction.x,d=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(a=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){qc.subVectors(t,e),Ya.subVectors(n,e),Yc.crossVectors(qc,Ya);let o=this.direction.dot(Yc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);const l=a*this.direction.dot(Ya.crossVectors(os,Ya));if(l<0)return null;const h=a*this.direction.dot(qc.cross(os));if(h<0||l+h>o)return null;const d=-a*os.dot(Yc);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,s,r,o,a,l,h,d,c,f,p,_,M,g){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,d,c,f,p,_,M,g)}set(e,t,n,s,r,o,a,l,h,d,c,f,p,_,M,g){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=h,v[6]=d,v[10]=c,v[14]=f,v[3]=p,v[7]=_,v[11]=M,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const f=o*d,p=o*c,_=a*d,M=a*c;t[0]=l*d,t[4]=-l*c,t[8]=h,t[1]=p+_*h,t[5]=f-M*h,t[9]=-a*l,t[2]=M-f*h,t[6]=_+p*h,t[10]=o*l}else if(e.order==="YXZ"){const f=l*d,p=l*c,_=h*d,M=h*c;t[0]=f+M*a,t[4]=_*a-p,t[8]=o*h,t[1]=o*c,t[5]=o*d,t[9]=-a,t[2]=p*a-_,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*d,p=l*c,_=h*d,M=h*c;t[0]=f-M*a,t[4]=-o*c,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*d,t[9]=M-f*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*d,p=o*c,_=a*d,M=a*c;t[0]=l*d,t[4]=_*h-p,t[8]=f*h+M,t[1]=l*c,t[5]=M*h+f,t[9]=p*h-_,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*h,_=a*l,M=a*h;t[0]=l*d,t[4]=M-f*c,t[8]=_*c+p,t[1]=c,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=p*c+_,t[10]=f-M*c}else if(e.order==="XZY"){const f=o*l,p=o*h,_=a*l,M=a*h;t[0]=l*d,t[4]=-c,t[8]=h*d,t[1]=f*c+M,t[5]=o*d,t[9]=p*c-_,t[2]=_*c-p,t[6]=a*d,t[10]=M*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(my,e,gy)}lookAt(e,t,n){const s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),as.crossVectors(n,Nn),as.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),as.crossVectors(n,Nn)),as.normalize(),Ka.crossVectors(Nn,as),s[0]=as.x,s[4]=Ka.x,s[8]=Nn.x,s[1]=as.y,s[5]=Ka.y,s[9]=Nn.y,s[2]=as.z,s[6]=Ka.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],d=n[1],c=n[5],f=n[9],p=n[13],_=n[2],M=n[6],g=n[10],v=n[14],T=n[3],A=n[7],R=n[11],k=n[15],U=s[0],E=s[4],b=s[8],I=s[12],x=s[1],w=s[5],P=s[9],C=s[13],$=s[2],J=s[6],Y=s[10],re=s[14],Z=s[3],Se=s[7],be=s[11],Le=s[15];return r[0]=o*U+a*x+l*$+h*Z,r[4]=o*E+a*w+l*J+h*Se,r[8]=o*b+a*P+l*Y+h*be,r[12]=o*I+a*C+l*re+h*Le,r[1]=d*U+c*x+f*$+p*Z,r[5]=d*E+c*w+f*J+p*Se,r[9]=d*b+c*P+f*Y+p*be,r[13]=d*I+c*C+f*re+p*Le,r[2]=_*U+M*x+g*$+v*Z,r[6]=_*E+M*w+g*J+v*Se,r[10]=_*b+M*P+g*Y+v*be,r[14]=_*I+M*C+g*re+v*Le,r[3]=T*U+A*x+R*$+k*Z,r[7]=T*E+A*w+R*J+k*Se,r[11]=T*b+A*P+R*Y+k*be,r[15]=T*I+A*C+R*re+k*Le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],d=e[2],c=e[6],f=e[10],p=e[14],_=e[3],M=e[7],g=e[11],v=e[15];return _*(+r*l*c-s*h*c-r*a*f+n*h*f+s*a*p-n*l*p)+M*(+t*l*p-t*h*f+r*o*f-s*o*p+s*h*d-r*l*d)+g*(+t*h*c-t*a*p-r*o*c+n*o*p+r*a*d-n*h*d)+v*(-s*a*d-t*l*c+t*a*f+s*o*c-n*o*f+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],c=e[9],f=e[10],p=e[11],_=e[12],M=e[13],g=e[14],v=e[15],T=c*g*h-M*f*h+M*l*p-a*g*p-c*l*v+a*f*v,A=_*f*h-d*g*h-_*l*p+o*g*p+d*l*v-o*f*v,R=d*M*h-_*c*h+_*a*p-o*M*p-d*a*v+o*c*v,k=_*c*l-d*M*l-_*a*f+o*M*f+d*a*g-o*c*g,U=t*T+n*A+s*R+r*k;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/U;return e[0]=T*E,e[1]=(M*f*r-c*g*r-M*s*p+n*g*p+c*s*v-n*f*v)*E,e[2]=(a*g*r-M*l*r+M*s*h-n*g*h-a*s*v+n*l*v)*E,e[3]=(c*l*r-a*f*r-c*s*h+n*f*h+a*s*p-n*l*p)*E,e[4]=A*E,e[5]=(d*g*r-_*f*r+_*s*p-t*g*p-d*s*v+t*f*v)*E,e[6]=(_*l*r-o*g*r-_*s*h+t*g*h+o*s*v-t*l*v)*E,e[7]=(o*f*r-d*l*r+d*s*h-t*f*h-o*s*p+t*l*p)*E,e[8]=R*E,e[9]=(_*c*r-d*M*r-_*n*p+t*M*p+d*n*v-t*c*v)*E,e[10]=(o*M*r-_*a*r+_*n*h-t*M*h-o*n*v+t*a*v)*E,e[11]=(d*a*r-o*c*r-d*n*h+t*c*h+o*n*p-t*a*p)*E,e[12]=k*E,e[13]=(d*M*s-_*c*s+_*n*f-t*M*f-d*n*g+t*c*g)*E,e[14]=(_*a*s-o*M*s-_*n*l+t*M*l+o*n*g-t*a*g)*E,e[15]=(o*c*s-d*a*s+d*n*l-t*c*l-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,d*a+n,d*l-s*o,0,h*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,d=o+o,c=a+a,f=r*h,p=r*d,_=r*c,M=o*d,g=o*c,v=a*c,T=l*h,A=l*d,R=l*c,k=n.x,U=n.y,E=n.z;return s[0]=(1-(M+v))*k,s[1]=(p+R)*k,s[2]=(_-A)*k,s[3]=0,s[4]=(p-R)*U,s[5]=(1-(f+v))*U,s[6]=(g+T)*U,s[7]=0,s[8]=(_+A)*E,s[9]=(g-T)*E,s[10]=(1-(f+M))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=xr.set(s[0],s[1],s[2]).length();const o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);const h=1/r,d=1/o,c=1/a;return Jn.elements[0]*=h,Jn.elements[1]*=h,Jn.elements[2]*=h,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=c,Jn.elements[9]*=c,Jn.elements[10]*=c,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gi){const l=this.elements,h=2*r/(t-e),d=2*r/(n-s),c=(t+e)/(t-e),f=(n+s)/(n-s);let p,_;if(a===Gi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xl)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gi){const l=this.elements,h=1/(t-e),d=1/(n-s),c=1/(o-r),f=(t+e)*h,p=(n+s)*d;let _,M;if(a===Gi)_=(o+r)*c,M=-2*c;else if(a===Xl)_=r*c,M=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const xr=new F,Jn=new Ye,my=new F(0,0,0),gy=new F(1,1,1),as=new F,Ka=new F,Nn=new F,op=new Ye,ap=new yi;class xi{constructor(e=0,t=0,n=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],d=s[9],c=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ap.setFromEuler(this),this.setFromQuaternion(ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _y=0;const lp=new F,Mr=new yi,Li=new Ye,Ja=new F,Lo=new F,vy=new F,yy=new yi,cp=new F(1,0,0),hp=new F(0,1,0),up=new F(0,0,1),dp={type:"added"},xy={type:"removed"},wr={type:"childadded",child:null},Kc={type:"childremoved",child:null};class Ot extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new F,t=new xi,n=new yi,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(up,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Lo,Ja,this.up):Li.lookAt(Ja,Lo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Li),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xy),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,vy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){const c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),h=o(e.textures),d=o(e.images),c=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const h in a){const d=a[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new F,Di=new F,Jc=new F,Ni=new F,Sr=new F,br=new F,fp=new F,Zc=new F,Qc=new F,eh=new F,th=new vt,nh=new vt,ih=new vt;class Wn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Di.subVectors(n,t),Jc.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(Di),l=Zn.dot(Jc),h=Di.dot(Di),d=Di.dot(Jc),c=o*h-a*a;if(c===0)return r.set(0,0,0),null;const f=1/c,p=(h*l-a*d)*f,_=(o*d-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Di.subVectors(e,t),Zn.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Zn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Sr.subVectors(s,n),br.subVectors(r,n),Zc.subVectors(e,n);const l=Sr.dot(Zc),h=br.dot(Zc);if(l<=0&&h<=0)return t.copy(n);Qc.subVectors(e,s);const d=Sr.dot(Qc),c=br.dot(Qc);if(d>=0&&c<=d)return t.copy(s);const f=l*c-d*h;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Sr,o);eh.subVectors(e,r);const p=Sr.dot(eh),_=br.dot(eh);if(_>=0&&p<=_)return t.copy(r);const M=p*h-l*_;if(M<=0&&h>=0&&_<=0)return a=h/(h-_),t.copy(n).addScaledVector(br,a);const g=d*_-p*c;if(g<=0&&c-d>=0&&p-_>=0)return fp.subVectors(r,s),a=(c-d)/(c-d+(p-_)),t.copy(s).addScaledVector(fp,a);const v=1/(g+M+f);return o=M*v,a=f*v,t.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Za={h:0,s:0,l:0};function sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=md(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sh(o,r,e+1/3),this.g=sh(o,r,e),this.b=sh(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Xg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}copyLinearToSRGB(e){return this.r=Hc(e.r),this.g=Hc(e.g),this.b=Hc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return mt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Xt(_n.r*255,0,255))*65536+Math.round(Xt(_n.g*255,0,255))*256+Math.round(Xt(_n.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,h;const d=(a+o)/2;if(a===o)l=0,h=0;else{const c=o-a;switch(h=d<=.5?c/(o+a):c/(2-o-a),o){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=vn){mt.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Za);const n=qo(ls.h,Za.h,t),s=qo(ls.s,Za.s,t),r=qo(ls.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Be;Be.NAMES=Xg;let My=0;class ri extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Vr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qh&&(n.blendSrc=this.blendSrc),this.blendDst!==Yh&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pn extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Tg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new F,Qa=new de;class An{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}}class jg extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qg extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}}let wy=0;const zn=new Ye,rh=new Ot,Er=new F,Un=new wi,Do=new wi,on=new F;class nn extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gg(e)?qg:jg)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new At(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Un.min,Do.min),Un.expandByPoint(on),on.addVectors(Un.max,Do.max),Un.expandByPoint(on)):(Un.expandByPoint(Do.min),Un.expandByPoint(Do.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)on.fromBufferAttribute(a,h),l&&(Er.fromBufferAttribute(e,h),on.add(Er)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new F,l[b]=new F;const h=new F,d=new F,c=new F,f=new de,p=new de,_=new de,M=new F,g=new F;function v(b,I,x){h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,I),c.fromBufferAttribute(n,x),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,I),_.fromBufferAttribute(r,x),d.sub(h),c.sub(h),p.sub(f),_.sub(f);const w=1/(p.x*_.y-_.x*p.y);isFinite(w)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(c,-p.y).multiplyScalar(w),g.copy(c).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(w),a[b].add(M),a[I].add(M),a[x].add(M),l[b].add(g),l[I].add(g),l[x].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let b=0,I=T.length;b<I;++b){const x=T[b],w=x.start,P=x.count;for(let C=w,$=w+P;C<$;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const A=new F,R=new F,k=new F,U=new F;function E(b){k.fromBufferAttribute(s,b),U.copy(k);const I=a[b];A.copy(I),A.sub(k.multiplyScalar(k.dot(I))).normalize(),R.crossVectors(U,I);const w=R.dot(l[b])<0?-1:1;o.setXYZW(b,A.x,A.y,A.z,w)}for(let b=0,I=T.length;b<I;++b){const x=T[b],w=x.start,P=x.count;for(let C=w,$=w+P;C<$;C+=3)E(e.getX(C+0)),E(e.getX(C+1)),E(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,h=new F,d=new F,c=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),d.subVectors(o,r),c.subVectors(s,r),d.cross(c),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),a.add(d),l.add(d),h.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),c.subVectors(s,r),d.cross(c),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){const h=a.array,d=a.itemSize,c=a.normalized,f=new h.constructor(l.length*d);let p=0,_=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*d;for(let v=0;v<d;v++)f[_++]=h[p++]}return new An(f,d,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],h=e(l,n);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const l=[],h=r[a];for(let d=0,c=h.length;d<c;d++){const f=h[d],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],d=[];for(let c=0,f=h.length;c<f;c++){const p=h[c];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const d=s[h];this.setAttribute(h,d.clone(t))}const r=e.morphAttributes;for(const h in r){const d=[],c=r[h];for(let f=0,p=c.length;f<p;f++)d.push(c[f].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,d=o.length;h<d;h++){const c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pp=new Ye,Is=new uo,el=new Si,mp=new F,tl=new F,nl=new F,il=new F,oh=new F,sl=new F,gp=new F,rl=new F;class B extends Ot{constructor(e=new nn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){sl.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const d=a[l],c=r[l];d!==0&&(oh.fromBufferAttribute(c,e),o?sl.addScaledVector(oh,d):sl.addScaledVector(oh.sub(t),d))}t.add(sl)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(el.containsPoint(Is.origin)===!1&&(Is.intersectSphere(el,mp)===null||Is.origin.distanceToSquared(mp)>(e.far-e.near)**2))&&(pp.copy(r).invert(),Is.copy(e.ray).applyMatrix4(pp),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,c=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],v=o[g.materialIndex],T=Math.max(g.start,p.start),A=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let R=T,k=A;R<k;R+=3){const U=a.getX(R),E=a.getX(R+1),b=a.getX(R+2);s=ol(this,v,e,n,h,d,c,U,E,b),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=_,v=M;g<v;g+=3){const T=a.getX(g),A=a.getX(g+1),R=a.getX(g+2);s=ol(this,o,e,n,h,d,c,T,A,R),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],v=o[g.materialIndex],T=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let R=T,k=A;R<k;R+=3){const U=R,E=R+1,b=R+2;s=ol(this,v,e,n,h,d,c,U,E,b),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,v=M;g<v;g+=3){const T=g,A=g+1,R=g+2;s=ol(this,o,e,n,h,d,c,T,A,R),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Sy(i,e,t,n,s,r,o,a){let l;if(e.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ki,a),l===null)return null;rl.copy(a),rl.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(rl);return h<t.near||h>t.far?null:{distance:h,point:rl.clone(),object:i}}function ol(i,e,t,n,s,r,o,a,l,h){i.getVertexPosition(a,tl),i.getVertexPosition(l,nl),i.getVertexPosition(h,il);const d=Sy(i,e,t,n,tl,nl,il,gp);if(d){const c=new F;Wn.getBarycoord(gp,tl,nl,il,c),s&&(d.uv=Wn.getInterpolatedAttribute(s,a,l,h,c,new de)),r&&(d.uv1=Wn.getInterpolatedAttribute(r,a,l,h,c,new de)),o&&(d.normal=Wn.getInterpolatedAttribute(o,a,l,h,c,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c:h,normal:new F,materialIndex:0};Wn.getNormal(tl,nl,il,f.normal),d.face=f,d.barycoord=c}return d}class oe extends nn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],h=[],d=[],c=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(c,2));function _(M,g,v,T,A,R,k,U,E,b,I){const x=R/E,w=k/b,P=R/2,C=k/2,$=U/2,J=E+1,Y=b+1;let re=0,Z=0;const Se=new F;for(let be=0;be<Y;be++){const Le=be*w-C;for(let Ke=0;Ke<J;Ke++){const We=Ke*x-P;Se[M]=We*T,Se[g]=Le*A,Se[v]=$,h.push(Se.x,Se.y,Se.z),Se[M]=0,Se[g]=0,Se[v]=U>0?1:-1,d.push(Se.x,Se.y,Se.z),c.push(Ke/E),c.push(1-be/b),re+=1}}for(let be=0;be<b;be++)for(let Le=0;Le<E;Le++){const Ke=f+Le+J*be,We=f+Le+J*(be+1),te=f+(Le+1)+J*(be+1),le=f+(Le+1)+J*be;l.push(Ke,We,le),l.push(We,te,le),Z+=6}a.addGroup(p,Z,I),p+=Z,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function io(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){const e={};for(let t=0;t<i.length;t++){const n=io(i[t]);for(const s in n)e[s]=n[s]}return e}function by(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yg(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Ey={clone:io,merge:Sn};var Ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ay=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ty,this.fragmentShader=Ay,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=by(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Kg extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new F,_p=new de,vp=new de;class bn extends Kg{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,_p,vp),t.subVectors(vp,_p)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Tr=-90,Ar=1;class Cy extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(Tr,Ar,e,t);s.layers=this.layers,this.add(s);const r=new bn(Tr,Ar,e,t);r.layers=this.layers,this.add(r);const o=new bn(Tr,Ar,e,t);o.layers=this.layers,this.add(o);const a=new bn(Tr,Ar,e,t);a.layers=this.layers,this.add(a);const l=new bn(Tr,Ar,e,t);l.layers=this.layers,this.add(l);const h=new bn(Tr,Ar,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const h of t)this.remove(h);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,h,d]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(c,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Jg extends Qt{constructor(e,t,n,s,r,o,a,l,h,d){e=e!==void 0?e:[],t=t!==void 0?t:Zr,super(e,t,n,s,r,o,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ry extends Zs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jg(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:_s});r.uniforms.tEquirect.value=t;const o=new B(s,r),a=t.minFilter;return t.minFilter===Hi&&(t.minFilter=kn),new Cy(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const ah=new F,Py=new F,Iy=new Qe;class ds{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ah.subVectors(n,t).cross(Py.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Iy.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new Si,al=new F;class _d{constructor(e=new ds,t=new ds,n=new ds,s=new ds,r=new ds,o=new ds){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],d=s[5],c=s[6],f=s[7],p=s[8],_=s[9],M=s[10],g=s[11],v=s[12],T=s[13],A=s[14],R=s[15];if(n[0].setComponents(l-r,f-h,g-p,R-v).normalize(),n[1].setComponents(l+r,f+h,g+p,R+v).normalize(),n[2].setComponents(l+o,f+d,g+_,R+T).normalize(),n[3].setComponents(l-o,f-d,g-_,R-T).normalize(),n[4].setComponents(l-a,f-c,g-M,R-A).normalize(),t===Gi)n[5].setComponents(l+a,f+c,g+M,R+A).normalize();else if(t===Xl)n[5].setComponents(a,c,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(al.x=s.normal.x>0?e.max.x:e.min.x,al.y=s.normal.y>0?e.max.y:e.min.y,al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ly(i){const e=new WeakMap;function t(a,l){const h=a.array,d=a.usage,c=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,l,h){const d=l.array,c=l.updateRanges;if(i.bindBuffer(h,a),c.length===0)i.bufferSubData(h,0,d);else{c.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<c.length;p++){const _=c[f],M=c[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,c[f]=M)}c.length=f+1;for(let p=0,_=c.length;p<_;p++){const M=c[p];i.bufferSubData(h,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}class ci extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,d=l+1,c=e/a,f=t/l,p=[],_=[],M=[],g=[];for(let v=0;v<d;v++){const T=v*f-o;for(let A=0;A<h;A++){const R=A*c-r;_.push(R,-T,0),M.push(0,0,1),g.push(A/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let T=0;T<a;T++){const A=T+h*v,R=T+h*(v+1),k=T+1+h*(v+1),U=T+1+h*v;p.push(A,R,U),p.push(R,k,U)}this.setIndex(p),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(M,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}var Dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ny=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,By=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vy=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$y=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xy=`#ifdef USE_IRIDESCENCE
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
#endif`,jy=`#ifdef USE_BUMPMAP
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nx=`#define PI 3.141592653589793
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
} // validated`,ix=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Px=`PhysicalMaterial material;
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
#endif`,Ix=`struct PhysicalMaterial {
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
}`,Lx=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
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
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L1=`varying vec2 vUv;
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
}`,U1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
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
}`,$1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,tM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,rM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,hM=`uniform float rotation;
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
}`,uM=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Dy,alphahash_pars_fragment:Ny,alphamap_fragment:Uy,alphamap_pars_fragment:Oy,alphatest_fragment:ky,alphatest_pars_fragment:Fy,aomap_fragment:By,aomap_pars_fragment:zy,batching_pars_vertex:Vy,batching_vertex:Hy,begin_vertex:Gy,beginnormal_vertex:Wy,bsdfs:$y,iridescence_fragment:Xy,bumpmap_pars_fragment:jy,clipping_planes_fragment:qy,clipping_planes_pars_fragment:Yy,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:Jy,color_fragment:Zy,color_pars_fragment:Qy,color_pars_vertex:ex,color_vertex:tx,common:nx,cube_uv_reflection_fragment:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ox,emissivemap_fragment:ax,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:dx,envmap_pars_fragment:fx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Ex,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:_x,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:Mx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Sx,lights_pars_begin:bx,lights_toon_fragment:Tx,lights_toon_pars_fragment:Ax,lights_phong_fragment:Cx,lights_phong_pars_fragment:Rx,lights_physical_fragment:Px,lights_physical_pars_fragment:Ix,lights_fragment_begin:Lx,lights_fragment_maps:Dx,lights_fragment_end:Nx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Fx,map_fragment:Bx,map_pars_fragment:zx,map_particle_fragment:Vx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Wx,morphinstance_vertex:$x,morphcolor_vertex:Xx,morphnormal_vertex:jx,morphtarget_pars_vertex:qx,morphtarget_vertex:Yx,normal_fragment_begin:Kx,normal_fragment_maps:Jx,normal_pars_fragment:Zx,normal_pars_vertex:Qx,normal_vertex:e1,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:_1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:x1,skinnormal_vertex:M1,specularmap_fragment:w1,specularmap_pars_fragment:S1,tonemapping_fragment:b1,tonemapping_pars_fragment:E1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:P1,worldpos_vertex:I1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:O1,cube_frag:k1,depth_vert:F1,depth_frag:B1,distanceRGBA_vert:z1,distanceRGBA_frag:V1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:W1,linedashed_frag:$1,meshbasic_vert:X1,meshbasic_frag:j1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:K1,meshmatcap_frag:J1,meshnormal_vert:Z1,meshnormal_frag:Q1,meshphong_vert:eM,meshphong_frag:tM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:sM,meshtoon_frag:rM,points_vert:oM,points_frag:aM,shadow_vert:lM,shadow_frag:cM,sprite_vert:hM,sprite_frag:uM},me={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},fi={basic:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Sn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Sn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Sn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Sn([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Sn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Sn([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Sn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Sn([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Sn([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Sn([me.lights,me.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};fi.physical={uniforms:Sn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ll={r:0,b:0,g:0},Ds=new xi,dM=new Ye;function fM(i,e,t,n,s,r,o){const a=new Be(0);let l=r===!0?0:1,h,d,c=null,f=0,p=null;function _(T){let A=T.isScene===!0?T.background:null;return A&&A.isTexture&&(A=(T.backgroundBlurriness>0?t:e).get(A)),A}function M(T){let A=!1;const R=_(T);R===null?v(a,l):R&&R.isColor&&(v(R,1),A=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,A){const R=_(A);R&&(R.isCubeTexture||R.mapping===pc)?(d===void 0&&(d=new B(new oe(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:io(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(k,U,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ds.copy(A.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(dM.makeRotationFromEuler(Ds)),d.material.toneMapped=mt.getTransfer(R.colorSpace)!==Ut,(c!==R||f!==R.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,c=R,f=R.version,p=i.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new B(new ci(2,2),new Zi({name:"BackgroundMaterial",uniforms:io(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=mt.getTransfer(R.colorSpace)!==Ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(c!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,c=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function v(T,A){T.getRGB(ll,Yg(i)),n.buffers.color.setClear(ll.r,ll.g,ll.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),l=A,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,v(a,l)},render:M,addToRenderList:g}}function pM(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,w,P,C,$){let J=!1;const Y=c(C,P,w);r!==Y&&(r=Y,h(r.object)),J=p(x,C,P,$),J&&_(x,C,P,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,R(x,w,P,C),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function h(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function c(x,w,P){const C=P.wireframe===!0;let $=n[x.id];$===void 0&&($={},n[x.id]=$);let J=$[w.id];J===void 0&&(J={},$[w.id]=J);let Y=J[C];return Y===void 0&&(Y=f(l()),J[C]=Y),Y}function f(x){const w=[],P=[],C=[];for(let $=0;$<t;$++)w[$]=0,P[$]=0,C[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:C,object:x,attributes:{},index:null}}function p(x,w,P,C){const $=r.attributes,J=w.attributes;let Y=0;const re=P.getAttributes();for(const Z in re)if(re[Z].location>=0){const be=$[Z];let Le=J[Z];if(Le===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(Le=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(Le=x.instanceColor)),be===void 0||be.attribute!==Le||Le&&be.data!==Le.data)return!0;Y++}return r.attributesNum!==Y||r.index!==C}function _(x,w,P,C){const $={},J=w.attributes;let Y=0;const re=P.getAttributes();for(const Z in re)if(re[Z].location>=0){let be=J[Z];be===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(be=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(be=x.instanceColor));const Le={};Le.attribute=be,be&&be.data&&(Le.data=be.data),$[Z]=Le,Y++}r.attributes=$,r.attributesNum=Y,r.index=C}function M(){const x=r.newAttributes;for(let w=0,P=x.length;w<P;w++)x[w]=0}function g(x){v(x,0)}function v(x,w){const P=r.newAttributes,C=r.enabledAttributes,$=r.attributeDivisors;P[x]=1,C[x]===0&&(i.enableVertexAttribArray(x),C[x]=1),$[x]!==w&&(i.vertexAttribDivisor(x,w),$[x]=w)}function T(){const x=r.newAttributes,w=r.enabledAttributes;for(let P=0,C=w.length;P<C;P++)w[P]!==x[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function A(x,w,P,C,$,J,Y){Y===!0?i.vertexAttribIPointer(x,w,P,$,J):i.vertexAttribPointer(x,w,P,C,$,J)}function R(x,w,P,C){M();const $=C.attributes,J=P.getAttributes(),Y=w.defaultAttributeValues;for(const re in J){const Z=J[re];if(Z.location>=0){let Se=$[re];if(Se===void 0&&(re==="instanceMatrix"&&x.instanceMatrix&&(Se=x.instanceMatrix),re==="instanceColor"&&x.instanceColor&&(Se=x.instanceColor)),Se!==void 0){const be=Se.normalized,Le=Se.itemSize,Ke=e.get(Se);if(Ke===void 0)continue;const We=Ke.buffer,te=Ke.type,le=Ke.bytesPerElement,Re=te===i.INT||te===i.UNSIGNED_INT||Se.gpuType===ad;if(Se.isInterleavedBufferAttribute){const Me=Se.data,Xe=Me.stride,ze=Se.offset;if(Me.isInstancedInterleavedBuffer){for(let et=0;et<Z.locationSize;et++)v(Z.location+et,Me.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let et=0;et<Z.locationSize;et++)g(Z.location+et);i.bindBuffer(i.ARRAY_BUFFER,We);for(let et=0;et<Z.locationSize;et++)A(Z.location+et,Le/Z.locationSize,te,be,Xe*le,(ze+Le/Z.locationSize*et)*le,Re)}else{if(Se.isInstancedBufferAttribute){for(let Me=0;Me<Z.locationSize;Me++)v(Z.location+Me,Se.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Me=0;Me<Z.locationSize;Me++)g(Z.location+Me);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Me=0;Me<Z.locationSize;Me++)A(Z.location+Me,Le/Z.locationSize,te,be,Le*le,Le/Z.locationSize*Me*le,Re)}}else if(Y!==void 0){const be=Y[re];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Z.location,be);break;case 3:i.vertexAttrib3fv(Z.location,be);break;case 4:i.vertexAttrib4fv(Z.location,be);break;default:i.vertexAttrib1fv(Z.location,be)}}}}T()}function k(){b();for(const x in n){const w=n[x];for(const P in w){const C=w[P];for(const $ in C)d(C[$].object),delete C[$];delete w[P]}delete n[x]}}function U(x){if(n[x.id]===void 0)return;const w=n[x.id];for(const P in w){const C=w[P];for(const $ in C)d(C[$].object),delete C[$];delete w[P]}delete n[x.id]}function E(x){for(const w in n){const P=n[w];if(P[x.id]===void 0)continue;const C=P[x.id];for(const $ in C)d(C[$].object),delete C[$];delete P[x.id]}}function b(){I(),o=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:I,dispose:k,releaseStatesOfGeometry:U,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:g,disableUnusedAttributes:T}}function mM(i,e,t){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,c){c!==0&&(i.drawArraysInstanced(n,h,d,c),t.update(d,n,c))}function a(h,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,c);let p=0;for(let _=0;_<c;_++)p+=d[_];t.update(p,n,1)}function l(h,d,c,f){if(c===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<h.length;_++)o(h[_],d[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,d,0,f,0,c);let _=0;for(let M=0;M<c;M++)_+=d[M];for(let M=0;M<f.length;M++)t.update(_,n,f[M])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==$n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const b=E===xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ji&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!b)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const d=l(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const c=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=_>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:c,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:R,vertexTextures:k,maxSamples:U}}function _M(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ds,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const p=c.length!==0||f||n!==0||s;return s=f,n=c.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=d(c,f,0)},this.setState=function(c,f,p){const _=c.clippingPlanes,M=c.clipIntersection,g=c.clipShadows,v=i.get(c);if(!s||_===null||_.length===0||r&&!g)r?d(null):h();else{const T=r?0:n,A=T*4;let R=v.clippingState||null;l.value=R,R=d(_,f,A,p);for(let k=0;k!==A;++k)R[k]=t[k];v.clippingState=R,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(c,f,p,_){const M=c!==null?c.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const v=p+M*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<v)&&(g=new Float32Array(v));for(let A=0,R=p;A!==M;++A,R+=4)o.copy(c[A]).applyMatrix4(T,a),o.normal.toArray(g,R),g[R+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function vM(i){let e=new WeakMap;function t(o,a){return a===iu?o.mapping=Zr:a===su&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===iu||a===su)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new Ry(l.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class vd extends Kg{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Br=4,yp=[.125,.215,.35,.446,.526,.582],Bs=20,lh=new vd,xp=new Be;let ch=null,hh=0,uh=0,dh=!1;const ks=(1+Math.sqrt(5))/2,Cr=1/ks,Mp=[new F(-ks,Cr,0),new F(ks,Cr,0),new F(-Cr,0,ks),new F(Cr,0,ks),new F(0,ks,-Cr),new F(0,ks,Cr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class wp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:xa,format:$n,colorSpace:un,depthBuffer:!1},s=Sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yM(r)),this._blurMaterial=xM(r,e,t)}return s}_compileMaterial(e){const t=new B(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,n,s){const a=new bn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(xp),d.toneMapping=vs,d.autoClear=!1;const p=new Pn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),_=new B(new oe,p);let M=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,M=!0):(p.color.copy(xp),M=!0);for(let v=0;v<6;v++){const T=v%3;T===0?(a.up.set(0,l[v],0),a.lookAt(h[v],0,0)):T===1?(a.up.set(0,0,l[v]),a.lookAt(0,h[v],0)):(a.up.set(0,l[v],0),a.lookAt(0,0,h[v]));const A=this._cubeSize;cl(s,T*A,v>2?A:0,A,A),d.setRenderTarget(s),M&&d.render(_,a),d.render(e,a)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=c,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Zr||e.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new B(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;cl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,lh)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mp[(s-r-1)%Mp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,c=new B(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bs-1),M=r/_,g=isFinite(r)?1+Math.floor(d*M):Bs;g>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bs}`);const v=[];let T=0;for(let E=0;E<Bs;++E){const b=E/M,I=Math.exp(-b*b/2);v.push(I),E===0?T+=I:E<g&&(T+=2*I)}for(let E=0;E<v.length;E++)v[E]=v[E]/T;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=v,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:A}=this;f.dTheta.value=_,f.mipInt.value=A-n;const R=this._sizeLods[s],k=3*R*(s>A-Br?s-A+Br:0),U=4*(this._cubeSize-R);cl(t,k,U,3*R,2*R),l.setRenderTarget(t),l.render(c,lh)}}function yM(i){const e=[],t=[],n=[];let s=i;const r=i-Br+1+yp.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Br?l=yp[o-i+Br-1]:o===0&&(l=0),n.push(l);const h=1/(a-2),d=-h,c=1+h,f=[d,d,c,d,c,c,d,d,c,c,d,c],p=6,_=6,M=3,g=2,v=1,T=new Float32Array(M*_*p),A=new Float32Array(g*_*p),R=new Float32Array(v*_*p);for(let U=0;U<p;U++){const E=U%3*2/3-1,b=U>2?0:-1,I=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];T.set(I,M*_*U),A.set(f,g*_*U);const x=[U,U,U,U,U,U];R.set(x,v*_*U)}const k=new nn;k.setAttribute("position",new An(T,M)),k.setAttribute("uv",new An(A,g)),k.setAttribute("faceIndex",new An(R,v)),e.push(k),s>Br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sp(i,e,t){const n=new Zs(i,e,t);return n.texture.mapping=pc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xM(i,e,t){const n=new Float32Array(Bs),s=new F(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yd(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function bp(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yd(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Ep(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function yd(){return`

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
	`}function MM(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===iu||l===su,d=l===Zr||l===Qr;if(h||d){let c=e.get(a);const f=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new wp(i)),c=h?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const p=a.image;return h&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new wp(i)),c=h?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let l=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&l++;return l===h}function r(a){const l=a.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wM(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ul("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function SM(i,e,t,n){const s={},r=new WeakMap;function o(c){const f=c.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const M=f.morphAttributes[_];for(let g=0,v=M.length;g<v;g++)e.remove(M[g])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(c,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(c){const f=c.attributes;for(const _ in f)e.update(f[_],i.ARRAY_BUFFER);const p=c.morphAttributes;for(const _ in p){const M=p[_];for(let g=0,v=M.length;g<v;g++)e.update(M[g],i.ARRAY_BUFFER)}}function h(c){const f=[],p=c.index,_=c.attributes.position;let M=0;if(p!==null){const T=p.array;M=p.version;for(let A=0,R=T.length;A<R;A+=3){const k=T[A+0],U=T[A+1],E=T[A+2];f.push(k,U,U,E,E,k)}}else if(_!==void 0){const T=_.array;M=_.version;for(let A=0,R=T.length/3-1;A<R;A+=3){const k=A+0,U=A+1,E=A+2;f.push(k,U,U,E,E,k)}}else return;const g=new(Gg(f)?qg:jg)(f,1);g.version=M;const v=r.get(c);v&&e.remove(v),r.set(c,g)}function d(c){const f=r.get(c);if(f){const p=c.index;p!==null&&f.version<p.version&&h(c)}else h(c);return r.get(c)}return{get:a,update:l,getWireframeAttribute:d}}function bM(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function h(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),t.update(p,n,_))}function d(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let v=0;v<_;v++)g+=p[v];t.update(g,n,1)}function c(f,p,_,M){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<f.length;v++)h(f[v]/o,p[v],M[v]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,M,0,_);let v=0;for(let T=0;T<_;T++)v+=p[T];for(let T=0;T<M.length;T++)t.update(v,n,M[T])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=c}function EM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function TM(i,e,t){const n=new WeakMap,s=new vt;function r(o,a,l){const h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==c){let x=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let R=0;_===!0&&(R=1),M===!0&&(R=2),g===!0&&(R=3);let k=a.attributes.position.count*R,U=1;k>e.maxTextureSize&&(U=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const E=new Float32Array(k*U*4*c),b=new $g(E,k,U,c);b.type=ni,b.needsUpdate=!0;const I=R*4;for(let w=0;w<c;w++){const P=v[w],C=T[w],$=A[w],J=k*U*4*w;for(let Y=0;Y<P.count;Y++){const re=Y*I;_===!0&&(s.fromBufferAttribute(P,Y),E[J+re+0]=s.x,E[J+re+1]=s.y,E[J+re+2]=s.z,E[J+re+3]=0),M===!0&&(s.fromBufferAttribute(C,Y),E[J+re+4]=s.x,E[J+re+5]=s.y,E[J+re+6]=s.z,E[J+re+7]=0),g===!0&&(s.fromBufferAttribute($,Y),E[J+re+8]=s.x,E[J+re+9]=s.y,E[J+re+10]=s.z,E[J+re+11]=$.itemSize===4?s.w:1)}}f={count:c,texture:b,size:new de(k,U)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<h.length;g++)_+=h[g];const M=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function AM(i,e,t,n){let s=new WeakMap;function r(l){const h=n.render.frame,d=l.geometry,c=e.get(l,d);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return c}function o(){s=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}class Qg extends Qt{constructor(e,t,n,s,r,o,a,l,h,d=Hr){if(d!==Hr&&d!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Hr&&(n=Js),n===void 0&&d===to&&(n=eo),super(null,s,r,o,a,l,d,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const e0=new Qt,Tp=new Qg(1,1),t0=new $g,n0=new fy,i0=new Jg,Ap=[],Cp=[],Rp=new Float32Array(16),Pp=new Float32Array(9),Ip=new Float32Array(4);function fo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ap[s];if(r===void 0&&(r=new Float32Array(s),Ap[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function CM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function RM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function PM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function IM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function LM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),tn(t,n)}}function DM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),tn(t,n)}}function NM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),tn(t,n)}}function UM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function OM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function kM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function FM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function BM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function VM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function HM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function GM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tp.compareFunction=Vg,r=Tp):r=e0,t.setTexture2D(e||r,s)}function WM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||n0,s)}function $M(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||i0,s)}function XM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||t0,s)}function jM(i){switch(i){case 5126:return CM;case 35664:return RM;case 35665:return PM;case 35666:return IM;case 35674:return LM;case 35675:return DM;case 35676:return NM;case 5124:case 35670:return UM;case 35667:case 35671:return OM;case 35668:case 35672:return kM;case 35669:case 35673:return FM;case 5125:return BM;case 36294:return zM;case 36295:return VM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return XM}}function qM(i,e){i.uniform1fv(this.addr,e)}function YM(i,e){const t=fo(e,this.size,2);i.uniform2fv(this.addr,t)}function KM(i,e){const t=fo(e,this.size,3);i.uniform3fv(this.addr,t)}function JM(i,e){const t=fo(e,this.size,4);i.uniform4fv(this.addr,t)}function ZM(i,e){const t=fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function QM(i,e){const t=fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ew(i,e){const t=fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tw(i,e){i.uniform1iv(this.addr,e)}function nw(i,e){i.uniform2iv(this.addr,e)}function iw(i,e){i.uniform3iv(this.addr,e)}function sw(i,e){i.uniform4iv(this.addr,e)}function rw(i,e){i.uniform1uiv(this.addr,e)}function ow(i,e){i.uniform2uiv(this.addr,e)}function aw(i,e){i.uniform3uiv(this.addr,e)}function lw(i,e){i.uniform4uiv(this.addr,e)}function cw(i,e,t){const n=this.cache,s=e.length,r=gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||e0,r[o])}function hw(i,e,t){const n=this.cache,s=e.length,r=gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||n0,r[o])}function uw(i,e,t){const n=this.cache,s=e.length,r=gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||i0,r[o])}function dw(i,e,t){const n=this.cache,s=e.length,r=gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||t0,r[o])}function fw(i){switch(i){case 5126:return qM;case 35664:return YM;case 35665:return KM;case 35666:return JM;case 35674:return ZM;case 35675:return QM;case 35676:return ew;case 5124:case 35670:return tw;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return sw;case 5125:return rw;case 36294:return ow;case 36295:return aw;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return hw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return dw}}class pw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jM(t.type)}}class mw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fw(t.type)}}class gw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const fh=/(\w+)(\])?(\[|\.)?/g;function Lp(i,e){i.seq.push(e),i.map[e.id]=e}function _w(i,e,t){const n=i.name,s=n.length;for(fh.lastIndex=0;;){const r=fh.exec(n),o=fh.lastIndex;let a=r[1];const l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Lp(t,h===void 0?new pw(a,i,e):new mw(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new gw(a),Lp(t,c)),t=c}}}class Ol{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_w(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Dp(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const vw=37297;let yw=0;function xw(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Mw(i){const e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(i);let n;switch(e===t?n="":e===$l&&t===Wl?n="LinearDisplayP3ToLinearSRGB":e===Wl&&t===$l&&(n="LinearSRGBToLinearDisplayP3"),i){case un:case mc:return[n,"LinearTransferOETF"];case vn:case pd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Np(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xw(i.getShaderSource(e),o)}else return s}function ww(i,e){const t=Mw(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Sw(i,e){let t;switch(e){case Sv:t="Linear";break;case bv:t="Reinhard";break;case Ev:t="Cineon";break;case Ag:t="ACESFilmic";break;case Av:t="AgX";break;case Cv:t="Neutral";break;case Tv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hl=new F;function bw(){mt.getLuminanceCoefficients(hl);const i=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ew(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Tw(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Aw(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function Up(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(Cw,Pw)}const Rw=new Map;function Pw(i,e){let t=Ze[e];if(t===void 0){const n=Rw.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}const Iw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(Iw,Lw)}function Lw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Dw(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bg?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Nw(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zr:case Qr:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uw(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qr:e="ENVMAP_MODE_REFRACTION";break}return e}function Ow(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tg:e="ENVMAP_BLENDING_MULTIPLY";break;case Mv:e="ENVMAP_BLENDING_MIX";break;case wv:e="ENVMAP_BLENDING_ADD";break}return e}function kw(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fw(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Dw(t),h=Nw(t),d=Uw(t),c=Ow(t),f=kw(t),p=Ew(t),_=Tw(r),M=s.createProgram();let g,v,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Wo).join(`
`),g.length>0&&(g+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Wo).join(`
`),v.length>0&&(v+=`
`)):(g=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),v=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?Ze.tonemapping_pars_fragment:"",t.toneMapping!==vs?Sw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ww("linearToOutputTexel",t.outputColorSpace),bw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Du(o),o=Up(o,t),o=Op(o,t),a=Du(a),a=Up(a,t),a=Op(a,t),o=kp(o),a=kp(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["#define varying in",t.glslVersion===ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const A=T+g+o,R=T+v+a,k=Dp(s,s.VERTEX_SHADER,A),U=Dp(s,s.FRAGMENT_SHADER,R);s.attachShader(M,k),s.attachShader(M,U),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(w){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(M).trim(),C=s.getShaderInfoLog(k).trim(),$=s.getShaderInfoLog(U).trim();let J=!0,Y=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,k,U);else{const re=Np(s,k,"vertex"),Z=Np(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+re+`
`+Z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(C===""||$==="")&&(Y=!1);Y&&(w.diagnostics={runnable:J,programLog:P,vertexShader:{log:C,prefix:g},fragmentShader:{log:$,prefix:v}})}s.deleteShader(k),s.deleteShader(U),b=new Ol(s,M),I=Aw(s,M)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let I;this.getAttributes=function(){return I===void 0&&E(this),I};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(M,vw)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yw++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=k,this.fragmentShader=U,this}let Bw=0;class zw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vw(e),t.set(e,n)),n}}class Vw{constructor(e){this.id=Bw++,this.code=e,this.usedTimes=0}}function Hw(i,e,t,n,s,r,o){const a=new gd,l=new zw,h=new Set,d=[],c=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,p=s.vertexTextures;let _=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return h.add(x),x===0?"uv":`uv${x}`}function v(x,w,P,C,$){const J=C.fog,Y=$.geometry,re=x.isMeshStandardMaterial?C.environment:null,Z=(x.isMeshStandardMaterial?t:e).get(x.envMap||re),Se=Z&&Z.mapping===pc?Z.image.height:null,be=M[x.type];x.precision!==null&&(_=s.getMaxPrecision(x.precision),_!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",_,"instead."));const Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ke=Le!==void 0?Le.length:0;let We=0;Y.morphAttributes.position!==void 0&&(We=1),Y.morphAttributes.normal!==void 0&&(We=2),Y.morphAttributes.color!==void 0&&(We=3);let te,le,Re,Me;if(be){const Wt=fi[be];te=Wt.vertexShader,le=Wt.fragmentShader}else te=x.vertexShader,le=x.fragmentShader,l.update(x),Re=l.getVertexShaderID(x),Me=l.getFragmentShaderID(x);const Xe=i.getRenderTarget(),ze=$.isInstancedMesh===!0,et=$.isBatchedMesh===!0,ht=!!x.map,it=!!x.matcap,z=!!Z,ln=!!x.aoMap,tt=!!x.lightMap,ot=!!x.bumpMap,He=!!x.normalMap,Ct=!!x.displacementMap,Ge=!!x.emissiveMap,O=!!x.metalnessMap,L=!!x.roughnessMap,X=x.anisotropy>0,ne=x.clearcoat>0,ae=x.dispersion>0,ie=x.iridescence>0,ge=x.sheen>0,ce=x.transmission>0,we=X&&!!x.anisotropyMap,at=ne&&!!x.clearcoatMap,he=ne&&!!x.clearcoatNormalMap,Ae=ne&&!!x.clearcoatRoughnessMap,ke=ie&&!!x.iridescenceMap,Ve=ie&&!!x.iridescenceThicknessMap,Ee=ge&&!!x.sheenColorMap,nt=ge&&!!x.sheenRoughnessMap,je=!!x.specularMap,Et=!!x.specularColorMap,V=!!x.specularIntensityMap,xe=ce&&!!x.transmissionMap,ee=ce&&!!x.thicknessMap,se=!!x.gradientMap,_e=!!x.alphaMap,ve=x.alphaTest>0,Je=!!x.alphaHash,zt=!!x.extensions;let sn=vs;x.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(sn=i.toneMapping);const lt={shaderID:be,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:le,defines:x.defines,customVertexShaderID:Re,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:_,batching:et,batchingColor:et&&$._colorsTexture!==null,instancing:ze,instancingColor:ze&&$.instanceColor!==null,instancingMorph:ze&&$.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:un,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:it,envMap:z,envMapMode:z&&Z.mapping,envMapCubeUVHeight:Se,aoMap:ln,lightMap:tt,bumpMap:ot,normalMap:He,displacementMap:p&&Ct,emissiveMap:Ge,normalMapObjectSpace:He&&x.normalMapType===Nv,normalMapTangentSpace:He&&x.normalMapType===zg,metalnessMap:O,roughnessMap:L,anisotropy:X,anisotropyMap:we,clearcoat:ne,clearcoatMap:at,clearcoatNormalMap:he,clearcoatRoughnessMap:Ae,dispersion:ae,iridescence:ie,iridescenceMap:ke,iridescenceThicknessMap:Ve,sheen:ge,sheenColorMap:Ee,sheenRoughnessMap:nt,specularMap:je,specularColorMap:Et,specularIntensityMap:V,transmission:ce,transmissionMap:xe,thicknessMap:ee,gradientMap:se,opaque:x.transparent===!1&&x.blending===Vr&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:ve,alphaHash:Je,combine:x.combine,mapUv:ht&&g(x.map.channel),aoMapUv:ln&&g(x.aoMap.channel),lightMapUv:tt&&g(x.lightMap.channel),bumpMapUv:ot&&g(x.bumpMap.channel),normalMapUv:He&&g(x.normalMap.channel),displacementMapUv:Ct&&g(x.displacementMap.channel),emissiveMapUv:Ge&&g(x.emissiveMap.channel),metalnessMapUv:O&&g(x.metalnessMap.channel),roughnessMapUv:L&&g(x.roughnessMap.channel),anisotropyMapUv:we&&g(x.anisotropyMap.channel),clearcoatMapUv:at&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&g(x.sheenRoughnessMap.channel),specularMapUv:je&&g(x.specularMap.channel),specularColorMapUv:Et&&g(x.specularColorMap.channel),specularIntensityMapUv:V&&g(x.specularIntensityMap.channel),transmissionMapUv:xe&&g(x.transmissionMap.channel),thicknessMapUv:ee&&g(x.thicknessMap.channel),alphaMapUv:_e&&g(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(He||X),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!Y.attributes.uv&&(ht||_e),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:f,skinning:$.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ke,morphTextureStride:We,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:sn,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gn,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function T(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(A(w,x),R(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function A(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function R(x,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),x.push(a.mask)}function k(x){const w=M[x.type];let P;if(w){const C=fi[w];P=Ey.clone(C.uniforms)}else P=x.uniforms;return P}function U(x,w){let P;for(let C=0,$=d.length;C<$;C++){const J=d[C];if(J.cacheKey===w){P=J,++P.usedTimes;break}}return P===void 0&&(P=new Fw(i,w,x,r),d.push(P)),P}function E(x){if(--x.usedTimes===0){const w=d.indexOf(x);d[w]=d[d.length-1],d.pop(),x.destroy()}}function b(x){l.remove(x)}function I(){l.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:k,acquireProgram:U,releaseProgram:E,releaseShaderCache:b,programs:d,dispose:I}}function Gw(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ww(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zp(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,f,p,_,M,g){let v=i[e];return v===void 0?(v={id:c.id,object:c,geometry:f,material:p,groupOrder:_,renderOrder:c.renderOrder,z:M,group:g},i[e]=v):(v.id=c.id,v.object=c,v.geometry=f,v.material=p,v.groupOrder=_,v.renderOrder=c.renderOrder,v.z=M,v.group=g),e++,v}function a(c,f,p,_,M,g){const v=o(c,f,p,_,M,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function l(c,f,p,_,M,g){const v=o(c,f,p,_,M,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(c,f){t.length>1&&t.sort(c||Ww),n.length>1&&n.sort(f||Bp),s.length>1&&s.sort(f||Bp)}function d(){for(let c=e,f=i.length;c<f;c++){const p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:h}}function $w(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new zp,i.set(n,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function jw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qw=0;function Yw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kw(i){const e=new Xw,t=jw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);const s=new F,r=new Ye,o=new Ye;function a(h){let d=0,c=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,_=0,M=0,g=0,v=0,T=0,A=0,R=0,k=0,U=0,E=0;h.sort(Yw);for(let I=0,x=h.length;I<x;I++){const w=h[I],P=w.color,C=w.intensity,$=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=P.r*C,c+=P.g*C,f+=P.b*C;else if(w.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(w.sh.coefficients[Y],C);E++}else if(w.isDirectionalLight){const Y=e.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const re=w.shadow,Z=t.get(w);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=w.shadow.matrix,T++}n.directional[p]=Y,p++}else if(w.isSpotLight){const Y=e.get(w);Y.position.setFromMatrixPosition(w.matrixWorld),Y.color.copy(P).multiplyScalar(C),Y.distance=$,Y.coneCos=Math.cos(w.angle),Y.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Y.decay=w.decay,n.spot[M]=Y;const re=w.shadow;if(w.map&&(n.spotLightMap[k]=w.map,k++,re.updateMatrices(w),w.castShadow&&U++),n.spotLightMatrix[M]=re.matrix,w.castShadow){const Z=t.get(w);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=J,R++}M++}else if(w.isRectAreaLight){const Y=e.get(w);Y.color.copy(P).multiplyScalar(C),Y.halfWidth.set(w.width*.5,0,0),Y.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=Y,g++}else if(w.isPointLight){const Y=e.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),Y.distance=w.distance,Y.decay=w.decay,w.castShadow){const re=w.shadow,Z=t.get(w);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,Z.shadowCameraNear=re.camera.near,Z.shadowCameraFar=re.camera.far,n.pointShadow[_]=Z,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=w.shadow.matrix,A++}n.point[_]=Y,_++}else if(w.isHemisphereLight){const Y=e.get(w);Y.skyColor.copy(w.color).multiplyScalar(C),Y.groundColor.copy(w.groundColor).multiplyScalar(C),n.hemi[v]=Y,v++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=c,n.ambient[2]=f;const b=n.hash;(b.directionalLength!==p||b.pointLength!==_||b.spotLength!==M||b.rectAreaLength!==g||b.hemiLength!==v||b.numDirectionalShadows!==T||b.numPointShadows!==A||b.numSpotShadows!==R||b.numSpotMaps!==k||b.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=R,n.spotShadowMap.length=R,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=R+k-U,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=E,b.directionalLength=p,b.pointLength=_,b.spotLength=M,b.rectAreaLength=g,b.hemiLength=v,b.numDirectionalShadows=T,b.numPointShadows=A,b.numSpotShadows=R,b.numSpotMaps=k,b.numLightProbes=E,n.version=qw++)}function l(h,d){let c=0,f=0,p=0,_=0,M=0;const g=d.matrixWorldInverse;for(let v=0,T=h.length;v<T;v++){const A=h[v];if(A.isDirectionalLight){const R=n.directional[c];R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),c++}else if(A.isSpotLight){const R=n.spot[p];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(A.isRectAreaLight){const R=n.rectArea[_];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(A.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){const R=n.hemi[M];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(g),M++}}}return{setup:a,setupView:l,state:n}}function Vp(i){const e=new Kw(i),t=[],n=[];function s(d){h.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jw(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Vp(i),e.set(s,[a])):r>=o.length?(a=new Vp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Zw extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qw extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const eS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tS=`uniform sampler2D shadow_pass;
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
}`;function nS(i,e,t){let n=new _d;const s=new de,r=new de,o=new vt,a=new Zw({depthPacking:Dv}),l=new Qw,h={},d=t.maxTextureSize,c={[Ki]:Tn,[Tn]:Ki,[Gn]:Gn},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:eS,fragmentShader:tS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new B(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bg;let v=this.type;this.render=function(U,E,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;const I=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(_s),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const C=v!==Oi&&this.type===Oi,$=v===Oi&&this.type!==Oi;for(let J=0,Y=U.length;J<Y;J++){const re=U[J],Z=re.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const Se=Z.getFrameExtents();if(s.multiply(Se),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Se.x),s.x=r.x*Se.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Se.y),s.y=r.y*Se.y,Z.mapSize.y=r.y)),Z.map===null||C===!0||$===!0){const Le=this.type!==Oi?{minFilter:En,magFilter:En}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Zs(s.x,s.y,Le),Z.map.texture.name=re.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const be=Z.getViewportCount();for(let Le=0;Le<be;Le++){const Ke=Z.getViewport(Le);o.set(r.x*Ke.x,r.y*Ke.y,r.x*Ke.z,r.y*Ke.w),P.viewport(o),Z.updateMatrices(re,Le),n=Z.getFrustum(),R(E,b,Z.camera,re,this.type)}Z.isPointLightShadow!==!0&&this.type===Oi&&T(Z,b),Z.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(I,x,w)};function T(U,E){const b=e.update(M);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,p.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Zs(s.x,s.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(E,null,b,f,M,null),p.uniforms.shadow_pass.value=U.mapPass.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(E,null,b,p,M,null)}function A(U,E,b,I){let x=null;const w=b.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(w!==void 0)x=w;else if(x=b.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=x.uuid,C=E.uuid;let $=h[P];$===void 0&&($={},h[P]=$);let J=$[C];J===void 0&&(J=x.clone(),$[C]=J,E.addEventListener("dispose",k)),x=J}if(x.visible=E.visible,x.wireframe=E.wireframe,I===Oi?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:c[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=i.properties.get(x);P.light=b}return x}function R(U,E,b,I,x){if(U.visible===!1)return;if(U.layers.test(E.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&x===Oi)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,U.matrixWorld);const C=e.update(U),$=U.material;if(Array.isArray($)){const J=C.groups;for(let Y=0,re=J.length;Y<re;Y++){const Z=J[Y],Se=$[Z.materialIndex];if(Se&&Se.visible){const be=A(U,Se,I,x);U.onBeforeShadow(i,U,E,b,C,be,Z),i.renderBufferDirect(b,null,C,be,U,Z),U.onAfterShadow(i,U,E,b,C,be,Z)}}}else if($.visible){const J=A(U,$,I,x);U.onBeforeShadow(i,U,E,b,C,J,null),i.renderBufferDirect(b,null,C,J,U,null),U.onAfterShadow(i,U,E,b,C,J,null)}}const P=U.children;for(let C=0,$=P.length;C<$;C++)R(P[C],E,b,I,x)}function k(U){U.target.removeEventListener("dispose",k);for(const b in h){const I=h[b],x=U.target.uuid;x in I&&(I[x].dispose(),delete I[x])}}}const iS={[Kh]:Jh,[Zh]:tu,[Qh]:nu,[Jr]:eu,[Jh]:Kh,[tu]:Zh,[nu]:Qh,[eu]:Jr};function sS(i){function e(){let V=!1;const xe=new vt;let ee=null;const se=new vt(0,0,0,0);return{setMask:function(_e){ee!==_e&&!V&&(i.colorMask(_e,_e,_e,_e),ee=_e)},setLocked:function(_e){V=_e},setClear:function(_e,ve,Je,zt,sn){sn===!0&&(_e*=zt,ve*=zt,Je*=zt),xe.set(_e,ve,Je,zt),se.equals(xe)===!1&&(i.clearColor(_e,ve,Je,zt),se.copy(xe))},reset:function(){V=!1,ee=null,se.set(-1,0,0,0)}}}function t(){let V=!1,xe=!1,ee=null,se=null,_e=null;return{setReversed:function(ve){xe=ve},setTest:function(ve){ve?Re(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ve){ee!==ve&&!V&&(i.depthMask(ve),ee=ve)},setFunc:function(ve){if(xe&&(ve=iS[ve]),se!==ve){switch(ve){case Kh:i.depthFunc(i.NEVER);break;case Jh:i.depthFunc(i.ALWAYS);break;case Zh:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Qh:i.depthFunc(i.EQUAL);break;case eu:i.depthFunc(i.GEQUAL);break;case tu:i.depthFunc(i.GREATER);break;case nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ve}},setLocked:function(ve){V=ve},setClear:function(ve){_e!==ve&&(i.clearDepth(ve),_e=ve)},reset:function(){V=!1,ee=null,se=null,_e=null}}}function n(){let V=!1,xe=null,ee=null,se=null,_e=null,ve=null,Je=null,zt=null,sn=null;return{setTest:function(lt){V||(lt?Re(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(lt){xe!==lt&&!V&&(i.stencilMask(lt),xe=lt)},setFunc:function(lt,Wt,Fn){(ee!==lt||se!==Wt||_e!==Fn)&&(i.stencilFunc(lt,Wt,Fn),ee=lt,se=Wt,_e=Fn)},setOp:function(lt,Wt,Fn){(ve!==lt||Je!==Wt||zt!==Fn)&&(i.stencilOp(lt,Wt,Fn),ve=lt,Je=Wt,zt=Fn)},setLocked:function(lt){V=lt},setClear:function(lt){sn!==lt&&(i.clearStencil(lt),sn=lt)},reset:function(){V=!1,xe=null,ee=null,se=null,_e=null,ve=null,Je=null,zt=null,sn=null}}}const s=new e,r=new t,o=new n,a=new WeakMap,l=new WeakMap;let h={},d={},c=new WeakMap,f=[],p=null,_=!1,M=null,g=null,v=null,T=null,A=null,R=null,k=null,U=new Be(0,0,0),E=0,b=!1,I=null,x=null,w=null,P=null,C=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,Y=0;const re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(re)[1]),J=Y>=1):re.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),J=Y>=2);let Z=null,Se={};const be=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ke=new vt().fromArray(be),We=new vt().fromArray(Le);function te(V,xe,ee,se){const _e=new Uint8Array(4),ve=i.createTexture();i.bindTexture(V,ve),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ee;Je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(xe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ve}const le={};le[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),r.setFunc(Jr),tt(!1),ot($f),Re(i.CULL_FACE),z(_s);function Re(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Me(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Xe(V,xe){return d[V]!==xe?(i.bindFramebuffer(V,xe),d[V]=xe,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ze(V,xe){let ee=f,se=!1;if(V){ee=c.get(xe),ee===void 0&&(ee=[],c.set(xe,ee));const _e=V.textures;if(ee.length!==_e.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Je=_e.length;ve<Je;ve++)ee[ve]=i.COLOR_ATTACHMENT0+ve;ee.length=_e.length,se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,se=!0);se&&i.drawBuffers(ee)}function et(V){return p!==V?(i.useProgram(V),p=V,!0):!1}const ht={[Fs]:i.FUNC_ADD,[sv]:i.FUNC_SUBTRACT,[rv]:i.FUNC_REVERSE_SUBTRACT};ht[ov]=i.MIN,ht[av]=i.MAX;const it={[lv]:i.ZERO,[cv]:i.ONE,[hv]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[gv]:i.SRC_ALPHA_SATURATE,[pv]:i.DST_COLOR,[dv]:i.DST_ALPHA,[uv]:i.ONE_MINUS_SRC_COLOR,[Yh]:i.ONE_MINUS_SRC_ALPHA,[mv]:i.ONE_MINUS_DST_COLOR,[fv]:i.ONE_MINUS_DST_ALPHA,[_v]:i.CONSTANT_COLOR,[vv]:i.ONE_MINUS_CONSTANT_COLOR,[yv]:i.CONSTANT_ALPHA,[xv]:i.ONE_MINUS_CONSTANT_ALPHA};function z(V,xe,ee,se,_e,ve,Je,zt,sn,lt){if(V===_s){_===!0&&(Me(i.BLEND),_=!1);return}if(_===!1&&(Re(i.BLEND),_=!0),V!==iv){if(V!==M||lt!==b){if((g!==Fs||A!==Fs)&&(i.blendEquation(i.FUNC_ADD),g=Fs,A=Fs),lt)switch(V){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xf:i.blendFunc(i.ONE,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,T=null,R=null,k=null,U.set(0,0,0),E=0,M=V,b=lt}return}_e=_e||xe,ve=ve||ee,Je=Je||se,(xe!==g||_e!==A)&&(i.blendEquationSeparate(ht[xe],ht[_e]),g=xe,A=_e),(ee!==v||se!==T||ve!==R||Je!==k)&&(i.blendFuncSeparate(it[ee],it[se],it[ve],it[Je]),v=ee,T=se,R=ve,k=Je),(zt.equals(U)===!1||sn!==E)&&(i.blendColor(zt.r,zt.g,zt.b,sn),U.copy(zt),E=sn),M=V,b=!1}function ln(V,xe){V.side===Gn?Me(i.CULL_FACE):Re(i.CULL_FACE);let ee=V.side===Tn;xe&&(ee=!ee),tt(ee),V.blending===Vr&&V.transparent===!1?z(_s):z(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),s.setMask(V.colorWrite);const se=V.stencilWrite;o.setTest(se),se&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(V){I!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),I=V)}function ot(V){V!==tv?(Re(i.CULL_FACE),V!==x&&(V===$f?i.cullFace(i.BACK):V===nv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),x=V}function He(V){V!==w&&(J&&i.lineWidth(V),w=V)}function Ct(V,xe,ee){V?(Re(i.POLYGON_OFFSET_FILL),(P!==xe||C!==ee)&&(i.polygonOffset(xe,ee),P=xe,C=ee)):Me(i.POLYGON_OFFSET_FILL)}function Ge(V){V?Re(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function O(V){V===void 0&&(V=i.TEXTURE0+$-1),Z!==V&&(i.activeTexture(V),Z=V)}function L(V,xe,ee){ee===void 0&&(Z===null?ee=i.TEXTURE0+$-1:ee=Z);let se=Se[ee];se===void 0&&(se={type:void 0,texture:void 0},Se[ee]=se),(se.type!==V||se.texture!==xe)&&(Z!==ee&&(i.activeTexture(ee),Z=ee),i.bindTexture(V,xe||le[V]),se.type=V,se.texture=xe)}function X(){const V=Se[Z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(V){Ke.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ke.copy(V))}function Ee(V){We.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),We.copy(V))}function nt(V,xe){let ee=l.get(xe);ee===void 0&&(ee=new WeakMap,l.set(xe,ee));let se=ee.get(V);se===void 0&&(se=i.getUniformBlockIndex(xe,V.name),ee.set(V,se))}function je(V,xe){const se=l.get(xe).get(V);a.get(xe)!==se&&(i.uniformBlockBinding(xe,se,V.__bindingPointIndex),a.set(xe,se))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,Se={},d={},c=new WeakMap,f=[],p=null,_=!1,M=null,g=null,v=null,T=null,A=null,R=null,k=null,U=new Be(0,0,0),E=0,b=!1,I=null,x=null,w=null,P=null,C=null,Ke.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Re,disable:Me,bindFramebuffer:Xe,drawBuffers:ze,useProgram:et,setBlending:z,setMaterial:ln,setFlipSided:tt,setCullFace:ot,setLineWidth:He,setPolygonOffset:Ct,setScissorTest:Ge,activeTexture:O,bindTexture:L,unbindTexture:X,compressedTexImage2D:ne,compressedTexImage3D:ae,texImage2D:Ae,texImage3D:ke,updateUBOMapping:nt,uniformBlockBinding:je,texStorage2D:at,texStorage3D:he,texSubImage2D:ie,texSubImage3D:ge,compressedTexSubImage2D:ce,compressedTexSubImage3D:we,scissor:Ve,viewport:Ee,reset:Et}}function Hp(i,e,t,n){const s=rS(n);switch(t){case Dg:return i*e;case Ug:return i*e;case Og:return i*e*2;case hd:return i*e/s.components*s.byteLength;case ud:return i*e/s.components*s.byteLength;case kg:return i*e*2/s.components*s.byteLength;case dd:return i*e*2/s.components*s.byteLength;case Ng:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case fd:return i*e*4/s.components*s.byteLength;case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:case lu:return Math.max(i,16)*Math.max(e,8)/4;case ru:case au:return Math.max(i,8)*Math.max(e,8)/2;case cu:case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Tu:case Au:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fg:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ru:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rS(i){switch(i){case Ji:case Pg:return{byteLength:1,components:1};case ca:case Ig:case xa:return{byteLength:2,components:1};case ld:case cd:return{byteLength:2,components:4};case Js:case ad:case ni:return{byteLength:4,components:1};case Lg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function oS(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new de,d=new WeakMap;let c;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(O,L){return p?new OffscreenCanvas(O,L):da("canvas")}function M(O,L,X){let ne=1;const ae=Ge(O);if((ae.width>X||ae.height>X)&&(ne=X/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ie=Math.floor(ne*ae.width),ge=Math.floor(ne*ae.height);c===void 0&&(c=_(ie,ge));const ce=L?_(ie,ge):c;return ce.width=ie,ce.height=ge,ce.getContext("2d").drawImage(O,0,0,ie,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ie+"x"+ge+")."),ce}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),O;return O}function g(O){return O.generateMipmaps&&O.minFilter!==En&&O.minFilter!==kn}function v(O){i.generateMipmap(O)}function T(O,L,X,ne,ae=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ie=L;if(L===i.RED&&(X===i.FLOAT&&(ie=i.R32F),X===i.HALF_FLOAT&&(ie=i.R16F),X===i.UNSIGNED_BYTE&&(ie=i.R8)),L===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.R8UI),X===i.UNSIGNED_SHORT&&(ie=i.R16UI),X===i.UNSIGNED_INT&&(ie=i.R32UI),X===i.BYTE&&(ie=i.R8I),X===i.SHORT&&(ie=i.R16I),X===i.INT&&(ie=i.R32I)),L===i.RG&&(X===i.FLOAT&&(ie=i.RG32F),X===i.HALF_FLOAT&&(ie=i.RG16F),X===i.UNSIGNED_BYTE&&(ie=i.RG8)),L===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RG8UI),X===i.UNSIGNED_SHORT&&(ie=i.RG16UI),X===i.UNSIGNED_INT&&(ie=i.RG32UI),X===i.BYTE&&(ie=i.RG8I),X===i.SHORT&&(ie=i.RG16I),X===i.INT&&(ie=i.RG32I)),L===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),X===i.UNSIGNED_INT&&(ie=i.RGB32UI),X===i.BYTE&&(ie=i.RGB8I),X===i.SHORT&&(ie=i.RGB16I),X===i.INT&&(ie=i.RGB32I)),L===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),X===i.UNSIGNED_INT&&(ie=i.RGBA32UI),X===i.BYTE&&(ie=i.RGBA8I),X===i.SHORT&&(ie=i.RGBA16I),X===i.INT&&(ie=i.RGBA32I)),L===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),L===i.RGBA){const ge=ae?Gl:mt.getTransfer(ne);X===i.FLOAT&&(ie=i.RGBA32F),X===i.HALF_FLOAT&&(ie=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ie=ge===Ut?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function A(O,L){let X;return O?L===null||L===Js||L===eo?X=i.DEPTH24_STENCIL8:L===ni?X=i.DEPTH32F_STENCIL8:L===ca&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Js||L===eo?X=i.DEPTH_COMPONENT24:L===ni?X=i.DEPTH_COMPONENT32F:L===ca&&(X=i.DEPTH_COMPONENT16),X}function R(O,L){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==En&&O.minFilter!==kn?Math.log2(Math.max(L.width,L.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?L.mipmaps.length:1}function k(O){const L=O.target;L.removeEventListener("dispose",k),E(L),L.isVideoTexture&&d.delete(L)}function U(O){const L=O.target;L.removeEventListener("dispose",U),I(L)}function E(O){const L=n.get(O);if(L.__webglInit===void 0)return;const X=O.source,ne=f.get(X);if(ne){const ae=ne[L.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(O),Object.keys(ne).length===0&&f.delete(X)}n.remove(O)}function b(O){const L=n.get(O);i.deleteTexture(L.__webglTexture);const X=O.source,ne=f.get(X);delete ne[L.__cacheKey],o.memory.textures--}function I(O){const L=n.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(L.__webglFramebuffer[ne]))for(let ae=0;ae<L.__webglFramebuffer[ne].length;ae++)i.deleteFramebuffer(L.__webglFramebuffer[ne][ae]);else i.deleteFramebuffer(L.__webglFramebuffer[ne]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ne])}else{if(Array.isArray(L.__webglFramebuffer))for(let ne=0;ne<L.__webglFramebuffer.length;ne++)i.deleteFramebuffer(L.__webglFramebuffer[ne]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ne=0;ne<L.__webglColorRenderbuffer.length;ne++)L.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ne]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const X=O.textures;for(let ne=0,ae=X.length;ne<ae;ne++){const ie=n.get(X[ne]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(X[ne])}n.remove(O)}let x=0;function w(){x=0}function P(){const O=x;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),x+=1,O}function C(O){const L=[];return L.push(O.wrapS),L.push(O.wrapT),L.push(O.wrapR||0),L.push(O.magFilter),L.push(O.minFilter),L.push(O.anisotropy),L.push(O.internalFormat),L.push(O.format),L.push(O.type),L.push(O.generateMipmaps),L.push(O.premultiplyAlpha),L.push(O.flipY),L.push(O.unpackAlignment),L.push(O.colorSpace),L.join()}function $(O,L){const X=n.get(O);if(O.isVideoTexture&&He(O),O.isRenderTargetTexture===!1&&O.version>0&&X.__version!==O.version){const ne=O.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{We(X,O,L);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+L)}function J(O,L){const X=n.get(O);if(O.version>0&&X.__version!==O.version){We(X,O,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+L)}function Y(O,L){const X=n.get(O);if(O.version>0&&X.__version!==O.version){We(X,O,L);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+L)}function re(O,L){const X=n.get(O);if(O.version>0&&X.__version!==O.version){te(X,O,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+L)}const Z={[Ks]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},Se={[En]:i.NEAREST,[Rg]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},be={[Uv]:i.NEVER,[Vv]:i.ALWAYS,[Ov]:i.LESS,[Vg]:i.LEQUAL,[kv]:i.EQUAL,[zv]:i.GEQUAL,[Fv]:i.GREATER,[Bv]:i.NOTEQUAL};function Le(O,L){if(L.type===ni&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===kn||L.magFilter===Rl||L.magFilter===Go||L.magFilter===Hi||L.minFilter===kn||L.minFilter===Rl||L.minFilter===Go||L.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Z[L.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Z[L.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Z[L.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Se[L.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Se[L.minFilter]),L.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,be[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===En||L.minFilter!==Go&&L.minFilter!==Hi||L.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Ke(O,L){let X=!1;O.__webglInit===void 0&&(O.__webglInit=!0,L.addEventListener("dispose",k));const ne=L.source;let ae=f.get(ne);ae===void 0&&(ae={},f.set(ne,ae));const ie=C(L);if(ie!==O.__cacheKey){ae[ie]===void 0&&(ae[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[ie].usedTimes++;const ge=ae[O.__cacheKey];ge!==void 0&&(ae[O.__cacheKey].usedTimes--,ge.usedTimes===0&&b(L)),O.__cacheKey=ie,O.__webglTexture=ae[ie].texture}return X}function We(O,L,X){let ne=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ne=i.TEXTURE_3D);const ae=Ke(O,L),ie=L.source;t.bindTexture(ne,O.__webglTexture,i.TEXTURE0+X);const ge=n.get(ie);if(ie.version!==ge.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);const ce=mt.getPrimaries(mt.workingColorSpace),we=L.colorSpace===fs?null:mt.getPrimaries(L.colorSpace),at=L.colorSpace===fs||ce===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let he=M(L.image,!1,s.maxTextureSize);he=Ct(L,he);const Ae=r.convert(L.format,L.colorSpace),ke=r.convert(L.type);let Ve=T(L.internalFormat,Ae,ke,L.colorSpace,L.isVideoTexture);Le(ne,L);let Ee;const nt=L.mipmaps,je=L.isVideoTexture!==!0,Et=ge.__version===void 0||ae===!0,V=ie.dataReady,xe=R(L,he);if(L.isDepthTexture)Ve=A(L.format===to,L.type),Et&&(je?t.texStorage2D(i.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ve,he.width,he.height,0,Ae,ke,null));else if(L.isDataTexture)if(nt.length>0){je&&Et&&t.texStorage2D(i.TEXTURE_2D,xe,Ve,nt[0].width,nt[0].height);for(let ee=0,se=nt.length;ee<se;ee++)Ee=nt[ee],je?V&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ee.width,Ee.height,Ae,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,ee,Ve,Ee.width,Ee.height,0,Ae,ke,Ee.data);L.generateMipmaps=!1}else je?(Et&&t.texStorage2D(i.TEXTURE_2D,xe,Ve,he.width,he.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,Ae,ke,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,he.width,he.height,0,Ae,ke,he.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){je&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ve,nt[0].width,nt[0].height,he.depth);for(let ee=0,se=nt.length;ee<se;ee++)if(Ee=nt[ee],L.format!==$n)if(Ae!==null)if(je){if(V)if(L.layerUpdates.size>0){const _e=Hp(Ee.width,Ee.height,L.format,L.type);for(const ve of L.layerUpdates){const Je=Ee.data.subarray(ve*_e/Ee.data.BYTES_PER_ELEMENT,(ve+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ve,Ee.width,Ee.height,1,Ae,Je,0,0)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Ee.width,Ee.height,he.depth,Ae,Ee.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ve,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Ee.width,Ee.height,he.depth,Ae,ke,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ve,Ee.width,Ee.height,he.depth,0,Ae,ke,Ee.data)}else{je&&Et&&t.texStorage2D(i.TEXTURE_2D,xe,Ve,nt[0].width,nt[0].height);for(let ee=0,se=nt.length;ee<se;ee++)Ee=nt[ee],L.format!==$n?Ae!==null?je?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Ve,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?V&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ee.width,Ee.height,Ae,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,ee,Ve,Ee.width,Ee.height,0,Ae,ke,Ee.data)}else if(L.isDataArrayTexture)if(je){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ve,he.width,he.height,he.depth),V)if(L.layerUpdates.size>0){const ee=Hp(he.width,he.height,L.format,L.type);for(const se of L.layerUpdates){const _e=he.data.subarray(se*ee/he.data.BYTES_PER_ELEMENT,(se+1)*ee/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,he.width,he.height,1,Ae,ke,_e)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,ke,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,Ae,ke,he.data);else if(L.isData3DTexture)je?(Et&&t.texStorage3D(i.TEXTURE_3D,xe,Ve,he.width,he.height,he.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,ke,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,Ae,ke,he.data);else if(L.isFramebufferTexture){if(Et)if(je)t.texStorage2D(i.TEXTURE_2D,xe,Ve,he.width,he.height);else{let ee=he.width,se=he.height;for(let _e=0;_e<xe;_e++)t.texImage2D(i.TEXTURE_2D,_e,Ve,ee,se,0,Ae,ke,null),ee>>=1,se>>=1}}else if(nt.length>0){if(je&&Et){const ee=Ge(nt[0]);t.texStorage2D(i.TEXTURE_2D,xe,Ve,ee.width,ee.height)}for(let ee=0,se=nt.length;ee<se;ee++)Ee=nt[ee],je?V&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ae,ke,Ee):t.texImage2D(i.TEXTURE_2D,ee,Ve,Ae,ke,Ee);L.generateMipmaps=!1}else if(je){if(Et){const ee=Ge(he);t.texStorage2D(i.TEXTURE_2D,xe,Ve,ee.width,ee.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,ke,he)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ae,ke,he);g(L)&&v(ne),ge.__version=ie.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function te(O,L,X){if(L.image.length!==6)return;const ne=Ke(O,L),ae=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+X);const ie=n.get(ae);if(ae.version!==ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+X);const ge=mt.getPrimaries(mt.workingColorSpace),ce=L.colorSpace===fs?null:mt.getPrimaries(L.colorSpace),we=L.colorSpace===fs||ge===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const at=L.isCompressedTexture||L.image[0].isCompressedTexture,he=L.image[0]&&L.image[0].isDataTexture,Ae=[];for(let se=0;se<6;se++)!at&&!he?Ae[se]=M(L.image[se],!0,s.maxCubemapSize):Ae[se]=he?L.image[se].image:L.image[se],Ae[se]=Ct(L,Ae[se]);const ke=Ae[0],Ve=r.convert(L.format,L.colorSpace),Ee=r.convert(L.type),nt=T(L.internalFormat,Ve,Ee,L.colorSpace),je=L.isVideoTexture!==!0,Et=ie.__version===void 0||ne===!0,V=ae.dataReady;let xe=R(L,ke);Le(i.TEXTURE_CUBE_MAP,L);let ee;if(at){je&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,nt,ke.width,ke.height);for(let se=0;se<6;se++){ee=Ae[se].mipmaps;for(let _e=0;_e<ee.length;_e++){const ve=ee[_e];L.format!==$n?Ve!==null?je?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,ve.width,ve.height,Ve,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,nt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,ve.width,ve.height,Ve,Ee,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,nt,ve.width,ve.height,0,Ve,Ee,ve.data)}}}else{if(ee=L.mipmaps,je&&Et){ee.length>0&&xe++;const se=Ge(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,nt,se.width,se.height)}for(let se=0;se<6;se++)if(he){je?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ae[se].width,Ae[se].height,Ve,Ee,Ae[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,Ae[se].width,Ae[se].height,0,Ve,Ee,Ae[se].data);for(let _e=0;_e<ee.length;_e++){const Je=ee[_e].image[se].image;je?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,Je.width,Je.height,Ve,Ee,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,nt,Je.width,Je.height,0,Ve,Ee,Je.data)}}else{je?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ve,Ee,Ae[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,Ve,Ee,Ae[se]);for(let _e=0;_e<ee.length;_e++){const ve=ee[_e];je?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,Ve,Ee,ve.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,nt,Ve,Ee,ve.image[se])}}}g(L)&&v(i.TEXTURE_CUBE_MAP),ie.__version=ae.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function le(O,L,X,ne,ae,ie){const ge=r.convert(X.format,X.colorSpace),ce=r.convert(X.type),we=T(X.internalFormat,ge,ce,X.colorSpace);if(!n.get(L).__hasExternalTextures){const he=Math.max(1,L.width>>ie),Ae=Math.max(1,L.height>>ie);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ie,we,he,Ae,L.depth,0,ge,ce,null):t.texImage2D(ae,ie,we,he,Ae,0,ge,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),ot(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ae,n.get(X).__webglTexture,0,tt(L)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ae,n.get(X).__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(O,L,X){if(i.bindRenderbuffer(i.RENDERBUFFER,O),L.depthBuffer){const ne=L.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,ie=A(L.stencilBuffer,ae),ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=tt(L);ot(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,ie,L.width,L.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,ie,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ie,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,O)}else{const ne=L.textures;for(let ae=0;ae<ne.length;ae++){const ie=ne[ae],ge=r.convert(ie.format,ie.colorSpace),ce=r.convert(ie.type),we=T(ie.internalFormat,ge,ce,ie.colorSpace),at=tt(L);X&&ot(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,we,L.width,L.height):ot(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,we,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,we,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),$(L.depthTexture,0);const ne=n.get(L.depthTexture).__webglTexture,ae=tt(L);if(L.depthTexture.format===Hr)ot(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(L.depthTexture.format===to)ot(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Xe(O){const L=n.get(O),X=O.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==O.depthTexture){const ne=O.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ne){const ae=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),L.__depthDisposeCallback=ae}L.__boundDepthTexture=ne}if(O.depthTexture&&!L.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Me(L.__webglFramebuffer,O)}else if(X){L.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ne]),L.__webglDepthbuffer[ne]===void 0)L.__webglDepthbuffer[ne]=i.createRenderbuffer(),Re(L.__webglDepthbuffer[ne],O,!1);else{const ae=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=L.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Re(L.__webglDepthbuffer,O,!1);else{const ne=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(O,L,X){const ne=n.get(O);L!==void 0&&le(ne.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Xe(O)}function et(O){const L=O.texture,X=n.get(O),ne=n.get(L);O.addEventListener("dispose",U);const ae=O.textures,ie=O.isWebGLCubeRenderTarget===!0,ge=ae.length>1;if(ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=L.version,o.memory.textures++),ie){X.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(L.mipmaps&&L.mipmaps.length>0){X.__webglFramebuffer[ce]=[];for(let we=0;we<L.mipmaps.length;we++)X.__webglFramebuffer[ce][we]=i.createFramebuffer()}else X.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){X.__webglFramebuffer=[];for(let ce=0;ce<L.mipmaps.length;ce++)X.__webglFramebuffer[ce]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ce=0,we=ae.length;ce<we;ce++){const at=n.get(ae[ce]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&ot(O)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ce=0;ce<ae.length;ce++){const we=ae[ce];X.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ce]);const at=r.convert(we.format,we.colorSpace),he=r.convert(we.type),Ae=T(we.internalFormat,at,he,we.colorSpace,O.isXRRenderTarget===!0),ke=tt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ae,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,X.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(X.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Le(i.TEXTURE_CUBE_MAP,L);for(let ce=0;ce<6;ce++)if(L.mipmaps&&L.mipmaps.length>0)for(let we=0;we<L.mipmaps.length;we++)le(X.__webglFramebuffer[ce][we],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we);else le(X.__webglFramebuffer[ce],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(L)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ce=0,we=ae.length;ce<we;ce++){const at=ae[ce],he=n.get(at);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Le(i.TEXTURE_2D,at),le(X.__webglFramebuffer,O,at,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),g(at)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ce=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ne.__webglTexture),Le(ce,L),L.mipmaps&&L.mipmaps.length>0)for(let we=0;we<L.mipmaps.length;we++)le(X.__webglFramebuffer[we],O,L,i.COLOR_ATTACHMENT0,ce,we);else le(X.__webglFramebuffer,O,L,i.COLOR_ATTACHMENT0,ce,0);g(L)&&v(ce),t.unbindTexture()}O.depthBuffer&&Xe(O)}function ht(O){const L=O.textures;for(let X=0,ne=L.length;X<ne;X++){const ae=L[X];if(g(ae)){const ie=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ge=n.get(ae).__webglTexture;t.bindTexture(ie,ge),v(ie),t.unbindTexture()}}}const it=[],z=[];function ln(O){if(O.samples>0){if(ot(O)===!1){const L=O.textures,X=O.width,ne=O.height;let ae=i.COLOR_BUFFER_BIT;const ie=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(O),ce=L.length>1;if(ce)for(let we=0;we<L.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let we=0;we<L.length;we++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[we]);const at=n.get(L[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,X,ne,0,0,X,ne,ae,i.NEAREST),l===!0&&(it.length=0,z.length=0,it.push(i.COLOR_ATTACHMENT0+we),O.depthBuffer&&O.resolveDepthBuffer===!1&&(it.push(ie),z.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let we=0;we<L.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,ge.__webglColorRenderbuffer[we]);const at=n.get(L[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const L=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function tt(O){return Math.min(s.maxSamples,O.samples)}function ot(O){const L=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function He(O){const L=o.render.frame;d.get(O)!==L&&(d.set(O,L),O.update())}function Ct(O,L){const X=O.colorSpace,ne=O.format,ae=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||X!==un&&X!==fs&&(mt.getTransfer(X)===Ut?(ne!==$n||ae!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),L}function Ge(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=w,this.setTexture2D=$,this.setTexture2DArray=J,this.setTexture3D=Y,this.setTextureCube=re,this.rebindTextures=ze,this.setupRenderTarget=et,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ot}function aS(i,e){function t(n,s=fs){let r;const o=mt.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===ld)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pg)return i.BYTE;if(n===Ig)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===ad)return i.INT;if(n===Js)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===xa)return i.HALF_FLOAT;if(n===Dg)return i.ALPHA;if(n===Ng)return i.RGB;if(n===$n)return i.RGBA;if(n===Ug)return i.LUMINANCE;if(n===Og)return i.LUMINANCE_ALPHA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===hd)return i.RED;if(n===ud)return i.RED_INTEGER;if(n===kg)return i.RG;if(n===dd)return i.RG_INTEGER;if(n===fd)return i.RGBA_INTEGER;if(n===Pl||n===Il||n===Ll||n===Dl)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ru||n===ou||n===au||n===lu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cu||n===hu||n===uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cu||n===hu)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===du||n===fu||n===pu||n===mu||n===gu||n===_u||n===vu||n===yu||n===xu||n===Mu||n===wu||n===Su||n===bu||n===Eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===du)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Su)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eu)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Tu||n===Au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fg||n===Cu||n===Ru||n===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class lS extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class De extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cS={type:"move"};class ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),v=this._getHandJoint(h,M);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}const d=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=d.position.distanceTo(c.position),p=.02,_=.005;h.inputState.pinching&&f>p+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=p-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uS=`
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

}`;class dS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zi({vertexShader:hS,fragmentShader:uS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fS extends rr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,h=null,d=null,c=null,f=null,p=null,_=null;const M=new dS,g=t.getContextAttributes();let v=null,T=null;const A=[],R=[],k=new de;let U=null;const E=new bn;E.layers.enable(1),E.viewport=new vt;const b=new bn;b.layers.enable(2),b.viewport=new vt;const I=[E,b],x=new lS;x.layers.enable(1),x.layers.enable(2);let w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let le=A[te];return le===void 0&&(le=new ph,A[te]=le),le.getTargetRaySpace()},this.getControllerGrip=function(te){let le=A[te];return le===void 0&&(le=new ph,A[te]=le),le.getGripSpace()},this.getHand=function(te){let le=A[te];return le===void 0&&(le=new ph,A[te]=le),le.getHandSpace()};function C(te){const le=R.indexOf(te.inputSource);if(le===-1)return;const Re=A[le];Re!==void 0&&(Re.update(te.inputSource,te.frame,h||o),Re.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",J);for(let te=0;te<A.length;te++){const le=R[te];le!==null&&(R[te]=null,A[te].disconnect(le))}w=null,P=null,M.reset(),e.setRenderTarget(v),p=null,f=null,c=null,s=null,T=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return c},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",$),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Zs(p.framebufferWidth,p.framebufferHeight,{format:$n,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,Re=null,Me=null;g.depth&&(Me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?to:Hr,Re=g.stencil?eo:Js);const Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};c=new XRWebGLBinding(s,t),f=c.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Zs(f.textureWidth,f.textureHeight,{format:$n,type:Ji,depthTexture:new Qg(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function J(te){for(let le=0;le<te.removed.length;le++){const Re=te.removed[le],Me=R.indexOf(Re);Me>=0&&(R[Me]=null,A[Me].disconnect(Re))}for(let le=0;le<te.added.length;le++){const Re=te.added[le];let Me=R.indexOf(Re);if(Me===-1){for(let ze=0;ze<A.length;ze++)if(ze>=R.length){R.push(Re),Me=ze;break}else if(R[ze]===null){R[ze]=Re,Me=ze;break}if(Me===-1)break}const Xe=A[Me];Xe&&Xe.connect(Re)}}const Y=new F,re=new F;function Z(te,le,Re){Y.setFromMatrixPosition(le.matrixWorld),re.setFromMatrixPosition(Re.matrixWorld);const Me=Y.distanceTo(re),Xe=le.projectionMatrix.elements,ze=Re.projectionMatrix.elements,et=Xe[14]/(Xe[10]-1),ht=Xe[14]/(Xe[10]+1),it=(Xe[9]+1)/Xe[5],z=(Xe[9]-1)/Xe[5],ln=(Xe[8]-1)/Xe[0],tt=(ze[8]+1)/ze[0],ot=et*ln,He=et*tt,Ct=Me/(-ln+tt),Ge=Ct*-ln;if(le.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ge),te.translateZ(Ct),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Xe[10]===-1)te.projectionMatrix.copy(le.projectionMatrix),te.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const O=et+Ct,L=ht+Ct,X=ot-Ge,ne=He+(Me-Ge),ae=it*ht/L*O,ie=z*ht/L*O;te.projectionMatrix.makePerspective(X,ne,ae,ie,O,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function Se(te,le){le===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(le.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let le=te.near,Re=te.far;M.texture!==null&&(M.depthNear>0&&(le=M.depthNear),M.depthFar>0&&(Re=M.depthFar)),x.near=b.near=E.near=le,x.far=b.far=E.far=Re,(w!==x.near||P!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,P=x.far);const Me=te.parent,Xe=x.cameras;Se(x,Me);for(let ze=0;ze<Xe.length;ze++)Se(Xe[ze],Me);Xe.length===2?Z(x,E,b):x.projectionMatrix.copy(E.projectionMatrix),be(te,x,Me)};function be(te,le,Re){Re===null?te.matrix.copy(le.matrixWorld):(te.matrix.copy(Re.matrixWorld),te.matrix.invert(),te.matrix.multiply(le.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(le.projectionMatrix),te.projectionMatrixInverse.copy(le.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=no*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(x)};let Le=null;function Ke(te,le){if(d=le.getViewerPose(h||o),_=le,d!==null){const Re=d.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Me=!1;Re.length!==x.cameras.length&&(x.cameras.length=0,Me=!0);for(let ze=0;ze<Re.length;ze++){const et=Re[ze];let ht=null;if(p!==null)ht=p.getViewport(et);else{const z=c.getViewSubImage(f,et);ht=z.viewport,ze===0&&(e.setRenderTargetTextures(T,z.colorTexture,f.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(T))}let it=I[ze];it===void 0&&(it=new bn,it.layers.enable(ze),it.viewport=new vt,I[ze]=it),it.matrix.fromArray(et.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(et.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ht.x,ht.y,ht.width,ht.height),ze===0&&(x.matrix.copy(it.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Me===!0&&x.cameras.push(it)}const Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){const ze=c.getDepthInformation(Re[0]);ze&&ze.isValid&&ze.texture&&M.init(e,ze,s.renderState)}}for(let Re=0;Re<A.length;Re++){const Me=R[Re],Xe=A[Re];Me!==null&&Xe!==void 0&&Xe.update(Me,le,h||o)}Le&&Le(te,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}const We=new Zg;We.setAnimationLoop(Ke),this.setAnimationLoop=function(te){Le=te},this.dispose=function(){}}}const Ns=new xi,pS=new Ye;function mS(i,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Yg(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,T,A,R){v.isMeshBasicMaterial||v.isMeshLambertMaterial?r(g,v):v.isMeshToonMaterial?(r(g,v),c(g,v)):v.isMeshPhongMaterial?(r(g,v),d(g,v)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&p(g,v,R)):v.isMeshMatcapMaterial?(r(g,v),_(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),M(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,T,A):v.isSpriteMaterial?h(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Tn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Tn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);const T=e.get(v),A=T.envMap,R=T.envMapRotation;A&&(g.envMap.value=A,Ns.copy(R),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(pS.makeRotationFromEuler(Ns)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,T,A){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*T,g.scale.value=A*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function d(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function c(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,T){g.ior.value=v.ior,v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,v){v.matcap&&(g.matcap.value=v.matcap)}function M(g,v){const T=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gS(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){const R=A.program;n.uniformBlockBinding(T,R)}function h(T,A){let R=s[T.id];R===void 0&&(_(T),R=d(T),s[T.id]=R,T.addEventListener("dispose",g));const k=A.program;n.updateUBOMapping(T,k);const U=e.render.frame;r[T.id]!==U&&(f(T),r[T.id]=U)}function d(T){const A=c();T.__bindingPointIndex=A;const R=i.createBuffer(),k=T.__size,U=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,k,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,R),R}function c(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const A=s[T.id],R=T.uniforms,k=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let U=0,E=R.length;U<E;U++){const b=Array.isArray(R[U])?R[U]:[R[U]];for(let I=0,x=b.length;I<x;I++){const w=b[I];if(p(w,U,I,k)===!0){const P=w.__offset,C=Array.isArray(w.value)?w.value:[w.value];let $=0;for(let J=0;J<C.length;J++){const Y=C[J],re=M(Y);typeof Y=="number"||typeof Y=="boolean"?(w.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,P+$,w.__data)):Y.isMatrix3?(w.__data[0]=Y.elements[0],w.__data[1]=Y.elements[1],w.__data[2]=Y.elements[2],w.__data[3]=0,w.__data[4]=Y.elements[3],w.__data[5]=Y.elements[4],w.__data[6]=Y.elements[5],w.__data[7]=0,w.__data[8]=Y.elements[6],w.__data[9]=Y.elements[7],w.__data[10]=Y.elements[8],w.__data[11]=0):(Y.toArray(w.__data,$),$+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,A,R,k){const U=T.value,E=A+"_"+R;if(k[E]===void 0)return typeof U=="number"||typeof U=="boolean"?k[E]=U:k[E]=U.clone(),!0;{const b=k[E];if(typeof U=="number"||typeof U=="boolean"){if(b!==U)return k[E]=U,!0}else if(b.equals(U)===!1)return b.copy(U),!0}return!1}function _(T){const A=T.uniforms;let R=0;const k=16;for(let E=0,b=A.length;E<b;E++){const I=Array.isArray(A[E])?A[E]:[A[E]];for(let x=0,w=I.length;x<w;x++){const P=I[x],C=Array.isArray(P.value)?P.value:[P.value];for(let $=0,J=C.length;$<J;$++){const Y=C[$],re=M(Y),Z=R%k,Se=Z%re.boundary,be=Z+Se;R+=Se,be!==0&&k-be<re.storage&&(R+=k-be),P.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=R,R+=re.storage}}}const U=R%k;return U>0&&(R+=k-U),T.__size=R,T.__cache={},this}function M(T){const A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function g(T){const A=T.target;A.removeEventListener("dispose",g);const R=o.indexOf(A.__bindingPointIndex);o.splice(R,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function v(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:h,dispose:v}}class _S{constructor(e={}){const{canvas:t=sy(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),_=new Int32Array(4);let M=null,g=null;const v=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=vs,this.toneMappingExposure=1;const A=this;let R=!1,k=0,U=0,E=null,b=-1,I=null;const x=new vt,w=new vt;let P=null;const C=new Be(0);let $=0,J=t.width,Y=t.height,re=1,Z=null,Se=null;const be=new vt(0,0,J,Y),Le=new vt(0,0,J,Y);let Ke=!1;const We=new _d;let te=!1,le=!1;const Re=new Ye,Me=new Ye,Xe=new F,ze=new vt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function it(){return E===null?re:1}let z=n;function ln(D,H){return t.getContext(D,H)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${od}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){const H="webgl2";if(z=ln(H,D),z===null)throw ln(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let tt,ot,He,Ct,Ge,O,L,X,ne,ae,ie,ge,ce,we,at,he,Ae,ke,Ve,Ee,nt,je,Et,V;function xe(){tt=new wM(z),tt.init(),je=new aS(z,tt),ot=new gM(z,tt,e,je),He=new sS(z),ot.reverseDepthBuffer&&He.buffers.depth.setReversed(!0),Ct=new EM(z),Ge=new Gw,O=new oS(z,tt,He,Ge,ot,je,Ct),L=new vM(A),X=new MM(A),ne=new Ly(z),Et=new pM(z,ne),ae=new SM(z,ne,Ct,Et),ie=new AM(z,ae,ne,Ct),Ve=new TM(z,ot,O),he=new _M(Ge),ge=new Hw(A,L,X,tt,ot,Et,he),ce=new mS(A,Ge),we=new $w,at=new Jw(tt),ke=new fM(A,L,X,He,ie,f,l),Ae=new nS(A,ie,ot),V=new gS(z,Ct,ot,He),Ee=new mM(z,tt,Ct),nt=new bM(z,tt,Ct),Ct.programs=ge.programs,A.capabilities=ot,A.extensions=tt,A.properties=Ge,A.renderLists=we,A.shadowMap=Ae,A.state=He,A.info=Ct}xe();const ee=new fS(A,z);this.xr=ee,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const D=tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(D){D!==void 0&&(re=D,this.setSize(J,Y,!1))},this.getSize=function(D){return D.set(J,Y)},this.setSize=function(D,H,j=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=D,Y=H,t.width=Math.floor(D*re),t.height=Math.floor(H*re),j===!0&&(t.style.width=D+"px",t.style.height=H+"px"),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(J*re,Y*re).floor()},this.setDrawingBufferSize=function(D,H,j){J=D,Y=H,re=j,t.width=Math.floor(D*j),t.height=Math.floor(H*j),this.setViewport(0,0,D,H)},this.getCurrentViewport=function(D){return D.copy(x)},this.getViewport=function(D){return D.copy(be)},this.setViewport=function(D,H,j,q){D.isVector4?be.set(D.x,D.y,D.z,D.w):be.set(D,H,j,q),He.viewport(x.copy(be).multiplyScalar(re).round())},this.getScissor=function(D){return D.copy(Le)},this.setScissor=function(D,H,j,q){D.isVector4?Le.set(D.x,D.y,D.z,D.w):Le.set(D,H,j,q),He.scissor(w.copy(Le).multiplyScalar(re).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(D){He.setScissorTest(Ke=D)},this.setOpaqueSort=function(D){Z=D},this.setTransparentSort=function(D){Se=D},this.getClearColor=function(D){return D.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(D=!0,H=!0,j=!0){let q=0;if(D){let G=!1;if(E!==null){const ue=E.texture.format;G=ue===fd||ue===dd||ue===ud}if(G){const ue=E.texture.type,ye=ue===Ji||ue===Js||ue===ca||ue===eo||ue===ld||ue===cd,Te=ke.getClearColor(),Pe=ke.getClearAlpha(),Fe=Te.r,Oe=Te.g,Ce=Te.b;ye?(p[0]=Fe,p[1]=Oe,p[2]=Ce,p[3]=Pe,z.clearBufferuiv(z.COLOR,0,p)):(_[0]=Fe,_[1]=Oe,_[2]=Ce,_[3]=Pe,z.clearBufferiv(z.COLOR,0,_))}else q|=z.COLOR_BUFFER_BIT}H&&(q|=z.DEPTH_BUFFER_BIT,z.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),we.dispose(),at.dispose(),Ge.dispose(),L.dispose(),X.dispose(),ie.dispose(),Et.dispose(),V.dispose(),ge.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",rn),ee.removeEventListener("sessionend",yo),Dn.stop()};function se(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const D=Ct.autoReset,H=Ae.enabled,j=Ae.autoUpdate,q=Ae.needsUpdate,G=Ae.type;xe(),Ct.autoReset=D,Ae.enabled=H,Ae.autoUpdate=j,Ae.needsUpdate=q,Ae.type=G}function ve(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Je(D){const H=D.target;H.removeEventListener("dispose",Je),zt(H)}function zt(D){sn(D),Ge.remove(D)}function sn(D){const H=Ge.get(D).programs;H!==void 0&&(H.forEach(function(j){ge.releaseProgram(j)}),D.isShaderMaterial&&ge.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,j,q,G,ue){H===null&&(H=et);const ye=G.isMesh&&G.matrixWorld.determinant()<0,Te=xo(D,H,j,q,G);He.setMaterial(q,ye);let Pe=j.index,Fe=1;if(q.wireframe===!0){if(Pe=ae.getWireframeAttribute(j),Pe===void 0)return;Fe=2}const Oe=j.drawRange,Ce=j.attributes.position;let ut=Oe.start*Fe,Rt=(Oe.start+Oe.count)*Fe;ue!==null&&(ut=Math.max(ut,ue.start*Fe),Rt=Math.min(Rt,(ue.start+ue.count)*Fe)),Pe!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Pe.count)):Ce!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,Ce.count));const Lt=Rt-ut;if(Lt<0||Lt===1/0)return;Et.setup(G,q,Te,j,Pe);let fn,dt=Ee;if(Pe!==null&&(fn=ne.get(Pe),dt=nt,dt.setIndex(fn)),G.isMesh)q.wireframe===!0?(He.setLineWidth(q.wireframeLinewidth*it()),dt.setMode(z.LINES)):dt.setMode(z.TRIANGLES);else if(G.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),He.setLineWidth(Ne*it()),G.isLineSegments?dt.setMode(z.LINES):G.isLineLoop?dt.setMode(z.LINE_LOOP):dt.setMode(z.LINE_STRIP)}else G.isPoints?dt.setMode(z.POINTS):G.isSprite&&dt.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)dt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ne=G._multiDrawStarts,Ht=G._multiDrawCounts,ft=G._multiDrawCount,Cn=Pe?ne.get(Pe).bytesPerElement:1,es=Ge.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<ft;Mn++)es.setValue(z,"_gl_DrawID",Mn),dt.render(Ne[Mn]/Cn,Ht[Mn])}else if(G.isInstancedMesh)dt.renderInstances(ut,Lt,G.count);else if(j.isInstancedBufferGeometry){const Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,Ne);dt.renderInstances(ut,Lt,Ht)}else dt.render(ut,Lt)};function lt(D,H,j){D.transparent===!0&&D.side===Gn&&D.forceSinglePass===!1?(D.side=Tn,D.needsUpdate=!0,ar(D,H,j),D.side=Ki,D.needsUpdate=!0,ar(D,H,j),D.side=Gn):ar(D,H,j)}this.compile=function(D,H,j=null){j===null&&(j=D),g=at.get(j),g.init(H),T.push(g),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),D!==j&&D.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const q=new Set;return D.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ue=G.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){const Te=ue[ye];lt(Te,j,G),q.add(Te)}else lt(ue,j,G),q.add(ue)}),T.pop(),g=null,q},this.compileAsync=function(D,H,j=null){const q=this.compile(D,H,j);return new Promise(G=>{function ue(){if(q.forEach(function(ye){Ge.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){G(D);return}setTimeout(ue,10)}tt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Wt=null;function Fn(D){Wt&&Wt(D)}function rn(){Dn.stop()}function yo(){Dn.start()}const Dn=new Zg;Dn.setAnimationLoop(Fn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(D){Wt=D,ee.setAnimationLoop(D),D===null?Dn.stop():Dn.start()},ee.addEventListener("sessionstart",rn),ee.addEventListener("sessionend",yo),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(H),H=ee.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,H,E),g=at.get(D,T.length),g.init(H),T.push(g),Me.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),We.setFromProjectionMatrix(Me),le=this.localClippingEnabled,te=he.init(this.clippingPlanes,le),M=we.get(D,v.length),M.init(),v.push(M),ee.enabled===!0&&ee.isPresenting===!0){const ue=A.xr.getDepthSensingMesh();ue!==null&&Ci(ue,H,-1/0,A.sortObjects)}Ci(D,H,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(Z,Se),ht=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ht&&ke.addToRenderList(M,D),this.info.render.frame++,te===!0&&he.beginShadows();const j=g.state.shadowsArray;Ae.render(j,D,H),te===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=M.opaque,G=M.transmissive;if(g.setupLights(),H.isArrayCamera){const ue=H.cameras;if(G.length>0)for(let ye=0,Te=ue.length;ye<Te;ye++){const Pe=ue[ye];Na(q,G,D,Pe)}ht&&ke.render(D);for(let ye=0,Te=ue.length;ye<Te;ye++){const Pe=ue[ye];Da(M,D,Pe,Pe.viewport)}}else G.length>0&&Na(q,G,D,H),ht&&ke.render(D),Da(M,D,H);E!==null&&(O.updateMultisampleRenderTarget(E),O.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(A,D,H),Et.resetDefaultState(),b=-1,I=null,T.pop(),T.length>0?(g=T[T.length-1],te===!0&&he.setGlobalState(A.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function Ci(D,H,j,q){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||We.intersectsSprite(D)){q&&ze.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Me);const ye=ie.update(D),Te=D.material;Te.visible&&M.push(D,ye,Te,j,ze.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||We.intersectsObject(D))){const ye=ie.update(D),Te=D.material;if(q&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ze.copy(D.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ze.copy(ye.boundingSphere.center)),ze.applyMatrix4(D.matrixWorld).applyMatrix4(Me)),Array.isArray(Te)){const Pe=ye.groups;for(let Fe=0,Oe=Pe.length;Fe<Oe;Fe++){const Ce=Pe[Fe],ut=Te[Ce.materialIndex];ut&&ut.visible&&M.push(D,ye,ut,j,ze.z,Ce)}}else Te.visible&&M.push(D,ye,Te,j,ze.z,null)}}const ue=D.children;for(let ye=0,Te=ue.length;ye<Te;ye++)Ci(ue[ye],H,j,q)}function Da(D,H,j,q){const G=D.opaque,ue=D.transmissive,ye=D.transparent;g.setupLightsView(j),te===!0&&he.setGlobalState(A.clippingPlanes,j),q&&He.viewport(x.copy(q)),G.length>0&&jn(G,H,j),ue.length>0&&jn(ue,H,j),ye.length>0&&jn(ye,H,j),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Na(D,H,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new Zs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?xa:Ji,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const ue=g.state.transmissionRenderTarget[q.id],ye=q.viewport||x;ue.setSize(ye.z,ye.w);const Te=A.getRenderTarget();A.setRenderTarget(ue),A.getClearColor(C),$=A.getClearAlpha(),$<1&&A.setClearColor(16777215,.5),A.clear(),ht&&ke.render(j);const Pe=A.toneMapping;A.toneMapping=vs;const Fe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),te===!0&&he.setGlobalState(A.clippingPlanes,q),jn(D,j,q),O.updateMultisampleRenderTarget(ue),O.updateRenderTargetMipmap(ue),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ce=0,ut=H.length;Ce<ut;Ce++){const Rt=H[Ce],Lt=Rt.object,fn=Rt.geometry,dt=Rt.material,Ne=Rt.group;if(dt.side===Gn&&Lt.layers.test(q.layers)){const Ht=dt.side;dt.side=Tn,dt.needsUpdate=!0,Ua(Lt,j,q,fn,dt,Ne),dt.side=Ht,dt.needsUpdate=!0,Oe=!0}}Oe===!0&&(O.updateMultisampleRenderTarget(ue),O.updateRenderTargetMipmap(ue))}A.setRenderTarget(Te),A.setClearColor(C,$),Fe!==void 0&&(q.viewport=Fe),A.toneMapping=Pe}function jn(D,H,j){const q=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ue=D.length;G<ue;G++){const ye=D[G],Te=ye.object,Pe=ye.geometry,Fe=q===null?ye.material:q,Oe=ye.group;Te.layers.test(j.layers)&&Ua(Te,H,j,Pe,Fe,Oe)}}function Ua(D,H,j,q,G,ue){D.onBeforeRender(A,H,j,q,G,ue),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),G.onBeforeRender(A,H,j,q,D,ue),G.transparent===!0&&G.side===Gn&&G.forceSinglePass===!1?(G.side=Tn,G.needsUpdate=!0,A.renderBufferDirect(j,H,q,G,D,ue),G.side=Ki,G.needsUpdate=!0,A.renderBufferDirect(j,H,q,G,D,ue),G.side=Gn):A.renderBufferDirect(j,H,q,G,D,ue),D.onAfterRender(A,H,j,q,G,ue)}function ar(D,H,j){H.isScene!==!0&&(H=et);const q=Ge.get(D),G=g.state.lights,ue=g.state.shadowsArray,ye=G.state.version,Te=ge.getParameters(D,G.state,ue,H,j),Pe=ge.getProgramCacheKey(Te);let Fe=q.programs;q.environment=D.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(D.isMeshStandardMaterial?X:L).get(D.envMap||q.environment),q.envMapRotation=q.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,Fe===void 0&&(D.addEventListener("dispose",Je),Fe=new Map,q.programs=Fe);let Oe=Fe.get(Pe);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===ye)return Oa(D,Te),Oe}else Te.uniforms=ge.getUniforms(D),D.onBeforeCompile(Te,A),Oe=ge.acquireProgram(Te,Pe),Fe.set(Pe,Oe),q.uniforms=Te.uniforms;const Ce=q.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ce.clippingPlanes=he.uniform),Oa(D,Te),q.needsLights=hi(D),q.lightsStateVersion=ye,q.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.lightProbe.value=G.state.probe,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.directionalShadowMap.value=G.state.directionalShadowMap,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotShadowMap.value=G.state.spotShadowMap,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMap.value=G.state.pointShadowMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Oe,q.uniformsList=null,Oe}function lr(D){if(D.uniformsList===null){const H=D.currentProgram.getUniforms();D.uniformsList=Ol.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function Oa(D,H){const j=Ge.get(D);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function xo(D,H,j,q,G){H.isScene!==!0&&(H=et),O.resetTextureUnits();const ue=H.fog,ye=q.isMeshStandardMaterial?H.environment:null,Te=E===null?A.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:un,Pe=(q.isMeshStandardMaterial?X:L).get(q.envMap||ye),Fe=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Oe=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ce=!!j.morphAttributes.position,ut=!!j.morphAttributes.normal,Rt=!!j.morphAttributes.color;let Lt=vs;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Lt=A.toneMapping);const fn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dt=fn!==void 0?fn.length:0,Ne=Ge.get(q),Ht=g.state.lights;if(te===!0&&(le===!0||D!==I)){const Vt=D===I&&q.id===b;he.setState(q,D,Vt)}let ft=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ht.state.version||Ne.outputColorSpace!==Te||G.isBatchedMesh&&Ne.batching===!1||!G.isBatchedMesh&&Ne.batching===!0||G.isBatchedMesh&&Ne.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ne.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ne.instancing===!1||!G.isInstancedMesh&&Ne.instancing===!0||G.isSkinnedMesh&&Ne.skinning===!1||!G.isSkinnedMesh&&Ne.skinning===!0||G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null||Ne.envMap!==Pe||q.fog===!0&&Ne.fog!==ue||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==he.numPlanes||Ne.numIntersection!==he.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==Oe||Ne.morphTargets!==Ce||Ne.morphNormals!==ut||Ne.morphColors!==Rt||Ne.toneMapping!==Lt||Ne.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Ne.__version=q.version);let Cn=Ne.currentProgram;ft===!0&&(Cn=ar(q,H,G));let es=!1,Mn=!1,hr=!1;const kt=Cn.getUniforms(),ui=Ne.uniforms;if(He.useProgram(Cn.program)&&(es=!0,Mn=!0,hr=!0),q.id!==b&&(b=q.id,Mn=!0),es||I!==D){ot.reverseDepthBuffer?(Re.copy(D.projectionMatrix),oy(Re),ay(Re),kt.setValue(z,"projectionMatrix",Re)):kt.setValue(z,"projectionMatrix",D.projectionMatrix),kt.setValue(z,"viewMatrix",D.matrixWorldInverse);const Vt=kt.map.cameraPosition;Vt!==void 0&&Vt.setValue(z,Xe.setFromMatrixPosition(D.matrixWorld)),ot.logarithmicDepthBuffer&&kt.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&kt.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),I!==D&&(I=D,Mn=!0,hr=!0)}if(G.isSkinnedMesh){kt.setOptional(z,G,"bindMatrix"),kt.setOptional(z,G,"bindMatrixInverse");const Vt=G.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),kt.setValue(z,"boneTexture",Vt.boneTexture,O))}G.isBatchedMesh&&(kt.setOptional(z,G,"batchingTexture"),kt.setValue(z,"batchingTexture",G._matricesTexture,O),kt.setOptional(z,G,"batchingIdTexture"),kt.setValue(z,"batchingIdTexture",G._indirectTexture,O),kt.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&kt.setValue(z,"batchingColorTexture",G._colorsTexture,O));const qn=j.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Ve.update(G,j,Cn),(Mn||Ne.receiveShadow!==G.receiveShadow)&&(Ne.receiveShadow=G.receiveShadow,kt.setValue(z,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ui.envMap.value=Pe,ui.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(ui.envMapIntensity.value=H.environmentIntensity),Mn&&(kt.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&cr(ui,hr),ue&&q.fog===!0&&ce.refreshFogUniforms(ui,ue),ce.refreshMaterialUniforms(ui,q,re,Y,g.state.transmissionRenderTarget[D.id]),Ol.upload(z,lr(Ne),ui,O)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ol.upload(z,lr(Ne),ui,O),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&kt.setValue(z,"center",G.center),kt.setValue(z,"modelViewMatrix",G.modelViewMatrix),kt.setValue(z,"normalMatrix",G.normalMatrix),kt.setValue(z,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Vt=q.uniformsGroups;for(let ts=0,ur=Vt.length;ts<ur;ts++){const Mo=Vt[ts];V.update(Mo,Cn),V.bind(Mo,Cn)}}return Cn}function cr(D,H){D.ambientLightColor.needsUpdate=H,D.lightProbe.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function hi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,H,j){Ge.get(D.texture).__webglTexture=H,Ge.get(D.depthTexture).__webglTexture=j;const q=Ge.get(D);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=j===void 0,q.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,H){const j=Ge.get(D);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(D,H=0,j=0){E=D,k=H,U=j;let q=!0,G=null,ue=!1,ye=!1;if(D){const Pe=Ge.get(D);if(Pe.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(z.FRAMEBUFFER,null),q=!1;else if(Pe.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(Pe.__hasExternalTextures)O.rebindTextures(D,Ge.get(D.texture).__webglTexture,Ge.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ce=D.depthTexture;if(Pe.__boundDepthTexture!==Ce){if(Ce!==null&&Ge.has(Ce)&&(D.width!==Ce.image.width||D.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const Fe=D.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ye=!0);const Oe=Ge.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Oe[H])?G=Oe[H][j]:G=Oe[H],ue=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?G=Ge.get(D).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[j]:G=Oe,x.copy(D.viewport),w.copy(D.scissor),P=D.scissorTest}else x.copy(be).multiplyScalar(re).floor(),w.copy(Le).multiplyScalar(re).floor(),P=Ke;if(He.bindFramebuffer(z.FRAMEBUFFER,G)&&q&&He.drawBuffers(D,G),He.viewport(x),He.scissor(w),He.setScissorTest(P),ue){const Pe=Ge.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,j)}else if(ye){const Pe=Ge.get(D.texture),Fe=H||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.__webglTexture,j||0,Fe)}b=-1},this.readRenderTargetPixels=function(D,H,j,q,G,ue,ye){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){He.bindFramebuffer(z.FRAMEBUFFER,Te);try{const Pe=D.texture,Fe=Pe.format,Oe=Pe.type;if(!ot.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-q&&j>=0&&j<=D.height-G&&z.readPixels(H,j,q,G,je.convert(Fe),je.convert(Oe),ue)}finally{const Pe=E!==null?Ge.get(E).__webglFramebuffer:null;He.bindFramebuffer(z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(D,H,j,q,G,ue,ye){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){const Pe=D.texture,Fe=Pe.format,Oe=Pe.type;if(!ot.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=D.width-q&&j>=0&&j<=D.height-G){He.bindFramebuffer(z.FRAMEBUFFER,Te);const Ce=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ce),z.bufferData(z.PIXEL_PACK_BUFFER,ue.byteLength,z.STREAM_READ),z.readPixels(H,j,q,G,je.convert(Fe),je.convert(Oe),0);const ut=E!==null?Ge.get(E).__webglFramebuffer:null;He.bindFramebuffer(z.FRAMEBUFFER,ut);const Rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ry(z,Rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ce),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ue),z.deleteBuffer(Ce),z.deleteSync(Rt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,H=null,j=0){D.isTexture!==!0&&(Ul("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,D=arguments[1]);const q=Math.pow(2,-j),G=Math.floor(D.image.width*q),ue=Math.floor(D.image.height*q),ye=H!==null?H.x:0,Te=H!==null?H.y:0;O.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,ye,Te,G,ue),He.unbindTexture()},this.copyTextureToTexture=function(D,H,j=null,q=null,G=0){D.isTexture!==!0&&(Ul("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,D=arguments[1],H=arguments[2],G=arguments[3]||0,j=null);let ue,ye,Te,Pe,Fe,Oe;j!==null?(ue=j.max.x-j.min.x,ye=j.max.y-j.min.y,Te=j.min.x,Pe=j.min.y):(ue=D.image.width,ye=D.image.height,Te=0,Pe=0),q!==null?(Fe=q.x,Oe=q.y):(Fe=0,Oe=0);const Ce=je.convert(H.format),ut=je.convert(H.type);O.setTexture2D(H,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const Rt=z.getParameter(z.UNPACK_ROW_LENGTH),Lt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),fn=z.getParameter(z.UNPACK_SKIP_PIXELS),dt=z.getParameter(z.UNPACK_SKIP_ROWS),Ne=z.getParameter(z.UNPACK_SKIP_IMAGES),Ht=D.isCompressedTexture?D.mipmaps[G]:D.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Ht.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ht.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Te),z.pixelStorei(z.UNPACK_SKIP_ROWS,Pe),D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,G,Fe,Oe,ue,ye,Ce,ut,Ht.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,G,Fe,Oe,Ht.width,Ht.height,Ce,Ht.data):z.texSubImage2D(z.TEXTURE_2D,G,Fe,Oe,ue,ye,Ce,ut,Ht),z.pixelStorei(z.UNPACK_ROW_LENGTH,Rt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,fn),z.pixelStorei(z.UNPACK_SKIP_ROWS,dt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ne),G===0&&H.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),He.unbindTexture()},this.copyTextureToTexture3D=function(D,H,j=null,q=null,G=0){D.isTexture!==!0&&(Ul("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,q=arguments[1]||null,D=arguments[2],H=arguments[3],G=arguments[4]||0);let ue,ye,Te,Pe,Fe,Oe,Ce,ut,Rt;const Lt=D.isCompressedTexture?D.mipmaps[G]:D.image;j!==null?(ue=j.max.x-j.min.x,ye=j.max.y-j.min.y,Te=j.max.z-j.min.z,Pe=j.min.x,Fe=j.min.y,Oe=j.min.z):(ue=Lt.width,ye=Lt.height,Te=Lt.depth,Pe=0,Fe=0,Oe=0),q!==null?(Ce=q.x,ut=q.y,Rt=q.z):(Ce=0,ut=0,Rt=0);const fn=je.convert(H.format),dt=je.convert(H.type);let Ne;if(H.isData3DTexture)O.setTexture3D(H,0),Ne=z.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)O.setTexture2DArray(H,0),Ne=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const Ht=z.getParameter(z.UNPACK_ROW_LENGTH),ft=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Cn=z.getParameter(z.UNPACK_SKIP_PIXELS),es=z.getParameter(z.UNPACK_SKIP_ROWS),Mn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Fe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Oe),D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Ne,G,Ce,ut,Rt,ue,ye,Te,fn,dt,Lt.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,G,Ce,ut,Rt,ue,ye,Te,fn,Lt.data):z.texSubImage3D(Ne,G,Ce,ut,Rt,ue,ye,Te,fn,dt,Lt),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ht),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Cn),z.pixelStorei(z.UNPACK_SKIP_ROWS,es),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Mn),G===0&&H.generateMipmaps&&z.generateMipmap(Ne),He.unbindTexture()},this.initRenderTarget=function(D){Ge.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),He.unbindTexture()},this.resetState=function(){k=0,U=0,E=null,He.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===pd?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===mc?"display-p3":"srgb"}}class xd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new xd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vS extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class s0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wn=new F;class fa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Md extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Rr;const No=new F,Pr=new F,Ir=new F,Lr=new de,Uo=new de,r0=new Ye,ul=new F,Oo=new F,dl=new F,Gp=new de,mh=new de,Wp=new de;class o0 extends Ot{constructor(e=new Md){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new s0(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new fa(n,3,0,!1)),Rr.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),r0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Ir.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;fl(ul.set(-.5,-.5,0),Ir,o,Pr,s,r),fl(Oo.set(.5,-.5,0),Ir,o,Pr,s,r),fl(dl.set(.5,.5,0),Ir,o,Pr,s,r),Gp.set(0,0),mh.set(1,0),Wp.set(1,1);let a=e.ray.intersectTriangle(ul,Oo,dl,!1,No);if(a===null&&(fl(Oo.set(-.5,.5,0),Ir,o,Pr,s,r),mh.set(0,1),a=e.ray.intersectTriangle(ul,dl,Oo,!1,No),a===null))return;const l=e.ray.origin.distanceTo(No);l<e.near||l>e.far||t.push({distance:l,point:No.clone(),uv:Wn.getInterpolation(No,ul,Oo,dl,Gp,mh,Wp,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function fl(i,e,t,n,s,r){Lr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*Lr.x-s*Lr.y,Uo.y=s*Lr.x+r*Lr.y):Uo.copy(Lr),i.copy(e),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(r0)}const $p=new F,Xp=new vt,jp=new vt,yS=new F,qp=new Ye,pl=new F,gh=new Si,Yp=new Ye,_h=new uo;class xS extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yf,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingSphere.expandByPoint(pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(s),e.ray.intersectsSphere(gh)!==!1&&(Yp.copy(s).invert(),_h.copy(e.ray).applyMatrix4(Yp),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rv?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Xp.fromBufferAttribute(s.attributes.skinIndex,e),jp.fromBufferAttribute(s.attributes.skinWeight,e),$p.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=jp.getComponent(r);if(o!==0){const a=Xp.getComponent(r);qp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yS.copy($p).applyMatrix4(qp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class a0 extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class l0 extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,h=En,d=En,c,f){super(null,o,a,l,h,d,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kp=new Ye,MS=new Ye;class wd{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:MS;Kp.multiplyMatrices(a,t[r]),Kp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new wd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new l0(t,e,e,$n,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new a0),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Nu extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Dr=new Ye,Jp=new Ye,ml=[],Zp=new wi,wS=new Ye,ko=new B,Fo=new Si;class SS extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Zp.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Zp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Fo.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Jp.multiplyMatrices(n,Dr),ko.matrixWorld=Jp,ko.raycast(e,ml);for(let o=0,a=ml.length;o<a;o++){const l=ml[o];l.instanceId=r,l.object=this,t.push(l)}ml.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new l0(new Float32Array(s*this.count),s,this.count,hd,ni));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Sd extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jl=new F,ql=new F,Qp=new Ye,Bo=new uo,gl=new Si,vh=new F,em=new F;class _c extends Ot{constructor(e=new nn,t=new Sd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jl.distanceTo(ql);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;Qp.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Qp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=h){const v=d.getX(M),T=d.getX(M+1),A=_l(this,e,Bo,l,v,T);A&&t.push(A)}if(this.isLineLoop){const M=d.getX(_-1),g=d.getX(p),v=_l(this,e,Bo,l,M,g);v&&t.push(v)}}else{const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=h){const v=_l(this,e,Bo,l,M,M+1);v&&t.push(v)}if(this.isLineLoop){const M=_l(this,e,Bo,l,_-1,p);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _l(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(jl.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment(jl,ql,vh,em)>n)return;vh.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(vh);if(!(l<e.near||l>e.far))return{distance:l,point:em.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const tm=new F,nm=new F;class bS extends _c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)tm.fromBufferAttribute(t,s),nm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tm.distanceTo(nm);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ES extends _c{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class bd extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const im=new Ye,Uu=new uo,vl=new Si,yl=new F;class c0 extends Ot{constructor(e=new nn,t=new bd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,e.ray.intersectsSphere(vl)===!1)return;im.copy(s).invert(),Uu.copy(e.ray).applyMatrix4(im);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,c=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,M=p;_<M;_++){const g=h.getX(_);yl.fromBufferAttribute(c,g),sm(yl,g,l,s,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=f,M=p;_<M;_++)yl.fromBufferAttribute(c,_),sm(yl,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function sm(i,e,t,n,s,r,o){const a=Uu.distanceSqToPoint(i);if(a<t){const l=new F;Uu.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ed extends Qt{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(o-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new F,s=[],r=[],o=[],a=new F,l=new Ye;for(let p=0;p<=e;p++){const _=p/e;s[p]=this.getTangentAt(_,new F)}r[0]=new F,o[0]=new F;let h=Number.MAX_VALUE;const d=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Xt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Td extends bi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,p=h-this.aY;l=f*d-p*c+this.aX,h=f*c+p*d+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class TS extends Td{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ad(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,d,c){let f=(o-r)/h-(a-r)/(h+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+c)+(l-a)/c;f*=d,p*=d,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const xl=new F,yh=new Ad,xh=new Ad,Mh=new Ad;class AS extends bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(xl.subVectors(s[0],s[1]).add(s[0]),h=xl);const c=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(h.distanceToSquared(c),p),M=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),yh.initNonuniformCatmullRom(h.x,c.x,f.x,d.x,_,M,g),xh.initNonuniformCatmullRom(h.y,c.y,f.y,d.y,_,M,g),Mh.initNonuniformCatmullRom(h.z,c.z,f.z,d.z,_,M,g)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(h.x,c.x,f.x,d.x,this.tension),xh.initCatmullRom(h.y,c.y,f.y,d.y,this.tension),Mh.initCatmullRom(h.z,c.z,f.z,d.z,this.tension));return n.set(yh.calc(l),xh.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rm(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function CS(i,e){const t=1-i;return t*t*e}function RS(i,e){return 2*(1-i)*i*e}function PS(i,e){return i*i*e}function Yo(i,e,t,n){return CS(i,e)+RS(i,t)+PS(i,n)}function IS(i,e){const t=1-i;return t*t*t*e}function LS(i,e){const t=1-i;return 3*t*t*i*e}function DS(i,e){return 3*(1-i)*i*i*e}function NS(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return IS(i,e)+LS(i,t)+DS(i,n)+NS(i,s)}class h0 extends bi{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class US extends bi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class u0 extends bi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class OS extends bi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d0 extends bi{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kS extends bi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y),Yo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class f0 extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(rm(a,l.x,h.x,d.x,c.x),rm(a,l.y,h.y,d.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var om=Object.freeze({__proto__:null,ArcCurve:TS,CatmullRomCurve3:AS,CubicBezierCurve:h0,CubicBezierCurve3:US,EllipseCurve:Td,LineCurve:u0,LineCurve3:OS,QuadraticBezierCurve:d0,QuadraticBezierCurve3:kS,SplineCurve:f0});class FS extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new om[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){const d=l[h];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new om[s.type]().fromJSON(s))}return this}}class BS extends FS{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new u0(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new d0(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new h0(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new f0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const h=new Td(e,t,n,s,r,o,a,l);if(this.curves.length>0){const c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Cd extends nn{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],h=[],d=1/t,c=new F,f=new de,p=new F,_=new F,M=new F;let g=0,v=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,v=e[T+1].y-e[T].y,p.x=v*1,p.y=-g,p.z=v*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:g=e[T+1].x-e[T].x,v=e[T+1].y-e[T].y,p.x=v*1,p.y=-g,p.z=v*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let T=0;T<=t;T++){const A=n+T*d*s,R=Math.sin(A),k=Math.cos(A);for(let U=0;U<=e.length-1;U++){c.x=e[U].x*R,c.y=e[U].y,c.z=e[U].x*k,o.push(c.x,c.y,c.z),f.x=T/t,f.y=U/(e.length-1),a.push(f.x,f.y);const E=l[3*U+0]*R,b=l[3*U+1],I=l[3*U+0]*k;h.push(E,b,I)}}for(let T=0;T<t;T++)for(let A=0;A<e.length-1;A++){const R=A+T*e.length,k=R,U=R+e.length,E=R+e.length+1,b=R+1;r.push(k,U,b),r.push(E,b,U)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cd(e.points,e.segments,e.phiStart,e.phiLength)}}class pa extends Cd{constructor(e=1,t=1,n=4,s=8){const r=new BS;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new pa(e.radius,e.length,e.capSegments,e.radialSegments)}}class $e extends nn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const d=[],c=[],f=[],p=[];let _=0;const M=[],g=n/2;let v=0;T(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function T(){const R=new F,k=new F;let U=0;const E=(t-e)/n;for(let b=0;b<=r;b++){const I=[],x=b/r,w=x*(t-e)+e;for(let P=0;P<=s;P++){const C=P/s,$=C*l+a,J=Math.sin($),Y=Math.cos($);k.x=w*J,k.y=-x*n+g,k.z=w*Y,c.push(k.x,k.y,k.z),R.set(J,E,Y).normalize(),f.push(R.x,R.y,R.z),p.push(C,1-x),I.push(_++)}M.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){const x=M[I][b],w=M[I+1][b],P=M[I+1][b+1],C=M[I][b+1];e>0&&(d.push(x,w,C),U+=3),t>0&&(d.push(w,P,C),U+=3)}h.addGroup(v,U,0),v+=U}function A(R){const k=_,U=new de,E=new F;let b=0;const I=R===!0?e:t,x=R===!0?1:-1;for(let P=1;P<=s;P++)c.push(0,g*x,0),f.push(0,x,0),p.push(.5,.5),_++;const w=_;for(let P=0;P<=s;P++){const $=P/s*l+a,J=Math.cos($),Y=Math.sin($);E.x=I*Y,E.y=g*x,E.z=I*J,c.push(E.x,E.y,E.z),f.push(0,x,0),U.x=J*.5+.5,U.y=Y*.5*x+.5,p.push(U.x,U.y),_++}for(let P=0;P<s;P++){const C=k+P,$=w+P;R===!0?d.push($,$+1,C):d.push($+1,$,C),b+=3}h.addGroup(v,b,R===!0?1:2),v+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jt extends $e{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new jt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vc extends nn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const A=new F,R=new F,k=new F;for(let U=0;U<t.length;U+=3)p(t[U+0],A),p(t[U+1],R),p(t[U+2],k),l(A,R,k,T)}function l(T,A,R,k){const U=k+1,E=[];for(let b=0;b<=U;b++){E[b]=[];const I=T.clone().lerp(R,b/U),x=A.clone().lerp(R,b/U),w=U-b;for(let P=0;P<=w;P++)P===0&&b===U?E[b][P]=I:E[b][P]=I.clone().lerp(x,P/w)}for(let b=0;b<U;b++)for(let I=0;I<2*(U-b)-1;I++){const x=Math.floor(I/2);I%2===0?(f(E[b][x+1]),f(E[b+1][x]),f(E[b][x])):(f(E[b][x+1]),f(E[b+1][x+1]),f(E[b+1][x]))}}function h(T){const A=new F;for(let R=0;R<r.length;R+=3)A.x=r[R+0],A.y=r[R+1],A.z=r[R+2],A.normalize().multiplyScalar(T),r[R+0]=A.x,r[R+1]=A.y,r[R+2]=A.z}function d(){const T=new F;for(let A=0;A<r.length;A+=3){T.x=r[A+0],T.y=r[A+1],T.z=r[A+2];const R=g(T)/2/Math.PI+.5,k=v(T)/Math.PI+.5;o.push(R,1-k)}_(),c()}function c(){for(let T=0;T<o.length;T+=6){const A=o[T+0],R=o[T+2],k=o[T+4],U=Math.max(A,R,k),E=Math.min(A,R,k);U>.9&&E<.1&&(A<.2&&(o[T+0]+=1),R<.2&&(o[T+2]+=1),k<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function p(T,A){const R=T*3;A.x=e[R+0],A.y=e[R+1],A.z=e[R+2]}function _(){const T=new F,A=new F,R=new F,k=new F,U=new de,E=new de,b=new de;for(let I=0,x=0;I<r.length;I+=9,x+=6){T.set(r[I+0],r[I+1],r[I+2]),A.set(r[I+3],r[I+4],r[I+5]),R.set(r[I+6],r[I+7],r[I+8]),U.set(o[x+0],o[x+1]),E.set(o[x+2],o[x+3]),b.set(o[x+4],o[x+5]),k.copy(T).add(A).add(R).divideScalar(3);const w=g(k);M(U,x+0,T,w),M(E,x+2,A,w),M(b,x+4,R,w)}}function M(T,A,R,k){k<0&&T.x===1&&(o[A]=T.x-1),R.x===0&&R.z===0&&(o[A]=k/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function v(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.vertices,e.indices,e.radius,e.details)}}class yc extends vc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}class xc extends vc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xc(e.radius,e.detail)}}class Rd extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],h=[],d=[];let c=e;const f=(t-e)/s,p=new F,_=new de;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const v=r+g/n*o;p.x=c*Math.cos(v),p.y=c*Math.sin(v),l.push(p.x,p.y,p.z),h.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,d.push(_.x,_.y)}c+=f}for(let M=0;M<s;M++){const g=M*(n+1);for(let v=0;v<n;v++){const T=v+g,A=T,R=T+n+1,k=T+n+2,U=T+1;a.push(A,R,U),a.push(R,k,U)}}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rd(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mt extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let h=0;const d=[],c=new F,f=new F,p=[],_=[],M=[],g=[];for(let v=0;v<=n;v++){const T=[],A=v/n;let R=0;v===0&&o===0?R=.5/t:v===n&&l===Math.PI&&(R=-.5/t);for(let k=0;k<=t;k++){const U=k/t;c.x=-e*Math.cos(s+U*r)*Math.sin(o+A*a),c.y=e*Math.cos(o+A*a),c.z=e*Math.sin(s+U*r)*Math.sin(o+A*a),_.push(c.x,c.y,c.z),f.copy(c).normalize(),M.push(f.x,f.y,f.z),g.push(U+R,1-A),T.push(h++)}d.push(T)}for(let v=0;v<n;v++)for(let T=0;T<t;T++){const A=d[v][T+1],R=d[v][T],k=d[v+1][T],U=d[v+1][T+1];(v!==0||o>0)&&p.push(A,R,U),(v!==n-1||l<Math.PI)&&p.push(R,k,U)}this.setIndex(p),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(M,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pd extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],h=[],d=new F,c=new F,f=new F;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){const M=_/s*r,g=p/n*Math.PI*2;c.x=(e+t*Math.cos(g))*Math.cos(M),c.y=(e+t*Math.cos(g))*Math.sin(M),c.z=t*Math.sin(g),a.push(c.x,c.y,c.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),f.subVectors(c,d).normalize(),l.push(f.x,f.y,f.z),h.push(_/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){const M=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,v=(s+1)*(p-1)+_,T=(s+1)*p+_;o.push(M,g,T),o.push(g,v,T)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Q extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zg,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ei extends Q{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Ml(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function VS(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function am(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function p0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Ma{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class HS extends Ma{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kf,endingEnd:Kf}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jf:r=e,a=2*t-n;break;case Zf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jf:o=e,l=2*n-t;break;case Zf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),M=_*_,g=M*_,v=-f*g+2*f*M-f*_,T=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*_+1,A=(-1-p)*g+(1.5+p)*M+.5*_,R=p*g-p*M;for(let k=0;k!==a;++k)r[k]=v*o[d+k]+T*o[h+k]+A*o[l+k]+R*o[c+k];return r}}class GS extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=(n-t)/(s-t),c=1-d;for(let f=0;f!==a;++f)r[f]=o[h+f]*c+o[l+f]*d;return r}}class WS extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ti{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ml(t,this.TimeBufferType),this.values=Ml(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ml(e.times,Array),values:Ml(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new WS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new GS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new HS(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zS(s))for(let a=0,l=s.length;a!==l;++a){const h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const h=e[a],d=e[a+1];if(h!==d&&(a!==1||h!==e[0]))if(s)l=!0;else{const c=a*n,f=c-n,p=c+n;for(let _=0;_!==n;++_){const M=t[c+_];if(M!==t[f+_]||M!==t[p+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const c=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[c+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=ua;class po extends Ti{constructor(e,t,n){super(e,t,n)}}po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=ha;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;class m0 extends Ti{}m0.prototype.ValueTypeName="color";class so extends Ti{}so.prototype.ValueTypeName="number";class $S extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let h=e*a;for(let d=h+a;h!==d;h+=4)yi.slerpFlat(r,0,o,h-a,o,h,l);return r}}class ro extends Ti{InterpolantFactoryMethodLinear(e){return new $S(this.times,this.values,this.getValueSize(),e)}}ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;class mo extends Ti{constructor(e,t,n){super(e,t,n)}}mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=ha;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;class oo extends Ti{}oo.prototype.ValueTypeName="vector";class XS{constructor(e="",t=-1,n=[],s=Pv){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=si(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(qS(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],h=[];l.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);const d=VS(l);l=am(l,1,d),h=am(h,1,d),!s&&l[0]===0&&(l.push(r),h.push(h[0])),o.push(new so(".morphTargetInfluences["+t[a].name+"]",l,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const h=e[a],d=h.name.match(r);if(d&&d.length>1){const c=d[1];let f=s[c];f||(s[c]=f=[]),f.push(h)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(c,f,p,_,M){if(p.length!==0){const g=[],v=[];p0(p,g,v,_),g.length!==0&&M.push(new c(f,g,v))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const h=e.hierarchy||[];for(let c=0;c<h.length;c++){const f=h[c].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let _;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let M=0;M<f[_].morphTargets.length;M++)p[f[_].morphTargets[M]]=-1;for(const M in p){const g=[],v=[];for(let T=0;T!==f[_].morphTargets.length;++T){const A=f[_];g.push(A.time),v.push(A.morphTarget===M?1:0)}s.push(new so(".morphTargetInfluence["+M+"]",g,v))}l=p.length*o}else{const p=".bones["+t[c].name+"]";n(oo,p+".position",f,"pos",s),n(ro,p+".quaternion",f,"rot",s),n(oo,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function jS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return so;case"vector":case"vector2":case"vector3":case"vector4":return oo;case"color":return m0;case"quaternion":return ro;case"bool":case"boolean":return po;case"string":return mo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jS(i.type);if(i.times===void 0){const t=[],n=[];p0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ms={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class YS{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,c){return h.push(d,c),this},this.removeHandler=function(d){const c=h.indexOf(d);return c!==-1&&h.splice(c,2),this},this.getHandler=function(d){for(let c=0,f=h.length;c<f;c+=2){const p=h[c],_=h[c+1];if(p.global&&(p.lastIndex=0),p.test(d))return _}return null}}}const KS=new YS;class go{constructor(e){this.manager=e!==void 0?e:KS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}go.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class JS extends Error{constructor(e,t){super(e),this.response=t}}class g0 extends go{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ms.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const d=Ui[e],c=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let M=0;const g=new ReadableStream({start(v){T();function T(){c.read().then(({done:A,value:R})=>{if(A)v.close();else{M+=R.byteLength;const k=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:p});for(let U=0,E=d.length;U<E;U++){const b=d[U];b.onProgress&&b.onProgress(k)}v.enqueue(R),T()}},A=>{v.error(A)})}}});return new Response(g)}else throw new JS(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return h.json();default:if(a===void 0)return h.text();{const c=/charset="?([^;"\s]*)"?/i.exec(a),f=c&&c[1]?c[1].toLowerCase():void 0,p=new TextDecoder(f);return h.arrayBuffer().then(_=>p.decode(_))}}}).then(h=>{ms.add(e,h);const d=Ui[e];delete Ui[e];for(let c=0,f=d.length;c<f;c++){const p=d[c];p.onLoad&&p.onLoad(h)}}).catch(h=>{const d=Ui[e];if(d===void 0)throw this.manager.itemError(e),h;delete Ui[e];for(let c=0,f=d.length;c<f;c++){const p=d[c];p.onError&&p.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ZS extends go{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ms.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=da("img");function l(){d(),ms.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(c){d(),s&&s(c),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class QS extends go{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,o=new ZS(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Mc extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class eb extends Mc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wh=new Ye,lm=new F,cm=new F;class Id{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _d,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cm),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tb extends Id{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=no*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class nb extends Mc{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const hm=new Ye,zo=new F,Sh=new F;class ib extends Id{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zo.setFromMatrixPosition(e.matrixWorld),n.position.copy(zo),Sh.copy(n.position),Sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sh),n.updateMatrixWorld(),s.makeTranslation(-zo.x,-zo.y,-zo.z),hm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hm)}}class _o extends Mc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ib}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sb extends Id{constructor(){super(new vd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _0 extends Mc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new sb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class rb extends go{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ms.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),r.manager.itemEnd(e)}).catch(h=>{s&&s(h)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return ms.add(e,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){s&&s(h),ms.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ms.add(e,l),r.manager.itemStart(e)}}const Ld="\\[\\]\\.:\\/",ob=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",ab="[^"+Ld.replace("\\.","")+"]",lb=/((?:WC+[\/:])*)/.source.replace("WC",Dd),cb=/(WCOD+)?/.source.replace("WCOD",ab),hb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),ub=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),db=new RegExp("^"+lb+cb+hb+ub+"$"),fb=["material","materials","bones","map"];class pb{constructor(e,t,n){const s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new St.Composite(e,t,n):new St(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ob,"")}static parseTrackName(e){const t=db.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);fb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=St.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const o=e[s];if(o===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=pb;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const um=new Ye;class mb{constructor(e,t,n=0,s=1/0){this.ray=new uo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return um.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(um),this}intersectObject(e,t=!0,n=[]){return Ou(e,this,n,t),n.sort(dm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ou(e[s],this,n,t);return n.sort(dm),n}}function dm(i,e){return i.distance-e.distance}function Ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ou(r[o],e,t,!0)}}class fm{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gb extends rr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:od}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=od);const pm={type:"change"},Nd={type:"start"},v0={type:"end"},wl=new uo,mm=new ds,_b=Math.cos(70*Hg.DEG2RAD),Kt=new F,Rn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bh=1e-6;class vb extends gb{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zr.ROTATE,MIDDLE:zr.DOLLY,RIGHT:zr.PAN},this.touches={ONE:Fr.ROTATE,TWO:Fr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new yi,this._lastTargetPosition=new F,this._quat=new yi().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fm,this._sphericalDelta=new fm,this._scale=1,this._panOffset=new F,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new F,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xb.bind(this),this._onPointerDown=yb.bind(this),this._onPointerUp=Mb.bind(this),this._onContextMenu=Cb.bind(this),this._onMouseWheel=bb.bind(this),this._onKeyDown=Eb.bind(this),this._onTouchStart=Tb.bind(this),this._onTouchMove=Ab.bind(this),this._onMouseDown=wb.bind(this),this._onMouseMove=Sb.bind(this),this._interceptControlDown=Rb.bind(this),this._interceptControlUp=Pb.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pm),this.update(),this.state=Tt.NONE}update(e=null){const t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Kt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const h=new F(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wl.origin.copy(this.object.position),wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wl.direction))<_b?this.object.lookAt(this.target):(mm.setFromNormalAndCoplanarPoint(this.object.up,this.target),wl.intersectPlane(mm,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bh||this._lastTargetPosition.distanceToSquared(this.target)>bh?(this.dispatchEvent(pm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Kt.copy(s).sub(this.target);let r=Kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function yb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function xb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Mb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(v0),this.state=Tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case zr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case zr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Nd)}function Sb(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function bb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(Nd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(v0))}function Eb(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Tb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case Fr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Fr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case Fr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Nd)}function Ab(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function Cb(i){this.enabled!==!1&&i.preventDefault()}function Rb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gm(i,e){if(e===Iv)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Iu||e===Bg){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Iu)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Ib extends go{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ob(t)}),this.register(function(t){return new kb(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new Bb(t)}),this.register(function(t){return new zb(t)}),this.register(function(t){return new Vb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new Ub(t)}),this.register(function(t){return new Gb(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Db(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new Kb(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=Jo.extractUrlBase(e);o=Jo.resolveURL(h,this.path)}else o=Jo.extractUrlBase(e);this.manager.itemStart(e);const a=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new g0(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===y0){try{o[st.KHR_BINARY_GLTF]=new Jb(e)}catch(c){s&&s(c);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new hE(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const c=this.pluginCallbacks[d](h);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[c.name]=c,o[c.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const c=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(c){case st.KHR_MATERIALS_UNLIT:o[c]=new Nb;break;case st.KHR_DRACO_MESH_COMPRESSION:o[c]=new Zb(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[c]=new Qb;break;case st.KHR_MESH_QUANTIZATION:o[c]=new eE;break;default:f.indexOf(c)>=0&&a[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Lb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Db{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let h;const d=new Be(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],un);const c=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new _0(d),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new _o(d),h.distance=c;break;case"spot":h=new nb(d),h.distance=c,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),h.decay=2,ki(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Nb{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){const s=[];e.color=new Be(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vn))}return Promise.all(s)}}class Ub{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ob{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}}class kb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Fb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Bb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class zb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Vb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],un),Promise.all(r)}}class Hb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Gb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vn)),Promise.all(r)}}class Wb{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class $b{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Xb{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class jb{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class qb{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Yb{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,h=s.byteLength||0,d=s.count,c=s.byteStride,f=new Uint8Array(a,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,c,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(d*c);return o.decodeGltfBuffer(new Uint8Array(p),d,c,f,s.mode,s.filter),p})})}else return null}}class Kb{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const h of s.primitives)if(h.mode!==Hn.TRIANGLES&&h.mode!==Hn.TRIANGLE_STRIP&&h.mode!==Hn.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const h in o)a.push(this.parser.getDependency("accessor",o[h]).then(d=>(l[h]=d,l[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{const d=h.pop(),c=d.isGroup?d.children:[d],f=h[0].count,p=[];for(const _ of c){const M=new Ye,g=new F,v=new yi,T=new F(1,1,1),A=new SS(_.geometry,_.material,f);for(let R=0;R<f;R++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,R),l.SCALE&&T.fromBufferAttribute(l.SCALE,R),A.setMatrixAt(R,M.compose(g,v,T));for(const R in l)if(R==="_COLOR_0"){const k=l[R];A.instanceColor=new Nu(k.array,k.itemSize,k.normalized)}else R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"&&_.geometry.setAttribute(R,l[R]);Ot.prototype.copy.call(A,_),this.parser.assignFinalMaterial(A),p.push(A)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const y0="glTF",Vo=12,_m={JSON:1313821514,BIN:5130562};class Jb{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Vo,r=new DataView(e,Vo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===_m.JSON){const h=new Uint8Array(e,Vo+o,a);this.content=n.decode(h)}else if(l===_m.BIN){const h=Vo+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},h={};for(const d in o){const c=ku[d]||d.toLowerCase();a[c]=o[d]}for(const d in e.attributes){const c=ku[d]||d.toLowerCase();if(o[d]!==void 0){const f=n.accessors[e.attributes[d]],p=Wr[f.componentType];h[c]=p.name,l[c]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(c,f){s.decodeDracoFile(d,function(p){for(const _ in p.attributes){const M=p.attributes[_],g=l[_];g!==void 0&&(M.normalized=g)}c(p)},a,h,un,f)})})}}class Qb{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class eE{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class x0 extends Ma{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,h=a*3,d=s-t,c=(n-t)/d,f=c*c,p=f*c,_=e*h,M=_-h,g=-2*p+3*f,v=p-f,T=1-g,A=v-f+c;for(let R=0;R!==a;R++){const k=o[M+R+a],U=o[M+R+l]*d,E=o[_+R+a],b=o[_+R]*d;r[R]=T*k+A*U+g*E+v*b}return r}}const tE=new yi;class nE extends x0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return tE.fromArray(r).normalize().toArray(r),r}}const Hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vm={9728:En,9729:kn,9984:Rg,9985:Rl,9986:Go,9987:Hi},ym={33071:ps,33648:Hl,10497:Ks},Eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iE={CUBICSPLINE:void 0,LINEAR:ua,STEP:ha},Th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Q({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function Us(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rE(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,d=e.length;h<d;h++){const c=e[h];if(c.POSITION!==void 0&&(n=!0),c.NORMAL!==void 0&&(s=!0),c.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let h=0,d=e.length;h<d;h++){const c=e[h];if(n){const f=c.POSITION!==void 0?t.getDependency("accessor",c.POSITION):i.attributes.position;o.push(f)}if(s){const f=c.NORMAL!==void 0?t.getDependency("accessor",c.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=c.COLOR_0!==void 0?t.getDependency("accessor",c.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(h){const d=h[0],c=h[1],f=h[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=c),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function oE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aE(i){let e;const t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ah(t.attributes):e=i.indices+":"+Ah(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ah(i.targets[n]);return e}function Ah(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const cE=new Ye;class hE{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new QS(this.options.manager):this.textureLoader=new rb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new g0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Us(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[h,d]of o.children.entries())r(d,a.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Jo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Eh[s.type],a=Wr[s.componentType],l=s.normalized===!0,h=new a(s.count*o);return Promise.resolve(new An(h,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Eh[s.type],h=Wr[s.componentType],d=h.BYTES_PER_ELEMENT,c=d*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let M,g;if(p&&p!==c){const v=Math.floor(f/p),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count;let A=t.cache.get(T);A||(M=new h(a,v*p,s.count*p/d),A=new s0(M,p/d),t.cache.add(T,A)),g=new fa(A,l,f%p/d,_)}else a===null?M=new h(s.count*l):M=new h(a,f,s.count*l),g=new An(M,l,_);if(s.sparse!==void 0){const v=Eh.SCALAR,T=Wr[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,R=s.sparse.values.byteOffset||0,k=new T(o[1],A,s.sparse.count*v),U=new h(o[2],R,s.sparse.count*l);a!==null&&(g=new An(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,b=k.length;E<b;E++){const I=k[E];if(g.setX(I,U[E*l]),l>=2&&g.setY(I,U[E*l+1]),l>=3&&g.setZ(I,U[E*l+2]),l>=4&&g.setW(I,U[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return d.magFilter=vm[f.magFilter]||kn,d.minFilter=vm[f.minFilter]||Hi,d.wrapS=ym[f.wrapS]||Ks,d.wrapT=ym[f.wrapT]||Ks,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",h=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(c){h=!0;const f=new Blob([c],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(c){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(M){const g=new Qt(M);g.needsUpdate=!0,f(g)}),t.load(Jo.resolveURL(c,r.path),_,void 0,p)})}).then(function(c){return h===!0&&a.revokeObjectURL(l),ki(c,o),c.userData.mimeType=o.mimeType||lE(o.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),c});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new bd,ri.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Sd,ri.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Q}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},h=[];if(l[st.KHR_MATERIALS_UNLIT]){const c=s[st.KHR_MATERIALS_UNLIT];o=c.getMaterialType(),h.push(c.extendParams(a,r,t))}else{const c=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(c.baseColorFactor)){const f=c.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],un),a.opacity=f[3]}c.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",c.baseColorTexture,vn)),a.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,a.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",c.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",c.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gn);const d=r.alphaMode||Th.OPAQUE;if(d===Th.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Th.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pn&&(h.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){const c=r.normalTexture.scale;a.normalScale.set(c,c)}if(r.occlusionTexture!==void 0&&o!==Pn&&(h.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pn){const c=r.emissiveFactor;a.emissive=new Be().setRGB(c[0],c[1],c[2],un)}return r.emissiveTexture!==void 0&&o!==Pn&&h.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vn)),Promise.all(h).then(function(){const c=new o(a);return r.name&&(c.name=r.name),ki(c,r),t.associations.set(c,{materials:e}),r.extensions&&Us(s,c,r),c})}createUniqueName(e){const t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xm(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const h=e[a],d=aE(h),c=s[d];if(c)o.push(c.promise);else{let f;h.extensions&&h.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=r(h):f=xm(new nn,h,t),s[d]={primitive:h,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,h=o.length;l<h;l++){const d=o[l].material===void 0?sE(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const h=l.slice(0,l.length-1),d=l[l.length-1],c=[];for(let p=0,_=d.length;p<_;p++){const M=d[p],g=o[p];let v;const T=h[p];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0)v=r.isSkinnedMesh===!0?new xS(M,T):new B(M,T),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),g.mode===Hn.TRIANGLE_STRIP?v.geometry=gm(v.geometry,Bg):g.mode===Hn.TRIANGLE_FAN&&(v.geometry=gm(v.geometry,Iu));else if(g.mode===Hn.LINES)v=new bS(M,T);else if(g.mode===Hn.LINE_STRIP)v=new _c(M,T);else if(g.mode===Hn.LINE_LOOP)v=new ES(M,T);else if(g.mode===Hn.POINTS)v=new c0(M,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&oE(v,r),v.name=t.createUniqueName(r.name||"mesh_"+e),ki(v,r),g.extensions&&Us(s,v,g),t.assignFinalMaterial(v),c.push(v)}for(let p=0,_=c.length;p<_;p++)t.associations.set(c[p],{meshes:e,primitives:p});if(c.length===1)return r.extensions&&Us(s,c[0],r),c[0];const f=new De;r.extensions&&Us(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,_=c.length;p<_;p++)f.add(c[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bn(Hg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vd(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let h=0,d=o.length;h<d;h++){const c=o[h];if(c){a.push(c);const f=new Ye;r!==null&&f.fromArray(r.array,h*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new wd(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],h=[],d=[];for(let c=0,f=s.channels.length;c<f;c++){const p=s.channels[c],_=s.samplers[p.sampler],M=p.target,g=M.node,v=s.parameters!==void 0?s.parameters[_.input]:_.input,T=s.parameters!==void 0?s.parameters[_.output]:_.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",T)),h.push(_),d.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(d)]).then(function(c){const f=c[0],p=c[1],_=c[2],M=c[3],g=c[4],v=[];for(let T=0,A=f.length;T<A;T++){const R=f[T],k=p[T],U=_[T],E=M[T],b=g[T];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const I=n._createAnimationTracks(R,k,U,E,b);if(I)for(let x=0;x<I.length;x++)v.push(I[x])}return new XS(r,void 0,v)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,h=s.weights.length;l<h;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let h=0,d=a.length;h<d;h++)o.push(n.getDependency("node",a[h]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(h){const d=h[0],c=h[1],f=h[2];f!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(f,cE)});for(let p=0,_=c.length;p<_;p++)d.add(c[p]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let d;if(r.isBone===!0?d=new a0:h.length>1?d=new De:h.length===1?d=h[0]:d=new Ot,d!==h[0])for(let c=0,f=h.length;c<f;c++)d.add(h[c]);if(r.name&&(d.userData.name=r.name,d.name=o),ki(d,r),r.extensions&&Us(n,d,r),r.matrix!==void 0){const c=new Ye;c.fromArray(r.matrix),d.applyMatrix4(c)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new De;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&Us(t,r,n);const o=n.nodes||[],a=[];for(let l=0,h=o.length;l<h;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,c=l.length;d<c;d++)r.add(l[d]);const h=d=>{const c=new Map;for(const[f,p]of s.associations)(f instanceof ri||f instanceof Qt)&&c.set(f,p);return d.traverse(f=>{const p=s.associations.get(f);p!=null&&c.set(f,p)}),c};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];hs[r.path]===hs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let h;switch(hs[r.path]){case hs.weights:h=so;break;case hs.rotation:h=ro;break;case hs.position:case hs.scale:h=oo;break;default:switch(n.itemSize){case 1:h=so;break;case 2:case 3:default:h=oo;break}break}const d=s.interpolation!==void 0?iE[s.interpolation]:ua,c=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const _=new h(l[f]+"."+hs[r.path],t.array,c,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Fu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ro?nE:x0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uE(i,e,t){const n=e.attributes,s=new wi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,h=a.max;if(l!==void 0&&h!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(h[0],h[1],h[2])),a.normalized){const d=Fu(Wr[a.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new F,l=new F;for(let h=0,d=r.length;h<d;h++){const c=r[h];if(c.POSITION!==void 0){const f=t.json.accessors[c.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const M=Fu(Wr[f.componentType]);l.multiplyScalar(M)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Si;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function xm(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=ku[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),ki(i,e),uE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rE(i,e.targets,t):i})}const dE=()=>{};var Mm={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M0=function(i){const e=[];let t=0;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<i.length&&(i.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(i.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},fE=function(i){const e=[];let t=0,n=0;for(;t<i.length;){const s=i[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){const r=i[t++];e[n++]=String.fromCharCode((s&31)<<6|r&63)}else if(s>239&&s<365){const r=i[t++],o=i[t++],a=i[t++],l=((s&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[n++]=String.fromCharCode(55296+(l>>10)),e[n++]=String.fromCharCode(56320+(l&1023))}else{const r=i[t++],o=i[t++];e[n++]=String.fromCharCode((s&15)<<12|(r&63)<<6|o&63)}}return e.join("")},w0={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(i,e){if(!Array.isArray(i))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<i.length;s+=3){const r=i[s],o=s+1<i.length,a=o?i[s+1]:0,l=s+2<i.length,h=l?i[s+2]:0,d=r>>2,c=(r&3)<<4|a>>4;let f=(a&15)<<2|h>>6,p=h&63;l||(p=64,o||(f=64)),n.push(t[d],t[c],t[f],t[p])}return n.join("")},encodeString(i,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(i):this.encodeByteArray(M0(i),e)},decodeString(i,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(i):fE(this.decodeStringToByteArray(i,e))},decodeStringToByteArray(i,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<i.length;){const r=t[i.charAt(s++)],a=s<i.length?t[i.charAt(s)]:0;++s;const h=s<i.length?t[i.charAt(s)]:64;++s;const c=s<i.length?t[i.charAt(s)]:64;if(++s,r==null||a==null||h==null||c==null)throw new pE;const f=r<<2|a>>4;if(n.push(f),h!==64){const p=a<<4&240|h>>2;if(n.push(p),c!==64){const _=h<<6&192|c;n.push(_)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let i=0;i<this.ENCODED_VALS.length;i++)this.byteToCharMap_[i]=this.ENCODED_VALS.charAt(i),this.charToByteMap_[this.byteToCharMap_[i]]=i,this.byteToCharMapWebSafe_[i]=this.ENCODED_VALS_WEBSAFE.charAt(i),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]]=i,i>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)]=i,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)]=i)}}};class pE extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const mE=function(i){const e=M0(i);return w0.encodeByteArray(e,!0)},S0=function(i){return mE(i).replace(/\./g,"")},b0=function(i){try{return w0.decodeString(i,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _E=()=>gE().__FIREBASE_DEFAULTS__,vE=()=>{if(typeof process>"u"||typeof Mm>"u")return;const i=Mm.__FIREBASE_DEFAULTS__;if(i)return JSON.parse(i)},yE=()=>{if(typeof document>"u")return;let i;try{i=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=i&&b0(i[1]);return e&&JSON.parse(e)},xE=()=>{try{return dE()||_E()||vE()||yE()}catch(i){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${i}`);return}},ME=i=>{var e;return(e=xE())===null||e===void 0?void 0:e[`_${i}`]};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E0(i){try{return(i.startsWith("http://")||i.startsWith("https://")?new URL(i).hostname:i).endsWith(".cloudworkstations.dev")}catch{return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mi(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function wE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Mi())}function SE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function bE(){const i=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof i=="object"&&i.id!==void 0}function EE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function TE(){try{return typeof indexedDB=="object"}catch{return!1}}function AE(){return new Promise((i,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),i(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var r;e(((r=s.error)===null||r===void 0?void 0:r.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CE="FirebaseError";class Ts extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=CE,Object.setPrototypeOf(this,Ts.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,wa.prototype.create)}}class wa{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},s=`${this.service}/${e}`,r=this.errors[e],o=r?RE(r,n):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new Ts(s,a,n)}}function RE(i,e){return i.replace(PE,(t,n)=>{const s=e[n];return s!=null?String(s):`<${n}?>`})}const PE=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function T0(i){const e=[];for(const[t,n]of Object.entries(i))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function IE(i,e){const t=new LE(i,e);return t.subscribe.bind(t)}class LE{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");DE(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=Ch),s.error===void 0&&(s.error=Ch),s.complete===void 0&&(s.complete=Ch);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function DE(i,e){if(typeof i!="object"||i===null)return!1;for(const t of e)if(t in i&&typeof i[t]=="function")return!0;return!1}function Ch(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wc(i){return i&&i._delegate?i._delegate:i}class ao{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bt;(function(i){i[i.DEBUG=0]="DEBUG",i[i.VERBOSE=1]="VERBOSE",i[i.INFO=2]="INFO",i[i.WARN=3]="WARN",i[i.ERROR=4]="ERROR",i[i.SILENT=5]="SILENT"})(bt||(bt={}));const NE={debug:bt.DEBUG,verbose:bt.VERBOSE,info:bt.INFO,warn:bt.WARN,error:bt.ERROR,silent:bt.SILENT},UE=bt.INFO,OE={[bt.DEBUG]:"log",[bt.VERBOSE]:"log",[bt.INFO]:"info",[bt.WARN]:"warn",[bt.ERROR]:"error"},kE=(i,e,...t)=>{if(e<i.logLevel)return;const n=new Date().toISOString(),s=OE[e];if(s)console[s](`[${n}]  ${i.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Ud{constructor(e){this.name=e,this._logLevel=UE,this._logHandler=kE,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in bt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?NE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,bt.DEBUG,...e),this._logHandler(this,bt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,bt.VERBOSE,...e),this._logHandler(this,bt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,bt.INFO,...e),this._logHandler(this,bt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,bt.WARN,...e),this._logHandler(this,bt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,bt.ERROR,...e),this._logHandler(this,bt.ERROR,...e)}}const FE=(i,e)=>e.some(t=>i instanceof t);let wm,Sm;function BE(){return wm||(wm=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function zE(){return Sm||(Sm=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const A0=new WeakMap,Bu=new WeakMap,C0=new WeakMap,Rh=new WeakMap,Od=new WeakMap;function VE(i){const e=new Promise((t,n)=>{const s=()=>{i.removeEventListener("success",r),i.removeEventListener("error",o)},r=()=>{t(ys(i.result)),s()},o=()=>{n(i.error),s()};i.addEventListener("success",r),i.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&A0.set(t,i)}).catch(()=>{}),Od.set(e,i),e}function HE(i){if(Bu.has(i))return;const e=new Promise((t,n)=>{const s=()=>{i.removeEventListener("complete",r),i.removeEventListener("error",o),i.removeEventListener("abort",o)},r=()=>{t(),s()},o=()=>{n(i.error||new DOMException("AbortError","AbortError")),s()};i.addEventListener("complete",r),i.addEventListener("error",o),i.addEventListener("abort",o)});Bu.set(i,e)}let zu={get(i,e,t){if(i instanceof IDBTransaction){if(e==="done")return Bu.get(i);if(e==="objectStoreNames")return i.objectStoreNames||C0.get(i);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ys(i[e])},set(i,e,t){return i[e]=t,!0},has(i,e){return i instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in i}};function GE(i){zu=i(zu)}function WE(i){return i===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=i.call(Ph(this),e,...t);return C0.set(n,e.sort?e.sort():[e]),ys(n)}:zE().includes(i)?function(...e){return i.apply(Ph(this),e),ys(A0.get(this))}:function(...e){return ys(i.apply(Ph(this),e))}}function $E(i){return typeof i=="function"?WE(i):(i instanceof IDBTransaction&&HE(i),FE(i,BE())?new Proxy(i,zu):i)}function ys(i){if(i instanceof IDBRequest)return VE(i);if(Rh.has(i))return Rh.get(i);const e=$E(i);return e!==i&&(Rh.set(i,e),Od.set(e,i)),e}const Ph=i=>Od.get(i);function XE(i,e,{blocked:t,upgrade:n,blocking:s,terminated:r}={}){const o=indexedDB.open(i,e),a=ys(o);return n&&o.addEventListener("upgradeneeded",l=>{n(ys(o.result),l.oldVersion,l.newVersion,ys(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),s&&l.addEventListener("versionchange",h=>s(h.oldVersion,h.newVersion,h))}).catch(()=>{}),a}const jE=["get","getKey","getAll","getAllKeys","count"],qE=["put","add","delete","clear"],Ih=new Map;function bm(i,e){if(!(i instanceof IDBDatabase&&!(e in i)&&typeof e=="string"))return;if(Ih.get(e))return Ih.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,s=qE.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||jE.includes(t)))return;const r=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let h=l.store;return n&&(h=h.index(a.shift())),(await Promise.all([h[t](...a),s&&l.done]))[0]};return Ih.set(e,r),r}GE(i=>({...i,get:(e,t,n)=>bm(e,t)||i.get(e,t,n),has:(e,t)=>!!bm(e,t)||i.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YE{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(KE(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function KE(i){const e=i.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Vu="@firebase/app",Em="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qi=new Ud("@firebase/app"),JE="@firebase/app-compat",ZE="@firebase/analytics-compat",QE="@firebase/analytics",eT="@firebase/app-check-compat",tT="@firebase/app-check",nT="@firebase/auth",iT="@firebase/auth-compat",sT="@firebase/database",rT="@firebase/data-connect",oT="@firebase/database-compat",aT="@firebase/functions",lT="@firebase/functions-compat",cT="@firebase/installations",hT="@firebase/installations-compat",uT="@firebase/messaging",dT="@firebase/messaging-compat",fT="@firebase/performance",pT="@firebase/performance-compat",mT="@firebase/remote-config",gT="@firebase/remote-config-compat",_T="@firebase/storage",vT="@firebase/storage-compat",yT="@firebase/firestore",xT="@firebase/ai",MT="@firebase/firestore-compat",wT="firebase",ST="11.10.0",bT={[Vu]:"fire-core",[JE]:"fire-core-compat",[QE]:"fire-analytics",[ZE]:"fire-analytics-compat",[tT]:"fire-app-check",[eT]:"fire-app-check-compat",[nT]:"fire-auth",[iT]:"fire-auth-compat",[sT]:"fire-rtdb",[rT]:"fire-data-connect",[oT]:"fire-rtdb-compat",[aT]:"fire-fn",[lT]:"fire-fn-compat",[cT]:"fire-iid",[hT]:"fire-iid-compat",[uT]:"fire-fcm",[dT]:"fire-fcm-compat",[fT]:"fire-perf",[pT]:"fire-perf-compat",[mT]:"fire-rc",[gT]:"fire-rc-compat",[_T]:"fire-gcs",[vT]:"fire-gcs-compat",[yT]:"fire-fst",[MT]:"fire-fst-compat",[xT]:"fire-vertex","fire-js":"fire-js",[wT]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ET=new Map,TT=new Map,Tm=new Map;function Am(i,e){try{i.container.addComponent(e)}catch(t){Qi.debug(`Component ${e.name} failed to register with FirebaseApp ${i.name}`,t)}}function lo(i){const e=i.name;if(Tm.has(e))return Qi.debug(`There were multiple attempts to register component ${e}.`),!1;Tm.set(e,i);for(const t of ET.values())Am(t,i);for(const t of TT.values())Am(t,i);return!0}function zs(i){return i==null?!1:i.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},kd=new wa("app","Firebase",AT);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sc=ST;function xs(i,e,t){var n;let s=(n=bT[i])!==null&&n!==void 0?n:i;t&&(s+=`-${t}`);const r=s.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${s}" with version "${e}":`];r&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Qi.warn(a.join(" "));return}lo(new ao(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CT="firebase-heartbeat-database",RT=1,ma="firebase-heartbeat-store";let Lh=null;function R0(){return Lh||(Lh=XE(CT,RT,{upgrade:(i,e)=>{switch(e){case 0:try{i.createObjectStore(ma)}catch(t){console.warn(t)}}}}).catch(i=>{throw kd.create("idb-open",{originalErrorMessage:i.message})})),Lh}async function PT(i){try{const t=(await R0()).transaction(ma),n=await t.objectStore(ma).get(P0(i));return await t.done,n}catch(e){if(e instanceof Ts)Qi.warn(e.message);else{const t=kd.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Qi.warn(t.message)}}}async function Cm(i,e){try{const n=(await R0()).transaction(ma,"readwrite");await n.objectStore(ma).put(e,P0(i)),await n.done}catch(t){if(t instanceof Ts)Qi.warn(t.message);else{const n=kd.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Qi.warn(n.message)}}}function P0(i){return`${i.name}!${i.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IT=1024,LT=30;class DT{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new UT(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Rm();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:s}),this._heartbeatsCache.heartbeats.length>LT){const o=OT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){Qi.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Rm(),{heartbeatsToSend:n,unsentEntries:s}=NT(this._heartbeatsCache.heartbeats),r=S0(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return Qi.warn(t),""}}}function Rm(){return new Date().toISOString().substring(0,10)}function NT(i,e=IT){const t=[];let n=i.slice();for(const s of i){const r=t.find(o=>o.agent===s.agent);if(r){if(r.dates.push(s.date),Pm(t)>e){r.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Pm(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class UT{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return TE()?AE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await PT(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Cm(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Cm(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Pm(i){return S0(JSON.stringify({version:2,heartbeats:i})).length}function OT(i){if(i.length===0)return-1;let e=0,t=i[0].date;for(let n=1;n<i.length;n++)i[n].date<t&&(t=i[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kT(i){lo(new ao("platform-logger",e=>new YE(e),"PRIVATE")),lo(new ao("heartbeat",e=>new DT(e),"PRIVATE")),xs(Vu,Em,i),xs(Vu,Em,"esm2017"),xs("fire-js","")}kT("");var FT="firebase",BT="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xs(FT,BT,"app");function I0(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function L0(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const zT=L0,D0=new wa("auth","Firebase",L0());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yl=new Ud("@firebase/auth");function VT(i,...e){Yl.logLevel<=bt.WARN&&Yl.warn(`Auth (${Sc}): ${i}`,...e)}function kl(i,...e){Yl.logLevel<=bt.ERROR&&Yl.error(`Auth (${Sc}): ${i}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Im(i,...e){throw Fd(i,...e)}function N0(i,...e){return Fd(i,...e)}function U0(i,e,t){const n=Object.assign(Object.assign({},zT()),{[e]:t});return new wa("auth","Firebase",n).create(e,{appName:i.name})}function Fl(i){return U0(i,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Fd(i,...e){if(typeof i!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=i.name),i._errorFactory.create(t,...n)}return D0.create(i,...e)}function _t(i,e,...t){if(!i)throw Fd(e,...t)}function Zo(i){const e="INTERNAL ASSERTION FAILED: "+i;throw kl(e),new Error(e)}function Kl(i,e){i||Zo(e)}function HT(){return Lm()==="http:"||Lm()==="https:"}function Lm(){var i;return typeof self<"u"&&((i=self.location)===null||i===void 0?void 0:i.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GT(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(HT()||bE()||"connection"in navigator)?navigator.onLine:!0}function WT(){if(typeof navigator>"u")return null;const i=navigator;return i.languages&&i.languages[0]||i.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa{constructor(e,t){this.shortDelay=e,this.longDelay=t,Kl(t>e,"Short delay should be less than long delay!"),this.isMobile=wE()||EE()}get(){return GT()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $T(i,e){Kl(i.emulator,"Emulator should always be set here");const{url:t}=i.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O0{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Zo("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Zo("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Zo("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XT={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jT=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],qT=new Sa(3e4,6e4);function k0(i,e){return i.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:i.tenantId}):e}async function bc(i,e,t,n,s={}){return F0(i,s,async()=>{let r={},o={};n&&(e==="GET"?o=n:r={body:JSON.stringify(n)});const a=T0(Object.assign({key:i.config.apiKey},o)).slice(1),l=await i._getAdditionalHeaders();l["Content-Type"]="application/json",i.languageCode&&(l["X-Firebase-Locale"]=i.languageCode);const h=Object.assign({method:e,headers:l},r);return SE()||(h.referrerPolicy="no-referrer"),i.emulatorConfig&&E0(i.emulatorConfig.host)&&(h.credentials="include"),O0.fetch()(await B0(i,i.config.apiHost,t,a),h)})}async function F0(i,e,t){i._canInitEmulator=!1;const n=Object.assign(Object.assign({},XT),e);try{const s=new YT(i),r=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Sl(i,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,h]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Sl(i,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Sl(i,"email-already-in-use",o);if(l==="USER_DISABLED")throw Sl(i,"user-disabled",o);const d=n[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw U0(i,d,h);Im(i,d)}}catch(s){if(s instanceof Ts)throw s;Im(i,"network-request-failed",{message:String(s)})}}async function B0(i,e,t,n){const s=`${e}${t}?${n}`,r=i,o=r.config.emulator?$T(i.config,s):`${i.config.apiScheme}://${s}`;return jT.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class YT{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(N0(this.auth,"network-request-failed")),qT.get())})}}function Sl(i,e,t){const n={appName:i.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const s=N0(i,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function KT(i,e){return bc(i,"POST","/v1/accounts:delete",e)}async function Jl(i,e){return bc(i,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qo(i){if(i)try{const e=new Date(Number(i));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function JT(i,e=!1){const t=wc(i),n=await t.getIdToken(e),s=z0(n);_t(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const r=typeof s.firebase=="object"?s.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:s,token:n,authTime:Qo(Dh(s.auth_time)),issuedAtTime:Qo(Dh(s.iat)),expirationTime:Qo(Dh(s.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Dh(i){return Number(i)*1e3}function z0(i){const[e,t,n]=i.split(".");if(e===void 0||t===void 0||n===void 0)return kl("JWT malformed, contained fewer than 3 sections"),null;try{const s=b0(t);return s?JSON.parse(s):(kl("Failed to decode base64 JWT payload"),null)}catch(s){return kl("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Dm(i){const e=z0(i);return _t(e,"internal-error"),_t(typeof e.exp<"u","internal-error"),_t(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hu(i,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof Ts&&ZT(n)&&i.auth.currentUser===i&&await i.auth.signOut(),n}}function ZT({code:i}){return i==="auth/user-disabled"||i==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QT{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gu{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Qo(this.lastLoginAt),this.creationTime=Qo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zl(i){var e;const t=i.auth,n=await i.getIdToken(),s=await Hu(i,Jl(t,{idToken:n}));_t(s==null?void 0:s.users.length,t,"internal-error");const r=s.users[0];i._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?V0(r.providerUserInfo):[],a=tA(i.providerData,o),l=i.isAnonymous,h=!(i.email&&r.passwordHash)&&!(a!=null&&a.length),d=l?h:!1,c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new Gu(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(i,c)}async function eA(i){const e=wc(i);await Zl(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function tA(i,e){return[...i.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function V0(i){return i.map(e=>{var{providerId:t}=e,n=I0(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nA(i,e){const t=await F0(i,{},async()=>{const n=T0({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:r}=i.config,o=await B0(i,s,"/v1/token",`key=${r}`),a=await i._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:n};return i.emulatorConfig&&E0(i.emulatorConfig.host)&&(l.credentials="include"),O0.fetch()(o,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function iA(i,e){return bc(i,"POST","/v2/accounts:revokeToken",k0(i,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){_t(e.idToken,"internal-error"),_t(typeof e.idToken<"u","internal-error"),_t(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Dm(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){_t(e.length!==0,"internal-error");const t=Dm(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(_t(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:s,expiresIn:r}=await nA(e,t);this.updateTokensAndExpiration(n,s,Number(r))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:s,expirationTime:r}=t,o=new $r;return n&&(_t(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),s&&(_t(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),r&&(_t(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new $r,this.toJSON())}_performRefresh(){return Zo("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function us(i,e){_t(typeof i=="string"||typeof i>"u","internal-error",{appName:e})}class gi{constructor(e){var{uid:t,auth:n,stsTokenManager:s}=e,r=I0(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new QT(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Gu(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await Hu(this,this.stsTokenManager.getToken(this.auth,e));return _t(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return JT(this,e)}reload(){return eA(this)}_assign(e){this!==e&&(_t(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new gi(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){_t(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Zl(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(zs(this.auth.app))return Promise.reject(Fl(this.auth));const e=await this.getIdToken();return await Hu(this,KT(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,s,r,o,a,l,h,d;const c=(n=t.displayName)!==null&&n!==void 0?n:void 0,f=(s=t.email)!==null&&s!==void 0?s:void 0,p=(r=t.phoneNumber)!==null&&r!==void 0?r:void 0,_=(o=t.photoURL)!==null&&o!==void 0?o:void 0,M=(a=t.tenantId)!==null&&a!==void 0?a:void 0,g=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,v=(h=t.createdAt)!==null&&h!==void 0?h:void 0,T=(d=t.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:A,emailVerified:R,isAnonymous:k,providerData:U,stsTokenManager:E}=t;_t(A&&E,e,"internal-error");const b=$r.fromJSON(this.name,E);_t(typeof A=="string",e,"internal-error"),us(c,e.name),us(f,e.name),_t(typeof R=="boolean",e,"internal-error"),_t(typeof k=="boolean",e,"internal-error"),us(p,e.name),us(_,e.name),us(M,e.name),us(g,e.name),us(v,e.name),us(T,e.name);const I=new gi({uid:A,auth:e,email:f,emailVerified:R,displayName:c,isAnonymous:k,photoURL:_,phoneNumber:p,tenantId:M,stsTokenManager:b,createdAt:v,lastLoginAt:T});return U&&Array.isArray(U)&&(I.providerData=U.map(x=>Object.assign({},x))),g&&(I._redirectEventId=g),I}static async _fromIdTokenResponse(e,t,n=!1){const s=new $r;s.updateFromServerResponse(t);const r=new gi({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Zl(r),r}static async _fromGetAccountInfoResponse(e,t,n){const s=t.users[0];_t(s.localId!==void 0,"internal-error");const r=s.providerUserInfo!==void 0?V0(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(r!=null&&r.length),a=new $r;a.updateFromIdToken(n);const l=new gi({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:r,metadata:new Gu(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,h),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nm=new Map;function Gs(i){Kl(i instanceof Function,"Expected a class definition");let e=Nm.get(i);return e?(Kl(e instanceof i,"Instance stored in cache mismatched with class"),e):(e=new i,Nm.set(i,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H0{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}H0.type="NONE";const Um=H0;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nh(i,e,t){return`firebase:${i}:${e}:${t}`}class Xr{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:s,name:r}=this.auth;this.fullUserKey=Nh(this.userKey,s.apiKey,r),this.fullPersistenceKey=Nh("persistence",s.apiKey,r),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Jl(this.auth,{idToken:e}).catch(()=>{});return t?gi._fromGetAccountInfoResponse(this.auth,t,e):null}return gi._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new Xr(Gs(Um),e,n);const s=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let r=s[0]||Gs(Um);const o=Nh(n,e.config.apiKey,e.name);let a=null;for(const h of t)try{const d=await h._get(o);if(d){let c;if(typeof d=="string"){const f=await Jl(e,{idToken:d}).catch(()=>{});if(!f)break;c=await gi._fromGetAccountInfoResponse(e,f,d)}else c=gi._fromJSON(e,d);h!==r&&(a=c),r=h;break}}catch{}const l=s.filter(h=>h._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new Xr(r,e,n):(r=l[0],a&&await r._set(o,a.toJSON()),await Promise.all(t.map(async h=>{if(h!==r)try{await h._remove(o)}catch{}})),new Xr(r,e,n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Om(i){const e=i.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(aA(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(sA(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(cA(e))return"Blackberry";if(hA(e))return"Webos";if(rA(e))return"Safari";if((e.includes("chrome/")||oA(e))&&!e.includes("edge/"))return"Chrome";if(lA(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=i.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function sA(i=Mi()){return/firefox\//i.test(i)}function rA(i=Mi()){const e=i.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function oA(i=Mi()){return/crios\//i.test(i)}function aA(i=Mi()){return/iemobile/i.test(i)}function lA(i=Mi()){return/android/i.test(i)}function cA(i=Mi()){return/blackberry/i.test(i)}function hA(i=Mi()){return/webos/i.test(i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function G0(i,e=[]){let t;switch(i){case"Browser":t=Om(Mi());break;case"Worker":t=`${Om(Mi())}-${i}`;break;default:t=i}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Sc}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uA{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});n.onAbort=t,this.queue.push(n);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dA(i,e={}){return bc(i,"GET","/v2/passwordPolicy",k0(i,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fA=6;class pA{constructor(e){var t,n,s,r;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:fA,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(n=e.allowedNonAlphanumericCharacters)===null||n===void 0?void 0:n.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,n,s,r,o,a;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(n=l.meetsMaxPasswordLength)!==null&&n!==void 0?n:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(r=l.containsUppercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(a=l.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),l}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mA{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new km(this),this.idTokenSubscription=new km(this),this.beforeStateQueue=new uA(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=D0,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Gs(t)),this._initializationPromise=this.queue(async()=>{var n,s,r;if(!this._deleted&&(this.persistenceManager=await Xr.create(this,e),(n=this._resolvePersistenceManagerAvailable)===null||n===void 0||n.call(this),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Jl(this,{idToken:e}),n=await gi._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(zs(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let s=n,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,a=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(s=l.user,r=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return _t(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Zl(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=WT()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(zs(this.app))return Promise.reject(Fl(this));const t=e?wc(e):null;return t&&_t(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&_t(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return zs(this.app)?Promise.reject(Fl(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return zs(this.app)?Promise.reject(Fl(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Gs(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await dA(this),t=new pA(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new wa("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await iA(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Gs(e)||this._popupRedirectResolver;_t(t,this,"argument-error"),this.redirectPersistenceManager=await Xr.create(this,[Gs(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const n=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};const r=typeof t=="function"?t:t.next.bind(t);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(_t(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,n,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return _t(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=G0(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const n=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;if(zs(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&VT(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function gA(i){return wc(i)}class km{constructor(e){this.auth=e,this.observer=null,this.addObserver=IE(t=>this.observer=t)}get next(){return _t(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function _A(i,e){const t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(Gs);e!=null&&e.errorMap&&i._updateErrorMap(e.errorMap),i._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}new Sa(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Sa(2e3,1e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Sa(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Sa(5e3,15e3);var Fm="@firebase/auth",Bm="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vA{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){_t(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yA(i){switch(i){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function xA(i){lo(new ao("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=n.options;_t(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});const l={apiKey:o,authDomain:a,clientPlatform:i,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:G0(i)},h=new mA(n,s,r,l);return _A(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),lo(new ao("auth-internal",e=>{const t=gA(e.getProvider("auth").getImmediate());return(n=>new vA(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),xs(Fm,Bm,yA(i)),xs(Fm,Bm,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MA=300;ME("authIdTokenMaxAge");xA("Browser");var zm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Bd;(function(){var i;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,b){function I(){}I.prototype=b.prototype,E.D=b.prototype,E.prototype=new I,E.prototype.constructor=E,E.C=function(x,w,P){for(var C=Array(arguments.length-2),$=2;$<arguments.length;$++)C[$-2]=arguments[$];return b.prototype[w].apply(x,C)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(E,b,I){I||(I=0);var x=Array(16);if(typeof b=="string")for(var w=0;16>w;++w)x[w]=b.charCodeAt(I++)|b.charCodeAt(I++)<<8|b.charCodeAt(I++)<<16|b.charCodeAt(I++)<<24;else for(w=0;16>w;++w)x[w]=b[I++]|b[I++]<<8|b[I++]<<16|b[I++]<<24;b=E.g[0],I=E.g[1],w=E.g[2];var P=E.g[3],C=b+(P^I&(w^P))+x[0]+3614090360&4294967295;b=I+(C<<7&4294967295|C>>>25),C=P+(w^b&(I^w))+x[1]+3905402710&4294967295,P=b+(C<<12&4294967295|C>>>20),C=w+(I^P&(b^I))+x[2]+606105819&4294967295,w=P+(C<<17&4294967295|C>>>15),C=I+(b^w&(P^b))+x[3]+3250441966&4294967295,I=w+(C<<22&4294967295|C>>>10),C=b+(P^I&(w^P))+x[4]+4118548399&4294967295,b=I+(C<<7&4294967295|C>>>25),C=P+(w^b&(I^w))+x[5]+1200080426&4294967295,P=b+(C<<12&4294967295|C>>>20),C=w+(I^P&(b^I))+x[6]+2821735955&4294967295,w=P+(C<<17&4294967295|C>>>15),C=I+(b^w&(P^b))+x[7]+4249261313&4294967295,I=w+(C<<22&4294967295|C>>>10),C=b+(P^I&(w^P))+x[8]+1770035416&4294967295,b=I+(C<<7&4294967295|C>>>25),C=P+(w^b&(I^w))+x[9]+2336552879&4294967295,P=b+(C<<12&4294967295|C>>>20),C=w+(I^P&(b^I))+x[10]+4294925233&4294967295,w=P+(C<<17&4294967295|C>>>15),C=I+(b^w&(P^b))+x[11]+2304563134&4294967295,I=w+(C<<22&4294967295|C>>>10),C=b+(P^I&(w^P))+x[12]+1804603682&4294967295,b=I+(C<<7&4294967295|C>>>25),C=P+(w^b&(I^w))+x[13]+4254626195&4294967295,P=b+(C<<12&4294967295|C>>>20),C=w+(I^P&(b^I))+x[14]+2792965006&4294967295,w=P+(C<<17&4294967295|C>>>15),C=I+(b^w&(P^b))+x[15]+1236535329&4294967295,I=w+(C<<22&4294967295|C>>>10),C=b+(w^P&(I^w))+x[1]+4129170786&4294967295,b=I+(C<<5&4294967295|C>>>27),C=P+(I^w&(b^I))+x[6]+3225465664&4294967295,P=b+(C<<9&4294967295|C>>>23),C=w+(b^I&(P^b))+x[11]+643717713&4294967295,w=P+(C<<14&4294967295|C>>>18),C=I+(P^b&(w^P))+x[0]+3921069994&4294967295,I=w+(C<<20&4294967295|C>>>12),C=b+(w^P&(I^w))+x[5]+3593408605&4294967295,b=I+(C<<5&4294967295|C>>>27),C=P+(I^w&(b^I))+x[10]+38016083&4294967295,P=b+(C<<9&4294967295|C>>>23),C=w+(b^I&(P^b))+x[15]+3634488961&4294967295,w=P+(C<<14&4294967295|C>>>18),C=I+(P^b&(w^P))+x[4]+3889429448&4294967295,I=w+(C<<20&4294967295|C>>>12),C=b+(w^P&(I^w))+x[9]+568446438&4294967295,b=I+(C<<5&4294967295|C>>>27),C=P+(I^w&(b^I))+x[14]+3275163606&4294967295,P=b+(C<<9&4294967295|C>>>23),C=w+(b^I&(P^b))+x[3]+4107603335&4294967295,w=P+(C<<14&4294967295|C>>>18),C=I+(P^b&(w^P))+x[8]+1163531501&4294967295,I=w+(C<<20&4294967295|C>>>12),C=b+(w^P&(I^w))+x[13]+2850285829&4294967295,b=I+(C<<5&4294967295|C>>>27),C=P+(I^w&(b^I))+x[2]+4243563512&4294967295,P=b+(C<<9&4294967295|C>>>23),C=w+(b^I&(P^b))+x[7]+1735328473&4294967295,w=P+(C<<14&4294967295|C>>>18),C=I+(P^b&(w^P))+x[12]+2368359562&4294967295,I=w+(C<<20&4294967295|C>>>12),C=b+(I^w^P)+x[5]+4294588738&4294967295,b=I+(C<<4&4294967295|C>>>28),C=P+(b^I^w)+x[8]+2272392833&4294967295,P=b+(C<<11&4294967295|C>>>21),C=w+(P^b^I)+x[11]+1839030562&4294967295,w=P+(C<<16&4294967295|C>>>16),C=I+(w^P^b)+x[14]+4259657740&4294967295,I=w+(C<<23&4294967295|C>>>9),C=b+(I^w^P)+x[1]+2763975236&4294967295,b=I+(C<<4&4294967295|C>>>28),C=P+(b^I^w)+x[4]+1272893353&4294967295,P=b+(C<<11&4294967295|C>>>21),C=w+(P^b^I)+x[7]+4139469664&4294967295,w=P+(C<<16&4294967295|C>>>16),C=I+(w^P^b)+x[10]+3200236656&4294967295,I=w+(C<<23&4294967295|C>>>9),C=b+(I^w^P)+x[13]+681279174&4294967295,b=I+(C<<4&4294967295|C>>>28),C=P+(b^I^w)+x[0]+3936430074&4294967295,P=b+(C<<11&4294967295|C>>>21),C=w+(P^b^I)+x[3]+3572445317&4294967295,w=P+(C<<16&4294967295|C>>>16),C=I+(w^P^b)+x[6]+76029189&4294967295,I=w+(C<<23&4294967295|C>>>9),C=b+(I^w^P)+x[9]+3654602809&4294967295,b=I+(C<<4&4294967295|C>>>28),C=P+(b^I^w)+x[12]+3873151461&4294967295,P=b+(C<<11&4294967295|C>>>21),C=w+(P^b^I)+x[15]+530742520&4294967295,w=P+(C<<16&4294967295|C>>>16),C=I+(w^P^b)+x[2]+3299628645&4294967295,I=w+(C<<23&4294967295|C>>>9),C=b+(w^(I|~P))+x[0]+4096336452&4294967295,b=I+(C<<6&4294967295|C>>>26),C=P+(I^(b|~w))+x[7]+1126891415&4294967295,P=b+(C<<10&4294967295|C>>>22),C=w+(b^(P|~I))+x[14]+2878612391&4294967295,w=P+(C<<15&4294967295|C>>>17),C=I+(P^(w|~b))+x[5]+4237533241&4294967295,I=w+(C<<21&4294967295|C>>>11),C=b+(w^(I|~P))+x[12]+1700485571&4294967295,b=I+(C<<6&4294967295|C>>>26),C=P+(I^(b|~w))+x[3]+2399980690&4294967295,P=b+(C<<10&4294967295|C>>>22),C=w+(b^(P|~I))+x[10]+4293915773&4294967295,w=P+(C<<15&4294967295|C>>>17),C=I+(P^(w|~b))+x[1]+2240044497&4294967295,I=w+(C<<21&4294967295|C>>>11),C=b+(w^(I|~P))+x[8]+1873313359&4294967295,b=I+(C<<6&4294967295|C>>>26),C=P+(I^(b|~w))+x[15]+4264355552&4294967295,P=b+(C<<10&4294967295|C>>>22),C=w+(b^(P|~I))+x[6]+2734768916&4294967295,w=P+(C<<15&4294967295|C>>>17),C=I+(P^(w|~b))+x[13]+1309151649&4294967295,I=w+(C<<21&4294967295|C>>>11),C=b+(w^(I|~P))+x[4]+4149444226&4294967295,b=I+(C<<6&4294967295|C>>>26),C=P+(I^(b|~w))+x[11]+3174756917&4294967295,P=b+(C<<10&4294967295|C>>>22),C=w+(b^(P|~I))+x[2]+718787259&4294967295,w=P+(C<<15&4294967295|C>>>17),C=I+(P^(w|~b))+x[9]+3951481745&4294967295,E.g[0]=E.g[0]+b&4294967295,E.g[1]=E.g[1]+(w+(C<<21&4294967295|C>>>11))&4294967295,E.g[2]=E.g[2]+w&4294967295,E.g[3]=E.g[3]+P&4294967295}n.prototype.u=function(E,b){b===void 0&&(b=E.length);for(var I=b-this.blockSize,x=this.B,w=this.h,P=0;P<b;){if(w==0)for(;P<=I;)s(this,E,P),P+=this.blockSize;if(typeof E=="string"){for(;P<b;)if(x[w++]=E.charCodeAt(P++),w==this.blockSize){s(this,x),w=0;break}}else for(;P<b;)if(x[w++]=E[P++],w==this.blockSize){s(this,x),w=0;break}}this.h=w,this.o+=b},n.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var b=1;b<E.length-8;++b)E[b]=0;var I=8*this.o;for(b=E.length-8;b<E.length;++b)E[b]=I&255,I/=256;for(this.u(E),E=Array(16),b=I=0;4>b;++b)for(var x=0;32>x;x+=8)E[I++]=this.g[b]>>>x&255;return E};function r(E,b){var I=a;return Object.prototype.hasOwnProperty.call(I,E)?I[E]:I[E]=b(E)}function o(E,b){this.h=b;for(var I=[],x=!0,w=E.length-1;0<=w;w--){var P=E[w]|0;x&&P==b||(I[w]=P,x=!1)}this.g=I}var a={};function l(E){return-128<=E&&128>E?r(E,function(b){return new o([b|0],0>b?-1:0)}):new o([E|0],0>E?-1:0)}function h(E){if(isNaN(E)||!isFinite(E))return c;if(0>E)return g(h(-E));for(var b=[],I=1,x=0;E>=I;x++)b[x]=E/I|0,I*=4294967296;return new o(b,0)}function d(E,b){if(E.length==0)throw Error("number format error: empty string");if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(E.charAt(0)=="-")return g(d(E.substring(1),b));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=h(Math.pow(b,8)),x=c,w=0;w<E.length;w+=8){var P=Math.min(8,E.length-w),C=parseInt(E.substring(w,w+P),b);8>P?(P=h(Math.pow(b,P)),x=x.j(P).add(h(C))):(x=x.j(I),x=x.add(h(C)))}return x}var c=l(0),f=l(1),p=l(16777216);i=o.prototype,i.m=function(){if(M(this))return-g(this).m();for(var E=0,b=1,I=0;I<this.g.length;I++){var x=this.i(I);E+=(0<=x?x:4294967296+x)*b,b*=4294967296}return E},i.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(_(this))return"0";if(M(this))return"-"+g(this).toString(E);for(var b=h(Math.pow(E,6)),I=this,x="";;){var w=R(I,b).g;I=v(I,w.j(b));var P=((0<I.g.length?I.g[0]:I.h)>>>0).toString(E);if(I=w,_(I))return P+x;for(;6>P.length;)P="0"+P;x=P+x}},i.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function _(E){if(E.h!=0)return!1;for(var b=0;b<E.g.length;b++)if(E.g[b]!=0)return!1;return!0}function M(E){return E.h==-1}i.l=function(E){return E=v(this,E),M(E)?-1:_(E)?0:1};function g(E){for(var b=E.g.length,I=[],x=0;x<b;x++)I[x]=~E.g[x];return new o(I,~E.h).add(f)}i.abs=function(){return M(this)?g(this):this},i.add=function(E){for(var b=Math.max(this.g.length,E.g.length),I=[],x=0,w=0;w<=b;w++){var P=x+(this.i(w)&65535)+(E.i(w)&65535),C=(P>>>16)+(this.i(w)>>>16)+(E.i(w)>>>16);x=C>>>16,P&=65535,C&=65535,I[w]=C<<16|P}return new o(I,I[I.length-1]&-2147483648?-1:0)};function v(E,b){return E.add(g(b))}i.j=function(E){if(_(this)||_(E))return c;if(M(this))return M(E)?g(this).j(g(E)):g(g(this).j(E));if(M(E))return g(this.j(g(E)));if(0>this.l(p)&&0>E.l(p))return h(this.m()*E.m());for(var b=this.g.length+E.g.length,I=[],x=0;x<2*b;x++)I[x]=0;for(x=0;x<this.g.length;x++)for(var w=0;w<E.g.length;w++){var P=this.i(x)>>>16,C=this.i(x)&65535,$=E.i(w)>>>16,J=E.i(w)&65535;I[2*x+2*w]+=C*J,T(I,2*x+2*w),I[2*x+2*w+1]+=P*J,T(I,2*x+2*w+1),I[2*x+2*w+1]+=C*$,T(I,2*x+2*w+1),I[2*x+2*w+2]+=P*$,T(I,2*x+2*w+2)}for(x=0;x<b;x++)I[x]=I[2*x+1]<<16|I[2*x];for(x=b;x<2*b;x++)I[x]=0;return new o(I,0)};function T(E,b){for(;(E[b]&65535)!=E[b];)E[b+1]+=E[b]>>>16,E[b]&=65535,b++}function A(E,b){this.g=E,this.h=b}function R(E,b){if(_(b))throw Error("division by zero");if(_(E))return new A(c,c);if(M(E))return b=R(g(E),b),new A(g(b.g),g(b.h));if(M(b))return b=R(E,g(b)),new A(g(b.g),b.h);if(30<E.g.length){if(M(E)||M(b))throw Error("slowDivide_ only works with positive integers.");for(var I=f,x=b;0>=x.l(E);)I=k(I),x=k(x);var w=U(I,1),P=U(x,1);for(x=U(x,2),I=U(I,2);!_(x);){var C=P.add(x);0>=C.l(E)&&(w=w.add(I),P=C),x=U(x,1),I=U(I,1)}return b=v(E,w.j(b)),new A(w,b)}for(w=c;0<=E.l(b);){for(I=Math.max(1,Math.floor(E.m()/b.m())),x=Math.ceil(Math.log(I)/Math.LN2),x=48>=x?1:Math.pow(2,x-48),P=h(I),C=P.j(b);M(C)||0<C.l(E);)I-=x,P=h(I),C=P.j(b);_(P)&&(P=f),w=w.add(P),E=v(E,C)}return new A(w,E)}i.A=function(E){return R(this,E).h},i.and=function(E){for(var b=Math.max(this.g.length,E.g.length),I=[],x=0;x<b;x++)I[x]=this.i(x)&E.i(x);return new o(I,this.h&E.h)},i.or=function(E){for(var b=Math.max(this.g.length,E.g.length),I=[],x=0;x<b;x++)I[x]=this.i(x)|E.i(x);return new o(I,this.h|E.h)},i.xor=function(E){for(var b=Math.max(this.g.length,E.g.length),I=[],x=0;x<b;x++)I[x]=this.i(x)^E.i(x);return new o(I,this.h^E.h)};function k(E){for(var b=E.g.length+1,I=[],x=0;x<b;x++)I[x]=E.i(x)<<1|E.i(x-1)>>>31;return new o(I,E.h)}function U(E,b){var I=b>>5;b%=32;for(var x=E.g.length-I,w=[],P=0;P<x;P++)w[P]=0<b?E.i(P+I)>>>b|E.i(P+I+1)<<32-b:E.i(P+I);return new o(w,E.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=d,Bd=o}).apply(typeof zm<"u"?zm:typeof self<"u"?self:typeof window<"u"?window:{});var bl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};(function(){var i,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(u,y,S){return u==Array.prototype||u==Object.prototype||(u[y]=S.value),u};function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof bl=="object"&&bl];for(var y=0;y<u.length;++y){var S=u[y];if(S&&S.Math==Math)return S}throw Error("Cannot find global object")}var n=t(this);function s(u,y){if(y)e:{var S=n;u=u.split(".");for(var N=0;N<u.length-1;N++){var W=u[N];if(!(W in S))break e;S=S[W]}u=u[u.length-1],N=S[u],y=y(N),y!=N&&y!=null&&e(S,u,{configurable:!0,writable:!0,value:y})}}function r(u,y){u instanceof String&&(u+="");var S=0,N=!1,W={next:function(){if(!N&&S<u.length){var K=S++;return{value:y(K,u[K]),done:!1}}return N=!0,{done:!0,value:void 0}}};return W[Symbol.iterator]=function(){return W},W}s("Array.prototype.values",function(u){return u||function(){return r(this,function(y,S){return S})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},a=this||self;function l(u){var y=typeof u;return y=y!="object"?y:u?Array.isArray(u)?"array":y:"null",y=="array"||y=="object"&&typeof u.length=="number"}function h(u){var y=typeof u;return y=="object"&&u!=null||y=="function"}function d(u,y,S){return u.call.apply(u.bind,arguments)}function c(u,y,S){if(!u)throw Error();if(2<arguments.length){var N=Array.prototype.slice.call(arguments,2);return function(){var W=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(W,N),u.apply(y,W)}}return function(){return u.apply(y,arguments)}}function f(u,y,S){return f=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?d:c,f.apply(null,arguments)}function p(u,y){var S=Array.prototype.slice.call(arguments,1);return function(){var N=S.slice();return N.push.apply(N,arguments),u.apply(this,N)}}function _(u,y){function S(){}S.prototype=y.prototype,u.aa=y.prototype,u.prototype=new S,u.prototype.constructor=u,u.Qb=function(N,W,K){for(var fe=Array(arguments.length-2),Pt=2;Pt<arguments.length;Pt++)fe[Pt-2]=arguments[Pt];return y.prototype[W].apply(N,fe)}}function M(u){const y=u.length;if(0<y){const S=Array(y);for(let N=0;N<y;N++)S[N]=u[N];return S}return[]}function g(u,y){for(let S=1;S<arguments.length;S++){const N=arguments[S];if(l(N)){const W=u.length||0,K=N.length||0;u.length=W+K;for(let fe=0;fe<K;fe++)u[W+fe]=N[fe]}else u.push(N)}}class v{constructor(y,S){this.i=y,this.j=S,this.h=0,this.g=null}get(){let y;return 0<this.h?(this.h--,y=this.g,this.g=y.next,y.next=null):y=this.i(),y}}function T(u){return/^[\s\xa0]*$/.test(u)}function A(){var u=a.navigator;return u&&(u=u.userAgent)?u:""}function R(u){return R[" "](u),u}R[" "]=function(){};var k=A().indexOf("Gecko")!=-1&&!(A().toLowerCase().indexOf("webkit")!=-1&&A().indexOf("Edge")==-1)&&!(A().indexOf("Trident")!=-1||A().indexOf("MSIE")!=-1)&&A().indexOf("Edge")==-1;function U(u,y,S){for(const N in u)y.call(S,u[N],N,u)}function E(u,y){for(const S in u)y.call(void 0,u[S],S,u)}function b(u){const y={};for(const S in u)y[S]=u[S];return y}const I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function x(u,y){let S,N;for(let W=1;W<arguments.length;W++){N=arguments[W];for(S in N)u[S]=N[S];for(let K=0;K<I.length;K++)S=I[K],Object.prototype.hasOwnProperty.call(N,S)&&(u[S]=N[S])}}function w(u){var y=1;u=u.split(":");const S=[];for(;0<y&&u.length;)S.push(u.shift()),y--;return u.length&&S.push(u.join(":")),S}function P(u){a.setTimeout(()=>{throw u},0)}function C(){var u=Se;let y=null;return u.g&&(y=u.g,u.g=u.g.next,u.g||(u.h=null),y.next=null),y}class ${constructor(){this.h=this.g=null}add(y,S){const N=J.get();N.set(y,S),this.h?this.h.next=N:this.g=N,this.h=N}}var J=new v(()=>new Y,u=>u.reset());class Y{constructor(){this.next=this.g=this.h=null}set(y,S){this.h=y,this.g=S,this.next=null}reset(){this.next=this.g=this.h=null}}let re,Z=!1,Se=new $,be=()=>{const u=a.Promise.resolve(void 0);re=()=>{u.then(Le)}};var Le=()=>{for(var u;u=C();){try{u.h.call(u.g)}catch(S){P(S)}var y=J;y.j(u),100>y.h&&(y.h++,u.next=y.g,y.g=u)}Z=!1};function Ke(){this.s=this.s,this.C=this.C}Ke.prototype.s=!1,Ke.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ke.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function We(u,y){this.type=u,this.g=this.target=y,this.defaultPrevented=!1}We.prototype.h=function(){this.defaultPrevented=!0};var te=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,y=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const S=()=>{};a.addEventListener("test",S,y),a.removeEventListener("test",S,y)}catch{}return u})();function le(u,y){if(We.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u){var S=this.type=u.type,N=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;if(this.target=u.target||u.srcElement,this.g=y,y=u.relatedTarget){if(k){e:{try{R(y.nodeName);var W=!0;break e}catch{}W=!1}W||(y=null)}}else S=="mouseover"?y=u.fromElement:S=="mouseout"&&(y=u.toElement);this.relatedTarget=y,N?(this.clientX=N.clientX!==void 0?N.clientX:N.pageX,this.clientY=N.clientY!==void 0?N.clientY:N.pageY,this.screenX=N.screenX||0,this.screenY=N.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=typeof u.pointerType=="string"?u.pointerType:Re[u.pointerType]||"",this.state=u.state,this.i=u,u.defaultPrevented&&le.aa.h.call(this)}}_(le,We);var Re={2:"touch",3:"pen",4:"mouse"};le.prototype.h=function(){le.aa.h.call(this);var u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Me="closure_listenable_"+(1e6*Math.random()|0),Xe=0;function ze(u,y,S,N,W){this.listener=u,this.proxy=null,this.src=y,this.type=S,this.capture=!!N,this.ha=W,this.key=++Xe,this.da=this.fa=!1}function et(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function ht(u){this.src=u,this.g={},this.h=0}ht.prototype.add=function(u,y,S,N,W){var K=u.toString();u=this.g[K],u||(u=this.g[K]=[],this.h++);var fe=z(u,y,N,W);return-1<fe?(y=u[fe],S||(y.fa=!1)):(y=new ze(y,this.src,K,!!N,W),y.fa=S,u.push(y)),y};function it(u,y){var S=y.type;if(S in u.g){var N=u.g[S],W=Array.prototype.indexOf.call(N,y,void 0),K;(K=0<=W)&&Array.prototype.splice.call(N,W,1),K&&(et(y),u.g[S].length==0&&(delete u.g[S],u.h--))}}function z(u,y,S,N){for(var W=0;W<u.length;++W){var K=u[W];if(!K.da&&K.listener==y&&K.capture==!!S&&K.ha==N)return W}return-1}var ln="closure_lm_"+(1e6*Math.random()|0),tt={};function ot(u,y,S,N,W){if(Array.isArray(y)){for(var K=0;K<y.length;K++)ot(u,y[K],S,N,W);return null}return S=ie(S),u&&u[Me]?u.K(y,S,h(N)?!!N.capture:!1,W):He(u,y,S,!1,N,W)}function He(u,y,S,N,W,K){if(!y)throw Error("Invalid event type");var fe=h(W)?!!W.capture:!!W,Pt=ne(u);if(Pt||(u[ln]=Pt=new ht(u)),S=Pt.add(y,S,N,fe,K),S.proxy)return S;if(N=Ct(),S.proxy=N,N.src=u,N.listener=S,u.addEventListener)te||(W=fe),W===void 0&&(W=!1),u.addEventListener(y.toString(),N,W);else if(u.attachEvent)u.attachEvent(L(y.toString()),N);else if(u.addListener&&u.removeListener)u.addListener(N);else throw Error("addEventListener and attachEvent are unavailable.");return S}function Ct(){function u(S){return y.call(u.src,u.listener,S)}const y=X;return u}function Ge(u,y,S,N,W){if(Array.isArray(y))for(var K=0;K<y.length;K++)Ge(u,y[K],S,N,W);else N=h(N)?!!N.capture:!!N,S=ie(S),u&&u[Me]?(u=u.i,y=String(y).toString(),y in u.g&&(K=u.g[y],S=z(K,S,N,W),-1<S&&(et(K[S]),Array.prototype.splice.call(K,S,1),K.length==0&&(delete u.g[y],u.h--)))):u&&(u=ne(u))&&(y=u.g[y.toString()],u=-1,y&&(u=z(y,S,N,W)),(S=-1<u?y[u]:null)&&O(S))}function O(u){if(typeof u!="number"&&u&&!u.da){var y=u.src;if(y&&y[Me])it(y.i,u);else{var S=u.type,N=u.proxy;y.removeEventListener?y.removeEventListener(S,N,u.capture):y.detachEvent?y.detachEvent(L(S),N):y.addListener&&y.removeListener&&y.removeListener(N),(S=ne(y))?(it(S,u),S.h==0&&(S.src=null,y[ln]=null)):et(u)}}}function L(u){return u in tt?tt[u]:tt[u]="on"+u}function X(u,y){if(u.da)u=!0;else{y=new le(y,this);var S=u.listener,N=u.ha||u.src;u.fa&&O(u),u=S.call(N,y)}return u}function ne(u){return u=u[ln],u instanceof ht?u:null}var ae="__closure_events_fn_"+(1e9*Math.random()>>>0);function ie(u){return typeof u=="function"?u:(u[ae]||(u[ae]=function(y){return u.handleEvent(y)}),u[ae])}function ge(){Ke.call(this),this.i=new ht(this),this.M=this,this.F=null}_(ge,Ke),ge.prototype[Me]=!0,ge.prototype.removeEventListener=function(u,y,S,N){Ge(this,u,y,S,N)};function ce(u,y){var S,N=u.F;if(N)for(S=[];N;N=N.F)S.push(N);if(u=u.M,N=y.type||y,typeof y=="string")y=new We(y,u);else if(y instanceof We)y.target=y.target||u;else{var W=y;y=new We(N,u),x(y,W)}if(W=!0,S)for(var K=S.length-1;0<=K;K--){var fe=y.g=S[K];W=we(fe,N,!0,y)&&W}if(fe=y.g=u,W=we(fe,N,!0,y)&&W,W=we(fe,N,!1,y)&&W,S)for(K=0;K<S.length;K++)fe=y.g=S[K],W=we(fe,N,!1,y)&&W}ge.prototype.N=function(){if(ge.aa.N.call(this),this.i){var u=this.i,y;for(y in u.g){for(var S=u.g[y],N=0;N<S.length;N++)et(S[N]);delete u.g[y],u.h--}}this.F=null},ge.prototype.K=function(u,y,S,N){return this.i.add(String(u),y,!1,S,N)},ge.prototype.L=function(u,y,S,N){return this.i.add(String(u),y,!0,S,N)};function we(u,y,S,N){if(y=u.i.g[String(y)],!y)return!0;y=y.concat();for(var W=!0,K=0;K<y.length;++K){var fe=y[K];if(fe&&!fe.da&&fe.capture==S){var Pt=fe.listener,cn=fe.ha||fe.src;fe.fa&&it(u.i,fe),W=Pt.call(cn,N)!==!1&&W}}return W&&!N.defaultPrevented}function at(u,y,S){if(typeof u=="function")S&&(u=f(u,S));else if(u&&typeof u.handleEvent=="function")u=f(u.handleEvent,u);else throw Error("Invalid listener argument");return 2147483647<Number(y)?-1:a.setTimeout(u,y||0)}function he(u){u.g=at(()=>{u.g=null,u.i&&(u.i=!1,he(u))},u.l);const y=u.h;u.h=null,u.m.apply(null,y)}class Ae extends Ke{constructor(y,S){super(),this.m=y,this.l=S,this.h=null,this.i=!1,this.g=null}j(y){this.h=arguments,this.g?this.i=!0:he(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ke(u){Ke.call(this),this.h=u,this.g={}}_(ke,Ke);var Ve=[];function Ee(u){U(u.g,function(y,S){this.g.hasOwnProperty(S)&&O(y)},u),u.g={}}ke.prototype.N=function(){ke.aa.N.call(this),Ee(this)},ke.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var nt=a.JSON.stringify,je=a.JSON.parse,Et=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function V(){}V.prototype.h=null;function xe(u){return u.h||(u.h=u.i())}function ee(){}var se={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function _e(){We.call(this,"d")}_(_e,We);function ve(){We.call(this,"c")}_(ve,We);var Je={},zt=null;function sn(){return zt=zt||new ge}Je.La="serverreachability";function lt(u){We.call(this,Je.La,u)}_(lt,We);function Wt(u){const y=sn();ce(y,new lt(y))}Je.STAT_EVENT="statevent";function Fn(u,y){We.call(this,Je.STAT_EVENT,u),this.stat=y}_(Fn,We);function rn(u){const y=sn();ce(y,new Fn(y,u))}Je.Ma="timingevent";function yo(u,y){We.call(this,Je.Ma,u),this.size=y}_(yo,We);function Dn(u,y){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},y)}function Ci(){this.g=!0}Ci.prototype.xa=function(){this.g=!1};function Da(u,y,S,N,W,K){u.info(function(){if(u.g)if(K)for(var fe="",Pt=K.split("&"),cn=0;cn<Pt.length;cn++){var pt=Pt[cn].split("=");if(1<pt.length){var pn=pt[0];pt=pt[1];var mn=pn.split("_");fe=2<=mn.length&&mn[1]=="type"?fe+(pn+"="+pt+"&"):fe+(pn+"=redacted&")}}else fe=null;else fe=K;return"XMLHTTP REQ ("+N+") [attempt "+W+"]: "+y+`
`+S+`
`+fe})}function Na(u,y,S,N,W,K,fe){u.info(function(){return"XMLHTTP RESP ("+N+") [ attempt "+W+"]: "+y+`
`+S+`
`+K+" "+fe})}function jn(u,y,S,N){u.info(function(){return"XMLHTTP TEXT ("+y+"): "+ar(u,S)+(N?" "+N:"")})}function Ua(u,y){u.info(function(){return"TIMEOUT: "+y})}Ci.prototype.info=function(){};function ar(u,y){if(!u.g)return y;if(!y)return null;try{var S=JSON.parse(y);if(S){for(u=0;u<S.length;u++)if(Array.isArray(S[u])){var N=S[u];if(!(2>N.length)){var W=N[1];if(Array.isArray(W)&&!(1>W.length)){var K=W[0];if(K!="noop"&&K!="stop"&&K!="close")for(var fe=1;fe<W.length;fe++)W[fe]=""}}}}return nt(S)}catch{return y}}var lr={NO_ERROR:0,TIMEOUT:8},Oa={},xo;function cr(){}_(cr,V),cr.prototype.g=function(){return new XMLHttpRequest},cr.prototype.i=function(){return{}},xo=new cr;function hi(u,y,S,N){this.j=u,this.i=y,this.l=S,this.R=N||1,this.U=new ke(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new D}function D(){this.i=null,this.g="",this.h=!1}var H={},j={};function q(u,y,S){u.L=1,u.v=ka(Vt(y)),u.m=S,u.P=!0,G(u,null)}function G(u,y){u.F=Date.now(),Te(u),u.A=Vt(u.v);var S=u.A,N=u.R;Array.isArray(N)||(N=[String(N)]),Sf(S.i,"t",N),u.C=0,S=u.j.J,u.h=new D,u.g=Vf(u.j,S?y:null,!u.m),0<u.O&&(u.M=new Ae(f(u.Y,u,u.g),u.O)),y=u.U,S=u.g,N=u.ca;var W="readystatechange";Array.isArray(W)||(W&&(Ve[0]=W.toString()),W=Ve);for(var K=0;K<W.length;K++){var fe=ot(S,W[K],N||y.handleEvent,!1,y.h||y);if(!fe)break;y.g[fe.key]=fe}y=u.H?b(u.H):{},u.m?(u.u||(u.u="POST"),y["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.A,u.u,u.m,y)):(u.u="GET",u.g.ea(u.A,u.u,null,y)),Wt(),Da(u.i,u.u,u.A,u.l,u.R,u.m)}hi.prototype.ca=function(u){u=u.target;const y=this.M;y&&Ri(u)==3?y.j():this.Y(u)},hi.prototype.Y=function(u){try{if(u==this.g)e:{const mn=Ri(this.g);var y=this.g.Ba();const pr=this.g.Z();if(!(3>mn)&&(mn!=3||this.g&&(this.h.h||this.g.oa()||Pf(this.g)))){this.J||mn!=4||y==7||(y==8||0>=pr?Wt(3):Wt(2)),Fe(this);var S=this.g.Z();this.X=S;t:if(ue(this)){var N=Pf(this.g);u="";var W=N.length,K=Ri(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Ce(this),Oe(this);var fe="";break t}this.h.i=new a.TextDecoder}for(y=0;y<W;y++)this.h.h=!0,u+=this.h.i.decode(N[y],{stream:!(K&&y==W-1)});N.length=0,this.h.g+=u,this.C=0,fe=this.h.g}else fe=this.g.oa();if(this.o=S==200,Na(this.i,this.u,this.A,this.l,this.R,mn,S),this.o){if(this.T&&!this.K){t:{if(this.g){var Pt,cn=this.g;if((Pt=cn.g?cn.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(Pt)){var pt=Pt;break t}}pt=null}if(S=pt)jn(this.i,this.l,S,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ut(this,S);else{this.o=!1,this.s=3,rn(12),Ce(this),Oe(this);break e}}if(this.P){S=!0;let Yn;for(;!this.J&&this.C<fe.length;)if(Yn=ye(this,fe),Yn==j){mn==4&&(this.s=4,rn(14),S=!1),jn(this.i,this.l,null,"[Incomplete Response]");break}else if(Yn==H){this.s=4,rn(15),jn(this.i,this.l,fe,"[Invalid Chunk]"),S=!1;break}else jn(this.i,this.l,Yn,null),ut(this,Yn);if(ue(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),mn!=4||fe.length!=0||this.h.h||(this.s=1,rn(16),S=!1),this.o=this.o&&S,!S)jn(this.i,this.l,fe,"[Invalid Chunked Response]"),Ce(this),Oe(this);else if(0<fe.length&&!this.W){this.W=!0;var pn=this.j;pn.g==this&&pn.ba&&!pn.M&&(pn.j.info("Great, no buffering proxy detected. Bytes received: "+fe.length),Fc(pn),pn.M=!0,rn(11))}}else jn(this.i,this.l,fe,null),ut(this,fe);mn==4&&Ce(this),this.o&&!this.J&&(mn==4?kf(this.j,this):(this.o=!1,Te(this)))}else Q_(this.g),S==400&&0<fe.indexOf("Unknown SID")?(this.s=3,rn(12)):(this.s=0,rn(13)),Ce(this),Oe(this)}}}catch{}finally{}};function ue(u){return u.g?u.u=="GET"&&u.L!=2&&u.j.Ca:!1}function ye(u,y){var S=u.C,N=y.indexOf(`
`,S);return N==-1?j:(S=Number(y.substring(S,N)),isNaN(S)?H:(N+=1,N+S>y.length?j:(y=y.slice(N,N+S),u.C=N+S,y)))}hi.prototype.cancel=function(){this.J=!0,Ce(this)};function Te(u){u.S=Date.now()+u.I,Pe(u,u.I)}function Pe(u,y){if(u.B!=null)throw Error("WatchDog timer not null");u.B=Dn(f(u.ba,u),y)}function Fe(u){u.B&&(a.clearTimeout(u.B),u.B=null)}hi.prototype.ba=function(){this.B=null;const u=Date.now();0<=u-this.S?(Ua(this.i,this.A),this.L!=2&&(Wt(),rn(17)),Ce(this),this.s=2,Oe(this)):Pe(this,this.S-u)};function Oe(u){u.j.G==0||u.J||kf(u.j,u)}function Ce(u){Fe(u);var y=u.M;y&&typeof y.ma=="function"&&y.ma(),u.M=null,Ee(u.U),u.g&&(y=u.g,u.g=null,y.abort(),y.ma())}function ut(u,y){try{var S=u.j;if(S.G!=0&&(S.g==u||Ne(S.h,u))){if(!u.K&&Ne(S.h,u)&&S.G==3){try{var N=S.Da.g.parse(y)}catch{N=null}if(Array.isArray(N)&&N.length==3){var W=N;if(W[0]==0){e:if(!S.u){if(S.g)if(S.g.F+3e3<u.F)Ga(S),Va(S);else break e;kc(S),rn(18)}}else S.za=W[1],0<S.za-S.T&&37500>W[2]&&S.F&&S.v==0&&!S.C&&(S.C=Dn(f(S.Za,S),6e3));if(1>=dt(S.h)&&S.ca){try{S.ca()}catch{}S.ca=void 0}}else Cs(S,11)}else if((u.K||S.g==u)&&Ga(S),!T(y))for(W=S.Da.g.parse(y),y=0;y<W.length;y++){let pt=W[y];if(S.T=pt[0],pt=pt[1],S.G==2)if(pt[0]=="c"){S.K=pt[1],S.ia=pt[2];const pn=pt[3];pn!=null&&(S.la=pn,S.j.info("VER="+S.la));const mn=pt[4];mn!=null&&(S.Aa=mn,S.j.info("SVER="+S.Aa));const pr=pt[5];pr!=null&&typeof pr=="number"&&0<pr&&(N=1.5*pr,S.L=N,S.j.info("backChannelRequestTimeoutMs_="+N)),N=S;const Yn=u.g;if(Yn){const Wa=Yn.g?Yn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Wa){var K=N.h;K.g||Wa.indexOf("spdy")==-1&&Wa.indexOf("quic")==-1&&Wa.indexOf("h2")==-1||(K.j=K.l,K.g=new Set,K.h&&(Ht(K,K.h),K.h=null))}if(N.D){const Bc=Yn.g?Yn.g.getResponseHeader("X-HTTP-Session-Id"):null;Bc&&(N.ya=Bc,Dt(N.I,N.D,Bc))}}S.G=3,S.l&&S.l.ua(),S.ba&&(S.R=Date.now()-u.F,S.j.info("Handshake RTT: "+S.R+"ms")),N=S;var fe=u;if(N.qa=zf(N,N.J?N.ia:null,N.W),fe.K){ft(N.h,fe);var Pt=fe,cn=N.L;cn&&(Pt.I=cn),Pt.B&&(Fe(Pt),Te(Pt)),N.g=fe}else Uf(N);0<S.i.length&&Ha(S)}else pt[0]!="stop"&&pt[0]!="close"||Cs(S,7);else S.G==3&&(pt[0]=="stop"||pt[0]=="close"?pt[0]=="stop"?Cs(S,7):Oc(S):pt[0]!="noop"&&S.l&&S.l.ta(pt),S.v=0)}}Wt(4)}catch{}}var Rt=class{constructor(u,y){this.g=u,this.map=y}};function Lt(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=0<u.length&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function fn(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function dt(u){return u.h?1:u.g?u.g.size:0}function Ne(u,y){return u.h?u.h==y:u.g?u.g.has(y):!1}function Ht(u,y){u.g?u.g.add(y):u.h=y}function ft(u,y){u.h&&u.h==y?u.h=null:u.g&&u.g.has(y)&&u.g.delete(y)}Lt.prototype.cancel=function(){if(this.i=Cn(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function Cn(u){if(u.h!=null)return u.i.concat(u.h.D);if(u.g!=null&&u.g.size!==0){let y=u.i;for(const S of u.g.values())y=y.concat(S.D);return y}return M(u.i)}function es(u){if(u.V&&typeof u.V=="function")return u.V();if(typeof Map<"u"&&u instanceof Map||typeof Set<"u"&&u instanceof Set)return Array.from(u.values());if(typeof u=="string")return u.split("");if(l(u)){for(var y=[],S=u.length,N=0;N<S;N++)y.push(u[N]);return y}y=[],S=0;for(N in u)y[S++]=u[N];return y}function Mn(u){if(u.na&&typeof u.na=="function")return u.na();if(!u.V||typeof u.V!="function"){if(typeof Map<"u"&&u instanceof Map)return Array.from(u.keys());if(!(typeof Set<"u"&&u instanceof Set)){if(l(u)||typeof u=="string"){var y=[];u=u.length;for(var S=0;S<u;S++)y.push(S);return y}y=[],S=0;for(const N in u)y[S++]=N;return y}}}function hr(u,y){if(u.forEach&&typeof u.forEach=="function")u.forEach(y,void 0);else if(l(u)||typeof u=="string")Array.prototype.forEach.call(u,y,void 0);else for(var S=Mn(u),N=es(u),W=N.length,K=0;K<W;K++)y.call(void 0,N[K],S&&S[K],u)}var kt=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ui(u,y){if(u){u=u.split("&");for(var S=0;S<u.length;S++){var N=u[S].indexOf("="),W=null;if(0<=N){var K=u[S].substring(0,N);W=u[S].substring(N+1)}else K=u[S];y(K,W?decodeURIComponent(W.replace(/\+/g," ")):"")}}}function qn(u){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,u instanceof qn){this.h=u.h,ts(this,u.j),this.o=u.o,this.g=u.g,ur(this,u.s),this.l=u.l;var y=u.i,S=new bo;S.i=y.i,y.g&&(S.g=new Map(y.g),S.h=y.h),Mo(this,S),this.m=u.m}else u&&(y=String(u).match(kt))?(this.h=!1,ts(this,y[1]||"",!0),this.o=wo(y[2]||""),this.g=wo(y[3]||"",!0),ur(this,y[4]),this.l=wo(y[5]||"",!0),Mo(this,y[6]||"",!0),this.m=wo(y[7]||"")):(this.h=!1,this.i=new bo(null,this.h))}qn.prototype.toString=function(){var u=[],y=this.j;y&&u.push(So(y,xf,!0),":");var S=this.g;return(S||y=="file")&&(u.push("//"),(y=this.o)&&u.push(So(y,xf,!0),"@"),u.push(encodeURIComponent(String(S)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),S=this.s,S!=null&&u.push(":",String(S))),(S=this.l)&&(this.g&&S.charAt(0)!="/"&&u.push("/"),u.push(So(S,S.charAt(0)=="/"?G_:H_,!0))),(S=this.i.toString())&&u.push("?",S),(S=this.m)&&u.push("#",So(S,$_)),u.join("")};function Vt(u){return new qn(u)}function ts(u,y,S){u.j=S?wo(y,!0):y,u.j&&(u.j=u.j.replace(/:$/,""))}function ur(u,y){if(y){if(y=Number(y),isNaN(y)||0>y)throw Error("Bad port number "+y);u.s=y}else u.s=null}function Mo(u,y,S){y instanceof bo?(u.i=y,X_(u.i,u.h)):(S||(y=So(y,W_)),u.i=new bo(y,u.h))}function Dt(u,y,S){u.i.set(y,S)}function ka(u){return Dt(u,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),u}function wo(u,y){return u?y?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function So(u,y,S){return typeof u=="string"?(u=encodeURI(u).replace(y,V_),S&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function V_(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var xf=/[#\/\?@]/g,H_=/[#\?:]/g,G_=/[#\?]/g,W_=/[#\?@]/g,$_=/#/g;function bo(u,y){this.h=this.g=null,this.i=u||null,this.j=!!y}function ns(u){u.g||(u.g=new Map,u.h=0,u.i&&ui(u.i,function(y,S){u.add(decodeURIComponent(y.replace(/\+/g," ")),S)}))}i=bo.prototype,i.add=function(u,y){ns(this),this.i=null,u=dr(this,u);var S=this.g.get(u);return S||this.g.set(u,S=[]),S.push(y),this.h+=1,this};function Mf(u,y){ns(u),y=dr(u,y),u.g.has(y)&&(u.i=null,u.h-=u.g.get(y).length,u.g.delete(y))}function wf(u,y){return ns(u),y=dr(u,y),u.g.has(y)}i.forEach=function(u,y){ns(this),this.g.forEach(function(S,N){S.forEach(function(W){u.call(y,W,N,this)},this)},this)},i.na=function(){ns(this);const u=Array.from(this.g.values()),y=Array.from(this.g.keys()),S=[];for(let N=0;N<y.length;N++){const W=u[N];for(let K=0;K<W.length;K++)S.push(y[N])}return S},i.V=function(u){ns(this);let y=[];if(typeof u=="string")wf(this,u)&&(y=y.concat(this.g.get(dr(this,u))));else{u=Array.from(this.g.values());for(let S=0;S<u.length;S++)y=y.concat(u[S])}return y},i.set=function(u,y){return ns(this),this.i=null,u=dr(this,u),wf(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[y]),this.h+=1,this},i.get=function(u,y){return u?(u=this.V(u),0<u.length?String(u[0]):y):y};function Sf(u,y,S){Mf(u,y),0<S.length&&(u.i=null,u.g.set(dr(u,y),M(S)),u.h+=S.length)}i.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],y=Array.from(this.g.keys());for(var S=0;S<y.length;S++){var N=y[S];const K=encodeURIComponent(String(N)),fe=this.V(N);for(N=0;N<fe.length;N++){var W=K;fe[N]!==""&&(W+="="+encodeURIComponent(String(fe[N]))),u.push(W)}}return this.i=u.join("&")};function dr(u,y){return y=String(y),u.j&&(y=y.toLowerCase()),y}function X_(u,y){y&&!u.j&&(ns(u),u.i=null,u.g.forEach(function(S,N){var W=N.toLowerCase();N!=W&&(Mf(this,N),Sf(this,W,S))},u)),u.j=y}function j_(u,y){const S=new Ci;if(a.Image){const N=new Image;N.onload=p(is,S,"TestLoadImage: loaded",!0,y,N),N.onerror=p(is,S,"TestLoadImage: error",!1,y,N),N.onabort=p(is,S,"TestLoadImage: abort",!1,y,N),N.ontimeout=p(is,S,"TestLoadImage: timeout",!1,y,N),a.setTimeout(function(){N.ontimeout&&N.ontimeout()},1e4),N.src=u}else y(!1)}function q_(u,y){const S=new Ci,N=new AbortController,W=setTimeout(()=>{N.abort(),is(S,"TestPingServer: timeout",!1,y)},1e4);fetch(u,{signal:N.signal}).then(K=>{clearTimeout(W),K.ok?is(S,"TestPingServer: ok",!0,y):is(S,"TestPingServer: server error",!1,y)}).catch(()=>{clearTimeout(W),is(S,"TestPingServer: error",!1,y)})}function is(u,y,S,N,W){try{W&&(W.onload=null,W.onerror=null,W.onabort=null,W.ontimeout=null),N(S)}catch{}}function Y_(){this.g=new Et}function K_(u,y,S){const N=S||"";try{hr(u,function(W,K){let fe=W;h(W)&&(fe=nt(W)),y.push(N+K+"="+encodeURIComponent(fe))})}catch(W){throw y.push(N+"type="+encodeURIComponent("_badmap")),W}}function Fa(u){this.l=u.Ub||null,this.j=u.eb||!1}_(Fa,V),Fa.prototype.g=function(){return new Ba(this.l,this.j)},Fa.prototype.i=(function(u){return function(){return u}})({});function Ba(u,y){ge.call(this),this.D=u,this.o=y,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}_(Ba,ge),i=Ba.prototype,i.open=function(u,y){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=u,this.A=y,this.readyState=1,To(this)},i.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const y={headers:this.u,method:this.B,credentials:this.m,cache:void 0};u&&(y.body=u),(this.D||a).fetch(new Request(this.A,y)).then(this.Sa.bind(this),this.ga.bind(this))},i.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Eo(this)),this.readyState=0},i.Sa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,To(this)),this.g&&(this.readyState=3,To(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;bf(this)}else u.text().then(this.Ra.bind(this),this.ga.bind(this))};function bf(u){u.j.read().then(u.Pa.bind(u)).catch(u.ga.bind(u))}i.Pa=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var y=u.value?u.value:new Uint8Array(0);(y=this.v.decode(y,{stream:!u.done}))&&(this.response=this.responseText+=y)}u.done?Eo(this):To(this),this.readyState==3&&bf(this)}},i.Ra=function(u){this.g&&(this.response=this.responseText=u,Eo(this))},i.Qa=function(u){this.g&&(this.response=u,Eo(this))},i.ga=function(){this.g&&Eo(this)};function Eo(u){u.readyState=4,u.l=null,u.j=null,u.v=null,To(u)}i.setRequestHeader=function(u,y){this.u.append(u,y)},i.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},i.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],y=this.h.entries();for(var S=y.next();!S.done;)S=S.value,u.push(S[0]+": "+S[1]),S=y.next();return u.join(`\r
`)};function To(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Ba.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function Ef(u){let y="";return U(u,function(S,N){y+=N,y+=":",y+=S,y+=`\r
`}),y}function Uc(u,y,S){e:{for(N in S){var N=!1;break e}N=!0}N||(S=Ef(S),typeof u=="string"?S!=null&&encodeURIComponent(String(S)):Dt(u,y,S))}function Gt(u){ge.call(this),this.headers=new Map,this.o=u||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}_(Gt,ge);var J_=/^https?$/i,Z_=["POST","PUT"];i=Gt.prototype,i.Ha=function(u){this.J=u},i.ea=function(u,y,S,N){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);y=y?y.toUpperCase():"GET",this.D=u,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():xo.g(),this.v=this.o?xe(this.o):xe(xo),this.g.onreadystatechange=f(this.Ea,this);try{this.B=!0,this.g.open(y,String(u),!0),this.B=!1}catch(K){Tf(this,K);return}if(u=S||"",S=new Map(this.headers),N)if(Object.getPrototypeOf(N)===Object.prototype)for(var W in N)S.set(W,N[W]);else if(typeof N.keys=="function"&&typeof N.get=="function")for(const K of N.keys())S.set(K,N.get(K));else throw Error("Unknown input type for opt_headers: "+String(N));N=Array.from(S.keys()).find(K=>K.toLowerCase()=="content-type"),W=a.FormData&&u instanceof a.FormData,!(0<=Array.prototype.indexOf.call(Z_,y,void 0))||N||W||S.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[K,fe]of S)this.g.setRequestHeader(K,fe);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Rf(this),this.u=!0,this.g.send(u),this.u=!1}catch(K){Tf(this,K)}};function Tf(u,y){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=y,u.m=5,Af(u),za(u)}function Af(u){u.A||(u.A=!0,ce(u,"complete"),ce(u,"error"))}i.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=u||7,ce(this,"complete"),ce(this,"abort"),za(this))},i.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),za(this,!0)),Gt.aa.N.call(this)},i.Ea=function(){this.s||(this.B||this.u||this.j?Cf(this):this.bb())},i.bb=function(){Cf(this)};function Cf(u){if(u.h&&typeof o<"u"&&(!u.v[1]||Ri(u)!=4||u.Z()!=2)){if(u.u&&Ri(u)==4)at(u.Ea,0,u);else if(ce(u,"readystatechange"),Ri(u)==4){u.h=!1;try{const fe=u.Z();e:switch(fe){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var y=!0;break e;default:y=!1}var S;if(!(S=y)){var N;if(N=fe===0){var W=String(u.D).match(kt)[1]||null;!W&&a.self&&a.self.location&&(W=a.self.location.protocol.slice(0,-1)),N=!J_.test(W?W.toLowerCase():"")}S=N}if(S)ce(u,"complete"),ce(u,"success");else{u.m=6;try{var K=2<Ri(u)?u.g.statusText:""}catch{K=""}u.l=K+" ["+u.Z()+"]",Af(u)}}finally{za(u)}}}}function za(u,y){if(u.g){Rf(u);const S=u.g,N=u.v[0]?()=>{}:null;u.g=null,u.v=null,y||ce(u,"ready");try{S.onreadystatechange=N}catch{}}}function Rf(u){u.I&&(a.clearTimeout(u.I),u.I=null)}i.isActive=function(){return!!this.g};function Ri(u){return u.g?u.g.readyState:0}i.Z=function(){try{return 2<Ri(this)?this.g.status:-1}catch{return-1}},i.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},i.Oa=function(u){if(this.g){var y=this.g.responseText;return u&&y.indexOf(u)==0&&(y=y.substring(u.length)),je(y)}};function Pf(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.H){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Q_(u){const y={};u=(u.g&&2<=Ri(u)&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let N=0;N<u.length;N++){if(T(u[N]))continue;var S=w(u[N]);const W=S[0];if(S=S[1],typeof S!="string")continue;S=S.trim();const K=y[W]||[];y[W]=K,K.push(S)}E(y,function(N){return N.join(", ")})}i.Ba=function(){return this.m},i.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ao(u,y,S){return S&&S.internalChannelParams&&S.internalChannelParams[u]||y}function If(u){this.Aa=0,this.i=[],this.j=new Ci,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ao("failFast",!1,u),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ao("baseRetryDelayMs",5e3,u),this.cb=Ao("retryDelaySeedMs",1e4,u),this.Wa=Ao("forwardChannelMaxRetries",2,u),this.wa=Ao("forwardChannelRequestTimeoutMs",2e4,u),this.pa=u&&u.xmlHttpFactory||void 0,this.Xa=u&&u.Tb||void 0,this.Ca=u&&u.useFetchStreams||!1,this.L=void 0,this.J=u&&u.supportsCrossDomainXhr||!1,this.K="",this.h=new Lt(u&&u.concurrentRequestLimit),this.Da=new Y_,this.P=u&&u.fastHandshake||!1,this.O=u&&u.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=u&&u.Rb||!1,u&&u.xa&&this.j.xa(),u&&u.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&u&&u.detectBufferingProxy||!1,this.ja=void 0,u&&u.longPollingTimeout&&0<u.longPollingTimeout&&(this.ja=u.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}i=If.prototype,i.la=8,i.G=1,i.connect=function(u,y,S,N){rn(0),this.W=u,this.H=y||{},S&&N!==void 0&&(this.H.OSID=S,this.H.OAID=N),this.F=this.X,this.I=zf(this,null,this.W),Ha(this)};function Oc(u){if(Lf(u),u.G==3){var y=u.U++,S=Vt(u.I);if(Dt(S,"SID",u.K),Dt(S,"RID",y),Dt(S,"TYPE","terminate"),Co(u,S),y=new hi(u,u.j,y),y.L=2,y.v=ka(Vt(S)),S=!1,a.navigator&&a.navigator.sendBeacon)try{S=a.navigator.sendBeacon(y.v.toString(),"")}catch{}!S&&a.Image&&(new Image().src=y.v,S=!0),S||(y.g=Vf(y.j,null),y.g.ea(y.v)),y.F=Date.now(),Te(y)}Bf(u)}function Va(u){u.g&&(Fc(u),u.g.cancel(),u.g=null)}function Lf(u){Va(u),u.u&&(a.clearTimeout(u.u),u.u=null),Ga(u),u.h.cancel(),u.s&&(typeof u.s=="number"&&a.clearTimeout(u.s),u.s=null)}function Ha(u){if(!fn(u.h)&&!u.s){u.s=!0;var y=u.Ga;re||be(),Z||(re(),Z=!0),Se.add(y,u),u.B=0}}function ev(u,y){return dt(u.h)>=u.h.j-(u.s?1:0)?!1:u.s?(u.i=y.D.concat(u.i),!0):u.G==1||u.G==2||u.B>=(u.Va?0:u.Wa)?!1:(u.s=Dn(f(u.Ga,u,y),Ff(u,u.B)),u.B++,!0)}i.Ga=function(u){if(this.s)if(this.s=null,this.G==1){if(!u){this.U=Math.floor(1e5*Math.random()),u=this.U++;const W=new hi(this,this.j,u);let K=this.o;if(this.S&&(K?(K=b(K),x(K,this.S)):K=this.S),this.m!==null||this.O||(W.H=K,K=null),this.P)e:{for(var y=0,S=0;S<this.i.length;S++){t:{var N=this.i[S];if("__data__"in N.map&&(N=N.map.__data__,typeof N=="string")){N=N.length;break t}N=void 0}if(N===void 0)break;if(y+=N,4096<y){y=S;break e}if(y===4096||S===this.i.length-1){y=S+1;break e}}y=1e3}else y=1e3;y=Nf(this,W,y),S=Vt(this.I),Dt(S,"RID",u),Dt(S,"CVER",22),this.D&&Dt(S,"X-HTTP-Session-Id",this.D),Co(this,S),K&&(this.O?y="headers="+encodeURIComponent(String(Ef(K)))+"&"+y:this.m&&Uc(S,this.m,K)),Ht(this.h,W),this.Ua&&Dt(S,"TYPE","init"),this.P?(Dt(S,"$req",y),Dt(S,"SID","null"),W.T=!0,q(W,S,null)):q(W,S,y),this.G=2}}else this.G==3&&(u?Df(this,u):this.i.length==0||fn(this.h)||Df(this))};function Df(u,y){var S;y?S=y.l:S=u.U++;const N=Vt(u.I);Dt(N,"SID",u.K),Dt(N,"RID",S),Dt(N,"AID",u.T),Co(u,N),u.m&&u.o&&Uc(N,u.m,u.o),S=new hi(u,u.j,S,u.B+1),u.m===null&&(S.H=u.o),y&&(u.i=y.D.concat(u.i)),y=Nf(u,S,1e3),S.I=Math.round(.5*u.wa)+Math.round(.5*u.wa*Math.random()),Ht(u.h,S),q(S,N,y)}function Co(u,y){u.H&&U(u.H,function(S,N){Dt(y,N,S)}),u.l&&hr({},function(S,N){Dt(y,N,S)})}function Nf(u,y,S){S=Math.min(u.i.length,S);var N=u.l?f(u.l.Na,u.l,u):null;e:{var W=u.i;let K=-1;for(;;){const fe=["count="+S];K==-1?0<S?(K=W[0].g,fe.push("ofs="+K)):K=0:fe.push("ofs="+K);let Pt=!0;for(let cn=0;cn<S;cn++){let pt=W[cn].g;const pn=W[cn].map;if(pt-=K,0>pt)K=Math.max(0,W[cn].g-100),Pt=!1;else try{K_(pn,fe,"req"+pt+"_")}catch{N&&N(pn)}}if(Pt){N=fe.join("&");break e}}}return u=u.i.splice(0,S),y.D=u,N}function Uf(u){if(!u.g&&!u.u){u.Y=1;var y=u.Fa;re||be(),Z||(re(),Z=!0),Se.add(y,u),u.v=0}}function kc(u){return u.g||u.u||3<=u.v?!1:(u.Y++,u.u=Dn(f(u.Fa,u),Ff(u,u.v)),u.v++,!0)}i.Fa=function(){if(this.u=null,Of(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var u=2*this.R;this.j.info("BP detection timer enabled: "+u),this.A=Dn(f(this.ab,this),u)}},i.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,rn(10),Va(this),Of(this))};function Fc(u){u.A!=null&&(a.clearTimeout(u.A),u.A=null)}function Of(u){u.g=new hi(u,u.j,"rpc",u.Y),u.m===null&&(u.g.H=u.o),u.g.O=0;var y=Vt(u.qa);Dt(y,"RID","rpc"),Dt(y,"SID",u.K),Dt(y,"AID",u.T),Dt(y,"CI",u.F?"0":"1"),!u.F&&u.ja&&Dt(y,"TO",u.ja),Dt(y,"TYPE","xmlhttp"),Co(u,y),u.m&&u.o&&Uc(y,u.m,u.o),u.L&&(u.g.I=u.L);var S=u.g;u=u.ia,S.L=1,S.v=ka(Vt(y)),S.m=null,S.P=!0,G(S,u)}i.Za=function(){this.C!=null&&(this.C=null,Va(this),kc(this),rn(19))};function Ga(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function kf(u,y){var S=null;if(u.g==y){Ga(u),Fc(u),u.g=null;var N=2}else if(Ne(u.h,y))S=y.D,ft(u.h,y),N=1;else return;if(u.G!=0){if(y.o)if(N==1){S=y.m?y.m.length:0,y=Date.now()-y.F;var W=u.B;N=sn(),ce(N,new yo(N,S)),Ha(u)}else Uf(u);else if(W=y.s,W==3||W==0&&0<y.X||!(N==1&&ev(u,y)||N==2&&kc(u)))switch(S&&0<S.length&&(y=u.h,y.i=y.i.concat(S)),W){case 1:Cs(u,5);break;case 4:Cs(u,10);break;case 3:Cs(u,6);break;default:Cs(u,2)}}}function Ff(u,y){let S=u.Ta+Math.floor(Math.random()*u.cb);return u.isActive()||(S*=2),S*y}function Cs(u,y){if(u.j.info("Error code "+y),y==2){var S=f(u.fb,u),N=u.Xa;const W=!N;N=new qn(N||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||ts(N,"https"),ka(N),W?j_(N.toString(),S):q_(N.toString(),S)}else rn(2);u.G=0,u.l&&u.l.sa(y),Bf(u),Lf(u)}i.fb=function(u){u?(this.j.info("Successfully pinged google.com"),rn(2)):(this.j.info("Failed to ping google.com"),rn(1))};function Bf(u){if(u.G=0,u.ka=[],u.l){const y=Cn(u.h);(y.length!=0||u.i.length!=0)&&(g(u.ka,y),g(u.ka,u.i),u.h.i.length=0,M(u.i),u.i.length=0),u.l.ra()}}function zf(u,y,S){var N=S instanceof qn?Vt(S):new qn(S);if(N.g!="")y&&(N.g=y+"."+N.g),ur(N,N.s);else{var W=a.location;N=W.protocol,y=y?y+"."+W.hostname:W.hostname,W=+W.port;var K=new qn(null);N&&ts(K,N),y&&(K.g=y),W&&ur(K,W),S&&(K.l=S),N=K}return S=u.D,y=u.ya,S&&y&&Dt(N,S,y),Dt(N,"VER",u.la),Co(u,N),N}function Vf(u,y,S){if(y&&!u.J)throw Error("Can't create secondary domain capable XhrIo object.");return y=u.Ca&&!u.pa?new Gt(new Fa({eb:S})):new Gt(u.pa),y.Ha(u.J),y}i.isActive=function(){return!!this.l&&this.l.isActive(this)};function Hf(){}i=Hf.prototype,i.ua=function(){},i.ta=function(){},i.sa=function(){},i.ra=function(){},i.isActive=function(){return!0},i.Na=function(){};function Bn(u,y){ge.call(this),this.g=new If(y),this.l=u,this.h=y&&y.messageUrlParams||null,u=y&&y.messageHeaders||null,y&&y.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=y&&y.initMessageHeaders||null,y&&y.messageContentType&&(u?u["X-WebChannel-Content-Type"]=y.messageContentType:u={"X-WebChannel-Content-Type":y.messageContentType}),y&&y.va&&(u?u["X-WebChannel-Client-Profile"]=y.va:u={"X-WebChannel-Client-Profile":y.va}),this.g.S=u,(u=y&&y.Sb)&&!T(u)&&(this.g.m=u),this.v=y&&y.supportsCrossDomainXhr||!1,this.u=y&&y.sendRawJson||!1,(y=y&&y.httpSessionIdParam)&&!T(y)&&(this.g.D=y,u=this.h,u!==null&&y in u&&(u=this.h,y in u&&delete u[y])),this.j=new fr(this)}_(Bn,ge),Bn.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Bn.prototype.close=function(){Oc(this.g)},Bn.prototype.o=function(u){var y=this.g;if(typeof u=="string"){var S={};S.__data__=u,u=S}else this.u&&(S={},S.__data__=nt(u),u=S);y.i.push(new Rt(y.Ya++,u)),y.G==3&&Ha(y)},Bn.prototype.N=function(){this.g.l=null,delete this.j,Oc(this.g),delete this.g,Bn.aa.N.call(this)};function Gf(u){_e.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var y=u.__sm__;if(y){e:{for(const S in y){u=S;break e}u=void 0}(this.i=u)&&(u=this.i,y=y!==null&&u in y?y[u]:void 0),this.data=y}else this.data=u}_(Gf,_e);function Wf(){ve.call(this),this.status=1}_(Wf,ve);function fr(u){this.g=u}_(fr,Hf),fr.prototype.ua=function(){ce(this.g,"a")},fr.prototype.ta=function(u){ce(this.g,new Gf(u))},fr.prototype.sa=function(u){ce(this.g,new Wf)},fr.prototype.ra=function(){ce(this.g,"b")},Bn.prototype.send=Bn.prototype.o,Bn.prototype.open=Bn.prototype.m,Bn.prototype.close=Bn.prototype.close,lr.NO_ERROR=0,lr.TIMEOUT=8,lr.HTTP_ERROR=6,Oa.COMPLETE="complete",ee.EventType=se,se.OPEN="a",se.CLOSE="b",se.ERROR="c",se.MESSAGE="d",ge.prototype.listen=ge.prototype.K,Gt.prototype.listenOnce=Gt.prototype.L,Gt.prototype.getLastError=Gt.prototype.Ka,Gt.prototype.getLastErrorCode=Gt.prototype.Ba,Gt.prototype.getStatus=Gt.prototype.Z,Gt.prototype.getResponseJson=Gt.prototype.Oa,Gt.prototype.getResponseText=Gt.prototype.oa,Gt.prototype.send=Gt.prototype.ea,Gt.prototype.setWithCredentials=Gt.prototype.Ha}).apply(typeof bl<"u"?bl:typeof self<"u"?self:typeof window<"u"?window:{});const Vm="@firebase/firestore",Hm="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}On.UNAUTHENTICATED=new On(null),On.GOOGLE_CREDENTIALS=new On("google-credentials-uid"),On.FIRST_PARTY=new On("first-party-uid"),On.MOCK_USER=new On("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ec="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ql=new Ud("@firebase/firestore");function ii(i,...e){if(Ql.logLevel<=bt.DEBUG){const t=e.map($0);Ql.debug(`Firestore (${Ec}): ${i}`,...t)}}function W0(i,...e){if(Ql.logLevel<=bt.ERROR){const t=e.map($0);Ql.error(`Firestore (${Ec}): ${i}`,...t)}}function $0(i){if(typeof i=="string")return i;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(i)}catch{return i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ec(i,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,X0(i,n,t)}function X0(i,e,t){let n=`FIRESTORE (${Ec}) INTERNAL ASSERTION FAILED: ${e} (ID: ${i.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw W0(n),new Error(n)}function ea(i,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,i||X0(e,s,n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yt={CANCELLED:"cancelled",INVALID_ARGUMENT:"invalid-argument",FAILED_PRECONDITION:"failed-precondition"};class xt extends Ts{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ta{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wA{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class SA{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(On.UNAUTHENTICATED)))}shutdown(){}}class bA{constructor(e){this.t=e,this.currentUser=On.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ea(this.o===void 0,42304);let n=this.i;const s=l=>this.i!==n?(n=this.i,t(l)):Promise.resolve();let r=new ta;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new ta,e.enqueueRetryable((()=>s(this.currentUser)))};const o=()=>{const l=r;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},a=l=>{ii("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>a(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(ii("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new ta)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((n=>this.i!==e?(ii("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(ea(typeof n.accessToken=="string",31837,{l:n}),new wA(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ea(e===null||typeof e=="string",2055,{h:e}),new On(e)}}class EA{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=On.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class TA{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new EA(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(On.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Gm{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class AA{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,zs(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ea(this.o===void 0,3512);const n=r=>{r.error!=null&&ii("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);const o=r.token!==this.m;return this.m=r.token,ii("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable((()=>n(r)))};const s=r=>{ii("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((r=>s(r))),setTimeout((()=>{if(!this.appCheck){const r=this.V.getImmediate({optional:!0});r?s(r):ii("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Gm(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ea(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Gm(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CA(i){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(i);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<i;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RA(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PA{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=CA(40);for(let r=0;r<s.length;++r)n.length<20&&s[r]<t&&(n+=e.charAt(s[r]%62))}return n}}function oi(i,e){return i<e?-1:i>e?1:0}function IA(i,e){let t=0;for(;t<i.length&&t<e.length;){const n=i.codePointAt(t),s=e.codePointAt(t);if(n!==s){if(n<128&&s<128)return oi(n,s);{const r=RA(),o=LA(r.encode(Wm(i,t)),r.encode(Wm(e,t)));return o!==0?o:oi(n,s)}}t+=n>65535?2:1}return oi(i.length,e.length)}function Wm(i,e){return i.codePointAt(e)>65535?i.substring(e,e+2):i.substring(e,e+1)}function LA(i,e){for(let t=0;t<i.length&&t<e.length;++t)if(i[t]!==e[t])return oi(i[t],e[t]);return oi(i.length,e.length)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $m="__name__";class di{constructor(e,t,n){t===void 0?t=0:t>e.length&&ec(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ec(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return di.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof di?e.forEach((n=>{t.push(n)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let s=0;s<n;s++){const r=di.compareSegments(e.get(s),t.get(s));if(r!==0)return r}return oi(e.length,t.length)}static compareSegments(e,t){const n=di.isNumericId(e),s=di.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?di.extractNumericId(e).compare(di.extractNumericId(t)):IA(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Bd.fromString(e.substring(4,e.length-2))}}class ei extends di{construct(e,t,n){return new ei(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new xt(yt.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter((s=>s.length>0)))}return new ei(t)}static emptyPath(){return new ei([])}}const DA=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Vs extends di{construct(e,t,n){return new Vs(e,t,n)}static isValidIdentifier(e){return DA.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Vs.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===$m}static keyField(){return new Vs([$m])}static fromServerFormat(e){const t=[];let n="",s=0;const r=()=>{if(n.length===0)throw new xt(yt.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new xt(yt.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new xt(yt.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=l,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(n+=a,s++):(r(),s++)}if(r(),o)throw new xt(yt.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Vs(t)}static emptyPath(){return new Vs([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ws{constructor(e){this.path=e}static fromPath(e){return new Ws(ei.fromString(e))}static fromName(e){return new Ws(ei.fromString(e).popFirst(5))}static empty(){return new Ws(ei.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ei.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ei.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Ws(new ei(e.slice()))}}function NA(i,e,t,n){if(e===!0&&n===!0)throw new xt(yt.INVALID_ARGUMENT,`${i} and ${t} cannot be used together.`)}function UA(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qt(i,e){const t={typeString:i};return e&&(t.value=e),t}function ba(i,e){if(!UA(i))throw new xt(yt.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const s=e[n].typeString,r="value"in e[n]?{value:e[n].value}:void 0;if(!(n in i)){t=`JSON missing required field: '${n}'`;break}const o=i[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(r!==void 0&&o!==r.value){t=`Expected '${n}' field to equal '${r.value}'`;break}}if(t)throw new xt(yt.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xm=-62135596800,jm=1e6;class pi{static now(){return pi.fromMillis(Date.now())}static fromDate(e){return pi.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*jm);return new pi(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new xt(yt.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new xt(yt.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Xm)throw new xt(yt.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new xt(yt.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/jm}_compareTo(e){return this.seconds===e.seconds?oi(this.nanoseconds,e.nanoseconds):oi(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:pi._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ba(e,pi._jsonSchema))return new pi(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Xm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}pi._jsonSchemaVersion="firestore/timestamp/1.0",pi._jsonSchema={type:qt("string",pi._jsonSchemaVersion),seconds:qt("number"),nanoseconds:qt("number")};function OA(i){return i.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kA extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(r){throw typeof DOMException<"u"&&r instanceof DOMException?new kA("Invalid base64 string: "+r):r}})(e);return new Qs(t)}static fromUint8Array(e){const t=(function(s){let r="";for(let o=0;o<s.length;++o)r+=String.fromCharCode(s[o]);return r})(e);return new Qs(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return oi(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Qs.EMPTY_BYTE_STRING=new Qs("");const qm="(default)";class tc{constructor(e,t){this.projectId=e,this.database=t||qm}static empty(){return new tc("","")}get isDefaultDatabase(){return this.database===qm}isEqual(e){return e instanceof tc&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FA{constructor(e,t=null,n=[],s=[],r=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=r,this.limitType=o,this.startAt=a,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function BA(i){return new FA(i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ym,ct;(ct=Ym||(Ym={}))[ct.OK=0]="OK",ct[ct.CANCELLED=1]="CANCELLED",ct[ct.UNKNOWN=2]="UNKNOWN",ct[ct.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ct[ct.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ct[ct.NOT_FOUND=5]="NOT_FOUND",ct[ct.ALREADY_EXISTS=6]="ALREADY_EXISTS",ct[ct.PERMISSION_DENIED=7]="PERMISSION_DENIED",ct[ct.UNAUTHENTICATED=16]="UNAUTHENTICATED",ct[ct.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ct[ct.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ct[ct.ABORTED=10]="ABORTED",ct[ct.OUT_OF_RANGE=11]="OUT_OF_RANGE",ct[ct.UNIMPLEMENTED=12]="UNIMPLEMENTED",ct[ct.INTERNAL=13]="INTERNAL",ct[ct.UNAVAILABLE=14]="UNAVAILABLE",ct[ct.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Bd([4294967295,4294967295],0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zA=41943040;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VA=1048576;function Uh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HA{constructor(e,t,n=1e3,s=1.5,r=6e4){this.Fi=e,this.timerId=t,this.d_=n,this.E_=s,this.A_=r,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),n=Math.max(0,Date.now()-this.m_),s=Math.max(0,t-n);s>0&&ii("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,s,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zd{constructor(e,t,n,s,r){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=r,this.deferred=new ta,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,r){const o=Date.now()+n,a=new zd(e,t,o,s,r);return a.start(n),a}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new xt(yt.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}var Km,Jm;(Jm=Km||(Km={})).Fa="default",Jm.Cache="cache";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GA(i){const e={};return i.timeoutSeconds!==void 0&&(e.timeoutSeconds=i.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WA="firestore.googleapis.com",Qm=!0;class eg{constructor(e){var t,n;if(e.host===void 0){if(e.ssl!==void 0)throw new xt(yt.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=WA,this.ssl=Qm}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Qm;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=zA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<VA)throw new xt(yt.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}NA("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=GA((n=e.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new xt(yt.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new xt(yt.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new xt(yt.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class $A{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new eg({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new xt(yt.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new xt(yt.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new eg(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new SA;switch(n.type){case"firstParty":return new TA(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new xt(yt.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const n=Zm.get(t);n&&(ii("ComponentProvider","Removing Datastore"),Zm.delete(t),n.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vd{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new Vd(this.firestore,e,this._query)}}class _i{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Hd(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new _i(this.firestore,e,this._key)}toJSON(){return{type:_i._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(ba(t,_i._jsonSchema))return new _i(e,n||null,new Ws(ei.fromString(t.referencePath)))}}_i._jsonSchemaVersion="firestore/documentReference/1.0",_i._jsonSchema={type:qt("string",_i._jsonSchemaVersion),referencePath:qt("string")};class Hd extends Vd{constructor(e,t,n){super(e,t,BA(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new _i(this.firestore,null,new Ws(e))}withConverter(e){return new Hd(this.firestore,e,this._path)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tg="AsyncQueue";class ng{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new HA(this,"async_queue_retry"),this.oc=()=>{const n=Uh();n&&ii(tg,"Visibility state changed to "+n.visibilityState),this.F_.y_()},this._c=e;const t=Uh();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Uh();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new ta;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!OA(e))throw e;ii(tg,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((n=>{throw this.tc=n,this.nc=!1,W0("INTERNAL UNHANDLED ERROR: ",ig(n)),n})).then((n=>(this.nc=!1,n))))));return this._c=t,t}enqueueAfterDelay(e,t,n){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const s=zd.createAndSchedule(this,e,t,n,(r=>this.lc(r)));return this.ec.push(s),s}ac(){this.tc&&ec(47125,{hc:ig(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,n)=>t.targetTimeMs-n.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function ig(i){let e=i.message||"";return i.stack&&(e=i.stack.includes(i.message)?i.stack:i.message+`
`+i.stack),e}class XA extends $A{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new ng,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new ng(e),this._firestoreClient=void 0,await e}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zi{constructor(e){this._byteString=e}static fromBase64String(e){try{return new zi(Qs.fromBase64String(e))}catch(t){throw new xt(yt.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new zi(Qs.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:zi._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ba(e,zi._jsonSchema))return zi.fromBase64String(e.bytes)}}zi._jsonSchemaVersion="firestore/bytes/1.0",zi._jsonSchema={type:qt("string",zi._jsonSchemaVersion),bytes:qt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j0{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new xt(yt.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Vs(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new xt(yt.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new xt(yt.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return oi(this._lat,e._lat)||oi(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:$s._jsonSchemaVersion}}static fromJSON(e){if(ba(e,$s._jsonSchema))return new $s(e.latitude,e.longitude)}}$s._jsonSchemaVersion="firestore/geoPoint/1.0",$s._jsonSchema={type:qt("string",$s._jsonSchemaVersion),latitude:qt("number"),longitude:qt("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xs{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let r=0;r<n.length;++r)if(n[r]!==s[r])return!1;return!0})(this._values,e._values)}toJSON(){return{type:Xs._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ba(e,Xs._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new Xs(e.vectorValues);throw new xt(yt.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Xs._jsonSchemaVersion="firestore/vectorValue/1.0",Xs._jsonSchema={type:qt("string",Xs._jsonSchemaVersion),vectorValues:qt("object")};const jA=new RegExp("[~\\*/\\[\\]]");function qA(i,e,t){if(e.search(jA)>=0)throw sg(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,i);try{return new j0(...e.split("."))._internalPath}catch{throw sg(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,i)}}function sg(i,e,t,n,s){let r=`Function ${e}() called with invalid data`;r+=". ";let o="";return new xt(yt.INVALID_ARGUMENT,r+i+o)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q0{constructor(e,t,n,s,r){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new _i(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new YA(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Y0("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class YA extends q0{data(){return super.data()}}function Y0(i,e){return typeof e=="string"?qA(i,e):e instanceof j0?e._internalPath:e._delegate._internalPath}class El{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class jr extends q0{constructor(e,t,n,s,r,o){super(e,t,n,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Bl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(Y0("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new xt(yt.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=jr._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}jr._jsonSchemaVersion="firestore/documentSnapshot/1.0",jr._jsonSchema={type:qt("string",jr._jsonSchemaVersion),bundleSource:qt("string","DocumentSnapshot"),bundleName:qt("string"),bundle:qt("string")};class Bl extends jr{data(e={}){return super.data(e)}}class na{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new El(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((n=>{e.call(t,new Bl(this._firestore,this._userDataWriter,n.key,n,new El(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new xt(yt.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,r){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map((a=>{const l=new Bl(s._firestore,s._userDataWriter,a.doc.key,a.doc,new El(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}}))}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((a=>r||a.type!==3)).map((a=>{const l=new Bl(s._firestore,s._userDataWriter,a.doc.key,a.doc,new El(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let h=-1,d=-1;return a.type!==0&&(h=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),d=o.indexOf(a.doc.key)),{type:KA(a.type),doc:l,oldIndex:h,newIndex:d}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new xt(yt.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=na._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=PA.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],s=[];return this.docs.forEach((r=>{r._document!==null&&(t.push(r._document),n.push(this._userDataWriter.convertObjectMap(r._document.data.value.mapValue.fields,"previous")),s.push(r.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function KA(i){switch(i){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ec(61501,{type:i})}}na._jsonSchemaVersion="firestore/querySnapshot/1.0",na._jsonSchema={type:qt("string",na._jsonSchemaVersion),bundleSource:qt("string","QuerySnapshot"),bundleName:qt("string"),bundle:qt("string")};(function(e,t=!0){(function(s){Ec=s})(Sc),lo(new ao("firestore",((n,{instanceIdentifier:s,options:r})=>{const o=n.getProvider("app").getImmediate(),a=new XA(new bA(n.getProvider("auth-internal")),new AA(o,n.getProvider("app-check-internal")),(function(h,d){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new xt(yt.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new tc(h.options.projectId,d)})(o,s),o);return r=Object.assign({useFetchStreams:t},r),a._setSettings(r),a}),"PUBLIC").setMultipleInstances(!0)),xs(Vm,Hm,e),xs(Vm,Hm,"esm2017")})();const JA="/zombie-homestead/",Gd="zh_vite_3d_v6",$i={plot:{gold:45,scrap:0,label:"Parcelle",refundGold:20,refundScrap:0},farm:{gold:110,scrap:10,label:"Enclos",refundGold:50,refundScrap:4},turret:{gold:90,scrap:15,label:"Mitrailleuse",refundGold:40,refundScrap:6},market:{gold:120,scrap:20,label:"Marché",refundGold:60,refundScrap:8},bakery:{gold:140,scrap:25,label:"Boulangerie",refundGold:70,refundScrap:10},cuisine:{gold:160,scrap:0,label:"Cuisine",refundGold:80,refundScrap:0},infirmary:{gold:170,scrap:0,label:"Infirmerie",refundGold:85,refundScrap:0},chenil:{gold:150,scrap:20,wood:15,label:"Chenil",refundGold:75,refundScrap:8,refundWood:6},watchtower:{gold:130,scrap:25,wood:30,label:"Tour de guet",refundGold:65,refundScrap:10,refundWood:12},traps:{gold:40,scrap:8,wood:6,label:"Pièges",refundGold:20,refundScrap:3,refundWood:2},spotlight:{gold:110,scrap:20,wood:5,label:"Projecteur",refundGold:55,refundScrap:8,refundWood:2},reservoir:{gold:90,scrap:10,wood:0,label:"Réservoir d'eau",refundGold:45,refundScrap:4},purificateur:{gold:120,scrap:15,wood:0,label:"Purificateur",refundGold:60,refundScrap:6},recuperateur:{gold:60,scrap:5,wood:5,label:"Récupérateur de pluie",refundGold:30,refundScrap:2,refundWood:2},solaire:{gold:100,scrap:15,wood:0,label:"Panneau solaire",refundGold:50,refundScrap:6},eolienne:{gold:140,scrap:20,wood:10,label:"Éolienne",refundGold:70,refundScrap:8,refundWood:4},batterie:{gold:80,scrap:20,wood:0,label:"Batterie",refundGold:40,refundScrap:8},road:{gold:10,scrap:0,wood:2,label:"Route",refundGold:4,refundScrap:0,refundWood:1},cabane:{gold:100,scrap:5,wood:25,label:"Cabane",icon:"🏠",refundGold:50,refundScrap:2,refundWood:10}};function ZA(i){return Math.round(10+(i.gold||0)*.22)}function Wu(i){return 12+i*i*6}const Xi={garden:"🌱 Fermier",farm:"🐄 Éleveur",guard:"⚔️ Guerrier",baker:"🍞 Boulanger",builder:"🔨 Constructeur",architect:"📐 Architecte",cook:"👨‍🍳 Cuisinier",smith:"⚒️ Forgeron",merchant:"💰 Marchand",healer:"⛑️ Soigneur",trainer:"🐕 Dresseur",lumberjack:"🪓 Bûcheron",scavenger:"🎒 Ferrailleur"},K0=Object.keys(Xi),QA={garden:"🌱",farm:"🐄",guard:"⚔️",baker:"🍞",builder:"🔨",architect:"📐",cook:"👨‍🍳",smith:"⚒️",merchant:"💰",healer:"⛑️",trainer:"🐕",lumberjack:"🪓",scavenger:"🎒"};function nc(i){return(i.level||1)*40}function xn(i,e){var t;if(!(!i||i.stage&&i.stage!=="adulte"))for((t=m.village)!=null&&t.ecole&&(e=Math.round(e*1.5)),i.xp=(i.xp||0)+e;(i.level||1)<10&&i.xp>=nc(i);)i.xp-=nc(i),i.level=(i.level||1)+1,pe("Équipe",`⭐ ${i.name} passe niveau ${i.level} en tant que ${Xi[i.role]} !`)}function bs(){const i=m.customBuildings.filter(e=>e.kind==="cabane"&&e.state!=="building").reduce((e,t)=>e+2+((t.level||1)-1),0);return 4+m.houseLv*2+i}function Xn(i){return m.customBuildings.some(e=>e.kind===i&&e.state!=="building")}function ic(){return m.survivors.length?m.survivors.reduce((i,e)=>i+(e.morale??75),0)/m.survivors.length:0}const Zt={salades:{label:"Salades",icon:"🥬",grow:30,yield:6,price:4,food:1},carottes:{label:"Carottes",icon:"🥕",grow:45,yield:5,price:5,food:1},tomates:{label:"Tomates",icon:"🍅",grow:60,yield:5,price:11,food:1},pdt:{label:"Pommes de terre",icon:"🥔",grow:75,yield:6,price:6,food:1},mais:{label:"Maïs",icon:"🌽",grow:60,yield:6,price:7,food:1},ble:{label:"Blé",icon:"🌾",grow:90,yield:8,price:5,food:0},orge:{label:"Orge",icon:"🌾",grow:75,yield:7,price:5,food:0},courges:{label:"Courges",icon:"🎃",grow:100,yield:5,price:9,food:2}},e2={oeufs:{label:"Œufs",icon:"🥚",price:6,food:1},laine:{label:"Laine",icon:"🧶",price:14,food:0},lait:{label:"Lait",icon:"🥛",price:8,food:1},viande:{label:"Viande",icon:"🍖",price:16,food:3},pain:{label:"Pain",icon:"🍞",price:9,food:2},fumier:{label:"Fumier",icon:"💩",price:3,food:0},poisson:{label:"Poisson",icon:"🐟",price:12,food:2},repas:{label:"Repas cuisiné",icon:"🍲",price:20,food:5}},yn={...Object.fromEntries(Object.entries(Zt).map(([i,e])=>[i,{label:e.label,icon:e.icon,price:e.price,food:e.food}])),...e2},$u=()=>({salades:0,carottes:4,tomates:0,pdt:0,mais:2,ble:0,orge:0,courges:0,oeufs:0,laine:0,lait:0,viande:0,pain:0,fumier:0,poisson:0,repas:0}),Xu=()=>({salades:99,carottes:2,tomates:2,pdt:2,mais:2,ble:3,orge:3,courges:1});function li(){return Object.entries(m.stock||{}).reduce((i,[e,t])=>{var n;return i+(((n=yn[e])==null?void 0:n.food)||0)*t},0)}function J0(){const i=["repas","salades","carottes","tomates","pdt","mais","oeufs","lait","courges","poisson","pain","viande"];for(const e of i)if((m.stock[e]||0)>0)return m.stock[e]--,e;return null}function js(){return m.customBuildings.some(i=>i.kind==="market")}function $o(i){var n,s,r,o;const e=((n=yn[i])==null?void 0:n.price)||0;let t=js()?e:Math.floor(e*.7);return js()&&(t=Math.floor(t*(1+.05*Math.max(0,ed("market")-1)))),(s=m.village)!=null&&s.grenier&&(t=Math.floor(t*1.1)),(r=m.village)!=null&&r.comptoir&&js()&&(t=Math.floor(t*1.15)),(o=m.survivors)!=null&&o.some(a=>a.role==="merchant"&&(!a.stage||a.stage==="adulte"))&&(t=Math.floor(t*1.25)),Math.max(1,t)}function t2(i){var n;const e=m.farm||{};let t=0;return i==="ble"?t=(e.chickens||0)*2+(Xn("bakery")?6:0):i==="mais"?t=(e.chickens||0)*2:i==="orge"?t=((e.sheep||0)+(e.cows||0)+(e.horses||0))*2:i==="carottes"||i==="pdt"?t=(e.pigs||0)*2+(Xn("cuisine")?3:0):i==="tomates"&&(t=Xn("cuisine")?3:0),(((n=yn[i])==null?void 0:n.food)||0)>0&&(t=Math.max(t,4)),Math.max(t,2)}let Oh=0;function n2(i){if(Oh+=i,Oh<15)return;Oh=0;const e=m.survivors.find(a=>a.role==="merchant"&&(!a.stage||a.stage==="adulte")&&(a.health??100)>25);if(!e)return;const t=m.survivors.length*5+12;let n=null,s=0;for(const[a,l]of Object.entries(m.stock)){if(!yn[a]||(yn[a].price||0)<=0)continue;let h=l-t2(a);(yn[a].food||0)>0&&(li()<=t?h=0:h=Math.min(h,Math.floor((li()-t)/yn[a].food))),h>s&&(s=h,n=a)}if(!n||s<=0)return;const r=Math.min(4,s),o=r*$o(n);m.stock[n]-=r,m.gold+=o,vi("sellGold",o),xn(e,2),pe("Marchand",`💰 ${e.name} a vendu ${r} × ${yn[n].icon} ${yn[n].label} (+${o}🪙) — réserves du camp préservées.`),Ie()}let kh=0;function i2(i){var h;if(kh+=i,kh<20)return;kh=0;const e=m.survivors.find(d=>d.role==="architect"&&(!d.stage||d.stage==="adulte")&&(d.health??100)>25);if(!e||m.houseUp||m.customBuildings.some(d=>d.upgrading))return;const t={gold:150,scrap:15,wood:20},n=(d,c,f)=>m.gold-d>=t.gold&&m.scrap-c>=t.scrap&&(m.wood||0)-f>=t.wood,s=d=>{const c=$i[d.kind];if(!c)return!1;const f=d.level||1,p=Math.round(c.gold*.8*f),_=Math.round(c.scrap*.8*f),M=Math.round((c.wood||0)*.8*f);return n(p,_,M)?(m.gold-=p,m.scrap-=_,m.wood-=M,d.upgrading=f+1,d.buildP=0,d.buildDur=Wu(f+1),pe("Architecte",`📐 ${e.name} lance l'amélioration : ${c.label} → niveau ${f+1} (réserves du camp préservées)`),xn(e,4),Ie(),!0):!1},r=()=>m.houseLv>=8||!n(m.houseLv*80,10,0)?!1:(m.gold-=m.houseLv*80,m.scrap-=10,m.houseUp={p:0,dur:15+(m.houseLv+1)*20},pe("Architecte",`📐 ${e.name} lance l'amélioration : Maison → niveau ${m.houseLv+1} (+2 🛏️ lits)`),xn(e,4),Ie(),!0);if(bs()-m.survivors.length<=1){const d=m.customBuildings.filter(c=>c.kind==="cabane"&&c.state==="active"&&(c.level||1)<5).sort((c,f)=>(c.level||1)-(f.level||1))[0];if(d&&s(d)||r())return}const o=((h=m.palissade)==null?void 0:h.level)||1;if(o<3){const d=A_[o];if(d&&m.gold-d.gold>=250&&m.scrap-d.scrap>=t.scrap){m.gold-=d.gold,m.scrap-=d.scrap,m.palissade||(m.palissade={level:1}),m.palissade.level=o+1,m.def=Ln(),Pa(),pe("Architecte",`📐 ${e.name} a fait passer la palissade en ${d.label} !`),xn(e,4),Ie();return}}const a=["bakery","market","cuisine","infirmary","cabane","turret","watchtower","chenil","solaire","eolienne","batterie","purificateur","reservoir","recuperateur","spotlight","farm","traps"],l=m.customBuildings.filter(d=>d.state==="active"&&(d.level||1)<5&&a.includes(d.kind)).sort((d,c)=>a.indexOf(d.kind)-a.indexOf(c.kind)||(d.level||1)-(c.level||1));for(const d of l)if(s(d))return;r()}const Z0=document.getElementById("app");Z0.style.cssText="position:fixed;inset:0;overflow:hidden;background:#0c110d;color:#f2eee4;font-family:system-ui,sans-serif;";Z0.innerHTML=`
  <div id="canvasWrap" style="position:fixed;inset:0;"></div>

  <!-- Barre supérieure façon Lovable : ressources complètes, actions, bande Grenier, onglets -->
  <div id="topBar" style="position:fixed;top:0;left:0;right:0;z-index:25;background:linear-gradient(180deg,rgba(250,245,228,.97),rgba(243,235,214,.94));border-bottom:2px solid #c9b98f;padding:7px 12px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 10px rgba(60,45,20,.18);">
    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
      <div style="font-weight:900;font-size:15px;letter-spacing:.6px;color:#d97b38;line-height:1;">
        ZOMBIE<br><span style="color:#6b5b3e;font-size:12px;">HOMESTEAD</span>
      </div>
      <div class="pill"><span class="plabel">Or</span>🪙 <span id="gold">160</span></div>
      <div class="pill"><span class="plabel">Nourriture</span>🥕 <span id="food">3</span></div>
      <div class="pill"><span class="plabel">Bois</span>🪵 <span id="wood">0</span></div>
      <div class="pill"><span class="plabel">Eau</span>💧 <span id="waterPot">0</span> <span style="color:#8a7a5c;font-weight:600;">+<span id="waterRaw">0</span> brute</span></div>
      <div class="pill"><span class="plabel">Électricité</span>⚡ <span id="energyFlow">+0 -0</span> • <span id="energy">0</span></div>
      <div class="pill"><span class="plabel">Ferraille</span>⚙️ <span id="scrap">15</span></div>
      <div class="pill"><span class="plabel">PV</span>❤️ <span id="hp">100</span>/100</div>
      <div class="pill"><span class="plabel">Défense</span>🛡️ <span id="defPow">0</span></div>
      <div class="pill"><span class="plabel">Palissade</span>🧱 <span id="def">100</span>/<span id="defMax">150</span></div>
      <div class="pill"><span class="plabel">Village</span>🏡 Niv. <span id="villageLv">1</span></div>
      <div class="pill"><span class="plabel">Habitants</span>👥 <span id="popCount">0</span>/<span id="popBeds">0</span> 🛏️</div>
    </div>
    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
      <div class="pill">💀 Jour <span id="day">1</span></div>
      <div class="pill" style="color:#a86e14;border-color:#d9a94e;background:#fdf3d3;">🕐 Prochaine attaque à <span id="nextAttackHour">19h00</span> — dans <span id="countdown">--:--:--</span></div>
      <div class="pill" style="color:#b3372c;border-color:#d98a80;background:#fbe9e4;">🧟 Vague <span id="wave">1</span> (<span id="zCount">0</span>)</div>
      <div class="pill"><span id="weatherPill">☀️ Soleil</span></div>
      <div class="pill" id="arrivalPill" style="display:none;color:#1d6b35;border-color:#7fb069;background:#e5f4dd;font-weight:800;">🚶 <span id="arrivalName"></span> veut rejoindre le village ! → onglet 👥 Habitants pour l'accepter</div>
      <div style="flex:1;"></div>
      <button id="buildToggleBtn" class="btn btn-b">🏗 Mode Création</button>
      <button id="moveToggleBtn" class="btn">✥ Déplacer</button>
      <button id="waveBtn" class="btn btn-r">🧟 Attaque test</button>
      <button id="eatBtn" class="btn btn-g">🍴 Manger (+25❤️)</button>
      <button id="repairBtn" class="btn">🔧 Réparer (-25🪙 → +50🧱)</button>
      <button id="resetBtn" class="btn">Reset</button>
      <button id="tutoBtn" class="btn">❓ Tutoriel</button>
      <button id="cloudBtn" class="btn" style="display:none;background:#4a6fa5;">☁️ Compte Google</button>
    </div>
    <div style="display:flex;align-items:center;gap:6px;background:rgba(255,253,244,.65);border:1px solid #e2d7ba;border-radius:10px;padding:3px 6px;overflow-x:auto;">
      <span style="font-weight:900;color:#a86e14;font-size:11px;white-space:nowrap;">🧺 GRENIER</span>
      <span id="stockItems" style="display:flex;gap:12px;white-space:nowrap;font-size:11.5px;font-weight:700;color:#4a3f2a;"></span>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
      <button class="tab active" data-focus="all">Tableau de bord</button>
      <button class="tab" data-focus="house">Maison</button>
      <button class="tab" data-focus="armory">Armurerie</button>
      <button class="tab" data-focus="plots">Potager</button>
      <button class="tab" data-focus="farm">Élevage</button>
      <button class="tab" data-focus="grenier">🧺 Grenier</button>
      <button class="tab" data-focus="team">👥 Habitants</button>
      <button class="tab" data-focus="village">🏡 Village</button>
      <button class="tab" data-focus="water">💧 Eau & Énergie</button>
      <button class="tab" data-focus="advisor">💡 Conseiller</button>
      <span id="saveStamp" style="margin-left:auto;font-size:10.5px;color:#7a8a5a;font-weight:700;">● Sauvegarde automatique · v01/01-17h15</span>
      <span id="cloudStamp" style="font-size:10.5px;color:#4a6fa5;font-weight:700;"></span>
    </div>
  </div>

  <!-- Minicarte -->
  <div id="minimapWrap" style="position:fixed;left:12px;bottom:12px;width:186px;z-index:23;background:rgba(250,245,228,.95);border:2px solid #c9b98f;border-radius:14px;padding:6px;box-shadow:0 3px 10px rgba(60,45,20,.2);">
    <div style="display:flex;gap:4px;margin-bottom:4px;">
      <button class="btn" id="navCamp" style="padding:3px 7px;font-size:10px;">⌂ Camp</button>
      <button class="btn" id="navRiver" style="padding:3px 7px;font-size:10px;">🌊 Rivière</button>
      <button class="btn" id="navLots" style="padding:3px 7px;font-size:10px;">🗺️ Lots</button>
    </div>
    <canvas id="minimap" width="170" height="130" style="display:block;border-radius:8px;cursor:pointer;"></canvas>
    <div style="font-size:9px;color:#6b6252;margin-top:3px;">Clique la carte pour y aller • ZQSD/flèches • Double-clic = centrer</div>
  </div>

  <!-- Palette Mode Création -->
  <div id="buildBar" style="position:fixed;top:186px;left:12px;z-index:24;display:none;gap:6px;flex-wrap:wrap;align-items:center;background:rgba(250,245,228,.96);border:2px solid #7d9bbd;border-radius:14px;padding:7px 10px;box-shadow:0 3px 10px rgba(60,45,20,.2);max-width:min(860px,92vw);">
    <button class="build-item active" data-build="plot">🌱 Parcelle (45🪙)</button>
    <button class="build-item" data-build="farm">🐄 Enclos (110🪙, 10⚙️)</button>
    <button class="build-item" data-build="turret">🔫 Mitrailleuse (90🪙, 15⚙️)</button>
    <button class="build-item" data-build="market">🏪 Marché (120🪙, 20⚙️)</button>
    <button class="build-item" data-build="bakery">🍞 Boulangerie (140🪙, 25⚙️)</button>
    <button class="build-item" data-build="cuisine">🍲 Cuisine (160🪙)</button>
    <button class="build-item" data-build="infirmary">⛑️ Infirmerie (170🪙)</button>
    <button class="build-item" data-build="chenil">🐕 Chenil (150🪙, 20⚙️, 15🪵)</button>
    <button class="build-item" data-build="watchtower">🗼 Tour de guet (130🪙, 25⚙️, 30🪵)</button>
    <button class="build-item" data-build="traps">🪤 Pièges (40🪙, 8⚙️, 6🪵)</button>
    <button class="build-item" data-build="spotlight">🔦 Projecteur (110🪙, 20⚙️, 5🪵)</button>
    <button class="build-item" data-build="reservoir">🛢️ Réservoir d'eau (90🪙, 10⚙️)</button>
    <button class="build-item" data-build="purificateur">💧 Purificateur (120🪙, 15⚙️)</button>
    <button class="build-item" data-build="recuperateur">🌧️ Récupérateur de pluie (60🪙, 5⚙️, 5🪵)</button>
    <button class="build-item" data-build="solaire">☀️ Panneau solaire (100🪙, 15⚙️)</button>
    <button class="build-item" data-build="eolienne">🌬️ Éolienne (140🪙, 20⚙️, 10🪵)</button>
    <button class="build-item" data-build="batterie">🔋 Batterie (80🪙, 20⚙️)</button>
    <button class="build-item" data-build="road">🛣️ Route (10🪙, 2🪵)</button>
    <button class="build-item" data-build="cabane">🏠 Cabane (100🪙, 5⚙️, 25🪵) • +2🛏️ lits</button>
    <button id="rotateBuildBtn" class="btn" style="padding:5px 9px;font-size:11px;">↻ Pivoter (R)</button>
    <span style="font-size:11px;color:#5a5344;">Clic sur le camp pour poser • Échap pour quitter</span>
  </div>

  <!-- Journal -->
  <div id="rightPanel" style="position:fixed;top:186px;right:12px;bottom:72px;width:230px;z-index:20;background:rgba(250,245,228,.93);border:2px solid #c9b98f;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px;backdrop-filter:blur(4px);box-shadow:0 3px 10px rgba(60,45,20,.18);">
    <div style="font-weight:800;color:#a86e14;border-bottom:1px solid #ddd2b8;padding-bottom:6px;">Journal du camp [Vigilants]</div>
    <div id="campLog" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;color:#3d3428;"></div>
  </div>

  <!-- Inspecteur : MASQUÉ par défaut (demande de Laurent : la carte vide « Homestead »
       avec ses captures d'écran « ne sert à rien »). Il n'apparaît que lorsqu'on clique
       un bâtiment, une parcelle, un habitant ou un onglet — showInspector() l'affiche. -->
  <div id="inspector" style="display:none;position:fixed;left:208px;bottom:12px;z-index:22;background:rgba(250,245,228,.96);border:2px solid #c9b98f;border-radius:14px;padding:10px 12px;min-width:270px;max-width:390px;font-size:12px;color:#3d3428;box-shadow:0 3px 10px rgba(60,45,20,.2);">
    <button id="inspClose" title="Fermer le panneau (Échap)" style="position:absolute;top:6px;right:8px;background:#e8dfc8;border:1px solid #c9b98f;border-radius:8px;width:24px;height:24px;font-weight:900;color:#8a5a12;cursor:pointer;line-height:1;">✕</button>
    <div id="inspTitle" style="font-weight:800;color:#a86e14;margin-bottom:3px;">Homestead</div>
    <div id="inspDesc" style="color:#4c4436;margin-bottom:6px;">Clique sur un bâtiment, une parcelle, un enclos, un habitant ou l'onglet Habitants.</div>
    <div id="inspActions" style="display:flex;flex-wrap:wrap;gap:6px;max-height:220px;overflow-y:auto;padding-right:2px;"></div>
  </div>

  <style>
    #app{font-family:'Segoe UI',system-ui,-apple-system,Roboto,'Helvetica Neue',sans-serif;}
    #app button{font-family:inherit;}
    .pill{background:#fffdf4;border:1px solid #d8cba6;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:700;color:#4a3f2a;box-shadow:0 1px 3px rgba(60,45,20,.15);}
    .plabel{font-size:9.5px;text-transform:uppercase;letter-spacing:.4px;color:#97865f;font-weight:800;margin-right:3px;}
    .btn{background:#e08a3c;color:#fff;border:none;border-radius:10px;padding:6px 11px;font-size:12px;font-weight:800;cursor:pointer;box-shadow:0 2px 4px rgba(60,45,20,.25);}
    .btn:hover{filter:brightness(1.07);}
    .btn.active{box-shadow:0 0 0 2px #fff8e6,0 0 0 4px #b3541e;filter:brightness(1.12);}
    .btn-g{background:#5da24a;color:#fff;}
    .btn-r{background:#c94f42;color:#fff;}
    .btn-b{background:#5b84ad;color:#fff;}
    .tab{background:rgba(250,245,228,.92);color:#5a4c33;border:1px solid #d8cba6;border-radius:999px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer;box-shadow:0 1px 3px rgba(60,45,20,.15);}
    .tab:hover{filter:brightness(1.03);}
    .tab.active{background:#e08a3c;color:#fff;border-color:#c9742a;}
    .build-item{background:#fffdf4;color:#4a3f2a;border:1px solid #cfc09a;border-radius:10px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;}
    .build-item.active{background:#5da24a;color:#fff;border-color:#4c8a3e;}
    .log-item{background:#fffdf4;border:1px solid #e2d7ba;border-radius:8px;padding:6px;box-shadow:0 1px 2px rgba(60,45,20,.08);}
    @media (max-width: 900px){ #rightPanel{ display:none; } #minimapWrap{ display:none; } #inspector{ left:12px !important; } }
  </style>
`;const Fh=document.getElementById("campLog");function pe(i,e){const t=document.createElement("div");for(t.className="log-item",t.innerHTML=`<strong style="color:#a86e14;">${i}</strong><br>${e}`,Fh.prepend(t);Fh.children.length>10;)Fh.lastChild.remove()}pe("Alex_Gardien","Camp prêt : tes habitants travaillent selon leur rôle.");pe("Léa_Botaniste","Clique sur un habitant ou l’onglet Habitants pour changer son métier.");const ju=()=>({level:1,penLv:1,sheep:1,pigs:0,cows:0,horses:0,chickens:0,progress:0,prod:{poule:0,mouton:0,cochon:0,vache:0,cheval:0},alert:""}),Q0=()=>[{state:"growing",progress:.35,sizeLv:1,unlocked:!0,crop:"carottes",fertilized:!1},{state:"empty",progress:0,sizeLv:1,unlocked:!1,crop:"carottes",fertilized:!1},{state:"empty",progress:0,sizeLv:1,unlocked:!1,crop:"carottes",fertilized:!1},{state:"empty",progress:0,sizeLv:1,unlocked:!1,crop:"carottes",fertilized:!1}],Bi=()=>({hunger:20,morale:80,health:100,level:1,xp:0,stage:"adulte",ageDays:0}),e_=()=>[{id:"joe",name:"Joe",role:"guard",modelIdx:0,...Bi()},{id:"lea",name:"Léa",role:"garden",modelIdx:4,...Bi()},{id:"marc",name:"Marc",role:"farm",modelIdx:1,...Bi()},{id:"alex",name:"Alex",role:"guard",modelIdx:2,...Bi()},{id:"sara",name:"Sara",role:"guard",modelIdx:5,...Bi()},{id:"tom",name:"Tom",role:"guard",modelIdx:3,...Bi()}],qu=()=>({gold:160,food:3,scrap:15,hp:100,def:100,wave:1,campLv:1,houseLv:1,turretLv:1,gunLv:1,day:1,lastAttack:null,pendingDaily:null,plots:Q0(),farm:ju(),stock:$u(),seeds:Xu(),survivors:e_(),customBuildings:[],pendingArrival:null,lastArrivalDay:0,dogs:[],palissade:{level:1},dogsHungry:!1,wood:20,village:{},quests:null,water:{brute:15,potable:20},energy:{stock:20},energyNet:0,weather:"Soleil",weatherDay:0,thirst:!1,lots:[],bridge:!1,shop:null});let m;try{m=JSON.parse(localStorage.getItem(Gd)||"null")||qu(),(!Array.isArray(m.plots)||m.plots.length!==4)&&(m.plots=Q0()),m.farm?m.farm={...ju(),...m.farm}:m.farm=ju(),m.campLv||(m.campLv=1),(!Array.isArray(m.survivors)||!m.survivors.length)&&(m.survivors=e_()),Array.isArray(m.customBuildings)||(m.customBuildings=[]),m.day||(m.day=1),m.lastAttack===void 0&&(m.lastAttack=null),m.pendingDaily===void 0&&(m.pendingDaily=null),m.stock?m.stock={...$u(),...m.stock}:m.stock=$u(),m.seeds?m.seeds={...Xu(),...m.seeds}:m.seeds=Xu(),m.food>0&&(m.stock.carottes+=m.food,m.food=0),m.plots.forEach(i=>{i.crop||(i.crop="carottes"),i.fertilized===void 0&&(i.fertilized=!1)}),m.customBuildings.forEach(i=>{i.kind==="plot"&&!i.crop&&(i.crop="salades")}),m.survivors.forEach(i=>{const e=Bi();for(const t of Object.keys(e))i[t]===void 0&&(i[t]=e[t]);Xi[i.role]||(i.role="garden")}),m.pendingArrival===void 0&&(m.pendingArrival=null),m.lastArrivalDay||(m.lastArrivalDay=0),Array.isArray(m.dogs)||(m.dogs=[]),m.dogs.forEach(i=>{i.stage||(i.stage="chiot"),i.ageDays===void 0&&(i.ageDays=0)}),(!m.palissade||!m.palissade.level)&&(m.palissade={level:1}),m.basePos||(m.basePos={}),m.dogsHungry===void 0&&(m.dogsHungry=!1),m.wood===void 0&&(m.wood=20),(!m.village||typeof m.village!="object")&&(m.village={}),m.quests===void 0&&(m.quests=null),m.customBuildings.forEach(i=>{i.level||(i.level=1)}),(!m.water||typeof m.water.brute!="number")&&(m.water={brute:15,potable:20}),(!m.energy||typeof m.energy.stock!="number")&&(m.energy={stock:20}),m.energyNet===void 0&&(m.energyNet=0),m.weather||(m.weather="Soleil"),m.weatherDay||(m.weatherDay=0),m.thirst===void 0&&(m.thirst=!1),Array.isArray(m.lots)||(m.lots=[]),m.bridge===void 0&&(m.bridge=!1),m.shop===void 0&&(m.shop=null),m.houseUp===void 0&&(m.houseUp=null),m.arrivalsToday===void 0&&(m.arrivalsToday=0),m.lastAttackSlot===void 0&&(m.lastAttackSlot=null),m.lastDayStr===void 0&&(m.lastDayStr=null)}catch{m=qu()}const s2="v01/01-17h15";function r2(){const i=document.getElementById("cloudBtn");if(i){i.style.display="none";return}}function o2(){{r2();return}}const Ie=()=>{m.savedAt=Date.now();try{localStorage.setItem(Gd,JSON.stringify(m))}catch{}const i=document.getElementById("saveStamp");i&&(i.textContent=`● Sauvegardé à ${new Date().toLocaleTimeString("fr-FR")} · ${s2}`)},a2=document.getElementById("canvasWrap"),Ue=new vS;Ue.background=new Be(11061480);Ue.fog=new xd(12175796,.0068);const hn=new bn(42,innerWidth/innerHeight,.1,240);hn.position.set(22,18,24);const dn=new _S({antialias:!0,powerPreference:"high-performance"});dn.setPixelRatio(Math.min(devicePixelRatio,2));dn.setSize(innerWidth,innerHeight);dn.shadowMap.enabled=!0;dn.shadowMap.type=Eg;dn.toneMapping=Ag;dn.toneMappingExposure=1.32;a2.appendChild(dn.domElement);const an=new vb(hn,dn.domElement);an.enableDamping=!0;an.target.set(0,1.2,0);an.maxPolarAngle=Math.PI/2.2;an.minDistance=9;an.maxDistance=54;Ue.add(new eb(15267071,6255431,1.3));const Ai=new _0(16771524,1.75);Ai.position.set(18,30,14);Ai.castShadow=!0;Ai.shadow.mapSize.set(2048,2048);Ai.shadow.camera.left=-34;Ai.shadow.camera.right=34;Ai.shadow.camera.top=34;Ai.shadow.camera.bottom=-34;Ai.shadow.bias=-4e-4;Ai.shadow.normalBias=.03;Ue.add(Ai);const t_=new _o(16763776,2.2,22);t_.position.set(-4,5,-3);Ue.add(t_);function Ea(i,e,t=1,n=1){const s=document.createElement("canvas");s.width=s.height=i,e(s.getContext("2d"),i);const r=new Ed(s);return r.wrapS=r.wrapT=Ks,r.repeat.set(t,n),r.colorSpace=vn,r.anisotropy=4,r}const ga=(i,e,t,n,s,r,o=1)=>{for(let a=0;a<t;a++){i.globalAlpha=o*(.5+Math.random()*.5),i.fillStyle=n[Math.floor(Math.random()*n.length)];const l=s+Math.random()*(r-s);i.beginPath(),i.arc(Math.random()*e,Math.random()*e,l,0,Math.PI*2),i.fill()}i.globalAlpha=1},n_=Ea(256,(i,e)=>{i.fillStyle="#5d7245",i.fillRect(0,0,e,e),ga(i,e,2400,["#52663c","#68804c","#4c6339","#718c50","#5d7245"],1,3.2),i.strokeStyle="rgba(46,66,32,0.35)",i.lineWidth=1;for(let t=0;t<500;t++){const n=Math.random()*e,s=Math.random()*e;i.beginPath(),i.moveTo(n,s),i.lineTo(n+(Math.random()-.5)*2,s-2-Math.random()*3),i.stroke()}},30,30),Wd=n_.clone();Wd.repeat.set(5,4);Wd.needsUpdate=!0;const $d=Ea(256,(i,e)=>{i.fillStyle="#9a8a68",i.fillRect(0,0,e,e),ga(i,e,1500,["#8a7a58","#aa9a74","#7d6c4c","#b3a37e"],1,3.6),ga(i,e,130,["#8d8d84","#76766c","#9a9a90"],1.2,3)},2,2),Xd=$d.clone();Xd.repeat.set(8,1);Xd.needsUpdate=!0;const Ms=Ea(256,(i,e)=>{i.fillStyle="#8a6a44",i.fillRect(0,0,e,e);for(let t=0;t<4;t++){const n=t*64;i.fillStyle=["#93744c","#84643e","#8f6f45","#7d5f3a"][t],i.fillRect(n,0,64,e),i.strokeStyle="rgba(70,50,26,0.5)";for(let o=0;o<26;o++){i.lineWidth=.8+Math.random(),i.beginPath();const a=n+6+Math.random()*52;i.moveTo(a,0),i.bezierCurveTo(a+3,e*.33,a-3,e*.66,a+2,e),i.stroke()}i.fillStyle="rgba(40,26,12,0.85)",i.fillRect(n,0,2.5,e);const s=n+14+Math.random()*36,r=Math.random()*e;i.fillStyle="rgba(60,40,20,0.55)",i.beginPath(),i.ellipse(s,r,4.5,6.5,0,0,Math.PI*2),i.fill()}},1,1),jd=Ms.clone();jd.repeat.set(.28,1);jd.needsUpdate=!0;const l2=Ea(256,(i,e)=>{i.fillStyle="#83837c",i.fillRect(0,0,e,e);for(let t=0;t<42;t++){const n=Math.random()*e,s=Math.random()*e,r=12+Math.random()*26;i.fillStyle=["#8f8f88","#78786f","#999990","#6f6f66"][t%4],i.beginPath(),i.ellipse(n,s,r,r*.78,Math.random(),0,Math.PI*2),i.fill(),i.strokeStyle="rgba(50,50,44,0.5)",i.lineWidth=2,i.stroke()}ga(i,e,500,["#6a6a62","#96968e"],.8,2)},1,1),i_=Ea(256,(i,e)=>{i.fillStyle="#2e6da4",i.fillRect(0,0,e,e);for(let t=0;t<60;t++){i.strokeStyle=`rgba(190,225,245,${.05+Math.random()*.1})`,i.lineWidth=1+Math.random()*2;const n=Math.random()*e;i.beginPath(),i.moveTo(0,n);for(let s=0;s<=e;s+=32)i.lineTo(s,n+Math.sin(s*.05+t)*3);i.stroke()}ga(i,e,260,["#2a6294","#3577ae","#2e6da4"],2,6,.5)},12,1),c2=new B(new Mt(170,24,12),new Zi({side:Tn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Be(6264790)},mid:{value:new Be(11061480)},bot:{value:new Be(15327944)}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = normalize(vP).y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.65, h)) : mix(bot, mid, smoothstep(-0.08, 0.12, h)); gl_FragColor = vec4(c, 1.0); }"}));Ue.add(c2);const Tc=new B(new ci(140,140),new Q({map:n_,color:12174500,roughness:.96}));Tc.rotation.x=-Math.PI/2;Tc.position.y=-.05;Tc.receiveShadow=!0;Ue.add(Tc);const qd=new B(new oe(24,.16,20),new Q({map:Wd,color:15265496,roughness:.92}));qd.position.y=-.04;qd.receiveShadow=!0;Ue.add(qd);const h2=[{x:-15,z:-8},{x:-24.5,z:9.5},{x:-14,z:11},{x:14,z:-9},{x:23.5,z:-9.5},{x:15,z:10},{x:-9,z:-12.2},{x:8,z:-12.2},{x:0,z:17},{x:-11,z:14}],Yd=new B(new ci(140,5.5),new Q({map:i_,color:14085375,roughness:.12,metalness:.2,transparent:!0,opacity:.94}));Yd.rotation.x=-Math.PI/2;Yd.position.set(0,.02,-15.5);Ue.add(Yd);const s_=[],u2=new Pn({color:12575730,transparent:!0,opacity:.32});for(let i=0;i<7;i++){const e=new B(new ci(3+i%3*1.6,.16),u2);e.rotation.x=-Math.PI/2,e.position.set(-60+i*18,.035,-13.6-i%4),Ue.add(e),s_.push(e)}const Kd=new B(new ci(140,1.2),new Q({map:$d,color:14207920,roughness:1}));Kd.rotation.x=-Math.PI/2;Kd.position.set(0,.015,-12.4);Ue.add(Kd);function r_(i=1,e=0){const t=new De,n=new B(new $e(.14,.22,1.2,7),new Q({color:6047280,roughness:1}));n.position.y=.6,n.castShadow=!0,t.add(n);const s=[3035696,3696186,2771502],r=new Q({color:s[e%s.length],roughness:1});return[[1.25,1.7,1.35],[.95,1.45,2.25],[.62,1.2,3.05]].forEach(([o,a,l])=>{const h=new B(new jt(o,a,8),r);h.position.y=l,h.castShadow=!0,t.add(h)}),t.scale.setScalar(i),t}function Jd(i,e){const t=i.attributes.position,n=new F;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);const r=Math.sin(n.x*12.9898+n.y*78.233+n.z*37.719)*43758.5453,o=r-Math.floor(r),a=Math.sin(n.x*26.651+n.y*14.237+n.z*51.13)*28001.8384,l=a-Math.floor(a);n.x+=(o-.5)*e,n.y+=(l-.5)*e*.7,n.z+=((o+l)%1-.5)*e,t.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}function o_(i=1,e=0){const t=new De,n=new B(new $e(.13,.24,1.5,7),new Q({map:Ms,color:11045214,roughness:1}));n.position.y=.75,n.rotation.z=.04,n.castShadow=!0,t.add(n);const s=[4878392,5602366,4154673,6128706];return[[0,2.6,0,1.25],[-.75,2.2,.25,.9],[.8,2.3,-.2,.95],[.15,3.15,.3,.8],[-.3,2.45,-.6,.75]].forEach(([o,a,l,h],d)=>{const c=new Q({color:s[(e+d)%s.length],roughness:1,flatShading:!0}),f=new B(Jd(new xc(h,1),.22),c);f.position.set(o,a,l),f.castShadow=!0,t.add(f)}),t.scale.setScalar(i),t}const d2=new Q({map:$d,color:14866106,roughness:1});function Ta(i,e,t,n){const s=new B(new ci(t,n),d2);s.rotation.x=-Math.PI/2,s.position.set(i,.055,e),s.receiveShadow=!0,Ue.add(s)}Ta(0,1,2.2,19);Ta(0,-3.5,13,2);Ta(-4.4,3.4,2,7);Ta(3.4,1.2,5.4,1.8);Ta(0,-8.6,2,3.4);function Aa(i,e,t){const n=new De,s=new B(new $e(.06,.09,2.6,7),new Q({color:3817269,roughness:.8}));s.position.y=1.3,s.castShadow=!0;const r=new Q({color:16761963,emissive:16751918,emissiveIntensity:1.4}),o=new B(new Mt(.17,8,8),r);if(o.position.y=2.65,n.add(s,o),t){const a=new _o(16757854,12,9,1.6);a.position.y=2.65,n.add(a)}n.position.set(i,0,e),Ue.add(n)}Aa(1.6,6.5,!0);Aa(-1.6,-.5,!1);Aa(1.6,-6.5,!0);Aa(-3.2,-4.8,!1);Aa(4.6,-2.2,!1);let Bh=42;const gt=()=>(Bh=Bh*16807%2147483647,Bh/2147483647),f2=(i,e,t,n=1.5)=>i>t.x0-n&&i<t.x1+n&&e>t.z0-n&&e<t.z1+n,p2=[{x0:12.5,z0:-6,x1:20.5,z1:6},{x0:-20.5,z0:-6,x1:-12.5,z1:6},{x0:21,z0:-6,x1:29,z1:6},{x0:-29,z0:-6,x1:-21,z1:6},{x0:-8,z0:-24,x1:8,z1:-19}],Ac=(i,e,t=.4)=>p2.some(n=>f2(i,e,n,t));function Zd(i,e){for(let t=0;t<24;t++){const n=gt()*Math.PI*2,s=i+gt()*(e-i),r=Math.cos(n)*s,o=Math.sin(n)*s*.85;if(!(o<-11.8&&o>-19.2)&&!(Math.abs(r)<14&&Math.abs(o)<12)&&!Ac(r,o,2)&&!(Math.abs(o-14.8)<2.4&&Math.abs(r)<19))return{x:r,z:o}}return null}const qr=[],ia=[];function Qd(i,e,t=1){const n=.9+gt()*.7,s=gt()<.45?o_(n,Math.floor(gt()*9)):r_(n,Math.floor(gt()*9));s.position.set(i,0,e),s.rotation.y=gt()*Math.PI,s.scale.setScalar(n*(.25+.75*t)),Ue.add(s);const r={x:i,z:e,group:s,growth:t,baseScale:n,state:t>=1?"ready":"grow",fallT:0};return qr.push(r),r}const m2=new Q({map:l2,color:14211280,roughness:1,flatShading:!0});function a_(i,e){const t=new B(Jd(new yc(.35+gt()*.5,1),.1),m2);t.position.set(i,.25,e),t.rotation.set(gt()*3,gt()*3,gt()*3),t.castShadow=!0,Ue.add(t);const n={x:i,z:e,group:t,state:"idle",fallT:0};return ia.push(n),n}function g2(){let i=null,e=1/0;return qr.forEach(t=>{if(t.state!=="ready")return;const n=t.x*t.x+t.z*t.z;n<e&&(e=n,i={type:"tree",ref:t})}),ia.forEach(t=>{if(t.state!=="idle")return;const n=t.x*t.x+t.z*t.z;n<e&&(e=n,i={type:"rock",ref:t})}),i}function rg(){for(let i=0;i<16;i++){const e=gt()*Math.PI*2,t=26+gt()*13,n=Math.cos(e)*t,s=Math.sin(e)*t*.85;if(!(s<-11.8&&s>-19.2)&&!Ac(n,s,1.5)&&!qr.some(r=>Math.hypot(r.x-n,r.z-s)<2.4))return{x:n,z:s}}return null}h2.forEach(i=>Qd(i.x,i.z,1));for(let i=0;i<40;i++){const e=Zd(17,34);e&&Qd(e.x,e.z,1)}for(let i=0;i<16;i++){const e=Zd(13.5,30);e&&a_(e.x,e.z)}const _2=[4220474,4878392,3824688].map(i=>new Q({color:i,roughness:1,flatShading:!0}));for(let i=0;i<22;i++){const e=Zd(13,30);if(!e)continue;const t=new B(Jd(new xc(.5+gt()*.45,1),.14),_2[i%3]);t.position.set(e.x,.35,e.z),t.scale.y=.72,t.castShadow=!0,Ue.add(t)}const v2=[16777215,16767309,16752048,12819411].map(i=>new Q({color:i,roughness:.6})),y2=new Q({color:5009464,roughness:1});for(let i=0;i<42;i++){const e=i<26,t=e?(gt()*2-1)*11.2:(gt()*2-1)*20,n=e?(gt()*2-1)*9.2:(gt()*2-1)*16;if(!e&&Math.abs(t)<13&&Math.abs(n)<11||n<-11.8&&n>-19.2||Ac(t,n))continue;const s=new De,r=new B(new $e(.014,.018,.3,5),y2);r.position.y=.15;const o=new B(new Mt(.068,7,6),v2[i%4]);o.position.y=.33,o.scale.y=.75,s.add(r,o),s.position.set(t,0,n),Ue.add(s)}const x2=[5600828,6588998,4744495].map(i=>new Q({color:i,roughness:1}));for(let i=0;i<170;i++){const e=i<110,t=e?(gt()*2-1)*11.4:(gt()*2-1)*30,n=e?(gt()*2-1)*9.4:(gt()*2-1)*24;if(!e&&Math.abs(t)<13&&Math.abs(n)<11||n<-11.8&&n>-19.2||Ac(t,n))continue;const s=new B(new jt(.09,.34+gt()*.2,5),x2[i%3]);s.position.set(t,.2,n),s.rotation.z=(gt()-.5)*.35,Ue.add(s)}const l_=[],M2=new Q({color:16777215,emissive:9414077,emissiveIntensity:.45,roughness:1,transparent:!0,opacity:.95});for(let i=0;i<7;i++){const e=new De,t=3+Math.floor(gt()*3);for(let n=0;n<t;n++){const s=new B(new Mt(1.6+gt()*1.8,10,8),M2);s.position.set(n*1.9-t*.9,gt()*.5,(gt()-.5)*1.6),s.scale.y=.42,e.add(s)}e.position.set(-70+gt()*140,20+gt()*5,-38+gt()*48),e.userData.speed=.25+gt()*.35,Ue.add(e),l_.push(e)}const sc=document.createElement("canvas");sc.width=sc.height=64;const ef=sc.getContext("2d"),Cc=ef.createRadialGradient(32,32,2,32,32,30);Cc.addColorStop(0,"rgba(246,246,246,0.85)");Cc.addColorStop(.55,"rgba(236,236,236,0.32)");Cc.addColorStop(1,"rgba(236,236,236,0)");ef.fillStyle=Cc;ef.fillRect(0,0,64,64);const w2=new Ed(sc),tf=new De;Ue.add(tf);const c_=[];for(let i=0;i<9;i++){const e=new o0(new Md({map:w2,transparent:!0,opacity:0,depthWrite:!1}));e.userData.off=i/9,tf.add(e),c_.push(e)}const h_=[];for(let i=0;i<90;i++)h_.push((Math.random()*2-1)*16,.4+Math.random()*3.4,(Math.random()*2-1)*13);const u_=new nn;u_.setAttribute("position",new At(h_,3));const Yu=new c0(u_,new bd({color:16773304,size:.07,transparent:!0,opacity:.5,depthWrite:!1}));Ue.add(Yu);const Rc=new B(new ci(76,64),new Pn({visible:!1}));Rc.rotation.x=-Math.PI/2;Rc.position.y=.05;Ue.add(Rc);const d_=new Q({map:Xd,color:12562064,roughness:.94}),nf=new B(new oe(50,.08,6.5),d_);nf.position.set(0,.01,14.5);nf.receiveShadow=!0;Ue.add(nf);const sf=new B(new oe(3.4,.09,13),d_);sf.position.set(1.2,.02,5.2);sf.receiveShadow=!0;Ue.add(sf);const Ku=new Q({color:4933182,roughness:.85,metalness:.35});new Q({color:7173226,roughness:.6,metalness:.6,transparent:!0,opacity:.68});[-2.1,2.1].forEach(i=>{const e=new B(new oe(.65,3,.65),Ku);e.position.set(i,1.5,10),e.castShadow=!0,Ue.add(e);const t=new B(new oe(.35,.2,.35),new Pn({color:16770204}));t.position.set(i,3.1,10),Ue.add(t)});const f_=new _o(16765578,1.8,16);f_.position.set(1,3.2,10.5);Ue.add(f_);function Pc(i,e){const t=new De;t.position.set(i,0,e);const n=new Q({color:6441267,roughness:.88});[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]].forEach(([h,d])=>{const c=new B(new oe(.24,4.4,.24),n);c.position.set(h,2.2,d),c.castShadow=!0,t.add(c)});const s=new B(new oe(2.5,.25,2.5),n);s.position.y=3.2,s.castShadow=!0;const r=new B(new oe(2.5,.65,2.5),new Q({color:5192489,wireframe:!0}));r.position.y=3.65;const o=new B(new jt(2.1,1.1,4),new Q({color:3882295}));o.position.y=5,o.rotation.y=Math.PI/4,o.castShadow=!0;const a=new B(new Mt(.22,8,8),new Pn({color:16771238}));a.position.y=4.25,t.add(s,r,o,a);const l=new _o(16764794,1.3,14);l.position.set(0,4.2,0),t.add(l),Ue.add(t)}Pc(-11.2,-9.2);Pc(11.2,-9.2);Pc(-11.2,9.2);Pc(11.2,9.2);const er=[],ai=(i,e,t={})=>{i.traverse(n=>{n.userData={kind:e,...t}}),er.includes(i)||er.push(i)},S2=new Ib,Ho=new Map;function b2(i,e){const t=encodeURI(i);if(Ho.has(t)){const n=Ho.get(t);if(n==="loading")return;e(n.clone(!0));return}Ho.set(t,"loading"),S2.load(t,n=>{const s=n.scene;s.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),Ho.set(t,s),e(s.clone(!0))},void 0,()=>{Ho.delete(t)})}function E2(i,e,t=0,n=0){const s=new wi().setFromObject(i),r=new F;s.getSize(r);const o=Math.max(r.x,r.y,r.z)||1;i.scale.setScalar(e/o),s.setFromObject(i);const a=new F;s.getCenter(a),i.position.set(-a.x,-s.min.y+t,-a.z),i.rotation.y=n}const ji=`${JA}assets/nature/`,og=[`${ji}Dead Tree.glb`],T2=[`${ji}Bush.glb`,`${ji}Bush with Flowers.glb`,`${ji}Fern.glb`],ag=[`${ji}Pebble Round.glb`,`${ji}Pebble Square.glb`],A2=[`${ji}Grass.glb`,`${ji}Grass Wispy.glb`,`${ji}Clover.glb`],C2=new Q({color:2506020,roughness:.9}),R2=new Q({color:5659475,roughness:.94});function Ju(i,e,t,n,s,r){const o=new De;o.position.set(e,0,t),o.rotation.y=s,r&&o.add(r),Ue.add(o),b2(i,a=>{r&&o.remove(r),E2(a,n,0,0),o.add(a)})}for(let i=0;i<20;i++){const e=i/20*Math.PI*2,t=Math.cos(e)*(20+i%3*3.5),n=Math.sin(e)*(17+i%3*3.5);if(!(n>9&&Math.abs(t)<16))if(i%3===0){const s=new B(new yc(1,0),R2);s.position.y=.5,Ju(ag[i%ag.length],t,n,1.8,e,s)}else{const s=new B(new jt(1.4,4.2,6),C2);s.position.y=2.1,Ju(og[i%og.length],t,n,5.2,e,s)}}for(let i=0;i<14;i++){const e=i/14*Math.PI*2,t=Math.cos(e)*14.2,n=Math.sin(e)*12.2;if(n>10.5&&Math.abs(t)<8)continue;const s=i%2===0?A2:T2;Ju(s[i%s.length],t,n,i%2===0?1.3:1.7,e,null)}function Ca(i=4.4){const e=document.createElement("canvas");e.width=512,e.height=128;const t=new Ed(e),n=new o0(new Md({map:t,transparent:!0,depthWrite:!1}));return n.scale.set(i,i/4,1),n.setText=s=>{if(n._labelText===s)return;n._labelText=s;const r=e.getContext("2d");r.clearRect(0,0,512,128),r.beginPath(),r.roundRect(8,24,496,80,24),r.fillStyle="rgba(12,18,12,0.78)",r.fill(),r.strokeStyle="rgba(255,255,255,0.4)",r.lineWidth=3,r.stroke(),r.font="bold 42px system-ui, sans-serif",r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.fillText(s,256,66,480),t.needsUpdate=!0},n}function rf(i){const e=new De,t=new Q({map:Ms,color:14467484,roughness:.9}),n=new Q({map:Ms,color:10847582,roughness:.9}),s=new Q({map:Ms,color:9860430,roughness:.95}),r=4.4,o=3.4,a=2.3,l=new B(new oe(r,a,o),t);l.position.y=a/2,l.castShadow=!0,l.receiveShadow=!0,e.add(l);for(let g=0;g<4;g++){const v=new B(new oe(r+.14,.15,o+.14),n);v.position.y=.45+g*.55,e.add(v)}const h=new oe(r*.64,.14,o+.8),d=new B(h,s);d.position.set(-r*.26,a+.72,0),d.rotation.z=.72,d.castShadow=!0;const c=new B(h,s);c.position.set(r*.26,a+.72,0),c.rotation.z=-.72,c.castShadow=!0;const f=new B(new oe(.26,.17,o+.8),n);f.position.y=a+1.38,e.add(d,c,f);const p=new B(new oe(.45,1.1,.45),new Q({color:9276804,roughness:1}));p.position.set(r*.28,a+1.1,.5),p.castShadow=!0,e.add(p);const _=new B(new oe(.85,1.5,.08),n);_.position.set(-.7,.75,o/2+.04),e.add(_);const M=new Q({color:16761963,emissive:16751918,emissiveIntensity:1.15});if([[.75],[-1.55]].forEach(([g])=>{const v=new B(new oe(.7,.6,.06),M);v.position.set(g,1.35,o/2+.04),e.add(v);const T=new B(new oe(.7,.6,.06),M);T.position.set(g,1.35,-o/2-.04),e.add(T)}),i>=2){const g=new B(new oe(3.2,.16,1.1),n);g.position.set(-.2,.08,o/2+.55),g.castShadow=!0;const v=new B(new oe(3.2,.1,1.2),s);v.position.set(-.2,2,o/2+.55),v.rotation.x=.25,e.add(g,v),[-1.7,1.3].forEach(T=>{const A=new B(new oe(.14,2,.14),n);A.position.set(T,1,o/2+1),e.add(A)})}if(i>=4){const g=new B(new oe(1.9,1.7,2.6),t);g.position.set(r/2+.9,.85,0),g.castShadow=!0;const v=new B(new oe(2.3,.12,3),s);v.position.set(r/2+.9,1.95,0),v.rotation.z=-.18,v.castShadow=!0,e.add(g,v)}if(i>=6){const g=new B(new oe(1.3,.9,1.1),t);g.position.set(-.9,a+.95,.6),g.castShadow=!0;const v=new B(new oe(.6,.5,.06),M);v.position.set(-.9,a+.95,1.16),e.add(g,v)}return e.scale.setScalar(1+(i-1)*.05),e}function p_(i){const e=new De,t=new B(new oe(3.8,.25,2.8),new Q({color:5921868,roughness:.95}));t.position.y=.12,t.receiveShadow=!0,e.add(t);const n=new Q({color:8027508,roughness:1});new Q({color:5522218,roughness:.9});const s=new B(new oe(2.9,1.9,2.2),n);s.position.y=1.2,s.castShadow=!0,e.add(s);const r=new B(new jt(2.35,1,4),new Q({color:4147780,roughness:.9}));r.position.y=2.65,r.rotation.y=Math.PI/4,r.castShadow=!0,e.add(r);const o=new B(new oe(.9,1.4,.08),new Q({color:3948872,metalness:.6,roughness:.5}));o.position.set(0,.95,1.14),e.add(o);const a=new Q({color:9070660,roughness:.95});[[-1.15,1.5,.62],[-.45,1.55,.55],[-.8,2,.5]].forEach(([f,p,_],M)=>{const g=new B(new oe(_,_,_),a);g.position.set(f,.25+_/2+(M===2?.55:0),p),g.castShadow=!0,e.add(g)});const l=new B(new $e(.3,.3,.8,9),new Q({color:6123078,roughness:.8}));l.position.set(1.25,.65,1.35),l.castShadow=!0,e.add(l);const h=new Q({color:3026478,metalness:.6,roughness:.4}),d=new B(new oe(1.3,.16,.16),h);d.position.set(.55,1.75,1.18),d.rotation.z=-.5;const c=new B(new $e(.045,.045,.8,6),h);return c.rotation.z=Math.PI/2-.5,c.position.set(1.25,2.05,1.18),e.add(d,c),e.scale.setScalar(1+(i-1)*.05),e}function m_(i){const e=new De,t=new Q({color:7229750,roughness:.9}),n=new B(new $e(1.3,1.5,.3,12),t);n.position.y=.15,n.receiveShadow=!0,e.add(n),[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]].forEach(([p,_])=>{const M=new B(new oe(.2,3.6,.2),t);M.position.set(p,1.95,_),M.castShadow=!0,e.add(M)});const s=new B(new oe(2.2,.18,2.2),t);s.position.y=3.8,s.castShadow=!0,e.add(s);const r=new Q({color:5522218,roughness:.9});[[0,-1.02],[0,1.02]].forEach(([p,_])=>{const M=new B(new oe(2.2,.5,.1),r);M.position.set(p,4.15,_),e.add(M)});const o=new B(new jt(1.95,.85,4),new Q({color:5003848,roughness:.9}));o.position.y=5.1,o.rotation.y=Math.PI/4,o.castShadow=!0,e.add(o),[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]].forEach(([p,_])=>{const M=new B(new oe(.13,1,.13),t);M.position.set(p,4.4,_),e.add(M)});const a=new Q({color:2829102,metalness:.65,roughness:.35}),l=new B(new oe(.3,.3,1.1),a);l.position.set(0,4.15,.4);const h=new B(new $e(.05,.055,1.05,8),a);h.rotation.x=Math.PI/2,h.position.set(0,4.2,1.35);const d=new B(new $e(.085,.085,.22,8),a);d.rotation.x=Math.PI/2,d.position.set(0,4.2,1.9);const c=new B(new oe(.4,.28,.5),new Q({color:5595455,metalness:.3,roughness:.6}));c.position.set(.42,4.05,.2);const f=new B(new oe(.9,.55,.06),new Q({color:4869957,metalness:.55,roughness:.45}));if(f.position.set(0,4.05,.95),f.rotation.x=-.12,e.add(l,h,d,c,f),i>=3){const p=new Q({color:10851182,roughness:1});[[-.7,.9],[.7,.9],[0,1]].forEach(([_,M])=>{const g=new B(new Mt(.32,7,6),p);g.position.set(_,3.95,M),g.scale.y=.55,e.add(g)})}return e}const rt=new De;let Nr=null;rt.position.set(-5,0,-3.5);var _g;(_g=m.basePos)!=null&&_g.house&&rt.position.set(m.basePos.house.x,0,m.basePos.house.z);rt.userData={kind:"house"};rt.add(rf(1));rt.userData._appliedLv=1;const rc=Ca(4.6);rc.position.y=5.9;rt.add(rc);Ue.add(rt);ai(rt,"house");const Bt=new De;Bt.position.set(5.4,0,-5.2);var vg;(vg=m.basePos)!=null&&vg.armory&&Bt.position.set(m.basePos.armory.x,0,m.basePos.armory.z);Bt.userData={kind:"armory"};Bt.add(p_(1));Bt.userData._appliedLv=1;const oc=Ca(4.2);oc.position.y=4.3;Bt.add(oc);Ue.add(Bt);ai(Bt,"armory");const or=[];[[-8.4,5.2]].forEach(([i,e],t)=>{var r;const n=new De;n.position.set(i,0,e);const s=(r=m.basePos)==null?void 0:r["turret"+t];s&&n.position.set(s.x,0,s.z),n.userData={kind:"turret",extra:{idx:t}},n.add(m_(1)),n.userData._appliedLv=1,Ue.add(n),ai(n,"turret",{idx:t}),or.push({g:n,cooldown:0})});const qs=[];function Ic(i){return{garden:6805871,farm:15909198,guard:6138367,baker:15245388,builder:14252856,architect:4878245,cook:15921382,smith:12103844,merchant:16767309,healer:16739179,trainer:10909912,lumberjack:4169303,scavenger:9083483}[i]??6138367}const lg=[15910811,14724226,13011043,9263675],cg=[3022872,4862496,8016432,12103844,1842204],hg=[3818579,5522218,3029550,5916210];function g_(i,e=0,t=!1){const n=new De,s=new Q({color:t?8367702:lg[e%lg.length],roughness:.65}),r=new Q({color:t?6254672:Ic(i),roughness:.85}),o=new Q({color:t?3617580:hg[e%hg.length],roughness:.9}),a=new Q({color:t?3026468:cg[e%cg.length],roughness:.95}),l=new Q({color:3485738,roughness:.8}),h=(P,C,$,J,Y,re)=>{const Z=new B(new pa(C,$,3,10),P);return Z.position.set(J,Y,re),Z.castShadow=!0,Z},d=P=>{const C=new De;C.position.set(.11*P,1.02,0),C.add(h(o,.082,.26,0,-.21,0));const $=new De;$.position.set(0,-.46,0),C.add($),$.add(h(o,.064,.24,0,-.2,0));const J=new B(new oe(.09,.055,.23),l);return J.position.set(0,-.52,.05),J.castShadow=!0,$.add(J),n.add(C),{hip:C,knee:$}},c=d(-1),f=d(1),p=new B(new Mt(.5,12,9),o);p.scale.set(.42,.24,.3),p.position.y=1.04,p.castShadow=!0,n.add(p);const _=new De;_.position.y=1.06,n.add(_);const M=h(r,.185,.3,0,.3,0);M.scale.set(1.12,1,.78),_.add(M);const g=new B(new $e(.2,.215,.09,12),l);g.position.y=.05,g.scale.z=.8,_.add(g);const v=new De;v.position.y=.58,_.add(v);const T=new B(new $e(.05,.055,.1,8),s);v.add(T);const A=new B(new Mt(.155,14,12),s);A.position.y=.12,A.scale.set(.92,1.05,.98),A.castShadow=!0,v.add(A),[-1,1].forEach(P=>{const C=new B(new Mt(.016,6,6),l);C.position.set(.055*P,.14,.138),v.add(C)});const R=new B(new Mt(.163,12,10),a);if(R.position.set(0,.165,-.018),R.scale.set(.98,.82,1),v.add(R),e>=4&&!t){const P=new B(new oe(.26,.4,.09),a);P.position.set(0,-.04,-.135),P.castShadow=!0,v.add(P)}if(t)v.rotation.z=.14,v.rotation.x=.1;else{const P=new De;if(P.position.y=.19,v.add(P),i==="garden"||i==="farm"){const C=new Q({color:14466162,roughness:.9});P.add(new B(new $e(.26,.27,.025,14),C));const $=new B(new Mt(.15,12,8,0,Math.PI*2,0,Math.PI/2),C);$.position.y=.01,P.add($)}else if(i==="builder"||i==="smith"||i==="architect"){const C=new Q({color:i==="builder"?15251771:i==="architect"?16119280:9080726,roughness:.4,metalness:.2}),$=new B(new Mt(.175,12,8,0,Math.PI*2,0,Math.PI/2),C);$.position.y=.02,P.add($);const J=new B(new $e(.2,.2,.02,14),C);J.position.y=.02,P.add(J)}else if(i==="cook"||i==="baker"){const C=new Q({color:16052712,roughness:.8}),$=new B(new $e(.165,.17,.12,12),C);$.position.y=.05,P.add($);const J=new B(new Mt(.17,12,9),C);J.position.y=.16,J.scale.y=.75,P.add(J)}else if(i==="guard"){const C=new Q({color:4476988,roughness:.85}),$=new B(new Mt(.168,12,8,0,Math.PI*2,0,Math.PI/2),C);$.position.y=.015,P.add($);const J=new B(new oe(.2,.02,.13),C);J.position.set(0,.01,.19),P.add(J)}else if(i==="healer"){const C=new Q({color:16052712,roughness:.8}),$=new B(new Mt(.168,12,8,0,Math.PI*2,0,Math.PI*.55),C);$.position.y=.015,P.add($);const J=new Pn({color:12729134}),Y=new B(new oe(.07,.022,.012),J);Y.position.set(0,.1,.152),P.add(Y);const re=new B(new oe(.022,.07,.012),J);re.position.set(0,.1,.153),P.add(re)}else if(i==="lumberjack"){const C=new B(new Mt(.168,12,8,0,Math.PI*2,0,Math.PI*.55),new Q({color:10239284,roughness:.95}));C.position.y=.02,P.add(C)}}const k=P=>{const C=new De;C.position.set(.27*P,.5,0),_.add(C),C.add(h(r,.062,.2,0,-.15,0));const $=new De;$.position.set(0,-.32,0),C.add($),$.add(h(s,.048,.18,0,-.13,0));const J=new B(new Mt(.055,8,7),s);return J.position.set(0,-.29,0),J.castShadow=!0,$.add(J),{sh:C,el:$}},U=k(-1),E=k(1),b=new De;b.position.set(0,-.3,.02),E.el.add(b);const I=new Q({color:9071172,roughness:.9}),x=new Q({color:10133670,roughness:.35,metalness:.7});if(!t){if(i==="garden"){const P=new B(new $e(.018,.018,.52,6),I);P.rotation.x=.5,b.add(P);const C=new B(new oe(.16,.03,.05),x);C.position.set(0,-.12,.13),C.rotation.x=.5,b.add(C)}else if(i==="lumberjack"){const P=new B(new $e(.02,.023,.55,6),I);P.rotation.x=.25,b.add(P);const C=new B(new oe(.05,.13,.22),x);C.position.set(0,.16,.06),b.add(C)}else if(i==="builder"||i==="smith"){const P=new B(new $e(.016,.016,.32,6),I);P.rotation.x=.3,b.add(P);const C=new B(new oe(.06,.07,.16),x);C.position.set(0,.12,.04),b.add(C)}else if(i==="architect"){const P=new B(new $e(.035,.035,.42,8),new Q({color:16052712,roughness:.7}));P.rotation.x=.3,b.add(P);const C=new B(new $e(.038,.038,.05,8),new Q({color:13193026,roughness:.6}));C.rotation.x=.3,b.add(C)}else if(i==="cook"){const P=new B(new $e(.012,.012,.3,6),x);P.rotation.x=.4,b.add(P);const C=new B(new Mt(.045,8,6),x);C.position.set(0,-.1,.06),C.scale.y=.6,b.add(C)}else if(i==="baker"){const P=new B(new $e(.035,.035,.34,8),I);P.rotation.z=Math.PI/2,b.add(P)}else if(i==="guard"){const P=new Q({color:2829102,metalness:.6,roughness:.4}),C=new B(new oe(.06,.85,.1),P);C.position.set(0,-.28,.01),b.add(C);const $=new B(new $e(.016,.016,.32,6),P);$.position.set(0,-.82,.01),b.add($);const J=new B(new oe(.055,.22,.13),new Q({color:7229750,roughness:.8}));J.position.set(0,.1,.01),b.add(J)}else if(i==="scavenger"){const P=new B(new oe(.34,.44,.18),new Q({color:8020552,roughness:.95}));P.position.set(0,.3,-.26),P.castShadow=!0,_.add(P)}else if(i==="healer"){const P=new B(new oe(.24,.18,.1),new Q({color:15789540,roughness:.7}));P.position.set(0,-.05,.05),b.add(P)}}const w={legL:c,legR:f,armL:U,armR:E,torso:_,headP:v,chest:M};return n.rig=w,{group:n,rig:w}}function Zu(i,e,t){const n=i.rig;if(!n)return;const s=t*.001,r=i.phase||0,o=!!i.zombie;let a=0,l=0,h=0,d=0,c=.05,f=-.05,p=-.16,_=-.16,M=0,g=0,v=0,T=0;if(i.working==="chop"){const k=Math.sin(s*2.6+r);f=-1.15+k*.95,c=-.9+k*.7,_=-.25,p=-.35,M=.14+Math.max(0,k)*.22,a=.06,l=-.06,h=.1,d=.1}else if(i.working==="loot")M=.52+Math.sin(s*1.7+r)*.08,a=-.35,l=-.35,h=.55,d=.55,c=-.75+Math.sin(s*3.1+r)*.16,f=-.75+Math.cos(s*2.7+r)*.16,p=-.15,_=-.15;else if(i.working==="attack"){const k=Math.sin(s*5.2+r);c=-1.45+k*.35,f=-1.45-k*.35,p=-.15,_=-.15,M=.34+Math.abs(k)*.08}else if(i.working){const k=Math.sin(s*3.4+r);M=.38+k*.2,f=-.55+k*.5,c=-.35+Math.sin(s*3.4+r+.5)*.22,_=-.3,p=-.25,a=.05,l=-.05,h=.12,d=.12}else if(i.firing)f=-1.3,c=-1.05,_=-.12,p=-.45,M=.05;else if(i.moving){const k=o?.75:Math.min(1.15,Math.max(.6,(i.speedNow||2)/2.6)),U=i.phase,E=.55*k;a=Math.sin(U)*E,l=-Math.sin(U)*E,h=Math.max(0,Math.sin(U-Math.PI/2))*.85*k,d=Math.max(0,Math.sin(U+Math.PI/2))*.85*k,c=-Math.sin(U)*E*.75,f=Math.sin(U)*E*.5,p=-.3-Math.max(0,-Math.sin(U))*.25,_=-.3-Math.max(0,Math.sin(U))*.2,M=o?.3:.07,T=Math.abs(Math.sin(U))*.045,o&&(l*=.5,d*=.2,c=-1.25+Math.sin(U*.5)*.06,f=-1.15+Math.cos(U*.5)*.06,p=-.1,_=-.1,g=Math.sin(U*.5)*.05)}else c=.05+Math.sin(s*1.3+r)*.03,f=-.05-Math.sin(s*1.3+r)*.03,v=Math.sin(s*.23+r*2)*.35,g=Math.sin(s*.4+r)*.02,o&&(c=-1.25+Math.sin(s*1.1+r)*.07,f=-1.15+Math.cos(s*.9+r)*.07,p=-.1,_=-.1,M=.3);const A=1-Math.exp(-e*11),R=(k,U)=>{k.rotation.x+=(U-k.rotation.x)*A};R(n.legL.hip,a),R(n.legR.hip,l),R(n.legL.knee,h),R(n.legR.knee,d),R(n.armL.sh,c),R(n.armR.sh,f),R(n.armL.el,p),R(n.armR.el,_),R(n.torso,M),n.torso.rotation.z+=(g-n.torso.rotation.z)*A,n.headP.rotation.y+=(v-n.headP.rotation.y)*A,i.moving?i.group.position.y=T:i.group.position.y*=.8,n.chest&&(n.chest.scale.y=1+Math.sin(s*1.6+r)*.018)}const sa=[];function __(i,e,t="base"){i&&i.rig&&sa.push({group:i,rig:i.rig,kind:e,pen:t,seed:Math.random()*10})}function v_(i="base"){for(let e=sa.length-1;e>=0;e--)sa[e].pen===i&&sa.splice(e,1)}function of(i){const e=new De,t=(h,d=.9)=>new Q({color:h,roughness:d}),n=(h,d,c,f,p,_,M,g)=>{const v=new B(new Mt(.5,12,10),d);return v.scale.set(c,f,p),v.position.set(_,M,g),v.castShadow=!0,h.add(v),v},s=(h,d,c,f,p,_,M,g)=>{const v=new De;v.position.set(c,p,f),e.add(v);const T=new B(new pa(g,Math.max(.02,_-g*1.6),3,8),h);T.position.y=-_/2,T.castShadow=!0,v.add(T);const A=new De;A.position.y=-_,v.add(A);const R=new B(new pa(g*.78,Math.max(.02,M-g),3,8),h);R.position.y=-M/2,A.add(R);const k=new B(new oe(g*2.1,.05,g*2.5),d);return k.position.set(0,-M+.01,.015),A.add(k),{hip:v,knee:A}};let r=[],o=null,a=null;if(i==="sheep"){const h=t(15394523,1),d=t(3814962,.8);r=[s(d,d,-.3,.24,.44,.23,.21,.045),s(d,d,.3,.24,.44,.23,.21,.045),s(d,d,-.3,-.24,.44,.23,.21,.045),s(d,d,.3,-.24,.44,.23,.21,.045)],n(e,h,1.18,.82,.76,0,.68,0),n(e,h,.62,.52,.58,-.26,.9,0),n(e,h,.58,.48,.54,.28,.92,.1),n(e,h,.52,.44,.52,.02,.94,-.16),n(e,h,.5,.4,.5,-.05,.86,.2),o=new De,o.position.set(0,.74,.36),e.add(o),n(o,d,.32,.3,.46,0,.02,.16),n(o,h,.3,.22,.3,0,.16,.05),[-1,1].forEach(c=>{const f=n(o,d,.2,.07,.11,.17*c,.1,.1);f.rotation.z=.3*c}),a=new De,a.position.set(0,.78,-.42),e.add(a),n(a,h,.17,.17,.17,0,-.05,-.04)}else if(i==="cow"){const h=t(15131093,.85),d=t(4864038,.9),c=t(14262414,.7),f=t(14209732,.9),p=t(4998200,.8);r=[s(f,p,-.52,.28,.64,.33,.31,.07),s(f,p,.52,.28,.64,.33,.31,.07),s(f,p,-.52,-.28,.64,.33,.31,.07),s(f,p,.52,-.28,.64,.33,.31,.07)],n(e,h,1.88,1.08,.98,0,1,0),n(e,d,.72,.62,1,-.36,1.08,0),n(e,d,.56,.52,.99,.52,.95,0),n(e,c,.44,.32,.44,-.08,.52,-.22),o=new De,o.position.set(0,1.14,.82),e.add(o),n(o,h,.54,.5,.62,0,0,.1),n(o,c,.42,.3,.24,0,-.12,.38);const _=t(14208952,.6);[-1,1].forEach(g=>{const v=new B(new jt(.05,.26,6),_);v.position.set(.3*g,.28,.02),v.rotation.z=-.5*g,o.add(v);const T=n(o,h,.24,.08,.13,.36*g,.14,0);T.rotation.z=.25*g;const A=new B(new Mt(.028,6,6),t(1907222,.4));A.position.set(.2*g,.08,.36),o.add(A)}),a=new De,a.position.set(0,1.22,-.52),e.add(a);const M=new B(new $e(.028,.02,.72,5),h);M.position.y=-.34,a.add(M),n(a,t(4864038,.95),.13,.2,.13,0,-.72,0)}else if(i==="pig"){const h=t(14919055,.75),d=t(9071192,.8);r=[s(h,d,-.28,.18,.36,.18,.18,.055),s(h,d,.28,.18,.36,.18,.18,.055),s(h,d,-.28,-.18,.36,.18,.18,.055),s(h,d,.28,-.18,.36,.18,.18,.055)],n(e,h,1.08,.74,.7,0,.54,0),o=new De,o.position.set(0,.58,.34),e.add(o),n(o,h,.52,.46,.48,0,0,.12);const c=new B(new $e(.115,.115,.1,10),t(13732470,.7));c.rotation.x=Math.PI/2,c.position.set(0,-.03,.38),o.add(c),[-1,1].forEach(p=>{const _=new B(new jt(.09,.19,5),h);_.position.set(.16*p,.26,.06),_.rotation.x=-.3,_.rotation.z=-.15*p,o.add(_);const M=new B(new Mt(.024,6,6),t(1907222,.4));M.position.set(.17*p,.08,.3),o.add(M)});const f=new B(new Pd(.085,.018,5,10,Math.PI*1.5),h);f.position.set(0,.68,-.4),f.rotation.y=Math.PI/2,e.add(f),a=new De,a.position.set(0,.68,-.4),e.add(a),a.add(f),f.position.set(0,0,0)}else if(i==="horse"){const h=t(9134659,.8),d=t(4862496,.95),c=t(3814186,.8);r=[s(h,c,-.6,.24,.94,.49,.45,.065),s(h,c,.6,.24,.94,.49,.45,.065),s(h,c,-.6,-.24,.94,.49,.45,.065),s(h,c,.6,-.24,.94,.49,.45,.065)],n(e,h,1.92,1.02,.84,0,1.14,0),o=new De,o.position.set(0,1.32,.78),o.rotation.x=.55,e.add(o);const f=new B(new $e(.17,.24,.85,10),h);f.position.y=.36,f.castShadow=!0,o.add(f);const p=new B(new oe(.09,.85,.2),d);p.position.set(0,.38,-.2),o.add(p);const _=new De;_.position.y=.8,o.add(_);const M=new B(new $e(.13,.09,.62,9),h);M.rotation.x=Math.PI/2-.35,M.position.set(0,-.05,.22),M.castShadow=!0,_.add(M),[-1,1].forEach(v=>{const T=new B(new jt(.055,.2,5),h);T.position.set(.11*v,.14,-.05),_.add(T);const A=new B(new Mt(.026,6,6),t(1907222,.4));A.position.set(.115*v,.02,.16),_.add(A)}),a=new De,a.position.set(0,1.3,-.95),e.add(a);const g=new B(new oe(.13,.85,.13),d);g.position.y=-.4,g.rotation.x=-.15,a.add(g)}else if(i==="dog"){const h=t(11570007,.85),d=t(7229750,.9),c=t(6112816,.85);r=[s(h,c,-.24,.15,.32,.16,.16,.042),s(h,c,.24,.15,.32,.16,.16,.042),s(h,c,-.24,-.15,.32,.16,.16,.042),s(h,c,.24,-.15,.32,.16,.16,.042)],n(e,h,.88,.52,.47,0,.44,0),o=new De,o.position.set(0,.54,.36),e.add(o),n(o,h,.44,.4,.42,0,.04,.08),n(o,d,.22,.17,.2,0,-.02,.3),[-1,1].forEach(p=>{const _=new B(new oe(.09,.24,.045),d);_.position.set(.19*p,.1,.02),_.rotation.z=.28*p,o.add(_);const M=new B(new Mt(.024,6,6),t(1907222,.4));M.position.set(.13*p,.1,.24),o.add(M)}),a=new De,a.position.set(0,.56,-.42),e.add(a);const f=new B(new $e(.028,.018,.36,5),h);f.position.y=.14,f.rotation.x=.5,a.add(f),a.rotation.x=-.7}const l={legs:r,neck:o,tail:a};return e.rig=l,e}function P2(i,e,t=.5){if(!i||!i.legs)return;const n=Math.sin(e),s=Math.sin(e+Math.PI);i.legs[0].hip.rotation.x=n*t,i.legs[3].hip.rotation.x=n*t,i.legs[1].hip.rotation.x=s*t,i.legs[2].hip.rotation.x=s*t,i.legs[0].knee.rotation.x=Math.max(0,Math.sin(e-1.1))*t*.7,i.legs[3].knee.rotation.x=Math.max(0,Math.sin(e-1.1))*t*.7,i.legs[1].knee.rotation.x=Math.max(0,Math.sin(e+Math.PI-1.1))*t*.7,i.legs[2].knee.rotation.x=Math.max(0,Math.sin(e+Math.PI-1.1))*t*.7}function y_(i){!i||!i.legs||i.legs.forEach(e=>{e.hip.rotation.x*=.85,e.knee.rotation.x*=.85})}function I2(i,e){const t=e*.001;sa.forEach(n=>{const s=n.rig;if(s){if(y_(s),s.neck&&n.kind!=="dog"){const r=Math.sin(t*.3+n.seed*3.1)>.15,o=r?n.kind==="pig"?.35:.62:.04;s.neck.rotation.x+=(o-s.neck.rotation.x)*Math.min(1,i*1.6),s.neck.rotation.y=Math.sin(t*.3+n.seed*5)*(r?.06:.22)}s.tail&&(n.kind==="dog"?s.tail.rotation.y=Math.sin(t*7+n.seed*4)*.45:(n.kind==="cow"||n.kind==="horse")&&(s.tail.rotation.z=Math.sin(t*2+n.seed*4)*.28))}})}function af(i){const e=new De;e.userData.cropKey=i;const t=(l,h=.9)=>new Q({color:l,roughness:h}),n=t(5143858),s=t(6525247),r=t(6130236),o=[[-.45,-.4],[.45,-.4],[-.45,.4],[.45,.4],[0,0]],a=(l,h,d,c,f,p=.75)=>{const _=new B(new Mt(h,8,7),l);return _.position.set(d,c,f),_.scale.y=p,_.castShadow=!0,e.add(_),_};if(i==="ble"||i==="orge"){const l=t(i==="ble"?14264380:12168270,.85),h=t(i==="ble"?14923854:13286752,.85);for(let d=0;d<9;d++){const c=-.6+d%3*.6,f=-.5+Math.floor(d/3)*.5;for(let p=0;p<3;p++){const _=new B(new $e(.016,.022,1.05,5),l);_.position.set(c+(p-1)*.07,.52,f+p%2*.06),_.rotation.z=(p-1)*.06,e.add(_);const M=new B(new Mt(.05,6,8),h);M.scale.y=2.4,M.position.set(c+(p-1)*.1,1.12,f+p%2*.06),e.add(M)}}}else if(i==="mais")o.forEach(([l,h])=>{const d=new B(new $e(.035,.05,1.7,6),r);d.position.set(l,.85,h),d.castShadow=!0,e.add(d);for(let f=0;f<4;f++){const p=new B(new oe(.09,.5,.02),n);p.position.set(l+Math.sin(f*1.7)*.16,.6+f*.3,h+Math.cos(f*1.7)*.16),p.rotation.set(.7,f*1.7,0),e.add(p)}const c=new B(new $e(.06,.075,.3,7),t(15911228,.8));c.position.set(l+.13,1.05,h),c.rotation.z=.5,e.add(c)});else if(i==="tomates"){const l=t(14040106,.5);o.slice(0,4).forEach(([h,d])=>{const c=new B(new $e(.03,.04,.8,6),r);c.position.set(h,.4,d),e.add(c),a(n,.34,h,.72,d),a(s,.26,h+.14,.9,d+.08),[[.2,.62,.14],[-.18,.55,.1],[.05,.8,-.18]].forEach(([f,p,_])=>a(l,.085,h+f,p,d+_,1))})}else if(i==="carottes"){const l=t(14711594,.7);o.forEach(([h,d])=>{a(t(7031340,1),.3,h,.06,d,.45);for(let c=0;c<4;c++){const f=new B(new jt(.045,.42,5),s);f.position.set(h+(c-1.5)*.06,.3,d+(c%2-.5)*.08),f.rotation.z=(c-1.5)*.18,e.add(f)}a(l,.07,h,.14,d,.8)})}else i==="pdt"?o.forEach(([l,h])=>{a(t(7031340,1),.34,l,.05,h,.4),a(n,.3,l,.34,h),a(s,.22,l+.15,.46,h+.1)}):i==="courges"?o.slice(0,3).forEach(([l,h],d)=>{a(n,.42,l,.2,h,.4),a(s,.34,l+.2,.24,h+.15,.4),d<2&&a(t(14711594,.65),.21,l+.25,.14,h-.15,.85)}):o.forEach(([l,h])=>{a(s,.24,l,.14,h,.6),a(t(9420634,.85),.17,l+.05,.2,h+.04,.65)});return e}function x_(i,e,t){e&&i.remove(e);const n=af(t);return n.position.y=.24,n.scale.set(.01,.01,.01),i.add(n),n}function tr(){qs.forEach(i=>Ue.remove(i.group)),qs.length=0,m.survivors.forEach((i,e)=>{const t=new De,n=e/m.survivors.length*Math.PI*2;t.position.set(1.2+Math.cos(n)*2.4,0,5.2+Math.sin(n)*2),i.stage==="bebe"?t.scale.setScalar(.55):i.stage==="enfant"&&t.scale.setScalar(.75),t.userData={kind:"survivor",extra:{id:i.id}};const s=new B(new Rd(.38,.52,16),new Pn({color:Ic(i.role),side:Gn}));s.rotation.x=-Math.PI/2,s.position.y=.05,t.add(s);const r=g_(i.role,i.modelIdx||0,!1);i.stage==="bebe"?r.group.scale.setScalar(.55):i.stage==="enfant"&&r.group.scale.setScalar(.78),t.add(r.group),Ue.add(t),ai(t,"survivor",{id:i.id}),qs.push({data:i,group:t,rig:r.rig,badge:s,cd:Math.random()*.6,workTimer:0,phase:Math.random()*6,task:null})})}tr();pf();function L2(i){const e=qs.find(t=>t.data.id===i.id);e&&e.badge.material.color.setHex(Ic(i.role))}function lf(i){if(!i)return;rc.setText(`🏠 Maison • niv. ${Math.max(1,Math.min(8,i.houseLv||1))}`),oc.setText(`🔫 Armurerie • niv. ${Math.max(1,Math.min(6,i.gunLv||1))}`),ir.forEach(s=>{var r,o,a;s.label&&s.data&&(s.data.state==="building"||s.data.upgrading?s.label.setText(`🔨 Chantier ${Math.floor((s.data.buildP||0)*100)}% — ${((r=$i[s.data.kind])==null?void 0:r.label)||s.data.kind}`):s.label.setText(`${((o=$i[s.data.kind])==null?void 0:o.icon)||""} ${((a=$i[s.data.kind])==null?void 0:a.label)||s.data.kind} • niv. ${s.data.level||1}`))});const e=Math.max(1,Math.min(8,i.houseLv||1)),t=Math.max(1,Math.min(6,i.gunLv||1)),n=Math.max(1,Math.min(4,i.turretLv||1));rt.userData._appliedLv!==e&&(rt.userData._appliedLv=e,[...rt.children].forEach(s=>rt.remove(s)),rt.add(rf(e)),rt.add(rc),ai(rt,"house")),Bt.userData._appliedLv!==t&&(Bt.userData._appliedLv=t,[...Bt.children].forEach(s=>Bt.remove(s)),Bt.add(p_(t)),Bt.add(oc),ai(Bt,"armory")),or.forEach(s=>{const r=s.g;r&&r.userData._appliedLv!==n&&(r.userData._appliedLv=n,[...r.children].forEach(o=>r.remove(o)),r.add(m_(n)),ai(r,"turret",r.userData.extra))})}const nr=[];m.plots.forEach((i,e)=>{const t=e%2,n=Math.floor(e/2),s=new De;s.position.set(i.x??-5.8+t*2.8,0,i.z??2.2+n*2.8);const r=new Q({color:i.unlocked?4928803:2765094}),o=new B(new oe(1.75,.24,1.85),r);o.position.y=.12,o.receiveShadow=!0;const a=af(i.crop||"salades");a.position.y=.24,a.scale.set(.01,.01,.01),s.add(o,a);const l=Ca(2.7);l.position.y=1.65,s.add(l),Ue.add(s),ai(s,"plot",{idx:e}),nr.push({g:s,soil:o,plant:a,label:l})});function ac(){m.plots.forEach((i,e)=>{const t=nr[e];if(!t)return;const n=1+((i.sizeLv||1)-1)*.28;if(t.soil.scale.set(n,1,n),t.soil.material.color.setHex(i.unlocked?4928803:2765094),t.soil.material.transparent=!i.unlocked,t.soil.material.opacity=i.unlocked?1:.45,t.label){const s=i.crop?Zt[i.crop]:null;t.label.setText(i.unlocked?s?`${s.icon} ${s.label}`:`Parcelle ${e+1}`:`Parcelle ${e+1} 🔒`)}})}ac();const Yt=new De;Yt.position.set(6.2,0,2.5);var yg;(yg=m.basePos)!=null&&yg.farm&&Yt.position.set(m.basePos.farm.x,0,m.basePos.farm.z);Yt.userData={kind:"farm"};const Lc=new B(new oe(4.4,.14,3.6),new Q({color:4866604,roughness:.95}));Lc.position.y=.07;Lc.receiveShadow=!0;Yt.add(Lc);const M_=new Q({color:7229750,roughness:.88}),cf=new De;[[0,-1.75,4.4,.18,0],[0,1.75,4.4,.18,0],[-2.15,0,3.5,.18,Math.PI/2],[2.15,0,3.5,.18,Math.PI/2]].forEach(([i,e,t,n,s])=>{const r=new B(new oe(t,.65,n),M_);r.position.set(i,.45,e),r.rotation.y=s,r.castShadow=!0,cf.add(r)});Yt.add(cf);const Qu=new De;Yt.add(Qu);Ue.add(Yt);const hf=Ca(3.6);hf.position.y=3.1;hf.setText("🐄 Élevage");Yt.add(hf);ai(Yt,"farm");function D2(){const i=1+((m.farm.penLv||1)-1)*.22;Lc.scale.set(i,1,i),cf.scale.set(i,1,i)}function Hs(){D2(),v_(),Qu.clear();const i=m.farm,e=2+(i.penLv-1)*2,t=1+(i.penLv-1)*2,n=(i.penLv-1)*2,s=(i.penLv-1)*1;[...Array.from({length:Math.min(e,i.sheep)},(o,a)=>({kind:"sheep",color:15262936,size:1.05,x:-1.3+a%3*.85,z:-.9+Math.floor(a/3)*.85})),...Array.from({length:Math.min(t,i.pigs)},(o,a)=>({kind:"pig",color:14258568,size:1.15,x:.7+a%2*.9,z:-.8+Math.floor(a/2)*.9})),...Array.from({length:Math.min(n,i.cows)},(o,a)=>({kind:"cow",color:14078660,size:1.5,x:-1.1+a*1.2,z:.95})),...Array.from({length:Math.min(s,i.horses)},(o,a)=>({kind:"horse",color:9134659,size:1.6,x:-.4+a*1.2,z:-.1}))].forEach((o,a)=>{const l=new De;l.position.set(o.x,.14,o.z),l.rotation.y=a*.85;const h=new B(new oe(o.size*.7,o.size*.5,o.size*.45),new Q({color:o.color,roughness:.85}));h.position.y=o.size*.25,h.castShadow=!0,l.add(h),l.remove(h);const d=of(o.kind);l.add(d),__(d,o.kind),Qu.add(l)})}Hs();const ir=new Map;function N2(i){const e=er.indexOf(i);e!==-1&&er.splice(e,1)}function ug(i=3.6,e=3.6,t=3.2){const n=new De,s=new Q({map:Ms,color:11570522,roughness:.95}),r=i/2,o=e/2;[[-r,-o],[r,-o],[-r,o],[r,o]].forEach(([l,h])=>{const d=new B(new oe(.14,t,.14),s);d.position.set(l,t/2,h),d.castShadow=!0,n.add(d)}),[.55,1].forEach(l=>{const h=t*l,d=new B(new oe(i+.15,.1,.1),s);d.position.set(0,h,-o),n.add(d);const c=d.clone();c.position.z=o,n.add(c);const f=new B(new oe(.1,.1,e+.15),s);f.position.set(-r,h,0),n.add(f);const p=f.clone();p.position.x=r,n.add(p)});const a=new B(new oe(i*.9,.07,.5),s);return a.position.set(0,t*.55+.06,o+.12),a.rotation.y=.2,n.add(a),n}const U2={watchtower:[3.4,3.4,5.6],turret:[3,3,2.6],cabane:[4.2,3.6,3.4],farm:[4.4,3.8,2.6],plot:[2.4,2.4,1.8],road:[2.6,2.6,1.6]};function w_(i){const e=new De;e.position.set(i.x,0,i.z),e.rotation.y=i.rotY||0;let t=null,n=null,s=null;const r=Ca(3.6);if(r.position.y=i.kind==="watchtower"?7:i.kind==="turret"?3.6:i.kind==="plot"||i.kind==="farm"?2.2:3.2,e.add(r),i.kind==="plot"){const o=new B(new oe(1.75,.24,1.85),new Q({color:4928803}));o.position.y=.12,o.receiveShadow=!0,t=af(i.crop||"salades"),t.position.y=.24,t.scale.set(.01,.01,.01),e.add(o,t)}else if(i.kind==="farm"){const o=new B(new oe(3.8,.14,3.2),new Q({color:4866604,roughness:.95}));o.position.y=.07,o.receiveShadow=!0,e.add(o),[[0,-1.55,3.8,.16,0],[0,1.55,3.8,.16,0],[-1.85,0,3.1,.16,Math.PI/2],[1.85,0,3.1,.16,Math.PI/2]].forEach(([h,d,c,f,p])=>{const _=new B(new oe(c,.55,f),M_);_.position.set(h,.4,d),_.rotation.y=p,_.castShadow=!0,e.add(_)});const a=new B(new oe(1.1,.65,.8),new Q({color:15262936}));a.position.set(-.6,.45,0),a.castShadow=!0,e.add(a),e.remove(a);const l=of("sheep");e.add(l),__(l,"sheep","custom"),ai(e,"custom",{id:i.id})}else if(i.kind==="turret"){const o=new B(new $e(1.2,1.4,.28,12),Ku);o.position.y=.14,o.receiveShadow=!0,e.add(o);const a=new Q({color:10851182,roughness:1});for(let g=0;g<7;g++){const v=g/7*Math.PI*1.5-Math.PI*.75;[.3,.62].forEach(T=>{const A=new B(new Mt(.34,7,6),a);A.position.set(Math.sin(v)*.95,T,Math.cos(v)*.95),A.scale.set(1.15,.55,.8),A.rotation.y=v,A.castShadow=!0,e.add(A)})}const l=new Q({color:2829102,metalness:.65,roughness:.35}),h=new Q({color:3816768,metalness:.5,roughness:.5});[[-.4,-.3],[.4,-.3],[0,.45]].forEach(([g,v])=>{const T=new B(new $e(.045,.045,1,6),h);T.position.set(g*.8,.55,v*.8),T.rotation.z=g*.5,T.rotation.x=-v*.5,e.add(T)});const d=new B(new oe(.34,.3,1.05),l);d.position.y=1.12,d.castShadow=!0;const c=new B(new $e(.05,.055,.95,8),l);c.rotation.x=Math.PI/2,c.position.set(0,1.16,.95);const f=new B(new $e(.085,.085,.22,8),l);f.rotation.x=Math.PI/2,f.position.set(0,1.16,1.45);const p=new B(new oe(.06,.16,.06),l);p.position.set(0,1.36,.15);const _=new B(new oe(.42,.3,.55),new Q({color:5595455,metalness:.3,roughness:.6}));_.position.set(.45,.95,-.1),_.castShadow=!0;const M=new B(new oe(.95,.6,.06),new Q({color:4869957,metalness:.55,roughness:.45}));M.position.set(0,1.05,.62),M.rotation.x=-.12,e.add(d,c,f,p,_,M)}else if(i.kind==="market"){const o=new B(new oe(2.4,1.1,1.6),new Q({color:9070660,roughness:.9}));o.position.y=.55,o.castShadow=!0;const a=new B(new oe(2.8,.14,2.1),new Q({color:12076334,roughness:.8}));a.position.y=1.75,a.rotation.z=.08,a.castShadow=!0;const l=new B(new oe(.12,1.8,.12),Ku);l.position.set(-1.25,.9,.9);const h=l.clone();h.position.x=1.25,e.add(o,a,l,h)}else if(i.kind==="bakery"){const o=new B(new oe(2.5,1.7,2),new Q({color:10254932,roughness:.9}));o.position.y=.85,o.castShadow=!0;const a=new B(new jt(2,.9,4),new Q({color:7226928}));a.position.y=2.15,a.rotation.y=Math.PI/4,a.castShadow=!0;const l=new B(new oe(.4,1,.4),new Q({color:6051408}));l.position.set(.7,2.4,.4),l.castShadow=!0,e.add(o,a,l)}else if(i.kind==="cuisine"){const o=new B(new oe(2.4,1.5,1.9),new Q({color:8019006,roughness:.9}));o.position.y=.75,o.castShadow=!0;const a=new B(new $e(.55,.45,.6,10),new Q({color:3947580,metalness:.5}));a.position.set(.4,1.8,0),a.castShadow=!0;const l=new B(new Mt(.28,8,6),new Q({color:16743214,emissive:14241540,emissiveIntensity:.9}));l.position.set(.4,1.45,0),e.add(o,a,l)}else if(i.kind==="infirmary"){const o=new B(new oe(2.5,1.8,2),new Q({color:15263455,roughness:.85}));o.position.y=.9,o.castShadow=!0;const a=new Q({color:13904683,emissive:9180180,emissiveIntensity:.5}),l=new B(new oe(.28,.95,.1),a);l.position.set(0,1.35,1.03);const h=new B(new oe(.95,.28,.1),a);h.position.set(0,1.35,1.03);const d=new B(new oe(2.7,.16,2.2),new Q({color:12076334}));d.position.y=1.9,e.add(o,l,h,d)}else if(i.kind==="chenil"){const o=new B(new oe(3.2,.14,2.8),new Q({color:4866604,roughness:.95}));o.position.y=.07,o.receiveShadow=!0;const a=new B(new oe(1.2,.9,1.1),new Q({color:9067060,roughness:.9}));a.position.set(-.8,.45,-.6),a.castShadow=!0;const l=new B(new jt(1.05,.5,4),new Q({color:7226928}));l.position.set(-.8,1.15,-.6),l.rotation.y=Math.PI/4;const h=new B(new $e(.32,.24,.18,10),new Q({color:12076334}));h.position.set(.9,.16,.7),e.add(o,a,l,h)}else if(i.kind==="watchtower"){const o=new Q({color:7229750,roughness:.9});[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(([h,d])=>{const c=new B(new oe(.22,4.4,.22),o);c.position.set(h,2.2,d),c.castShadow=!0,e.add(c)});const a=new B(new oe(2.3,1.1,2.3),new Q({color:8217160,roughness:.9}));a.position.y=4.9,a.castShadow=!0;const l=new B(new jt(1.9,.8,4),new Q({color:5522218}));l.position.y=5.85,l.rotation.y=Math.PI/4,l.castShadow=!0,e.add(a,l)}else if(i.kind==="traps"){const o=new B(new oe(2.4,.1,2.4),new Q({color:3817269,roughness:1}));o.position.y=.05,o.receiveShadow=!0,e.add(o);const a=new Q({color:12172996,metalness:.7,roughness:.4});for(let l=-.8;l<=.8;l+=.55)for(let h=-.8;h<=.8;h+=.55){const d=new B(new jt(.11,.5,5),a);d.position.set(l,.32,h),e.add(d)}}else if(i.kind==="spotlight"){const o=new B(new $e(.09,.13,3.4,8),new Q({color:5001559,metalness:.6,roughness:.5}));o.position.y=1.7,o.castShadow=!0;const a=new B(new oe(.55,.4,.4),new Q({color:16767309,emissive:16758062,emissiveIntensity:.7}));a.position.y=3.5;const l=new _o(16767392,0,13);l.position.y=3.4,e.add(o,a,l),n=l}else if(i.kind==="reservoir"){const o=new B(new $e(1.15,1.15,2.3,14),new Q({color:8230054,metalness:.4,roughness:.5}));o.position.y=1.15,o.castShadow=!0;const a=new B(new jt(1.25,.5,14),new Q({color:5531770}));a.position.y=2.55,e.add(o,a)}else if(i.kind==="purificateur"){const o=new B(new oe(1.9,1.2,1.4),new Q({color:14542056,roughness:.6}));o.position.y=.6,o.castShadow=!0;const a=new Q({color:3042724,metalness:.5,roughness:.4}),l=new B(new $e(.12,.12,1.6,8),a);l.rotation.z=Math.PI/2,l.position.set(0,1.35,-.4);const h=new B(new Mt(.3,8,8),new Q({color:4169688,emissive:1728396,emissiveIntensity:.6}));h.position.set(0,1.75,.3),h.scale.y=1.3,e.add(o,l,h)}else if(i.kind==="recuperateur"){const o=new B(new $e(.55,.5,1.1,10),new Q({color:3042724,roughness:.7}));o.position.y=.55,o.castShadow=!0;const a=new B(new jt(.85,.5,10,1,!0),new Q({color:10336454,side:Gn}));a.rotation.x=Math.PI,a.position.y=1.35,e.add(o,a)}else if(i.kind==="solaire"){const o=new B(new oe(.18,1,.18),new Q({color:5001559,metalness:.5}));o.position.y=.5;const a=new B(new oe(2.3,.08,1.6),new Q({color:1916782,metalness:.7,roughness:.25}));a.position.y=1.15,a.rotation.x=-.5,a.castShadow=!0,e.add(o,a)}else if(i.kind==="eolienne"){const o=new B(new $e(.11,.17,5.2,8),new Q({color:14211288,roughness:.5,metalness:.3}));o.position.y=2.6,o.castShadow=!0,e.add(o);const a=new De;a.position.set(0,5.2,.25);const l=new Q({color:15263976,roughness:.4});for(let h=0;h<3;h++){const d=new B(new oe(.16,1.5,.05),l);d.position.y=.75;const c=new De;c.rotation.z=h/3*Math.PI*2,c.add(d),a.add(c)}e.add(a),s=a}else if(i.kind==="batterie"){const o=new B(new oe(1.5,1.1,.9),new Q({color:2896182,roughness:.6,metalness:.3}));o.position.y=.55,o.castShadow=!0;const a=new B(new oe(1.52,.22,.92),new Q({color:5494633,emissive:1931822,emissiveIntensity:.7}));a.position.y=.95,e.add(o,a)}else if(i.kind==="cabane"){const o=rf(1+((i.level||1)-1)*.6);o.scale.setScalar(.8),e.add(o)}else if(i.kind==="road"){const o=new B(new oe(2.3,.07,2.3),new Q({color:5591114,roughness:1}));o.position.y=.035,o.receiveShadow=!0;const a=new B(new oe(.18,.075,2.3),new Q({color:10129790,roughness:1}));a.position.y=.038,e.add(o,a)}Ue.add(e),ai(e,"custom",{id:i.id}),ir.set(i.id,{data:i,group:e,plant:t,light:n,blades:s,label:r,cooldown:0})}function Ra(){v_("custom"),ir.forEach(i=>{Ue.remove(i.group),i.scaffold&&(Ue.remove(i.scaffold),i.scaffold=null),N2(i.group)}),ir.clear(),m.customBuildings.forEach(w_)}Ra();const Ft=[],Fi=[];let Yr=0,zl=0;function O2(){if(Ft.length>=28)return;const i=Math.random()*Math.PI*2,e=20+Math.random()*5,t=new De,n=new B(new oe(.75,1.5,.55),new Q({color:6061138}));n.position.y=.75,n.castShadow=!0,t.add(n),t.position.set(Math.cos(i)*e,0,Math.sin(i)*e),Ue.add(t);const s=g_("guard",Math.floor(Math.random()*6),!0);t.remove(n),t.add(s.group),Ft.push({mesh:t,group:t,rig:s.rig,zombie:!0,moving:!1,working:null,speedNow:0,hp:30+m.wave*5,speed:1.4+Math.min(1.6,m.wave*.05),atkCd:0,phase:Math.random()*6})}function S_(){Yr=Math.min(24,3+Math.round(m.wave*.7)),zl=0,pe("Système",`Vague ${m.wave} lancée (${Yr} zombies).`)}function ra(i,e,t=16765286){if(Fi.length>40)return;const n=new _c(new nn().setFromPoints([i,e]),new Sd({color:t}));Ue.add(n),Fi.push({line:n,life:.12})}const uf=[1,4,7,10,13,16,19,22];let lc=!1,b_=null;function cc(i){const e=t=>String(t).padStart(2,"0");return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`}function _a(i,e){return`${cc(i)}@${e}`}function va(i,e){const t=new Date(i);return t.setHours(e,0,0,0),t}function Dc(i){let e=null;for(const t of uf){const n=va(i,t);n<=i&&(e={h:t,t:n})}if(!e){const t=new Date(i);t.setDate(t.getDate()-1),e={h:22,t:va(t,22)}}return e}function df(i){for(const t of uf){const n=va(i,t);if(n>i)return{h:t,t:n}}const e=new Date(i);return e.setDate(e.getDate()+1),{h:1,t:va(e,1)}}function E_(){const i=new Date,e=Dc(i);return m.lastAttackSlot!==_a(e.t,e.h)?i:df(i).t}function T_(){const i=new Date;m.lastDayStr&&cc(i)!==m.lastDayStr&&(m.lastDayStr=cc(i),m.day++,pe("Système",`☀️ Jour ${m.day} — un nouveau jour commence au village.`),V2(),Ie());const e=Dc(i),t=_a(e.t,e.h);m.lastAttackSlot!==t&&!lc&&Ft.length===0&&Yr===0&&(i-e.t<45*6e4?(lc=!0,b_=t,m.pendingDaily=t,Ie(),pe("Système",`🧟 Attaque de ${e.h}h00 ! Les zombies arrivent (Vague ${m.wave}) !`),S_()):(m.lastAttackSlot=t,Ie()))}setInterval(T_,1e3);function k2(){const i=8+Math.round(m.wave*.8);if(m.def>=i)return m.def-=i,m.gold+=40,m.scrap+=4,"repelled";const e=i-m.def;return m.def=0,m.hp-=e,m.hp<=0?(m.hp=25,m.gold-=Math.floor(m.gold*.2),m.food-=Math.floor(m.food*.2),"pillaged"):"repelled"}function F2(){const i=new Date;if(m.lastDayStr||(m.lastDayStr=cc(i),Ie()),m.pendingDaily&&!String(m.pendingDaily).includes("@")&&(m.pendingDaily=null),m.lastAttackSlot===null||m.lastAttackSlot===void 0){const o=Dc(i);m.lastAttackSlot=_a(o.t,o.h),Ie()}m.pendingDaily&&m.lastAttackSlot!==m.pendingDaily&&(m.lastAttackSlot=m.pendingDaily,m.pendingDaily=null,Ie(),pe("Système","Le camp a tenu pendant ton absence (attaque interrompue comptée)."));const[e,t]=String(m.lastAttackSlot).split("@"),n=va(new Date(e+"T12:00:00"),parseInt(t,10)||0),s=[];for(let o=new Date(n.getTime()+36e5);o<=i;o=new Date(o.getTime()+36e5))uf.includes(o.getHours())&&s.push(new Date(o));const r=s.filter(o=>i-o>=45*6e4).slice(-6);if(r.length){let o=0,a=0;for(const l of r)k2()==="pillaged"?a++:o++,m.wave++,m.lastAttackSlot=_a(l,l.getHours());Ie(),pe("Système",`Pendant ton absence : ${r.length} attaque(s) — ${o} repoussée(s), ${a} avec pillage. Le camp tient toujours.`)}T_()}const B2=["Nina","Hugo","Emma","Louis","Chloé","Nathan","Jade","Raphaël","Lina","Maël","Zoé","Théo","Mila","Ethan"],z2=["P’tit Louis","Rose","Gabin","Alba","Marius","Céleste","Oscar","Léonie","Basille","Agathe"];let zh=0;function ff(){if(m.pendingArrival)return!1;const i=bs()-m.survivors.length;if(i<=0)return!1;const e=i>=4&&ic()>=70&&li()>=25?2:1;if((m.arrivalsToday||0)>=e||li()<10||ic()<50)return!1;const t=B2.filter(s=>!m.survivors.some(r=>r.name===s));if(!t.length)return!1;const n=t[Math.floor(Math.random()*t.length)];return m.pendingArrival={name:n,modelIdx:Math.floor(Math.random()*6)},m.arrivalsToday=(m.arrivalsToday||0)+1,m.lastArrivalDay=m.day,pe("Village",`🚶 ${n} arrive aux portes du camp et demande à vous rejoindre ! Ouvre l'onglet 👥 Habitants pour accepter ou refuser.`),Ie(),!0}function V2(){m.arrivalsToday=0;let i=!1;if(m.survivors.forEach(t=>{t.stage==="bebe"?(t.ageDays=(t.ageDays||0)+1,t.ageDays>=2&&(t.stage="enfant",t.ageDays=0,i=!0,pe("Village",`👶 ${t.name} grandit : c'est maintenant un enfant du village.`))):t.stage==="enfant"&&(t.ageDays=(t.ageDays||0)+1,t.ageDays>=3&&(t.stage="adulte",t.ageDays=0,t.role="garden",i=!0,pe("Village",`🎉 ${t.name} devient adulte et prend le métier de Fermier !`)))}),i&&tr(),m.survivors.filter(t=>!t.stage||t.stage==="adulte").length>=2&&li()>=15&&m.survivors.length<14&&Math.random()<.2){const t=z2.filter(s=>!m.survivors.some(r=>r.name===s)),n=t.length?t[Math.floor(Math.random()*t.length)]:`Bébé du Jour ${m.day}`;m.survivors.push({id:"bb"+Date.now(),name:n,role:"garden",modelIdx:Math.floor(Math.random()*6),...Bi(),stage:"bebe",hunger:10,morale:90}),tr(),pe("Village",`🍼 Naissance au village : bienvenue à ${n} ! (bébé → enfant dans 2 jours → adulte dans 5 jours)`)}ff(),G2(),gf(),P_(),yf(),pf(),Ie()}function pf(){const i=m.survivors.filter(n=>(!n.stage||n.stage==="adulte")&&(n.health??100)>25);if(i.length<4)return;let e=!1;const t=(n,s,r)=>{if(m.roleLocks&&m.roleLocks[n]||i.some(d=>d.role===n))return;const o=i.filter(d=>d.role==="guard"),a=i.filter(d=>d.role==="garden"),l=o.length>=3?o[o.length-1]:a.length>=2?a[a.length-1]:null;if(!l)return;l.role=n,e=!0;const h={lumberjack:"Bûcheron",scavenger:"Ferrailleur",builder:"Constructeur",merchant:"Marchand",architect:"Architecte"}[n]||n;pe("Village",`${s} ${l.name} devient ${h} : ${r} (métier automatique — changeable dans l'onglet 👥 Habitants)`)};t("lumberjack","🪓","le village manquait de bois"),i.length>=5&&t("scavenger","🎒","personne ne partait en expédition chercher de la ferraille"),(m.customBuildings.some(n=>n.state==="building"||n.upgrading)||m.houseUp)&&t("builder","🔨","un chantier attendait un Constructeur pour avancer vite"),i.length>=7&&t("merchant","💰","personne ne vendait les surplus du Grenier pour faire rentrer l'or tout seul"),i.length>=8&&t("architect","📐","personne ne planifiait les améliorations du camp"),e&&(tr(),Ie())}function H2(){$2();const i=m.survivors.filter(r=>(!r.stage||r.stage==="adulte")&&(r.health??100)>25),e=Object.entries(m.stock).filter(([r,o])=>{var a;return o>0&&(((a=yn[r])==null?void 0:a.food)||0)>0}).length;m.survivors.forEach(r=>{if(r.hunger=Math.min(100,(r.hunger??20)+(!r.stage||r.stage==="adulte"?.3:.22)),r.hunger>=65&&li()>0){const l=J0();l&&(r.hunger=Math.max(0,r.hunger-45),r.morale=Math.min(100,(r.morale??75)+(l==="repas"?5:1)))}r.hunger>=100?(r.health=Math.max(0,(r.health??100)-.5),r.morale=Math.max(0,(r.morale??75)-.3)):r.hunger<55&&(r.health??100)<100&&(r.health=Math.min(100,r.health+.12)),m.thirst&&(r.health=Math.max(0,(r.health??100)-.25));let o=62+Math.min(24,e*4);m.thirst&&(o-=20),r.hunger>80?o-=25:r.hunger>60&&(o-=10),(r.health??100)<40&&(o-=15);const a=r.morale??75;r.morale=Math.max(0,Math.min(100,a+Math.max(-.25,Math.min(.25,o-a))))});const t=i.filter(r=>r.role==="healer");if(t.length){const r=m.survivors.filter(o=>(o.health??100)<100).sort((o,a)=>(o.health??100)-(a.health??100))[0];r&&(r.health=Math.min(100,r.health+(Xn("infirmary")?.9*(1+.25*Math.max(0,ed("infirmary")-1)):.3)*t.length),t.forEach(o=>xn(o,.04)))}const n=i.filter(r=>r.role==="builder");n.length&&m.def<Ln()&&(m.def=Math.min(Ln(),m.def+.4*n.length),n.forEach(r=>xn(r,.03)));const s=i.filter(r=>r.role==="cook");if(s.length&&Xn("cuisine")){m._cookT=(m._cookT||0)+1;const r=Math.max(8,Math.round(25/(1+.2*Math.max(0,ed("cuisine")-1))));m._cookT>=r&&(m.stock.viande||0)>=1&&(m.stock.carottes||0)>=1&&(m._cookT=0,m.stock.viande--,m.stock.carottes--,m.stock.repas=(m.stock.repas||0)+1,s.forEach(o=>xn(o,4)),pe("Cuisine","🍲 Un repas cuisiné est prêt (1 🍖 Viande + 1 🥕 Carotte) : mangé en priorité, moral en hausse !"))}zh++,zh>=60&&(zh=0,ff()),Ie()}function Ln(){var i,e;return([0,150,250,350][((i=m.palissade)==null?void 0:i.level)||1]||150)+((e=m.village)!=null&&e.cloture?50:0)+j2()*25}const A_={1:{gold:150,scrap:30,label:"Bois renforcé"},2:{gold:300,scrap:60,label:"Pierre et métal"}};let Vn=null;function C_(){const i=t=>{const n=(m.lots||[]).find(s=>s.id===t);return!!n&&n.state==="cleared"},e=[];return e.push([-12.2,-10.2,12.2,-10.2]),e.push([-12.2,10.2,-1.7,10.2],[1.7,10.2,12.2,10.2]),i("bois")?e.push([-12.2,10.2,-12.2,6],[-12.2,-6,-12.2,-10.2]):e.push([-12.2,10.2,-12.2,-10.2]),i("pre")?e.push([12.2,-10.2,12.2,-6],[12.2,6,12.2,10.2]):e.push([12.2,-10.2,12.2,10.2]),i("pre")&&(e.push([12.5,-6,20.5,-6],[20.5,6,12.5,6]),i("berge")||e.push([20.5,-6,20.5,6])),i("bois")&&(e.push([-20.5,-6,-12.5,-6],[-20.5,6,-12.5,6]),i("usine")||e.push([-20.5,-6,-20.5,6])),i("berge")&&e.push([21,-6,29,-6],[29,-6,29,6],[29,6,21,6]),i("bois")&&(e.push([-20.5,-6,-12.5,-6],[-20.5,6,-12.5,6]),i("usine")||e.push([-20.5,-6,-20.5,6])),i("usine")&&e.push([-29,-6,-21,-6],[-29,-6,-29,6],[-29,6,-21,6]),i("rive")&&(m.bridge?e.push([-8,-19,-1,-19],[1,-19,8,-19]):e.push([-8,-19,8,-19]),e.push([8,-19,8,-24],[8,-24,-8,-24],[-8,-24,-8,-19])),e}function Pa(){var t;Vn&&Ue.remove(Vn),Vn=new De;const i=((t=m.palissade)==null?void 0:t.level)||1,e=C_();if(i>=3){const n=new Q({color:9080208,roughness:.6,metalness:.55}),s=new Q({color:7303784,roughness:1}),r=new Q({color:5001559,metalness:.6,roughness:.5}),o=new Set;e.forEach(([a,l,h,d])=>{const c=Math.hypot(h-a,d-l),f=Math.atan2(d-l,h-a),p=new B(new oe(c,1.9,.22),n);p.position.set((a+h)/2,.95,(l+d)/2),p.rotation.y=-f,p.castShadow=!0,p.receiveShadow=!0,Vn.add(p);const _=new B(new oe(c,.16,.3),r);_.position.set((a+h)/2,1.98,(l+d)/2),_.rotation.y=-f,Vn.add(_),o.add(`${a},${l}`),o.add(`${h},${d}`)}),o.forEach(a=>{const[l,h]=a.split(",").map(Number),d=new B(new oe(.55,2.3,.55),s);d.position.set(l,1.15,h),d.castShadow=!0,Vn.add(d)})}else{const n=i===2?1.55:1.2,s=[14205078,13348998,14731426].map(h=>new Q({map:jd,color:h,roughness:.95})),r=new Q({map:Ms,color:11045214,roughness:.95}),o=new Q({map:Ms,color:10124370,roughness:.95});let a=0;const l=(h,d,c,f)=>{const p=Math.hypot(c-h,f-d),_=Math.floor(p/.34),M=Math.atan2(f-d,c-h);for(let v=0;v<=_;v++){const T=_?v/_:0,A=a*37%10/10*.09,R=new B(new oe(.3,n+A,.09),s[a%3]);R.position.set(h+(c-h)*T,(n+A)/2,d+(f-d)*T),R.rotation.y=-M,R.castShadow=!0,R.receiveShadow=!0,Vn.add(R),a++}[.38,n-.28].forEach(v=>{const T=new B(new oe(p,.13,.07),r);T.position.set((h+c)/2-Math.sin(M)*.09,v,(d+f)/2+Math.cos(M)*.09),T.rotation.y=-M,Vn.add(T)});const g=Math.max(1,Math.round(p/3.1));for(let v=0;v<=g;v++){const T=v/g,A=new B(new oe(.24,n+.3,.24),o);A.position.set(h+(c-h)*T,(n+.3)/2,d+(f-d)*T),A.castShadow=!0,Vn.add(A);const R=new B(new jt(.24,.22,4),o);R.position.set(A.position.x,n+.4,A.position.z),R.rotation.y=Math.PI/4,Vn.add(R)}};if(e.forEach(([h,d,c,f])=>l(h,d,c,f)),i===2){const h=new Q({color:10133668,metalness:.7,roughness:.4});[[-12.2,-10.2],[12.2,-10.2],[-12.2,10.2],[12.2,10.2]].forEach(([d,c])=>{const f=new B(new jt(.16,.5,6),h);f.position.set(d,n+.65,c),Vn.add(f)})}}Ue.add(Vn)}const hc={chiot:{label:"🐶 Chiot",size:.5,dps:0},garde:{label:"🐕 Chien de garde",size:.75,dps:4},combat:{label:"🐺 Chien de combat",size:.95,dps:10}},oa=[];function uc(){return m.customBuildings.filter(i=>i.kind==="chenil"&&i.state!=="building").reduce((i,e)=>i+2+(e.level||1),0)}function mf(){oa.forEach(i=>Ue.remove(i.group)),oa.length=0,m.dogs.forEach((i,e)=>{const t=new De,n=m.customBuildings.find(h=>h.kind==="chenil"),s=n?n.x:-6,r=n?n.z:-6;t.position.set(s+Math.cos(e*2.2)*1.6,0,r+Math.sin(e*2.2)*1.6);const o=new B(new oe(.55,.4,.35),new Q({color:10909768}));o.position.y=.25,o.castShadow=!0,t.add(o);const a=(hc[i.stage]||hc.chiot).size;t.remove(o);const l=of("dog");l.scale.setScalar(a/.85),t.add(l),Ue.add(t),oa.push({data:i,group:t,rig:l.rig,phase:Math.random()*6})})}function G2(){if(!m.dogs.length){m.dogsHungry=!1;return}const i=m.dogs.length;if((m.stock.viande||0)>=i)m.stock.viande-=i,m.dogsHungry=!1;else{m.dogsHungry||pe("Chenil",`⚠️ Pas assez de 🍖 Viande au Grenier pour nourrir les ${i} chien(s) : ils ne progressent pas et ne défendent pas aujourd'hui.`),m.dogsHungry=!0;return}const e=m.survivors.some(n=>n.role==="trainer"&&(!n.stage||n.stage==="adulte"));let t=!1;m.dogs.forEach(n=>{n.ageDays=(n.ageDays||0)+1,n.stage==="chiot"&&n.ageDays>=1?(n.stage="garde",n.ageDays=0,t=!0,pe("Chenil","🐕 Un chiot devient Chien de garde : il commence à défendre le camp !")):n.stage==="garde"&&n.ageDays>=(e?1:2)&&(n.stage="combat",n.ageDays=0,t=!0,pe("Chenil","🐺 Un chien de garde devient Chien de combat : dégâts doublés !"))}),t&&mf()}function R_(){const i=new Date().getHours();return i>=19||i<7}function Vi(i){return(i==null?void 0:i.level)||1}function ed(i){return m.customBuildings.filter(e=>e.kind===i).reduce((e,t)=>Math.max(e,Vi(t)),0)}function dg(){var e,t,n,s;let i=(e=m.village)!=null&&e.arrosage?1.25:1;return R_()&&!((t=m.village)!=null&&t.serre)&&(i*=.5),m.weather==="Pluie"&&(i*=1.15),(((n=m.water)==null?void 0:n.brute)||0)+(((s=m.water)==null?void 0:s.potable)||0)<=0&&(i*=.25),i}const td=[{key:"arrosage",label:"💧 Arrosage",desc:"Les cultures poussent 25 % plus vite.",gold:150,scrap:0,wood:0},{key:"serre",label:"🌿 Serre",desc:"Les cultures poussent à pleine vitesse même la nuit réelle (sinon ×0,5).",gold:250,scrap:20,wood:0},{key:"haches",label:"🪓 Haches affûtées",desc:"Les Bûcherons rapportent 50 % de bois en plus.",gold:120,scrap:0,wood:0},{key:"cloture",label:"🧱 Clôture renforcée",desc:"+50 PV maximum pour la palissade.",gold:200,scrap:30,wood:10},{key:"grenier",label:"🧺 Grand Grenier",desc:"Prix de vente +10 % sur tout.",gold:180,scrap:0,wood:0},{key:"four",label:"🔥 Four amélioré",desc:"La Boulangerie produit 2× plus vite.",gold:160,scrap:0,wood:10},{key:"comptoir",label:"⚖️ Comptoir",desc:"Avec un Marché construit : prix de vente +15 %.",gold:220,scrap:0,wood:0},{key:"charrette",label:"🛒 Charrette",desc:"Les habitants se déplacent 15 % plus vite, partout.",gold:160,scrap:10,wood:15},{key:"ecole",label:"📚 École du village",desc:"Tous les habitants gagnent 50 % d'XP en plus : ils montent de niveau bien plus vite.",gold:200,scrap:0,wood:20},{key:"fondations",label:"🧱 Bonnes fondations",desc:"Tous les chantiers (constructions et améliorations) avancent 50 % plus vite.",gold:140,scrap:15,wood:25}],W2=[{type:"harvest",label:i=>`Récolter ${i} cultures`,targets:[4,6,8],rewardGold:40,rewardScrap:0},{type:"kill",label:i=>`Éliminer ${i} zombies`,targets:[8,12,16],rewardGold:50,rewardScrap:0},{type:"sellGold",label:i=>`Vendre pour ${i}🪙 au Grenier`,targets:[60,100,150],rewardGold:0,rewardScrap:8},{type:"wood",label:i=>`Rapporter ${i}🪵 de bois`,targets:[6,10,14],rewardGold:35,rewardScrap:0},{type:"build",label:i=>`Terminer ${i} chantier(s) (construction ou amélioration)`,targets:[1,2,3],rewardGold:50,rewardScrap:5},{type:"produce",label:i=>`Produire ${i} produits d'élevage`,targets:[4,6,8],rewardGold:30,rewardScrap:0}];function gf(){const i=[...W2].sort(()=>Math.random()-.5).slice(0,3);m.quests={day:m.day,list:i.map(e=>{const t=e.targets[Math.floor(Math.random()*e.targets.length)];return{type:e.type,label:e.label(t),target:t,progress:0,rewardGold:e.rewardGold,rewardScrap:e.rewardScrap,done:!1}})},pe("Village",`📜 Nouvelles quêtes du Jour ${m.day} : regarde l'onglet 🏡 Village !`)}function vi(i,e){if(!m.quests||m.quests.day!==m.day)return;let t=!1;m.quests.list.forEach(n=>{n.done||n.type!==i||(n.progress=Math.min(n.target,n.progress+e),t=!0,n.progress>=n.target&&(n.done=!0,m.gold+=n.rewardGold,m.scrap+=n.rewardScrap,pe("Village",`📜 Quête terminée : « ${n.label} » (+${n.rewardGold}🪙${n.rewardScrap?`, +${n.rewardScrap}⚙️`:""})`)))}),t&&Ie()}function ws(){As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");i.textContent="🏡 Village — Quêtes & Améliorations",(!m.quests||m.quests.day!==m.day)&&gf();const n=m.quests.list.map(s=>`${s.done?"✅":"🔸"} ${s.label} : ${Math.floor(s.progress)}/${s.target}`).join(" • ");e.textContent=`📜 Quêtes du Jour ${m.day} — ${n} • 🪵 Bois : ${m.wood||0} (les Bûcherons en rapportent de la forêt)`,t.innerHTML="",td.forEach(s=>{var l;const r=!!((l=m.village)!=null&&l[s.key]),o=document.createElement("div");o.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;";const a=document.createElement("span");if(a.style.fontSize="11px",a.textContent=`${s.label} — ${s.desc}`,o.appendChild(a),r){const h=document.createElement("span");h.textContent="✅",o.appendChild(h)}else{const h=document.createElement("button");h.className="btn btn-g",h.style.cssText="padding:4px 8px;font-size:11px;white-space:nowrap;",h.textContent=`${s.gold}🪙${s.scrap?` ${s.scrap}⚙️`:""}${s.wood?` ${s.wood}🪵`:""}`,h.onclick=()=>{m.gold<s.gold||m.scrap<s.scrap||(m.wood||0)<s.wood||(m.gold-=s.gold,m.scrap-=s.scrap,m.wood-=s.wood,m.village||(m.village={}),m.village[s.key]=!0,s.key==="cloture"&&(m.def=Math.min(Ln(),m.def+50)),Ie(),pe("Village",`🌳 Amélioration débloquée : ${s.label} !`),ws())},o.appendChild(h)}t.appendChild(o)}),q2(t)}const nd=[{name:"Soleil",icon:"☀️",w:.4},{name:"Nuageux",icon:"☁️",w:.25},{name:"Pluie",icon:"🌧️",w:.2},{name:"Vent",icon:"🌬️",w:.15}];function ya(){return(nd.find(i=>i.name===m.weather)||nd[0]).icon}function P_(){let i=Math.random(),e=0;for(const t of nd)if(e+=t.w,i<=e){m.weather=t.name;break}m.weatherDay=m.day,pe("Météo",`${ya()} Météo du Jour ${m.day} : ${m.weather}${m.weather==="Pluie"?" — les récupérateurs se remplissent et les cultures boivent toutes seules !":m.weather==="Vent"?" — les éoliennes tournent à plein !":""}`)}function dc(){return 50+40*m.customBuildings.filter(i=>i.kind==="reservoir"&&i.state!=="building").length}function aa(){return 50+40*m.customBuildings.filter(i=>i.kind==="batterie"&&i.state!=="building").length}function Tl(i){return m.customBuildings.filter(e=>e.kind===i&&e.state!=="building").reduce((e,t)=>e+1+.2*((t.level||1)-1),0)}let Vh=0,Al=0;function $2(){var _;m.water||(m.water={brute:15,potable:20}),m.energy||(m.energy={stock:20});const i=dc(),e=aa();m.water.brute=Math.min(i,m.water.brute+.06);const t=Tl("recuperateur");t>0&&(m.water.brute=Math.min(i,m.water.brute+(m.weather==="Pluie"?.15:.012)*t));const n=Tl("purificateur");if(n>0)for(m._purifT=(m._purifT||0)+.25*n;m._purifT>=1;)if(m._purifT-=1,m.water.brute>=1&&m.water.potable<i)m.water.brute-=1,m.water.potable+=1;else{m._purifT=0;break}const r=.006*m.survivors.length;m.water.potable>=r?(m.water.potable-=r,m.thirst=!1):(m.water.potable=0,m.thirst=!0,Vh++,Vh>=60&&(Vh=0,pe("Eau","⚠️ Plus d'eau potable ! Les habitants ont soif (santé et moral en baisse). Construis un Purificateur et puise à la rivière.")));const o=(m.farm.sheep||0)+(m.farm.pigs||0)+(m.farm.cows||0)+(m.farm.horses||0)+(m.farm.chickens||0),a=m.plots.filter(M=>M.unlocked&&M.state==="growing").length+m.customBuildings.filter(M=>M.kind==="plot"&&M.state==="growing").length;let l=.001*o+(m.weather==="Pluie"?0:.002*a);m.water.brute>=l?m.water.brute-=l:(l-=m.water.brute,m.water.brute=0,m.water.potable=Math.max(0,m.water.potable-l));const h=new Date().getHours(),d=h>=7&&h<19;let c=0;d&&(c+=.3*Tl("solaire")*(m.weather==="Pluie"?.4:m.weather==="Nuageux"?.6:1));const f={Vent:.35,Pluie:.2,Nuageux:.12,Soleil:.06}[m.weather||"Soleil"];c+=f*Tl("eolienne");let p=0;p+=.015*m.customBuildings.filter(M=>M.kind==="turret").length,Xn("infirmary")&&(p+=.02),Xn("cuisine")&&(p+=.02),R_()&&(p+=.06*m.customBuildings.filter(M=>M.kind==="spotlight").length,(_=m.village)!=null&&_.serre&&(p+=.03)),m.energy.stock=Math.max(0,Math.min(e,m.energy.stock+c-p)),m.energyNet=c-p,m.energyProd=c,m.energyCons=p,m.energy.stock<=0&&p>0?(Al++,Al>=90&&(Al=0,pe("Énergie","⚡ Plus d'électricité ! Les projecteurs s'éteignent. Ajoute panneaux solaires, éoliennes et batteries."))):Al=0}function id(){var r,o,a;As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");i.textContent="💧 Eau & Énergie";const n=m.energyNet||0;e.textContent=`${ya()} Météo du Jour ${m.day} : ${m.weather} • 🌊 Eau brute : ${Math.floor(((r=m.water)==null?void 0:r.brute)||0)}/${dc()} (rivière + pluie) • 💧 Eau potable : ${Math.floor(((o=m.water)==null?void 0:o.potable)||0)}/${dc()} (à boire — passe par un Purificateur !) • ⚡ Électricité : ${Math.floor(((a=m.energy)==null?void 0:a.stock)||0)}/${aa()} (bilan ${n>=0?"+":""}${n.toFixed(2)}/s)${m.thirst?" • ⚠️ LES HABITANTS ONT SOIF !":""}`,t.innerHTML="",["🌊 La rivière coule derrière le camp : les habitants y puisent de l'eau brute en continu. L'eau brute arrose cultures et animaux, mais elle rend malade si on la boit : seul le Purificateur la rend potable.","☀️ Panneaux solaires : produisent le jour réel (7h-19h), 0 la nuit — les éoliennes et les batteries prennent le relais. 🌬️ Éoliennes : produisent selon la météo (Vent ≫ Pluie > Nuageux > Soleil).","🔦 Consommateurs : projecteurs (la nuit), mitrailleuses posées, Cuisine, Infirmerie, Serre (la nuit). Sans courant, les projecteurs s'éteignent.","🏗️ Construis Réservoirs, Purificateurs, Récupérateurs, Panneaux, Éoliennes et Batteries via le Mode Création."].forEach(l=>{const h=document.createElement("div");h.style.cssText="width:100%;font-size:11px;color:#cfe0ee;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;",h.textContent=l,t.appendChild(h)})}const vo=[{id:"pre",name:"Pré du Levant",price:150,req:null,reqLabel:"Collé à la palissade du camp",rect:{x0:12.5,z0:-6,x1:20.5,z1:6}},{id:"bois",name:"Bois du Couchant",price:250,req:null,reqLabel:"Collé à la palissade du camp",rect:{x0:-20.5,z0:-6,x1:-12.5,z1:6}},{id:"berge",name:"Berge aux Saules",price:400,req:"pre",reqLabel:"Achetez d'abord le Pré du Levant",rect:{x0:21,z0:-6,x1:29,z1:6}},{id:"usine",name:"Vieille Usine",price:600,req:"bois",reqLabel:"Achetez d'abord le Bois du Couchant",rect:{x0:-29,z0:-6,x1:-21,z1:6}},{id:"rive",name:"Rive Nord",price:900,req:"bridge",reqLabel:"Construisez d'abord le Pont",rect:{x0:-8,z0:-24,x1:8,z1:-19}}];function Ia(i){return m.lots.find(e=>e.id===i)||null}function fg(i){if(!i.req)return!0;if(i.req==="bridge")return!!m.bridge;const e=Ia(i.req);return!!e&&e.state==="cleared"}function X2(i,e){return vo.some(t=>{const n=Ia(t.id);if(!n||n.state!=="cleared")return!1;const s=t.rect;return i>=s.x0+.8&&i<=s.x1-.8&&e>=s.z0+.8&&e<=s.z1-.8})}function j2(){return m.lots.filter(i=>i.state==="cleared").length}let Ur=null;function I_(i){const e=i.rect;let t=7;for(const r of i.id)t=(t*31+r.charCodeAt(0))%997;const n=()=>(t=t*16807%2147483647,t/2147483647),s=[];for(let r=0;r<6;r++)s.push({x:e.x0+1.3+n()*(e.x1-e.x0-2.6),z:e.z0+1.3+n()*(e.z1-e.z0-2.6)});return s}function Kr(i){return!i||i.state!=="clearing"?0:Math.max(0,Math.ceil(6*(1-(i.progress||0)/100)))}function co(){Ur&&Ue.remove(Ur),Ur=new De,vo.forEach(i=>{const e=i.rect,t=e.x1-e.x0,n=e.z1-e.z0,s=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2,o=Ia(i.id),a=o&&o.state==="cleared",l=new B(new ci(t,n),new Q({color:a?4612156:o?7034934:4864560,roughness:1,transparent:!0,opacity:.85}));if(l.rotation.x=-Math.PI/2,l.position.set(s,.03,r),l.receiveShadow=!0,Ur.add(l),o&&o.state==="clearing"){const h=I_(i),d=Kr(o);for(let c=0;c<d;c++){const f=c%2===0?r_(.95,c):o_(.85,c);f.position.set(h[c].x,0,h[c].z),f.rotation.y=c*1.7,Ur.add(f)}}}),Ue.add(Ur)}let Os=null;function L_(){if(Os&&(Ue.remove(Os),Os=null),!m.bridge)return;Os=new De;const i=new Q({color:9070660,roughness:.9}),e=new B(new oe(3.2,.25,8.6),i);e.position.set(0,.22,-15.5),e.castShadow=!0,e.receiveShadow=!0,Os.add(e),[-1.45,1.45].forEach(t=>{const n=new B(new oe(.16,.55,8.6),i);n.position.set(t,.6,-15.5),n.castShadow=!0,Os.add(n)}),Ue.add(Os)}function q2(i){const e=document.createElement("div");e.style.cssText="width:100%;font-size:12px;font-weight:800;color:#8a5a12;padding:4px 2px;",e.textContent="🗺️ Agrandir le village — lots de terrain (collés au camp, dans l'ordre)",i.appendChild(e);const t=document.createElement("div");t.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;";const n=document.createElement("span");if(n.style.fontSize="11px",n.textContent=m.bridge?"🌉 Pont sur la rivière — construit ! La Rive Nord est accessible.":"🌉 Pont sur la rivière — débloque le lot Rive Nord, de l'autre côté de l'eau.",t.appendChild(n),m.bridge){const s=document.createElement("span");s.textContent="✅",t.appendChild(s)}else{const s=document.createElement("button");s.className="btn btn-g",s.style.cssText="padding:4px 8px;font-size:11px;white-space:nowrap;",s.textContent="200🪙 40🪵",s.onclick=()=>{if(m.gold<200||(m.wood||0)<40){pe("Village",`Pas assez de ressources pour le pont : il faut 200🪙 et 40🪵 (tu as ${Math.floor(m.gold)}🪙 et ${Math.floor(m.wood||0)}🪵).`);return}m.gold-=200,m.wood-=40,m.bridge=!0,L_(),co(),Pa(),Ie(),pe("Village","🌉 Le pont sur la rivière est construit ! Le lot Rive Nord peut maintenant être acheté."),ws()},t.appendChild(s)}i.appendChild(t),vo.forEach(s=>{const r=Ia(s.id),o=document.createElement("div");o.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;";const a=document.createElement("span");if(a.style.fontSize="11px",r?r.state==="clearing"?a.textContent=`⛏️ ${s.name} — défrichage en cours : ${Math.floor(r.progress||0)}% (Bûcherons, Ferrailleurs et Constructeurs accélèrent) puis la palissade s'étendra autour (+25 PV max)`:a.textContent=`✅ ${s.name} — défriché et constructible ! La palissade l'entoure (+25 PV max).`:a.textContent=`🗺️ ${s.name} — ${fg(s)?`${s.price}🪙 • ${s.reqLabel}`:`🔒 ${s.reqLabel}`}`,o.appendChild(a),!r&&fg(s)){const l=document.createElement("button");l.className="btn btn-g",l.style.cssText="padding:4px 8px;font-size:11px;white-space:nowrap;",l.textContent=`Acheter ${s.price}🪙`,l.onclick=()=>{if(m.gold<s.price){pe("Village",`Pas assez d'or pour le lot « ${s.name} » : il faut ${s.price}🪙, tu en as ${Math.floor(m.gold)}.`);return}m.gold-=s.price,m.lots.push({id:s.id,state:"clearing",progress:0}),co(),Ie(),pe("Village",`🗺️ Lot « ${s.name} » acheté ! Le défrichage commence (les Bûcherons, Ferrailleurs et Constructeurs s'y mettent).`),ws()},o.appendChild(l)}i.appendChild(o)})}function _f(){var c,f,p,_;As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");i.textContent="💡 Conseiller du village";const n=[],s=m.survivors.length,r=()=>Nt({kind:"house"});m.thirst&&n.push({prio:0,text:"💧 URGENT — Plus d'eau potable : les habitants perdent santé et moral. Construis un Purificateur (l'eau de la rivière est brute).",go:()=>id()}),li()<s*2&&n.push({prio:0,text:`🍽️ URGENT — Nourriture basse : ${li()} points pour ${s} habitants (vise au moins ${s*2}). Plante des salades (graines illimitées) et récolte !`,go:()=>Yi()}),m.dogsHungry&&n.push({prio:0,text:"🐕 URGENT — Les chiens sont affamés (pas assez de 🍖 Viande) : ils ne défendent plus le camp. Élève des cochons ou achète de quoi produire.",go:()=>Yi()}),m.def<Ln()*.35&&n.push({prio:0,text:`🛡️ URGENT — Palissade à ${Math.round(m.def)}/${Ln()} PV avant la prochaine attaque (toutes les 3 h) : répare (bouton Réparer, 25🪙) ou assigne un Constructeur.`,go:r}),(((c=m.energy)==null?void 0:c.stock)||0)<=2&&Xn("spotlight")&&n.push({prio:0,text:"⚡ URGENT — Batterie vide : les projecteurs vont s'éteindre cette nuit. Ajoute éoliennes et batteries.",go:()=>id()}),m.pendingArrival&&n.push({prio:1,text:`🚶 ${m.pendingArrival.name} attend aux portes du camp : accepte-le (onglet Habitants) avant la fin du jour.`,go:()=>Ys()}),!Xn("purificateur")&&(((f=m.water)==null?void 0:f.potable)||0)<15&&n.push({prio:1,text:`💧 Eau potable fragile (${Math.floor(((p=m.water)==null?void 0:p.potable)||0)} unités, pas de Purificateur) : un coup de soif peut vite arriver.`,go:()=>ho(!0)}),!js()&&m.gold>=120&&n.push({prio:1,text:"🏪 Tu vends tout à -30 % : un Marché (120🪙, 20⚙️) te ferait vendre au plein prix.",go:()=>ho(!0)}),m.gold>1e3&&m.scrap<20&&n.push({prio:1,text:`🪙 Tu dors sur ${m.gold}🪙 mais la ferraille bloque (${m.scrap}⚙️) : achète-en au Grenier (arrivage du jour à ${Vl("scrap")}🪙/u).`,go:()=>Yi()}),s>=bs()&&ic()>=50&&n.push({prio:1,text:`🛏️ Lits pleins (${s}/${bs()}) : construis une 🏠 Cabane (Mode Création, +2 lits) ou améliore la Maison (+2 lits par niveau) pour accueillir de nouveaux habitants.`,go:r}),m.survivors.some(M=>M.role==="architect"&&(!M.stage||M.stage==="adulte"))||n.push({prio:3,text:"📐 Pas d'Architecte : assigne ce métier à un habitant (onglet Habitants) et il lancera TOUT SEUL les améliorations utiles — bâtiments, Maison, palissade — en gardant toujours les réserves du camp (150🪙, 15⚙️, 20🪵).",go:Ys});const o=(((_=m.quests)==null?void 0:_.list)||[]).filter(M=>!M.done).length;o>0&&n.push({prio:2,text:`📜 ${o} quête(s) du jour en cours : les récompenses tombent toutes seules quand l'objectif est atteint.`,go:()=>ws()});const a=td.filter(M=>{var g;return!((g=m.village)!=null&&g[M.key])}).sort((M,g)=>M.gold-g.gold)[0];a&&n.push({prio:2,text:`🌳 Prochaine amélioration du village : ${a.label} (${a.gold}🪙${a.scrap?`, ${a.scrap}⚙️`:""}${a.wood?`, ${a.wood}🪵`:""}) — ${a.desc}`,go:()=>ws()}),Xn("chenil")&&m.dogs.length>=uc()&&n.push({prio:2,text:`🐕 Chenil plein (${m.dogs.length}/${uc()}) : améliore-le (Niv.+) ou construis-en un second pour plus de chiens.`,go:()=>ws()}),n.sort((M,g)=>M.prio-g.prio);const l=n.slice(0,5);e.textContent=l.length?`Voici ce qui compte le plus pour ton village là, tout de suite (Jour ${m.day}) :`:"Tout va bien au village, chef. Rien d'urgent : développe à ton rythme.",t.innerHTML="";const h=["🔴 Urgent","🟠 Important","🟢 Confort"];l.forEach(M=>{const g=document.createElement("div");g.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;";const v=document.createElement("span");v.style.fontSize="11px",v.textContent=`${h[M.prio]} — ${M.text}`,g.appendChild(v);const T=document.createElement("button");T.className="btn btn-g",T.style.cssText="padding:4px 8px;font-size:11px;white-space:nowrap;",T.textContent="Y aller →",T.onclick=M.go,g.appendChild(T),t.appendChild(g)});const d=td.filter(M=>{var g;return!((g=m.village)!=null&&g[M.key])});if(d.length){const M=document.createElement("div");M.style.cssText="width:100%;font-size:12px;font-weight:800;color:#8a5a12;padding:4px 2px;",M.textContent="🌳 Améliorations restantes (manquants en rouge)",t.appendChild(M),d.forEach(g=>{const v=[];m.gold<g.gold&&v.push(`${g.gold-m.gold}🪙`),m.scrap<g.scrap&&v.push(`${g.scrap-m.scrap}⚙️`),(m.wood||0)<g.wood&&v.push(`${g.wood-(m.wood||0)}🪵`);const T=document.createElement("div");T.style.cssText="width:100%;font-size:11px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;",T.innerHTML=`${g.label} — ${g.gold}🪙${g.scrap?`, ${g.scrap}⚙️`:""}${g.wood?`, ${g.wood}🪵`:""}${v.length?` • <span style="color:#ff8a8a;">manque ${v.join(", ")}</span>`:' • <span style="color:#8aff9a;">achetable !</span>'}`,t.appendChild(T)})}}const Qn=new Set;addEventListener("keydown",i=>{Qn.add(i.code)});addEventListener("keyup",i=>{Qn.delete(i.code)});function La(i,e){const t=new F(i-an.target.x,0,e-an.target.z);an.target.add(t),hn.position.add(t)}function Y2(){const i=document.getElementById("minimap");if(!i)return;const e=i.getContext("2d"),t=i.width,n=i.height,s=l=>(l+34)/68*t,r=l=>(l+28)/52*n;e.fillStyle="#22301f",e.fillRect(0,0,t,n),e.fillStyle="#2e6da4",e.fillRect(0,r(-18.25),t,r(-12.75)-r(-18.25)),vo.forEach(l=>{const h=Ia(l.id);e.fillStyle=h?h.state==="cleared"?"#5d8148":"#8a6d35":"#4c4038";const d=l.rect;e.fillRect(s(d.x0),r(d.z0),s(d.x1)-s(d.x0),r(d.z1)-r(d.z0))}),e.fillStyle="#3f4e34",e.fillRect(s(-12),r(-10),s(12)-s(-12),r(10)-r(-10)),e.strokeStyle="#c9a86a",e.strokeRect(s(-12.2),r(-10.2),s(12.2)-s(-12.2),r(10.2)-r(-10.2)),e.fillStyle="#ffa94d",m.customBuildings.forEach(l=>{e.fillRect(s(l.x)-1.5,r(l.z)-1.5,3,3)}),qs.forEach(l=>{e.fillStyle="#"+Ic(l.data.role).toString(16).padStart(6,"0");const h=l.group.position;e.fillRect(s(h.x)-1.5,r(h.z)-1.5,3,3)}),e.fillStyle="#e8c07a",oa.forEach(l=>{const h=l.group.position;e.fillRect(s(h.x)-1,r(h.z)-1,2,2)}),e.fillStyle="#ff4d4d",Ft.forEach(l=>{const h=l.mesh.position;e.fillRect(s(h.x)-1.5,r(h.z)-1.5,3,3)}),e.strokeStyle="#ffffff";const o=s(an.target.x),a=r(an.target.z);e.beginPath(),e.moveTo(o-5,a),e.lineTo(o+5,a),e.moveTo(o,a-5),e.lineTo(o,a+5),e.stroke()}var xg;(xg=document.getElementById("minimap"))==null||xg.addEventListener("click",i=>{const e=i.target.getBoundingClientRect(),t=(i.clientX-e.left)/e.width*68-34,n=(i.clientY-e.top)/e.height*52-28;La(t,n)});var Mg;(Mg=document.getElementById("navCamp"))==null||Mg.addEventListener("click",()=>La(0,0));var wg;(wg=document.getElementById("navRiver"))==null||wg.addEventListener("click",()=>La(0,-14));var Sg;(Sg=document.getElementById("navLots"))==null||Sg.addEventListener("click",()=>La(18,0));dn.domElement.addEventListener("dblclick",i=>{const e=dn.domElement.getBoundingClientRect();qi.x=(i.clientX-e.left)/e.width*2-1,qi.y=-((i.clientY-e.top)/e.height)*2+1,gs.setFromCamera(qi,hn);const t=gs.intersectObjects(er,!0);if(t.length){const n=new F;t[0].object.getWorldPosition(n),La(n.x,n.z)}});let sr=!1,Wi="plot",Ss=0,mi=null,fc=!1;const D_=new Pn({color:5111688,wireframe:!0,transparent:!0,opacity:.9}),In=new B(new oe(2.2,1.3,2.2),D_);In.visible=!1;Ue.add(In);function pg(i){return Math.round(i/1.5)*1.5}function K2(i,e,t,n=null,s=null){const r=9.8+(m.campLv-1)*2.5,o=8.2+(m.campLv-1)*2;if(!(Math.abs(i)<=r&&Math.abs(e)<=o)&&!X2(i,e)||Math.abs(i-1.2)<2&&e>-1&&e<9.5)return!1;const l=t==="farm"||t==="house"?3.8:2;return[rt.position,Bt.position,Yt.position,...or.map(d=>d.g.position),...m.customBuildings.filter(d=>d.id!==n).map(d=>new F(d.x,0,d.z))].every(d=>d===s||Math.hypot(d.x-i,d.z-e)>=l)}function ho(i){const e=sr;i&&Es&&vf(!1),sr=i,document.getElementById("buildBar").style.display=i?"flex":"none",document.getElementById("buildToggleBtn").classList.toggle("active",i),In.visible=i,i||(mi=null),!i&&e&&pe("Camp","Mode Création fermé.")}document.getElementById("buildToggleBtn").onclick=()=>ho(!sr);document.getElementById("inspClose").onclick=()=>{document.getElementById("inspector").style.display="none"};document.getElementById("tutoBtn").onclick=()=>nC();let Es=!1,qe=null;const Or={house:"🏠 Maison",armory:"🔫 Armurerie",farm:"🐄 Enclos",plot:"🌱 Parcelle",turret:"🗼 Tour de guet"};function J2(){var i,e;return qe?qe.kind==="house"?rt.position:qe.kind==="armory"?Bt.position:qe.kind==="farm"?Yt.position:qe.kind==="plot"?((i=nr[qe.idx])==null?void 0:i.g.position)||null:qe.kind==="turret"&&((e=or[qe.idx])==null?void 0:e.g.position)||null:null}function Z2(){var i;return qe?qe.kind==="custom"?((i=m.customBuildings.find(e=>e.id===qe.id))==null?void 0:i.kind)||Wi:qe.kind==="farm"?"farm":qe.kind==="house"?"house":"plot":Wi}function vf(i){const e=Es;i&&sr&&ho(!1),Es=i,qe=null,document.getElementById("moveToggleBtn").classList.toggle("active",i),In.visible=!1,mi=null,i?pe("Camp","✥ Mode Déplacer : clique sur un élément pour le prendre — Maison, Armurerie, enclos, parcelles, tours et bâtiments posés — puis clique où le reposer (gratuit). Échap pour quitter."):e&&pe("Camp","Mode Déplacer fermé.")}document.getElementById("moveToggleBtn").onclick=()=>vf(!Es);document.getElementById("rotateBuildBtn").onclick=()=>{Ss=(Ss+Math.PI/2)%(Math.PI*2),In.rotation.y=Ss};document.querySelectorAll(".build-item").forEach(i=>{i.onclick=()=>{document.querySelectorAll(".build-item").forEach(t=>t.classList.remove("active")),i.classList.add("active"),Wi=i.dataset.build;const e=Wi==="farm"?3.6:2.1;In.scale.set(e/2.2,1,e/2.2)}});window.addEventListener("keydown",i=>{if(i.key==="Escape"){ho(!1),vf(!1);const e=document.getElementById("inspector");e&&(e.style.display="none");return}!sr&&!Es||i.key.toLowerCase()==="r"&&(Ss=(Ss+Math.PI/2)%(Math.PI*2),In.rotation.y=Ss)});const gs=new mb,qi=new de;let sd={x:0,y:0};dn.domElement.addEventListener("pointermove",i=>{if(!sr&&!(Es&&qe))return;const e=dn.domElement.getBoundingClientRect();qi.x=(i.clientX-e.left)/e.width*2-1,qi.y=-((i.clientY-e.top)/e.height)*2+1,gs.setFromCamera(qi,hn);const t=gs.intersectObject(Rc)[0];if(!t){In.visible=!1,mi=null;return}const n=pg(t.point.x),s=pg(t.point.z);mi={x:n,z:s};const r=Es&&qe?Z2():Wi;fc=K2(n,s,r,(qe==null?void 0:qe.kind)==="custom"?qe.id:null,J2()),In.position.set(n,.7,s),In.rotation.y=Ss,D_.color.setHex(fc?5111688:16731469),In.visible=!0});dn.domElement.addEventListener("pointerdown",i=>{sd={x:i.clientX,y:i.clientY}});dn.domElement.addEventListener("pointerup",i=>{var s,r,o,a;if(Math.hypot(i.clientX-sd.x,i.clientY-sd.y)>6)return;const e=dn.domElement.getBoundingClientRect();if(qi.x=(i.clientX-e.left)/e.width*2-1,qi.y=-((i.clientY-e.top)/e.height)*2+1,gs.setFromCamera(qi,hn),Es){if(qe){if(!mi||!fc){pe("Camp","Emplacement invalide pour cet élément.");return}const{x:d,z:c}=mi;let f="Bâtiment";if(qe.kind==="custom"){const p=m.customBuildings.find(_=>_.id===qe.id);p&&(p.x=d,p.z=c,p.movedAt=Date.now(),Ra(),f=$i[p.kind].label)}else if(qe.kind==="house")rt.position.set(d,0,c),m.basePos.house={x:d,z:c},f=Or.house;else if(qe.kind==="armory")Bt.position.set(d,0,c),m.basePos.armory={x:d,z:c},f=Or.armory;else if(qe.kind==="farm")Yt.position.set(d,0,c),m.basePos.farm={x:d,z:c},f=Or.farm;else if(qe.kind==="plot"){const p=nr[qe.idx];p&&(p.g.position.set(d,0,c),m.plots[qe.idx].x=d,m.plots[qe.idx].z=c),f=Or.plot}else if(qe.kind==="turret"){const p=or[qe.idx];p&&(p.g.position.set(d,0,c),m.basePos["turret"+qe.idx]={x:d,z:c}),f=Or.turret}Ie(),pe("Camp",`${f} déplacé.`),qe=null,In.visible=!1,mi=null;return}const h=gs.intersectObjects(er,!0).find(d=>["custom","house","armory","farm","plot","turret"].includes(d.object.userData.kind));if(h){const d=h.object.userData;d.kind==="custom"?qe={kind:"custom",id:d.id}:d.kind==="plot"||d.kind==="turret"?qe={kind:d.kind,idx:d.idx??((s=d.extra)==null?void 0:s.idx)??0}:qe={kind:d.kind};const c=qe.kind==="custom"?(r=m.customBuildings.find(_=>_.id===qe.id))==null?void 0:r.kind:null,f=qe.kind==="farm"||c==="farm"?3.6:qe.kind==="house"?4.4:qe.kind==="armory"?3.4:2.1;In.scale.set(f/2.2,1,f/2.2),In.visible=!0;const p=qe.kind==="custom"?((o=$i[c])==null?void 0:o.label)||"Bâtiment":Or[qe.kind];pe("Camp",`${p} pris : clique où le reposer.`)}return}if(sr){if(!mi||!fc){pe("Création","Emplacement invalide ou hors du camp.");return}const l=$i[Wi];if(m.gold<l.gold||m.scrap<l.scrap||m.wood<(l.wood||0)){pe("Création",`Ressources insuffisantes (${l.gold}🪙, ${l.scrap}⚙️${l.wood?`, ${l.wood}🪵`:""}).`);return}m.gold-=l.gold,m.scrap-=l.scrap,m.wood-=l.wood||0;const h={id:`${Wi}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,kind:Wi,x:mi.x,z:mi.z,rotY:Ss,state:"building",progress:.1,buildP:0,buildDur:ZA(l),crop:Wi==="plot"&&Nc()||"salades",level:1};m.customBuildings.push(h),w_(h),Ie(),pe("Création",`🏗️ Chantier lancé : ${l.label} se construit (environ ${h.buildDur} s, plus vite avec un Constructeur dessus) (-${l.gold}🪙${l.scrap?`, -${l.scrap}⚙️`:""}${l.wood?`, -${l.wood}🪵`:""}).`);return}const t=gs.intersectObjects(Ft.map(l=>l.mesh),!0);if(t.length){const l=t[0].object,h=Ft.find(d=>d.mesh===l||d.mesh.children.includes(l)||l.parent===d.mesh);if(h){const d=((a=qs[0])==null?void 0:a.group)||rt;h.hp-=18+m.gunLv*12,ra(d.position.clone().add(new F(0,1.3,0)),h.mesh.position.clone().add(new F(0,1.2,0)),16739179);return}}const n=gs.intersectObjects(er,!0);n.length&&Nt(n[0].object.userData)});function It(i,e,t=""){const n=document.createElement("button");return n.className=`btn ${t}`,n.textContent=i,n.onclick=e,n}function Yi(){As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");i.textContent="🧺 Grenier du village",e.textContent=`Nourriture totale : ${li()} points • ${js()?"Marché construit : vente au plein prix.":"Vente directe à -30 % (construis un Marché pour le plein prix)."}`,t.innerHTML="",Object.keys(yn).forEach(s=>{const r=m.stock[s]||0;if(r<=0)return;const o=yn[s],a=document.createElement("div");a.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:4px 6px;border-radius:6px;";const l=document.createElement("span");l.textContent=`${o.icon} ${o.label} × ${r}${o.food?` (${o.food}🍽)`:""} — ${$o(s)}🪙/u`,l.style.fontSize="11px",a.appendChild(l);const h=document.createElement("div");h.style.cssText="display:flex;gap:4px;";const d=p=>{const _=Math.min(p,m.stock[s]||0);_<=0||(m.stock[s]-=_,m.gold+=_*$o(s),vi("sellGold",_*$o(s)),Ie(),pe("Grenier",`Vente : ${_} × ${o.label} (+${_*$o(s)}🪙)`),Yi())},c=document.createElement("button");c.className="btn",c.style.cssText="padding:3px 6px;font-size:10px;",c.textContent="Vendre 1",c.onclick=()=>d(1);const f=document.createElement("button");f.className="btn btn-g",f.style.cssText="padding:3px 6px;font-size:10px;",f.textContent="Tout",f.onclick=()=>d(m.stock[s]||0),h.appendChild(c),h.appendChild(f),a.appendChild(h),t.appendChild(a)});const n=document.createElement("div");n.style.cssText="width:100%;font-size:11px;color:#b8cde0;padding:4px 2px;",n.textContent="🌱 Graines : "+Object.entries(Zt).map(([s,r])=>`${r.icon} ${s==="salades"?"∞":m.seeds[s]||0}`).join(" • "),t.appendChild(n),Q2(t)}function Vl(i){var t;const e=i==="scrap"?((t=m.shop)==null?void 0:t.scrapPrice)||10:3;return Math.max(1,Math.round(e*(js()?1:1.3)))}function yf(){m.shop={day:m.day,scrapStock:100,woodStock:200,scrapPrice:8+Math.floor(Math.random()*7)}}function Q2(i){(!m.shop||m.shop.day!==m.day)&&yf();const e=document.createElement("div");e.style.cssText="width:100%;font-size:12px;font-weight:800;color:#8a5a12;padding:4px 2px;",e.textContent=`🛒 Acheter — arrivage du jour : ferraille à ${Vl("scrap")}🪙/u ${js()?"(prix Marché)":"(marchand ambulant, +30 % — construis un Marché !)"} • Stock du marchand : ${m.shop.scrapStock}⚙️, ${m.shop.woodStock}🪵 (renouvelé chaque jour)`,i.appendChild(e),[["scrap","⚙️ Ferraille",m.shop.scrapStock],["wood","🪵 Bois",m.shop.woodStock]].forEach(([s,r,o])=>{const a=document.createElement("div");a.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(30,38,30,.9);color:#e6ead9;padding:4px 6px;border-radius:6px;";const l=document.createElement("span");l.style.fontSize="11px",l.textContent=`${r} — ${Vl(s)}🪙/u (reste ${o})`,a.appendChild(l);const h=document.createElement("div");h.style.cssText="display:flex;gap:4px;",[1,10,50].forEach(d=>{const c=document.createElement("button");c.className="btn",c.style.cssText="padding:3px 6px;font-size:10px;",c.textContent=`×${d}`,c.onclick=()=>{const f=Vl(s),p=s==="scrap"?m.shop.scrapStock:m.shop.woodStock,_=Math.min(d,p,Math.floor(m.gold/f));_<=0||(m.gold-=_*f,s==="scrap"?(m.scrap+=_,m.shop.scrapStock-=_):(m.wood=(m.wood||0)+_,m.shop.woodStock-=_),Ie(),pe("Marché",`Achat : ${_} × ${r} (${_*f}🪙)`),Yi())},h.appendChild(c)}),a.appendChild(h),i.appendChild(a)});const t=document.createElement("div");t.style.cssText="width:100%;display:flex;gap:4px;flex-wrap:wrap;align-items:center;";const n=document.createElement("span");n.style.fontSize="11px",n.textContent="🌱 Graines (5🪙) :",t.appendChild(n),Object.entries(Zt).forEach(([s,r])=>{if(s==="salades")return;const o=document.createElement("button");o.className="btn",o.style.cssText="padding:3px 6px;font-size:10px;",o.textContent=`${r.icon} +1`,o.title=`Acheter une graine de ${r.label} (5🪙)`,o.onclick=()=>{m.gold<5||(m.gold-=5,m.seeds[s]=(m.seeds[s]||0)+1,Ie(),Yi())},t.appendChild(o)}),i.appendChild(t)}function Ys(){As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");if(i.textContent="👥 Gestion des habitants",e.textContent=`🛏️ Lits : ${m.survivors.length}/${bs()} (améliore la Maison pour en ajouter) • 🍽️ Nourriture : ${li()} pts • 😊 Moral moyen : ${Math.round(ic())}% • Les habitants mangent, travaillent et progressent tout seuls ; à toi de choisir leur métier.`,t.innerHTML="",m.pendingArrival){const n=document.createElement("div");n.style.cssText="width:100%;display:flex;flex-direction:column;gap:5px;background:rgba(80,60,20,.92);border:1px solid #d9822b;padding:6px;border-radius:6px;";const s=document.createElement("span");s.style.fontSize="12px",s.textContent=`🚶 ${m.pendingArrival.name} demande à rejoindre le village (lit libre : ${m.survivors.length}/${bs()})`,n.appendChild(s);const r=document.createElement("div");r.style.cssText="display:flex;gap:4px;";const o=document.createElement("button");o.className="btn btn-g",o.style.cssText="padding:4px 8px;font-size:11px;",o.textContent="✅ Accepter",o.onclick=()=>{const l=m.pendingArrival;m.survivors.push({id:"arr"+Date.now(),name:l.name,role:"garden",modelIdx:l.modelIdx,...Bi(),hunger:30,morale:70}),m.pendingArrival=null,m.lastArrivalDay=m.day,tr(),pf(),Ie(),pe("Village",`🎉 ${l.name} rejoint le village comme Fermier ! Assigne-lui un métier dans l'onglet Habitants.`),Ys()};const a=document.createElement("button");a.className="btn btn-r",a.style.cssText="padding:4px 8px;font-size:11px;",a.textContent="❌ Refuser",a.onclick=()=>{pe("Village",`${m.pendingArrival.name} repart dans la nature...`),m.pendingArrival=null,m.lastArrivalDay=m.day,Ie(),Ys()},r.appendChild(o),r.appendChild(a),n.appendChild(r),t.appendChild(n)}m.survivors.forEach(n=>{const s=document.createElement("div");s.style.cssText="width:100%;display:flex;flex-direction:column;gap:4px;background:rgba(30,38,30,.9);color:#e6ead9;padding:5px 6px;border-radius:6px;";const r=document.createElement("span");r.style.fontSize="11px";const o=!n.stage||n.stage==="adulte";if(r.innerHTML=`<strong>${n.name}</strong> — ${o?`${Xi[n.role]} • Niv. ${n.level||1}/10 (XP ${Math.floor(n.xp||0)}/${nc(n)})`:n.stage==="bebe"?"🍼 Bébé":"🧒 Enfant"} • 🍽️ Faim ${Math.round(n.hunger??0)}% • 😊 Moral ${Math.round(n.morale??0)}% • ❤️ Santé ${Math.round(n.health??100)}%${o&&(n.health??100)<=25?" • 🩹 Blessé : au repos":""}`,s.appendChild(r),o){const a=document.createElement("div");a.style.cssText="display:flex;gap:3px;flex-wrap:wrap;",K0.forEach(l=>{const h=document.createElement("button");h.className=`btn ${n.role===l?"btn-g":""}`,h.style.cssText=`padding:3px 5px;font-size:11px;opacity:${n.role===l?"1":"0.55"};`,h.textContent=QA[l],h.title=Xi[l],h.onclick=()=>{m.roleLocks||(m.roleLocks={}),(n.role==="lumberjack"||n.role==="scavenger")&&l!==n.role&&!m.survivors.some(c=>c!==n&&c.role===n.role&&(!c.stage||c.stage==="adulte"))&&(m.roleLocks[n.role]=!0),(l==="lumberjack"||l==="scavenger")&&delete m.roleLocks[l],n.role=l,tr(),Ie(),pe("Équipe",`${n.name} → ${Xi[l]}`),Ys()},a.appendChild(h)}),s.appendChild(a)}t.appendChild(s)})}function As(){const i=document.getElementById("inspector");i&&(i.style.display="block")}function eC(){var e;let i=(((e=m.palissade)==null?void 0:e.level)||1)*10;return i+=or.length*(10+m.turretLv*8),i+=m.customBuildings.filter(t=>t.kind==="turret").length*(10+m.turretLv*8),i+=m.customBuildings.filter(t=>t.kind==="watchtower").length*(6+m.turretLv*3),i+=(m.dogs||[]).reduce((t,n)=>{var s;return t+(((s=hc[n.stage])==null?void 0:s.dps)||0)},0),i+=m.survivors.filter(t=>t.role==="guard"&&(!t.stage||t.stage==="adulte")).length*15,Math.round(i)}function tC(){return 1+Object.values(m.village||{}).filter(Boolean).length}function nC(){As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");t.innerHTML="",i.textContent="❓ Tutoriel — bienvenue à Zombie Homestead",e.textContent="🎯 But : fais grandir ton village et survive aux attaques de zombies qui tombent TOUTES LES 3 HEURES (1h, 4h, 7h, 10h, 13h, 16h, 19h, 22h — heure réelle). Entre deux attaques, répare et améliore tes défenses ! 🏗️ Mode Création pour construire, ✥ Déplacer pour tout réorganiser (même la Maison et les parcelles d'origine). 🌱 Tes habitants travaillent tout seuls selon leur métier (onglet Habitants) : plante, récolte, nourris-les via le Grenier. 💧 Puise l'eau à la rivière, purifie-la, produis de l'électricité (panneaux le jour, éoliennes et batteries la nuit). 🖱️ Caméra : glisser pour pivoter, molette pour zoomer, ZQSD/flèches pour se déplacer, double-clic pour centrer. 🗺️ Agrandis le village avec les lots de terrain (onglet Village). Bonne survie !",t.appendChild(It("💡 Voir le Conseiller",()=>_f())),t.appendChild(It("📋 Tableau de bord",()=>N_()))}function N_(){As();const i=document.getElementById("inspTitle"),e=document.getElementById("inspDesc"),t=document.getElementById("inspActions");t.innerHTML="",i.textContent="📋 Tableau de bord";const n=Math.max(0,Math.round((E_()-new Date)/6e4));e.textContent=`Jour ${m.day} • 🧟 Vague ${m.wave} • ⏳ Prochaine attaque dans ${Math.floor(n/60)} h ${String(n%60).padStart(2,"0")} • 👥 ${m.survivors.length} habitants • 🛡️ ${Math.round(m.def)}/${Ln()} PV • 🪙 ${Math.floor(m.gold)} • ⚙️ ${Math.floor(m.scrap)} • 🪵 ${Math.floor(m.wood||0)}`,t.appendChild(It("🧺 Grenier",()=>Yi())),t.appendChild(It("👥 Habitants",()=>Ys())),t.appendChild(It("🏡 Village & lots",()=>ws())),t.appendChild(It("💡 Conseiller",()=>_f()))}function Nt(i){var s,r,o,a,l,h,d;As();const e=document.getElementById("inspTitle"),t=document.getElementById("inspDesc"),n=document.getElementById("inspActions");if(n.innerHTML="",i.kind==="survivor"){const c=m.survivors.find(p=>p.id===i.id);if(!c)return;e.textContent=`Habitant : ${c.name}`;const f=!c.stage||c.stage==="adulte";t.textContent=f?`${Xi[c.role]} • Niv. ${c.level||1}/10 (XP ${Math.floor(c.xp||0)}/${nc(c)}) • 🍽️ Faim ${Math.round(c.hunger??0)}% • 😊 Moral ${Math.round(c.morale??0)}% • ❤️ Santé ${Math.round(c.health??100)}%${(c.health??100)<=25?" • 🩹 Blessé : il se repose près de la maison":""}`:c.stage==="bebe"?`🍼 Bébé du village (enfant dans ${Math.max(0,2-(c.ageDays||0))} jour(s)) • 🍽️ Faim ${Math.round(c.hunger??0)}% • 😊 Moral ${Math.round(c.morale??0)}% • ❤️ Santé ${Math.round(c.health??100)}%`:`🧒 Enfant du village (adulte dans ${Math.max(0,3-(c.ageDays||0))} jour(s)) • 🍽️ Faim ${Math.round(c.hunger??0)}% • 😊 Moral ${Math.round(c.morale??0)}% • ❤️ Santé ${Math.round(c.health??100)}%`,f&&K0.forEach(p=>{n.appendChild(It(Xi[p],()=>{c.role=p,L2(c),Ie(),pe("Équipe",`${c.name} assigné : ${Xi[p]}`),Nt(i)},c.role===p?"btn-g":""))})}else if(i.kind==="custom"){const c=m.customBuildings.find(p=>p.id===i.id);if(!c)return;const f=$i[c.kind];if(e.textContent=`${f.label} Niv.${c.level||1} (ajouté)`,c.kind==="plot"){const p=Zt[c.crop]||Zt.salades;t.textContent=c.state==="ready"?`${p.icon} ${p.label} mûre(s) !`:`${p.icon} ${p.label} — Croissance ${Math.round((c.progress||0)*100)}%`,c.state==="ready"&&n.appendChild(It(`Récolter (+${Math.round(p.yield*(1+.2*(Vi(c)-1)))} ${p.icon} au Grenier)`,()=>{m.stock[c.crop]=(m.stock[c.crop]||0)+Math.round(p.yield*(1+.2*(Vi(c)-1))),m.seeds[c.crop]=(m.seeds[c.crop]||0)+1,vi("harvest",1);let _=Nc()||c.crop;c.crop=_,(m.seeds[_]||0)>0?m.seeds[_]--:(m.seeds.salades||0)>0&&(_="salades",c.crop=_,m.seeds.salades--),c.state="growing",c.progress=.02,Ie(),Nt(i)},"btn-g"))}else if(c.kind==="farm")t.textContent=`Production annexe • Cycle ${Math.round((c.progress||0)*100)}% (donne des 🥚 Œufs)`;else if(c.kind==="market")t.textContent="Ton étal de marché : les ventes du Grenier se font au plein prix, et le Marchand (métier) ajoutera +25 %. Le Marchand vend aussi TOUT SEUL les surplus du Grenier (petites quantités, toutes les ~15 s) en gardant toujours les réserves : nourriture du village, nourriture des animaux et ingrédients. Il ne vendra jamais de quoi affamer le camp.",n.appendChild(It("🧺 Ouvrir le Grenier (vendre)",()=>{Yi()},"btn-g"));else if(c.kind==="bakery")t.textContent=`Four en marche : 3 🌾 Blé → 2 🍞 Pain. Stock de blé : ${m.stock.ble||0} • Pains au Grenier : ${m.stock.pain||0}${m.survivors.some(p=>p.role==="baker"&&(!p.stage||p.stage==="adulte"))?" • Un Boulanger fait tourner le four 3× plus vite.":""}`;else if(c.kind==="cuisine")t.textContent=`Un Cuisinier y prépare des repas : 1 🍖 Viande + 1 🥕 Carotte → 1 🍲 Repas (mangé en priorité, gros bonus de moral). Repas prêts : ${m.stock.repas||0}${m.survivors.some(p=>p.role==="cook"&&(!p.stage||p.stage==="adulte"))?"":" • ⚠️ Aucun Cuisinier assigné !"}`;else if(c.kind==="infirmary")t.textContent=`Les Soigneurs y soignent les blessés beaucoup plus vite. Santé moyenne du village : ${Math.round(m.survivors.reduce((p,_)=>p+(_.health??100),0)/Math.max(1,m.survivors.length))}%${m.survivors.some(p=>p.role==="healer"&&(!p.stage||p.stage==="adulte"))?"":" • ⚠️ Aucun Soigneur assigné !"}`;else if(c.kind==="chenil"){const p=_=>m.dogs.filter(M=>M.stage===_).length;t.textContent=`🐶 Chiots : ${p("chiot")} • 🐕 Gardes : ${p("garde")} • 🐺 Combat : ${p("combat")} (places : ${m.dogs.length}/${uc()}) • Progression : chiot →(1 jour)→ chien de garde →(2 jours, 1 seul avec un Dresseur)→ chien de combat • Chaque chien mange 1 🍖 Viande par jour, prise automatiquement au Grenier${m.dogsHungry?" • ⚠️ AFFAMÉS : pas assez de viande, ils ne défendent pas !":""} • Un Dresseur donne +25 % de dégâts aux chiens.`,n.appendChild(It("🐶 Adopter un chiot (40🪙)",()=>{m.gold<40||m.dogs.length>=uc()||(m.gold-=40,m.dogs.push({stage:"chiot",ageDays:0}),mf(),Ie(),Nt(i),pe("Chenil","🐶 Un chiot rejoint le village ! Nourri chaque jour (1 🍖), il deviendra chien de garde demain."))},"btn-g"))}else c.kind==="watchtower"?t.textContent="Un tireur posté en hauteur : il tire sur les zombies et chaque tour donne +15 % de dégâts à toutes tes défenses (max +45 %).":c.kind==="traps"?t.textContent="Des pointes au sol : les zombies qui marchent dessus prennent 12 dégâts (déclenchement toutes les 0,6 s). Place-les sur leur chemin, près de la palissade !":c.kind==="spotlight"?t.textContent=`La nuit réelle (19h-7h), les zombies éclairés avancent 18 % moins vite et tes défenses font +15 % de dégâts. Il consomme de l'électricité la nuit : sans courant, il s'éteint. ${Xo?"🔦 Actif en ce moment !":"Éteint (jour ou panne de courant)."}`:c.kind==="reservoir"?t.textContent=`Stocke l'eau : +40 de capacité (brute et potable). Actuel : 🌊 ${Math.floor(((s=m.water)==null?void 0:s.brute)||0)} brute, 💧 ${Math.floor(((r=m.water)==null?void 0:r.potable)||0)} potable / ${dc()}.`:c.kind==="purificateur"?t.textContent="Transforme l'eau brute de la rivière en eau potable (environ 1 unité / 4 s, plus vite en montant de niveau). Sans eau potable, les habitants ont soif et perdent santé et moral.":c.kind==="recuperateur"?t.textContent=`Collecte l'eau de pluie : beaucoup quand il pleut (météo Pluie), un filet le reste du temps. Météo du jour : ${ya()} ${m.weather}.`:c.kind==="solaire"?t.textContent=`Produit de l'électricité le jour réel (7h-19h) — et 0 la nuit, c'est la physique : les éoliennes et les batteries prennent le relais. Stock actuel : ⚡ ${Math.floor(((o=m.energy)==null?void 0:o.stock)||0)}/${aa()}.`:c.kind==="eolienne"?t.textContent=`Produit jour et nuit selon la météo : Vent ≫ Pluie > Nuageux > Soleil. Météo du jour : ${ya()} ${m.weather}. Stock actuel : ⚡ ${Math.floor(((a=m.energy)==null?void 0:a.stock)||0)}/${aa()}.`:c.kind==="batterie"?t.textContent=`Stocke l'électricité : +40 de capacité. Indispensable pour passer la nuit (projecteurs, Serre) quand les panneaux dorment. Stock actuel : ⚡ ${Math.floor(((l=m.energy)==null?void 0:l.stock)||0)}/${aa()}.`:c.kind==="road"?t.textContent="Les habitants marchent 30 % plus vite quand ils sont sur une route. Aligne-les entre la maison, le potager, l'élevage et tes bâtiments ! Déplaçable gratuitement avec le bouton ✥ Déplacer.":t.textContent=`Tourelle Niv.${m.turretLv} • Tire automatiquement.`;if(c.state==="building")t.textContent+=` 🏗️ En construction : ${Math.floor((c.buildP||0)*100)}% — regarde-le grandir ! Un Constructeur dessus accélère le chantier ×3.`;else if(c.upgrading)t.textContent+=` 🔨 Amélioration vers le niveau ${c.upgrading} en cours : ${Math.floor((c.buildP||0)*100)}% — un Constructeur dessus accélère le chantier ×3.`;else if((c.level||1)<5){const p=c.level||1,_=Math.round(f.gold*.8*p),M=Math.round(f.scrap*.8*p),g=Math.round((f.wood||0)*.8*p);n.appendChild(It(`⬆️ Améliorer → Niv.${p+1} (${_}🪙${M?`, ${M}⚙️`:""}${g?`, ${g}🪵`:""}) • chantier ~${Wu(p+1)}s`,()=>{m.gold<_||m.scrap<M||m.wood<g||(m.gold-=_,m.scrap-=M,m.wood-=g,c.upgrading=p+1,c.buildP=0,c.buildDur=Wu(p+1),Ie(),Nt(i),pe("Camp",`🏗️ Chantier lancé : ${f.label} vers le niveau ${p+1} — regarde l'échafaudage monter !`))},"btn-b"))}n.appendChild(It(`Retirer (+${f.refundGold}🪙${f.refundScrap?` +${f.refundScrap}⚙️`:""}${f.refundWood?` +${f.refundWood}🪵`:""})`,()=>{m.gold+=f.refundGold,m.scrap+=f.refundScrap,m.wood+=f.refundWood||0,m.customBuildings=m.customBuildings.filter(p=>p.id!==c.id),Ra(),Ie(),e.textContent="Homestead",t.textContent="Structure retirée.",n.innerHTML=""},"btn-r"))}else if(i.kind==="plot"){const c=m.plots[i.idx],f=c.sizeLv||1;if(!c.unlocked){e.textContent=`Parcelle #${i.idx+1} (verrouillée)`,t.textContent="Achète cette parcelle pour agrandir ton potager.",n.appendChild(It("Débloquer (50🪙)",()=>{m.gold<50||(m.gold-=50,c.unlocked=!0,ac(),Ie(),Nt(i),pe("Potager",`Parcelle #${i.idx+1} débloquée !`))},"btn-b"));return}e.textContent=`Parcelle #${i.idx+1} (Taille Niv.${f})`;const p=Zt[c.crop]||Zt.carottes;if(t.textContent=c.state==="empty"?"Vide : choisis une culture (le Jardinier replante tout seul).":c.state==="ready"?`${p.icon} ${p.label} mûre(s) !`:`${p.icon} ${p.label} — Croissance ${Math.round(c.progress*100)}%${c.fertilized?" (engrais fumier : +50 %)":""}`,c.state==="empty"&&Object.entries(Zt).forEach(([_,M])=>{n.appendChild(It(`${M.icon} ${M.label} (${M.grow}s, +${M.yield*f}) 🌱×${_==="salades"?"∞":m.seeds[_]||0}`,()=>{B_(c,_)&&(pe("Potager",`Planté : ${M.icon} ${M.label} sur la parcelle #${i.idx+1}`),Nt(i))},"btn-g"))}),c.state==="ready"&&n.appendChild(It(`Récolter (+${p.yield*f} ${p.icon} au Grenier)`,()=>{F_(c,f,"Potager"),Nt(i)},"btn-g")),f<3){const _=65*f,M=5*f;n.appendChild(It(`Agrandir (${_}🪙, ${M}⚙️)`,()=>{m.gold<_||m.scrap<M||(m.gold-=_,m.scrap-=M,c.sizeLv=f+1,ac(),Ie(),Nt(i),pe("Potager",`Parcelle #${i.idx+1} agrandie (Niv.${c.sizeLv}) !`))},"btn-b"))}}else if(i.kind==="farm"){const c=m.farm,f=c.penLv||1;if(e.textContent=`Élevage (Enclos Niv.${f})`,t.textContent=`🐔 ${c.chickens||0} (🥚 Œufs, mange blé/maïs) • 🐑 ${c.sheep} (🧶 Laine + 🥛 Lait, mange orge) • 🐷 ${c.pigs} (🍖 Viande, mange carottes/pdt) • 🐄 ${c.cows} (🥛 Lait, mange orge) • 🐎 ${c.horses} (💩 Fumier, mange orge)${c.alert?` • ⚠️ Il manque ${c.alert}`:""}`,n.appendChild(It("+ Poule (25🪙)",()=>{m.gold<25||(m.gold-=25,c.chickens=(c.chickens||0)+1,Ie(),Nt(i),pe("Élevage","Une poule rejoint l'enclos : des œufs en vue !"))})),n.appendChild(It("+ Mouton (30🪙)",()=>{m.gold<30||(m.gold-=30,c.sheep++,Ie(),Hs(),Nt(i))})),n.appendChild(It("+ Cochon (55🪙)",()=>{m.gold<55||(m.gold-=55,c.pigs++,Ie(),Hs(),Nt(i))})),f>=2&&n.appendChild(It("+ Vache (95🪙, 5⚙️)",()=>{m.gold<95||m.scrap<5||(m.gold-=95,m.scrap-=5,c.cows++,Ie(),Hs(),Nt(i))})),f>=3&&n.appendChild(It("+ Cheval (120🪙, 8⚙️)",()=>{m.gold<120||m.scrap<8||(m.gold-=120,m.scrap-=8,c.horses++,Ie(),Hs(),Nt(i))})),f<3){const p=90*f,_=10*f;n.appendChild(It(`Agrandir enclos (${p}🪙, ${_}⚙️)`,()=>{m.gold<p||m.scrap<_||(m.gold-=p,m.scrap-=_,c.penLv=f+1,Ie(),Hs(),Nt(i),pe("Élevage",`Enclos agrandi au niveau ${c.penLv} !`))},"btn-b"))}}else if(i.kind==="house"){e.textContent=`Maison Niv.${m.houseLv} • Camp Niv.${m.campLv}`,t.textContent=`Améliore la défense ou agrandis la zone de construction. 🛏️ Lits : ${m.survivors.length}/${bs()} — chaque niveau de Maison ajoute 2 lits, et chaque 🏠 Cabane construite (Mode Création) aussi : +2 lits, +1 par niveau. 🛡️ Palissade Niv.${((h=m.palissade)==null?void 0:h.level)||1} : ${Math.round(m.def)}/${Ln()} PV.${m.houseUp?` 🔨 Amélioration de la Maison en cours : ${Math.floor((m.houseUp.p||0)*100)}% — un Constructeur dessus accélère le chantier ×3.`:""}`,m.houseUp||n.appendChild(It(`Améliorer (${m.houseLv*80}🪙, 10⚙️) • chantier ~${15+(m.houseLv+1)*20}s`,()=>{m.gold<m.houseLv*80||m.scrap<10||(m.gold-=m.houseLv*80,m.scrap-=10,m.houseUp={p:0,dur:15+(m.houseLv+1)*20},Ie(),Nt(i),pe("Camp",`🏗️ Chantier lancé : la Maison passe niveau ${m.houseLv+1} — regarde l'échafaudage autour !`))}));const c=((d=m.palissade)==null?void 0:d.level)||1;if(c<3){const f=A_[c];n.appendChild(It(`🛡️ Palissade → Niv.${c+1} ${f.label} (${f.gold}🪙, ${f.scrap}⚙️)`,()=>{m.gold<f.gold||m.scrap<f.scrap||(m.gold-=f.gold,m.scrap-=f.scrap,m.palissade||(m.palissade={level:1}),m.palissade.level=c+1,m.def=Ln(),Pa(),Ie(),Nt(i),pe("Camp",`🛡️ Palissade améliorée : ${f.label} ! Défense restaurée au maximum (${Ln()} PV).`))},"btn-b"))}if(m.campLv<3){const f=120*m.campLv,p=15*m.campLv;n.appendChild(It(`Agrandir le camp (${f}🪙, ${p}⚙️)`,()=>{m.gold<f||m.scrap<p||(m.gold-=f,m.scrap-=p,m.campLv++,Ie(),Nt(i),pe("Camp",`Zone de construction agrandie (Niv.${m.campLv}) !`))},"btn-b"))}}else i.kind==="turret"?(e.textContent=`Tourelle #${i.idx+1} Niv.${m.turretLv}`,t.textContent="Cadence et dégâts accrus.",n.appendChild(It(`Améliorer (${m.turretLv*70}🪙, 12⚙️)`,()=>{m.gold<m.turretLv*70||m.scrap<12||(m.gold-=m.turretLv*70,m.scrap-=12,m.turretLv++,Ie(),Nt(i))}))):i.kind==="armory"&&(e.textContent=`Armurerie • Fusil Niv.${m.gunLv}`,t.textContent="Augmente les dégâts de tes gardes et tes clics.",n.appendChild(It(`Améliorer (${m.gunLv*60}🪙, 8⚙️)`,()=>{m.gold<m.gunLv*60||m.scrap<8||(m.gold-=m.gunLv*60,m.scrap-=8,m.gunLv++,Ie(),Nt(i))})))}document.querySelectorAll(".tab").forEach(i=>{i.onclick=()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active")),i.classList.add("active");const e=i.dataset.focus;if(e==="all"){N_(),an.target.set(0,1.2,0),hn.position.set(22,18,24);return}if(e==="team"){Ys();return}if(e==="grenier"){Yi();return}if(e==="village"){ws();return}if(e==="water"){id();return}if(e==="advisor"){_f();return}e==="house"?(Nt({kind:"house"}),an.target.set(rt.position.x,1.5,rt.position.z),hn.position.set(rt.position.x+11,9,rt.position.z+12)):e==="armory"?(Nt({kind:"armory"}),an.target.set(Bt.position.x,1.2,Bt.position.z),hn.position.set(Bt.position.x+9,8,Bt.position.z+10)):e==="plots"?(Nt({kind:"plot",idx:0}),an.target.set(-4.4,.5,3.6),hn.position.set(4,10,14)):e==="farm"?(Nt({kind:"farm"}),an.target.set(Yt.position.x,.8,Yt.position.z),hn.position.set(Yt.position.x+8,8,Yt.position.z+9)):(an.target.set(0,1.2,0),hn.position.set(22,18,24))}});function U_(){var M,g,v;document.getElementById("gold").textContent=m.gold,document.getElementById("food").textContent=li(),document.getElementById("scrap").textContent=m.scrap;const i=document.getElementById("wood");i&&(i.textContent=m.wood||0);const e=document.getElementById("waterPot");e&&(e.textContent=Math.floor(((M=m.water)==null?void 0:M.potable)||0));const t=document.getElementById("waterRaw");t&&(t.textContent=Math.floor(((g=m.water)==null?void 0:g.brute)||0));const n=document.getElementById("energy");n&&(n.textContent=Math.floor(((v=m.energy)==null?void 0:v.stock)||0));const s=document.getElementById("energyFlow");s&&(s.textContent=`+${(m.energyProd||0).toFixed(1)} -${(m.energyCons||0).toFixed(1)}`);const r=document.getElementById("defMax");r&&(r.textContent=Ln());const o=document.getElementById("defPow");o&&(o.textContent=eC());const a=document.getElementById("villageLv");a&&(a.textContent=tC());const l=document.getElementById("popCount");l&&(l.textContent=m.survivors.length);const h=document.getElementById("popBeds");h&&(h.textContent=bs());const d=document.getElementById("arrivalPill");d&&(d.style.display=m.pendingArrival?"":"none",m.pendingArrival&&(document.getElementById("arrivalName").textContent=m.pendingArrival.name));const c=document.getElementById("weatherPill");c&&(c.textContent=`${ya()} ${m.weather||"Soleil"}`);const f=document.getElementById("stockItems");if(f){const T=Object.keys(yn).map(A=>{var U;const R=yn[A],k=Math.floor(((U=m.stock)==null?void 0:U[A])||0);return`<span style="${k?"":"opacity:.45;"}">${R.icon} ${R.label} <b>${k}</b></span>`}).join("");f._h!==T&&(f.innerHTML=T,f._h=T)}document.getElementById("hp").textContent=Math.round(m.hp),document.getElementById("def").textContent=Math.round(m.def),document.getElementById("wave").textContent=m.wave,document.getElementById("zCount").textContent=Ft.length;const p=document.getElementById("day");p&&(p.textContent=m.day);const _=document.getElementById("countdown");if(_){const T=document.getElementById("nextAttackHour");if(T){const b=df(new Date),I=Dc(new Date);T.textContent=m.lastAttackSlot!==_a(I.t,I.h)?`${I.h}h00 (en cours !)`:`${b.h}h00`}const A=Math.max(0,E_()-new Date),R=Math.floor(A/1e3),k=String(Math.floor(R/3600)).padStart(2,"0"),U=String(Math.floor(R%3600/60)).padStart(2,"0"),E=String(R%60).padStart(2,"0");_.textContent=`${k}:${U}:${E}`}m.plots.forEach((T,A)=>{const R=nr[A];if(!R)return;R.plant&&R.plant.userData.cropKey!==(T.crop||"salades")&&(R.plant=x_(R.g,R.plant,T.crop||"salades"));const k=R.plant;if(k)if(!T.unlocked||T.state==="empty")k.scale.set(.01,.01,.01);else{const U=(.45+T.progress*.9)*(1+((T.sizeLv||1)-1)*.18);k.scale.set(U,U,U)}})}document.getElementById("waveBtn").onclick=S_;document.getElementById("eatBtn").onclick=()=>{const i=J0();if(!i){pe("Camp","Le Grenier est vide : rien à manger !");return}m.hp=Math.min(100,m.hp+25),m.hp>0&&(window._gameOverLogged=!1),Ie(),pe("Camp",`Repas pris au Grenier (${yn[i].icon} ${yn[i].label}) : +25❤️`)};document.getElementById("repairBtn").onclick=()=>{m.gold<25||m.def>=Ln()||(m.gold-=25,m.def=Math.min(Ln(),m.def+50),Ie())};document.getElementById("resetBtn").onclick=()=>{localStorage.removeItem(Gd),m=qu(),window._gameOverLogged=!1,ho(!1),Ie(),lf(m),ac(),Hs(),Ra(),tr(),pe("Système","Partie réinitialisée (Départ Niveau 1).")};const iC=[{x:rt.position.x,z:rt.position.z,r:4.1},{x:Bt.position.x,z:Bt.position.z,r:2.3},{x:Yt.position.x,z:Yt.position.z,r:2.8}];function sC(i,e=!1){const t=e?30:10.2,n=e?26:8.2;i.x=Math.max(-t,Math.min(t,i.x)),i.z=Math.max(-n,Math.min(n,i.z));for(const s of iC){const r=i.x-s.x,o=i.z-s.z,a=Math.hypot(r,o);if(a<s.r){const l=a>.001?r/a:1,h=a>.001?o/a:0;i.x=s.x+l*s.r,i.z=s.z+h*s.r}}}let Cl=null,mg="";function O_(){const i=(m.lots||[]).map(e=>e.state).join(",")+"|"+(m.bridge?1:0);return Cl&&mg===i||(Cl=C_(),mg=i),Cl}function rC(i,e,t,n,s,r,o,a){const l=(t-i)*(a-r)-(n-e)*(o-s);if(Math.abs(l)<1e-9)return!1;const h=((s-i)*(a-r)-(r-e)*(o-s))/l,d=((s-i)*(n-e)-(r-e)*(t-i))/l;return h>.02&&h<1&&d>.001&&d<.999}function la(i,e,t,n){const s=O_();for(let r=0;r<s.length;r++){const o=s[r];if(rC(i,e,t,n,o[0],o[1],o[2],o[3]))return!0}return!1}function rd(i,e,t){return la(i.x,i.z,e,t)?la(i.x,i.z,e,i.z)?la(i.x,i.z,i.x,t)?!1:(i.z=t,!0):(i.x=e,!0):(i.x=e,i.z=t,!0)}function oC(){const i=[{x:0,z:8.4},{x:0,z:12.2},{x:-13.8,z:11.8},{x:13.8,z:11.8},{x:-13.8,z:-11.8},{x:13.8,z:-11.8}],e=(m.lots||[]).find(t=>t.id==="rive");return e&&e.state==="cleared"&&m.bridge&&i.push({x:0,z:-16.6},{x:0,z:-21.4}),i}function aC(i,e,t,n){const s=[{x:i,z:e},...oC(),{x:t,z:n}],r=s.length,o=new Array(r).fill(1/0);o[0]=0;const a=new Array(r).fill(-1),l=new Array(r).fill(!1);for(let c=0;c<r;c++){let f=-1,p=1/0;for(let _=0;_<r;_++)!l[_]&&o[_]<p&&(p=o[_],f=_);if(f===-1||(l[f]=!0,f===r-1))break;for(let _=0;_<r;_++){if(_===f||l[_]||la(s[f].x,s[f].z,s[_].x,s[_].z))continue;const M=Math.hypot(s[_].x-s[f].x,s[_].z-s[f].z);o[f]+M<o[_]&&(o[_]=o[f]+M,a[_]=f)}}if(!isFinite(o[r-1]))return null;const h=[];let d=r-1;for(;d>0;)h.unshift(s[d]),d=a[d];return h}function k_(i,e,t,n,s){let r=i._nav;const o=r&&r.length?r[r.length-1]:null;for((!r||!r.length||!o||Math.hypot(o.x-n,o.z-s)>1)&&(r=la(e,t,n,s)?aC(e,t,n,s)||[{x:n,z:s}]:[{x:n,z:s}],i._nav=r);r.length>1&&Math.hypot(r[0].x-e,r[0].z-t)<.35;)r.shift();return r[0]}function lC(i){let e=0,t=0,n=1/0;for(const a of O_()){const l=a[2]-a[0],h=a[3]-a[1],d=l*l+h*h||1;let c=((i.x-a[0])*l+(i.z-a[1])*h)/d;c=Math.max(0,Math.min(1,c));const f=a[0]+l*c,p=a[1]+h*c,_=Math.hypot(i.x-f,i.z-p);_<n&&(n=_,e=f,t=p)}let s=i.x-e,r=i.z-t;const o=Math.hypot(s,r);if(o<.01){s=i.x,r=i.z;const a=Math.hypot(s,r)||1;s/=a,r/=a}else s/=o,r/=o;return{x:e+s*.55,z:t+r*.55}}function Jt(i,e,t,n,s){var c;const r=i.group.position;m.customBuildings.some(f=>f.kind==="road"&&Math.abs(f.x-r.x)<1.5&&Math.abs(f.z-r.z)<1.5)&&(n*=1.3),(c=m.village)!=null&&c.charrette&&(n*=1.15);const o=k_(i,r.x,r.z,e,t),a=o.x!==e||o.z!==t,l=o.x-r.x,h=o.z-r.z,d=Math.hypot(l,h);if(d>.25){const f=Math.min(d,n*s);return rd(r,r.x+l/d*f,r.z+h/d*f),sC(r,!0),i.group.lookAt(o.x,0,o.z),i.moving=!0,i.speedNow=n,i.phase+=s*(4.5+n*1.7),!1}return i.moving=!1,!a}function cC(){for(let i=0;i<m.plots.length;i++){const e=m.plots[i];if(e.unlocked&&e.state==="ready")return{type:"base",idx:i,action:"harvest",pos:nr[i].g.position}}for(const i of ir.values())if(i.data.kind==="plot"&&i.data.state==="ready")return{type:"custom",id:i.data.id,action:"harvest",pos:i.group.position};for(let i=0;i<m.plots.length;i++){const e=m.plots[i];if(e.unlocked&&e.state==="empty")return{type:"base",idx:i,action:"plant",pos:nr[i].g.position}}return null}function Nc(){const i={},e=n=>{n&&(i[n]=(i[n]||0)+1)};m.plots.forEach(n=>{n.unlocked&&n.state==="growing"&&e(n.crop)}),m.customBuildings.forEach(n=>{n.kind==="plot"&&n.state==="growing"&&e(n.crop)});const t=Object.keys(Zt).filter(n=>(m.seeds[n]||0)>0);return t.length?(t.sort((n,s)=>{const r=(m.stock[n]||0)+(i[n]||0)*(Zt[n].yield||5),o=(m.stock[s]||0)+(i[s]||0)*(Zt[s].yield||5);return r-o}),t[0]):null}function F_(i,e,t,n){const s=Zt[i.crop]||Zt.carottes;let r=s.yield*(e||1);i.fertilized&&(r=Math.round(r*1.5),i.fertilized=!1),m.stock[i.crop]=(m.stock[i.crop]||0)+r,m.seeds[i.crop]=(m.seeds[i.crop]||0)+1,i.state="empty",i.progress=0,n&&xn(n,4),vi("harvest",1),Ie(),pe(t||"Potager",`Récolte : +${r} ${s.icon} ${s.label} au Grenier (+1 graine)`)}function B_(i,e){let t=e||Nc()||i.crop||"carottes";return(m.seeds[t]||0)<=0&&(t="salades"),(m.seeds[t]||0)<=0?!1:(m.seeds[t]--,i.crop=t,i.state="growing",i.progress=.02,(m.stock.fumier||0)>0&&(m.stock.fumier--,i.fertilized=!0),Ie(),!0)}function hC(i){let e=0;return qs.forEach((t,n)=>{var a,l,h;const s=t.data.role;t.cd-=i,t.working=null,t.firing=!1,t.moving=!1;const r=t.data,o=1+.04*((r.level||1)-1);if(r.stage&&r.stage!=="adulte"||(r.health??100)<=25){const d=rt.position.x+1.5+Math.cos(performance.now()*6e-4+n*2.1)*1.8,c=rt.position.z+2+Math.sin(performance.now()*6e-4+n*2.1)*1.5;Jt(t,d,c,1.4,i),Zu(t,i,performance.now());return}if(s==="garden")if((!t.task||t.task.type==="base"&&((a=m.plots[t.task.idx])==null?void 0:a.state)!==(t.task.action==="harvest"?"ready":"empty"))&&(t.task=cC()),t.task){if(Jt(t,t.task.pos.x+1.1,t.task.pos.z+1.1,3*o,i)&&(t.working="garden",t.workTimer+=i,t.workTimer>=.7)){if(t.workTimer=0,t.task.type==="base"){const c=m.plots[t.task.idx];t.task.action==="harvest"&&c.state==="ready"?F_(c,c.sizeLv||1,t.data.name,t.data):t.task.action==="plant"&&c.state==="empty"&&B_(c)&&(xn(t.data,2),pe(t.data.name,`Plante auto #${t.task.idx+1} (${(Zt[c.crop]||{}).icon||""} ${c.crop})`))}else if(t.task.type==="custom"){const c=m.customBuildings.find(f=>f.id===t.task.id);if(c&&c.state==="ready"){const f=Zt[c.crop]||Zt.salades;m.stock[c.crop]=(m.stock[c.crop]||0)+Math.round(f.yield*(1+.2*(Vi(c)-1))),m.seeds[c.crop]=(m.seeds[c.crop]||0)+1,vi("harvest",1);let p=Nc()||c.crop;c.crop=p,(m.seeds[p]||0)>0?m.seeds[p]--:(m.seeds.salades||0)>0&&(p="salades",c.crop=p,m.seeds.salades--),c.state="growing",c.progress=.02,xn(t.data,4),Ie(),pe(t.data.name,`Récolte auto (parcelle ajoutée) : +${f.yield} ${f.icon} au Grenier, replanté en ${p}`)}}t.task=null}}else{const d=-4.2+Math.cos(performance.now()*7e-4+n)*2.1,c=4.6+Math.sin(performance.now()*7e-4+n)*1.4;Jt(t,d,c,1.8,i)}else if(s==="farm"){e++;const d=performance.now()*9e-4+n*1.7,c=Yt.position.x+Math.cos(d)*3.1,f=Yt.position.z+Math.sin(d)*2.5;Jt(t,c,f,2.2,i)}else if(s==="guard"){const d=-1.5+n%3*2.5+Math.sin(performance.now()*8e-4+n)*1.2,c=6.2+Math.cos(performance.now()*7e-4+n)*1;if(Ft.length){t.firing=!0;const f=Ft[0];if(t.group.lookAt(f.mesh.position.x,0,f.mesh.position.z),t.cd<=0){t.cd=Math.max(.42,1.05-m.gunLv*.1);const p=m.survivors.some(_=>_.role==="trainer"&&(!_.stage||_.stage==="adulte"))?1.1:1;f.hp-=(8+m.gunLv*5)*(1+.05*((r.level||1)-1))*p*kr,ra(t.group.position.clone().add(new F(0,1.3,0)),f.mesh.position.clone().add(new F(0,1.2,0)),16755021)}}else Jt(t,d,c,2.1*o,i)}else if(s==="scavenger"){t.exped||(t.exped={phase:"wait",wait:2+Math.random()*4});const d=n*2.3+.7,c=Math.cos(d)*15,f=Math.sin(d)*15;if(t.exped.phase==="wait")t.exped.wait-=i,Jt(t,1.5+Math.cos(n*2)*1.6,4.6+Math.sin(n*2)*1.2,1.8,i),t.exped.wait<=0&&(t.exped.phase="out");else if(t.exped.phase==="out")Jt(t,c,f,3.4*o,i)&&(t.exped.phase="loot",t.exped.wait=0);else if(t.exped.phase==="loot")t.working="loot",t.exped.wait+=i,t.exped.wait>=2.5&&(t.exped.wait=0,t.exped.phase="back");else if(Jt(t,1.5,4.6,3.4*o,i)){const p=new Date().getHours(),_=p>=19||p<7,M=_?2+Math.floor(Math.random()*6):5+Math.floor(Math.random()*11);m.scrap+=M,xn(r,6),Ie(),pe(r.name,`Expédition ${_?"de nuit (proche du camp, rendement réduit)":"de jour"} : +${M}⚙️ de ferraille`),t.exped.phase="wait",t.exped.wait=4+Math.random()*5}}else if(s==="lumberjack"){const d=m.lots.find(c=>c.state==="clearing");if(d){const c=vo.find(g=>g.id===d.id),f=I_(c),p=Kr(d),_=f[Math.max(0,p-1)]||{x:(c.rect.x0+c.rect.x1)/2,z:(c.rect.z0+c.rect.z1)/2};(!t.lotWork||t.lotWork.id!==d.id)&&(t.lotWork={id:d.id,phase:"go",wait:0});const M=t.lotWork;if(M.phase==="go")Jt(t,_.x,_.z,3*o,i)&&(M.phase="chop");else if(t.working="chop",M.wait+=i,M.wait>=2.5){M.wait=0,M.phase="go";const g=Kr(d);d.progress=Math.min(100,(d.progress||0)+6),m.wood=(m.wood||0)+1,xn(r,3),Kr(d)!==g&&(co(),pe(r.name,`🌲 Arbre abattu dans le lot « ${c.name} » : défrichage ${Math.floor(d.progress)}% (+1🪵 récupéré)`)),Ie()}}else{t.lotWork=null,t.wood||(t.wood={phase:"go",wait:0,target:null,carry:null,plantSpot:null});const c=t.wood;if(c.phase==="go")(!c.target||c.target.ref.state==="falling"||c.target.type==="tree"&&c.target.ref.state!=="ready"||c.target.type==="rock"&&c.target.ref.state!=="idle")&&(c.target=g2()),c.target?Jt(t,c.target.ref.x,c.target.ref.z,3*o,i)&&(c.phase="chop",c.wait=0):Jt(t,-3.5,5.5,2*o,i);else if(c.phase==="chop")t.working="chop",c.wait+=i,(l=c.target)!=null&&l.ref.group&&c.target.type==="tree"&&(c.target.ref.group.rotation.z=Math.sin(performance.now()*.045)*.035),c.wait>=3&&(c.wait=0,c.target&&(c.target.ref.state="falling",c.target.ref.fallT=0,c.target.ref.group.rotation.z=0,c.carry=c.target.type),c.target=null,c.phase="back");else if(c.phase==="back"){if(Jt(t,-2,3.5,3*o,i)){const f=c.carry==="rock";if(f){m.scrap=(m.scrap||0)+2;const p=rg();p&&a_(p.x,p.z),pe(r.name,"Rocher brisé près du camp : +2⚙️ de ferraille récupérée dans les décombres")}else{const p=Math.max(1,Math.round(2*((h=m.village)!=null&&h.haches?1.5:1)));m.wood=(m.wood||0)+p,vi("wood",p),pe(r.name,`Retour de la forêt : +${p}🪵 de bois`)}xn(r,4),Ie(),c.carry=null,c.plantSpot=f?null:rg(),c.phase=c.plantSpot?"plant":"go"}}else c.phase==="plant"?c.plantSpot?Jt(t,c.plantSpot.x,c.plantSpot.z,3.2*o,i)&&(c.phase="dig",c.wait=0):c.phase="go":c.phase==="dig"&&(t.working="garden",c.wait+=i,c.wait>=2&&(c.wait=0,Qd(c.plantSpot.x,c.plantSpot.z,0),pe(r.name,`🌱 ${r.name} a planté un jeune arbre loin du camp : la forêt se régénère, elle ne manquera jamais.`),c.plantSpot=null,c.phase="go"))}}else if(s==="merchant"){t.merch||(t.merch={phase:"market",wait:0});const d=m.customBuildings.find(p=>p.kind==="market"&&p.state!=="building"),c=d?{x:d.x+1.8,z:d.z+1.8}:{x:-2,z:3.5},f=t.merch.phase==="market"?c:{x:-2.5,z:4.5};Jt(t,f.x,f.z,2.6*o,i)&&(t.merch.wait+=i,t.merch.wait>5&&(t.merch.wait=0,t.merch.phase=t.merch.phase==="market"?"grenier":"market"))}else if(s==="architect"){const d=m.customBuildings.find(f=>f.state==="building"||f.upgrading),c=d?{x:d.x+2.8,z:d.z+2.8}:m.houseUp?{x:rt.position.x+3.2,z:rt.position.z+2.5}:null;if(c)Jt(t,c.x,c.z,2.8*o,i);else{const f=performance.now()*6e-4+n*2.1;Jt(t,rt.position.x+Math.cos(f)*2.6,rt.position.z+2.2+Math.sin(f)*1.6,1.8*o,i)}}else if(s==="builder"){const d=m.customBuildings.find(f=>f.state==="building"||f.upgrading),c=d?{x:d.x,z:d.z,target:d}:m.houseUp?{x:rt.position.x,z:rt.position.z,target:m.houseUp}:null;if(c)Jt(t,c.x+2,c.z+2,3.2*o,i)&&(t.working="chop",c.target._helped=!0);else{const f=performance.now()*8e-4+n*1.9;Jt(t,Math.cos(f)*3.4,1.5+Math.sin(f)*3,2*o,i)}}else{const d=performance.now()*8e-4+n*1.9;Jt(t,Math.cos(d)*3.4,1.5+Math.sin(d)*3,2*o,i)}Zu(t,i,performance.now())}),e}new F(0,0,0);let gg=performance.now(),Hh=!1,Gh=0,Wh=0,$h=0,Xh=0,jh=0,kr=1,Xo=!1;function z_(i){var h,d;requestAnimationFrame(z_);const e=Math.min(.05,(i-gg)/1e3);gg=i,Wh+=e,Wh>=1&&(Wh=0,lf(m)),Yr>0&&(zl-=e,zl<=0&&(zl=.4,Yr--,O2())),m.plots.forEach(c=>{var f;c.unlocked&&c.state==="growing"&&(c.progress+=e*dg()/(((f=Zt[c.crop])==null?void 0:f.grow)||45),c.progress>=1&&(c.progress=1,c.state="ready"))}),kr=1+Math.min(.45,m.customBuildings.filter(c=>c.kind==="watchtower"&&c.state!=="building").length*.15);const t=new Date().getHours();Xo=Xn("spotlight")&&(t>=19||t<7)&&(((h=m.energy)==null?void 0:h.stock)||0)>0,Xo&&(kr*=1.15);const s=1+hC(e)*.35;$h+=e,$h>=1&&($h=0,H2()),n2(e),i2(e),jh+=e,jh>=45&&(jh=0,ff());const r=(d=m.village)!=null&&d.fondations?1.5:1;m.customBuildings.forEach(c=>{var g;const f=ir.get(c.id),p=c.state==="building",_=!!c.upgrading;if(!p&&!_)return;const M=c._helped?3:1;if(c._helped=!1,c.buildP=Math.min(1,(c.buildP||0)+e/(c.buildDur||30)*r*M),f){if(!f.scaffold){const[v,T,A]=U2[c.kind]||[3.6,3.6,3.2];f.scaffold=ug(v,T,A),Ue.add(f.scaffold)}f.scaffold.position.set(c.x,0,c.z),f.scaffold.rotation.y=c.rotY||0,p&&c.kind!=="road"&&c.kind!=="plot"&&f.group.scale.set(.7+.3*c.buildP,.25+.75*c.buildP,.7+.3*c.buildP)}if(c.buildP>=1){const v=((g=$i[c.kind])==null?void 0:g.label)||c.kind;p?(c.state=c.kind==="plot"?"growing":"active",c.kind==="plot"&&(c.progress=.02),pe("Camp",`✅ Construction terminée : ${v} est prêt !`)):(c.level=c.upgrading,c.upgrading=null,pe("Camp",`✅ Amélioration terminée : ${v} passe niveau ${c.level} !`)),c.buildP=0,vi("build",1),f&&(f.group.scale.set(1,1,1),f.scaffold&&(Ue.remove(f.scaffold),f.scaffold=null)),Ra(),Ie()}});for(let c=qr.length-1;c>=0;c--){const f=qr[c];if(f.state==="grow")f.growth=Math.min(1,f.growth+e/150),f.group.scale.setScalar(f.baseScale*(.25+.75*f.growth)),f.growth>=1&&(f.state="ready");else if(f.state==="falling"){f.fallT+=e/.9;const p=Math.min(1,f.fallT);f.group.rotation.x=p*p*1.45,f.group.position.y=-.3*p*p,p>=1&&(Ue.remove(f.group),qr.splice(c,1))}}for(let c=ia.length-1;c>=0;c--){const f=ia[c];if(f.state!=="falling")continue;f.fallT+=e/.6;const p=Math.min(1,f.fallT);f.group.scale.setScalar(Math.max(.05,1-p*.95)),f.group.position.y=.25-.3*p,p>=1&&(Ue.remove(f.group),ia.splice(c,1))}if(m.houseUp){const c=m.houseUp,f=c._helped?3:1;c._helped=!1,c.p=Math.min(1,(c.p||0)+e/c.dur*r*f),Nr||(Nr=ug(5.4,4.4,3.8),Nr.position.copy(rt.position),Ue.add(Nr)),c.p>=1&&(m.houseLv++,m.def=Math.min(Ln(),m.def+45),Ue.remove(Nr),Nr=null,m.houseUp=null,pe("Camp",`✅ Maison améliorée au niveau ${m.houseLv} (+2 🛏️ lits, +45 PV de palissade) !`),vi("build",1),Ie())}m.lots.filter(c=>c.state==="clearing").forEach(c=>{const f=m.survivors.filter(_=>(!_.stage||_.stage==="adulte")&&(_.health??100)>25&&["lumberjack","scavenger","builder"].includes(_.role)).length,p=Kr(c);if(c.progress=(c.progress||0)+e*(.25+.2*f),Kr(c)!==p&&co(),c.progress>=100){c.state="cleared",c.progress=100;const _=vo.find(M=>M.id===c.id);co(),Pa(),Ie(),pe("Village",`✅ Lot « ${(_==null?void 0:_.name)||c.id} » défriché ! La palissade s'étend autour (+25 PV max) et tu peux construire dessus.`)}});const o=m.farm;o.prod||(o.prod={poule:0,mouton:0,cochon:0,vache:0,cheval:0});const a=c=>{for(const f of c)if(f.every(([p,_])=>(m.stock[p]||0)>=_))return f.forEach(([p,_])=>{m.stock[p]-=_}),!0;return!1},l=(c,f,p,_,M,g)=>{f<=0||(o.prod[c]=(o.prod[c]||0)+e*f*s/p,o.prod[c]>=1&&(o.prod[c]=0,a(_)?(o.alert&&(o.alert=""),g(),vi("produce",1),m.survivors.filter(v=>v.role==="farm"&&(!v.stage||v.stage==="adulte")).forEach(v=>xn(v,1)),Ie()):o.alert!==M&&(o.alert=M,pe("Élevage",`⚠️ Production en pause : il manque ${M} pour nourrir les animaux`))))};if(l("poule",o.chickens,45,[[["ble",1]],[["mais",1]]],"du blé ou du maïs",()=>{m.stock.oeufs=(m.stock.oeufs||0)+1}),l("mouton",o.sheep,60,[[["orge",1]]],"de l'orge",()=>{m.stock.laine=(m.stock.laine||0)+1,o.prod.moutonEvents=(o.prod.moutonEvents||0)+1,o.prod.moutonEvents%2===0&&(m.stock.lait=(m.stock.lait||0)+1)}),l("cochon",o.pigs,90,[[["carottes",1]],[["pdt",1]]],"des carottes ou des pommes de terre",()=>{m.stock.viande=(m.stock.viande||0)+1}),l("vache",o.cows,90,[[["orge",2]]],"de l'orge",()=>{m.stock.lait=(m.stock.lait||0)+2}),l("cheval",o.horses,120,[[["orge",1]]],"de l'orge",()=>{m.stock.fumier=(m.stock.fumier||0)+1}),ir.forEach(c=>{var g,v;const{data:f,group:p,plant:_}=c,M=f.movedAt&&Date.now()-f.movedAt<2e4;if(f.kind==="plot"){if(f.state==="growing"&&!M&&(f.progress=Math.min(1,(f.progress||0)+e*dg()/(((g=Zt[f.crop])==null?void 0:g.grow)||45)),f.progress>=1&&(f.state="ready")),_&&_.userData.cropKey!==(f.crop||"salades")&&(c.plant=x_(p,_,f.crop||"salades")),c.plant){const T=.45+(f.progress||0)*.9;c.plant.scale.set(T,T,T)}}else if(f.kind==="farm")!M&&f.state!=="building"&&(f.progress=(f.progress||0)+e*.04*s*(1+.25*(Vi(f)-1))),f.progress>=1&&(f.progress=0,m.stock.oeufs=(m.stock.oeufs||0)+1,Ie());else if(f.kind==="bakery"){const T=m.survivors.filter(A=>A.role==="baker"&&(!A.stage||A.stage==="adulte")&&(A.health??100)>25);(m.stock.ble||0)>=3&&!M&&f.state!=="building"?(f.progress=(f.progress||0)+e/((T.length?7:20)/(((v=m.village)!=null&&v.four?2:1)*(1+.25*(Vi(f)-1)))),f.progress>=1&&(f.progress=0,m.stock.ble-=3,m.stock.pain=(m.stock.pain||0)+2,T.forEach(A=>xn(A,3)),Ie(),pe("Boulangerie","Fournée terminée : 3 🌾 Blé → 2 🍞 Pain au Grenier"))):f.progress=0}else if(f.kind==="turret"){if(c.cooldown-=e,Ft.length&&c.cooldown<=0&&f.state!=="building"){const T=Ft[0];p.lookAt(T.mesh.position.x,p.position.y,T.mesh.position.z),c.cooldown=Math.max(.32,1.15-m.turretLv*.15),T.hp-=(10+m.turretLv*8)*kr*(1+.2*(Vi(f)-1)),ra(p.position.clone().add(new F(0,1.5,0)),T.mesh.position.clone().add(new F(0,1.1,0)))}}else if(f.kind==="watchtower"){if(c.cooldown-=e,Ft.length&&c.cooldown<=0&&f.state!=="building"){const T=Ft[0];c.cooldown=.9,T.hp-=(6+m.turretLv*3)*kr*(1+.2*(Vi(f)-1)),ra(p.position.clone().add(new F(0,5,0)),T.mesh.position.clone().add(new F(0,1.1,0)),16773808)}}else if(f.kind==="traps"){if(c.cooldown-=e,c.cooldown<=0&&f.state!=="building"){let T=!1;Ft.forEach(A=>{const R=A.mesh.position.x-p.position.x,k=A.mesh.position.z-p.position.z;R*R+k*k<5.8&&(A.hp-=12*(1+.2*(Vi(f)-1)),T=!0)}),T&&(c.cooldown=.6)}}else f.kind==="spotlight"?c.light&&(c.light.intensity=Xo?2.4:0):f.kind==="eolienne"&&c.blades&&(c.blades.rotation.z+=e*(m.weather==="Vent"?3.2:m.weather==="Pluie"?2:1.1))}),or.forEach(c=>{if(c.cooldown-=e,!Ft.length)return;const f=Ft[0];c.g.lookAt(f.mesh.position.x,c.g.position.y,f.mesh.position.z),c.cooldown<=0&&(c.cooldown=Math.max(.28,1.1-m.turretLv*.15),f.hp-=(12+m.turretLv*9)*kr,ra(c.g.position.clone().add(new F(0,1.6,0)),f.mesh.position.clone().add(new F(0,1.1,0))))}),!m.dogsHungry&&Ft.length){const c=m.survivors.some(p=>p.role==="trainer"&&(!p.stage||p.stage==="adulte")),f=m.dogs.reduce((p,_)=>{var M;return p+(((M=hc[_.stage])==null?void 0:M.dps)||0)},0)*(c?1.25:1);f>0&&(Ft[0].hp-=f*e)}oa.forEach(c=>{const f=m.customBuildings.find(k=>k.kind==="chenil"),p=f?f.x:-6,_=f?f.z:-6;let M,g;if(Ft.length&&c.data.stage!=="chiot"){const k=Ft[0].mesh.position;M=k.x,g=k.z}else{c.roam||(c.roam={state:"rest",wait:2+Math.random()*5,tx:p,tz:_});const k=c.roam;if(k.state==="rest"){if(k.wait-=e,M=c.group.position.x,g=c.group.position.z,k.wait<=0){const U=-p,E=-_,b=Math.hypot(U,E)||1,I=.8+Math.random()*1.8,x=(Math.random()*2-1)*1.6;k.tx=p+U/b*I+-E/b*x,k.tz=_+E/b*I+U/b*x,k.state="walk"}}else M=k.tx,g=k.tz,Math.hypot(M-c.group.position.x,g-c.group.position.z)<.25&&(k.state="rest",k.wait=3+Math.random()*7)}const v=k_(c,c.group.position.x,c.group.position.z,M,g),T=v.x-c.group.position.x,A=v.z-c.group.position.z,R=Math.hypot(T,A);if(R>.15){const k=(c.data.stage==="combat"?3.4:2.4)*e;rd(c.group.position,c.group.position.x+T/R*Math.min(k,R),c.group.position.z+A/R*Math.min(k,R)),c.group.lookAt(v.x,0,v.z),c.phase+=e*11,P2(c.rig,c.phase,c.data.stage==="chiot"?.35:.5)}else y_(c.rig);c.rig&&c.rig.tail&&(c.rig.tail.rotation.y=Math.sin(i*.007+c.phase*2)*.4),c.rig&&c.rig.neck&&(c.rig.neck.rotation.y=Math.sin(i*6e-4+c.phase)*.3)}),I2(e,i);for(let c=Ft.length-1;c>=0;c--){const f=Ft[c];if(f.hp<=0){Ue.remove(f.mesh),Ft.splice(c,1),m.gold+=18,m.scrap+=3,vi("kill",1),m.survivors.filter(v=>v.role==="guard"&&(!v.stage||v.stage==="adulte")).forEach(v=>xn(v,3)),m.survivors.some(v=>v.role==="smith"&&(!v.stage||v.stage==="adulte"))&&(m._smithLoot=(m._smithLoot||0)+1,m._smithLoot>=8&&(m._smithLoot=0,m.scrap+=2,pe("Forgeron","♻️ Ferraille récupérée sur le champ de bataille : +2⚙️")));continue}const p=lC(f.mesh.position),_=p.x-f.mesh.position.x,M=p.z-f.mesh.position.z,g=Math.hypot(_,M);if(g>.3){const v=Math.min(g,f.speed*e*(Xo?.82:1));rd(f.mesh.position,f.mesh.position.x+_/g*v,f.mesh.position.z+M/g*v),f.mesh.lookAt(p.x,0,p.z),f.phase+=e*(4.5+f.speed*1.7),f.moving=!0,f.working=null}else f.moving=!1,f.working="attack",f.atkCd-=e,f.atkCd<=0&&(f.atkCd=1.2,m.def>0?m.def=Math.max(0,m.def-4):m.hp=Math.max(0,m.hp-5));Zu(f,e,i)}if(m.hp<=0&&(m.hp=0,window._gameOverLogged||(window._gameOverLogged=!0,pe("Alerte","Le camp est tombé ! Clique sur Reset ou soigne-toi."))),Ft.length>0||Yr>0)Hh=!0;else if(Hh){if(Hh=!1,m.wave++,m.gold+=40,lc){lc=!1,m.lastAttackSlot=b_,m.pendingDaily=null;const c=df(new Date);pe("Système",`Attaque repoussée ! +40🪙 — prochaine attaque à ${c.h}h00 : tu as 3 heures pour réparer et améliorer tes défenses.`)}else pe("Système",`Vague repoussée ! +40🪙 (Vague ${m.wave}).`);Ie()}for(let c=Fi.length-1;c>=0;c--)Fi[c].life-=e,Fi[c].life<=0&&(Ue.remove(Fi[c].line),Fi[c].line.geometry.dispose(),Fi[c].line.material.dispose(),Fi.splice(c,1));if(Qn.size){const c=new F;hn.getWorldDirection(c),c.y=0,c.normalize();const f=new F().crossVectors(c,new F(0,1,0)),p=new F;(Qn.has("KeyW")||Qn.has("ArrowUp"))&&p.add(c),(Qn.has("KeyS")||Qn.has("ArrowDown"))&&p.sub(c),(Qn.has("KeyD")||Qn.has("ArrowRight"))&&p.add(f),(Qn.has("KeyA")||Qn.has("ArrowLeft"))&&p.sub(f),p.lengthSq()>0&&(p.normalize().multiplyScalar(22*e),hn.position.add(p),an.target.add(p))}s_.forEach((c,f)=>{c.position.x+=e*(.7+f%3*.25),c.position.x>70&&(c.position.x=-70)}),i_.offset.x-=e*.015,l_.forEach(c=>{c.position.x+=e*c.userData.speed,c.position.x>95&&(c.position.x=-95)}),tf.position.set(rt.position.x+1.23,3.95,rt.position.z+.5),c_.forEach((c,f)=>{const p=(i*7e-5+c.userData.off)%1;c.position.set(Math.sin(p*5+f)*.22*p+p*.9,p*2.9,Math.cos(p*4+f)*.12*p);const _=.55+p*2;c.scale.set(_,_,1),c.material.opacity=.4*(1-p)*Math.min(1,p*7)}),Yu.rotation.y=i*8e-6,Yu.position.y=Math.sin(i*4e-4)*.15,an.update(),dn.render(Ue,hn),Gh+=e,Gh>=.15&&(Gh=0,U_()),Xh+=e,Xh>=.25&&(Xh=0,Y2())}addEventListener("resize",()=>{hn.aspect=innerWidth/innerHeight,hn.updateProjectionMatrix(),dn.setSize(innerWidth,innerHeight)});lf(m);Pa();co();L_();mf();U_();o2();F2();(!m.quests||m.quests.day!==m.day)&&gf();m.weatherDay!==m.day&&P_();(!m.shop||m.shop.day!==m.day)&&yf();requestAnimationFrame(z_);
