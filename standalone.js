(function () {
  'use strict';

  var n$2,t$3,r$2,i$2,f$2,u$2,o$2,e$3,l$2,c$2,a$2,h$2=Symbol.for("pv"),p$2={},y$3=[],v$2=/^m(i|n|o|s|text|space)$/,w$2=Array.isArray,d$1=y$3.slice,_$2=Object.assign;function g$2(n){n&&n.parentNode&&n.remove();}function k$2(n,t,r){var i,f,u,o={},e=arguments.length;for(u in t)"key"==u?i=t[u]:"ref"==u&&"function"!=typeof n?f=t[u]:o[u]=t[u];return e>2&&(o.children=e>3?d$1.call(arguments,2):r),m$4(n,o,i,f,null)}function m$4(r,i,f,u,o){var e={type:r,props:i,key:f,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:h$2,__v:o||++t$3,__i:-1,__u:0};return !o&&n$2.vnode&&n$2.vnode(e),e}function $(n){return n.children}function x$2(n,t){this.props=n,this.context=t,this.__g=0;}function S$2(n,t){if(null!=t){for(var r;t<n.__k.length;t++)if((r=n.__k[t])&&r.__e)return r.__e;if("function"!=typeof n.type||n.props.__P)return null}return n.__&&S$2(n.__,n.__i+1)}function C$2(t){(8&t.__g||(t.__g|=8,i$2.push(t),u$2++))&&f$2==n$2.debounceRendering||((f$2=n$2.debounceRendering)||queueMicrotask)(j$2);}function j$2(){try{for(var t,r,e,l,c,a,s,p=1;i$2.length;)if(n$2.__k&&n$2.__k(),i$2.length>p&&i$2.sort(o$2),t=i$2.shift(),p=i$2.length,t&&8&t.__g&&(c=t.__P)&&(l=(r=t.__v).__e,a=[],s=[],(e=_$2({constructor:h$2},r)).__v=r.__v+1,n$2.vnode&&n$2.vnode(e),N(c,e,r,t.__n,c.namespaceURI,32&r.__u?[l]:null,a,l||S$2(r),32&r.__u,s),e.__v=r.__v,e.__.__k[e.__i]=e,B$1(a,e,s),r.__=r.__e=null,e.__e!=l))for(;(e=e.__)&&e.__c&&!e.props.__P;)e.__e=null,e.__k.some(function(n){return n&&(e.__e=n.__e)});}finally{(u$2=i$2.length)&&(f$2||queueMicrotask)(j$2);}}function L(n,t,r,i,f,u,o,e,l,c,a){var s,h,v,d,_,g,k,b=i.__k||y$3;for(w$2(t)||(t=[t]),l=H(r,t,b,l,g=t.length),s=0;s<g;s++)null!=(v=r.__k[s])&&(h=~v.__i&&b[v.__i]||p$2,v.__i=s,k=N(n,v,h,f,u,o,e,l,c,a),d=v.__e,(h.ref!=v.ref||8&h.__u)&&(h.ref&&E(h.ref,null,v,h),v.ref&&a.push(v.ref,v.__c||d,v)),_=_||d,!(4&v.__u)||v.__v&&l&&l==h.__e&&"function"==typeof v.type?"function"==typeof v.type&&void 0!==k?l=k:d&&(l=d.nextSibling):l=I(v,l,n,!h.__v),h.__&&(h.__=h.__e=null),v.__u&=-21);return r.__e=_,l}function H(n,t,r,i,f){var u,o,e,l,c,a,s,p,y,v=r.length,d=v,_=0,g=0,k=n.__k=Array(f);for(u=0;u<f;u++)null!=(o=t[u])&&"boolean"!=typeof o&&"function"!=typeof o?("object"!=typeof o||o.constructor===String?o=k[u]=m$4(null,o):w$2(o)?o=k[u]=m$4($,{children:o}):o.constructor===h$2&&o.__b?o=k[u]=m$4(o.type,o.props,o.key,o.ref,o.__v):k[u]=o,l=u+_,o.__=n,o.__b=n.__b+1,e=null,~(c=o.__i=A$2(o,r,l,d))&&(d--,(e=r[c])&&(e.__u|=2)),e&&e.__v?(o.__u|=16,c==l-1?_--:c==l+1?_++:c!=l&&(c>l?_--:_++,g=1)):(~c||(f>v?_--:f<v&&_++),"function"!=typeof o.type&&(o.__u|=4))):k[u]=null;if(g){for(a=[],s=[],u=0;u<f;u++)if((o=k[u])&&16&o.__u){for(_=0,p=a.length;_<p;)a[y=_+p>>1]<o.__i?_=y+1:p=y;a[_]=o.__i,s[u]=_+1;}for(_=a.length;u--;)s[u]&&(s[u]==_?_--:k[u].__u|=4);}if(d)for(u=0;u<v;u++)!(e=r[u])||2&e.__u||(e.__e==i&&(i=S$2(e)),F$1(e,e));return i}function I(n,t,r,i){var f,u,o,e,l;if("function"==typeof n.type){if(n.props.__P)return t;if(f=n.__k)for(u=0;u<f.length;u++)(o=f[u])&&(o.__=n,t=I(o,t,r,!1));return t}for(t&&!t.parentNode&&(t=S$2(n))&&!t.parentNode&&(t=null),e=n.__e,l=t;l&&8==l.nodeType;)l=l.nextSibling;for(e!=l&&(!i&&r.moveBefore&&e.parentNode?r.moveBefore(e,t):r.insertBefore(e,t||null)),t=e;(t=t&&t.nextSibling)&&8==t.nodeType&&!t.data.startsWith("$s"););return t}function A$2(n,t,r,i){var f,u=n.key,o=n.type,e=t[r],l=e&&!(2&e.__u);if(null===e&&null==u||l&&u==e.key&&o==e.type)return r;if(i>(l?1:0)){for(f=r-1;f>=0;f--)if((e=t[f])&&!(2&e.__u)&&u==e.key&&o==e.type)return f;for(f=r+1;f<t.length;f++)if((e=t[f])&&!(2&e.__u)&&u==e.key&&o==e.type)return f}return -1}function O$2(n,t,r){null==r&&(r=""),"-"==t[0]?n.setProperty(t,r):n[t]=r;}function P$1(n,t,r,i,f){var u,o;if("style"==t)if("string"==typeof r)n.style.cssText=r;else {if("string"==typeof i&&(n.style.cssText=i=""),i)for(t in i)r&&t in r||O$2(n.style,t);if(r)for(t in r)i&&r[t]===i[t]||O$2(n.style,t,r[t]);}else if("o"==t[0]&&"n"==t[1])"function"!=typeof r&&(r=null),(n.__e||(n.__e={}))[t]=r,r&&"function"==typeof i||(o=a$2[t]||(a$2[t]=T(t)),(n.__a||(n.__a={}))[t]=c$2,u=t!=(t=t.replace(l$2,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?n.addEventListener(t,o,u):n.removeEventListener(t,o,u));else {if("http://www.w3.org/2000/svg"==f)t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=t&&"height"!=t&&"href"!=t&&"list"!=t&&"form"!=t&&"tabIndex"!=t&&"download"!=t&&"rowSpan"!=t&&"colSpan"!=t&&"role"!=t&&"popover"!=t&&t in n)try{return void(n[t]=null==r?"":r)}catch(n){}if("function"==typeof r)return;null==r||!1===r&&"-"!=t[4]?n.removeAttribute(t):n.setAttribute(t,"popover"==t&&1==r?"":r);}}function T(t){return function(r){var i=this.__e;if(i){if(i=i[t],null==r[e$3])r[e$3]=c$2++;else if(r[e$3]<this.__a[t])return;return i(n$2.event?n$2.event(r):r)}}}function N(t,r,i,f,u,o,e,l,c,a){var s,p,v,w,d,k,b,m,M,C,j,H,I,q,A,O,P,T,N=r.type;if(r.constructor!==h$2)return null;128&i.__u&&(c=32&i.__u,s=i.__c.__z)&&(r.__u|=c,p=o=[],8==s.nodeType?l=V(s,o):o.push(s),l=o[0]||l),(s=n$2.__b)&&s(r);n:if("function"==typeof N){v=e.length;try{if(m=r.props,M=(s=N.prototype)&&s.render,C=(s=N.contextType)&&f[s.__c],j=s?C?C.props.value:s.__:f,(w=i.__c)?(r.__c=w,2&w.__g&&(w.__g|=1)):(M?r.__c=w=new N(m,j):(r.__c=w=new x$2(m,j),w.constructor=N,w.render=G),C&&C.sub(w),w.state||(w.state={}),w.__n=f,w.__g|=8,w.__h=[],w.__k=[]),M&&(w.__s||(w.__s=w.state),N.getDerivedStateFromProps&&(w.__s==w.state&&(w.__s=_$2({},w.__s)),_$2(w.__s,N.getDerivedStateFromProps(m,w.__s)))),d=w.props,k=w.state,w.__v=r,i.__c){if(m!==d&&M&&!N.getDerivedStateFromProps&&w.componentWillReceiveProps&&w.componentWillReceiveProps(m,j),r.__v==i.__v&&!(8&w.__g)||!(4&w.__g)&&w.shouldComponentUpdate&&!1===w.shouldComponentUpdate(m,w.__s,j)){r.__v!=i.__v&&(w.props=m,w.state=w.__s,w.__g&=-9),r.__e=i.__e,r.__k=i.__k,r.__k.some(function(n){n&&(n.__=r);}),y$3.push.apply(w.__h,w.__k),w.__k=[],w.__h.length&&e.push(w),l=S$2(i);break n}w.componentWillUpdate&&w.componentWillUpdate(m,w.__s,j),M&&w.componentDidUpdate&&w.__h.push(function(){w.componentDidUpdate(d,k,b);});}else M&&!N.getDerivedStateFromProps&&w.componentWillMount&&w.componentWillMount(),M&&w.componentDidMount&&w.__h.push(w.componentDidMount);w.context=j,w.props=m,w.__P=t,w.__g&=-5,H=n$2.__r,I=M?1:25;do{w.__g&=-9,H&&H(r),s=w.render(w.props,w.state=w.__s,w.context);}while(8&w.__g&&--I);M&&(y$3.push.apply(w.__h,w.__k),w.__k=[]),w.state=w.__s,w.getChildContext&&(f=_$2({},f,w.getChildContext())),M&&i.__c&&w.getSnapshotBeforeUpdate&&(b=w.getSnapshotBeforeUpdate(d,k)),q=s&&s.type===$&&null==s.key?s.props.children:s,m.__P&&(s=l,u=(t=m.__P).namespaceURI,c=o=null,i.props&&i.props.__P!=t&&(i.__k.some(function(n){n&&F$1(n,n);}),i.__k=null),l=i.__k&&S$2(i,0)),l=L(t,q,r,i,f,u,o,e,l,c,a),m.__P&&(r.__e=null,l=s),r.__u&=-161,p&&p.some(g$2),w.__h.length&&e.push(w),1&w.__g&&(w.__g&=-4);}catch(t){if(e.length=v,r.__v=null,c||o)if(t&&t.then){if(r.__u|=128|c,o){for(~(P=o.indexOf(l||void 0))||(P=o.length);(T=o[P-1])&&8==T.nodeType;)P--;for(;P<o.length;P++)if(T=o[P])if(o[P]=null,A){if(T==O)break}else {if(8!=T.nodeType)break;T.data.startsWith("$s")&&(O=V(A=T));}}if(!A){for(;l&&8==l.nodeType&&l.nextSibling;)l=l.nextSibling;A=l;}(s=V(A=r.__c.__z||(r.__c.__z=A)))?(r.__e=A,l=s):r.__e=l,l=l&&l.nextSibling;}else o&&o.some(g$2);else r.__e=i.__e;r.__k||(r.__k=i.__k||[]),r.__k.some(function(n){n&&(n.__=r);}),t&&t.then||z$1(r),(s=i.__c)&&s.__v!=r&&((r.__c=s).__v=r),n$2.__e(t,r,i);}}else l=r.__e=D$1(i.__e,r,i,f,u,o,e,c,a,t);return (s=n$2.diffed)&&s(r),l}function V(n,t){if(n&&8==n.nodeType&&n.data.startsWith("$s"))for(var r=1;n=n.nextSibling;){if(8==n.nodeType)if(n.data.startsWith("$s"))r++;else if(n.data.startsWith("/$s")&&!--r)return n;t&&t.push(n);}}function z$1(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(z$1));}function B$1(t,r,i){for(var f=0;f<i.length;)E(i[f++],i[f++],i[f++]);n$2.__c&&n$2.__c(r,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(n){n.call(r);});}catch(t){n$2.__e(t,r.__v);}});}function D$1(t,r,i,f,u,o,e,l,c,a){var s,h,y,w,_,k,b,m,M=i.props||p$2,$=r.props,x=r.type;if("svg"==x?u="http://www.w3.org/2000/svg":"math"==x?u="http://www.w3.org/1998/Math/MathML":u||(u="http://www.w3.org/1999/xhtml"),o)for(s=0;s<o.length;s++)if((_=o[s])&&(x?_.localName==x:3==_.nodeType)){t=_,o[s]=null;break}if(!t){if(m=a.ownerDocument||document,!x)return m.createTextNode($);t=m.createElementNS(u,x,$.is?$:a),l&&(n$2.__m&&n$2.__m(r,o),l=!1),o=null;}if(x){if(a="template"==x&&t.content||t,o="textarea"==x&&null!=$.defaultValue?null:o&&d$1.call(a.childNodes),!l&&o)for(M={},s=0;s<t.attributes.length;s++)M[(_=t.attributes[s]).name]=_.value;for(s in M)_=M[s],"dangerouslySetInnerHTML"==s?y=_:"children"==s||s in $||"value"==s&&"defaultValue"in $||"checked"==s&&"defaultChecked"in $||P$1(t,s,null,_,u);for(s in $)_=$[s],"children"==s?w=_:"dangerouslySetInnerHTML"==s?h=_:"value"==s?k=_:"checked"==s?b=_:l&&"function"!=typeof _||M[s]===_||P$1(t,s,_,M[s],u);h?(l||y&&(h.__html==y.__html||h.__html==t.innerHTML)||(t.innerHTML=h.__html),r.__k=[]):(y&&(t.textContent=""),("foreignObject"==x||"http://www.w3.org/1998/Math/MathML"==u&&v$2.test(x))&&(u="http://www.w3.org/1999/xhtml"),L(a,w,r,i,f,u,o,e,o?o[0]:i.__k&&S$2(i,0),l,c),o&&o.some(g$2)),l&&"textarea"!=x||(s="value","progress"==x&&null==k?t.removeAttribute(s):null==k||k===t[s]&&("progress"!=x||k)||P$1(t,s,k,M[s],u),s="checked",null!=b&&b!=t[s]&&P$1(t,s,b,M[s],u));}else M===$||l&&t.data==$||(t.data=$);return t}function E(t,r,i,f){try{"function"==typeof t?r?r.__x=t(r)||1:f&&(f=f.__c||f.__e)&&(r=f.__x)&&(f.__x=null,"function"==typeof r?r():t(null)):t.current=r;}catch(t){n$2.__e(t,i);}}function F$1(t,r,i){var f,u,o,e;if(n$2.unmount&&n$2.unmount(t),!(f=t.ref)||f.current&&f.current!=t.__e||E(f,null,r,t),f=t.__c){if(f.componentWillUnmount)try{f.componentWillUnmount();}catch(t){n$2.__e(t,r);}f.__P=f.__n=null;}if(f=t.__k)for(e=0;e<f.length;e++)f[e]&&F$1(f[e],r,"function"!=typeof t.type||i&&!t.props.__P);i||((f=t.__c)&&(f=f.__z)&&(u=V(f,o=[]))&&(f==t.__e&&o.some(g$2),g$2(u),g$2(f)),g$2(t.__e)),t.__e=t.__c=t.__=null;}function G(n,t,r){return this.constructor(n,r)}function J(t,r){var i,f,u,o;n$2.__&&n$2.__(t,r),9==r.nodeType&&(r=r.documentElement),f=(i=t&&32&t.__u)?null:r.__k,r.__k=m$4($,{children:[t]}),u=[],o=[],N(r,r.__k,f||p$2,p$2,r.namespaceURI,f?null:r.firstChild?d$1.call(r.childNodes):null,u,f?f.__e:r.firstChild,i,o),B$1(u,r.__k,o),r.__k.props.children=null;}n$2={__e:function(n,t,r,i){for(var f,o,e;t=t.__;)if((f=t.__c)&&(t=f.__v)&&!(1&f.__g)){f.__g|=4;try{if((e=(o=f.constructor)&&o.getDerivedStateFromError)&&f.setState(o.getDerivedStateFromError(n)),f.componentDidCatch&&(f.componentDidCatch(n,i||{}),e=1),e&&8&f.__g)return void(f.__g|=2)}catch(t){n=t;}}throw u$2=0,n}},t$3=0,r$2=function(n){return null!=n&&n.constructor===h$2},x$2.prototype.setState=function(n,t){var r=this.__s;r&&r!=this.state||(r=this.__s=_$2({},this.state)),"function"==typeof n&&(n=n(_$2({},r),this.props)),n&&(_$2(r,n),this.__v&&(t&&this.__k.push(t),C$2(this)));},x$2.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),C$2(this));},x$2.prototype.render=$,i$2=[],u$2=0,o$2=function(n,t){return n.__v.__b-t.__v.__b},e$3=Symbol(),l$2=/(PointerCapture)$|Capture$/i,c$2=0,a$2={};

  var n$1=function(t,s,r,e){var u;s[0]=0;for(var h=1;h<s.length;h++){var p=s[h++],a=s[h]?(s[0]|=p?1:2,r[s[h++]]):s[++h];3===p?e[0]=a:4===p?e[1]=Object.assign(e[1]||{},a):5===p?(e[1]=e[1]||{})[s[++h]]=a:6===p?e[1][s[++h]]+=a+"":p?(u=t.apply(a,n$1(t,a,r,["",null])),e.push(u),a[0]?s[0]|=2:(s[h-2]=0,s[h]=u)):e.push(a);}return e},t$2=new Map;function e$2(s){var r=t$2.get(this);return r||(r=new Map,t$2.set(this,r)),(r=n$1(this,r.get(s)||(r.set(s,r=function(n){for(var t,s,r=1,e="",u="",h=[0],p=function(n){1===r&&(n||(e=e.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?h.push(0,n,e):3===r&&(n||e)?(h.push(3,n,e),r=2):2===r&&"..."===e&&n?h.push(4,n,0):2===r&&e&&!n?h.push(5,0,!0,e):r>=5&&((e||!n&&5===r)&&(h.push(r,0,e,s),r=6),n&&(h.push(r,n,0,s),r=6)),e="";},a=0;a<n.length;a++){a&&(1===r&&p(),p(a));for(var l=0;l<n[a].length;l++)t=n[a][l],1===r?"<"===t?(p(),h=[h],r=3):e+=t:4===r?"--"===e&&">"===t?(r=1,e=""):e=t+e[0]:u?t===u?u="":e+=t:'"'===t||"'"===t?u=t:">"===t?(p(),r=1):r&&("="===t?(r=5,s=e,e=""):"/"===t&&(r<5||">"===n[a][l+1])?(p(),3===r&&(h=h[0]),r=h,(h=h[0]).push(2,0,r),r=0):" "===t||"\t"===t||"\n"===t||"\r"===t?(p(),r=2):e+=t),3===r&&"!--"===e&&(r=4,h=h[0]);}return p(),h}(s)),r),arguments,[])).length>1?r:r[0]}

  var m$3=e$2.bind(k$2);

  var lzStringExports = {};
  var lzString = {
    get exports(){ return lzStringExports; },
    set exports(v){ lzStringExports = v; },
  };

  (function (module) {
  	// Copyright (c) 2013 Pieroxy <pieroxy@pieroxy.net>
  	// This work is free. You can redistribute it and/or modify it
  	// under the terms of the WTFPL, Version 2
  	// For more information see LICENSE.txt or http://www.wtfpl.net/
  	//
  	// For more information, the home page:
  	// http://pieroxy.net/blog/pages/lz-string/testing.html
  	//
  	// LZ-based compression algorithm, version 1.4.5
  	var LZString = (function() {

  	// private property
  	var f = String.fromCharCode;
  	var keyStrBase64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  	var keyStrUriSafe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
  	var baseReverseDic = {};

  	function getBaseValue(alphabet, character) {
  	  if (!baseReverseDic[alphabet]) {
  	    baseReverseDic[alphabet] = {};
  	    for (var i=0 ; i<alphabet.length ; i++) {
  	      baseReverseDic[alphabet][alphabet.charAt(i)] = i;
  	    }
  	  }
  	  return baseReverseDic[alphabet][character];
  	}

  	var LZString = {
  	  compressToBase64 : function (input) {
  	    if (input == null) return "";
  	    var res = LZString._compress(input, 6, function(a){return keyStrBase64.charAt(a);});
  	    switch (res.length % 4) { // To produce valid Base64
  	    default: // When could this happen ?
  	    case 0 : return res;
  	    case 1 : return res+"===";
  	    case 2 : return res+"==";
  	    case 3 : return res+"=";
  	    }
  	  },

  	  decompressFromBase64 : function (input) {
  	    if (input == null) return "";
  	    if (input == "") return null;
  	    return LZString._decompress(input.length, 32, function(index) { return getBaseValue(keyStrBase64, input.charAt(index)); });
  	  },

  	  compressToUTF16 : function (input) {
  	    if (input == null) return "";
  	    return LZString._compress(input, 15, function(a){return f(a+32);}) + " ";
  	  },

  	  decompressFromUTF16: function (compressed) {
  	    if (compressed == null) return "";
  	    if (compressed == "") return null;
  	    return LZString._decompress(compressed.length, 16384, function(index) { return compressed.charCodeAt(index) - 32; });
  	  },

  	  //compress into uint8array (UCS-2 big endian format)
  	  compressToUint8Array: function (uncompressed) {
  	    var compressed = LZString.compress(uncompressed);
  	    var buf=new Uint8Array(compressed.length*2); // 2 bytes per character

  	    for (var i=0, TotalLen=compressed.length; i<TotalLen; i++) {
  	      var current_value = compressed.charCodeAt(i);
  	      buf[i*2] = current_value >>> 8;
  	      buf[i*2+1] = current_value % 256;
  	    }
  	    return buf;
  	  },

  	  //decompress from uint8array (UCS-2 big endian format)
  	  decompressFromUint8Array:function (compressed) {
  	    if (compressed===null || compressed===undefined){
  	        return LZString.decompress(compressed);
  	    } else {
  	        var buf=new Array(compressed.length/2); // 2 bytes per character
  	        for (var i=0, TotalLen=buf.length; i<TotalLen; i++) {
  	          buf[i]=compressed[i*2]*256+compressed[i*2+1];
  	        }

  	        var result = [];
  	        buf.forEach(function (c) {
  	          result.push(f(c));
  	        });
  	        return LZString.decompress(result.join(''));

  	    }

  	  },


  	  //compress into a string that is already URI encoded
  	  compressToEncodedURIComponent: function (input) {
  	    if (input == null) return "";
  	    return LZString._compress(input, 6, function(a){return keyStrUriSafe.charAt(a);});
  	  },

  	  //decompress from an output of compressToEncodedURIComponent
  	  decompressFromEncodedURIComponent:function (input) {
  	    if (input == null) return "";
  	    if (input == "") return null;
  	    input = input.replace(/ /g, "+");
  	    return LZString._decompress(input.length, 32, function(index) { return getBaseValue(keyStrUriSafe, input.charAt(index)); });
  	  },

  	  compress: function (uncompressed) {
  	    return LZString._compress(uncompressed, 16, function(a){return f(a);});
  	  },
  	  _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
  	    if (uncompressed == null) return "";
  	    var i, value,
  	        context_dictionary= {},
  	        context_dictionaryToCreate= {},
  	        context_c="",
  	        context_wc="",
  	        context_w="",
  	        context_enlargeIn= 2, // Compensate for the first entry which should not count
  	        context_dictSize= 3,
  	        context_numBits= 2,
  	        context_data=[],
  	        context_data_val=0,
  	        context_data_position=0,
  	        ii;

  	    for (ii = 0; ii < uncompressed.length; ii += 1) {
  	      context_c = uncompressed.charAt(ii);
  	      if (!Object.prototype.hasOwnProperty.call(context_dictionary,context_c)) {
  	        context_dictionary[context_c] = context_dictSize++;
  	        context_dictionaryToCreate[context_c] = true;
  	      }

  	      context_wc = context_w + context_c;
  	      if (Object.prototype.hasOwnProperty.call(context_dictionary,context_wc)) {
  	        context_w = context_wc;
  	      } else {
  	        if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate,context_w)) {
  	          if (context_w.charCodeAt(0)<256) {
  	            for (i=0 ; i<context_numBits ; i++) {
  	              context_data_val = (context_data_val << 1);
  	              if (context_data_position == bitsPerChar-1) {
  	                context_data_position = 0;
  	                context_data.push(getCharFromInt(context_data_val));
  	                context_data_val = 0;
  	              } else {
  	                context_data_position++;
  	              }
  	            }
  	            value = context_w.charCodeAt(0);
  	            for (i=0 ; i<8 ; i++) {
  	              context_data_val = (context_data_val << 1) | (value&1);
  	              if (context_data_position == bitsPerChar-1) {
  	                context_data_position = 0;
  	                context_data.push(getCharFromInt(context_data_val));
  	                context_data_val = 0;
  	              } else {
  	                context_data_position++;
  	              }
  	              value = value >> 1;
  	            }
  	          } else {
  	            value = 1;
  	            for (i=0 ; i<context_numBits ; i++) {
  	              context_data_val = (context_data_val << 1) | value;
  	              if (context_data_position ==bitsPerChar-1) {
  	                context_data_position = 0;
  	                context_data.push(getCharFromInt(context_data_val));
  	                context_data_val = 0;
  	              } else {
  	                context_data_position++;
  	              }
  	              value = 0;
  	            }
  	            value = context_w.charCodeAt(0);
  	            for (i=0 ; i<16 ; i++) {
  	              context_data_val = (context_data_val << 1) | (value&1);
  	              if (context_data_position == bitsPerChar-1) {
  	                context_data_position = 0;
  	                context_data.push(getCharFromInt(context_data_val));
  	                context_data_val = 0;
  	              } else {
  	                context_data_position++;
  	              }
  	              value = value >> 1;
  	            }
  	          }
  	          context_enlargeIn--;
  	          if (context_enlargeIn == 0) {
  	            context_enlargeIn = Math.pow(2, context_numBits);
  	            context_numBits++;
  	          }
  	          delete context_dictionaryToCreate[context_w];
  	        } else {
  	          value = context_dictionary[context_w];
  	          for (i=0 ; i<context_numBits ; i++) {
  	            context_data_val = (context_data_val << 1) | (value&1);
  	            if (context_data_position == bitsPerChar-1) {
  	              context_data_position = 0;
  	              context_data.push(getCharFromInt(context_data_val));
  	              context_data_val = 0;
  	            } else {
  	              context_data_position++;
  	            }
  	            value = value >> 1;
  	          }


  	        }
  	        context_enlargeIn--;
  	        if (context_enlargeIn == 0) {
  	          context_enlargeIn = Math.pow(2, context_numBits);
  	          context_numBits++;
  	        }
  	        // Add wc to the dictionary.
  	        context_dictionary[context_wc] = context_dictSize++;
  	        context_w = String(context_c);
  	      }
  	    }

  	    // Output the code for w.
  	    if (context_w !== "") {
  	      if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate,context_w)) {
  	        if (context_w.charCodeAt(0)<256) {
  	          for (i=0 ; i<context_numBits ; i++) {
  	            context_data_val = (context_data_val << 1);
  	            if (context_data_position == bitsPerChar-1) {
  	              context_data_position = 0;
  	              context_data.push(getCharFromInt(context_data_val));
  	              context_data_val = 0;
  	            } else {
  	              context_data_position++;
  	            }
  	          }
  	          value = context_w.charCodeAt(0);
  	          for (i=0 ; i<8 ; i++) {
  	            context_data_val = (context_data_val << 1) | (value&1);
  	            if (context_data_position == bitsPerChar-1) {
  	              context_data_position = 0;
  	              context_data.push(getCharFromInt(context_data_val));
  	              context_data_val = 0;
  	            } else {
  	              context_data_position++;
  	            }
  	            value = value >> 1;
  	          }
  	        } else {
  	          value = 1;
  	          for (i=0 ; i<context_numBits ; i++) {
  	            context_data_val = (context_data_val << 1) | value;
  	            if (context_data_position == bitsPerChar-1) {
  	              context_data_position = 0;
  	              context_data.push(getCharFromInt(context_data_val));
  	              context_data_val = 0;
  	            } else {
  	              context_data_position++;
  	            }
  	            value = 0;
  	          }
  	          value = context_w.charCodeAt(0);
  	          for (i=0 ; i<16 ; i++) {
  	            context_data_val = (context_data_val << 1) | (value&1);
  	            if (context_data_position == bitsPerChar-1) {
  	              context_data_position = 0;
  	              context_data.push(getCharFromInt(context_data_val));
  	              context_data_val = 0;
  	            } else {
  	              context_data_position++;
  	            }
  	            value = value >> 1;
  	          }
  	        }
  	        context_enlargeIn--;
  	        if (context_enlargeIn == 0) {
  	          context_enlargeIn = Math.pow(2, context_numBits);
  	          context_numBits++;
  	        }
  	        delete context_dictionaryToCreate[context_w];
  	      } else {
  	        value = context_dictionary[context_w];
  	        for (i=0 ; i<context_numBits ; i++) {
  	          context_data_val = (context_data_val << 1) | (value&1);
  	          if (context_data_position == bitsPerChar-1) {
  	            context_data_position = 0;
  	            context_data.push(getCharFromInt(context_data_val));
  	            context_data_val = 0;
  	          } else {
  	            context_data_position++;
  	          }
  	          value = value >> 1;
  	        }


  	      }
  	      context_enlargeIn--;
  	      if (context_enlargeIn == 0) {
  	        context_enlargeIn = Math.pow(2, context_numBits);
  	        context_numBits++;
  	      }
  	    }

  	    // Mark the end of the stream
  	    value = 2;
  	    for (i=0 ; i<context_numBits ; i++) {
  	      context_data_val = (context_data_val << 1) | (value&1);
  	      if (context_data_position == bitsPerChar-1) {
  	        context_data_position = 0;
  	        context_data.push(getCharFromInt(context_data_val));
  	        context_data_val = 0;
  	      } else {
  	        context_data_position++;
  	      }
  	      value = value >> 1;
  	    }

  	    // Flush the last char
  	    while (true) {
  	      context_data_val = (context_data_val << 1);
  	      if (context_data_position == bitsPerChar-1) {
  	        context_data.push(getCharFromInt(context_data_val));
  	        break;
  	      }
  	      else context_data_position++;
  	    }
  	    return context_data.join('');
  	  },

  	  decompress: function (compressed) {
  	    if (compressed == null) return "";
  	    if (compressed == "") return null;
  	    return LZString._decompress(compressed.length, 32768, function(index) { return compressed.charCodeAt(index); });
  	  },

  	  _decompress: function (length, resetValue, getNextValue) {
  	    var dictionary = [],
  	        enlargeIn = 4,
  	        dictSize = 4,
  	        numBits = 3,
  	        entry = "",
  	        result = [],
  	        i,
  	        w,
  	        bits, resb, maxpower, power,
  	        c,
  	        data = {val:getNextValue(0), position:resetValue, index:1};

  	    for (i = 0; i < 3; i += 1) {
  	      dictionary[i] = i;
  	    }

  	    bits = 0;
  	    maxpower = Math.pow(2,2);
  	    power=1;
  	    while (power!=maxpower) {
  	      resb = data.val & data.position;
  	      data.position >>= 1;
  	      if (data.position == 0) {
  	        data.position = resetValue;
  	        data.val = getNextValue(data.index++);
  	      }
  	      bits |= (resb>0 ? 1 : 0) * power;
  	      power <<= 1;
  	    }

  	    switch (bits) {
  	      case 0:
  	          bits = 0;
  	          maxpower = Math.pow(2,8);
  	          power=1;
  	          while (power!=maxpower) {
  	            resb = data.val & data.position;
  	            data.position >>= 1;
  	            if (data.position == 0) {
  	              data.position = resetValue;
  	              data.val = getNextValue(data.index++);
  	            }
  	            bits |= (resb>0 ? 1 : 0) * power;
  	            power <<= 1;
  	          }
  	        c = f(bits);
  	        break;
  	      case 1:
  	          bits = 0;
  	          maxpower = Math.pow(2,16);
  	          power=1;
  	          while (power!=maxpower) {
  	            resb = data.val & data.position;
  	            data.position >>= 1;
  	            if (data.position == 0) {
  	              data.position = resetValue;
  	              data.val = getNextValue(data.index++);
  	            }
  	            bits |= (resb>0 ? 1 : 0) * power;
  	            power <<= 1;
  	          }
  	        c = f(bits);
  	        break;
  	      case 2:
  	        return "";
  	    }
  	    dictionary[3] = c;
  	    w = c;
  	    result.push(c);
  	    while (true) {
  	      if (data.index > length) {
  	        return "";
  	      }

  	      bits = 0;
  	      maxpower = Math.pow(2,numBits);
  	      power=1;
  	      while (power!=maxpower) {
  	        resb = data.val & data.position;
  	        data.position >>= 1;
  	        if (data.position == 0) {
  	          data.position = resetValue;
  	          data.val = getNextValue(data.index++);
  	        }
  	        bits |= (resb>0 ? 1 : 0) * power;
  	        power <<= 1;
  	      }

  	      switch (c = bits) {
  	        case 0:
  	          bits = 0;
  	          maxpower = Math.pow(2,8);
  	          power=1;
  	          while (power!=maxpower) {
  	            resb = data.val & data.position;
  	            data.position >>= 1;
  	            if (data.position == 0) {
  	              data.position = resetValue;
  	              data.val = getNextValue(data.index++);
  	            }
  	            bits |= (resb>0 ? 1 : 0) * power;
  	            power <<= 1;
  	          }

  	          dictionary[dictSize++] = f(bits);
  	          c = dictSize-1;
  	          enlargeIn--;
  	          break;
  	        case 1:
  	          bits = 0;
  	          maxpower = Math.pow(2,16);
  	          power=1;
  	          while (power!=maxpower) {
  	            resb = data.val & data.position;
  	            data.position >>= 1;
  	            if (data.position == 0) {
  	              data.position = resetValue;
  	              data.val = getNextValue(data.index++);
  	            }
  	            bits |= (resb>0 ? 1 : 0) * power;
  	            power <<= 1;
  	          }
  	          dictionary[dictSize++] = f(bits);
  	          c = dictSize-1;
  	          enlargeIn--;
  	          break;
  	        case 2:
  	          return result.join('');
  	      }

  	      if (enlargeIn == 0) {
  	        enlargeIn = Math.pow(2, numBits);
  	        numBits++;
  	      }

  	      if (dictionary[c]) {
  	        entry = dictionary[c];
  	      } else {
  	        if (c === dictSize) {
  	          entry = w + w.charAt(0);
  	        } else {
  	          return null;
  	        }
  	      }
  	      result.push(entry);

  	      // Add w+entry[0] to the dictionary.
  	      dictionary[dictSize++] = w + entry.charAt(0);
  	      enlargeIn--;

  	      w = entry;

  	      if (enlargeIn == 0) {
  	        enlargeIn = Math.pow(2, numBits);
  	        numBits++;
  	      }

  	    }
  	  }
  	};
  	  return LZString;
  	})();

  	if( module != null ) {
  	  module.exports = LZString;
  	} else if( typeof angular !== 'undefined' && angular != null ) {
  	  angular.module('LZString', [])
  	  .factory('LZString', function () {
  	    return LZString;
  	  });
  	}
  } (lzString));

  var LZString = lzStringExports;

  var t$1,r$1,u$1,o$1=Object.is,i$1=0,f$1=[],c$1=[],e$1=n$2,a$1=e$1.__r,v$1=e$1.diffed,l$1=e$1.__c,h$1=e$1.unmount;function m$2(n){var u=t$1++;e$1.__h&&e$1.__h(r$1,u,i$1||n),i$1=0;var o=r$1.__H||(r$1.__H={__:[],__h:[]});return o.__[u]||(o.__[u]={})}function s$1(n){return i$1=1,p$1(D,n)}function p$1(n,t,u){var i,f=m$2(2);return f.t=n,f.__c||(f.__=[u?u(t):D(void 0,t),function(n){var t=(f.__N||f.__)[0],r=f.t(t,n);o$1(t,r)||(f.__N=[r,f.__[1]],f.__c.setState({}));}],f.__c=r$1,r$1.__f||(r$1.__f=!0,r$1.shouldComponentUpdate=(i=r$1.shouldComponentUpdate,function(n,t,r){var u=this.__H;if(!u)return !0;var f=!1,c=this.props!=n;if(u.__.some(function(n){n.__N&&(f=!0,o$1(n.__[0],n.__N[0])||(c=!0));}),i){var e=i.call(this,n,t,r);return f?e||c:e}return !f||c}))),f.__}function y$2(n,t){var u=m$2(3);!e$1.__s&&C$1(u.__H,t)&&(u.__P=!0,u.__=n,u.u=t,r$1.__H.__h.push(u));}function _$1(n){return i$1=5,A$1(function(){return {current:n}},[])}function A$1(n,t){var r=m$2(7);return C$1(r.__H,t)&&(r.__=n(),r.__H=t),r.__}function x$1(n){for(var t,r=[],u=function(){try{z(t);}catch(u){n?e$1.__e(u,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw u},r.push(t));}};t=c$1.shift();)u();c$1=r;}function O$1(){var n;do{for(x$1(1);n=f$1.shift();){var t=n.__H;if(n.__P&&t)try{t.__h.some(z),t.__h.some(B),t.__h=[];}catch(r){t.__h=[],e$1.__e(r,n.__v);}}}while(c$1.length)}e$1.__k=x$1,e$1.__r=function(n){a$1&&a$1(n);var u=n.__c,o=u.__H;o&&(r$1==u?u.__h=[]:(o.__h.some(z),o.__h.some(B)),o.__h=[],o.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})),r$1=u,t$1=0;},e$1.diffed=function(n){v$1&&v$1(n);var t=n.__c;t&&t.__H&&(t.__H.__h.length&&k$1(f$1.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u);})),r$1=null;},e$1.__c=function(n,t){t.some(function(n){try{n.__h.some(z),n.__h=n.__h.filter(function(n){return !n.__||B(n)});}catch(t){n.__h=[function(){throw t}];}}),l$1&&l$1(n,t);},e$1.unmount=function(n){h$1&&h$1(n);var t,r,u=n.__c;u&&u.__H&&(u.__H.__.some(function(u){try{if(u.__P&&u.__c){if(void 0===r){for(r=n.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c;}u.__P=r,k$1(c$1.push(u));}else z(u);}catch(n){t=n;}}),u.__H=void 0,t&&e$1.__e(t,u.__v));};var P="function"==typeof requestAnimationFrame;function g$1(n){var t=function(){clearTimeout(r),P&&cancelAnimationFrame(u),setTimeout(n);},r=setTimeout(t,35),u=P&&requestAnimationFrame(t);}function k$1(n){1!=n&&u$1==e$1.requestAnimationFrame||((u$1=e$1.requestAnimationFrame)||g$1)(O$1);}function z(n){var t=n.__c;"function"==typeof t&&(n.__c=void 0,t());}function B(n){n.__c=n.__();}function C$1(n,t){return !n||n.length!=t.length||t.some(function(t,r){return !o$1(t,n[r])})}function D(n,t){return "function"==typeof t?t(n):t}

  const i=Symbol.for("preact-signals");function t(){if(h>1){h--;return}let i,t=!1;!function(){let i=r;r=void 0;while(void 0!==i){const t=i.S;if(t.v===i.v)for(let n=t.t;void 0!==n;n=n.x)if(n.i===i.i)n.i=t.i;i=i.o;}}();while(void 0!==e){let n=e;e=void 0;c++;while(void 0!==n){const o=n.u;n.u=void 0;n.f&=-3;if(!(8&n.f)&&w$1(n))try{n.c();}catch(n){if(!t){i=n;t=!0;}}n=o;}}c=0;h--;if(t)throw i}function n(i){if(h>0)return i();l=++u;h++;try{return i()}finally{t();}}let o,s,e;function f(i){const t=o,n=s;o=void 0;s=void 0;try{return i()}finally{o=t;s=n;}}let r,h=0,c=0,u=0,l=0,d=0;function v(i){if(void 0===o)return;let t=i.n;if(void 0===t||t.t!==o){t={i:0,S:i,p:o.s,n:void 0,t:o,e:void 0,x:void 0,r:t};if(void 0!==o.s)o.s.n=t;o.s=t;i.n=t;if(32&o.f)i.S(t);return t}else if(-1===t.i){t.i=0;if(void 0!==t.n){t.n.p=t.p;if(void 0!==t.p)t.p.n=t.n;t.p=o.s;t.n=void 0;o.s.n=t;o.s=t;}return t}}function y$1(i,t){this.v=i;this.i=0;this.n=void 0;this.t=void 0;this.l=0;this.W=null==t?void 0:t.watched;this.Z=null==t?void 0:t.unwatched;this.name=null==t?void 0:t.name;}y$1.prototype.brand=i;y$1.prototype.h=function(){return !0};y$1.prototype.S=function(i){const t=this.t;if(t!==i&&void 0===i.e){i.x=t;this.t=i;if(void 0!==t)t.e=i;else f(()=>{var i;null==(i=this.W)||i.call(this);});}};y$1.prototype.U=function(i){if(void 0!==this.t){const t=i.e,n=i.x;if(void 0!==t){t.x=n;i.e=void 0;}if(void 0!==n){n.e=t;i.x=void 0;}if(i===this.t){this.t=n;if(void 0===n)f(()=>{var i;null==(i=this.Z)||i.call(this);});}}};y$1.prototype.subscribe=function(i){return x(()=>{const t=this.value;f(()=>i(t));},{name:"sub"})};y$1.prototype.valueOf=function(){return this.value};y$1.prototype.toString=function(){return this.value+""};y$1.prototype.toJSON=function(){return this.value};y$1.prototype.peek=function(){return f(()=>this.value)};Object.defineProperty(y$1.prototype,"value",{get(){const i=v(this);if(void 0!==i)i.i=this.i;return this.v},set(i){if(i!==this.v){if(c>100)throw new Error("Cycle detected");!function(i){if(0!==h&&0===c)if(i.l!==l){i.l=l;r={S:i,v:i.v,i:i.i,o:r};}}(this);this.v=i;this.i++;d++;h++;try{for(let i=this.t;void 0!==i;i=i.x)i.t.N();}finally{t();}}}});function a(i,t){return new y$1(i,t)}function w$1(i){for(let t=i.s;void 0!==t;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return !0;return !1}function b$1(i){for(let t=i.s;void 0!==t;t=t.n){const n=t.S.n;if(void 0!==n)t.r=n;t.S.n=t;t.i=-1;if(void 0===t.n){i.s=t;break}}}function _(i){let t,n=i.s;while(void 0!==n){const i=n.p;if(-1===n.i){n.S.U(n);if(void 0!==i)i.n=n.n;if(void 0!==n.n)n.n.p=i;}else t=n;n.S.n=n.r;if(void 0!==n.r)n.r=void 0;n=i;}i.s=t;}function j$1(i,t){y$1.call(this,void 0,t);this.x=i;this.s=void 0;this.g=d-1;this.f=4;}j$1.prototype=new y$1;j$1.prototype.h=function(){this.f&=-3;if(1&this.f)return !1;if(32==(36&this.f))return !0;this.f&=-5;if(this.g===d)return !0;this.g=d;this.f|=1;if(this.i>0&&!w$1(this)){this.f&=-2;return !0}const i=o;try{b$1(this);o=this;const i=this.x();if(16&this.f||this.v!==i||0===this.i){this.v=i;this.f&=-17;this.i++;}}catch(i){this.v=i;this.f|=16;this.i++;}o=i;_(this);this.f&=-2;return !0};j$1.prototype.S=function(i){if(void 0===this.t){this.f|=36;for(let i=this.s;void 0!==i;i=i.n)i.S.S(i);}y$1.prototype.S.call(this,i);};j$1.prototype.U=function(i){if(void 0!==this.t){y$1.prototype.U.call(this,i);if(void 0===this.t){this.f&=-33;for(let i=this.s;void 0!==i;i=i.n)i.S.U(i);}}};j$1.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(let i=this.t;void 0!==i;i=i.x)i.t.N();}};Object.defineProperty(j$1.prototype,"value",{get(){if(1&this.f)throw new Error("Cycle detected");const i=v(this);this.h();if(void 0!==i)i.i=this.i;if(16&this.f)throw this.v;return this.v}});function p(i,t){return new j$1(i,t)}function O(i){const n=i.j;i.j=void 0;if("function"==typeof n){h++;const s=o;o=void 0;try{n();}catch(t){i.x=void 0;i.f&=-2;i.f|=8;m$1(i);throw t}finally{o=s;t();}}}function m$1(i){for(let t=i.s;void 0!==t;t=t.n)t.S.U(t);i.s=void 0;O(i);}function g(i){if(o!==this)throw new Error("Out-of-order effect");_(this);o=i;this.f&=-2;try{if(8&this.f)m$1(this);}finally{t();}}function S$1(i,t){this.x=i;this.j=void 0;this.s=void 0;this.u=void 0;this.f=32;this.name=null==t?void 0:t.name;if(s)s.push(this);}S$1.prototype.c=function(){const i=this.S();try{if(8&this.f)return;if(void 0===this.x)return;const t=this.x();if("function"==typeof t)this.j=t;}finally{i();}};S$1.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1;this.f&=-9;O(this);b$1(this);h++;const i=o;o=this;return g.bind(this,i)};S$1.prototype.N=function(){if(!(2&this.f)){this.f|=2;this.u=e;e=this;}};S$1.prototype.d=function(){this.x=void 0;this.f|=8;if(!(1&this.f))m$1(this);};S$1.prototype.dispose=function(){this.d();};function x(i,t){const n=new S$1(i,t);try{n.c();}catch(i){n.d();throw i}const o=n.d.bind(n);o[Symbol.dispose]=o;return o}

  const m="undefined"!=typeof window&&!!window.__PREACT_SIGNALS_DEVTOOLS__;let y,b,w=[];x(function(){y=this.N;})();function k(t,i){n$2[t]=i.bind(null,n$2[t]||(()=>{}));}function A(t){if(b){const t=b;b=void 0;t();}b=t&&t.S();}function q({data:t}){const i=useSignal(t);i.name="ReactiveDom";i.value=t;const[n,e]=A$1(()=>{let t=this,n=this.__v;while(n=n.__)if(n.__c){n.__c.__$f|=4;break}const e=p(()=>{let t=i.value.value;return 0===t?0:!0===t?"":t||""}),f=p(()=>!Array.isArray(e.value)&&!r$2(e.value)),r=x(function(){this.N=C;if(f.value){const i=e.value;if(t.__v&&t.__v.__e&&3===t.__v.__e.nodeType)t.__v.__e.data=i;}}),u=this.__$u.d;this.__$u.d=function(){r();u.call(this);};return [f,e]},[]);return n.value?e.peek():e.value}q.displayName="ReactiveTextNode";Object.defineProperties(y$1.prototype,{constructor:{configurable:!0,value:k$2($,null).constructor},type:{configurable:!0,value:q},props:{configurable:!0,get(){const t=this;return {data:{get value(){return t.value}}}}},__b:{configurable:!0,value:1}});k("__b",(t,i)=>{A();if("string"==typeof i.type){let t,n=i.props;for(let e in n){if("children"===e)continue;let o=n[e];if(o instanceof y$1){if(!t)i.__np=t={};t[e]=o;n[e]=o.peek();}}}t(i);});k("__r",(t,n)=>{t(n);if(n.type!==$){A();let t,i=n.__c;if(i){i.__$f&=-2;t=i.__$u;if(void 0===t)i.__$u=t=function(t,i){let n;x(function(){n=this;},{name:i});n.c=t;return n}(function(t){return function(){var i;if(m)null==(i=this.y)||i.call(this);t.__$f|=1;t.setState({});}}(i),"function"==typeof n.type?n.type.displayName||n.type.name:"");}A(t);}});k("__e",(t,i,n,e)=>{A();t(i,n,e);});k("diffed",(t,i)=>{A();let n;if("string"==typeof i.type&&(n=i.__e)){let t=i.__np,e=i.props,o=n.U;if(o)for(let i in o){let n=o[i];if(!(void 0===n||t&&i in t)){n.d();o[i]=void 0;}}if(t){if(!o){o={};n.U=o;}for(let i in t){let f=o[i],r=t[i];if(void 0===f){f=S(n,i,r,e);o[i]=f;}else f.o(r,e);}}}t(i);});function S(t,i,n,e){const o=i in t&&void 0===t.ownerSVGElement,f=a(n);return {o:(t,i)=>{f.value=t;e=i;},d:x(function(){this.N=C;const n=f.value.value;if(e[i]!==n){e[i]=n;if(o)t[i]=n;else if(null!=n&&(!1!==n||"-"===i[4]))t.setAttribute(i,n);else t.removeAttribute(i);}})}}k("unmount",(t,i)=>{if("string"==typeof i.type){let t=i.__e;if(t){const i=t.U;if(i){t.U=void 0;for(let t in i){let n=i[t];if(n)n.d();}}}let n=i.__np;if(n){let t=i.props;for(let i in n)t[i]=n[i];}i.__np=void 0;}else {let t=i.__c;if(t){t.__$f|=8;const i=t.__$u;if(i){t.__$u=void 0;i.d();}const n=t.__$m;if(n){t.__$m=void 0;let i;while(i=n.pop())if(i[Symbol.dispose])i[Symbol.dispose]();}}}t(i);});k("__k",t=>f(t));k("__h",(t,i,n,e)=>{if(e<3)i.__$f|=2;t(i,n,e);});x$2.prototype.shouldComponentUpdate=function(t,i){if(this.__R)return !0;const n=this.__$u,e=n&&void 0!==n.s;for(let t in i)return !0;if(this.__f||"boolean"==typeof this.u&&!0===this.u){const t=2&this.__$f;if(!(e||t||4&this.__$f))return !0;if(1&this.__$f)return !0}else {if(!(e||4&this.__$f))return !0;if(3&this.__$f)return !0}for(let i in t)if("__source"!==i&&t[i]!==this.props[i])return !0;for(let i in this.props)if(!(i in t))return !0;return !1};function useSignal(t,i){return A$1(()=>a(t,i),[])}const F=t=>{queueMicrotask(()=>{queueMicrotask(t);});};function j(){n(()=>{let t;while(t=w.shift())y.call(t);});}function C(){if(1===w.push(this))(n$2.requestAnimationFrame||F)(j);}

  function fnProperty(fn, base, prop, objs) {
      return Math.ceil(objs.map((o) => o[prop] ?? 0).reduce(fn, base));
  }
  function mulp(prop, ...objs) {
      return fnProperty((a, b) => a * b, 1, prop, objs);
  }
  function sump(prop, ...objs) {
      return fnProperty((a, b) => a + b, 0, prop, objs);
  }
  function sum(...stats) {
      return stats.reduce((a, b) => a + b, 0);
  }

  const keys = Object.keys;
  const levels = [
      {
          level: -5,
          armor_class: 11,
          hit_points: 1,
          attack_bonus: -1,
          damage_per_action: 1,
          spell_dc: [8, 5],
          perception: 0,
          proficiency_bonus: 0,
          saving_throws: [1, 0, -1],
          ability_modifiers: [1, 0, 0, 0, 0, -1],
          experience: 0,
      },
      {
          level: -4,
          armor_class: 12,
          hit_points: 1,
          attack_bonus: 0,
          damage_per_action: 1,
          spell_dc: [9, 6],
          perception: 1,
          proficiency_bonus: 0,
          saving_throws: [2, 1, -1],
          ability_modifiers: [2, 1, 1, 0, 0, -1],
          experience: 0,
      },
      {
          level: -3,
          armor_class: 13,
          hit_points: 4,
          attack_bonus: 1,
          damage_per_action: 1,
          spell_dc: [10, 7],
          perception: 1,
          proficiency_bonus: 1,
          saving_throws: [3, 1, 0],
          ability_modifiers: [2, 1, 1, 0, 0, -1],
          experience: 2,
      },
      {
          level: -2,
          armor_class: 13,
          hit_points: 8,
          attack_bonus: 1,
          damage_per_action: 1,
          spell_dc: [10, 7],
          perception: 1,
          proficiency_bonus: 1,
          saving_throws: [3, 1, 0],
          ability_modifiers: [2, 1, 1, 0, 0, -1],
          experience: 6,
      },
      {
          level: -1,
          armor_class: 13,
          hit_points: 12,
          attack_bonus: 1,
          damage_per_action: 1,
          spell_dc: [10, 7],
          perception: 1,
          proficiency_bonus: 1,
          saving_throws: [3, 1, 0],
          ability_modifiers: [2, 1, 1, 0, 0, -1],
          experience: 12,
      },
      {
          level: 0,
          armor_class: 14,
          hit_points: 16,
          attack_bonus: 2,
          damage_per_action: 1,
          spell_dc: [10, 7],
          perception: 1,
          proficiency_bonus: 1,
          saving_throws: [4, 2, 0],
          ability_modifiers: [3, 2, 1, 1, 0, -1],
          experience: 25,
      },
      {
          level: 1,
          armor_class: 14,
          hit_points: 26,
          attack_bonus: 3,
          damage_per_action: 2,
          spell_dc: [11, 8],
          perception: 1,
          proficiency_bonus: 2,
          saving_throws: [5, 3, 0],
          ability_modifiers: [3, 2, 1, 1, 0, -1],
          experience: 50,
      },
      {
          level: 2,
          armor_class: 14,
          hit_points: 30,
          attack_bonus: 3,
          damage_per_action: 4,
          spell_dc: [11, 8],
          perception: 1,
          proficiency_bonus: 2,
          saving_throws: [5, 3, 0],
          ability_modifiers: [3, 2, 1, 1, 0, -1],
          experience: 112,
      },
      {
          level: 3,
          armor_class: 14,
          hit_points: 33,
          attack_bonus: 3,
          damage_per_action: 5,
          spell_dc: [11, 8],
          perception: 1,
          proficiency_bonus: 2,
          saving_throws: [5, 3, 0],
          ability_modifiers: [3, 2, 1, 1, 0, -1],
          experience: 175,
      },
      {
          level: 4,
          armor_class: 15,
          hit_points: 36,
          attack_bonus: 4,
          damage_per_action: 8,
          spell_dc: [12, 9],
          perception: 2,
          proficiency_bonus: 2,
          saving_throws: [6, 3, 1],
          ability_modifiers: [4, 3, 2, 1, 1, 0],
          experience: 275,
      },
      {
          level: 5,
          armor_class: 16,
          hit_points: 60,
          attack_bonus: 5,
          damage_per_action: 10,
          spell_dc: [13, 10],
          perception: 2,
          proficiency_bonus: 3,
          saving_throws: [7, 4, 1],
          ability_modifiers: [4, 3, 2, 1, 1, 0],
          experience: 450,
      },
      {
          level: 6,
          armor_class: 16,
          hit_points: 64,
          attack_bonus: 5,
          damage_per_action: 11,
          spell_dc: [13, 10],
          perception: 2,
          proficiency_bonus: 3,
          saving_throws: [7, 4, 1],
          ability_modifiers: [4, 3, 2, 1, 1, 0],
          experience: 575,
      },
      {
          level: 7,
          armor_class: 16,
          hit_points: 68,
          attack_bonus: 5,
          damage_per_action: 13,
          spell_dc: [13, 10],
          perception: 2,
          proficiency_bonus: 3,
          saving_throws: [7, 4, 1],
          ability_modifiers: [4, 3, 2, 1, 1, 0],
          experience: 725,
      },
      {
          level: 8,
          armor_class: 17,
          hit_points: 72,
          attack_bonus: 6,
          damage_per_action: 17,
          spell_dc: [14, 11],
          perception: 3,
          proficiency_bonus: 3,
          saving_throws: [8, 5, 1],
          ability_modifiers: [5, 3, 2, 2, 1, 0],
          experience: 975,
      },
      {
          level: 9,
          armor_class: 18,
          hit_points: 102,
          attack_bonus: 7,
          damage_per_action: 19,
          spell_dc: [15, 12],
          perception: 3,
          proficiency_bonus: 4,
          saving_throws: [9, 5, 2],
          ability_modifiers: [5, 3, 2, 2, 1, 0],
          experience: 1250,
      },
      {
          level: 10,
          armor_class: 18,
          hit_points: 107,
          attack_bonus: 7,
          damage_per_action: 21,
          spell_dc: [15, 12],
          perception: 3,
          proficiency_bonus: 4,
          saving_throws: [9, 5, 2],
          ability_modifiers: [5, 3, 2, 2, 1, 0],
          experience: 1475,
      },
      {
          level: 11,
          armor_class: 18,
          hit_points: 111,
          attack_bonus: 7,
          damage_per_action: 23,
          spell_dc: [15, 12],
          perception: 3,
          proficiency_bonus: 4,
          saving_throws: [9, 5, 2],
          ability_modifiers: [5, 3, 2, 2, 1, 0],
          experience: 1800,
      },
      {
          level: 12,
          armor_class: 18,
          hit_points: 115,
          attack_bonus: 8,
          damage_per_action: 28,
          spell_dc: [15, 12],
          perception: 3,
          proficiency_bonus: 4,
          saving_throws: [10, 6, 2],
          ability_modifiers: [6, 4, 3, 2, 1, 0],
          experience: 2100,
      },
      {
          level: 13,
          armor_class: 19,
          hit_points: 152,
          attack_bonus: 9,
          damage_per_action: 30,
          spell_dc: [16, 13],
          perception: 3,
          proficiency_bonus: 5,
          saving_throws: [11, 7, 2],
          ability_modifiers: [6, 4, 3, 2, 1, 0],
          experience: 2500,
      },
      {
          level: 14,
          armor_class: 19,
          hit_points: 157,
          attack_bonus: 9,
          damage_per_action: 32,
          spell_dc: [16, 13],
          perception: 3,
          proficiency_bonus: 5,
          saving_throws: [11, 7, 2],
          ability_modifiers: [6, 4, 3, 2, 1, 0],
          experience: 2875,
      },
      {
          level: 15,
          armor_class: 19,
          hit_points: 162,
          attack_bonus: 9,
          damage_per_action: 35,
          spell_dc: [16, 13],
          perception: 3,
          proficiency_bonus: 5,
          saving_throws: [11, 7, 2],
          ability_modifiers: [6, 4, 3, 2, 1, 0],
          experience: 3250,
      },
      {
          level: 16,
          armor_class: 20,
          hit_points: 167,
          attack_bonus: 10,
          damage_per_action: 41,
          spell_dc: [17, 14],
          perception: 4,
          proficiency_bonus: 5,
          saving_throws: [12, 7, 3],
          ability_modifiers: [7, 5, 3, 2, 2, 1],
          experience: 3750,
      },
      {
          level: 17,
          armor_class: 21,
          hit_points: 210,
          attack_bonus: 11,
          damage_per_action: 43,
          spell_dc: [18, 15],
          perception: 4,
          proficiency_bonus: 6,
          saving_throws: [13, 8, 3],
          ability_modifiers: [7, 5, 3, 2, 2, 1],
          experience: 4500,
      },
      {
          level: 18,
          armor_class: 21,
          hit_points: 216,
          attack_bonus: 11,
          damage_per_action: 46,
          spell_dc: [18, 15],
          perception: 4,
          proficiency_bonus: 6,
          saving_throws: [13, 8, 3],
          ability_modifiers: [7, 5, 3, 2, 2, 1],
          experience: 5000,
      },
      {
          level: 19,
          armor_class: 21,
          hit_points: 221,
          attack_bonus: 11,
          damage_per_action: 48,
          spell_dc: [18, 15],
          perception: 4,
          proficiency_bonus: 6,
          saving_throws: [13, 8, 3],
          ability_modifiers: [7, 5, 3, 2, 2, 1],
          experience: 5500,
      },
      {
          level: 20,
          armor_class: 22,
          hit_points: 226,
          attack_bonus: 12,
          damage_per_action: 51,
          spell_dc: [19, 16],
          perception: 5,
          proficiency_bonus: 6,
          saving_throws: [14, 9, 3],
          ability_modifiers: [8, 6, 4, 3, 2, 1],
          experience: 6250,
      },
      {
          level: 21,
          armor_class: 22,
          hit_points: 276,
          attack_bonus: 13,
          damage_per_action: 53,
          spell_dc: [20, 17],
          perception: 5,
          proficiency_bonus: 7,
          saving_throws: [15, 9, 4],
          ability_modifiers: [8, 6, 4, 3, 2, 1],
          experience: 8250,
      },
      {
          level: 22,
          armor_class: 22,
          hit_points: 282,
          attack_bonus: 13,
          damage_per_action: 56,
          spell_dc: [20, 17],
          perception: 5,
          proficiency_bonus: 7,
          saving_throws: [15, 9, 4],
          ability_modifiers: [8, 6, 4, 3, 2, 1],
          experience: 10250,
      },
      {
          level: 23,
          armor_class: 22,
          hit_points: 288,
          attack_bonus: 13,
          damage_per_action: 58,
          spell_dc: [20, 17],
          perception: 5,
          proficiency_bonus: 7,
          saving_throws: [15, 9, 4],
          ability_modifiers: [8, 6, 4, 3, 2, 1],
          experience: 12500,
      },
      {
          level: 24,
          armor_class: 23,
          hit_points: 294,
          attack_bonus: 14,
          damage_per_action: 61,
          spell_dc: [20, 17],
          perception: 5,
          proficiency_bonus: 7,
          saving_throws: [16, 10, 4],
          ability_modifiers: [9, 6, 4, 3, 2, 1],
          experience: 15500,
      },
      {
          level: 25,
          armor_class: 24,
          hit_points: 350,
          attack_bonus: 15,
          damage_per_action: 63,
          spell_dc: [21, 18],
          perception: 5,
          proficiency_bonus: 8,
          saving_throws: [17, 11, 4],
          ability_modifiers: [9, 6, 4, 3, 2, 1],
          experience: 18750,
      },
      {
          level: 26,
          armor_class: 24,
          hit_points: 357,
          attack_bonus: 15,
          damage_per_action: 66,
          spell_dc: [21, 18],
          perception: 5,
          proficiency_bonus: 8,
          saving_throws: [17, 11, 4],
          ability_modifiers: [9, 6, 4, 3, 2, 1],
          experience: 22500,
      },
      {
          level: 27,
          armor_class: 24,
          hit_points: 363,
          attack_bonus: 15,
          damage_per_action: 68,
          spell_dc: [21, 18],
          perception: 5,
          proficiency_bonus: 8,
          saving_throws: [17, 11, 4],
          ability_modifiers: [9, 6, 4, 3, 2, 1],
          experience: 26250,
      },
      {
          level: 28,
          armor_class: 25,
          hit_points: 369,
          attack_bonus: 16,
          damage_per_action: 71,
          spell_dc: [22, 19],
          perception: 6,
          proficiency_bonus: 8,
          saving_throws: [18, 11, 5],
          ability_modifiers: [10, 7, 5, 4, 3, 2],
          experience: 30000,
      },
      {
          level: 29,
          armor_class: 26,
          hit_points: 432,
          attack_bonus: 17,
          damage_per_action: 73,
          spell_dc: [23, 20],
          perception: 6,
          proficiency_bonus: 9,
          saving_throws: [19, 12, 5],
          ability_modifiers: [10, 7, 5, 4, 3, 2],
          experience: 33750,
      },
      {
          level: 30,
          armor_class: 26,
          hit_points: 439,
          attack_bonus: 17,
          damage_per_action: 76,
          spell_dc: [23, 20],
          perception: 6,
          proficiency_bonus: 9,
          saving_throws: [19, 12, 5],
          ability_modifiers: [10, 7, 5, 4, 3, 2],
          experience: 38750,
      },
      {
          level: 31,
          armor_class: 26,
          hit_points: 446,
          attack_bonus: 17,
          damage_per_action: 78,
          spell_dc: [23, 20],
          perception: 6,
          proficiency_bonus: 9,
          saving_throws: [19, 12, 5],
          ability_modifiers: [10, 7, 5, 4, 3, 2],
          experience: 44500,
      },
      {
          level: 32,
          armor_class: 26,
          hit_points: 453,
          attack_bonus: 18,
          damage_per_action: 81,
          spell_dc: [24, 21],
          perception: 7,
          proficiency_bonus: 9,
          saving_throws: [20, 13, 5],
          ability_modifiers: [11, 8, 5, 4, 3, 2],
          experience: 51000,
      },
      {
          level: 33,
          armor_class: 27,
          hit_points: 522,
          attack_bonus: 19,
          damage_per_action: 83,
          spell_dc: [25, 22],
          perception: 7,
          proficiency_bonus: 10,
          saving_throws: [21, 13, 6],
          ability_modifiers: [11, 8, 5, 4, 3, 2],
          experience: 58000,
      },
      {
          level: 34,
          armor_class: 27,
          hit_points: 530,
          attack_bonus: 19,
          damage_per_action: 86,
          spell_dc: [25, 22],
          perception: 7,
          proficiency_bonus: 10,
          saving_throws: [21, 13, 6],
          ability_modifiers: [11, 8, 5, 4, 3, 2],
          experience: 67750,
      },
      {
          level: 35,
          armor_class: 27,
          hit_points: 537,
          attack_bonus: 19,
          damage_per_action: 88,
          spell_dc: [25, 22],
          perception: 7,
          proficiency_bonus: 10,
          saving_throws: [21, 13, 6],
          ability_modifiers: [11, 8, 5, 4, 3, 2],
          experience: 77750,
      },
  ];
  const roles = {
      brute: {
          armor_class: 4,
          hit_points: 1.2,
          attack_bonus: 0,
          damage_per_action: 1,
          saving_throws: -2,
          spell_dc: 0,
          initiative: -2,
          perception: -2,
          speed: -10,
          stat_priorities: ["con", "str", "dex", "wis", "cha", "int"],
      },
      magical_striker: {
          armor_class: -4,
          hit_points: 0.6,
          attack_bonus: 4,
          damage_per_action: 1.25,
          saving_throws: -2,
          spell_dc: 2,
          initiative: 0,
          perception: 0,
          speed: -5,
          stat_priorities: ["int", "wis", "cha", "dex", "con", "str"],
      },
      skill_paragon: {
          armor_class: -2,
          hit_points: 1,
          attack_bonus: 2,
          damage_per_action: 1,
          saving_throws: 2,
          spell_dc: 0,
          initiative: 2,
          perception: 2,
          speed: 0,
          stat_priorities: ["str", "dex", "con", "wis", "int", "cha"],
      },
      skirmisher: {
          armor_class: -4,
          hit_points: 0.5,
          attack_bonus: 2,
          damage_per_action: 1.5,
          saving_throws: -2,
          spell_dc: 0,
          initiative: 1,
          perception: 2,
          speed: 5,
          stat_priorities: ["dex", "wis", "str", "con", "int", "cha"],
      },
      sniper: {
          armor_class: 0,
          hit_points: 0.75,
          attack_bonus: 0,
          damage_per_action: 1.25,
          saving_throws: 0,
          spell_dc: 0,
          initiative: 0,
          perception: 2,
          speed: -10,
          stat_priorities: ["dex", "wis", "str", "int", "cha", "con"],
      },
      soldier: {
          armor_class: 0,
          hit_points: 1,
          attack_bonus: 0,
          damage_per_action: 1,
          saving_throws: 0,
          spell_dc: 0,
          initiative: 0,
          perception: 0,
          speed: 0,
          stat_priorities: ["str", "dex", "con", "wis", "cha", "int"],
      },
      spellcaster: {
          armor_class: -4,
          hit_points: 0.75,
          attack_bonus: 0,
          damage_per_action: 0.75,
          saving_throws: -1,
          spell_dc: 2,
          initiative: -1,
          perception: 1,
          speed: -5,
          stat_priorities: ["int", "wis", "cha", "con", "dex", "str"],
      },
  };
  const modifiers = {
      normal: {
          armor_class: 0,
          attack_bonus: 0,
          hit_points: 1,
          damage_per_action: 1,
          saving_throws: 0,
          spell_dc: 0,
          initiative: 0,
          perception: 0,
          stealth: 0,
          experience: 1,
          special: [],
      },
      minion: {
          armor_class: -2,
          attack_bonus: -2,
          hit_points: 0.2,
          damage_per_action: 0.75,
          saving_throws: -2,
          spell_dc: -2,
          initiative: -2,
          perception: -2,
          stealth: -2,
          experience: 0.25,
          special: [],
      },
      elite: {
          armor_class: 2,
          attack_bonus: 2,
          hit_points: 2,
          damage_per_action: 1.2,
          saving_throws: 2,
          spell_dc: 2,
          initiative: 2,
          perception: 2,
          stealth: 2,
          experience: 2,
          special: ["paragon"],
      },
      solo: {
          armor_class: 2,
          attack_bonus: 2,
          hit_points: 4,
          damage_per_action: 1.2,
          saving_throws: 2,
          spell_dc: 2,
          initiative: 4,
          perception: 4,
          stealth: 4,
          experience: 4,
          special: ["paragon", "phase_66", "phase_33"],
      },
  };
  const HitDies = {
      small: "d4",
      medium: "d6",
      large: "d8",
      huge: "d10",
      gargantuan: "d20",
  };
  const sizes = keys(HitDies);
  const dies_avg = {
      d2: 1,
      d3: 2,
      d4: 2.5,
      d6: 3.5,
      d8: 4.5,
      d10: 5.5,
      d12: 6.5,
      d20: 10.5,
  };
  const dies = keys(dies_avg);
  dies.map((i) => i.replace(/[^\d]/, "")).map(parseInt);
  const cr_exp = [
      { cr: "0", exp: 10 },
      { cr: "1/8", exp: 25 },
      { cr: "1/4", exp: 50 },
      { cr: "1/2", exp: 100 },
      { cr: "1", exp: 200 },
      { cr: "2", exp: 450 },
      { cr: "3", exp: 700 },
      { cr: "4", exp: 1100 },
      { cr: "5", exp: 1800 },
      { cr: "6", exp: 2300 },
      { cr: "7", exp: 2900 },
      { cr: "8", exp: 3900 },
      { cr: "9", exp: 5000 },
      { cr: "10", exp: 5900 },
      { cr: "11", exp: 7200 },
      { cr: "12", exp: 8400 },
      { cr: "13", exp: 10000 },
      { cr: "14", exp: 11500 },
      { cr: "15", exp: 13000 },
      { cr: "16", exp: 15000 },
      { cr: "17", exp: 18000 },
      { cr: "18", exp: 20000 },
      { cr: "19", exp: 22000 },
      { cr: "20", exp: 25000 },
      { cr: "21", exp: 33000 },
      { cr: "22", exp: 41000 },
      { cr: "23", exp: 50000 },
      { cr: "24", exp: 62000 },
      { cr: "25", exp: 75000 },
      { cr: "26", exp: 90000 },
      { cr: "27", exp: 105000 },
      { cr: "28", exp: 120000 },
      { cr: "29", exp: 135000 },
      { cr: "30", exp: 155000 },
  ];
  // https://www.5esrd.com/languages/
  const languages = [
      "common",
      "dwarvish",
      "elvish",
      "giant",
      "gnomish",
      "goblin",
      "halfling",
      "orc",
      "abyssal",
      "celestial",
      "draconic",
      "deep speech",
      "infernal",
      "primordial",
      "sylvan",
      "undercommon",
  ];
  // https://www.5esrd.com/gamemastering/monsters-foes/#Senses
  const special_senses = [
      "blindsight",
      "darkvision",
      "tremorsense",
      "truesight",
  ];
  const categories = [
      "aberration",
      "beast",
      "celestial",
      "construct",
      "dragon",
      "elemental",
      "fey",
      "fiend",
      "fiend (demon)",
      "fiend (devil)",
      "giant",
      "humanoid",
      "monstrosity",
      "ooze",
      "plant",
      "undead",
  ];
  const alignments = [
      "lawful",
      "lawful good",
      "lawful evil",
      "neutral",
      "neutral good",
      "neutral evil",
      "chaotic",
      "chaotic good",
      "chaotic evil",
      "unaligned",
  ];
  const conditions = [
      "blinded",
      "charmed",
      "deafened",
      "exhaustion",
      "frightened",
      "grappled",
      "incapacitated",
      "invisible",
      "paralyzed",
      "petrified",
      "poisoned",
      "prone",
      "restrained",
      "stunned",
      "unconscious",
  ];
  // https://www.5esrd.com/gamemastering/combat#Damage_Types
  const damage_types = [
      "cold",
      "fire",
      "force",
      "lightning",
      "necrotic",
      "poison",
      "psychic",
      "radiant",
      "thunder",
      "bludgeoning",
      "piercing",
      "slashing",
  ];

  /**
   * Tiny persistence layer over IndexedDB with Redis-inspired conventions.
   *
   * Keys are namespaced strings: `model_name:key` (e.g. `compendium:abc123`,
   * `settings:ui`). Everything lives in a single object store keyed by the
   * full key, and subset scans walk the key space filtering by namespace
   * prefix (`compendium:`), so scanning one model never touches another.
   *
   * When IndexedDB is unavailable (tests, private mode) an in-memory Map
   * backend takes over transparently; the API is identical.
   */
  const DB_NAME = "little-creature-builder";
  const DB_VERSION = 1;
  const STORE = "kv";
  /** Separator between model name and key, Redis-style. */
  const SEP = ":";
  /** In-memory store: same API as IndexedDB, used when no factory is given. */
  function memoryStore() {
      const map = new Map();
      return {
          async ready() { },
          async get(key) { return map.get(key); },
          async put(key, value) { map.set(key, value); },
          async delete(key) { map.delete(key); },
          async scan(namespace) {
              const out = [];
              for (const [key, value] of map) {
                  if (key.startsWith(namespace))
                      out.push({ key, value });
              }
              return out;
          },
          async all() {
              return [...map].map(([key, value]) => ({ key, value }));
          },
          async clear() { map.clear(); },
          key: buildKey,
      };
  }
  function buildKey(model, key) {
      return model + SEP + key;
  }
  function idbBackend(idbFactory) {
      let dbPromise;
      function open() {
          if (!dbPromise) {
              dbPromise = new Promise((resolve, reject) => {
                  let req;
                  try {
                      req = idbFactory.open(DB_NAME, DB_VERSION);
                  }
                  catch (e) {
                      reject(e);
                      return;
                  }
                  req.onupgradeneeded = () => {
                      const db = req.result;
                      if (!db.objectStoreNames.contains(STORE))
                          db.createObjectStore(STORE);
                  };
                  req.onsuccess = () => resolve(req.result);
                  req.onerror = () => reject(req.error);
                  req.onblocked = () => reject(new Error("IndexedDB open blocked"));
              });
          }
          // a failed open must not poison the memoized promise forever
          dbPromise.catch(() => { dbPromise = undefined; });
          return dbPromise;
      }
      function request(req) {
          return new Promise((resolve, reject) => {
              req.onsuccess = () => resolve(req.result);
              req.onerror = () => reject(req.error);
          });
      }
      /**
       * Run one request in a transaction and await its success. Transactions
       * auto-commit; for a single request per transaction, request success is
       * the meaningful completion point (waiting for the `complete` event only
       * adds event-ordering races).
       */
      async function tx(mode, fn) {
          const db = await open();
          const t = db.transaction(STORE, mode);
          await request(fn(t.objectStore(STORE)));
      }
      return {
          async ready() { await open(); },
          async get(key) {
              const db = await open();
              const t = db.transaction(STORE, "readonly");
              return request(t.objectStore(STORE).get(key));
          },
          async put(key, value) {
              await tx("readwrite", (store) => store.put(value, key));
          },
          async delete(key) {
              await tx("readwrite", (store) => store.delete(key));
          },
          async scan(namespace) {
              const db = await open();
              const t = db.transaction(STORE, "readonly");
              const store = t.objectStore(STORE);
              // Scan without IDBKeyRange: open a cursor over all keys and filter.
              // The key sets here are tiny (one entry per creature), so this is
              // cheaper than the range plumbing and keeps the store testable.
              const cursorReq = store.openCursor();
              const out = await new Promise((resolve, reject) => {
                  const acc = [];
                  cursorReq.onsuccess = () => {
                      const c = cursorReq.result;
                      if (c) {
                          const key = String(c.key);
                          if (key.startsWith(namespace))
                              acc.push({ key, value: c.value });
                          c.continue();
                      }
                      else
                          resolve(acc);
                  };
                  cursorReq.onerror = () => reject(cursorReq.error);
              });
              return out;
          },
          async all() {
              const db = await open();
              const t = db.transaction(STORE, "readonly");
              const cursorReq = t.objectStore(STORE).openCursor();
              const out = await new Promise((resolve, reject) => {
                  const acc = [];
                  const cursor = cursorReq;
                  cursor.onsuccess = () => {
                      const c = cursorReq.result;
                      if (c) {
                          acc.push({ key: String(c.key), value: c.value });
                          c.continue();
                      }
                      else
                          resolve(acc);
                  };
                  cursor.onerror = () => reject(cursorReq.error);
              });
              return out;
          },
          async clear() {
              await tx("readwrite", (store) => store.clear());
          },
          key: buildKey,
      };
  }
  /** The browser's default store; memoized because opening twice is wasteful. */
  let defaultStore;
  function db() {
      if (!defaultStore) {
          const idb = typeof indexedDB !== "undefined" ? indexedDB : undefined;
          if (idb) {
              try {
                  defaultStore = idbBackend(idb);
              }
              catch {
                  defaultStore = memoryStore();
              }
          }
          else {
              defaultStore = memoryStore();
          }
      }
      return defaultStore;
  }

  /**
   * Library: reusable named entries (spells, actions, ...) shared across
   * creatures. Same conventions as the compendium, one namespace per kind:
   * `library:<kind>:<id>`.
   *
   * Entries are generic: the model-specific payload lives under `data`, so the
   * persistence layer never needs to know what a spell or an action contains.
   */
  const isStr$1 = (x) => typeof x === "string";
  const isObj$1 = (x) => typeof x === "object" && x !== null && !Array.isArray(x);
  function isEntry(x) {
      return isObj$1(x) && isStr$1(x.id) && isStr$1(x.name) && "data" in x;
  }
  const libraryKey = (store, kind, id) => store.key(`library:${kind}`, id);
  function randomId$1() {
      if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
          return crypto.randomUUID().slice(0, 8);
      }
      return Math.random().toString(36).slice(2, 10);
  }
  let version = a(0);
  /** Read-only signal: bump it (internally) to refresh renders. */
  const libraryVersion = () => version.value;
  const project = {};
  function projectOf(kind) {
      return project[kind] ?? [];
  }
  const library = {
      /** The projection for one kind (name-sorted). Render code reads version too. */
      get(kind) {
          version.value;
          return [...projectOf(kind)].sort((a, b) => a.name.localeCompare(b.name));
      },
      /** Read `library:<kind>:*` into the projection. Call once at startup. */
      async load(kind) {
          const store = db();
          const prefix = store.key(`library:${kind}`, "");
          const rows = await store.scan(prefix);
          const entries = [];
          for (const { key, value } of rows) {
              if (isEntry(value)) {
                  entries.push({ id: key.slice(prefix.length), name: value.name, data: value.data });
              }
          }
          entries.sort((a, b) => a.name.localeCompare(b.name));
          project[kind] = entries;
          version.value++;
      },
      async save(kind, entry) {
          const store = db();
          const id = entry.id ?? randomId$1();
          const full = { id, name: entry.name, data: entry.data };
          await store.put(libraryKey(store, kind, id), full);
          const list = projectOf(kind).filter((e) => e.id !== id);
          list.push(full);
          project[kind] = list;
          version.value++;
          return full;
      },
      async remove(kind, id) {
          await db().delete(libraryKey(db(), kind, id));
          project[kind] = projectOf(kind).filter((e) => e.id !== id);
          version.value++;
      },
  };

  /** Ability abbreviations shown on the sheet and in the PDF. */
  const abilityNames = ["str", "dex", "con", "int", "wis", "cha"];
  function templateByLevel(lvl) {
      return levels.find((i) => i.level == lvl) ?? levels[5];
  }
  /**
   * Stable creature id.
   *
   * The identity fields are joined with a separator before hashing so that
   * ("bob", level 2) and ("bo", level "b2") can never collide. The hash is
   * deterministic: same identity fields, same uid, even across reloads.
   */
  function generateUid(opts) {
      const key = [
          opts.name ?? "",
          String(opts.level ?? ""),
          opts.role ?? "",
          opts.modifier ?? "",
          opts.size ?? "",
      ].join("\u0000");
      let h1 = 0xdeadbeef ^ key.length;
      let h2 = 0x41c6ce57 ^ key.length;
      for (let i = 0; i < key.length; i++) {
          const ch = key.charCodeAt(i);
          h1 = Math.imul(h1 ^ ch, 2654435761);
          h2 = Math.imul(h2 ^ ch, 1597334677);
      }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      const hash = 4294967296 * (2097151 & h2) + (h1 >>> 0);
      return hash.toString(16).padStart(12, "0");
  }
  function createCreature(opts) {
      const role = roles[opts.role ?? "soldier"] ?? roles.soldier;
      const modifier = modifiers[opts.modifier ?? "normal"] ?? modifiers.normal;
      const template = templateByLevel(opts.level ?? 0);
      const size = opts.size && opts.size in HitDies
          ? opts.size
          : "medium";
      const savingThrowsMods = template.saving_throws.map((s) => s + role.saving_throws + modifier.saving_throws);
      const saving_throws = [
          [savingThrowsMods[0], role.stat_priorities[0], role.stat_priorities[1]],
          [savingThrowsMods[1], role.stat_priorities[2]],
          [savingThrowsMods[2], role.stat_priorities[4]],
      ];
      const ability_modifiers = {
          str: 0,
          dex: 0,
          con: 0,
          int: 0,
          wis: 0,
          cha: 0,
      };
      // (abilityNames comes from the exported constant above)
      abilityNames.forEach((_name, i) => {
          ability_modifiers[role.stat_priorities[i]] = template.ability_modifiers[i];
      });
      const hit_points = mulp("hit_points", template, role, modifier);
      const experience = mulp("experience", template, modifier);
      const challenge_rating = calculateChallengeRating({ experience });
      return {
          uid: generateUid(opts),
          name: opts.name ?? "",
          level: template.level,
          role: opts.role ?? "soldier",
          modifier: opts.modifier ?? "normal",
          size,
          category: opts.category ?? "",
          alignment: opts.alignment ?? "",
          armor_class: sump("armor_class", template, role, modifier),
          hit_die: calculateHitDie({
              size,
              ability_modifiers,
              hit_points,
          }),
          hit_points,
          attack_bonus: sump("attack_bonus", template, role, modifier),
          damage_per_action: mulp("damage_per_action", template, role, modifier),
          spell_dc: template.spell_dc
              .map((spell_dc) => spell_dc + modifier.spell_dc),
          initiative: sum(template.proficiency_bonus, role.initiative, modifier.initiative),
          perception: sum(template.proficiency_bonus, role.perception, modifier.perception),
          stealth: sum(0, modifier.stealth),
          speed: sum(25, role.speed),
          experience,
          challenge_rating,
          saving_throws,
          ability_modifiers,
          spells: opts.spells ?? [],
          multiattacks: opts.multiattacks ?? [],
          attacks: opts.attacks ?? [],
          properties: opts.properties ?? {},
      };
  }
  /**
   * From HP to die + constitution modifier estimates.
   *
   * Pick the smallest die count whose average rolls can reach the creature's
   * hit points within a tolerance ("sway") of 15% of max hp.
   */
  function calculateHitDie(sb) {
      const size = sb.size && sb.size in HitDies ? sb.size : "medium";
      const die = HitDies[size];
      const estimate = dies_avg[die];
      const con = sb.ability_modifiers?.con ?? 0;
      const hp = sb.hit_points ?? 0;
      const sway = Math.ceil((hp / 100) * 15);
      let dies = 0;
      let result = 0;
      while (result < hp - sway) {
          dies += 1;
          result = estimate * dies;
      }
      if (dies === 0)
          dies = 1;
      return [
          dies,
          die,
          con * dies,
      ];
  }
  function calculateChallengeRating(sb) {
      let result = "0";
      for (let cr of cr_exp) {
          if ((sb.experience ?? 0) >= cr.exp) {
              result = cr.cr;
          }
          else {
              break;
          }
      }
      return result;
  }
  function modToAbilityScore(mod) {
      return 10 + Math.floor(mod * 2);
  }
  /**
   * The ability score a player must beat for a DC-using entry: the
   * creature's own score for that ability. E.g. a monster with INT 21
   * casting an INT-save spell sets the target at 21. Returns undefined
   * when no ability is chosen or the creature lacks that score.
   */
  function entryDC(sb, ability) {
      if (!ability)
          return undefined;
      const mod = sb.ability_modifiers?.[ability];
      if (mod === undefined)
          return undefined;
      return modToAbilityScore(mod);
  }
  function attackDamage(atk) {
      const mediumDmg = dies_avg[atk.die];
      const maxDie = parseInt(atk.die.replace(/[^\d]/, ""));
      return {
          min: atk.die_num + atk.mod,
          avg: mediumDmg * atk.die_num + atk.mod,
          max: maxDie * atk.die_num + atk.mod,
      };
  }
  function encode(data) {
      return encodeURIComponent(LZString.compressToEncodedURIComponent(JSON.stringify(data)));
  }
  function decode(data) {
      const str = LZString.decompressFromEncodedURIComponent(decodeURIComponent(data));
      if (str === null)
          throw new Error("corrupt permalink");
      return JSON.parse(str);
  }
  const isStr = (x) => typeof x === "string";
  const isNum = (x) => typeof x === "number" && Number.isFinite(x);
  const isArr = (x) => Array.isArray(x);
  const isStrArr = (x) => isArr(x) && x.every(isStr);
  const isObj = (x) => typeof x === "object" && x !== null && !Array.isArray(x);
  /**
   * Validate externally-supplied creature data (JSON import / permalink) before
   * it is merged into state, so malformed input cannot poison the UI. Returns a
   * Partial<StatBlock> with only the recognised, well-shaped fields; throws on
   * input that is not even object-like.
   */
  function sanitize(raw) {
      if (!isObj(raw))
          throw new Error("creature data must be an object");
      const x = raw;
      const out = {};
      if (isStr(x.name))
          out.name = x.name;
      if (isStr(x.category))
          out.category = x.category;
      if (isStr(x.alignment))
          out.alignment = x.alignment;
      if (isNum(x.level))
          out.level = x.level;
      if (isStr(x.role) && x.role in roles)
          out.role = x.role;
      if (isStr(x.modifier) && x.modifier in modifiers)
          out.modifier = x.modifier;
      if (isStr(x.size) && x.size in HitDies)
          out.size = x.size;
      if (isArr(x.attacks)) {
          out.attacks = x.attacks.filter((a) => isObj(a) && isStr(a.id) && isStr(a.name) && isStr(a.description) &&
              isNum(a.die_num) && isStr(a.die) && a.die in dies_avg &&
              isNum(a.mod) && isStr(a.type) && isNum(a.reach) &&
              (a.effect === undefined || isStr(a.effect)) &&
              (a.dc === undefined || (isStr(a.dc) && abilityNames.includes(a.dc))));
      }
      if (isArr(x.multiattacks)) {
          out.multiattacks = x.multiattacks.filter((a) => isObj(a) && isStr(a.id) && isNum(a.times));
      }
      if (isArr(x.spells)) {
          out.spells = x.spells.filter((s) => isObj(s) && isStr(s.id) && isStr(s.name) && isNum(s.times) &&
              (s.description === undefined || isStr(s.description)) &&
              (s.damage_type === undefined ||
                  (isStr(s.damage_type) && damage_types.includes(s.damage_type))) &&
              (s.dc === undefined || (isStr(s.dc) && abilityNames.includes(s.dc))));
      }
      if (isObj(x.properties)) {
          const props = {};
          for (const key of [
              "condition_immunities", "condition_weaknesses", "damage_weaknesses",
              "damage_resistances", "damage_immunities", "languages", "special_senses",
          ]) {
              if (isStrArr(x.properties[key]))
                  props[key] = x.properties[key];
          }
          out.properties = props;
      }
      return out;
  }
  function readJson(key) {
      const raw = localStorage.getItem(key);
      if (raw === null)
          return undefined;
      try {
          return JSON.parse(raw);
      }
      catch {
          console.warn(`corrupt localStorage entry "${key}", ignoring`);
          return undefined;
      }
  }
  /**
   * Deep-merge plain objects: right-hand values win; plain objects are merged
   * recursively, everything else (arrays, scalars) is replaced.
   */
  function mergeDeep(base, patch) {
      const out = { ...base };
      for (const [k, v] of Object.entries(patch)) {
          const prev = out[k];
          out[k] = (isObj(prev) && isObj(v))
              ? mergeDeep(prev, v)
              : v;
      }
      return out;
  }
  /**
   * App state lives in signals so preact re-renders reactively. Plain
   * property access (`state.current`, `state.list`) keeps working everywhere;
   * render code must also touch `version` to subscribe.
   */
  const stateVersion = a(0);
  const currentState = a(createCreature({
      name: "Creature",
      level: 0,
      role: "soldier",
      modifier: "normal",
      size: "small",
      attacks: [],
      multiattacks: [],
  }));
  const currentList = a({});
  const listLoaded = a(false);
  /** Namespaced keys, Redis-style: `model_name:key`. */
  const NS_CURRENT = "current";
  const CURRENT_EDITOR = "editor";
  const NS_COMPENDIUM = "compendium";
  const MIGRATED_FLAG = "meta:migrated-v1";
  /** Legacy localStorage keys (one-shot migration source). */
  const LEGACY_CURRENT_KEY = "LMM_Current";
  const LEGACY_COMPENDIUM_KEY = "LMM_Compendium";
  const state = {
      /** Bumped on every state change; read this in render code to subscribe. */
      version: p(() => stateVersion.value),
      get list() {
          stateVersion.value;
          return currentList.value;
      },
      set list(v) {
          currentList.value = v;
          stateVersion.value++;
      },
      /** False until the compendium has been read from the database. */
      get listLoaded() {
          stateVersion.value;
          return listLoaded.value;
      },
      set listLoaded(v) {
          listLoaded.value = v;
          stateVersion.value++;
      },
      get current() {
          stateVersion.value;
          return currentState.value;
      },
      set current(v) {
          currentState.value = v;
          stateVersion.value++;
      },
      /** Synchronous seed (tests, no-permalink boot). Persistence comes later. */
      init(creature) {
          state.current = createCreature(creature ?? {});
          stateVersion.value++;
      },
      /** Load externally-supplied data (JSON import / permalink). */
      load(raw) {
          state.set(sanitize(raw));
      },
      update() {
          state.current = createCreature(state.current);
          void db().put(db().key(NS_CURRENT, CURRENT_EDITOR), state.current);
      },
      set(data) {
          state.current = mergeDeep(state.current, data);
          state.update();
      },
  };
  /**
   * One-time migration of the legacy localStorage blobs into the namespaced
   * database. Runs once (flag in `meta:`); failures leave the flag unset so the
   * next boot retries.
   */
  async function migrateFromLocalStorage() {
      if (typeof localStorage === "undefined")
          return;
      const store = db();
      let flag;
      try {
          flag = await store.get(MIGRATED_FLAG);
      }
      catch {
          return; // database not usable; skip migration silently
      }
      if (flag)
          return;
      const legacyCurrent = readJson(LEGACY_CURRENT_KEY);
      if (legacyCurrent) {
          await store.put(store.key(NS_CURRENT, CURRENT_EDITOR), createCreature(legacyCurrent));
      }
      const legacyList = readJson(LEGACY_COMPENDIUM_KEY);
      if (legacyList) {
          for (const uid of Object.keys(legacyList)) {
              const sb = legacyList[uid];
              if (isObj(sb))
                  await store.put(store.key(NS_COMPENDIUM, uid), sb);
          }
      }
      try {
          await store.put(MIGRATED_FLAG, true);
      }
      catch {
          // flag write failed; migration will simply run again next boot
      }
  }
  /**
   * Compendium: one database entry per creature, key `compendium:<uid>`.
   *
   * The signal `state.list` is an in-memory projection; every mutation writes
   * through to the database and then refreshes the projection, so UI code stays
   * synchronous while the source of truth is IndexedDB (or the memory fallback).
   */
  const compendium = {
      /**
       * Restore the editor draft from `current:editor` when no creature was
       * supplied (no permalink). Falls back to a fresh creature.
       */
      async loadCurrent() {
          try {
              const raw = await db().get(db().key(NS_CURRENT, CURRENT_EDITOR));
              return isObj(raw) ? raw : undefined;
          }
          catch {
              return undefined;
          }
      },
      /** Read `compendium:*` into the projection. Call once at startup. */
      async load() {
          const store = db();
          const prefix = store.key(NS_COMPENDIUM, "");
          const rows = await store.scan(prefix);
          const list = {};
          for (const { key, value } of rows) {
              const uid = key.slice(prefix.length);
              if (isObj(value) && isStr(value.uid))
                  list[uid] = value;
          }
          state.list = list;
          state.listLoaded = true;
      },
      async save(sb) {
          const store = db();
          await store.put(store.key(NS_COMPENDIUM, sb.uid), sb);
          state.list = { ...state.list, [sb.uid]: sb };
      },
      async remove(uid) {
          const store = db();
          await store.delete(store.key(NS_COMPENDIUM, uid));
          const list = { ...state.list };
          delete list[uid];
          state.list = list;
      },
      /**
       * Drop entries stored under a stale uid (e.g. after a rename). Only
       * meaningful against the projection after load().
       */
      prune() {
          const stale = Object.keys(state.list).filter((uid) => state.list[uid].uid !== uid);
          for (const uid of stale) {
              delete state.list[uid];
              void db().delete(db().key(NS_COMPENDIUM, uid));
          }
      },
  };
  function randomId() {
      if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
          return crypto.randomUUID().slice(0, 8);
      }
      return Math.random().toString(36).slice(2, 10);
  }
  const attack = {
      new(entry) {
          state.set({
              attacks: [...state.current.attacks, {
                      id: randomId(),
                      name: "",
                      die_num: 1,
                      description: "",
                      die: "d4",
                      type: "slashing",
                      mod: 0,
                      reach: 5,
                      ...entry,
                  }],
          });
      },
      remove(attack) {
          state.set({
              attacks: state.current.attacks.filter((atk) => atk.id !== attack.id),
          });
      },
      set(atk) {
          state.set({
              attacks: state.current.attacks.map((k) => (k.id === atk.id ? atk : k)),
          });
      },
  };
  const spell = {
      new(entry) {
          state.set({
              spells: [...state.current.spells, {
                      id: randomId(),
                      times: 0,
                      name: "",
                      description: "",
                      ...entry,
                  }],
          });
          spell.sort();
      },
      /** Add every spell of a library kind that is not already on the sheet. */
      addFromLibrary(kind) {
          const existing = new Set(state.current.spells.map((s) => s.name));
          const picks = library.get(kind).filter((e) => !existing.has(e.name));
          if (picks.length === 0)
              return;
          const added = picks.map((e) => {
              const data = e.data;
              return {
                  id: randomId(),
                  times: 0,
                  name: e.name,
                  description: data?.description ?? "",
                  damage_type: data?.damage_type,
                  dc: data?.dc,
              };
          });
          state.set({ spells: [...state.current.spells, ...added] });
          spell.sort();
      },
      remove(item) {
          state.set({
              spells: state.current.spells.filter((s) => s.id !== item.id)
          });
          spell.sort();
      },
      set(item, patch) {
          state.set({
              spells: state.current.spells.map((s) => (s.id === item.id) ? { ...s, ...patch } : s),
          });
          // re-sort only when the sort key changes, not on every keystroke
          if (patch.times !== undefined)
              spell.sort();
      },
      sort() {
          state.set({
              spells: [...state.current.spells].sort((a, b) => {
                  if (a.times === b.times) {
                      return (a.name).localeCompare(b.name);
                  }
                  else {
                      return a.times < b.times ? -1 : 1;
                  }
              })
          });
      },
  };
  const multiattack = {
      new() {
          state.set({
              multiattacks: [...state.current.multiattacks, {
                      id: state.current.attacks[0]?.id ?? "",
                      times: 2,
                  }],
          });
      },
      remove(item) {
          // remove by identity, not by id: two rows may share an id
          const idx = state.current.multiattacks.indexOf(item);
          if (idx < 0)
              return;
          const list = [...state.current.multiattacks];
          list.splice(idx, 1);
          state.set({ multiattacks: list });
      },
      set(item, patch) {
          state.set({
              multiattacks: state.current.multiattacks.map((m) => (m === item) ? { ...m, ...patch } : m),
          });
      },
  };
  /**
   * Library bridges: copy a creature's attack/spell into the reusable library
   * (keyed by name, so saving twice updates in place), and load the library at
   * startup. Names are the identity for library entries.
   */
  const libraryBridge = {
      async saveAttack(atk) {
          const existing = library.get("attack").find((e) => e.name === atk.name && atk.name !== "");
          const { id: _drop, ...data } = atk;
          await library.save("attack", { id: existing?.id, name: atk.name, data });
      },
      async saveSpell(sp) {
          const existing = library.get("spell").find((e) => e.name === sp.name && sp.name !== "");
          const data = {
              name: sp.name,
              description: sp.description ?? "",
              ...(sp.damage_type !== undefined && { damage_type: sp.damage_type }),
              ...(sp.dc !== undefined && { dc: sp.dc }),
          };
          await library.save("spell", { id: existing?.id, name: sp.name, data });
      },
      /** Load every library kind; call once at startup. */
      async load() {
          await Promise.all([library.load("spell"), library.load("attack")]);
      },
  };

  /** Sync a ref'd input/select with state after every render (no user typing). */
  function useRefValue(value, apply) {
      const ref = _$1(null);
      y$2(() => {
          const el = ref.current;
          if (el && el.value !== String(value)) {
              el.value = String(value);
              apply?.(el);
          }
      });
      return ref;
  }
  const Select = ({ label, value, choices, onchange, allowFreeText, className }) => {
      const listId = "dl-" + label.replace(/\W+/g, "-").toLowerCase();
      const known = choices.some((c) => c.value === value);
      const selectRef = useRefValue(value, (el) => {
          // keep the select's value in sync without firing change
          el.value = value;
      });
      const inputRef = useRefValue(value);
      return m$3 `<label class=${"field" + (className ? " " + className : "")}>
    <span class="field-label">${label}</span>
    ${allowFreeText
        ? m$3 `<input
          ref=${inputRef}
          class="field-input"
          type="text"
          list=${known || value === "" ? listId : undefined}
          placeholder="..."
          onInput=${(e) => onchange(e.target.value)}
        />`
        : m$3 `<select
          ref=${selectRef}
          class="field-input"
          onChange=${(e) => onchange(e.target.value)}
        >
          ${!known && value !== "" ? m$3 `<option value=${value}>${value}</option>` : null}
          ${choices.map((c) => m$3 `<option value=${c.value}>${c.label}</option>`)}
        </select>`}
    ${allowFreeText && m$3 `<datalist id=${listId}>
      ${choices.map((c) => m$3 `<option value=${c.value}>${c.label}</option>`)}
    </datalist>`}
  </label>`;
  };
  const NumberField = ({ label, value, onchange, min, max, className }) => {
      const ref = useRefValue(value);
      return m$3 `<label class=${"field" + (className ? " " + className : "")}>
    <span class="field-label">${label}</span>
    <input
      ref=${ref}
      class="field-input"
      type="number"
      inputmode="numeric"
      min=${min}
      max=${max}
      onChange=${(e) => {
        let n = parseInt(e.target.value, 10);
        if (Number.isNaN(n))
            n = min ?? 0;
        if (min !== undefined && n < min)
            n = min;
        if (max !== undefined && n > max)
            n = max;
        onchange(n);
    }}
    />
  </label>`;
  };
  const TagField = ({ label, values, choices, onchange, className }) => {
      const [draft, setDraft] = s$1("");
      const [open, setOpen] = s$1(false);
      const ref = _$1(null);
      const inputRef = _$1(null);
      const listId = "tl-" + label.replace(/\W+/g, "-").toLowerCase();
      const query = draft.trim().toLowerCase();
      const suggestions = choices.filter((c) => !values.includes(c) && (query === "" || c.toLowerCase().includes(query)));
      const commit = (val) => {
          const v = val.trim();
          if (v && !values.includes(v))
              onchange([...values, v]);
          setDraft("");
          setOpen(false);
      };
      // close suggestion popup on outside click
      y$2(() => {
          if (!open)
              return;
          const away = (e) => {
              if (ref.current && !ref.current.contains(e.target))
                  setOpen(false);
          };
          document.addEventListener("mousedown", away);
          return () => document.removeEventListener("mousedown", away);
      }, [open]);
      return m$3 `<div class=${"field tagfield" + (className ? " " + className : "")} ref=${ref}>
    <span class="field-label">${label}</span>
    <span class="tagfield-values">
      ${values.map((v) => m$3 `<button
        type="button"
        class="tag"
        title=${"remove " + v}
        onClick=${() => onchange(values.filter((x) => x !== v))}
      >${v}</button>`)}
      <input
        ref=${inputRef}
        class="field-input tagfield-input"
        type="text"
        list=${listId}
        value=${draft}
        placeholder=${values.length ? "" : "..."}
        onFocus=${() => setOpen(true)}
        onInput=${(e) => { setDraft(e.target.value); setOpen(true); }}
        onKeyDown=${(e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            commit(draft);
        }
        else if (e.key === "Backspace" && draft === "" && values.length) {
            onchange(values.slice(0, -1));
        }
        else if (e.key === "Escape") {
            setOpen(false);
        }
    }}
      />
      <datalist id=${listId}>
        ${suggestions.map((c) => m$3 `<option value=${c}>${c}</option>`)}
      </datalist>
      ${open && suggestions.length > 0 && m$3 `<ul class="tagfield-suggestions">
        ${suggestions.slice(0, 12).map((c) => m$3 `<li
          onMouseDown=${(e) => { e.preventDefault(); commit(c); }}
        >${c}</li>`)}
      </ul>`}
    </span>
  </div>`;
  };
  const AutoTextarea = ({ value, oninput, placeholder, className }) => {
      const ref = _$1(null);
      y$2(() => {
          const el = ref.current;
          if (el) {
              if (el.value !== value)
                  el.value = value;
              el.style.height = "auto";
              el.style.height = el.scrollHeight + "px";
          }
      }, [value]);
      return m$3 `<textarea
    ref=${ref}
    class=${"field-input autotextarea" + (className ? " " + className : "")}
    rows=${1}
    placeholder=${placeholder}
    onInput=${(e) => oninput(e.target.value)}
  />`;
  };

  /** A section with its small-caps heading and an optional trailing tool. */
  const Section = ({ title, tool, className, children }) => m$3 `<section class=${className}>
    <div class="section-heading">
      <span>${title}</span>
      ${tool}
    </div>
    ${children}
  </section>`;
  /** Tiny toolbar button ("+", "+ attack", ...) styled as a pen mark. */
  const AddButton = ({ label, onclick }) => m$3 `<button type="button" class="add" onClick=${onclick}>${label}</button>`;
  /** The standard remove affordance (×). */
  const RemoveButton = ({ onclick, title = "remove" }) => m$3 `<button type="button" class="remove" title=${title} onClick=${onclick}>×</button>`;

  function capitalize(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
  }
  function formatString(str) {
      return String(str)
          .replace(/[^a-z0-9\-\(\)]/ig, " ")
          .replace(/\b([a-zÁ-ú]{3,})/g, capitalize);
  }
  function formatModScore(n) {
      return (n < 0 ? "-" : "+") + Math.abs(n);
  }
  function formatAbilityScore(score) {
      return modToAbilityScore(score) +
          " (" + formatModScore(score) + ") ";
  }

  function spellcastingInfo(sb) {
      const role = roles[sb.role];
      const abilities = [];
      for (const priority of role.stat_priorities) {
          if (["int", "wis", "cha"].indexOf(priority) > -1) {
              abilities.push(priority);
          }
          if (abilities.length == 2)
              break;
      }
      return { abilities, dc: sb.spell_dc ?? [] };
  }
  function savingThrows(s) {
      const result = [];
      for (let i of s) {
          result.push(`${i[1]} ${formatModScore(i[0])}`);
          if (i[2]) {
              result.push(`${i[2]} ${formatModScore(i[0])}`);
          }
      }
      return result.join(", ");
  }
  function stats(s) {
      let result = "";
      // str
      for (let i of ["str", "dex", "con", "int", "wis", "cha"]) {
          result += modToAbilityScore(s[i]);
          result += ` (${formatModScore(s[i])}) `;
      }
      return result;
  }
  function properties(props) {
      const results = [];
      for (let key in props) {
          const t = formatString(key);
          const list = props[key];
          if (list) {
              results.push(`${t}: ${list.map(formatString).join(", ")}`);
          }
      }
      return results.join("\n");
  }
  function spellcasting(sb) {
      const { abilities, dc } = spellcastingInfo(sb);
      let results = "";
      if (abilities.length >= 2) {
          results += `The ${sb.name}'s spellcasting ability is \
${abilities[0]} (spell save DC ${dc[0] ?? "?"}) and \
${abilities[1]} (spell save DC ${dc[1] ?? "?"}).
`;
      }
      else if (abilities.length == 1) {
          results += `The ${sb.name}'s spellcasting ability is \
${abilities[0]} (spell save DC ${dc[0] ?? "?"}).
`;
      }
      else if (sb.spells.length > 0) {
          results += `The ${sb.name} casts spells without a spellcasting ability.
`;
      }
      else {
          return results;
      }
      const spells = sb.spells.reduce((res, spell) => {
          if (res[spell.times]) {
              res[spell.times].push(spell.name);
              return res;
          }
          res[spell.times] = [spell.name];
          return res;
      }, []);
      for (let times in spells) {
          if (!spells[times])
              continue;
          if (times == "0") {
              results += "At will: ";
          }
          else {
              results += `${times}/day each: `;
          }
          results += spells[times].join(", ");
          results += ". ";
      }
      // Spell effects: name, save DC and description for spells that carry any.
      const notable = sb.spells.filter((s) => s.description || s.dc || s.damage_type);
      if (notable.length > 0) {
          results += "\n";
          for (const s of notable) {
              results += spellEffect(sb, s) + "\n";
          }
      }
      return results;
  }
  /**
   * One-line spell effect for the stat block: "Burning Hands. DC 17 INT save,
   * fire. <description>" — the DC is the creature's own score for the chosen
   * ability, which is what players must beat with their saving throw.
   */
  function spellEffect(sb, spell) {
      const bits = [];
      const dc = entryDC(sb, spell.dc);
      if (dc !== undefined) {
          bits.push(`DC ${dc} ${spell.dc.toUpperCase()} save`);
      }
      if (spell.damage_type) {
          bits.push(bits.length > 0 ? spell.damage_type : `${spell.damage_type} damage`);
      }
      let line = spell.name;
      if (bits.length > 0)
          line += `. ${bits.join(", ")}.`;
      if (spell.description)
          line += ` ${spell.description}`;
      return line;
  }
  function attacks(sb) {
      let results = "Attacks\n";
      let hitModifier = 0;
      let bestAbility = "str";
      for (let ability in sb.ability_modifiers) {
          const key = ability;
          if (sb.ability_modifiers[key] > hitModifier) {
              hitModifier = sb.ability_modifiers[key];
              bestAbility = ability;
          }
      }
      if (sb.multiattacks && sb.multiattacks.length > 0) {
          const multiattackNames = sb.attacks.reduce((res, a) => {
              res[a.id] = a.name;
              return res;
          }, {});
          results += `Multiattack. ${sb.name} attacks `;
          results += sb.multiattacks.map((a) => `${a.times} time${a.times > 1 ? "s" : ""} with ${multiattackNames[a.id]}`).join(", ");
          results += ".\n";
      }
      for (let attack of sb.attacks) {
          const dc = entryDC(sb, attack.dc);
          results += `${attack.name}. ${attack.description} Melee Attack: +${hitModifier} (${bestAbility}) to hit.\
Reach ${attack.reach} ft., one target.\
  Hit: ${attackDamage(attack).avg} (${attack.die_num}${attack.die} + ${attack.mod}) \
${formatString(attack.type)} damage.`;
          if (dc !== undefined) {
              results += ` On a failed ${attack.dc.toUpperCase()} save the target takes the effect (DC ${dc}).`;
          }
          results += "\n";
      } // FIXME Melee/Reach, # targets
      return results;
  }
  function pdfStatblock(sb) {
      let result = `
${sb.name}
${sb.size} ${sb.category} ${sb.alignment}
Armor Class ${sb.armor_class}
Hit Points ${sb.hit_points} (${sb.hit_die[0]}${sb.hit_die[1]} + ${sb.hit_die[2]})
Speed ${sb.speed} ft.
    STR
  DEX
  CON
  INT
  WIS
  CHA
${stats(sb.ability_modifiers)}
Saving Throws: ${savingThrows(sb.saving_throws)}
${properties(sb.properties)}
Challenge ${sb.challenge_rating} (${sb.experience} XP)
${spellcasting(sb)}
${attacks(sb)}
  `;
      return result;
  }

  const Permalink = ({ link }) => m$3 `<a class="permalink" href=${"#/" + link}>Permalink</a>`;

  const ImportJson = () => {
      const text = a("");
      return m$3 `<div class="json-import-body">
    <textarea rows=${4} placeholder="paste creature JSON here" value=${text.value}
      onInput=${(e) => { text.value = e.target.value; }} />
    <button type="button" onClick=${() => {
        try {
            state.load(JSON.parse(text.value));
            text.value = "";
        }
        catch (e) {
            console.error("invalid creature JSON", e);
        }
    }}>load</button>
  </div>`;
  };
  /** Save/export tools, printed nowhere (hidden in @media print). */
  const ImportExport = ({ sb }) => m$3 `<section class="export">
  <div class="export-buttons">
    <button type="button" onClick=${() => void compendium.save(sb)}>save to compendium</button>
    <button type="button" onClick=${() => navigator.clipboard.writeText(JSON.stringify(sb, null, 2))}>copy json</button>
    <button type="button" onClick=${() => window.print()}>print</button>
    <button type="button" onClick=${() => navigator.clipboard.writeText(pdfStatblock(sb))}>copy PDF-like text</button>
    <${Permalink} link=${encode(sb)} />
  </div>
  <details class="json-import">
    <summary>import from JSON</summary>
    <${ImportJson} />
  </details>
</section>`;

  const range = (from, to) => Array.from({ length: to - from }, (_, i) => from + i);
  const choices = (items) => items.map((i) => ({ value: String(i), label: formatString(String(i)) }));
  const NameEditor = () => {
      const sb = state.current;
      return m$3 `<input
    class="name-editor"
    type="text"
    name="name"
    placeholder="Untitled creature"
    value=${sb.name}
    onInput=${(e) => state.set({ name: e.target.value })}
  />`;
  };
  const AbilityModifier = ({ mod }) => {
      const sb = state.current;
      const score = sb.ability_modifiers[mod];
      return m$3 `<div class="ability-modifiers" key=${mod}>
    <span class="ability-modifier-stat">${mod}</span>
    <span class="ability-modifier-score">${formatAbilityScore(score)}</span>
  </div>`;
  };
  /** Combat line: "Hit Points  22 (4d8+4)", like a paper block. */
  const CombatLine = ({ title, value, sub }) => m$3 `<div class="property-line">
    <span class="property-title">${title}</span>
    <span class="property-value">${value}</span>
    ${sub && m$3 `<span class="property-sub">${sub}</span>`}
  </div>`;
  const MultiAttacks = () => {
      const sb = state.current;
      const attackChoices = sb.attacks.map((atk) => ({
          value: atk.id,
          label: atk.name || "(unnamed attack)",
      }));
      return m$3 `<div class="multiattacks">
    <div class="section-heading">
      <span>Multiattack</span>
      <${AddButton} label="+" onclick=${() => multiattack.new()} />
    </div>
    ${sb.multiattacks.map((atk) => m$3 `<div class="multiattack" key=${JSON.stringify(atk)}>
      <${NumberField} label="times" min=${0} max=${8} value=${atk.times}
        onchange=${(times) => multiattack.set(atk, { times })} />
      <div class="multiattack-choice">
        <${Select} label="attack" value=${atk.id} choices=${attackChoices}
          onchange=${(val) => multiattack.set(atk, { id: val })} />
      </div>
      <${RemoveButton} onclick=${() => multiattack.remove(atk)} />
    </div>`)}
  </div>`;
  };
  const AttackEditor = ({ attack: attack$1 }) => {
      const dmg = attackDamage(attack$1);
      const dc = entryDC(state.current, attack$1.dc);
      return m$3 `<div class="action-block" key=${attack$1.id}>
    <div class="action-head">
      <input
        class="action-name"
        name="attack"
        placeholder="Attack name"
        value=${attack$1.name}
        onInput=${(e) => attack.set({ ...attack$1, name: e.target.value })}
      />
      ${attack$1.name && m$3 `<button type="button" class="save-entry" title=${"save " + attack$1.name + " to the action library"}
        onClick=${() => void libraryBridge.saveAttack(attack$1)}>save</button>`}
      <${RemoveButton} onclick=${() => attack.remove(attack$1)} />
    </div>

    <div class="action-description">
      <${AutoTextarea}
        placeholder="Description (hits, damage, special effects...)"
        value=${attack$1.description}
        oninput=${(val) => attack.set({ ...attack$1, description: val })}
      />
    </div>

    <div class="action-fields">
      <${NumberField} label="num" min=${1} max=${20} value=${attack$1.die_num}
        onchange=${(die_num) => attack.set({ ...attack$1, die_num })} />
      <${Select} label="die" value=${attack$1.die} choices=${choices(dies)}
        onchange=${(die) => attack.set({ ...attack$1, die: die })} />
      <${NumberField} label="mod" min=${-5} max=${25} value=${attack$1.mod}
        onchange=${(mod) => attack.set({ ...attack$1, mod })} />
      <${NumberField} label="reach" min=${0} max=${100} value=${attack$1.reach}
        onchange=${(reach) => attack.set({ ...attack$1, reach })} />
      <div class="action-damage-summary">
        ${attack$1.die_num}×${attack$1.die} ${attack$1.mod >= 0 ? "+" : ""}${attack$1.mod} · ${dmg.min}–${dmg.max}
      </div>
      <${Select} label="damage" value=${attack$1.type} choices=${choices(damage_types)}
        className="action-damage-type"
        onchange=${(type) => attack.set({ ...attack$1, type: type })} />
      <${Select} label="dc" value=${attack$1.dc ?? ""} allowFreeText
        choices=${abilityNames.map((a) => ({ value: a, label: a }))}
        onchange=${(val) => attack.set({ ...attack$1, dc: (val || undefined) })} />
      ${dc !== undefined && m$3 `<span class="spell-dc" title="Players beat this with their saving throw">DC ${dc}</span>`}
    </div>
  </div>`;
  };
  /**
   * Ask which library entries to add: a checklist of the shelf, checked rows
   * are added (existing names are skipped). Returns synchronously; adds happen
   * when the dialog is confirmed.
   */
  function libraryPicker(kind) {
      const entries = library.get(kind);
      const lines = entries.map((e) => `• ${e.name}${kind === "spell" && e.data.description ? " — " + e.data.description : ""}`).join("\n");
      const pick = window.prompt(`Add which ${kind}s? Paste one or more names, separated by commas:\n\n${lines}`, "");
      if (pick === null)
          return;
      for (const name of pick.split(",").map((s) => s.trim()).filter(Boolean)) {
          const entry = entries.find((e) => e.name === name);
          if (!entry)
              continue;
          if (kind === "attack") {
              attack.new(entry.data);
          }
          else {
              const data = entry.data;
              spell.new({ name: entry.name, description: data.description });
          }
      }
  }
  const ActionsSection = () => {
      const sb = state.current;
      const libraryCount = library.get("attack").length;
      return m$3 `<${Section} title="Actions" className="actions"
    tool=${m$3 `
      ${libraryCount > 0 && m$3 `<${AddButton} label="+ from library"
        onclick=${() => libraryPicker("attack")} />`}
      <${AddButton} label="+ attack" onclick=${() => attack.new()} />`}>
    <div class="actions-block">
      ${sb.attacks.map((attack) => m$3 `<${AttackEditor} attack=${attack} />`)}
      ${sb.attacks.length === 0 && m$3 `<p class="empty-hint">No attacks yet.</p>`}
    </div>

    ${sb.attacks.length > 0 && m$3 `<${MultiAttacks} />`}
  <//>`;
  };
  const SpellEditor = ({ spell: spell$1 }) => {
      const sb = state.current;
      const dc = entryDC(sb, spell$1.dc);
      return m$3 `<div class="spell-block" key=${spell$1.id}>
    <${Select} label="casts" value=${String(spell$1.times)}
      choices=${[
        { value: "0", label: "at will" },
        ...range(1, 10).map((x) => ({ value: String(x), label: `${x}/day` })),
    ]}
      onchange=${(val) => spell.set(spell$1, { times: parseInt(val) })} />
    <div class="spell-name">
      <input
        placeholder="Spell name"
        value=${spell$1.name}
        onInput=${(e) => spell.set(spell$1, { name: e.target.value })}
      />
      ${spell$1.name && m$3 `<button type="button" class="save-entry" title=${"save " + spell$1.name + " to the spell library"}
        onClick=${() => void libraryBridge.saveSpell(spell$1)}>save</button>`}
    </div>
    <${Select} label="damage" value=${spell$1.damage_type ?? ""} allowFreeText
      choices=${damage_types.map((t) => ({ value: t, label: t }))}
      onchange=${(val) => spell.set(spell$1, { damage_type: (val || undefined) })} />
    <${Select} label="dc" value=${spell$1.dc ?? ""} allowFreeText
      choices=${abilityNames.map((a) => ({ value: a, label: a }))}
      onchange=${(val) => spell.set(spell$1, { dc: (val || undefined) })} />
    ${dc !== undefined && m$3 `<span class="spell-dc" title="Players beat this with their saving throw">DC ${dc}</span>`}
    <${AutoTextarea}
      placeholder="Effect (save DC, damage, duration...)"
      value=${spell$1.description ?? ""}
      oninput=${(val) => spell.set(spell$1, { description: val })}
    />
    <${RemoveButton} onclick=${() => spell.remove(spell$1)} />
  </div>`;
  };
  const SpellsSection = () => {
      const sb = state.current;
      const libraryCount = library.get("spell").length;
      return m$3 `<${Section} title="Spells" className="spells"
    tool=${m$3 `
      ${libraryCount > 0 && m$3 `<${AddButton} label="+ from library"
        onclick=${() => libraryPicker("spell")} />`}
      <${AddButton} label="+ spell" onclick=${() => spell.new()} />`}>
    <div class="spells-block">
      ${sb.spells.map((spell) => m$3 `<${SpellEditor} spell=${spell} />`)}
      ${sb.spells.length === 0 && m$3 `<p class="empty-hint">No spells.</p>`}
    </div>
  <//>`;
  };
  const PropertyLines = () => {
      const sb = state.current;
      const props = sb.properties || {};
      const line = (label, key, pool) => m$3 `<${TagField} key=${key} label=${label}
      values=${props[key] || []}
      choices=${pool}
      onchange=${(val) => state.set({ properties: { [key]: val } })} />`;
      return m$3 `<section class="properties">
    ${line("Damage Immunities", "damage_immunities", damage_types)}
    ${line("Damage Resistances", "damage_resistances", damage_types)}
    ${line("Damage Weaknesses", "damage_weaknesses", damage_types)}
    ${line("Condition Immunities", "condition_immunities", conditions)}
    ${line("Condition Weaknesses", "condition_weaknesses", conditions)}
    ${line("Senses", "special_senses", special_senses)}
    ${line("Languages", "languages", languages)}
  </section>`;
  };
  /** The paper sheet itself: everything that prints. */
  const Creature = () => {
      const sb = state.current;
      const hd = sb.hit_die;
      return m$3 `<article class="stat-block">
    <header class="sb-header">
      <${NameEditor} />
      <div class="sb-subtitle">
        ${sb.category && m$3 `<span class="sb-category">${formatString(sb.category)}</span>`}
        ${sb.alignment && m$3 `<span class="sb-alignment">${formatString(sb.alignment)}</span>`}
      </div>
    </header>

    <div class="sb-identity">
      <${Select} label="Level" value=${String(sb.level)}
        choices=${choices(range(-5, 36))}
        onchange=${(lvl) => state.set({ level: parseInt(lvl) })} />
      <${Select} label="Role" value=${sb.role} choices=${choices(Object.keys(roles))}
        onchange=${(val) => state.set({ role: val })} />
      <${Select} label="Modifier" value=${sb.modifier} choices=${choices(Object.keys(modifiers))}
        onchange=${(val) => state.set({ modifier: val })} />
      <${Select} label="Size" value=${sb.size} choices=${choices(sizes)}
        onchange=${(val) => state.set({ size: val })} />
      <${Select} label="Category" value=${sb.category} choices=${choices(categories)}
        allowFreeText
        onchange=${(val) => state.set({ category: val })} />
      <${Select} label="Alignment" value=${sb.alignment} choices=${choices(alignments)}
        allowFreeText
        onchange=${(val) => state.set({ alignment: val })} />
    </div>

    <div class="sb-combat">
      ${CombatLine({ title: "Armor Class", value: sb.armor_class })}
      ${CombatLine({ title: "Hit Points", value: sb.hit_points, sub: `(${hd[0]}${hd[1]})` })}
      ${CombatLine({ title: "Speed", value: sb.speed + " ft" })}
      ${CombatLine({ title: "Challenge", value: sb.challenge_rating, sub: `( ${sb.experience} XP )` })}
      ${CombatLine({ title: "Damage per Action", value: sb.damage_per_action })}
    </div>

    <div class="abilities-block">
      ${["str", "dex", "con", "int", "wis", "cha"].map((mod) => m$3 `<${AbilityModifier} mod=${mod} />`)}
    </div>

    <${PropertyLines} />

    <${SpellsSection} />

    <${ActionsSection} />

    <${ImportExport} sb=${sb} />
  </article>`;
  };

  /** The saved-creatures shelf, below the paper. */
  const Compendium = () => {
      const list = state.list;
      return m$3 `<aside class="compendium">
    <h1>List of creatures</h1>

    <div class="compendium-grid">
      ${Object.values(list).map((creature) => m$3 `<div
        class="compendium-row"
        key=${creature.uid}
        onClick=${() => { window.location.hash = "/" + encode(creature); }}
      >
        <span class="compendium-name">${creature.name || "(unnamed)"}</span>
        <span class="compendium-meta">level ${creature.level} · ${formatString(creature.role)}</span>
        <${Permalink} link=${encode(creature)} />
        <${RemoveButton} title=${"remove " + creature.name} onclick=${(e) => {
        e.stopPropagation();
        void compendium.remove(creature.uid);
    }} />
      </div>`)}
      ${Object.keys(list).length === 0 && m$3 `<p class="empty-hint">Nothing saved yet.</p>`}
    </div>
  </aside>`;
  };

  /**
   * Library shelves: the reusable spells and actions, shared across every
   * creature. Entries are saved from a creature's sheet; here they can be
   * renamed, edited, or dropped for good.
   */
  const AttackRow = ({ entry }) => {
      const data = entry.data;
      return m$3 `<div class="lib-row" key=${entry.id}>
    <input
      class="lib-name"
      placeholder="Name"
      value=${entry.name}
      onInput=${(e) => void libraryBridge.saveAttack({
        ...data, id: entry.id, name: e.target.value,
    })}
    />
    <span class="lib-detail">
      ${data.die_num ?? 1}×${data.die ?? "d4"}${data.mod ? (data.mod > 0 ? "+" : "") + data.mod : ""}
      · reach ${data.reach ?? 5} ft · ${data.type ?? "slashing"}
    </span>
    ${data.description && m$3 `<span class="lib-effect">${data.description}</span>`}
    <${RemoveButton} onclick=${() => void library.remove("attack", entry.id)} />
  </div>`;
  };
  const SpellRow = ({ entry }) => {
      const data = entry.data;
      const save = (patch) => void libraryBridge.saveSpell({
          id: entry.id, times: 0, name: entry.name, description: data.description,
          damage_type: data.damage_type, dc: data.dc, ...patch,
      });
      return m$3 `<div class="lib-row" key=${entry.id}>
    <input
      class="lib-name"
      placeholder="Name"
      value=${entry.name}
      onInput=${(e) => save({ name: e.target.value })}
    />
    <input
      class="lib-effect"
      placeholder="Effect..."
      value=${data.description ?? ""}
      onInput=${(e) => save({ description: e.target.value })}
    />
    <${Select} label="damage" value=${data.damage_type ?? ""} allowFreeText
      choices=${damage_types.map((t) => ({ value: t, label: t }))}
      onchange=${(val) => save({ damage_type: (val || undefined) })} />
    <${Select} label="dc" value=${data.dc ?? ""} allowFreeText
      choices=${abilityNames.map((a) => ({ value: a, label: a }))}
      onchange=${(val) => save({ dc: (val || undefined) })} />
    <${RemoveButton} onclick=${() => void library.remove("spell", entry.id)} />
  </div>`;
  };
  const LibraryShelf = () => {
      libraryVersion();
      const spells = library.get("spell");
      const attacks = library.get("attack");
      if (spells.length === 0 && attacks.length === 0)
          return null;
      return m$3 `<nav class="compendium library">
    <h2>Library</h2>

    ${attacks.length > 0 && m$3 `
      <h3>Actions</h3>
      <div class="compendium-list">
        ${attacks.map((entry) => m$3 `<${AttackRow} entry=${entry} />`)}
      </div>`}

    ${spells.length > 0 && m$3 `
      <h3>Spells</h3>
      <div class="compendium-list">
        ${spells.map((entry) => m$3 `<${SpellRow} entry=${entry} />`)}
      </div>`}
  </nav>`;
  };

  const Footer = () => m$3 `<footer>
  <hr />
  <a href="https://git.sr.ht/~zenlor/little-creature-builder">Source</a>
  license:
  <a href="https://git.sr.ht/~zenlor/little-creature-builder/tree/main/item/LICENSE">MIT</a>
</footer>`;
  const Ui = () => {
      // NOTE: no state mutation here! `state.init()` writes signals, and writing
      // during render reschedules every subscriber -> infinite re-render loop.
      // Initialisation happens in the entry point (see standalone.tsx).
      return m$3 `<div class="little-creature-maker">
    <${Creature} />
    <${Compendium} />
    <${LibraryShelf} />
    <${Footer} />
  </div>`;
  };

  /**
   * Hash routing: "/<lz-string-permalink>" loads that creature, "/" is the
   * default editor. No router library — this is two routes. The stylesheet is
   * linked from index.html (built by `npm run css`).
   */
  async function route() {
      const match = window.location.hash.match(/^#\/(.+)$/);
      let creature;
      if (match) {
          try {
              creature = sanitize(decode(match[1]));
          }
          catch (e) {
              console.error("bad permalink", e);
          }
      }
      await migrateFromLocalStorage();
      if (!creature)
          creature = await compendium.loadCurrent();
      // Init before render: state.init() writes signals, which must not happen
      // during the render pass (that would loop forever).
      state.init(creature);
      J(m$3 `<${Ui} />`, document.body);
      // Compendium list fills in asynchronously; Ui re-renders via signals.
      compendium.load().then(() => compendium.prune())
          .catch((e) => console.error("compendium load failed", e));
      libraryBridge.load().catch((e) => console.error("library load failed", e));
  }
  window.addEventListener("hashchange", route);
  void route();

})();
//# sourceMappingURL=standalone.js.map
