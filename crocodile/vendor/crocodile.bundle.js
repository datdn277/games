/*! Three.js | Copyright 2010-2024 Three.js Authors | MIT */
(()=>{var d9=2;var u9=1000;var c9=1006;var n9=1008;class K6{addEventListener(J,$){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf($)===-1)Z[J].push($)}hasEventListener(J,$){if(this._listeners===void 0)return!1;let Z=this._listeners;return Z[J]!==void 0&&Z[J].indexOf($)!==-1}removeEventListener(J,$){if(this._listeners===void 0)return;let Q=this._listeners[J];if(Q!==void 0){let W=Q.indexOf($);if(W!==-1)Q.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Z=this._listeners[J.type];if(Z!==void 0){J.target=this;let Q=Z.slice(0);for(let W=0,Y=Q.length;W<Y;W++)Q[W].call(this,J);J.target=null}}}var G0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],o8=1234567,u6=Math.PI/180,s6=180/Math.PI;function U6(){let J=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0;return(G0[J&255]+G0[J>>8&255]+G0[J>>16&255]+G0[J>>24&255]+"-"+G0[$&255]+G0[$>>8&255]+"-"+G0[$>>16&15|64]+G0[$>>24&255]+"-"+G0[Z&63|128]+G0[Z>>8&255]+"-"+G0[Z>>16&255]+G0[Z>>24&255]+G0[Q&255]+G0[Q>>8&255]+G0[Q>>16&255]+G0[Q>>24&255]).toLowerCase()}function X0(J,$,Z){return Math.max($,Math.min(Z,J))}function L8(J,$){return(J%$+$)%$}function x$(J,$,Z,Q,W){return Q+(J-$)*(W-Q)/(Z-$)}function h$(J,$,Z){if(J!==$)return(Z-J)/($-J);else return 0}function c6(J,$,Z){return(1-Z)*J+Z*$}function b$(J,$,Z,Q){return c6(J,$,1-Math.exp(-Z*Q))}function g$(J,$=1){return $-Math.abs(L8(J,$*2)-$)}function p$(J,$,Z){if(J<=$)return 0;if(J>=Z)return 1;return J=(J-$)/(Z-$),J*J*(3-2*J)}function m$(J,$,Z){if(J<=$)return 0;if(J>=Z)return 1;return J=(J-$)/(Z-$),J*J*J*(J*(J*6-15)+10)}function l$(J,$){return J+Math.floor(Math.random()*($-J+1))}function d$(J,$){return J+Math.random()*($-J)}function u$(J){return J*(0.5-Math.random())}function c$(J){if(J!==void 0)o8=J;let $=o8+=1831565813;return $=Math.imul($^$>>>15,$|1),$^=$+Math.imul($^$>>>7,$|61),(($^$>>>14)>>>0)/4294967296}function n$(J){return J*u6}function s$(J){return J*s6}function o$(J){return(J&J-1)===0&&J!==0}function i$(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function a$(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function r$(J,$,Z,Q,W){let{cos:Y,sin:X}=Math,H=Y(Z/2),U=X(Z/2),K=Y(($+Q)/2),q=X(($+Q)/2),G=Y(($-Q)/2),V=X(($-Q)/2),D=Y((Q-$)/2),N=X((Q-$)/2);switch(W){case"XYX":J.set(H*q,U*G,U*V,H*K);break;case"YZY":J.set(U*V,H*q,U*G,H*K);break;case"ZXZ":J.set(U*G,U*V,H*q,H*K);break;case"XZX":J.set(H*q,U*N,U*D,H*K);break;case"YXY":J.set(U*D,H*q,U*N,H*K);break;case"ZYZ":J.set(U*N,U*D,H*q,H*K);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function w6(J,$){switch($.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function F0(J,$){switch($.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var o6={DEG2RAD:u6,RAD2DEG:s6,generateUUID:U6,clamp:X0,euclideanModulo:L8,mapLinear:x$,inverseLerp:h$,lerp:c6,damp:b$,pingpong:g$,smoothstep:p$,smootherstep:m$,randInt:l$,randFloat:d$,randFloatSpread:u$,seededRandom:c$,degToRad:n$,radToDeg:s$,isPowerOfTwo:o$,ceilPowerOfTwo:i$,floorPowerOfTwo:a$,setQuaternionFromProperEuler:r$,normalize:F0,denormalize:w6};class xJ{constructor(J=0,$=0){xJ.prototype.isVector2=!0,this.x=J,this.y=$}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,$){return this.x=J,this.y=$,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,$){switch(J){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,$){return this.x=J.x+$.x,this.y=J.y+$.y,this}addScaledVector(J,$){return this.x+=J.x*$,this.y+=J.y*$,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,$){return this.x=J.x-$.x,this.y=J.y-$.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let $=this.x,Z=this.y,Q=J.elements;return this.x=Q[0]*$+Q[3]*Z+Q[6],this.y=Q[1]*$+Q[4]*Z+Q[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,$){return this.x=Math.max(J.x,Math.min($.x,this.x)),this.y=Math.max(J.y,Math.min($.y,this.y)),this}clampScalar(J,$){return this.x=Math.max(J,Math.min($,this.x)),this.y=Math.max(J,Math.min($,this.y)),this}clampLength(J,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max(J,Math.min($,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let $=Math.sqrt(this.lengthSq()*J.lengthSq());if($===0)return Math.PI/2;let Z=this.dot(J)/$;return Math.acos(X0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let $=this.x-J.x,Z=this.y-J.y;return $*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,$){return this.x+=(J.x-this.x)*$,this.y+=(J.y-this.y)*$,this}lerpVectors(J,$,Z){return this.x=J.x+($.x-J.x)*Z,this.y=J.y+($.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,$=0){return this.x=J[$],this.y=J[$+1],this}toArray(J=[],$=0){return J[$]=this.x,J[$+1]=this.y,J}fromBufferAttribute(J,$){return this.x=J.getX($),this.y=J.getY($),this}rotateAround(J,$){let Z=Math.cos($),Q=Math.sin($),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Z-Y*Q+J.x,this.y=W*Q+Y*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jJ{constructor(J,$,Z,Q,W,Y,X,H,U){if(jJ.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,$,Z,Q,W,Y,X,H,U)}set(J,$,Z,Q,W,Y,X,H,U){let K=this.elements;return K[0]=J,K[1]=Q,K[2]=X,K[3]=$,K[4]=W,K[5]=H,K[6]=Z,K[7]=Y,K[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let $=this.elements,Z=J.elements;return $[0]=Z[0],$[1]=Z[1],$[2]=Z[2],$[3]=Z[3],$[4]=Z[4],$[5]=Z[5],$[6]=Z[6],$[7]=Z[7],$[8]=Z[8],this}extractBasis(J,$,Z){return J.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let $=J.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,$){let Z=J.elements,Q=$.elements,W=this.elements,Y=Z[0],X=Z[3],H=Z[6],U=Z[1],K=Z[4],q=Z[7],G=Z[2],V=Z[5],D=Z[8],N=Q[0],R=Q[3],F=Q[6],E=Q[1],B=Q[4],C=Q[7],_=Q[2],v=Q[5],I=Q[8];return W[0]=Y*N+X*E+H*_,W[3]=Y*R+X*B+H*v,W[6]=Y*F+X*C+H*I,W[1]=U*N+K*E+q*_,W[4]=U*R+K*B+q*v,W[7]=U*F+K*C+q*I,W[2]=G*N+V*E+D*_,W[5]=G*R+V*B+D*v,W[8]=G*F+V*C+D*I,this}multiplyScalar(J){let $=this.elements;return $[0]*=J,$[3]*=J,$[6]*=J,$[1]*=J,$[4]*=J,$[7]*=J,$[2]*=J,$[5]*=J,$[8]*=J,this}determinant(){let J=this.elements,$=J[0],Z=J[1],Q=J[2],W=J[3],Y=J[4],X=J[5],H=J[6],U=J[7],K=J[8];return $*Y*K-$*X*U-Z*W*K+Z*X*H+Q*W*U-Q*Y*H}invert(){let J=this.elements,$=J[0],Z=J[1],Q=J[2],W=J[3],Y=J[4],X=J[5],H=J[6],U=J[7],K=J[8],q=K*Y-X*U,G=X*H-K*W,V=U*W-Y*H,D=$*q+Z*G+Q*V;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/D;return J[0]=q*N,J[1]=(Q*U-K*Z)*N,J[2]=(X*Z-Q*Y)*N,J[3]=G*N,J[4]=(K*$-Q*H)*N,J[5]=(Q*W-X*$)*N,J[6]=V*N,J[7]=(Z*H-U*$)*N,J[8]=(Y*$-Z*W)*N,this}transpose(){let J,$=this.elements;return J=$[1],$[1]=$[3],$[3]=J,J=$[2],$[2]=$[6],$[6]=J,J=$[5],$[5]=$[7],$[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let $=this.elements;return J[0]=$[0],J[1]=$[3],J[2]=$[6],J[3]=$[1],J[4]=$[4],J[5]=$[7],J[6]=$[2],J[7]=$[5],J[8]=$[8],this}setUvTransform(J,$,Z,Q,W,Y,X){let H=Math.cos(W),U=Math.sin(W);return this.set(Z*H,Z*U,-Z*(H*Y+U*X)+Y+J,-Q*U,Q*H,-Q*(-U*Y+H*X)+X+$,0,0,1),this}scale(J,$){return this.premultiply(u7.makeScale(J,$)),this}rotate(J){return this.premultiply(u7.makeRotation(-J)),this}translate(J,$){return this.premultiply(u7.makeTranslation(J,$)),this}makeTranslation(J,$){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,$,0,0,1);return this}makeRotation(J){let $=Math.cos(J),Z=Math.sin(J);return this.set($,-Z,0,Z,$,0,0,0,1),this}makeScale(J,$){return this.set(J,0,0,0,$,0,0,0,1),this}equals(J){let $=this.elements,Z=J.elements;for(let Q=0;Q<9;Q++)if($[Q]!==Z[Q])return!1;return!0}fromArray(J,$=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+$];return this}toArray(J=[],$=0){let Z=this.elements;return J[$]=Z[0],J[$+1]=Z[1],J[$+2]=Z[2],J[$+3]=Z[3],J[$+4]=Z[4],J[$+5]=Z[5],J[$+6]=Z[6],J[$+7]=Z[7],J[$+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var u7=new jJ;function s9(J){for(let $=J.length-1;$>=0;--$)if(J[$]>=65535)return!0;return!1}function T7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function t$(){let J=T7("canvas");return J.style.display="block",J}var i8={};function e$(J){if(J in i8)return;i8[J]=!0,console.warn(J)}var a8=new jJ().set(0.8224621,0.177538,0,0.0331941,0.9668058,0,0.0170827,0.0723974,0.9105199),r8=new jJ().set(1.2249401,-0.2249404,0,-0.0420569,1.0420571,0,-0.0196376,-0.0786361,1.0982735),Y7={["srgb-linear"]:{transfer:"linear",primaries:"rec709",toReference:(J)=>J,fromReference:(J)=>J},["srgb"]:{transfer:"srgb",primaries:"rec709",toReference:(J)=>J.convertSRGBToLinear(),fromReference:(J)=>J.convertLinearToSRGB()},["display-p3-linear"]:{transfer:"linear",primaries:"p3",toReference:(J)=>J.applyMatrix3(r8),fromReference:(J)=>J.applyMatrix3(a8)},["display-p3"]:{transfer:"srgb",primaries:"p3",toReference:(J)=>J.convertSRGBToLinear().applyMatrix3(r8),fromReference:(J)=>J.applyMatrix3(a8).convertLinearToSRGB()}},J5=new Set(["srgb-linear","display-p3-linear"]),oJ={enabled:!0,_workingColorSpace:"srgb-linear",get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(J){if(!J5.has(J))throw Error(`Unsupported working color space, "${J}".`);this._workingColorSpace=J},convert:function(J,$,Z){if(this.enabled===!1||$===Z||!$||!Z)return J;let Q=Y7[$].toReference,W=Y7[Z].fromReference;return W(Q(J))},fromWorkingColorSpace:function(J,$){return this.convert(J,this._workingColorSpace,$)},toWorkingColorSpace:function(J,$){return this.convert(J,$,this._workingColorSpace)},getPrimaries:function(J){return Y7[J].primaries},getTransfer:function(J){if(J==="")return"linear";return Y7[J].transfer}};function A6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function c7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var G6;class o9{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(G6===void 0)G6=T7("canvas");G6.width=J.width,G6.height=J.height;let Z=G6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=G6}if($.width>2048||$.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),$.toDataURL("image/jpeg",0.6);else return $.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let $=T7("canvas");$.width=J.width,$.height=J.height;let Z=$.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let Q=Z.getImageData(0,0,J.width,J.height),W=Q.data;for(let Y=0;Y<W.length;Y++)W[Y]=A6(W[Y]/255)*255;return Z.putImageData(Q,0,0),$}else if(J.data){let $=J.data.slice(0);for(let Z=0;Z<$.length;Z++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Z]=Math.floor(A6($[Z]/255)*255);else $[Z]=A6($[Z]);return{data:$,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var $5=0;class I8{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$5++}),this.uuid=U6(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let $=J===void 0||typeof J==="string";if(!$&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},Q=this.data;if(Q!==null){let W;if(Array.isArray(Q)){W=[];for(let Y=0,X=Q.length;Y<X;Y++)if(Q[Y].isDataTexture)W.push(n7(Q[Y].image));else W.push(n7(Q[Y]))}else W=n7(Q);Z.url=W}if(!$)J.images[this.uuid]=Z;return Z}}function n7(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return o9.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Z5=0;class O0 extends K6{constructor(J=O0.DEFAULT_IMAGE,$=O0.DEFAULT_MAPPING,Z=1001,Q=1001,W=1006,Y=1008,X=1023,H=1009,U=O0.DEFAULT_ANISOTROPY,K=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Z5++}),this.uuid=U6(),this.name="",this.source=new I8(J),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Z,this.wrapT=Q,this.magFilter=W,this.minFilter=Y,this.anisotropy=U,this.format=X,this.internalFormat=null,this.type=H,this.offset=new xJ(0,0),this.repeat=new xJ(1,1),this.center=new xJ(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jJ,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=K,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let $=J===void 0||typeof J==="string";if(!$&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!$)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}O0.DEFAULT_IMAGE=null;O0.DEFAULT_MAPPING=300;O0.DEFAULT_ANISOTROPY=1;class eJ{constructor(J=0,$=0,Z=0,Q=1){eJ.prototype.isVector4=!0,this.x=J,this.y=$,this.z=Z,this.w=Q}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,$,Z,Q){return this.x=J,this.y=$,this.z=Z,this.w=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,$){switch(J){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,$){return this.x=J.x+$.x,this.y=J.y+$.y,this.z=J.z+$.z,this.w=J.w+$.w,this}addScaledVector(J,$){return this.x+=J.x*$,this.y+=J.y*$,this.z+=J.z*$,this.w+=J.w*$,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,$){return this.x=J.x-$.x,this.y=J.y-$.y,this.z=J.z-$.z,this.w=J.w-$.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let $=this.x,Z=this.y,Q=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*$+Y[4]*Z+Y[8]*Q+Y[12]*W,this.y=Y[1]*$+Y[5]*Z+Y[9]*Q+Y[13]*W,this.z=Y[2]*$+Y[6]*Z+Y[10]*Q+Y[14]*W,this.w=Y[3]*$+Y[7]*Z+Y[11]*Q+Y[15]*W,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let $=Math.sqrt(1-J.w*J.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let $,Z,Q,W,Y=0.01,X=0.1,H=J.elements,U=H[0],K=H[4],q=H[8],G=H[1],V=H[5],D=H[9],N=H[2],R=H[6],F=H[10];if(Math.abs(K-G)<0.01&&Math.abs(q-N)<0.01&&Math.abs(D-R)<0.01){if(Math.abs(K+G)<0.1&&Math.abs(q+N)<0.1&&Math.abs(D+R)<0.1&&Math.abs(U+V+F-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let B=(U+1)/2,C=(V+1)/2,_=(F+1)/2,v=(K+G)/4,I=(q+N)/4,P=(D+R)/4;if(B>C&&B>_)if(B<0.01)Z=0,Q=0.707106781,W=0.707106781;else Z=Math.sqrt(B),Q=v/Z,W=I/Z;else if(C>_)if(C<0.01)Z=0.707106781,Q=0,W=0.707106781;else Q=Math.sqrt(C),Z=v/Q,W=P/Q;else if(_<0.01)Z=0.707106781,Q=0.707106781,W=0;else W=Math.sqrt(_),Z=I/W,Q=P/W;return this.set(Z,Q,W,$),this}let E=Math.sqrt((R-D)*(R-D)+(q-N)*(q-N)+(G-K)*(G-K));if(Math.abs(E)<0.001)E=1;return this.x=(R-D)/E,this.y=(q-N)/E,this.z=(G-K)/E,this.w=Math.acos((U+V+F-1)/2),this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,$){return this.x=Math.max(J.x,Math.min($.x,this.x)),this.y=Math.max(J.y,Math.min($.y,this.y)),this.z=Math.max(J.z,Math.min($.z,this.z)),this.w=Math.max(J.w,Math.min($.w,this.w)),this}clampScalar(J,$){return this.x=Math.max(J,Math.min($,this.x)),this.y=Math.max(J,Math.min($,this.y)),this.z=Math.max(J,Math.min($,this.z)),this.w=Math.max(J,Math.min($,this.w)),this}clampLength(J,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max(J,Math.min($,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,$){return this.x+=(J.x-this.x)*$,this.y+=(J.y-this.y)*$,this.z+=(J.z-this.z)*$,this.w+=(J.w-this.w)*$,this}lerpVectors(J,$,Z){return this.x=J.x+($.x-J.x)*Z,this.y=J.y+($.y-J.y)*Z,this.z=J.z+($.z-J.z)*Z,this.w=J.w+($.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,$=0){return this.x=J[$],this.y=J[$+1],this.z=J[$+2],this.w=J[$+3],this}toArray(J=[],$=0){return J[$]=this.x,J[$+1]=this.y,J[$+2]=this.z,J[$+3]=this.w,J}fromBufferAttribute(J,$){return this.x=J.getX($),this.y=J.getY($),this.z=J.getZ($),this.w=J.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i9 extends K6{constructor(J=1,$=1,Z={}){super();this.isRenderTarget=!0,this.width=J,this.height=$,this.depth=1,this.scissor=new eJ(0,0,J,$),this.scissorTest=!1,this.viewport=new eJ(0,0,J,$);let Q={width:J,height:$,depth:1};Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Z);let W=new O0(Q,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace);W.flipY=!1,W.generateMipmaps=Z.generateMipmaps,W.internalFormat=Z.internalFormat,this.textures=[];let Y=Z.count;for(let X=0;X<Y;X++)this.textures[X]=W.clone(),this.textures[X].isRenderTargetTexture=!0;this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.depthTexture=Z.depthTexture,this.samples=Z.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,$,Z=1){if(this.width!==J||this.height!==$||this.depth!==Z){this.width=J,this.height=$,this.depth=Z;for(let Q=0,W=this.textures.length;Q<W;Q++)this.textures[Q].image.width=J,this.textures[Q].image.height=$,this.textures[Q].image.depth=Z;this.dispose()}this.viewport.set(0,0,J,$),this.scissor.set(0,0,J,$)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Z=0,Q=J.textures.length;Z<Q;Z++)this.textures[Z]=J.textures[Z].clone(),this.textures[Z].isRenderTargetTexture=!0;let $=Object.assign({},J.texture.image);if(this.texture.source=new I8($),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class r0 extends i9{constructor(J=1,$=1,Z={}){super(J,$,Z);this.isWebGLRenderTarget=!0}}class C8 extends O0{constructor(J=null,$=1,Z=1,Q=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:$,height:Z,depth:Q},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class a9 extends O0{constructor(J=null,$=1,Z=1,Q=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:$,height:Z,depth:Q},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class m0{constructor(J=0,$=0,Z=0,Q=1){this.isQuaternion=!0,this._x=J,this._y=$,this._z=Z,this._w=Q}static slerpFlat(J,$,Z,Q,W,Y,X){let H=Z[Q+0],U=Z[Q+1],K=Z[Q+2],q=Z[Q+3],G=W[Y+0],V=W[Y+1],D=W[Y+2],N=W[Y+3];if(X===0){J[$+0]=H,J[$+1]=U,J[$+2]=K,J[$+3]=q;return}if(X===1){J[$+0]=G,J[$+1]=V,J[$+2]=D,J[$+3]=N;return}if(q!==N||H!==G||U!==V||K!==D){let R=1-X,F=H*G+U*V+K*D+q*N,E=F>=0?1:-1,B=1-F*F;if(B>Number.EPSILON){let _=Math.sqrt(B),v=Math.atan2(_,F*E);R=Math.sin(R*v)/_,X=Math.sin(X*v)/_}let C=X*E;if(H=H*R+G*C,U=U*R+V*C,K=K*R+D*C,q=q*R+N*C,R===1-X){let _=1/Math.sqrt(H*H+U*U+K*K+q*q);H*=_,U*=_,K*=_,q*=_}}J[$]=H,J[$+1]=U,J[$+2]=K,J[$+3]=q}static multiplyQuaternionsFlat(J,$,Z,Q,W,Y){let X=Z[Q],H=Z[Q+1],U=Z[Q+2],K=Z[Q+3],q=W[Y],G=W[Y+1],V=W[Y+2],D=W[Y+3];return J[$]=X*D+K*q+H*V-U*G,J[$+1]=H*D+K*G+U*q-X*V,J[$+2]=U*D+K*V+X*G-H*q,J[$+3]=K*D-X*q-H*G-U*V,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,$,Z,Q){return this._x=J,this._y=$,this._z=Z,this._w=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,$=!0){let{_x:Z,_y:Q,_z:W,_order:Y}=J,X=Math.cos,H=Math.sin,U=X(Z/2),K=X(Q/2),q=X(W/2),G=H(Z/2),V=H(Q/2),D=H(W/2);switch(Y){case"XYZ":this._x=G*K*q+U*V*D,this._y=U*V*q-G*K*D,this._z=U*K*D+G*V*q,this._w=U*K*q-G*V*D;break;case"YXZ":this._x=G*K*q+U*V*D,this._y=U*V*q-G*K*D,this._z=U*K*D-G*V*q,this._w=U*K*q+G*V*D;break;case"ZXY":this._x=G*K*q-U*V*D,this._y=U*V*q+G*K*D,this._z=U*K*D+G*V*q,this._w=U*K*q-G*V*D;break;case"ZYX":this._x=G*K*q-U*V*D,this._y=U*V*q+G*K*D,this._z=U*K*D-G*V*q,this._w=U*K*q+G*V*D;break;case"YZX":this._x=G*K*q+U*V*D,this._y=U*V*q+G*K*D,this._z=U*K*D-G*V*q,this._w=U*K*q-G*V*D;break;case"XZY":this._x=G*K*q-U*V*D,this._y=U*V*q-G*K*D,this._z=U*K*D+G*V*q,this._w=U*K*q+G*V*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(J,$){let Z=$/2,Q=Math.sin(Z);return this._x=J.x*Q,this._y=J.y*Q,this._z=J.z*Q,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let $=J.elements,Z=$[0],Q=$[4],W=$[8],Y=$[1],X=$[5],H=$[9],U=$[2],K=$[6],q=$[10],G=Z+X+q;if(G>0){let V=0.5/Math.sqrt(G+1);this._w=0.25/V,this._x=(K-H)*V,this._y=(W-U)*V,this._z=(Y-Q)*V}else if(Z>X&&Z>q){let V=2*Math.sqrt(1+Z-X-q);this._w=(K-H)/V,this._x=0.25*V,this._y=(Q+Y)/V,this._z=(W+U)/V}else if(X>q){let V=2*Math.sqrt(1+X-Z-q);this._w=(W-U)/V,this._x=(Q+Y)/V,this._y=0.25*V,this._z=(H+K)/V}else{let V=2*Math.sqrt(1+q-Z-X);this._w=(Y-Q)/V,this._x=(W+U)/V,this._y=(H+K)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors(J,$){let Z=J.dot($)+1;if(Z<Number.EPSILON)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*$.z-J.z*$.y,this._y=J.z*$.x-J.x*$.z,this._z=J.x*$.y-J.y*$.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(X0(this.dot(J),-1,1)))}rotateTowards(J,$){let Z=this.angleTo(J);if(Z===0)return this;let Q=Math.min(1,$/Z);return this.slerp(J,Q),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,$){let{_x:Z,_y:Q,_z:W,_w:Y}=J,X=$._x,H=$._y,U=$._z,K=$._w;return this._x=Z*K+Y*X+Q*U-W*H,this._y=Q*K+Y*H+W*X-Z*U,this._z=W*K+Y*U+Z*H-Q*X,this._w=Y*K-Z*X-Q*H-W*U,this._onChangeCallback(),this}slerp(J,$){if($===0)return this;if($===1)return this.copy(J);let Z=this._x,Q=this._y,W=this._z,Y=this._w,X=Y*J._w+Z*J._x+Q*J._y+W*J._z;if(X<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,X=-X;else this.copy(J);if(X>=1)return this._w=Y,this._x=Z,this._y=Q,this._z=W,this;let H=1-X*X;if(H<=Number.EPSILON){let V=1-$;return this._w=V*Y+$*this._w,this._x=V*Z+$*this._x,this._y=V*Q+$*this._y,this._z=V*W+$*this._z,this.normalize(),this}let U=Math.sqrt(H),K=Math.atan2(U,X),q=Math.sin((1-$)*K)/U,G=Math.sin($*K)/U;return this._w=Y*q+this._w*G,this._x=Z*q+this._x*G,this._y=Q*q+this._y*G,this._z=W*q+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,$,Z){return this.copy(J).slerp($,Z)}random(){let J=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Z=Math.random(),Q=Math.sqrt(1-Z),W=Math.sqrt(Z);return this.set(Q*Math.sin(J),Q*Math.cos(J),W*Math.sin($),W*Math.cos($))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,$=0){return this._x=J[$],this._y=J[$+1],this._z=J[$+2],this._w=J[$+3],this._onChangeCallback(),this}toArray(J=[],$=0){return J[$]=this._x,J[$+1]=this._y,J[$+2]=this._z,J[$+3]=this._w,J}fromBufferAttribute(J,$){return this._x=J.getX($),this._y=J.getY($),this._z=J.getZ($),this._w=J.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(J=0,$=0,Z=0){T.prototype.isVector3=!0,this.x=J,this.y=$,this.z=Z}set(J,$,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=$,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,$){switch(J){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,$){return this.x=J.x+$.x,this.y=J.y+$.y,this.z=J.z+$.z,this}addScaledVector(J,$){return this.x+=J.x*$,this.y+=J.y*$,this.z+=J.z*$,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,$){return this.x=J.x-$.x,this.y=J.y-$.y,this.z=J.z-$.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,$){return this.x=J.x*$.x,this.y=J.y*$.y,this.z=J.z*$.z,this}applyEuler(J){return this.applyQuaternion(t8.setFromEuler(J))}applyAxisAngle(J,$){return this.applyQuaternion(t8.setFromAxisAngle(J,$))}applyMatrix3(J){let $=this.x,Z=this.y,Q=this.z,W=J.elements;return this.x=W[0]*$+W[3]*Z+W[6]*Q,this.y=W[1]*$+W[4]*Z+W[7]*Q,this.z=W[2]*$+W[5]*Z+W[8]*Q,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let $=this.x,Z=this.y,Q=this.z,W=J.elements,Y=1/(W[3]*$+W[7]*Z+W[11]*Q+W[15]);return this.x=(W[0]*$+W[4]*Z+W[8]*Q+W[12])*Y,this.y=(W[1]*$+W[5]*Z+W[9]*Q+W[13])*Y,this.z=(W[2]*$+W[6]*Z+W[10]*Q+W[14])*Y,this}applyQuaternion(J){let $=this.x,Z=this.y,Q=this.z,W=J.x,Y=J.y,X=J.z,H=J.w,U=2*(Y*Q-X*Z),K=2*(X*$-W*Q),q=2*(W*Z-Y*$);return this.x=$+H*U+Y*q-X*K,this.y=Z+H*K+X*U-W*q,this.z=Q+H*q+W*K-Y*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let $=this.x,Z=this.y,Q=this.z,W=J.elements;return this.x=W[0]*$+W[4]*Z+W[8]*Q,this.y=W[1]*$+W[5]*Z+W[9]*Q,this.z=W[2]*$+W[6]*Z+W[10]*Q,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,$){return this.x=Math.max(J.x,Math.min($.x,this.x)),this.y=Math.max(J.y,Math.min($.y,this.y)),this.z=Math.max(J.z,Math.min($.z,this.z)),this}clampScalar(J,$){return this.x=Math.max(J,Math.min($,this.x)),this.y=Math.max(J,Math.min($,this.y)),this.z=Math.max(J,Math.min($,this.z)),this}clampLength(J,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max(J,Math.min($,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,$){return this.x+=(J.x-this.x)*$,this.y+=(J.y-this.y)*$,this.z+=(J.z-this.z)*$,this}lerpVectors(J,$,Z){return this.x=J.x+($.x-J.x)*Z,this.y=J.y+($.y-J.y)*Z,this.z=J.z+($.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,$){let{x:Z,y:Q,z:W}=J,Y=$.x,X=$.y,H=$.z;return this.x=Q*H-W*X,this.y=W*Y-Z*H,this.z=Z*X-Q*Y,this}projectOnVector(J){let $=J.lengthSq();if($===0)return this.set(0,0,0);let Z=J.dot(this)/$;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return s7.copy(this).projectOnVector(J),this.sub(s7)}reflect(J){return this.sub(s7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let $=Math.sqrt(this.lengthSq()*J.lengthSq());if($===0)return Math.PI/2;let Z=this.dot(J)/$;return Math.acos(X0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let $=this.x-J.x,Z=this.y-J.y,Q=this.z-J.z;return $*$+Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,$,Z){let Q=Math.sin($)*J;return this.x=Q*Math.sin(Z),this.y=Math.cos($)*J,this.z=Q*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,$,Z){return this.x=J*Math.sin($),this.y=Z,this.z=J*Math.cos($),this}setFromMatrixPosition(J){let $=J.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(J){let $=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),Q=this.setFromMatrixColumn(J,2).length();return this.x=$,this.y=Z,this.z=Q,this}setFromMatrixColumn(J,$){return this.fromArray(J.elements,$*4)}setFromMatrix3Column(J,$){return this.fromArray(J.elements,$*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,$=0){return this.x=J[$],this.y=J[$+1],this.z=J[$+2],this}toArray(J=[],$=0){return J[$]=this.x,J[$+1]=this.y,J[$+2]=this.z,J}fromBufferAttribute(J,$){return this.x=J.getX($),this.y=J.getY($),this.z=J.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,$=Math.random()*2-1,Z=Math.sqrt(1-$*$);return this.x=Z*Math.cos(J),this.y=$,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var s7=new T,t8=new m0;class q6{constructor(J=new T(1/0,1/0,1/0),$=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=$}set(J,$){return this.min.copy(J),this.max.copy($),this}setFromArray(J){this.makeEmpty();for(let $=0,Z=J.length;$<Z;$+=3)this.expandByPoint(_0.fromArray(J,$));return this}setFromBufferAttribute(J){this.makeEmpty();for(let $=0,Z=J.count;$<Z;$++)this.expandByPoint(_0.fromBufferAttribute(J,$));return this}setFromPoints(J){this.makeEmpty();for(let $=0,Z=J.length;$<Z;$++)this.expandByPoint(J[$]);return this}setFromCenterAndSize(J,$){let Z=_0.copy($).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,$=!1){return this.makeEmpty(),this.expandByObject(J,$)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,$=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if($===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,X=W.count;Y<X;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,_0);else _0.fromBufferAttribute(W,Y);_0.applyMatrix4(J.matrixWorld),this.expandByPoint(_0)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();X7.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();X7.copy(Z.boundingBox)}X7.applyMatrix4(J.matrixWorld),this.union(X7)}}let Q=J.children;for(let W=0,Y=Q.length;W<Y;W++)this.expandByObject(Q[W],$);return this}containsPoint(J){return J.x<this.min.x||J.x>this.max.x||J.y<this.min.y||J.y>this.max.y||J.z<this.min.z||J.z>this.max.z?!1:!0}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,$){return $.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x<this.min.x||J.min.x>this.max.x||J.max.y<this.min.y||J.min.y>this.max.y||J.max.z<this.min.z||J.min.z>this.max.z?!1:!0}intersectsSphere(J){return this.clampPoint(J.center,_0),_0.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let $,Z;if(J.normal.x>0)$=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else $=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)$+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else $+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)$+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else $+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return $<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(g6),H7.subVectors(this.max,g6),V6.subVectors(J.a,g6),E6.subVectors(J.b,g6),F6.subVectors(J.c,g6),d0.subVectors(E6,V6),u0.subVectors(F6,E6),J6.subVectors(V6,F6);let $=[0,-d0.z,d0.y,0,-u0.z,u0.y,0,-J6.z,J6.y,d0.z,0,-d0.x,u0.z,0,-u0.x,J6.z,0,-J6.x,-d0.y,d0.x,0,-u0.y,u0.x,0,-J6.y,J6.x,0];if(!o7($,V6,E6,F6,H7))return!1;if($=[1,0,0,0,1,0,0,0,1],!o7($,V6,E6,F6,H7))return!1;return K7.crossVectors(d0,u0),$=[K7.x,K7.y,K7.z],o7($,V6,E6,F6,H7)}clampPoint(J,$){return $.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,_0).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(_0).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return j0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),j0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),j0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),j0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),j0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),j0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),j0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),j0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(j0),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var j0=[new T,new T,new T,new T,new T,new T,new T,new T],_0=new T,X7=new q6,V6=new T,E6=new T,F6=new T,d0=new T,u0=new T,J6=new T,g6=new T,H7=new T,K7=new T,$6=new T;function o7(J,$,Z,Q,W){for(let Y=0,X=J.length-3;Y<=X;Y+=3){$6.fromArray(J,Y);let H=W.x*Math.abs($6.x)+W.y*Math.abs($6.y)+W.z*Math.abs($6.z),U=$.dot($6),K=Z.dot($6),q=Q.dot($6);if(Math.max(-Math.max(U,K,q),Math.min(U,K,q))>H)return!1}return!0}var Q5=new q6,p6=new T,i7=new T;class S6{constructor(J=new T,$=-1){this.isSphere=!0,this.center=J,this.radius=$}set(J,$){return this.center.copy(J),this.radius=$,this}setFromPoints(J,$){let Z=this.center;if($!==void 0)Z.copy($);else Q5.setFromPoints(J).getCenter(Z);let Q=0;for(let W=0,Y=J.length;W<Y;W++)Q=Math.max(Q,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt(Q),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let $=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=$*$}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,$){let Z=this.center.distanceToSquared(J);if($.copy(J),Z>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;p6.subVectors(J,this.center);let $=p6.lengthSq();if($>this.radius*this.radius){let Z=Math.sqrt($),Q=(Z-this.radius)*0.5;this.center.addScaledVector(p6,Q/Z),this.radius+=Q}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else i7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(p6.copy(J.center).add(i7)),this.expandByPoint(p6.copy(J.center).sub(i7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var x0=new T,a7=new T,U7=new T,c0=new T,r7=new T,q7=new T,t7=new T;class k8{constructor(J=new T,$=new T(0,0,-1)){this.origin=J,this.direction=$}set(J,$){return this.origin.copy(J),this.direction.copy($),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,$){return $.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,x0)),this}closestPointToPoint(J,$){$.subVectors(J,this.origin);let Z=$.dot(this.direction);if(Z<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let $=x0.subVectors(J,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(J);return x0.copy(this.origin).addScaledVector(this.direction,$),x0.distanceToSquared(J)}distanceSqToSegment(J,$,Z,Q){a7.copy(J).add($).multiplyScalar(0.5),U7.copy($).sub(J).normalize(),c0.copy(this.origin).sub(a7);let W=J.distanceTo($)*0.5,Y=-this.direction.dot(U7),X=c0.dot(this.direction),H=-c0.dot(U7),U=c0.lengthSq(),K=Math.abs(1-Y*Y),q,G,V,D;if(K>0)if(q=Y*H-X,G=Y*X-H,D=W*K,q>=0)if(G>=-D)if(G<=D){let N=1/K;q*=N,G*=N,V=q*(q+Y*G+2*X)+G*(Y*q+G+2*H)+U}else G=W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*H)+U;else G=-W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*H)+U;else if(G<=-D)q=Math.max(0,-(-Y*W+X)),G=q>0?-W:Math.min(Math.max(-W,-H),W),V=-q*q+G*(G+2*H)+U;else if(G<=D)q=0,G=Math.min(Math.max(-W,-H),W),V=G*(G+2*H)+U;else q=Math.max(0,-(Y*W+X)),G=q>0?W:Math.min(Math.max(-W,-H),W),V=-q*q+G*(G+2*H)+U;else G=Y>0?-W:W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*H)+U;if(Z)Z.copy(this.origin).addScaledVector(this.direction,q);if(Q)Q.copy(a7).addScaledVector(U7,G);return V}intersectSphere(J,$){x0.subVectors(J.center,this.origin);let Z=x0.dot(this.direction),Q=x0.dot(x0)-Z*Z,W=J.radius*J.radius;if(Q>W)return null;let Y=Math.sqrt(W-Q),X=Z-Y,H=Z+Y;if(H<0)return null;if(X<0)return this.at(H,$);return this.at(X,$)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let $=J.normal.dot(this.direction);if($===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/$;return Z>=0?Z:null}intersectPlane(J,$){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,$)}intersectsPlane(J){let $=J.distanceToPoint(this.origin);if($===0)return!0;if(J.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(J,$){let Z,Q,W,Y,X,H,U=1/this.direction.x,K=1/this.direction.y,q=1/this.direction.z,G=this.origin;if(U>=0)Z=(J.min.x-G.x)*U,Q=(J.max.x-G.x)*U;else Z=(J.max.x-G.x)*U,Q=(J.min.x-G.x)*U;if(K>=0)W=(J.min.y-G.y)*K,Y=(J.max.y-G.y)*K;else W=(J.max.y-G.y)*K,Y=(J.min.y-G.y)*K;if(Z>Y||W>Q)return null;if(W>Z||isNaN(Z))Z=W;if(Y<Q||isNaN(Q))Q=Y;if(q>=0)X=(J.min.z-G.z)*q,H=(J.max.z-G.z)*q;else X=(J.max.z-G.z)*q,H=(J.min.z-G.z)*q;if(Z>H||X>Q)return null;if(X>Z||Z!==Z)Z=X;if(H<Q||Q!==Q)Q=H;if(Q<0)return null;return this.at(Z>=0?Z:Q,$)}intersectsBox(J){return this.intersectBox(J,x0)!==null}intersectTriangle(J,$,Z,Q,W){r7.subVectors($,J),q7.subVectors(Z,J),t7.crossVectors(r7,q7);let Y=this.direction.dot(t7),X;if(Y>0){if(Q)return null;X=1}else if(Y<0)X=-1,Y=-Y;else return null;c0.subVectors(this.origin,J);let H=X*this.direction.dot(q7.crossVectors(c0,q7));if(H<0)return null;let U=X*this.direction.dot(r7.cross(c0));if(U<0)return null;if(H+U>Y)return null;let K=-X*c0.dot(t7);if(K<0)return null;return this.at(K/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class uJ{constructor(J,$,Z,Q,W,Y,X,H,U,K,q,G,V,D,N,R){if(uJ.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,$,Z,Q,W,Y,X,H,U,K,q,G,V,D,N,R)}set(J,$,Z,Q,W,Y,X,H,U,K,q,G,V,D,N,R){let F=this.elements;return F[0]=J,F[4]=$,F[8]=Z,F[12]=Q,F[1]=W,F[5]=Y,F[9]=X,F[13]=H,F[2]=U,F[6]=K,F[10]=q,F[14]=G,F[3]=V,F[7]=D,F[11]=N,F[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uJ().fromArray(this.elements)}copy(J){let $=this.elements,Z=J.elements;return $[0]=Z[0],$[1]=Z[1],$[2]=Z[2],$[3]=Z[3],$[4]=Z[4],$[5]=Z[5],$[6]=Z[6],$[7]=Z[7],$[8]=Z[8],$[9]=Z[9],$[10]=Z[10],$[11]=Z[11],$[12]=Z[12],$[13]=Z[13],$[14]=Z[14],$[15]=Z[15],this}copyPosition(J){let $=this.elements,Z=J.elements;return $[12]=Z[12],$[13]=Z[13],$[14]=Z[14],this}setFromMatrix3(J){let $=J.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(J,$,Z){return J.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,$,Z){return this.set(J.x,$.x,Z.x,0,J.y,$.y,Z.y,0,J.z,$.z,Z.z,0,0,0,0,1),this}extractRotation(J){let $=this.elements,Z=J.elements,Q=1/D6.setFromMatrixColumn(J,0).length(),W=1/D6.setFromMatrixColumn(J,1).length(),Y=1/D6.setFromMatrixColumn(J,2).length();return $[0]=Z[0]*Q,$[1]=Z[1]*Q,$[2]=Z[2]*Q,$[3]=0,$[4]=Z[4]*W,$[5]=Z[5]*W,$[6]=Z[6]*W,$[7]=0,$[8]=Z[8]*Y,$[9]=Z[9]*Y,$[10]=Z[10]*Y,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(J){let $=this.elements,Z=J.x,Q=J.y,W=J.z,Y=Math.cos(Z),X=Math.sin(Z),H=Math.cos(Q),U=Math.sin(Q),K=Math.cos(W),q=Math.sin(W);if(J.order==="XYZ"){let G=Y*K,V=Y*q,D=X*K,N=X*q;$[0]=H*K,$[4]=-H*q,$[8]=U,$[1]=V+D*U,$[5]=G-N*U,$[9]=-X*H,$[2]=N-G*U,$[6]=D+V*U,$[10]=Y*H}else if(J.order==="YXZ"){let G=H*K,V=H*q,D=U*K,N=U*q;$[0]=G+N*X,$[4]=D*X-V,$[8]=Y*U,$[1]=Y*q,$[5]=Y*K,$[9]=-X,$[2]=V*X-D,$[6]=N+G*X,$[10]=Y*H}else if(J.order==="ZXY"){let G=H*K,V=H*q,D=U*K,N=U*q;$[0]=G-N*X,$[4]=-Y*q,$[8]=D+V*X,$[1]=V+D*X,$[5]=Y*K,$[9]=N-G*X,$[2]=-Y*U,$[6]=X,$[10]=Y*H}else if(J.order==="ZYX"){let G=Y*K,V=Y*q,D=X*K,N=X*q;$[0]=H*K,$[4]=D*U-V,$[8]=G*U+N,$[1]=H*q,$[5]=N*U+G,$[9]=V*U-D,$[2]=-U,$[6]=X*H,$[10]=Y*H}else if(J.order==="YZX"){let G=Y*H,V=Y*U,D=X*H,N=X*U;$[0]=H*K,$[4]=N-G*q,$[8]=D*q+V,$[1]=q,$[5]=Y*K,$[9]=-X*K,$[2]=-U*K,$[6]=V*q+D,$[10]=G-N*q}else if(J.order==="XZY"){let G=Y*H,V=Y*U,D=X*H,N=X*U;$[0]=H*K,$[4]=-q,$[8]=U*K,$[1]=G*q+N,$[5]=Y*K,$[9]=V*q-D,$[2]=D*q-V,$[6]=X*K,$[10]=N*q+G}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(J){return this.compose(W5,J,Y5)}lookAt(J,$,Z){let Q=this.elements;if(M0.subVectors(J,$),M0.lengthSq()===0)M0.z=1;if(M0.normalize(),n0.crossVectors(Z,M0),n0.lengthSq()===0){if(Math.abs(Z.z)===1)M0.x+=0.0001;else M0.z+=0.0001;M0.normalize(),n0.crossVectors(Z,M0)}return n0.normalize(),G7.crossVectors(M0,n0),Q[0]=n0.x,Q[4]=G7.x,Q[8]=M0.x,Q[1]=n0.y,Q[5]=G7.y,Q[9]=M0.y,Q[2]=n0.z,Q[6]=G7.z,Q[10]=M0.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,$){let Z=J.elements,Q=$.elements,W=this.elements,Y=Z[0],X=Z[4],H=Z[8],U=Z[12],K=Z[1],q=Z[5],G=Z[9],V=Z[13],D=Z[2],N=Z[6],R=Z[10],F=Z[14],E=Z[3],B=Z[7],C=Z[11],_=Z[15],v=Q[0],I=Q[4],P=Q[8],a=Q[12],L=Q[1],z=Q[5],p=Q[9],m=Q[13],f=Q[2],l=Q[6],s=Q[10],o=Q[14],DJ=Q[3],b=Q[7],ZJ=Q[11],$J=Q[15];return W[0]=Y*v+X*L+H*f+U*DJ,W[4]=Y*I+X*z+H*l+U*b,W[8]=Y*P+X*p+H*s+U*ZJ,W[12]=Y*a+X*m+H*o+U*$J,W[1]=K*v+q*L+G*f+V*DJ,W[5]=K*I+q*z+G*l+V*b,W[9]=K*P+q*p+G*s+V*ZJ,W[13]=K*a+q*m+G*o+V*$J,W[2]=D*v+N*L+R*f+F*DJ,W[6]=D*I+N*z+R*l+F*b,W[10]=D*P+N*p+R*s+F*ZJ,W[14]=D*a+N*m+R*o+F*$J,W[3]=E*v+B*L+C*f+_*DJ,W[7]=E*I+B*z+C*l+_*b,W[11]=E*P+B*p+C*s+_*ZJ,W[15]=E*a+B*m+C*o+_*$J,this}multiplyScalar(J){let $=this.elements;return $[0]*=J,$[4]*=J,$[8]*=J,$[12]*=J,$[1]*=J,$[5]*=J,$[9]*=J,$[13]*=J,$[2]*=J,$[6]*=J,$[10]*=J,$[14]*=J,$[3]*=J,$[7]*=J,$[11]*=J,$[15]*=J,this}determinant(){let J=this.elements,$=J[0],Z=J[4],Q=J[8],W=J[12],Y=J[1],X=J[5],H=J[9],U=J[13],K=J[2],q=J[6],G=J[10],V=J[14],D=J[3],N=J[7],R=J[11],F=J[15];return D*(+W*H*q-Q*U*q-W*X*G+Z*U*G+Q*X*V-Z*H*V)+N*(+$*H*V-$*U*G+W*Y*G-Q*Y*V+Q*U*K-W*H*K)+R*(+$*U*q-$*X*V-W*Y*q+Z*Y*V+W*X*K-Z*U*K)+F*(-Q*X*K-$*H*q+$*X*G+Q*Y*q-Z*Y*G+Z*H*K)}transpose(){let J=this.elements,$;return $=J[1],J[1]=J[4],J[4]=$,$=J[2],J[2]=J[8],J[8]=$,$=J[6],J[6]=J[9],J[9]=$,$=J[3],J[3]=J[12],J[12]=$,$=J[7],J[7]=J[13],J[13]=$,$=J[11],J[11]=J[14],J[14]=$,this}setPosition(J,$,Z){let Q=this.elements;if(J.isVector3)Q[12]=J.x,Q[13]=J.y,Q[14]=J.z;else Q[12]=J,Q[13]=$,Q[14]=Z;return this}invert(){let J=this.elements,$=J[0],Z=J[1],Q=J[2],W=J[3],Y=J[4],X=J[5],H=J[6],U=J[7],K=J[8],q=J[9],G=J[10],V=J[11],D=J[12],N=J[13],R=J[14],F=J[15],E=q*R*U-N*G*U+N*H*V-X*R*V-q*H*F+X*G*F,B=D*G*U-K*R*U-D*H*V+Y*R*V+K*H*F-Y*G*F,C=K*N*U-D*q*U+D*X*V-Y*N*V-K*X*F+Y*q*F,_=D*q*H-K*N*H-D*X*G+Y*N*G+K*X*R-Y*q*R,v=$*E+Z*B+Q*C+W*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/v;return J[0]=E*I,J[1]=(N*G*W-q*R*W-N*Q*V+Z*R*V+q*Q*F-Z*G*F)*I,J[2]=(X*R*W-N*H*W+N*Q*U-Z*R*U-X*Q*F+Z*H*F)*I,J[3]=(q*H*W-X*G*W-q*Q*U+Z*G*U+X*Q*V-Z*H*V)*I,J[4]=B*I,J[5]=(K*R*W-D*G*W+D*Q*V-$*R*V-K*Q*F+$*G*F)*I,J[6]=(D*H*W-Y*R*W-D*Q*U+$*R*U+Y*Q*F-$*H*F)*I,J[7]=(Y*G*W-K*H*W+K*Q*U-$*G*U-Y*Q*V+$*H*V)*I,J[8]=C*I,J[9]=(D*q*W-K*N*W-D*Z*V+$*N*V+K*Z*F-$*q*F)*I,J[10]=(Y*N*W-D*X*W+D*Z*U-$*N*U-Y*Z*F+$*X*F)*I,J[11]=(K*X*W-Y*q*W-K*Z*U+$*q*U+Y*Z*V-$*X*V)*I,J[12]=_*I,J[13]=(K*N*Q-D*q*Q+D*Z*G-$*N*G-K*Z*R+$*q*R)*I,J[14]=(D*X*Q-Y*N*Q-D*Z*H+$*N*H+Y*Z*R-$*X*R)*I,J[15]=(Y*q*Q-K*X*Q+K*Z*H-$*q*H-Y*Z*G+$*X*G)*I,this}scale(J){let $=this.elements,Z=J.x,Q=J.y,W=J.z;return $[0]*=Z,$[4]*=Q,$[8]*=W,$[1]*=Z,$[5]*=Q,$[9]*=W,$[2]*=Z,$[6]*=Q,$[10]*=W,$[3]*=Z,$[7]*=Q,$[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,$=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Q=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max($,Z,Q))}makeTranslation(J,$,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,$,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let $=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,$,-Z,0,0,Z,$,0,0,0,0,1),this}makeRotationY(J){let $=Math.cos(J),Z=Math.sin(J);return this.set($,0,Z,0,0,1,0,0,-Z,0,$,0,0,0,0,1),this}makeRotationZ(J){let $=Math.cos(J),Z=Math.sin(J);return this.set($,-Z,0,0,Z,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,$){let Z=Math.cos($),Q=Math.sin($),W=1-Z,Y=J.x,X=J.y,H=J.z,U=W*Y,K=W*X;return this.set(U*Y+Z,U*X-Q*H,U*H+Q*X,0,U*X+Q*H,K*X+Z,K*H-Q*Y,0,U*H-Q*X,K*H+Q*Y,W*H*H+Z,0,0,0,0,1),this}makeScale(J,$,Z){return this.set(J,0,0,0,0,$,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,$,Z,Q,W,Y){return this.set(1,Z,W,0,J,1,Y,0,$,Q,1,0,0,0,0,1),this}compose(J,$,Z){let Q=this.elements,W=$._x,Y=$._y,X=$._z,H=$._w,U=W+W,K=Y+Y,q=X+X,G=W*U,V=W*K,D=W*q,N=Y*K,R=Y*q,F=X*q,E=H*U,B=H*K,C=H*q,_=Z.x,v=Z.y,I=Z.z;return Q[0]=(1-(N+F))*_,Q[1]=(V+C)*_,Q[2]=(D-B)*_,Q[3]=0,Q[4]=(V-C)*v,Q[5]=(1-(G+F))*v,Q[6]=(R+E)*v,Q[7]=0,Q[8]=(D+B)*I,Q[9]=(R-E)*I,Q[10]=(1-(G+N))*I,Q[11]=0,Q[12]=J.x,Q[13]=J.y,Q[14]=J.z,Q[15]=1,this}decompose(J,$,Z){let Q=this.elements,W=D6.set(Q[0],Q[1],Q[2]).length(),Y=D6.set(Q[4],Q[5],Q[6]).length(),X=D6.set(Q[8],Q[9],Q[10]).length();if(this.determinant()<0)W=-W;J.x=Q[12],J.y=Q[13],J.z=Q[14],w0.copy(this);let U=1/W,K=1/Y,q=1/X;return w0.elements[0]*=U,w0.elements[1]*=U,w0.elements[2]*=U,w0.elements[4]*=K,w0.elements[5]*=K,w0.elements[6]*=K,w0.elements[8]*=q,w0.elements[9]*=q,w0.elements[10]*=q,$.setFromRotationMatrix(w0),Z.x=W,Z.y=Y,Z.z=X,this}makePerspective(J,$,Z,Q,W,Y,X=2000){let H=this.elements,U=2*W/($-J),K=2*W/(Z-Q),q=($+J)/($-J),G=(Z+Q)/(Z-Q),V,D;if(X===2000)V=-(Y+W)/(Y-W),D=-2*Y*W/(Y-W);else if(X===2001)V=-Y/(Y-W),D=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return H[0]=U,H[4]=0,H[8]=q,H[12]=0,H[1]=0,H[5]=K,H[9]=G,H[13]=0,H[2]=0,H[6]=0,H[10]=V,H[14]=D,H[3]=0,H[7]=0,H[11]=-1,H[15]=0,this}makeOrthographic(J,$,Z,Q,W,Y,X=2000){let H=this.elements,U=1/($-J),K=1/(Z-Q),q=1/(Y-W),G=($+J)*U,V=(Z+Q)*K,D,N;if(X===2000)D=(Y+W)*q,N=-2*q;else if(X===2001)D=W*q,N=-1*q;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return H[0]=2*U,H[4]=0,H[8]=0,H[12]=-G,H[1]=0,H[5]=2*K,H[9]=0,H[13]=-V,H[2]=0,H[6]=0,H[10]=N,H[14]=-D,H[3]=0,H[7]=0,H[11]=0,H[15]=1,this}equals(J){let $=this.elements,Z=J.elements;for(let Q=0;Q<16;Q++)if($[Q]!==Z[Q])return!1;return!0}fromArray(J,$=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+$];return this}toArray(J=[],$=0){let Z=this.elements;return J[$]=Z[0],J[$+1]=Z[1],J[$+2]=Z[2],J[$+3]=Z[3],J[$+4]=Z[4],J[$+5]=Z[5],J[$+6]=Z[6],J[$+7]=Z[7],J[$+8]=Z[8],J[$+9]=Z[9],J[$+10]=Z[10],J[$+11]=Z[11],J[$+12]=Z[12],J[$+13]=Z[13],J[$+14]=Z[14],J[$+15]=Z[15],J}}var D6=new T,w0=new uJ,W5=new T(0,0,0),Y5=new T(1,1,1),n0=new T,G7=new T,M0=new T,e8=new uJ,J9=new m0;class f0{constructor(J=0,$=0,Z=0,Q=f0.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=$,this._z=Z,this._order=Q}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,$,Z,Q=this._order){return this._x=J,this._y=$,this._z=Z,this._order=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,$=this._order,Z=!0){let Q=J.elements,W=Q[0],Y=Q[4],X=Q[8],H=Q[1],U=Q[5],K=Q[9],q=Q[2],G=Q[6],V=Q[10];switch($){case"XYZ":if(this._y=Math.asin(X0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-K,V),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(G,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-X0(K,-1,1)),Math.abs(K)<0.9999999)this._y=Math.atan2(X,V),this._z=Math.atan2(H,U);else this._y=Math.atan2(-q,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(X0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-q,V),this._z=Math.atan2(-Y,U);else this._y=0,this._z=Math.atan2(H,W);break;case"ZYX":if(this._y=Math.asin(-X0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(G,V),this._z=Math.atan2(H,W);else this._x=0,this._z=Math.atan2(-Y,U);break;case"YZX":if(this._z=Math.asin(X0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-K,U),this._y=Math.atan2(-q,W);else this._x=0,this._y=Math.atan2(X,V);break;case"XZY":if(this._z=Math.asin(-X0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(G,U),this._y=Math.atan2(X,W);else this._x=Math.atan2(-K,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,$,Z){return e8.makeRotationFromQuaternion(J),this.setFromRotationMatrix(e8,$,Z)}setFromVector3(J,$=this._order){return this.set(J.x,J.y,J.z,$)}reorder(J){return J9.setFromEuler(this),this.setFromQuaternion(J9,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],$=0){return J[$]=this._x,J[$+1]=this._y,J[$+2]=this._z,J[$+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}f0.DEFAULT_ORDER="XYZ";class _8{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var X5=0,$9=new T,O6=new m0,h0=new uJ,V7=new T,m6=new T,H5=new T,K5=new m0,Z9=new T(1,0,0),Q9=new T(0,1,0),W9=new T(0,0,1),Y9={type:"added"},U5={type:"removed"},N6={type:"childadded",child:null},e7={type:"childremoved",child:null};class H0 extends K6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:X5++}),this.uuid=U6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=H0.DEFAULT_UP.clone();let J=new T,$=new f0,Z=new m0,Q=new T(1,1,1);function W(){Z.setFromEuler($,!1)}function Y(){$.setFromQuaternion(Z,void 0,!1)}$._onChange(W),Z._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:Q},modelViewMatrix:{value:new uJ},normalMatrix:{value:new jJ}}),this.matrix=new uJ,this.matrixWorld=new uJ,this.matrixAutoUpdate=H0.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=H0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _8,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,$){this.quaternion.setFromAxisAngle(J,$)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,$){return O6.setFromAxisAngle(J,$),this.quaternion.multiply(O6),this}rotateOnWorldAxis(J,$){return O6.setFromAxisAngle(J,$),this.quaternion.premultiply(O6),this}rotateX(J){return this.rotateOnAxis(Z9,J)}rotateY(J){return this.rotateOnAxis(Q9,J)}rotateZ(J){return this.rotateOnAxis(W9,J)}translateOnAxis(J,$){return $9.copy(J).applyQuaternion(this.quaternion),this.position.add($9.multiplyScalar($)),this}translateX(J){return this.translateOnAxis(Z9,J)}translateY(J){return this.translateOnAxis(Q9,J)}translateZ(J){return this.translateOnAxis(W9,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(h0.copy(this.matrixWorld).invert())}lookAt(J,$,Z){if(J.isVector3)V7.copy(J);else V7.set(J,$,Z);let Q=this.parent;if(this.updateWorldMatrix(!0,!1),m6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)h0.lookAt(m6,V7,this.up);else h0.lookAt(V7,m6,this.up);if(this.quaternion.setFromRotationMatrix(h0),Q)h0.extractRotation(Q.matrixWorld),O6.setFromRotationMatrix(h0),this.quaternion.premultiply(O6.invert())}add(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(Y9),N6.child=J,this.dispatchEvent(N6),N6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let $=this.children.indexOf(J);if($!==-1)J.parent=null,this.children.splice($,1),J.dispatchEvent(U5),e7.child=J,this.dispatchEvent(e7),e7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),h0.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),h0.multiply(J.parent.matrixWorld);return J.applyMatrix4(h0),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(Y9),N6.child=J,this.dispatchEvent(N6),N6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,$){if(this[J]===$)return this;for(let Z=0,Q=this.children.length;Z<Q;Z++){let Y=this.children[Z].getObjectByProperty(J,$);if(Y!==void 0)return Y}return}getObjectsByProperty(J,$,Z=[]){if(this[J]===$)Z.push(this);let Q=this.children;for(let W=0,Y=Q.length;W<Y;W++)Q[W].getObjectsByProperty(J,$,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(m6,J,H5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(m6,K5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return J.set($[8],$[9],$[10]).normalize()}raycast(){}traverse(J){J(this);let $=this.children;for(let Z=0,Q=$.length;Z<Q;Z++)$[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let $=this.children;for(let Z=0,Q=$.length;Z<Q;Z++)$[Z].traverseVisible(J)}traverseAncestors(J){let $=this.parent;if($!==null)J($),$.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let $=this.children;for(let Z=0,Q=$.length;Z<Q;Z++){let W=$[Z];if(W.matrixWorldAutoUpdate===!0||J===!0)W.updateMatrixWorld(J)}}updateWorldMatrix(J,$){let Z=this.parent;if(J===!0&&Z!==null&&Z.matrixWorldAutoUpdate===!0)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if($===!0){let Q=this.children;for(let W=0,Y=Q.length;W<Y;W++){let X=Q[W];if(X.matrixWorldAutoUpdate===!0)X.updateWorldMatrix(!1,!0)}}}toJSON(J){let $=J===void 0||typeof J==="string",Z={};if($)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Q={};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.castShadow===!0)Q.castShadow=!0;if(this.receiveShadow===!0)Q.receiveShadow=!0;if(this.visible===!1)Q.visible=!1;if(this.frustumCulled===!1)Q.frustumCulled=!1;if(this.renderOrder!==0)Q.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(Q.layers=this.layers.mask,Q.matrix=this.matrix.toArray(),Q.up=this.up.toArray(),this.matrixAutoUpdate===!1)Q.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Q.type="InstancedMesh",Q.count=this.count,Q.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Q.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Q.type="BatchedMesh",Q.perObjectFrustumCulled=this.perObjectFrustumCulled,Q.sortObjects=this.sortObjects,Q.drawRanges=this._drawRanges,Q.reservedRanges=this._reservedRanges,Q.visibility=this._visibility,Q.active=this._active,Q.bounds=this._bounds.map((X)=>({boxInitialized:X.boxInitialized,boxMin:X.box.min.toArray(),boxMax:X.box.max.toArray(),sphereInitialized:X.sphereInitialized,sphereRadius:X.sphere.radius,sphereCenter:X.sphere.center.toArray()})),Q.maxGeometryCount=this._maxGeometryCount,Q.maxVertexCount=this._maxVertexCount,Q.maxIndexCount=this._maxIndexCount,Q.geometryInitialized=this._geometryInitialized,Q.geometryCount=this._geometryCount,Q.matricesTexture=this._matricesTexture.toJSON(J),this.boundingSphere!==null)Q.boundingSphere={center:Q.boundingSphere.center.toArray(),radius:Q.boundingSphere.radius};if(this.boundingBox!==null)Q.boundingBox={min:Q.boundingBox.min.toArray(),max:Q.boundingBox.max.toArray()}}function W(X,H){if(X[H.uuid]===void 0)X[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Q.background=this.background.toJSON();else if(this.background.isTexture)Q.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Q.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Q.geometry=W(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let H=X.shapes;if(Array.isArray(H))for(let U=0,K=H.length;U<K;U++){let q=H[U];W(J.shapes,q)}else W(J.shapes,H)}}if(this.isSkinnedMesh){if(Q.bindMode=this.bindMode,Q.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Q.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let H=0,U=this.material.length;H<U;H++)X.push(W(J.materials,this.material[H]));Q.material=X}else Q.material=W(J.materials,this.material);if(this.children.length>0){Q.children=[];for(let X=0;X<this.children.length;X++)Q.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Q.animations=[];for(let X=0;X<this.animations.length;X++){let H=this.animations[X];Q.animations.push(W(J.animations,H))}}if($){let X=Y(J.geometries),H=Y(J.materials),U=Y(J.textures),K=Y(J.images),q=Y(J.shapes),G=Y(J.skeletons),V=Y(J.animations),D=Y(J.nodes);if(X.length>0)Z.geometries=X;if(H.length>0)Z.materials=H;if(U.length>0)Z.textures=U;if(K.length>0)Z.images=K;if(q.length>0)Z.shapes=q;if(G.length>0)Z.skeletons=G;if(V.length>0)Z.animations=V;if(D.length>0)Z.nodes=D}return Z.object=Q,Z;function Y(X){let H=[];for(let U in X){let K=X[U];delete K.metadata,H.push(K)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,$=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),$===!0)for(let Z=0;Z<J.children.length;Z++){let Q=J.children[Z];this.add(Q.clone())}return this}}H0.DEFAULT_UP=new T(0,1,0);H0.DEFAULT_MATRIX_AUTO_UPDATE=!0;H0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var P0=new T,b0=new T,J8=new T,g0=new T,R6=new T,M6=new T,X9=new T,$8=new T,Z8=new T,Q8=new T;class S0{constructor(J=new T,$=new T,Z=new T){this.a=J,this.b=$,this.c=Z}static getNormal(J,$,Z,Q){Q.subVectors(Z,$),P0.subVectors(J,$),Q.cross(P0);let W=Q.lengthSq();if(W>0)return Q.multiplyScalar(1/Math.sqrt(W));return Q.set(0,0,0)}static getBarycoord(J,$,Z,Q,W){P0.subVectors(Q,$),b0.subVectors(Z,$),J8.subVectors(J,$);let Y=P0.dot(P0),X=P0.dot(b0),H=P0.dot(J8),U=b0.dot(b0),K=b0.dot(J8),q=Y*U-X*X;if(q===0)return W.set(0,0,0),null;let G=1/q,V=(U*H-X*K)*G,D=(Y*K-X*H)*G;return W.set(1-V-D,D,V)}static containsPoint(J,$,Z,Q){if(this.getBarycoord(J,$,Z,Q,g0)===null)return!1;return g0.x>=0&&g0.y>=0&&g0.x+g0.y<=1}static getInterpolation(J,$,Z,Q,W,Y,X,H){if(this.getBarycoord(J,$,Z,Q,g0)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(W,g0.x),H.addScaledVector(Y,g0.y),H.addScaledVector(X,g0.z),H}static isFrontFacing(J,$,Z,Q){return P0.subVectors(Z,$),b0.subVectors(J,$),P0.cross(b0).dot(Q)<0?!0:!1}set(J,$,Z){return this.a.copy(J),this.b.copy($),this.c.copy(Z),this}setFromPointsAndIndices(J,$,Z,Q){return this.a.copy(J[$]),this.b.copy(J[Z]),this.c.copy(J[Q]),this}setFromAttributeAndIndices(J,$,Z,Q){return this.a.fromBufferAttribute(J,$),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,Q),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return P0.subVectors(this.c,this.b),b0.subVectors(this.a,this.b),P0.cross(b0).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return S0.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,$){return S0.getBarycoord(J,this.a,this.b,this.c,$)}getInterpolation(J,$,Z,Q,W){return S0.getInterpolation(J,this.a,this.b,this.c,$,Z,Q,W)}containsPoint(J){return S0.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return S0.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,$){let Z=this.a,Q=this.b,W=this.c,Y,X;R6.subVectors(Q,Z),M6.subVectors(W,Z),$8.subVectors(J,Z);let H=R6.dot($8),U=M6.dot($8);if(H<=0&&U<=0)return $.copy(Z);Z8.subVectors(J,Q);let K=R6.dot(Z8),q=M6.dot(Z8);if(K>=0&&q<=K)return $.copy(Q);let G=H*q-K*U;if(G<=0&&H>=0&&K<=0)return Y=H/(H-K),$.copy(Z).addScaledVector(R6,Y);Q8.subVectors(J,W);let V=R6.dot(Q8),D=M6.dot(Q8);if(D>=0&&V<=D)return $.copy(W);let N=V*U-H*D;if(N<=0&&U>=0&&D<=0)return X=U/(U-D),$.copy(Z).addScaledVector(M6,X);let R=K*D-V*q;if(R<=0&&q-K>=0&&V-D>=0)return X9.subVectors(W,Q),X=(q-K)/(q-K+(V-D)),$.copy(Q).addScaledVector(X9,X);let F=1/(R+N+G);return Y=N*F,X=G*F,$.copy(Z).addScaledVector(R6,Y).addScaledVector(M6,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var r9={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},s0={h:0,s:0,l:0},E7={h:0,s:0,l:0};function W8(J,$,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+($-J)*6*Z;if(Z<0.5)return $;if(Z<0.6666666666666666)return J+($-J)*6*(0.6666666666666666-Z);return J}class AJ{constructor(J,$,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,$,Z)}set(J,$,Z){if($===void 0&&Z===void 0){let Q=J;if(Q&&Q.isColor)this.copy(Q);else if(typeof Q==="number")this.setHex(Q);else if(typeof Q==="string")this.setStyle(Q)}else this.setRGB(J,$,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,$="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,oJ.toWorkingColorSpace(this,$),this}setRGB(J,$,Z,Q=oJ.workingColorSpace){return this.r=J,this.g=$,this.b=Z,oJ.toWorkingColorSpace(this,Q),this}setHSL(J,$,Z,Q=oJ.workingColorSpace){if(J=L8(J,1),$=X0($,0,1),Z=X0(Z,0,1),$===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+$):Z+$-Z*$,Y=2*Z-W;this.r=W8(Y,W,J+0.3333333333333333),this.g=W8(Y,W,J),this.b=W8(Y,W,J-0.3333333333333333)}return oJ.toWorkingColorSpace(this,Q),this}setStyle(J,$="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Q;if(Q=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=Q[1],X=Q[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,$);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Z(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,$);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,$);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Q=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Q[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,$);else if(Y===6)return this.setHex(parseInt(W,16),$);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,$);return this}setColorName(J,$="srgb"){let Z=r9[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,$);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=A6(J.r),this.g=A6(J.g),this.b=A6(J.b),this}copyLinearToSRGB(J){return this.r=c7(J.r),this.g=c7(J.g),this.b=c7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return oJ.fromWorkingColorSpace(V0.copy(this),J),Math.round(X0(V0.r*255,0,255))*65536+Math.round(X0(V0.g*255,0,255))*256+Math.round(X0(V0.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,$=oJ.workingColorSpace){oJ.fromWorkingColorSpace(V0.copy(this),$);let{r:Z,g:Q,b:W}=V0,Y=Math.max(Z,Q,W),X=Math.min(Z,Q,W),H,U,K=(X+Y)/2;if(X===Y)H=0,U=0;else{let q=Y-X;switch(U=K<=0.5?q/(Y+X):q/(2-Y-X),Y){case Z:H=(Q-W)/q+(Q<W?6:0);break;case Q:H=(W-Z)/q+2;break;case W:H=(Z-Q)/q+4;break}H/=6}return J.h=H,J.s=U,J.l=K,J}getRGB(J,$=oJ.workingColorSpace){return oJ.fromWorkingColorSpace(V0.copy(this),$),J.r=V0.r,J.g=V0.g,J.b=V0.b,J}getStyle(J="srgb"){oJ.fromWorkingColorSpace(V0.copy(this),J);let{r:$,g:Z,b:Q}=V0;if(J!=="srgb")return`color(${J} ${$.toFixed(3)} ${Z.toFixed(3)} ${Q.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Z*255)},${Math.round(Q*255)})`}offsetHSL(J,$,Z){return this.getHSL(s0),this.setHSL(s0.h+J,s0.s+$,s0.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,$){return this.r=J.r+$.r,this.g=J.g+$.g,this.b=J.b+$.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,$){return this.r+=(J.r-this.r)*$,this.g+=(J.g-this.g)*$,this.b+=(J.b-this.b)*$,this}lerpColors(J,$,Z){return this.r=J.r+($.r-J.r)*Z,this.g=J.g+($.g-J.g)*Z,this.b=J.b+($.b-J.b)*Z,this}lerpHSL(J,$){this.getHSL(s0),J.getHSL(E7);let Z=c6(s0.h,E7.h,$),Q=c6(s0.s,E7.s,$),W=c6(s0.l,E7.l,$);return this.setHSL(Z,Q,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let $=this.r,Z=this.g,Q=this.b,W=J.elements;return this.r=W[0]*$+W[3]*Z+W[6]*Q,this.g=W[1]*$+W[4]*Z+W[7]*Q,this.b=W[2]*$+W[5]*Z+W[8]*Q,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,$=0){return this.r=J[$],this.g=J[$+1],this.b=J[$+2],this}toArray(J=[],$=0){return J[$]=this.r,J[$+1]=this.g,J[$+2]=this.b,J}fromBufferAttribute(J,$){return this.r=J.getX($),this.g=J.getY($),this.b=J.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var V0=new AJ;AJ.NAMES=r9;var q5=0;class f6 extends K6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:q5++}),this.uuid=U6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new AJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let $ in J){let Z=J[$];if(Z===void 0){console.warn(`THREE.Material: parameter '${$}' has value of undefined.`);continue}let Q=this[$];if(Q===void 0){console.warn(`THREE.Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(Q&&Q.isColor)Q.set(Z);else if(Q&&Q.isVector3&&(Z&&Z.isVector3))Q.copy(Z);else this[$]=Z}}toJSON(J){let $=J===void 0||typeof J==="string";if($)J={textures:{},images:{}};let Z={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function Q(W){let Y=[];for(let X in W){let H=W[X];delete H.metadata,Y.push(H)}return Y}if($){let W=Q(J.textures),Y=Q(J.images);if(W.length>0)Z.textures=W;if(Y.length>0)Z.images=Y}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let $=J.clippingPlanes,Z=null;if($!==null){let Q=$.length;Z=Array(Q);for(let W=0;W!==Q;++W)Z[W]=$[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class i6 extends f6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new AJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new f0,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var Z0=new T,F7=new xJ;class L0{constructor(J,$,Z=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=$,this.count=J!==void 0?J.length/$:0,this.normalized=Z,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}get updateRange(){return e$("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(J){return this.usage=J,this}addUpdateRange(J,$){this.updateRanges.push({start:J,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,$,Z){J*=this.itemSize,Z*=$.itemSize;for(let Q=0,W=this.itemSize;Q<W;Q++)this.array[J+Q]=$.array[Z+Q];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let $=0,Z=this.count;$<Z;$++)F7.fromBufferAttribute(this,$),F7.applyMatrix3(J),this.setXY($,F7.x,F7.y);else if(this.itemSize===3)for(let $=0,Z=this.count;$<Z;$++)Z0.fromBufferAttribute(this,$),Z0.applyMatrix3(J),this.setXYZ($,Z0.x,Z0.y,Z0.z);return this}applyMatrix4(J){for(let $=0,Z=this.count;$<Z;$++)Z0.fromBufferAttribute(this,$),Z0.applyMatrix4(J),this.setXYZ($,Z0.x,Z0.y,Z0.z);return this}applyNormalMatrix(J){for(let $=0,Z=this.count;$<Z;$++)Z0.fromBufferAttribute(this,$),Z0.applyNormalMatrix(J),this.setXYZ($,Z0.x,Z0.y,Z0.z);return this}transformDirection(J){for(let $=0,Z=this.count;$<Z;$++)Z0.fromBufferAttribute(this,$),Z0.transformDirection(J),this.setXYZ($,Z0.x,Z0.y,Z0.z);return this}set(J,$=0){return this.array.set(J,$),this}getComponent(J,$){let Z=this.array[J*this.itemSize+$];if(this.normalized)Z=w6(Z,this.array);return Z}setComponent(J,$,Z){if(this.normalized)Z=F0(Z,this.array);return this.array[J*this.itemSize+$]=Z,this}getX(J){let $=this.array[J*this.itemSize];if(this.normalized)$=w6($,this.array);return $}setX(J,$){if(this.normalized)$=F0($,this.array);return this.array[J*this.itemSize]=$,this}getY(J){let $=this.array[J*this.itemSize+1];if(this.normalized)$=w6($,this.array);return $}setY(J,$){if(this.normalized)$=F0($,this.array);return this.array[J*this.itemSize+1]=$,this}getZ(J){let $=this.array[J*this.itemSize+2];if(this.normalized)$=w6($,this.array);return $}setZ(J,$){if(this.normalized)$=F0($,this.array);return this.array[J*this.itemSize+2]=$,this}getW(J){let $=this.array[J*this.itemSize+3];if(this.normalized)$=w6($,this.array);return $}setW(J,$){if(this.normalized)$=F0($,this.array);return this.array[J*this.itemSize+3]=$,this}setXY(J,$,Z){if(J*=this.itemSize,this.normalized)$=F0($,this.array),Z=F0(Z,this.array);return this.array[J+0]=$,this.array[J+1]=Z,this}setXYZ(J,$,Z,Q){if(J*=this.itemSize,this.normalized)$=F0($,this.array),Z=F0(Z,this.array),Q=F0(Q,this.array);return this.array[J+0]=$,this.array[J+1]=Z,this.array[J+2]=Q,this}setXYZW(J,$,Z,Q,W){if(J*=this.itemSize,this.normalized)$=F0($,this.array),Z=F0(Z,this.array),Q=F0(Q,this.array),W=F0(W,this.array);return this.array[J+0]=$,this.array[J+1]=Z,this.array[J+2]=Q,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class a6 extends L0{constructor(J,$,Z){super(new Uint16Array(J),$,Z)}}class w8 extends L0{constructor(J,$,Z){super(new Uint32Array(J),$,Z)}}class tJ extends L0{constructor(J,$,Z){super(new Float32Array(J),$,Z)}}var G5=0,C0=new uJ,Y8=new H0,z6=new T,z0=new q6,l6=new q6,Y0=new T;class N0 extends K6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G5++}),this.uuid=U6(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((s9(J))?w8:a6)(J,1);else this.index=J;return this}getAttribute(J){return this.attributes[J]}setAttribute(J,$){return this.attributes[J]=$,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,$,Z=0){this.groups.push({start:J,count:$,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,$){this.drawRange.start=J,this.drawRange.count=$}applyMatrix4(J){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(J),$.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new jJ().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let Q=this.attributes.tangent;if(Q!==void 0)Q.transformDirection(J),Q.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return C0.makeRotationFromQuaternion(J),this.applyMatrix4(C0),this}rotateX(J){return C0.makeRotationX(J),this.applyMatrix4(C0),this}rotateY(J){return C0.makeRotationY(J),this.applyMatrix4(C0),this}rotateZ(J){return C0.makeRotationZ(J),this.applyMatrix4(C0),this}translate(J,$,Z){return C0.makeTranslation(J,$,Z),this.applyMatrix4(C0),this}scale(J,$,Z){return C0.makeScale(J,$,Z),this.applyMatrix4(C0),this}lookAt(J){return Y8.lookAt(J),Y8.updateMatrix(),this.applyMatrix4(Y8.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(z6).negate(),this.translate(z6.x,z6.y,z6.z),this}setFromPoints(J){let $=[];for(let Z=0,Q=J.length;Z<Q;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}return this.setAttribute("position",new tJ($,3)),this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new q6;let J=this.attributes.position,$=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),$)for(let Z=0,Q=$.length;Z<Q;Z++){let W=$[Z];if(z0.setFromBufferAttribute(W),this.morphTargetsRelative)Y0.addVectors(this.boundingBox.min,z0.min),this.boundingBox.expandByPoint(Y0),Y0.addVectors(this.boundingBox.max,z0.max),this.boundingBox.expandByPoint(Y0);else this.boundingBox.expandByPoint(z0.min),this.boundingBox.expandByPoint(z0.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new S6;let J=this.attributes.position,$=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(J){let Z=this.boundingSphere.center;if(z0.setFromBufferAttribute(J),$)for(let W=0,Y=$.length;W<Y;W++){let X=$[W];if(l6.setFromBufferAttribute(X),this.morphTargetsRelative)Y0.addVectors(z0.min,l6.min),z0.expandByPoint(Y0),Y0.addVectors(z0.max,l6.max),z0.expandByPoint(Y0);else z0.expandByPoint(l6.min),z0.expandByPoint(l6.max)}z0.getCenter(Z);let Q=0;for(let W=0,Y=J.count;W<Y;W++)Y0.fromBufferAttribute(J,W),Q=Math.max(Q,Z.distanceToSquared(Y0));if($)for(let W=0,Y=$.length;W<Y;W++){let X=$[W],H=this.morphTargetsRelative;for(let U=0,K=X.count;U<K;U++){if(Y0.fromBufferAttribute(X,U),H)z6.fromBufferAttribute(J,U),Y0.add(z6);Q=Math.max(Q,Z.distanceToSquared(Y0))}}if(this.boundingSphere.radius=Math.sqrt(Q),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,$=this.attributes;if(J===null||$.position===void 0||$.normal===void 0||$.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:Q,uv:W}=$;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new L0(new Float32Array(4*Z.count),4));let Y=this.getAttribute("tangent"),X=[],H=[];for(let P=0;P<Z.count;P++)X[P]=new T,H[P]=new T;let U=new T,K=new T,q=new T,G=new xJ,V=new xJ,D=new xJ,N=new T,R=new T;function F(P,a,L){U.fromBufferAttribute(Z,P),K.fromBufferAttribute(Z,a),q.fromBufferAttribute(Z,L),G.fromBufferAttribute(W,P),V.fromBufferAttribute(W,a),D.fromBufferAttribute(W,L),K.sub(U),q.sub(U),V.sub(G),D.sub(G);let z=1/(V.x*D.y-D.x*V.y);if(!isFinite(z))return;N.copy(K).multiplyScalar(D.y).addScaledVector(q,-V.y).multiplyScalar(z),R.copy(q).multiplyScalar(V.x).addScaledVector(K,-D.x).multiplyScalar(z),X[P].add(N),X[a].add(N),X[L].add(N),H[P].add(R),H[a].add(R),H[L].add(R)}let E=this.groups;if(E.length===0)E=[{start:0,count:J.count}];for(let P=0,a=E.length;P<a;++P){let L=E[P],z=L.start,p=L.count;for(let m=z,f=z+p;m<f;m+=3)F(J.getX(m+0),J.getX(m+1),J.getX(m+2))}let B=new T,C=new T,_=new T,v=new T;function I(P){_.fromBufferAttribute(Q,P),v.copy(_);let a=X[P];B.copy(a),B.sub(_.multiplyScalar(_.dot(a))).normalize(),C.crossVectors(v,a);let z=C.dot(H[P])<0?-1:1;Y.setXYZW(P,B.x,B.y,B.z,z)}for(let P=0,a=E.length;P<a;++P){let L=E[P],z=L.start,p=L.count;for(let m=z,f=z+p;m<f;m+=3)I(J.getX(m+0)),I(J.getX(m+1)),I(J.getX(m+2))}}computeVertexNormals(){let J=this.index,$=this.getAttribute("position");if($!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new L0(new Float32Array($.count*3),3),this.setAttribute("normal",Z);else for(let G=0,V=Z.count;G<V;G++)Z.setXYZ(G,0,0,0);let Q=new T,W=new T,Y=new T,X=new T,H=new T,U=new T,K=new T,q=new T;if(J)for(let G=0,V=J.count;G<V;G+=3){let D=J.getX(G+0),N=J.getX(G+1),R=J.getX(G+2);Q.fromBufferAttribute($,D),W.fromBufferAttribute($,N),Y.fromBufferAttribute($,R),K.subVectors(Y,W),q.subVectors(Q,W),K.cross(q),X.fromBufferAttribute(Z,D),H.fromBufferAttribute(Z,N),U.fromBufferAttribute(Z,R),X.add(K),H.add(K),U.add(K),Z.setXYZ(D,X.x,X.y,X.z),Z.setXYZ(N,H.x,H.y,H.z),Z.setXYZ(R,U.x,U.y,U.z)}else for(let G=0,V=$.count;G<V;G+=3)Q.fromBufferAttribute($,G+0),W.fromBufferAttribute($,G+1),Y.fromBufferAttribute($,G+2),K.subVectors(Y,W),q.subVectors(Q,W),K.cross(q),Z.setXYZ(G+0,K.x,K.y,K.z),Z.setXYZ(G+1,K.x,K.y,K.z),Z.setXYZ(G+2,K.x,K.y,K.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let $=0,Z=J.count;$<Z;$++)Y0.fromBufferAttribute(J,$),Y0.normalize(),J.setXYZ($,Y0.x,Y0.y,Y0.z)}toNonIndexed(){function J(X,H){let{array:U,itemSize:K,normalized:q}=X,G=new U.constructor(H.length*K),V=0,D=0;for(let N=0,R=H.length;N<R;N++){if(X.isInterleavedBufferAttribute)V=H[N]*X.data.stride+X.offset;else V=H[N]*K;for(let F=0;F<K;F++)G[D++]=U[V++]}return new L0(G,K,q)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new N0,Z=this.index.array,Q=this.attributes;for(let X in Q){let H=Q[X],U=J(H,Z);$.setAttribute(X,U)}let W=this.morphAttributes;for(let X in W){let H=[],U=W[X];for(let K=0,q=U.length;K<q;K++){let G=U[K],V=J(G,Z);H.push(V)}$.morphAttributes[X]=H}$.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let X=0,H=Y.length;X<H;X++){let U=Y[X];$.addGroup(U.start,U.count,U.materialIndex)}return $}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let H=this.parameters;for(let U in H)if(H[U]!==void 0)J[U]=H[U];return J}J.data={attributes:{}};let $=this.index;if($!==null)J.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Z=this.attributes;for(let H in Z){let U=Z[H];J.data.attributes[H]=U.toJSON(J.data)}let Q={},W=!1;for(let H in this.morphAttributes){let U=this.morphAttributes[H],K=[];for(let q=0,G=U.length;q<G;q++){let V=U[q];K.push(V.toJSON(J.data))}if(K.length>0)Q[H]=K,W=!0}if(W)J.data.morphAttributes=Q,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere={center:X.center.toArray(),radius:X.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone($));let Q=J.attributes;for(let U in Q){let K=Q[U];this.setAttribute(U,K.clone($))}let W=J.morphAttributes;for(let U in W){let K=[],q=W[U];for(let G=0,V=q.length;G<V;G++)K.push(q[G].clone($));this.morphAttributes[U]=K}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let U=0,K=Y.length;U<K;U++){let q=Y[U];this.addGroup(q.start,q.count,q.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var H9=new uJ,Z6=new k8,D7=new S6,K9=new T,B6=new T,L6=new T,I6=new T,X8=new T,O7=new T,N7=new xJ,R7=new xJ,M7=new xJ,U9=new T,q9=new T,G9=new T,z7=new T,B7=new T;class B0 extends H0{constructor(J=new N0,$=new i6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=$,this.updateMorphTargets()}copy(J,$){if(super.copy(J,$),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Z=Object.keys($);if(Z.length>0){let Q=$[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=Q.length;W<Y;W++){let X=Q[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}getVertexPosition(J,$){let Z=this.geometry,Q=Z.attributes.position,W=Z.morphAttributes.position,Y=Z.morphTargetsRelative;$.fromBufferAttribute(Q,J);let X=this.morphTargetInfluences;if(W&&X){O7.set(0,0,0);for(let H=0,U=W.length;H<U;H++){let K=X[H],q=W[H];if(K===0)continue;if(X8.fromBufferAttribute(q,J),Y)O7.addScaledVector(X8,K);else O7.addScaledVector(X8.sub($),K)}$.add(O7)}return $}raycast(J,$){let Z=this.geometry,Q=this.material,W=this.matrixWorld;if(Q===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(D7.copy(Z.boundingSphere),D7.applyMatrix4(W),Z6.copy(J.ray).recast(J.near),D7.containsPoint(Z6.origin)===!1){if(Z6.intersectSphere(D7,K9)===null)return;if(Z6.origin.distanceToSquared(K9)>(J.far-J.near)**2)return}if(H9.copy(W).invert(),Z6.copy(J.ray).applyMatrix4(H9),Z.boundingBox!==null){if(Z6.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,$,Z6)}_computeIntersections(J,$,Z){let Q,W=this.geometry,Y=this.material,X=W.index,H=W.attributes.position,U=W.attributes.uv,K=W.attributes.uv1,q=W.attributes.normal,G=W.groups,V=W.drawRange;if(X!==null)if(Array.isArray(Y))for(let D=0,N=G.length;D<N;D++){let R=G[D],F=Y[R.materialIndex],E=Math.max(R.start,V.start),B=Math.min(X.count,Math.min(R.start+R.count,V.start+V.count));for(let C=E,_=B;C<_;C+=3){let v=X.getX(C),I=X.getX(C+1),P=X.getX(C+2);if(Q=L7(this,F,J,Z,U,K,q,v,I,P),Q)Q.faceIndex=Math.floor(C/3),Q.face.materialIndex=R.materialIndex,$.push(Q)}}else{let D=Math.max(0,V.start),N=Math.min(X.count,V.start+V.count);for(let R=D,F=N;R<F;R+=3){let E=X.getX(R),B=X.getX(R+1),C=X.getX(R+2);if(Q=L7(this,Y,J,Z,U,K,q,E,B,C),Q)Q.faceIndex=Math.floor(R/3),$.push(Q)}}else if(H!==void 0)if(Array.isArray(Y))for(let D=0,N=G.length;D<N;D++){let R=G[D],F=Y[R.materialIndex],E=Math.max(R.start,V.start),B=Math.min(H.count,Math.min(R.start+R.count,V.start+V.count));for(let C=E,_=B;C<_;C+=3){let v=C,I=C+1,P=C+2;if(Q=L7(this,F,J,Z,U,K,q,v,I,P),Q)Q.faceIndex=Math.floor(C/3),Q.face.materialIndex=R.materialIndex,$.push(Q)}}else{let D=Math.max(0,V.start),N=Math.min(H.count,V.start+V.count);for(let R=D,F=N;R<F;R+=3){let E=R,B=R+1,C=R+2;if(Q=L7(this,Y,J,Z,U,K,q,E,B,C),Q)Q.faceIndex=Math.floor(R/3),$.push(Q)}}}}function V5(J,$,Z,Q,W,Y,X,H){let U;if($.side===1)U=Q.intersectTriangle(X,Y,W,!0,H);else U=Q.intersectTriangle(W,Y,X,$.side===0,H);if(U===null)return null;B7.copy(H),B7.applyMatrix4(J.matrixWorld);let K=Z.ray.origin.distanceTo(B7);if(K<Z.near||K>Z.far)return null;return{distance:K,point:B7.clone(),object:J}}function L7(J,$,Z,Q,W,Y,X,H,U,K){J.getVertexPosition(H,B6),J.getVertexPosition(U,L6),J.getVertexPosition(K,I6);let q=V5(J,$,Z,Q,B6,L6,I6,z7);if(q){if(W)N7.fromBufferAttribute(W,H),R7.fromBufferAttribute(W,U),M7.fromBufferAttribute(W,K),q.uv=S0.getInterpolation(z7,B6,L6,I6,N7,R7,M7,new xJ);if(Y)N7.fromBufferAttribute(Y,H),R7.fromBufferAttribute(Y,U),M7.fromBufferAttribute(Y,K),q.uv1=S0.getInterpolation(z7,B6,L6,I6,N7,R7,M7,new xJ);if(X){if(U9.fromBufferAttribute(X,H),q9.fromBufferAttribute(X,U),G9.fromBufferAttribute(X,K),q.normal=S0.getInterpolation(z7,B6,L6,I6,U9,q9,G9,new T),q.normal.dot(Q.direction)>0)q.normal.multiplyScalar(-1)}let G={a:H,b:U,c:K,normal:new T,materialIndex:0};S0.getNormal(B6,L6,I6,G.normal),q.face=G}return q}class r6 extends N0{constructor(J=1,$=1,Z=1,Q=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:$,depth:Z,widthSegments:Q,heightSegments:W,depthSegments:Y};let X=this;Q=Math.floor(Q),W=Math.floor(W),Y=Math.floor(Y);let H=[],U=[],K=[],q=[],G=0,V=0;D("z","y","x",-1,-1,Z,$,J,Y,W,0),D("z","y","x",1,-1,Z,$,-J,Y,W,1),D("x","z","y",1,1,J,Z,$,Q,Y,2),D("x","z","y",1,-1,J,Z,-$,Q,Y,3),D("x","y","z",1,-1,J,$,Z,Q,W,4),D("x","y","z",-1,-1,J,$,-Z,Q,W,5),this.setIndex(H),this.setAttribute("position",new tJ(U,3)),this.setAttribute("normal",new tJ(K,3)),this.setAttribute("uv",new tJ(q,2));function D(N,R,F,E,B,C,_,v,I,P,a){let L=C/I,z=_/P,p=C/2,m=_/2,f=v/2,l=I+1,s=P+1,o=0,DJ=0,b=new T;for(let ZJ=0;ZJ<s;ZJ++){let $J=ZJ*z-m;for(let _J=0;_J<l;_J++){let hJ=_J*L-p;b[N]=hJ*E,b[R]=$J*B,b[F]=f,U.push(b.x,b.y,b.z),b[N]=0,b[R]=0,b[F]=v>0?1:-1,K.push(b.x,b.y,b.z),q.push(_J/I),q.push(1-ZJ/P),o+=1}}for(let ZJ=0;ZJ<P;ZJ++)for(let $J=0;$J<I;$J++){let _J=G+$J+l*ZJ,hJ=G+$J+l*(ZJ+1),c=G+($J+1)+l*(ZJ+1),y=G+($J+1)+l*ZJ;H.push(_J,hJ,y),H.push(hJ,c,y),DJ+=6}X.addGroup(V,DJ,a),V+=DJ,G+=o}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r6(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function T6(J){let $={};for(let Z in J){$[Z]={};for(let Q in J[Z]){let W=J[Z][Q];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Z][Q]=null;else $[Z][Q]=W.clone();else if(Array.isArray(W))$[Z][Q]=W.slice();else $[Z][Q]=W}}return $}function D0(J){let $={};for(let Z=0;Z<J.length;Z++){let Q=T6(J[Z]);for(let W in Q)$[W]=Q[W]}return $}function E5(J){let $=[];for(let Z=0;Z<J.length;Z++)$.push(J[Z].clone());return $}function t9(J){let $=J.getRenderTarget();if($===null)return J.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return oJ.workingColorSpace}var F5={clone:T6,merge:D0},D5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class p0 extends f6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D5,this.fragmentShader=O5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=T6(J.uniforms),this.uniformsGroups=E5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let $=super.toJSON(J);$.glslVersion=this.glslVersion,$.uniforms={};for(let Q in this.uniforms){let Y=this.uniforms[Q].value;if(Y&&Y.isTexture)$.uniforms[Q]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)$.uniforms[Q]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)$.uniforms[Q]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)$.uniforms[Q]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)$.uniforms[Q]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)$.uniforms[Q]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)$.uniforms[Q]={type:"m4",value:Y.toArray()};else $.uniforms[Q]={value:Y}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Z={};for(let Q in this.extensions)if(this.extensions[Q]===!0)Z[Q]=!0;if(Object.keys(Z).length>0)$.extensions=Z;return $}}class P8 extends H0{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new uJ,this.projectionMatrix=new uJ,this.projectionMatrixInverse=new uJ,this.coordinateSystem=2000}copy(J,$){return super.copy(J,$),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,$){super.updateWorldMatrix(J,$),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var o0=new T,V9=new xJ,E9=new xJ;class k0 extends P8{constructor(J=50,$=1,Z=0.1,Q=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=Q,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,$){return super.copy(J,$),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let $=0.5*this.getFilmHeight()/J;this.fov=s6*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(u6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return s6*2*Math.atan(Math.tan(u6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,$,Z){o0.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(o0.x,o0.y).multiplyScalar(-J/o0.z),o0.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(o0.x,o0.y).multiplyScalar(-J/o0.z)}getViewSize(J,$){return this.getViewBounds(J,V9,E9),$.subVectors(E9,V9)}setViewOffset(J,$,Z,Q,W,Y){if(this.aspect=J/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=$,this.view.offsetX=Z,this.view.offsetY=Q,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,$=J*Math.tan(u6*0.5*this.fov)/this.zoom,Z=2*$,Q=this.aspect*Z,W=-0.5*Q,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:U}=Y;W+=Y.offsetX*Q/H,$-=Y.offsetY*Z/U,Q*=Y.width/H,Z*=Y.height/U}let X=this.filmOffset;if(X!==0)W+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Q,$,$-Z,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let $=super.toJSON(J);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}var C6=-90,k6=1;class e9 extends H0{constructor(J,$,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let Q=new k0(C6,k6,J,$);Q.layers=this.layers,this.add(Q);let W=new k0(C6,k6,J,$);W.layers=this.layers,this.add(W);let Y=new k0(C6,k6,J,$);Y.layers=this.layers,this.add(Y);let X=new k0(C6,k6,J,$);X.layers=this.layers,this.add(X);let H=new k0(C6,k6,J,$);H.layers=this.layers,this.add(H);let U=new k0(C6,k6,J,$);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,$=this.children.concat(),[Z,Q,W,Y,X,H]=$;for(let U of $)this.remove(U);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),Q.up.set(0,1,0),Q.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),Q.up.set(0,-1,0),Q.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of $)this.add(U),U.updateMatrixWorld()}update(J,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:Q}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,X,H,U,K]=this.children,q=J.getRenderTarget(),G=J.getActiveCubeFace(),V=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let N=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,Q),J.render($,W),J.setRenderTarget(Z,1,Q),J.render($,Y),J.setRenderTarget(Z,2,Q),J.render($,X),J.setRenderTarget(Z,3,Q),J.render($,H),J.setRenderTarget(Z,4,Q),J.render($,U),Z.texture.generateMipmaps=N,J.setRenderTarget(Z,5,Q),J.render($,K),J.setRenderTarget(q,G,V),J.xr.enabled=D,Z.texture.needsPMREMUpdate=!0}}class A8 extends O0{constructor(J,$,Z,Q,W,Y,X,H,U,K){J=J!==void 0?J:[],$=$!==void 0?$:301;super(J,$,Z,Q,W,Y,X,H,U,K);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class J$ extends r0{constructor(J=1,$={}){super(J,J,$);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},Q=[Z,Z,Z,Z,Z,Z];this.texture=new A8(Q,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=$.generateMipmaps!==void 0?$.generateMipmaps:!1,this.texture.minFilter=$.minFilter!==void 0?$.minFilter:1006}fromEquirectangularTexture(J,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Q=new r6(5,5,5),W=new p0({name:"CubemapFromEquirect",uniforms:T6(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=$;let Y=new B0(Q,W),X=$.minFilter;if($.minFilter===1008)$.minFilter=1006;return new e9(1,10,this).update(J,Y),$.minFilter=X,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,$,Z,Q){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear($,Z,Q);J.setRenderTarget(W)}}var H8=new T,N5=new T,R5=new jJ;class i0{constructor(J=new T(1,0,0),$=0){this.isPlane=!0,this.normal=J,this.constant=$}set(J,$){return this.normal.copy(J),this.constant=$,this}setComponents(J,$,Z,Q){return this.normal.set(J,$,Z),this.constant=Q,this}setFromNormalAndCoplanarPoint(J,$){return this.normal.copy(J),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(J,$,Z){let Q=H8.subVectors(Z,$).cross(N5.subVectors(J,$)).normalize();return this.setFromNormalAndCoplanarPoint(Q,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,$){return $.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,$){let Z=J.delta(H8),Q=this.normal.dot(Z);if(Q===0){if(this.distanceToPoint(J.start)===0)return $.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Q;if(W<0||W>1)return null;return $.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let $=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return $<0&&Z>0||Z<0&&$>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,$){let Z=$||R5.getNormalMatrix(J),Q=this.coplanarPoint(H8).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-Q.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Q6=new S6,I7=new T;class S7{constructor(J=new i0,$=new i0,Z=new i0,Q=new i0,W=new i0,Y=new i0){this.planes=[J,$,Z,Q,W,Y]}set(J,$,Z,Q,W,Y){let X=this.planes;return X[0].copy(J),X[1].copy($),X[2].copy(Z),X[3].copy(Q),X[4].copy(W),X[5].copy(Y),this}copy(J){let $=this.planes;for(let Z=0;Z<6;Z++)$[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,$=2000){let Z=this.planes,Q=J.elements,W=Q[0],Y=Q[1],X=Q[2],H=Q[3],U=Q[4],K=Q[5],q=Q[6],G=Q[7],V=Q[8],D=Q[9],N=Q[10],R=Q[11],F=Q[12],E=Q[13],B=Q[14],C=Q[15];if(Z[0].setComponents(H-W,G-U,R-V,C-F).normalize(),Z[1].setComponents(H+W,G+U,R+V,C+F).normalize(),Z[2].setComponents(H+Y,G+K,R+D,C+E).normalize(),Z[3].setComponents(H-Y,G-K,R-D,C-E).normalize(),Z[4].setComponents(H-X,G-q,R-N,C-B).normalize(),$===2000)Z[5].setComponents(H+X,G+q,R+N,C+B).normalize();else if($===2001)Z[5].setComponents(X,q,N,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();Q6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let $=J.geometry;if($.boundingSphere===null)$.computeBoundingSphere();Q6.copy($.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(Q6)}intersectsSprite(J){return Q6.center.set(0,0,0),Q6.radius=0.7071067811865476,Q6.applyMatrix4(J.matrixWorld),this.intersectsSphere(Q6)}intersectsSphere(J){let $=this.planes,Z=J.center,Q=-J.radius;for(let W=0;W<6;W++)if($[W].distanceToPoint(Z)<Q)return!1;return!0}intersectsBox(J){let $=this.planes;for(let Z=0;Z<6;Z++){let Q=$[Z];if(I7.x=Q.normal.x>0?J.max.x:J.min.x,I7.y=Q.normal.y>0?J.max.y:J.min.y,I7.z=Q.normal.z>0?J.max.z:J.min.z,Q.distanceToPoint(I7)<0)return!1}return!0}containsPoint(J){let $=this.planes;for(let Z=0;Z<6;Z++)if($[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $$(){let J=null,$=!1,Z=null,Q=null;function W(Y,X){Z(Y,X),Q=J.requestAnimationFrame(W)}return{start:function(){if($===!0)return;if(Z===null)return;Q=J.requestAnimationFrame(W),$=!0},stop:function(){J.cancelAnimationFrame(Q),$=!1},setAnimationLoop:function(Y){Z=Y},setContext:function(Y){J=Y}}}function M5(J){let $=new WeakMap;function Z(H,U){let{array:K,usage:q}=H,G=K.byteLength,V=J.createBuffer();J.bindBuffer(U,V),J.bufferData(U,K,q),H.onUploadCallback();let D;if(K instanceof Float32Array)D=J.FLOAT;else if(K instanceof Uint16Array)if(H.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(K instanceof Int16Array)D=J.SHORT;else if(K instanceof Uint32Array)D=J.UNSIGNED_INT;else if(K instanceof Int32Array)D=J.INT;else if(K instanceof Int8Array)D=J.BYTE;else if(K instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(K instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+K);return{buffer:V,type:D,bytesPerElement:K.BYTES_PER_ELEMENT,version:H.version,size:G}}function Q(H,U,K){let{array:q,_updateRange:G,updateRanges:V}=U;if(J.bindBuffer(K,H),G.count===-1&&V.length===0)J.bufferSubData(K,0,q);if(V.length!==0){for(let D=0,N=V.length;D<N;D++){let R=V[D];J.bufferSubData(K,R.start*q.BYTES_PER_ELEMENT,q,R.start,R.count)}U.clearUpdateRanges()}if(G.count!==-1)J.bufferSubData(K,G.offset*q.BYTES_PER_ELEMENT,q,G.offset,G.count),G.count=-1;U.onUploadCallback()}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;return $.get(H)}function Y(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=$.get(H);if(U)J.deleteBuffer(U.buffer),$.delete(H)}function X(H,U){if(H.isGLBufferAttribute){let q=$.get(H);if(!q||q.version<H.version)$.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}if(H.isInterleavedBufferAttribute)H=H.data;let K=$.get(H);if(K===void 0)$.set(H,Z(H,U));else if(K.version<H.version){if(K.size!==H.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Q(K.buffer,H,U),K.version=H.version}}return{get:W,remove:Y,update:X}}class f7 extends N0{constructor(J=1,$=1,Z=1,Q=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:$,widthSegments:Z,heightSegments:Q};let W=J/2,Y=$/2,X=Math.floor(Z),H=Math.floor(Q),U=X+1,K=H+1,q=J/X,G=$/H,V=[],D=[],N=[],R=[];for(let F=0;F<K;F++){let E=F*G-Y;for(let B=0;B<U;B++){let C=B*q-W;D.push(C,-E,0),N.push(0,0,1),R.push(B/X),R.push(1-F/H)}}for(let F=0;F<H;F++)for(let E=0;E<X;E++){let B=E+U*F,C=E+U*(F+1),_=E+1+U*(F+1),v=E+1+U*F;V.push(B,C,v),V.push(C,_,v)}this.setIndex(V),this.setAttribute("position",new tJ(D,3)),this.setAttribute("normal",new tJ(N,3)),this.setAttribute("uv",new tJ(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f7(J.width,J.height,J.widthSegments,J.heightSegments)}}var z5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B5=`#ifdef USE_ALPHAHASH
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
#endif`,L5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_5=`#ifdef USE_AOMAP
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
#endif`,w5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P5=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,A5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,T5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y5=`#ifdef USE_IRIDESCENCE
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
#endif`,v5=`#ifdef USE_BUMPMAP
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
#endif`,j5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,l5=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,d5=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,u5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c5=`vec3 transformedNormal = objectNormal;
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
#endif`,n5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a5="gl_FragColor = linearToOutputTexel( gl_FragColor );",r5=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,t5=`#ifdef USE_ENVMAP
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
#endif`,e5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,JZ=`#ifdef USE_ENVMAP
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
#endif`,$Z=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZZ=`#ifdef USE_ENVMAP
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
#endif`,QZ=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WZ=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YZ=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XZ=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HZ=`#ifdef USE_GRADIENTMAP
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
}`,KZ=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UZ=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qZ=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GZ=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,VZ=`#ifdef USE_ENVMAP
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
#endif`,EZ=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FZ=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DZ=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OZ=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NZ=`PhysicalMaterial material;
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
#endif`,RZ=`struct PhysicalMaterial {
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
}`,MZ=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,zZ=`#if defined( RE_IndirectDiffuse )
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
#endif`,BZ=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LZ=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IZ=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CZ=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kZ=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_Z=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wZ=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PZ=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AZ=`#if defined( USE_POINTS_UV )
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
#endif`,TZ=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SZ=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fZ=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yZ=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vZ=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,jZ=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,xZ=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,hZ=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bZ=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mZ=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lZ=`#ifdef USE_NORMALMAP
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
#endif`,dZ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uZ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cZ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nZ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sZ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oZ=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,iZ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aZ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rZ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tZ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eZ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JQ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$Q=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,ZQ=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,QQ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WQ=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,YQ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XQ=`#ifdef USE_SKINNING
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
#endif`,HQ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KQ=`#ifdef USE_SKINNING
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
#endif`,UQ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qQ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GQ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VQ=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EQ=`#ifdef USE_TRANSMISSION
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
#endif`,FQ=`#ifdef USE_TRANSMISSION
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
#endif`,DQ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OQ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NQ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RQ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MQ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zQ=`uniform sampler2D t2D;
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
}`,BQ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LQ=`#ifdef ENVMAP_TYPE_CUBE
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
}`,IQ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CQ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kQ=`#include <common>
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
}`,_Q=`#if DEPTH_PACKING == 3200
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
	#endif
}`,wQ=`#define DISTANCE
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
}`,PQ=`#define DISTANCE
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
}`,AQ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TQ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SQ=`uniform float scale;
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
}`,fQ=`uniform vec3 diffuse;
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
}`,yQ=`#include <common>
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
}`,vQ=`uniform vec3 diffuse;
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
}`,jQ=`#define LAMBERT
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
}`,xQ=`#define LAMBERT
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
}`,hQ=`#define MATCAP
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
}`,bQ=`#define MATCAP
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
}`,gQ=`#define NORMAL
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
}`,pQ=`#define NORMAL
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
}`,mQ=`#define PHONG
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
}`,lQ=`#define PHONG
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
}`,dQ=`#define STANDARD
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
}`,uQ=`#define STANDARD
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
}`,cQ=`#define TOON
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
}`,nQ=`#define TOON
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
}`,sQ=`uniform float size;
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
}`,oQ=`uniform vec3 diffuse;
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
}`,iQ=`#include <common>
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
}`,aQ=`uniform vec3 color;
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
}`,rQ=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,tQ=`uniform vec3 diffuse;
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
}`,vJ={alphahash_fragment:z5,alphahash_pars_fragment:B5,alphamap_fragment:L5,alphamap_pars_fragment:I5,alphatest_fragment:C5,alphatest_pars_fragment:k5,aomap_fragment:_5,aomap_pars_fragment:w5,batching_pars_vertex:P5,batching_vertex:A5,begin_vertex:T5,beginnormal_vertex:S5,bsdfs:f5,iridescence_fragment:y5,bumpmap_pars_fragment:v5,clipping_planes_fragment:j5,clipping_planes_pars_fragment:x5,clipping_planes_pars_vertex:h5,clipping_planes_vertex:b5,color_fragment:g5,color_pars_fragment:p5,color_pars_vertex:m5,color_vertex:l5,common:d5,cube_uv_reflection_fragment:u5,defaultnormal_vertex:c5,displacementmap_pars_vertex:n5,displacementmap_vertex:s5,emissivemap_fragment:o5,emissivemap_pars_fragment:i5,colorspace_fragment:a5,colorspace_pars_fragment:r5,envmap_fragment:t5,envmap_common_pars_fragment:e5,envmap_pars_fragment:JZ,envmap_pars_vertex:$Z,envmap_physical_pars_fragment:VZ,envmap_vertex:ZZ,fog_vertex:QZ,fog_pars_vertex:WZ,fog_fragment:YZ,fog_pars_fragment:XZ,gradientmap_pars_fragment:HZ,lightmap_pars_fragment:KZ,lights_lambert_fragment:UZ,lights_lambert_pars_fragment:qZ,lights_pars_begin:GZ,lights_toon_fragment:EZ,lights_toon_pars_fragment:FZ,lights_phong_fragment:DZ,lights_phong_pars_fragment:OZ,lights_physical_fragment:NZ,lights_physical_pars_fragment:RZ,lights_fragment_begin:MZ,lights_fragment_maps:zZ,lights_fragment_end:BZ,logdepthbuf_fragment:LZ,logdepthbuf_pars_fragment:IZ,logdepthbuf_pars_vertex:CZ,logdepthbuf_vertex:kZ,map_fragment:_Z,map_pars_fragment:wZ,map_particle_fragment:PZ,map_particle_pars_fragment:AZ,metalnessmap_fragment:TZ,metalnessmap_pars_fragment:SZ,morphinstance_vertex:fZ,morphcolor_vertex:yZ,morphnormal_vertex:vZ,morphtarget_pars_vertex:jZ,morphtarget_vertex:xZ,normal_fragment_begin:hZ,normal_fragment_maps:bZ,normal_pars_fragment:gZ,normal_pars_vertex:pZ,normal_vertex:mZ,normalmap_pars_fragment:lZ,clearcoat_normal_fragment_begin:dZ,clearcoat_normal_fragment_maps:uZ,clearcoat_pars_fragment:cZ,iridescence_pars_fragment:nZ,opaque_fragment:sZ,packing:oZ,premultiplied_alpha_fragment:iZ,project_vertex:aZ,dithering_fragment:rZ,dithering_pars_fragment:tZ,roughnessmap_fragment:eZ,roughnessmap_pars_fragment:JQ,shadowmap_pars_fragment:$Q,shadowmap_pars_vertex:ZQ,shadowmap_vertex:QQ,shadowmask_pars_fragment:WQ,skinbase_vertex:YQ,skinning_pars_vertex:XQ,skinning_vertex:HQ,skinnormal_vertex:KQ,specularmap_fragment:UQ,specularmap_pars_fragment:qQ,tonemapping_fragment:GQ,tonemapping_pars_fragment:VQ,transmission_fragment:EQ,transmission_pars_fragment:FQ,uv_pars_fragment:DQ,uv_pars_vertex:OQ,uv_vertex:NQ,worldpos_vertex:RQ,background_vert:MQ,background_frag:zQ,backgroundCube_vert:BQ,backgroundCube_frag:LQ,cube_vert:IQ,cube_frag:CQ,depth_vert:kQ,depth_frag:_Q,distanceRGBA_vert:wQ,distanceRGBA_frag:PQ,equirect_vert:AQ,equirect_frag:TQ,linedashed_vert:SQ,linedashed_frag:fQ,meshbasic_vert:yQ,meshbasic_frag:vQ,meshlambert_vert:jQ,meshlambert_frag:xQ,meshmatcap_vert:hQ,meshmatcap_frag:bQ,meshnormal_vert:gQ,meshnormal_frag:pQ,meshphong_vert:mQ,meshphong_frag:lQ,meshphysical_vert:dQ,meshphysical_frag:uQ,meshtoon_vert:cQ,meshtoon_frag:nQ,points_vert:sQ,points_frag:oQ,shadow_vert:iQ,shadow_frag:aQ,sprite_vert:rQ,sprite_frag:tQ},XJ={common:{diffuse:{value:new AJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jJ},alphaMap:{value:null},alphaMapTransform:{value:new jJ},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jJ}},envmap:{envMap:{value:null},envMapRotation:{value:new jJ},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jJ}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jJ}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jJ},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jJ},normalScale:{value:new xJ(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jJ},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jJ}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jJ}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jJ}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new AJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new AJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jJ},alphaTest:{value:0},uvTransform:{value:new jJ}},sprite:{diffuse:{value:new AJ(16777215)},opacity:{value:1},center:{value:new xJ(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jJ},alphaMap:{value:null},alphaMapTransform:{value:new jJ},alphaTest:{value:0}}},T0={basic:{uniforms:D0([XJ.common,XJ.specularmap,XJ.envmap,XJ.aomap,XJ.lightmap,XJ.fog]),vertexShader:vJ.meshbasic_vert,fragmentShader:vJ.meshbasic_frag},lambert:{uniforms:D0([XJ.common,XJ.specularmap,XJ.envmap,XJ.aomap,XJ.lightmap,XJ.emissivemap,XJ.bumpmap,XJ.normalmap,XJ.displacementmap,XJ.fog,XJ.lights,{emissive:{value:new AJ(0)}}]),vertexShader:vJ.meshlambert_vert,fragmentShader:vJ.meshlambert_frag},phong:{uniforms:D0([XJ.common,XJ.specularmap,XJ.envmap,XJ.aomap,XJ.lightmap,XJ.emissivemap,XJ.bumpmap,XJ.normalmap,XJ.displacementmap,XJ.fog,XJ.lights,{emissive:{value:new AJ(0)},specular:{value:new AJ(1118481)},shininess:{value:30}}]),vertexShader:vJ.meshphong_vert,fragmentShader:vJ.meshphong_frag},standard:{uniforms:D0([XJ.common,XJ.envmap,XJ.aomap,XJ.lightmap,XJ.emissivemap,XJ.bumpmap,XJ.normalmap,XJ.displacementmap,XJ.roughnessmap,XJ.metalnessmap,XJ.fog,XJ.lights,{emissive:{value:new AJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vJ.meshphysical_vert,fragmentShader:vJ.meshphysical_frag},toon:{uniforms:D0([XJ.common,XJ.aomap,XJ.lightmap,XJ.emissivemap,XJ.bumpmap,XJ.normalmap,XJ.displacementmap,XJ.gradientmap,XJ.fog,XJ.lights,{emissive:{value:new AJ(0)}}]),vertexShader:vJ.meshtoon_vert,fragmentShader:vJ.meshtoon_frag},matcap:{uniforms:D0([XJ.common,XJ.bumpmap,XJ.normalmap,XJ.displacementmap,XJ.fog,{matcap:{value:null}}]),vertexShader:vJ.meshmatcap_vert,fragmentShader:vJ.meshmatcap_frag},points:{uniforms:D0([XJ.points,XJ.fog]),vertexShader:vJ.points_vert,fragmentShader:vJ.points_frag},dashed:{uniforms:D0([XJ.common,XJ.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vJ.linedashed_vert,fragmentShader:vJ.linedashed_frag},depth:{uniforms:D0([XJ.common,XJ.displacementmap]),vertexShader:vJ.depth_vert,fragmentShader:vJ.depth_frag},normal:{uniforms:D0([XJ.common,XJ.bumpmap,XJ.normalmap,XJ.displacementmap,{opacity:{value:1}}]),vertexShader:vJ.meshnormal_vert,fragmentShader:vJ.meshnormal_frag},sprite:{uniforms:D0([XJ.sprite,XJ.fog]),vertexShader:vJ.sprite_vert,fragmentShader:vJ.sprite_frag},background:{uniforms:{uvTransform:{value:new jJ},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vJ.background_vert,fragmentShader:vJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jJ}},vertexShader:vJ.backgroundCube_vert,fragmentShader:vJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vJ.cube_vert,fragmentShader:vJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vJ.equirect_vert,fragmentShader:vJ.equirect_frag},distanceRGBA:{uniforms:D0([XJ.common,XJ.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:vJ.distanceRGBA_vert,fragmentShader:vJ.distanceRGBA_frag},shadow:{uniforms:D0([XJ.lights,XJ.fog,{color:{value:new AJ(0)},opacity:{value:1}}]),vertexShader:vJ.shadow_vert,fragmentShader:vJ.shadow_frag}};T0.physical={uniforms:D0([T0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jJ},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jJ},clearcoatNormalScale:{value:new xJ(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jJ},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jJ},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jJ},sheen:{value:0},sheenColor:{value:new AJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jJ},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jJ},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jJ},transmissionSamplerSize:{value:new xJ},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jJ},attenuationDistance:{value:0},attenuationColor:{value:new AJ(0)},specularColor:{value:new AJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jJ},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jJ},anisotropyVector:{value:new xJ},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jJ}}]),vertexShader:vJ.meshphysical_vert,fragmentShader:vJ.meshphysical_frag};var C7={r:0,b:0,g:0},W6=new f0,eQ=new uJ;function JW(J,$,Z,Q,W,Y,X){let H=new AJ(0),U=Y===!0?0:1,K,q,G=null,V=0,D=null;function N(B){let C=B.isScene===!0?B.background:null;if(C&&C.isTexture)C=(B.backgroundBlurriness>0?Z:$).get(C);return C}function R(B){let C=!1,_=N(B);if(_===null)E(H,U);else if(_&&_.isColor)E(_,1),C=!0;let v=J.xr.getEnvironmentBlendMode();if(v==="additive")Q.buffers.color.setClear(0,0,0,1,X);else if(v==="alpha-blend")Q.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||C)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function F(B,C){let _=N(C);if(_&&(_.isCubeTexture||_.mapping===306)){if(q===void 0)q=new B0(new r6(1,1,1),new p0({name:"BackgroundCubeMaterial",uniforms:T6(T0.backgroundCube.uniforms),vertexShader:T0.backgroundCube.vertexShader,fragmentShader:T0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(v,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(q);if(W6.copy(C.backgroundRotation),W6.x*=-1,W6.y*=-1,W6.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1)W6.y*=-1,W6.z*=-1;if(q.material.uniforms.envMap.value=_,q.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,q.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(eQ.makeRotationFromEuler(W6)),q.material.toneMapped=oJ.getTransfer(_.colorSpace)!=="srgb",G!==_||V!==_.version||D!==J.toneMapping)q.material.needsUpdate=!0,G=_,V=_.version,D=J.toneMapping;q.layers.enableAll(),B.unshift(q,q.geometry,q.material,0,0,null)}else if(_&&_.isTexture){if(K===void 0)K=new B0(new f7(2,2),new p0({name:"BackgroundMaterial",uniforms:T6(T0.background.uniforms),vertexShader:T0.background.vertexShader,fragmentShader:T0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),K.geometry.deleteAttribute("normal"),Object.defineProperty(K.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(K);if(K.material.uniforms.t2D.value=_,K.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,K.material.toneMapped=oJ.getTransfer(_.colorSpace)!=="srgb",_.matrixAutoUpdate===!0)_.updateMatrix();if(K.material.uniforms.uvTransform.value.copy(_.matrix),G!==_||V!==_.version||D!==J.toneMapping)K.material.needsUpdate=!0,G=_,V=_.version,D=J.toneMapping;K.layers.enableAll(),B.unshift(K,K.geometry,K.material,0,0,null)}}function E(B,C){B.getRGB(C7,t9(J)),Q.buffers.color.setClear(C7.r,C7.g,C7.b,C,X)}return{getClearColor:function(){return H},setClearColor:function(B,C=1){H.set(B),U=C,E(H,U)},getClearAlpha:function(){return U},setClearAlpha:function(B){U=B,E(H,U)},render:R,addToRenderList:F}}function $W(J,$){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),Q={},W=V(null),Y=W,X=!1;function H(z,p,m,f,l){let s=!1,o=G(f,m,p);if(Y!==o)Y=o,K(Y.object);if(s=D(z,f,m,l),s)N(z,f,m,l);if(l!==null)$.update(l,J.ELEMENT_ARRAY_BUFFER);if(s||X){if(X=!1,_(z,p,m,f),l!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,$.get(l).buffer)}}function U(){return J.createVertexArray()}function K(z){return J.bindVertexArray(z)}function q(z){return J.deleteVertexArray(z)}function G(z,p,m){let f=m.wireframe===!0,l=Q[z.id];if(l===void 0)l={},Q[z.id]=l;let s=l[p.id];if(s===void 0)s={},l[p.id]=s;let o=s[f];if(o===void 0)o=V(U()),s[f]=o;return o}function V(z){let p=[],m=[],f=[];for(let l=0;l<Z;l++)p[l]=0,m[l]=0,f[l]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:m,attributeDivisors:f,object:z,attributes:{},index:null}}function D(z,p,m,f){let l=Y.attributes,s=p.attributes,o=0,DJ=m.getAttributes();for(let b in DJ)if(DJ[b].location>=0){let $J=l[b],_J=s[b];if(_J===void 0){if(b==="instanceMatrix"&&z.instanceMatrix)_J=z.instanceMatrix;if(b==="instanceColor"&&z.instanceColor)_J=z.instanceColor}if($J===void 0)return!0;if($J.attribute!==_J)return!0;if(_J&&$J.data!==_J.data)return!0;o++}if(Y.attributesNum!==o)return!0;if(Y.index!==f)return!0;return!1}function N(z,p,m,f){let l={},s=p.attributes,o=0,DJ=m.getAttributes();for(let b in DJ)if(DJ[b].location>=0){let $J=s[b];if($J===void 0){if(b==="instanceMatrix"&&z.instanceMatrix)$J=z.instanceMatrix;if(b==="instanceColor"&&z.instanceColor)$J=z.instanceColor}let _J={};if(_J.attribute=$J,$J&&$J.data)_J.data=$J.data;l[b]=_J,o++}Y.attributes=l,Y.attributesNum=o,Y.index=f}function R(){let z=Y.newAttributes;for(let p=0,m=z.length;p<m;p++)z[p]=0}function F(z){E(z,0)}function E(z,p){let{newAttributes:m,enabledAttributes:f,attributeDivisors:l}=Y;if(m[z]=1,f[z]===0)J.enableVertexAttribArray(z),f[z]=1;if(l[z]!==p)J.vertexAttribDivisor(z,p),l[z]=p}function B(){let{newAttributes:z,enabledAttributes:p}=Y;for(let m=0,f=p.length;m<f;m++)if(p[m]!==z[m])J.disableVertexAttribArray(m),p[m]=0}function C(z,p,m,f,l,s,o){if(o===!0)J.vertexAttribIPointer(z,p,m,l,s);else J.vertexAttribPointer(z,p,m,f,l,s)}function _(z,p,m,f){R();let l=f.attributes,s=m.getAttributes(),o=p.defaultAttributeValues;for(let DJ in s){let b=s[DJ];if(b.location>=0){let ZJ=l[DJ];if(ZJ===void 0){if(DJ==="instanceMatrix"&&z.instanceMatrix)ZJ=z.instanceMatrix;if(DJ==="instanceColor"&&z.instanceColor)ZJ=z.instanceColor}if(ZJ!==void 0){let{normalized:$J,itemSize:_J}=ZJ,hJ=$.get(ZJ);if(hJ===void 0)continue;let{buffer:c,type:y,bytesPerElement:d}=hJ,t=y===J.INT||y===J.UNSIGNED_INT||ZJ.gpuType===1013;if(ZJ.isInterleavedBufferAttribute){let JJ=ZJ.data,VJ=JJ.stride,A=ZJ.offset;if(JJ.isInstancedInterleavedBuffer){for(let NJ=0;NJ<b.locationSize;NJ++)E(b.location+NJ,JJ.meshPerAttribute);if(z.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=JJ.meshPerAttribute*JJ.count}else for(let NJ=0;NJ<b.locationSize;NJ++)F(b.location+NJ);J.bindBuffer(J.ARRAY_BUFFER,c);for(let NJ=0;NJ<b.locationSize;NJ++)C(b.location+NJ,_J/b.locationSize,y,$J,VJ*d,(A+_J/b.locationSize*NJ)*d,t)}else{if(ZJ.isInstancedBufferAttribute){for(let JJ=0;JJ<b.locationSize;JJ++)E(b.location+JJ,ZJ.meshPerAttribute);if(z.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=ZJ.meshPerAttribute*ZJ.count}else for(let JJ=0;JJ<b.locationSize;JJ++)F(b.location+JJ);J.bindBuffer(J.ARRAY_BUFFER,c);for(let JJ=0;JJ<b.locationSize;JJ++)C(b.location+JJ,_J/b.locationSize,y,$J,_J*d,_J/b.locationSize*JJ*d,t)}}else if(o!==void 0){let $J=o[DJ];if($J!==void 0)switch($J.length){case 2:J.vertexAttrib2fv(b.location,$J);break;case 3:J.vertexAttrib3fv(b.location,$J);break;case 4:J.vertexAttrib4fv(b.location,$J);break;default:J.vertexAttrib1fv(b.location,$J)}}}}B()}function v(){a();for(let z in Q){let p=Q[z];for(let m in p){let f=p[m];for(let l in f)q(f[l].object),delete f[l];delete p[m]}delete Q[z]}}function I(z){if(Q[z.id]===void 0)return;let p=Q[z.id];for(let m in p){let f=p[m];for(let l in f)q(f[l].object),delete f[l];delete p[m]}delete Q[z.id]}function P(z){for(let p in Q){let m=Q[p];if(m[z.id]===void 0)continue;let f=m[z.id];for(let l in f)q(f[l].object),delete f[l];delete m[z.id]}}function a(){if(L(),X=!0,Y===W)return;Y=W,K(Y.object)}function L(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:H,reset:a,resetDefaultState:L,dispose:v,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:F,disableUnusedAttributes:B}}function ZW(J,$,Z){let Q;function W(K){Q=K}function Y(K,q){J.drawArrays(Q,K,q),Z.update(q,Q,1)}function X(K,q,G){if(G===0)return;J.drawArraysInstanced(Q,K,q,G),Z.update(q,Q,G)}function H(K,q,G){if(G===0)return;let V=$.get("WEBGL_multi_draw");if(V===null)for(let D=0;D<G;D++)this.render(K[D],q[D]);else{V.multiDrawArraysWEBGL(Q,K,0,q,0,G);let D=0;for(let N=0;N<G;N++)D+=q[N];Z.update(D,Q,1)}}function U(K,q,G,V){if(G===0)return;let D=$.get("WEBGL_multi_draw");if(D===null)for(let N=0;N<K.length;N++)X(K[N],q[N],V[N]);else{D.multiDrawArraysInstancedWEBGL(Q,K,0,q,0,V,0,G);let N=0;for(let R=0;R<G;R++)N+=q[R];for(let R=0;R<V.length;R++)Z.update(N,Q,V[R])}}this.setMode=W,this.render=Y,this.renderInstances=X,this.renderMultiDraw=H,this.renderMultiDrawInstances=U}function QW(J,$,Z,Q){let W;function Y(){if(W!==void 0)return W;if($.has("EXT_texture_filter_anisotropic")===!0){let I=$.get("EXT_texture_filter_anisotropic");W=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function X(I){if(I!==1023&&Q.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(I){let P=I===1016&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(I!==1009&&Q.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==1015&&!P)return!1;return!0}function U(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let K=Z.precision!==void 0?Z.precision:"highp",q=U(K);if(q!==K)console.warn("THREE.WebGLRenderer:",K,"not supported, using",q,"instead."),K=q;let G=Z.logarithmicDepthBuffer===!0,V=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=J.getParameter(J.MAX_TEXTURE_SIZE),R=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),E=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=D>0,v=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:U,textureFormatReadable:X,textureTypeReadable:H,precision:K,logarithmicDepthBuffer:G,maxTextures:V,maxVertexTextures:D,maxTextureSize:N,maxCubemapSize:R,maxAttributes:F,maxVertexUniforms:E,maxVaryings:B,maxFragmentUniforms:C,vertexTextures:_,maxSamples:v}}function WW(J){let $=this,Z=null,Q=0,W=!1,Y=!1,X=new i0,H=new jJ,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(G,V){let D=G.length!==0||V||Q!==0||W;return W=V,Q=G.length,D},this.beginShadows=function(){Y=!0,q(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(G,V){Z=q(G,V,0)},this.setState=function(G,V,D){let{clippingPlanes:N,clipIntersection:R,clipShadows:F}=G,E=J.get(G);if(!W||N===null||N.length===0||Y&&!F)if(Y)q(null);else K();else{let B=Y?0:Q,C=B*4,_=E.clippingState||null;U.value=_,_=q(N,V,C,D);for(let v=0;v!==C;++v)_[v]=Z[v];E.clippingState=_,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function K(){if(U.value!==Z)U.value=Z,U.needsUpdate=Q>0;$.numPlanes=Q,$.numIntersection=0}function q(G,V,D,N){let R=G!==null?G.length:0,F=null;if(R!==0){if(F=U.value,N!==!0||F===null){let E=D+R*4,B=V.matrixWorldInverse;if(H.getNormalMatrix(B),F===null||F.length<E)F=new Float32Array(E);for(let C=0,_=D;C!==R;++C,_+=4)X.copy(G[C]).applyMatrix4(B,H),X.normal.toArray(F,_),F[_+3]=X.constant}U.value=F,U.needsUpdate=!0}return $.numPlanes=R,$.numIntersection=0,F}}function YW(J){let $=new WeakMap;function Z(X,H){if(H===303)X.mapping=301;else if(H===304)X.mapping=302;return X}function Q(X){if(X&&X.isTexture){let H=X.mapping;if(H===303||H===304)if($.has(X)){let U=$.get(X).texture;return Z(U,X.mapping)}else{let U=X.image;if(U&&U.height>0){let K=new J$(U.height);return K.fromEquirectangularTexture(J,X),$.set(X,K),X.addEventListener("dispose",W),Z(K.texture,X.mapping)}else return null}}return X}function W(X){let H=X.target;H.removeEventListener("dispose",W);let U=$.get(H);if(U!==void 0)$.delete(H),U.dispose()}function Y(){$=new WeakMap}return{get:Q,dispose:Y}}class t6 extends P8{constructor(J=-1,$=1,Z=1,Q=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=$,this.top=Z,this.bottom=Q,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,$){return super.copy(J,$),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,$,Z,Q,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=$,this.view.offsetX=Z,this.view.offsetY=Q,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,Q=(this.top+this.bottom)/2,W=Z-J,Y=Z+J,X=Q+$,H=Q-$;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,K=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=U*this.view.offsetX,Y=W+U*this.view.width,X-=K*this.view.offsetY,H=X-K*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,X,H,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let $=super.toJSON(J);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}var P6=4,F9=[0.125,0.215,0.35,0.446,0.526,0.582],H6=20,K8=new t6,D9=new AJ,U8=null,q8=0,G8=0,V8=!1,X6=(1+Math.sqrt(5))/2,_6=1/X6,O9=[new T(-X6,_6,0),new T(X6,_6,0),new T(-_6,0,X6),new T(_6,0,X6),new T(0,X6,-_6),new T(0,X6,_6),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class z8{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,$=0,Z=0.1,Q=100){U8=this._renderer.getRenderTarget(),q8=this._renderer.getActiveCubeFace(),G8=this._renderer.getActiveMipmapLevel(),V8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Z,Q,W),$>0)this._blur(W,0,0,$);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,$=null){return this._fromTexture(J,$)}fromCubemap(J,$=null){return this._fromTexture(J,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=M9(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=R9(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(U8,q8,G8),this._renderer.xr.enabled=V8,J.scissorTest=!1,k7(J,0,0,J.width,J.height)}_fromTexture(J,$){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);U8=this._renderer.getRenderTarget(),q8=this._renderer.getActiveCubeFace(),G8=this._renderer.getActiveMipmapLevel(),V8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=$||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),$=4*this._cubeSize,Z={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Q=N9(J,$,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==$){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=N9(J,$,Z);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=XW(W)),this._blurMaterial=HW(W,J,$)}return Q}_compileMaterial(J){let $=new B0(this._lodPlanes[0],J);this._renderer.compile($,K8)}_sceneToCubeUV(J,$,Z,Q){let X=new k0(90,1,$,Z),H=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],K=this._renderer,q=K.autoClear,G=K.toneMapping;K.getClearColor(D9),K.toneMapping=0,K.autoClear=!1;let V=new i6({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),D=new B0(new r6,V),N=!1,R=J.background;if(R){if(R.isColor)V.color.copy(R),J.background=null,N=!0}else V.color.copy(D9),N=!0;for(let F=0;F<6;F++){let E=F%3;if(E===0)X.up.set(0,H[F],0),X.lookAt(U[F],0,0);else if(E===1)X.up.set(0,0,H[F]),X.lookAt(0,U[F],0);else X.up.set(0,H[F],0),X.lookAt(0,0,U[F]);let B=this._cubeSize;if(k7(Q,E*B,F>2?B:0,B,B),K.setRenderTarget(Q),N)K.render(D,X);K.render(J,X)}D.geometry.dispose(),D.material.dispose(),K.toneMapping=G,K.autoClear=q,J.background=R}_textureToCubeUV(J,$){let Z=this._renderer,Q=J.mapping===301||J.mapping===302;if(Q){if(this._cubemapMaterial===null)this._cubemapMaterial=M9();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=R9();let W=Q?this._cubemapMaterial:this._equirectMaterial,Y=new B0(this._lodPlanes[0],W),X=W.uniforms;X.envMap.value=J;let H=this._cubeSize;k7($,0,0,3*H,2*H),Z.setRenderTarget($),Z.render(Y,K8)}_applyPMREM(J){let $=this._renderer,Z=$.autoClear;$.autoClear=!1;let Q=this._lodPlanes.length;for(let W=1;W<Q;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),X=O9[(Q-W-1)%O9.length];this._blur(J,W-1,W,Y,X)}$.autoClear=Z}_blur(J,$,Z,Q,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,$,Z,Q,"latitudinal",W),this._halfBlur(Y,J,Z,Z,Q,"longitudinal",W)}_halfBlur(J,$,Z,Q,W,Y,X){let H=this._renderer,U=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let K=3,q=new B0(this._lodPlanes[Q],U),G=U.uniforms,V=this._sizeLods[Z]-1,D=isFinite(W)?Math.PI/(2*V):2*Math.PI/(2*H6-1),N=W/D,R=isFinite(W)?1+Math.floor(K*N):H6;if(R>H6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${H6}`);let F=[],E=0;for(let I=0;I<H6;++I){let P=I/N,a=Math.exp(-P*P/2);if(F.push(a),I===0)E+=a;else if(I<R)E+=2*a}for(let I=0;I<F.length;I++)F[I]=F[I]/E;if(G.envMap.value=J.texture,G.samples.value=R,G.weights.value=F,G.latitudinal.value=Y==="latitudinal",X)G.poleAxis.value=X;let{_lodMax:B}=this;G.dTheta.value=D,G.mipInt.value=B-Z;let C=this._sizeLods[Q],_=3*C*(Q>B-P6?Q-B+P6:0),v=4*(this._cubeSize-C);k7($,_,v,3*C,2*C),H.setRenderTarget($),H.render(q,K8)}}function XW(J){let $=[],Z=[],Q=[],W=J,Y=J-P6+1+F9.length;for(let X=0;X<Y;X++){let H=Math.pow(2,W);Z.push(H);let U=1/H;if(X>J-P6)U=F9[X-J+P6-1];else if(X===0)U=0;Q.push(U);let K=1/(H-2),q=-K,G=1+K,V=[q,q,G,q,G,G,q,q,G,G,q,G],D=6,N=6,R=3,F=2,E=1,B=new Float32Array(R*N*D),C=new Float32Array(F*N*D),_=new Float32Array(E*N*D);for(let I=0;I<D;I++){let P=I%3*2/3-1,a=I>2?0:-1,L=[P,a,0,P+0.6666666666666666,a,0,P+0.6666666666666666,a+1,0,P,a,0,P+0.6666666666666666,a+1,0,P,a+1,0];B.set(L,R*N*I),C.set(V,F*N*I);let z=[I,I,I,I,I,I];_.set(z,E*N*I)}let v=new N0;if(v.setAttribute("position",new L0(B,R)),v.setAttribute("uv",new L0(C,F)),v.setAttribute("faceIndex",new L0(_,E)),$.push(v),W>P6)W--}return{lodPlanes:$,sizeLods:Z,sigmas:Q}}function N9(J,$,Z){let Q=new r0(J,$,Z);return Q.texture.mapping=306,Q.texture.name="PMREM.cubeUv",Q.scissorTest=!0,Q}function k7(J,$,Z,Q,W){J.viewport.set($,Z,Q,W),J.scissor.set($,Z,Q,W)}function HW(J,$,Z){let Q=new Float32Array(H6),W=new T(0,1,0);return new p0({name:"SphericalGaussianBlur",defines:{n:H6,CUBEUV_TEXEL_WIDTH:1/$,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Q},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:T8(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function R9(){return new p0({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:T8(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function M9(){return new p0({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:T8(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function T8(){return`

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
	`}function KW(J){let $=new WeakMap,Z=null;function Q(H){if(H&&H.isTexture){let U=H.mapping,K=U===303||U===304,q=U===301||U===302;if(K||q){let G=$.get(H),V=G!==void 0?G.texture.pmremVersion:0;if(H.isRenderTargetTexture&&H.pmremVersion!==V){if(Z===null)Z=new z8(J);return G=K?Z.fromEquirectangular(H,G):Z.fromCubemap(H,G),G.texture.pmremVersion=H.pmremVersion,$.set(H,G),G.texture}else if(G!==void 0)return G.texture;else{let D=H.image;if(K&&D&&D.height>0||q&&D&&W(D)){if(Z===null)Z=new z8(J);return G=K?Z.fromEquirectangular(H):Z.fromCubemap(H),G.texture.pmremVersion=H.pmremVersion,$.set(H,G),H.addEventListener("dispose",Y),G.texture}else return null}}}return H}function W(H){let U=0,K=6;for(let q=0;q<K;q++)if(H[q]!==void 0)U++;return U===K}function Y(H){let U=H.target;U.removeEventListener("dispose",Y);let K=$.get(U);if(K!==void 0)$.delete(U),K.dispose()}function X(){if($=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:Q,dispose:X}}function UW(J){let $={};function Z(Q){if($[Q]!==void 0)return $[Q];let W;switch(Q){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension(Q)}return $[Q]=W,W}return{has:function(Q){return Z(Q)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(Q){let W=Z(Q);if(W===null)console.warn("THREE.WebGLRenderer: "+Q+" extension not supported.");return W}}}function qW(J,$,Z,Q){let W={},Y=new WeakMap;function X(G){let V=G.target;if(V.index!==null)$.remove(V.index);for(let N in V.attributes)$.remove(V.attributes[N]);for(let N in V.morphAttributes){let R=V.morphAttributes[N];for(let F=0,E=R.length;F<E;F++)$.remove(R[F])}V.removeEventListener("dispose",X),delete W[V.id];let D=Y.get(V);if(D)$.remove(D),Y.delete(V);if(Q.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Z.memory.geometries--}function H(G,V){if(W[V.id]===!0)return V;return V.addEventListener("dispose",X),W[V.id]=!0,Z.memory.geometries++,V}function U(G){let V=G.attributes;for(let N in V)$.update(V[N],J.ARRAY_BUFFER);let D=G.morphAttributes;for(let N in D){let R=D[N];for(let F=0,E=R.length;F<E;F++)$.update(R[F],J.ARRAY_BUFFER)}}function K(G){let V=[],D=G.index,N=G.attributes.position,R=0;if(D!==null){let B=D.array;R=D.version;for(let C=0,_=B.length;C<_;C+=3){let v=B[C+0],I=B[C+1],P=B[C+2];V.push(v,I,I,P,P,v)}}else if(N!==void 0){let B=N.array;R=N.version;for(let C=0,_=B.length/3-1;C<_;C+=3){let v=C+0,I=C+1,P=C+2;V.push(v,I,I,P,P,v)}}else return;let F=new((s9(V))?w8:a6)(V,1);F.version=R;let E=Y.get(G);if(E)$.remove(E);Y.set(G,F)}function q(G){let V=Y.get(G);if(V){let D=G.index;if(D!==null){if(V.version<D.version)K(G)}}else K(G);return Y.get(G)}return{get:H,update:U,getWireframeAttribute:q}}function GW(J,$,Z){let Q;function W(V){Q=V}let Y,X;function H(V){Y=V.type,X=V.bytesPerElement}function U(V,D){J.drawElements(Q,D,Y,V*X),Z.update(D,Q,1)}function K(V,D,N){if(N===0)return;J.drawElementsInstanced(Q,D,Y,V*X,N),Z.update(D,Q,N)}function q(V,D,N){if(N===0)return;let R=$.get("WEBGL_multi_draw");if(R===null)for(let F=0;F<N;F++)this.render(V[F]/X,D[F]);else{R.multiDrawElementsWEBGL(Q,D,0,Y,V,0,N);let F=0;for(let E=0;E<N;E++)F+=D[E];Z.update(F,Q,1)}}function G(V,D,N,R){if(N===0)return;let F=$.get("WEBGL_multi_draw");if(F===null)for(let E=0;E<V.length;E++)K(V[E]/X,D[E],R[E]);else{F.multiDrawElementsInstancedWEBGL(Q,D,0,Y,V,0,R,0,N);let E=0;for(let B=0;B<N;B++)E+=D[B];for(let B=0;B<R.length;B++)Z.update(E,Q,R[B])}}this.setMode=W,this.setIndex=H,this.render=U,this.renderInstances=K,this.renderMultiDraw=q,this.renderMultiDrawInstances=G}function VW(J){let $={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function Q(Y,X,H){switch(Z.calls++,X){case J.TRIANGLES:Z.triangles+=H*(Y/3);break;case J.LINES:Z.lines+=H*(Y/2);break;case J.LINE_STRIP:Z.lines+=H*(Y-1);break;case J.LINE_LOOP:Z.lines+=H*Y;break;case J.POINTS:Z.points+=H*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",X);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:$,render:Z,programs:null,autoReset:!0,reset:W,update:Q}}function EW(J,$,Z){let Q=new WeakMap,W=new eJ;function Y(X,H,U){let K=X.morphTargetInfluences,q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=q!==void 0?q.length:0,V=Q.get(H);if(V===void 0||V.count!==G){let L=function(){P.dispose(),Q.delete(H),H.removeEventListener("dispose",L)};if(V!==void 0)V.texture.dispose();let D=H.morphAttributes.position!==void 0,N=H.morphAttributes.normal!==void 0,R=H.morphAttributes.color!==void 0,F=H.morphAttributes.position||[],E=H.morphAttributes.normal||[],B=H.morphAttributes.color||[],C=0;if(D===!0)C=1;if(N===!0)C=2;if(R===!0)C=3;let _=H.attributes.position.count*C,v=1;if(_>$.maxTextureSize)v=Math.ceil(_/$.maxTextureSize),_=$.maxTextureSize;let I=new Float32Array(_*v*4*G),P=new C8(I,_,v,G);P.type=1015,P.needsUpdate=!0;let a=C*4;for(let z=0;z<G;z++){let p=F[z],m=E[z],f=B[z],l=_*v*4*z;for(let s=0;s<p.count;s++){let o=s*a;if(D===!0)W.fromBufferAttribute(p,s),I[l+o+0]=W.x,I[l+o+1]=W.y,I[l+o+2]=W.z,I[l+o+3]=0;if(N===!0)W.fromBufferAttribute(m,s),I[l+o+4]=W.x,I[l+o+5]=W.y,I[l+o+6]=W.z,I[l+o+7]=0;if(R===!0)W.fromBufferAttribute(f,s),I[l+o+8]=W.x,I[l+o+9]=W.y,I[l+o+10]=W.z,I[l+o+11]=f.itemSize===4?W.w:1}}V={count:G,texture:P,size:new xJ(_,v)},Q.set(H,V),H.addEventListener("dispose",L)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",X.morphTexture,Z);else{let D=0;for(let R=0;R<K.length;R++)D+=K[R];let N=H.morphTargetsRelative?1:1-D;U.getUniforms().setValue(J,"morphTargetBaseInfluence",N),U.getUniforms().setValue(J,"morphTargetInfluences",K)}U.getUniforms().setValue(J,"morphTargetsTexture",V.texture,Z),U.getUniforms().setValue(J,"morphTargetsTextureSize",V.size)}return{update:Y}}function FW(J,$,Z,Q){let W=new WeakMap;function Y(U){let K=Q.render.frame,q=U.geometry,G=$.get(U,q);if(W.get(G)!==K)$.update(G),W.set(G,K);if(U.isInstancedMesh){if(U.hasEventListener("dispose",H)===!1)U.addEventListener("dispose",H);if(W.get(U)!==K){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);W.set(U,K)}}if(U.isSkinnedMesh){let V=U.skeleton;if(W.get(V)!==K)V.update(),W.set(V,K)}return G}function X(){W=new WeakMap}function H(U){let K=U.target;if(K.removeEventListener("dispose",H),Z.remove(K.instanceMatrix),K.instanceColor!==null)Z.remove(K.instanceColor)}return{update:Y,dispose:X}}class S8 extends O0{constructor(J,$,Z,Q,W,Y,X,H,U,K){if(K=K!==void 0?K:1026,K!==1026&&K!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Z===void 0&&K===1026)Z=1014;if(Z===void 0&&K===1027)Z=1020;super(null,Q,W,Y,X,H,K,Z,U);this.isDepthTexture=!0,this.image={width:J,height:$},this.magFilter=X!==void 0?X:1003,this.minFilter=H!==void 0?H:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let $=super.toJSON(J);if(this.compareFunction!==null)$.compareFunction=this.compareFunction;return $}}var Z$=new O0,Q$=new S8(1,1);Q$.compareFunction=515;var W$=new C8,Y$=new a9,X$=new A8,z9=[],B9=[],L9=new Float32Array(16),I9=new Float32Array(9),C9=new Float32Array(4);function y6(J,$,Z){let Q=J[0];if(Q<=0||Q>0)return J;let W=$*Z,Y=z9[W];if(Y===void 0)Y=new Float32Array(W),z9[W]=Y;if($!==0){Q.toArray(Y,0);for(let X=1,H=0;X!==$;++X)H+=Z,J[X].toArray(Y,H)}return Y}function Q0(J,$){if(J.length!==$.length)return!1;for(let Z=0,Q=J.length;Z<Q;Z++)if(J[Z]!==$[Z])return!1;return!0}function W0(J,$){for(let Z=0,Q=$.length;Z<Q;Z++)J[Z]=$[Z]}function y7(J,$){let Z=B9[$];if(Z===void 0)Z=new Int32Array($),B9[$]=Z;for(let Q=0;Q!==$;++Q)Z[Q]=J.allocateTextureUnit();return Z}function DW(J,$){let Z=this.cache;if(Z[0]===$)return;J.uniform1f(this.addr,$),Z[0]=$}function OW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)J.uniform2f(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(Q0(Z,$))return;J.uniform2fv(this.addr,$),W0(Z,$)}}function NW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)J.uniform3f(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else if($.r!==void 0){if(Z[0]!==$.r||Z[1]!==$.g||Z[2]!==$.b)J.uniform3f(this.addr,$.r,$.g,$.b),Z[0]=$.r,Z[1]=$.g,Z[2]=$.b}else{if(Q0(Z,$))return;J.uniform3fv(this.addr,$),W0(Z,$)}}function RW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)J.uniform4f(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(Q0(Z,$))return;J.uniform4fv(this.addr,$),W0(Z,$)}}function MW(J,$){let Z=this.cache,Q=$.elements;if(Q===void 0){if(Q0(Z,$))return;J.uniformMatrix2fv(this.addr,!1,$),W0(Z,$)}else{if(Q0(Z,Q))return;C9.set(Q),J.uniformMatrix2fv(this.addr,!1,C9),W0(Z,Q)}}function zW(J,$){let Z=this.cache,Q=$.elements;if(Q===void 0){if(Q0(Z,$))return;J.uniformMatrix3fv(this.addr,!1,$),W0(Z,$)}else{if(Q0(Z,Q))return;I9.set(Q),J.uniformMatrix3fv(this.addr,!1,I9),W0(Z,Q)}}function BW(J,$){let Z=this.cache,Q=$.elements;if(Q===void 0){if(Q0(Z,$))return;J.uniformMatrix4fv(this.addr,!1,$),W0(Z,$)}else{if(Q0(Z,Q))return;L9.set(Q),J.uniformMatrix4fv(this.addr,!1,L9),W0(Z,Q)}}function LW(J,$){let Z=this.cache;if(Z[0]===$)return;J.uniform1i(this.addr,$),Z[0]=$}function IW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)J.uniform2i(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(Q0(Z,$))return;J.uniform2iv(this.addr,$),W0(Z,$)}}function CW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)J.uniform3i(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else{if(Q0(Z,$))return;J.uniform3iv(this.addr,$),W0(Z,$)}}function kW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)J.uniform4i(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(Q0(Z,$))return;J.uniform4iv(this.addr,$),W0(Z,$)}}function _W(J,$){let Z=this.cache;if(Z[0]===$)return;J.uniform1ui(this.addr,$),Z[0]=$}function wW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)J.uniform2ui(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(Q0(Z,$))return;J.uniform2uiv(this.addr,$),W0(Z,$)}}function PW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)J.uniform3ui(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else{if(Q0(Z,$))return;J.uniform3uiv(this.addr,$),W0(Z,$)}}function AW(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)J.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(Q0(Z,$))return;J.uniform4uiv(this.addr,$),W0(Z,$)}}function TW(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;let Y=this.type===J.SAMPLER_2D_SHADOW?Q$:Z$;Z.setTexture2D($||Y,W)}function SW(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;Z.setTexture3D($||Y$,W)}function fW(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;Z.setTextureCube($||X$,W)}function yW(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;Z.setTexture2DArray($||W$,W)}function vW(J){switch(J){case 5126:return DW;case 35664:return OW;case 35665:return NW;case 35666:return RW;case 35674:return MW;case 35675:return zW;case 35676:return BW;case 5124:case 35670:return LW;case 35667:case 35671:return IW;case 35668:case 35672:return CW;case 35669:case 35673:return kW;case 5125:return _W;case 36294:return wW;case 36295:return PW;case 36296:return AW;case 35678:case 36198:case 36298:case 36306:case 35682:return TW;case 35679:case 36299:case 36307:return SW;case 35680:case 36300:case 36308:case 36293:return fW;case 36289:case 36303:case 36311:case 36292:return yW}}function jW(J,$){J.uniform1fv(this.addr,$)}function xW(J,$){let Z=y6($,this.size,2);J.uniform2fv(this.addr,Z)}function hW(J,$){let Z=y6($,this.size,3);J.uniform3fv(this.addr,Z)}function bW(J,$){let Z=y6($,this.size,4);J.uniform4fv(this.addr,Z)}function gW(J,$){let Z=y6($,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function pW(J,$){let Z=y6($,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function mW(J,$){let Z=y6($,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function lW(J,$){J.uniform1iv(this.addr,$)}function dW(J,$){J.uniform2iv(this.addr,$)}function uW(J,$){J.uniform3iv(this.addr,$)}function cW(J,$){J.uniform4iv(this.addr,$)}function nW(J,$){J.uniform1uiv(this.addr,$)}function sW(J,$){J.uniform2uiv(this.addr,$)}function oW(J,$){J.uniform3uiv(this.addr,$)}function iW(J,$){J.uniform4uiv(this.addr,$)}function aW(J,$,Z){let Q=this.cache,W=$.length,Y=y7(Z,W);if(!Q0(Q,Y))J.uniform1iv(this.addr,Y),W0(Q,Y);for(let X=0;X!==W;++X)Z.setTexture2D($[X]||Z$,Y[X])}function rW(J,$,Z){let Q=this.cache,W=$.length,Y=y7(Z,W);if(!Q0(Q,Y))J.uniform1iv(this.addr,Y),W0(Q,Y);for(let X=0;X!==W;++X)Z.setTexture3D($[X]||Y$,Y[X])}function tW(J,$,Z){let Q=this.cache,W=$.length,Y=y7(Z,W);if(!Q0(Q,Y))J.uniform1iv(this.addr,Y),W0(Q,Y);for(let X=0;X!==W;++X)Z.setTextureCube($[X]||X$,Y[X])}function eW(J,$,Z){let Q=this.cache,W=$.length,Y=y7(Z,W);if(!Q0(Q,Y))J.uniform1iv(this.addr,Y),W0(Q,Y);for(let X=0;X!==W;++X)Z.setTexture2DArray($[X]||W$,Y[X])}function JY(J){switch(J){case 5126:return jW;case 35664:return xW;case 35665:return hW;case 35666:return bW;case 35674:return gW;case 35675:return pW;case 35676:return mW;case 5124:case 35670:return lW;case 35667:case 35671:return dW;case 35668:case 35672:return uW;case 35669:case 35673:return cW;case 5125:return nW;case 36294:return sW;case 36295:return oW;case 36296:return iW;case 35678:case 36198:case 36298:case 36306:case 35682:return aW;case 35679:case 36299:case 36307:return rW;case 35680:case 36300:case 36308:case 36293:return tW;case 36289:case 36303:case 36311:case 36292:return eW}}class H${constructor(J,$,Z){this.id=J,this.addr=Z,this.cache=[],this.type=$.type,this.setValue=vW($.type)}}class K${constructor(J,$,Z){this.id=J,this.addr=Z,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=JY($.type)}}class U${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,$,Z){let Q=this.seq;for(let W=0,Y=Q.length;W!==Y;++W){let X=Q[W];X.setValue(J,$[X.id],Z)}}}var E8=/(\w+)(\])?(\[|\.)?/g;function k9(J,$){J.seq.push($),J.map[$.id]=$}function $Y(J,$,Z){let Q=J.name,W=Q.length;E8.lastIndex=0;while(!0){let Y=E8.exec(Q),X=E8.lastIndex,H=Y[1],U=Y[2]==="]",K=Y[3];if(U)H=H|0;if(K===void 0||K==="["&&X+2===W){k9(Z,K===void 0?new H$(H,J,$):new K$(H,J,$));break}else{let G=Z.map[H];if(G===void 0)G=new U$(H),k9(Z,G);Z=G}}}class n6{constructor(J,$){this.seq=[],this.map={};let Z=J.getProgramParameter($,J.ACTIVE_UNIFORMS);for(let Q=0;Q<Z;++Q){let W=J.getActiveUniform($,Q),Y=J.getUniformLocation($,W.name);$Y(W,Y,this)}}setValue(J,$,Z,Q){let W=this.map[$];if(W!==void 0)W.setValue(J,Z,Q)}setOptional(J,$,Z){let Q=$[Z];if(Q!==void 0)this.setValue(J,Z,Q)}static upload(J,$,Z,Q){for(let W=0,Y=$.length;W!==Y;++W){let X=$[W],H=Z[X.id];if(H.needsUpdate!==!1)X.setValue(J,H.value,Q)}}static seqWithValue(J,$){let Z=[];for(let Q=0,W=J.length;Q!==W;++Q){let Y=J[Q];if(Y.id in $)Z.push(Y)}return Z}}function _9(J,$,Z){let Q=J.createShader($);return J.shaderSource(Q,Z),J.compileShader(Q),Q}var ZY=37297,QY=0;function WY(J,$){let Z=J.split(`
`),Q=[],W=Math.max($-6,0),Y=Math.min($+6,Z.length);for(let X=W;X<Y;X++){let H=X+1;Q.push(`${H===$?">":" "} ${H}: ${Z[X]}`)}return Q.join(`
`)}function YY(J){let $=oJ.getPrimaries(oJ.workingColorSpace),Z=oJ.getPrimaries(J),Q;if($===Z)Q="";else if($==="p3"&&Z==="rec709")Q="LinearDisplayP3ToLinearSRGB";else if($==="rec709"&&Z==="p3")Q="LinearSRGBToLinearDisplayP3";switch(J){case"srgb-linear":case"display-p3-linear":return[Q,"LinearTransferOETF"];case"srgb":case"display-p3":return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",J),[Q,"LinearTransferOETF"]}}function w9(J,$,Z){let Q=J.getShaderParameter($,J.COMPILE_STATUS),W=J.getShaderInfoLog($).trim();if(Q&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let X=parseInt(Y[1]);return Z.toUpperCase()+`

`+W+`

`+WY(J.getShaderSource($),X)}else return W}function XY(J,$){let Z=YY($);return`vec4 ${J}( vec4 value ) { return ${Z[0]}( ${Z[1]}( value ) ); }`}function HY(J,$){let Z;switch($){case 1:Z="Linear";break;case 2:Z="Reinhard";break;case 3:Z="OptimizedCineon";break;case 4:Z="ACESFilmic";break;case 6:Z="AgX";break;case 7:Z="Neutral";break;case 5:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",$),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}function KY(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(d6).join(`
`)}function UY(J){let $=[];for(let Z in J){let Q=J[Z];if(Q===!1)continue;$.push("#define "+Z+" "+Q)}return $.join(`
`)}function qY(J,$){let Z={},Q=J.getProgramParameter($,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Q;W++){let Y=J.getActiveAttrib($,W),X=Y.name,H=1;if(Y.type===J.FLOAT_MAT2)H=2;if(Y.type===J.FLOAT_MAT3)H=3;if(Y.type===J.FLOAT_MAT4)H=4;Z[X]={type:Y.type,location:J.getAttribLocation($,X),locationSize:H}}return Z}function d6(J){return J!==""}function P9(J,$){let Z=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows)}function A9(J,$){return J.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var GY=/^[ \t]*#include +<([\w\d./]+)>/gm;function B8(J){return J.replace(GY,EY)}var VY=new Map;function EY(J,$){let Z=vJ[$];if(Z===void 0){let Q=VY.get($);if(Q!==void 0)Z=vJ[Q],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',$,Q);else throw Error("Can not resolve #include <"+$+">")}return B8(Z)}var FY=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T9(J){return J.replace(FY,DY)}function DY(J,$,Z,Q){let W="";for(let Y=parseInt($);Y<parseInt(Z);Y++)W+=Q.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function S9(J){let $=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")$+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")$+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")$+=`
#define LOW_PRECISION`;return $}function OY(J){let $="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)$="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)$="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)$="SHADOWMAP_TYPE_VSM";return $}function NY(J){let $="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:$="ENVMAP_TYPE_CUBE";break;case 306:$="ENVMAP_TYPE_CUBE_UV";break}return $}function RY(J){let $="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:$="ENVMAP_MODE_REFRACTION";break}return $}function MY(J){let $="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:$="ENVMAP_BLENDING_MULTIPLY";break;case 1:$="ENVMAP_BLENDING_MIX";break;case 2:$="ENVMAP_BLENDING_ADD";break}return $}function zY(J){let $=J.envMapCubeUVHeight;if($===null)return null;let Z=Math.log2($)-2,Q=1/$;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:Q,maxMip:Z}}function BY(J,$,Z,Q){let W=J.getContext(),Y=Z.defines,X=Z.vertexShader,H=Z.fragmentShader,U=OY(Z),K=NY(Z),q=RY(Z),G=MY(Z),V=zY(Z),D=KY(Z),N=UY(Y),R=W.createProgram(),F,E,B=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(F=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,N].filter(d6).join(`
`),F.length>0)F+=`
`;if(E=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,N].filter(d6).join(`
`),E.length>0)E+=`
`}else F=[S9(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,N,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+q:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.useLegacyLights?"#define LEGACY_LIGHTS":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(d6).join(`
`),E=[S9(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,N,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+K:"",Z.envMap?"#define "+q:"",Z.envMap?"#define "+G:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.useLegacyLights?"#define LEGACY_LIGHTS":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==0?"#define TONE_MAPPING":"",Z.toneMapping!==0?vJ.tonemapping_pars_fragment:"",Z.toneMapping!==0?HY("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",vJ.colorspace_pars_fragment,XY("linearToOutputTexel",Z.outputColorSpace),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(d6).join(`
`);if(X=B8(X),X=P9(X,Z),X=A9(X,Z),H=B8(H),H=P9(H,Z),H=A9(H,Z),X=T9(X),H=T9(H),Z.isRawShaderMaterial!==!0)B=`#version 300 es
`,F=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,E=["#define varying in",Z.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let C=B+F+X,_=B+E+H,v=_9(W,W.VERTEX_SHADER,C),I=_9(W,W.FRAGMENT_SHADER,_);if(W.attachShader(R,v),W.attachShader(R,I),Z.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function P(p){if(J.debug.checkShaderErrors){let m=W.getProgramInfoLog(R).trim(),f=W.getShaderInfoLog(v).trim(),l=W.getShaderInfoLog(I).trim(),s=!0,o=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(s=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,v,I);else{let DJ=w9(W,v,"vertex"),b=w9(W,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+m+`
`+DJ+`
`+b)}else if(m!=="")console.warn("THREE.WebGLProgram: Program Info Log:",m);else if(f===""||l==="")o=!1;if(o)p.diagnostics={runnable:s,programLog:m,vertexShader:{log:f,prefix:F},fragmentShader:{log:l,prefix:E}}}W.deleteShader(v),W.deleteShader(I),a=new n6(W,R),L=qY(W,R)}let a;this.getUniforms=function(){if(a===void 0)P(this);return a};let L;this.getAttributes=function(){if(L===void 0)P(this);return L};let z=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=W.getProgramParameter(R,ZY);return z},this.destroy=function(){Q.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=QY++,this.cacheKey=$,this.usedTimes=1,this.program=R,this.vertexShader=v,this.fragmentShader=I,this}var LY=0;class q${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:$,fragmentShader:Z}=J,Q=this._getShaderStage($),W=this._getShaderStage(Z),Y=this._getShaderCacheForMaterial(J);if(Y.has(Q)===!1)Y.add(Q),Q.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let $=this.materialCache.get(J);for(let Z of $)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let $=this.materialCache,Z=$.get(J);if(Z===void 0)Z=new Set,$.set(J,Z);return Z}_getShaderStage(J){let $=this.shaderCache,Z=$.get(J);if(Z===void 0)Z=new G$(J),$.set(J,Z);return Z}}class G${constructor(J){this.id=LY++,this.code=J,this.usedTimes=0}}function IY(J,$,Z,Q,W,Y,X){let H=new _8,U=new q$,K=new Set,q=[],G=W.logarithmicDepthBuffer,V=W.vertexTextures,D=W.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(L){if(K.add(L),L===0)return"uv";return`uv${L}`}function F(L,z,p,m,f){let l=m.fog,s=f.geometry,o=L.isMeshStandardMaterial?m.environment:null,DJ=(L.isMeshStandardMaterial?Z:$).get(L.envMap||o),b=!!DJ&&DJ.mapping===306?DJ.image.height:null,ZJ=N[L.type];if(L.precision!==null){if(D=W.getMaxPrecision(L.precision),D!==L.precision)console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",D,"instead.")}let $J=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,_J=$J!==void 0?$J.length:0,hJ=0;if(s.morphAttributes.position!==void 0)hJ=1;if(s.morphAttributes.normal!==void 0)hJ=2;if(s.morphAttributes.color!==void 0)hJ=3;let c,y,d,t;if(ZJ){let nJ=T0[ZJ];c=nJ.vertexShader,y=nJ.fragmentShader}else c=L.vertexShader,y=L.fragmentShader,U.update(L),d=U.getVertexShaderID(L),t=U.getFragmentShaderID(L);let JJ=J.getRenderTarget(),VJ=f.isInstancedMesh===!0,A=f.isBatchedMesh===!0,NJ=!!L.map,QJ=!!L.matcap,kJ=!!DJ,UJ=!!L.aoMap,RJ=!!L.lightMap,YJ=!!L.bumpMap,FJ=!!L.normalMap,IJ=!!L.displacementMap,PJ=!!L.emissiveMap,k=!!L.metalnessMap,O=!!L.roughnessMap,j=L.anisotropy>0,u=L.clearcoat>0,e=L.dispersion>0,r=L.iridescence>0,BJ=L.sheen>0,WJ=L.transmission>0,qJ=j&&!!L.anisotropyMap,fJ=u&&!!L.clearcoatMap,GJ=u&&!!L.clearcoatNormalMap,CJ=u&&!!L.clearcoatRoughnessMap,mJ=r&&!!L.iridescenceMap,LJ=r&&!!L.iridescenceThicknessMap,OJ=BJ&&!!L.sheenColorMap,gJ=BJ&&!!L.sheenRoughnessMap,lJ=!!L.specularMap,pJ=!!L.specularColorMap,aJ=!!L.specularIntensityMap,w=WJ&&!!L.transmissionMap,i=WJ&&!!L.thicknessMap,n=!!L.gradientMap,KJ=!!L.alphaMap,EJ=L.alphaTest>0,dJ=!!L.alphaHash,iJ=!!L.extensions,J0=0;if(L.toneMapped){if(JJ===null||JJ.isXRRenderTarget===!0)J0=J.toneMapping}let K0={shaderID:ZJ,shaderType:L.type,shaderName:L.name,vertexShader:c,fragmentShader:y,defines:L.defines,customVertexShaderID:d,customFragmentShaderID:t,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:D,batching:A,instancing:VJ,instancingColor:VJ&&f.instanceColor!==null,instancingMorph:VJ&&f.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:JJ===null?J.outputColorSpace:JJ.isXRRenderTarget===!0?JJ.texture.colorSpace:"srgb-linear",alphaToCoverage:!!L.alphaToCoverage,map:NJ,matcap:QJ,envMap:kJ,envMapMode:kJ&&DJ.mapping,envMapCubeUVHeight:b,aoMap:UJ,lightMap:RJ,bumpMap:YJ,normalMap:FJ,displacementMap:V&&IJ,emissiveMap:PJ,normalMapObjectSpace:FJ&&L.normalMapType===1,normalMapTangentSpace:FJ&&L.normalMapType===0,metalnessMap:k,roughnessMap:O,anisotropy:j,anisotropyMap:qJ,clearcoat:u,clearcoatMap:fJ,clearcoatNormalMap:GJ,clearcoatRoughnessMap:CJ,dispersion:e,iridescence:r,iridescenceMap:mJ,iridescenceThicknessMap:LJ,sheen:BJ,sheenColorMap:OJ,sheenRoughnessMap:gJ,specularMap:lJ,specularColorMap:pJ,specularIntensityMap:aJ,transmission:WJ,transmissionMap:w,thicknessMap:i,gradientMap:n,opaque:L.transparent===!1&&L.blending===1&&L.alphaToCoverage===!1,alphaMap:KJ,alphaTest:EJ,alphaHash:dJ,combine:L.combine,mapUv:NJ&&R(L.map.channel),aoMapUv:UJ&&R(L.aoMap.channel),lightMapUv:RJ&&R(L.lightMap.channel),bumpMapUv:YJ&&R(L.bumpMap.channel),normalMapUv:FJ&&R(L.normalMap.channel),displacementMapUv:IJ&&R(L.displacementMap.channel),emissiveMapUv:PJ&&R(L.emissiveMap.channel),metalnessMapUv:k&&R(L.metalnessMap.channel),roughnessMapUv:O&&R(L.roughnessMap.channel),anisotropyMapUv:qJ&&R(L.anisotropyMap.channel),clearcoatMapUv:fJ&&R(L.clearcoatMap.channel),clearcoatNormalMapUv:GJ&&R(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:CJ&&R(L.clearcoatRoughnessMap.channel),iridescenceMapUv:mJ&&R(L.iridescenceMap.channel),iridescenceThicknessMapUv:LJ&&R(L.iridescenceThicknessMap.channel),sheenColorMapUv:OJ&&R(L.sheenColorMap.channel),sheenRoughnessMapUv:gJ&&R(L.sheenRoughnessMap.channel),specularMapUv:lJ&&R(L.specularMap.channel),specularColorMapUv:pJ&&R(L.specularColorMap.channel),specularIntensityMapUv:aJ&&R(L.specularIntensityMap.channel),transmissionMapUv:w&&R(L.transmissionMap.channel),thicknessMapUv:i&&R(L.thicknessMap.channel),alphaMapUv:KJ&&R(L.alphaMap.channel),vertexTangents:!!s.attributes.tangent&&(FJ||j),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!s.attributes.uv&&(NJ||KJ),fog:!!l,useFog:L.fog===!0,fogExp2:!!l&&l.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:G,skinning:f.isSkinnedMesh===!0,morphTargets:s.morphAttributes.position!==void 0,morphNormals:s.morphAttributes.normal!==void 0,morphColors:s.morphAttributes.color!==void 0,morphTargetsCount:_J,morphTextureStride:hJ,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&p.length>0,shadowMapType:J.shadowMap.type,toneMapping:J0,useLegacyLights:J._useLegacyLights,decodeVideoTexture:NJ&&L.map.isVideoTexture===!0&&oJ.getTransfer(L.map.colorSpace)==="srgb",premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===2,flipSided:L.side===1,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:iJ&&L.extensions.clipCullDistance===!0&&Q.has("WEBGL_clip_cull_distance"),extensionMultiDraw:iJ&&L.extensions.multiDraw===!0&&Q.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Q.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return K0.vertexUv1s=K.has(1),K0.vertexUv2s=K.has(2),K0.vertexUv3s=K.has(3),K.clear(),K0}function E(L){let z=[];if(L.shaderID)z.push(L.shaderID);else z.push(L.customVertexShaderID),z.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let p in L.defines)z.push(p),z.push(L.defines[p]);if(L.isRawShaderMaterial===!1)B(z,L),C(z,L),z.push(J.outputColorSpace);return z.push(L.customProgramCacheKey),z.join()}function B(L,z){L.push(z.precision),L.push(z.outputColorSpace),L.push(z.envMapMode),L.push(z.envMapCubeUVHeight),L.push(z.mapUv),L.push(z.alphaMapUv),L.push(z.lightMapUv),L.push(z.aoMapUv),L.push(z.bumpMapUv),L.push(z.normalMapUv),L.push(z.displacementMapUv),L.push(z.emissiveMapUv),L.push(z.metalnessMapUv),L.push(z.roughnessMapUv),L.push(z.anisotropyMapUv),L.push(z.clearcoatMapUv),L.push(z.clearcoatNormalMapUv),L.push(z.clearcoatRoughnessMapUv),L.push(z.iridescenceMapUv),L.push(z.iridescenceThicknessMapUv),L.push(z.sheenColorMapUv),L.push(z.sheenRoughnessMapUv),L.push(z.specularMapUv),L.push(z.specularColorMapUv),L.push(z.specularIntensityMapUv),L.push(z.transmissionMapUv),L.push(z.thicknessMapUv),L.push(z.combine),L.push(z.fogExp2),L.push(z.sizeAttenuation),L.push(z.morphTargetsCount),L.push(z.morphAttributeCount),L.push(z.numDirLights),L.push(z.numPointLights),L.push(z.numSpotLights),L.push(z.numSpotLightMaps),L.push(z.numHemiLights),L.push(z.numRectAreaLights),L.push(z.numDirLightShadows),L.push(z.numPointLightShadows),L.push(z.numSpotLightShadows),L.push(z.numSpotLightShadowsWithMaps),L.push(z.numLightProbes),L.push(z.shadowMapType),L.push(z.toneMapping),L.push(z.numClippingPlanes),L.push(z.numClipIntersection),L.push(z.depthPacking)}function C(L,z){if(H.disableAll(),z.supportsVertexTextures)H.enable(0);if(z.instancing)H.enable(1);if(z.instancingColor)H.enable(2);if(z.instancingMorph)H.enable(3);if(z.matcap)H.enable(4);if(z.envMap)H.enable(5);if(z.normalMapObjectSpace)H.enable(6);if(z.normalMapTangentSpace)H.enable(7);if(z.clearcoat)H.enable(8);if(z.iridescence)H.enable(9);if(z.alphaTest)H.enable(10);if(z.vertexColors)H.enable(11);if(z.vertexAlphas)H.enable(12);if(z.vertexUv1s)H.enable(13);if(z.vertexUv2s)H.enable(14);if(z.vertexUv3s)H.enable(15);if(z.vertexTangents)H.enable(16);if(z.anisotropy)H.enable(17);if(z.alphaHash)H.enable(18);if(z.batching)H.enable(19);if(z.dispersion)H.enable(20);if(L.push(H.mask),H.disableAll(),z.fog)H.enable(0);if(z.useFog)H.enable(1);if(z.flatShading)H.enable(2);if(z.logarithmicDepthBuffer)H.enable(3);if(z.skinning)H.enable(4);if(z.morphTargets)H.enable(5);if(z.morphNormals)H.enable(6);if(z.morphColors)H.enable(7);if(z.premultipliedAlpha)H.enable(8);if(z.shadowMapEnabled)H.enable(9);if(z.useLegacyLights)H.enable(10);if(z.doubleSided)H.enable(11);if(z.flipSided)H.enable(12);if(z.useDepthPacking)H.enable(13);if(z.dithering)H.enable(14);if(z.transmission)H.enable(15);if(z.sheen)H.enable(16);if(z.opaque)H.enable(17);if(z.pointsUvs)H.enable(18);if(z.decodeVideoTexture)H.enable(19);if(z.alphaToCoverage)H.enable(20);L.push(H.mask)}function _(L){let z=N[L.type],p;if(z){let m=T0[z];p=F5.clone(m.uniforms)}else p=L.uniforms;return p}function v(L,z){let p;for(let m=0,f=q.length;m<f;m++){let l=q[m];if(l.cacheKey===z){p=l,++p.usedTimes;break}}if(p===void 0)p=new BY(J,z,L,Y),q.push(p);return p}function I(L){if(--L.usedTimes===0){let z=q.indexOf(L);q[z]=q[q.length-1],q.pop(),L.destroy()}}function P(L){U.remove(L)}function a(){U.dispose()}return{getParameters:F,getProgramCacheKey:E,getUniforms:_,acquireProgram:v,releaseProgram:I,releaseShaderCache:P,programs:q,dispose:a}}function CY(){let J=new WeakMap;function $(Y){let X=J.get(Y);if(X===void 0)X={},J.set(Y,X);return X}function Z(Y){J.delete(Y)}function Q(Y,X,H){J.get(Y)[X]=H}function W(){J=new WeakMap}return{get:$,remove:Z,update:Q,dispose:W}}function kY(J,$){if(J.groupOrder!==$.groupOrder)return J.groupOrder-$.groupOrder;else if(J.renderOrder!==$.renderOrder)return J.renderOrder-$.renderOrder;else if(J.material.id!==$.material.id)return J.material.id-$.material.id;else if(J.z!==$.z)return J.z-$.z;else return J.id-$.id}function f9(J,$){if(J.groupOrder!==$.groupOrder)return J.groupOrder-$.groupOrder;else if(J.renderOrder!==$.renderOrder)return J.renderOrder-$.renderOrder;else if(J.z!==$.z)return $.z-J.z;else return J.id-$.id}function y9(){let J=[],$=0,Z=[],Q=[],W=[];function Y(){$=0,Z.length=0,Q.length=0,W.length=0}function X(G,V,D,N,R,F){let E=J[$];if(E===void 0)E={id:G.id,object:G,geometry:V,material:D,groupOrder:N,renderOrder:G.renderOrder,z:R,group:F},J[$]=E;else E.id=G.id,E.object=G,E.geometry=V,E.material=D,E.groupOrder=N,E.renderOrder=G.renderOrder,E.z=R,E.group=F;return $++,E}function H(G,V,D,N,R,F){let E=X(G,V,D,N,R,F);if(D.transmission>0)Q.push(E);else if(D.transparent===!0)W.push(E);else Z.push(E)}function U(G,V,D,N,R,F){let E=X(G,V,D,N,R,F);if(D.transmission>0)Q.unshift(E);else if(D.transparent===!0)W.unshift(E);else Z.unshift(E)}function K(G,V){if(Z.length>1)Z.sort(G||kY);if(Q.length>1)Q.sort(V||f9);if(W.length>1)W.sort(V||f9)}function q(){for(let G=$,V=J.length;G<V;G++){let D=J[G];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Z,transmissive:Q,transparent:W,init:Y,push:H,unshift:U,finish:q,sort:K}}function _Y(){let J=new WeakMap;function $(Q,W){let Y=J.get(Q),X;if(Y===void 0)X=new y9,J.set(Q,[X]);else if(W>=Y.length)X=new y9,Y.push(X);else X=Y[W];return X}function Z(){J=new WeakMap}return{get:$,dispose:Z}}function wY(){let J={};return{get:function($){if(J[$.id]!==void 0)return J[$.id];let Z;switch($.type){case"DirectionalLight":Z={direction:new T,color:new AJ};break;case"SpotLight":Z={position:new T,direction:new T,color:new AJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new T,color:new AJ,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new T,skyColor:new AJ,groundColor:new AJ};break;case"RectAreaLight":Z={color:new AJ,position:new T,halfWidth:new T,halfHeight:new T};break}return J[$.id]=Z,Z}}}function PY(){let J={};return{get:function($){if(J[$.id]!==void 0)return J[$.id];let Z;switch($.type){case"DirectionalLight":Z={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xJ};break;case"SpotLight":Z={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xJ};break;case"PointLight":Z={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xJ,shadowCameraNear:1,shadowCameraFar:1000};break}return J[$.id]=Z,Z}}}var AY=0;function TY(J,$){return($.castShadow?2:0)-(J.castShadow?2:0)+($.map?1:0)-(J.map?1:0)}function SY(J){let $=new wY,Z=PY(),Q={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let K=0;K<9;K++)Q.probe.push(new T);let W=new T,Y=new uJ,X=new uJ;function H(K,q){let G=0,V=0,D=0;for(let p=0;p<9;p++)Q.probe[p].set(0,0,0);let N=0,R=0,F=0,E=0,B=0,C=0,_=0,v=0,I=0,P=0,a=0;K.sort(TY);let L=q===!0?Math.PI:1;for(let p=0,m=K.length;p<m;p++){let f=K[p],l=f.color,s=f.intensity,o=f.distance,DJ=f.shadow&&f.shadow.map?f.shadow.map.texture:null;if(f.isAmbientLight)G+=l.r*s*L,V+=l.g*s*L,D+=l.b*s*L;else if(f.isLightProbe){for(let b=0;b<9;b++)Q.probe[b].addScaledVector(f.sh.coefficients[b],s);a++}else if(f.isDirectionalLight){let b=$.get(f);if(b.color.copy(f.color).multiplyScalar(f.intensity*L),f.castShadow){let ZJ=f.shadow,$J=Z.get(f);$J.shadowBias=ZJ.bias,$J.shadowNormalBias=ZJ.normalBias,$J.shadowRadius=ZJ.radius,$J.shadowMapSize=ZJ.mapSize,Q.directionalShadow[N]=$J,Q.directionalShadowMap[N]=DJ,Q.directionalShadowMatrix[N]=f.shadow.matrix,C++}Q.directional[N]=b,N++}else if(f.isSpotLight){let b=$.get(f);b.position.setFromMatrixPosition(f.matrixWorld),b.color.copy(l).multiplyScalar(s*L),b.distance=o,b.coneCos=Math.cos(f.angle),b.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),b.decay=f.decay,Q.spot[F]=b;let ZJ=f.shadow;if(f.map){if(Q.spotLightMap[I]=f.map,I++,ZJ.updateMatrices(f),f.castShadow)P++}if(Q.spotLightMatrix[F]=ZJ.matrix,f.castShadow){let $J=Z.get(f);$J.shadowBias=ZJ.bias,$J.shadowNormalBias=ZJ.normalBias,$J.shadowRadius=ZJ.radius,$J.shadowMapSize=ZJ.mapSize,Q.spotShadow[F]=$J,Q.spotShadowMap[F]=DJ,v++}F++}else if(f.isRectAreaLight){let b=$.get(f);b.color.copy(l).multiplyScalar(s),b.halfWidth.set(f.width*0.5,0,0),b.halfHeight.set(0,f.height*0.5,0),Q.rectArea[E]=b,E++}else if(f.isPointLight){let b=$.get(f);if(b.color.copy(f.color).multiplyScalar(f.intensity*L),b.distance=f.distance,b.decay=f.decay,f.castShadow){let ZJ=f.shadow,$J=Z.get(f);$J.shadowBias=ZJ.bias,$J.shadowNormalBias=ZJ.normalBias,$J.shadowRadius=ZJ.radius,$J.shadowMapSize=ZJ.mapSize,$J.shadowCameraNear=ZJ.camera.near,$J.shadowCameraFar=ZJ.camera.far,Q.pointShadow[R]=$J,Q.pointShadowMap[R]=DJ,Q.pointShadowMatrix[R]=f.shadow.matrix,_++}Q.point[R]=b,R++}else if(f.isHemisphereLight){let b=$.get(f);b.skyColor.copy(f.color).multiplyScalar(s*L),b.groundColor.copy(f.groundColor).multiplyScalar(s*L),Q.hemi[B]=b,B++}}if(E>0)if(J.has("OES_texture_float_linear")===!0)Q.rectAreaLTC1=XJ.LTC_FLOAT_1,Q.rectAreaLTC2=XJ.LTC_FLOAT_2;else Q.rectAreaLTC1=XJ.LTC_HALF_1,Q.rectAreaLTC2=XJ.LTC_HALF_2;Q.ambient[0]=G,Q.ambient[1]=V,Q.ambient[2]=D;let z=Q.hash;if(z.directionalLength!==N||z.pointLength!==R||z.spotLength!==F||z.rectAreaLength!==E||z.hemiLength!==B||z.numDirectionalShadows!==C||z.numPointShadows!==_||z.numSpotShadows!==v||z.numSpotMaps!==I||z.numLightProbes!==a)Q.directional.length=N,Q.spot.length=F,Q.rectArea.length=E,Q.point.length=R,Q.hemi.length=B,Q.directionalShadow.length=C,Q.directionalShadowMap.length=C,Q.pointShadow.length=_,Q.pointShadowMap.length=_,Q.spotShadow.length=v,Q.spotShadowMap.length=v,Q.directionalShadowMatrix.length=C,Q.pointShadowMatrix.length=_,Q.spotLightMatrix.length=v+I-P,Q.spotLightMap.length=I,Q.numSpotLightShadowsWithMaps=P,Q.numLightProbes=a,z.directionalLength=N,z.pointLength=R,z.spotLength=F,z.rectAreaLength=E,z.hemiLength=B,z.numDirectionalShadows=C,z.numPointShadows=_,z.numSpotShadows=v,z.numSpotMaps=I,z.numLightProbes=a,Q.version=AY++}function U(K,q){let G=0,V=0,D=0,N=0,R=0,F=q.matrixWorldInverse;for(let E=0,B=K.length;E<B;E++){let C=K[E];if(C.isDirectionalLight){let _=Q.directional[G];_.direction.setFromMatrixPosition(C.matrixWorld),W.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(F),G++}else if(C.isSpotLight){let _=Q.spot[D];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(F),_.direction.setFromMatrixPosition(C.matrixWorld),W.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(F),D++}else if(C.isRectAreaLight){let _=Q.rectArea[N];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(F),X.identity(),Y.copy(C.matrixWorld),Y.premultiply(F),X.extractRotation(Y),_.halfWidth.set(C.width*0.5,0,0),_.halfHeight.set(0,C.height*0.5,0),_.halfWidth.applyMatrix4(X),_.halfHeight.applyMatrix4(X),N++}else if(C.isPointLight){let _=Q.point[V];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(F),V++}else if(C.isHemisphereLight){let _=Q.hemi[R];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(F),R++}}}return{setup:H,setupView:U,state:Q}}function v9(J){let $=new SY(J),Z=[],Q=[];function W(q){K.camera=q,Z.length=0,Q.length=0}function Y(q){Z.push(q)}function X(q){Q.push(q)}function H(q){$.setup(Z,q)}function U(q){$.setupView(Z,q)}let K={lightsArray:Z,shadowsArray:Q,camera:null,lights:$,transmissionRenderTarget:{}};return{init:W,state:K,setupLights:H,setupLightsView:U,pushLight:Y,pushShadow:X}}function fY(J){let $=new WeakMap;function Z(W,Y=0){let X=$.get(W),H;if(X===void 0)H=new v9(J),$.set(W,[H]);else if(Y>=X.length)H=new v9(J),X.push(H);else H=X[Y];return H}function Q(){$=new WeakMap}return{get:Z,dispose:Q}}class V$ extends f6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class E$ extends f6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var yY=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vY=`uniform sampler2D shadow_pass;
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
}`;function jY(J,$,Z){let Q=new S7,W=new xJ,Y=new xJ,X=new eJ,H=new V$({depthPacking:3201}),U=new E$,K={},q=Z.maxTextureSize,G={[0]:1,[1]:0,[2]:2},V=new p0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xJ},radius:{value:4}},vertexShader:yY,fragmentShader:vY}),D=V.clone();D.defines.HORIZONTAL_PASS=1;let N=new N0;N.setAttribute("position",new L0(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new B0(N,V),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let E=this.type;this.render=function(I,P,a){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(I.length===0)return;let L=J.getRenderTarget(),z=J.getActiveCubeFace(),p=J.getActiveMipmapLevel(),m=J.state;m.setBlending(0),m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let f=E!==3&&this.type===3,l=E===3&&this.type!==3;for(let s=0,o=I.length;s<o;s++){let DJ=I[s],b=DJ.shadow;if(b===void 0){console.warn("THREE.WebGLShadowMap:",DJ,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;W.copy(b.mapSize);let ZJ=b.getFrameExtents();if(W.multiply(ZJ),Y.copy(b.mapSize),W.x>q||W.y>q){if(W.x>q)Y.x=Math.floor(q/ZJ.x),W.x=Y.x*ZJ.x,b.mapSize.x=Y.x;if(W.y>q)Y.y=Math.floor(q/ZJ.y),W.y=Y.y*ZJ.y,b.mapSize.y=Y.y}if(b.map===null||f===!0||l===!0){let _J=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(b.map!==null)b.map.dispose();b.map=new r0(W.x,W.y,_J),b.map.texture.name=DJ.name+".shadowMap",b.camera.updateProjectionMatrix()}J.setRenderTarget(b.map),J.clear();let $J=b.getViewportCount();for(let _J=0;_J<$J;_J++){let hJ=b.getViewport(_J);X.set(Y.x*hJ.x,Y.y*hJ.y,Y.x*hJ.z,Y.y*hJ.w),m.viewport(X),b.updateMatrices(DJ,_J),Q=b.getFrustum(),_(P,a,b.camera,DJ,this.type)}if(b.isPointLightShadow!==!0&&this.type===3)B(b,a);b.needsUpdate=!1}E=this.type,F.needsUpdate=!1,J.setRenderTarget(L,z,p)};function B(I,P){let a=$.update(R);if(V.defines.VSM_SAMPLES!==I.blurSamples)V.defines.VSM_SAMPLES=I.blurSamples,D.defines.VSM_SAMPLES=I.blurSamples,V.needsUpdate=!0,D.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new r0(W.x,W.y);V.uniforms.shadow_pass.value=I.map.texture,V.uniforms.resolution.value=I.mapSize,V.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(P,null,a,V,R,null),D.uniforms.shadow_pass.value=I.mapPass.texture,D.uniforms.resolution.value=I.mapSize,D.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(P,null,a,D,R,null)}function C(I,P,a,L){let z=null,p=a.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(p!==void 0)z=p;else if(z=a.isPointLight===!0?U:H,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let m=z.uuid,f=P.uuid,l=K[m];if(l===void 0)l={},K[m]=l;let s=l[f];if(s===void 0)s=z.clone(),l[f]=s,P.addEventListener("dispose",v);z=s}if(z.visible=P.visible,z.wireframe=P.wireframe,L===3)z.side=P.shadowSide!==null?P.shadowSide:P.side;else z.side=P.shadowSide!==null?P.shadowSide:G[P.side];if(z.alphaMap=P.alphaMap,z.alphaTest=P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,a.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let m=J.properties.get(z);m.light=a}return z}function _(I,P,a,L,z){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&z===3)&&(!I.frustumCulled||Q.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,I.matrixWorld);let f=$.update(I),l=I.material;if(Array.isArray(l)){let s=f.groups;for(let o=0,DJ=s.length;o<DJ;o++){let b=s[o],ZJ=l[b.materialIndex];if(ZJ&&ZJ.visible){let $J=C(I,ZJ,L,z);I.onBeforeShadow(J,I,P,a,f,$J,b),J.renderBufferDirect(a,null,f,$J,I,b),I.onAfterShadow(J,I,P,a,f,$J,b)}}}else if(l.visible){let s=C(I,l,L,z);I.onBeforeShadow(J,I,P,a,f,s,null),J.renderBufferDirect(a,null,f,s,I,null),I.onAfterShadow(J,I,P,a,f,s,null)}}}let m=I.children;for(let f=0,l=m.length;f<l;f++)_(m[f],P,a,L,z)}function v(I){I.target.removeEventListener("dispose",v);for(let a in K){let L=K[a],z=I.target.uuid;if(z in L)L[z].dispose(),delete L[z]}}}function xY(J){function $(){let w=!1,i=new eJ,n=null,KJ=new eJ(0,0,0,0);return{setMask:function(EJ){if(n!==EJ&&!w)J.colorMask(EJ,EJ,EJ,EJ),n=EJ},setLocked:function(EJ){w=EJ},setClear:function(EJ,dJ,iJ,J0,K0){if(K0===!0)EJ*=J0,dJ*=J0,iJ*=J0;if(i.set(EJ,dJ,iJ,J0),KJ.equals(i)===!1)J.clearColor(EJ,dJ,iJ,J0),KJ.copy(i)},reset:function(){w=!1,n=null,KJ.set(-1,0,0,0)}}}function Z(){let w=!1,i=null,n=null,KJ=null;return{setTest:function(EJ){if(EJ)t(J.DEPTH_TEST);else JJ(J.DEPTH_TEST)},setMask:function(EJ){if(i!==EJ&&!w)J.depthMask(EJ),i=EJ},setFunc:function(EJ){if(n!==EJ){switch(EJ){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}n=EJ}},setLocked:function(EJ){w=EJ},setClear:function(EJ){if(KJ!==EJ)J.clearDepth(EJ),KJ=EJ},reset:function(){w=!1,i=null,n=null,KJ=null}}}function Q(){let w=!1,i=null,n=null,KJ=null,EJ=null,dJ=null,iJ=null,J0=null,K0=null;return{setTest:function(nJ){if(!w)if(nJ)t(J.STENCIL_TEST);else JJ(J.STENCIL_TEST)},setMask:function(nJ){if(i!==nJ&&!w)J.stencilMask(nJ),i=nJ},setFunc:function(nJ,E0,A0){if(n!==nJ||KJ!==E0||EJ!==A0)J.stencilFunc(nJ,E0,A0),n=nJ,KJ=E0,EJ=A0},setOp:function(nJ,E0,A0){if(dJ!==nJ||iJ!==E0||J0!==A0)J.stencilOp(nJ,E0,A0),dJ=nJ,iJ=E0,J0=A0},setLocked:function(nJ){w=nJ},setClear:function(nJ){if(K0!==nJ)J.clearStencil(nJ),K0=nJ},reset:function(){w=!1,i=null,n=null,KJ=null,EJ=null,dJ=null,iJ=null,J0=null,K0=null}}}let W=new $,Y=new Z,X=new Q,H=new WeakMap,U=new WeakMap,K={},q={},G=new WeakMap,V=[],D=null,N=!1,R=null,F=null,E=null,B=null,C=null,_=null,v=null,I=new AJ(0,0,0),P=0,a=!1,L=null,z=null,p=null,m=null,f=null,l=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),s=!1,o=0,DJ=J.getParameter(J.VERSION);if(DJ.indexOf("WebGL")!==-1)o=parseFloat(/^WebGL (\d)/.exec(DJ)[1]),s=o>=1;else if(DJ.indexOf("OpenGL ES")!==-1)o=parseFloat(/^OpenGL ES (\d)/.exec(DJ)[1]),s=o>=2;let b=null,ZJ={},$J=J.getParameter(J.SCISSOR_BOX),_J=J.getParameter(J.VIEWPORT),hJ=new eJ().fromArray($J),c=new eJ().fromArray(_J);function y(w,i,n,KJ){let EJ=new Uint8Array(4),dJ=J.createTexture();J.bindTexture(w,dJ),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let iJ=0;iJ<n;iJ++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(i,0,J.RGBA,1,1,KJ,0,J.RGBA,J.UNSIGNED_BYTE,EJ);else J.texImage2D(i+iJ,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,EJ);return dJ}let d={};d[J.TEXTURE_2D]=y(J.TEXTURE_2D,J.TEXTURE_2D,1),d[J.TEXTURE_CUBE_MAP]=y(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),d[J.TEXTURE_2D_ARRAY]=y(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),d[J.TEXTURE_3D]=y(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),Y.setClear(1),X.setClear(0),t(J.DEPTH_TEST),Y.setFunc(3),YJ(!1),FJ(1),t(J.CULL_FACE),UJ(0);function t(w){if(K[w]!==!0)J.enable(w),K[w]=!0}function JJ(w){if(K[w]!==!1)J.disable(w),K[w]=!1}function VJ(w,i){if(q[w]!==i){if(J.bindFramebuffer(w,i),q[w]=i,w===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=i;if(w===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=i;return!0}return!1}function A(w,i){let n=V,KJ=!1;if(w){if(n=G.get(i),n===void 0)n=[],G.set(i,n);let EJ=w.textures;if(n.length!==EJ.length||n[0]!==J.COLOR_ATTACHMENT0){for(let dJ=0,iJ=EJ.length;dJ<iJ;dJ++)n[dJ]=J.COLOR_ATTACHMENT0+dJ;n.length=EJ.length,KJ=!0}}else if(n[0]!==J.BACK)n[0]=J.BACK,KJ=!0;if(KJ)J.drawBuffers(n)}function NJ(w){if(D!==w)return J.useProgram(w),D=w,!0;return!1}let QJ={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};QJ[103]=J.MIN,QJ[104]=J.MAX;let kJ={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function UJ(w,i,n,KJ,EJ,dJ,iJ,J0,K0,nJ){if(w===0){if(N===!0)JJ(J.BLEND),N=!1;return}if(N===!1)t(J.BLEND),N=!0;if(w!==5){if(w!==R||nJ!==a){if(F!==100||C!==100)J.blendEquation(J.FUNC_ADD),F=100,C=100;if(nJ)switch(w){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}E=null,B=null,_=null,v=null,I.set(0,0,0),P=0,R=w,a=nJ}return}if(EJ=EJ||i,dJ=dJ||n,iJ=iJ||KJ,i!==F||EJ!==C)J.blendEquationSeparate(QJ[i],QJ[EJ]),F=i,C=EJ;if(n!==E||KJ!==B||dJ!==_||iJ!==v)J.blendFuncSeparate(kJ[n],kJ[KJ],kJ[dJ],kJ[iJ]),E=n,B=KJ,_=dJ,v=iJ;if(J0.equals(I)===!1||K0!==P)J.blendColor(J0.r,J0.g,J0.b,K0),I.copy(J0),P=K0;R=w,a=!1}function RJ(w,i){w.side===2?JJ(J.CULL_FACE):t(J.CULL_FACE);let n=w.side===1;if(i)n=!n;YJ(n),w.blending===1&&w.transparent===!1?UJ(0):UJ(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),Y.setFunc(w.depthFunc),Y.setTest(w.depthTest),Y.setMask(w.depthWrite),W.setMask(w.colorWrite);let KJ=w.stencilWrite;if(X.setTest(KJ),KJ)X.setMask(w.stencilWriteMask),X.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),X.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);PJ(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?t(J.SAMPLE_ALPHA_TO_COVERAGE):JJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function YJ(w){if(L!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);L=w}}function FJ(w){if(w!==0){if(t(J.CULL_FACE),w!==z)if(w===1)J.cullFace(J.BACK);else if(w===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else JJ(J.CULL_FACE);z=w}function IJ(w){if(w!==p){if(s)J.lineWidth(w);p=w}}function PJ(w,i,n){if(w){if(t(J.POLYGON_OFFSET_FILL),m!==i||f!==n)J.polygonOffset(i,n),m=i,f=n}else JJ(J.POLYGON_OFFSET_FILL)}function k(w){if(w)t(J.SCISSOR_TEST);else JJ(J.SCISSOR_TEST)}function O(w){if(w===void 0)w=J.TEXTURE0+l-1;if(b!==w)J.activeTexture(w),b=w}function j(w,i,n){if(n===void 0)if(b===null)n=J.TEXTURE0+l-1;else n=b;let KJ=ZJ[n];if(KJ===void 0)KJ={type:void 0,texture:void 0},ZJ[n]=KJ;if(KJ.type!==w||KJ.texture!==i){if(b!==n)J.activeTexture(n),b=n;J.bindTexture(w,i||d[w]),KJ.type=w,KJ.texture=i}}function u(){let w=ZJ[b];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function e(){try{J.compressedTexImage2D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function r(){try{J.compressedTexImage3D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function BJ(){try{J.texSubImage2D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function WJ(){try{J.texSubImage3D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function qJ(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function fJ(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function GJ(){try{J.texStorage2D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function CJ(){try{J.texStorage3D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function mJ(){try{J.texImage2D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function LJ(){try{J.texImage3D.apply(J,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function OJ(w){if(hJ.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),hJ.copy(w)}function gJ(w){if(c.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),c.copy(w)}function lJ(w,i){let n=U.get(i);if(n===void 0)n=new WeakMap,U.set(i,n);let KJ=n.get(w);if(KJ===void 0)KJ=J.getUniformBlockIndex(i,w.name),n.set(w,KJ)}function pJ(w,i){let KJ=U.get(i).get(w);if(H.get(i)!==KJ)J.uniformBlockBinding(i,KJ,w.__bindingPointIndex),H.set(i,KJ)}function aJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),K={},b=null,ZJ={},q={},G=new WeakMap,V=[],D=null,N=!1,R=null,F=null,E=null,B=null,C=null,_=null,v=null,I=new AJ(0,0,0),P=0,a=!1,L=null,z=null,p=null,m=null,f=null,hJ.set(0,0,J.canvas.width,J.canvas.height),c.set(0,0,J.canvas.width,J.canvas.height),W.reset(),Y.reset(),X.reset()}return{buffers:{color:W,depth:Y,stencil:X},enable:t,disable:JJ,bindFramebuffer:VJ,drawBuffers:A,useProgram:NJ,setBlending:UJ,setMaterial:RJ,setFlipSided:YJ,setCullFace:FJ,setLineWidth:IJ,setPolygonOffset:PJ,setScissorTest:k,activeTexture:O,bindTexture:j,unbindTexture:u,compressedTexImage2D:e,compressedTexImage3D:r,texImage2D:mJ,texImage3D:LJ,updateUBOMapping:lJ,uniformBlockBinding:pJ,texStorage2D:GJ,texStorage3D:CJ,texSubImage2D:BJ,texSubImage3D:WJ,compressedTexSubImage2D:qJ,compressedTexSubImage3D:fJ,scissor:OJ,viewport:gJ,reset:aJ}}function hY(J,$,Z,Q,W,Y,X){let H=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),K=new xJ,q=new WeakMap,G,V=new WeakMap,D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function N(k,O){return D?new OffscreenCanvas(k,O):T7("canvas")}function R(k,O,j){let u=1,e=PJ(k);if(e.width>j||e.height>j)u=j/Math.max(e.width,e.height);if(u<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let r=Math.floor(u*e.width),BJ=Math.floor(u*e.height);if(G===void 0)G=N(r,BJ);let WJ=O?N(r,BJ):G;return WJ.width=r,WJ.height=BJ,WJ.getContext("2d").drawImage(k,0,0,r,BJ),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+r+"x"+BJ+")."),WJ}else{if("data"in k)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return k}return k}function F(k){return k.generateMipmaps&&k.minFilter!==1003&&k.minFilter!==1006}function E(k){J.generateMipmap(k)}function B(k,O,j,u,e=!1){if(k!==null){if(J[k]!==void 0)return J[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let r=O;if(O===J.RED){if(j===J.FLOAT)r=J.R32F;if(j===J.HALF_FLOAT)r=J.R16F;if(j===J.UNSIGNED_BYTE)r=J.R8}if(O===J.RED_INTEGER){if(j===J.UNSIGNED_BYTE)r=J.R8UI;if(j===J.UNSIGNED_SHORT)r=J.R16UI;if(j===J.UNSIGNED_INT)r=J.R32UI;if(j===J.BYTE)r=J.R8I;if(j===J.SHORT)r=J.R16I;if(j===J.INT)r=J.R32I}if(O===J.RG){if(j===J.FLOAT)r=J.RG32F;if(j===J.HALF_FLOAT)r=J.RG16F;if(j===J.UNSIGNED_BYTE)r=J.RG8}if(O===J.RG_INTEGER){if(j===J.UNSIGNED_BYTE)r=J.RG8UI;if(j===J.UNSIGNED_SHORT)r=J.RG16UI;if(j===J.UNSIGNED_INT)r=J.RG32UI;if(j===J.BYTE)r=J.RG8I;if(j===J.SHORT)r=J.RG16I;if(j===J.INT)r=J.RG32I}if(O===J.RGB){if(j===J.UNSIGNED_INT_5_9_9_9_REV)r=J.RGB9_E5}if(O===J.RGBA){let BJ=e?"linear":oJ.getTransfer(u);if(j===J.FLOAT)r=J.RGBA32F;if(j===J.HALF_FLOAT)r=J.RGBA16F;if(j===J.UNSIGNED_BYTE)r=BJ==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(j===J.UNSIGNED_SHORT_4_4_4_4)r=J.RGBA4;if(j===J.UNSIGNED_SHORT_5_5_5_1)r=J.RGB5_A1}if(r===J.R16F||r===J.R32F||r===J.RG16F||r===J.RG32F||r===J.RGBA16F||r===J.RGBA32F)$.get("EXT_color_buffer_float");return r}function C(k,O){if(F(k)===!0||k.isFramebufferTexture&&k.minFilter!==1003&&k.minFilter!==1006)return Math.log2(Math.max(O.width,O.height))+1;else if(k.mipmaps!==void 0&&k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return O.mipmaps.length;else return 1}function _(k){let O=k.target;if(O.removeEventListener("dispose",_),I(O),O.isVideoTexture)q.delete(O)}function v(k){let O=k.target;O.removeEventListener("dispose",v),a(O)}function I(k){let O=Q.get(k);if(O.__webglInit===void 0)return;let j=k.source,u=V.get(j);if(u){let e=u[O.__cacheKey];if(e.usedTimes--,e.usedTimes===0)P(k);if(Object.keys(u).length===0)V.delete(j)}Q.remove(k)}function P(k){let O=Q.get(k);J.deleteTexture(O.__webglTexture);let j=k.source,u=V.get(j);delete u[O.__cacheKey],X.memory.textures--}function a(k){let O=Q.get(k);if(k.depthTexture)k.depthTexture.dispose();if(k.isWebGLCubeRenderTarget)for(let u=0;u<6;u++){if(Array.isArray(O.__webglFramebuffer[u]))for(let e=0;e<O.__webglFramebuffer[u].length;e++)J.deleteFramebuffer(O.__webglFramebuffer[u][e]);else J.deleteFramebuffer(O.__webglFramebuffer[u]);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer[u])}else{if(Array.isArray(O.__webglFramebuffer))for(let u=0;u<O.__webglFramebuffer.length;u++)J.deleteFramebuffer(O.__webglFramebuffer[u]);else J.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)J.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let u=0;u<O.__webglColorRenderbuffer.length;u++)if(O.__webglColorRenderbuffer[u])J.deleteRenderbuffer(O.__webglColorRenderbuffer[u])}if(O.__webglDepthRenderbuffer)J.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let j=k.textures;for(let u=0,e=j.length;u<e;u++){let r=Q.get(j[u]);if(r.__webglTexture)J.deleteTexture(r.__webglTexture),X.memory.textures--;Q.remove(j[u])}Q.remove(k)}let L=0;function z(){L=0}function p(){let k=L;if(k>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+W.maxTextures);return L+=1,k}function m(k){let O=[];return O.push(k.wrapS),O.push(k.wrapT),O.push(k.wrapR||0),O.push(k.magFilter),O.push(k.minFilter),O.push(k.anisotropy),O.push(k.internalFormat),O.push(k.format),O.push(k.type),O.push(k.generateMipmaps),O.push(k.premultiplyAlpha),O.push(k.flipY),O.push(k.unpackAlignment),O.push(k.colorSpace),O.join()}function f(k,O){let j=Q.get(k);if(k.isVideoTexture)FJ(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){let u=k.image;if(u===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(u.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{hJ(j,k,O);return}}Z.bindTexture(J.TEXTURE_2D,j.__webglTexture,J.TEXTURE0+O)}function l(k,O){let j=Q.get(k);if(k.version>0&&j.__version!==k.version){hJ(j,k,O);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,j.__webglTexture,J.TEXTURE0+O)}function s(k,O){let j=Q.get(k);if(k.version>0&&j.__version!==k.version){hJ(j,k,O);return}Z.bindTexture(J.TEXTURE_3D,j.__webglTexture,J.TEXTURE0+O)}function o(k,O){let j=Q.get(k);if(k.version>0&&j.__version!==k.version){c(j,k,O);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,j.__webglTexture,J.TEXTURE0+O)}let DJ={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},b={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},ZJ={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function $J(k,O){if(O.type===1015&&$.has("OES_texture_float_linear")===!1&&(O.magFilter===1006||O.magFilter===1007||O.magFilter===1005||O.magFilter===1008||O.minFilter===1006||O.minFilter===1007||O.minFilter===1005||O.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(k,J.TEXTURE_WRAP_S,DJ[O.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,DJ[O.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,DJ[O.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,b[O.magFilter]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,b[O.minFilter]),O.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,ZJ[O.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===1003)return;if(O.minFilter!==1005&&O.minFilter!==1008)return;if(O.type===1015&&$.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||Q.get(O).__currentAnisotropy){let j=$.get("EXT_texture_filter_anisotropic");J.texParameterf(k,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,W.getMaxAnisotropy())),Q.get(O).__currentAnisotropy=O.anisotropy}}}function _J(k,O){let j=!1;if(k.__webglInit===void 0)k.__webglInit=!0,O.addEventListener("dispose",_);let u=O.source,e=V.get(u);if(e===void 0)e={},V.set(u,e);let r=m(O);if(r!==k.__cacheKey){if(e[r]===void 0)e[r]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,j=!0;e[r].usedTimes++;let BJ=e[k.__cacheKey];if(BJ!==void 0){if(e[k.__cacheKey].usedTimes--,BJ.usedTimes===0)P(O)}k.__cacheKey=r,k.__webglTexture=e[r].texture}return j}function hJ(k,O,j){let u=J.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)u=J.TEXTURE_2D_ARRAY;if(O.isData3DTexture)u=J.TEXTURE_3D;let e=_J(k,O),r=O.source;Z.bindTexture(u,k.__webglTexture,J.TEXTURE0+j);let BJ=Q.get(r);if(r.version!==BJ.__version||e===!0){Z.activeTexture(J.TEXTURE0+j);let WJ=oJ.getPrimaries(oJ.workingColorSpace),qJ=O.colorSpace===""?null:oJ.getPrimaries(O.colorSpace),fJ=O.colorSpace===""||WJ===qJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,fJ);let GJ=R(O.image,!1,W.maxTextureSize);GJ=IJ(O,GJ);let CJ=Y.convert(O.format,O.colorSpace),mJ=Y.convert(O.type),LJ=B(O.internalFormat,CJ,mJ,O.colorSpace,O.isVideoTexture);$J(u,O);let OJ,gJ=O.mipmaps,lJ=O.isVideoTexture!==!0,pJ=BJ.__version===void 0||e===!0,aJ=r.dataReady,w=C(O,GJ);if(O.isDepthTexture){if(LJ=J.DEPTH_COMPONENT16,O.type===1015)LJ=J.DEPTH_COMPONENT32F;else if(O.type===1014)LJ=J.DEPTH_COMPONENT24;else if(O.type===1020)LJ=J.DEPTH24_STENCIL8;if(pJ)if(lJ)Z.texStorage2D(J.TEXTURE_2D,1,LJ,GJ.width,GJ.height);else Z.texImage2D(J.TEXTURE_2D,0,LJ,GJ.width,GJ.height,0,CJ,mJ,null)}else if(O.isDataTexture)if(gJ.length>0){if(lJ&&pJ)Z.texStorage2D(J.TEXTURE_2D,w,LJ,gJ[0].width,gJ[0].height);for(let i=0,n=gJ.length;i<n;i++)if(OJ=gJ[i],lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_2D,i,0,0,OJ.width,OJ.height,CJ,mJ,OJ.data)}else Z.texImage2D(J.TEXTURE_2D,i,LJ,OJ.width,OJ.height,0,CJ,mJ,OJ.data);O.generateMipmaps=!1}else if(lJ){if(pJ)Z.texStorage2D(J.TEXTURE_2D,w,LJ,GJ.width,GJ.height);if(aJ)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,GJ.width,GJ.height,CJ,mJ,GJ.data)}else Z.texImage2D(J.TEXTURE_2D,0,LJ,GJ.width,GJ.height,0,CJ,mJ,GJ.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if(lJ&&pJ)Z.texStorage3D(J.TEXTURE_2D_ARRAY,w,LJ,gJ[0].width,gJ[0].height,GJ.depth);for(let i=0,n=gJ.length;i<n;i++)if(OJ=gJ[i],O.format!==1023)if(CJ!==null)if(lJ){if(aJ)Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,i,0,0,0,OJ.width,OJ.height,GJ.depth,CJ,OJ.data,0,0)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,i,LJ,OJ.width,OJ.height,GJ.depth,0,OJ.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lJ){if(aJ)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,i,0,0,0,OJ.width,OJ.height,GJ.depth,CJ,mJ,OJ.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,i,LJ,OJ.width,OJ.height,GJ.depth,0,CJ,mJ,OJ.data)}else{if(lJ&&pJ)Z.texStorage2D(J.TEXTURE_2D,w,LJ,gJ[0].width,gJ[0].height);for(let i=0,n=gJ.length;i<n;i++)if(OJ=gJ[i],O.format!==1023)if(CJ!==null)if(lJ){if(aJ)Z.compressedTexSubImage2D(J.TEXTURE_2D,i,0,0,OJ.width,OJ.height,CJ,OJ.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,i,LJ,OJ.width,OJ.height,0,OJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_2D,i,0,0,OJ.width,OJ.height,CJ,mJ,OJ.data)}else Z.texImage2D(J.TEXTURE_2D,i,LJ,OJ.width,OJ.height,0,CJ,mJ,OJ.data)}else if(O.isDataArrayTexture)if(lJ){if(pJ)Z.texStorage3D(J.TEXTURE_2D_ARRAY,w,LJ,GJ.width,GJ.height,GJ.depth);if(aJ)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,GJ.width,GJ.height,GJ.depth,CJ,mJ,GJ.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,LJ,GJ.width,GJ.height,GJ.depth,0,CJ,mJ,GJ.data);else if(O.isData3DTexture)if(lJ){if(pJ)Z.texStorage3D(J.TEXTURE_3D,w,LJ,GJ.width,GJ.height,GJ.depth);if(aJ)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,GJ.width,GJ.height,GJ.depth,CJ,mJ,GJ.data)}else Z.texImage3D(J.TEXTURE_3D,0,LJ,GJ.width,GJ.height,GJ.depth,0,CJ,mJ,GJ.data);else if(O.isFramebufferTexture){if(pJ)if(lJ)Z.texStorage2D(J.TEXTURE_2D,w,LJ,GJ.width,GJ.height);else{let{width:i,height:n}=GJ;for(let KJ=0;KJ<w;KJ++)Z.texImage2D(J.TEXTURE_2D,KJ,LJ,i,n,0,CJ,mJ,null),i>>=1,n>>=1}}else if(gJ.length>0){if(lJ&&pJ){let i=PJ(gJ[0]);Z.texStorage2D(J.TEXTURE_2D,w,LJ,i.width,i.height)}for(let i=0,n=gJ.length;i<n;i++)if(OJ=gJ[i],lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_2D,i,0,0,CJ,mJ,OJ)}else Z.texImage2D(J.TEXTURE_2D,i,LJ,CJ,mJ,OJ);O.generateMipmaps=!1}else if(lJ){if(pJ){let i=PJ(GJ);Z.texStorage2D(J.TEXTURE_2D,w,LJ,i.width,i.height)}if(aJ)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,CJ,mJ,GJ)}else Z.texImage2D(J.TEXTURE_2D,0,LJ,CJ,mJ,GJ);if(F(O))E(u);if(BJ.__version=r.version,O.onUpdate)O.onUpdate(O)}k.__version=O.version}function c(k,O,j){if(O.image.length!==6)return;let u=_J(k,O),e=O.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+j);let r=Q.get(e);if(e.version!==r.__version||u===!0){Z.activeTexture(J.TEXTURE0+j);let BJ=oJ.getPrimaries(oJ.workingColorSpace),WJ=O.colorSpace===""?null:oJ.getPrimaries(O.colorSpace),qJ=O.colorSpace===""||BJ===WJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,qJ);let fJ=O.isCompressedTexture||O.image[0].isCompressedTexture,GJ=O.image[0]&&O.image[0].isDataTexture,CJ=[];for(let n=0;n<6;n++){if(!fJ&&!GJ)CJ[n]=R(O.image[n],!0,W.maxCubemapSize);else CJ[n]=GJ?O.image[n].image:O.image[n];CJ[n]=IJ(O,CJ[n])}let mJ=CJ[0],LJ=Y.convert(O.format,O.colorSpace),OJ=Y.convert(O.type),gJ=B(O.internalFormat,LJ,OJ,O.colorSpace),lJ=O.isVideoTexture!==!0,pJ=r.__version===void 0||u===!0,aJ=e.dataReady,w=C(O,mJ);$J(J.TEXTURE_CUBE_MAP,O);let i;if(fJ){if(lJ&&pJ)Z.texStorage2D(J.TEXTURE_CUBE_MAP,w,gJ,mJ.width,mJ.height);for(let n=0;n<6;n++){i=CJ[n].mipmaps;for(let KJ=0;KJ<i.length;KJ++){let EJ=i[KJ];if(O.format!==1023)if(LJ!==null)if(lJ){if(aJ)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ,0,0,EJ.width,EJ.height,LJ,EJ.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ,gJ,EJ.width,EJ.height,0,EJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ,0,0,EJ.width,EJ.height,LJ,OJ,EJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ,gJ,EJ.width,EJ.height,0,LJ,OJ,EJ.data)}}}else{if(i=O.mipmaps,lJ&&pJ){if(i.length>0)w++;let n=PJ(CJ[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,w,gJ,n.width,n.height)}for(let n=0;n<6;n++)if(GJ){if(lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,0,0,CJ[n].width,CJ[n].height,LJ,OJ,CJ[n].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,gJ,CJ[n].width,CJ[n].height,0,LJ,OJ,CJ[n].data);for(let KJ=0;KJ<i.length;KJ++){let dJ=i[KJ].image[n].image;if(lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ+1,0,0,dJ.width,dJ.height,LJ,OJ,dJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ+1,gJ,dJ.width,dJ.height,0,LJ,OJ,dJ.data)}}else{if(lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,0,0,LJ,OJ,CJ[n])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,gJ,LJ,OJ,CJ[n]);for(let KJ=0;KJ<i.length;KJ++){let EJ=i[KJ];if(lJ){if(aJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ+1,0,0,LJ,OJ,EJ.image[n])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+n,KJ+1,gJ,LJ,OJ,EJ.image[n])}}}if(F(O))E(J.TEXTURE_CUBE_MAP);if(r.__version=e.version,O.onUpdate)O.onUpdate(O)}k.__version=O.version}function y(k,O,j,u,e,r){let BJ=Y.convert(j.format,j.colorSpace),WJ=Y.convert(j.type),qJ=B(j.internalFormat,BJ,WJ,j.colorSpace);if(!Q.get(O).__hasExternalTextures){let GJ=Math.max(1,O.width>>r),CJ=Math.max(1,O.height>>r);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)Z.texImage3D(e,r,qJ,GJ,CJ,O.depth,0,BJ,WJ,null);else Z.texImage2D(e,r,qJ,GJ,CJ,0,BJ,WJ,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,k),YJ(O))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,u,e,Q.get(j).__webglTexture,0,RJ(O));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,u,e,Q.get(j).__webglTexture,r);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function d(k,O,j){if(J.bindRenderbuffer(J.RENDERBUFFER,k),O.depthBuffer&&!O.stencilBuffer){let u=J.DEPTH_COMPONENT24;if(j||YJ(O)){let e=O.depthTexture;if(e&&e.isDepthTexture){if(e.type===1015)u=J.DEPTH_COMPONENT32F;else if(e.type===1014)u=J.DEPTH_COMPONENT24}let r=RJ(O);if(YJ(O))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,r,u,O.width,O.height);else J.renderbufferStorageMultisample(J.RENDERBUFFER,r,u,O.width,O.height)}else J.renderbufferStorage(J.RENDERBUFFER,u,O.width,O.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.RENDERBUFFER,k)}else if(O.depthBuffer&&O.stencilBuffer){let u=RJ(O);if(j&&YJ(O)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,u,J.DEPTH24_STENCIL8,O.width,O.height);else if(YJ(O))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,u,J.DEPTH24_STENCIL8,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,J.DEPTH_STENCIL,O.width,O.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.RENDERBUFFER,k)}else{let u=O.textures;for(let e=0;e<u.length;e++){let r=u[e],BJ=Y.convert(r.format,r.colorSpace),WJ=Y.convert(r.type),qJ=B(r.internalFormat,BJ,WJ,r.colorSpace),fJ=RJ(O);if(j&&YJ(O)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,fJ,qJ,O.width,O.height);else if(YJ(O))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,fJ,qJ,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,qJ,O.width,O.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function t(k,O){if(O&&O.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,k),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");if(!Q.get(O.depthTexture).__webglTexture||O.depthTexture.image.width!==O.width||O.depthTexture.image.height!==O.height)O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0;f(O.depthTexture,0);let u=Q.get(O.depthTexture).__webglTexture,e=RJ(O);if(O.depthTexture.format===1026)if(YJ(O))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,u,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,u,0);else if(O.depthTexture.format===1027)if(YJ(O))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,u,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,u,0);else throw Error("Unknown depthTexture format")}function JJ(k){let O=Q.get(k),j=k.isWebGLCubeRenderTarget===!0;if(k.depthTexture&&!O.__autoAllocateDepthBuffer){if(j)throw Error("target.depthTexture not supported in Cube render targets");t(O.__webglFramebuffer,k)}else if(j){O.__webglDepthbuffer=[];for(let u=0;u<6;u++)Z.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[u]),O.__webglDepthbuffer[u]=J.createRenderbuffer(),d(O.__webglDepthbuffer[u],k,!1)}else Z.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer=J.createRenderbuffer(),d(O.__webglDepthbuffer,k,!1);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function VJ(k,O,j){let u=Q.get(k);if(O!==void 0)y(u.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(j!==void 0)JJ(k)}function A(k){let O=k.texture,j=Q.get(k),u=Q.get(O);k.addEventListener("dispose",v);let e=k.textures,r=k.isWebGLCubeRenderTarget===!0,BJ=e.length>1;if(!BJ){if(u.__webglTexture===void 0)u.__webglTexture=J.createTexture();u.__version=O.version,X.memory.textures++}if(r){j.__webglFramebuffer=[];for(let WJ=0;WJ<6;WJ++)if(O.mipmaps&&O.mipmaps.length>0){j.__webglFramebuffer[WJ]=[];for(let qJ=0;qJ<O.mipmaps.length;qJ++)j.__webglFramebuffer[WJ][qJ]=J.createFramebuffer()}else j.__webglFramebuffer[WJ]=J.createFramebuffer()}else{if(O.mipmaps&&O.mipmaps.length>0){j.__webglFramebuffer=[];for(let WJ=0;WJ<O.mipmaps.length;WJ++)j.__webglFramebuffer[WJ]=J.createFramebuffer()}else j.__webglFramebuffer=J.createFramebuffer();if(BJ)for(let WJ=0,qJ=e.length;WJ<qJ;WJ++){let fJ=Q.get(e[WJ]);if(fJ.__webglTexture===void 0)fJ.__webglTexture=J.createTexture(),X.memory.textures++}if(k.samples>0&&YJ(k)===!1){j.__webglMultisampledFramebuffer=J.createFramebuffer(),j.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let WJ=0;WJ<e.length;WJ++){let qJ=e[WJ];j.__webglColorRenderbuffer[WJ]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,j.__webglColorRenderbuffer[WJ]);let fJ=Y.convert(qJ.format,qJ.colorSpace),GJ=Y.convert(qJ.type),CJ=B(qJ.internalFormat,fJ,GJ,qJ.colorSpace,k.isXRRenderTarget===!0),mJ=RJ(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,mJ,CJ,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+WJ,J.RENDERBUFFER,j.__webglColorRenderbuffer[WJ])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)j.__webglDepthRenderbuffer=J.createRenderbuffer(),d(j.__webglDepthRenderbuffer,k,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(r){Z.bindTexture(J.TEXTURE_CUBE_MAP,u.__webglTexture),$J(J.TEXTURE_CUBE_MAP,O);for(let WJ=0;WJ<6;WJ++)if(O.mipmaps&&O.mipmaps.length>0)for(let qJ=0;qJ<O.mipmaps.length;qJ++)y(j.__webglFramebuffer[WJ][qJ],k,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+WJ,qJ);else y(j.__webglFramebuffer[WJ],k,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+WJ,0);if(F(O))E(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(BJ){for(let WJ=0,qJ=e.length;WJ<qJ;WJ++){let fJ=e[WJ],GJ=Q.get(fJ);if(Z.bindTexture(J.TEXTURE_2D,GJ.__webglTexture),$J(J.TEXTURE_2D,fJ),y(j.__webglFramebuffer,k,fJ,J.COLOR_ATTACHMENT0+WJ,J.TEXTURE_2D,0),F(fJ))E(J.TEXTURE_2D)}Z.unbindTexture()}else{let WJ=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)WJ=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(WJ,u.__webglTexture),$J(WJ,O),O.mipmaps&&O.mipmaps.length>0)for(let qJ=0;qJ<O.mipmaps.length;qJ++)y(j.__webglFramebuffer[qJ],k,O,J.COLOR_ATTACHMENT0,WJ,qJ);else y(j.__webglFramebuffer,k,O,J.COLOR_ATTACHMENT0,WJ,0);if(F(O))E(WJ);Z.unbindTexture()}if(k.depthBuffer)JJ(k)}function NJ(k){let O=k.textures;for(let j=0,u=O.length;j<u;j++){let e=O[j];if(F(e)){let r=k.isWebGLCubeRenderTarget?J.TEXTURE_CUBE_MAP:J.TEXTURE_2D,BJ=Q.get(e).__webglTexture;Z.bindTexture(r,BJ),E(r),Z.unbindTexture()}}}let QJ=[],kJ=[];function UJ(k){if(k.samples>0){if(YJ(k)===!1){let{textures:O,width:j,height:u}=k,e=J.COLOR_BUFFER_BIT,r=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,BJ=Q.get(k),WJ=O.length>1;if(WJ)for(let qJ=0;qJ<O.length;qJ++)Z.bindFramebuffer(J.FRAMEBUFFER,BJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+qJ,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,BJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+qJ,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,BJ.__webglMultisampledFramebuffer),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,BJ.__webglFramebuffer);for(let qJ=0;qJ<O.length;qJ++){if(k.resolveDepthBuffer){if(k.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(WJ){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,BJ.__webglColorRenderbuffer[qJ]);let fJ=Q.get(O[qJ]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,fJ,0)}if(J.blitFramebuffer(0,0,j,u,0,0,j,u,e,J.NEAREST),U===!0){if(QJ.length=0,kJ.length=0,QJ.push(J.COLOR_ATTACHMENT0+qJ),k.depthBuffer&&k.resolveDepthBuffer===!1)QJ.push(r),kJ.push(r),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,kJ);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,QJ)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),WJ)for(let qJ=0;qJ<O.length;qJ++){Z.bindFramebuffer(J.FRAMEBUFFER,BJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+qJ,J.RENDERBUFFER,BJ.__webglColorRenderbuffer[qJ]);let fJ=Q.get(O[qJ]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,BJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+qJ,J.TEXTURE_2D,fJ,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,BJ.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&U){let O=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[O])}}}function RJ(k){return Math.min(W.maxSamples,k.samples)}function YJ(k){let O=Q.get(k);return k.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function FJ(k){let O=X.render.frame;if(q.get(k)!==O)q.set(k,O),k.update()}function IJ(k,O){let{colorSpace:j,format:u,type:e}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return O;if(j!=="srgb-linear"&&j!=="")if(oJ.getTransfer(j)==="srgb"){if(u!==1023||e!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",j);return O}function PJ(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)K.width=k.naturalWidth||k.width,K.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)K.width=k.displayWidth,K.height=k.displayHeight;else K.width=k.width,K.height=k.height;return K}this.allocateTextureUnit=p,this.resetTextureUnits=z,this.setTexture2D=f,this.setTexture2DArray=l,this.setTexture3D=s,this.setTextureCube=o,this.rebindTextures=VJ,this.setupRenderTarget=A,this.updateRenderTargetMipmap=NJ,this.updateMultisampleRenderTarget=UJ,this.setupDepthRenderbuffer=JJ,this.setupFrameBufferTexture=y,this.useMultisampledRTT=YJ}function bY(J,$){function Z(Q,W=""){let Y,X=oJ.getTransfer(W);if(Q===1009)return J.UNSIGNED_BYTE;if(Q===1017)return J.UNSIGNED_SHORT_4_4_4_4;if(Q===1018)return J.UNSIGNED_SHORT_5_5_5_1;if(Q===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if(Q===1010)return J.BYTE;if(Q===1011)return J.SHORT;if(Q===1012)return J.UNSIGNED_SHORT;if(Q===1013)return J.INT;if(Q===1014)return J.UNSIGNED_INT;if(Q===1015)return J.FLOAT;if(Q===1016)return J.HALF_FLOAT;if(Q===1021)return J.ALPHA;if(Q===1022)return J.RGB;if(Q===1023)return J.RGBA;if(Q===1024)return J.LUMINANCE;if(Q===1025)return J.LUMINANCE_ALPHA;if(Q===1026)return J.DEPTH_COMPONENT;if(Q===1027)return J.DEPTH_STENCIL;if(Q===1028)return J.RED;if(Q===1029)return J.RED_INTEGER;if(Q===1030)return J.RG;if(Q===1031)return J.RG_INTEGER;if(Q===1033)return J.RGBA_INTEGER;if(Q===33776||Q===33777||Q===33778||Q===33779)if(X==="srgb")if(Y=$.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if(Q===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Q===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Q===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Q===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=$.get("WEBGL_compressed_texture_s3tc"),Y!==null){if(Q===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Q===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Q===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Q===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Q===35840||Q===35841||Q===35842||Q===35843)if(Y=$.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if(Q===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Q===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Q===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Q===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Q===36196||Q===37492||Q===37496)if(Y=$.get("WEBGL_compressed_texture_etc"),Y!==null){if(Q===36196||Q===37492)return X==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if(Q===37496)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Q===37808||Q===37809||Q===37810||Q===37811||Q===37812||Q===37813||Q===37814||Q===37815||Q===37816||Q===37817||Q===37818||Q===37819||Q===37820||Q===37821)if(Y=$.get("WEBGL_compressed_texture_astc"),Y!==null){if(Q===37808)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Q===37809)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Q===37810)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Q===37811)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Q===37812)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Q===37813)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Q===37814)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Q===37815)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Q===37816)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Q===37817)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Q===37818)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Q===37819)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Q===37820)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Q===37821)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Q===36492||Q===36494||Q===36495)if(Y=$.get("EXT_texture_compression_bptc"),Y!==null){if(Q===36492)return X==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Q===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Q===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Q===36283||Q===36284||Q===36285||Q===36286)if(Y=$.get("EXT_texture_compression_rgtc"),Y!==null){if(Q===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if(Q===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Q===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Q===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Q===1020)return J.UNSIGNED_INT_24_8;return J[Q]!==void 0?J[Q]:null}return{convert:Z}}class F$ extends k0{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class a0 extends H0{constructor(){super();this.isGroup=!0,this.type="Group"}}var gY={type:"move"};class A7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new a0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new a0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new a0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let $=this._hand;if($)for(let Z of J.hand.values())this._getHandJoint($,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,$,Z){let Q=null,W=null,Y=null,X=this._targetRay,H=this._grip,U=this._hand;if(J&&$.session.visibilityState!=="visible-blurred"){if(U&&J.hand){Y=!0;for(let N of J.hand.values()){let R=$.getJointPose(N,Z),F=this._getHandJoint(U,N);if(R!==null)F.matrix.fromArray(R.transform.matrix),F.matrix.decompose(F.position,F.rotation,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=R.radius;F.visible=R!==null}let K=U.joints["index-finger-tip"],q=U.joints["thumb-tip"],G=K.position.distanceTo(q.position),V=0.02,D=0.005;if(U.inputState.pinching&&G>V+D)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&G<=V-D)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(W=$.getPose(J.gripSpace,Z),W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1}}if(X!==null){if(Q=$.getPose(J.targetRaySpace,Z),Q===null&&W!==null)Q=W;if(Q!==null){if(X.matrix.fromArray(Q.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,Q.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Q.linearVelocity);else X.hasLinearVelocity=!1;if(Q.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Q.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(gY)}}}if(X!==null)X.visible=Q!==null;if(H!==null)H.visible=W!==null;if(U!==null)U.visible=Y!==null;return this}_getHandJoint(J,$){if(J.joints[$.jointName]===void 0){let Z=new a0;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[$.jointName]=Z,J.add(Z)}return J.joints[$.jointName]}}var pY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mY=`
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

}`;class D${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,$,Z){if(this.texture===null){let Q=new O0,W=J.properties.get(Q);if(W.__webglTexture=$.texture,$.depthNear!=Z.depthNear||$.depthFar!=Z.depthFar)this.depthNear=$.depthNear,this.depthFar=$.depthFar;this.texture=Q}}render(J,$){if(this.texture!==null){if(this.mesh===null){let Z=$.cameras[0].viewport,Q=new p0({vertexShader:pY,fragmentShader:mY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new B0(new f7(20,20),Q)}J.render(this.mesh,$)}}reset(){this.texture=null,this.mesh=null}}class O$ extends K6{constructor(J,$){super();let Z=this,Q=null,W=1,Y=null,X="local-floor",H=1,U=null,K=null,q=null,G=null,V=null,D=null,N=new D$,R=$.getContextAttributes(),F=null,E=null,B=[],C=[],_=new xJ,v=null,I=new k0;I.layers.enable(1),I.viewport=new eJ;let P=new k0;P.layers.enable(2),P.viewport=new eJ;let a=[I,P],L=new F$;L.layers.enable(1),L.layers.enable(2);let z=null,p=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let y=B[c];if(y===void 0)y=new A7,B[c]=y;return y.getTargetRaySpace()},this.getControllerGrip=function(c){let y=B[c];if(y===void 0)y=new A7,B[c]=y;return y.getGripSpace()},this.getHand=function(c){let y=B[c];if(y===void 0)y=new A7,B[c]=y;return y.getHandSpace()};function m(c){let y=C.indexOf(c.inputSource);if(y===-1)return;let d=B[y];if(d!==void 0)d.update(c.inputSource,c.frame,U||Y),d.dispatchEvent({type:c.type,data:c.inputSource})}function f(){Q.removeEventListener("select",m),Q.removeEventListener("selectstart",m),Q.removeEventListener("selectend",m),Q.removeEventListener("squeeze",m),Q.removeEventListener("squeezestart",m),Q.removeEventListener("squeezeend",m),Q.removeEventListener("end",f),Q.removeEventListener("inputsourceschange",l);for(let c=0;c<B.length;c++){let y=C[c];if(y===null)continue;C[c]=null,B[c].disconnect(y)}z=null,p=null,N.reset(),J.setRenderTarget(F),V=null,G=null,q=null,Q=null,E=null,hJ.stop(),Z.isPresenting=!1,J.setPixelRatio(v),J.setSize(_.width,_.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(W=c,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(X=c,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||Y},this.setReferenceSpace=function(c){U=c},this.getBaseLayer=function(){return G!==null?G:V},this.getBinding=function(){return q},this.getFrame=function(){return D},this.getSession=function(){return Q},this.setSession=async function(c){if(Q=c,Q!==null){if(F=J.getRenderTarget(),Q.addEventListener("select",m),Q.addEventListener("selectstart",m),Q.addEventListener("selectend",m),Q.addEventListener("squeeze",m),Q.addEventListener("squeezestart",m),Q.addEventListener("squeezeend",m),Q.addEventListener("end",f),Q.addEventListener("inputsourceschange",l),R.xrCompatible!==!0)await $.makeXRCompatible();if(v=J.getPixelRatio(),J.getSize(_),Q.renderState.layers===void 0){let y={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};V=new XRWebGLLayer(Q,$,y),Q.updateRenderState({baseLayer:V}),J.setPixelRatio(1),J.setSize(V.framebufferWidth,V.framebufferHeight,!1),E=new r0(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let y=null,d=null,t=null;if(R.depth)t=R.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,y=R.stencil?1027:1026,d=R.stencil?1020:1014;let JJ={colorFormat:$.RGBA8,depthFormat:t,scaleFactor:W};q=new XRWebGLBinding(Q,$),G=q.createProjectionLayer(JJ),Q.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),E=new r0(G.textureWidth,G.textureHeight,{format:1023,type:1009,depthTexture:new S8(G.textureWidth,G.textureHeight,d,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(H),U=null,Y=await Q.requestReferenceSpace(X),hJ.setContext(Q),hJ.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Q!==null)return Q.environmentBlendMode};function l(c){for(let y=0;y<c.removed.length;y++){let d=c.removed[y],t=C.indexOf(d);if(t>=0)C[t]=null,B[t].disconnect(d)}for(let y=0;y<c.added.length;y++){let d=c.added[y],t=C.indexOf(d);if(t===-1){for(let VJ=0;VJ<B.length;VJ++)if(VJ>=C.length){C.push(d),t=VJ;break}else if(C[VJ]===null){C[VJ]=d,t=VJ;break}if(t===-1)break}let JJ=B[t];if(JJ)JJ.connect(d)}}let s=new T,o=new T;function DJ(c,y,d){s.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(d.matrixWorld);let t=s.distanceTo(o),JJ=y.projectionMatrix.elements,VJ=d.projectionMatrix.elements,A=JJ[14]/(JJ[10]-1),NJ=JJ[14]/(JJ[10]+1),QJ=(JJ[9]+1)/JJ[5],kJ=(JJ[9]-1)/JJ[5],UJ=(JJ[8]-1)/JJ[0],RJ=(VJ[8]+1)/VJ[0],YJ=A*UJ,FJ=A*RJ,IJ=t/(-UJ+RJ),PJ=IJ*-UJ;y.matrixWorld.decompose(c.position,c.quaternion,c.scale),c.translateX(PJ),c.translateZ(IJ),c.matrixWorld.compose(c.position,c.quaternion,c.scale),c.matrixWorldInverse.copy(c.matrixWorld).invert();let k=A+IJ,O=NJ+IJ,j=YJ-PJ,u=FJ+(t-PJ),e=QJ*NJ/O*k,r=kJ*NJ/O*k;c.projectionMatrix.makePerspective(j,u,e,r,k,O),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}function b(c,y){if(y===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(y.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if(Q===null)return;if(N.texture!==null)c.near=N.depthNear,c.far=N.depthFar;if(L.near=P.near=I.near=c.near,L.far=P.far=I.far=c.far,z!==L.near||p!==L.far)Q.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,p=L.far,I.near=z,I.far=p,P.near=z,P.far=p,I.updateProjectionMatrix(),P.updateProjectionMatrix(),c.updateProjectionMatrix();let y=c.parent,d=L.cameras;b(L,y);for(let t=0;t<d.length;t++)b(d[t],y);if(d.length===2)DJ(L,I,P);else L.projectionMatrix.copy(I.projectionMatrix);ZJ(c,L,y)};function ZJ(c,y,d){if(d===null)c.matrix.copy(y.matrixWorld);else c.matrix.copy(d.matrixWorld),c.matrix.invert(),c.matrix.multiply(y.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(y.projectionMatrix),c.projectionMatrixInverse.copy(y.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=s6*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(G===null&&V===null)return;return H},this.setFoveation=function(c){if(H=c,G!==null)G.fixedFoveation=c;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=c},this.hasDepthSensing=function(){return N.texture!==null};let $J=null;function _J(c,y){if(K=y.getViewerPose(U||Y),D=y,K!==null){let d=K.views;if(V!==null)J.setRenderTargetFramebuffer(E,V.framebuffer),J.setRenderTarget(E);let t=!1;if(d.length!==L.cameras.length)L.cameras.length=0,t=!0;for(let VJ=0;VJ<d.length;VJ++){let A=d[VJ],NJ=null;if(V!==null)NJ=V.getViewport(A);else{let kJ=q.getViewSubImage(G,A);if(NJ=kJ.viewport,VJ===0)J.setRenderTargetTextures(E,kJ.colorTexture,G.ignoreDepthValues?void 0:kJ.depthStencilTexture),J.setRenderTarget(E)}let QJ=a[VJ];if(QJ===void 0)QJ=new k0,QJ.layers.enable(VJ),QJ.viewport=new eJ,a[VJ]=QJ;if(QJ.matrix.fromArray(A.transform.matrix),QJ.matrix.decompose(QJ.position,QJ.quaternion,QJ.scale),QJ.projectionMatrix.fromArray(A.projectionMatrix),QJ.projectionMatrixInverse.copy(QJ.projectionMatrix).invert(),QJ.viewport.set(NJ.x,NJ.y,NJ.width,NJ.height),VJ===0)L.matrix.copy(QJ.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(t===!0)L.cameras.push(QJ)}let JJ=Q.enabledFeatures;if(JJ&&JJ.includes("depth-sensing")){let VJ=q.getDepthInformation(d[0]);if(VJ&&VJ.isValid&&VJ.texture)N.init(J,VJ,Q.renderState)}}for(let d=0;d<B.length;d++){let t=C[d],JJ=B[d];if(t!==null&&JJ!==void 0)JJ.update(t,y,U||Y)}if(N.render(J,L),$J)$J(c,y);if(y.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:y});D=null}let hJ=new $$;hJ.setAnimationLoop(_J),this.setAnimationLoop=function(c){$J=c},this.dispose=function(){}}}var Y6=new f0,lY=new uJ;function dY(J,$){function Z(F,E){if(F.matrixAutoUpdate===!0)F.updateMatrix();E.value.copy(F.matrix)}function Q(F,E){if(E.color.getRGB(F.fogColor.value,t9(J)),E.isFog)F.fogNear.value=E.near,F.fogFar.value=E.far;else if(E.isFogExp2)F.fogDensity.value=E.density}function W(F,E,B,C,_){if(E.isMeshBasicMaterial)Y(F,E);else if(E.isMeshLambertMaterial)Y(F,E);else if(E.isMeshToonMaterial)Y(F,E),G(F,E);else if(E.isMeshPhongMaterial)Y(F,E),q(F,E);else if(E.isMeshStandardMaterial){if(Y(F,E),V(F,E),E.isMeshPhysicalMaterial)D(F,E,_)}else if(E.isMeshMatcapMaterial)Y(F,E),N(F,E);else if(E.isMeshDepthMaterial)Y(F,E);else if(E.isMeshDistanceMaterial)Y(F,E),R(F,E);else if(E.isMeshNormalMaterial)Y(F,E);else if(E.isLineBasicMaterial){if(X(F,E),E.isLineDashedMaterial)H(F,E)}else if(E.isPointsMaterial)U(F,E,B,C);else if(E.isSpriteMaterial)K(F,E);else if(E.isShadowMaterial)F.color.value.copy(E.color),F.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function Y(F,E){if(F.opacity.value=E.opacity,E.color)F.diffuse.value.copy(E.color);if(E.emissive)F.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)F.map.value=E.map,Z(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,Z(E.alphaMap,F.alphaMapTransform);if(E.bumpMap){if(F.bumpMap.value=E.bumpMap,Z(E.bumpMap,F.bumpMapTransform),F.bumpScale.value=E.bumpScale,E.side===1)F.bumpScale.value*=-1}if(E.normalMap){if(F.normalMap.value=E.normalMap,Z(E.normalMap,F.normalMapTransform),F.normalScale.value.copy(E.normalScale),E.side===1)F.normalScale.value.negate()}if(E.displacementMap)F.displacementMap.value=E.displacementMap,Z(E.displacementMap,F.displacementMapTransform),F.displacementScale.value=E.displacementScale,F.displacementBias.value=E.displacementBias;if(E.emissiveMap)F.emissiveMap.value=E.emissiveMap,Z(E.emissiveMap,F.emissiveMapTransform);if(E.specularMap)F.specularMap.value=E.specularMap,Z(E.specularMap,F.specularMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest;let B=$.get(E),C=B.envMap,_=B.envMapRotation;if(C){if(F.envMap.value=C,Y6.copy(_),Y6.x*=-1,Y6.y*=-1,Y6.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)Y6.y*=-1,Y6.z*=-1;F.envMapRotation.value.setFromMatrix4(lY.makeRotationFromEuler(Y6)),F.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,F.reflectivity.value=E.reflectivity,F.ior.value=E.ior,F.refractionRatio.value=E.refractionRatio}if(E.lightMap){F.lightMap.value=E.lightMap;let v=J._useLegacyLights===!0?Math.PI:1;F.lightMapIntensity.value=E.lightMapIntensity*v,Z(E.lightMap,F.lightMapTransform)}if(E.aoMap)F.aoMap.value=E.aoMap,F.aoMapIntensity.value=E.aoMapIntensity,Z(E.aoMap,F.aoMapTransform)}function X(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,E.map)F.map.value=E.map,Z(E.map,F.mapTransform)}function H(F,E){F.dashSize.value=E.dashSize,F.totalSize.value=E.dashSize+E.gapSize,F.scale.value=E.scale}function U(F,E,B,C){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.size.value=E.size*B,F.scale.value=C*0.5,E.map)F.map.value=E.map,Z(E.map,F.uvTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,Z(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function K(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.rotation.value=E.rotation,E.map)F.map.value=E.map,Z(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,Z(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function q(F,E){F.specular.value.copy(E.specular),F.shininess.value=Math.max(E.shininess,0.0001)}function G(F,E){if(E.gradientMap)F.gradientMap.value=E.gradientMap}function V(F,E){if(F.metalness.value=E.metalness,E.metalnessMap)F.metalnessMap.value=E.metalnessMap,Z(E.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=E.roughness,E.roughnessMap)F.roughnessMap.value=E.roughnessMap,Z(E.roughnessMap,F.roughnessMapTransform);if(E.envMap)F.envMapIntensity.value=E.envMapIntensity}function D(F,E,B){if(F.ior.value=E.ior,E.sheen>0){if(F.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),F.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)F.sheenColorMap.value=E.sheenColorMap,Z(E.sheenColorMap,F.sheenColorMapTransform);if(E.sheenRoughnessMap)F.sheenRoughnessMap.value=E.sheenRoughnessMap,Z(E.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(F.clearcoat.value=E.clearcoat,F.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)F.clearcoatMap.value=E.clearcoatMap,Z(E.clearcoatMap,F.clearcoatMapTransform);if(E.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,Z(E.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(F.clearcoatNormalMap.value=E.clearcoatNormalMap,Z(E.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===1)F.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)F.dispersion.value=E.dispersion;if(E.iridescence>0){if(F.iridescence.value=E.iridescence,F.iridescenceIOR.value=E.iridescenceIOR,F.iridescenceThicknessMinimum.value=E.iridescenceThicknessRange[0],F.iridescenceThicknessMaximum.value=E.iridescenceThicknessRange[1],E.iridescenceMap)F.iridescenceMap.value=E.iridescenceMap,Z(E.iridescenceMap,F.iridescenceMapTransform);if(E.iridescenceThicknessMap)F.iridescenceThicknessMap.value=E.iridescenceThicknessMap,Z(E.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(E.transmission>0){if(F.transmission.value=E.transmission,F.transmissionSamplerMap.value=B.texture,F.transmissionSamplerSize.value.set(B.width,B.height),E.transmissionMap)F.transmissionMap.value=E.transmissionMap,Z(E.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=E.thickness,E.thicknessMap)F.thicknessMap.value=E.thicknessMap,Z(E.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=E.attenuationDistance,F.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(F.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)F.anisotropyMap.value=E.anisotropyMap,Z(E.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=E.specularIntensity,F.specularColor.value.copy(E.specularColor),E.specularColorMap)F.specularColorMap.value=E.specularColorMap,Z(E.specularColorMap,F.specularColorMapTransform);if(E.specularIntensityMap)F.specularIntensityMap.value=E.specularIntensityMap,Z(E.specularIntensityMap,F.specularIntensityMapTransform)}function N(F,E){if(E.matcap)F.matcap.value=E.matcap}function R(F,E){let B=$.get(E).light;F.referencePosition.value.setFromMatrixPosition(B.matrixWorld),F.nearDistance.value=B.shadow.camera.near,F.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Q,refreshMaterialUniforms:W}}function uY(J,$,Z,Q){let W={},Y={},X=[],H=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function U(B,C){let _=C.program;Q.uniformBlockBinding(B,_)}function K(B,C){let _=W[B.id];if(_===void 0)N(B),_=q(B),W[B.id]=_,B.addEventListener("dispose",F);let v=C.program;Q.updateUBOMapping(B,v);let I=$.render.frame;if(Y[B.id]!==I)V(B),Y[B.id]=I}function q(B){let C=G();B.__bindingPointIndex=C;let _=J.createBuffer(),v=B.__size,I=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,v,I),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,C,_),_}function G(){for(let B=0;B<H;B++)if(X.indexOf(B)===-1)return X.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(B){let C=W[B.id],_=B.uniforms,v=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let I=0,P=_.length;I<P;I++){let a=Array.isArray(_[I])?_[I]:[_[I]];for(let L=0,z=a.length;L<z;L++){let p=a[L];if(D(p,I,L,v)===!0){let m=p.__offset,f=Array.isArray(p.value)?p.value:[p.value],l=0;for(let s=0;s<f.length;s++){let o=f[s],DJ=R(o);if(typeof o==="number"||typeof o==="boolean")p.__data[0]=o,J.bufferSubData(J.UNIFORM_BUFFER,m+l,p.__data);else if(o.isMatrix3)p.__data[0]=o.elements[0],p.__data[1]=o.elements[1],p.__data[2]=o.elements[2],p.__data[3]=0,p.__data[4]=o.elements[3],p.__data[5]=o.elements[4],p.__data[6]=o.elements[5],p.__data[7]=0,p.__data[8]=o.elements[6],p.__data[9]=o.elements[7],p.__data[10]=o.elements[8],p.__data[11]=0;else o.toArray(p.__data,l),l+=DJ.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,m,p.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(B,C,_,v){let I=B.value,P=C+"_"+_;if(v[P]===void 0){if(typeof I==="number"||typeof I==="boolean")v[P]=I;else v[P]=I.clone();return!0}else{let a=v[P];if(typeof I==="number"||typeof I==="boolean"){if(a!==I)return v[P]=I,!0}else if(a.equals(I)===!1)return a.copy(I),!0}return!1}function N(B){let C=B.uniforms,_=0,v=16;for(let P=0,a=C.length;P<a;P++){let L=Array.isArray(C[P])?C[P]:[C[P]];for(let z=0,p=L.length;z<p;z++){let m=L[z],f=Array.isArray(m.value)?m.value:[m.value];for(let l=0,s=f.length;l<s;l++){let o=f[l],DJ=R(o),b=_%v;if(b!==0&&v-b<DJ.boundary)_+=v-b;m.__data=new Float32Array(DJ.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=_,_+=DJ.storage}}}let I=_%v;if(I>0)_+=v-I;return B.__size=_,B.__cache={},this}function R(B){let C={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")C.boundary=4,C.storage=4;else if(B.isVector2)C.boundary=8,C.storage=8;else if(B.isVector3||B.isColor)C.boundary=16,C.storage=12;else if(B.isVector4)C.boundary=16,C.storage=16;else if(B.isMatrix3)C.boundary=48,C.storage=48;else if(B.isMatrix4)C.boundary=64,C.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return C}function F(B){let C=B.target;C.removeEventListener("dispose",F);let _=X.indexOf(C.__bindingPointIndex);X.splice(_,1),J.deleteBuffer(W[C.id]),delete W[C.id],delete Y[C.id]}function E(){for(let B in W)J.deleteBuffer(W[B]);X=[],W={},Y={}}return{bind:U,update:K,dispose:E}}class f8{constructor(J={}){let{canvas:$=t$(),context:Z=null,depth:Q=!0,stencil:W=!1,alpha:Y=!1,antialias:X=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:U=!1,powerPreference:K="default",failIfMajorPerformanceCaveat:q=!1}=J;this.isWebGLRenderer=!0;let G;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=Z.getContextAttributes().alpha}else G=Y;let V=new Uint32Array(4),D=new Int32Array(4),N=null,R=null,F=[],E=[];this.domElement=$,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let B=this,C=!1,_=0,v=0,I=null,P=-1,a=null,L=new eJ,z=new eJ,p=null,m=new AJ(0),f=0,l=$.width,s=$.height,o=1,DJ=null,b=null,ZJ=new eJ(0,0,l,s),$J=new eJ(0,0,l,s),_J=!1,hJ=new S7,c=!1,y=!1,d=new uJ,t=new T,JJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function VJ(){return I===null?o:1}let A=Z;function NJ(M,S){return $.getContext(M,S)}try{let M={alpha:!0,depth:Q,stencil:W,antialias:X,premultipliedAlpha:H,preserveDrawingBuffer:U,powerPreference:K,failIfMajorPerformanceCaveat:q};if("setAttribute"in $)$.setAttribute("data-engine","three.js r164");if($.addEventListener("webglcontextlost",aJ,!1),$.addEventListener("webglcontextrestored",w,!1),$.addEventListener("webglcontextcreationerror",i,!1),A===null){if(A=NJ("webgl2",M),A===null)if(NJ("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let QJ,kJ,UJ,RJ,YJ,FJ,IJ,PJ,k,O,j,u,e,r,BJ,WJ,qJ,fJ,GJ,CJ,mJ,LJ,OJ,gJ;function lJ(){QJ=new UW(A),QJ.init(),LJ=new bY(A,QJ),kJ=new QW(A,QJ,J,LJ),UJ=new xY(A),RJ=new VW(A),YJ=new CY,FJ=new hY(A,QJ,UJ,YJ,kJ,LJ,RJ),IJ=new YW(B),PJ=new KW(B),k=new M5(A),OJ=new $W(A,k),O=new qW(A,k,RJ,OJ),j=new FW(A,O,k,RJ),GJ=new EW(A,kJ,FJ),WJ=new WW(YJ),u=new IY(B,IJ,PJ,QJ,kJ,OJ,WJ),e=new dY(B,YJ),r=new _Y,BJ=new fY(QJ),fJ=new JW(B,IJ,PJ,UJ,j,G,H),qJ=new jY(B,j,kJ),gJ=new uY(A,RJ,kJ,UJ),CJ=new ZW(A,QJ,RJ),mJ=new GW(A,QJ,RJ),RJ.programs=u.programs,B.capabilities=kJ,B.extensions=QJ,B.properties=YJ,B.renderLists=r,B.shadowMap=qJ,B.state=UJ,B.info=RJ}lJ();let pJ=new O$(B,A);this.xr=pJ,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=QJ.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=QJ.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return o},this.setPixelRatio=function(M){if(M===void 0)return;o=M,this.setSize(l,s,!1)},this.getSize=function(M){return M.set(l,s)},this.setSize=function(M,S,g=!0){if(pJ.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(l=M,s=S,$.width=Math.floor(M*o),$.height=Math.floor(S*o),g===!0)$.style.width=M+"px",$.style.height=S+"px";this.setViewport(0,0,M,S)},this.getDrawingBufferSize=function(M){return M.set(l*o,s*o).floor()},this.setDrawingBufferSize=function(M,S,g){l=M,s=S,o=g,$.width=Math.floor(M*g),$.height=Math.floor(S*g),this.setViewport(0,0,M,S)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(ZJ)},this.setViewport=function(M,S,g,x){if(M.isVector4)ZJ.set(M.x,M.y,M.z,M.w);else ZJ.set(M,S,g,x);UJ.viewport(L.copy(ZJ).multiplyScalar(o).round())},this.getScissor=function(M){return M.copy($J)},this.setScissor=function(M,S,g,x){if(M.isVector4)$J.set(M.x,M.y,M.z,M.w);else $J.set(M,S,g,x);UJ.scissor(z.copy($J).multiplyScalar(o).round())},this.getScissorTest=function(){return _J},this.setScissorTest=function(M){UJ.setScissorTest(_J=M)},this.setOpaqueSort=function(M){DJ=M},this.setTransparentSort=function(M){b=M},this.getClearColor=function(M){return M.copy(fJ.getClearColor())},this.setClearColor=function(){fJ.setClearColor.apply(fJ,arguments)},this.getClearAlpha=function(){return fJ.getClearAlpha()},this.setClearAlpha=function(){fJ.setClearAlpha.apply(fJ,arguments)},this.clear=function(M=!0,S=!0,g=!0){let x=0;if(M){let h=!1;if(I!==null){let HJ=I.texture.format;h=HJ===1033||HJ===1031||HJ===1029}if(h){let HJ=I.texture.type,MJ=HJ===1009||HJ===1014||HJ===1012||HJ===1020||HJ===1017||HJ===1018,zJ=fJ.getClearColor(),wJ=fJ.getClearAlpha(),TJ=zJ.r,yJ=zJ.g,bJ=zJ.b;if(MJ)V[0]=TJ,V[1]=yJ,V[2]=bJ,V[3]=wJ,A.clearBufferuiv(A.COLOR,0,V);else D[0]=TJ,D[1]=yJ,D[2]=bJ,D[3]=wJ,A.clearBufferiv(A.COLOR,0,D)}else x|=A.COLOR_BUFFER_BIT}if(S)x|=A.DEPTH_BUFFER_BIT;if(g)x|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){$.removeEventListener("webglcontextlost",aJ,!1),$.removeEventListener("webglcontextrestored",w,!1),$.removeEventListener("webglcontextcreationerror",i,!1),r.dispose(),BJ.dispose(),YJ.dispose(),IJ.dispose(),PJ.dispose(),j.dispose(),OJ.dispose(),gJ.dispose(),u.dispose(),pJ.dispose(),pJ.removeEventListener("sessionstart",K0),pJ.removeEventListener("sessionend",nJ),E0.stop()};function aJ(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function w(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=RJ.autoReset,S=qJ.enabled,g=qJ.autoUpdate,x=qJ.needsUpdate,h=qJ.type;lJ(),RJ.autoReset=M,qJ.enabled=S,qJ.autoUpdate=g,qJ.needsUpdate=x,qJ.type=h}function i(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function n(M){let S=M.target;S.removeEventListener("dispose",n),KJ(S)}function KJ(M){EJ(M),YJ.remove(M)}function EJ(M){let S=YJ.get(M).programs;if(S!==void 0){if(S.forEach(function(g){u.releaseProgram(g)}),M.isShaderMaterial)u.releaseShaderCache(M)}}this.renderBufferDirect=function(M,S,g,x,h,HJ){if(S===null)S=JJ;let MJ=h.isMesh&&h.matrixWorld.determinant()<0,zJ=f$(M,S,g,x,h);UJ.setMaterial(x,MJ);let wJ=g.index,TJ=1;if(x.wireframe===!0){if(wJ=O.getWireframeAttribute(g),wJ===void 0)return;TJ=2}let yJ=g.drawRange,bJ=g.attributes.position,$0=yJ.start*TJ,U0=(yJ.start+yJ.count)*TJ;if(HJ!==null)$0=Math.max($0,HJ.start*TJ),U0=Math.min(U0,(HJ.start+HJ.count)*TJ);if(wJ!==null)$0=Math.max($0,0),U0=Math.min(U0,wJ.count);else if(bJ!==void 0&&bJ!==null)$0=Math.max($0,0),U0=Math.min(U0,bJ.count);let R0=U0-$0;if(R0<0||R0===1/0)return;OJ.setup(h,x,zJ,g,wJ);let v0,cJ=CJ;if(wJ!==null)v0=k.get(wJ),cJ=mJ,cJ.setIndex(v0);if(h.isMesh)if(x.wireframe===!0)UJ.setLineWidth(x.wireframeLinewidth*VJ()),cJ.setMode(A.LINES);else cJ.setMode(A.TRIANGLES);else if(h.isLine){let SJ=x.linewidth;if(SJ===void 0)SJ=1;if(UJ.setLineWidth(SJ*VJ()),h.isLineSegments)cJ.setMode(A.LINES);else if(h.isLineLoop)cJ.setMode(A.LINE_LOOP);else cJ.setMode(A.LINE_STRIP)}else if(h.isPoints)cJ.setMode(A.POINTS);else if(h.isSprite)cJ.setMode(A.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)cJ.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else cJ.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)cJ.renderInstances($0,R0,h.count);else if(g.isInstancedBufferGeometry){let SJ=g._maxInstanceCount!==void 0?g._maxInstanceCount:1/0,h6=Math.min(g.instanceCount,SJ);cJ.renderInstances($0,R0,h6)}else cJ.render($0,R0)};function dJ(M,S,g){if(M.transparent===!0&&M.side===2&&M.forceSinglePass===!1)M.side=1,M.needsUpdate=!0,W7(M,S,g),M.side=0,M.needsUpdate=!0,W7(M,S,g),M.side=2;else W7(M,S,g)}this.compile=function(M,S,g=null){if(g===null)g=M;if(R=BJ.get(g),R.init(S),E.push(R),g.traverseVisible(function(h){if(h.isLight&&h.layers.test(S.layers)){if(R.pushLight(h),h.castShadow)R.pushShadow(h)}}),M!==g)M.traverseVisible(function(h){if(h.isLight&&h.layers.test(S.layers)){if(R.pushLight(h),h.castShadow)R.pushShadow(h)}});R.setupLights(B._useLegacyLights);let x=new Set;return M.traverse(function(h){let HJ=h.material;if(HJ)if(Array.isArray(HJ))for(let MJ=0;MJ<HJ.length;MJ++){let zJ=HJ[MJ];dJ(zJ,g,h),x.add(zJ)}else dJ(HJ,g,h),x.add(HJ)}),E.pop(),R=null,x},this.compileAsync=function(M,S,g=null){let x=this.compile(M,S,g);return new Promise((h)=>{function HJ(){if(x.forEach(function(MJ){if(YJ.get(MJ).currentProgram.isReady())x.delete(MJ)}),x.size===0){h(M);return}setTimeout(HJ,10)}if(QJ.get("KHR_parallel_shader_compile")!==null)HJ();else setTimeout(HJ,10)})};let iJ=null;function J0(M){if(iJ)iJ(M)}function K0(){E0.stop()}function nJ(){E0.start()}let E0=new $$;if(E0.setAnimationLoop(J0),typeof self<"u")E0.setContext(self);this.setAnimationLoop=function(M){iJ=M,pJ.setAnimationLoop(M),M===null?E0.stop():E0.start()},pJ.addEventListener("sessionstart",K0),pJ.addEventListener("sessionend",nJ),this.render=function(M,S){if(S!==void 0&&S.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(pJ.enabled===!0&&pJ.isPresenting===!0){if(pJ.cameraAutoUpdate===!0)pJ.updateCamera(S);S=pJ.getCamera()}if(M.isScene===!0)M.onBeforeRender(B,M,S,I);if(R=BJ.get(M,E.length),R.init(S),E.push(R),d.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),hJ.setFromProjectionMatrix(d),y=this.localClippingEnabled,c=WJ.init(this.clippingPlanes,y),N=r.get(M,F.length),N.init(),F.push(N),A0(M,S,0,B.sortObjects),N.finish(),B.sortObjects===!0)N.sort(DJ,b);let g=pJ.enabled===!1||pJ.isPresenting===!1||pJ.hasDepthSensing()===!1;if(g)fJ.addToRenderList(N,M);if(this.info.render.frame++,c===!0)WJ.beginShadows();let x=R.state.shadowsArray;if(qJ.render(x,M,S),c===!0)WJ.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:h,transmissive:HJ}=N;if(R.setupLights(B._useLegacyLights),S.isArrayCamera){let MJ=S.cameras;if(HJ.length>0)for(let zJ=0,wJ=MJ.length;zJ<wJ;zJ++){let TJ=MJ[zJ];l8(h,HJ,M,TJ)}if(g)fJ.render(M);for(let zJ=0,wJ=MJ.length;zJ<wJ;zJ++){let TJ=MJ[zJ];m8(N,M,TJ,TJ.viewport)}}else{if(HJ.length>0)l8(h,HJ,M,S);if(g)fJ.render(M);m8(N,M,S)}if(I!==null)FJ.updateMultisampleRenderTarget(I),FJ.updateRenderTargetMipmap(I);if(M.isScene===!0)M.onAfterRender(B,M,S);if(OJ.resetDefaultState(),P=-1,a=null,E.pop(),E.length>0){if(R=E[E.length-1],c===!0)WJ.setGlobalState(B.clippingPlanes,R.state.camera)}else R=null;if(F.pop(),F.length>0)N=F[F.length-1];else N=null};function A0(M,S,g,x){if(M.visible===!1)return;if(M.layers.test(S.layers)){if(M.isGroup)g=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(S)}else if(M.isLight){if(R.pushLight(M),M.castShadow)R.pushShadow(M)}else if(M.isSprite){if(!M.frustumCulled||hJ.intersectsSprite(M)){if(x)t.setFromMatrixPosition(M.matrixWorld).applyMatrix4(d);let MJ=j.update(M),zJ=M.material;if(zJ.visible)N.push(M,MJ,zJ,g,t.z,null)}}else if(M.isMesh||M.isLine||M.isPoints){if(!M.frustumCulled||hJ.intersectsObject(M)){let MJ=j.update(M),zJ=M.material;if(x){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();t.copy(M.boundingSphere.center)}else{if(MJ.boundingSphere===null)MJ.computeBoundingSphere();t.copy(MJ.boundingSphere.center)}t.applyMatrix4(M.matrixWorld).applyMatrix4(d)}if(Array.isArray(zJ)){let wJ=MJ.groups;for(let TJ=0,yJ=wJ.length;TJ<yJ;TJ++){let bJ=wJ[TJ],$0=zJ[bJ.materialIndex];if($0&&$0.visible)N.push(M,MJ,$0,g,t.z,bJ)}}else if(zJ.visible)N.push(M,MJ,zJ,g,t.z,null)}}}let HJ=M.children;for(let MJ=0,zJ=HJ.length;MJ<zJ;MJ++)A0(HJ[MJ],S,g,x)}function m8(M,S,g,x){let{opaque:h,transmissive:HJ,transparent:MJ}=M;if(R.setupLightsView(g),c===!0)WJ.setGlobalState(B.clippingPlanes,g);if(x)UJ.viewport(L.copy(x));if(h.length>0)Q7(h,S,g);if(HJ.length>0)Q7(HJ,S,g);if(MJ.length>0)Q7(MJ,S,g);UJ.buffers.depth.setTest(!0),UJ.buffers.depth.setMask(!0),UJ.buffers.color.setMask(!0),UJ.setPolygonOffset(!1)}function l8(M,S,g,x){if((g.isScene===!0?g.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[x.id]===void 0)R.state.transmissionRenderTarget[x.id]=new r0(1,1,{generateMipmaps:!0,type:QJ.has("EXT_color_buffer_half_float")||QJ.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let HJ=R.state.transmissionRenderTarget[x.id],MJ=x.viewport||L;HJ.setSize(MJ.z,MJ.w);let zJ=B.getRenderTarget();if(B.setRenderTarget(HJ),B.getClearColor(m),f=B.getClearAlpha(),f<1)B.setClearColor(16777215,0.5);B.clear();let wJ=B.toneMapping;B.toneMapping=0;let TJ=x.viewport;if(x.viewport!==void 0)x.viewport=void 0;if(R.setupLightsView(x),c===!0)WJ.setGlobalState(B.clippingPlanes,x);if(Q7(M,g,x),FJ.updateMultisampleRenderTarget(HJ),FJ.updateRenderTargetMipmap(HJ),QJ.has("WEBGL_multisampled_render_to_texture")===!1){let yJ=!1;for(let bJ=0,$0=S.length;bJ<$0;bJ++){let U0=S[bJ],R0=U0.object,v0=U0.geometry,cJ=U0.material,SJ=U0.group;if(cJ.side===2&&R0.layers.test(x.layers)){let h6=cJ.side;cJ.side=1,cJ.needsUpdate=!0,d8(R0,g,x,v0,cJ,SJ),cJ.side=h6,cJ.needsUpdate=!0,yJ=!0}}if(yJ===!0)FJ.updateMultisampleRenderTarget(HJ),FJ.updateRenderTargetMipmap(HJ)}if(B.setRenderTarget(zJ),B.setClearColor(m,f),TJ!==void 0)x.viewport=TJ;B.toneMapping=wJ}function Q7(M,S,g){let x=S.isScene===!0?S.overrideMaterial:null;for(let h=0,HJ=M.length;h<HJ;h++){let MJ=M[h],zJ=MJ.object,wJ=MJ.geometry,TJ=x===null?MJ.material:x,yJ=MJ.group;if(zJ.layers.test(g.layers))d8(zJ,S,g,wJ,TJ,yJ)}}function d8(M,S,g,x,h,HJ){if(M.onBeforeRender(B,S,g,x,h,HJ),M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),h.onBeforeRender(B,S,g,x,M,HJ),h.transparent===!0&&h.side===2&&h.forceSinglePass===!1)h.side=1,h.needsUpdate=!0,B.renderBufferDirect(g,S,x,h,M,HJ),h.side=0,h.needsUpdate=!0,B.renderBufferDirect(g,S,x,h,M,HJ),h.side=2;else B.renderBufferDirect(g,S,x,h,M,HJ);M.onAfterRender(B,S,g,x,h,HJ)}function W7(M,S,g){if(S.isScene!==!0)S=JJ;let x=YJ.get(M),h=R.state.lights,HJ=R.state.shadowsArray,MJ=h.state.version,zJ=u.getParameters(M,h.state,HJ,S,g),wJ=u.getProgramCacheKey(zJ),TJ=x.programs;if(x.environment=M.isMeshStandardMaterial?S.environment:null,x.fog=S.fog,x.envMap=(M.isMeshStandardMaterial?PJ:IJ).get(M.envMap||x.environment),x.envMapRotation=x.environment!==null&&M.envMap===null?S.environmentRotation:M.envMapRotation,TJ===void 0)M.addEventListener("dispose",n),TJ=new Map,x.programs=TJ;let yJ=TJ.get(wJ);if(yJ!==void 0){if(x.currentProgram===yJ&&x.lightsStateVersion===MJ)return c8(M,zJ),yJ}else zJ.uniforms=u.getUniforms(M),M.onBuild(g,zJ,B),M.onBeforeCompile(zJ,B),yJ=u.acquireProgram(zJ,wJ),TJ.set(wJ,yJ),x.uniforms=zJ.uniforms;let bJ=x.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)bJ.clippingPlanes=WJ.uniform;if(c8(M,zJ),x.needsLights=v$(M),x.lightsStateVersion=MJ,x.needsLights)bJ.ambientLightColor.value=h.state.ambient,bJ.lightProbe.value=h.state.probe,bJ.directionalLights.value=h.state.directional,bJ.directionalLightShadows.value=h.state.directionalShadow,bJ.spotLights.value=h.state.spot,bJ.spotLightShadows.value=h.state.spotShadow,bJ.rectAreaLights.value=h.state.rectArea,bJ.ltc_1.value=h.state.rectAreaLTC1,bJ.ltc_2.value=h.state.rectAreaLTC2,bJ.pointLights.value=h.state.point,bJ.pointLightShadows.value=h.state.pointShadow,bJ.hemisphereLights.value=h.state.hemi,bJ.directionalShadowMap.value=h.state.directionalShadowMap,bJ.directionalShadowMatrix.value=h.state.directionalShadowMatrix,bJ.spotShadowMap.value=h.state.spotShadowMap,bJ.spotLightMatrix.value=h.state.spotLightMatrix,bJ.spotLightMap.value=h.state.spotLightMap,bJ.pointShadowMap.value=h.state.pointShadowMap,bJ.pointShadowMatrix.value=h.state.pointShadowMatrix;return x.currentProgram=yJ,x.uniformsList=null,yJ}function u8(M){if(M.uniformsList===null){let S=M.currentProgram.getUniforms();M.uniformsList=n6.seqWithValue(S.seq,M.uniforms)}return M.uniformsList}function c8(M,S){let g=YJ.get(M);g.outputColorSpace=S.outputColorSpace,g.batching=S.batching,g.instancing=S.instancing,g.instancingColor=S.instancingColor,g.instancingMorph=S.instancingMorph,g.skinning=S.skinning,g.morphTargets=S.morphTargets,g.morphNormals=S.morphNormals,g.morphColors=S.morphColors,g.morphTargetsCount=S.morphTargetsCount,g.numClippingPlanes=S.numClippingPlanes,g.numIntersection=S.numClipIntersection,g.vertexAlphas=S.vertexAlphas,g.vertexTangents=S.vertexTangents,g.toneMapping=S.toneMapping}function f$(M,S,g,x,h){if(S.isScene!==!0)S=JJ;FJ.resetTextureUnits();let HJ=S.fog,MJ=x.isMeshStandardMaterial?S.environment:null,zJ=I===null?B.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:"srgb-linear",wJ=(x.isMeshStandardMaterial?PJ:IJ).get(x.envMap||MJ),TJ=x.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,yJ=!!g.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),bJ=!!g.morphAttributes.position,$0=!!g.morphAttributes.normal,U0=!!g.morphAttributes.color,R0=0;if(x.toneMapped){if(I===null||I.isXRRenderTarget===!0)R0=B.toneMapping}let v0=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,cJ=v0!==void 0?v0.length:0,SJ=YJ.get(x),h6=R.state.lights;if(c===!0){if(y===!0||M!==a){let I0=M===a&&x.id===P;WJ.setState(x,M,I0)}}let rJ=!1;if(x.version===SJ.__version){if(SJ.needsLights&&SJ.lightsStateVersion!==h6.state.version)rJ=!0;else if(SJ.outputColorSpace!==zJ)rJ=!0;else if(h.isBatchedMesh&&SJ.batching===!1)rJ=!0;else if(!h.isBatchedMesh&&SJ.batching===!0)rJ=!0;else if(h.isInstancedMesh&&SJ.instancing===!1)rJ=!0;else if(!h.isInstancedMesh&&SJ.instancing===!0)rJ=!0;else if(h.isSkinnedMesh&&SJ.skinning===!1)rJ=!0;else if(!h.isSkinnedMesh&&SJ.skinning===!0)rJ=!0;else if(h.isInstancedMesh&&SJ.instancingColor===!0&&h.instanceColor===null)rJ=!0;else if(h.isInstancedMesh&&SJ.instancingColor===!1&&h.instanceColor!==null)rJ=!0;else if(h.isInstancedMesh&&SJ.instancingMorph===!0&&h.morphTexture===null)rJ=!0;else if(h.isInstancedMesh&&SJ.instancingMorph===!1&&h.morphTexture!==null)rJ=!0;else if(SJ.envMap!==wJ)rJ=!0;else if(x.fog===!0&&SJ.fog!==HJ)rJ=!0;else if(SJ.numClippingPlanes!==void 0&&(SJ.numClippingPlanes!==WJ.numPlanes||SJ.numIntersection!==WJ.numIntersection))rJ=!0;else if(SJ.vertexAlphas!==TJ)rJ=!0;else if(SJ.vertexTangents!==yJ)rJ=!0;else if(SJ.morphTargets!==bJ)rJ=!0;else if(SJ.morphNormals!==$0)rJ=!0;else if(SJ.morphColors!==U0)rJ=!0;else if(SJ.toneMapping!==R0)rJ=!0;else if(SJ.morphTargetsCount!==cJ)rJ=!0}else rJ=!0,SJ.__version=x.version;let e0=SJ.currentProgram;if(rJ===!0)e0=W7(x,S,h);let n8=!1,b6=!1,m7=!1,q0=e0.getUniforms(),l0=SJ.uniforms;if(UJ.useProgram(e0.program))n8=!0,b6=!0,m7=!0;if(x.id!==P)P=x.id,b6=!0;if(n8||a!==M){q0.setValue(A,"projectionMatrix",M.projectionMatrix),q0.setValue(A,"viewMatrix",M.matrixWorldInverse);let I0=q0.map.cameraPosition;if(I0!==void 0)I0.setValue(A,t.setFromMatrixPosition(M.matrixWorld));if(kJ.logarithmicDepthBuffer)q0.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)q0.setValue(A,"isOrthographic",M.isOrthographicCamera===!0);if(a!==M)a=M,b6=!0,m7=!0}if(h.isSkinnedMesh){q0.setOptional(A,h,"bindMatrix"),q0.setOptional(A,h,"bindMatrixInverse");let I0=h.skeleton;if(I0){if(I0.boneTexture===null)I0.computeBoneTexture();q0.setValue(A,"boneTexture",I0.boneTexture,FJ)}}if(h.isBatchedMesh)q0.setOptional(A,h,"batchingTexture"),q0.setValue(A,"batchingTexture",h._matricesTexture,FJ);let l7=g.morphAttributes;if(l7.position!==void 0||l7.normal!==void 0||l7.color!==void 0)GJ.update(h,g,e0);if(b6||SJ.receiveShadow!==h.receiveShadow)SJ.receiveShadow=h.receiveShadow,q0.setValue(A,"receiveShadow",h.receiveShadow);if(x.isMeshGouraudMaterial&&x.envMap!==null)l0.envMap.value=wJ,l0.flipEnvMap.value=wJ.isCubeTexture&&wJ.isRenderTargetTexture===!1?-1:1;if(x.isMeshStandardMaterial&&x.envMap===null&&S.environment!==null)l0.envMapIntensity.value=S.environmentIntensity;if(b6){if(q0.setValue(A,"toneMappingExposure",B.toneMappingExposure),SJ.needsLights)y$(l0,m7);if(HJ&&x.fog===!0)e.refreshFogUniforms(l0,HJ);e.refreshMaterialUniforms(l0,x,o,s,R.state.transmissionRenderTarget[M.id]),n6.upload(A,u8(SJ),l0,FJ)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0)n6.upload(A,u8(SJ),l0,FJ),x.uniformsNeedUpdate=!1;if(x.isSpriteMaterial)q0.setValue(A,"center",h.center);if(q0.setValue(A,"modelViewMatrix",h.modelViewMatrix),q0.setValue(A,"normalMatrix",h.normalMatrix),q0.setValue(A,"modelMatrix",h.matrixWorld),x.isShaderMaterial||x.isRawShaderMaterial){let I0=x.uniformsGroups;for(let d7=0,j$=I0.length;d7<j$;d7++){let s8=I0[d7];gJ.update(s8,e0),gJ.bind(s8,e0)}}return e0}function y$(M,S){M.ambientLightColor.needsUpdate=S,M.lightProbe.needsUpdate=S,M.directionalLights.needsUpdate=S,M.directionalLightShadows.needsUpdate=S,M.pointLights.needsUpdate=S,M.pointLightShadows.needsUpdate=S,M.spotLights.needsUpdate=S,M.spotLightShadows.needsUpdate=S,M.rectAreaLights.needsUpdate=S,M.hemisphereLights.needsUpdate=S}function v$(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}if(this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,S,g){YJ.get(M.texture).__webglTexture=S,YJ.get(M.depthTexture).__webglTexture=g;let x=YJ.get(M);if(x.__hasExternalTextures=!0,x.__autoAllocateDepthBuffer=g===void 0,!x.__autoAllocateDepthBuffer){if(QJ.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),x.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(M,S){let g=YJ.get(M);g.__webglFramebuffer=S,g.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(M,S=0,g=0){I=M,_=S,v=g;let x=!0,h=null,HJ=!1,MJ=!1;if(M){let wJ=YJ.get(M);if(wJ.__useDefaultFramebuffer!==void 0)UJ.bindFramebuffer(A.FRAMEBUFFER,null),x=!1;else if(wJ.__webglFramebuffer===void 0)FJ.setupRenderTarget(M);else if(wJ.__hasExternalTextures)FJ.rebindTextures(M,YJ.get(M.texture).__webglTexture,YJ.get(M.depthTexture).__webglTexture);let TJ=M.texture;if(TJ.isData3DTexture||TJ.isDataArrayTexture||TJ.isCompressedArrayTexture)MJ=!0;let yJ=YJ.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(yJ[S]))h=yJ[S][g];else h=yJ[S];HJ=!0}else if(M.samples>0&&FJ.useMultisampledRTT(M)===!1)h=YJ.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(yJ))h=yJ[g];else h=yJ;L.copy(M.viewport),z.copy(M.scissor),p=M.scissorTest}else L.copy(ZJ).multiplyScalar(o).floor(),z.copy($J).multiplyScalar(o).floor(),p=_J;if(UJ.bindFramebuffer(A.FRAMEBUFFER,h)&&x)UJ.drawBuffers(M,h);if(UJ.viewport(L),UJ.scissor(z),UJ.setScissorTest(p),HJ){let wJ=YJ.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+S,wJ.__webglTexture,g)}else if(MJ){let wJ=YJ.get(M.texture),TJ=S||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,wJ.__webglTexture,g||0,TJ)}P=-1},this.readRenderTargetPixels=function(M,S,g,x,h,HJ,MJ){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zJ=YJ.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&MJ!==void 0)zJ=zJ[MJ];if(zJ){UJ.bindFramebuffer(A.FRAMEBUFFER,zJ);try{let wJ=M.texture,TJ=wJ.format,yJ=wJ.type;if(!kJ.textureFormatReadable(TJ)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kJ.textureTypeReadable(yJ)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=M.width-x&&(g>=0&&g<=M.height-h))A.readPixels(S,g,x,h,LJ.convert(TJ),LJ.convert(yJ),HJ)}finally{let wJ=I!==null?YJ.get(I).__webglFramebuffer:null;UJ.bindFramebuffer(A.FRAMEBUFFER,wJ)}}},this.copyFramebufferToTexture=function(M,S,g=0){let x=Math.pow(2,-g),h=Math.floor(S.image.width*x),HJ=Math.floor(S.image.height*x);FJ.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,g,0,0,M.x,M.y,h,HJ),UJ.unbindTexture()},this.copyTextureToTexture=function(M,S,g,x=0){let h=S.image.width,HJ=S.image.height,MJ=LJ.convert(g.format),zJ=LJ.convert(g.type);if(FJ.setTexture2D(g,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,g.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,g.unpackAlignment),S.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,x,M.x,M.y,h,HJ,MJ,zJ,S.image.data);else if(S.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,x,M.x,M.y,S.mipmaps[0].width,S.mipmaps[0].height,MJ,S.mipmaps[0].data);else A.texSubImage2D(A.TEXTURE_2D,x,M.x,M.y,MJ,zJ,S.image);if(x===0&&g.generateMipmaps)A.generateMipmap(A.TEXTURE_2D);UJ.unbindTexture()},this.copyTextureToTexture3D=function(M,S,g,x,h=0){let HJ=M.max.x-M.min.x,MJ=M.max.y-M.min.y,zJ=M.max.z-M.min.z,wJ=LJ.convert(x.format),TJ=LJ.convert(x.type),yJ;if(x.isData3DTexture)FJ.setTexture3D(x,0),yJ=A.TEXTURE_3D;else if(x.isDataArrayTexture||x.isCompressedArrayTexture)FJ.setTexture2DArray(x,0),yJ=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,x.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,x.unpackAlignment);let bJ=A.getParameter(A.UNPACK_ROW_LENGTH),$0=A.getParameter(A.UNPACK_IMAGE_HEIGHT),U0=A.getParameter(A.UNPACK_SKIP_PIXELS),R0=A.getParameter(A.UNPACK_SKIP_ROWS),v0=A.getParameter(A.UNPACK_SKIP_IMAGES),cJ=g.isCompressedTexture?g.mipmaps[h]:g.image;if(A.pixelStorei(A.UNPACK_ROW_LENGTH,cJ.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,cJ.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,M.min.x),A.pixelStorei(A.UNPACK_SKIP_ROWS,M.min.y),A.pixelStorei(A.UNPACK_SKIP_IMAGES,M.min.z),g.isDataTexture||g.isData3DTexture)A.texSubImage3D(yJ,h,S.x,S.y,S.z,HJ,MJ,zJ,wJ,TJ,cJ.data);else if(x.isCompressedArrayTexture)A.compressedTexSubImage3D(yJ,h,S.x,S.y,S.z,HJ,MJ,zJ,wJ,cJ.data);else A.texSubImage3D(yJ,h,S.x,S.y,S.z,HJ,MJ,zJ,wJ,TJ,cJ);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,bJ),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$0),A.pixelStorei(A.UNPACK_SKIP_PIXELS,U0),A.pixelStorei(A.UNPACK_SKIP_ROWS,R0),A.pixelStorei(A.UNPACK_SKIP_IMAGES,v0),h===0&&x.generateMipmaps)A.generateMipmap(yJ);UJ.unbindTexture()},this.initTexture=function(M){if(M.isCubeTexture)FJ.setTextureCube(M,0);else if(M.isData3DTexture)FJ.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)FJ.setTexture2DArray(M,0);else FJ.setTexture2D(M,0);UJ.unbindTexture()},this.resetState=function(){_=0,v=0,I=null,UJ.reset(),OJ.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let $=this.getContext();$.drawingBufferColorSpace=J==="display-p3"?"display-p3":"srgb",$.unpackColorSpace=oJ.workingColorSpace==="display-p3-linear"?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(J){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=J}}class y8 extends H0{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new f0,this.environmentIntensity=1,this.environmentRotation=new f0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,$){if(super.copy(J,$),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let $=super.toJSON(J);if(this.fog!==null)$.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)$.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)$.object.backgroundIntensity=this.backgroundIntensity;if($.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)$.object.environmentIntensity=this.environmentIntensity;return $.object.environmentRotation=this.environmentRotation.toArray(),$}}var j9=new T,x9=new eJ,h9=new eJ,cY=new T,b9=new uJ,_7=new T,F8=new S6,g9=new uJ,D8=new k8;class v8 extends B0{constructor(J,$){super(J,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new uJ,this.bindMatrixInverse=new uJ,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new q6;this.boundingBox.makeEmpty();let $=J.getAttribute("position");for(let Z=0;Z<$.count;Z++)this.getVertexPosition(Z,_7),this.boundingBox.expandByPoint(_7)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new S6;this.boundingSphere.makeEmpty();let $=J.getAttribute("position");for(let Z=0;Z<$.count;Z++)this.getVertexPosition(Z,_7),this.boundingSphere.expandByPoint(_7)}copy(J,$){if(super.copy(J,$),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}raycast(J,$){let Z=this.material,Q=this.matrixWorld;if(Z===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(F8.copy(this.boundingSphere),F8.applyMatrix4(Q),J.ray.intersectsSphere(F8)===!1)return;if(g9.copy(Q).invert(),D8.copy(J.ray).applyMatrix4(g9),this.boundingBox!==null){if(D8.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,$,D8)}getVertexPosition(J,$){return super.getVertexPosition(J,$),this.applyBoneTransform(J,$),$}bind(J,$){if(this.skeleton=J,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new eJ,$=this.geometry.attributes.skinWeight;for(let Z=0,Q=$.count;Z<Q;Z++){J.fromBufferAttribute($,Z);let W=1/J.manhattanLength();if(W!==1/0)J.multiplyScalar(W);else J.set(1,0,0,0);$.setXYZW(Z,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,$){let Z=this.skeleton,Q=this.geometry;x9.fromBufferAttribute(Q.attributes.skinIndex,J),h9.fromBufferAttribute(Q.attributes.skinWeight,J),j9.copy($).applyMatrix4(this.bindMatrix),$.set(0,0,0);for(let W=0;W<4;W++){let Y=h9.getComponent(W);if(Y!==0){let X=x9.getComponent(W);b9.multiplyMatrices(Z.bones[X].matrixWorld,Z.boneInverses[X]),$.addScaledVector(cY.copy(j9).applyMatrix4(b9),Y)}}return $.applyMatrix4(this.bindMatrixInverse)}}class v7 extends H0{constructor(){super();this.isBone=!0,this.type="Bone"}}class j7 extends O0{constructor(J=null,$=1,Z=1,Q,W,Y,X,H,U=1003,K=1003,q,G){super(null,Y,X,H,U,K,Q,W,q,G);this.isDataTexture=!0,this.image={data:J,width:$,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var p9=new uJ,nY=new uJ;class x7{constructor(J=[],$=[]){this.uuid=U6(),this.bones=J.slice(0),this.boneInverses=$,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let J=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),$.length===0)this.calculateInverses();else if(J.length!==$.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Z=0,Q=this.bones.length;Z<Q;Z++)this.boneInverses.push(new uJ)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,$=this.bones.length;J<$;J++){let Z=new uJ;if(this.bones[J])Z.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(Z)}}pose(){for(let J=0,$=this.bones.length;J<$;J++){let Z=this.bones[J];if(Z)Z.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,$=this.bones.length;J<$;J++){let Z=this.bones[J];if(Z){if(Z.parent&&Z.parent.isBone)Z.matrix.copy(Z.parent.matrixWorld).invert(),Z.matrix.multiply(Z.matrixWorld);else Z.matrix.copy(Z.matrixWorld);Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)}}}update(){let J=this.bones,$=this.boneInverses,Z=this.boneMatrices,Q=this.boneTexture;for(let W=0,Y=J.length;W<Y;W++){let X=J[W]?J[W].matrixWorld:nY;p9.multiplyMatrices(X,$[W]),p9.toArray(Z,W*16)}if(Q!==null)Q.needsUpdate=!0}clone(){return new x7(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let $=new Float32Array(J*J*4);$.set(this.boneMatrices);let Z=new j7($,J,J,1023,1015);return Z.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Z,this}getBoneByName(J){for(let $=0,Z=this.bones.length;$<Z;$++){let Q=this.bones[$];if(Q.name===J)return Q}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(J,$){this.uuid=J.uuid;for(let Z=0,Q=J.bones.length;Z<Q;Z++){let W=J.bones[Z],Y=$[W];if(Y===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",W),Y=new v7;this.bones.push(Y),this.boneInverses.push(new uJ().fromArray(J.boneInverses[Z]))}return this.init(),this}toJSON(){let J={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let $=this.bones,Z=this.boneInverses;for(let Q=0,W=$.length;Q<W;Q++){let Y=$[Q];J.bones.push(Y.uuid);let X=Z[Q];J.boneInverses.push(X.toArray())}return J}}class N${constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,$){let Z=this.getUtoTmapping(J);return this.getPoint(Z,$)}getPoints(J=5){let $=[];for(let Z=0;Z<=J;Z++)$.push(this.getPoint(Z/J));return $}getSpacedPoints(J=5){let $=[];for(let Z=0;Z<=J;Z++)$.push(this.getPointAt(Z/J));return $}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let $=[],Z,Q=this.getPoint(0),W=0;$.push(0);for(let Y=1;Y<=J;Y++)Z=this.getPoint(Y/J),W+=Z.distanceTo(Q),$.push(W),Q=Z;return this.cacheArcLengths=$,$}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,$){let Z=this.getLengths(),Q=0,W=Z.length,Y;if($)Y=$;else Y=J*Z[W-1];let X=0,H=W-1,U;while(X<=H)if(Q=Math.floor(X+(H-X)/2),U=Z[Q]-Y,U<0)X=Q+1;else if(U>0)H=Q-1;else{H=Q;break}if(Q=H,Z[Q]===Y)return Q/(W-1);let K=Z[Q],G=Z[Q+1]-K,V=(Y-K)/G;return(Q+V)/(W-1)}getTangent(J,$){let Q=J-0.0001,W=J+0.0001;if(Q<0)Q=0;if(W>1)W=1;let Y=this.getPoint(Q),X=this.getPoint(W),H=$||(Y.isVector2?new xJ:new T);return H.copy(X).sub(Y).normalize(),H}getTangentAt(J,$){let Z=this.getUtoTmapping(J);return this.getTangent(Z,$)}computeFrenetFrames(J,$){let Z=new T,Q=[],W=[],Y=[],X=new T,H=new uJ;for(let V=0;V<=J;V++){let D=V/J;Q[V]=this.getTangentAt(D,new T)}W[0]=new T,Y[0]=new T;let U=Number.MAX_VALUE,K=Math.abs(Q[0].x),q=Math.abs(Q[0].y),G=Math.abs(Q[0].z);if(K<=U)U=K,Z.set(1,0,0);if(q<=U)U=q,Z.set(0,1,0);if(G<=U)Z.set(0,0,1);X.crossVectors(Q[0],Z).normalize(),W[0].crossVectors(Q[0],X),Y[0].crossVectors(Q[0],W[0]);for(let V=1;V<=J;V++){if(W[V]=W[V-1].clone(),Y[V]=Y[V-1].clone(),X.crossVectors(Q[V-1],Q[V]),X.length()>Number.EPSILON){X.normalize();let D=Math.acos(X0(Q[V-1].dot(Q[V]),-1,1));W[V].applyMatrix4(H.makeRotationAxis(X,D))}Y[V].crossVectors(Q[V],W[V])}if($===!0){let V=Math.acos(X0(W[0].dot(W[J]),-1,1));if(V/=J,Q[0].dot(X.crossVectors(W[0],W[J]))>0)V=-V;for(let D=1;D<=J;D++)W[D].applyMatrix4(H.makeRotationAxis(Q[D],V*D)),Y[D].crossVectors(Q[D],W[D])}return{tangents:Q,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}function j8(){let J=0,$=0,Z=0,Q=0;function W(Y,X,H,U){J=Y,$=H,Z=-3*Y+3*X-2*H-U,Q=2*Y-2*X+H+U}return{initCatmullRom:function(Y,X,H,U,K){W(X,H,K*(H-Y),K*(U-X))},initNonuniformCatmullRom:function(Y,X,H,U,K,q,G){let V=(X-Y)/K-(H-Y)/(K+q)+(H-X)/q,D=(H-X)/q-(U-X)/(q+G)+(U-H)/G;V*=q,D*=q,W(X,H,V,D)},calc:function(Y){let X=Y*Y,H=X*Y;return J+$*Y+Z*X+Q*H}}}var w7=new T,O8=new j8,N8=new j8,R8=new j8;class h7 extends N${constructor(J=[],$=!1,Z="centripetal",Q=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=$,this.curveType=Z,this.tension=Q}getPoint(J,$=new T){let Z=$,Q=this.points,W=Q.length,Y=(W-(this.closed?0:1))*J,X=Math.floor(Y),H=Y-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/W)+1)*W;else if(H===0&&X===W-1)X=W-2,H=1;let U,K;if(this.closed||X>0)U=Q[(X-1)%W];else w7.subVectors(Q[0],Q[1]).add(Q[0]),U=w7;let q=Q[X%W],G=Q[(X+1)%W];if(this.closed||X+2<W)K=Q[(X+2)%W];else w7.subVectors(Q[W-1],Q[W-2]).add(Q[W-1]),K=w7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,D=Math.pow(U.distanceToSquared(q),V),N=Math.pow(q.distanceToSquared(G),V),R=Math.pow(G.distanceToSquared(K),V);if(N<0.0001)N=1;if(D<0.0001)D=N;if(R<0.0001)R=N;O8.initNonuniformCatmullRom(U.x,q.x,G.x,K.x,D,N,R),N8.initNonuniformCatmullRom(U.y,q.y,G.y,K.y,D,N,R),R8.initNonuniformCatmullRom(U.z,q.z,G.z,K.z,D,N,R)}else if(this.curveType==="catmullrom")O8.initCatmullRom(U.x,q.x,G.x,K.x,this.tension),N8.initCatmullRom(U.y,q.y,G.y,K.y,this.tension),R8.initCatmullRom(U.z,q.z,G.z,K.z,this.tension);return Z.set(O8.calc(H),N8.calc(H),R8.calc(H)),Z}copy(J){super.copy(J),this.points=[];for(let $=0,Z=J.points.length;$<Z;$++){let Q=J.points[$];this.points.push(Q.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let $=0,Z=this.points.length;$<Z;$++){let Q=this.points[$];J.points.push(Q.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let $=0,Z=J.points.length;$<Z;$++){let Q=J.points[$];this.points.push(new T().fromArray(Q))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}class b7 extends N0{constructor(J=[new xJ(0,-0.5),new xJ(0.5,0),new xJ(0,0.5)],$=12,Z=0,Q=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:$,phiStart:Z,phiLength:Q},$=Math.floor($),Q=X0(Q,0,Math.PI*2);let W=[],Y=[],X=[],H=[],U=[],K=1/$,q=new T,G=new xJ,V=new T,D=new T,N=new T,R=0,F=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:R=J[E+1].x-J[E].x,F=J[E+1].y-J[E].y,V.x=F*1,V.y=-R,V.z=F*0,N.copy(V),V.normalize(),H.push(V.x,V.y,V.z);break;case J.length-1:H.push(N.x,N.y,N.z);break;default:R=J[E+1].x-J[E].x,F=J[E+1].y-J[E].y,V.x=F*1,V.y=-R,V.z=F*0,D.copy(V),V.x+=N.x,V.y+=N.y,V.z+=N.z,V.normalize(),H.push(V.x,V.y,V.z),N.copy(D)}for(let E=0;E<=$;E++){let B=Z+E*K*Q,C=Math.sin(B),_=Math.cos(B);for(let v=0;v<=J.length-1;v++){q.x=J[v].x*C,q.y=J[v].y,q.z=J[v].x*_,Y.push(q.x,q.y,q.z),G.x=E/$,G.y=v/(J.length-1),X.push(G.x,G.y);let I=H[3*v+0]*C,P=H[3*v+1],a=H[3*v+0]*_;U.push(I,P,a)}}for(let E=0;E<$;E++)for(let B=0;B<J.length-1;B++){let C=B+E*J.length,_=C,v=C+J.length,I=C+J.length+1,P=C+1;W.push(_,v,P),W.push(I,P,v)}this.setIndex(W),this.setAttribute("position",new tJ(Y,3)),this.setAttribute("uv",new tJ(X,2)),this.setAttribute("normal",new tJ(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b7(J.points,J.segments,J.phiStart,J.phiLength)}}class v6 extends N0{constructor(J=1,$=32,Z=16,Q=0,W=Math.PI*2,Y=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:$,heightSegments:Z,phiStart:Q,phiLength:W,thetaStart:Y,thetaLength:X},$=Math.max(3,Math.floor($)),Z=Math.max(2,Math.floor(Z));let H=Math.min(Y+X,Math.PI),U=0,K=[],q=new T,G=new T,V=[],D=[],N=[],R=[];for(let F=0;F<=Z;F++){let E=[],B=F/Z,C=0;if(F===0&&Y===0)C=0.5/$;else if(F===Z&&H===Math.PI)C=-0.5/$;for(let _=0;_<=$;_++){let v=_/$;q.x=-J*Math.cos(Q+v*W)*Math.sin(Y+B*X),q.y=J*Math.cos(Y+B*X),q.z=J*Math.sin(Q+v*W)*Math.sin(Y+B*X),D.push(q.x,q.y,q.z),G.copy(q).normalize(),N.push(G.x,G.y,G.z),R.push(v+C,1-B),E.push(U++)}K.push(E)}for(let F=0;F<Z;F++)for(let E=0;E<$;E++){let B=K[F][E+1],C=K[F][E],_=K[F+1][E],v=K[F+1][E+1];if(F!==0||Y>0)V.push(B,C,v);if(F!==Z-1||H<Math.PI)V.push(C,_,v)}this.setIndex(V),this.setAttribute("position",new tJ(D,3)),this.setAttribute("normal",new tJ(N,3)),this.setAttribute("uv",new tJ(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class e6 extends f6{constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new AJ(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new AJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xJ(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new f0,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function P7(J,$,Z){if(!J||!Z&&J.constructor===$)return J;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(J);return Array.prototype.slice.call(J)}function sY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class J7{constructor(J,$,Z,Q){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Q!==void 0?Q:new $.constructor(Z),this.sampleValues=$,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let $=this.parameterPositions,Z=this._cachedIndex,Q=$[Z],W=$[Z-1];Z:{J:{let Y;$:{Q:if(!(J<Q)){for(let X=Z+2;;){if(Q===void 0){if(J<W)break Q;return Z=$.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===X)break;if(W=Q,Q=$[++Z],J<Q)break J}Y=$.length;break $}if(!(J>=W)){let X=$[1];if(J<X)Z=2,W=X;for(let H=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===H)break;if(Q=W,W=$[--Z-1],J>=W)break J}Y=Z,Z=0;break $}break Z}while(Z<Y){let X=Z+Y>>>1;if(J<$[X])Y=X;else Z=X+1}if(Q=$[Z],W=$[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===void 0)return Z=$.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,Q)}return this.interpolate_(Z,W,J,Q)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let $=this.resultBuffer,Z=this.sampleValues,Q=this.valueSize,W=J*Q;for(let Y=0;Y!==Q;++Y)$[Y]=Z[W+Y];return $}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class R$ extends J7{constructor(J,$,Z,Q){super(J,$,Z,Q);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,$,Z){let Q=this.parameterPositions,W=J-2,Y=J+1,X=Q[W],H=Q[Y];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,X=2*$-Z;break;case 2402:W=Q.length-2,X=$+Q[W]-Q[W+1];break;default:W=J,X=Z}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,H=2*Z-$;break;case 2402:Y=1,H=Z+Q[1]-Q[0];break;default:Y=J-1,H=$}let U=(Z-$)*0.5,K=this.valueSize;this._weightPrev=U/($-X),this._weightNext=U/(H-Z),this._offsetPrev=W*K,this._offsetNext=Y*K}interpolate_(J,$,Z,Q){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,H=J*X,U=H-X,K=this._offsetPrev,q=this._offsetNext,G=this._weightPrev,V=this._weightNext,D=(Z-$)/(Q-$),N=D*D,R=N*D,F=-G*R+2*G*N-G*D,E=(1+G)*R+(-1.5-2*G)*N+(-0.5+G)*D+1,B=(-1-V)*R+(1.5+V)*N+0.5*D,C=V*R-V*N;for(let _=0;_!==X;++_)W[_]=F*Y[K+_]+E*Y[U+_]+B*Y[H+_]+C*Y[q+_];return W}}class M$ extends J7{constructor(J,$,Z,Q){super(J,$,Z,Q)}interpolate_(J,$,Z,Q){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,H=J*X,U=H-X,K=(Z-$)/(Q-$),q=1-K;for(let G=0;G!==X;++G)W[G]=Y[U+G]*q+Y[H+G]*K;return W}}class z$ extends J7{constructor(J,$,Z,Q){super(J,$,Z,Q)}interpolate_(J){return this.copySampleValue_(J-1)}}class y0{constructor(J,$,Z,Q){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=P7($,this.TimeBufferType),this.values=P7(Z,this.ValueBufferType),this.setInterpolation(Q||this.DefaultInterpolation)}static toJSON(J){let $=J.constructor,Z;if($.toJSON!==this.toJSON)Z=$.toJSON(J);else{Z={name:J.name,times:P7(J.times,Array),values:P7(J.values,Array)};let Q=J.getInterpolation();if(Q!==J.DefaultInterpolation)Z.interpolation=Q}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new z$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new M$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new R$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let $;switch(J){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break}if($===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let $=this.times;for(let Z=0,Q=$.length;Z!==Q;++Z)$[Z]+=J}return this}scale(J){if(J!==1){let $=this.times;for(let Z=0,Q=$.length;Z!==Q;++Z)$[Z]*=J}return this}trim(J,$){let Z=this.times,Q=Z.length,W=0,Y=Q-1;while(W!==Q&&Z[W]<J)++W;while(Y!==-1&&Z[Y]>$)--Y;if(++Y,W!==0||Y!==Q){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let X=this.getValueSize();this.times=Z.slice(W,Y),this.values=this.values.slice(W*X,Y*X)}return this}validate(){let J=!0,$=this.getValueSize();if($-Math.floor($)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,Q=this.values,W=Z.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let X=0;X!==W;X++){let H=Z[X];if(typeof H==="number"&&isNaN(H)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,X,H),J=!1;break}if(Y!==null&&Y>H){console.error("THREE.KeyframeTrack: Out of order keys.",this,X,H,Y),J=!1;break}Y=H}if(Q!==void 0){if(sY(Q))for(let X=0,H=Q.length;X!==H;++X){let U=Q[X];if(isNaN(U)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,X,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),$=this.values.slice(),Z=this.getValueSize(),Q=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let X=1;X<W;++X){let H=!1,U=J[X],K=J[X+1];if(U!==K&&(X!==1||U!==J[0]))if(!Q){let q=X*Z,G=q-Z,V=q+Z;for(let D=0;D!==Z;++D){let N=$[q+D];if(N!==$[G+D]||N!==$[V+D]){H=!0;break}}}else H=!0;if(H){if(X!==Y){J[Y]=J[X];let q=X*Z,G=Y*Z;for(let V=0;V!==Z;++V)$[G+V]=$[q+V]}++Y}}if(W>0){J[Y]=J[W];for(let X=W*Z,H=Y*Z,U=0;U!==Z;++U)$[H+U]=$[X+U];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=$.slice(0,Y*Z);else this.times=J,this.values=$;return this}clone(){let J=this.times.slice(),$=this.values.slice(),Q=new this.constructor(this.name,J,$);return Q.createInterpolant=this.createInterpolant,Q}}y0.prototype.TimeBufferType=Float32Array;y0.prototype.ValueBufferType=Float32Array;y0.prototype.DefaultInterpolation=2301;class j6 extends y0{}j6.prototype.ValueTypeName="bool";j6.prototype.ValueBufferType=Array;j6.prototype.DefaultInterpolation=2300;j6.prototype.InterpolantFactoryMethodLinear=void 0;j6.prototype.InterpolantFactoryMethodSmooth=void 0;class B$ extends y0{}B$.prototype.ValueTypeName="color";class L$ extends y0{}L$.prototype.ValueTypeName="number";class I$ extends J7{constructor(J,$,Z,Q){super(J,$,Z,Q)}interpolate_(J,$,Z,Q){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,H=(Z-$)/(Q-$),U=J*X;for(let K=U+X;U!==K;U+=4)m0.slerpFlat(W,0,Y,U-X,Y,U,H);return W}}class g7 extends y0{InterpolantFactoryMethodLinear(J){return new I$(this.times,this.values,this.getValueSize(),J)}}g7.prototype.ValueTypeName="quaternion";g7.prototype.DefaultInterpolation=2301;g7.prototype.InterpolantFactoryMethodSmooth=void 0;class x6 extends y0{}x6.prototype.ValueTypeName="string";x6.prototype.ValueBufferType=Array;x6.prototype.DefaultInterpolation=2300;x6.prototype.InterpolantFactoryMethodLinear=void 0;x6.prototype.InterpolantFactoryMethodSmooth=void 0;class C$ extends y0{}C$.prototype.ValueTypeName="vector";class k${constructor(J,$,Z){let Q=this,W=!1,Y=0,X=0,H=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=$,this.onError=Z,this.itemStart=function(K){if(X++,W===!1){if(Q.onStart!==void 0)Q.onStart(K,Y,X)}W=!0},this.itemEnd=function(K){if(Y++,Q.onProgress!==void 0)Q.onProgress(K,Y,X);if(Y===X){if(W=!1,Q.onLoad!==void 0)Q.onLoad()}},this.itemError=function(K){if(Q.onError!==void 0)Q.onError(K)},this.resolveURL=function(K){if(H)return H(K);return K},this.setURLModifier=function(K){return H=K,this},this.addHandler=function(K,q){return U.push(K,q),this},this.removeHandler=function(K){let q=U.indexOf(K);if(q!==-1)U.splice(q,2);return this},this.getHandler=function(K){for(let q=0,G=U.length;q<G;q+=2){let V=U[q],D=U[q+1];if(V.global)V.lastIndex=0;if(V.test(K))return D}return null}}}var oY=new k$;class _${constructor(J){this.manager=J!==void 0?J:oY,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,$){let Z=this;return new Promise(function(Q,W){Z.load(J,Q,$,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}_$.DEFAULT_MATERIAL_NAME="__DEFAULT";class x8 extends H0{constructor(J,$=1){super();this.isLight=!0,this.type="Light",this.color=new AJ(J),this.intensity=$}dispose(){}copy(J,$){return super.copy(J,$),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let $=super.toJSON(J);if($.object.color=this.color.getHex(),$.object.intensity=this.intensity,this.groundColor!==void 0)$.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)$.object.distance=this.distance;if(this.angle!==void 0)$.object.angle=this.angle;if(this.decay!==void 0)$.object.decay=this.decay;if(this.penumbra!==void 0)$.object.penumbra=this.penumbra;if(this.shadow!==void 0)$.object.shadow=this.shadow.toJSON();return $}}class h8 extends x8{constructor(J,$,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(H0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new AJ($)}copy(J,$){return super.copy(J,$),this.groundColor.copy(J.groundColor),this}}var M8=new uJ,m9=new T,l9=new T;class w${constructor(J){this.camera=J,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xJ(512,512),this.map=null,this.mapPass=null,this.matrix=new uJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new S7,this._frameExtents=new xJ(1,1),this._viewportCount=1,this._viewports=[new eJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let $=this.camera,Z=this.matrix;m9.setFromMatrixPosition(J.matrixWorld),$.position.copy(m9),l9.setFromMatrixPosition(J.target.matrixWorld),$.lookAt(l9),$.updateMatrixWorld(),M8.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(M8),Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Z.multiply(M8)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class P$ extends w${constructor(){super(new t6(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class $7 extends x8{constructor(J,$){super(J,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(H0.DEFAULT_UP),this.updateMatrix(),this.target=new H0,this.shadow=new P$}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var b8="\\[\\]\\.:\\/",iY=new RegExp("["+b8+"]","g"),g8="[^"+b8+"]",aY="[^"+b8.replace("\\.","")+"]",rY=/((?:WC+[\/:])*)/.source.replace("WC",g8),tY=/(WCOD+)?/.source.replace("WCOD",aY),eY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",g8),JX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",g8),$X=new RegExp("^"+rY+tY+eY+JX+"$"),ZX=["material","materials","bones","map"];class A${constructor(J,$,Z){let Q=Z||sJ.parseTrackName($);this._targetGroup=J,this._bindings=J.subscribe_($,Q)}getValue(J,$){this.bind();let Z=this._targetGroup.nCachedObjects_,Q=this._bindings[Z];if(Q!==void 0)Q.getValue(J,$)}setValue(J,$){let Z=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=Z.length;Q!==W;++Q)Z[Q].setValue(J,$)}bind(){let J=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=J.length;$!==Z;++$)J[$].bind()}unbind(){let J=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=J.length;$!==Z;++$)J[$].unbind()}}class sJ{constructor(J,$,Z){this.path=$,this.parsedPath=Z||sJ.parseTrackName($),this.node=sJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,$,Z){if(!(J&&J.isAnimationObjectGroup))return new sJ(J,$,Z);else return new sJ.Composite(J,$,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(iY,"")}static parseTrackName(J){let $=$X.exec(J);if($===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},Q=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(Q!==void 0&&Q!==-1){let W=Z.nodeName.substring(Q+1);if(ZX.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,Q),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,$){if($===void 0||$===""||$==="."||$===-1||$===J.name||$===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName($);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let Y=0;Y<W.length;Y++){let X=W[Y];if(X.name===$||X.uuid===$)return X;let H=Z(X.children);if(H)return H}return null},Q=Z(J.children);if(Q)return Q}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,$){J[$]=this.targetObject[this.propertyName]}_getValue_array(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)J[$++]=Z[Q]}_getValue_arrayElement(J,$){J[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,$){this.resolvedProperty.toArray(J,$)}_setValue_direct(J,$){this.targetObject[this.propertyName]=J[$]}_setValue_direct_setNeedsUpdate(J,$){this.targetObject[this.propertyName]=J[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,$){this.targetObject[this.propertyName]=J[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)Z[Q]=J[$++]}_setValue_array_setNeedsUpdate(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)Z[Q]=J[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)Z[Q]=J[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,$){this.resolvedProperty[this.propertyIndex]=J[$]}_setValue_arrayElement_setNeedsUpdate(J,$){this.resolvedProperty[this.propertyIndex]=J[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,$){this.resolvedProperty[this.propertyIndex]=J[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,$){this.resolvedProperty.fromArray(J,$)}_setValue_fromArray_setNeedsUpdate(J,$){this.resolvedProperty.fromArray(J,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,$){this.resolvedProperty.fromArray(J,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,$){this.bind(),this.getValue(J,$)}_setValue_unbound(J,$){this.bind(),this.setValue(J,$)}bind(){let J=this.node,$=this.parsedPath,Z=$.objectName,Q=$.propertyName,W=$.propertyIndex;if(!J)J=sJ.findNode(this.rootNode,$.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let U=$.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let K=0;K<J.length;K++)if(J[K].name===U){U=K;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(U!==void 0){if(J[U]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let Y=J[Q];if(Y===void 0){let U=$.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+U+"."+Q+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)X=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)X=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(W!==void 0){if(Q==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}H=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))H=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=Q;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}sJ.Composite=A$;sJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sJ.prototype.GetterByBindingType=[sJ.prototype._getValue_direct,sJ.prototype._getValue_array,sJ.prototype._getValue_arrayElement,sJ.prototype._getValue_toArray];sJ.prototype.SetterByBindingTypeAndVersioning=[[sJ.prototype._setValue_direct,sJ.prototype._setValue_direct_setNeedsUpdate,sJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sJ.prototype._setValue_array,sJ.prototype._setValue_array_setNeedsUpdate,sJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sJ.prototype._setValue_arrayElement,sJ.prototype._setValue_arrayElement_setNeedsUpdate,sJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sJ.prototype._setValue_fromArray,sJ.prototype._setValue_fromArray_setNeedsUpdate,sJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XX=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="164";function p8(J,$=!1){let Z=J[0].index!==null,Q=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},X={},H=J[0].morphTargetsRelative,U=new N0,K=0;for(let q=0;q<J.length;++q){let G=J[q],V=0;if(Z!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in G.attributes){if(!Q.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(G.attributes[D]),V++}if(V!==Q.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". Make sure all geometries have the same number of attributes."),null;if(H!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in G.morphAttributes){if(!W.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+".  .morphAttributes must be consistent throughout all geometries."),null;if(X[D]===void 0)X[D]=[];X[D].push(G.morphAttributes[D])}if($){let D;if(Z)D=G.index.count;else if(G.attributes.position!==void 0)D=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". The geometry must have either an index or a position attribute"),null;U.addGroup(K,D,q),K+=D}}if(Z){let q=0,G=[];for(let V=0;V<J.length;++V){let D=J[V].index;for(let N=0;N<D.count;++N)G.push(D.getX(N)+q);q+=J[V].attributes.position.count}U.setIndex(G)}for(let q in Y){let G=T$(Y[q]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" attribute."),null;U.setAttribute(q,G)}for(let q in X){let G=X[q][0].length;if(G===0)break;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[q]=[];for(let V=0;V<G;++V){let D=[];for(let R=0;R<X[q].length;++R)D.push(X[q][R][V]);let N=T$(D);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" morphAttribute."),null;U.morphAttributes[q].push(N)}}return U}function T$(J){let $,Z,Q,W=-1,Y=0;for(let K=0;K<J.length;++K){let q=J[K];if($===void 0)$=q.array.constructor;if($!==q.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Z===void 0)Z=q.itemSize;if(Z!==q.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Q===void 0)Q=q.normalized;if(Q!==q.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=q.gpuType;if(W!==q.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=q.count*Z}let X=new $(Y),H=new L0(X,Z,Q),U=0;for(let K=0;K<J.length;++K){let q=J[K];if(q.isInterleavedBufferAttribute){let G=U/Z;for(let V=0,D=q.count;V<D;V++)for(let N=0;N<Z;N++){let R=q.getComponent(V,N);H.setComponent(V+G,N,R)}}else X.set(q.array,U);U+=q.count*Z}if(W!==void 0)H.gpuType=W;return H}var Z7=Math.PI,p7=(J,$)=>Math.sign(J)*Math.abs(J)**$,t0=o6.clamp;function WX(){let Z=new Uint8Array(65536),Q=61,W=()=>((Q=Q*16807%2147483647)/2147483647-0.5)*0.65,Y=Array.from({length:256},()=>[W(),W()]);for(let U=0;U<Z.length;U++){let K=U%256*16/256,q=Math.floor(U/256)*16/256,G=10,V=10;for(let D=Math.floor(q)-1;D<=Math.floor(q)+1;D++)for(let N=Math.floor(K)-1;N<=Math.floor(K)+1;N++){let[R,F]=Y[(D+16)%16*16+(N+16)%16],E=(K-N-0.5-R)**2+(q-D-0.5-F)**2;if(E<G)V=G,G=E;else V=Math.min(V,E)}Z[U]=80+120*Math.min(1,(V-G)*5)**0.55-65*G+W()*32}let X=new Uint8Array(262144);for(let U=0;U<Z.length;U++){let K=Math.min(255,132+0.61*Z[U]+W()*17);X.set([K,K,K,255],4*U)}let H=new j7(X,256,256);return H.wrapS=H.wrapT=u9,H.generateMipmaps=!0,H.minFilter=n9,H.magFilter=c9,H.needsUpdate=!0,H}function YX(){let J=new a0,$=WX(),Z=new e6({vertexColors:!0,roughness:0.54,map:$,bumpMap:$,bumpScale:0.42}),Q=new e6({vertexColors:!0,roughness:0.49}),W=new e6({vertexColors:!0,roughness:0.23}),Y=new i6({vertexColors:!0});function X(y,d=0,t=0,JJ=0){let VJ=new a0;return VJ.position.set(d,t,JJ),y.add(VJ),VJ}let H=new Map;function U(y,d,t,JJ){let VJ=t.attributes.position,A=[],NJ=typeof JJ==="function"?null:new AJ(JJ);for(let kJ=0;kJ<VJ.count;kJ++){let UJ=NJ||JJ(VJ.getX(kJ),VJ.getY(kJ),VJ.getZ(kJ));A.push(UJ.r,UJ.g,UJ.b)}if(t.setAttribute("color",new tJ(A,3)),!H.has(y))H.set(y,new Map);let QJ=H.get(y);if(!QJ.has(d))QJ.set(d,[]);QJ.get(d).push(t)}function K(y,d,t,JJ,VJ,A,NJ,QJ,kJ,UJ=0,RJ=0){let YJ=Math.max(NJ,QJ,kJ)>0.34?36:18,FJ=new v6(1,YJ,YJ/2);if(FJ.scale(NJ,QJ,kJ).rotateZ(UJ).rotateX(RJ).translate(JJ,VJ,A),d===Z){let IJ=FJ.attributes.uv;for(let PJ=0;PJ<IJ.count;PJ++)IJ.setXY(PJ,IJ.getX(PJ)*3*NJ,IJ.getY(PJ)*1.6*QJ)}U(y,d,FJ,t)}function q(y,d,t,JJ){let VJ=new AJ(y),A=new AJ(d);return(NJ,QJ)=>VJ.clone().lerp(A,t0((QJ-t)/(JJ-t),0,1))}let G=X(J,0,0.03,0),V=X(G),D=X(G);G.scale.set(0.91,0.79,1.25);let N=q(2114842,8500028,0,1.7),R=q(13017168,16773036,-0.6,0),F=X(J),E=Array.from({length:41},()=>new v7);E.forEach((y,d)=>{if((d?E[d-1]:J).add(y),d)y.position.z=-0.25});let B=new h7([[0,0.87,0.52],[0.5,1.04,0.7],[1,0.99,0.75],[1.7,1.14,0.84],[2.35,1.2,0.87],[3.1,1.09,0.75],[3.65,0.96,0.65],[4.15,0.78,0.59],[5,0.61,0.54],[6,0.47,0.46],[7,0.34,0.4],[8,0.23,0.31],[9,0.135,0.21],[9.9,0.05,0.075],[10,0.003,0.003]].map((y)=>new T(...y))),C=162,_=72,v=[],I=[],P=[],a=[],L=new AJ(5148217),z=new AJ(7841604),p=new AJ(16574625);for(let y=0;y<=C;y++){let[d,t,JJ]=B.getPointAt(y/C).toArray();for(let A=0;A<_;A++){let NJ=A*2*Z7/_,QJ=Math.cos(NJ),kJ=p7(Math.sin(NJ),0.92),UJ=t0((-QJ-0.29)*7,0,1),RJ=1-UJ*0.049*Math.pow(Math.cos(d*10),16);v.push(kJ*t,-0.12+JJ*p7(QJ,0.89)*RJ,-d),I.push(A/_*3,d*0.47);let YJ=t0(Math.sin(6*d+1.7*QJ)+0.36*Math.sin(d*11-8*QJ)-0.48,0,1),FJ=0.68+0.22*Math.cos(9*kJ+d*1.7)**2+0.12*Math.sin(d*8+QJ*7)**2,IJ=L.clone().lerp(z,1-Math.abs(QJ)).multiplyScalar(FJ*(1-0.83*YJ));IJ.lerp(p,UJ*0.94).multiplyScalar(RJ),a.push(IJ.r,IJ.g,IJ.b);let PJ=y*_+A,k=y*_+(A+1)%_;if(y<C)P.push(PJ,k,PJ+_,k,k+_,PJ+_)}if(y%6!==3||d<0.55||d>9.92)continue;let VJ=d<4.3?[-0.66,-0.24,0.24,0.66]:d<6.5?[-0.36,0.36]:[0];for(let A of VJ){let NJ=Math.min(1,(10-d)*0.7),QJ=t*(VJ.length===4?0.227:0.36),kJ=(d<4.3?0.13:d<6.5?0.23:0.29)*NJ,UJ=JJ*Math.sqrt(1-A*A)-0.135,RJ=new v6(1,12,8),YJ=RJ.attributes.position;for(let FJ=0;FJ<YJ.count;FJ++){let IJ=YJ.getX(FJ),PJ=YJ.getY(FJ),k=YJ.getZ(FJ),O=Math.max(0,PJ)*(1-0.82*Math.abs(IJ)**0.65);YJ.setXYZ(FJ,A*t+IJ*QJ,UJ+kJ*(O+Math.min(0,PJ))-A*IJ*QJ*0.82,-d+k*0.21-O*0.105)}RJ.computeVertexNormals(),U(F,Z,RJ,q(2115099,7974205,UJ-0.025,UJ+kJ))}}let m=new N0;m.setAttribute("position",new tJ(v,3)),m.setAttribute("uv",new tJ(I,2)),m.setAttribute("color",new tJ(a,3)),m.setIndex(P),m.computeVertexNormals();let f=p8([m,...H.get(F).get(Z)]);H.delete(F);let l=[],s=[];for(let y=0;y<f.attributes.position.count;y++){let d=t0(-f.attributes.position.getZ(y)*4,0,39.999),t=Math.floor(d),JJ=d-t;s.push(t,t+1,0,0),l.push(1-JJ,JJ,0,0)}f.setAttribute("skinIndex",new a6(s,4)),f.setAttribute("skinWeight",new tJ(l,4));let o=new v8(f,Z);F.add(o),J.updateMatrixWorld(!0),o.bind(new x7(E)),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1;let DJ=[];function b(y,d,t,JJ,VJ,A){let NJ=new T(...d),QJ=new T(...t),kJ=QJ.clone().sub(NJ),UJ=new v6(1,20,12),RJ=UJ.attributes.position;for(let YJ=0;YJ<RJ.count;YJ++){let FJ=(RJ.getY(YJ)+1)*0.5,IJ=o6.lerp(JJ,VJ,FJ);RJ.setXYZ(YJ,RJ.getX(YJ)*IJ,(FJ-0.5)*(kJ.length()+JJ*0.6),RJ.getZ(YJ)*IJ)}UJ.applyQuaternion(new m0().setFromUnitVectors(new T(0,1,0),kJ.normalize())),UJ.translate(...NJ.lerp(QJ,0.5).toArray()),UJ.computeVertexNormals(),U(y,Z,UJ,A)}for(let y of[!1,!0])for(let d of[-1,1]){let t=X(E[y?15:4],d*0.79,-0.18,0),JJ=[d*(y?0.96:0.82),-0.21,y?0.14:-0.45],VJ=X(t,...JJ),A=[d*0.38,-0.42,y?-0.72:0.63],NJ=X(VJ,...A),QJ=q(9219146,4093484,-0.45,0.19);b(t,[0,0,0],JJ,y?0.56:0.41,0.29,QJ),K(VJ,Z,4683569,0,0,0,0.255,0.25,0.25),b(VJ,[0,0,0],A,0.3,0.17,QJ),K(NJ,Z,5738043,0,0,0,0.28,0.128,0.39);let kJ=y?4:5;for(let UJ=0;UJ<kJ;UJ++){let RJ=UJ-(kJ-1)*0.5,YJ=y?-1:1,FJ=[d*RJ*0.098,0,YJ*0.14],IJ=[d*RJ*0.217,-0.09,YJ*((y?0.78:0.62)-0.11*Math.abs(RJ))];if(b(NJ,FJ,IJ,0.113,0.065,7382839),UJ<3)b(NJ,IJ,[IJ[0]*1.08,-0.12,IJ[2]+YJ*0.102],0.071,0.01,5388572)}DJ.push({hip:t,knee:VJ,foot:NJ,rear:y,sign:d})}let ZJ=new h7([[-1.13,0.012,0.02],[-1,0.68,0.66],[-0.6,1.17,1.13],[0,1.36,1.22],[0.45,1.32,1.02],[0.92,1.12,0.71],[1.37,1.02,0.61],[1.78,1.07,0.63],[2.12,1.04,0.68],[2.37,0.88,0.59],[2.53,0.56,0.4],[2.59,0.005,0.01]].map((y)=>new T(...y))),$J=(y,d)=>0.09*(y/1.25)**2+0.13*Math.exp(-((d-0.46)**2)/0.18)-0.026*d;for(let y of[!0,!1]){let d=y?V:D,t=96,JJ=112,VJ=[],A=[],NJ=[];for(let RJ=0;RJ<=96;RJ++){let[YJ,FJ,IJ]=ZJ.getPoint(RJ/96).toArray();for(let PJ=0;PJ<112;PJ++){let k=PJ*2*Z7/112,O=Math.cos(k),j=FJ*p7(Math.sin(k),0.84),u=y?IJ:Math.min(0.42,IJ*0.65),e=$J(j,YJ)+(y?1:-1)*p7(O,0.72)*(O>0?u:0.07),r=RJ*112+PJ,BJ=RJ*112+(PJ+1)%112;if(VJ.push(j*(y?1:0.97),e,YJ*(y?1:0.97)),A.push(PJ/112*3,RJ/96*1.8),RJ<96)NJ.push(r,r+112,BJ,BJ,r+112,BJ+112)}}let QJ=new N0;QJ.setAttribute("position",new tJ(VJ,3)),QJ.setAttribute("uv",new tJ(A,2)),QJ.setIndex(y?NJ:NJ.reverse()),QJ.computeVertexNormals();let kJ=new AJ(5541428),UJ=new AJ(12244576);U(d,Z,QJ,(RJ,YJ,FJ)=>{let IJ=(YJ-$J(RJ,FJ))*(y?1:-1);if(IJ<-0.018)return new AJ(IJ<-0.045?10168128:15423584);if(!y)return R(RJ,YJ);let PJ=kJ.clone().lerp(UJ,t0(1-IJ*2.4,0,1)),k=Math.abs(RJ),O=0.68+0.32*t0(FJ+0.3,0,1),j=(e,r,BJ,WJ)=>t0(1.4-((k-e)**2+(YJ-r)**2+(FJ-BJ)**2)/WJ**2,0,1),u=j(0.28,0.34,2.56,0.064)+j(0.42,0.24,2.56,0.05)+j(0.54,0.31,2.5,0.05)+j(1.05,0.37,1.83,0.081)+j(1.02,0.25,1.63,0.052)+j(1.03,0.36,1.52,0.05)+j(1.28,0.56,0.03,0.112)+j(1.18,0.72,-0.11,0.077)+j(1.27,0.49,-0.19,0.063);return PJ.multiplyScalar(O*(1-0.57*u))});for(let RJ of[-1,1])(y?[[1.05,1],[1.53,0.98],[2.04,0.98],[2.4,0.66],[2.52,0.25]]:[[1.26,0.92],[1.87,0.97],[2.3,0.72]]).forEach(([FJ,IJ],PJ)=>{let k=y&&(PJ===1||PJ===3)?0.265:0.165+PJ%2*0.04,O=new b7([[0.001,0],[0.031,0.014],[0.077,0.4],[0.105,0.83],[0.097,1]].map(([j,u])=>new xJ(j,u*k)),18);O.translate(0,-k,0).rotateX(-0.18).rotateZ(y?0:Z7).translate(RJ*IJ,0.078*IJ*IJ-0.026*FJ,FJ),U(d,Q,O,16776166)})}K(D,Q,10562376,0,0.015,0.46,0.78,0.21,0.56),K(D,Q,16210028,0,0.016,1.6,0.8,0.139,0.743),K(D,Q,16742280,0,0.011,1.72,0.724,0.143,0.59),K(G,Q,8659771,0,0.03,0.12,0.96,0.5,0.71);let _J=X(G),hJ=[],c=[];for(let y of[-1,1]){K(_J,Z,N,y*0.715,1.012,0.025,0.602,0.771,0.713);let d=X(_J,y*0.77,1.275,0.42);d.scale.set(0.83,0.86,0.9),hJ.push(d),K(d,Q,2573338,0,0,0,0.53,0.61,0.355),K(d,Q,q(10316839,16772551,-0.58,-0.16),0,0,0.047,0.506,0.575,0.36);let t=X(d,-y*0.14,0.049,0.327);c.push(t),t.scale.set(1.12,1.09,0.89),t.rotation.y=-y*0.38,K(t,W,3219752,0,0,0,0.332,0.394,0.135),K(t,W,q(16762413,9588756,-0.31,0.13),0,0,0.024,0.303,0.364,0.134),K(t,W,1054762,0,0.035,0.057,0.155,0.305,0.14),K(t,Y,16777215,-0.092,0.16,0.184,0.088,0.092,0.035),K(t,Y,16777215,0.114,-0.085,0.177,0.038,0.04,0.018),K(_J,Z,3499300,y*0.714,1.696,0.326,0.41,0.089,0.194,-y*0.12),K(V,Z,7577658,y*0.56,0.535,2.12,0.275,0.22,0.292),K(V,Q,5334304,y*0.56,0.656,2.265,0.153,0.105,0.14,-y*0.21),K(V,Q,1450255,y*0.56,0.675,2.296,0.114,0.088,0.125,-y*0.21),K(V,Z,q(11517011,5013808,0.27,0.67),y*1.039,0.405,0.42,0.311,0.298,0.457)}for(let y=0;y<5;y++){let d=y*0.35;K(V,Z,5342003,0,1.21*Math.cos(d),-0.95*Math.sin(d),0.16,0.24,0.2,0,-d)}for(let[y,d]of H)for(let[t,JJ]of d){let VJ=new B0(p8(JJ),t);VJ.castShadow=VJ.receiveShadow=t!==Y,y.add(VJ)}return{root:J,head:G,skull:_J,upper:V,lower:D,eyes:hJ,pupils:c,bones:E,legs:DJ}}function S$(J){let $=new f8({canvas:J,alpha:!0,antialias:!0});$.shadowMap.enabled=!0,$.shadowMap.type=d9;let Z=new y8,Q=new t6(-7,7,7,-7,0.1,45);Q.position.set(0,1.25,14),Q.lookAt(0,0.08,0);let W=YX();Z.add(W.root,new h8(16775664,9161211,1.48));let Y=new $7(16774358,2.29);Y.position.set(-8,14,8),Y.castShadow=!0,Object.assign(Y.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:32}),Y.shadow.mapSize.set(1024,1024),Y.shadow.normalBias=0.023,Y.shadow.bias=-0.0006;let X=new $7(16776909,3.1);X.position.set(2,3,-5);let H=new $7(16774389,0.81);H.position.set(4,1,6),Z.add(Y,X,H);let U=()=>{let K=Math.min(900,Math.ceil(J.clientWidth*t0(window.devicePixelRatio,1.25,2)));$.setSize(K,K,!1)};return U(),new ResizeObserver(U).observe(J),(K,q,G,V=0,D=G*2.1)=>{let N=Math.abs(K),R=0.73-0.145*N,F=9.65+4.65*N;Q.position.set(0,20*Math.sin(R),20*Math.cos(R)),Q.lookAt(0,0,0),Q.zoom=14/F,Q.updateProjectionMatrix(),W.root.position.set(3.2*K,0.035*Math.sin(G*2.8),1.92*(1-N)),W.root.rotation.y=K*1.34,W.head.rotation.x=-0.2*(1-N)-0.03*N,W.head.rotation.z=0.025*Math.sin(G*1.8)*(1-N),W.skull.rotation.x=-0.075-0.36*q,W.upper.rotation.x=-0.66*q,W.lower.rotation.x=0.54*q,W.eyes.forEach((B)=>{B.rotation.y=Math.sign(B.position.x)*(0.62+0.41*N),B.scale.y=0.86*(1-0.96*Math.exp(-((G%4.2-3.83)**2)/0.004))}),W.pupils.forEach((B)=>B.position.x=-Math.sign(B.parent.position.x)*0.088+0.025*Math.sin(G*2.2));let E=0;W.bones.forEach((B,C)=>{let _=C*0.25,I=(0.41*Math.sin(_*0.7)-2.26*o6.smoothstep(_,4.55,9.4))*(1-N)+(0.13+0.48*V+0.18*N)*Math.sin(D-_*1.08)*_/10;B.rotation.y=I-E,E=I});for(let{hip:B,knee:C,foot:_,rear:v,sign:I}of W.legs){let P=Math.sin(D+I*Z7*0.5+(v?Z7:0));B.rotation.y=I*((v?-0.36:-0.13)+0.32*V+(0.09+0.26*V)*P),B.rotation.z=I*(0.19+0.17*N+0.115*P),C.rotation.y=I*(v?-0.13:0.08)*P,_.rotation.y=I*(v?-0.37:0.62),_.rotation.x=(v?1:-1)*(0.14+0.21*P)}$.render(Z,Q)}}window.mountCrocodile=S$;})();
