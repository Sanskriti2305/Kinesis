var R0=Object.defineProperty;var b0=(s,e,t)=>e in s?R0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var ze=(s,e,t)=>b0(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function C0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Ku={exports:{}},Ko={},Zu={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sm;function P0(){if(Sm)return mt;Sm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function x(k){return k===null||typeof k!="object"?null:(k=g&&k[g]||k["@@iterator"],typeof k=="function"?k:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function _(k,le,Le){this.props=k,this.context=le,this.refs=M,this.updater=Le||S}_.prototype.isReactComponent={},_.prototype.setState=function(k,le){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,le,"setState")},_.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function v(){}v.prototype=_.prototype;function T(k,le,Le){this.props=k,this.context=le,this.refs=M,this.updater=Le||S}var R=T.prototype=new v;R.constructor=T,E(R,_.prototype),R.isPureReactComponent=!0;var P=Array.isArray,O=Object.prototype.hasOwnProperty,I={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function V(k,le,Le){var Z,fe={},ye=null,Me=null;if(le!=null)for(Z in le.ref!==void 0&&(Me=le.ref),le.key!==void 0&&(ye=""+le.key),le)O.call(le,Z)&&!D.hasOwnProperty(Z)&&(fe[Z]=le[Z]);var be=arguments.length-2;if(be===1)fe.children=Le;else if(1<be){for(var Pe=Array(be),$e=0;$e<be;$e++)Pe[$e]=arguments[$e+2];fe.children=Pe}if(k&&k.defaultProps)for(Z in be=k.defaultProps,be)fe[Z]===void 0&&(fe[Z]=be[Z]);return{$$typeof:s,type:k,key:ye,ref:Me,props:fe,_owner:I.current}}function ue(k,le){return{$$typeof:s,type:k.type,key:le,ref:k.ref,props:k.props,_owner:k._owner}}function A(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function L(k){var le={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Le){return le[Le]})}var te=/\/+/g;function X(k,le){return typeof k=="object"&&k!==null&&k.key!=null?L(""+k.key):le.toString(36)}function ce(k,le,Le,Z,fe){var ye=typeof k;(ye==="undefined"||ye==="boolean")&&(k=null);var Me=!1;if(k===null)Me=!0;else switch(ye){case"string":case"number":Me=!0;break;case"object":switch(k.$$typeof){case s:case e:Me=!0}}if(Me)return Me=k,fe=fe(Me),k=Z===""?"."+X(Me,0):Z,P(fe)?(Le="",k!=null&&(Le=k.replace(te,"$&/")+"/"),ce(fe,le,Le,"",function($e){return $e})):fe!=null&&(A(fe)&&(fe=ue(fe,Le+(!fe.key||Me&&Me.key===fe.key?"":(""+fe.key).replace(te,"$&/")+"/")+k)),le.push(fe)),1;if(Me=0,Z=Z===""?".":Z+":",P(k))for(var be=0;be<k.length;be++){ye=k[be];var Pe=Z+X(ye,be);Me+=ce(ye,le,Le,Pe,fe)}else if(Pe=x(k),typeof Pe=="function")for(k=Pe.call(k),be=0;!(ye=k.next()).done;)ye=ye.value,Pe=Z+X(ye,be++),Me+=ce(ye,le,Le,Pe,fe);else if(ye==="object")throw le=String(k),Error("Objects are not valid as a React child (found: "+(le==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":le)+"). If you meant to render a collection of children, use an array instead.");return Me}function ae(k,le,Le){if(k==null)return k;var Z=[],fe=0;return ce(k,Z,"","",function(ye){return le.call(Le,ye,fe++)}),Z}function q(k){if(k._status===-1){var le=k._result;le=le(),le.then(function(Le){(k._status===0||k._status===-1)&&(k._status=1,k._result=Le)},function(Le){(k._status===0||k._status===-1)&&(k._status=2,k._result=Le)}),k._status===-1&&(k._status=0,k._result=le)}if(k._status===1)return k._result.default;throw k._result}var K={current:null},z={transition:null},he={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:z,ReactCurrentOwner:I};function re(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:ae,forEach:function(k,le,Le){ae(k,function(){le.apply(this,arguments)},Le)},count:function(k){var le=0;return ae(k,function(){le++}),le},toArray:function(k){return ae(k,function(le){return le})||[]},only:function(k){if(!A(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},mt.Component=_,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=T,mt.StrictMode=r,mt.Suspense=f,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=he,mt.act=re,mt.cloneElement=function(k,le,Le){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var Z=E({},k.props),fe=k.key,ye=k.ref,Me=k._owner;if(le!=null){if(le.ref!==void 0&&(ye=le.ref,Me=I.current),le.key!==void 0&&(fe=""+le.key),k.type&&k.type.defaultProps)var be=k.type.defaultProps;for(Pe in le)O.call(le,Pe)&&!D.hasOwnProperty(Pe)&&(Z[Pe]=le[Pe]===void 0&&be!==void 0?be[Pe]:le[Pe])}var Pe=arguments.length-2;if(Pe===1)Z.children=Le;else if(1<Pe){be=Array(Pe);for(var $e=0;$e<Pe;$e++)be[$e]=arguments[$e+2];Z.children=be}return{$$typeof:s,type:k.type,key:fe,ref:ye,props:Z,_owner:Me}},mt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},mt.createElement=V,mt.createFactory=function(k){var le=V.bind(null,k);return le.type=k,le},mt.createRef=function(){return{current:null}},mt.forwardRef=function(k){return{$$typeof:h,render:k}},mt.isValidElement=A,mt.lazy=function(k){return{$$typeof:m,_payload:{_status:-1,_result:k},_init:q}},mt.memo=function(k,le){return{$$typeof:d,type:k,compare:le===void 0?null:le}},mt.startTransition=function(k){var le=z.transition;z.transition={};try{k()}finally{z.transition=le}},mt.unstable_act=re,mt.useCallback=function(k,le){return K.current.useCallback(k,le)},mt.useContext=function(k){return K.current.useContext(k)},mt.useDebugValue=function(){},mt.useDeferredValue=function(k){return K.current.useDeferredValue(k)},mt.useEffect=function(k,le){return K.current.useEffect(k,le)},mt.useId=function(){return K.current.useId()},mt.useImperativeHandle=function(k,le,Le){return K.current.useImperativeHandle(k,le,Le)},mt.useInsertionEffect=function(k,le){return K.current.useInsertionEffect(k,le)},mt.useLayoutEffect=function(k,le){return K.current.useLayoutEffect(k,le)},mt.useMemo=function(k,le){return K.current.useMemo(k,le)},mt.useReducer=function(k,le,Le){return K.current.useReducer(k,le,Le)},mt.useRef=function(k){return K.current.useRef(k)},mt.useState=function(k){return K.current.useState(k)},mt.useSyncExternalStore=function(k,le,Le){return K.current.useSyncExternalStore(k,le,Le)},mt.useTransition=function(){return K.current.useTransition()},mt.version="18.3.1",mt}var Mm;function Pd(){return Mm||(Mm=1,Zu.exports=P0()),Zu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Em;function L0(){if(Em)return Ko;Em=1;var s=Pd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,d){var m,g={},x=null,S=null;d!==void 0&&(x=""+d),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(S=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(g[m]=f[m]);if(h&&h.defaultProps)for(m in f=h.defaultProps,f)g[m]===void 0&&(g[m]=f[m]);return{$$typeof:e,type:h,key:x,ref:S,props:g,_owner:o.current}}return Ko.Fragment=t,Ko.jsx=u,Ko.jsxs=u,Ko}var wm;function N0(){return wm||(wm=1,Ku.exports=L0()),Ku.exports}var w=N0(),Te=Pd();const D0=C0(Te);var vl={},Qu={exports:{}},Fn={},Ju={exports:{}},eh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tm;function I0(){return Tm||(Tm=1,(function(s){function e(z,he){var re=z.length;z.push(he);e:for(;0<re;){var k=re-1>>>1,le=z[k];if(0<o(le,he))z[k]=he,z[re]=le,re=k;else break e}}function t(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var he=z[0],re=z.pop();if(re!==he){z[0]=re;e:for(var k=0,le=z.length,Le=le>>>1;k<Le;){var Z=2*(k+1)-1,fe=z[Z],ye=Z+1,Me=z[ye];if(0>o(fe,re))ye<le&&0>o(Me,fe)?(z[k]=Me,z[ye]=re,k=ye):(z[k]=fe,z[Z]=re,k=Z);else if(ye<le&&0>o(Me,re))z[k]=Me,z[ye]=re,k=ye;else break e}}return he}function o(z,he){var re=z.sortIndex-he.sortIndex;return re!==0?re:z.id-he.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var f=[],d=[],m=1,g=null,x=3,S=!1,E=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(z){for(var he=t(d);he!==null;){if(he.callback===null)r(d);else if(he.startTime<=z)r(d),he.sortIndex=he.expirationTime,e(f,he);else break;he=t(d)}}function P(z){if(M=!1,R(z),!E)if(t(f)!==null)E=!0,q(O);else{var he=t(d);he!==null&&K(P,he.startTime-z)}}function O(z,he){E=!1,M&&(M=!1,v(V),V=-1),S=!0;var re=x;try{for(R(he),g=t(f);g!==null&&(!(g.expirationTime>he)||z&&!L());){var k=g.callback;if(typeof k=="function"){g.callback=null,x=g.priorityLevel;var le=k(g.expirationTime<=he);he=s.unstable_now(),typeof le=="function"?g.callback=le:g===t(f)&&r(f),R(he)}else r(f);g=t(f)}if(g!==null)var Le=!0;else{var Z=t(d);Z!==null&&K(P,Z.startTime-he),Le=!1}return Le}finally{g=null,x=re,S=!1}}var I=!1,D=null,V=-1,ue=5,A=-1;function L(){return!(s.unstable_now()-A<ue)}function te(){if(D!==null){var z=s.unstable_now();A=z;var he=!0;try{he=D(!0,z)}finally{he?X():(I=!1,D=null)}}else I=!1}var X;if(typeof T=="function")X=function(){T(te)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,ae=ce.port2;ce.port1.onmessage=te,X=function(){ae.postMessage(null)}}else X=function(){_(te,0)};function q(z){D=z,I||(I=!0,X())}function K(z,he){V=_(function(){z(s.unstable_now())},he)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,q(O))},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ue=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(z){switch(x){case 1:case 2:case 3:var he=3;break;default:he=x}var re=x;x=he;try{return z()}finally{x=re}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(z,he){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var re=x;x=z;try{return he()}finally{x=re}},s.unstable_scheduleCallback=function(z,he,re){var k=s.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?k+re:k):re=k,z){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=re+le,z={id:m++,callback:he,priorityLevel:z,startTime:re,expirationTime:le,sortIndex:-1},re>k?(z.sortIndex=re,e(d,z),t(f)===null&&z===t(d)&&(M?(v(V),V=-1):M=!0,K(P,re-k))):(z.sortIndex=le,e(f,z),E||S||(E=!0,q(O))),z},s.unstable_shouldYield=L,s.unstable_wrapCallback=function(z){var he=x;return function(){var re=x;x=he;try{return z.apply(this,arguments)}finally{x=re}}}})(eh)),eh}var Am;function U0(){return Am||(Am=1,Ju.exports=I0()),Ju.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function F0(){if(Rm)return Fn;Rm=1;var s=Pd(),e=U0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function x(n){return f.call(g,n)?!0:f.call(m,n)?!1:d.test(n)?g[n]=!0:(m[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(n,i,a,c,p,y,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=y,this.removeEmptyString=b}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new M(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function T(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,T);_[i]=new M(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,T);_[i]=new M(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,T);_[i]=new M(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,i,a,c){var p=_.hasOwnProperty(i)?_[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,p,c)&&(a=null),c||p===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),I=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),ue=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),L=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),z=Symbol.iterator;function he(n){return n===null||typeof n!="object"?null:(n=z&&n[z]||n["@@iterator"],typeof n=="function"?n:null)}var re=Object.assign,k;function le(n){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var Le=!1;function Z(n,i){if(!n||Le)return"";Le=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(oe){var c=oe}Reflect.construct(n,[],i)}else{try{i.call()}catch(oe){c=oe}n.call(i.prototype)}else{try{throw Error()}catch(oe){c=oe}n()}}catch(oe){if(oe&&c&&typeof oe.stack=="string"){for(var p=oe.stack.split(`
`),y=c.stack.split(`
`),b=p.length-1,F=y.length-1;1<=b&&0<=F&&p[b]!==y[F];)F--;for(;1<=b&&0<=F;b--,F--)if(p[b]!==y[F]){if(b!==1||F!==1)do if(b--,F--,0>F||p[b]!==y[F]){var B=`
`+p[b].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=b&&0<=F);break}}}finally{Le=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?le(n):""}function fe(n){switch(n.tag){case 5:return le(n.type);case 16:return le("Lazy");case 13:return le("Suspense");case 19:return le("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function ye(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case I:return"Portal";case ue:return"Profiler";case V:return"StrictMode";case X:return"Suspense";case ce:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case L:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:ye(n.type)||"Memo";case q:i=n._payload,n=n._init;try{return ye(n(i))}catch{}}return null}function Me(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(i);case 8:return i===V?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function be(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function $e(n){var i=Pe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,y=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(b){c=""+b,y.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function st(n){n._valueTracker||(n._valueTracker=$e(n))}function ut(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Pe(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function G(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Bt(n,i){var a=i.checked;return re({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function ht(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=be(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function dt(n,i){i=i.checked,i!=null&&R(n,"checked",i,!1)}function Ke(n,i){dt(n,i);var a=be(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Je(n,i.type,a):i.hasOwnProperty("defaultValue")&&Je(n,i.type,be(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function xt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Je(n,i,a){(i!=="number"||G(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var U=Array.isArray;function C(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+be(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function J(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return re({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function me(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(U(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:be(a)}}function ve(n,i){var a=be(i.value),c=be(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function ge(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function je(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ne(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?je(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var pe,ot=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(pe=pe||document.createElement("div"),pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function _e(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ie={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},it=["Webkit","ms","Moz","O"];Object.keys(Ie).forEach(function(n){it.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ie[i]=Ie[n]})});function Ze(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ie.hasOwnProperty(n)&&Ie[n]?(""+i).trim():i+"px"}function Be(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=Ze(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var gt=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ct(n,i){if(i){if(gt[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function At(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var W=null;function Ue(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var de=null,xe=null,Ne=null;function Oe(n){if(n=Uo(n)){if(typeof de!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Da(i),de(n.stateNode,n.type,i))}}function _t(n){xe?Ne?Ne.push(n):Ne=[n]:xe=n}function Ht(){if(xe){var n=xe,i=Ne;if(Ne=xe=null,Oe(n),i)for(n=0;n<i.length;n++)Oe(i[n])}}function dn(n,i){return n(i)}function vt(){}var sn=!1;function $n(n,i,a){if(sn)return n(i,a);sn=!0;try{return dn(n,i,a)}finally{sn=!1,(xe!==null||Ne!==null)&&(vt(),Ht())}}function er(n,i){var a=n.stateNode;if(a===null)return null;var c=Da(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ls=!1;if(h)try{var Hn={};Object.defineProperty(Hn,"passive",{get:function(){ls=!0}}),window.addEventListener("test",Hn,Hn),window.removeEventListener("test",Hn,Hn)}catch{ls=!1}function go(n,i,a,c,p,y,b,F,B){var oe=Array.prototype.slice.call(arguments,3);try{i.apply(a,oe)}catch(Ee){this.onError(Ee)}}var tr=!1,Ir=null,Ci=!1,cs=null,us={onError:function(n){tr=!0,Ir=n}};function pa(n,i,a,c,p,y,b,F,B){tr=!1,Ir=null,go.apply(us,arguments)}function ma(n,i,a,c,p,y,b,F,B){if(pa.apply(this,arguments),tr){if(tr){var oe=Ir;tr=!1,Ir=null}else throw Error(t(198));Ci||(Ci=!0,cs=oe)}}function Pi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function ga(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function _a(n){if(Pi(n)!==n)throw Error(t(188))}function N(n){var i=n.alternate;if(!i){if(i=Pi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var y=p.alternate;if(y===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===y.child){for(y=p.child;y;){if(y===a)return _a(p),n;if(y===c)return _a(p),i;y=y.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=y;else{for(var b=!1,F=p.child;F;){if(F===a){b=!0,a=p,c=y;break}if(F===c){b=!0,c=p,a=y;break}F=F.sibling}if(!b){for(F=y.child;F;){if(F===a){b=!0,a=y,c=p;break}if(F===c){b=!0,c=y,a=p;break}F=F.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Y(n){return n=N(n),n!==null?ie(n):null}function ie(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ie(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,$=e.unstable_cancelCallback,Re=e.unstable_shouldYield,Fe=e.unstable_requestPaint,Ce=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,nt=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,qe=e.unstable_NormalPriority,Tt=e.unstable_LowPriority,Ct=e.unstable_IdlePriority,Lt=null,kt=null;function Mt(n){if(kt&&typeof kt.onCommitFiberRoot=="function")try{kt.onCommitFiberRoot(Lt,n,void 0,(n.current.flags&128)===128)}catch{}}var He=Math.clz32?Math.clz32:Vn,Kt=Math.log,Et=Math.LN2;function Vn(n){return n>>>=0,n===0?32:31-(Kt(n)/Et|0)|0}var li=64,on=4194304;function Li(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Nt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,y=n.pingedLanes,b=a&268435455;if(b!==0){var F=b&~p;F!==0?c=Li(F):(y&=b,y!==0&&(c=Li(y)))}else b=a&~p,b!==0?c=Li(b):y!==0&&(c=Li(y));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,y=i&-i,p>=y||p===16&&(y&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-He(i),p=1<<a,c|=n[a],i&=~p;return c}function yi(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _o(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,y=n.pendingLanes;0<y;){var b=31-He(y),F=1<<b,B=p[b];B===-1?((F&a)===0||(F&c)!==0)&&(p[b]=yi(F,i)):B<=i&&(n.expiredLanes|=F),y&=~F}}function _n(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function hs(){var n=li;return li<<=1,(li&4194240)===0&&(li=64),n}function vo(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function nr(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-He(i),n[i]=a}function Y_(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-He(a),y=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~y}}function xc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-He(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var bt=0;function Qd(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Jd,yc,ef,tf,nf,Sc=!1,va=[],ir=null,rr=null,sr=null,xo=new Map,yo=new Map,or=[],$_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function rf(n,i){switch(n){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":xo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(i.pointerId)}}function So(n,i,a,c,p,y){return n===null||n.nativeEvent!==y?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:y,targetContainers:[p]},i!==null&&(i=Uo(i),i!==null&&yc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function K_(n,i,a,c,p){switch(i){case"focusin":return ir=So(ir,n,i,a,c,p),!0;case"dragenter":return rr=So(rr,n,i,a,c,p),!0;case"mouseover":return sr=So(sr,n,i,a,c,p),!0;case"pointerover":var y=p.pointerId;return xo.set(y,So(xo.get(y)||null,n,i,a,c,p)),!0;case"gotpointercapture":return y=p.pointerId,yo.set(y,So(yo.get(y)||null,n,i,a,c,p)),!0}return!1}function sf(n){var i=Ur(n.target);if(i!==null){var a=Pi(i);if(a!==null){if(i=a.tag,i===13){if(i=ga(a),i!==null){n.blockedOn=i,nf(n.priority,function(){ef(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function xa(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);W=c,a.target.dispatchEvent(c),W=null}else return i=Uo(a),i!==null&&yc(i),n.blockedOn=a,!1;i.shift()}return!0}function of(n,i,a){xa(n)&&a.delete(i)}function Z_(){Sc=!1,ir!==null&&xa(ir)&&(ir=null),rr!==null&&xa(rr)&&(rr=null),sr!==null&&xa(sr)&&(sr=null),xo.forEach(of),yo.forEach(of)}function Mo(n,i){n.blockedOn===i&&(n.blockedOn=null,Sc||(Sc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Z_)))}function Eo(n){function i(p){return Mo(p,n)}if(0<va.length){Mo(va[0],n);for(var a=1;a<va.length;a++){var c=va[a];c.blockedOn===n&&(c.blockedOn=null)}}for(ir!==null&&Mo(ir,n),rr!==null&&Mo(rr,n),sr!==null&&Mo(sr,n),xo.forEach(i),yo.forEach(i),a=0;a<or.length;a++)c=or[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<or.length&&(a=or[0],a.blockedOn===null);)sf(a),a.blockedOn===null&&or.shift()}var ds=P.ReactCurrentBatchConfig,ya=!0;function Q_(n,i,a,c){var p=bt,y=ds.transition;ds.transition=null;try{bt=1,Mc(n,i,a,c)}finally{bt=p,ds.transition=y}}function J_(n,i,a,c){var p=bt,y=ds.transition;ds.transition=null;try{bt=4,Mc(n,i,a,c)}finally{bt=p,ds.transition=y}}function Mc(n,i,a,c){if(ya){var p=Ec(n,i,a,c);if(p===null)Bc(n,i,c,Sa,a),rf(n,c);else if(K_(p,n,i,a,c))c.stopPropagation();else if(rf(n,c),i&4&&-1<$_.indexOf(n)){for(;p!==null;){var y=Uo(p);if(y!==null&&Jd(y),y=Ec(n,i,a,c),y===null&&Bc(n,i,c,Sa,a),y===p)break;p=y}p!==null&&c.stopPropagation()}else Bc(n,i,c,null,a)}}var Sa=null;function Ec(n,i,a,c){if(Sa=null,n=Ue(c),n=Ur(n),n!==null)if(i=Pi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=ga(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Sa=n,null}function af(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case nt:return 1;case rt:return 4;case qe:case Tt:return 16;case Ct:return 536870912;default:return 16}default:return 16}}var ar=null,wc=null,Ma=null;function lf(){if(Ma)return Ma;var n,i=wc,a=i.length,c,p="value"in ar?ar.value:ar.textContent,y=p.length;for(n=0;n<a&&i[n]===p[n];n++);var b=a-n;for(c=1;c<=b&&i[a-c]===p[y-c];c++);return Ma=p.slice(n,1<c?1-c:void 0)}function Ea(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function wa(){return!0}function cf(){return!1}function Gn(n){function i(a,c,p,y,b){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=y,this.target=b,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(y):y[F]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?wa:cf,this.isPropagationStopped=cf,this}return re(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wa)},persist:function(){},isPersistent:wa}),i}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tc=Gn(fs),wo=re({},fs,{view:0,detail:0}),ev=Gn(wo),Ac,Rc,To,Ta=re({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==To&&(To&&n.type==="mousemove"?(Ac=n.screenX-To.screenX,Rc=n.screenY-To.screenY):Rc=Ac=0,To=n),Ac)},movementY:function(n){return"movementY"in n?n.movementY:Rc}}),uf=Gn(Ta),tv=re({},Ta,{dataTransfer:0}),nv=Gn(tv),iv=re({},wo,{relatedTarget:0}),bc=Gn(iv),rv=re({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),sv=Gn(rv),ov=re({},fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),av=Gn(ov),lv=re({},fs,{data:0}),hf=Gn(lv),cv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},uv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=hv[n])?!!i[n]:!1}function Cc(){return dv}var fv=re({},wo,{key:function(n){if(n.key){var i=cv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ea(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?uv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cc,charCode:function(n){return n.type==="keypress"?Ea(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ea(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),pv=Gn(fv),mv=re({},Ta,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),df=Gn(mv),gv=re({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cc}),_v=Gn(gv),vv=re({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),xv=Gn(vv),yv=re({},Ta,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Sv=Gn(yv),Mv=[9,13,27,32],Pc=h&&"CompositionEvent"in window,Ao=null;h&&"documentMode"in document&&(Ao=document.documentMode);var Ev=h&&"TextEvent"in window&&!Ao,ff=h&&(!Pc||Ao&&8<Ao&&11>=Ao),pf=" ",mf=!1;function gf(n,i){switch(n){case"keyup":return Mv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _f(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ps=!1;function wv(n,i){switch(n){case"compositionend":return _f(i);case"keypress":return i.which!==32?null:(mf=!0,pf);case"textInput":return n=i.data,n===pf&&mf?null:n;default:return null}}function Tv(n,i){if(ps)return n==="compositionend"||!Pc&&gf(n,i)?(n=lf(),Ma=wc=ar=null,ps=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return ff&&i.locale!=="ko"?null:i.data;default:return null}}var Av={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Av[n.type]:i==="textarea"}function xf(n,i,a,c){_t(c),i=Pa(i,"onChange"),0<i.length&&(a=new Tc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ro=null,bo=null;function Rv(n){Of(n,0)}function Aa(n){var i=xs(n);if(ut(i))return n}function bv(n,i){if(n==="change")return i}var yf=!1;if(h){var Lc;if(h){var Nc="oninput"in document;if(!Nc){var Sf=document.createElement("div");Sf.setAttribute("oninput","return;"),Nc=typeof Sf.oninput=="function"}Lc=Nc}else Lc=!1;yf=Lc&&(!document.documentMode||9<document.documentMode)}function Mf(){Ro&&(Ro.detachEvent("onpropertychange",Ef),bo=Ro=null)}function Ef(n){if(n.propertyName==="value"&&Aa(bo)){var i=[];xf(i,bo,n,Ue(n)),$n(Rv,i)}}function Cv(n,i,a){n==="focusin"?(Mf(),Ro=i,bo=a,Ro.attachEvent("onpropertychange",Ef)):n==="focusout"&&Mf()}function Pv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Aa(bo)}function Lv(n,i){if(n==="click")return Aa(i)}function Nv(n,i){if(n==="input"||n==="change")return Aa(i)}function Dv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ci=typeof Object.is=="function"?Object.is:Dv;function Co(n,i){if(ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!f.call(i,p)||!ci(n[p],i[p]))return!1}return!0}function wf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Tf(n,i){var a=wf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=wf(a)}}function Af(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Af(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Rf(){for(var n=window,i=G();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=G(n.document)}return i}function Dc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Iv(n){var i=Rf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Af(a.ownerDocument.documentElement,a)){if(c!==null&&Dc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,y=Math.min(c.start,p);c=c.end===void 0?y:Math.min(c.end,p),!n.extend&&y>c&&(p=c,c=y,y=p),p=Tf(a,y);var b=Tf(a,c);p&&b&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),y>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Uv=h&&"documentMode"in document&&11>=document.documentMode,ms=null,Ic=null,Po=null,Uc=!1;function bf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Uc||ms==null||ms!==G(c)||(c=ms,"selectionStart"in c&&Dc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Po&&Co(Po,c)||(Po=c,c=Pa(Ic,"onSelect"),0<c.length&&(i=new Tc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ms)))}function Ra(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var gs={animationend:Ra("Animation","AnimationEnd"),animationiteration:Ra("Animation","AnimationIteration"),animationstart:Ra("Animation","AnimationStart"),transitionend:Ra("Transition","TransitionEnd")},Fc={},Cf={};h&&(Cf=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function ba(n){if(Fc[n])return Fc[n];if(!gs[n])return n;var i=gs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Cf)return Fc[n]=i[a];return n}var Pf=ba("animationend"),Lf=ba("animationiteration"),Nf=ba("animationstart"),Df=ba("transitionend"),If=new Map,Uf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(n,i){If.set(n,i),l(i,[n])}for(var Oc=0;Oc<Uf.length;Oc++){var kc=Uf[Oc],Fv=kc.toLowerCase(),Ov=kc[0].toUpperCase()+kc.slice(1);lr(Fv,"on"+Ov)}lr(Pf,"onAnimationEnd"),lr(Lf,"onAnimationIteration"),lr(Nf,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(Df,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Lo));function Ff(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,ma(c,i,void 0,n),n.currentTarget=null}function Of(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var y=void 0;if(i)for(var b=c.length-1;0<=b;b--){var F=c[b],B=F.instance,oe=F.currentTarget;if(F=F.listener,B!==y&&p.isPropagationStopped())break e;Ff(p,F,oe),y=B}else for(b=0;b<c.length;b++){if(F=c[b],B=F.instance,oe=F.currentTarget,F=F.listener,B!==y&&p.isPropagationStopped())break e;Ff(p,F,oe),y=B}}}if(Ci)throw n=cs,Ci=!1,cs=null,n}function It(n,i){var a=i[Xc];a===void 0&&(a=i[Xc]=new Set);var c=n+"__bubble";a.has(c)||(kf(i,n,2,!1),a.add(c))}function zc(n,i,a){var c=0;i&&(c|=4),kf(a,n,c,i)}var Ca="_reactListening"+Math.random().toString(36).slice(2);function No(n){if(!n[Ca]){n[Ca]=!0,r.forEach(function(a){a!=="selectionchange"&&(kv.has(a)||zc(a,!1,n),zc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ca]||(i[Ca]=!0,zc("selectionchange",!1,i))}}function kf(n,i,a,c){switch(af(i)){case 1:var p=Q_;break;case 4:p=J_;break;default:p=Mc}a=p.bind(null,i,a,n),p=void 0,!ls||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Bc(n,i,a,c,p){var y=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var F=c.stateNode.containerInfo;if(F===p||F.nodeType===8&&F.parentNode===p)break;if(b===4)for(b=c.return;b!==null;){var B=b.tag;if((B===3||B===4)&&(B=b.stateNode.containerInfo,B===p||B.nodeType===8&&B.parentNode===p))return;b=b.return}for(;F!==null;){if(b=Ur(F),b===null)return;if(B=b.tag,B===5||B===6){c=y=b;continue e}F=F.parentNode}}c=c.return}$n(function(){var oe=y,Ee=Ue(a),we=[];e:{var Se=If.get(n);if(Se!==void 0){var ke=Tc,Ge=n;switch(n){case"keypress":if(Ea(a)===0)break e;case"keydown":case"keyup":ke=pv;break;case"focusin":Ge="focus",ke=bc;break;case"focusout":Ge="blur",ke=bc;break;case"beforeblur":case"afterblur":ke=bc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=uf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=nv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=_v;break;case Pf:case Lf:case Nf:ke=sv;break;case Df:ke=xv;break;case"scroll":ke=ev;break;case"wheel":ke=Sv;break;case"copy":case"cut":case"paste":ke=av;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=df}var We=(i&4)!==0,Xt=!We&&n==="scroll",Q=We?Se!==null?Se+"Capture":null:Se;We=[];for(var j=oe,ee;j!==null;){ee=j;var Ae=ee.stateNode;if(ee.tag===5&&Ae!==null&&(ee=Ae,Q!==null&&(Ae=er(j,Q),Ae!=null&&We.push(Do(j,Ae,ee)))),Xt)break;j=j.return}0<We.length&&(Se=new ke(Se,Ge,null,a,Ee),we.push({event:Se,listeners:We}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",Se&&a!==W&&(Ge=a.relatedTarget||a.fromElement)&&(Ur(Ge)||Ge[Ni]))break e;if((ke||Se)&&(Se=Ee.window===Ee?Ee:(Se=Ee.ownerDocument)?Se.defaultView||Se.parentWindow:window,ke?(Ge=a.relatedTarget||a.toElement,ke=oe,Ge=Ge?Ur(Ge):null,Ge!==null&&(Xt=Pi(Ge),Ge!==Xt||Ge.tag!==5&&Ge.tag!==6)&&(Ge=null)):(ke=null,Ge=oe),ke!==Ge)){if(We=uf,Ae="onMouseLeave",Q="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(We=df,Ae="onPointerLeave",Q="onPointerEnter",j="pointer"),Xt=ke==null?Se:xs(ke),ee=Ge==null?Se:xs(Ge),Se=new We(Ae,j+"leave",ke,a,Ee),Se.target=Xt,Se.relatedTarget=ee,Ae=null,Ur(Ee)===oe&&(We=new We(Q,j+"enter",Ge,a,Ee),We.target=ee,We.relatedTarget=Xt,Ae=We),Xt=Ae,ke&&Ge)t:{for(We=ke,Q=Ge,j=0,ee=We;ee;ee=_s(ee))j++;for(ee=0,Ae=Q;Ae;Ae=_s(Ae))ee++;for(;0<j-ee;)We=_s(We),j--;for(;0<ee-j;)Q=_s(Q),ee--;for(;j--;){if(We===Q||Q!==null&&We===Q.alternate)break t;We=_s(We),Q=_s(Q)}We=null}else We=null;ke!==null&&zf(we,Se,ke,We,!1),Ge!==null&&Xt!==null&&zf(we,Xt,Ge,We,!0)}}e:{if(Se=oe?xs(oe):window,ke=Se.nodeName&&Se.nodeName.toLowerCase(),ke==="select"||ke==="input"&&Se.type==="file")var Ye=bv;else if(vf(Se))if(yf)Ye=Nv;else{Ye=Pv;var et=Cv}else(ke=Se.nodeName)&&ke.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(Ye=Lv);if(Ye&&(Ye=Ye(n,oe))){xf(we,Ye,a,Ee);break e}et&&et(n,Se,oe),n==="focusout"&&(et=Se._wrapperState)&&et.controlled&&Se.type==="number"&&Je(Se,"number",Se.value)}switch(et=oe?xs(oe):window,n){case"focusin":(vf(et)||et.contentEditable==="true")&&(ms=et,Ic=oe,Po=null);break;case"focusout":Po=Ic=ms=null;break;case"mousedown":Uc=!0;break;case"contextmenu":case"mouseup":case"dragend":Uc=!1,bf(we,a,Ee);break;case"selectionchange":if(Uv)break;case"keydown":case"keyup":bf(we,a,Ee)}var tt;if(Pc)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else ps?gf(n,a)&&(lt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(lt="onCompositionStart");lt&&(ff&&a.locale!=="ko"&&(ps||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&ps&&(tt=lf()):(ar=Ee,wc="value"in ar?ar.value:ar.textContent,ps=!0)),et=Pa(oe,lt),0<et.length&&(lt=new hf(lt,n,null,a,Ee),we.push({event:lt,listeners:et}),tt?lt.data=tt:(tt=_f(a),tt!==null&&(lt.data=tt)))),(tt=Ev?wv(n,a):Tv(n,a))&&(oe=Pa(oe,"onBeforeInput"),0<oe.length&&(Ee=new hf("onBeforeInput","beforeinput",null,a,Ee),we.push({event:Ee,listeners:oe}),Ee.data=tt))}Of(we,i)})}function Do(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Pa(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,y=p.stateNode;p.tag===5&&y!==null&&(p=y,y=er(n,a),y!=null&&c.unshift(Do(n,y,p)),y=er(n,i),y!=null&&c.push(Do(n,y,p))),n=n.return}return c}function _s(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function zf(n,i,a,c,p){for(var y=i._reactName,b=[];a!==null&&a!==c;){var F=a,B=F.alternate,oe=F.stateNode;if(B!==null&&B===c)break;F.tag===5&&oe!==null&&(F=oe,p?(B=er(a,y),B!=null&&b.unshift(Do(a,B,F))):p||(B=er(a,y),B!=null&&b.push(Do(a,B,F)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var zv=/\r\n?/g,Bv=/\u0000|\uFFFD/g;function Bf(n){return(typeof n=="string"?n:""+n).replace(zv,`
`).replace(Bv,"")}function La(n,i,a){if(i=Bf(i),Bf(n)!==i&&a)throw Error(t(425))}function Na(){}var Hc=null,Vc=null;function Gc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var jc=typeof setTimeout=="function"?setTimeout:void 0,Hv=typeof clearTimeout=="function"?clearTimeout:void 0,Hf=typeof Promise=="function"?Promise:void 0,Vv=typeof queueMicrotask=="function"?queueMicrotask:typeof Hf<"u"?function(n){return Hf.resolve(null).then(n).catch(Gv)}:jc;function Gv(n){setTimeout(function(){throw n})}function Wc(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Eo(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Eo(i)}function cr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Vf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var vs=Math.random().toString(36).slice(2),Si="__reactFiber$"+vs,Io="__reactProps$"+vs,Ni="__reactContainer$"+vs,Xc="__reactEvents$"+vs,jv="__reactListeners$"+vs,Wv="__reactHandles$"+vs;function Ur(n){var i=n[Si];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ni]||a[Si]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Vf(n);n!==null;){if(a=n[Si])return a;n=Vf(n)}return i}n=a,a=n.parentNode}return null}function Uo(n){return n=n[Si]||n[Ni],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Da(n){return n[Io]||null}var qc=[],ys=-1;function ur(n){return{current:n}}function Ut(n){0>ys||(n.current=qc[ys],qc[ys]=null,ys--)}function Dt(n,i){ys++,qc[ys]=n.current,n.current=i}var hr={},vn=ur(hr),Ln=ur(!1),Fr=hr;function Ss(n,i){var a=n.type.contextTypes;if(!a)return hr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},y;for(y in a)p[y]=i[y];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Nn(n){return n=n.childContextTypes,n!=null}function Ia(){Ut(Ln),Ut(vn)}function Gf(n,i,a){if(vn.current!==hr)throw Error(t(168));Dt(vn,i),Dt(Ln,a)}function jf(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,Me(n)||"Unknown",p));return re({},a,c)}function Ua(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,Fr=vn.current,Dt(vn,n),Dt(Ln,Ln.current),!0}function Wf(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=jf(n,i,Fr),c.__reactInternalMemoizedMergedChildContext=n,Ut(Ln),Ut(vn),Dt(vn,n)):Ut(Ln),Dt(Ln,a)}var Di=null,Fa=!1,Yc=!1;function Xf(n){Di===null?Di=[n]:Di.push(n)}function Xv(n){Fa=!0,Xf(n)}function dr(){if(!Yc&&Di!==null){Yc=!0;var n=0,i=bt;try{var a=Di;for(bt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Di=null,Fa=!1}catch(p){throw Di!==null&&(Di=Di.slice(n+1)),se(nt,dr),p}finally{bt=i,Yc=!1}}return null}var Ms=[],Es=0,Oa=null,ka=0,Kn=[],Zn=0,Or=null,Ii=1,Ui="";function kr(n,i){Ms[Es++]=ka,Ms[Es++]=Oa,Oa=n,ka=i}function qf(n,i,a){Kn[Zn++]=Ii,Kn[Zn++]=Ui,Kn[Zn++]=Or,Or=n;var c=Ii;n=Ui;var p=32-He(c)-1;c&=~(1<<p),a+=1;var y=32-He(i)+p;if(30<y){var b=p-p%5;y=(c&(1<<b)-1).toString(32),c>>=b,p-=b,Ii=1<<32-He(i)+p|a<<p|c,Ui=y+n}else Ii=1<<y|a<<p|c,Ui=n}function $c(n){n.return!==null&&(kr(n,1),qf(n,1,0))}function Kc(n){for(;n===Oa;)Oa=Ms[--Es],Ms[Es]=null,ka=Ms[--Es],Ms[Es]=null;for(;n===Or;)Or=Kn[--Zn],Kn[Zn]=null,Ui=Kn[--Zn],Kn[Zn]=null,Ii=Kn[--Zn],Kn[Zn]=null}var jn=null,Wn=null,zt=!1,ui=null;function Yf(n,i){var a=ti(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function $f(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,Wn=cr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,Wn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Or!==null?{id:Ii,overflow:Ui}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ti(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,jn=n,Wn=null,!0):!1;default:return!1}}function Zc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Qc(n){if(zt){var i=Wn;if(i){var a=i;if(!$f(n,i)){if(Zc(n))throw Error(t(418));i=cr(a.nextSibling);var c=jn;i&&$f(n,i)?Yf(c,a):(n.flags=n.flags&-4097|2,zt=!1,jn=n)}}else{if(Zc(n))throw Error(t(418));n.flags=n.flags&-4097|2,zt=!1,jn=n}}}function Kf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function za(n){if(n!==jn)return!1;if(!zt)return Kf(n),zt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Gc(n.type,n.memoizedProps)),i&&(i=Wn)){if(Zc(n))throw Zf(),Error(t(418));for(;i;)Yf(n,i),i=cr(i.nextSibling)}if(Kf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Wn=cr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Wn=null}}else Wn=jn?cr(n.stateNode.nextSibling):null;return!0}function Zf(){for(var n=Wn;n;)n=cr(n.nextSibling)}function ws(){Wn=jn=null,zt=!1}function Jc(n){ui===null?ui=[n]:ui.push(n)}var qv=P.ReactCurrentBatchConfig;function Fo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,y=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===y?i.ref:(i=function(b){var F=p.refs;b===null?delete F[y]:F[y]=b},i._stringRef=y,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ba(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Qf(n){var i=n._init;return i(n._payload)}function Jf(n){function i(Q,j){if(n){var ee=Q.deletions;ee===null?(Q.deletions=[j],Q.flags|=16):ee.push(j)}}function a(Q,j){if(!n)return null;for(;j!==null;)i(Q,j),j=j.sibling;return null}function c(Q,j){for(Q=new Map;j!==null;)j.key!==null?Q.set(j.key,j):Q.set(j.index,j),j=j.sibling;return Q}function p(Q,j){return Q=yr(Q,j),Q.index=0,Q.sibling=null,Q}function y(Q,j,ee){return Q.index=ee,n?(ee=Q.alternate,ee!==null?(ee=ee.index,ee<j?(Q.flags|=2,j):ee):(Q.flags|=2,j)):(Q.flags|=1048576,j)}function b(Q){return n&&Q.alternate===null&&(Q.flags|=2),Q}function F(Q,j,ee,Ae){return j===null||j.tag!==6?(j=ju(ee,Q.mode,Ae),j.return=Q,j):(j=p(j,ee),j.return=Q,j)}function B(Q,j,ee,Ae){var Ye=ee.type;return Ye===D?Ee(Q,j,ee.props.children,Ae,ee.key):j!==null&&(j.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===q&&Qf(Ye)===j.type)?(Ae=p(j,ee.props),Ae.ref=Fo(Q,j,ee),Ae.return=Q,Ae):(Ae=ul(ee.type,ee.key,ee.props,null,Q.mode,Ae),Ae.ref=Fo(Q,j,ee),Ae.return=Q,Ae)}function oe(Q,j,ee,Ae){return j===null||j.tag!==4||j.stateNode.containerInfo!==ee.containerInfo||j.stateNode.implementation!==ee.implementation?(j=Wu(ee,Q.mode,Ae),j.return=Q,j):(j=p(j,ee.children||[]),j.return=Q,j)}function Ee(Q,j,ee,Ae,Ye){return j===null||j.tag!==7?(j=Xr(ee,Q.mode,Ae,Ye),j.return=Q,j):(j=p(j,ee),j.return=Q,j)}function we(Q,j,ee){if(typeof j=="string"&&j!==""||typeof j=="number")return j=ju(""+j,Q.mode,ee),j.return=Q,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case O:return ee=ul(j.type,j.key,j.props,null,Q.mode,ee),ee.ref=Fo(Q,null,j),ee.return=Q,ee;case I:return j=Wu(j,Q.mode,ee),j.return=Q,j;case q:var Ae=j._init;return we(Q,Ae(j._payload),ee)}if(U(j)||he(j))return j=Xr(j,Q.mode,ee,null),j.return=Q,j;Ba(Q,j)}return null}function Se(Q,j,ee,Ae){var Ye=j!==null?j.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Ye!==null?null:F(Q,j,""+ee,Ae);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case O:return ee.key===Ye?B(Q,j,ee,Ae):null;case I:return ee.key===Ye?oe(Q,j,ee,Ae):null;case q:return Ye=ee._init,Se(Q,j,Ye(ee._payload),Ae)}if(U(ee)||he(ee))return Ye!==null?null:Ee(Q,j,ee,Ae,null);Ba(Q,ee)}return null}function ke(Q,j,ee,Ae,Ye){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Q=Q.get(ee)||null,F(j,Q,""+Ae,Ye);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case O:return Q=Q.get(Ae.key===null?ee:Ae.key)||null,B(j,Q,Ae,Ye);case I:return Q=Q.get(Ae.key===null?ee:Ae.key)||null,oe(j,Q,Ae,Ye);case q:var et=Ae._init;return ke(Q,j,ee,et(Ae._payload),Ye)}if(U(Ae)||he(Ae))return Q=Q.get(ee)||null,Ee(j,Q,Ae,Ye,null);Ba(j,Ae)}return null}function Ge(Q,j,ee,Ae){for(var Ye=null,et=null,tt=j,lt=j=0,cn=null;tt!==null&&lt<ee.length;lt++){tt.index>lt?(cn=tt,tt=null):cn=tt.sibling;var wt=Se(Q,tt,ee[lt],Ae);if(wt===null){tt===null&&(tt=cn);break}n&&tt&&wt.alternate===null&&i(Q,tt),j=y(wt,j,lt),et===null?Ye=wt:et.sibling=wt,et=wt,tt=cn}if(lt===ee.length)return a(Q,tt),zt&&kr(Q,lt),Ye;if(tt===null){for(;lt<ee.length;lt++)tt=we(Q,ee[lt],Ae),tt!==null&&(j=y(tt,j,lt),et===null?Ye=tt:et.sibling=tt,et=tt);return zt&&kr(Q,lt),Ye}for(tt=c(Q,tt);lt<ee.length;lt++)cn=ke(tt,Q,lt,ee[lt],Ae),cn!==null&&(n&&cn.alternate!==null&&tt.delete(cn.key===null?lt:cn.key),j=y(cn,j,lt),et===null?Ye=cn:et.sibling=cn,et=cn);return n&&tt.forEach(function(Sr){return i(Q,Sr)}),zt&&kr(Q,lt),Ye}function We(Q,j,ee,Ae){var Ye=he(ee);if(typeof Ye!="function")throw Error(t(150));if(ee=Ye.call(ee),ee==null)throw Error(t(151));for(var et=Ye=null,tt=j,lt=j=0,cn=null,wt=ee.next();tt!==null&&!wt.done;lt++,wt=ee.next()){tt.index>lt?(cn=tt,tt=null):cn=tt.sibling;var Sr=Se(Q,tt,wt.value,Ae);if(Sr===null){tt===null&&(tt=cn);break}n&&tt&&Sr.alternate===null&&i(Q,tt),j=y(Sr,j,lt),et===null?Ye=Sr:et.sibling=Sr,et=Sr,tt=cn}if(wt.done)return a(Q,tt),zt&&kr(Q,lt),Ye;if(tt===null){for(;!wt.done;lt++,wt=ee.next())wt=we(Q,wt.value,Ae),wt!==null&&(j=y(wt,j,lt),et===null?Ye=wt:et.sibling=wt,et=wt);return zt&&kr(Q,lt),Ye}for(tt=c(Q,tt);!wt.done;lt++,wt=ee.next())wt=ke(tt,Q,lt,wt.value,Ae),wt!==null&&(n&&wt.alternate!==null&&tt.delete(wt.key===null?lt:wt.key),j=y(wt,j,lt),et===null?Ye=wt:et.sibling=wt,et=wt);return n&&tt.forEach(function(A0){return i(Q,A0)}),zt&&kr(Q,lt),Ye}function Xt(Q,j,ee,Ae){if(typeof ee=="object"&&ee!==null&&ee.type===D&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case O:e:{for(var Ye=ee.key,et=j;et!==null;){if(et.key===Ye){if(Ye=ee.type,Ye===D){if(et.tag===7){a(Q,et.sibling),j=p(et,ee.props.children),j.return=Q,Q=j;break e}}else if(et.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===q&&Qf(Ye)===et.type){a(Q,et.sibling),j=p(et,ee.props),j.ref=Fo(Q,et,ee),j.return=Q,Q=j;break e}a(Q,et);break}else i(Q,et);et=et.sibling}ee.type===D?(j=Xr(ee.props.children,Q.mode,Ae,ee.key),j.return=Q,Q=j):(Ae=ul(ee.type,ee.key,ee.props,null,Q.mode,Ae),Ae.ref=Fo(Q,j,ee),Ae.return=Q,Q=Ae)}return b(Q);case I:e:{for(et=ee.key;j!==null;){if(j.key===et)if(j.tag===4&&j.stateNode.containerInfo===ee.containerInfo&&j.stateNode.implementation===ee.implementation){a(Q,j.sibling),j=p(j,ee.children||[]),j.return=Q,Q=j;break e}else{a(Q,j);break}else i(Q,j);j=j.sibling}j=Wu(ee,Q.mode,Ae),j.return=Q,Q=j}return b(Q);case q:return et=ee._init,Xt(Q,j,et(ee._payload),Ae)}if(U(ee))return Ge(Q,j,ee,Ae);if(he(ee))return We(Q,j,ee,Ae);Ba(Q,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,j!==null&&j.tag===6?(a(Q,j.sibling),j=p(j,ee),j.return=Q,Q=j):(a(Q,j),j=ju(ee,Q.mode,Ae),j.return=Q,Q=j),b(Q)):a(Q,j)}return Xt}var Ts=Jf(!0),ep=Jf(!1),Ha=ur(null),Va=null,As=null,eu=null;function tu(){eu=As=Va=null}function nu(n){var i=Ha.current;Ut(Ha),n._currentValue=i}function iu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Rs(n,i){Va=n,eu=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Dn=!0),n.firstContext=null)}function Qn(n){var i=n._currentValue;if(eu!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if(Va===null)throw Error(t(308));As=n,Va.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var zr=null;function ru(n){zr===null?zr=[n]:zr.push(n)}function tp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,ru(i)):(a.next=p.next,p.next=a),i.interleaved=a,Fi(n,c)}function Fi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var fr=!1;function su(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function np(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Oi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function pr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(yt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,Fi(n,a)}return p=c.interleaved,p===null?(i.next=i,ru(c)):(i.next=p.next,p.next=i),c.interleaved=i,Fi(n,a)}function Ga(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,xc(n,a)}}function ip(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,y=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};y===null?p=y=b:y=y.next=b,a=a.next}while(a!==null);y===null?p=y=i:y=y.next=i}else p=y=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:y,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ja(n,i,a,c){var p=n.updateQueue;fr=!1;var y=p.firstBaseUpdate,b=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var B=F,oe=B.next;B.next=null,b===null?y=oe:b.next=oe,b=B;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,F=Ee.lastBaseUpdate,F!==b&&(F===null?Ee.firstBaseUpdate=oe:F.next=oe,Ee.lastBaseUpdate=B))}if(y!==null){var we=p.baseState;b=0,Ee=oe=B=null,F=y;do{var Se=F.lane,ke=F.eventTime;if((c&Se)===Se){Ee!==null&&(Ee=Ee.next={eventTime:ke,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Ge=n,We=F;switch(Se=i,ke=a,We.tag){case 1:if(Ge=We.payload,typeof Ge=="function"){we=Ge.call(ke,we,Se);break e}we=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=We.payload,Se=typeof Ge=="function"?Ge.call(ke,we,Se):Ge,Se==null)break e;we=re({},we,Se);break e;case 2:fr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,Se=p.effects,Se===null?p.effects=[F]:Se.push(F))}else ke={eventTime:ke,lane:Se,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Ee===null?(oe=Ee=ke,B=we):Ee=Ee.next=ke,b|=Se;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;Se=F,F=Se.next,Se.next=null,p.lastBaseUpdate=Se,p.shared.pending=null}}while(!0);if(Ee===null&&(B=we),p.baseState=B,p.firstBaseUpdate=oe,p.lastBaseUpdate=Ee,i=p.shared.interleaved,i!==null){p=i;do b|=p.lane,p=p.next;while(p!==i)}else y===null&&(p.shared.lanes=0);Vr|=b,n.lanes=b,n.memoizedState=we}}function rp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var Oo={},Mi=ur(Oo),ko=ur(Oo),zo=ur(Oo);function Br(n){if(n===Oo)throw Error(t(174));return n}function ou(n,i){switch(Dt(zo,i),Dt(ko,n),Dt(Mi,Oo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ne(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ne(i,n)}Ut(Mi),Dt(Mi,i)}function bs(){Ut(Mi),Ut(ko),Ut(zo)}function sp(n){Br(zo.current);var i=Br(Mi.current),a=ne(i,n.type);i!==a&&(Dt(ko,n),Dt(Mi,a))}function au(n){ko.current===n&&(Ut(Mi),Ut(ko))}var Vt=ur(0);function Wa(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var lu=[];function cu(){for(var n=0;n<lu.length;n++)lu[n]._workInProgressVersionPrimary=null;lu.length=0}var Xa=P.ReactCurrentDispatcher,uu=P.ReactCurrentBatchConfig,Hr=0,Gt=null,Zt=null,an=null,qa=!1,Bo=!1,Ho=0,Yv=0;function xn(){throw Error(t(321))}function hu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ci(n[a],i[a]))return!1;return!0}function du(n,i,a,c,p,y){if(Hr=y,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Xa.current=n===null||n.memoizedState===null?Qv:Jv,n=a(c,p),Bo){y=0;do{if(Bo=!1,Ho=0,25<=y)throw Error(t(301));y+=1,an=Zt=null,i.updateQueue=null,Xa.current=e0,n=a(c,p)}while(Bo)}if(Xa.current=Ka,i=Zt!==null&&Zt.next!==null,Hr=0,an=Zt=Gt=null,qa=!1,i)throw Error(t(300));return n}function fu(){var n=Ho!==0;return Ho=0,n}function Ei(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Gt.memoizedState=an=n:an=an.next=n,an}function Jn(){if(Zt===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var i=an===null?Gt.memoizedState:an.next;if(i!==null)an=i,Zt=n;else{if(n===null)throw Error(t(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},an===null?Gt.memoizedState=an=n:an=an.next=n}return an}function Vo(n,i){return typeof i=="function"?i(n):i}function pu(n){var i=Jn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=Zt,p=c.baseQueue,y=a.pending;if(y!==null){if(p!==null){var b=p.next;p.next=y.next,y.next=b}c.baseQueue=p=y,a.pending=null}if(p!==null){y=p.next,c=c.baseState;var F=b=null,B=null,oe=y;do{var Ee=oe.lane;if((Hr&Ee)===Ee)B!==null&&(B=B.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),c=oe.hasEagerState?oe.eagerState:n(c,oe.action);else{var we={lane:Ee,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};B===null?(F=B=we,b=c):B=B.next=we,Gt.lanes|=Ee,Vr|=Ee}oe=oe.next}while(oe!==null&&oe!==y);B===null?b=c:B.next=F,ci(c,i.memoizedState)||(Dn=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=B,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do y=p.lane,Gt.lanes|=y,Vr|=y,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function mu(n){var i=Jn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,y=i.memoizedState;if(p!==null){a.pending=null;var b=p=p.next;do y=n(y,b.action),b=b.next;while(b!==p);ci(y,i.memoizedState)||(Dn=!0),i.memoizedState=y,i.baseQueue===null&&(i.baseState=y),a.lastRenderedState=y}return[y,c]}function op(){}function ap(n,i){var a=Gt,c=Jn(),p=i(),y=!ci(c.memoizedState,p);if(y&&(c.memoizedState=p,Dn=!0),c=c.queue,gu(up.bind(null,a,c,n),[n]),c.getSnapshot!==i||y||an!==null&&an.memoizedState.tag&1){if(a.flags|=2048,Go(9,cp.bind(null,a,c,p,i),void 0,null),ln===null)throw Error(t(349));(Hr&30)!==0||lp(a,i,p)}return p}function lp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function cp(n,i,a,c){i.value=a,i.getSnapshot=c,hp(i)&&dp(n)}function up(n,i,a){return a(function(){hp(i)&&dp(n)})}function hp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ci(n,a)}catch{return!0}}function dp(n){var i=Fi(n,1);i!==null&&pi(i,n,1,-1)}function fp(n){var i=Ei();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vo,lastRenderedState:n},i.queue=n,n=n.dispatch=Zv.bind(null,Gt,n),[i.memoizedState,n]}function Go(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function pp(){return Jn().memoizedState}function Ya(n,i,a,c){var p=Ei();Gt.flags|=n,p.memoizedState=Go(1|i,a,void 0,c===void 0?null:c)}function $a(n,i,a,c){var p=Jn();c=c===void 0?null:c;var y=void 0;if(Zt!==null){var b=Zt.memoizedState;if(y=b.destroy,c!==null&&hu(c,b.deps)){p.memoizedState=Go(i,a,y,c);return}}Gt.flags|=n,p.memoizedState=Go(1|i,a,y,c)}function mp(n,i){return Ya(8390656,8,n,i)}function gu(n,i){return $a(2048,8,n,i)}function gp(n,i){return $a(4,2,n,i)}function _p(n,i){return $a(4,4,n,i)}function vp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function xp(n,i,a){return a=a!=null?a.concat([n]):null,$a(4,4,vp.bind(null,i,n),a)}function _u(){}function yp(n,i){var a=Jn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Sp(n,i){var a=Jn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Mp(n,i,a){return(Hr&21)===0?(n.baseState&&(n.baseState=!1,Dn=!0),n.memoizedState=a):(ci(a,i)||(a=hs(),Gt.lanes|=a,Vr|=a,n.baseState=!0),i)}function $v(n,i){var a=bt;bt=a!==0&&4>a?a:4,n(!0);var c=uu.transition;uu.transition={};try{n(!1),i()}finally{bt=a,uu.transition=c}}function Ep(){return Jn().memoizedState}function Kv(n,i,a){var c=vr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},wp(n))Tp(i,a);else if(a=tp(n,i,a,c),a!==null){var p=Tn();pi(a,n,c,p),Ap(a,i,c)}}function Zv(n,i,a){var c=vr(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(wp(n))Tp(i,p);else{var y=n.alternate;if(n.lanes===0&&(y===null||y.lanes===0)&&(y=i.lastRenderedReducer,y!==null))try{var b=i.lastRenderedState,F=y(b,a);if(p.hasEagerState=!0,p.eagerState=F,ci(F,b)){var B=i.interleaved;B===null?(p.next=p,ru(i)):(p.next=B.next,B.next=p),i.interleaved=p;return}}catch{}finally{}a=tp(n,i,p,c),a!==null&&(p=Tn(),pi(a,n,c,p),Ap(a,i,c))}}function wp(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function Tp(n,i){Bo=qa=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Ap(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,xc(n,a)}}var Ka={readContext:Qn,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},Qv={readContext:Qn,useCallback:function(n,i){return Ei().memoizedState=[n,i===void 0?null:i],n},useContext:Qn,useEffect:mp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Ya(4194308,4,vp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Ya(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ya(4,2,n,i)},useMemo:function(n,i){var a=Ei();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ei();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Kv.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=Ei();return n={current:n},i.memoizedState=n},useState:fp,useDebugValue:_u,useDeferredValue:function(n){return Ei().memoizedState=n},useTransition:function(){var n=fp(!1),i=n[0];return n=$v.bind(null,n[1]),Ei().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Gt,p=Ei();if(zt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),ln===null)throw Error(t(349));(Hr&30)!==0||lp(c,i,a)}p.memoizedState=a;var y={value:a,getSnapshot:i};return p.queue=y,mp(up.bind(null,c,y,n),[n]),c.flags|=2048,Go(9,cp.bind(null,c,y,a,i),void 0,null),a},useId:function(){var n=Ei(),i=ln.identifierPrefix;if(zt){var a=Ui,c=Ii;a=(c&~(1<<32-He(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ho++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Yv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Jv={readContext:Qn,useCallback:yp,useContext:Qn,useEffect:gu,useImperativeHandle:xp,useInsertionEffect:gp,useLayoutEffect:_p,useMemo:Sp,useReducer:pu,useRef:pp,useState:function(){return pu(Vo)},useDebugValue:_u,useDeferredValue:function(n){var i=Jn();return Mp(i,Zt.memoizedState,n)},useTransition:function(){var n=pu(Vo)[0],i=Jn().memoizedState;return[n,i]},useMutableSource:op,useSyncExternalStore:ap,useId:Ep,unstable_isNewReconciler:!1},e0={readContext:Qn,useCallback:yp,useContext:Qn,useEffect:gu,useImperativeHandle:xp,useInsertionEffect:gp,useLayoutEffect:_p,useMemo:Sp,useReducer:mu,useRef:pp,useState:function(){return mu(Vo)},useDebugValue:_u,useDeferredValue:function(n){var i=Jn();return Zt===null?i.memoizedState=n:Mp(i,Zt.memoizedState,n)},useTransition:function(){var n=mu(Vo)[0],i=Jn().memoizedState;return[n,i]},useMutableSource:op,useSyncExternalStore:ap,useId:Ep,unstable_isNewReconciler:!1};function hi(n,i){if(n&&n.defaultProps){i=re({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function vu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:re({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Za={isMounted:function(n){return(n=n._reactInternals)?Pi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Tn(),p=vr(n),y=Oi(c,p);y.payload=i,a!=null&&(y.callback=a),i=pr(n,y,p),i!==null&&(pi(i,n,p,c),Ga(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Tn(),p=vr(n),y=Oi(c,p);y.tag=1,y.payload=i,a!=null&&(y.callback=a),i=pr(n,y,p),i!==null&&(pi(i,n,p,c),Ga(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Tn(),c=vr(n),p=Oi(a,c);p.tag=2,i!=null&&(p.callback=i),i=pr(n,p,c),i!==null&&(pi(i,n,c,a),Ga(i,n,c))}};function Rp(n,i,a,c,p,y,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,y,b):i.prototype&&i.prototype.isPureReactComponent?!Co(a,c)||!Co(p,y):!0}function bp(n,i,a){var c=!1,p=hr,y=i.contextType;return typeof y=="object"&&y!==null?y=Qn(y):(p=Nn(i)?Fr:vn.current,c=i.contextTypes,y=(c=c!=null)?Ss(n,p):hr),i=new i(a,y),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Za,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=y),i}function Cp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Za.enqueueReplaceState(i,i.state,null)}function xu(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},su(n);var y=i.contextType;typeof y=="object"&&y!==null?p.context=Qn(y):(y=Nn(i)?Fr:vn.current,p.context=Ss(n,y)),p.state=n.memoizedState,y=i.getDerivedStateFromProps,typeof y=="function"&&(vu(n,i,y,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&Za.enqueueReplaceState(p,p.state,null),ja(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Cs(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var p=a}catch(y){p=`
Error generating stack: `+y.message+`
`+y.stack}return{value:n,source:i,stack:p,digest:null}}function yu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Su(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var t0=typeof WeakMap=="function"?WeakMap:Map;function Pp(n,i,a){a=Oi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){rl||(rl=!0,Fu=c),Su(n,i)},a}function Lp(n,i,a){a=Oi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){Su(n,i)}}var y=n.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(a.callback=function(){Su(n,i),typeof c!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function Np(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new t0;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=m0.bind(null,n,i,a),i.then(n,n))}function Dp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Ip(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Oi(-1,1),i.tag=2,pr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var n0=P.ReactCurrentOwner,Dn=!1;function wn(n,i,a,c){i.child=n===null?ep(i,null,a,c):Ts(i,n.child,a,c)}function Up(n,i,a,c,p){a=a.render;var y=i.ref;return Rs(i,p),c=du(n,i,a,c,y,p),a=fu(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,ki(n,i,p)):(zt&&a&&$c(i),i.flags|=1,wn(n,i,c,p),i.child)}function Fp(n,i,a,c,p){if(n===null){var y=a.type;return typeof y=="function"&&!Gu(y)&&y.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=y,Op(n,i,y,c,p)):(n=ul(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(y=n.child,(n.lanes&p)===0){var b=y.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(b,c)&&n.ref===i.ref)return ki(n,i,p)}return i.flags|=1,n=yr(y,c),n.ref=i.ref,n.return=i,i.child=n}function Op(n,i,a,c,p){if(n!==null){var y=n.memoizedProps;if(Co(y,c)&&n.ref===i.ref)if(Dn=!1,i.pendingProps=c=y,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Dn=!0);else return i.lanes=n.lanes,ki(n,i,p)}return Mu(n,i,a,c,p)}function kp(n,i,a){var c=i.pendingProps,p=c.children,y=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(Ls,Xn),Xn|=a;else{if((a&1073741824)===0)return n=y!==null?y.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Dt(Ls,Xn),Xn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=y!==null?y.baseLanes:a,Dt(Ls,Xn),Xn|=c}else y!==null?(c=y.baseLanes|a,i.memoizedState=null):c=a,Dt(Ls,Xn),Xn|=c;return wn(n,i,p,a),i.child}function zp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Mu(n,i,a,c,p){var y=Nn(a)?Fr:vn.current;return y=Ss(i,y),Rs(i,p),a=du(n,i,a,c,y,p),c=fu(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,ki(n,i,p)):(zt&&c&&$c(i),i.flags|=1,wn(n,i,a,p),i.child)}function Bp(n,i,a,c,p){if(Nn(a)){var y=!0;Ua(i)}else y=!1;if(Rs(i,p),i.stateNode===null)Ja(n,i),bp(i,a,c),xu(i,a,c,p),c=!0;else if(n===null){var b=i.stateNode,F=i.memoizedProps;b.props=F;var B=b.context,oe=a.contextType;typeof oe=="object"&&oe!==null?oe=Qn(oe):(oe=Nn(a)?Fr:vn.current,oe=Ss(i,oe));var Ee=a.getDerivedStateFromProps,we=typeof Ee=="function"||typeof b.getSnapshotBeforeUpdate=="function";we||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==c||B!==oe)&&Cp(i,b,c,oe),fr=!1;var Se=i.memoizedState;b.state=Se,ja(i,c,b,p),B=i.memoizedState,F!==c||Se!==B||Ln.current||fr?(typeof Ee=="function"&&(vu(i,a,Ee,c),B=i.memoizedState),(F=fr||Rp(i,a,F,c,Se,B,oe))?(we||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),b.props=c,b.state=B,b.context=oe,c=F):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,np(n,i),F=i.memoizedProps,oe=i.type===i.elementType?F:hi(i.type,F),b.props=oe,we=i.pendingProps,Se=b.context,B=a.contextType,typeof B=="object"&&B!==null?B=Qn(B):(B=Nn(a)?Fr:vn.current,B=Ss(i,B));var ke=a.getDerivedStateFromProps;(Ee=typeof ke=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==we||Se!==B)&&Cp(i,b,c,B),fr=!1,Se=i.memoizedState,b.state=Se,ja(i,c,b,p);var Ge=i.memoizedState;F!==we||Se!==Ge||Ln.current||fr?(typeof ke=="function"&&(vu(i,a,ke,c),Ge=i.memoizedState),(oe=fr||Rp(i,a,oe,c,Se,Ge,B)||!1)?(Ee||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,Ge,B),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,Ge,B)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ge),b.props=c,b.state=Ge,b.context=B,c=oe):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),c=!1)}return Eu(n,i,a,c,y,p)}function Eu(n,i,a,c,p,y){zp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return p&&Wf(i,a,!1),ki(n,i,y);c=i.stateNode,n0.current=i;var F=b&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=Ts(i,n.child,null,y),i.child=Ts(i,null,F,y)):wn(n,i,F,y),i.memoizedState=c.state,p&&Wf(i,a,!0),i.child}function Hp(n){var i=n.stateNode;i.pendingContext?Gf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Gf(n,i.context,!1),ou(n,i.containerInfo)}function Vp(n,i,a,c,p){return ws(),Jc(p),i.flags|=256,wn(n,i,a,c),i.child}var wu={dehydrated:null,treeContext:null,retryLane:0};function Tu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Gp(n,i,a){var c=i.pendingProps,p=Vt.current,y=!1,b=(i.flags&128)!==0,F;if((F=b)||(F=n!==null&&n.memoizedState===null?!1:(p&2)!==0),F?(y=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Dt(Vt,p&1),n===null)return Qc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,y?(c=i.mode,y=i.child,b={mode:"hidden",children:b},(c&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=b):y=hl(b,c,0,null),n=Xr(n,c,a,null),y.return=i,n.return=i,y.sibling=n,i.child=y,i.child.memoizedState=Tu(a),i.memoizedState=wu,n):Au(i,b));if(p=n.memoizedState,p!==null&&(F=p.dehydrated,F!==null))return i0(n,i,b,c,F,p,a);if(y){y=c.fallback,b=i.mode,p=n.child,F=p.sibling;var B={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=B,i.deletions=null):(c=yr(p,B),c.subtreeFlags=p.subtreeFlags&14680064),F!==null?y=yr(F,y):(y=Xr(y,b,a,null),y.flags|=2),y.return=i,c.return=i,c.sibling=y,i.child=c,c=y,y=i.child,b=n.child.memoizedState,b=b===null?Tu(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},y.memoizedState=b,y.childLanes=n.childLanes&~a,i.memoizedState=wu,c}return y=n.child,n=y.sibling,c=yr(y,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Au(n,i){return i=hl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Qa(n,i,a,c){return c!==null&&Jc(c),Ts(i,n.child,null,a),n=Au(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function i0(n,i,a,c,p,y,b){if(a)return i.flags&256?(i.flags&=-257,c=yu(Error(t(422))),Qa(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(y=c.fallback,p=i.mode,c=hl({mode:"visible",children:c.children},p,0,null),y=Xr(y,p,b,null),y.flags|=2,c.return=i,y.return=i,c.sibling=y,i.child=c,(i.mode&1)!==0&&Ts(i,n.child,null,b),i.child.memoizedState=Tu(b),i.memoizedState=wu,y);if((i.mode&1)===0)return Qa(n,i,b,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var F=c.dgst;return c=F,y=Error(t(419)),c=yu(y,c,void 0),Qa(n,i,b,c)}if(F=(b&n.childLanes)!==0,Dn||F){if(c=ln,c!==null){switch(b&-b){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|b))!==0?0:p,p!==0&&p!==y.retryLane&&(y.retryLane=p,Fi(n,p),pi(c,n,p,-1))}return Vu(),c=yu(Error(t(421))),Qa(n,i,b,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=g0.bind(null,n),p._reactRetry=i,null):(n=y.treeContext,Wn=cr(p.nextSibling),jn=i,zt=!0,ui=null,n!==null&&(Kn[Zn++]=Ii,Kn[Zn++]=Ui,Kn[Zn++]=Or,Ii=n.id,Ui=n.overflow,Or=i),i=Au(i,c.children),i.flags|=4096,i)}function jp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),iu(n.return,i,a)}function Ru(n,i,a,c,p){var y=n.memoizedState;y===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=c,y.tail=a,y.tailMode=p)}function Wp(n,i,a){var c=i.pendingProps,p=c.revealOrder,y=c.tail;if(wn(n,i,c.children,a),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&jp(n,a,i);else if(n.tag===19)jp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Dt(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&Wa(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Ru(i,!1,p,a,y);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&Wa(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Ru(i,!0,a,null,y);break;case"together":Ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ja(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ki(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Vr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=yr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=yr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function r0(n,i,a){switch(i.tag){case 3:Hp(i),ws();break;case 5:sp(i);break;case 1:Nn(i.type)&&Ua(i);break;case 4:ou(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;Dt(Ha,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Dt(Vt,Vt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Gp(n,i,a):(Dt(Vt,Vt.current&1),n=ki(n,i,a),n!==null?n.sibling:null);Dt(Vt,Vt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Wp(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Dt(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,kp(n,i,a)}return ki(n,i,a)}var Xp,bu,qp,Yp;Xp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},bu=function(){},qp=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Br(Mi.current);var y=null;switch(a){case"input":p=Bt(n,p),c=Bt(n,c),y=[];break;case"select":p=re({},p,{value:void 0}),c=re({},c,{value:void 0}),y=[];break;case"textarea":p=J(n,p),c=J(n,c),y=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Na)}ct(a,c);var b;a=null;for(oe in p)if(!c.hasOwnProperty(oe)&&p.hasOwnProperty(oe)&&p[oe]!=null)if(oe==="style"){var F=p[oe];for(b in F)F.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(o.hasOwnProperty(oe)?y||(y=[]):(y=y||[]).push(oe,null));for(oe in c){var B=c[oe];if(F=p!=null?p[oe]:void 0,c.hasOwnProperty(oe)&&B!==F&&(B!=null||F!=null))if(oe==="style")if(F){for(b in F)!F.hasOwnProperty(b)||B&&B.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in B)B.hasOwnProperty(b)&&F[b]!==B[b]&&(a||(a={}),a[b]=B[b])}else a||(y||(y=[]),y.push(oe,a)),a=B;else oe==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,F=F?F.__html:void 0,B!=null&&F!==B&&(y=y||[]).push(oe,B)):oe==="children"?typeof B!="string"&&typeof B!="number"||(y=y||[]).push(oe,""+B):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(o.hasOwnProperty(oe)?(B!=null&&oe==="onScroll"&&It("scroll",n),y||F===B||(y=[])):(y=y||[]).push(oe,B))}a&&(y=y||[]).push("style",a);var oe=y;(i.updateQueue=oe)&&(i.flags|=4)}},Yp=function(n,i,a,c){a!==c&&(i.flags|=4)};function jo(n,i){if(!zt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function yn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function s0(n,i,a){var c=i.pendingProps;switch(Kc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(i),null;case 1:return Nn(i.type)&&Ia(),yn(i),null;case 3:return c=i.stateNode,bs(),Ut(Ln),Ut(vn),cu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(za(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ui!==null&&(zu(ui),ui=null))),bu(n,i),yn(i),null;case 5:au(i);var p=Br(zo.current);if(a=i.type,n!==null&&i.stateNode!=null)qp(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return yn(i),null}if(n=Br(Mi.current),za(i)){c=i.stateNode,a=i.type;var y=i.memoizedProps;switch(c[Si]=i,c[Io]=y,n=(i.mode&1)!==0,a){case"dialog":It("cancel",c),It("close",c);break;case"iframe":case"object":case"embed":It("load",c);break;case"video":case"audio":for(p=0;p<Lo.length;p++)It(Lo[p],c);break;case"source":It("error",c);break;case"img":case"image":case"link":It("error",c),It("load",c);break;case"details":It("toggle",c);break;case"input":ht(c,y),It("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!y.multiple},It("invalid",c);break;case"textarea":me(c,y),It("invalid",c)}ct(a,y),p=null;for(var b in y)if(y.hasOwnProperty(b)){var F=y[b];b==="children"?typeof F=="string"?c.textContent!==F&&(y.suppressHydrationWarning!==!0&&La(c.textContent,F,n),p=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(y.suppressHydrationWarning!==!0&&La(c.textContent,F,n),p=["children",""+F]):o.hasOwnProperty(b)&&F!=null&&b==="onScroll"&&It("scroll",c)}switch(a){case"input":st(c),xt(c,y,!0);break;case"textarea":st(c),ge(c);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(c.onclick=Na)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=je(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(a,{is:c.is}):(n=b.createElement(a),a==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,a),n[Si]=i,n[Io]=c,Xp(n,i,!1,!1),i.stateNode=n;e:{switch(b=At(a,c),a){case"dialog":It("cancel",n),It("close",n),p=c;break;case"iframe":case"object":case"embed":It("load",n),p=c;break;case"video":case"audio":for(p=0;p<Lo.length;p++)It(Lo[p],n);p=c;break;case"source":It("error",n),p=c;break;case"img":case"image":case"link":It("error",n),It("load",n),p=c;break;case"details":It("toggle",n),p=c;break;case"input":ht(n,c),p=Bt(n,c),It("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=re({},c,{value:void 0}),It("invalid",n);break;case"textarea":me(n,c),p=J(n,c),It("invalid",n);break;default:p=c}ct(a,p),F=p;for(y in F)if(F.hasOwnProperty(y)){var B=F[y];y==="style"?Be(n,B):y==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&ot(n,B)):y==="children"?typeof B=="string"?(a!=="textarea"||B!=="")&&_e(n,B):typeof B=="number"&&_e(n,""+B):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(o.hasOwnProperty(y)?B!=null&&y==="onScroll"&&It("scroll",n):B!=null&&R(n,y,B,b))}switch(a){case"input":st(n),xt(n,c,!1);break;case"textarea":st(n),ge(n);break;case"option":c.value!=null&&n.setAttribute("value",""+be(c.value));break;case"select":n.multiple=!!c.multiple,y=c.value,y!=null?C(n,!!c.multiple,y,!1):c.defaultValue!=null&&C(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Na)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return yn(i),null;case 6:if(n&&i.stateNode!=null)Yp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Br(zo.current),Br(Mi.current),za(i)){if(c=i.stateNode,a=i.memoizedProps,c[Si]=i,(y=c.nodeValue!==a)&&(n=jn,n!==null))switch(n.tag){case 3:La(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&La(c.nodeValue,a,(n.mode&1)!==0)}y&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return yn(i),null;case 13:if(Ut(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(zt&&Wn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Zf(),ws(),i.flags|=98560,y=!1;else if(y=za(i),c!==null&&c.dehydrated!==null){if(n===null){if(!y)throw Error(t(318));if(y=i.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[Si]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;yn(i),y=!1}else ui!==null&&(zu(ui),ui=null),y=!0;if(!y)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?Qt===0&&(Qt=3):Vu())),i.updateQueue!==null&&(i.flags|=4),yn(i),null);case 4:return bs(),bu(n,i),n===null&&No(i.stateNode.containerInfo),yn(i),null;case 10:return nu(i.type._context),yn(i),null;case 17:return Nn(i.type)&&Ia(),yn(i),null;case 19:if(Ut(Vt),y=i.memoizedState,y===null)return yn(i),null;if(c=(i.flags&128)!==0,b=y.rendering,b===null)if(c)jo(y,!1);else{if(Qt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Wa(n),b!==null){for(i.flags|=128,jo(y,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)y=a,n=c,y.flags&=14680066,b=y.alternate,b===null?(y.childLanes=0,y.lanes=n,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=b.childLanes,y.lanes=b.lanes,y.child=b.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=b.memoizedProps,y.memoizedState=b.memoizedState,y.updateQueue=b.updateQueue,y.type=b.type,n=b.dependencies,y.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Dt(Vt,Vt.current&1|2),i.child}n=n.sibling}y.tail!==null&&Ce()>Ns&&(i.flags|=128,c=!0,jo(y,!1),i.lanes=4194304)}else{if(!c)if(n=Wa(b),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),jo(y,!0),y.tail===null&&y.tailMode==="hidden"&&!b.alternate&&!zt)return yn(i),null}else 2*Ce()-y.renderingStartTime>Ns&&a!==1073741824&&(i.flags|=128,c=!0,jo(y,!1),i.lanes=4194304);y.isBackwards?(b.sibling=i.child,i.child=b):(a=y.last,a!==null?a.sibling=b:i.child=b,y.last=b)}return y.tail!==null?(i=y.tail,y.rendering=i,y.tail=i.sibling,y.renderingStartTime=Ce(),i.sibling=null,a=Vt.current,Dt(Vt,c?a&1|2:a&1),i):(yn(i),null);case 22:case 23:return Hu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Xn&1073741824)!==0&&(yn(i),i.subtreeFlags&6&&(i.flags|=8192)):yn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function o0(n,i){switch(Kc(i),i.tag){case 1:return Nn(i.type)&&Ia(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return bs(),Ut(Ln),Ut(vn),cu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return au(i),null;case 13:if(Ut(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ws()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ut(Vt),null;case 4:return bs(),null;case 10:return nu(i.type._context),null;case 22:case 23:return Hu(),null;case 24:return null;default:return null}}var el=!1,Sn=!1,a0=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Ps(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){jt(n,i,c)}else a.current=null}function Cu(n,i,a){try{a()}catch(c){jt(n,i,c)}}var $p=!1;function l0(n,i){if(Hc=ya,n=Rf(),Dc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{a.nodeType,y.nodeType}catch{a=null;break e}var b=0,F=-1,B=-1,oe=0,Ee=0,we=n,Se=null;t:for(;;){for(var ke;we!==a||p!==0&&we.nodeType!==3||(F=b+p),we!==y||c!==0&&we.nodeType!==3||(B=b+c),we.nodeType===3&&(b+=we.nodeValue.length),(ke=we.firstChild)!==null;)Se=we,we=ke;for(;;){if(we===n)break t;if(Se===a&&++oe===p&&(F=b),Se===y&&++Ee===c&&(B=b),(ke=we.nextSibling)!==null)break;we=Se,Se=we.parentNode}we=ke}a=F===-1||B===-1?null:{start:F,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(Vc={focusedElem:n,selectionRange:a},ya=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var Ge=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ge!==null){var We=Ge.memoizedProps,Xt=Ge.memoizedState,Q=i.stateNode,j=Q.getSnapshotBeforeUpdate(i.elementType===i.type?We:hi(i.type,We),Xt);Q.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){jt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return Ge=$p,$p=!1,Ge}function Wo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var y=p.destroy;p.destroy=void 0,y!==void 0&&Cu(i,a,y)}p=p.next}while(p!==c)}}function tl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Pu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Kp(n){var i=n.alternate;i!==null&&(n.alternate=null,Kp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Si],delete i[Io],delete i[Xc],delete i[jv],delete i[Wv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Zp(n){return n.tag===5||n.tag===3||n.tag===4}function Qp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Zp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Lu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Na));else if(c!==4&&(n=n.child,n!==null))for(Lu(n,i,a),n=n.sibling;n!==null;)Lu(n,i,a),n=n.sibling}function Nu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Nu(n,i,a),n=n.sibling;n!==null;)Nu(n,i,a),n=n.sibling}var fn=null,di=!1;function mr(n,i,a){for(a=a.child;a!==null;)Jp(n,i,a),a=a.sibling}function Jp(n,i,a){if(kt&&typeof kt.onCommitFiberUnmount=="function")try{kt.onCommitFiberUnmount(Lt,a)}catch{}switch(a.tag){case 5:Sn||Ps(a,i);case 6:var c=fn,p=di;fn=null,mr(n,i,a),fn=c,di=p,fn!==null&&(di?(n=fn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):fn.removeChild(a.stateNode));break;case 18:fn!==null&&(di?(n=fn,a=a.stateNode,n.nodeType===8?Wc(n.parentNode,a):n.nodeType===1&&Wc(n,a),Eo(n)):Wc(fn,a.stateNode));break;case 4:c=fn,p=di,fn=a.stateNode.containerInfo,di=!0,mr(n,i,a),fn=c,di=p;break;case 0:case 11:case 14:case 15:if(!Sn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var y=p,b=y.destroy;y=y.tag,b!==void 0&&((y&2)!==0||(y&4)!==0)&&Cu(a,i,b),p=p.next}while(p!==c)}mr(n,i,a);break;case 1:if(!Sn&&(Ps(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){jt(a,i,F)}mr(n,i,a);break;case 21:mr(n,i,a);break;case 22:a.mode&1?(Sn=(c=Sn)||a.memoizedState!==null,mr(n,i,a),Sn=c):mr(n,i,a);break;default:mr(n,i,a)}}function em(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new a0),i.forEach(function(c){var p=_0.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function fi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var y=n,b=i,F=b;e:for(;F!==null;){switch(F.tag){case 5:fn=F.stateNode,di=!1;break e;case 3:fn=F.stateNode.containerInfo,di=!0;break e;case 4:fn=F.stateNode.containerInfo,di=!0;break e}F=F.return}if(fn===null)throw Error(t(160));Jp(y,b,p),fn=null,di=!1;var B=p.alternate;B!==null&&(B.return=null),p.return=null}catch(oe){jt(p,i,oe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)tm(i,n),i=i.sibling}function tm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(fi(i,n),wi(n),c&4){try{Wo(3,n,n.return),tl(3,n)}catch(We){jt(n,n.return,We)}try{Wo(5,n,n.return)}catch(We){jt(n,n.return,We)}}break;case 1:fi(i,n),wi(n),c&512&&a!==null&&Ps(a,a.return);break;case 5:if(fi(i,n),wi(n),c&512&&a!==null&&Ps(a,a.return),n.flags&32){var p=n.stateNode;try{_e(p,"")}catch(We){jt(n,n.return,We)}}if(c&4&&(p=n.stateNode,p!=null)){var y=n.memoizedProps,b=a!==null?a.memoizedProps:y,F=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{F==="input"&&y.type==="radio"&&y.name!=null&&dt(p,y),At(F,b);var oe=At(F,y);for(b=0;b<B.length;b+=2){var Ee=B[b],we=B[b+1];Ee==="style"?Be(p,we):Ee==="dangerouslySetInnerHTML"?ot(p,we):Ee==="children"?_e(p,we):R(p,Ee,we,oe)}switch(F){case"input":Ke(p,y);break;case"textarea":ve(p,y);break;case"select":var Se=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!y.multiple;var ke=y.value;ke!=null?C(p,!!y.multiple,ke,!1):Se!==!!y.multiple&&(y.defaultValue!=null?C(p,!!y.multiple,y.defaultValue,!0):C(p,!!y.multiple,y.multiple?[]:"",!1))}p[Io]=y}catch(We){jt(n,n.return,We)}}break;case 6:if(fi(i,n),wi(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,y=n.memoizedProps;try{p.nodeValue=y}catch(We){jt(n,n.return,We)}}break;case 3:if(fi(i,n),wi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Eo(i.containerInfo)}catch(We){jt(n,n.return,We)}break;case 4:fi(i,n),wi(n);break;case 13:fi(i,n),wi(n),p=n.child,p.flags&8192&&(y=p.memoizedState!==null,p.stateNode.isHidden=y,!y||p.alternate!==null&&p.alternate.memoizedState!==null||(Uu=Ce())),c&4&&em(n);break;case 22:if(Ee=a!==null&&a.memoizedState!==null,n.mode&1?(Sn=(oe=Sn)||Ee,fi(i,n),Sn=oe):fi(i,n),wi(n),c&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!Ee&&(n.mode&1)!==0)for(Ve=n,Ee=n.child;Ee!==null;){for(we=Ve=Ee;Ve!==null;){switch(Se=Ve,ke=Se.child,Se.tag){case 0:case 11:case 14:case 15:Wo(4,Se,Se.return);break;case 1:Ps(Se,Se.return);var Ge=Se.stateNode;if(typeof Ge.componentWillUnmount=="function"){c=Se,a=Se.return;try{i=c,Ge.props=i.memoizedProps,Ge.state=i.memoizedState,Ge.componentWillUnmount()}catch(We){jt(c,a,We)}}break;case 5:Ps(Se,Se.return);break;case 22:if(Se.memoizedState!==null){rm(we);continue}}ke!==null?(ke.return=Se,Ve=ke):rm(we)}Ee=Ee.sibling}e:for(Ee=null,we=n;;){if(we.tag===5){if(Ee===null){Ee=we;try{p=we.stateNode,oe?(y=p.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(F=we.stateNode,B=we.memoizedProps.style,b=B!=null&&B.hasOwnProperty("display")?B.display:null,F.style.display=Ze("display",b))}catch(We){jt(n,n.return,We)}}}else if(we.tag===6){if(Ee===null)try{we.stateNode.nodeValue=oe?"":we.memoizedProps}catch(We){jt(n,n.return,We)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Ee===we&&(Ee=null),we=we.return}Ee===we&&(Ee=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:fi(i,n),wi(n),c&4&&em(n);break;case 21:break;default:fi(i,n),wi(n)}}function wi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Zp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(_e(p,""),c.flags&=-33);var y=Qp(n);Nu(n,y,p);break;case 3:case 4:var b=c.stateNode.containerInfo,F=Qp(n);Lu(n,F,b);break;default:throw Error(t(161))}}catch(B){jt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function c0(n,i,a){Ve=n,nm(n)}function nm(n,i,a){for(var c=(n.mode&1)!==0;Ve!==null;){var p=Ve,y=p.child;if(p.tag===22&&c){var b=p.memoizedState!==null||el;if(!b){var F=p.alternate,B=F!==null&&F.memoizedState!==null||Sn;F=el;var oe=Sn;if(el=b,(Sn=B)&&!oe)for(Ve=p;Ve!==null;)b=Ve,B=b.child,b.tag===22&&b.memoizedState!==null?sm(p):B!==null?(B.return=b,Ve=B):sm(p);for(;y!==null;)Ve=y,nm(y),y=y.sibling;Ve=p,el=F,Sn=oe}im(n)}else(p.subtreeFlags&8772)!==0&&y!==null?(y.return=p,Ve=y):im(n)}}function im(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Sn||tl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Sn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:hi(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var y=i.updateQueue;y!==null&&rp(i,y,c);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}rp(i,b,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&a.focus();break;case"img":B.src&&(a.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var oe=i.alternate;if(oe!==null){var Ee=oe.memoizedState;if(Ee!==null){var we=Ee.dehydrated;we!==null&&Eo(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Sn||i.flags&512&&Pu(i)}catch(Se){jt(i,i.return,Se)}}if(i===n){Ve=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function rm(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function sm(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{tl(4,i)}catch(B){jt(i,a,B)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(B){jt(i,p,B)}}var y=i.return;try{Pu(i)}catch(B){jt(i,y,B)}break;case 5:var b=i.return;try{Pu(i)}catch(B){jt(i,b,B)}}}catch(B){jt(i,i.return,B)}if(i===n){Ve=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Ve=F;break}Ve=i.return}}var u0=Math.ceil,nl=P.ReactCurrentDispatcher,Du=P.ReactCurrentOwner,ei=P.ReactCurrentBatchConfig,yt=0,ln=null,Yt=null,pn=0,Xn=0,Ls=ur(0),Qt=0,Xo=null,Vr=0,il=0,Iu=0,qo=null,In=null,Uu=0,Ns=1/0,zi=null,rl=!1,Fu=null,gr=null,sl=!1,_r=null,ol=0,Yo=0,Ou=null,al=-1,ll=0;function Tn(){return(yt&6)!==0?Ce():al!==-1?al:al=Ce()}function vr(n){return(n.mode&1)===0?1:(yt&2)!==0&&pn!==0?pn&-pn:qv.transition!==null?(ll===0&&(ll=hs()),ll):(n=bt,n!==0||(n=window.event,n=n===void 0?16:af(n.type)),n)}function pi(n,i,a,c){if(50<Yo)throw Yo=0,Ou=null,Error(t(185));nr(n,a,c),((yt&2)===0||n!==ln)&&(n===ln&&((yt&2)===0&&(il|=a),Qt===4&&xr(n,pn)),Un(n,c),a===1&&yt===0&&(i.mode&1)===0&&(Ns=Ce()+500,Fa&&dr()))}function Un(n,i){var a=n.callbackNode;_o(n,i);var c=Nt(n,n===ln?pn:0);if(c===0)a!==null&&$(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&$(a),i===1)n.tag===0?Xv(am.bind(null,n)):Xf(am.bind(null,n)),Vv(function(){(yt&6)===0&&dr()}),a=null;else{switch(Qd(c)){case 1:a=nt;break;case 4:a=rt;break;case 16:a=qe;break;case 536870912:a=Ct;break;default:a=qe}a=mm(a,om.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function om(n,i){if(al=-1,ll=0,(yt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ds()&&n.callbackNode!==a)return null;var c=Nt(n,n===ln?pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=cl(n,c);else{i=c;var p=yt;yt|=2;var y=cm();(ln!==n||pn!==i)&&(zi=null,Ns=Ce()+500,jr(n,i));do try{f0();break}catch(F){lm(n,F)}while(!0);tu(),nl.current=y,yt=p,Yt!==null?i=0:(ln=null,pn=0,i=Qt)}if(i!==0){if(i===2&&(p=_n(n),p!==0&&(c=p,i=ku(n,p))),i===1)throw a=Xo,jr(n,0),xr(n,c),Un(n,Ce()),a;if(i===6)xr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!h0(p)&&(i=cl(n,c),i===2&&(y=_n(n),y!==0&&(c=y,i=ku(n,y))),i===1))throw a=Xo,jr(n,0),xr(n,c),Un(n,Ce()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Wr(n,In,zi);break;case 3:if(xr(n,c),(c&130023424)===c&&(i=Uu+500-Ce(),10<i)){if(Nt(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Tn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=jc(Wr.bind(null,n,In,zi),i);break}Wr(n,In,zi);break;case 4:if(xr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var b=31-He(c);y=1<<b,b=i[b],b>p&&(p=b),c&=~y}if(c=p,c=Ce()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*u0(c/1960))-c,10<c){n.timeoutHandle=jc(Wr.bind(null,n,In,zi),c);break}Wr(n,In,zi);break;case 5:Wr(n,In,zi);break;default:throw Error(t(329))}}}return Un(n,Ce()),n.callbackNode===a?om.bind(null,n):null}function ku(n,i){var a=qo;return n.current.memoizedState.isDehydrated&&(jr(n,i).flags|=256),n=cl(n,i),n!==2&&(i=In,In=a,i!==null&&zu(i)),n}function zu(n){In===null?In=n:In.push.apply(In,n)}function h0(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],y=p.getSnapshot;p=p.value;try{if(!ci(y(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function xr(n,i){for(i&=~Iu,i&=~il,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-He(i),c=1<<a;n[a]=-1,i&=~c}}function am(n){if((yt&6)!==0)throw Error(t(327));Ds();var i=Nt(n,0);if((i&1)===0)return Un(n,Ce()),null;var a=cl(n,i);if(n.tag!==0&&a===2){var c=_n(n);c!==0&&(i=c,a=ku(n,c))}if(a===1)throw a=Xo,jr(n,0),xr(n,i),Un(n,Ce()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Wr(n,In,zi),Un(n,Ce()),null}function Bu(n,i){var a=yt;yt|=1;try{return n(i)}finally{yt=a,yt===0&&(Ns=Ce()+500,Fa&&dr())}}function Gr(n){_r!==null&&_r.tag===0&&(yt&6)===0&&Ds();var i=yt;yt|=1;var a=ei.transition,c=bt;try{if(ei.transition=null,bt=1,n)return n()}finally{bt=c,ei.transition=a,yt=i,(yt&6)===0&&dr()}}function Hu(){Xn=Ls.current,Ut(Ls)}function jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Hv(a)),Yt!==null)for(a=Yt.return;a!==null;){var c=a;switch(Kc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ia();break;case 3:bs(),Ut(Ln),Ut(vn),cu();break;case 5:au(c);break;case 4:bs();break;case 13:Ut(Vt);break;case 19:Ut(Vt);break;case 10:nu(c.type._context);break;case 22:case 23:Hu()}a=a.return}if(ln=n,Yt=n=yr(n.current,null),pn=Xn=i,Qt=0,Xo=null,Iu=il=Vr=0,In=qo=null,zr!==null){for(i=0;i<zr.length;i++)if(a=zr[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,y=a.pending;if(y!==null){var b=y.next;y.next=p,c.next=b}a.pending=c}zr=null}return n}function lm(n,i){do{var a=Yt;try{if(tu(),Xa.current=Ka,qa){for(var c=Gt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}qa=!1}if(Hr=0,an=Zt=Gt=null,Bo=!1,Ho=0,Du.current=null,a===null||a.return===null){Qt=1,Xo=i,Yt=null;break}e:{var y=n,b=a.return,F=a,B=i;if(i=pn,F.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var oe=B,Ee=F,we=Ee.tag;if((Ee.mode&1)===0&&(we===0||we===11||we===15)){var Se=Ee.alternate;Se?(Ee.updateQueue=Se.updateQueue,Ee.memoizedState=Se.memoizedState,Ee.lanes=Se.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var ke=Dp(b);if(ke!==null){ke.flags&=-257,Ip(ke,b,F,y,i),ke.mode&1&&Np(y,oe,i),i=ke,B=oe;var Ge=i.updateQueue;if(Ge===null){var We=new Set;We.add(B),i.updateQueue=We}else Ge.add(B);break e}else{if((i&1)===0){Np(y,oe,i),Vu();break e}B=Error(t(426))}}else if(zt&&F.mode&1){var Xt=Dp(b);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),Ip(Xt,b,F,y,i),Jc(Cs(B,F));break e}}y=B=Cs(B,F),Qt!==4&&(Qt=2),qo===null?qo=[y]:qo.push(y),y=b;do{switch(y.tag){case 3:y.flags|=65536,i&=-i,y.lanes|=i;var Q=Pp(y,B,i);ip(y,Q);break e;case 1:F=B;var j=y.type,ee=y.stateNode;if((y.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(gr===null||!gr.has(ee)))){y.flags|=65536,i&=-i,y.lanes|=i;var Ae=Lp(y,F,i);ip(y,Ae);break e}}y=y.return}while(y!==null)}hm(a)}catch(Ye){i=Ye,Yt===a&&a!==null&&(Yt=a=a.return);continue}break}while(!0)}function cm(){var n=nl.current;return nl.current=Ka,n===null?Ka:n}function Vu(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),ln===null||(Vr&268435455)===0&&(il&268435455)===0||xr(ln,pn)}function cl(n,i){var a=yt;yt|=2;var c=cm();(ln!==n||pn!==i)&&(zi=null,jr(n,i));do try{d0();break}catch(p){lm(n,p)}while(!0);if(tu(),yt=a,nl.current=c,Yt!==null)throw Error(t(261));return ln=null,pn=0,Qt}function d0(){for(;Yt!==null;)um(Yt)}function f0(){for(;Yt!==null&&!Re();)um(Yt)}function um(n){var i=pm(n.alternate,n,Xn);n.memoizedProps=n.pendingProps,i===null?hm(n):Yt=i,Du.current=null}function hm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=s0(a,i,Xn),a!==null){Yt=a;return}}else{if(a=o0(a,i),a!==null){a.flags&=32767,Yt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Qt=6,Yt=null;return}}if(i=i.sibling,i!==null){Yt=i;return}Yt=i=n}while(i!==null);Qt===0&&(Qt=5)}function Wr(n,i,a){var c=bt,p=ei.transition;try{ei.transition=null,bt=1,p0(n,i,a,c)}finally{ei.transition=p,bt=c}return null}function p0(n,i,a,c){do Ds();while(_r!==null);if((yt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var y=a.lanes|a.childLanes;if(Y_(n,y),n===ln&&(Yt=ln=null,pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||sl||(sl=!0,mm(qe,function(){return Ds(),null})),y=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||y){y=ei.transition,ei.transition=null;var b=bt;bt=1;var F=yt;yt|=4,Du.current=null,l0(n,a),tm(a,n),Iv(Vc),ya=!!Hc,Vc=Hc=null,n.current=a,c0(a),Fe(),yt=F,bt=b,ei.transition=y}else n.current=a;if(sl&&(sl=!1,_r=n,ol=p),y=n.pendingLanes,y===0&&(gr=null),Mt(a.stateNode),Un(n,Ce()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(rl)throw rl=!1,n=Fu,Fu=null,n;return(ol&1)!==0&&n.tag!==0&&Ds(),y=n.pendingLanes,(y&1)!==0?n===Ou?Yo++:(Yo=0,Ou=n):Yo=0,dr(),null}function Ds(){if(_r!==null){var n=Qd(ol),i=ei.transition,a=bt;try{if(ei.transition=null,bt=16>n?16:n,_r===null)var c=!1;else{if(n=_r,_r=null,ol=0,(yt&6)!==0)throw Error(t(331));var p=yt;for(yt|=4,Ve=n.current;Ve!==null;){var y=Ve,b=y.child;if((Ve.flags&16)!==0){var F=y.deletions;if(F!==null){for(var B=0;B<F.length;B++){var oe=F[B];for(Ve=oe;Ve!==null;){var Ee=Ve;switch(Ee.tag){case 0:case 11:case 15:Wo(8,Ee,y)}var we=Ee.child;if(we!==null)we.return=Ee,Ve=we;else for(;Ve!==null;){Ee=Ve;var Se=Ee.sibling,ke=Ee.return;if(Kp(Ee),Ee===oe){Ve=null;break}if(Se!==null){Se.return=ke,Ve=Se;break}Ve=ke}}}var Ge=y.alternate;if(Ge!==null){var We=Ge.child;if(We!==null){Ge.child=null;do{var Xt=We.sibling;We.sibling=null,We=Xt}while(We!==null)}}Ve=y}}if((y.subtreeFlags&2064)!==0&&b!==null)b.return=y,Ve=b;else e:for(;Ve!==null;){if(y=Ve,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:Wo(9,y,y.return)}var Q=y.sibling;if(Q!==null){Q.return=y.return,Ve=Q;break e}Ve=y.return}}var j=n.current;for(Ve=j;Ve!==null;){b=Ve;var ee=b.child;if((b.subtreeFlags&2064)!==0&&ee!==null)ee.return=b,Ve=ee;else e:for(b=j;Ve!==null;){if(F=Ve,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:tl(9,F)}}catch(Ye){jt(F,F.return,Ye)}if(F===b){Ve=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,Ve=Ae;break e}Ve=F.return}}if(yt=p,dr(),kt&&typeof kt.onPostCommitFiberRoot=="function")try{kt.onPostCommitFiberRoot(Lt,n)}catch{}c=!0}return c}finally{bt=a,ei.transition=i}}return!1}function dm(n,i,a){i=Cs(a,i),i=Pp(n,i,1),n=pr(n,i,1),i=Tn(),n!==null&&(nr(n,1,i),Un(n,i))}function jt(n,i,a){if(n.tag===3)dm(n,n,a);else for(;i!==null;){if(i.tag===3){dm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(gr===null||!gr.has(c))){n=Cs(a,n),n=Lp(i,n,1),i=pr(i,n,1),n=Tn(),i!==null&&(nr(i,1,n),Un(i,n));break}}i=i.return}}function m0(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Tn(),n.pingedLanes|=n.suspendedLanes&a,ln===n&&(pn&a)===a&&(Qt===4||Qt===3&&(pn&130023424)===pn&&500>Ce()-Uu?jr(n,0):Iu|=a),Un(n,i)}function fm(n,i){i===0&&((n.mode&1)===0?i=1:(i=on,on<<=1,(on&130023424)===0&&(on=4194304)));var a=Tn();n=Fi(n,i),n!==null&&(nr(n,i,a),Un(n,a))}function g0(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),fm(n,a)}function _0(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),fm(n,a)}var pm;pm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Ln.current)Dn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Dn=!1,r0(n,i,a);Dn=(n.flags&131072)!==0}else Dn=!1,zt&&(i.flags&1048576)!==0&&qf(i,ka,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ja(n,i),n=i.pendingProps;var p=Ss(i,vn.current);Rs(i,a),p=du(null,i,c,n,p,a);var y=fu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Nn(c)?(y=!0,Ua(i)):y=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,su(i),p.updater=Za,i.stateNode=p,p._reactInternals=i,xu(i,c,n,a),i=Eu(null,i,c,!0,y,a)):(i.tag=0,zt&&y&&$c(i),wn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Ja(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=x0(c),n=hi(c,n),p){case 0:i=Mu(null,i,c,n,a);break e;case 1:i=Bp(null,i,c,n,a);break e;case 11:i=Up(null,i,c,n,a);break e;case 14:i=Fp(null,i,c,hi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:hi(c,p),Mu(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:hi(c,p),Bp(n,i,c,p,a);case 3:e:{if(Hp(i),n===null)throw Error(t(387));c=i.pendingProps,y=i.memoizedState,p=y.element,np(n,i),ja(i,c,null,a);var b=i.memoizedState;if(c=b.element,y.isDehydrated)if(y={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=y,i.memoizedState=y,i.flags&256){p=Cs(Error(t(423)),i),i=Vp(n,i,c,a,p);break e}else if(c!==p){p=Cs(Error(t(424)),i),i=Vp(n,i,c,a,p);break e}else for(Wn=cr(i.stateNode.containerInfo.firstChild),jn=i,zt=!0,ui=null,a=ep(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ws(),c===p){i=ki(n,i,a);break e}wn(n,i,c,a)}i=i.child}return i;case 5:return sp(i),n===null&&Qc(i),c=i.type,p=i.pendingProps,y=n!==null?n.memoizedProps:null,b=p.children,Gc(c,p)?b=null:y!==null&&Gc(c,y)&&(i.flags|=32),zp(n,i),wn(n,i,b,a),i.child;case 6:return n===null&&Qc(i),null;case 13:return Gp(n,i,a);case 4:return ou(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ts(i,null,c,a):wn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:hi(c,p),Up(n,i,c,p,a);case 7:return wn(n,i,i.pendingProps,a),i.child;case 8:return wn(n,i,i.pendingProps.children,a),i.child;case 12:return wn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,y=i.memoizedProps,b=p.value,Dt(Ha,c._currentValue),c._currentValue=b,y!==null)if(ci(y.value,b)){if(y.children===p.children&&!Ln.current){i=ki(n,i,a);break e}}else for(y=i.child,y!==null&&(y.return=i);y!==null;){var F=y.dependencies;if(F!==null){b=y.child;for(var B=F.firstContext;B!==null;){if(B.context===c){if(y.tag===1){B=Oi(-1,a&-a),B.tag=2;var oe=y.updateQueue;if(oe!==null){oe=oe.shared;var Ee=oe.pending;Ee===null?B.next=B:(B.next=Ee.next,Ee.next=B),oe.pending=B}}y.lanes|=a,B=y.alternate,B!==null&&(B.lanes|=a),iu(y.return,a,i),F.lanes|=a;break}B=B.next}}else if(y.tag===10)b=y.type===i.type?null:y.child;else if(y.tag===18){if(b=y.return,b===null)throw Error(t(341));b.lanes|=a,F=b.alternate,F!==null&&(F.lanes|=a),iu(b,a,i),b=y.sibling}else b=y.child;if(b!==null)b.return=y;else for(b=y;b!==null;){if(b===i){b=null;break}if(y=b.sibling,y!==null){y.return=b.return,b=y;break}b=b.return}y=b}wn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,Rs(i,a),p=Qn(p),c=c(p),i.flags|=1,wn(n,i,c,a),i.child;case 14:return c=i.type,p=hi(c,i.pendingProps),p=hi(c.type,p),Fp(n,i,c,p,a);case 15:return Op(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:hi(c,p),Ja(n,i),i.tag=1,Nn(c)?(n=!0,Ua(i)):n=!1,Rs(i,a),bp(i,c,p),xu(i,c,p,a),Eu(null,i,c,!0,n,a);case 19:return Wp(n,i,a);case 22:return kp(n,i,a)}throw Error(t(156,i.tag))};function mm(n,i){return se(n,i)}function v0(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(n,i,a,c){return new v0(n,i,a,c)}function Gu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function x0(n){if(typeof n=="function")return Gu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===ae)return 14}return 2}function yr(n,i){var a=n.alternate;return a===null?(a=ti(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ul(n,i,a,c,p,y){var b=2;if(c=n,typeof n=="function")Gu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case D:return Xr(a.children,p,y,i);case V:b=8,p|=8;break;case ue:return n=ti(12,a,i,p|2),n.elementType=ue,n.lanes=y,n;case X:return n=ti(13,a,i,p),n.elementType=X,n.lanes=y,n;case ce:return n=ti(19,a,i,p),n.elementType=ce,n.lanes=y,n;case K:return hl(a,p,y,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:b=10;break e;case L:b=9;break e;case te:b=11;break e;case ae:b=14;break e;case q:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ti(b,a,i,p),i.elementType=n,i.type=c,i.lanes=y,i}function Xr(n,i,a,c){return n=ti(7,n,c,i),n.lanes=a,n}function hl(n,i,a,c){return n=ti(22,n,c,i),n.elementType=K,n.lanes=a,n.stateNode={isHidden:!1},n}function ju(n,i,a){return n=ti(6,n,null,i),n.lanes=a,n}function Wu(n,i,a){return i=ti(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function y0(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vo(0),this.expirationTimes=vo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Xu(n,i,a,c,p,y,b,F,B){return n=new y0(n,i,a,F,B),i===1?(i=1,y===!0&&(i|=8)):i=0,y=ti(3,null,null,i),n.current=y,y.stateNode=n,y.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},su(y),n}function S0(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function gm(n){if(!n)return hr;n=n._reactInternals;e:{if(Pi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Nn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Nn(a))return jf(n,a,i)}return i}function _m(n,i,a,c,p,y,b,F,B){return n=Xu(a,c,!0,n,p,y,b,F,B),n.context=gm(null),a=n.current,c=Tn(),p=vr(a),y=Oi(c,p),y.callback=i??null,pr(a,y,p),n.current.lanes=p,nr(n,p,c),Un(n,c),n}function dl(n,i,a,c){var p=i.current,y=Tn(),b=vr(p);return a=gm(a),i.context===null?i.context=a:i.pendingContext=a,i=Oi(y,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=pr(p,i,b),n!==null&&(pi(n,p,b,y),Ga(n,p,b)),b}function fl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function vm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function qu(n,i){vm(n,i),(n=n.alternate)&&vm(n,i)}function M0(){return null}var xm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Yu(n){this._internalRoot=n}pl.prototype.render=Yu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));dl(n,i,null,null)},pl.prototype.unmount=Yu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Gr(function(){dl(null,n,null,null)}),i[Ni]=null}};function pl(n){this._internalRoot=n}pl.prototype.unstable_scheduleHydration=function(n){if(n){var i=tf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<or.length&&i!==0&&i<or[a].priority;a++);or.splice(a,0,n),a===0&&sf(n)}};function $u(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ml(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ym(){}function E0(n,i,a,c,p){if(p){if(typeof c=="function"){var y=c;c=function(){var oe=fl(b);y.call(oe)}}var b=_m(i,c,n,0,null,!1,!1,"",ym);return n._reactRootContainer=b,n[Ni]=b.current,No(n.nodeType===8?n.parentNode:n),Gr(),b}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var F=c;c=function(){var oe=fl(B);F.call(oe)}}var B=Xu(n,0,!1,null,null,!1,!1,"",ym);return n._reactRootContainer=B,n[Ni]=B.current,No(n.nodeType===8?n.parentNode:n),Gr(function(){dl(i,B,a,c)}),B}function gl(n,i,a,c,p){var y=a._reactRootContainer;if(y){var b=y;if(typeof p=="function"){var F=p;p=function(){var B=fl(b);F.call(B)}}dl(i,b,n,p)}else b=E0(a,i,n,p,c);return fl(b)}Jd=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Li(i.pendingLanes);a!==0&&(xc(i,a|1),Un(i,Ce()),(yt&6)===0&&(Ns=Ce()+500,dr()))}break;case 13:Gr(function(){var c=Fi(n,1);if(c!==null){var p=Tn();pi(c,n,1,p)}}),qu(n,1)}},yc=function(n){if(n.tag===13){var i=Fi(n,134217728);if(i!==null){var a=Tn();pi(i,n,134217728,a)}qu(n,134217728)}},ef=function(n){if(n.tag===13){var i=vr(n),a=Fi(n,i);if(a!==null){var c=Tn();pi(a,n,i,c)}qu(n,i)}},tf=function(){return bt},nf=function(n,i){var a=bt;try{return bt=n,i()}finally{bt=a}},de=function(n,i,a){switch(i){case"input":if(Ke(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=Da(c);if(!p)throw Error(t(90));ut(c),Ke(c,p)}}}break;case"textarea":ve(n,a);break;case"select":i=a.value,i!=null&&C(n,!!a.multiple,i,!1)}},dn=Bu,vt=Gr;var w0={usingClientEntryPoint:!1,Events:[Uo,xs,Da,_t,Ht,Bu]},$o={findFiberByHostInstance:Ur,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},T0={bundleType:$o.bundleType,version:$o.version,rendererPackageName:$o.rendererPackageName,rendererConfig:$o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Y(n),n===null?null:n.stateNode},findFiberByHostInstance:$o.findFiberByHostInstance||M0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{Lt=_l.inject(T0),kt=_l}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=w0,Fn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$u(i))throw Error(t(200));return S0(n,i,null,a)},Fn.createRoot=function(n,i){if(!$u(n))throw Error(t(299));var a=!1,c="",p=xm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Xu(n,1,!1,null,null,a,!1,c,p),n[Ni]=i.current,No(n.nodeType===8?n.parentNode:n),new Yu(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Y(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return Gr(n)},Fn.hydrate=function(n,i,a){if(!ml(i))throw Error(t(200));return gl(null,n,i,!0,a)},Fn.hydrateRoot=function(n,i,a){if(!$u(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,y="",b=xm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(y=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=_m(i,null,n,1,a??null,p,!1,y,b),n[Ni]=i.current,No(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new pl(i)},Fn.render=function(n,i,a){if(!ml(i))throw Error(t(200));return gl(null,n,i,!1,a)},Fn.unmountComponentAtNode=function(n){if(!ml(n))throw Error(t(40));return n._reactRootContainer?(Gr(function(){gl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ni]=null})}),!0):!1},Fn.unstable_batchedUpdates=Bu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!ml(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return gl(n,i,a,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var bm;function O0(){if(bm)return Qu.exports;bm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Qu.exports=F0(),Qu.exports}var Cm;function k0(){if(Cm)return vl;Cm=1;var s=O0();return vl.createRoot=s.createRoot,vl.hydrateRoot=s.hydrateRoot,vl}var z0=k0();const B0="KINESIS".split(""),H0=5e3,th=()=>{var s;return(s=window.matchMedia)==null?void 0:s.call(window,"(prefers-reduced-motion: reduce)").matches};function V0({onExit:s,onDone:e}){const t=Te.useRef(null),[r,o]=Te.useState(!1),l=Te.useRef(!1),u=()=>{l.current||(l.current=!0,o(!0),s(),setTimeout(e,th()?50:1100))};return Te.useEffect(()=>{const h=setTimeout(u,th()?900:H0),f=d=>{d.type==="keydown"&&d.key==="Tab"||u()};return window.addEventListener("keydown",f),window.addEventListener("pointerdown",f),()=>{clearTimeout(h),window.removeEventListener("keydown",f),window.removeEventListener("pointerdown",f)}},[]),Te.useEffect(()=>{if(th())return;const h=t.current,f=h.getContext("2d");let d=0,m=0,g=0;const x=Math.min(window.devicePixelRatio||1,2),S=()=>{d=h.clientWidth,m=h.clientHeight,h.width=d*x,h.height=m*x,f.setTransform(x,0,0,x,0,0)};S(),window.addEventListener("resize",S);const M=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),z:.3+Math.random()*.7,vx:(Math.random()-.5)*6e-5,vy:(Math.random()-.5)*6e-5,tw:Math.random()*Math.PI*2})),_=performance.now(),v=T=>{const R=(T-_)/1e3;f.clearRect(0,0,d,m);const P=Math.min(Math.max((R-.6)/1.8,0),1);for(const O of M){O.x+=O.vx*16,O.y+=O.vy*16,O.x<0&&(O.x=1),O.x>1&&(O.x=0),O.y<0&&(O.y=1),O.y>1&&(O.y=0);const D=O.y+(.5-O.y)*P*.55*O.z,V=(.15+.5*Math.abs(Math.sin(R*.9+O.tw)))*O.z;f.beginPath(),f.fillStyle=`rgba(205, 191, 255, ${V*.7})`,f.arc(O.x*d,D*m,.6+O.z*1.1,0,Math.PI*2),f.fill()}g=requestAnimationFrame(v)};return g=requestAnimationFrame(v),()=>{cancelAnimationFrame(g),window.removeEventListener("resize",S)}},[]),w.jsxs("div",{className:`intro ${r?"intro--exit":""}`,role:"img","aria-label":"Kinesis",children:[w.jsx("canvas",{ref:t,className:"intro__dust"}),w.jsx("div",{className:"intro__vignette"}),w.jsxs("div",{className:"intro__stage",children:[w.jsx("div",{className:"intro__beam"}),w.jsxs("div",{className:"intro__word-wrap",children:[w.jsx("h1",{className:"intro__word","aria-hidden":"true",children:B0.map((h,f)=>w.jsx("span",{className:"intro__letter",style:{"--i":f},children:h},f))}),w.jsx("div",{className:"intro__flare"})]}),w.jsx("p",{className:"intro__tagline",children:"Spatial computing, in your hands"})]}),w.jsx("div",{className:"intro__progress",children:w.jsx("i",{})}),w.jsx("div",{className:"intro__skip",children:"press any key to skip"})]})}function Zo({children:s,delay:e=0,as:t="div",className:r="",...o}){const l=Te.useRef(null),[u,h]=Te.useState(!1);return Te.useEffect(()=>{const f=l.current;if(!f)return;if(!("IntersectionObserver"in window)){h(!0);return}const d=new IntersectionObserver(([m])=>{m.isIntersecting&&(h(!0),d.disconnect())},{threshold:.15,rootMargin:"0px 0px -6% 0px"});return d.observe(f),()=>d.disconnect()},[]),w.jsx(t,{ref:l,className:`reveal ${u?"reveal--in":""} ${r}`,style:{transitionDelay:`${e}ms`},...o,children:s})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ld="169",to={ROTATE:0,DOLLY:1,PAN:2},Zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},G0=0,Pm=1,j0=2,Jg=1,W0=2,Xi=3,Nr=0,Cn=1,Ai=2,Pr=0,no=1,Lm=2,Nm=3,Dm=4,X0=5,es=100,q0=101,Y0=102,$0=103,K0=104,Z0=200,Q0=201,J0=202,ex=203,Hh=204,Vh=205,tx=206,nx=207,ix=208,rx=209,sx=210,ox=211,ax=212,lx=213,cx=214,Gh=0,jh=1,Wh=2,oo=3,Xh=4,qh=5,Yh=6,$h=7,Nd=0,ux=1,hx=2,Lr=0,dx=1,fx=2,px=3,Dd=4,mx=5,gx=6,_x=7,e_=300,ao=301,lo=302,Kh=303,Zh=304,fc=306,Qh=1e3,ns=1001,Jh=1002,oi=1003,vx=1004,xl=1005,vi=1006,nh=1007,is=1008,Zi=1009,t_=1010,n_=1011,aa=1012,Id=1013,ss=1014,Yi=1015,ua=1016,Ud=1017,Fd=1018,co=1020,i_=35902,r_=1021,s_=1022,xi=1023,o_=1024,a_=1025,io=1026,uo=1027,l_=1028,Od=1029,c_=1030,kd=1031,zd=1033,Zl=33776,Ql=33777,Jl=33778,ec=33779,ed=35840,td=35841,nd=35842,id=35843,rd=36196,sd=37492,od=37496,ad=37808,ld=37809,cd=37810,ud=37811,hd=37812,dd=37813,fd=37814,pd=37815,md=37816,gd=37817,_d=37818,vd=37819,xd=37820,yd=37821,tc=36492,Sd=36494,Md=36495,u_=36283,Ed=36284,wd=36285,Td=36286,xx=3200,yx=3201,Bd=0,Sx=1,Cr="",ri="srgb",Dr="srgb-linear",Hd="display-p3",pc="display-p3-linear",sc="linear",Ft="srgb",oc="rec709",ac="p3",Is=7680,Im=519,Mx=512,Ex=513,wx=514,h_=515,Tx=516,Ax=517,Rx=518,bx=519,Um=35044,Fm="300 es",$i=2e3,lc=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Om=1234567;const ro=Math.PI/180,la=180/Math.PI;function fo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]).toLowerCase()}function gn(s,e,t){return Math.max(e,Math.min(t,s))}function Vd(s,e){return(s%e+e)%e}function Cx(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function Px(s,e,t){return s!==e?(t-s)/(e-s):0}function oa(s,e,t){return(1-t)*s+t*e}function Lx(s,e,t,r){return oa(s,e,1-Math.exp(-t*r))}function Nx(s,e=1){return e-Math.abs(Vd(s,e*2)-e)}function Dx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ix(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ux(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fx(s,e){return s+Math.random()*(e-s)}function Ox(s){return s*(.5-Math.random())}function kx(s){s!==void 0&&(Om=s);let e=Om+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zx(s){return s*ro}function Bx(s){return s*la}function Hx(s){return(s&s-1)===0&&s!==0}function Vx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Gx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jx(s,e,t,r,o){const l=Math.cos,u=Math.sin,h=l(t/2),f=u(t/2),d=l((e+r)/2),m=u((e+r)/2),g=l((e-r)/2),x=u((e-r)/2),S=l((r-e)/2),E=u((r-e)/2);switch(o){case"XYX":s.set(h*m,f*g,f*x,h*d);break;case"YZY":s.set(f*x,h*m,f*g,h*d);break;case"ZXZ":s.set(f*g,f*x,h*m,h*d);break;case"XZX":s.set(h*m,f*E,f*S,h*d);break;case"YXY":s.set(f*S,h*m,f*E,h*d);break;case"ZYZ":s.set(f*E,f*S,h*m,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Ks(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const kn={DEG2RAD:ro,RAD2DEG:la,generateUUID:fo,clamp:gn,euclideanModulo:Vd,mapLinear:Cx,inverseLerp:Px,lerp:oa,damp:Lx,pingpong:Nx,smoothstep:Dx,smootherstep:Ix,randInt:Ux,randFloat:Fx,randFloatSpread:Ox,seededRandom:kx,degToRad:zx,radToDeg:Bx,isPowerOfTwo:Hx,ceilPowerOfTwo:Vx,floorPowerOfTwo:Gx,setQuaternionFromProperEuler:jx,normalize:Rn,denormalize:Ks};class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,r,o,l,u,h,f,d){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,d)}set(e,t,r,o,l,u,h,f,d){const m=this.elements;return m[0]=e,m[1]=o,m[2]=h,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[3],f=r[6],d=r[1],m=r[4],g=r[7],x=r[2],S=r[5],E=r[8],M=o[0],_=o[3],v=o[6],T=o[1],R=o[4],P=o[7],O=o[2],I=o[5],D=o[8];return l[0]=u*M+h*T+f*O,l[3]=u*_+h*R+f*I,l[6]=u*v+h*P+f*D,l[1]=d*M+m*T+g*O,l[4]=d*_+m*R+g*I,l[7]=d*v+m*P+g*D,l[2]=x*M+S*T+E*O,l[5]=x*_+S*R+E*I,l[8]=x*v+S*P+E*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],d=e[7],m=e[8];return t*u*m-t*h*d-r*l*m+r*h*f+o*l*d-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],d=e[7],m=e[8],g=m*u-h*d,x=h*f-m*l,S=d*l-u*f,E=t*g+r*x+o*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=g*M,e[1]=(o*d-m*r)*M,e[2]=(h*r-o*u)*M,e[3]=x*M,e[4]=(m*t-o*f)*M,e[5]=(o*l-h*t)*M,e[6]=S*M,e[7]=(r*f-d*t)*M,e[8]=(u*t-r*l)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,h){const f=Math.cos(l),d=Math.sin(l);return this.set(r*f,r*d,-r*(f*u+d*h)+u+e,-o*d,o*f,-o*(-d*u+f*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ih=new pt;function d_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wx(){const s=cc("canvas");return s.style.display="block",s}const km={};function nc(s){s in km||(km[s]=!0,console.warn(s))}function Xx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function qx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Yx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const zm=new pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bm=new pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qo={[Dr]:{transfer:sc,primaries:oc,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[ri]:{transfer:Ft,primaries:oc,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[pc]:{transfer:sc,primaries:ac,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Bm),fromReference:s=>s.applyMatrix3(zm)},[Hd]:{transfer:Ft,primaries:ac,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Bm),fromReference:s=>s.applyMatrix3(zm).convertLinearToSRGB()}},$x=new Set([Dr,pc]),Rt={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!$x.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const r=Qo[e].toReference,o=Qo[t].fromReference;return o(r(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Qo[s].primaries},getTransfer:function(s){return s===Cr?sc:Qo[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(Qo[e].luminanceCoefficients)}};function so(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rh(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Us;class Kx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=cc("canvas")),Us.width=e.width,Us.height=e.height;const r=Us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=so(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(so(t[r]/255)*255):t[r]=so(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zx=0;class f_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?l.push(sh(o[u].image)):l.push(sh(o[u]))}else l=sh(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function sh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qx=0;class Bn extends as{constructor(e=Bn.DEFAULT_IMAGE,t=Bn.DEFAULT_MAPPING,r=ns,o=ns,l=vi,u=is,h=xi,f=Zi,d=Bn.DEFAULT_ANISOTROPY,m=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=fo(),this.name="",this.source=new f_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=f,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==e_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qh:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qh:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=e_;Bn.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,t=0,r=0,o=1){Wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,d=f[0],m=f[4],g=f[8],x=f[1],S=f[5],E=f[9],M=f[2],_=f[6],v=f[10];if(Math.abs(m-x)<.01&&Math.abs(g-M)<.01&&Math.abs(E-_)<.01){if(Math.abs(m+x)<.1&&Math.abs(g+M)<.1&&Math.abs(E+_)<.1&&Math.abs(d+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(d+1)/2,P=(S+1)/2,O=(v+1)/2,I=(m+x)/4,D=(g+M)/4,V=(E+_)/4;return R>P&&R>O?R<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(R),o=I/r,l=D/r):P>O?P<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(P),r=I/o,l=V/o):O<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(O),r=D/l,o=V/l),this.set(r,o,l,t),this}let T=Math.sqrt((_-E)*(_-E)+(g-M)*(g-M)+(x-m)*(x-m));return Math.abs(T)<.001&&(T=1),this.x=(_-E)/T,this.y=(g-M)/T,this.z=(x-m)/T,this.w=Math.acos((d+S+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jx extends as{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Bn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let h=0;h<u;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new f_(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class os extends Jx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class p_ extends Bn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=oi,this.minFilter=oi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ey extends Bn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=oi,this.minFilter=oi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,h){let f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];const x=l[u+0],S=l[u+1],E=l[u+2],M=l[u+3];if(h===0){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h===1){e[t+0]=x,e[t+1]=S,e[t+2]=E,e[t+3]=M;return}if(g!==M||f!==x||d!==S||m!==E){let _=1-h;const v=f*x+d*S+m*E+g*M,T=v>=0?1:-1,R=1-v*v;if(R>Number.EPSILON){const O=Math.sqrt(R),I=Math.atan2(O,v*T);_=Math.sin(_*I)/O,h=Math.sin(h*I)/O}const P=h*T;if(f=f*_+x*P,d=d*_+S*P,m=m*_+E*P,g=g*_+M*P,_===1-h){const O=1/Math.sqrt(f*f+d*d+m*m+g*g);f*=O,d*=O,m*=O,g*=O}}e[t]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const h=r[o],f=r[o+1],d=r[o+2],m=r[o+3],g=l[u],x=l[u+1],S=l[u+2],E=l[u+3];return e[t]=h*E+m*g+f*S-d*x,e[t+1]=f*E+m*x+d*g-h*S,e[t+2]=d*E+m*S+h*x-f*g,e[t+3]=m*E-h*g-f*x-d*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,h=Math.cos,f=Math.sin,d=h(r/2),m=h(o/2),g=h(l/2),x=f(r/2),S=f(o/2),E=f(l/2);switch(u){case"XYZ":this._x=x*m*g+d*S*E,this._y=d*S*g-x*m*E,this._z=d*m*E+x*S*g,this._w=d*m*g-x*S*E;break;case"YXZ":this._x=x*m*g+d*S*E,this._y=d*S*g-x*m*E,this._z=d*m*E-x*S*g,this._w=d*m*g+x*S*E;break;case"ZXY":this._x=x*m*g-d*S*E,this._y=d*S*g+x*m*E,this._z=d*m*E+x*S*g,this._w=d*m*g-x*S*E;break;case"ZYX":this._x=x*m*g-d*S*E,this._y=d*S*g+x*m*E,this._z=d*m*E-x*S*g,this._w=d*m*g+x*S*E;break;case"YZX":this._x=x*m*g+d*S*E,this._y=d*S*g+x*m*E,this._z=d*m*E-x*S*g,this._w=d*m*g-x*S*E;break;case"XZY":this._x=x*m*g-d*S*E,this._y=d*S*g-x*m*E,this._z=d*m*E+x*S*g,this._w=d*m*g+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],h=t[5],f=t[9],d=t[2],m=t[6],g=t[10],x=r+h+g;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(m-f)*S,this._y=(l-d)*S,this._z=(u-o)*S}else if(r>h&&r>g){const S=2*Math.sqrt(1+r-h-g);this._w=(m-f)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+d)/S}else if(h>g){const S=2*Math.sqrt(1+h-r-g);this._w=(l-d)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(f+m)/S}else{const S=2*Math.sqrt(1+g-r-h);this._w=(u-o)/S,this._x=(l+d)/S,this._y=(f+m)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,h=t._x,f=t._y,d=t._z,m=t._w;return this._x=r*m+u*h+o*d-l*f,this._y=o*m+u*f+l*h-r*d,this._z=l*m+u*d+r*f-o*h,this._w=u*m-r*h-o*f-l*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let h=u*e._w+r*e._x+o*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const f=1-h*h;if(f<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const d=Math.sqrt(f),m=Math.atan2(d,h),g=Math.sin((1-t)*m)/d,x=Math.sin(t*m)/d;return this._w=u*g+this._w*x,this._x=r*g+this._x*x,this._y=o*g+this._y*x,this._z=l*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,r=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,h=e.z,f=e.w,d=2*(u*o-h*r),m=2*(h*t-l*o),g=2*(l*r-u*t);return this.x=t+f*d+u*g-h*m,this.y=r+f*m+h*d-l*g,this.z=o+f*g+l*m-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*u-r*f,this.z=r*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oh=new H,Hm=new Ri;class mn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,mi):mi.fromBufferAttribute(l,u),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),yl.copy(r.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jo),Sl.subVectors(this.max,Jo),Fs.subVectors(e.a,Jo),Os.subVectors(e.b,Jo),ks.subVectors(e.c,Jo),Mr.subVectors(Os,Fs),Er.subVectors(ks,Os),qr.subVectors(Fs,ks);let t=[0,-Mr.z,Mr.y,0,-Er.z,Er.y,0,-qr.z,qr.y,Mr.z,0,-Mr.x,Er.z,0,-Er.x,qr.z,0,-qr.x,-Mr.y,Mr.x,0,-Er.y,Er.x,0,-qr.y,qr.x,0];return!ah(t,Fs,Os,ks,Sl)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,Fs,Os,ks,Sl))?!1:(Ml.crossVectors(Mr,Er),t=[Ml.x,Ml.y,Ml.z],ah(t,Fs,Os,ks,Sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Bi=[new H,new H,new H,new H,new H,new H,new H,new H],mi=new H,yl=new mn,Fs=new H,Os=new H,ks=new H,Mr=new H,Er=new H,qr=new H,Jo=new H,Sl=new H,Ml=new H,Yr=new H;function ah(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Yr.fromArray(s,l);const h=o.x*Math.abs(Yr.x)+o.y*Math.abs(Yr.y)+o.z*Math.abs(Yr.z),f=e.dot(Yr),d=t.dot(Yr),m=r.dot(Yr);if(Math.max(-Math.max(f,d,m),Math.min(f,d,m))>h)return!1}return!0}const ty=new mn,ea=new H,lh=new H;class ha{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):ty.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);const t=ea.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ea,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(lh)),this.expandByPoint(ea.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hi=new H,ch=new H,El=new H,wr=new H,uh=new H,wl=new H,hh=new H;class da{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){ch.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(ch);const l=e.distanceTo(t)*.5,u=-this.direction.dot(El),h=wr.dot(this.direction),f=-wr.dot(El),d=wr.lengthSq(),m=Math.abs(1-u*u);let g,x,S,E;if(m>0)if(g=u*f-h,x=u*h-f,E=l*m,g>=0)if(x>=-E)if(x<=E){const M=1/m;g*=M,x*=M,S=g*(g+u*x+2*h)+x*(u*g+x+2*f)+d}else x=l,g=Math.max(0,-(u*x+h)),S=-g*g+x*(x+2*f)+d;else x=-l,g=Math.max(0,-(u*x+h)),S=-g*g+x*(x+2*f)+d;else x<=-E?(g=Math.max(0,-(-u*l+h)),x=g>0?-l:Math.min(Math.max(-l,-f),l),S=-g*g+x*(x+2*f)+d):x<=E?(g=0,x=Math.min(Math.max(-l,-f),l),S=x*(x+2*f)+d):(g=Math.max(0,-(u*l+h)),x=g>0?l:Math.min(Math.max(-l,-f),l),S=-g*g+x*(x+2*f)+d);else x=u>0?-l:l,g=Math.max(0,-(u*x+h)),S=-g*g+x*(x+2*f)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(ch).addScaledVector(El,x),S}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);const r=Hi.dot(this.direction),o=Hi.dot(Hi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),h=r-u,f=r+u;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,h,f;const d=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,x=this.origin;return d>=0?(r=(e.min.x-x.x)*d,o=(e.max.x-x.x)*d):(r=(e.max.x-x.x)*d,o=(e.min.x-x.x)*d),m>=0?(l=(e.min.y-x.y)*m,u=(e.max.y-x.y)*m):(l=(e.max.y-x.y)*m,u=(e.min.y-x.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(h=(e.min.z-x.z)*g,f=(e.max.z-x.z)*g):(h=(e.max.z-x.z)*g,f=(e.min.z-x.z)*g),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,r,o,l){uh.subVectors(t,e),wl.subVectors(r,e),hh.crossVectors(uh,wl);let u=this.direction.dot(hh),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;wr.subVectors(this.origin,e);const f=h*this.direction.dot(wl.crossVectors(wr,wl));if(f<0)return null;const d=h*this.direction.dot(uh.cross(wr));if(d<0||f+d>u)return null;const m=-h*wr.dot(hh);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,t,r,o,l,u,h,f,d,m,g,x,S,E,M,_){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,d,m,g,x,S,E,M,_)}set(e,t,r,o,l,u,h,f,d,m,g,x,S,E,M,_){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=l,v[5]=u,v[9]=h,v[13]=f,v[2]=d,v[6]=m,v[10]=g,v[14]=x,v[3]=S,v[7]=E,v[11]=M,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/zs.setFromMatrixColumn(e,0).length(),l=1/zs.setFromMatrixColumn(e,1).length(),u=1/zs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),h=Math.sin(r),f=Math.cos(o),d=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const x=u*m,S=u*g,E=h*m,M=h*g;t[0]=f*m,t[4]=-f*g,t[8]=d,t[1]=S+E*d,t[5]=x-M*d,t[9]=-h*f,t[2]=M-x*d,t[6]=E+S*d,t[10]=u*f}else if(e.order==="YXZ"){const x=f*m,S=f*g,E=d*m,M=d*g;t[0]=x+M*h,t[4]=E*h-S,t[8]=u*d,t[1]=u*g,t[5]=u*m,t[9]=-h,t[2]=S*h-E,t[6]=M+x*h,t[10]=u*f}else if(e.order==="ZXY"){const x=f*m,S=f*g,E=d*m,M=d*g;t[0]=x-M*h,t[4]=-u*g,t[8]=E+S*h,t[1]=S+E*h,t[5]=u*m,t[9]=M-x*h,t[2]=-u*d,t[6]=h,t[10]=u*f}else if(e.order==="ZYX"){const x=u*m,S=u*g,E=h*m,M=h*g;t[0]=f*m,t[4]=E*d-S,t[8]=x*d+M,t[1]=f*g,t[5]=M*d+x,t[9]=S*d-E,t[2]=-d,t[6]=h*f,t[10]=u*f}else if(e.order==="YZX"){const x=u*f,S=u*d,E=h*f,M=h*d;t[0]=f*m,t[4]=M-x*g,t[8]=E*g+S,t[1]=g,t[5]=u*m,t[9]=-h*m,t[2]=-d*m,t[6]=S*g+E,t[10]=x-M*g}else if(e.order==="XZY"){const x=u*f,S=u*d,E=h*f,M=h*d;t[0]=f*m,t[4]=-g,t[8]=d*m,t[1]=x*g+M,t[5]=u*m,t[9]=S*g-E,t[2]=E*g-S,t[6]=h*m,t[10]=M*g+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ny,e,iy)}lookAt(e,t,r){const o=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Tr.crossVectors(r,qn),Tr.lengthSq()===0&&(Math.abs(r.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Tr.crossVectors(r,qn)),Tr.normalize(),Tl.crossVectors(qn,Tr),o[0]=Tr.x,o[4]=Tl.x,o[8]=qn.x,o[1]=Tr.y,o[5]=Tl.y,o[9]=qn.y,o[2]=Tr.z,o[6]=Tl.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[4],f=r[8],d=r[12],m=r[1],g=r[5],x=r[9],S=r[13],E=r[2],M=r[6],_=r[10],v=r[14],T=r[3],R=r[7],P=r[11],O=r[15],I=o[0],D=o[4],V=o[8],ue=o[12],A=o[1],L=o[5],te=o[9],X=o[13],ce=o[2],ae=o[6],q=o[10],K=o[14],z=o[3],he=o[7],re=o[11],k=o[15];return l[0]=u*I+h*A+f*ce+d*z,l[4]=u*D+h*L+f*ae+d*he,l[8]=u*V+h*te+f*q+d*re,l[12]=u*ue+h*X+f*K+d*k,l[1]=m*I+g*A+x*ce+S*z,l[5]=m*D+g*L+x*ae+S*he,l[9]=m*V+g*te+x*q+S*re,l[13]=m*ue+g*X+x*K+S*k,l[2]=E*I+M*A+_*ce+v*z,l[6]=E*D+M*L+_*ae+v*he,l[10]=E*V+M*te+_*q+v*re,l[14]=E*ue+M*X+_*K+v*k,l[3]=T*I+R*A+P*ce+O*z,l[7]=T*D+R*L+P*ae+O*he,l[11]=T*V+R*te+P*q+O*re,l[15]=T*ue+R*X+P*K+O*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],h=e[5],f=e[9],d=e[13],m=e[2],g=e[6],x=e[10],S=e[14],E=e[3],M=e[7],_=e[11],v=e[15];return E*(+l*f*g-o*d*g-l*h*x+r*d*x+o*h*S-r*f*S)+M*(+t*f*S-t*d*x+l*u*x-o*u*S+o*d*m-l*f*m)+_*(+t*d*g-t*h*S-l*u*g+r*u*S+l*h*m-r*d*m)+v*(-o*h*m-t*f*g+t*h*x+o*u*g-r*u*x+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],d=e[7],m=e[8],g=e[9],x=e[10],S=e[11],E=e[12],M=e[13],_=e[14],v=e[15],T=g*_*d-M*x*d+M*f*S-h*_*S-g*f*v+h*x*v,R=E*x*d-m*_*d-E*f*S+u*_*S+m*f*v-u*x*v,P=m*M*d-E*g*d+E*h*S-u*M*S-m*h*v+u*g*v,O=E*g*f-m*M*f-E*h*x+u*M*x+m*h*_-u*g*_,I=t*T+r*R+o*P+l*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/I;return e[0]=T*D,e[1]=(M*x*l-g*_*l-M*o*S+r*_*S+g*o*v-r*x*v)*D,e[2]=(h*_*l-M*f*l+M*o*d-r*_*d-h*o*v+r*f*v)*D,e[3]=(g*f*l-h*x*l-g*o*d+r*x*d+h*o*S-r*f*S)*D,e[4]=R*D,e[5]=(m*_*l-E*x*l+E*o*S-t*_*S-m*o*v+t*x*v)*D,e[6]=(E*f*l-u*_*l-E*o*d+t*_*d+u*o*v-t*f*v)*D,e[7]=(u*x*l-m*f*l+m*o*d-t*x*d-u*o*S+t*f*S)*D,e[8]=P*D,e[9]=(E*g*l-m*M*l-E*r*S+t*M*S+m*r*v-t*g*v)*D,e[10]=(u*M*l-E*h*l+E*r*d-t*M*d-u*r*v+t*h*v)*D,e[11]=(m*h*l-u*g*l-m*r*d+t*g*d+u*r*S-t*h*S)*D,e[12]=O*D,e[13]=(m*M*o-E*g*o+E*r*x-t*M*x-m*r*_+t*g*_)*D,e[14]=(E*h*o-u*M*o-E*r*f+t*M*f+u*r*_-t*h*_)*D,e[15]=(u*g*o-m*h*o+m*r*f-t*g*f-u*r*x+t*h*x)*D,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,h=e.y,f=e.z,d=l*u,m=l*h;return this.set(d*u+r,d*h-o*f,d*f+o*h,0,d*h+o*f,m*h+r,m*f-o*u,0,d*f-o*h,m*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,h=t._z,f=t._w,d=l+l,m=u+u,g=h+h,x=l*d,S=l*m,E=l*g,M=u*m,_=u*g,v=h*g,T=f*d,R=f*m,P=f*g,O=r.x,I=r.y,D=r.z;return o[0]=(1-(M+v))*O,o[1]=(S+P)*O,o[2]=(E-R)*O,o[3]=0,o[4]=(S-P)*I,o[5]=(1-(x+v))*I,o[6]=(_+T)*I,o[7]=0,o[8]=(E+R)*D,o[9]=(_-T)*D,o[10]=(1-(x+M))*D,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=zs.set(o[0],o[1],o[2]).length();const u=zs.set(o[4],o[5],o[6]).length(),h=zs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],gi.copy(this);const d=1/l,m=1/u,g=1/h;return gi.elements[0]*=d,gi.elements[1]*=d,gi.elements[2]*=d,gi.elements[4]*=m,gi.elements[5]*=m,gi.elements[6]*=m,gi.elements[8]*=g,gi.elements[9]*=g,gi.elements[10]*=g,t.setFromRotationMatrix(gi),r.x=l,r.y=u,r.z=h,this}makePerspective(e,t,r,o,l,u,h=$i){const f=this.elements,d=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),x=(r+o)/(r-o);let S,E;if(h===$i)S=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(h===lc)S=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=d,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=S,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,h=$i){const f=this.elements,d=1/(t-e),m=1/(r-o),g=1/(u-l),x=(t+e)*d,S=(r+o)*m;let E,M;if(h===$i)E=(u+l)*g,M=-2*g;else if(h===lc)E=l*g,M=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*d,f[4]=0,f[8]=0,f[12]=-x,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-S,f[2]=0,f[6]=0,f[10]=M,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const zs=new H,gi=new Ot,ny=new H(0,0,0),iy=new H(1,1,1),Tr=new H,Tl=new H,qn=new H,Vm=new Ot,Gm=new Ri;class ai{constructor(e=0,t=0,r=0,o=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],h=o[8],f=o[1],d=o[5],m=o[9],g=o[2],x=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(gn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-gn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(gn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-m,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ry=0;const jm=new H,Bs=new Ri,Vi=new Ot,Al=new H,ta=new H,sy=new H,oy=new Ri,Wm=new H(1,0,0),Xm=new H(0,1,0),qm=new H(0,0,1),Ym={type:"added"},ay={type:"removed"},Hs={type:"childadded",child:null},dh={type:"childremoved",child:null};class tn extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new H,t=new ai,r=new Ri,o=new H(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ot},normalMatrix:{value:new pt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Wm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,t){return jm.copy(e).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Al.copy(e):Al.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ta,Al,this.up):Vi.lookAt(Al,ta,this.up),this.quaternion.setFromRotationMatrix(Vi),o&&(Vi.extractRotation(o.matrixWorld),Bs.setFromRotationMatrix(Vi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ay),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let d=0,m=f.length;d<m;d++){const g=f[d];l(e.shapes,g)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,d=this.material.length;f<d;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=u(e.geometries),f=u(e.materials),d=u(e.textures),m=u(e.images),g=u(e.shapes),x=u(e.skeletons),S=u(e.animations),E=u(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),d.length>0&&(r.textures=d),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(h){const f=[];for(const d in h){const m=h[d];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}tn.DEFAULT_UP=new H(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new H,Gi=new H,fh=new H,ji=new H,Vs=new H,Gs=new H,$m=new H,ph=new H,mh=new H,gh=new H,_h=new Wt,vh=new Wt,xh=new Wt;class si{constructor(e=new H,t=new H,r=new H){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),_i.subVectors(e,t),o.cross(_i);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){_i.subVectors(o,t),Gi.subVectors(r,t),fh.subVectors(e,t);const u=_i.dot(_i),h=_i.dot(Gi),f=_i.dot(fh),d=Gi.dot(Gi),m=Gi.dot(fh),g=u*d-h*h;if(g===0)return l.set(0,0,0),null;const x=1/g,S=(d*f-h*m)*x,E=(u*m-h*f)*x;return l.set(1-S-E,E,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,r,o,l,u,h,f){return this.getBarycoord(e,t,r,o,ji)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,ji.x),f.addScaledVector(u,ji.y),f.addScaledVector(h,ji.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return _h.setScalar(0),vh.setScalar(0),xh.setScalar(0),_h.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,r),xh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(_h,l.x),u.addScaledVector(vh,l.y),u.addScaledVector(xh,l.z),u}static isFrontFacing(e,t,r,o){return _i.subVectors(r,t),Gi.subVectors(e,t),_i.cross(Gi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),_i.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return si.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,h;Vs.subVectors(o,r),Gs.subVectors(l,r),ph.subVectors(e,r);const f=Vs.dot(ph),d=Gs.dot(ph);if(f<=0&&d<=0)return t.copy(r);mh.subVectors(e,o);const m=Vs.dot(mh),g=Gs.dot(mh);if(m>=0&&g<=m)return t.copy(o);const x=f*g-m*d;if(x<=0&&f>=0&&m<=0)return u=f/(f-m),t.copy(r).addScaledVector(Vs,u);gh.subVectors(e,l);const S=Vs.dot(gh),E=Gs.dot(gh);if(E>=0&&S<=E)return t.copy(l);const M=S*d-f*E;if(M<=0&&d>=0&&E<=0)return h=d/(d-E),t.copy(r).addScaledVector(Gs,h);const _=m*E-S*g;if(_<=0&&g-m>=0&&S-E>=0)return $m.subVectors(l,o),h=(g-m)/(g-m+(S-E)),t.copy(o).addScaledVector($m,h);const v=1/(_+M+x);return u=M*v,h=x*v,t.copy(r).addScaledVector(Vs,u).addScaledVector(Gs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const m_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function yh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Qe{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Rt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Rt.workingColorSpace){if(e=Vd(e,1),t=gn(t,0,1),r=gn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=yh(u,l,e+1/3),this.g=yh(u,l,e),this.b=yh(u,l,e-1/3)}return Rt.toWorkingColorSpace(this,o),this}setStyle(e,t=ri){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const r=m_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}copyLinearToSRGB(e){return this.r=rh(e.r),this.g=rh(e.g),this.b=rh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return Rt.fromWorkingColorSpace(En.copy(this),e),Math.round(gn(En.r*255,0,255))*65536+Math.round(gn(En.g*255,0,255))*256+Math.round(gn(En.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(En.copy(this),t);const r=En.r,o=En.g,l=En.b,u=Math.max(r,o,l),h=Math.min(r,o,l);let f,d;const m=(h+u)/2;if(h===u)f=0,d=0;else{const g=u-h;switch(d=m<=.5?g/(u+h):g/(2-u-h),u){case r:f=(o-l)/g+(o<l?6:0);break;case o:f=(l-r)/g+2;break;case l:f=(r-o)/g+4;break}f/=6}return e.h=f,e.s=d,e.l=m,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=ri){Rt.fromWorkingColorSpace(En.copy(this),e);const t=En.r,r=En.g,o=En.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Rl);const r=oa(Ar.h,Rl.h,t),o=oa(Ar.s,Rl.s,t),l=oa(Ar.l,Rl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Qe;Qe.NAMES=m_;let ly=0;class bi extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=no,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Vh,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(r.blending=this.blending),this.side!==Nr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Hh&&(r.blendSrc=this.blendSrc),this.blendDst!==Vh&&(r.blendDst=this.blendDst),this.blendEquation!==es&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Im&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ca extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new H,bl=new at;class Pn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Um,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ks(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Rn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),r=Rn(r,this.array),o=Rn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),r=Rn(r,this.array),o=Rn(o,this.array),l=Rn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Um&&(e.usage=this.usage),e}}class g_ extends Pn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class __ extends Pn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class St extends Pn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let cy=0;const ni=new Ot,Sh=new tn,js=new H,Yn=new mn,na=new mn,un=new H;class qt extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d_(e)?__:g_)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new pt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,r){return ni.makeTranslation(e,t,r),this.applyMatrix4(ni),this}scale(e,t,r){return ni.makeScale(e,t,r),this.applyMatrix4(ni),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=[];for(let r=0,o=e.length;r<o;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new St(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ha);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const r=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];na.setFromBufferAttribute(h),this.morphTargetsRelative?(un.addVectors(Yn.min,na.min),Yn.expandByPoint(un),un.addVectors(Yn.max,na.max),Yn.expandByPoint(un)):(Yn.expandByPoint(na.min),Yn.expandByPoint(na.max))}Yn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)un.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(un));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],f=this.morphTargetsRelative;for(let d=0,m=h.count;d<m;d++)un.fromBufferAttribute(h,d),f&&(js.fromBufferAttribute(e,d),un.add(js)),o=Math.max(o,r.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),h=[],f=[];for(let V=0;V<r.count;V++)h[V]=new H,f[V]=new H;const d=new H,m=new H,g=new H,x=new at,S=new at,E=new at,M=new H,_=new H;function v(V,ue,A){d.fromBufferAttribute(r,V),m.fromBufferAttribute(r,ue),g.fromBufferAttribute(r,A),x.fromBufferAttribute(l,V),S.fromBufferAttribute(l,ue),E.fromBufferAttribute(l,A),m.sub(d),g.sub(d),S.sub(x),E.sub(x);const L=1/(S.x*E.y-E.x*S.y);isFinite(L)&&(M.copy(m).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(L),_.copy(g).multiplyScalar(S.x).addScaledVector(m,-E.x).multiplyScalar(L),h[V].add(M),h[ue].add(M),h[A].add(M),f[V].add(_),f[ue].add(_),f[A].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let V=0,ue=T.length;V<ue;++V){const A=T[V],L=A.start,te=A.count;for(let X=L,ce=L+te;X<ce;X+=3)v(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const R=new H,P=new H,O=new H,I=new H;function D(V){O.fromBufferAttribute(o,V),I.copy(O);const ue=h[V];R.copy(ue),R.sub(O.multiplyScalar(O.dot(ue))).normalize(),P.crossVectors(I,ue);const L=P.dot(f[V])<0?-1:1;u.setXYZW(V,R.x,R.y,R.z,L)}for(let V=0,ue=T.length;V<ue;++V){const A=T[V],L=A.start,te=A.count;for(let X=L,ce=L+te;X<ce;X+=3)D(e.getX(X+0)),D(e.getX(X+1)),D(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const o=new H,l=new H,u=new H,h=new H,f=new H,d=new H,m=new H,g=new H;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),M=e.getX(x+1),_=e.getX(x+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,M),u.fromBufferAttribute(t,_),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,_),h.add(m),f.add(m),d.add(m),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(_,d.x,d.y,d.z)}else for(let x=0,S=t.count;x<S;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(x+0,m.x,m.y,m.z),r.setXYZ(x+1,m.x,m.y,m.z),r.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(h,f){const d=h.array,m=h.itemSize,g=h.normalized,x=new d.constructor(f.length*m);let S=0,E=0;for(let M=0,_=f.length;M<_;M++){h.isInterleavedBufferAttribute?S=f[M]*h.data.stride+h.offset:S=f[M]*m;for(let v=0;v<m;v++)x[E++]=d[S++]}return new Pn(x,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],d=e(f,r);t.setAttribute(h,d)}const l=this.morphAttributes;for(const h in l){const f=[],d=l[h];for(let m=0,g=d.length;m<g;m++){const x=d[m],S=e(x,r);f.push(S)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,f=u.length;h<f;h++){const d=u[h];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const d in f)f[d]!==void 0&&(e[d]=f[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const d=r[f];e.data.attributes[f]=d.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const d=this.morphAttributes[f],m=[];for(let g=0,x=d.length;g<x;g++){const S=d[g];m.push(S.toJSON(e.data))}m.length>0&&(o[f]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const d in o){const m=o[d];this.setAttribute(d,m.clone(t))}const l=e.morphAttributes;for(const d in l){const m=[],g=l[d];for(let x=0,S=g.length;x<S;x++)m.push(g[x].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,m=u.length;d<m;d++){const g=u[d];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Km=new Ot,$r=new da,Cl=new ha,Zm=new H,Pl=new H,Ll=new H,Nl=new H,Mh=new H,Dl=new H,Qm=new H,Il=new H;class en extends tn{constructor(e=new qt,t=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(l&&h){Dl.set(0,0,0);for(let f=0,d=l.length;f<d;f++){const m=h[f],g=l[f];m!==0&&(Mh.fromBufferAttribute(g,e),u?Dl.addScaledVector(Mh,m):Dl.addScaledVector(Mh.sub(t),m))}t.add(Dl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cl.copy(r.boundingSphere),Cl.applyMatrix4(l),$r.copy(e.ray).recast(e.near),!(Cl.containsPoint($r.origin)===!1&&($r.intersectSphere(Cl,Zm)===null||$r.origin.distanceToSquared(Zm)>(e.far-e.near)**2))&&(Km.copy(l).invert(),$r.copy(e.ray).applyMatrix4(Km),!(r.boundingBox!==null&&$r.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,h=l.index,f=l.attributes.position,d=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,x=l.groups,S=l.drawRange;if(h!==null)if(Array.isArray(u))for(let E=0,M=x.length;E<M;E++){const _=x[E],v=u[_.materialIndex],T=Math.max(_.start,S.start),R=Math.min(h.count,Math.min(_.start+_.count,S.start+S.count));for(let P=T,O=R;P<O;P+=3){const I=h.getX(P),D=h.getX(P+1),V=h.getX(P+2);o=Ul(this,v,e,r,d,m,g,I,D,V),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const E=Math.max(0,S.start),M=Math.min(h.count,S.start+S.count);for(let _=E,v=M;_<v;_+=3){const T=h.getX(_),R=h.getX(_+1),P=h.getX(_+2);o=Ul(this,u,e,r,d,m,g,T,R,P),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let E=0,M=x.length;E<M;E++){const _=x[E],v=u[_.materialIndex],T=Math.max(_.start,S.start),R=Math.min(f.count,Math.min(_.start+_.count,S.start+S.count));for(let P=T,O=R;P<O;P+=3){const I=P,D=P+1,V=P+2;o=Ul(this,v,e,r,d,m,g,I,D,V),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const E=Math.max(0,S.start),M=Math.min(f.count,S.start+S.count);for(let _=E,v=M;_<v;_+=3){const T=_,R=_+1,P=_+2;o=Ul(this,u,e,r,d,m,g,T,R,P),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function uy(s,e,t,r,o,l,u,h){let f;if(e.side===Cn?f=r.intersectTriangle(u,l,o,!0,h):f=r.intersectTriangle(o,l,u,e.side===Nr,h),f===null)return null;Il.copy(h),Il.applyMatrix4(s.matrixWorld);const d=t.ray.origin.distanceTo(Il);return d<t.near||d>t.far?null:{distance:d,point:Il.clone(),object:s}}function Ul(s,e,t,r,o,l,u,h,f,d){s.getVertexPosition(h,Pl),s.getVertexPosition(f,Ll),s.getVertexPosition(d,Nl);const m=uy(s,e,t,r,Pl,Ll,Nl,Qm);if(m){const g=new H;si.getBarycoord(Qm,Pl,Ll,Nl,g),o&&(m.uv=si.getInterpolatedAttribute(o,h,f,d,g,new at)),l&&(m.uv1=si.getInterpolatedAttribute(l,h,f,d,g,new at)),u&&(m.normal=si.getInterpolatedAttribute(u,h,f,d,g,new H),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const x={a:h,b:f,c:d,normal:new H,materialIndex:0};si.getNormal(Pl,Ll,Nl,x.normal),m.face=x,m.barycoord=g}return m}class po extends qt{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const h=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],d=[],m=[],g=[];let x=0,S=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(g,2));function E(M,_,v,T,R,P,O,I,D,V,ue){const A=P/D,L=O/V,te=P/2,X=O/2,ce=I/2,ae=D+1,q=V+1;let K=0,z=0;const he=new H;for(let re=0;re<q;re++){const k=re*L-X;for(let le=0;le<ae;le++){const Le=le*A-te;he[M]=Le*T,he[_]=k*R,he[v]=ce,d.push(he.x,he.y,he.z),he[M]=0,he[_]=0,he[v]=I>0?1:-1,m.push(he.x,he.y,he.z),g.push(le/D),g.push(1-re/V),K+=1}}for(let re=0;re<V;re++)for(let k=0;k<D;k++){const le=x+k+ae*re,Le=x+k+ae*(re+1),Z=x+(k+1)+ae*(re+1),fe=x+(k+1)+ae*re;f.push(le,Le,fe),f.push(Le,Z,fe),z+=6}h.addGroup(S,z,ue),S+=z,x+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function bn(s){const e={};for(let t=0;t<s.length;t++){const r=ho(s[t]);for(const o in r)e[o]=r[o]}return e}function hy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function v_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const dy={clone:ho,merge:bn};var fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fy,this.fragmentShader=py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=hy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class x_ extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new H,Jm=new at,eg=new at;class zn extends x_{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Jm,eg),t.subVectors(eg,Jm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ro*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,d=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/d,o*=u.width/f,r*=u.height/d}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ws=-90,Xs=1;class my extends tn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new zn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const l=new zn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const u=new zn(Ws,Xs,e,t);u.layers=this.layers,this.add(u);const h=new zn(Ws,Xs,e,t);h.layers=this.layers,this.add(h);const f=new zn(Ws,Xs,e,t);f.layers=this.layers,this.add(f);const d=new zn(Ws,Xs,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,h,f]=t;for(const d of t)this.remove(d);if(e===$i)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===lc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,f,d,m]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,h),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,d),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,x,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class y_ extends Bn{constructor(e,t,r,o,l,u,h,f,d,m){e=e!==void 0?e:[],t=t!==void 0?t:ao,super(e,t,r,o,l,u,h,f,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gy extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new y_(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new po(5,5,5),l=new Qi({name:"CubemapFromEquirect",uniforms:ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Cn,blending:Pr});l.uniforms.tEquirect.value=t;const u=new en(o,l),h=t.minFilter;return t.minFilter===is&&(t.minFilter=vi),new my(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Eh=new H,_y=new H,vy=new pt;class qi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Eh.subVectors(r,t).cross(_y.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Eh),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||vy.getNormalMatrix(e),o=this.coplanarPoint(Eh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kr=new ha,Fl=new H;class jd{constructor(e=new qi,t=new qi,r=new qi,o=new qi,l=new qi,u=new qi){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=$i){const r=this.planes,o=e.elements,l=o[0],u=o[1],h=o[2],f=o[3],d=o[4],m=o[5],g=o[6],x=o[7],S=o[8],E=o[9],M=o[10],_=o[11],v=o[12],T=o[13],R=o[14],P=o[15];if(r[0].setComponents(f-l,x-d,_-S,P-v).normalize(),r[1].setComponents(f+l,x+d,_+S,P+v).normalize(),r[2].setComponents(f+u,x+m,_+E,P+T).normalize(),r[3].setComponents(f-u,x-m,_-E,P-T).normalize(),r[4].setComponents(f-h,x-g,_-M,P-R).normalize(),t===$i)r[5].setComponents(f+h,x+g,_+M,P+R).normalize();else if(t===lc)r[5].setComponents(h,g,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){return Kr.center.set(0,0,0),Kr.radius=.7071067811865476,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Fl.x=o.normal.x>0?e.max.x:e.min.x,Fl.y=o.normal.y>0?e.max.y:e.min.y,Fl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function S_(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function xy(s){const e=new WeakMap;function t(h,f){const d=h.array,m=h.usage,g=d.byteLength,x=s.createBuffer();s.bindBuffer(f,x),s.bufferData(f,d,m),h.onUploadCallback();let S;if(d instanceof Float32Array)S=s.FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)S=s.SHORT;else if(d instanceof Uint32Array)S=s.UNSIGNED_INT;else if(d instanceof Int32Array)S=s.INT;else if(d instanceof Int8Array)S=s.BYTE;else if(d instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:S,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,f,d){const m=f.array,g=f.updateRanges;if(s.bindBuffer(d,h),g.length===0)s.bufferSubData(d,0,m);else{g.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<g.length;S++){const E=g[x],M=g[S];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++x,g[x]=M)}g.length=x+1;for(let S=0,E=g.length;S<E;S++){const M=g[S];s.bufferSubData(d,M.start*m.BYTES_PER_ELEMENT,m,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=e.get(h);f&&(s.deleteBuffer(f.buffer),e.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=e.get(h);if(d===void 0)e.set(h,t(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,f),d.version=h.version}}return{get:o,remove:l,update:u}}class fa extends qt{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,h=Math.floor(r),f=Math.floor(o),d=h+1,m=f+1,g=e/h,x=t/f,S=[],E=[],M=[],_=[];for(let v=0;v<m;v++){const T=v*x-u;for(let R=0;R<d;R++){const P=R*g-l;E.push(P,-T,0),M.push(0,0,1),_.push(R/h),_.push(1-v/f)}}for(let v=0;v<f;v++)for(let T=0;T<h;T++){const R=T+d*v,P=T+d*(v+1),O=T+1+d*(v+1),I=T+1+d*v;S.push(R,P,I),S.push(P,O,I)}this.setIndex(S),this.setAttribute("position",new St(E,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.width,e.height,e.widthSegments,e.heightSegments)}}var yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sy=`#ifdef USE_ALPHAHASH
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
#endif`,My=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ay=`#ifdef USE_AOMAP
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
#endif`,Ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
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
#endif`,Cy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ny=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dy=`#ifdef USE_IRIDESCENCE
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
#endif`,Iy=`#ifdef USE_BUMPMAP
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
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gy=`#define PI 3.141592653589793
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
} // validated`,jy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wy=`vec3 transformedNormal = objectNormal;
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
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zy=`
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
}`,Qy=`#ifdef USE_ENVMAP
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
#endif`,Jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eS=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aS=`#ifdef USE_GRADIENTMAP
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
}`,lS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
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
#endif`,dS=`#ifdef USE_ENVMAP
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
#endif`,fS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_S=`PhysicalMaterial material;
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
#endif`,vS=`struct PhysicalMaterial {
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
}`,xS=`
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
#endif`,yS=`#if defined( RE_IndirectDiffuse )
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CS=`#if defined( USE_POINTS_UV )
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
#endif`,PS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,DS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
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
#endif`,FS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VS=`#ifdef USE_NORMALMAP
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
#endif`,GS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$S=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,sM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,aM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,IM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
}`,OM=`#define MATCAP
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
}`,kM=`#define MATCAP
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
}`,zM=`#define NORMAL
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
}`,BM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,GM=`#define STANDARD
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
}`,jM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,XM=`#define TOON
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
}`,qM=`uniform float size;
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
}`,YM=`uniform vec3 diffuse;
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
}`,$M=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,ZM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:yy,alphahash_pars_fragment:Sy,alphamap_fragment:My,alphamap_pars_fragment:Ey,alphatest_fragment:wy,alphatest_pars_fragment:Ty,aomap_fragment:Ay,aomap_pars_fragment:Ry,batching_pars_vertex:by,batching_vertex:Cy,begin_vertex:Py,beginnormal_vertex:Ly,bsdfs:Ny,iridescence_fragment:Dy,bumpmap_pars_fragment:Iy,clipping_planes_fragment:Uy,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:Oy,clipping_planes_vertex:ky,color_fragment:zy,color_pars_fragment:By,color_pars_vertex:Hy,color_vertex:Vy,common:Gy,cube_uv_reflection_fragment:jy,defaultnormal_vertex:Wy,displacementmap_pars_vertex:Xy,displacementmap_vertex:qy,emissivemap_fragment:Yy,emissivemap_pars_fragment:$y,colorspace_fragment:Ky,colorspace_pars_fragment:Zy,envmap_fragment:Qy,envmap_common_pars_fragment:Jy,envmap_pars_fragment:eS,envmap_pars_vertex:tS,envmap_physical_pars_fragment:dS,envmap_vertex:nS,fog_vertex:iS,fog_pars_vertex:rS,fog_fragment:sS,fog_pars_fragment:oS,gradientmap_pars_fragment:aS,lightmap_pars_fragment:lS,lights_lambert_fragment:cS,lights_lambert_pars_fragment:uS,lights_pars_begin:hS,lights_toon_fragment:fS,lights_toon_pars_fragment:pS,lights_phong_fragment:mS,lights_phong_pars_fragment:gS,lights_physical_fragment:_S,lights_physical_pars_fragment:vS,lights_fragment_begin:xS,lights_fragment_maps:yS,lights_fragment_end:SS,logdepthbuf_fragment:MS,logdepthbuf_pars_fragment:ES,logdepthbuf_pars_vertex:wS,logdepthbuf_vertex:TS,map_fragment:AS,map_pars_fragment:RS,map_particle_fragment:bS,map_particle_pars_fragment:CS,metalnessmap_fragment:PS,metalnessmap_pars_fragment:LS,morphinstance_vertex:NS,morphcolor_vertex:DS,morphnormal_vertex:IS,morphtarget_pars_vertex:US,morphtarget_vertex:FS,normal_fragment_begin:OS,normal_fragment_maps:kS,normal_pars_fragment:zS,normal_pars_vertex:BS,normal_vertex:HS,normalmap_pars_fragment:VS,clearcoat_normal_fragment_begin:GS,clearcoat_normal_fragment_maps:jS,clearcoat_pars_fragment:WS,iridescence_pars_fragment:XS,opaque_fragment:qS,packing:YS,premultiplied_alpha_fragment:$S,project_vertex:KS,dithering_fragment:ZS,dithering_pars_fragment:QS,roughnessmap_fragment:JS,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:tM,shadowmap_pars_vertex:nM,shadowmap_vertex:iM,shadowmask_pars_fragment:rM,skinbase_vertex:sM,skinning_pars_vertex:oM,skinning_vertex:aM,skinnormal_vertex:lM,specularmap_fragment:cM,specularmap_pars_fragment:uM,tonemapping_fragment:hM,tonemapping_pars_fragment:dM,transmission_fragment:fM,transmission_pars_fragment:pM,uv_pars_fragment:mM,uv_pars_vertex:gM,uv_vertex:_M,worldpos_vertex:vM,background_vert:xM,background_frag:yM,backgroundCube_vert:SM,backgroundCube_frag:MM,cube_vert:EM,cube_frag:wM,depth_vert:TM,depth_frag:AM,distanceRGBA_vert:RM,distanceRGBA_frag:bM,equirect_vert:CM,equirect_frag:PM,linedashed_vert:LM,linedashed_frag:NM,meshbasic_vert:DM,meshbasic_frag:IM,meshlambert_vert:UM,meshlambert_frag:FM,meshmatcap_vert:OM,meshmatcap_frag:kM,meshnormal_vert:zM,meshnormal_frag:BM,meshphong_vert:HM,meshphong_frag:VM,meshphysical_vert:GM,meshphysical_frag:jM,meshtoon_vert:WM,meshtoon_frag:XM,points_vert:qM,points_frag:YM,shadow_vert:$M,shadow_frag:KM,sprite_vert:ZM,sprite_frag:QM},De={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:bn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:bn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:bn([De.points,De.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:bn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:bn([De.common,De.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:bn([De.sprite,De.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:bn([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:bn([De.lights,De.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Ol={r:0,b:0,g:0},Zr=new ai,JM=new Ot;function eE(s,e,t,r,o,l,u){const h=new Qe(0);let f=l===!0?0:1,d,m,g=null,x=0,S=null;function E(T){let R=T.isScene===!0?T.background:null;return R&&R.isTexture&&(R=(T.backgroundBlurriness>0?t:e).get(R)),R}function M(T){let R=!1;const P=E(T);P===null?v(h,f):P&&P.isColor&&(v(P,1),R=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||R)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,R){const P=E(R);P&&(P.isCubeTexture||P.mapping===fc)?(m===void 0&&(m=new en(new po(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:ho(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),Zr.copy(R.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),m.material.uniforms.envMap.value=P,m.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(Zr)),m.material.toneMapped=Rt.getTransfer(P.colorSpace)!==Ft,(g!==P||x!==P.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,g=P,x=P.version,S=s.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):P&&P.isTexture&&(d===void 0&&(d=new en(new fa(2,2),new Qi({name:"BackgroundMaterial",uniforms:ho(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=P,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=Rt.getTransfer(P.colorSpace)!==Ft,P.matrixAutoUpdate===!0&&P.updateMatrix(),d.material.uniforms.uvTransform.value.copy(P.matrix),(g!==P||x!==P.version||S!==s.toneMapping)&&(d.material.needsUpdate=!0,g=P,x=P.version,S=s.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null))}function v(T,R){T.getRGB(Ol,v_(s)),r.buffers.color.setClear(Ol.r,Ol.g,Ol.b,R,u)}return{getClearColor:function(){return h},setClearColor:function(T,R=1){h.set(T),f=R,v(h,f)},getClearAlpha:function(){return f},setClearAlpha:function(T){f=T,v(h,f)},render:M,addToRenderList:_}}function tE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function h(A,L,te,X,ce){let ae=!1;const q=g(X,te,L);l!==q&&(l=q,d(l.object)),ae=S(A,X,te,ce),ae&&E(A,X,te,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(ae||u)&&(u=!1,P(A,L,te,X),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function f(){return s.createVertexArray()}function d(A){return s.bindVertexArray(A)}function m(A){return s.deleteVertexArray(A)}function g(A,L,te){const X=te.wireframe===!0;let ce=r[A.id];ce===void 0&&(ce={},r[A.id]=ce);let ae=ce[L.id];ae===void 0&&(ae={},ce[L.id]=ae);let q=ae[X];return q===void 0&&(q=x(f()),ae[X]=q),q}function x(A){const L=[],te=[],X=[];for(let ce=0;ce<t;ce++)L[ce]=0,te[ce]=0,X[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:te,attributeDivisors:X,object:A,attributes:{},index:null}}function S(A,L,te,X){const ce=l.attributes,ae=L.attributes;let q=0;const K=te.getAttributes();for(const z in K)if(K[z].location>=0){const re=ce[z];let k=ae[z];if(k===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),re===void 0||re.attribute!==k||k&&re.data!==k.data)return!0;q++}return l.attributesNum!==q||l.index!==X}function E(A,L,te,X){const ce={},ae=L.attributes;let q=0;const K=te.getAttributes();for(const z in K)if(K[z].location>=0){let re=ae[z];re===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(re=A.instanceColor));const k={};k.attribute=re,re&&re.data&&(k.data=re.data),ce[z]=k,q++}l.attributes=ce,l.attributesNum=q,l.index=X}function M(){const A=l.newAttributes;for(let L=0,te=A.length;L<te;L++)A[L]=0}function _(A){v(A,0)}function v(A,L){const te=l.newAttributes,X=l.enabledAttributes,ce=l.attributeDivisors;te[A]=1,X[A]===0&&(s.enableVertexAttribArray(A),X[A]=1),ce[A]!==L&&(s.vertexAttribDivisor(A,L),ce[A]=L)}function T(){const A=l.newAttributes,L=l.enabledAttributes;for(let te=0,X=L.length;te<X;te++)L[te]!==A[te]&&(s.disableVertexAttribArray(te),L[te]=0)}function R(A,L,te,X,ce,ae,q){q===!0?s.vertexAttribIPointer(A,L,te,ce,ae):s.vertexAttribPointer(A,L,te,X,ce,ae)}function P(A,L,te,X){M();const ce=X.attributes,ae=te.getAttributes(),q=L.defaultAttributeValues;for(const K in ae){const z=ae[K];if(z.location>=0){let he=ce[K];if(he===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(he=A.instanceColor)),he!==void 0){const re=he.normalized,k=he.itemSize,le=e.get(he);if(le===void 0)continue;const Le=le.buffer,Z=le.type,fe=le.bytesPerElement,ye=Z===s.INT||Z===s.UNSIGNED_INT||he.gpuType===Id;if(he.isInterleavedBufferAttribute){const Me=he.data,be=Me.stride,Pe=he.offset;if(Me.isInstancedInterleavedBuffer){for(let $e=0;$e<z.locationSize;$e++)v(z.location+$e,Me.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let $e=0;$e<z.locationSize;$e++)_(z.location+$e);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let $e=0;$e<z.locationSize;$e++)R(z.location+$e,k/z.locationSize,Z,re,be*fe,(Pe+k/z.locationSize*$e)*fe,ye)}else{if(he.isInstancedBufferAttribute){for(let Me=0;Me<z.locationSize;Me++)v(z.location+Me,he.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<z.locationSize;Me++)_(z.location+Me);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let Me=0;Me<z.locationSize;Me++)R(z.location+Me,k/z.locationSize,Z,re,k*fe,k/z.locationSize*Me*fe,ye)}}else if(q!==void 0){const re=q[K];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(z.location,re);break;case 3:s.vertexAttrib3fv(z.location,re);break;case 4:s.vertexAttrib4fv(z.location,re);break;default:s.vertexAttrib1fv(z.location,re)}}}}T()}function O(){V();for(const A in r){const L=r[A];for(const te in L){const X=L[te];for(const ce in X)m(X[ce].object),delete X[ce];delete L[te]}delete r[A]}}function I(A){if(r[A.id]===void 0)return;const L=r[A.id];for(const te in L){const X=L[te];for(const ce in X)m(X[ce].object),delete X[ce];delete L[te]}delete r[A.id]}function D(A){for(const L in r){const te=r[L];if(te[A.id]===void 0)continue;const X=te[A.id];for(const ce in X)m(X[ce].object),delete X[ce];delete te[A.id]}}function V(){ue(),u=!0,l!==o&&(l=o,d(l.object))}function ue(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:V,resetDefaultState:ue,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:M,enableAttribute:_,disableUnusedAttributes:T}}function nE(s,e,t){let r;function o(d){r=d}function l(d,m){s.drawArrays(r,d,m),t.update(m,r,1)}function u(d,m,g){g!==0&&(s.drawArraysInstanced(r,d,m,g),t.update(m,r,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,m,0,g);let S=0;for(let E=0;E<g;E++)S+=m[E];t.update(S,r,1)}function f(d,m,g,x){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<d.length;E++)u(d[E],m[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(r,d,0,m,0,x,0,g);let E=0;for(let M=0;M<g;M++)E+=m[M];for(let M=0;M<x.length;M++)t.update(E,r,x[M])}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function iE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(D){return!(D!==xi&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(D){const V=D===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Zi&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Yi&&!V)}function f(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const m=f(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const g=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(x===!0){const D=e.get("EXT_clip_control");D.clipControlEXT(D.LOWER_LEFT_EXT,D.ZERO_TO_ONE_EXT)}const S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=E>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:P,vertexTextures:O,maxSamples:I}}function rE(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new qi,h=new pt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const S=g.length!==0||x||r!==0||o;return o=x,r=g.length,S},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,x){t=m(g,x,0)},this.setState=function(g,x,S){const E=g.clippingPlanes,M=g.clipIntersection,_=g.clipShadows,v=s.get(g);if(!o||E===null||E.length===0||l&&!_)l?m(null):d();else{const T=l?0:r,R=T*4;let P=v.clippingState||null;f.value=P,P=m(E,x,R,S);for(let O=0;O!==R;++O)P[O]=t[O];v.clippingState=P,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,x,S,E){const M=g!==null?g.length:0;let _=null;if(M!==0){if(_=f.value,E!==!0||_===null){const v=S+M*4,T=x.matrixWorldInverse;h.getNormalMatrix(T),(_===null||_.length<v)&&(_=new Float32Array(v));for(let R=0,P=S;R!==M;++R,P+=4)u.copy(g[R]).applyMatrix4(T,h),u.normal.toArray(_,P),_[P+3]=u.constant}f.value=_,f.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}function sE(s){let e=new WeakMap;function t(u,h){return h===Kh?u.mapping=ao:h===Zh&&(u.mapping=lo),u}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===Kh||h===Zh)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const d=new gy(f.height);return d.fromEquirectangularTexture(s,u),e.set(u,d),u.addEventListener("dispose",o),t(d.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class M_ extends x_{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=d*this.view.offsetX,u=l+d*this.view.width,h-=m*this.view.offsetY,f=h-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qs=4,tg=[.125,.215,.35,.446,.526,.582],ts=20,wh=new M_,ng=new Qe;let Th=null,Ah=0,Rh=0,bh=!1;const Jr=(1+Math.sqrt(5))/2,qs=1/Jr,ig=[new H(-Jr,qs,0),new H(Jr,qs,0),new H(-qs,0,Jr),new H(qs,0,Jr),new H(0,Jr,-qs),new H(0,Jr,qs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Ad{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Th=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,Ah,Rh),this._renderer.xr.enabled=bh,e.scissorTest=!1,kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ao||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:ua,format:xi,colorSpace:Dr,depthBuffer:!1},o=rg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rg(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oE(l)),this._blurMaterial=aE(l,e,t)}return o}_compileMaterial(e){const t=new en(this._lodPlanes[0],e);this._renderer.compile(t,wh)}_sceneToCubeUV(e,t,r,o){const h=new zn(90,1,t,r),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,x=m.toneMapping;m.getClearColor(ng),m.toneMapping=Lr,m.autoClear=!1;const S=new ca({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),E=new en(new po,S);let M=!1;const _=e.background;_?_.isColor&&(S.color.copy(_),e.background=null,M=!0):(S.color.copy(ng),M=!0);for(let v=0;v<6;v++){const T=v%3;T===0?(h.up.set(0,f[v],0),h.lookAt(d[v],0,0)):T===1?(h.up.set(0,0,f[v]),h.lookAt(0,d[v],0)):(h.up.set(0,f[v],0),h.lookAt(0,0,d[v]));const R=this._cubeSize;kl(o,T*R,v>2?R:0,R,R),m.setRenderTarget(o),M&&m.render(E,h),m.render(e,h)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=x,m.autoClear=g,e.background=_}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ao||e.mapping===lo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=og()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new en(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const f=this._cubeSize;kl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,wh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=ig[(o-l-1)%ig.length];this._blur(e,l-1,l,u,h)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,h){const f=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new en(this._lodPlanes[o],d),x=d.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ts-1),M=l/E,_=isFinite(l)?1+Math.floor(m*M):ts;_>ts&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ts}`);const v=[];let T=0;for(let D=0;D<ts;++D){const V=D/M,ue=Math.exp(-V*V/2);v.push(ue),D===0?T+=ue:D<_&&(T+=2*ue)}for(let D=0;D<v.length;D++)v[D]=v[D]/T;x.envMap.value=e.texture,x.samples.value=_,x.weights.value=v,x.latitudinal.value=u==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:R}=this;x.dTheta.value=E,x.mipInt.value=R-r;const P=this._sizeLods[o],O=3*P*(o>R-Qs?o-R+Qs:0),I=4*(this._cubeSize-P);kl(t,O,I,3*P,2*P),f.setRenderTarget(t),f.render(g,wh)}}function oE(s){const e=[],t=[],r=[];let o=s;const l=s-Qs+1+tg.length;for(let u=0;u<l;u++){const h=Math.pow(2,o);t.push(h);let f=1/h;u>s-Qs?f=tg[u-s+Qs-1]:u===0&&(f=0),r.push(f);const d=1/(h-2),m=-d,g=1+d,x=[m,m,g,m,g,g,m,m,g,g,m,g],S=6,E=6,M=3,_=2,v=1,T=new Float32Array(M*E*S),R=new Float32Array(_*E*S),P=new Float32Array(v*E*S);for(let I=0;I<S;I++){const D=I%3*2/3-1,V=I>2?0:-1,ue=[D,V,0,D+2/3,V,0,D+2/3,V+1,0,D,V,0,D+2/3,V+1,0,D,V+1,0];T.set(ue,M*E*I),R.set(x,_*E*I);const A=[I,I,I,I,I,I];P.set(A,v*E*I)}const O=new qt;O.setAttribute("position",new Pn(T,M)),O.setAttribute("uv",new Pn(R,_)),O.setAttribute("faceIndex",new Pn(P,v)),e.push(O),o>Qs&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function rg(s,e,t){const r=new os(s,e,t);return r.texture.mapping=fc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function kl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function aE(s,e,t){const r=new Float32Array(ts),o=new H(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function sg(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function og(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function Wd(){return`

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
	`}function lE(s){let e=new WeakMap,t=null;function r(h){if(h&&h.isTexture){const f=h.mapping,d=f===Kh||f===Zh,m=f===ao||f===lo;if(d||m){let g=e.get(h);const x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return t===null&&(t=new Ad(s)),g=d?t.fromEquirectangular(h,g):t.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const S=h.image;return d&&S&&S.height>0||m&&S&&o(S)?(t===null&&(t=new Ad(s)),g=d?t.fromEquirectangular(h):t.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",l),g.texture):null}}}return h}function o(h){let f=0;const d=6;for(let m=0;m<d;m++)h[m]!==void 0&&f++;return f===d}function l(h){const f=h.target;f.removeEventListener("dispose",l);const d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function cE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&nc("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function uE(s,e,t,r){const o={},l=new WeakMap;function u(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);for(const E in x.morphAttributes){const M=x.morphAttributes[E];for(let _=0,v=M.length;_<v;_++)e.remove(M[_])}x.removeEventListener("dispose",u),delete o[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(g,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,t.memory.geometries++),x}function f(g){const x=g.attributes;for(const E in x)e.update(x[E],s.ARRAY_BUFFER);const S=g.morphAttributes;for(const E in S){const M=S[E];for(let _=0,v=M.length;_<v;_++)e.update(M[_],s.ARRAY_BUFFER)}}function d(g){const x=[],S=g.index,E=g.attributes.position;let M=0;if(S!==null){const T=S.array;M=S.version;for(let R=0,P=T.length;R<P;R+=3){const O=T[R+0],I=T[R+1],D=T[R+2];x.push(O,I,I,D,D,O)}}else if(E!==void 0){const T=E.array;M=E.version;for(let R=0,P=T.length/3-1;R<P;R+=3){const O=R+0,I=R+1,D=R+2;x.push(O,I,I,D,D,O)}}else return;const _=new(d_(x)?__:g_)(x,1);_.version=M;const v=l.get(g);v&&e.remove(v),l.set(g,_)}function m(g){const x=l.get(g);if(x){const S=g.index;S!==null&&x.version<S.version&&d(g)}else d(g);return l.get(g)}return{get:h,update:f,getWireframeAttribute:m}}function hE(s,e,t){let r;function o(x){r=x}let l,u;function h(x){l=x.type,u=x.bytesPerElement}function f(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function d(x,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,x*u,E),t.update(S,r,E))}function m(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,E);let _=0;for(let v=0;v<E;v++)_+=S[v];t.update(_,r,1)}function g(x,S,E,M){if(E===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<x.length;v++)d(x[v]/u,S[v],M[v]);else{_.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,M,0,E);let v=0;for(let T=0;T<E;T++)v+=S[T];for(let T=0;T<M.length;T++)t.update(v,r,M[T])}}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function dE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function fE(s,e,t){const r=new WeakMap,o=new Wt;function l(u,h,f){const d=u.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let x=r.get(h);if(x===void 0||x.count!==g){let A=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",A)};var S=A;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let P=0;E===!0&&(P=1),M===!0&&(P=2),_===!0&&(P=3);let O=h.attributes.position.count*P,I=1;O>e.maxTextureSize&&(I=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const D=new Float32Array(O*I*4*g),V=new p_(D,O,I,g);V.type=Yi,V.needsUpdate=!0;const ue=P*4;for(let L=0;L<g;L++){const te=v[L],X=T[L],ce=R[L],ae=O*I*4*L;for(let q=0;q<te.count;q++){const K=q*ue;E===!0&&(o.fromBufferAttribute(te,q),D[ae+K+0]=o.x,D[ae+K+1]=o.y,D[ae+K+2]=o.z,D[ae+K+3]=0),M===!0&&(o.fromBufferAttribute(X,q),D[ae+K+4]=o.x,D[ae+K+5]=o.y,D[ae+K+6]=o.z,D[ae+K+7]=0),_===!0&&(o.fromBufferAttribute(ce,q),D[ae+K+8]=o.x,D[ae+K+9]=o.y,D[ae+K+10]=o.z,D[ae+K+11]=ce.itemSize===4?o.w:1)}}x={count:g,texture:V,size:new at(O,I)},r.set(h,x),h.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let _=0;_<d.length;_++)E+=d[_];const M=h.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",M),f.getUniforms().setValue(s,"morphTargetInfluences",d)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function pE(s,e,t,r){let o=new WeakMap;function l(f){const d=r.render.frame,m=f.geometry,g=e.get(f,m);if(o.get(g)!==d&&(e.update(g),o.set(g,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==d&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){const x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return g}function u(){o=new WeakMap}function h(f){const d=f.target;d.removeEventListener("dispose",h),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:l,dispose:u}}class E_ extends Bn{constructor(e,t,r,o,l,u,h,f,d,m=io){if(m!==io&&m!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===io&&(r=ss),r===void 0&&m===uo&&(r=co),super(null,o,l,u,h,f,m,r,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:oi,this.minFilter=f!==void 0?f:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const w_=new Bn,ag=new E_(1,1),T_=new p_,A_=new ey,R_=new y_,lg=[],cg=[],ug=new Float32Array(16),hg=new Float32Array(9),dg=new Float32Array(4);function mo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=lg[o];if(l===void 0&&(l=new Float32Array(o),lg[o]=l),e!==0){r.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(l,h)}return l}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function mc(s,e){let t=cg[e];t===void 0&&(t=new Int32Array(e),cg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function mE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function _E(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function vE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function xE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;dg.set(r),s.uniformMatrix2fv(this.addr,!1,dg),rn(t,r)}}function yE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;hg.set(r),s.uniformMatrix3fv(this.addr,!1,hg),rn(t,r)}}function SE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;ug.set(r),s.uniformMatrix4fv(this.addr,!1,ug),rn(t,r)}}function ME(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function EE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function wE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function TE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function AE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function RE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function CE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function PE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(ag.compareFunction=h_,l=ag):l=w_,t.setTexture2D(e||l,o)}function LE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||A_,o)}function NE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||R_,o)}function DE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||T_,o)}function IE(s){switch(s){case 5126:return mE;case 35664:return gE;case 35665:return _E;case 35666:return vE;case 35674:return xE;case 35675:return yE;case 35676:return SE;case 5124:case 35670:return ME;case 35667:case 35671:return EE;case 35668:case 35672:return wE;case 35669:case 35673:return TE;case 5125:return AE;case 36294:return RE;case 36295:return bE;case 36296:return CE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return NE;case 36289:case 36303:case 36311:case 36292:return DE}}function UE(s,e){s.uniform1fv(this.addr,e)}function FE(s,e){const t=mo(e,this.size,2);s.uniform2fv(this.addr,t)}function OE(s,e){const t=mo(e,this.size,3);s.uniform3fv(this.addr,t)}function kE(s,e){const t=mo(e,this.size,4);s.uniform4fv(this.addr,t)}function zE(s,e){const t=mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function BE(s,e){const t=mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function HE(s,e){const t=mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function VE(s,e){s.uniform1iv(this.addr,e)}function GE(s,e){s.uniform2iv(this.addr,e)}function jE(s,e){s.uniform3iv(this.addr,e)}function WE(s,e){s.uniform4iv(this.addr,e)}function XE(s,e){s.uniform1uiv(this.addr,e)}function qE(s,e){s.uniform2uiv(this.addr,e)}function YE(s,e){s.uniform3uiv(this.addr,e)}function $E(s,e){s.uniform4uiv(this.addr,e)}function KE(s,e,t){const r=this.cache,o=e.length,l=mc(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||w_,l[u])}function ZE(s,e,t){const r=this.cache,o=e.length,l=mc(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||A_,l[u])}function QE(s,e,t){const r=this.cache,o=e.length,l=mc(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||R_,l[u])}function JE(s,e,t){const r=this.cache,o=e.length,l=mc(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||T_,l[u])}function ew(s){switch(s){case 5126:return UE;case 35664:return FE;case 35665:return OE;case 35666:return kE;case 35674:return zE;case 35675:return BE;case 35676:return HE;case 5124:case 35670:return VE;case 35667:case 35671:return GE;case 35668:case 35672:return jE;case 35669:case 35673:return WE;case 5125:return XE;case 36294:return qE;case 36295:return YE;case 36296:return $E;case 35678:case 36198:case 36298:case 36306:case 35682:return KE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return JE}}class tw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=IE(t.type)}}class nw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ew(t.type)}}class iw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const Ch=/(\w+)(\])?(\[|\.)?/g;function fg(s,e){s.seq.push(e),s.map[e.id]=e}function rw(s,e,t){const r=s.name,o=r.length;for(Ch.lastIndex=0;;){const l=Ch.exec(r),u=Ch.lastIndex;let h=l[1];const f=l[2]==="]",d=l[3];if(f&&(h=h|0),d===void 0||d==="["&&u+2===o){fg(t,d===void 0?new tw(h,s,e):new nw(h,s,e));break}else{let g=t.map[h];g===void 0&&(g=new iw(h),fg(t,g)),t=g}}}class ic{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);rw(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function pg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const sw=37297;let ow=0;function aw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return r.join(`
`)}function lw(s){const e=Rt.getPrimaries(Rt.workingColorSpace),t=Rt.getPrimaries(s);let r;switch(e===t?r="":e===ac&&t===oc?r="LinearDisplayP3ToLinearSRGB":e===oc&&t===ac&&(r="LinearSRGBToLinearDisplayP3"),s){case Dr:case pc:return[r,"LinearTransferOETF"];case ri:case Hd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[r,"LinearTransferOETF"]}}function mg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+aw(s.getShaderSource(e),u)}else return o}function cw(s,e){const t=lw(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function uw(s,e){let t;switch(e){case dx:t="Linear";break;case fx:t="Reinhard";break;case px:t="Cineon";break;case Dd:t="ACESFilmic";break;case gx:t="AgX";break;case _x:t="Neutral";break;case mx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zl=new H;function hw(){Rt.getLuminanceCoefficients(zl);const s=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function fw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function pw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function sa(s){return s!==""}function gg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _g(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(s){return s.replace(mw,_w)}const gw=new Map;function _w(s,e){let t=ft[e];if(t===void 0){const r=gw.get(e);if(r!==void 0)t=ft[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Rd(t)}const vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(s){return s.replace(vw,xw)}function xw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function xg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===W0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ao:case lo:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function Ew(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Nd:e="ENVMAP_BLENDING_MULTIPLY";break;case ux:e="ENVMAP_BLENDING_MIX";break;case hx:e="ENVMAP_BLENDING_ADD";break}return e}function ww(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Tw(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const f=yw(t),d=Sw(t),m=Mw(t),g=Ew(t),x=ww(t),S=dw(t),E=fw(l),M=o.createProgram();let _,v,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(sa).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(sa).join(`
`),v.length>0&&(v+=`
`)):(_=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),v=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Lr?"#define TONE_MAPPING":"",t.toneMapping!==Lr?ft.tonemapping_pars_fragment:"",t.toneMapping!==Lr?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,cw("linearToOutputTexel",t.outputColorSpace),hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),u=Rd(u),u=gg(u,t),u=_g(u,t),h=Rd(h),h=gg(h,t),h=_g(h,t),u=vg(u),h=vg(h),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const R=T+_+u,P=T+v+h,O=pg(o,o.VERTEX_SHADER,R),I=pg(o,o.FRAGMENT_SHADER,P);o.attachShader(M,O),o.attachShader(M,I),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function D(L){if(s.debug.checkShaderErrors){const te=o.getProgramInfoLog(M).trim(),X=o.getShaderInfoLog(O).trim(),ce=o.getShaderInfoLog(I).trim();let ae=!0,q=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(ae=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,M,O,I);else{const K=mg(o,O,"vertex"),z=mg(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+te+`
`+K+`
`+z)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(X===""||ce==="")&&(q=!1);q&&(L.diagnostics={runnable:ae,programLog:te,vertexShader:{log:X,prefix:_},fragmentShader:{log:ce,prefix:v}})}o.deleteShader(O),o.deleteShader(I),V=new ic(o,M),ue=pw(o,M)}let V;this.getUniforms=function(){return V===void 0&&D(this),V};let ue;this.getAttributes=function(){return ue===void 0&&D(this),ue};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(M,sw)),A},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ow++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=I,this}let Aw=0;class Rw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new bw(e),t.set(e,r)),r}}class bw{constructor(e){this.id=Aw++,this.code=e,this.usedTimes=0}}function Cw(s,e,t,r,o,l,u){const h=new Gd,f=new Rw,d=new Set,m=[],g=o.logarithmicDepthBuffer,x=o.reverseDepthBuffer,S=o.vertexTextures;let E=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return d.add(A),A===0?"uv":`uv${A}`}function v(A,L,te,X,ce){const ae=X.fog,q=ce.geometry,K=A.isMeshStandardMaterial?X.environment:null,z=(A.isMeshStandardMaterial?t:e).get(A.envMap||K),he=z&&z.mapping===fc?z.image.height:null,re=M[A.type];A.precision!==null&&(E=o.getMaxPrecision(A.precision),E!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",E,"instead."));const k=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,le=k!==void 0?k.length:0;let Le=0;q.morphAttributes.position!==void 0&&(Le=1),q.morphAttributes.normal!==void 0&&(Le=2),q.morphAttributes.color!==void 0&&(Le=3);let Z,fe,ye,Me;if(re){const sn=Ti[re];Z=sn.vertexShader,fe=sn.fragmentShader}else Z=A.vertexShader,fe=A.fragmentShader,f.update(A),ye=f.getVertexShaderID(A),Me=f.getFragmentShaderID(A);const be=s.getRenderTarget(),Pe=ce.isInstancedMesh===!0,$e=ce.isBatchedMesh===!0,st=!!A.map,ut=!!A.matcap,G=!!z,Bt=!!A.aoMap,ht=!!A.lightMap,dt=!!A.bumpMap,Ke=!!A.normalMap,xt=!!A.displacementMap,Je=!!A.emissiveMap,U=!!A.metalnessMap,C=!!A.roughnessMap,J=A.anisotropy>0,me=A.clearcoat>0,ve=A.dispersion>0,ge=A.iridescence>0,je=A.sheen>0,ne=A.transmission>0,pe=J&&!!A.anisotropyMap,ot=me&&!!A.clearcoatMap,_e=me&&!!A.clearcoatNormalMap,Ie=me&&!!A.clearcoatRoughnessMap,it=ge&&!!A.iridescenceMap,Ze=ge&&!!A.iridescenceThicknessMap,Be=je&&!!A.sheenColorMap,gt=je&&!!A.sheenRoughnessMap,ct=!!A.specularMap,At=!!A.specularColorMap,W=!!A.specularIntensityMap,Ue=ne&&!!A.transmissionMap,de=ne&&!!A.thicknessMap,xe=!!A.gradientMap,Ne=!!A.alphaMap,Oe=A.alphaTest>0,_t=!!A.alphaHash,Ht=!!A.extensions;let dn=Lr;A.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(dn=s.toneMapping);const vt={shaderID:re,shaderType:A.type,shaderName:A.name,vertexShader:Z,fragmentShader:fe,defines:A.defines,customVertexShaderID:ye,customFragmentShaderID:Me,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:E,batching:$e,batchingColor:$e&&ce._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&ce.instanceColor!==null,instancingMorph:Pe&&ce.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:be===null?s.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Dr,alphaToCoverage:!!A.alphaToCoverage,map:st,matcap:ut,envMap:G,envMapMode:G&&z.mapping,envMapCubeUVHeight:he,aoMap:Bt,lightMap:ht,bumpMap:dt,normalMap:Ke,displacementMap:S&&xt,emissiveMap:Je,normalMapObjectSpace:Ke&&A.normalMapType===Sx,normalMapTangentSpace:Ke&&A.normalMapType===Bd,metalnessMap:U,roughnessMap:C,anisotropy:J,anisotropyMap:pe,clearcoat:me,clearcoatMap:ot,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ie,dispersion:ve,iridescence:ge,iridescenceMap:it,iridescenceThicknessMap:Ze,sheen:je,sheenColorMap:Be,sheenRoughnessMap:gt,specularMap:ct,specularColorMap:At,specularIntensityMap:W,transmission:ne,transmissionMap:Ue,thicknessMap:de,gradientMap:xe,opaque:A.transparent===!1&&A.blending===no&&A.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Oe,alphaHash:_t,combine:A.combine,mapUv:st&&_(A.map.channel),aoMapUv:Bt&&_(A.aoMap.channel),lightMapUv:ht&&_(A.lightMap.channel),bumpMapUv:dt&&_(A.bumpMap.channel),normalMapUv:Ke&&_(A.normalMap.channel),displacementMapUv:xt&&_(A.displacementMap.channel),emissiveMapUv:Je&&_(A.emissiveMap.channel),metalnessMapUv:U&&_(A.metalnessMap.channel),roughnessMapUv:C&&_(A.roughnessMap.channel),anisotropyMapUv:pe&&_(A.anisotropyMap.channel),clearcoatMapUv:ot&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:_e&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(A.sheenRoughnessMap.channel),specularMapUv:ct&&_(A.specularMap.channel),specularColorMapUv:At&&_(A.specularColorMap.channel),specularIntensityMapUv:W&&_(A.specularIntensityMap.channel),transmissionMapUv:Ue&&_(A.transmissionMap.channel),thicknessMapUv:de&&_(A.thicknessMap.channel),alphaMapUv:Ne&&_(A.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ke||J),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:ce.isPoints===!0&&!!q.attributes.uv&&(st||Ne),fog:!!ae,useFog:A.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:x,skinning:ce.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Le,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&te.length>0,shadowMapType:s.shadowMap.type,toneMapping:dn,decodeVideoTexture:st&&A.map.isVideoTexture===!0&&Rt.getTransfer(A.map.colorSpace)===Ft,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ai,flipSided:A.side===Cn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ht&&A.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&A.extensions.multiDraw===!0||$e)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return vt.vertexUv1s=d.has(1),vt.vertexUv2s=d.has(2),vt.vertexUv3s=d.has(3),d.clear(),vt}function T(A){const L=[];if(A.shaderID?L.push(A.shaderID):(L.push(A.customVertexShaderID),L.push(A.customFragmentShaderID)),A.defines!==void 0)for(const te in A.defines)L.push(te),L.push(A.defines[te]);return A.isRawShaderMaterial===!1&&(R(L,A),P(L,A),L.push(s.outputColorSpace)),L.push(A.customProgramCacheKey),L.join()}function R(A,L){A.push(L.precision),A.push(L.outputColorSpace),A.push(L.envMapMode),A.push(L.envMapCubeUVHeight),A.push(L.mapUv),A.push(L.alphaMapUv),A.push(L.lightMapUv),A.push(L.aoMapUv),A.push(L.bumpMapUv),A.push(L.normalMapUv),A.push(L.displacementMapUv),A.push(L.emissiveMapUv),A.push(L.metalnessMapUv),A.push(L.roughnessMapUv),A.push(L.anisotropyMapUv),A.push(L.clearcoatMapUv),A.push(L.clearcoatNormalMapUv),A.push(L.clearcoatRoughnessMapUv),A.push(L.iridescenceMapUv),A.push(L.iridescenceThicknessMapUv),A.push(L.sheenColorMapUv),A.push(L.sheenRoughnessMapUv),A.push(L.specularMapUv),A.push(L.specularColorMapUv),A.push(L.specularIntensityMapUv),A.push(L.transmissionMapUv),A.push(L.thicknessMapUv),A.push(L.combine),A.push(L.fogExp2),A.push(L.sizeAttenuation),A.push(L.morphTargetsCount),A.push(L.morphAttributeCount),A.push(L.numDirLights),A.push(L.numPointLights),A.push(L.numSpotLights),A.push(L.numSpotLightMaps),A.push(L.numHemiLights),A.push(L.numRectAreaLights),A.push(L.numDirLightShadows),A.push(L.numPointLightShadows),A.push(L.numSpotLightShadows),A.push(L.numSpotLightShadowsWithMaps),A.push(L.numLightProbes),A.push(L.shadowMapType),A.push(L.toneMapping),A.push(L.numClippingPlanes),A.push(L.numClipIntersection),A.push(L.depthPacking)}function P(A,L){h.disableAll(),L.supportsVertexTextures&&h.enable(0),L.instancing&&h.enable(1),L.instancingColor&&h.enable(2),L.instancingMorph&&h.enable(3),L.matcap&&h.enable(4),L.envMap&&h.enable(5),L.normalMapObjectSpace&&h.enable(6),L.normalMapTangentSpace&&h.enable(7),L.clearcoat&&h.enable(8),L.iridescence&&h.enable(9),L.alphaTest&&h.enable(10),L.vertexColors&&h.enable(11),L.vertexAlphas&&h.enable(12),L.vertexUv1s&&h.enable(13),L.vertexUv2s&&h.enable(14),L.vertexUv3s&&h.enable(15),L.vertexTangents&&h.enable(16),L.anisotropy&&h.enable(17),L.alphaHash&&h.enable(18),L.batching&&h.enable(19),L.dispersion&&h.enable(20),L.batchingColor&&h.enable(21),A.push(h.mask),h.disableAll(),L.fog&&h.enable(0),L.useFog&&h.enable(1),L.flatShading&&h.enable(2),L.logarithmicDepthBuffer&&h.enable(3),L.reverseDepthBuffer&&h.enable(4),L.skinning&&h.enable(5),L.morphTargets&&h.enable(6),L.morphNormals&&h.enable(7),L.morphColors&&h.enable(8),L.premultipliedAlpha&&h.enable(9),L.shadowMapEnabled&&h.enable(10),L.doubleSided&&h.enable(11),L.flipSided&&h.enable(12),L.useDepthPacking&&h.enable(13),L.dithering&&h.enable(14),L.transmission&&h.enable(15),L.sheen&&h.enable(16),L.opaque&&h.enable(17),L.pointsUvs&&h.enable(18),L.decodeVideoTexture&&h.enable(19),L.alphaToCoverage&&h.enable(20),A.push(h.mask)}function O(A){const L=M[A.type];let te;if(L){const X=Ti[L];te=dy.clone(X.uniforms)}else te=A.uniforms;return te}function I(A,L){let te;for(let X=0,ce=m.length;X<ce;X++){const ae=m[X];if(ae.cacheKey===L){te=ae,++te.usedTimes;break}}return te===void 0&&(te=new Tw(s,L,A,l),m.push(te)),te}function D(A){if(--A.usedTimes===0){const L=m.indexOf(A);m[L]=m[m.length-1],m.pop(),A.destroy()}}function V(A){f.remove(A)}function ue(){f.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:O,acquireProgram:I,releaseProgram:D,releaseShaderCache:V,programs:m,dispose:ue}}function Pw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function o(u,h,f){s.get(u)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Lw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function yg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,x,S,E,M,_){let v=s[e];return v===void 0?(v={id:g.id,object:g,geometry:x,material:S,groupOrder:E,renderOrder:g.renderOrder,z:M,group:_},s[e]=v):(v.id=g.id,v.object=g,v.geometry=x,v.material=S,v.groupOrder=E,v.renderOrder=g.renderOrder,v.z=M,v.group=_),e++,v}function h(g,x,S,E,M,_){const v=u(g,x,S,E,M,_);S.transmission>0?r.push(v):S.transparent===!0?o.push(v):t.push(v)}function f(g,x,S,E,M,_){const v=u(g,x,S,E,M,_);S.transmission>0?r.unshift(v):S.transparent===!0?o.unshift(v):t.unshift(v)}function d(g,x){t.length>1&&t.sort(g||Lw),r.length>1&&r.sort(x||yg),o.length>1&&o.sort(x||yg)}function m(){for(let g=e,x=s.length;g<x;g++){const S=s[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:f,finish:m,sort:d}}function Nw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Sg,s.set(r,[u])):o>=l.length?(u=new Sg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Dw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Qe};break;case"SpotLight":t={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function Iw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Uw=0;function Fw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ow(s){const e=new Dw,t=Iw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new H);const o=new H,l=new Ot,u=new Ot;function h(d){let m=0,g=0,x=0;for(let ue=0;ue<9;ue++)r.probe[ue].set(0,0,0);let S=0,E=0,M=0,_=0,v=0,T=0,R=0,P=0,O=0,I=0,D=0;d.sort(Fw);for(let ue=0,A=d.length;ue<A;ue++){const L=d[ue],te=L.color,X=L.intensity,ce=L.distance,ae=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)m+=te.r*X,g+=te.g*X,x+=te.b*X;else if(L.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(L.sh.coefficients[q],X);D++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,z=t.get(L);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,r.directionalShadow[S]=z,r.directionalShadowMap[S]=ae,r.directionalShadowMatrix[S]=L.shadow.matrix,T++}r.directional[S]=q,S++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(te).multiplyScalar(X),q.distance=ce,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,r.spot[M]=q;const K=L.shadow;if(L.map&&(r.spotLightMap[O]=L.map,O++,K.updateMatrices(L),L.castShadow&&I++),r.spotLightMatrix[M]=K.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,r.spotShadow[M]=z,r.spotShadowMap[M]=ae,P++}M++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(te).multiplyScalar(X),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),r.rectArea[_]=q,_++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const K=L.shadow,z=t.get(L);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,r.pointShadow[E]=z,r.pointShadowMap[E]=ae,r.pointShadowMatrix[E]=L.shadow.matrix,R++}r.point[E]=q,E++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(X),q.groundColor.copy(L.groundColor).multiplyScalar(X),r.hemi[v]=q,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=x;const V=r.hash;(V.directionalLength!==S||V.pointLength!==E||V.spotLength!==M||V.rectAreaLength!==_||V.hemiLength!==v||V.numDirectionalShadows!==T||V.numPointShadows!==R||V.numSpotShadows!==P||V.numSpotMaps!==O||V.numLightProbes!==D)&&(r.directional.length=S,r.spot.length=M,r.rectArea.length=_,r.point.length=E,r.hemi.length=v,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=P+O-I,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=D,V.directionalLength=S,V.pointLength=E,V.spotLength=M,V.rectAreaLength=_,V.hemiLength=v,V.numDirectionalShadows=T,V.numPointShadows=R,V.numSpotShadows=P,V.numSpotMaps=O,V.numLightProbes=D,r.version=Uw++)}function f(d,m){let g=0,x=0,S=0,E=0,M=0;const _=m.matrixWorldInverse;for(let v=0,T=d.length;v<T;v++){const R=d[v];if(R.isDirectionalLight){const P=r.directional[g];P.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(_),g++}else if(R.isSpotLight){const P=r.spot[S];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(_),P.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(_),S++}else if(R.isRectAreaLight){const P=r.rectArea[E];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(_),u.identity(),l.copy(R.matrixWorld),l.premultiply(_),u.extractRotation(l),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),E++}else if(R.isPointLight){const P=r.point[x];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(_),x++}else if(R.isHemisphereLight){const P=r.hemi[M];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(_),M++}}}return{setup:h,setupView:f,state:r}}function Mg(s){const e=new Ow(s),t=[],r=[];function o(m){d.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function h(){e.setup(t)}function f(m){e.setupView(t,m)}const d={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function kw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let h;return u===void 0?(h=new Mg(s),e.set(o,[h])):l>=u.length?(h=new Mg(s),u.push(h)):h=u[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}class zw extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bw extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vw=`uniform sampler2D shadow_pass;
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
}`;function Gw(s,e,t){let r=new jd;const o=new at,l=new at,u=new Wt,h=new zw({depthPacking:yx}),f=new Bw,d={},m=t.maxTextureSize,g={[Nr]:Cn,[Cn]:Nr,[Ai]:Ai},x=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Hw,fragmentShader:Vw}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new qt;E.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new en(E,x),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jg;let v=this.type;this.render=function(I,D,V){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;const ue=s.getRenderTarget(),A=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),te=s.state;te.setBlending(Pr),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const X=v!==Xi&&this.type===Xi,ce=v===Xi&&this.type!==Xi;for(let ae=0,q=I.length;ae<q;ae++){const K=I[ae],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const he=z.getFrameExtents();if(o.multiply(he),l.copy(z.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/he.x),o.x=l.x*he.x,z.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/he.y),o.y=l.y*he.y,z.mapSize.y=l.y)),z.map===null||X===!0||ce===!0){const k=this.type!==Xi?{minFilter:oi,magFilter:oi}:{};z.map!==null&&z.map.dispose(),z.map=new os(o.x,o.y,k),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const re=z.getViewportCount();for(let k=0;k<re;k++){const le=z.getViewport(k);u.set(l.x*le.x,l.y*le.y,l.x*le.z,l.y*le.w),te.viewport(u),z.updateMatrices(K,k),r=z.getFrustum(),P(D,V,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===Xi&&T(z,V),z.needsUpdate=!1}v=this.type,_.needsUpdate=!1,s.setRenderTarget(ue,A,L)};function T(I,D){const V=e.update(M);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new os(o.x,o.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(D,null,V,x,M,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(D,null,V,S,M,null)}function R(I,D,V,ue){let A=null;const L=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)A=L;else if(A=V.isPointLight===!0?f:h,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const te=A.uuid,X=D.uuid;let ce=d[te];ce===void 0&&(ce={},d[te]=ce);let ae=ce[X];ae===void 0&&(ae=A.clone(),ce[X]=ae,D.addEventListener("dispose",O)),A=ae}if(A.visible=D.visible,A.wireframe=D.wireframe,ue===Xi?A.side=D.shadowSide!==null?D.shadowSide:D.side:A.side=D.shadowSide!==null?D.shadowSide:g[D.side],A.alphaMap=D.alphaMap,A.alphaTest=D.alphaTest,A.map=D.map,A.clipShadows=D.clipShadows,A.clippingPlanes=D.clippingPlanes,A.clipIntersection=D.clipIntersection,A.displacementMap=D.displacementMap,A.displacementScale=D.displacementScale,A.displacementBias=D.displacementBias,A.wireframeLinewidth=D.wireframeLinewidth,A.linewidth=D.linewidth,V.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const te=s.properties.get(A);te.light=V}return A}function P(I,D,V,ue,A){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===Xi)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const X=e.update(I),ce=I.material;if(Array.isArray(ce)){const ae=X.groups;for(let q=0,K=ae.length;q<K;q++){const z=ae[q],he=ce[z.materialIndex];if(he&&he.visible){const re=R(I,he,ue,A);I.onBeforeShadow(s,I,D,V,X,re,z),s.renderBufferDirect(V,null,X,re,I,z),I.onAfterShadow(s,I,D,V,X,re,z)}}}else if(ce.visible){const ae=R(I,ce,ue,A);I.onBeforeShadow(s,I,D,V,X,ae,null),s.renderBufferDirect(V,null,X,ae,I,null),I.onAfterShadow(s,I,D,V,X,ae,null)}}const te=I.children;for(let X=0,ce=te.length;X<ce;X++)P(te[X],D,V,ue,A)}function O(I){I.target.removeEventListener("dispose",O);for(const V in d){const ue=d[V],A=I.target.uuid;A in ue&&(ue[A].dispose(),delete ue[A])}}}const jw={[Gh]:jh,[Wh]:Yh,[Xh]:$h,[oo]:qh,[jh]:Gh,[Yh]:Wh,[$h]:Xh,[qh]:oo};function Ww(s){function e(){let W=!1;const Ue=new Wt;let de=null;const xe=new Wt(0,0,0,0);return{setMask:function(Ne){de!==Ne&&!W&&(s.colorMask(Ne,Ne,Ne,Ne),de=Ne)},setLocked:function(Ne){W=Ne},setClear:function(Ne,Oe,_t,Ht,dn){dn===!0&&(Ne*=Ht,Oe*=Ht,_t*=Ht),Ue.set(Ne,Oe,_t,Ht),xe.equals(Ue)===!1&&(s.clearColor(Ne,Oe,_t,Ht),xe.copy(Ue))},reset:function(){W=!1,de=null,xe.set(-1,0,0,0)}}}function t(){let W=!1,Ue=!1,de=null,xe=null,Ne=null;return{setReversed:function(Oe){Ue=Oe},setTest:function(Oe){Oe?ye(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!W&&(s.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(Ue&&(Oe=jw[Oe]),xe!==Oe){switch(Oe){case Gh:s.depthFunc(s.NEVER);break;case jh:s.depthFunc(s.ALWAYS);break;case Wh:s.depthFunc(s.LESS);break;case oo:s.depthFunc(s.LEQUAL);break;case Xh:s.depthFunc(s.EQUAL);break;case qh:s.depthFunc(s.GEQUAL);break;case Yh:s.depthFunc(s.GREATER);break;case $h:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Oe}},setLocked:function(Oe){W=Oe},setClear:function(Oe){Ne!==Oe&&(s.clearDepth(Oe),Ne=Oe)},reset:function(){W=!1,de=null,xe=null,Ne=null}}}function r(){let W=!1,Ue=null,de=null,xe=null,Ne=null,Oe=null,_t=null,Ht=null,dn=null;return{setTest:function(vt){W||(vt?ye(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(vt){Ue!==vt&&!W&&(s.stencilMask(vt),Ue=vt)},setFunc:function(vt,sn,$n){(de!==vt||xe!==sn||Ne!==$n)&&(s.stencilFunc(vt,sn,$n),de=vt,xe=sn,Ne=$n)},setOp:function(vt,sn,$n){(Oe!==vt||_t!==sn||Ht!==$n)&&(s.stencilOp(vt,sn,$n),Oe=vt,_t=sn,Ht=$n)},setLocked:function(vt){W=vt},setClear:function(vt){dn!==vt&&(s.clearStencil(vt),dn=vt)},reset:function(){W=!1,Ue=null,de=null,xe=null,Ne=null,Oe=null,_t=null,Ht=null,dn=null}}}const o=new e,l=new t,u=new r,h=new WeakMap,f=new WeakMap;let d={},m={},g=new WeakMap,x=[],S=null,E=!1,M=null,_=null,v=null,T=null,R=null,P=null,O=null,I=new Qe(0,0,0),D=0,V=!1,ue=null,A=null,L=null,te=null,X=null;const ce=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,q=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(K)[1]),ae=q>=1):K.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),ae=q>=2);let z=null,he={};const re=s.getParameter(s.SCISSOR_BOX),k=s.getParameter(s.VIEWPORT),le=new Wt().fromArray(re),Le=new Wt().fromArray(k);function Z(W,Ue,de,xe){const Ne=new Uint8Array(4),Oe=s.createTexture();s.bindTexture(W,Oe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _t=0;_t<de;_t++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Ue,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(Ue+_t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Oe}const fe={};fe[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),fe[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),fe[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),ye(s.DEPTH_TEST),l.setFunc(oo),ht(!1),dt(Pm),ye(s.CULL_FACE),G(Pr);function ye(W){d[W]!==!0&&(s.enable(W),d[W]=!0)}function Me(W){d[W]!==!1&&(s.disable(W),d[W]=!1)}function be(W,Ue){return m[W]!==Ue?(s.bindFramebuffer(W,Ue),m[W]=Ue,W===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=Ue),W===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=Ue),!0):!1}function Pe(W,Ue){let de=x,xe=!1;if(W){de=g.get(Ue),de===void 0&&(de=[],g.set(Ue,de));const Ne=W.textures;if(de.length!==Ne.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Oe=0,_t=Ne.length;Oe<_t;Oe++)de[Oe]=s.COLOR_ATTACHMENT0+Oe;de.length=Ne.length,xe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,xe=!0);xe&&s.drawBuffers(de)}function $e(W){return S!==W?(s.useProgram(W),S=W,!0):!1}const st={[es]:s.FUNC_ADD,[q0]:s.FUNC_SUBTRACT,[Y0]:s.FUNC_REVERSE_SUBTRACT};st[$0]=s.MIN,st[K0]=s.MAX;const ut={[Z0]:s.ZERO,[Q0]:s.ONE,[J0]:s.SRC_COLOR,[Hh]:s.SRC_ALPHA,[sx]:s.SRC_ALPHA_SATURATE,[ix]:s.DST_COLOR,[tx]:s.DST_ALPHA,[ex]:s.ONE_MINUS_SRC_COLOR,[Vh]:s.ONE_MINUS_SRC_ALPHA,[rx]:s.ONE_MINUS_DST_COLOR,[nx]:s.ONE_MINUS_DST_ALPHA,[ox]:s.CONSTANT_COLOR,[ax]:s.ONE_MINUS_CONSTANT_COLOR,[lx]:s.CONSTANT_ALPHA,[cx]:s.ONE_MINUS_CONSTANT_ALPHA};function G(W,Ue,de,xe,Ne,Oe,_t,Ht,dn,vt){if(W===Pr){E===!0&&(Me(s.BLEND),E=!1);return}if(E===!1&&(ye(s.BLEND),E=!0),W!==X0){if(W!==M||vt!==V){if((_!==es||R!==es)&&(s.blendEquation(s.FUNC_ADD),_=es,R=es),vt)switch(W){case no:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lm:s.blendFunc(s.ONE,s.ONE);break;case Nm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,T=null,P=null,O=null,I.set(0,0,0),D=0,M=W,V=vt}return}Ne=Ne||Ue,Oe=Oe||de,_t=_t||xe,(Ue!==_||Ne!==R)&&(s.blendEquationSeparate(st[Ue],st[Ne]),_=Ue,R=Ne),(de!==v||xe!==T||Oe!==P||_t!==O)&&(s.blendFuncSeparate(ut[de],ut[xe],ut[Oe],ut[_t]),v=de,T=xe,P=Oe,O=_t),(Ht.equals(I)===!1||dn!==D)&&(s.blendColor(Ht.r,Ht.g,Ht.b,dn),I.copy(Ht),D=dn),M=W,V=!1}function Bt(W,Ue){W.side===Ai?Me(s.CULL_FACE):ye(s.CULL_FACE);let de=W.side===Cn;Ue&&(de=!de),ht(de),W.blending===no&&W.transparent===!1?G(Pr):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),l.setFunc(W.depthFunc),l.setTest(W.depthTest),l.setMask(W.depthWrite),o.setMask(W.colorWrite);const xe=W.stencilWrite;u.setTest(xe),xe&&(u.setMask(W.stencilWriteMask),u.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),u.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),xt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(W){ue!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),ue=W)}function dt(W){W!==G0?(ye(s.CULL_FACE),W!==A&&(W===Pm?s.cullFace(s.BACK):W===j0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),A=W}function Ke(W){W!==L&&(ae&&s.lineWidth(W),L=W)}function xt(W,Ue,de){W?(ye(s.POLYGON_OFFSET_FILL),(te!==Ue||X!==de)&&(s.polygonOffset(Ue,de),te=Ue,X=de)):Me(s.POLYGON_OFFSET_FILL)}function Je(W){W?ye(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function U(W){W===void 0&&(W=s.TEXTURE0+ce-1),z!==W&&(s.activeTexture(W),z=W)}function C(W,Ue,de){de===void 0&&(z===null?de=s.TEXTURE0+ce-1:de=z);let xe=he[de];xe===void 0&&(xe={type:void 0,texture:void 0},he[de]=xe),(xe.type!==W||xe.texture!==Ue)&&(z!==de&&(s.activeTexture(de),z=de),s.bindTexture(W,Ue||fe[W]),xe.type=W,xe.texture=Ue)}function J(){const W=he[z];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(W){le.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),le.copy(W))}function Be(W){Le.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Le.copy(W))}function gt(W,Ue){let de=f.get(Ue);de===void 0&&(de=new WeakMap,f.set(Ue,de));let xe=de.get(W);xe===void 0&&(xe=s.getUniformBlockIndex(Ue,W.name),de.set(W,xe))}function ct(W,Ue){const xe=f.get(Ue).get(W);h.get(Ue)!==xe&&(s.uniformBlockBinding(Ue,xe,W.__bindingPointIndex),h.set(Ue,xe))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},z=null,he={},m={},g=new WeakMap,x=[],S=null,E=!1,M=null,_=null,v=null,T=null,R=null,P=null,O=null,I=new Qe(0,0,0),D=0,V=!1,ue=null,A=null,L=null,te=null,X=null,le.set(0,0,s.canvas.width,s.canvas.height),Le.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:ye,disable:Me,bindFramebuffer:be,drawBuffers:Pe,useProgram:$e,setBlending:G,setMaterial:Bt,setFlipSided:ht,setCullFace:dt,setLineWidth:Ke,setPolygonOffset:xt,setScissorTest:Je,activeTexture:U,bindTexture:C,unbindTexture:J,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:Ie,texImage3D:it,updateUBOMapping:gt,uniformBlockBinding:ct,texStorage2D:ot,texStorage3D:_e,texSubImage2D:ge,texSubImage3D:je,compressedTexSubImage2D:ne,compressedTexSubImage3D:pe,scissor:Ze,viewport:Be,reset:At}}function Eg(s,e,t,r){const o=Xw(r);switch(t){case r_:return s*e;case o_:return s*e;case a_:return s*e*2;case l_:return s*e/o.components*o.byteLength;case Od:return s*e/o.components*o.byteLength;case c_:return s*e*2/o.components*o.byteLength;case kd:return s*e*2/o.components*o.byteLength;case s_:return s*e*3/o.components*o.byteLength;case xi:return s*e*4/o.components*o.byteLength;case zd:return s*e*4/o.components*o.byteLength;case Zl:case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jl:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case td:case id:return Math.max(s,16)*Math.max(e,8)/4;case ed:case nd:return Math.max(s,8)*Math.max(e,8)/2;case rd:case sd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case od:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ud:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case dd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case pd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case md:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case gd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _d:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case vd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case tc:case Sd:case Md:return Math.ceil(s/4)*Math.ceil(e/4)*16;case u_:case Ed:return Math.ceil(s/4)*Math.ceil(e/4)*8;case wd:case Td:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xw(s){switch(s){case Zi:case t_:return{byteLength:1,components:1};case aa:case n_:case ua:return{byteLength:2,components:1};case Ud:case Fd:return{byteLength:2,components:4};case ss:case Id:case Yi:return{byteLength:4,components:1};case i_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function qw(s,e,t,r,o,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new at,m=new WeakMap;let g;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,C){return S?new OffscreenCanvas(U,C):cc("canvas")}function M(U,C,J){let me=1;const ve=Je(U);if((ve.width>J||ve.height>J)&&(me=J/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ge=Math.floor(me*ve.width),je=Math.floor(me*ve.height);g===void 0&&(g=E(ge,je));const ne=C?E(ge,je):g;return ne.width=ge,ne.height=je,ne.getContext("2d").drawImage(U,0,0,ge,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ge+"x"+je+")."),ne}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),U;return U}function _(U){return U.generateMipmaps&&U.minFilter!==oi&&U.minFilter!==vi}function v(U){s.generateMipmap(U)}function T(U,C,J,me,ve=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ge=C;if(C===s.RED&&(J===s.FLOAT&&(ge=s.R32F),J===s.HALF_FLOAT&&(ge=s.R16F),J===s.UNSIGNED_BYTE&&(ge=s.R8)),C===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.R8UI),J===s.UNSIGNED_SHORT&&(ge=s.R16UI),J===s.UNSIGNED_INT&&(ge=s.R32UI),J===s.BYTE&&(ge=s.R8I),J===s.SHORT&&(ge=s.R16I),J===s.INT&&(ge=s.R32I)),C===s.RG&&(J===s.FLOAT&&(ge=s.RG32F),J===s.HALF_FLOAT&&(ge=s.RG16F),J===s.UNSIGNED_BYTE&&(ge=s.RG8)),C===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RG8UI),J===s.UNSIGNED_SHORT&&(ge=s.RG16UI),J===s.UNSIGNED_INT&&(ge=s.RG32UI),J===s.BYTE&&(ge=s.RG8I),J===s.SHORT&&(ge=s.RG16I),J===s.INT&&(ge=s.RG32I)),C===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),J===s.UNSIGNED_INT&&(ge=s.RGB32UI),J===s.BYTE&&(ge=s.RGB8I),J===s.SHORT&&(ge=s.RGB16I),J===s.INT&&(ge=s.RGB32I)),C===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),J===s.UNSIGNED_INT&&(ge=s.RGBA32UI),J===s.BYTE&&(ge=s.RGBA8I),J===s.SHORT&&(ge=s.RGBA16I),J===s.INT&&(ge=s.RGBA32I)),C===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),C===s.RGBA){const je=ve?sc:Rt.getTransfer(me);J===s.FLOAT&&(ge=s.RGBA32F),J===s.HALF_FLOAT&&(ge=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ge=je===Ft?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function R(U,C){let J;return U?C===null||C===ss||C===co?J=s.DEPTH24_STENCIL8:C===Yi?J=s.DEPTH32F_STENCIL8:C===aa&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ss||C===co?J=s.DEPTH_COMPONENT24:C===Yi?J=s.DEPTH_COMPONENT32F:C===aa&&(J=s.DEPTH_COMPONENT16),J}function P(U,C){return _(U)===!0||U.isFramebufferTexture&&U.minFilter!==oi&&U.minFilter!==vi?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function O(U){const C=U.target;C.removeEventListener("dispose",O),D(C),C.isVideoTexture&&m.delete(C)}function I(U){const C=U.target;C.removeEventListener("dispose",I),ue(C)}function D(U){const C=r.get(U);if(C.__webglInit===void 0)return;const J=U.source,me=x.get(J);if(me){const ve=me[C.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&V(U),Object.keys(me).length===0&&x.delete(J)}r.remove(U)}function V(U){const C=r.get(U);s.deleteTexture(C.__webglTexture);const J=U.source,me=x.get(J);delete me[C.__cacheKey],u.memory.textures--}function ue(U){const C=r.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let ve=0;ve<C.__webglFramebuffer[me].length;ve++)s.deleteFramebuffer(C.__webglFramebuffer[me][ve]);else s.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)s.deleteFramebuffer(C.__webglFramebuffer[me]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const J=U.textures;for(let me=0,ve=J.length;me<ve;me++){const ge=r.get(J[me]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),u.memory.textures--),r.remove(J[me])}r.remove(U)}let A=0;function L(){A=0}function te(){const U=A;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),A+=1,U}function X(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ce(U,C){const J=r.get(U);if(U.isVideoTexture&&Ke(U),U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){const me=U.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Le(J,U,C);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+C)}function ae(U,C){const J=r.get(U);if(U.version>0&&J.__version!==U.version){Le(J,U,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+C)}function q(U,C){const J=r.get(U);if(U.version>0&&J.__version!==U.version){Le(J,U,C);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+C)}function K(U,C){const J=r.get(U);if(U.version>0&&J.__version!==U.version){Z(J,U,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+C)}const z={[Qh]:s.REPEAT,[ns]:s.CLAMP_TO_EDGE,[Jh]:s.MIRRORED_REPEAT},he={[oi]:s.NEAREST,[vx]:s.NEAREST_MIPMAP_NEAREST,[xl]:s.NEAREST_MIPMAP_LINEAR,[vi]:s.LINEAR,[nh]:s.LINEAR_MIPMAP_NEAREST,[is]:s.LINEAR_MIPMAP_LINEAR},re={[Mx]:s.NEVER,[bx]:s.ALWAYS,[Ex]:s.LESS,[h_]:s.LEQUAL,[wx]:s.EQUAL,[Rx]:s.GEQUAL,[Tx]:s.GREATER,[Ax]:s.NOTEQUAL};function k(U,C){if(C.type===Yi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===vi||C.magFilter===nh||C.magFilter===xl||C.magFilter===is||C.minFilter===vi||C.minFilter===nh||C.minFilter===xl||C.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,z[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,z[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,z[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,he[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,he[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,re[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===oi||C.minFilter!==xl&&C.minFilter!==is||C.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function le(U,C){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",O));const me=C.source;let ve=x.get(me);ve===void 0&&(ve={},x.set(me,ve));const ge=X(C);if(ge!==U.__cacheKey){ve[ge]===void 0&&(ve[ge]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,J=!0),ve[ge].usedTimes++;const je=ve[U.__cacheKey];je!==void 0&&(ve[U.__cacheKey].usedTimes--,je.usedTimes===0&&V(C)),U.__cacheKey=ge,U.__webglTexture=ve[ge].texture}return J}function Le(U,C,J){let me=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(me=s.TEXTURE_3D);const ve=le(U,C),ge=C.source;t.bindTexture(me,U.__webglTexture,s.TEXTURE0+J);const je=r.get(ge);if(ge.version!==je.__version||ve===!0){t.activeTexture(s.TEXTURE0+J);const ne=Rt.getPrimaries(Rt.workingColorSpace),pe=C.colorSpace===Cr?null:Rt.getPrimaries(C.colorSpace),ot=C.colorSpace===Cr||ne===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let _e=M(C.image,!1,o.maxTextureSize);_e=xt(C,_e);const Ie=l.convert(C.format,C.colorSpace),it=l.convert(C.type);let Ze=T(C.internalFormat,Ie,it,C.colorSpace,C.isVideoTexture);k(me,C);let Be;const gt=C.mipmaps,ct=C.isVideoTexture!==!0,At=je.__version===void 0||ve===!0,W=ge.dataReady,Ue=P(C,_e);if(C.isDepthTexture)Ze=R(C.format===uo,C.type),At&&(ct?t.texStorage2D(s.TEXTURE_2D,1,Ze,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Ie,it,null));else if(C.isDataTexture)if(gt.length>0){ct&&At&&t.texStorage2D(s.TEXTURE_2D,Ue,Ze,gt[0].width,gt[0].height);for(let de=0,xe=gt.length;de<xe;de++)Be=gt[de],ct?W&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,Ie,it,Be.data):t.texImage2D(s.TEXTURE_2D,de,Ze,Be.width,Be.height,0,Ie,it,Be.data);C.generateMipmaps=!1}else ct?(At&&t.texStorage2D(s.TEXTURE_2D,Ue,Ze,_e.width,_e.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e.width,_e.height,Ie,it,_e.data)):t.texImage2D(s.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Ie,it,_e.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ct&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Ze,gt[0].width,gt[0].height,_e.depth);for(let de=0,xe=gt.length;de<xe;de++)if(Be=gt[de],C.format!==xi)if(Ie!==null)if(ct){if(W)if(C.layerUpdates.size>0){const Ne=Eg(Be.width,Be.height,C.format,C.type);for(const Oe of C.layerUpdates){const _t=Be.data.subarray(Oe*Ne/Be.data.BYTES_PER_ELEMENT,(Oe+1)*Ne/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Oe,Be.width,Be.height,1,Ie,_t,0,0)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Be.width,Be.height,_e.depth,Ie,Be.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,Ze,Be.width,Be.height,_e.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Be.width,Be.height,_e.depth,Ie,it,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,Ze,Be.width,Be.height,_e.depth,0,Ie,it,Be.data)}else{ct&&At&&t.texStorage2D(s.TEXTURE_2D,Ue,Ze,gt[0].width,gt[0].height);for(let de=0,xe=gt.length;de<xe;de++)Be=gt[de],C.format!==xi?Ie!==null?ct?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,Ie,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,de,Ze,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?W&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,Ie,it,Be.data):t.texImage2D(s.TEXTURE_2D,de,Ze,Be.width,Be.height,0,Ie,it,Be.data)}else if(C.isDataArrayTexture)if(ct){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Ze,_e.width,_e.height,_e.depth),W)if(C.layerUpdates.size>0){const de=Eg(_e.width,_e.height,C.format,C.type);for(const xe of C.layerUpdates){const Ne=_e.data.subarray(xe*de/_e.data.BYTES_PER_ELEMENT,(xe+1)*de/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,_e.width,_e.height,1,Ie,it,Ne)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ie,it,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ze,_e.width,_e.height,_e.depth,0,Ie,it,_e.data);else if(C.isData3DTexture)ct?(At&&t.texStorage3D(s.TEXTURE_3D,Ue,Ze,_e.width,_e.height,_e.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ie,it,_e.data)):t.texImage3D(s.TEXTURE_3D,0,Ze,_e.width,_e.height,_e.depth,0,Ie,it,_e.data);else if(C.isFramebufferTexture){if(At)if(ct)t.texStorage2D(s.TEXTURE_2D,Ue,Ze,_e.width,_e.height);else{let de=_e.width,xe=_e.height;for(let Ne=0;Ne<Ue;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,Ze,de,xe,0,Ie,it,null),de>>=1,xe>>=1}}else if(gt.length>0){if(ct&&At){const de=Je(gt[0]);t.texStorage2D(s.TEXTURE_2D,Ue,Ze,de.width,de.height)}for(let de=0,xe=gt.length;de<xe;de++)Be=gt[de],ct?W&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Ie,it,Be):t.texImage2D(s.TEXTURE_2D,de,Ze,Ie,it,Be);C.generateMipmaps=!1}else if(ct){if(At){const de=Je(_e);t.texStorage2D(s.TEXTURE_2D,Ue,Ze,de.width,de.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,it,_e)}else t.texImage2D(s.TEXTURE_2D,0,Ze,Ie,it,_e);_(C)&&v(me),je.__version=ge.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Z(U,C,J){if(C.image.length!==6)return;const me=le(U,C),ve=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+J);const ge=r.get(ve);if(ve.version!==ge.__version||me===!0){t.activeTexture(s.TEXTURE0+J);const je=Rt.getPrimaries(Rt.workingColorSpace),ne=C.colorSpace===Cr?null:Rt.getPrimaries(C.colorSpace),pe=C.colorSpace===Cr||je===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const ot=C.isCompressedTexture||C.image[0].isCompressedTexture,_e=C.image[0]&&C.image[0].isDataTexture,Ie=[];for(let xe=0;xe<6;xe++)!ot&&!_e?Ie[xe]=M(C.image[xe],!0,o.maxCubemapSize):Ie[xe]=_e?C.image[xe].image:C.image[xe],Ie[xe]=xt(C,Ie[xe]);const it=Ie[0],Ze=l.convert(C.format,C.colorSpace),Be=l.convert(C.type),gt=T(C.internalFormat,Ze,Be,C.colorSpace),ct=C.isVideoTexture!==!0,At=ge.__version===void 0||me===!0,W=ve.dataReady;let Ue=P(C,it);k(s.TEXTURE_CUBE_MAP,C);let de;if(ot){ct&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,gt,it.width,it.height);for(let xe=0;xe<6;xe++){de=Ie[xe].mipmaps;for(let Ne=0;Ne<de.length;Ne++){const Oe=de[Ne];C.format!==xi?Ze!==null?ct?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,Oe.width,Oe.height,Ze,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,gt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,Oe.width,Oe.height,Ze,Be,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,gt,Oe.width,Oe.height,0,Ze,Be,Oe.data)}}}else{if(de=C.mipmaps,ct&&At){de.length>0&&Ue++;const xe=Je(Ie[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,gt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(_e){ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ie[xe].width,Ie[xe].height,Ze,Be,Ie[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Ie[xe].width,Ie[xe].height,0,Ze,Be,Ie[xe].data);for(let Ne=0;Ne<de.length;Ne++){const _t=de[Ne].image[xe].image;ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,_t.width,_t.height,Ze,Be,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,gt,_t.width,_t.height,0,Ze,Be,_t.data)}}else{ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ze,Be,Ie[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Ze,Be,Ie[xe]);for(let Ne=0;Ne<de.length;Ne++){const Oe=de[Ne];ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,Ze,Be,Oe.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,gt,Ze,Be,Oe.image[xe])}}}_(C)&&v(s.TEXTURE_CUBE_MAP),ge.__version=ve.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function fe(U,C,J,me,ve,ge){const je=l.convert(J.format,J.colorSpace),ne=l.convert(J.type),pe=T(J.internalFormat,je,ne,J.colorSpace);if(!r.get(C).__hasExternalTextures){const _e=Math.max(1,C.width>>ge),Ie=Math.max(1,C.height>>ge);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,ge,pe,_e,Ie,C.depth,0,je,ne,null):t.texImage2D(ve,ge,pe,_e,Ie,0,je,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),dt(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ve,r.get(J).__webglTexture,0,ht(C)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ve,r.get(J).__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(U,C,J){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){const me=C.depthTexture,ve=me&&me.isDepthTexture?me.type:null,ge=R(C.stencilBuffer,ve),je=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=ht(C);dt(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,ge,C.width,C.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,ge,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ge,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,je,s.RENDERBUFFER,U)}else{const me=C.textures;for(let ve=0;ve<me.length;ve++){const ge=me[ve],je=l.convert(ge.format,ge.colorSpace),ne=l.convert(ge.type),pe=T(ge.internalFormat,je,ne,ge.colorSpace),ot=ht(C);J&&dt(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,pe,C.width,C.height):dt(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,pe,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,pe,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ce(C.depthTexture,0);const me=r.get(C.depthTexture).__webglTexture,ve=ht(C);if(C.depthTexture.format===io)dt(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(C.depthTexture.format===uo)dt(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function be(U){const C=r.get(U),J=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const me=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),me){const ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),C.__depthDisposeCallback=ve}C.__boundDepthTexture=me}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Me(C.__webglFramebuffer,U)}else if(J){C.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[me]),C.__webglDepthbuffer[me]===void 0)C.__webglDepthbuffer[me]=s.createRenderbuffer(),ye(C.__webglDepthbuffer[me],U,!1);else{const ve=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ye(C.__webglDepthbuffer,U,!1);else{const me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(U,C,J){const me=r.get(U);C!==void 0&&fe(me.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&be(U)}function $e(U){const C=U.texture,J=r.get(U),me=r.get(C);U.addEventListener("dispose",I);const ve=U.textures,ge=U.isWebGLCubeRenderTarget===!0,je=ve.length>1;if(je||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=C.version,u.memory.textures++),ge){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let pe=0;pe<C.mipmaps.length;pe++)J.__webglFramebuffer[ne][pe]=s.createFramebuffer()}else J.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)J.__webglFramebuffer[ne]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(je)for(let ne=0,pe=ve.length;ne<pe;ne++){const ot=r.get(ve[ne]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),u.memory.textures++)}if(U.samples>0&&dt(U)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<ve.length;ne++){const pe=ve[ne];J.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);const ot=l.convert(pe.format,pe.colorSpace),_e=l.convert(pe.type),Ie=T(pe.internalFormat,ot,_e,pe.colorSpace,U.isXRRenderTarget===!0),it=ht(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Ie,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),k(s.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps&&C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)fe(J.__webglFramebuffer[ne][pe],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe);else fe(J.__webglFramebuffer[ne],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(C)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let ne=0,pe=ve.length;ne<pe;ne++){const ot=ve[ne],_e=r.get(ot);t.bindTexture(s.TEXTURE_2D,_e.__webglTexture),k(s.TEXTURE_2D,ot),fe(J.__webglFramebuffer,U,ot,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,0),_(ot)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ne=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,me.__webglTexture),k(ne,C),C.mipmaps&&C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)fe(J.__webglFramebuffer[pe],U,C,s.COLOR_ATTACHMENT0,ne,pe);else fe(J.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,ne,0);_(C)&&v(ne),t.unbindTexture()}U.depthBuffer&&be(U)}function st(U){const C=U.textures;for(let J=0,me=C.length;J<me;J++){const ve=C[J];if(_(ve)){const ge=U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,je=r.get(ve).__webglTexture;t.bindTexture(ge,je),v(ge),t.unbindTexture()}}}const ut=[],G=[];function Bt(U){if(U.samples>0){if(dt(U)===!1){const C=U.textures,J=U.width,me=U.height;let ve=s.COLOR_BUFFER_BIT;const ge=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,je=r.get(U),ne=C.length>1;if(ne)for(let pe=0;pe<C.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let pe=0;pe<C.length;pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,je.__webglColorRenderbuffer[pe]);const ot=r.get(C[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,J,me,0,0,J,me,ve,s.NEAREST),f===!0&&(ut.length=0,G.length=0,ut.push(s.COLOR_ATTACHMENT0+pe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ut.push(ge),G.push(ge),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let pe=0;pe<C.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,je.__webglColorRenderbuffer[pe]);const ot=r.get(C[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,ot,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&f){const C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function ht(U){return Math.min(o.maxSamples,U.samples)}function dt(U){const C=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ke(U){const C=u.render.frame;m.get(U)!==C&&(m.set(U,C),U.update())}function xt(U,C){const J=U.colorSpace,me=U.format,ve=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==Dr&&J!==Cr&&(Rt.getTransfer(J)===Ft?(me!==xi||ve!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(d.width=U.naturalWidth||U.width,d.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(d.width=U.displayWidth,d.height=U.displayHeight):(d.width=U.width,d.height=U.height),d}this.allocateTextureUnit=te,this.resetTextureUnits=L,this.setTexture2D=ce,this.setTexture2DArray=ae,this.setTexture3D=q,this.setTextureCube=K,this.rebindTextures=Pe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=dt}function Yw(s,e){function t(r,o=Cr){let l;const u=Rt.getTransfer(o);if(r===Zi)return s.UNSIGNED_BYTE;if(r===Ud)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Fd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===i_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===t_)return s.BYTE;if(r===n_)return s.SHORT;if(r===aa)return s.UNSIGNED_SHORT;if(r===Id)return s.INT;if(r===ss)return s.UNSIGNED_INT;if(r===Yi)return s.FLOAT;if(r===ua)return s.HALF_FLOAT;if(r===r_)return s.ALPHA;if(r===s_)return s.RGB;if(r===xi)return s.RGBA;if(r===o_)return s.LUMINANCE;if(r===a_)return s.LUMINANCE_ALPHA;if(r===io)return s.DEPTH_COMPONENT;if(r===uo)return s.DEPTH_STENCIL;if(r===l_)return s.RED;if(r===Od)return s.RED_INTEGER;if(r===c_)return s.RG;if(r===kd)return s.RG_INTEGER;if(r===zd)return s.RGBA_INTEGER;if(r===Zl||r===Ql||r===Jl||r===ec)if(u===Ft)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Zl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Zl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ec)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ed||r===td||r===nd||r===id)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===ed)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===td)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===id)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rd||r===sd||r===od)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===rd||r===sd)return u===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===od)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ad||r===ld||r===cd||r===ud||r===hd||r===dd||r===fd||r===pd||r===md||r===gd||r===_d||r===vd||r===xd||r===yd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===ad)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ld)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ud)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===md)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_d)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yd)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tc||r===Sd||r===Md)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===tc)return u===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Md)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===u_||r===Ed||r===wd||r===Td)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===tc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Ed)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Td)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===co?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class $w extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ki extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kw={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const h=this._targetRay,f=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const M of e.hand.values()){const _=t.getJointPose(M,r),v=this._getHandJoint(d,M);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}const m=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],x=m.position.distanceTo(g.position),S=.02,E=.005;d.inputState.pinching&&x>S+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&x<=S-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Kw)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Ki;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qw=`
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

}`;class Jw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Bn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Qi({vertexShader:Zw,fragmentShader:Qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new fa(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e1 extends as{constructor(e,t){super();const r=this;let o=null,l=1,u=null,h="local-floor",f=1,d=null,m=null,g=null,x=null,S=null,E=null;const M=new Jw,_=t.getContextAttributes();let v=null,T=null;const R=[],P=[],O=new at;let I=null;const D=new zn;D.layers.enable(1),D.viewport=new Wt;const V=new zn;V.layers.enable(2),V.viewport=new Wt;const ue=[D,V],A=new $w;A.layers.enable(1),A.layers.enable(2);let L=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=R[Z];return fe===void 0&&(fe=new Ph,R[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=R[Z];return fe===void 0&&(fe=new Ph,R[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=R[Z];return fe===void 0&&(fe=new Ph,R[Z]=fe),fe.getHandSpace()};function X(Z){const fe=P.indexOf(Z.inputSource);if(fe===-1)return;const ye=R[fe];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,d||u),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ce(){o.removeEventListener("select",X),o.removeEventListener("selectstart",X),o.removeEventListener("selectend",X),o.removeEventListener("squeeze",X),o.removeEventListener("squeezestart",X),o.removeEventListener("squeezeend",X),o.removeEventListener("end",ce),o.removeEventListener("inputsourceschange",ae);for(let Z=0;Z<R.length;Z++){const fe=P[Z];fe!==null&&(P[Z]=null,R[Z].disconnect(fe))}L=null,te=null,M.reset(),e.setRenderTarget(v),S=null,x=null,g=null,o=null,T=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(Z){d=Z},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",X),o.addEventListener("selectstart",X),o.addEventListener("selectend",X),o.addEventListener("squeeze",X),o.addEventListener("squeezestart",X),o.addEventListener("squeezeend",X),o.addEventListener("end",ce),o.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(O),o.renderState.layers===void 0){const fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),T=new os(S.framebufferWidth,S.framebufferHeight,{format:xi,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let fe=null,ye=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?uo:io,ye=_.stencil?co:ss);const be={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:l};g=new XRWebGLBinding(o,t),x=g.createProjectionLayer(be),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),T=new os(x.textureWidth,x.textureHeight,{format:xi,type:Zi,depthTexture:new E_(x.textureWidth,x.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),d=null,u=await o.requestReferenceSpace(h),Le.setContext(o),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ae(Z){for(let fe=0;fe<Z.removed.length;fe++){const ye=Z.removed[fe],Me=P.indexOf(ye);Me>=0&&(P[Me]=null,R[Me].disconnect(ye))}for(let fe=0;fe<Z.added.length;fe++){const ye=Z.added[fe];let Me=P.indexOf(ye);if(Me===-1){for(let Pe=0;Pe<R.length;Pe++)if(Pe>=P.length){P.push(ye),Me=Pe;break}else if(P[Pe]===null){P[Pe]=ye,Me=Pe;break}if(Me===-1)break}const be=R[Me];be&&be.connect(ye)}}const q=new H,K=new H;function z(Z,fe,ye){q.setFromMatrixPosition(fe.matrixWorld),K.setFromMatrixPosition(ye.matrixWorld);const Me=q.distanceTo(K),be=fe.projectionMatrix.elements,Pe=ye.projectionMatrix.elements,$e=be[14]/(be[10]-1),st=be[14]/(be[10]+1),ut=(be[9]+1)/be[5],G=(be[9]-1)/be[5],Bt=(be[8]-1)/be[0],ht=(Pe[8]+1)/Pe[0],dt=$e*Bt,Ke=$e*ht,xt=Me/(-Bt+ht),Je=xt*-Bt;if(fe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Je),Z.translateZ(xt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),be[10]===-1)Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const U=$e+xt,C=st+xt,J=dt-Je,me=Ke+(Me-Je),ve=ut*st/C*U,ge=G*st/C*U;Z.projectionMatrix.makePerspective(J,me,ve,ge,U,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function he(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let fe=Z.near,ye=Z.far;M.texture!==null&&(M.depthNear>0&&(fe=M.depthNear),M.depthFar>0&&(ye=M.depthFar)),A.near=V.near=D.near=fe,A.far=V.far=D.far=ye,(L!==A.near||te!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,te=A.far);const Me=Z.parent,be=A.cameras;he(A,Me);for(let Pe=0;Pe<be.length;Pe++)he(be[Pe],Me);be.length===2?z(A,D,V):A.projectionMatrix.copy(D.projectionMatrix),re(Z,A,Me)};function re(Z,fe,ye){ye===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=la*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&S===null))return f},this.setFoveation=function(Z){f=Z,x!==null&&(x.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)};let k=null;function le(Z,fe){if(m=fe.getViewerPose(d||u),E=fe,m!==null){const ye=m.views;S!==null&&(e.setRenderTargetFramebuffer(T,S.framebuffer),e.setRenderTarget(T));let Me=!1;ye.length!==A.cameras.length&&(A.cameras.length=0,Me=!0);for(let Pe=0;Pe<ye.length;Pe++){const $e=ye[Pe];let st=null;if(S!==null)st=S.getViewport($e);else{const G=g.getViewSubImage(x,$e);st=G.viewport,Pe===0&&(e.setRenderTargetTextures(T,G.colorTexture,x.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(T))}let ut=ue[Pe];ut===void 0&&(ut=new zn,ut.layers.enable(Pe),ut.viewport=new Wt,ue[Pe]=ut),ut.matrix.fromArray($e.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray($e.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(st.x,st.y,st.width,st.height),Pe===0&&(A.matrix.copy(ut.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Me===!0&&A.cameras.push(ut)}const be=o.enabledFeatures;if(be&&be.includes("depth-sensing")){const Pe=g.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&M.init(e,Pe,o.renderState)}}for(let ye=0;ye<R.length;ye++){const Me=P[ye],be=R[ye];Me!==null&&be!==void 0&&be.update(Me,fe,d||u)}k&&k(Z,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Le=new S_;Le.setAnimationLoop(le),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}}const Qr=new ai,t1=new Ot;function n1(s,e){function t(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function r(_,v){v.color.getRGB(_.fogColor.value,v_(s)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function o(_,v,T,R,P){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(_,v):v.isMeshToonMaterial?(l(_,v),g(_,v)):v.isMeshPhongMaterial?(l(_,v),m(_,v)):v.isMeshStandardMaterial?(l(_,v),x(_,v),v.isMeshPhysicalMaterial&&S(_,v,P)):v.isMeshMatcapMaterial?(l(_,v),E(_,v)):v.isMeshDepthMaterial?l(_,v):v.isMeshDistanceMaterial?(l(_,v),M(_,v)):v.isMeshNormalMaterial?l(_,v):v.isLineBasicMaterial?(u(_,v),v.isLineDashedMaterial&&h(_,v)):v.isPointsMaterial?f(_,v,T,R):v.isSpriteMaterial?d(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,t(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===Cn&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,t(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===Cn&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,t(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,t(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);const T=e.get(v),R=T.envMap,P=T.envMapRotation;R&&(_.envMap.value=R,Qr.copy(P),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),_.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(Qr)),_.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,_.aoMapTransform))}function u(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform))}function h(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function f(_,v,T,R){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*T,_.scale.value=R*.5,v.map&&(_.map.value=v.map,t(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function d(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function m(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function g(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function x(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function S(_,v,T){_.ior.value=v.ior,v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Cn&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,_.specularIntensityMapTransform))}function E(_,v){v.matcap&&(_.matcap.value=v.matcap)}function M(_,v){const T=e.get(v).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function i1(s,e,t,r){let o={},l={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(T,R){const P=R.program;r.uniformBlockBinding(T,P)}function d(T,R){let P=o[T.id];P===void 0&&(E(T),P=m(T),o[T.id]=P,T.addEventListener("dispose",_));const O=R.program;r.updateUBOMapping(T,O);const I=e.render.frame;l[T.id]!==I&&(x(T),l[T.id]=I)}function m(T){const R=g();T.__bindingPointIndex=R;const P=s.createBuffer(),O=T.__size,I=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,O,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,R,P),P}function g(){for(let T=0;T<h;T++)if(u.indexOf(T)===-1)return u.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(T){const R=o[T.id],P=T.uniforms,O=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let I=0,D=P.length;I<D;I++){const V=Array.isArray(P[I])?P[I]:[P[I]];for(let ue=0,A=V.length;ue<A;ue++){const L=V[ue];if(S(L,I,ue,O)===!0){const te=L.__offset,X=Array.isArray(L.value)?L.value:[L.value];let ce=0;for(let ae=0;ae<X.length;ae++){const q=X[ae],K=M(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,te+ce,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,ce),ce+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,te,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(T,R,P,O){const I=T.value,D=R+"_"+P;if(O[D]===void 0)return typeof I=="number"||typeof I=="boolean"?O[D]=I:O[D]=I.clone(),!0;{const V=O[D];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return O[D]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function E(T){const R=T.uniforms;let P=0;const O=16;for(let D=0,V=R.length;D<V;D++){const ue=Array.isArray(R[D])?R[D]:[R[D]];for(let A=0,L=ue.length;A<L;A++){const te=ue[A],X=Array.isArray(te.value)?te.value:[te.value];for(let ce=0,ae=X.length;ce<ae;ce++){const q=X[ce],K=M(q),z=P%O,he=z%K.boundary,re=z+he;P+=he,re!==0&&O-re<K.storage&&(P+=O-re),te.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=P,P+=K.storage}}}const I=P%O;return I>0&&(P+=O-I),T.__size=P,T.__cache={},this}function M(T){const R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=48,R.storage=48):T.isMatrix4?(R.boundary=64,R.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),R}function _(T){const R=T.target;R.removeEventListener("dispose",_);const P=u.indexOf(R.__bindingPointIndex);u.splice(P,1),s.deleteBuffer(o[R.id]),delete o[R.id],delete l[R.id]}function v(){for(const T in o)s.deleteBuffer(o[T]);u=[],o={},l={}}return{bind:f,update:d,dispose:v}}class Xd{constructor(e={}){const{canvas:t=Wx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=u;const S=new Uint32Array(4),E=new Int32Array(4);let M=null,_=null;const v=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ri,this.toneMapping=Lr,this.toneMappingExposure=1;const R=this;let P=!1,O=0,I=0,D=null,V=-1,ue=null;const A=new Wt,L=new Wt;let te=null;const X=new Qe(0);let ce=0,ae=t.width,q=t.height,K=1,z=null,he=null;const re=new Wt(0,0,ae,q),k=new Wt(0,0,ae,q);let le=!1;const Le=new jd;let Z=!1,fe=!1;const ye=new Ot,Me=new Ot,be=new H,Pe=new Wt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function ut(){return D===null?K:1}let G=r;function Bt(N,Y){return t.getContext(N,Y)}try{const N={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ld}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),G===null){const Y="webgl2";if(G=Bt(Y,N),G===null)throw Bt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ht,dt,Ke,xt,Je,U,C,J,me,ve,ge,je,ne,pe,ot,_e,Ie,it,Ze,Be,gt,ct,At,W;function Ue(){ht=new cE(G),ht.init(),ct=new Yw(G,ht),dt=new iE(G,ht,e,ct),Ke=new Ww(G),dt.reverseDepthBuffer&&Ke.buffers.depth.setReversed(!0),xt=new dE(G),Je=new Pw,U=new qw(G,ht,Ke,Je,dt,ct,xt),C=new sE(R),J=new lE(R),me=new xy(G),At=new tE(G,me),ve=new uE(G,me,xt,At),ge=new pE(G,ve,me,xt),Ze=new fE(G,dt,U),_e=new rE(Je),je=new Cw(R,C,J,ht,dt,At,_e),ne=new n1(R,Je),pe=new Nw,ot=new kw(ht),it=new eE(R,C,J,Ke,ge,x,f),Ie=new Gw(R,ge,dt),W=new i1(G,xt,dt,Ke),Be=new nE(G,ht,xt),gt=new hE(G,ht,xt),xt.programs=je.programs,R.capabilities=dt,R.extensions=ht,R.properties=Je,R.renderLists=pe,R.shadowMap=Ie,R.state=Ke,R.info=xt}Ue();const de=new e1(R,G);this.xr=de,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const N=ht.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ht.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(N){N!==void 0&&(K=N,this.setSize(ae,q,!1))},this.getSize=function(N){return N.set(ae,q)},this.setSize=function(N,Y,ie=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=N,q=Y,t.width=Math.floor(N*K),t.height=Math.floor(Y*K),ie===!0&&(t.style.width=N+"px",t.style.height=Y+"px"),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(ae*K,q*K).floor()},this.setDrawingBufferSize=function(N,Y,ie){ae=N,q=Y,K=ie,t.width=Math.floor(N*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,N,Y)},this.getCurrentViewport=function(N){return N.copy(A)},this.getViewport=function(N){return N.copy(re)},this.setViewport=function(N,Y,ie,se){N.isVector4?re.set(N.x,N.y,N.z,N.w):re.set(N,Y,ie,se),Ke.viewport(A.copy(re).multiplyScalar(K).round())},this.getScissor=function(N){return N.copy(k)},this.setScissor=function(N,Y,ie,se){N.isVector4?k.set(N.x,N.y,N.z,N.w):k.set(N,Y,ie,se),Ke.scissor(L.copy(k).multiplyScalar(K).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(N){Ke.setScissorTest(le=N)},this.setOpaqueSort=function(N){z=N},this.setTransparentSort=function(N){he=N},this.getClearColor=function(N){return N.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(N=!0,Y=!0,ie=!0){let se=0;if(N){let $=!1;if(D!==null){const Re=D.texture.format;$=Re===zd||Re===kd||Re===Od}if($){const Re=D.texture.type,Fe=Re===Zi||Re===ss||Re===aa||Re===co||Re===Ud||Re===Fd,Ce=it.getClearColor(),Xe=it.getClearAlpha(),nt=Ce.r,rt=Ce.g,qe=Ce.b;Fe?(S[0]=nt,S[1]=rt,S[2]=qe,S[3]=Xe,G.clearBufferuiv(G.COLOR,0,S)):(E[0]=nt,E[1]=rt,E[2]=qe,E[3]=Xe,G.clearBufferiv(G.COLOR,0,E))}else se|=G.COLOR_BUFFER_BIT}Y&&(se|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ie&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),pe.dispose(),ot.dispose(),Je.dispose(),C.dispose(),J.dispose(),ge.dispose(),At.dispose(),W.dispose(),je.dispose(),de.dispose(),de.removeEventListener("sessionstart",er),de.removeEventListener("sessionend",ls),Hn.stop()};function xe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const N=xt.autoReset,Y=Ie.enabled,ie=Ie.autoUpdate,se=Ie.needsUpdate,$=Ie.type;Ue(),xt.autoReset=N,Ie.enabled=Y,Ie.autoUpdate=ie,Ie.needsUpdate=se,Ie.type=$}function Oe(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function _t(N){const Y=N.target;Y.removeEventListener("dispose",_t),Ht(Y)}function Ht(N){dn(N),Je.remove(N)}function dn(N){const Y=Je.get(N).programs;Y!==void 0&&(Y.forEach(function(ie){je.releaseProgram(ie)}),N.isShaderMaterial&&je.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,ie,se,$,Re){Y===null&&(Y=$e);const Fe=$.isMesh&&$.matrixWorld.determinant()<0,Ce=Pi(N,Y,ie,se,$);Ke.setMaterial(se,Fe);let Xe=ie.index,nt=1;if(se.wireframe===!0){if(Xe=ve.getWireframeAttribute(ie),Xe===void 0)return;nt=2}const rt=ie.drawRange,qe=ie.attributes.position;let Tt=rt.start*nt,Ct=(rt.start+rt.count)*nt;Re!==null&&(Tt=Math.max(Tt,Re.start*nt),Ct=Math.min(Ct,(Re.start+Re.count)*nt)),Xe!==null?(Tt=Math.max(Tt,0),Ct=Math.min(Ct,Xe.count)):qe!=null&&(Tt=Math.max(Tt,0),Ct=Math.min(Ct,qe.count));const Lt=Ct-Tt;if(Lt<0||Lt===1/0)return;At.setup($,se,Ce,ie,Xe);let kt,Mt=Be;if(Xe!==null&&(kt=me.get(Xe),Mt=gt,Mt.setIndex(kt)),$.isMesh)se.wireframe===!0?(Ke.setLineWidth(se.wireframeLinewidth*ut()),Mt.setMode(G.LINES)):Mt.setMode(G.TRIANGLES);else if($.isLine){let He=se.linewidth;He===void 0&&(He=1),Ke.setLineWidth(He*ut()),$.isLineSegments?Mt.setMode(G.LINES):$.isLineLoop?Mt.setMode(G.LINE_LOOP):Mt.setMode(G.LINE_STRIP)}else $.isPoints?Mt.setMode(G.POINTS):$.isSprite&&Mt.setMode(G.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Mt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Mt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const He=$._multiDrawStarts,Kt=$._multiDrawCounts,Et=$._multiDrawCount,Vn=Xe?me.get(Xe).bytesPerElement:1,li=Je.get(se).currentProgram.getUniforms();for(let on=0;on<Et;on++)li.setValue(G,"_gl_DrawID",on),Mt.render(He[on]/Vn,Kt[on])}else if($.isInstancedMesh)Mt.renderInstances(Tt,Lt,$.count);else if(ie.isInstancedBufferGeometry){const He=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Kt=Math.min(ie.instanceCount,He);Mt.renderInstances(Tt,Lt,Kt)}else Mt.render(Tt,Lt)};function vt(N,Y,ie){N.transparent===!0&&N.side===Ai&&N.forceSinglePass===!1?(N.side=Cn,N.needsUpdate=!0,us(N,Y,ie),N.side=Nr,N.needsUpdate=!0,us(N,Y,ie),N.side=Ai):us(N,Y,ie)}this.compile=function(N,Y,ie=null){ie===null&&(ie=N),_=ot.get(ie),_.init(Y),T.push(_),ie.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),N!==ie&&N.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights();const se=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Re=$.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){const Ce=Re[Fe];vt(Ce,ie,$),se.add(Ce)}else vt(Re,ie,$),se.add(Re)}),T.pop(),_=null,se},this.compileAsync=function(N,Y,ie=null){const se=this.compile(N,Y,ie);return new Promise($=>{function Re(){if(se.forEach(function(Fe){Je.get(Fe).currentProgram.isReady()&&se.delete(Fe)}),se.size===0){$(N);return}setTimeout(Re,10)}ht.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let sn=null;function $n(N){sn&&sn(N)}function er(){Hn.stop()}function ls(){Hn.start()}const Hn=new S_;Hn.setAnimationLoop($n),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(N){sn=N,de.setAnimationLoop(N),N===null?Hn.stop():Hn.start()},de.addEventListener("sessionstart",er),de.addEventListener("sessionend",ls),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),N.isScene===!0&&N.onBeforeRender(R,N,Y,D),_=ot.get(N,T.length),_.init(Y),T.push(_),Me.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Le.setFromProjectionMatrix(Me),fe=this.localClippingEnabled,Z=_e.init(this.clippingPlanes,fe),M=pe.get(N,v.length),M.init(),v.push(M),de.enabled===!0&&de.isPresenting===!0){const Re=R.xr.getDepthSensingMesh();Re!==null&&go(Re,Y,-1/0,R.sortObjects)}go(N,Y,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(z,he),st=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,st&&it.addToRenderList(M,N),this.info.render.frame++,Z===!0&&_e.beginShadows();const ie=_.state.shadowsArray;Ie.render(ie,N,Y),Z===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=M.opaque,$=M.transmissive;if(_.setupLights(),Y.isArrayCamera){const Re=Y.cameras;if($.length>0)for(let Fe=0,Ce=Re.length;Fe<Ce;Fe++){const Xe=Re[Fe];Ir(se,$,N,Xe)}st&&it.render(N);for(let Fe=0,Ce=Re.length;Fe<Ce;Fe++){const Xe=Re[Fe];tr(M,N,Xe,Xe.viewport)}}else $.length>0&&Ir(se,$,N,Y),st&&it.render(N),tr(M,N,Y);D!==null&&(U.updateMultisampleRenderTarget(D),U.updateRenderTargetMipmap(D)),N.isScene===!0&&N.onAfterRender(R,N,Y),At.resetDefaultState(),V=-1,ue=null,T.pop(),T.length>0?(_=T[T.length-1],Z===!0&&_e.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function go(N,Y,ie,se){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)_.pushLight(N),N.castShadow&&_.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Le.intersectsSprite(N)){se&&Pe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Me);const Fe=ge.update(N),Ce=N.material;Ce.visible&&M.push(N,Fe,Ce,ie,Pe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Le.intersectsObject(N))){const Fe=ge.update(N),Ce=N.material;if(se&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Pe.copy(N.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Pe.copy(Fe.boundingSphere.center)),Pe.applyMatrix4(N.matrixWorld).applyMatrix4(Me)),Array.isArray(Ce)){const Xe=Fe.groups;for(let nt=0,rt=Xe.length;nt<rt;nt++){const qe=Xe[nt],Tt=Ce[qe.materialIndex];Tt&&Tt.visible&&M.push(N,Fe,Tt,ie,Pe.z,qe)}}else Ce.visible&&M.push(N,Fe,Ce,ie,Pe.z,null)}}const Re=N.children;for(let Fe=0,Ce=Re.length;Fe<Ce;Fe++)go(Re[Fe],Y,ie,se)}function tr(N,Y,ie,se){const $=N.opaque,Re=N.transmissive,Fe=N.transparent;_.setupLightsView(ie),Z===!0&&_e.setGlobalState(R.clippingPlanes,ie),se&&Ke.viewport(A.copy(se)),$.length>0&&Ci($,Y,ie),Re.length>0&&Ci(Re,Y,ie),Fe.length>0&&Ci(Fe,Y,ie),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Ir(N,Y,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[se.id]===void 0&&(_.state.transmissionRenderTarget[se.id]=new os(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?ua:Zi,minFilter:is,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));const Re=_.state.transmissionRenderTarget[se.id],Fe=se.viewport||A;Re.setSize(Fe.z,Fe.w);const Ce=R.getRenderTarget();R.setRenderTarget(Re),R.getClearColor(X),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),st&&it.render(ie);const Xe=R.toneMapping;R.toneMapping=Lr;const nt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),_.setupLightsView(se),Z===!0&&_e.setGlobalState(R.clippingPlanes,se),Ci(N,ie,se),U.updateMultisampleRenderTarget(Re),U.updateRenderTargetMipmap(Re),ht.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let qe=0,Tt=Y.length;qe<Tt;qe++){const Ct=Y[qe],Lt=Ct.object,kt=Ct.geometry,Mt=Ct.material,He=Ct.group;if(Mt.side===Ai&&Lt.layers.test(se.layers)){const Kt=Mt.side;Mt.side=Cn,Mt.needsUpdate=!0,cs(Lt,ie,se,kt,Mt,He),Mt.side=Kt,Mt.needsUpdate=!0,rt=!0}}rt===!0&&(U.updateMultisampleRenderTarget(Re),U.updateRenderTargetMipmap(Re))}R.setRenderTarget(Ce),R.setClearColor(X,ce),nt!==void 0&&(se.viewport=nt),R.toneMapping=Xe}function Ci(N,Y,ie){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Re=N.length;$<Re;$++){const Fe=N[$],Ce=Fe.object,Xe=Fe.geometry,nt=se===null?Fe.material:se,rt=Fe.group;Ce.layers.test(ie.layers)&&cs(Ce,Y,ie,Xe,nt,rt)}}function cs(N,Y,ie,se,$,Re){N.onBeforeRender(R,Y,ie,se,$,Re),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(R,Y,ie,se,N,Re),$.transparent===!0&&$.side===Ai&&$.forceSinglePass===!1?($.side=Cn,$.needsUpdate=!0,R.renderBufferDirect(ie,Y,se,$,N,Re),$.side=Nr,$.needsUpdate=!0,R.renderBufferDirect(ie,Y,se,$,N,Re),$.side=Ai):R.renderBufferDirect(ie,Y,se,$,N,Re),N.onAfterRender(R,Y,ie,se,$,Re)}function us(N,Y,ie){Y.isScene!==!0&&(Y=$e);const se=Je.get(N),$=_.state.lights,Re=_.state.shadowsArray,Fe=$.state.version,Ce=je.getParameters(N,$.state,Re,Y,ie),Xe=je.getProgramCacheKey(Ce);let nt=se.programs;se.environment=N.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(N.isMeshStandardMaterial?J:C).get(N.envMap||se.environment),se.envMapRotation=se.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,nt===void 0&&(N.addEventListener("dispose",_t),nt=new Map,se.programs=nt);let rt=nt.get(Xe);if(rt!==void 0){if(se.currentProgram===rt&&se.lightsStateVersion===Fe)return ma(N,Ce),rt}else Ce.uniforms=je.getUniforms(N),N.onBeforeCompile(Ce,R),rt=je.acquireProgram(Ce,Xe),nt.set(Xe,rt),se.uniforms=Ce.uniforms;const qe=se.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qe.clippingPlanes=_e.uniform),ma(N,Ce),se.needsLights=_a(N),se.lightsStateVersion=Fe,se.needsLights&&(qe.ambientLightColor.value=$.state.ambient,qe.lightProbe.value=$.state.probe,qe.directionalLights.value=$.state.directional,qe.directionalLightShadows.value=$.state.directionalShadow,qe.spotLights.value=$.state.spot,qe.spotLightShadows.value=$.state.spotShadow,qe.rectAreaLights.value=$.state.rectArea,qe.ltc_1.value=$.state.rectAreaLTC1,qe.ltc_2.value=$.state.rectAreaLTC2,qe.pointLights.value=$.state.point,qe.pointLightShadows.value=$.state.pointShadow,qe.hemisphereLights.value=$.state.hemi,qe.directionalShadowMap.value=$.state.directionalShadowMap,qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qe.spotShadowMap.value=$.state.spotShadowMap,qe.spotLightMatrix.value=$.state.spotLightMatrix,qe.spotLightMap.value=$.state.spotLightMap,qe.pointShadowMap.value=$.state.pointShadowMap,qe.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=rt,se.uniformsList=null,rt}function pa(N){if(N.uniformsList===null){const Y=N.currentProgram.getUniforms();N.uniformsList=ic.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function ma(N,Y){const ie=Je.get(N);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Pi(N,Y,ie,se,$){Y.isScene!==!0&&(Y=$e),U.resetTextureUnits();const Re=Y.fog,Fe=se.isMeshStandardMaterial?Y.environment:null,Ce=D===null?R.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Dr,Xe=(se.isMeshStandardMaterial?J:C).get(se.envMap||Fe),nt=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,rt=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),qe=!!ie.morphAttributes.position,Tt=!!ie.morphAttributes.normal,Ct=!!ie.morphAttributes.color;let Lt=Lr;se.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Lt=R.toneMapping);const kt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Mt=kt!==void 0?kt.length:0,He=Je.get(se),Kt=_.state.lights;if(Z===!0&&(fe===!0||N!==ue)){const _n=N===ue&&se.id===V;_e.setState(se,N,_n)}let Et=!1;se.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Kt.state.version||He.outputColorSpace!==Ce||$.isBatchedMesh&&He.batching===!1||!$.isBatchedMesh&&He.batching===!0||$.isBatchedMesh&&He.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&He.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&He.instancing===!1||!$.isInstancedMesh&&He.instancing===!0||$.isSkinnedMesh&&He.skinning===!1||!$.isSkinnedMesh&&He.skinning===!0||$.isInstancedMesh&&He.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&He.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&He.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&He.instancingMorph===!1&&$.morphTexture!==null||He.envMap!==Xe||se.fog===!0&&He.fog!==Re||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==_e.numPlanes||He.numIntersection!==_e.numIntersection)||He.vertexAlphas!==nt||He.vertexTangents!==rt||He.morphTargets!==qe||He.morphNormals!==Tt||He.morphColors!==Ct||He.toneMapping!==Lt||He.morphTargetsCount!==Mt)&&(Et=!0):(Et=!0,He.__version=se.version);let Vn=He.currentProgram;Et===!0&&(Vn=us(se,Y,$));let li=!1,on=!1,Li=!1;const Nt=Vn.getUniforms(),yi=He.uniforms;if(Ke.useProgram(Vn.program)&&(li=!0,on=!0,Li=!0),se.id!==V&&(V=se.id,on=!0),li||ue!==N){dt.reverseDepthBuffer?(ye.copy(N.projectionMatrix),qx(ye),Yx(ye),Nt.setValue(G,"projectionMatrix",ye)):Nt.setValue(G,"projectionMatrix",N.projectionMatrix),Nt.setValue(G,"viewMatrix",N.matrixWorldInverse);const _n=Nt.map.cameraPosition;_n!==void 0&&_n.setValue(G,be.setFromMatrixPosition(N.matrixWorld)),dt.logarithmicDepthBuffer&&Nt.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Nt.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),ue!==N&&(ue=N,on=!0,Li=!0)}if($.isSkinnedMesh){Nt.setOptional(G,$,"bindMatrix"),Nt.setOptional(G,$,"bindMatrixInverse");const _n=$.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Nt.setValue(G,"boneTexture",_n.boneTexture,U))}$.isBatchedMesh&&(Nt.setOptional(G,$,"batchingTexture"),Nt.setValue(G,"batchingTexture",$._matricesTexture,U),Nt.setOptional(G,$,"batchingIdTexture"),Nt.setValue(G,"batchingIdTexture",$._indirectTexture,U),Nt.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Nt.setValue(G,"batchingColorTexture",$._colorsTexture,U));const _o=ie.morphAttributes;if((_o.position!==void 0||_o.normal!==void 0||_o.color!==void 0)&&Ze.update($,ie,Vn),(on||He.receiveShadow!==$.receiveShadow)&&(He.receiveShadow=$.receiveShadow,Nt.setValue(G,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(yi.envMap.value=Xe,yi.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(yi.envMapIntensity.value=Y.environmentIntensity),on&&(Nt.setValue(G,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&ga(yi,Li),Re&&se.fog===!0&&ne.refreshFogUniforms(yi,Re),ne.refreshMaterialUniforms(yi,se,K,q,_.state.transmissionRenderTarget[N.id]),ic.upload(G,pa(He),yi,U)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(ic.upload(G,pa(He),yi,U),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Nt.setValue(G,"center",$.center),Nt.setValue(G,"modelViewMatrix",$.modelViewMatrix),Nt.setValue(G,"normalMatrix",$.normalMatrix),Nt.setValue(G,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const _n=se.uniformsGroups;for(let hs=0,vo=_n.length;hs<vo;hs++){const nr=_n[hs];W.update(nr,Vn),W.bind(nr,Vn)}}return Vn}function ga(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function _a(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(N,Y,ie){Je.get(N.texture).__webglTexture=Y,Je.get(N.depthTexture).__webglTexture=ie;const se=Je.get(N);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Y){const ie=Je.get(N);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,ie=0){D=N,O=Y,I=ie;let se=!0,$=null,Re=!1,Fe=!1;if(N){const Xe=Je.get(N);if(Xe.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(G.FRAMEBUFFER,null),se=!1;else if(Xe.__webglFramebuffer===void 0)U.setupRenderTarget(N);else if(Xe.__hasExternalTextures)U.rebindTextures(N,Je.get(N.texture).__webglTexture,Je.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const qe=N.depthTexture;if(Xe.__boundDepthTexture!==qe){if(qe!==null&&Je.has(qe)&&(N.width!==qe.image.width||N.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(N)}}const nt=N.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Fe=!0);const rt=Je.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(rt[Y])?$=rt[Y][ie]:$=rt[Y],Re=!0):N.samples>0&&U.useMultisampledRTT(N)===!1?$=Je.get(N).__webglMultisampledFramebuffer:Array.isArray(rt)?$=rt[ie]:$=rt,A.copy(N.viewport),L.copy(N.scissor),te=N.scissorTest}else A.copy(re).multiplyScalar(K).floor(),L.copy(k).multiplyScalar(K).floor(),te=le;if(Ke.bindFramebuffer(G.FRAMEBUFFER,$)&&se&&Ke.drawBuffers(N,$),Ke.viewport(A),Ke.scissor(L),Ke.setScissorTest(te),Re){const Xe=Je.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xe.__webglTexture,ie)}else if(Fe){const Xe=Je.get(N.texture),nt=Y||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.__webglTexture,ie||0,nt)}V=-1},this.readRenderTargetPixels=function(N,Y,ie,se,$,Re,Fe){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Je.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Ce){Ke.bindFramebuffer(G.FRAMEBUFFER,Ce);try{const Xe=N.texture,nt=Xe.format,rt=Xe.type;if(!dt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-se&&ie>=0&&ie<=N.height-$&&G.readPixels(Y,ie,se,$,ct.convert(nt),ct.convert(rt),Re)}finally{const Xe=D!==null?Je.get(D).__webglFramebuffer:null;Ke.bindFramebuffer(G.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(N,Y,ie,se,$,Re,Fe){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Je.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Ce){const Xe=N.texture,nt=Xe.format,rt=Xe.type;if(!dt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=N.width-se&&ie>=0&&ie<=N.height-$){Ke.bindFramebuffer(G.FRAMEBUFFER,Ce);const qe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,qe),G.bufferData(G.PIXEL_PACK_BUFFER,Re.byteLength,G.STREAM_READ),G.readPixels(Y,ie,se,$,ct.convert(nt),ct.convert(rt),0);const Tt=D!==null?Je.get(D).__webglFramebuffer:null;Ke.bindFramebuffer(G.FRAMEBUFFER,Tt);const Ct=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Xx(G,Ct,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,qe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Re),G.deleteBuffer(qe),G.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Y=null,ie=0){N.isTexture!==!0&&(nc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,N=arguments[1]);const se=Math.pow(2,-ie),$=Math.floor(N.image.width*se),Re=Math.floor(N.image.height*se),Fe=Y!==null?Y.x:0,Ce=Y!==null?Y.y:0;U.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,ie,0,0,Fe,Ce,$,Re),Ke.unbindTexture()},this.copyTextureToTexture=function(N,Y,ie=null,se=null,$=0){N.isTexture!==!0&&(nc("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,N=arguments[1],Y=arguments[2],$=arguments[3]||0,ie=null);let Re,Fe,Ce,Xe,nt,rt;ie!==null?(Re=ie.max.x-ie.min.x,Fe=ie.max.y-ie.min.y,Ce=ie.min.x,Xe=ie.min.y):(Re=N.image.width,Fe=N.image.height,Ce=0,Xe=0),se!==null?(nt=se.x,rt=se.y):(nt=0,rt=0);const qe=ct.convert(Y.format),Tt=ct.convert(Y.type);U.setTexture2D(Y,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);const Ct=G.getParameter(G.UNPACK_ROW_LENGTH),Lt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),kt=G.getParameter(G.UNPACK_SKIP_PIXELS),Mt=G.getParameter(G.UNPACK_SKIP_ROWS),He=G.getParameter(G.UNPACK_SKIP_IMAGES),Kt=N.isCompressedTexture?N.mipmaps[$]:N.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Kt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Kt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),G.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,$,nt,rt,Re,Fe,qe,Tt,Kt.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,$,nt,rt,Kt.width,Kt.height,qe,Kt.data):G.texSubImage2D(G.TEXTURE_2D,$,nt,rt,Re,Fe,qe,Tt,Kt),G.pixelStorei(G.UNPACK_ROW_LENGTH,Ct),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,kt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Mt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,He),$===0&&Y.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Ke.unbindTexture()},this.copyTextureToTexture3D=function(N,Y,ie=null,se=null,$=0){N.isTexture!==!0&&(nc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,se=arguments[1]||null,N=arguments[2],Y=arguments[3],$=arguments[4]||0);let Re,Fe,Ce,Xe,nt,rt,qe,Tt,Ct;const Lt=N.isCompressedTexture?N.mipmaps[$]:N.image;ie!==null?(Re=ie.max.x-ie.min.x,Fe=ie.max.y-ie.min.y,Ce=ie.max.z-ie.min.z,Xe=ie.min.x,nt=ie.min.y,rt=ie.min.z):(Re=Lt.width,Fe=Lt.height,Ce=Lt.depth,Xe=0,nt=0,rt=0),se!==null?(qe=se.x,Tt=se.y,Ct=se.z):(qe=0,Tt=0,Ct=0);const kt=ct.convert(Y.format),Mt=ct.convert(Y.type);let He;if(Y.isData3DTexture)U.setTexture3D(Y,0),He=G.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)U.setTexture2DArray(Y,0),He=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);const Kt=G.getParameter(G.UNPACK_ROW_LENGTH),Et=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Vn=G.getParameter(G.UNPACK_SKIP_PIXELS),li=G.getParameter(G.UNPACK_SKIP_ROWS),on=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Xe),G.pixelStorei(G.UNPACK_SKIP_ROWS,nt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,rt),N.isDataTexture||N.isData3DTexture?G.texSubImage3D(He,$,qe,Tt,Ct,Re,Fe,Ce,kt,Mt,Lt.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(He,$,qe,Tt,Ct,Re,Fe,Ce,kt,Lt.data):G.texSubImage3D(He,$,qe,Tt,Ct,Re,Fe,Ce,kt,Mt,Lt),G.pixelStorei(G.UNPACK_ROW_LENGTH,Kt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Vn),G.pixelStorei(G.UNPACK_SKIP_ROWS,li),G.pixelStorei(G.UNPACK_SKIP_IMAGES,on),$===0&&Y.generateMipmaps&&G.generateMipmap(He),Ke.unbindTexture()},this.initRenderTarget=function(N){Je.get(N).__webglFramebuffer===void 0&&U.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?U.setTextureCube(N,0):N.isData3DTexture?U.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?U.setTexture2DArray(N,0):U.setTexture2D(N,0),Ke.unbindTexture()},this.resetState=function(){O=0,I=0,D=null,Ke.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Hd?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===pc?"display-p3":"srgb"}}class gc extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rs extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uc=new H,hc=new H,wg=new Ot,ia=new da,Bl=new ha,Lh=new H,Tg=new H;class b_ extends tn{constructor(e=new qt,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)uc.fromBufferAttribute(t,o-1),hc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=uc.distanceTo(hc);e.setAttribute("lineDistance",new St(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Bl.copy(r.boundingSphere),Bl.applyMatrix4(o),Bl.radius+=l,e.ray.intersectsSphere(Bl)===!1)return;wg.copy(o).invert(),ia.copy(e.ray).applyMatrix4(wg);const h=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,d=this.isLineSegments?2:1,m=r.index,x=r.attributes.position;if(m!==null){const S=Math.max(0,u.start),E=Math.min(m.count,u.start+u.count);for(let M=S,_=E-1;M<_;M+=d){const v=m.getX(M),T=m.getX(M+1),R=Hl(this,e,ia,f,v,T);R&&t.push(R)}if(this.isLineLoop){const M=m.getX(E-1),_=m.getX(S),v=Hl(this,e,ia,f,M,_);v&&t.push(v)}}else{const S=Math.max(0,u.start),E=Math.min(x.count,u.start+u.count);for(let M=S,_=E-1;M<_;M+=d){const v=Hl(this,e,ia,f,M,M+1);v&&t.push(v)}if(this.isLineLoop){const M=Hl(this,e,ia,f,E-1,S);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function Hl(s,e,t,r,o,l){const u=s.geometry.attributes.position;if(uc.fromBufferAttribute(u,o),hc.fromBufferAttribute(u,l),t.distanceSqToSegment(uc,hc,Lh,Tg)>r)return;Lh.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Lh);if(!(f<e.near||f>e.far))return{distance:f,point:Tg.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Ag=new H,Rg=new H;class dc extends b_{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)Ag.fromBufferAttribute(t,o),Rg.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Ag.distanceTo(Rg);e.setAttribute("lineDistance",new St(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Js extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bg=new Ot,bd=new da,Vl=new ha,Gl=new H;class rc extends tn{constructor(e=new qt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Vl.copy(r.boundingSphere),Vl.applyMatrix4(o),Vl.radius+=l,e.ray.intersectsSphere(Vl)===!1)return;bg.copy(o).invert(),bd.copy(e.ray).applyMatrix4(bg);const h=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,d=r.index,g=r.attributes.position;if(d!==null){const x=Math.max(0,u.start),S=Math.min(d.count,u.start+u.count);for(let E=x,M=S;E<M;E++){const _=d.getX(E);Gl.fromBufferAttribute(g,_),Cg(Gl,_,f,o,e,t,this)}}else{const x=Math.max(0,u.start),S=Math.min(g.count,u.start+u.count);for(let E=x,M=S;E<M;E++)Gl.fromBufferAttribute(g,E),Cg(Gl,E,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function Cg(s,e,t,r,o,l,u){const h=bd.distanceSqToPoint(s);if(h<t){const f=new H;bd.closestPointToPoint(s,f),f.applyMatrix4(r);const d=o.ray.origin.distanceTo(f);if(d<o.near||d>o.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class qd extends qt{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];h(o),d(r),m(),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(l.slice(),3)),this.setAttribute("uv",new St(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function h(T){const R=new H,P=new H,O=new H;for(let I=0;I<t.length;I+=3)S(t[I+0],R),S(t[I+1],P),S(t[I+2],O),f(R,P,O,T)}function f(T,R,P,O){const I=O+1,D=[];for(let V=0;V<=I;V++){D[V]=[];const ue=T.clone().lerp(P,V/I),A=R.clone().lerp(P,V/I),L=I-V;for(let te=0;te<=L;te++)te===0&&V===I?D[V][te]=ue:D[V][te]=ue.clone().lerp(A,te/L)}for(let V=0;V<I;V++)for(let ue=0;ue<2*(I-V)-1;ue++){const A=Math.floor(ue/2);ue%2===0?(x(D[V][A+1]),x(D[V+1][A]),x(D[V][A])):(x(D[V][A+1]),x(D[V+1][A+1]),x(D[V+1][A]))}}function d(T){const R=new H;for(let P=0;P<l.length;P+=3)R.x=l[P+0],R.y=l[P+1],R.z=l[P+2],R.normalize().multiplyScalar(T),l[P+0]=R.x,l[P+1]=R.y,l[P+2]=R.z}function m(){const T=new H;for(let R=0;R<l.length;R+=3){T.x=l[R+0],T.y=l[R+1],T.z=l[R+2];const P=_(T)/2/Math.PI+.5,O=v(T)/Math.PI+.5;u.push(P,1-O)}E(),g()}function g(){for(let T=0;T<u.length;T+=6){const R=u[T+0],P=u[T+2],O=u[T+4],I=Math.max(R,P,O),D=Math.min(R,P,O);I>.9&&D<.1&&(R<.2&&(u[T+0]+=1),P<.2&&(u[T+2]+=1),O<.2&&(u[T+4]+=1))}}function x(T){l.push(T.x,T.y,T.z)}function S(T,R){const P=T*3;R.x=e[P+0],R.y=e[P+1],R.z=e[P+2]}function E(){const T=new H,R=new H,P=new H,O=new H,I=new at,D=new at,V=new at;for(let ue=0,A=0;ue<l.length;ue+=9,A+=6){T.set(l[ue+0],l[ue+1],l[ue+2]),R.set(l[ue+3],l[ue+4],l[ue+5]),P.set(l[ue+6],l[ue+7],l[ue+8]),I.set(u[A+0],u[A+1]),D.set(u[A+2],u[A+3]),V.set(u[A+4],u[A+5]),O.copy(T).add(R).add(P).divideScalar(3);const L=_(O);M(I,A+0,T,L),M(D,A+2,R,L),M(V,A+4,P,L)}}function M(T,R,P,O){O<0&&T.x===1&&(u[R]=T.x-1),P.x===0&&P.z===0&&(u[R]=O/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function v(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qd(e.vertices,e.indices,e.radius,e.details)}}const jl=new H,Wl=new H,Nh=new H,Xl=new si;class r1 extends qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const o=Math.pow(10,4),l=Math.cos(ro*t),u=e.getIndex(),h=e.getAttribute("position"),f=u?u.count:h.count,d=[0,0,0],m=["a","b","c"],g=new Array(3),x={},S=[];for(let E=0;E<f;E+=3){u?(d[0]=u.getX(E),d[1]=u.getX(E+1),d[2]=u.getX(E+2)):(d[0]=E,d[1]=E+1,d[2]=E+2);const{a:M,b:_,c:v}=Xl;if(M.fromBufferAttribute(h,d[0]),_.fromBufferAttribute(h,d[1]),v.fromBufferAttribute(h,d[2]),Xl.getNormal(Nh),g[0]=`${Math.round(M.x*o)},${Math.round(M.y*o)},${Math.round(M.z*o)}`,g[1]=`${Math.round(_.x*o)},${Math.round(_.y*o)},${Math.round(_.z*o)}`,g[2]=`${Math.round(v.x*o)},${Math.round(v.y*o)},${Math.round(v.z*o)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let T=0;T<3;T++){const R=(T+1)%3,P=g[T],O=g[R],I=Xl[m[T]],D=Xl[m[R]],V=`${P}_${O}`,ue=`${O}_${P}`;ue in x&&x[ue]?(Nh.dot(x[ue].normal)<=l&&(S.push(I.x,I.y,I.z),S.push(D.x,D.y,D.z)),x[ue]=null):V in x||(x[V]={index0:d[T],index1:d[R],normal:Nh.clone()})}}for(const E in x)if(x[E]){const{index0:M,index1:_}=x[E];jl.fromBufferAttribute(h,M),Wl.fromBufferAttribute(h,_),S.push(jl.x,jl.y,jl.z),S.push(Wl.x,Wl.y,Wl.z)}this.setAttribute("position",new St(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Yd extends qd{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yd(e.radius,e.detail)}}class $d extends qt{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const h=[],f=[],d=[],m=[];let g=e;const x=(t-e)/o,S=new H,E=new at;for(let M=0;M<=o;M++){for(let _=0;_<=r;_++){const v=l+_/r*u;S.x=g*Math.cos(v),S.y=g*Math.sin(v),f.push(S.x,S.y,S.z),d.push(0,0,1),E.x=(S.x/t+1)/2,E.y=(S.y/t+1)/2,m.push(E.x,E.y)}g+=x}for(let M=0;M<o;M++){const _=M*(r+1);for(let v=0;v<r;v++){const T=v+_,R=T,P=T+r+1,O=T+r+2,I=T+1;h.push(R,P,I),h.push(P,O,I)}}this.setIndex(h),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $d(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _c extends qt{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+h,Math.PI);let d=0;const m=[],g=new H,x=new H,S=[],E=[],M=[],_=[];for(let v=0;v<=r;v++){const T=[],R=v/r;let P=0;v===0&&u===0?P=.5/t:v===r&&f===Math.PI&&(P=-.5/t);for(let O=0;O<=t;O++){const I=O/t;g.x=-e*Math.cos(o+I*l)*Math.sin(u+R*h),g.y=e*Math.cos(u+R*h),g.z=e*Math.sin(o+I*l)*Math.sin(u+R*h),E.push(g.x,g.y,g.z),x.copy(g).normalize(),M.push(x.x,x.y,x.z),_.push(I+P,1-R),T.push(d++)}m.push(T)}for(let v=0;v<r;v++)for(let T=0;T<t;T++){const R=m[v][T+1],P=m[v][T],O=m[v+1][T],I=m[v+1][T+1];(v!==0||u>0)&&S.push(R,P,I),(v!==r-1||f<Math.PI)&&S.push(P,O,I)}this.setIndex(S),this.setAttribute("position",new St(E,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kd extends qt{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],h=[],f=[],d=[],m=new H,g=new H,x=new H;for(let S=0;S<=r;S++)for(let E=0;E<=o;E++){const M=E/o*l,_=S/r*Math.PI*2;g.x=(e+t*Math.cos(_))*Math.cos(M),g.y=(e+t*Math.cos(_))*Math.sin(M),g.z=t*Math.sin(_),h.push(g.x,g.y,g.z),m.x=e*Math.cos(M),m.y=e*Math.sin(M),x.subVectors(g,m).normalize(),f.push(x.x,x.y,x.z),d.push(E/o),d.push(S/r)}for(let S=1;S<=r;S++)for(let E=1;E<=o;E++){const M=(o+1)*S+E-1,_=(o+1)*(S-1)+E-1,v=(o+1)*(S-1)+E,T=(o+1)*S+E;u.push(M,_,T),u.push(_,v,T)}this.setIndex(u),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class eo extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bd,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class C_ extends eo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class s1 extends bi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qe(16777215),this.specular=new Qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bd,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Pg={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class o1{constructor(e,t,r){const o=this;let l=!1,u=0,h=0,f;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(m){h++,l===!1&&o.onStart!==void 0&&o.onStart(m,u,h),l=!0},this.itemEnd=function(m){u++,o.onProgress!==void 0&&o.onProgress(m,u,h),u===h&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(m){o.onError!==void 0&&o.onError(m)},this.resolveURL=function(m){return f?f(m):m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,g){return d.push(m,g),this},this.removeHandler=function(m){const g=d.indexOf(m);return g!==-1&&d.splice(g,2),this},this.getHandler=function(m){for(let g=0,x=d.length;g<x;g+=2){const S=d[g],E=d[g+1];if(S.global&&(S.lastIndex=0),S.test(m))return E}return null}}}const a1=new o1;class vc{constructor(e){this.manager=e!==void 0?e:a1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}vc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wi={};class l1 extends Error{constructor(e,t){super(e),this.response=t}}class P_ extends vc{constructor(e){super(e)}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=Pg.get(e);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:r,onError:o});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:r,onError:o});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),h=this.mimeType,f=this.responseType;fetch(u).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const m=Wi[e],g=d.body.getReader(),x=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),S=x?parseInt(x):0,E=S!==0;let M=0;const _=new ReadableStream({start(v){T();function T(){g.read().then(({done:R,value:P})=>{if(R)v.close();else{M+=P.byteLength;const O=new ProgressEvent("progress",{lengthComputable:E,loaded:M,total:S});for(let I=0,D=m.length;I<D;I++){const V=m[I];V.onProgress&&V.onProgress(O)}v.enqueue(P),T()}},R=>{v.error(R)})}}});return new Response(_)}else throw new l1(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(f){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(m=>new DOMParser().parseFromString(m,h));case"json":return d.json();default:if(h===void 0)return d.text();{const g=/charset="?([^;"\s]*)"?/i.exec(h),x=g&&g[1]?g[1].toLowerCase():void 0,S=new TextDecoder(x);return d.arrayBuffer().then(E=>S.decode(E))}}}).then(d=>{Pg.add(e,d);const m=Wi[e];delete Wi[e];for(let g=0,x=m.length;g<x;g++){const S=m[g];S.onLoad&&S.onLoad(d)}}).catch(d=>{const m=Wi[e];if(m===void 0)throw this.manager.itemError(e),d;delete Wi[e];for(let g=0,x=m.length;g<x;g++){const S=m[g];S.onError&&S.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class L_ extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class N_ extends L_{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Dh=new Ot,Lg=new H,Ng=new H;class c1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jd,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Lg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lg),Ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ng),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class u1 extends c1{constructor(){super(new M_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class D_ extends L_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new u1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class I_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Dg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Dg(){return performance.now()}const Ig=new Ot;class h1{constructor(e,t,r=0,o=1/0){this.ray=new da(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ig),this}intersectObject(e,t=!0,r=[]){return Cd(e,this,r,t),r.sort(Ug),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Cd(e[o],this,r,t);return r.sort(Ug),r}}function Ug(s,e){return s.distance-e.distance}function Cd(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,h=l.length;u<h;u++)Cd(l[u],e,t,!0)}}class Fg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(gn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class U_ extends dc{constructor(e=10,t=10,r=4473924,o=8947848){r=new Qe(r),o=new Qe(o);const l=t/2,u=e/t,h=e/2,f=[],d=[];for(let x=0,S=0,E=-h;x<=t;x++,E+=u){f.push(-h,0,E,h,0,E),f.push(E,0,-h,E,0,h);const M=x===l?r:o;M.toArray(d,S),S+=3,M.toArray(d,S),S+=3,M.toArray(d,S),S+=3,M.toArray(d,S),S+=3}const m=new qt;m.setAttribute("position",new St(f,3)),m.setAttribute("color",new St(d,3));const g=new rs({vertexColors:!0,toneMapped:!1});super(m,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class d1 extends as{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ld}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ld);function F_(s){const e=new gc,t=new Qi({side:Cn,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      varying vec3 vP;
      void main(){
        float y = vP.y * 0.5 + 0.5;
        vec3 floorC = vec3(0.02, 0.01, 0.07);
        vec3 midC   = vec3(0.30, 0.15, 0.80);
        vec3 horizon= vec3(0.95, 0.45, 0.70);
        vec3 topC   = vec3(0.10, 0.06, 0.32);
        vec3 c = mix(floorC, midC, smoothstep(0.0, 0.5, y));
        c = mix(c, horizon, smoothstep(0.42, 0.52, y) * (1.0 - smoothstep(0.52, 0.66, y)));
        c = mix(c, topC, smoothstep(0.6, 1.0, y));
        gl_FragColor = vec4(c, 1.0);
      }`});e.add(new en(new _c(50,48,24),t));const r=(u,h,f,d,m)=>{const g=new en(new fa(u,h),new ca({color:new Qe(f).multiplyScalar(d),side:Ai}));g.position.set(...m),g.lookAt(0,0,0),e.add(g)};r(18,6,"#ffffff",3.2,[-18,14,12]),r(5,26,"#ffb48a",3,[26,2,-4]),r(22,3,"#7f9bff",3.5,[0,8,-26]),r(10,10,"#ff8fc7",2,[-20,-6,-14]),r(14,4,"#ffffff",2,[10,24,6]);const o=new Ad(s),l=o.fromScene(e,.03);return o.dispose(),e.traverse(u=>{var h,f,d,m;(f=(h=u.geometry)==null?void 0:h.dispose)==null||f.call(h),(m=(d=u.material)==null?void 0:d.dispose)==null||m.call(d)}),l.texture}const f1=`
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
`;function p1({envMap:s,color:e=16777215,amp:t=.2,freq:r=.8,speed:o=.3,radius:l=1,seed:u=0}){const h={uTime:{value:0},uAmp:{value:t},uFreq:{value:r},uSpeed:{value:o},uSeed:{value:u}},f=new C_({color:e,metalness:1,roughness:.12,envMap:s,envMapIntensity:1.35,iridescence:1,iridescenceIOR:1.7,iridescenceThicknessRange:[180,520],clearcoat:1,clearcoatRoughness:.08});f.onBeforeCompile=m=>{m.uniforms=Object.assign(m.uniforms,h),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime; uniform float uAmp; uniform float uFreq; uniform float uSpeed; uniform float uSeed;
        ${f1}
        vec3 displace(vec3 p){
          float t = uTime * uSpeed + uSeed;
          float n = snoise(p * uFreq + vec3(t, t * 0.7, -t * 0.5));
          n += 0.2 * snoise(p * uFreq * 2.0 - vec3(t * 0.6));
          return p * (1.0 + uAmp * n);
        }`).replace("#include <beginnormal_vertex>",`
        vec3 nrm0 = normalize(position);
        vec3 tA = normalize(cross(nrm0, abs(nrm0.y) > 0.99 ? vec3(1.0,0.0,0.0) : vec3(0.0,1.0,0.0)));
        vec3 tB = normalize(cross(nrm0, tA));
        float e = 0.012;
        vec3 pc = displace(position);
        vec3 pa = displace(normalize(position + tA * e) * length(position));
        vec3 pb = displace(normalize(position + tB * e) * length(position));
        vec3 objectNormal = normalize(cross(pa - pc, pb - pc));
        if (dot(objectNormal, nrm0) < 0.0) objectNormal = -objectNormal;
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3( tangent.xyz );
        #endif`).replace("#include <begin_vertex>","vec3 transformed = pc;")},f.customProgramCacheKey=()=>"kinesis-liquid-metal";const d=new en(new Yd(l,48),f);return d.userData.uniforms=h,d}function m1({scrollRef:s}){const e=Te.useRef(null);return Te.useEffect(()=>{var te;const t=e.current;let r;try{r=new Xd({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),r.toneMapping=Dd,r.toneMappingExposure=1.05;const o=new gc,l=new zn(38,1,.1,100);l.position.set(0,0,11);const u=F_(r);o.environment=u;const h=new Ki;o.add(h);const d=[[4.4,.5,-1,1.9,.21,1,16777215],[1.2,-3.4,-4,1,.2,7,15326719],[-.4,-7.6,-2,1.7,.22,3,16777215],[-4.4,-12.5,-2.5,2,.2,11,16116223],[4.8,-16.5,-3,1.6,.21,5,16777215]].map(([X,ce,ae,q,K,z,he])=>{const re=p1({envMap:u,color:he,amp:K,radius:q,seed:z});return re.position.set(X,ce,ae),re.userData.base=new H(X,ce,ae),re.userData.phase=z,h.add(re),re}),m=new C_({color:16777215,metalness:1,roughness:.16,envMap:u,envMapIntensity:1.3,iridescence:1,iridescenceIOR:1.6,clearcoat:1}),g=[[1.5,2.9,-2.5,1.1,.16],[5.8,-4.6,-2.5,.8,.12],[-1.2,-10,-1.5,1.2,.17]].map(([X,ce,ae,q,K],z)=>{const he=new en(new Kd(q,K,48,120),m);return he.position.set(X,ce,ae),he.userData.base=new H(X,ce,ae),he.userData.spin=.12+z*.05,h.add(he),he}),x=240,S=new Float32Array(x*3);for(let X=0;X<x;X++)S[X*3]=(Math.random()-.5)*26,S[X*3+1]=-Math.random()*26+4,S[X*3+2]=-Math.random()*10-1;const E=new qt;E.setAttribute("position",new Pn(S,3));const M=new rc(E,new Js({color:13484031,size:.045,transparent:!0,opacity:.7,depthWrite:!1}));h.add(M);let _=1,v=1;const T=()=>{const X=t.clientWidth,ce=t.clientHeight;r.setSize(X,ce,!1),l.aspect=X/ce,l.updateProjectionMatrix(),_=Math.min(1,Math.max(.3,X/ce*.75)),v=X/ce<.8?.6:1};T(),window.addEventListener("resize",T);const R={x:0,y:0,tx:0,ty:0},P=X=>{R.tx=(X.clientX/window.innerWidth-.5)*2,R.ty=(X.clientY/window.innerHeight-.5)*2};window.addEventListener("pointermove",P);const O=(te=window.matchMedia)==null?void 0:te.call(window,"(prefers-reduced-motion: reduce)").matches,I=new I_;let D=0,V=0,ue=!0;const A=()=>{ue=!document.hidden};document.addEventListener("visibilitychange",A);const L=()=>{if(D=requestAnimationFrame(L),!ue)return;const X=I.getElapsedTime(),ce=(s==null?void 0:s.current)||0;V+=(ce-V)*.08;const ae=.0105;h.position.y=V*ae,R.x+=(R.tx-R.x)*.04,R.y+=(R.ty-R.y)*.04,l.position.x=R.x*.7,l.position.y=-R.y*.45,l.lookAt(0,0,0);for(const q of d){q.userData.uniforms.uTime.value=X;const K=q.userData.phase;q.position.x=q.userData.base.x*_+Math.sin(X*.25+K)*.5,q.position.y=q.userData.base.y+Math.cos(X*.21+K*1.3)*.45,q.scale.setScalar(v),q.rotation.y=X*.1+K,q.rotation.x=X*.06}for(const q of g)q.position.x=q.userData.base.x*_,q.scale.setScalar(v),q.rotation.x=X*q.userData.spin,q.rotation.y=X*q.userData.spin*.8,q.position.y=q.userData.base.y+Math.sin(X*.3+q.userData.spin*10)*.35;M.rotation.y=X*.012,r.render(o,l)};return O?(L(),cancelAnimationFrame(D)):L(),()=>{cancelAnimationFrame(D),window.removeEventListener("resize",T),window.removeEventListener("pointermove",P),document.removeEventListener("visibilitychange",A),d.forEach(X=>{X.geometry.dispose(),X.material.dispose()}),g.forEach(X=>X.geometry.dispose()),m.dispose(),E.dispose(),M.material.dispose(),u.dispose(),r.dispose()}},[]),w.jsx("canvas",{ref:e,className:"chrome-bg","aria-hidden":"true"})}const O_=s=>Math.min(1,Math.max(0,s)),hn=(s,e,t)=>O_((s-e)/(t-e)),An=s=>s*s*(3-2*s),g1=s=>1-Math.pow(1-s,3),Ih=[{name:"Base_Plate",size:[4.2,.18,3],pos:[0,0,0],explode:-.75,stress:.2,delay:0},{name:"Pillar_Left",size:[.3,1.6,.3],pos:[-1.5,.89,0],explode:-.1,stress:.58,delay:.1},{name:"Pillar_Right",size:[.3,1.6,.3],pos:[1.5,.89,0],explode:-.1,stress:.66,delay:.18},{name:"Center_Bracket",size:[1.1,.5,.5],pos:[0,.5,0],explode:.45,stress:.42,delay:.28},{name:"Top_Plate",size:[4,.14,2.8],pos:[0,1.78,0],explode:1.4,stress:.95,delay:.38}],ql=4,Ys=[[0,new Qe(1534432)],[.33,new Qe(2213849)],[.66,new Qe(16766011)],[1,new Qe(15022389)]],_1=(s,e)=>{s=O_(s);for(let t=1;t<Ys.length;t++)if(s<=Ys[t][0]){const[r,o]=Ys[t-1],[l,u]=Ys[t];return e.copy(o).lerp(u,(s-r)/(l-r))}return e.copy(Ys[Ys.length-1][1])},Og="explode the assembly";function v1({progressRef:s}){const e=Te.useRef(null),t=Te.useRef(null),r=Te.useRef(null);return Te.useEffect(()=>{var ce;const o=e.current,l=t.current,u=ae=>o.querySelector(`[data-k="${ae}"]`),h={pill:u("pill"),hand:u("hand"),peerA:u("peerA"),peerB:u("peerB"),stress:u("stress"),mass:u("mass"),safety:u("safety"),bar:u("bar"),ai:u("ai"),aiAgents:u("aiAgents"),collab:u("collab"),ar:u("ar"),vr:u("vr"),items:[...o.querySelectorAll("[data-tree]")]};let f;try{f=new Xd({canvas:l,antialias:!0,alpha:!0})}catch{return}f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.toneMapping=Dd;const d=new gc,m=F_(f);d.environment=m;const g=new zn(34,1,.1,60),x=new D_(16777215,1.4);x.position.set(-4,7,5),d.add(x),d.add(new N_(13484031,1707868,.6));const S=new U_(16,32,8019199,3022470);S.position.y=-.8,S.material.transparent=!0,S.material.opacity=.55,d.add(S);const E=new Ki;d.add(E);const M=new Qe,_=Ih.map((ae,q)=>{const K=new po(...ae.size,4,10,4),z=K.attributes.position.count,he=new Qe(q===ql?10258175:14209269),re=new Float32Array(z*3),k=new Float32Array(z*3),le=new Float32Array(z*3),[Le,Z]=ae.size;for(let be=0;be<z;be++){const Pe=K.attributes.position.getX(be),st=K.attributes.position.getY(be)/Z+.5;let ut=ae.stress*(.78+.32*(1-Math.abs(Pe)/(Le/2+.001)));Z>1&&(ut*=1.18-.55*st),_1(ut,M),k.set([M.r,M.g,M.b],be*3),M.copy(he).multiplyScalar(.82+.28*st),le.set([M.r,M.g,M.b],be*3)}re.set(le),K.setAttribute("color",new Pn(re,3));const fe=new eo({vertexColors:!0,metalness:.55,roughness:.28,envMap:m,envMapIntensity:1.1,emissive:q===ql?2759288:0}),ye=new en(K,fe),Me=new rs({color:15130623,transparent:!0,opacity:.28});return ye.add(new dc(new r1(K,20),Me)),ye.position.set(...ae.pos),E.add(ye),{spec:ae,mesh:ye,geo:K,colors:re,basis:le,heat:k,edgeMat:Me,mat:fe}}),v={w:1,h:1},T=()=>{v.w=l.clientWidth,v.h=l.clientHeight,f.setSize(v.w,v.h,!1),g.aspect=v.w/v.h,g.updateProjectionMatrix()};T();const R=new ResizeObserver(T);R.observe(l);const P=(ce=window.matchMedia)==null?void 0:ce.call(window,"(prefers-reduced-motion: reduce)").matches,O=new H;let I=0,D=0,V=-1,ue="",A=-1;const L=new I_,te=(ae,q,K,z,he=1)=>{ae.style.opacity=z,ae.style.transform=`translate3d(${q}px, ${K}px, 0) translate(-50%, -50%) scale(${he})`},X=()=>{D=requestAnimationFrame(X);const ae=L.getElapsedTime(),q=s.current||0;I+=(q-I)*(P?1:.075);const K=I,z=hn(K,0,.17),he=An(hn(K,.2,.27)),re=An(hn(K,.28,.34)),k=An(hn(K,.35,.4)),le=An(hn(K,.41,.47)),Le=An(hn(K,.46,.54))*(1-An(hn(K,.56,.62))),Z=An(hn(K,.62,.7))*(1-An(hn(K,.82,.9))),fe=An(hn(K,.62,.7)),ye=An(hn(K,.8,.88)),Me=An(hn(K,.18,.21))*(1-An(hn(K,.4,.43)));E.rotation.y=-.62+K*1.5+Math.sin(ae*.3)*.04,E.position.y=Math.sin(ae*.6)*.04+(1-z)*-.1;const be=1-.1*An(hn(K,.55,.75));g.position.set(5.6*be,3.5+K*.4,7.2*be),g.lookAt(0,.85,0);for(const U of _){const{spec:C,mesh:J}=U,me=g1(hn(z,C.delay,C.delay+.55));J.visible=me>.002,J.position.set(C.pos[0],C.pos[1]+C.explode*Le+(1-me)*3.6,C.pos[2]),J.rotation.set(0,0,0),J.scale.setScalar(1),U.edgeMat.opacity=.22+.2*me}const Pe=_[ql],$e=1-le;if(Pe.mesh.position.x+=.95*he*$e,Pe.mesh.position.z+=-.25*he*$e,Pe.mesh.scale.setScalar(1+.34*re*$e),Pe.mesh.rotation.y=k*Math.PI*.55*$e,Pe.edgeMat.opacity=.45+.4*Me,Math.abs(Z-V)>.002){V=Z;for(const U of _){const C=U.colors,J=U.basis,me=U.heat;for(let ve=0;ve<C.length;ve++)C[ve]=J[ve]+(me[ve]-J[ve])*Z;U.geo.attributes.color.needsUpdate=!0}}f.render(d,g);let st="";if(Me>.02){st=K<.275?"PINCH":K<.345?"FOUR FINGERS":"THUMB + INDEX";const U=K<.275?"MOVE":K<.345?"SCALE":"ROTATE";st=`${st}|${U}`}if(st!==ue&&(ue=st,st)){const[U,C]=st.split("|");h.pill.innerHTML=`<i></i>${U} <b>${C}</b>`}h.pill.style.opacity=Me,Pe.mesh.getWorldPosition(O),O.project(g);const ut=(O.x*.5+.5)*v.w,G=(-O.y*.5+.5)*v.h;h.hand.dataset.pinch=K<.345?"1":"0",te(h.hand,ut+18,G+8,Me,K>.28&&K<.345?1.35:1);const Bt=K>.2&&K<.9?ql:-1;Bt!==A&&(A=Bt,h.items.forEach((U,C)=>U.classList.toggle("is-selected",C===Bt))),h.items.forEach((U,C)=>{U.style.opacity=z>Ih[C].delay+.05?1:.25});const ht=hn(K,.4,.465),dt=Math.round(ht*Og.length);h.ai.textContent=dt?Og.slice(0,dt)+(ht<1&&Math.floor(ae*2)%2?"▏":""):"Say or type a command…",h.ai.dataset.empty=dt?"0":"1",h.aiAgents.style.opacity=An(hn(K,.47,.5))*(1-An(hn(K,.6,.64)));const Ke=Math.round(14+48*fe);h.stress.textContent=Ke,h.bar.style.transform=`scaleX(${Ke/100})`,h.mass.textContent=(3.2*(1+.34*re*$e*.3)).toFixed(2),h.safety.textContent=Ke<30?"SAFE":(Ke<55,"CAUTION"),h.safety.dataset.level=Ke<30?"safe":"caution",h.collab.dataset.on=ye>.4?"1":"0",h.collab.querySelector("em").textContent=ye>.4?"3 in room":"offline",h.ar.dataset.on=ye>.75?"1":"0",h.vr.dataset.on=ye>.9?"1":"0";const xt=v.w*.5,Je=v.h*.5;te(h.peerA,xt+Math.cos(ae*.7)*v.w*.26,Je-20+Math.sin(ae*.9)*v.h*.2,ye),te(h.peerB,xt+Math.cos(ae*.5+2.4)*v.w*.3,Je+30+Math.sin(ae*.6+1)*v.h*.22,ye)};return X(),P&&cancelAnimationFrame(D),()=>{cancelAnimationFrame(D),R.disconnect(),_.forEach(ae=>{ae.geo.dispose(),ae.mat.dispose(),ae.edgeMat.dispose()}),S.geometry.dispose(),S.material.dispose(),m.dispose(),f.dispose()}},[]),w.jsxs("div",{className:"stage glass",ref:e,"aria-hidden":"true",children:[w.jsxs("div",{className:"stage__bar",children:[w.jsxs("span",{className:"stage__dots",children:[w.jsx("i",{}),w.jsx("i",{}),w.jsx("i",{})]}),w.jsxs("span",{className:"stage__title",children:["KINESIS ",w.jsx("em",{children:"/ Spatial Workspace"})]}),w.jsxs("span",{className:"stage__badges",children:[w.jsx("span",{className:"stage__badge","data-k":"ar",children:"AR"}),w.jsx("span",{className:"stage__badge","data-k":"vr",children:"Quest 3S"})]})]}),w.jsxs("div",{className:"stage__body",ref:r,children:[w.jsxs("aside",{className:"stage__tree",children:[w.jsx("h4",{children:"Object tree"}),Ih.map(o=>w.jsxs("div",{className:"stage__node","data-tree":!0,children:[w.jsx("s",{}),o.name]},o.name))]}),w.jsxs("div",{className:"stage__viewport",children:[w.jsx("canvas",{ref:t}),w.jsx("div",{className:"stage__pill","data-k":"pill"}),w.jsx("div",{className:"stage__hand","data-k":"hand",children:w.jsx("i",{})}),w.jsxs("div",{className:"stage__peer stage__peer--a","data-k":"peerA",children:[w.jsx("svg",{viewBox:"0 0 16 16",children:w.jsx("path",{d:"M2 1.5 14 7l-5 1.6L7.2 14z"})}),w.jsx("span",{children:"Aarav"})]}),w.jsxs("div",{className:"stage__peer stage__peer--b","data-k":"peerB",children:[w.jsx("svg",{viewBox:"0 0 16 16",children:w.jsx("path",{d:"M2 1.5 14 7l-5 1.6L7.2 14z"})}),w.jsx("span",{children:"Meera"})]})]}),w.jsxs("aside",{className:"stage__side",children:[w.jsxs("div",{className:"stage__card",children:[w.jsx("h4",{children:"AI assistant"}),w.jsx("div",{className:"stage__input","data-k":"ai","data-empty":"1"}),w.jsxs("div",{className:"stage__agents","data-k":"aiAgents",children:[w.jsx("span",{children:"Design"}),w.jsx("span",{children:"Simulation"}),w.jsx("span",{children:"Analysis"})]})]}),w.jsxs("div",{className:"stage__card",children:[w.jsx("h4",{children:"Live simulation"}),w.jsxs("div",{className:"stage__metrics",children:[w.jsxs("div",{children:[w.jsx("small",{children:"Mass"}),w.jsxs("b",{children:[w.jsx("span",{"data-k":"mass",children:"3.20"})," kg"]})]}),w.jsxs("div",{children:[w.jsx("small",{children:"Stress"}),w.jsxs("b",{children:[w.jsx("span",{"data-k":"stress",children:"14"})," /100"]})]})]}),w.jsx("div",{className:"stage__meter",children:w.jsx("i",{"data-k":"bar"})}),w.jsxs("div",{className:"stage__safety",children:[w.jsx("small",{children:"Safety"}),w.jsx("b",{"data-k":"safety","data-level":"safe",children:"SAFE"})]})]}),w.jsxs("div",{className:"stage__card stage__collab","data-k":"collab","data-on":"0",children:[w.jsx("h4",{children:"Collaboration"}),w.jsxs("p",{children:["Room ",w.jsx("code",{children:"KINESIS-DEMO"})]}),w.jsx("em",{children:"offline"})]})]})]})]})}var kg="1.3.30";function k_(s,e,t){return Math.max(s,Math.min(e,t))}function x1(s,e,t){return(1-t)*s+t*e}function y1(s,e,t,r){return x1(s,e,1-Math.exp(-t*r))}function S1(s,e){return(s%e+e)%e}const M1=.05;var E1=class{constructor(){ze(this,"isRunning",!1);ze(this,"value",0);ze(this,"from",0);ze(this,"to",0);ze(this,"currentTime",0);ze(this,"lerp");ze(this,"duration");ze(this,"easing");ze(this,"onUpdate")}advance(s){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;const r=k_(0,this.currentTime/this.duration,1);e=r>=1;const o=e?1:this.easing(r);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=y1(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<M1&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:r,easing:o,onStart:l,onUpdate:u}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=r,this.easing=o,this.currentTime=0,this.isRunning=!0,l==null||l(),this.onUpdate=u}};function w1(s,e){let t;return function(...r){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,r)},e)}}var T1=class{constructor(s,e,{autoResize:t=!0,debounce:r=250}={}){ze(this,"wrapper");ze(this,"content");ze(this,"width",0);ze(this,"height",0);ze(this,"scrollHeight",0);ze(this,"scrollWidth",0);ze(this,"debouncedResize");ze(this,"wrapperResizeObserver");ze(this,"contentResizeObserver");ze(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ze(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ze(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=w1(this.resize,r),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,e;(s=this.wrapperResizeObserver)==null||s.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},z_=class{constructor(){ze(this,"events",{})}emit(s,...e){var r;const t=this.events[s]||[];for(let o=0,l=t.length;o<l;o++)(r=t[o])==null||r.call(t,...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(r=>e!==r)}}off(s,e){var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(r=>e!==r)}destroy(){this.events={}}};const A1=100/6,br={passive:!1};function zg(s,e){return s===1?A1:s===2?e:1}var R1=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){ze(this,"element");ze(this,"options");ze(this,"touchStart",{x:0,y:0});ze(this,"lastDelta",{x:0,y:0});ze(this,"window",{width:0,height:0});ze(this,"emitter",new z_);ze(this,"onTouchStart",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});ze(this,"onTouchMove",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,r=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:r,y:o},this.emitter.emit("scroll",{deltaX:r,deltaY:o,event:s})});ze(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});ze(this,"onWheel",s=>{let{deltaX:e,deltaY:t,deltaMode:r}=s;const o=zg(r,this.window.width),l=zg(r,this.window.height);e*=o,t*=l,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:s})});ze(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,br),this.element.addEventListener("touchstart",this.onTouchStart,br),this.element.addEventListener("touchmove",this.onTouchMove,br),this.element.addEventListener("touchend",this.onTouchEnd,br)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,br),this.element.removeEventListener("touchstart",this.onTouchStart,br),this.element.removeEventListener("touchmove",this.onTouchMove,br),this.element.removeEventListener("touchend",this.onTouchEnd,br)}};const Bg=s=>Math.min(1,1.001-2**(-10*s)),ra=new WeakMap;var b1=class B_{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:r=e,smoothWheel:o=!0,syncTouch:l=!1,syncTouchLerp:u=.075,touchInertiaExponent:h=1.7,duration:f,easing:d,lerp:m=.1,infinite:g=!1,orientation:x="vertical",gestureOrientation:S=x==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:M=1,autoResize:_=!0,prevent:v,virtualScroll:T,overscroll:R=!0,autoRaf:P=!1,anchors:O=!1,autoToggle:I=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:V=!1,naiveDimensions:ue=V,stopInertiaOnNavigate:A=!1,respectReducedMotion:L=!0}={}){ze(this,"_isScrolling",!1);ze(this,"_isStopped",!1);ze(this,"_isLocked",!1);ze(this,"_isManuallyLocked",!1);ze(this,"_preventNextNativeScrollEvent",!1);ze(this,"_resetVelocityTimeout",null);ze(this,"_rafId",null);ze(this,"_isDraggingSelection",!1);ze(this,"nestedInstances",new Set);ze(this,"_nestedSweepFrame",0);ze(this,"_adopter",null);ze(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ze(this,"isTouching");ze(this,"isIos");ze(this,"time",0);ze(this,"userData",{});ze(this,"lastVelocity",0);ze(this,"velocity",0);ze(this,"direction",0);ze(this,"options");ze(this,"targetScroll");ze(this,"animatedScroll");ze(this,"animate",new E1);ze(this,"emitter",new z_);ze(this,"dimensions");ze(this,"virtualScroll");ze(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});ze(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ze(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});ze(this,"onClick",e=>{const t=e.composedPath().filter(o=>o instanceof HTMLAnchorElement&&o.href).map(o=>new URL(o.href)),r=new URL(window.location.href);if(this.options.anchors){const o=t.find(l=>r.host===l.host&&r.pathname===l.pathname&&l.hash);if(o){const l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,u=decodeURIComponent(o.hash);this.scrollTo(u,l);return}}if(this.options.stopInertiaOnNavigate&&t.some(o=>r.host===o.host&&r.pathname!==o.pathname)){this.internalReset();return}});ze(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});ze(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:r,event:o}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:r,event:o}),o.ctrlKey||o.lenisStopPropagation)return;const l=o.type.includes("touch"),u=o.type.includes("wheel");if(l&&this.isIos&&(o.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(o)),this._isDraggingSelection)){o.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=o.type==="touchstart"||o.type==="touchmove";const h=t===0&&r===0;if(this.options.syncTouch&&l&&o.type==="touchstart"&&h&&!this.isStopped&&!this.isLocked){this.internalReset();return}const f=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&t===0,d=this.options.allowNestedScroll==="smooth";if(h||f&&!d)return;const m=Math.abs(t)>=Math.abs(r)?"horizontal":"vertical";if(this._adopter&&m!==(this.isHorizontal?"horizontal":"vertical"))return;let g=o.composedPath();g=g.slice(0,g.indexOf(this.rootElement));const x=this.options.prevent,S=P=>{var O,I,D,V,ue;return typeof x=="function"&&(x==null?void 0:x(P))||((O=P.hasAttribute)==null?void 0:O.call(P,"data-lenis-prevent"))||m==="vertical"&&((I=P.hasAttribute)==null?void 0:I.call(P,"data-lenis-prevent-vertical"))||m==="horizontal"&&((D=P.hasAttribute)==null?void 0:D.call(P,"data-lenis-prevent-horizontal"))||l&&((V=P.hasAttribute)==null?void 0:V.call(P,"data-lenis-prevent-touch"))||u&&((ue=P.hasAttribute)==null?void 0:ue.call(P,"data-lenis-prevent-wheel"))},E=g.find(P=>P instanceof HTMLElement&&(S(P)||this.options.allowNestedScroll&&this.hasNestedScroll(P,{deltaX:t,deltaY:r})));if(E){d&&(u&&this.options.smoothWheel||l&&this.options.syncTouch)&&!g.slice(g.indexOf(E)).some(P=>P instanceof HTMLElement&&S(P))&&this.isNestedAdoptable(E)&&this.adoptNestedScroller(E,e);return}if(f)return;const M=this.options.syncTouch&&l||this.options.smoothWheel&&u,_=!M&&o.type==="touchmove"&&!o.cancelable;if(this.isStopped||this.isLocked&&!_){o.cancelable&&o.preventDefault();return}if(!M){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),o.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation==="both"?v=Math.abs(r)>Math.abs(t)?r:t:this.options.gestureOrientation==="horizontal"&&(v=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(o.lenisStopPropagation=!0),o.cancelable&&o.preventDefault();const T=l&&this.options.syncTouch,R=l&&o.type==="touchend";R&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...T?{lerp:R?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ze(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ze(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const r of this.nestedInstances)r.time=t,r.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=kg,window.lenis||(window.lenis={}),window.lenis.version=kg,x==="horizontal"&&(window.lenis.horizontal=!0),l===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof f=="number"&&typeof d!="function"?d=Bg:typeof d=="function"&&typeof f!="number"&&(f=1),this.options={wrapper:e,content:t,eventsTarget:r,smoothWheel:o,syncTouch:l,syncTouchLerp:u,touchInertiaExponent:h,duration:f,easing:d,lerp:m,infinite:g,gestureOrientation:S,orientation:x,touchMultiplier:E,wheelMultiplier:M,autoResize:_,prevent:v,virtualScroll:T,overscroll:R,autoRaf:P,anchors:O,autoToggle:I,allowNestedScroll:D,naiveDimensions:ue,stopInertiaOnNavigate:A,respectReducedMotion:L},this.dimensions=new T1(e,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new R1(r,{touchMultiplier:E,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ra.set(this.rootElement,this)}static get(e){return ra.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ra.get(this.rootElement)===this&&ra.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const r=e.targetTouches[0]??e.changedTouches[0];if(!r)return!1;const o=t.getRangeAt(0).getClientRects();if(o.length===0)return!1;const l=o[0],u=o[o.length-1],h=40,f=Math.hypot(r.clientX-l.left,r.clientY-l.top)<=h,d=Math.hypot(r.clientX-u.right,r.clientY-u.bottom)<=h;return f||d}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:r=!1,lock:o=!1,programmatic:l=!0,lerp:u=l?this.options.lerp:void 0,duration:h=l?this.options.duration:void 0,easing:f=l?this.options.easing:void 0,onStart:d,onComplete:m,force:g=!1,userData:x}={}){if(this.prefersReducedMotion&&(l?r=!0:(u=1,h=void 0,f=void 0)),(this.isStopped||this._isLocked)&&!g)return;let S=e,E=t;if(typeof S=="string"&&["top","left","start","#"].includes(S))S=0;else if(typeof S=="string"&&["bottom","right","end"].includes(S))S=this.limit;else{let M=null;if(typeof S=="string"?(M=S.startsWith("#")?document.getElementById(S.slice(1)):document.querySelector(S),M||(S==="#top"?S=0:console.warn("Lenis: Target not found",S))):S instanceof Element&&(M=S),M){if(this.options.wrapper!==window){const O=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?O.left:O.top}const _=M.getBoundingClientRect(),v=getComputedStyle(M),T=this.isHorizontal?Number.parseFloat(v.scrollMarginLeft):Number.parseFloat(v.scrollMarginTop),R=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(R.scrollPaddingLeft):Number.parseFloat(R.scrollPaddingTop);S=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(T)?0:T)-(Number.isNaN(P)?0:P)}}if(typeof S=="number"){if(S+=E,this.options.infinite){if(l){this.targetScroll=this.animatedScroll=this.scroll;const M=S-this.animatedScroll;M>this.limit/2?S-=this.limit:M<-this.limit/2&&(S+=this.limit)}}else S=k_(0,S,this.limit);if(S===this.targetScroll){d==null||d(this),m==null||m(this);return}if(this.userData=x??{},r){this.animatedScroll=this.targetScroll=S,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}l||(this.targetScroll=S),typeof h=="number"&&typeof f!="function"?f=Bg:typeof f=="function"&&typeof h!="number"&&(h=1),this.animate.fromTo(this.animatedScroll,S,{duration:h,easing:f,lerp:u,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",d==null||d(this)},onUpdate:(M,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),l&&(this.targetScroll=M),_||this.emit(),_&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ra.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var d;const r=getComputedStyle(e),o=["auto","overlay","scroll"].includes(r.overflowX)&&e.scrollWidth>e.clientWidth,l=["auto","overlay","scroll"].includes(r.overflowY)&&e.scrollHeight>e.clientHeight,u=o&&!l?"horizontal":"vertical",h=(d=window.lenis)==null?void 0:d.horizontal,f=new B_({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:u,gestureOrientation:u,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});f._adopter=this,window.lenis&&(window.lenis.horizontal=h),this.nestedInstances.add(f),t.event.type.includes("touch")&&(f.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,f.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,f.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,f.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),f.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:r}){const o=Date.now();e._lenis||(e._lenis={});const l=e._lenis;let u,h,f,d,m,g,x,S,E,M;if(o-(l.time??0)>2e3){l.time=Date.now();const D=window.getComputedStyle(e);if(l.computedStyle=D,u=["auto","overlay","scroll"].includes(D.overflowX),h=["auto","overlay","scroll"].includes(D.overflowY),m=["auto"].includes(D.overscrollBehaviorX),g=["auto"].includes(D.overscrollBehaviorY),l.hasOverflowX=u,l.hasOverflowY=h,!(u||h))return!1;x=e.scrollWidth,S=e.scrollHeight,E=e.clientWidth,M=e.clientHeight,f=x>E,d=S>M,l.isScrollableX=f,l.isScrollableY=d,l.scrollWidth=x,l.scrollHeight=S,l.clientWidth=E,l.clientHeight=M,l.hasOverscrollBehaviorX=m,l.hasOverscrollBehaviorY=g}else f=l.isScrollableX,d=l.isScrollableY,u=l.hasOverflowX,h=l.hasOverflowY,x=l.scrollWidth,S=l.scrollHeight,E=l.clientWidth,M=l.clientHeight,m=l.hasOverscrollBehaviorX,g=l.hasOverscrollBehaviorY;if(!(u&&f||h&&d))return!1;const _=Math.abs(t)>=Math.abs(r)?"horizontal":"vertical";let v,T,R,P,O,I;if(_==="horizontal")v=Math.round(e.scrollLeft),T=x-E,R=t,P=u,O=f,I=m;else if(_==="vertical")v=Math.round(e.scrollTop),T=S-M,R=r,P=h,O=d,I=g;else return!1;return!I&&(v>=T||v<=0)?!0:(R>0?v<T:v>0)&&P&&O}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?S1(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function C1(s,e,t){Te.useEffect(()=>{var d;const r=s.current,o=e.current;if(!r||!o)return;const l=(d=window.matchMedia)==null?void 0:d.call(window,"(prefers-reduced-motion: reduce)").matches,u=new b1({wrapper:r,content:o,lerp:l?1:.075,wheelMultiplier:.95,touchMultiplier:1.4,smoothWheel:!l});r.__lenis=u,u.on("scroll",m=>t==null?void 0:t(m.scroll,m.velocity)),t==null||t(r.scrollTop,0);let h=0;const f=m=>{u.raf(m),h=requestAnimationFrame(f)};return h=requestAnimationFrame(f),()=>{cancelAnimationFrame(h),u.destroy(),delete r.__lenis}},[])}const Ji={width:26,height:26,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},P1=s=>w.jsxs("svg",{...Ji,...s,children:[w.jsx("path",{d:"M8 13V5.5a1.5 1.5 0 0 1 3 0V11"}),w.jsx("path",{d:"M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5"}),w.jsx("path",{d:"M14 10.5V5.5a1.5 1.5 0 0 1 3 0V13"}),w.jsx("path",{d:"M17 9.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.2a7 7 0 0 1-5.3-2.4L3.4 15.6a1.6 1.6 0 0 1 2.4-2.1L8 15.5"})]}),H_=s=>w.jsxs("svg",{...Ji,...s,children:[w.jsx("path",{d:"M12 2.5 3.5 7v10L12 21.5 20.5 17V7L12 2.5Z"}),w.jsx("path",{d:"M3.5 7 12 11.5 20.5 7"}),w.jsx("path",{d:"M12 11.5v10"})]}),V_=s=>w.jsxs("svg",{...Ji,...s,children:[w.jsx("path",{d:"M12 3v4M12 17v4M3 12h4M17 12h4"}),w.jsx("path",{d:"m6 6 2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"}),w.jsx("circle",{cx:"12",cy:"12",r:"2"})]}),G_=s=>w.jsx("svg",{...Ji,...s,children:w.jsx("path",{d:"M3 12h4l2.5-7 4 14 2.5-7H21"})}),j_=s=>w.jsxs("svg",{...Ji,...s,children:[w.jsx("circle",{cx:"9",cy:"8",r:"3.2"}),w.jsx("path",{d:"M2.8 20a6.2 6.2 0 0 1 12.4 0"}),w.jsx("circle",{cx:"17.5",cy:"9",r:"2.5"}),w.jsx("path",{d:"M17 14.2a5 5 0 0 1 4.2 5.3"})]}),W_=s=>w.jsx("svg",{...Ji,...s,children:w.jsx("path",{d:"M3 9.5A2.5 2.5 0 0 1 5.5 7h13A2.5 2.5 0 0 1 21 9.5v5a2.5 2.5 0 0 1-2.5 2.5h-3l-1.7-2.2a1.2 1.2 0 0 0-1.6 0L10.5 17h-5A2.5 2.5 0 0 1 3 14.5v-5Z"})}),Uh=s=>w.jsx("svg",{...Ji,width:16,height:16,strokeWidth:1.8,...s,children:w.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),L1=s=>w.jsxs("svg",{...Ji,...s,children:[w.jsx("path",{d:"M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"}),w.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),N1=s=>w.jsx("svg",{...Ji,width:16,height:16,strokeWidth:1.8,...s,children:w.jsx("path",{d:"M6 6l12 12M18 6 6 18"})}),D1=[{icon:P1,tag:"Gesture control",size:"a",title:"Reach in and move things",body:"A webcam is all you need. Pinch to move, open four fingers to scale, pose thumb and index to rotate. Hand tracking streams live into the workspace."},{icon:H_,tag:"3D workspace",size:"b",title:"Inspect any assembly",body:"Import OBJ or STL models, browse the object tree, explode assemblies, cut sections along any axis and measure between two points."},{icon:V_,tag:"AI assistant",size:"c",title:"Just say what you want",body:"Type or speak “make it 20% bigger”. Five specialised agents handle design, simulation, analysis, materials and docs."},{icon:G_,tag:"Live simulation",size:"c",title:"Feedback as you edit",body:"Mass, stress index and a safety rating update the moment a part changes, with a heatmap painted onto the model."},{icon:j_,tag:"Collaboration",size:"c",title:"Share one 3D session",body:"Join a room with a code. Selections and transforms sync in real time, with automatic reconnect."},{icon:W_,tag:"VR and AR",size:"wide",title:"Step inside the model",body:"Enter immersive VR on Quest 3S and use native hand tracking, or place the model on a real surface with your phone in augmented reality."}],I1=[{name:"Pinch + move",action:"MOVE",hint:"Grab a part and carry it"},{name:"Four fingers open",action:"SCALE",hint:"Spread to grow, close to shrink"},{name:"Thumb + index pose",action:"ROTATE",hint:"Turn it to any angle"}],Fh=[{k:"Import",title:"Bring in any model",body:"Import OBJ or STL, or open the sample assembly. Every part lands in an inspectable object tree."},{k:"Gestures",title:"Control it with your hands",body:"Pinch to move, open four fingers to scale, pose thumb and index to rotate. No controllers, just a webcam."},{k:"AI",title:"Or simply say it",body:"Type or speak a command like “explode the assembly”. Five AI agents route the request and the model responds."},{k:"Simulate",title:"Feel the stress as you edit",body:"Mass, stress index and safety update live, with a heatmap painted straight onto the geometry."},{k:"Share",title:"Share it. Step inside.",body:"Invite a teammate into the same room, then walk into the model on Quest 3S or place it on your desk in AR."}],Hg=["Gesture control","Spatial workspace","AI agents","Live simulation","Real-time collaboration","VR","AR","Quest 3S"],Vg=s=>Math.min(1,Math.max(0,s));function Gg({reverse:s}){const e=Hg.concat(Hg);return w.jsx("div",{className:`marquee__row ${s?"marquee__row--rev":""}`,children:w.jsx("div",{className:"marquee__track",children:e.concat(e).map((t,r)=>w.jsxs("span",{children:[t,w.jsx("i",{})]},r))})})}function U1({onLaunch:s}){const e=Te.useRef(null),t=Te.useRef(null),r=Te.useRef(null),o=Te.useRef(null),l=Te.useRef(null),u=Te.useRef(null),h=Te.useRef(0),f=Te.useRef(0),d=Te.useRef(0),[m,g]=Te.useState(0),x=Te.useCallback((M,_=0)=>{h.current=M;const v=e.current;if(!v)return;const T=v.clientHeight;if(r.current&&(r.current.style.transform=`translate3d(0, ${M*.28}px, 0)`,r.current.style.opacity=String(Vg(1-M/(T*.8)))),o.current){const P=Math.max(-8,Math.min(8,_*.35));o.current.style.transform=`skewX(${-P}deg)`}const R=l.current;if(R){const P=R.offsetHeight-T,O=Vg((M-R.offsetTop)/P);f.current=O,u.current&&(u.current.style.transform=`scaleY(${O})`);const I=Math.min(Fh.length-1,Math.floor(O*Fh.length));I!==d.current&&(d.current=I,g(I))}},[]);C1(e,t,x);const S=M=>_=>{_.preventDefault();const v=e.current,T=document.getElementById(M);v!=null&&v.__lenis&&T?v.__lenis.scrollTo(T,{offset:M==="showcase"?0:-24,duration:1.8}):T==null||T.scrollIntoView({behavior:"smooth"})},E=M=>{const _=M.currentTarget.getBoundingClientRect();M.currentTarget.style.setProperty("--mx",`${M.clientX-_.left}px`),M.currentTarget.style.setProperty("--my",`${M.clientY-_.top}px`)};return w.jsxs("div",{className:"home-root",children:[w.jsx(m1,{scrollRef:h}),w.jsx("div",{className:"home",ref:e,children:w.jsxs("div",{className:"home__inner",ref:t,children:[w.jsxs("header",{className:"home-nav glass",children:[w.jsx("div",{className:"brand-mark chrome-text",children:"Kinesis"}),w.jsxs("nav",{className:"home-nav__links",children:[w.jsx("a",{href:"#showcase",onClick:S("showcase"),children:"Watch it work"}),w.jsx("a",{href:"#features",onClick:S("features"),children:"Features"}),w.jsx("a",{href:"#gestures",onClick:S("gestures"),children:"Gestures"})]}),w.jsxs("button",{className:"cta cta--small",onClick:s,children:["Launch workspace ",w.jsx(Uh,{})]})]}),w.jsxs("section",{className:"hero",children:[w.jsxs("div",{className:"hero__copy",ref:r,children:[w.jsxs("p",{className:"hero__pill glass",children:[w.jsx("i",{}),"Spatial workspace · gestures · AI · VR/AR"]}),w.jsxs("h1",{className:"hero__title",children:[w.jsx("span",{className:"line",children:w.jsx("span",{children:"Design with"})}),w.jsx("span",{className:"line",children:w.jsx("span",{className:"chrome-text hero__title-em",children:"your hands."})})]}),w.jsx("p",{className:"hero__lead",children:"Kinesis turns a webcam, a headset or a phone into a 3D design surface. Grab, scale and rotate real models with gestures, direct them with your voice, and watch live simulation respond."}),w.jsxs("div",{className:"hero__actions",children:[w.jsxs("button",{className:"cta",onClick:s,children:["Launch workspace ",w.jsx(Uh,{})]}),w.jsx("a",{className:"cta cta--glass",href:"#showcase",onClick:S("showcase"),children:"Watch it work"})]})]}),w.jsxs("div",{className:"hero__scroll",children:[w.jsx("span",{children:"Scroll"}),w.jsx("i",{})]})]}),w.jsxs("section",{className:"marquee",ref:o,"aria-hidden":"true",children:[w.jsx(Gg,{}),w.jsx(Gg,{reverse:!0})]}),w.jsx("section",{className:"showcase",id:"showcase",ref:l,children:w.jsxs("div",{className:"showcase__sticky",children:[w.jsxs("div",{className:"showcase__copy",children:[w.jsx("p",{className:"eyebrow",children:"Watch it work"}),w.jsxs("div",{className:"showcase__chapters",children:[w.jsx("div",{className:"showcase__rail",children:w.jsx("i",{ref:u})}),Fh.map((M,_)=>w.jsxs("article",{className:`chapter ${_===m?"is-active":""} ${_<m?"is-past":""}`,children:[w.jsxs("span",{className:"chapter__n",children:["0",_+1," · ",M.k]}),w.jsx("h2",{children:M.title}),w.jsx("p",{children:M.body})]},M.k))]})]}),w.jsx(v1,{progressRef:f})]})}),w.jsxs("section",{className:"section",id:"features",children:[w.jsxs(Zo,{children:[w.jsx("p",{className:"eyebrow",children:"Everything in one place"}),w.jsxs("h2",{className:"section__title",children:["One workspace. ",w.jsx("em",{className:"chrome-text",children:"Six superpowers."})]})]}),w.jsx("div",{className:"bento",children:D1.map((M,_)=>w.jsxs(Zo,{delay:_%3*90,className:`bento__card bento__card--${M.size} glass`,onPointerMove:E,children:[w.jsxs("span",{className:"bento__index",children:["0",_+1]}),w.jsx("div",{className:"bento__icon",children:w.jsx(M.icon,{})}),w.jsx("p",{className:"bento__tag",children:M.tag}),w.jsx("h3",{children:M.title}),w.jsx("p",{className:"bento__body",children:M.body})]},M.tag))})]}),w.jsxs("section",{className:"section section--split",id:"gestures",children:[w.jsxs(Zo,{className:"split__copy",children:[w.jsx("p",{className:"eyebrow",children:"Gesture vocabulary"}),w.jsxs("h2",{className:"section__title",children:["Three gestures. ",w.jsx("em",{className:"chrome-text",children:"That is the whole language."})]}),w.jsx("p",{className:"section__lead",children:"Select a part, raise your hand to the camera, and Kinesis does the rest. The same vocabulary carries over to Quest 3S, read from the headset's own hand joints."}),w.jsxs("div",{className:"chips",children:[w.jsx("span",{className:"chip glass",children:"Webcam"}),w.jsx("span",{className:"chip glass",children:"Quest 3S"}),w.jsx("span",{className:"chip glass",children:"Phone AR"})]})]}),w.jsx("div",{className:"gesture-list",children:I1.map((M,_)=>w.jsxs(Zo,{delay:_*110,className:"gesture-row glass",children:[w.jsx("span",{className:"gesture-row__action",children:M.action}),w.jsxs("div",{children:[w.jsx("strong",{children:M.name}),w.jsx("small",{children:M.hint})]})]},M.action))})]}),w.jsx("section",{className:"final glass",children:w.jsxs(Zo,{children:[w.jsx("h2",{className:"final__title chrome-text",children:"Ready to reach in?"}),w.jsx("p",{className:"final__lead",children:"Open the workspace and load the sample assembly to try it in seconds."}),w.jsxs("button",{className:"cta cta--large",onClick:s,children:["Launch workspace ",w.jsx(Uh,{})]})]})}),w.jsxs("footer",{className:"home-footer",children:[w.jsx("span",{className:"brand-mark chrome-text",children:"Kinesis"}),w.jsx("span",{children:"Spatial computing workspace"})]})]})})]})}const jg={type:"change"},Zd={type:"start"},X_={type:"end"},Yl=new da,Wg=new qi,F1=Math.cos(70*kn.DEG2RAD),Jt=new H,On=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6;class O1 extends d1{constructor(e,t=null){super(e,t),this.state=Pt.NONE,this.enabled=!0,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:Zs.ROTATE,TWO:Zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Ri,this._lastTargetPosition=new H,this._quat=new Ri().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fg,this._sphericalDelta=new Fg,this._scale=1,this._panOffset=new H,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new H,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z1.bind(this),this._onPointerDown=k1.bind(this),this._onPointerUp=B1.bind(this),this._onContextMenu=q1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=j1.bind(this),this._onTouchStart=W1.bind(this),this._onTouchMove=X1.bind(this),this._onMouseDown=H1.bind(this),this._onMouseMove=V1.bind(this),this._interceptControlDown=Y1.bind(this),this._interceptControlUp=$1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jg),this.update(),this.state=Pt.NONE}update(e=null){const t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=On:r>Math.PI&&(r-=On),o<-Math.PI?o+=On:o>Math.PI&&(o-=On),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const h=Jt.length();u=this._clampDistance(h*this._scale);const f=h-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const h=new H(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const d=new H(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(h),this.object.updateMatrixWorld(),u=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Yl.origin.copy(this.object.position),Yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yl.direction))<F1?this.object.lookAt(this.target):(Wg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yl.intersectPlane(Wg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(jg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Jt.copy(o).sub(this.target);let l=Jt.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,h=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,h=(e.pageY+t.y)*.5;this._updateZoomParameters(u,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new at,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function k1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function z1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function B1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(X_),this.state=Pt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function H1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Pt.DOLLY;break;case to.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Pt.ROTATE}break;case to.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Zd)}function V1(s){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function G1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(s.preventDefault(),this.dispatchEvent(Zd),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(X_))}function j1(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function W1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Pt.TOUCH_ROTATE;break;case Zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case Zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Pt.TOUCH_DOLLY_PAN;break;case Zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Zd)}function X1(s){switch(this._trackPointer(s),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Pt.NONE}}function q1(s){this.enabled!==!1&&s.preventDefault()}function Y1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const K1=/^[og]\s*(.+)?/,Z1=/^mtllib /,Q1=/^usemtl /,J1=/^usemap /,Xg=/\s+/,qg=new H,kh=new H,Yg=new H,$g=new H,ii=new H,$l=new Qe;function eT(){const s={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}const r=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(o,l){const u=this._finalize(!1);u&&(u.inherited||u.groupCount<=0)&&this.materials.splice(u.index,1);const h={index:this.materials.length,name:o||"",mtllib:Array.isArray(l)&&l.length>0?l[l.length-1]:"",smooth:u!==void 0?u.smooth:this.smooth,groupStart:u!==void 0?u.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(f){const d={index:typeof f=="number"?f:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return d.clone=this.clone.bind(d),d}};return this.materials.push(h),h},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(o){const l=this.currentMaterial();if(l&&l.groupEnd===-1&&(l.groupEnd=this.geometry.vertices.length/3,l.groupCount=l.groupEnd-l.groupStart,l.inherited=!1),o&&this.materials.length>1)for(let u=this.materials.length-1;u>=0;u--)this.materials[u].groupCount<=0&&this.materials.splice(u,1);return o&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),l}},r&&r.name&&typeof r.clone=="function"){const o=r.clone(0);o.inherited=!0,this.object.materials.push(o)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/3)*3},parseNormalIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/3)*3},parseUVIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/2)*2},addVertex:function(e,t,r){const o=this.vertices,l=this.object.geometry.vertices;l.push(o[e+0],o[e+1],o[e+2]),l.push(o[t+0],o[t+1],o[t+2]),l.push(o[r+0],o[r+1],o[r+2])},addVertexPoint:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,r){const o=this.normals,l=this.object.geometry.normals;l.push(o[e+0],o[e+1],o[e+2]),l.push(o[t+0],o[t+1],o[t+2]),l.push(o[r+0],o[r+1],o[r+2])},addFaceNormal:function(e,t,r){const o=this.vertices,l=this.object.geometry.normals;qg.fromArray(o,e),kh.fromArray(o,t),Yg.fromArray(o,r),ii.subVectors(Yg,kh),$g.subVectors(qg,kh),ii.cross($g),ii.normalize(),l.push(ii.x,ii.y,ii.z),l.push(ii.x,ii.y,ii.z),l.push(ii.x,ii.y,ii.z)},addColor:function(e,t,r){const o=this.colors,l=this.object.geometry.colors;o[e]!==void 0&&l.push(o[e+0],o[e+1],o[e+2]),o[t]!==void 0&&l.push(o[t+0],o[t+1],o[t+2]),o[r]!==void 0&&l.push(o[r+0],o[r+1],o[r+2])},addUV:function(e,t,r){const o=this.uvs,l=this.object.geometry.uvs;l.push(o[e+0],o[e+1]),l.push(o[t+0],o[t+1]),l.push(o[r+0],o[r+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,r,o,l,u,h,f,d){const m=this.vertices.length;let g=this.parseVertexIndex(e,m),x=this.parseVertexIndex(t,m),S=this.parseVertexIndex(r,m);if(this.addVertex(g,x,S),this.addColor(g,x,S),h!==void 0&&h!==""){const E=this.normals.length;g=this.parseNormalIndex(h,E),x=this.parseNormalIndex(f,E),S=this.parseNormalIndex(d,E),this.addNormal(g,x,S)}else this.addFaceNormal(g,x,S);if(o!==void 0&&o!==""){const E=this.uvs.length;g=this.parseUVIndex(o,E),x=this.parseUVIndex(l,E),S=this.parseUVIndex(u,E),this.addUV(g,x,S),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const t=this.vertices.length;for(let r=0,o=e.length;r<o;r++){const l=this.parseVertexIndex(e[r],t);this.addVertexPoint(l),this.addColor(l)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";const r=this.vertices.length,o=this.uvs.length;for(let l=0,u=e.length;l<u;l++)this.addVertexLine(this.parseVertexIndex(e[l],r));for(let l=0,u=t.length;l<u;l++)this.addUVLine(this.parseUVIndex(t[l],o))}};return s.startObject("",!1),s}class tT extends vc{constructor(e){super(e),this.materials=null}load(e,t,r,o){const l=this,u=new P_(this.manager);u.setPath(this.path),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{t(l.parse(h))}catch(f){o?o(f):console.error(f),l.manager.itemError(e)}},r,o)}setMaterials(e){return this.materials=e,this}parse(e){const t=new eT;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const r=e.split(`
`);let o=[];for(let h=0,f=r.length;h<f;h++){const d=r[h].trimStart();if(d.length===0)continue;const m=d.charAt(0);if(m!=="#")if(m==="v"){const g=d.split(Xg);switch(g[0]){case"v":t.vertices.push(parseFloat(g[1]),parseFloat(g[2]),parseFloat(g[3])),g.length>=7?($l.setRGB(parseFloat(g[4]),parseFloat(g[5]),parseFloat(g[6]),ri),t.colors.push($l.r,$l.g,$l.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(g[1]),parseFloat(g[2]),parseFloat(g[3]));break;case"vt":t.uvs.push(parseFloat(g[1]),parseFloat(g[2]));break}}else if(m==="f"){const x=d.slice(1).trim().split(Xg),S=[];for(let M=0,_=x.length;M<_;M++){const v=x[M];if(v.length>0){const T=v.split("/");S.push(T)}}const E=S[0];for(let M=1,_=S.length-1;M<_;M++){const v=S[M],T=S[M+1];t.addFace(E[0],v[0],T[0],E[1],v[1],T[1],E[2],v[2],T[2])}}else if(m==="l"){const g=d.substring(1).trim().split(" ");let x=[];const S=[];if(d.indexOf("/")===-1)x=g;else for(let E=0,M=g.length;E<M;E++){const _=g[E].split("/");_[0]!==""&&x.push(_[0]),_[1]!==""&&S.push(_[1])}t.addLineGeometry(x,S)}else if(m==="p"){const x=d.slice(1).trim().split(" ");t.addPointGeometry(x)}else if((o=K1.exec(d))!==null){const g=(" "+o[0].slice(1).trim()).slice(1);t.startObject(g)}else if(Q1.test(d))t.object.startMaterial(d.substring(7).trim(),t.materialLibraries);else if(Z1.test(d))t.materialLibraries.push(d.substring(7).trim());else if(J1.test(d))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(m==="s"){if(o=d.split(" "),o.length>1){const x=o[1].trim().toLowerCase();t.object.smooth=x!=="0"&&x!=="off"}else t.object.smooth=!0;const g=t.object.currentMaterial();g&&(g.smooth=t.object.smooth)}else{if(d==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+d+'"')}}t.finalize();const l=new Ki;if(l.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let h=0,f=t.objects.length;h<f;h++){const d=t.objects[h],m=d.geometry,g=d.materials,x=m.type==="Line",S=m.type==="Points";let E=!1;if(m.vertices.length===0)continue;const M=new qt;M.setAttribute("position",new St(m.vertices,3)),m.normals.length>0&&M.setAttribute("normal",new St(m.normals,3)),m.colors.length>0&&(E=!0,M.setAttribute("color",new St(m.colors,3))),m.hasUVIndices===!0&&M.setAttribute("uv",new St(m.uvs,2));const _=[];for(let T=0,R=g.length;T<R;T++){const P=g[T],O=P.name+"_"+P.smooth+"_"+E;let I=t.materials[O];if(this.materials!==null){if(I=this.materials.create(P.name),x&&I&&!(I instanceof rs)){const D=new rs;bi.prototype.copy.call(D,I),D.color.copy(I.color),I=D}else if(S&&I&&!(I instanceof Js)){const D=new Js({size:10,sizeAttenuation:!1});bi.prototype.copy.call(D,I),D.color.copy(I.color),D.map=I.map,I=D}}I===void 0&&(x?I=new rs:S?I=new Js({size:1,sizeAttenuation:!1}):I=new s1,I.name=P.name,I.flatShading=!P.smooth,I.vertexColors=E,t.materials[O]=I),_.push(I)}let v;if(_.length>1){for(let T=0,R=g.length;T<R;T++){const P=g[T];M.addGroup(P.groupStart,P.groupCount,T)}x?v=new dc(M,_):S?v=new rc(M,_):v=new en(M,_)}else x?v=new dc(M,_[0]):S?v=new rc(M,_[0]):v=new en(M,_[0]);v.name=d.name,l.add(v)}else if(t.vertices.length>0){const h=new Js({size:1,sizeAttenuation:!1}),f=new qt;f.setAttribute("position",new St(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(f.setAttribute("color",new St(t.colors,3)),h.vertexColors=!0);const d=new rc(f,h);l.add(d)}return l}}class nT extends vc{constructor(e){super(e)}load(e,t,r,o){const l=this,u=new P_(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{t(l.parse(h))}catch(f){o?o(f):console.error(f),l.manager.itemError(e)}},r,o)}parse(e){function t(d){const m=new DataView(d),g=32/8*3+32/8*3*3+16/8,x=m.getUint32(80,!0);if(80+32/8+x*g===m.byteLength)return!0;const E=[115,111,108,105,100];for(let M=0;M<5;M++)if(r(E,m,M))return!1;return!0}function r(d,m,g){for(let x=0,S=d.length;x<S;x++)if(d[x]!==m.getUint8(g+x))return!1;return!0}function o(d){const m=new DataView(d),g=m.getUint32(80,!0);let x,S,E,M=!1,_,v,T,R,P;for(let L=0;L<70;L++)m.getUint32(L,!1)==1129270351&&m.getUint8(L+4)==82&&m.getUint8(L+5)==61&&(M=!0,_=new Float32Array(g*3*3),v=m.getUint8(L+6)/255,T=m.getUint8(L+7)/255,R=m.getUint8(L+8)/255,P=m.getUint8(L+9)/255);const O=84,I=50,D=new qt,V=new Float32Array(g*3*3),ue=new Float32Array(g*3*3),A=new Qe;for(let L=0;L<g;L++){const te=O+L*I,X=m.getFloat32(te,!0),ce=m.getFloat32(te+4,!0),ae=m.getFloat32(te+8,!0);if(M){const q=m.getUint16(te+48,!0);(q&32768)===0?(x=(q&31)/31,S=(q>>5&31)/31,E=(q>>10&31)/31):(x=v,S=T,E=R)}for(let q=1;q<=3;q++){const K=te+q*12,z=L*3*3+(q-1)*3;V[z]=m.getFloat32(K,!0),V[z+1]=m.getFloat32(K+4,!0),V[z+2]=m.getFloat32(K+8,!0),ue[z]=X,ue[z+1]=ce,ue[z+2]=ae,M&&(A.setRGB(x,S,E,ri),_[z]=A.r,_[z+1]=A.g,_[z+2]=A.b)}}return D.setAttribute("position",new Pn(V,3)),D.setAttribute("normal",new Pn(ue,3)),M&&(D.setAttribute("color",new Pn(_,3)),D.hasColors=!0,D.alpha=P),D}function l(d){const m=new qt,g=/solid([\s\S]*?)endsolid/g,x=/facet([\s\S]*?)endfacet/g,S=/solid\s(.+)/;let E=0;const M=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,_=new RegExp("vertex"+M+M+M,"g"),v=new RegExp("normal"+M+M+M,"g"),T=[],R=[],P=[],O=new H;let I,D=0,V=0,ue=0;for(;(I=g.exec(d))!==null;){V=ue;const A=I[0],L=(I=S.exec(A))!==null?I[1]:"";for(P.push(L);(I=x.exec(A))!==null;){let ce=0,ae=0;const q=I[0];for(;(I=v.exec(q))!==null;)O.x=parseFloat(I[1]),O.y=parseFloat(I[2]),O.z=parseFloat(I[3]),ae++;for(;(I=_.exec(q))!==null;)T.push(parseFloat(I[1]),parseFloat(I[2]),parseFloat(I[3])),R.push(O.x,O.y,O.z),ce++,ue++;ae!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+E),ce!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+E),E++}const te=V,X=ue-V;m.userData.groupNames=P,m.addGroup(te,X,D),D++}return m.setAttribute("position",new St(T,3)),m.setAttribute("normal",new St(R,3)),m}function u(d){return typeof d!="string"?new TextDecoder().decode(d):d}function h(d){if(typeof d=="string"){const m=new Uint8Array(d.length);for(let g=0;g<d.length;g++)m[g]=d.charCodeAt(g)&255;return m.buffer||m}else return d}const f=h(e);return t(f)?o(f):l(u(e))}}class iT{constructor(e){ze(this,"_onClick",e=>{const t=this.canvas.getBoundingClientRect();if(this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.modelRoot)return;const r=this.raycaster.intersectObject(this.modelRoot,!0);if(this._measure.active){r.length>0&&this._addMeasurePoint(r[0].point);return}r.length>0?this.selectByUuid(r[0].object.uuid):this.selectByUuid(null)});ze(this,"_onArSelect",()=>{var e,t;this._arPlaced||!((e=this._arReticle)!=null&&e.visible)||(this._arAnchor.position.setFromMatrixPosition(this._arReticle.matrix),this._arAnchor.visible=!0,this._arPlaced=!0,this._arReticle.visible=!1,this._arHintEl&&(this._arHintEl.textContent="Pinch to scale · drag to move · twist with two fingers to rotate."),(t=this.onArPlacedChange)==null||t.call(this,!0))});this.canvas=e,this.scene=new gc,this.scene.background=new Qe(656932),this.camera=new zn(50,e.clientWidth/e.clientHeight,.01,1e3),this.camera.position.set(4,3,6),this.renderer=new Xd({canvas:e,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(e.clientWidth,e.clientHeight,!1),this.renderer.localClippingEnabled=!0,this.renderer.xr.enabled=!0,this.controls=new O1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this._addLights(),this._addGrid(),this.raycaster=new h1,this.pointer=new at,this.modelRoot=null,this.selected=null,this._selectedOriginalScale=1,this._selectedOriginalTransform=null,this.onSelectionChange=null,this.onSelectionSync=null,this.onTransformChange=null,this.onModelChange=null,this.onModelLoaded=null,this._modelSource=null,this._highlightMaterial=new eo({color:9137407,emissive:2759288,metalness:.1,roughness:.5}),this._originalMaterials=new Map,this._explodeRig=new Map,this._explodeFactor=0,this._sectionPlane=new qi(new H(1,0,0),0),this._section={enabled:!1,axis:"x",offset:0,bounds:{min:-1,max:1}},this._measure={active:!1,points:[],markers:[],line:null},this.onMeasureChange=null,this._measureMarkerGeo=new _c(.02,12,12),this._measureMarkerMat=new ca({color:16758861,depthTest:!1}),this._measureLineMat=new rs({color:16758861,depthTest:!1}),this.onSimulationChange=null,this._simulation={hasModel:!1,massKg:null,stressIndex:null,maxStress:null,safety:"none",safetyLabel:"No model"},this._heatmapEnabled=!1,this._heatmapOriginals=new Map,this.canvas.addEventListener("click",this._onClick),this._resizeObserver=new ResizeObserver(()=>this._onResize()),this._resizeObserver.observe(e),this._animate=this._animate.bind(this),this._vrSession=null,this._xrRenderCallback=null,this._raf=requestAnimationFrame(this._animate),this._xrHands={left:null,right:null},this._xrPinchThreshold=.028,this._xrScaleBaseline=null,this._arSession=null,this._arHitTestSource=null,this._arRefSpace=null,this._arViewerSpace=null,this._arAnchor=null,this._arReticle=null,this._arPlaced=!1,this._arOverlayEl=null,this._arTouches=new Map,this._arGestureBaseline=null,this._arPanBaseline=null,this._onArPointerDown=this._onArPointerDown.bind(this),this._onArPointerMove=this._onArPointerMove.bind(this),this._onArPointerUp=this._onArPointerUp.bind(this),this.onArPlacedChange=null,this.onArSessionChange=null}_addLights(){const e=new N_(15130623,2759260,1.1);this.scene.add(e);const t=new D_(16777215,1.2);t.position.set(5,10,7),this.scene.add(t)}_addGrid(){const e=new U_(20,20,4864670,2366037);this._grid=e,this.scene.add(e)}async loadModel(e){var u,h;const t=e instanceof File,r=t?e.name:e,o=r.split(".").pop().toLowerCase();if(o!=="obj"&&o!=="stl")throw new Error(`Unsupported format ".${o}" — Phase 2 supports .obj and .stl. STEP import is a later milestone (needs a dedicated parser, e.g. occt-import-js).`);let l=e;if(t&&(l=URL.createObjectURL(e)),this._pendingModelSource=e,this._pendingModelTransfer=null,t&&e.size<=8*1024*1024){const f=new Uint8Array(await e.arrayBuffer());let d="";const m=32768;for(let g=0;g<f.length;g+=m)d+=String.fromCharCode(...f.subarray(g,g+m));this._pendingModelTransfer={name:e.name,type:e.type||(o==="stl"?"model/stl":"text/plain"),base64:btoa(d)}}if(this.clearModel(),o==="obj"){const d=await new tT().loadAsync(l);this._addModel(d)}else{const d=await new nT().loadAsync(l);d.computeVertexNormals();const m=new en(d,new eo({color:10133672,metalness:.1,roughness:.6}));m.name=r.replace(/\.[^/.]+$/,"");const g=new Ki;g.name=m.name,g.add(m),this._addModel(g)}t&&URL.revokeObjectURL(l),this._pendingModelSource=null,(u=this.onModelChange)==null||u.call(this,this._modelSource),(h=this.onModelLoaded)==null||h.call(this,this._modelSource,String(r).split("/").pop())}_addModel(e){e.traverse(t=>{t.isMesh&&(!t.material||t.material.type==="MeshBasicMaterial")&&(t.material=new eo({color:10133672,metalness:.1,roughness:.6})),t.isMesh&&(t.material.clippingPlanes=[this._sectionPlane],t.material.clipShadows=!0)}),this._assignSyncIds(e),this.modelRoot=e,this._modelSource={name:e.name||"model",url:typeof this._pendingModelSource=="string"&&!this._pendingModelSource.startsWith("blob:")?this._pendingModelSource:null,transfer:this._pendingModelTransfer||null},this.scene.add(e),this._fitCameraToObject(e),this._captureExplodeRig(e),this._captureSectionBounds(e),this.calculateSimulation()}clearModel(){var e;this.modelRoot&&(this.scene.remove(this.modelRoot),this.modelRoot.traverse(t=>{var r,o;t.isMesh&&((r=t.geometry)==null||r.dispose(),(o=t.material)==null||o.dispose())}),this.modelRoot=null),this._clearSelection(),this._explodeRig.clear(),this._explodeFactor=0,this._modelSource=null,this._section.enabled=!1,this._section.offset=0,this._disableHeatmap(),this._simulation={hasModel:!1,massKg:null,stressIndex:null,maxStress:null,safety:"none",safetyLabel:"No model"},(e=this.onSimulationChange)==null||e.call(this,this._simulation),this.clearMeasure()}_fitCameraToObject(e){const t=new mn().setFromObject(e),r=t.getSize(new H),o=t.getCenter(new H),l=Math.max(r.x,r.y,r.z)||1,u=l*1.8;this.camera.near=l/100,this.camera.far=l*100,this.camera.updateProjectionMatrix(),this.camera.position.set(o.x+u,o.y+u*.6,o.z+u),this.controls.target.copy(o),this.controls.update()}_assignSyncIds(e){const t=(r,o="model")=>{String(r.name||r.type||"object").trim().replace(/\s+/g,"_");const l=new Map;r.children.forEach(h=>{const f=String(h.name||h.type||"object").trim().replace(/\s+/g,"_");l.set(f,(l.get(f)||0)+1)});const u=new Map;r.children.forEach(h=>{const f=String(h.name||h.type||"object").trim().replace(/\s+/g,"_"),d=u.get(f)||0;u.set(f,d+1),h.userData.kinesisSyncId=`${o}/${f}#${d}`,t(h,h.userData.kinesisSyncId)}),r.userData.kinesisSyncId||(r.userData.kinesisSyncId=o)};e.userData.kinesisSyncId="model",t(e,"model")}getSyncIdForUuid(e){if(!e||!this.modelRoot)return null;let t=null;return this.modelRoot.traverse(r=>{r.uuid===e&&(t=r.userData.kinesisSyncId||null)}),t}findBySyncId(e){if(!e||!this.modelRoot)return null;let t=null;return this.modelRoot.traverse(r=>{var o;((o=r.userData)==null?void 0:o.kinesisSyncId)===e&&(t=r)}),t}selectByUuid(e,t={}){var o,l,u,h,f,d,m;if(this._clearSelection(),!e||!this.modelRoot){(o=this.onSelectionChange)==null||o.call(this,null),t.remote||(l=this.onSelectionSync)==null||l.call(this,null,null);return}let r=null;if(this.modelRoot.traverse(g=>{g.uuid===e&&(r=g)}),!r||!r.isMesh){(u=this.onSelectionChange)==null||u.call(this,null),t.remote||(h=this.onSelectionSync)==null||h.call(this,null,null);return}this.selected=r,this._selectedOriginalScale=r.scale.x||1,this._selectedOriginalTransform={position:r.position.clone(),quaternion:r.quaternion.clone(),scale:r.scale.clone()},this._originalMaterials.set(r.uuid,r.material),r.material=this._highlightMaterial,(f=this.onSelectionChange)==null||f.call(this,this.getProperties(r)),t.remote||(m=this.onSelectionSync)==null||m.call(this,r.uuid,((d=r.userData)==null?void 0:d.kinesisSyncId)||r.uuid)}_clearSelection(){if(this.selected){const e=this._originalMaterials.get(this.selected.uuid);e&&(this.selected.material=e),this._originalMaterials.delete(this.selected.uuid)}this.selected=null}getObjectTree(){if(!this.modelRoot)return null;const e=t=>({uuid:t.uuid,name:t.name||t.type,isMesh:!!t.isMesh,children:t.children.map(e)});return e(this.modelRoot)}getProperties(e){var d,m;const r=new mn().setFromObject(e).getSize(new H),o=e.position,l=e.rotation,u=e.geometry,h=((m=(d=u==null?void 0:u.attributes)==null?void 0:d.position)==null?void 0:m.count)??0,f=u!=null&&u.index?u.index.count/3:h/3;return{uuid:e.uuid,name:e.name||"Unnamed part",position:{x:o.x,y:o.y,z:o.z},rotation:{x:kn.radToDeg(l.x),y:kn.radToDeg(l.y),z:kn.radToDeg(l.z)},dimensions:{x:r.x,y:r.y,z:r.z},vertexCount:h,faceCount:Math.round(f)}}_captureExplodeRig(e){if(this._explodeRig.clear(),e.children.length<2)return;const t=new mn().setFromObject(e).getCenter(new H),r=new mn().setFromObject(e).getSize(new H),o=Math.max(r.x,r.y,r.z,.01)*.7;e.children.forEach(l=>{const h=new mn().setFromObject(l).getCenter(new H).clone().sub(t);h.lengthSq()<1e-8&&h.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),h.normalize(),this._explodeRig.set(l.uuid,{originalPos:l.position.clone(),dir:h,dist:o})})}getExplodeAvailable(){return this._explodeRig.size>1}setExplodeFactor(e){this._explodeFactor=kn.clamp(e,0,1),this._explodeRig.forEach((t,r)=>{var l,u,h;const o=(l=this.modelRoot)==null?void 0:l.children.find(f=>f.uuid===r);o&&(o.position.copy(t.originalPos).addScaledVector(t.dir,t.dist*this._explodeFactor),(h=this.onTransformChange)==null||h.call(this,o.uuid,{position:{x:o.position.x,y:o.position.y,z:o.position.z},quaternion:{x:o.quaternion.x,y:o.quaternion.y,z:o.quaternion.z,w:o.quaternion.w},scale:{x:o.scale.x,y:o.scale.y,z:o.scale.z},uuid:o.uuid},((u=o.userData)==null?void 0:u.kinesisSyncId)||o.uuid))})}_captureSectionBounds(e){const t=new mn().setFromObject(e);this._recomputeSectionBounds(t),this._applySectionPlane()}_recomputeSectionBounds(e){const t=this._section.axis;this._section.bounds={min:e.min[t],max:e.max[t]},this._section.offset=kn.clamp(this._section.offset,this._section.bounds.min,this._section.bounds.max)}getSectionBounds(){return this._section.bounds}setSectionEnabled(e){this._section.enabled=e,this._applySectionPlane()}setSectionAxis(e){this._section.axis=e,this.modelRoot&&this._recomputeSectionBounds(new mn().setFromObject(this.modelRoot)),this._applySectionPlane()}setSectionOffset(e){this._section.offset=e,this._applySectionPlane()}_applySectionPlane(){var o;const t={x:new H(1,0,0),y:new H(0,1,0),z:new H(0,0,1)}[this._section.axis];this._sectionPlane.normal.copy(t),this._sectionPlane.constant=-this._section.offset;const r=this._section.enabled&&!!this.modelRoot;(o=this.modelRoot)==null||o.traverse(l=>{l.isMesh&&(l.material.clippingPlanes=r?[this._sectionPlane]:[])})}setMeasureActive(e){this._measure.active=e,e||this.clearMeasure()}_addMeasurePoint(e){this._measure.points.length>=2&&this.clearMeasure(!0);const t=new en(this._measureMarkerGeo,this._measureMarkerMat);if(t.position.copy(e),t.renderOrder=999,this.scene.add(t),this._measure.markers.push(t),this._measure.points.push(e.clone()),this._measure.points.length===2){const r=new qt().setFromPoints(this._measure.points);this._measure.line=new b_(r,this._measureLineMat),this._measure.line.renderOrder=999,this.scene.add(this._measure.line)}this._emitMeasure()}clearMeasure(e=!1){var t;this._measure.markers.forEach(r=>this.scene.remove(r)),this._measure.markers=[],this._measure.line&&(this.scene.remove(this._measure.line),this._measure.line.geometry.dispose(),this._measure.line=null),this._measure.points=[],e||(t=this.onMeasureChange)==null||t.call(this,null)}_emitMeasure(){if(!this.onMeasureChange)return;const[e,t]=this._measure.points;if(!e){this.onMeasureChange(null);return}const r=t?e.distanceTo(t):null;this.onMeasureChange({pointCount:this._measure.points.length,distance:r,screenA:this._toScreen(e),screenB:t?this._toScreen(t):null})}_toScreen(e){const t=e.clone().project(this.camera),r=this.canvas.getBoundingClientRect();return{x:(t.x*.5+.5)*r.width,y:(-t.y*.5+.5)*r.height}}getModelSource(){return this._modelSource}getCollaborationSnapshot(){var t,r;const e={};return this.modelRoot&&this.modelRoot.traverse(o=>{var u;if(!o.isMesh)return;const l=(u=o.userData)==null?void 0:u.kinesisSyncId;l&&(e[l]={position:{x:o.position.x,y:o.position.y,z:o.position.z},quaternion:{x:o.quaternion.x,y:o.quaternion.y,z:o.quaternion.z,w:o.quaternion.w},scale:{x:o.scale.x,y:o.scale.y,z:o.scale.z},uuid:o.uuid})}),{transforms:e,selection:((r=(t=this.selected)==null?void 0:t.userData)==null?void 0:r.kinesisSyncId)||null}}getSelectedTransformSnapshot(){return this.selected?{position:{x:this.selected.position.x,y:this.selected.position.y,z:this.selected.position.z},quaternion:{x:this.selected.quaternion.x,y:this.selected.quaternion.y,z:this.selected.quaternion.z,w:this.selected.quaternion.w},scale:{x:this.selected.scale.x,y:this.selected.scale.y,z:this.selected.scale.z}}:null}applySharedTransform(e,t,r=null){var l,u,h,f,d,m,g,x,S,E,M;if(!this.modelRoot||!e||!t)return;const o=this.findBySyncId(e)||(r?(()=>{let _=null;return this.modelRoot.traverse(v=>{v.uuid===r&&(_=v)}),_})():null);o&&(o.position.set(Number(((l=t.position)==null?void 0:l.x)||0),Number(((u=t.position)==null?void 0:u.y)||0),Number(((h=t.position)==null?void 0:h.z)||0)),o.quaternion.set(Number(((f=t.quaternion)==null?void 0:f.x)||0),Number(((d=t.quaternion)==null?void 0:d.y)||0),Number(((m=t.quaternion)==null?void 0:m.z)||0),Number(((g=t.quaternion)==null?void 0:g.w)??1)),o.scale.set(Number(((x=t.scale)==null?void 0:x.x)||1),Number(((S=t.scale)==null?void 0:S.y)||1),Number(((E=t.scale)==null?void 0:E.z)||1)),((M=this.selected)==null?void 0:M.uuid)===o.uuid&&this.refreshSelectedProperties(),this.calculateSimulation())}selectBySyncId(e){if(!e){this.selectByUuid(null,{remote:!0});return}const t=this.findBySyncId(e);this.selectByUuid((t==null?void 0:t.uuid)||null,{remote:!0})}applySharedState(e){const t=(e==null?void 0:e.transforms)||{};Object.entries(t).forEach(([r,o])=>this.applySharedTransform(r,o,o.uuid||null)),Object.prototype.hasOwnProperty.call(e||{},"selection")&&this.selectBySyncId(e.selection||null)}_emitTransformChange(){var e,t;this.selected&&((t=this.onTransformChange)==null||t.call(this,this.selected.uuid,this.getSelectedTransformSnapshot(),((e=this.selected.userData)==null?void 0:e.kinesisSyncId)||this.selected.uuid))}resetSelectedTransform(){if(!this.selected||!this._selectedOriginalTransform)return;const e=this._selectedOriginalTransform;this.selected.position.copy(e.position),this.selected.quaternion.copy(e.quaternion),this.selected.scale.copy(e.scale),this.calculateSimulation(),this.refreshSelectedProperties(),this._emitTransformChange()}translateSelectedBy(e,t,r=0){if(!this.selected)return;const o=new mn().setFromObject(this.selected).getSize(new H),l=Math.max(o.x,o.y,o.z,.01)*1.5,u=new H,h=new H;this.camera.matrixWorld.extractBasis(u,h,new H),this.selected.position.addScaledVector(u,e*l),this.selected.position.addScaledVector(h,-t*l),this.selected.position.addScaledVector(this.camera.getWorldDirection(new H),r*l),this.calculateSimulation(),this._emitTransformChange()}rotateSelectedByDelta(e){this.selected&&(this.selected.quaternion.premultiply(e),this.calculateSimulation(),this._emitTransformChange())}scaleSelectedByFactor(e){if(!this.selected)return;const t=kn.clamp(this.selected.scale.x*e,this._selectedOriginalScale*.2,this._selectedOriginalScale*5);this.selected.scale.setScalar(t),this.calculateSimulation(),this._emitTransformChange()}calculateSimulation(){var S,E;if(!this.modelRoot)return this._simulation={hasModel:!1,massKg:null,stressIndex:null,maxStress:null,safety:"none",safetyLabel:"No model"},(S=this.onSimulationChange)==null||S.call(this,this._simulation),this._simulation;const e=27e-7,t=1e3;let r=0;this.modelRoot.traverse(M=>{if(!M.isMesh)return;const _=new mn().setFromObject(M).getSize(new H),v=Math.max(_.x*_.y*_.z,0);r+=v*e});const o=this.selected||this.modelRoot,l=new mn().setFromObject(o).getSize(new H),u=Math.max(Math.min(l.x,l.y,l.z)**2,1),h=Math.max(l.x,l.y,l.z)/Math.max(Math.min(l.x,l.y,l.z),.1),f=Math.min(3.5,.65+h*.18),d=t/u*f,m=Math.round(Math.min(100,d/8)),g=m<50?"safe":m<80?"caution":"high",x=g==="safe"?"SAFE":g==="caution"?"CAUTION":"HIGH";return this._simulation={hasModel:!0,massKg:Number(r.toFixed(3)),stressIndex:m,maxStress:Number(d.toFixed(1)),safety:g,safetyLabel:x},(E=this.onSimulationChange)==null||E.call(this,this._simulation),this._heatmapEnabled&&this._applyHeatmap(),this._simulation}getSimulation(){return this._simulation}setHeatmapEnabled(e){this._heatmapEnabled=!!e,this._heatmapEnabled?this._applyHeatmap():this._disableHeatmap()}isHeatmapEnabled(){return this._heatmapEnabled}_heatColor(e){const t=[[0,new Qe(1534432)],[.33,new Qe(2213849)],[.66,new Qe(16766011)],[1,new Qe(15022389)]];for(let r=1;r<t.length;r++)if(e<=t[r][0]){const o=t[r-1],l=t[r];return o[1].clone().lerp(l[1],(e-o[0])/(l[0]-o[0]))}return t[t.length-1][1].clone()}_applyHeatmap(){if(!this.modelRoot)return;const e=Math.max(.05,Math.min(1,(this._simulation.stressIndex||0)/100));this.modelRoot.traverse(t=>{if(!t.isMesh)return;this._heatmapOriginals.has(t.uuid)||(this._heatmapOriginals.set(t.uuid,{geometry:t.geometry,material:t.material}),t.geometry=t.geometry.clone(),t.material=new eo({vertexColors:!0,metalness:.15,roughness:.55,clippingPlanes:t.material.clippingPlanes||[]}));const r=t.geometry,o=r.attributes.position;if(!o)return;const l=new Float32Array(o.count*3),u=new mn().setFromBufferAttribute(o),h=Math.max(u.max.x-u.min.x,1e-4);for(let f=0;f<o.count;f++){const d=(o.getX(f)-u.min.x)/h,m=Math.min(1,Math.max(0,d*.65+e*.35)),g=this._heatColor(m);l[f*3]=g.r,l[f*3+1]=g.g,l[f*3+2]=g.b}r.setAttribute("color",new St(l,3)),r.attributes.color.needsUpdate=!0})}_disableHeatmap(){this._heatmapOriginals.forEach(({geometry:e,material:t},r)=>{var l;let o=null;(l=this.modelRoot)==null||l.traverse(u=>{u.uuid===r&&(o=u)}),o&&(o.geometry.dispose(),o.geometry=e,o.material.dispose(),o.material=t)}),this._heatmapOriginals.clear()}async enterVR(){if(!window.isSecureContext)throw new Error("VR needs a secure (https) connection. Run npm run dev:xr and open the https address in the headset browser.");if(!navigator.xr)throw new Error("WebXR is not available in this browser.");if(!await navigator.xr.isSessionSupported("immersive-vr"))throw new Error("Immersive VR is not supported. Connect the Meta Quest 3S using Quest Link, Air Link, or open Kinesis in the Quest Browser.");if(this._vrSession||this._arSession)return;const t=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});this._vrSession=t,this._xrHands.left=null,this._xrHands.right=null,t.addEventListener("end",()=>{this._vrSession=null,this.renderer.setAnimationLoop(null),this._raf||(this._raf=requestAnimationFrame(this._animate))},{once:!0});const r=await t.requestReferenceSpace("local-floor").catch(()=>t.requestReferenceSpace("local"));this._vrRefSpace=r,await this.renderer.xr.setSession(t),this._raf=null,this.renderer.setAnimationLoop((o,l)=>{l&&this._updateXRHands(l,this.renderer.xr.getReferenceSpace()),this.renderer.render(this.scene,this.camera)})}async exitVR(){this._vrSession&&await this._vrSession.end()}isVRPresenting(){return!!this._vrSession}_updateXRHands(e,t){if(!t||!this.selected){this._xrHands.left=null,this._xrHands.right=null,this._xrScaleBaseline=null;return}const r=e.session,o=d=>{const m=d.hand;if(!m)return null;const g=m.get("thumb-tip"),x=m.get("index-finger-tip"),S=m.get("wrist");if(!g||!x||!S)return null;const E=e.getJointPose(g,t),M=e.getJointPose(x,t),_=e.getJointPose(S,t);if(!E||!M||!_)return null;const v=E.transform.position,T=M.transform.position,R=Math.hypot(v.x-T.x,v.y-T.y,v.z-T.z),P=new H((v.x+T.x)/2,(v.y+T.y)/2,(v.z+T.z)/2),O=_.transform.orientation,I=new Ri(O.x,O.y,O.z,O.w);return{pinching:R<this._xrPinchThreshold,pinchPos:P,wristQuat:I}};let l=null,u=null;for(const d of r.inputSources)d.handedness==="left"?l=o(d):d.handedness==="right"&&(u=o(d));const h=l!=null&&l.pinching?l:null,f=u!=null&&u.pinching?u:null;if(h&&f){const d=h.pinchPos.distanceTo(f.pinchPos);if(this._xrScaleBaseline==null)this._xrScaleBaseline=d;else{const m=d/Math.max(this._xrScaleBaseline,.001);Math.abs(m-1)>5e-4&&this.scaleSelectedByFactor(kn.clamp(m,.97,1.03)),this._xrScaleBaseline=d}}else{this._xrScaleBaseline=null;const d=h||f,m=h?"left":f?"right":null,g=m?this._xrHands[m]:null;if(d&&g&&g.pinching){const x=d.pinchPos.clone().sub(g.pinchPos);x.lengthSq()>0&&(this.selected.position.add(x),this.calculateSimulation());const S=d.wristQuat.clone().multiply(g.wristQuat.clone().invert());this.selected.quaternion.premultiply(S),this._emitTransformChange()}}l?this._xrHands.left=l:this._xrHands.left=null,u?this._xrHands.right=u:this._xrHands.right=null,(h||f)&&this.refreshSelectedProperties()}async enterAR(e){if(!window.isSecureContext)throw new Error("AR needs a secure (https) connection. Run npm run dev:xr, then open the https address on your phone.");if(!navigator.xr)throw new Error("WebXR is not available in this browser.");if(!await navigator.xr.isSessionSupported("immersive-ar"))throw new Error("Immersive AR is not supported here. Open Kinesis in Chrome on an ARCore-capable Android phone.");if(this._vrSession||this._arSession)return;if(!this.modelRoot)throw new Error("Load a model before starting AR.");const r={requiredFeatures:["hit-test"],optionalFeatures:["local-floor","dom-overlay"]};e&&(r.domOverlay={root:e});let o;try{o=await navigator.xr.requestSession("immersive-ar",r)}catch(l){if(!e)throw new Error(`Could not start AR: ${(l==null?void 0:l.message)||l}`);try{o=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),e=null}catch(u){throw new Error(`Could not start AR: ${(u==null?void 0:u.message)||u}`)}}this._arSession=o,this._arOverlayEl=e||null,this._arPlaced=!1,this._arGestureBaseline=null,this._arPanBaseline=null;try{if(this._setupArAnchor(),o.addEventListener("end",()=>this._teardownAr(),{once:!0}),o.addEventListener("select",this._onArSelect),this._arRefSpace=await o.requestReferenceSpace("local-floor").catch(()=>o.requestReferenceSpace("local")),this._arViewerSpace=await o.requestReferenceSpace("viewer"),this._arHitTestSource=await o.requestHitTestSource({space:this._arViewerSpace}),e){e.addEventListener("pointerdown",this._onArPointerDown),e.addEventListener("pointermove",this._onArPointerMove),e.addEventListener("pointerup",this._onArPointerUp),e.addEventListener("pointercancel",this._onArPointerUp),this._arHintEl=document.createElement("div"),this._arHintEl.className="ar-overlay__hint",this._arHintEl.textContent="Move your phone slowly to find a surface, then tap the ring to place the model.";const l=document.createElement("button");l.className="ar-overlay__exit",l.type="button",l.textContent="Exit AR",l.addEventListener("beforexrselect",u=>u.preventDefault()),l.addEventListener("pointerdown",u=>{u.stopPropagation(),this.exitAR()}),e.appendChild(this._arHintEl),e.appendChild(l)}this._grid&&(this._grid.visible=!1),this._arSavedBackground=this.scene.background,this._arSavedClearAlpha=this.renderer.getClearAlpha(),this.scene.background=null,this.renderer.setClearAlpha(0),await this.renderer.xr.setSession(o),this._arRefSpace=this.renderer.xr.getReferenceSpace()||this._arRefSpace}catch(l){try{await o.end()}catch{}throw this._teardownAr(),new Error(`Could not start AR: ${(l==null?void 0:l.message)||l}`)}this._raf=null,this.renderer.setAnimationLoop((l,u)=>{u&&this._updateAr(u),this.renderer.render(this.scene,this.camera)})}async exitAR(){this._arSession&&await this._arSession.end()}isARPresenting(){return!!this._arSession}isARPlaced(){return this._arPlaced}_setupArAnchor(){this._arAnchor||(this._arAnchor=new Ki,this._arAnchor.visible=!1,this.scene.add(this._arAnchor)),this._arAnchor.position.set(0,0,0),this._arAnchor.rotation.set(0,0,0),this._arAnchor.scale.setScalar(1),this.modelRoot&&this.modelRoot.parent!==this._arAnchor&&(this._arWorldParent=this.modelRoot.parent,this._arAnchor.add(this.modelRoot)),this._arSavedRootPos=this.modelRoot.position.clone(),this._arAnchor.updateMatrixWorld(!0);const e=new mn().setFromObject(this.modelRoot),t=e.getCenter(new H);this.modelRoot.position.x-=t.x,this.modelRoot.position.z-=t.z,this.modelRoot.position.y-=e.min.y;const r=e.getSize(new H),o=Math.max(r.x,r.y,r.z,.001);if(this._arBaseScale=.5/o,this._arAnchor.scale.setScalar(this._arBaseScale),!this._arReticle){const l=new $d(.07,.09,32).rotateX(-Math.PI/2),u=new ca({color:9137407});this._arReticle=new en(l,u),this._arReticle.matrixAutoUpdate=!1,this._arReticle.visible=!1,this.scene.add(this._arReticle)}}_updateAr(e){if(!this._arPlaced&&this._arHitTestSource){const t=e.getHitTestResults(this._arHitTestSource);if(t.length>0){const r=t[0].getPose(this._arRefSpace);this._arReticle.visible=!0,this._arReticle.matrix.fromArray(r.transform.matrix)}else this._arReticle.visible=!1}}_onArPointerDown(e){if(this._arPlaced){if(this._arTouches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this._arTouches.size===1)this._arPanBaseline={x:e.clientX,y:e.clientY,pos:this._arAnchor.position.clone()};else if(this._arTouches.size===2){this._arPanBaseline=null;const t=[...this._arTouches.values()];this._arGestureBaseline={dist:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),angle:Math.atan2(t[1].y-t[0].y,t[1].x-t[0].x),anchorScale:this._arAnchor.scale.x,anchorRotY:this._arAnchor.rotation.y}}}}_onArPointerMove(e){if(this._arTouches.has(e.pointerId)){if(this._arTouches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this._arTouches.size===1&&this._arPanBaseline){const t=(e.clientX-this._arPanBaseline.x)*.003,r=(e.clientY-this._arPanBaseline.y)*.003,o=new H,l=new H;this.camera.matrixWorld.extractBasis(o,new H,l),this._arAnchor.position.copy(this._arPanBaseline.pos).addScaledVector(o,t).addScaledVector(l,r)}else if(this._arTouches.size===2&&this._arGestureBaseline){const t=[...this._arTouches.values()],r=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),o=Math.atan2(t[1].y-t[0].y,t[1].x-t[0].x),l=kn.clamp(r/Math.max(this._arGestureBaseline.dist,1),.2,5);this._arAnchor.scale.setScalar(this._arGestureBaseline.anchorScale*l),this._arAnchor.rotation.y=this._arGestureBaseline.anchorRotY+(o-this._arGestureBaseline.angle)}}}_onArPointerUp(e){this._arTouches.delete(e.pointerId),this._arTouches.size<2&&(this._arGestureBaseline=null),this._arTouches.size===0&&(this._arPanBaseline=null)}_teardownAr(){var t,r,o,l,u;const e=this._arSession;this._arSession=null,(r=(t=this._arHitTestSource)==null?void 0:t.cancel)==null||r.call(t),this._arHitTestSource=null,(o=e==null?void 0:e.removeEventListener)==null||o.call(e,"select",this._onArSelect),this._arOverlayEl&&(this._arOverlayEl.removeEventListener("pointerdown",this._onArPointerDown),this._arOverlayEl.removeEventListener("pointermove",this._onArPointerMove),this._arOverlayEl.removeEventListener("pointerup",this._onArPointerUp),this._arOverlayEl.removeEventListener("pointercancel",this._onArPointerUp),this._arOverlayEl.replaceChildren()),this._arOverlayEl=null,this._arHintEl=null,this._arTouches.clear(),this._arReticle&&(this._arReticle.visible=!1),this.modelRoot&&this._arAnchor&&this.modelRoot.parent===this._arAnchor&&(this._arWorldParent||this.scene).add(this.modelRoot),this.modelRoot&&this._arSavedRootPos&&this.modelRoot.position.copy(this._arSavedRootPos),this._arSavedRootPos=null,this._grid&&(this._grid.visible=!0),this._arSavedBackground!==void 0&&(this.scene.background=this._arSavedBackground,this.renderer.setClearAlpha(this._arSavedClearAlpha??1),this._arSavedBackground=void 0),this._arAnchor&&(this._arAnchor.visible=!1),this._arPlaced=!1,(l=this.onArPlacedChange)==null||l.call(this,!1),(u=this.onArSessionChange)==null||u.call(this,!1),this.renderer.setAnimationLoop(null),this._raf||(this._raf=requestAnimationFrame(this._animate))}_onResize(){const{clientWidth:e,clientHeight:t}=this.canvas;e===0||t===0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}_animate(){this._vrSession||this._arSession||(this._raf=requestAnimationFrame(this._animate),this.controls.update(),this._measure.points.length>0&&this._emitMeasure(),this.renderer.render(this.scene,this.camera))}refreshSelectedProperties(){var e;this.selected&&((e=this.onSelectionChange)==null||e.call(this,this.getProperties(this.selected)))}dispose(){cancelAnimationFrame(this._raf),this._resizeObserver.disconnect(),this.canvas.removeEventListener("click",this._onClick),this.clearModel(),this.controls.dispose(),this.renderer.setAnimationLoop(null),this._vrSession&&(this._vrSession.end().catch(()=>{}),this._vrSession=null),this._arSession&&(this._arSession.end().catch(()=>{}),this._arSession=null),this.renderer.dispose()}}const rT=Te.forwardRef(function({onSelectionChange:e,onTreeChange:t,onMeasureChange:r,onManagerReady:o},l){const u=Te.useRef(null),h=Te.useRef(null),f=Te.useRef(null);return Te.useEffect(()=>{const d=new iT(u.current);return d.onSelectionChange=e,d.onMeasureChange=r,h.current=d,o==null||o(d),()=>{o==null||o(null),d.dispose()}},[]),Te.useImperativeHandle(l,()=>({async loadModel(d){await h.current.loadModel(d),t(h.current.getObjectTree()),e(null)},selectByUuid(d){h.current.selectByUuid(d)},getManager(){return h.current},async enterVR(){return h.current.enterVR()},async exitVR(){return h.current.exitVR()},isVRPresenting(){var d;return((d=h.current)==null?void 0:d.isVRPresenting())||!1},async enterAR(){return h.current.enterAR(f.current)},async exitAR(){return h.current.exitAR()},isARPresenting(){var d;return((d=h.current)==null?void 0:d.isARPresenting())||!1},isARPlaced(){var d;return((d=h.current)==null?void 0:d.isARPlaced())||!1}})),w.jsxs(w.Fragment,{children:[w.jsx("canvas",{ref:u,className:"viewport-canvas"}),w.jsx("div",{ref:f,id:"kinesis-ar-overlay",className:"ar-overlay"})]})});function q_({node:s,depth:e,selectedUuid:t,onSelect:r}){const o=s.isMesh,l=s.uuid===t;return w.jsxs("div",{children:[w.jsxs("div",{className:`tree-row${l?" tree-row--selected":""}${o?" tree-row--mesh":""}`,style:{paddingLeft:12+e*16},onClick:()=>o&&r(s.uuid),children:[w.jsx("span",{className:"tree-row__icon",children:o?"▢":"▾"}),w.jsx("span",{className:"tree-row__label",children:s.name})]}),s.children.map(u=>w.jsx(q_,{node:u,depth:e+1,selectedUuid:t,onSelect:r},u.uuid))]})}function sT({tree:s,selectedUuid:e,onSelect:t}){return w.jsxs("div",{className:"panel",children:[w.jsx("div",{className:"panel__header",children:"Object Tree"}),w.jsx("div",{className:"panel__body",children:s?w.jsx(q_,{node:s,depth:0,selectedUuid:e,onSelect:t}):w.jsx("div",{className:"panel__empty",children:"No model loaded. Import an .obj or .stl file to begin."})})]})}function zh(s){return Number(s).toFixed(2)}function Bh({label:s,v:e,suffix:t=""}){return w.jsxs("div",{className:"prop-row",children:[w.jsx("span",{className:"prop-row__label",children:s}),w.jsxs("span",{className:"prop-row__value",children:[zh(e.x),t,"  ",zh(e.y),t,"  ",zh(e.z),t]})]})}function oT({properties:s}){return w.jsxs("div",{className:"panel",children:[w.jsx("div",{className:"panel__header",children:"Properties"}),w.jsx("div",{className:"panel__body",children:s?w.jsxs(w.Fragment,{children:[w.jsxs("div",{className:"prop-row",children:[w.jsx("span",{className:"prop-row__label",children:"Name"}),w.jsx("span",{className:"prop-row__value",children:s.name})]}),w.jsx(Bh,{label:"Position",v:s.position}),w.jsx(Bh,{label:"Rotation",v:s.rotation,suffix:"°"}),w.jsx(Bh,{label:"Dimensions",v:s.dimensions}),w.jsxs("div",{className:"prop-row",children:[w.jsx("span",{className:"prop-row__label",children:"Vertices"}),w.jsx("span",{className:"prop-row__value",children:s.vertexCount})]}),w.jsxs("div",{className:"prop-row",children:[w.jsx("span",{className:"prop-row__label",children:"Faces"}),w.jsx("span",{className:"prop-row__value",children:s.faceCount})]})]}):w.jsx("div",{className:"panel__empty",children:"Select a part in the viewport or the tree."})})]})}const aT={idle:"Gesture: off",connecting:"Gesture: connecting…",connected:"Gesture: connected",disconnected:"Gesture: relay offline"};function lT({onHome:s,modelName:e,gestureStatus:t,activeGesture:r,gestureEnabled:o,onToggleGesture:l}){return w.jsxs("div",{className:"toolbar",children:[w.jsxs("button",{className:"toolbar__brand toolbar__brand--link",onClick:s,title:"Back to home",children:[w.jsx("span",{className:"toolbar__back","aria-hidden":"true",children:"←"}),"KINESIS ",w.jsx("span",{children:"/ Spatial Workspace"})]}),w.jsxs("div",{className:"toolbar__actions",children:[w.jsx("span",{className:"toolbar__model-name",children:e||"No model loaded"}),o?w.jsxs("button",{className:`gesture-pill gesture-pill--${t}`,onClick:l,title:"Click to turn off gesture control",children:[aT[t]||t,t==="connected"&&r&&r!=="NONE"&&w.jsx("em",{children:r})]}):w.jsx("button",{className:"btn btn--ghost",onClick:l,children:"Enable gestures"})]})]})}function cT({tabs:s,active:e,onSelect:t,badges:r={}}){return w.jsx("nav",{className:"dock glass","aria-label":"Workspace sections",children:s.map(o=>w.jsxs("button",{className:`dock__btn${e===o.id?" is-active":""}`,onClick:()=>t(o.id),"aria-pressed":e===o.id,title:o.title,children:[w.jsx(o.icon,{}),w.jsx("span",{children:o.label}),r[o.id]&&w.jsx("i",{className:"dock__dot"})]},o.id))})}function $s({id:s,active:e,title:t,sub:r,badge:o,onClose:l,children:u}){const h=e===s;return w.jsxs("section",{className:`drawer glass${h?" is-open":""}`,"aria-hidden":!h,"aria-label":t,children:[w.jsxs("header",{className:"drawer__head",children:[w.jsxs("div",{children:[w.jsx("h3",{children:t}),w.jsx("p",{children:r})]}),w.jsxs("div",{className:"drawer__head-right",children:[o,w.jsx("button",{className:"drawer__close",onClick:l,"aria-label":`Close ${t}`,children:w.jsx(N1,{})})]})]}),w.jsx("div",{className:"drawer__body",children:u})]})}const uT={idle:"Off",connecting:"Connecting…",connected:"Connected",disconnected:"Relay offline"};function hT(){const[s,e]=Te.useState({secure:window.isSecureContext,xr:!!navigator.xr,ar:null,vr:null});return Te.useEffect(()=>{let t=!0;if(navigator.xr)return Promise.all([navigator.xr.isSessionSupported("immersive-ar").catch(()=>!1),navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)]).then(([r,o])=>{t&&e(l=>({...l,ar:r,vr:o}))}),()=>{t=!1}},[]),s}function Kg(s,e){return s.secure?s.xr?s[e]===!1?{ok:!1,text:e==="ar"?"Not supported on this device. Use Chrome on an ARCore Android phone.":"Not supported on this device. Use the Quest browser."}:s[e]===null?{ok:!0,text:"Checking…"}:{ok:!0,text:"Ready"}:{ok:!1,text:"WebXR is not available in this browser."}:{ok:!1,text:"Needs https. Run npm run dev and open the https:// address on this device."}}function dT(){const[s,e]=Te.useState(null),t=async()=>{var h,f;const r=navigator.userAgent,o=(h=/Chrome\/(\d+)/.exec(r))==null?void 0:h[1],l=(f=/Android (\d+(\.\d+)?)/.exec(r))==null?void 0:f[1],u=[["Address",location.origin],["Secure (https)",window.isSecureContext?"yes":"NO: AR needs https"],["Browser",/iPhone|iPad|iPod/.test(r)?"iOS: WebXR AR not available":o?`Chrome ${o}${l?" / Android "+l:""}`:"not Chrome: use Chrome on Android"],["navigator.xr",navigator.xr?"present":"MISSING"]];if(navigator.xr)for(const d of["immersive-ar","immersive-vr"]){let m;try{m=await navigator.xr.isSessionSupported(d)}catch(g){m="error: "+g.message}u.push([d,m===!0?"supported":m===!1?"NOT supported":m])}e(u)};return w.jsxs(w.Fragment,{children:[w.jsx("button",{className:"btn btn--ghost",onClick:t,style:{marginTop:6},children:"Check AR support"}),s&&w.jsxs("ul",{className:"devices__hints",children:[s.map(([r,o])=>w.jsxs("li",{children:[w.jsx("b",{children:r}),w.jsx("span",{children:o})]},r)),s.some(([r,o])=>r==="immersive-ar"&&/NOT/.test(o))&&w.jsxs("li",{children:[w.jsx("b",{children:"Fix"}),w.jsx("span",{children:'Install / update "Google Play Services for AR" from the Play Store, then restart Chrome.'})]})]})]})}function fT({gestureEnabled:s,gestureStatus:e,activeGesture:t,onToggleGesture:r,onEnterVR:o,onToggleAR:l,arActive:u,hasModel:h,trackerNote:f,arError:d}){const m=hT(),g=Kg(m,"vr"),x=Kg(m,"ar");return w.jsxs("div",{className:"devices",children:[w.jsxs("div",{className:"devices__card",children:[w.jsxs("div",{className:"devices__row",children:[w.jsxs("div",{children:[w.jsx("h4",{children:"Hand gestures"}),w.jsx("p",{children:"Webcam tracking via the Python hand tracker."})]}),w.jsxs("span",{className:`gesture-pill gesture-pill--${s?e:"idle"}`,children:[s?uT[e]||e:"Off",s&&e==="connected"&&t&&t!=="NONE"&&w.jsx("em",{children:t})]})]}),w.jsx("button",{className:`btn ${s?"btn--tool btn--tool-active":"btn--accent"}`,onClick:r,children:s?"Turn off gestures":"Enable gestures"}),w.jsxs("ul",{className:"devices__hints",children:[w.jsxs("li",{children:[w.jsx("b",{children:"Pinch + move"}),w.jsx("span",{children:"Move"})]}),w.jsxs("li",{children:[w.jsx("b",{children:"Four fingers open"}),w.jsx("span",{children:"Scale"})]}),w.jsxs("li",{children:[w.jsx("b",{children:"Thumb + index"}),w.jsx("span",{children:"Rotate"})]})]}),w.jsxs("small",{children:["The hand tracker starts with ",w.jsx("code",{children:"npm run dev"}),". Select a part first, then pinch, spread or twist."]}),f&&w.jsx("small",{className:"devices__warn",children:f})]}),w.jsxs("div",{className:"devices__card",children:[w.jsx("h4",{children:"Quest 3S (VR)"}),w.jsx("p",{children:"Enter an immersive session with native hand tracking."}),w.jsx("button",{className:"btn btn--ghost",onClick:o,disabled:!g.ok,children:"🥽 Enter VR"}),w.jsx("small",{className:g.ok?"devices__ok":"devices__warn",children:g.text})]}),w.jsxs("div",{className:"devices__card",children:[w.jsx("h4",{children:"Phone AR"}),w.jsx("p",{children:"Place the model on a real surface using your phone."}),w.jsx("button",{className:"btn btn--ghost",onClick:l,disabled:!h&&!u||!x.ok,title:!h&&!u?"Load a model first":"Start an AR session on this phone",children:u?"📱 Exit AR":"📱 Start AR"}),w.jsx("small",{className:x.ok?"devices__ok":"devices__warn",children:x.text}),x.ok&&!h&&!u&&w.jsx("small",{children:"Load a model first (or join a collaboration room that has one)."}),d&&w.jsx("small",{className:"devices__warn",children:d}),w.jsx(dT,{})]})]})}const pT=s=>s.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim().replace(/^./,e=>e.toUpperCase()),mT=["sample_assembly.obj"];function Zg({onLoadFile:s,onLoadSample:e,compact:t}){const[r,o]=Te.useState(mT),[l,u]=Te.useState(!1),h=Te.useRef(null);Te.useEffect(()=>{let d=!0;return fetch("/models/index.json").then(m=>m.ok?m.json():Promise.reject()).then(m=>{d&&Array.isArray(m)&&m.length&&o(m)}).catch(()=>{}),()=>{d=!1}},[]),Te.useEffect(()=>{if(!l)return;const d=m=>{var g;(g=h.current)!=null&&g.contains(m.target)||u(!1)};return document.addEventListener("pointerdown",d),()=>document.removeEventListener("pointerdown",d)},[l]);const f=d=>{u(!1),e(`/models/${d}`)};return w.jsxs("div",{className:`model-actions${t?" model-actions--compact":""}`,children:[w.jsxs("div",{className:"samples",ref:h,children:[w.jsxs("button",{className:"btn btn--ghost samples__btn",onClick:()=>u(d=>!d),"aria-expanded":l,children:["Sample models ",w.jsx("span",{"aria-hidden":"true",children:l?"▴":"▾"})]}),l&&w.jsx("ul",{className:"samples__menu glass",role:"menu",children:r.map(d=>w.jsx("li",{children:w.jsxs("button",{role:"menuitem",onClick:()=>f(d),children:[pT(d)," ",w.jsx("small",{children:d.split(".").pop().toUpperCase()})]})},d))})]}),w.jsxs("label",{className:"btn btn--accent",children:["Import model",w.jsx("input",{type:"file",accept:".obj,.stl",hidden:!0,onChange:d=>{var g;const m=(g=d.target.files)==null?void 0:g[0];m&&s(m),d.target.value=""}})]})]})}function gT({disabled:s,explode:e,section:t,measure:r}){return w.jsxs("div",{className:"tools-bar",children:[w.jsxs("div",{className:"tools-bar__group",children:[w.jsx("span",{className:"tools-bar__label",children:"Explode"}),w.jsx("input",{type:"range",min:0,max:100,value:Math.round(e.factor*100),disabled:s||!e.available,onChange:o=>e.onChange(Number(o.target.value)/100)}),w.jsx("span",{className:"tools-bar__value",children:e.available||s?`${Math.round(e.factor*100)}%`:"single part"})]}),w.jsx("div",{className:"tools-bar__divider"}),w.jsxs("div",{className:"tools-bar__group",children:[w.jsx("button",{className:`btn btn--tool${t.enabled?" btn--tool-active":""}`,disabled:s,onClick:()=>t.onToggle(!t.enabled),children:"Section"}),t.enabled&&w.jsxs(w.Fragment,{children:[w.jsx("div",{className:"tools-bar__axis-group",children:["x","y","z"].map(o=>w.jsx("button",{className:`btn btn--axis${t.axis===o?" btn--axis-active":""}`,onClick:()=>t.onAxisChange(o),children:o.toUpperCase()},o))}),w.jsx("input",{type:"range",min:t.bounds.min,max:t.bounds.max,step:(t.bounds.max-t.bounds.min)/200||.01,value:t.offset,onChange:o=>t.onOffsetChange(Number(o.target.value))})]})]}),w.jsx("div",{className:"tools-bar__divider"}),w.jsxs("div",{className:"tools-bar__group",children:[w.jsx("button",{className:`btn btn--tool${r.active?" btn--tool-active":""}`,disabled:s,onClick:()=>r.onToggle(!r.active),children:"Measure"}),r.active&&w.jsx("span",{className:"tools-bar__value",children:r.distance!=null?`${r.distance.toFixed(3)} units`:"click two points on the model"})]})]})}function _T({selected:s,onApplyCommand:e}){const[t,r]=Te.useState(""),[o,l]=Te.useState(!1),[u,h]=Te.useState(!1),[f,d]=Te.useState([]),[m,g]=Te.useState([{role:"assistant",text:"AI Design Assistant ready. Select a part and say what you want to change."}]),x=Te.useRef(null);Te.useEffect(()=>()=>{var M;return(M=x.current)==null?void 0:M.stop()},[]);const S=async(M=t)=>{const _=M.trim();if(!(!_||u)){g(v=>[...v,{role:"user",text:_}]),r(""),h(!0);try{const v=await fetch("/api/ai/command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({command:_,selected:s})}),T=await v.json();if(!v.ok)throw new Error(T.error||"AI service unavailable");T.agentChain&&d(T.agentChain),T.toolCall&&e(T.toolCall),g(R=>[...R,{role:"assistant",text:T.explanation||"Command processed."}])}catch(v){g(T=>[...T,{role:"assistant",text:`AI error: ${v.message}`}])}finally{h(!1)}}},E=()=>{var v;const M=window.SpeechRecognition||window.webkitSpeechRecognition;if(!M){g(T=>[...T,{role:"assistant",text:"Voice input is not supported in this browser. Use Chrome or Edge."}]);return}if(o){(v=x.current)==null||v.stop(),l(!1);return}const _=new M;_.lang="en-US",_.interimResults=!1,_.continuous=!1,_.onstart=()=>l(!0),_.onend=()=>l(!1),_.onerror=()=>l(!1),_.onresult=T=>{const R=T.results[0][0].transcript;r(R),S(R)},x.current=_,_.start()};return w.jsxs("aside",{className:"ai-panel",children:[w.jsxs("div",{className:"ai-panel__header",children:[w.jsxs("div",{children:[w.jsx("div",{className:"ai-panel__title",children:"AI Design Assistant"}),w.jsx("div",{className:"ai-panel__sub",children:"Phase 3 + 5 · natural language, voice + agents"})]}),w.jsx("span",{className:"ai-badge",children:"AI"})]}),w.jsxs("div",{className:"ai-panel__selected",children:[w.jsx("span",{children:"Selected part"}),w.jsx("strong",{children:(s==null?void 0:s.name)||"None — select a part first"})]}),f.length>0&&w.jsx("div",{className:"ai-panel__agents",children:f.map((M,_)=>w.jsxs("span",{children:[_?"→ ":"",M.name.replace(" Agent","")]},M.id))}),w.jsx("div",{className:"ai-panel__messages",children:m.slice(-6).map((M,_)=>w.jsx("div",{className:`ai-message ai-message--${M.role}`,children:M.text},_))}),w.jsxs("div",{className:"ai-panel__examples",children:[w.jsx("button",{onClick:()=>S("Increase the selected part size by 20%"),children:"+20% size"}),w.jsx("button",{onClick:()=>S("Decrease the selected part size by 10%"),children:"-10% size"}),w.jsx("button",{onClick:()=>S("Move the selected part slightly to the right"),children:"Move right"}),w.jsx("button",{onClick:()=>S("Move the selected part backward"),children:"Move back"}),w.jsx("button",{onClick:()=>S("Rotate the selected part 30 degrees around Y"),children:"Rotate Y"}),w.jsx("button",{onClick:()=>S("Reset the selected part"),children:"Reset"}),w.jsx("button",{onClick:()=>S("Enable X section view"),children:"Section X"}),w.jsx("button",{onClick:()=>S("Measure the selected model"),children:"Measure"})]}),w.jsxs("div",{className:"ai-panel__input",children:[w.jsx("textarea",{value:t,rows:2,placeholder:"e.g. make it smaller, move left, rotate 30° around Y",onChange:M=>r(M.target.value),onKeyDown:M=>{M.key==="Enter"&&!M.shiftKey&&(M.preventDefault(),S())}}),w.jsxs("div",{className:"ai-panel__actions",children:[w.jsx("button",{className:`btn btn--voice${o?" btn--voice-active":""}`,onClick:E,children:o?"● Listening":"🎙 Voice"}),w.jsx("button",{className:"btn btn--accent",disabled:u||!t.trim(),onClick:()=>S(),children:u?"Thinking…":"Run command"})]})]})]})}function vT({simulation:s,heatmap:e,onToggleHeatmap:t,onRefresh:r}){return w.jsxs("aside",{className:"simulation-panel",children:[w.jsxs("div",{className:"simulation-panel__header",children:[w.jsxs("div",{children:[w.jsx("div",{className:"simulation-panel__title",children:"Live Simulation"}),w.jsx("div",{className:"simulation-panel__sub",children:"Phase 4 · instant engineering feedback"})]}),w.jsx("span",{className:`sim-status ${s!=null&&s.hasModel?"sim-status--live":""}`,children:"LIVE"})]}),w.jsxs("div",{className:"sim-metrics",children:[w.jsxs("div",{className:"sim-metric",children:[w.jsx("span",{children:"Estimated Mass"}),w.jsxs("strong",{children:[(s==null?void 0:s.massKg)??"—"," ",w.jsx("small",{children:"kg"})]})]}),w.jsxs("div",{className:"sim-metric",children:[w.jsx("span",{children:"Stress Index"}),w.jsxs("strong",{children:[(s==null?void 0:s.stressIndex)??"—"," ",w.jsx("small",{children:"/100"})]})]}),w.jsxs("div",{className:"sim-metric",children:[w.jsx("span",{children:"Max Stress"}),w.jsxs("strong",{children:[(s==null?void 0:s.maxStress)??"—"," ",w.jsx("small",{children:"MPa*"})]})]}),w.jsxs("div",{className:"sim-metric",children:[w.jsx("span",{children:"Safety"}),w.jsx("strong",{className:`safety safety--${(s==null?void 0:s.safety)||"none"}`,children:(s==null?void 0:s.safetyLabel)||"No model"})]})]}),w.jsxs("div",{className:"sim-controls",children:[w.jsx("button",{className:`btn btn--tool${e?" btn--tool-active":""}`,disabled:!(s!=null&&s.hasModel),onClick:()=>t(!e),children:e?"Hide Stress Heatmap":"Show Stress Heatmap"}),w.jsx("button",{className:"btn btn--ghost",disabled:!(s!=null&&s.hasModel),onClick:r,children:"Recalculate"})]}),w.jsxs("div",{className:"sim-legend",children:[w.jsx("span",{className:"legend-low"})," Low stress ",w.jsx("span",{className:"legend-mid"})," Medium ",w.jsx("span",{className:"legend-high"})," High"]}),w.jsx("div",{className:"sim-note",children:"*Simplified proxy calculation for project/demo feedback, not a certified FEA result. Assumes 1 model unit = 1 mm."})]})}const xT=s=>`${window.location.protocol==="https:"?"wss":"ws"}://${window.location.host}${s}`,yT=xT("/collab"),ST=2e3,MT=6;class ET{constructor({onStatusChange:e,onRemoteTransform:t,onRemoteSelection:r,onRoomState:o,onRemoteModel:l,onPresence:u,onConnected:h}={}){this.url=yT,this.ws=null,this.room=null,this.clientId=`${Date.now()}-${Math.random().toString(16).slice(2)}`,this.onStatusChange=e,this.onRemoteTransform=t,this.onRemoteSelection=r,this.onRoomState=o,this.onRemoteModel=l,this.onPresence=u,this.onConnected=h,this._reconnectTimer=null,this._closedByUser=!1,this._reconnectAttempts=0}connect(e){this.disconnect(),this._closedByUser=!1,this._reconnectAttempts=0,this.room=String(e||"kinesis-demo").trim().toUpperCase(),this._open()}_open(){var e;(e=this.onStatusChange)==null||e.call(this,"connecting");try{this.ws=new WebSocket(this.url)}catch{this._scheduleReconnect();return}this.ws.onopen=()=>{var t,r;this._reconnectAttempts=0,(t=this.onStatusChange)==null||t.call(this,"connected"),this._send({type:"join",room:this.room,clientId:this.clientId}),(r=this.onConnected)==null||r.call(this)},this.ws.onmessage=t=>{var o,l,u,h,f,d,m;let r;try{r=JSON.parse(t.data)}catch{return}if(r.clientId!==this.clientId)if(r.type==="state"){(o=this.onRoomState)==null||o.call(this,r.state||{});const g=(l=r.state)==null?void 0:l.model;(g!=null&&g.url||(u=g==null?void 0:g.transfer)!=null&&u.base64)&&((h=this.onRemoteModel)==null||h.call(this,g))}else r.type==="transform"?(f=this.onRemoteTransform)==null||f.call(this,r):r.type==="selection"?(d=this.onRemoteSelection)==null||d.call(this,r.syncId||r.uuid||null):r.type==="presence"&&((m=this.onPresence)==null||m.call(this,r))},this.ws.onerror=()=>{},this.ws.onclose=()=>{var t;(t=this.onStatusChange)==null||t.call(this,"offline"),!this._closedByUser&&this.room&&this._scheduleReconnect()}}_scheduleReconnect(){var e;if(clearTimeout(this._reconnectTimer),this._reconnectAttempts>=MT){(e=this.onStatusChange)==null||e.call(this,"failed");return}this._reconnectAttempts+=1,this._reconnectTimer=setTimeout(()=>{!this._closedByUser&&this.room&&this._open()},ST)}disconnect(){var e,t;this._closedByUser=!0,clearTimeout(this._reconnectTimer),(e=this.ws)==null||e.close(),this.ws=null,this.room=null,(t=this.onStatusChange)==null||t.call(this,"offline")}isConnected(){var e;return((e=this.ws)==null?void 0:e.readyState)===WebSocket.OPEN}_send(e){return!this.isConnected()||!this.room?!1:(this.ws.send(JSON.stringify({...e,room:this.room,clientId:this.clientId})),!0)}broadcastTransform(e,t,r){t&&this._send({type:"transform",uuid:e||null,syncId:r||e||null,transform:t,timestamp:Date.now()})}broadcastSelection(e,t){this._send({type:"selection",uuid:e||null,syncId:t||e||null})}broadcastSnapshot(e){e&&this._send({type:"snapshot",snapshot:e,timestamp:Date.now()})}broadcastModel(e){var t;(e!=null&&e.url||(t=e==null?void 0:e.transfer)!=null&&t.base64)&&this._send({type:"model",model:e})}}function wT({manager:s,onStatus:e}){const t=Te.useRef(null),[r,o]=Te.useState("KINESIS-DEMO"),[l,u]=Te.useState("offline"),[h,f]=Te.useState(!1),d=Te.useRef(null),m=Te.useRef(!1),g=Te.useRef(!1),x=Te.useRef(null),[S,E]=Te.useState(null);Te.useEffect(()=>{const _=new ET({onStatusChange:T=>{u(T),f(T==="connected"),T!=="connected"&&E(null),e==null||e(T)},onConnected:()=>{m.current=!1,clearTimeout(x.current),x.current=setTimeout(()=>{m.current||v()},1200)},onPresence:T=>{const R=typeof T.count=="number"?T.count:Array.isArray(T.clients)?T.clients.length:Array.isArray(T.peers)?T.peers.length:null;R!=null&&E(R)},onRemoteTransform:T=>s==null?void 0:s.applySharedTransform(T.syncId||T.uuid,T.transform,T.uuid),onRemoteSelection:T=>s==null?void 0:s.selectBySyncId(T),onRoomState:T=>{d.current=T||null,s==null||s.applySharedState(T),m.current||(m.current=!0,clearTimeout(x.current),T!=null&&T.model||v())},onRemoteModel:async T=>{var R;if(!(!s||s.modelRoot||!T)){g.current=!0;try{if((R=T.transfer)!=null&&R.base64){const P=atob(T.transfer.base64),O=new Uint8Array(P.length);for(let D=0;D<P.length;D++)O[D]=P.charCodeAt(D);const I=new File([O],T.transfer.name||"shared-model.obj",{type:T.transfer.type||"application/octet-stream"});await s.loadModel(I)}else T.url&&await s.loadModel(T.url);d.current&&s.applySharedState(d.current)}catch{}finally{g.current=!1}}}}),v=()=>{var T,R;s!=null&&s.modelRoot&&(_.broadcastModel((T=s.getModelSource)==null?void 0:T.call(s)),_.broadcastSnapshot((R=s.getCollaborationSnapshot)==null?void 0:R.call(s)))};return t.current=_,()=>{clearTimeout(x.current),_.disconnect()}},[s]),Te.useEffect(()=>{if(!s)return;const _=t.current,v=s.onTransformChange,T=s.onSelectionSync;return s.onTransformChange=(R,P,O)=>{v==null||v(R,P,O),_==null||_.broadcastTransform(R,P,O)},s.onSelectionSync=(R,P)=>{T==null||T(R,P),_==null||_.broadcastSelection(R,P)},s.onModelChange=R=>{var P;g.current||(_==null||_.broadcastModel(R),_==null||_.broadcastSnapshot((P=s.getCollaborationSnapshot)==null?void 0:P.call(s)))},()=>{s.onTransformChange=v||null,s.onSelectionSync=T||null,s.onModelChange=null}},[s]);const M=()=>{var _,v;h?(_=t.current)==null||_.disconnect():(v=t.current)==null||v.connect(r)};return w.jsxs("aside",{className:"collab-panel",children:[w.jsxs("div",{className:"collab-panel__header",children:[w.jsxs("div",{children:[w.jsx("div",{className:"collab-panel__title",children:"Live Collaboration"}),w.jsx("div",{className:"collab-panel__sub",children:"Phase 6 · shared 3D session"})]}),w.jsx("span",{className:`collab-status collab-status--${l}`,children:l})]}),w.jsxs("div",{className:"collab-panel__body",children:[w.jsx("label",{children:"Room code"}),w.jsxs("div",{className:"collab-panel__row",children:[w.jsx("input",{value:r,onChange:_=>o(_.target.value.toUpperCase()),disabled:h}),w.jsx("button",{className:"btn btn--accent",onClick:M,children:h?"Leave":"Join"})]}),w.jsxs("p",{children:[h&&`Connected to room ${r}${S!=null?` · ${S} in room`:""}. Selection, transforms and model files are shared live.`,!h&&l==="connecting"&&"Connecting to the collaboration server…",!h&&l==="failed"&&"Could not reach the collaboration server. Make sure npm run dev is running, then press Join again.",!h&&l!=="connecting"&&l!=="failed"&&"Pick a room code and press Join. On another device, open this same page and use the same code."]})]})]})}const TT=2e3;class AT{constructor(e,{url:t="ws://localhost:8765",onStatusChange:r,onGestureChange:o}={}){this.sceneManager=e,this.url=t,this.onStatusChange=r,this.onGestureChange=o,this.ws=null,this._reconnectTimer=null,this._closedByUser=!1,this._prevGesture="NONE",this._prev=null,this._scaleBaseline=null,this._scaleSmoothedDelta=0}connect(){this._closedByUser=!1,this._setStatus("connecting");try{this.ws=new WebSocket(this.url)}catch{this._scheduleReconnect();return}this.ws.onopen=()=>this._setStatus("connected"),this.ws.onmessage=e=>this._handleMessage(e.data),this.ws.onerror=()=>{},this.ws.onclose=()=>{this._setStatus("disconnected"),this._closedByUser||this._scheduleReconnect()}}disconnect(){var e;this._closedByUser=!0,clearTimeout(this._reconnectTimer),(e=this.ws)==null||e.close(),this.ws=null}_scheduleReconnect(){clearTimeout(this._reconnectTimer),this._reconnectTimer=setTimeout(()=>this.connect(),TT)}_setStatus(e){var t;(t=this.onStatusChange)==null||t.call(this,e)}_handleMessage(e){var l;let t;try{t=JSON.parse(e)}catch{return}const r=t.gesture||"NONE",o=new Ri(t.qx,t.qy,t.qz,t.qw);if(r!==this._prevGesture){this._prev={x:t.x,y:t.y,openness:t.openness,quat:o},this._scaleBaseline=r==="SCALE"?t.openness:null,this._scaleSmoothedDelta=0,this._prevGesture=r,(l=this.onGestureChange)==null||l.call(this,r);return}if(this._prev&&this.sceneManager.selected){if(r==="MOVE")this.sceneManager.translateSelectedBy(t.x-this._prev.x,t.y-this._prev.y);else if(r==="SCALE"){const u=Math.max(this._scaleBaseline??t.openness??0,.001),h=(t.openness-u)/u,f=.004,d=4,m=.2,g=Math.abs(h)<f?0:h;this._scaleSmoothedDelta+=(g-this._scaleSmoothedDelta)*m;const x=kn.clamp(1+this._scaleSmoothedDelta*d,.98,1.02);Math.abs(x-1)>1e-4&&this.sceneManager.scaleSelectedByFactor(x)}else if(r==="ROTATE"){const u=o.clone().multiply(this._prev.quat.clone().invert());this.sceneManager.rotateSelectedByDelta(u)}r!=="NONE"&&this.sceneManager.refreshSelectedProperties()}this._prev={x:t.x,y:t.y,openness:t.openness,quat:o}}}const Qg=[{id:"model",label:"Model",icon:H_,title:"Model: import, parts, properties",sub:"Import, browse parts, inspect properties"},{id:"inspect",label:"Inspect",icon:L1,title:"Inspect: explode, section, measure",sub:"Explode, section and measure"},{id:"ai",label:"AI",icon:V_,title:"AI design assistant",sub:"Natural language, voice and agents"},{id:"sim",label:"Simulate",icon:G_,title:"Live simulation",sub:"Mass, stress and safety feedback"},{id:"collab",label:"Collab",icon:j_,title:"Live collaboration",sub:"Shared 3D room"},{id:"devices",label:"Devices",icon:W_,title:"Gestures, VR and AR",sub:"Gestures, Quest 3S and phone AR"}],RT=`${window.location.protocol==="https:"?"wss":"ws"}://${window.location.host}/gesture`;function bT({onHome:s}){const e=Te.useRef(null),t=Te.useRef(null),[r,o]=Te.useState(null),[l,u]=Te.useState(null),[h,f]=Te.useState(null),[d,m]=Te.useState(null),[g,x]=Te.useState(0),[S,E]=Te.useState(!1),[M,_]=Te.useState({enabled:!1,axis:"x",offset:0,bounds:{min:-1,max:1}}),[v,T]=Te.useState(!1),[R,P]=Te.useState(null),[O,I]=Te.useState({hasModel:!1,massKg:null,stressIndex:null,maxStress:null,safety:"none",safetyLabel:"No model"}),[D,V]=Te.useState(!1),[ue,A]=Te.useState(!1),[L,te]=Te.useState("idle"),[X,ce]=Te.useState("NONE"),[ae,q]=Te.useState(null),[K,z]=Te.useState(null),[he,re]=Te.useState(!1),[k,le]=Te.useState(!1),Le=!!r,[Z,fe]=Te.useState("model"),[ye,Me]=Te.useState("offline"),be=ne=>fe(pe=>pe===ne?null:ne);Te.useEffect(()=>{const ne=pe=>{pe.key==="Escape"&&fe(null)};return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[]);const Pe=Te.useCallback(ne=>{var ot;if(!ne)return;ne.onSimulationChange=I,ne.onArPlacedChange=le,ne.onArSessionChange=re,ne.onModelLoaded=(_e,Ie)=>{o(ne.getObjectTree()),f(Ie||"shared-model"),x(0),E(ne.getExplodeAvailable()),_({enabled:!1,axis:"x",offset:0,bounds:ne.getSectionBounds()}),ne.setSectionEnabled(!1),T(!1),ne.setMeasureActive(!1),m(null)},q(ne);const pe=new AT(ne,{url:RT,onStatusChange:te,onGestureChange:ce});(ot=t.current)==null||ot.disconnect(),t.current=pe},[]);Te.useEffect(()=>()=>{var ne;(ne=t.current)==null||ne.disconnect()},[]);const $e=()=>{const ne=t.current;ne&&(ue?(ne.disconnect(),A(!1),te("idle")):(A(!0),ne.connect(),z(null),fetch("/__kinesis/tracker/start",{method:"POST"}).then(pe=>pe.json()).then(pe=>{pe&&pe.ok===!1&&pe.reason&&z(`Hand tracker not started: ${pe.reason}`)}).catch(()=>{})))},st=async ne=>{m(null);try{await e.current.loadModel(ne),f(ne instanceof File?ne.name:ne.split("/").pop());const pe=e.current.getManager();x(0),E(pe.getExplodeAvailable());const ot=pe.getSectionBounds();_({enabled:!1,axis:"x",offset:0,bounds:ot}),pe.setSectionEnabled(!1),T(!1),pe.setMeasureActive(!1)}catch(pe){m(pe.message)}},ut=ne=>{e.current.selectByUuid(ne)},G=ne=>{x(ne),e.current.getManager().setExplodeFactor(ne)},Bt=ne=>{_(pe=>({...pe,enabled:ne})),e.current.getManager().setSectionEnabled(ne)},ht=ne=>{const pe=e.current.getManager();pe.setSectionAxis(ne),_(ot=>({...ot,axis:ne,offset:0,bounds:pe.getSectionBounds()}))},dt=ne=>{_(pe=>({...pe,offset:ne})),e.current.getManager().setSectionOffset(ne)},Ke=ne=>{T(ne),e.current.getManager().setMeasureActive(ne),ne||P(null)},xt=Te.useCallback(ne=>P(ne),[]),Je=async()=>{var ne;try{await((ne=e.current)==null?void 0:ne.enterVR())}catch(pe){m(pe.message||"Could not start VR.")}},U=async()=>{var ne,pe;try{he?(await((ne=e.current)==null?void 0:ne.exitAR()),re(!1),le(!1)):(m(null),await((pe=e.current)==null?void 0:pe.enterAR()),re(!0))}catch(ot){m(ot.message||"Could not start AR.")}},C=ne=>{var Ie,it;const pe=(Ie=e.current)==null?void 0:Ie.getManager();if(!pe||["scale","move","rotate","reset"].includes((it=ne==null?void 0:ne.arguments)==null?void 0:it.action)&&!pe.selected)return;const _e=(ne==null?void 0:ne.arguments)||{};if(ne.name==="transform_selected_part"){if(_e.action==="scale"&&Number.isFinite(_e.factor)&&pe.scaleSelectedByFactor(_e.factor),_e.action==="move"&&pe.translateSelectedBy(Number(_e.dx||0),Number(_e.dy||0),Number(_e.dz||0)),_e.action==="explode"){const Ze=kn.clamp(Number(_e.explodeFactor??.7),0,1);pe.setExplodeFactor(Ze),x(Ze)}if(_e.action==="section"){const Ze=_e.sectionAxis||"x";pe.setSectionAxis(Ze),pe.setSectionEnabled(_e.sectionEnabled!==!1),_(Be=>({...Be,axis:Ze,enabled:_e.sectionEnabled!==!1,offset:0,bounds:pe.getSectionBounds()}))}if(_e.action==="measure"&&(pe.setMeasureActive(_e.measureEnabled!==!1),T(_e.measureEnabled!==!1)),_e.action==="reset"&&pe.resetSelectedTransform(),_e.action==="rotate"){const Ze=new Ri().setFromEuler(new ai(kn.degToRad(Number(_e.rx||0)),kn.degToRad(Number(_e.ry||0)),kn.degToRad(Number(_e.rz||0))));pe.rotateSelectedByDelta(Ze)}pe.refreshSelectedProperties()}},J=ne=>{var pe,ot;V(ne),(ot=(pe=e.current)==null?void 0:pe.getManager())==null||ot.setHeatmapEnabled(ne)},me=()=>{var ne,pe;return(pe=(ne=e.current)==null?void 0:ne.getManager())==null?void 0:pe.calculateSimulation()},ve=ne=>Qg.find(pe=>pe.id===ne),ge=()=>fe(null),je=ne=>st(ne||"/models/sample_assembly.obj");return w.jsxs("div",{className:"app",children:[w.jsx(lT,{onHome:s,modelName:h,gestureStatus:L,activeGesture:X,gestureEnabled:ue,onToggleGesture:$e}),w.jsx("div",{className:"app__body",children:w.jsxs("div",{className:"app__viewport-wrap",children:[w.jsx(rT,{ref:e,onTreeChange:o,onSelectionChange:u,onMeasureChange:xt,onManagerReady:Pe}),d&&w.jsx("div",{className:"viewport-error",children:d}),!Le&&w.jsxs("div",{className:"empty-state glass",children:[w.jsx("h2",{children:"No model yet"}),w.jsx("p",{children:"Load the sample assembly or import your own OBJ / STL to begin."}),w.jsx(Zg,{onLoadFile:st,onLoadSample:je})]}),(R==null?void 0:R.pointCount)===2&&R.screenA&&R.screenB&&w.jsxs("div",{className:"measure-label",style:{left:(R.screenA.x+R.screenB.x)/2,top:(R.screenA.y+R.screenB.y)/2},children:[R.distance.toFixed(3)," units"]}),v&&!Le&&w.jsx("div",{className:"viewport-error",children:"Load a model before measuring."}),w.jsx(cT,{tabs:Qg,active:Z,onSelect:be,badges:{devices:ue&&L==="connected",collab:ye==="connected",sim:!!(O!=null&&O.hasModel)&&D}}),w.jsxs($s,{id:"model",active:Z,title:"Model",sub:ve("model").sub,onClose:ge,children:[w.jsx(Zg,{onLoadFile:st,onLoadSample:je}),w.jsx("div",{className:"drawer__chip",children:h||"No model loaded"}),w.jsx(sT,{tree:r,selectedUuid:l==null?void 0:l.uuid,onSelect:ut}),w.jsx(oT,{properties:l})]}),w.jsxs($s,{id:"inspect",active:Z,title:"Inspect",sub:ve("inspect").sub,onClose:ge,children:[!Le&&w.jsx("p",{className:"drawer__hint",children:"Load a model in the Model section to use these tools."}),w.jsx(gT,{disabled:!Le,explode:{factor:g,available:S,onChange:G},section:{enabled:M.enabled,axis:M.axis,offset:M.offset,bounds:M.bounds,onToggle:Bt,onAxisChange:ht,onOffsetChange:dt},measure:{active:v,distance:R==null?void 0:R.distance,onToggle:Ke}})]}),w.jsx($s,{id:"ai",active:Z,title:"AI assistant",sub:ve("ai").sub,onClose:ge,children:w.jsx(_T,{selected:l,onApplyCommand:C})}),w.jsx($s,{id:"sim",active:Z,title:"Live simulation",sub:ve("sim").sub,badge:w.jsx("span",{className:`sim-status ${O!=null&&O.hasModel?"sim-status--live":""}`,children:"LIVE"}),onClose:ge,children:w.jsx(vT,{simulation:O,heatmap:D,onToggleHeatmap:J,onRefresh:me})}),w.jsx($s,{id:"collab",active:Z,title:"Collaboration",sub:ve("collab").sub,badge:w.jsx("span",{className:`collab-status collab-status--${ye}`,children:ye}),onClose:ge,children:w.jsx(wT,{manager:ae,onStatus:Me})}),w.jsx($s,{id:"devices",active:Z,title:"Devices",sub:ve("devices").sub,onClose:ge,children:w.jsx(fT,{gestureEnabled:ue,gestureStatus:L,activeGesture:X,onToggleGesture:$e,onEnterVR:Je,onToggleAR:U,arActive:he,arError:d,hasModel:Le,trackerNote:K})})]})})]})}const Kl=()=>window.location.hash.replace(/^#/,"")==="/workspace"?"/workspace":"/",CT=380;function PT(){const[s,e]=Te.useState(Kl),[t,r]=Te.useState("in"),o=Te.useRef(null),[l,u]=Te.useState(()=>{if(Kl()==="/workspace")return"done";try{if(sessionStorage.getItem("kinesis-intro")==="1")return"done"}catch{}return"play"});Te.useEffect(()=>{const g=()=>{e(Kl()),r("in")};return window.addEventListener("hashchange",g),()=>{window.removeEventListener("hashchange",g),clearTimeout(o.current)}},[]);const h=Te.useCallback(g=>{g!==Kl()&&(r("out"),clearTimeout(o.current),o.current=setTimeout(()=>{window.location.hash=g},CT))},[]),f=Te.useCallback(()=>u("exit"),[]),d=Te.useCallback(()=>{try{sessionStorage.setItem("kinesis-intro","1")}catch{}u("done")},[]),m=l!=="play";return w.jsxs(w.Fragment,{children:[m&&w.jsx("div",{className:`page-shell page-shell--${t}`,children:s==="/workspace"?w.jsx(bT,{onHome:()=>h("/")}):w.jsx(U1,{onLaunch:()=>h("/workspace")})},s),l!=="done"&&w.jsx(V0,{onExit:f,onDone:d})]})}class LT extends D0.Component{constructor(e){super(e),this.state={error:null}}static getDerivedStateFromError(e){return{error:e}}render(){return this.state.error?w.jsxs("div",{style:{padding:24,fontFamily:"system-ui",background:"#07041a",color:"#e8a3a3",height:"100vh"},children:[w.jsx("h2",{children:"Kinesis hit an error"}),w.jsx("pre",{style:{whiteSpace:"pre-wrap",marginTop:12},children:this.state.error.stack||this.state.error.message}),w.jsx("p",{style:{marginTop:12,color:"#c7cad0"},children:"During a live demo: click Reload first — most render errors clear on a fresh mount without losing the running gesture/AI/collab servers. If it recurs immediately, it's a real bug, not a fluke — fix and restart the dev server."}),w.jsx("button",{onClick:()=>this.setState({error:null}),style:{marginTop:12,padding:"8px 16px",background:"#8b6cff",color:"#07041a",border:"none",borderRadius:4,fontWeight:700,cursor:"pointer"},children:"Reload Kinesis"})]}):this.props.children}}z0.createRoot(document.getElementById("root")).render(w.jsx(Te.StrictMode,{children:w.jsx(LT,{children:w.jsx(PT,{})})}));
