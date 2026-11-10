"use strict";var s=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(t){throw (r=0, t)}};};var a=s(function(p,i){
var u=require('@stdlib/assert-is-array/dist'),n=require('@stdlib/error-tools-fmtprodmsg/dist'),v=/^(?:0|[1-9][0-9]*)$/;function f(e,r){if(u(e)){if(r==="-")return e.length;if(!v.test(r))throw new Error(n("invalid argument. Invalid array index in pointer. Value: `%s`.",r));return parseInt(r,10)}return r}i.exports=f
});var l=a();module.exports=l;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
