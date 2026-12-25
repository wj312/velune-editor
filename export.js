(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.vC(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.j(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.mU(b)
return new t(c,this)}:function(){if(t===null)t=A.mU(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.mU(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
mY(a,b,c,d){return{i:a,p:b,e:c,x:d}},
lS(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.mV==null){A.vb()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.f(A.oq("Return interceptor for "+A.C(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.le
if(p==null)p=$.le=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.vi(a)
if(q!=null)return q
if(typeof a=="function")return B.dd
t=Object.getPrototypeOf(a)
if(t==null)return B.cd
if(t===Object.prototype)return B.cd
if(typeof r=="function"){p=$.le
if(p==null)p=$.le=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.aR,enumerable:false,writable:true,configurable:true})
return B.aR}return B.aR},
mk(a,b){if(a<0||a>4294967295)throw A.f(A.aj(a,0,4294967295,"length",null))
return J.nQ(new Array(a),b)},
ap(a,b){if(a<0||a>4294967295)throw A.f(A.aj(a,0,4294967295,"length",null))
return J.nQ(new Array(a),b)},
ml(a,b){if(a<0)throw A.f(A.bq("Length must be a non-negative integer: "+a))
return A.j(new Array(a),b.m("q<0>"))},
aN(a,b){if(a<0)throw A.f(A.bq("Length must be a non-negative integer: "+a))
return A.j(new Array(a),b.m("q<0>"))},
nQ(a,b){var t=A.j(a,b.m("q<0>"))
t.$flags=1
return t},
qP(a,b){var t=u.bP
return J.q4(t.a(a),t.a(b))},
nR(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
qQ(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.nR(s))break;++b}return b},
qR(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.a(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.nR(r))break}return b},
d3(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.eA.prototype
return J.hp.prototype}if(typeof a=="string")return J.cy.prototype
if(a==null)return J.eB.prototype
if(typeof a=="boolean")return J.ho.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bE.prototype
if(typeof a=="symbol")return J.dA.prototype
if(typeof a=="bigint")return J.dz.prototype
return a}if(a instanceof A.W)return a
return J.lS(a)},
a3(a){if(typeof a=="string")return J.cy.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bE.prototype
if(typeof a=="symbol")return J.dA.prototype
if(typeof a=="bigint")return J.dz.prototype
return a}if(a instanceof A.W)return a
return J.lS(a)},
bc(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bE.prototype
if(typeof a=="symbol")return J.dA.prototype
if(typeof a=="bigint")return J.dz.prototype
return a}if(a instanceof A.W)return a
return J.lS(a)},
v7(a){if(typeof a=="number")return J.dy.prototype
if(typeof a=="string")return J.cy.prototype
if(a==null)return a
if(!(a instanceof A.W))return J.dL.prototype
return a},
bd(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bE.prototype
if(typeof a=="symbol")return J.dA.prototype
if(typeof a=="bigint")return J.dz.prototype
return a}if(a instanceof A.W)return a
return J.lS(a)},
aY(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.d3(a).a0(a,b)},
d(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.vf(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.a3(a).h(a,b)},
Z(a,b,c){return J.bc(a).i(a,b,c)},
q0(a,b){return J.bc(a).D(a,b)},
nf(a,b,c){return J.bd(a).fS(a,b,c)},
ng(a,b,c){return J.bd(a).fT(a,b,c)},
q1(a,b,c){return J.bd(a).fU(a,b,c)},
q2(a,b,c){return J.bd(a).fV(a,b,c)},
m9(a,b,c){return J.bd(a).fW(a,b,c)},
q3(a){return J.bd(a).fX(a)},
nh(a,b,c){return J.bd(a).dB(a,b,c)},
aG(a,b,c){return J.bd(a).fY(a,b,c)},
G(a){return J.bd(a).fZ(a)},
H(a,b,c){return J.bd(a).cR(a,b,c)},
q4(a,b){return J.v7(a).cb(a,b)},
iC(a,b){return J.bc(a).aR(a,b)},
e1(a,b,c,d){return J.bc(a).a7(a,b,c,d)},
q5(a){return J.bd(a).gt(a)},
bn(a){return J.d3(a).gJ(a)},
bo(a){return J.bc(a).gG(a)},
av(a){return J.a3(a).gq(a)},
q6(a){return J.bd(a).gcZ(a)},
q7(a){return J.d3(a).gaO(a)},
q8(a,b,c){return J.bc(a).d8(a,b,c)},
q9(a,b,c,d){return J.bc(a).ai(a,b,c,d)},
qa(a,b,c,d,e){return J.bc(a).a4(a,b,c,d,e)},
iD(a,b){return J.bc(a).b7(a,b)},
ma(a,b,c){return J.bc(a).cc(a,b,c)},
qb(a,b){return J.bc(a).ho(a,b)},
d8(a){return J.d3(a).H(a)},
hc:function hc(){},
ho:function ho(){},
eB:function eB(){},
eC:function eC(){},
c6:function c6(){},
hG:function hG(){},
dL:function dL(){},
bE:function bE(){},
dz:function dz(){},
dA:function dA(){},
q:function q(a){this.$ti=a},
hn:function hn(){},
jr:function jr(a){this.$ti=a},
ck:function ck(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dy:function dy(){},
eA:function eA(){},
hp:function hp(){},
cy:function cy(){}},A={mm:function mm(){},
mc(a,b,c){if(u.X.b(a))return new A.fo(a,b.m("@<0>").b0(c).m("fo<1,2>"))
return new A.cl(a,b.m("@<0>").b0(c).m("cl<1,2>"))},
nU(a){return new A.dB("Field '"+a+"' has been assigned during initialization.")},
jC(a){return new A.dB("Field '"+a+"' has not been initialized.")},
qU(a){return new A.dB("Field '"+a+"' has already been initialized.")},
bK(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
ki(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
p3(a,b,c){return a},
mW(a){var t,s
for(t=$.aW.length,s=0;s<t;++s)if(a===$.aW[s])return!0
return!1},
cU(a,b,c,d){A.aR(b,"start")
if(c!=null){A.aR(c,"end")
if(b>c)A.a1(A.aj(b,0,c,"start",null))}return new A.f8(a,b,c,d.m("f8<0>"))},
r_(a,b,c,d){if(u.X.b(a))return new A.ea(a,b,c.m("@<0>").b0(d).m("ea<1,2>"))
return new A.cB(a,b,c.m("@<0>").b0(d).m("cB<1,2>"))},
om(a,b,c){var t="count"
if(u.X.b(a)){A.iI(b,t,u.p)
A.aR(b,t)
return new A.dn(a,b,c.m("dn<0>"))}A.iI(b,t,u.p)
A.aR(b,t)
return new A.bJ(a,b,c.m("bJ<0>"))},
ez(){return new A.dK("No element")},
nP(){return new A.dK("Too few elements")},
l8:function l8(a){this.a=0
this.b=a},
ce:function ce(){},
e4:function e4(a,b){this.a=a
this.$ti=b},
cl:function cl(a,b){this.a=a
this.$ti=b},
fo:function fo(a,b){this.a=a
this.$ti=b},
fn:function fn(){},
e5:function e5(a,b){this.a=a
this.$ti=b},
dB:function dB(a){this.a=a},
aw:function aw(a){this.a=a},
kg:function kg(){},
y:function y(){},
ac:function ac(){},
f8:function f8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cA:function cA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cB:function cB(a,b,c){this.a=a
this.b=b
this.$ti=c},
ea:function ea(a,b,c){this.a=a
this.b=b
this.$ti=c},
eF:function eF(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
cC:function cC(a,b,c){this.a=a
this.b=b
this.$ti=c},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
fm:function fm(a,b,c){this.a=a
this.b=b
this.$ti=c},
bJ:function bJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
dn:function dn(a,b,c){this.a=a
this.b=b
this.$ti=c},
f4:function f4(a,b,c){this.a=a
this.b=b
this.$ti=c},
eb:function eb(a){this.$ti=a},
ec:function ec(a){this.$ti=a},
ax:function ax(){},
bM:function bM(){},
dM:function dM(){},
f2:function f2(a,b){this.a=a
this.$ti=b},
fE:function fE(){},
qs(){throw A.f(A.by("Cannot modify constant Set"))},
ps(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
vf(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.dX.b(a)},
C(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.d8(a)
return t},
f_(a){var t,s=$.og
if(s==null)s=$.og=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
ri(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.a(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
hJ(a){var t,s,r,q
if(a instanceof A.W)return A.aV(A.aX(a),null)
t=J.d3(a)
if(t===B.dc||t===B.de||u.cx.b(a)){s=B.aV(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aV(A.aX(a),null)},
oh(a){var t,s,r
if(a==null||typeof a=="number"||A.mQ(a))return J.d8(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bW)return a.H(0)
if(a instanceof A.aU)return a.fC(!0)
t=$.pY()
for(s=0;s<1;++s){r=t[s].mf(a)
if(r!=null)return r}return"Instance of '"+A.hJ(a)+"'"},
of(a){var t,s,r,q,p=a.length
if(p<=500)return String.fromCharCode.apply(null,a)
for(t="",s=0;s<p;s=r){r=s+500
q=r<p?r:p
t+=String.fromCharCode.apply(null,a.slice(s,q))}return t},
rj(a){var t,s,r,q=A.j([],u.t)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.J)(a),++s){r=a[s]
if(!A.is(r))throw A.f(A.bV(r))
if(r<=65535)B.c.D(q,r)
else if(r<=1114111){B.c.D(q,55296+(B.a.k(r-65536,10)&1023))
B.c.D(q,56320+(r&1023))}else throw A.f(A.bV(r))}return A.of(q)},
oi(a){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(!A.is(r))throw A.f(A.bV(r))
if(r<0)throw A.f(A.bV(r))
if(r>65535)return A.rj(a)}return A.of(a)},
rk(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
dG(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.k(t,10)|55296)>>>0,t&1023|56320)}throw A.f(A.aj(a,0,1114111,null,null))},
d4(a){throw A.f(A.bV(a))},
a(a,b){if(a==null)J.av(a)
throw A.f(A.iv(a,b))},
iv(a,b){var t,s="index"
if(!A.is(b))return new A.bp(!0,b,s,null)
t=A.l(J.av(a))
if(b<0||b>=t)return A.hb(b,t,a,null,s)
return A.mB(b,s)},
uW(a,b,c){if(a<0||a>c)return A.aj(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aj(b,a,c,"end",null)
return new A.bp(!0,b,"end",null)},
bV(a){return new A.bp(!0,a,null,null)},
f(a){return A.ag(a,new Error())},
ag(a,b){var t
if(a==null)a=new A.fa()
b.dartException=a
t=A.vE
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
vE(){return J.d8(this.dartException)},
a1(a,b){throw A.ag(a,b==null?new Error():b)},
b(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.a1(A.u_(a,b,c),t)},
u_(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.c.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.fb("'"+t+"': Cannot "+p+" "+m+l+o)},
J(a){throw A.f(A.aK(a))},
bL(a){var t,s,r,q,p,o
a=A.vs(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.j([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.kt(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
ku(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
oo(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
mo(a,b){var t=b==null,s=t?null:b.method
return new A.ht(a,s,t?null:b.receiver)},
d7(a){if(a==null)return new A.jQ(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.d6(a,a.dartException)
return A.uH(a)},
d6(a,b){if(u.fz.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
uH(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.k(s,16)&8191)===10)switch(r){case 438:return A.d6(a,A.mo(A.C(t)+" (Error "+r+")",null))
case 445:case 5007:A.C(t)
return A.d6(a,new A.eP())}}if(a instanceof TypeError){q=$.py()
p=$.pz()
o=$.pA()
n=$.pB()
m=$.pE()
l=$.pF()
k=$.pD()
$.pC()
j=$.pH()
i=$.pG()
h=q.bQ(t)
if(h!=null)return A.d6(a,A.mo(A.S(t),h))
else{h=p.bQ(t)
if(h!=null){h.method="call"
return A.d6(a,A.mo(A.S(t),h))}else if(o.bQ(t)!=null||n.bQ(t)!=null||m.bQ(t)!=null||l.bQ(t)!=null||k.bQ(t)!=null||n.bQ(t)!=null||j.bQ(t)!=null||i.bQ(t)!=null){A.S(t)
return A.d6(a,new A.eP())}}return A.d6(a,new A.i3(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.f5()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.d6(a,new A.bp(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.f5()
return a},
mZ(a){if(a==null)return J.bn(a)
if(typeof a=="object")return A.f_(a)
return J.bn(a)},
uQ(a){if(typeof a=="number")return B.b.gJ(a)
if(a instanceof A.io)return A.f_(a)
if(a instanceof A.aU)return a.gJ(a)
return A.mZ(a)},
pb(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.i(0,a[t],a[s])}return b},
v_(a,b){var t,s=a.length
for(t=0;t<s;++t)b.D(0,a[t])
return b},
uc(a,b,c,d,e,f){u.Z.a(a)
switch(A.l(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.lb("Unsupported number of arguments for wrapped closure"))},
uR(a,b){var t=a.$identity
if(!!t)return t
t=A.uS(a,b)
a.$identity=t
return t},
uS(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.uc)},
qn(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.hY().constructor.prototype):Object.create(new A.d9(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.nr(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.qj(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.nr(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
qj(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.qf)}throw A.f("Error in functionType of tearoff")},
qk(a,b,c,d){var t=A.np
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
nr(a,b,c,d){if(c)return A.qm(a,b,d)
return A.qk(b.length,d,a,b)},
ql(a,b,c,d){var t=A.np,s=A.qg
switch(b?-1:a){case 0:throw A.f(new A.hW("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
qm(a,b,c){var t,s
if($.nn==null)$.nn=A.nm("interceptor")
if($.no==null)$.no=A.nm("receiver")
t=b.length
s=A.ql(t,c,a,b)
return s},
mU(a){return A.qn(a)},
qf(a,b){return A.fD(v.typeUniverse,A.aX(a.a),b)},
np(a){return a.a},
qg(a){return a.b},
nm(a){var t,s,r,q=new A.d9("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.f(A.bq("Field name "+a+" not found."))},
pg(a){return v.getIsolateTag(a)},
xk(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
vi(a){var t,s,r,q,p,o=A.S($.ph.$1(a)),n=$.lN[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.lW[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.lv($.p0.$2(a,o))
if(r!=null){n=$.lN[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.lW[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.lZ(t)
$.lN[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.lW[o]=t
return t}if(q==="-"){p=A.lZ(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.pn(a,t)
if(q==="*")throw A.f(A.oq(o))
if(v.leafTags[o]===true){p=A.lZ(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.pn(a,t)},
pn(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.mY(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
lZ(a){return J.mY(a,!1,null,!!a.$iaO)},
vk(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.lZ(t)
else return J.mY(t,c,null,null)},
vb(){if(!0===$.mV)return
$.mV=!0
A.vc()},
vc(){var t,s,r,q,p,o,n,m
$.lN=Object.create(null)
$.lW=Object.create(null)
A.va()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.po.$1(p)
if(o!=null){n=A.vk(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
va(){var t,s,r,q,p,o,n=B.cH()
n=A.dX(B.cI,A.dX(B.cJ,A.dX(B.aW,A.dX(B.aW,A.dX(B.cK,A.dX(B.cL,A.dX(B.cM(B.aV),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.ph=new A.lT(q)
$.p0=new A.lU(p)
$.po=new A.lV(o)},
dX(a,b){return a(b)||b},
tx(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.a(b,t)
if(!J.aY(s,b[t]))return!1}return!0},
uU(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
vs(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
ak:function ak(a,b){this.a=a
this.b=b},
cf:function cf(a,b){this.a=a
this.b=b},
bk:function bk(a,b,c){this.a=a
this.b=b
this.c=c},
fw:function fw(a){this.a=a},
dm:function dm(){},
iW:function iW(a,b,c){this.a=a
this.b=b
this.c=c},
e8:function e8(a,b,c){this.a=a
this.b=b
this.$ti=c},
fp:function fp(a,b){this.a=a
this.$ti=b},
cY:function cY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bZ:function bZ(a,b){this.a=a
this.$ti=b},
e7:function e7(){},
ei:function ei(a,b){this.a=a
this.$ti=b},
f3:function f3(){},
kt:function kt(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eP:function eP(){},
ht:function ht(a,b,c){this.a=a
this.b=b
this.c=c},
i3:function i3(a){this.a=a},
jQ:function jQ(a){this.a=a},
bW:function bW(){},
fN:function fN(){},
fO:function fO(){},
hZ:function hZ(){},
hY:function hY(){},
d9:function d9(a,b){this.a=a
this.b=b},
hW:function hW(a){this.a=a},
bh:function bh(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jA:function jA(a){this.a=a},
jJ:function jJ(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ay:function ay(a,b){this.a=a
this.$ti=b},
X:function X(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
jK:function jK(a,b){this.a=a
this.$ti=b},
ab:function ab(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bF:function bF(a,b){this.a=a
this.$ti=b},
eD:function eD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cz:function cz(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
lT:function lT(a){this.a=a},
lU:function lU(a){this.a=a},
lV:function lV(a){this.a=a},
aU:function aU(){},
d0:function d0(){},
dR:function dR(){},
dS:function dS(){},
vC(a){throw A.ag(A.nU(a),new Error())},
c(){throw A.ag(A.jC(""),new Error())},
B(){throw A.ag(A.qU(""),new Error())},
pr(){throw A.ag(A.nU(""),new Error())},
ov(){var t=new A.l9()
return t.b=t},
l9:function l9(){this.b=null},
aC(a,b,c){},
p(a){var t,s,r
if(u.iy.b(a))return a
t=J.a3(a)
s=A.O(t.gq(a),null,!1,u.oH)
for(r=0;r<t.gq(a);++r)B.c.i(s,r,t.h(a,r))
return s},
r0(a,b,c){A.aC(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
r1(a){return new Float32Array(a)},
r2(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,4)
return new Float32Array(a,b,c)},
r3(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,2)
return new Int16Array(a,b,c)},
o2(a){return new Int32Array(a)},
r4(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,4)
return new Int32Array(a,b,c)},
o3(a){return new Int8Array(a)},
r5(a){return new Int8Array(A.p(a))},
r6(a,b,c){A.aC(a,b,c)
return c==null?new Int8Array(a,b):new Int8Array(a,b,c)},
r7(a){return new Uint16Array(a)},
jP(a){return new Uint16Array(A.p(a))},
r8(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
r9(a){return new Uint32Array(a)},
ra(a,b,c){A.aC(a,b,c)
if(c==null)c=B.a.S(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
cE(a){return new Uint8Array(a)},
dD(a){return new Uint8Array(A.p(a))},
rb(a,b,c){A.aC(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bU(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.iv(b,a))},
iq(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.f(A.uW(a,b,c))
if(b==null)return c
return b},
cD:function cD(){},
eL:function eL(){},
lp:function lp(a){this.a=a},
hx:function hx(){},
ai:function ai(){},
c7:function c7(){},
aQ:function aQ(){},
eG:function eG(){},
eH:function eH(){},
eI:function eI(){},
eJ:function eJ(){},
eK:function eK(){},
eM:function eM(){},
eN:function eN(){},
eO:function eO(){},
bG:function bG(){},
fr:function fr(){},
fs:function fs(){},
ft:function ft(){},
fu:function fu(){},
mC(a,b){var t=b.c
return t==null?b.c=A.fB(a,"nz",[b.x]):t},
ol(a){var t=a.w
if(t===6||t===7)return A.ol(a.x)
return t===11||t===12},
ro(a){return a.as},
vn(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
a0(a){return A.lo(v.typeUniverse,a,!1)},
d1(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.d1(a0,t,a2,a3)
if(s===t)return a1
return A.oH(a0,s,!0)
case 7:t=a1.x
s=A.d1(a0,t,a2,a3)
if(s===t)return a1
return A.oG(a0,s,!0)
case 8:r=a1.y
q=A.dV(a0,r,a2,a3)
if(q===r)return a1
return A.fB(a0,a1.x,q)
case 9:p=a1.x
o=A.d1(a0,p,a2,a3)
n=a1.y
m=A.dV(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.mI(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.dV(a0,k,a2,a3)
if(j===k)return a1
return A.oI(a0,l,j)
case 11:i=a1.x
h=A.d1(a0,i,a2,a3)
g=a1.y
f=A.uD(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.oF(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.dV(a0,e,a2,a3)
p=a1.x
o=A.d1(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.mJ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.f(A.fL("Attempted to substitute unexpected RTI kind "+a))}},
dV(a,b,c,d){var t,s,r,q,p=b.length,o=A.ls(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.d1(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
uE(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ls(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.d1(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
uD(a,b,c,d){var t,s=b.a,r=A.dV(a,s,c,d),q=b.b,p=A.dV(a,q,c,d),o=b.c,n=A.uE(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.ie()
t.a=r
t.b=p
t.c=n
return t},
j(a,b){a[v.arrayRti]=b
return a},
p5(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.v9(t)
return a.$S()}return null},
vd(a,b){var t
if(A.ol(b))if(a instanceof A.bW){t=A.p5(a)
if(t!=null)return t}return A.aX(a)},
aX(a){if(a instanceof A.W)return A.k(a)
if(Array.isArray(a))return A.a9(a)
return A.mP(J.d3(a))},
a9(a){var t=a[v.arrayRti],s=u.C
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
k(a){var t=a.$ti
return t!=null?t:A.mP(a)},
mP(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.ua(a,t)},
ua(a,b){var t=a instanceof A.bW?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.tG(v.typeUniverse,t.name)
b.$ccache=s
return s},
v9(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.lo(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
v8(a){return A.d2(A.k(a))},
mR(a){var t
if(a instanceof A.aU)return A.uX(a.$r,a.dr())
t=a instanceof A.bW?A.p5(a):null
if(t!=null)return t
if(u.aJ.b(a))return J.q7(a).a
if(Array.isArray(a))return A.a9(a)
return A.aX(a)},
d2(a){var t=a.r
return t==null?a.r=new A.io(a):t},
uX(a,b){var t,s,r=b,q=r.length
if(q===0)return u.aK
if(0>=q)return A.a(r,0)
t=A.fD(v.typeUniverse,A.mR(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.oJ(v.typeUniverse,t,A.mR(r[s]))}return A.fD(v.typeUniverse,t,a)},
bm(a){return A.d2(A.lo(v.typeUniverse,a,!1))},
u9(a){var t=this
t.b=A.uC(t)
return t.b(a)},
uC(a){var t,s,r,q,p
if(a===u.K)return A.ui
if(A.d5(a))return A.um
t=a.w
if(t===6)return A.u6
if(t===1)return A.oW
if(t===7)return A.ud
s=A.uB(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.d5)){a.f="$i"+r
if(r==="t")return A.ug
if(a===u.m)return A.uf
return A.ul}}else if(t===10){q=A.uU(a.x,a.y)
p=q==null?A.oW:q
return p==null?A.oQ(p):p}return A.u4},
uB(a){if(a.w===8){if(a===u.p)return A.is
if(a===u.i||a===u.q)return A.uh
if(a===u.N)return A.uk
if(a===u.y)return A.mQ}return null},
u8(a){var t=this,s=A.u3
if(A.d5(t))s=A.tR
else if(t===u.K)s=A.oQ
else if(A.e0(t)){s=A.u5
if(t===u.I)s=A.tP
else if(t===u.jv)s=A.lv
else if(t===u.fU)s=A.tN
else if(t===u.jh)s=A.oP
else if(t===u.jX)s=A.tO
else if(t===u.mU)s=A.tQ}else if(t===u.p)s=A.l
else if(t===u.N)s=A.S
else if(t===u.y)s=A.tM
else if(t===u.q)s=A.ch
else if(t===u.i)s=A.lu
else if(t===u.m)s=A.mK
t.a=s
return t.a(a)},
u4(a){var t=this
if(a==null)return A.e0(t)
return A.vg(v.typeUniverse,A.vd(a,t),t)},
u6(a){if(a==null)return!0
return this.x.b(a)},
ul(a){var t,s=this
if(a==null)return A.e0(s)
t=s.f
if(a instanceof A.W)return!!a[t]
return!!J.d3(a)[t]},
ug(a){var t,s=this
if(a==null)return A.e0(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.W)return!!a[t]
return!!J.d3(a)[t]},
uf(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.W)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
oV(a){if(typeof a=="object"){if(a instanceof A.W)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
u3(a){var t=this
if(a==null){if(A.e0(t))return a}else if(t.b(a))return a
throw A.ag(A.oS(a,t),new Error())},
u5(a){var t=this
if(a==null||t.b(a))return a
throw A.ag(A.oS(a,t),new Error())},
oS(a,b){return new A.fz("TypeError: "+A.ow(a,A.aV(b,null)))},
ow(a,b){return A.j0(a)+": type '"+A.aV(A.mR(a),null)+"' is not a subtype of type '"+b+"'"},
b9(a,b){return new A.fz("TypeError: "+A.ow(a,b))},
ud(a){var t=this
return t.x.b(a)||A.mC(v.typeUniverse,t).b(a)},
ui(a){return a!=null},
oQ(a){if(a!=null)return a
throw A.ag(A.b9(a,"Object"),new Error())},
um(a){return!0},
tR(a){return a},
oW(a){return!1},
mQ(a){return!0===a||!1===a},
tM(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ag(A.b9(a,"bool"),new Error())},
tN(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ag(A.b9(a,"bool?"),new Error())},
lu(a){if(typeof a=="number")return a
throw A.ag(A.b9(a,"double"),new Error())},
tO(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ag(A.b9(a,"double?"),new Error())},
is(a){return typeof a=="number"&&Math.floor(a)===a},
l(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ag(A.b9(a,"int"),new Error())},
tP(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ag(A.b9(a,"int?"),new Error())},
uh(a){return typeof a=="number"},
ch(a){if(typeof a=="number")return a
throw A.ag(A.b9(a,"num"),new Error())},
oP(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ag(A.b9(a,"num?"),new Error())},
uk(a){return typeof a=="string"},
S(a){if(typeof a=="string")return a
throw A.ag(A.b9(a,"String"),new Error())},
lv(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ag(A.b9(a,"String?"),new Error())},
mK(a){if(A.oV(a))return a
throw A.ag(A.b9(a,"JSObject"),new Error())},
tQ(a){if(a==null)return a
if(A.oV(a))return a
throw A.ag(A.b9(a,"JSObject?"),new Error())},
oX(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aV(a[r],b)
return t},
ur(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.oX(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aV(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
oT(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.j([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.c.D(a3,"T"+(s+r))
for(q=u.iD,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aV(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aV(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aV(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aV(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aV(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aV(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aV(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aV(a.x,b)+">"
if(m===8){q=A.uG(a.x)
p=a.y
return p.length>0?q+("<"+A.oX(p,b)+">"):q}if(m===10)return A.ur(a,b)
if(m===11)return A.oT(a,b,null)
if(m===12)return A.oT(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
uG(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
tH(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
tG(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.lo(a,b,!1)
else if(typeof n=="number"){t=n
s=A.fC(a,5,"#")
r=A.ls(t)
for(q=0;q<t;++q)r[q]=s
p=A.fB(a,b,r)
o[b]=p
return p}else return n},
tF(a,b){return A.oL(a.tR,b)},
tE(a,b){return A.oL(a.eT,b)},
lo(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.oB(A.oz(a,null,b,!1))
s.set(b,t)
return t},
fD(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.oB(A.oz(a,b,c,!0))
r.set(c,s)
return s},
oJ(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.mI(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
cg(a,b){b.a=A.u8
b.b=A.u9
return b},
fC(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.bj(null,null)
t.w=b
t.as=c
s=A.cg(a,t)
a.eC.set(c,s)
return s},
oH(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.tC(a,b,s,c)
a.eC.set(s,t)
return t},
tC(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.d5(b))if(!(b===u.b||b===u.u))if(t!==6)s=t===7&&A.e0(b.x)
if(s)return b
else if(t===1)return u.b}r=new A.bj(null,null)
r.w=6
r.x=b
r.as=c
return A.cg(a,r)},
oG(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.tA(a,b,s,c)
a.eC.set(s,t)
return t},
tA(a,b,c,d){var t,s
if(d){t=b.w
if(A.d5(b)||b===u.K)return b
else if(t===1)return A.fB(a,"nz",[b])
else if(b===u.b||b===u.u)return u.gK}s=new A.bj(null,null)
s.w=7
s.x=b
s.as=c
return A.cg(a,s)},
tD(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.bj(null,null)
t.w=13
t.x=b
t.as=r
s=A.cg(a,t)
a.eC.set(r,s)
return s},
fA(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
tz(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
fB(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.fA(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.bj(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.cg(a,s)
a.eC.set(q,r)
return r},
mI(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.fA(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bj(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.cg(a,p)
a.eC.set(r,o)
return o},
oI(a,b,c){var t,s,r="+"+(b+"("+A.fA(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.bj(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.cg(a,t)
a.eC.set(r,s)
return s},
oF(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.fA(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.fA(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.tz(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.bj(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.cg(a,q)
a.eC.set(s,p)
return p},
mJ(a,b,c,d){var t,s=b.as+("<"+A.fA(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.tB(a,b,c,s,d)
a.eC.set(s,t)
return t},
tB(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ls(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.d1(a,b,s,0)
n=A.dV(a,c,s,0)
return A.mJ(a,o,n,c!==n)}}m=new A.bj(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.cg(a,m)},
oz(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
oB(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.ts(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.oA(a,s,m,l,!1)
else if(r===46)s=A.oA(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.d_(a.u,a.e,l.pop()))
break
case 94:l.push(A.tD(a.u,l.pop()))
break
case 35:l.push(A.fC(a.u,5,"#"))
break
case 64:l.push(A.fC(a.u,2,"@"))
break
case 126:l.push(A.fC(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.tu(a,l)
break
case 38:A.tt(a,l)
break
case 63:q=a.u
l.push(A.oH(q,A.d_(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.oG(q,A.d_(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.tr(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.oC(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.tw(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.d_(a.u,a.e,n)},
ts(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
oA(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.tH(t,p.x)[q]
if(o==null)A.a1('No "'+q+'" in "'+A.ro(p)+'"')
d.push(A.fD(t,p,o))}else d.push(q)
return n},
tu(a,b){var t,s=a.u,r=A.oy(a,b),q=b.pop()
if(typeof q=="string")b.push(A.fB(s,q,r))
else{t=A.d_(s,a.e,q)
switch(t.w){case 11:b.push(A.mJ(s,t,r,a.n))
break
default:b.push(A.mI(s,t,r))
break}}},
tr(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.oy(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.d_(q,a.e,p)
r=new A.ie()
r.a=t
r.b=o
r.c=n
b.push(A.oF(q,s,r))
return
case-4:b.push(A.oI(q,b.pop(),t))
return
default:throw A.f(A.fL("Unexpected state under `()`: "+A.C(p)))}},
tt(a,b){var t=b.pop()
if(0===t){b.push(A.fC(a.u,1,"0&"))
return}if(1===t){b.push(A.fC(a.u,4,"1&"))
return}throw A.f(A.fL("Unexpected extended operation "+A.C(t)))},
oy(a,b){var t=b.splice(a.p)
A.oC(a.u,a.e,t)
a.p=b.pop()
return t},
d_(a,b,c){if(typeof c=="string")return A.fB(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.tv(a,b,c)}else return c},
oC(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.d_(a,b,c[t])},
tw(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.d_(a,b,c[t])},
tv(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.f(A.fL("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.f(A.fL("Bad index "+c+" for "+b.H(0)))},
vg(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.af(a,b,null,c,null)
s.set(c,t)}return t},
af(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.d5(d))return!0
t=b.w
if(t===4)return!0
if(A.d5(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.af(a,c[b.x],c,d,e))return!0
r=d.w
q=u.b
if(b===q||b===u.u){if(r===7)return A.af(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.af(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.af(a,b.x,c,d,e))return!1
return A.af(a,A.mC(a,b),c,d,e)}if(t===6)return A.af(a,q,c,d,e)&&A.af(a,b.x,c,d,e)
if(r===7){if(A.af(a,b,c,d.x,e))return!0
return A.af(a,b,c,A.mC(a,d),e)}if(r===6)return A.af(a,b,c,q,e)||A.af(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.lZ)return!0
if(r===12){if(b===u.Q)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.af(a,k,c,j,e)||!A.af(a,j,e,k,c))return!1}return A.oU(a,b.x,c,d.x,e)}if(r===11){if(b===u.Q)return!0
if(q)return!1
return A.oU(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.ue(a,b,c,d,e)}if(p&&r===10)return A.uj(a,b,c,d,e)
return!1},
oU(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.af(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.af(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.af(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.af(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.af(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
ue(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.fD(a,b,s[p])
return A.oO(a,q,null,c,d.y,e)}return A.oO(a,b.y,null,c,d.y,e)},
oO(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.af(a,b[t],d,e[t],f))return!1
return!0},
uj(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.af(a,s[t],c,r[t],e))return!1
return!0},
e0(a){var t=a.w,s=!0
if(!(a===u.b||a===u.u))if(!A.d5(a))if(t!==6)s=t===7&&A.e0(a.x)
return s},
d5(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.iD},
oL(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ls(a){return a>0?new Array(a):v.typeUniverse.sEA},
bj:function bj(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ie:function ie(){this.c=this.b=this.a=null},
io:function io(a){this.a=a},
ic:function ic(){},
fz:function fz(a){this.a=a},
oE(a,b,c){return 0},
fy:function fy(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
dU:function dU(a,b){this.a=a
this.$ti=b},
nX(a,b){return new A.bh(a.m("@<0>").b0(b).m("bh<1,2>"))},
qV(a,b,c){return b.m("@<0>").b0(c).m("mp<1,2>").a(A.pb(a,new A.bh(b.m("@<0>").b0(c).m("bh<1,2>"))))},
E(a,b){return new A.bh(a.m("@<0>").b0(b).m("bh<1,2>"))},
qW(a){return new A.bS(a.m("bS<0>"))},
mq(a){return new A.bS(a.m("bS<0>"))},
qX(a,b){return b.m("nZ<0>").a(A.v_(a,new A.bS(b.m("bS<0>"))))},
mG(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
tq(a,b,c){var t=new A.cZ(a,b,c.m("cZ<0>"))
t.c=a.e
return t},
hw(a,b,c){var t=A.nX(b,c)
a.bm(0,new A.jL(t,b,c))
return t},
nY(a,b,c){var t=A.nX(b,c)
t.bB(0,a)
return t},
o_(a,b){var t=A.qW(b)
t.bB(0,a)
return t},
mr(a){var t,s
if(A.mW(a))return"{...}"
t=new A.f6("")
try{s={}
B.c.D($.aW,a)
t.a+="{"
s.a=!0
a.bm(0,new A.jO(s,t))
t.a+="}"}finally{if(0>=$.aW.length)return A.a($.aW,-1)
$.aW.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
qY(a){return 8},
qZ(a){var t
a=(a<<1>>>0)-1
for(;;a=t){t=(a&a-1)>>>0
if(t===0)return a}},
bS:function bS(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ik:function ik(a){this.a=a
this.b=null},
cZ:function cZ(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
jL:function jL(a,b,c){this.a=a
this.b=b
this.c=c},
F:function F(){},
Y:function Y(){},
jN:function jN(a){this.a=a},
jO:function jO(a,b){this.a=a
this.b=b},
eE:function eE(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
fq:function fq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
cc:function cc(){},
fx:function fx(){},
uq(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.d7(s)
r=A.bs(String(t),null,null)
throw A.f(r)}r=A.lw(q)
return r},
lw(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.ii(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.lw(a[t])
return a},
tJ(a,b,c){var t,s,r,q,p=c-b
if(p<=4096)t=$.pU()
else t=new Uint8Array(p)
for(s=0;s<p;++s){r=b+s
if(!(r<a.length))return A.a(a,r)
q=a[r]
if((q&255)!==q)q=255
t[s]=q}return t},
tI(a,b,c,d){var t=a?$.pT():$.pS()
if(t==null)return null
if(0===c&&d===b.length)return A.oK(t,b)
return A.oK(t,b.subarray(c,d))},
oK(a,b){var t,s
try{t=a.decode(b)
return t}catch(s){}return null},
tn(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j="Invalid encoding before padding",i="Invalid character",h=B.a.k(a0,2),g=a0&3,f=$.pK()
for(t=a.length,s=f.length,r=d.$flags|0,q=b,p=0;q<c;++q){if(!(q<t))return A.a(a,q)
o=a.charCodeAt(q)
p|=o
n=o&127
if(!(n<s))return A.a(f,n)
m=f[n]
if(m>=0){h=(h<<6|m)&16777215
g=g+1&3
if(g===0){l=e+1
r&2&&A.b(d)
n=d.length
if(!(e<n))return A.a(d,e)
d[e]=h>>>16&255
e=l+1
if(!(l<n))return A.a(d,l)
d[l]=h>>>8&255
l=e+1
if(!(e<n))return A.a(d,e)
d[e]=h&255
e=l
h=0}continue}else if(m===-1&&g>1){if(p>127)break
if(g===3){if((h&3)!==0)throw A.f(A.bs(j,a,q))
l=e+1
r&2&&A.b(d)
t=d.length
if(!(e<t))return A.a(d,e)
d[e]=h>>>10
if(!(l<t))return A.a(d,l)
d[l]=h>>>2}else{if((h&15)!==0)throw A.f(A.bs(j,a,q))
r&2&&A.b(d)
if(!(e<d.length))return A.a(d,e)
d[e]=h>>>4}k=(3-g)*3
if(o===37)k+=2
return A.ou(a,q+1,c,-k-1)}throw A.f(A.bs(i,a,q))}if(p>=0&&p<=127)return(h<<2|g)>>>0
for(q=b;q<c;++q){if(!(q<t))return A.a(a,q)
if(a.charCodeAt(q)>127)break}throw A.f(A.bs(i,a,q))},
tl(a,b,c,d){var t=A.tm(a,b,c),s=(d&3)+(t-b),r=B.a.k(s,2)*3,q=s&3
if(q!==0&&t<c)r+=q-1
if(r>0)return new Uint8Array(r)
return $.pJ()},
tm(a,b,c){var t,s=a.length,r=c,q=r,p=0
for(;;){if(!(q>b&&p<2))break
A:{--q
if(!(q>=0&&q<s))return A.a(a,q)
t=a.charCodeAt(q)
if(t===61){++p
r=q
break A}if((t|32)===100){if(q===b)break;--q
if(!(q>=0&&q<s))return A.a(a,q)
t=a.charCodeAt(q)}if(t===51){if(q===b)break;--q
if(!(q>=0&&q<s))return A.a(a,q)
t=a.charCodeAt(q)}if(t===37){++p
r=q
break A}break}}return r},
ou(a,b,c,d){var t,s,r
if(b===c)return d
t=-d-1
for(s=a.length;t>0;){if(!(b<s))return A.a(a,b)
r=a.charCodeAt(b)
if(t===3){if(r===61){t-=3;++b
break}if(r===37){--t;++b
if(b===c)break
if(!(b<s))return A.a(a,b)
r=a.charCodeAt(b)}else break}if((t>3?t-3:t)===2){if(r!==51)break;++b;--t
if(b===c)break
if(!(b<s))return A.a(a,b)
r=a.charCodeAt(b)}if((r|32)!==100)break;++b;--t
if(b===c)break}if(b!==c)throw A.f(A.bs("Invalid padding character",a,b))
return-t-1},
tK(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
ii:function ii(a,b){this.a=a
this.b=b
this.c=null},
ij:function ij(a){this.a=a},
lr:function lr(){},
lq:function lq(){},
ln:function ln(){},
lm:function lm(){},
iJ:function iJ(){},
l7:function l7(){this.a=0},
cm:function cm(){},
fT:function fT(){},
fV:function fV(){},
hu:function hu(){},
jB:function jB(a){this.a=a},
hv:function hv(){},
jE:function jE(){},
jD:function jD(a){this.a=a},
i4:function i4(){},
i5:function i5(a){this.a=a},
ip:function ip(a){this.a=a
this.b=16
this.c=0},
qu(a){var t=!0
if(typeof a!="number")t=typeof a=="string"
if(t)A.nv(a)},
nv(a){throw A.f(A.nj(a,"object","Expandos are not allowed on strings, numbers, bools, records or null"))},
ve(a){var t=A.ri(a,null)
if(t!=null)return t
throw A.f(A.bs(a,null,null))},
O(a,b,c,d){var t,s=J.mk(a,d)
if(a!==0&&b!=null)for(t=0;t<a;++t)s[t]=b
return s},
dC(a,b,c){var t,s,r=A.j([],c.m("q<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.J)(a),++s)B.c.D(r,c.a(a[s]))
if(b)return r
r.$flags=1
return r},
r(a,b){var t,s
if(Array.isArray(a))return A.j(a.slice(0),b.m("q<0>"))
t=A.j([],b.m("q<0>"))
for(s=J.bo(a);s.E();)B.c.D(t,s.gI())
return t},
o0(a,b,c){var t,s=J.ml(a,c)
for(t=0;t<a;++t)B.c.i(s,t,b.$1(t))
return s},
f7(a,b,c){var t,s,r,q,p
A.aR(b,"start")
t=c==null
s=!t
if(s){r=c-b
if(r<0)throw A.f(A.aj(c,b,null,"end",null))
if(r===0)return""}if(Array.isArray(a)){q=a
p=q.length
if(t)c=p
return A.oi(b>0||c<p?q.slice(b,c):q)}if(u.hD.b(a))return A.rp(a,b,c)
if(s)a=J.qb(a,c)
if(b>0)a=J.iD(a,b)
t=A.r(a,u.p)
return A.oi(t)},
rp(a,b,c){var t=a.length
if(b>=t)return""
return A.rk(a,b,c==null||c>t?t:c)},
on(a,b,c){var t=J.bo(b)
if(!t.E())return a
if(c.length===0){do a+=A.C(t.gI())
while(t.E())}else{a+=A.C(t.gI())
while(t.E())a=a+c+A.C(t.gI())}return a},
j0(a){if(typeof a=="number"||A.mQ(a)||a==null)return J.d8(a)
if(typeof a=="string")return JSON.stringify(a)
return A.oh(a)},
fL(a){return new A.fK(a)},
bq(a){return new A.bp(!1,null,null,a)},
nj(a,b,c){return new A.bp(!0,a,b,c)},
iI(a,b,c){return a},
rn(a){var t=null
return new A.bI(t,t,!1,t,t,a)},
mB(a,b){return new A.bI(null,null,!0,a,b,"Value not in range")},
aj(a,b,c,d,e){return new A.bI(b,c,!0,a,d,"Invalid value")},
aS(a,b,c){if(0>a||a>c)throw A.f(A.aj(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.aj(b,a,c,"end",null))
return b}return c},
aR(a,b){if(a<0)throw A.f(A.aj(a,0,null,b,null))
return a},
hb(a,b,c,d,e){return new A.ha(b,!0,a,e,"Index out of range")},
by(a){return new A.fb(a)},
oq(a){return new A.i2(a)},
kh(a){return new A.dK(a)},
aK(a){return new A.fR(a)},
bs(a,b,c){return new A.b_(a,b,c)},
qO(a,b,c){var t,s
if(A.mW(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.j([],u.s)
B.c.D($.aW,a)
try{A.un(a,t)}finally{if(0>=$.aW.length)return A.a($.aW,-1)
$.aW.pop()}s=A.on(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
jq(a,b,c){var t,s
if(A.mW(a))return b+"..."+c
t=new A.f6(b)
B.c.D($.aW,a)
try{s=t
s.a=A.on(s.a,a,", ")}finally{if(0>=$.aW.length)return A.a($.aW,-1)
$.aW.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
un(a,b){var t,s,r,q,p,o,n,m=a.gG(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.E())return
t=A.C(m.gI())
B.c.D(b,t)
l+=t.length+2;++k}if(!m.E()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gI();++k
if(!m.E()){if(k<=4){B.c.D(b,A.C(q))
return}s=A.C(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gI();++k
for(;m.E();q=p,p=o){o=m.gI();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.c.D(b,"...")
return}}r=A.C(q)
s=A.C(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.c.D(b,n)
B.c.D(b,r)
B.c.D(b,s)},
jR(a,b,c,d){var t
if(B.P===c){t=B.a.gJ(a)
b=J.bn(b)
return A.ki(A.bK(A.bK($.iB(),t),b))}if(B.P===d){t=B.a.gJ(a)
b=J.bn(b)
c=J.bn(c)
return A.ki(A.bK(A.bK(A.bK($.iB(),t),b),c))}t=B.a.gJ(a)
b=J.bn(b)
c=J.bn(c)
d=J.bn(d)
d=A.ki(A.bK(A.bK(A.bK(A.bK($.iB(),t),b),c),d))
return d},
o(a){var t,s,r=$.iB()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.J)(a),++s)r=A.bK(r,J.bn(a[s]))
return A.ki(r)},
la:function la(){},
a2:function a2(){},
fK:function fK(a){this.a=a},
fa:function fa(){},
bp:function bp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bI:function bI(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ha:function ha(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fb:function fb(a){this.a=a},
i2:function i2(a){this.a=a},
dK:function dK(a){this.a=a},
fR:function fR(a){this.a=a},
hz:function hz(){},
f5:function f5(){},
lb:function lb(a){this.a=a},
b_:function b_(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
cF:function cF(){},
W:function W(){},
f6:function f6(a){this.a=a},
fX:function fX(a,b){this.a=a
this.$ti=b},
mg(a,b){var t=new A.jd()
t.hV(a,b)
return t},
jd:function jd(){this.a=$
this.b=0
this.c=2147483647},
eu:function eu(a,b){this.a=a
this.b=b},
et:function et(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.r=_.f=_.e=0
_.w=d
_.x=null
_.y=0},
dT:function dT(a,b){this.a=a
this.b=b},
l6:function l6(){},
lt:function lt(){},
qt(a,b,c,d,e){var t=A.mF(),s=A.mF(),r=A.mF(),q=new Uint16Array(16),p=new Uint32Array(573),o=new Uint8Array(573)
t=new A.iY(a,d,t,s,r,q,p,o)
t.jH(c,b,e)
t.ja(B.a8)
return t},
nt(a,b,c,d){var t,s=b*2,r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
s=a[s]
t=c*2
if(!(t>=0&&t<r))return A.a(a,t)
t=a[t]
if(s>=t)if(s===t){if(!(b>=0&&b<573))return A.a(d,b)
s=d[b]
if(!(c>=0&&c<573))return A.a(d,c)
s=s<=d[c]}else s=!1
else s=!0
return s},
mF(){return new A.ld()},
to(a,b,c){var t,s,r,q,p,o,n,m=new Uint16Array(16)
for(t=0,s=1;s<=15;++s){t=t+c[s-1]<<1>>>0
if(!(s<16))return A.a(m,s)
m[s]=t}for(r=a.length,q=0;q<=b;++q){p=q*2
o=p+1
if(!(o<r))return A.a(a,o)
n=a[o]
if(n===0)continue
if(!(n<16))return A.a(m,n)
o=m[n]
if(!(n<16))return A.a(m,n)
m[n]=o+1
o=A.tp(o,n)
a.$flags&2&&A.b(a)
if(!(p<r))return A.a(a,p)
a[p]=o}},
tp(a,b){var t,s=0
do{t=A.aI(a,1)
s=(s|a&1)<<1>>>0
if(--b,b>0){a=t
continue}else break}while(!0)
return A.aI(s,1)},
ox(a){var t,s
if(a<256){t=$.n7()
if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else{t=$.n7()
s=256+A.aI(a,7)
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}return t},
mH(a,b,c,d,e){return new A.ll(a,b,c,d,e)},
aI(a,b){if(a>=0)return B.a.aC(a,b)
else return B.a.aC(a,b)+B.a.O(2,(~b>>>0)+65536&65535)},
dP:function dP(a,b){this.a=a
this.b=b},
iY:function iY(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=c
_.R8=d
_.RG=e
_.rx=f
_.ry=g
_.x1=_.to=$
_.x2=h
_.bl=_.aS=_.bZ=_.cj=_.bO=_.aM=_.bN=_.y2=_.y1=_.xr=$},
b8:function b8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ld:function ld(){this.c=this.b=this.a=$},
ll:function ll(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jo:function jo(a,b){var _=this
_.a=a
_.b=null
_.c=b
_.f=!1
_.w=_.r=0},
aJ(a){return new A.e2(a,null,null)},
mb(a){return new A.iH(a,null,null)},
e2:function e2(a,b,c){this.a=a
this.b=b
this.c=c},
iH:function iH(a,b,c){this.a=a
this.b=b
this.c=c},
e3:function e3(a,b){this.a=a
this.b=b},
nM(a){return new A.cv(new A.ib(a,0,new Uint8Array(65536),B.W),0,null,B.W)},
nN(a,b,c){return new A.cv(a.b,a.c+b,c,a.a)},
cv:function cv(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=0
_.a=d},
ib:function ib(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.r=_.f=_.e=0
_.w=!1
_.a=d},
mi(a,b,c,d){var t=new A.dx(b)
t.eC(a,b,c,d)
return t},
dx:function dx(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
cw:function cw(){},
rc(a,b){var t=b==null?32768:b
return new A.hB(new Uint8Array(t),a)},
hB:function hB(a,b){this.b=0
this.c=a
this.a=b},
eQ:function eQ(){},
ni(a){var t=a.h(0,"\uc790\ub3d9 \uac15\ub3c4")
if(!((t==null?0:t)>0)){t=a.h(0,"\uc0c9\uac10 \uac15\ub3c4")
t=(t==null?0:t)>0}else t=!0
return t?A.qc(a):null},
qc(a){var t=new Float32Array(256),s=new Float32Array(256),r=new Float32Array(256)
t=new A.iE(t,s,r,new Float32Array(256),a.h(0,"\uc0c9\uac10 \ubcf4\ud638")===1)
t.hP(a)
return t},
qr(a){var t
if(a.f==null)return null
t=A.nV(a).h(0,a.f)
return(t==null?null:t.h(0,"\uc228\uae40"))===0?t:null},
qq(i0,i1,i2,i3,i4,i5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8=null,h9=A.qr(i0)
if(i0.h(0,"\uc6d0\ubcf8 \uc228\uae40")===1&&!i5)B.d.a7(i1,0,i1.length,0)
else if(h9!=null&&!i5){t=A.m_(h9,i2,i3,!1,i4)
A.mX(t,i4,h9)
A.p4(i1,t,i2,i3,h9)
for(s=t.length,r=i1.length,q=i1.$flags|0,p=0;p<s;++p){o=p*4+3
if(!(o<r))return A.a(i1,o)
n=B.a.p(B.b.K(i1[o]*t[p]/255),0,255)
q&2&&A.b(i1)
i1[o]=n}}s=i0.x
r=A.a9(s)
q=r.m("f2<1>")
q=A.r(new A.f2(s,q).hN(0,q.m("U(ac.E)").a(new A.iQ())),u.e)
B.c.bB(q,new A.aT(s,r.m("U(1)").a(new A.iR()),r.m("aT<1>")))
s=q.length
r=i1.length
n=u.a
m=u.N
l=u.i
k=i1.$flags|0
j=0
for(;j<q.length;q.length===s||(0,A.J)(q),++j){i=q[j]
h=i.d
if(h.h(0,"\uc228\uae40")===1)continue
g=i.c
f=h.h(0,"\ucc44\uc6b0\uae30")
e=g.a
if(f===1){f=e==null
d=f?h8:e.a
if(d==null)d=0
f=f?h8:e.b
if(f==null)f=0
f=Math.max(i2/d,i3/f)}else{f=e==null
d=f?h8:e.a
if(d==null)d=0
f=f?h8:e.b
if(f==null)f=0
f=Math.min(i2/d,i3/f)}e=h.h(0,"\ud06c\uae30")
c=f*((e==null?100:e)/100)
f=g.a
e=f==null
d=e?h8:f.a
b=Math.max(1,B.b.K((d==null?0:d)*c))
f=e?h8:f.b
a=Math.max(1,B.b.K((f==null?0:f)*c))
f=h.h(0,"\uac00\ub85c")
if(f==null)f=0
a0=B.b.K((i2-b)/2+i2*f/200)
f=h.h(0,"\uc138\ub85c")
if(f==null)f=0
a1=B.b.K((i3-a)/2+i3*f/200)
f=h.h(0,"\ubd88\ud22c\uba85\ub3c4")
a2=(f==null?100:f)/100
if(a2<=0)continue
f=h.h(0,"\uc794\uc5ec \ubc30\uacbd \uc81c\uac70")
a3=B.b.p(f==null?0:f,0,100)*2.25
a4=B.c.bC(B.bt,new A.iS(h))
f=h.h(0,"\ubcf4\uc815 \uac15\ub3c4")
a5=B.b.p((f==null?100:f)/100,0,1)
f=g.a
a6=f==null?h8:J.G(f.gt(f))
if(a6==null){f=g.a
f=f==null?h8:f.gt(f)
if(f==null)f=B.d.gt(new Uint8Array(0))
a6=J.G(f)}a7=A.ni(h)
if(new A.ay(h,A.k(h).m("ay<1>")).bC(0,new A.iT())){f=A.j([],n)
for(e=["RGB","R","G","B"],a8=0;a8<4;++a8){a9=e[a8]
f.push(A.iu(A.e9(h,h8,h8),a9))}b0=f}else b0=h8
if(a4){f=A.E(m,l)
for(a8=0;a8<19;++a8){b1=B.bt[a8]
if(h.aa(b1)){e=h.h(0,b1)
e.toString
f.i(0,b1,e)}}e=h.h(0,"\uc870\uba85 \uac00\ub85c")
f.i(0,"\uac00\ub85c",e==null?0:e)
e=h.h(0,"\uc870\uba85 \uc138\ub85c")
f.i(0,"\uc138\ub85c",e==null?0:e)
f=A.m1(g,A.e9(f,h8,h8),!1)
e=f.a
e=e==null?h8:J.G(e.gt(e))
if(e==null){f=f.a
f=f==null?h8:f.gt(f)
if(f==null)f=B.d.gt(new Uint8Array(0))
f=J.G(f)
b2=f}else b2=e}else b2=a6
b3=B.c.bC(B.fL,new A.iU(h))
f=h.h(0,"\ub178\ucd9c")
if(f==null)f=0
b4=Math.pow(2,f)
f=h.h(0,"\ub300\ube44")
b5=1+(f==null?0:f)/100
f=h.h(0,"\uadf8\ub9bc\uc790")
b6=(f==null?0:f)*0.85
f=h.h(0,"\ud558\uc774\ub77c\uc774\ud2b8")
b7=(f==null?0:f)*0.85
f=h.h(0,"\ud654\uc774\ud2b8")
b8=(f==null?0:f)*0.55
f=h.h(0,"\ube14\ub799")
b9=(f==null?0:f)*0.55
f=h.h(0,"\uc0c9\uc628\ub3c4")
c0=(f==null?0:f)*0.52
f=h.h(0,"\uc0c9\uc870")
c1=(f==null?0:f)*0.4
f=h.h(0,"\ucc44\ub3c4")
c2=1+(f==null?0:f)/100
f=h.h(0,"\uc0dd\ub3d9\uac10")
c3=(f==null?0:f)/100
f=g.a
e=f==null
d=e?h8:f.a
if(b===(d==null?0:d)){d=e?h8:f.b
c4=a===(d==null?0:d)}else c4=!1
d=e?h8:f.a
c5=(d==null?0:d)/b
f=e?h8:f.b
c6=(f==null?0:f)/a
for(c7=Math.max(a1,0),f=Math.min(a1+a,i3),e=a0+b,d=a5<1,c8=b0!=null,c9=a7!=null,d0=255-a3,d1=b2.length,d2=a6.length,d3=c1*0.4;c7<f;++c7){d4=c7-a1
d5=g.a
d5=d5==null?h8:d5.b
if(d5==null)d5=0
d6=B.b.p((d4+0.5)*c6-0.5,0,d5-1)
d7=B.b.aw(d6)
d5=g.a
d5=d5==null?h8:d5.b
if(d5==null)d5=0
d8=Math.min(d7+1,d5-1)
d9=d6-d7
for(e0=Math.max(a0,0),d5=Math.min(e,i2),e1=1-d9,e2=c7*i2,d4*=b;e0<d5;++e0){e3={}
p=(e2+e0)*4
e4=p+3
if(!(e4>=0&&e4<r))return A.a(i1,e4)
e5=i1[e4]/255
if(h.h(0,"\ub4a4")===1&&e5===1)continue
e3.a=null
e6=0
e7=0
e8=0
if(c4){e9=(d4+e0-a0)*4
f0=e9+3
if(!(f0>=0&&f0<d1))return A.a(b2,f0)
f1=b2[f0]
e3.a=f1
if(f1===0)continue
if(!(e9>=0&&e9<d1))return A.a(b2,e9)
f2=b2[e9]
f0=e9+1
if(!(f0<d1))return A.a(b2,f0)
f3=b2[f0]
f4=e9+2
if(!(f4<d1))return A.a(b2,f4)
f5=b2[f4]
if(d){if(!(e9<d2))return A.a(a6,e9)
e6=a6[e9]
if(!(f0<d2))return A.a(a6,f0)
e7=a6[f0]
if(!(f4<d2))return A.a(a6,f4)
e8=a6[f4]}}else{f0=g.a
f0=f0==null?h8:f0.a
if(f0==null)f0=0
f6=B.b.p((e0-a0+0.5)*c5-0.5,0,f0-1)
f7=B.b.aw(f6)
f0=g.a
f4=f0==null
f8=f4?h8:f0.a
if(f8==null)f8=0
f9=Math.min(f7+1,f8-1)
g0=f6-f7
f8=f4?h8:f0.a
g1=4*(d7*(f8==null?0:f8)+f7)
f8=f4?h8:f0.a
g2=4*(d7*(f8==null?0:f8)+f9)
f8=f4?h8:f0.a
g3=4*(d8*(f8==null?0:f8)+f7)
f0=f4?h8:f0.a
g4=4*(d8*(f0==null?0:f0)+f9)
f0=g1+3
if(!(f0>=0&&f0<d1))return A.a(b2,f0)
f4=1-g0
g5=b2[f0]*f4*e1
f0=g2+3
if(!(f0>=0&&f0<d1))return A.a(b2,f0)
g6=b2[f0]*g0*e1
f0=g3+3
if(!(f0>=0&&f0<d1))return A.a(b2,f0)
g7=b2[f0]*f4*d9
f4=g4+3
if(!(f4>=0&&f4<d1))return A.a(b2,f4)
g8=b2[f4]*g0*d9
f1=e3.a=g5+g6+g7+g8
if(f1===0)continue
if(!(g1>=0&&g1<d1))return A.a(b2,g1)
f0=b2[g1]
if(!(g2>=0&&g2<d1))return A.a(b2,g2)
f4=b2[g2]
if(!(g3>=0&&g3<d1))return A.a(b2,g3)
f8=b2[g3]
if(!(g4>=0&&g4<d1))return A.a(b2,g4)
f2=(g5*f0+g6*f4+g7*f8+g8*b2[g4])/f1
f8=g1+1
if(!(f8<d1))return A.a(b2,f8)
f8=b2[f8]
f4=g2+1
if(!(f4<d1))return A.a(b2,f4)
f4=b2[f4]
f0=g3+1
if(!(f0<d1))return A.a(b2,f0)
f0=b2[f0]
g9=g4+1
if(!(g9<d1))return A.a(b2,g9)
f3=(g5*f8+g6*f4+g7*f0+g8*b2[g9])/f1
g9=g1+2
if(!(g9<d1))return A.a(b2,g9)
g9=b2[g9]
f0=g2+2
if(!(f0<d1))return A.a(b2,f0)
f0=b2[f0]
f4=g3+2
if(!(f4<d1))return A.a(b2,f4)
f4=b2[f4]
f8=g4+2
if(!(f8<d1))return A.a(b2,f8)
f5=(g5*g9+g6*f0+g7*f4+g8*b2[f8])/f1
if(d){f0=new A.iV(e3,g5,a6,g1,g6,g2,g7,g3,g8,g4)
e6=f0.$1(0)
e7=f0.$1(1)
e8=f0.$1(2)}}f0=e3.a
if(f0<=a3)continue
h0=(f0-a3)/d0*a2
h1=h.h(0,"\ub4a4")===1?e5:e5*(1-h0)
h2=h.h(0,"\ub4a4")===1?h0*(1-e5):h0
h3=h1+h2
if(b3){h4=0.213*f2+0.715*f3+0.072*f5
g7=h4/255
g8=1-g7
h5=(h4*b4-127.5)*b5+127.5+4*g7*g8*(b6*g8*g8+b7*g7*g7)+b9*g8*g8*g8+b8*g7*g7*g7
h6=b4*(c2+c3*(1-(Math.max(f2,Math.max(f3,f5))-Math.min(f2,Math.min(f3,f5)))/255))
f2=B.b.p(h5+(f2-h4)*h6+c0+d3,0,255)
f3=B.b.p(h5+(f3-h4)*h6-c1,0,255)
f5=B.b.p(h5+(f5-h4)*h6-c0+d3,0,255)}if(c9){h7=a7.hg(f2,f3,f5)
f2=h7.a
f3=h7.b
f5=h7.c}if(c8){if(1>=b0.length)return A.a(b0,1)
f0=b0[1]
f4=b0[0]
f8=B.a.p(B.b.K(f2),0,255)
if(!(f8>=0&&f8<256))return A.a(f4,f8)
f8=f4[f8]
if(!(f8>=0&&f8<256))return A.a(f0,f8)
f2=f0[f8]
if(2>=b0.length)return A.a(b0,2)
f8=b0[2]
f0=b0[0]
f4=B.a.p(B.b.K(f3),0,255)
if(!(f4>=0&&f4<256))return A.a(f0,f4)
f4=f0[f4]
if(!(f4>=0&&f4<256))return A.a(f8,f4)
f3=f8[f4]
if(3>=b0.length)return A.a(b0,3)
f4=b0[3]
f8=b0[0]
f0=B.a.p(B.b.K(f5),0,255)
if(!(f0>=0&&f0<256))return A.a(f8,f0)
f0=f8[f0]
if(!(f0>=0&&f0<256))return A.a(f4,f0)
f5=f4[f0]}if(d){f2=e6+(f2-e6)*a5
f3=e7+(f3-e7)*a5
f5=e8+(f5-e8)*a5}if(!(p>=0&&p<r))return A.a(i1,p)
f0=B.a.p(B.b.K((i1[p]*h1+f2*h2)/h3),0,255)
k&2&&A.b(i1)
i1[p]=f0
f0=p+1
if(!(f0<r))return A.a(i1,f0)
i1[f0]=B.a.p(B.b.K((i1[f0]*h1+f3*h2)/h3),0,255)
f0=p+2
if(!(f0<r))return A.a(i1,f0)
i1[f0]=B.a.p(B.b.K((i1[f0]*h1+f5*h2)/h3),0,255)
i1[e4]=B.a.p(B.b.K(255*h3),0,255)}}}},
uZ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!A.jH(b))throw A.f(A.kh("\uc120\ud0dd \uc601\uc5ed \uc5c6\uc74c"))
t=b.h4()
B.c.bK(t.x)
t.f=null
s=t.a
s.c1(0,"\uc6d0\ubcf8 \uc228\uae40")
s.c1(0,"\ud68c\uc804")
s.c1(0,"\ube44\uc728")
r=A.m1(a,t,!1)
q=A.m_(b,a.gW(),a.gN(),!1,a.Y())
A.mX(q,a.Y(),b)
p=r.Y()
A.p4(p,q,a.gW(),a.gN(),b)
for(s=q.length,o=p.length,n=!1,m=0;m<s;++m){l=m*4
k=l+3
if(!(k<o))return A.a(p,k)
j=B.a.p(B.b.K(p[k]*q[m]/255),0,255)
if(j===0){i=l+1
h=l+2
p.$flags&2&&A.b(p)
if(!(h<o))return A.a(p,h)
p[h]=0
if(!(i<o))return A.a(p,i)
p[i]=0
if(!(l<o))return A.a(p,l)
p[l]=0}else n=!0
p.$flags&2&&A.b(p)
p[k]=j}if(!n)return new Uint8Array(0)
return A.pa(r,1)},
vt(b0,b1,b2,b3,b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=new Uint8Array(A.p(b0)),a8=Math.max(1,B.b.K(b2/320)),a9=Math.max(1,B.b.K(b3/320))
for(t=b0.length,s=b4*0.42,r=b1.length,q=a7.length,p=0;p<t;++p){if(!(p<q))return A.a(a7,p)
o=a7[p]
n=o<12
if(n||o>243){n=n?0:255
b0.$flags&2&&A.b(b0)
b0[p]=n
continue}m=p*4
l=B.a.T(p,b2)
k=B.a.a_(p,b2)
for(n=m+1,j=m+2,i=0,h=0,g=-2;g<=2;++g){f=k+g*a9
if(f<0||f>=b3)continue
for(e=f*b2,d=g*g,c=-2;c<=2;++c){b=l+c*a8
if(b<0||b>=b2)continue
a=e+b
a0=a*4
if(!(a0>=0&&a0<r))return A.a(b1,a0)
a1=b1[a0]
if(!(m<r))return A.a(b1,m)
a2=a1-b1[m]
a1=a0+1
if(!(a1<r))return A.a(b1,a1)
a1=b1[a1]
if(!(n<r))return A.a(b1,n)
a3=a1-b1[n]
a1=a0+2
if(!(a1<r))return A.a(b1,a1)
a1=b1[a1]
if(!(j<r))return A.a(b1,j)
a4=a1-b1[j]
a5=1/(1+(a2*a2+a3*a3+a4*a4)/1200+0.15*(c*c+d))
i+=a5
if(!(a>=0&&a<q))return A.a(a7,a)
h+=a7[a]*a5}}a6=B.b.p((0.25*o+0.75*h/i-56-s)/148,0,1)
n=B.a.p(B.b.K(255*a6*a6*(3-2*a6)),0,255)
b0.$flags&2&&A.b(b0)
b0[p]=n}},
pk(a){return a.h(0,"\ub9e4\ud2b8 \uc5f4")===0?320:B.b.K(a.h(0,"\ub9e4\ud2b8 \uc5f4"))*32},
vu(a,b){var t,s,r,q,p
for(t=a.length,s=b*0.007,r=0;r<t;++r){q=B.b.p((a[r]-5)/246,0,1)
p=B.a.p(B.b.K(255*(q-s*q*(1-q))),0,255)
a.$flags&2&&A.b(a)
a[r]=p}},
p4(a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=B.b.p(b1.h(0,"\ud14c\ub450\ub9ac \uc0c9 \uc81c\uac70")/100,0,1)
if(a6===0||b1.h(0,"\ub9e4\ud2b8 \uc5f4")===0)return
t=Math.max(1,B.b.K(Math.max(a9,b0)/768))
for(s=a8.length,r=a7.length,q=0;q<s;++q){p=a8[q]
if(p<8||p>247)continue
o=B.a.T(q,a9)
n=B.a.a_(q,a9)
m=q*4
l=m+3
if(!(l<r))return A.a(a7,l)
if(a7[l]<250)continue
for(k=0,j=0,i=0,h=0,g=-1;g<=1;++g)for(l=g===0,f=g*g,e=-1;e<=1;++e){if(e===0&&l)continue
for(d=1;d<=4;++d){c=o+e*d*t
b=n+g*d*t
if(c<0||c>=a9||b<0||b>=b0)break
a=b*a9+c
if(!(a>=0&&a<s))return A.a(a8,a)
if(a8[a]<=7){a0=a*4+3
if(!(a0>=0&&a0<r))return A.a(a7,a0)
a0=a7[a0]<250}else a0=!0
if(a0)continue
a1=1/(d*d*(e*e+f))
h+=a1
a0=a*4
if(!(a0>=0&&a0<r))return A.a(a7,a0)
k+=a7[a0]*a1
a2=a0+1
if(!(a2<r))return A.a(a7,a2)
j+=a7[a2]*a1
a0+=2
if(!(a0<r))return A.a(a7,a0)
i+=a7[a0]*a1
break}}if(h===0)continue
a3=Math.min(1.5,(255-p)/p)
for(a4=0;a4<3;++a4){if(a4===0)l=k
else l=a4===1?j:i
f=m+a4
if(!(f<r))return A.a(a7,f)
a5=a7[f]
l=B.a.p(B.b.K(a5+a6*B.b.p((a5-l/h)*a3,-56,56)),0,255)
a7.$flags&2&&A.b(a7)
a7[f]=l}}},
e9(a,b,c){var t=A.j([],u.ck),s=b==null?A.j([],u.bT):b
return new A.fU(a,s,c,new A.W(),t,A.E(u.N,u.B))},
vD(a,b){var t,s=null
if(Math.max(a.gW(),a.gN())<=b)return a
t=a.gW()>=a.gN()?b:s
return A.p7(a,s,a.gW()<a.gN()?b:s,B.bi,s,t)},
m_(c2,c3,c4,c5,c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=c3*c4,c0=new Uint8Array(b9),c1=!c5
if(c1&&c2.c!=null){t=A.pk(c2)
s=B.a.a_(c2.c.length,t)
for(r=t-1,q=s-1,p=0;p<c4;++p)for(o=(p+0.5)*s/c4-0.5,n=p*c3,m=0;m<c3;++m){l=B.b.p((m+0.5)*t/c3-0.5,0,r)
k=B.b.p(o,0,q)
j=B.b.aw(l)
i=B.b.aw(k)
h=Math.min(r,j+1)
g=Math.min(q,i+1)
f=l-j
e=k-i
d=c2.c
c=n+m
b=i*t
a=b+j
a0=d.length
if(!(a>=0&&a<a0))return A.a(d,a)
a=d[a]
a1=1-f
b+=h
if(!(b>=0&&b<a0))return A.a(d,b)
b=d[b]
a2=g*t
a3=a2+j
if(!(a3>=0&&a3<a0))return A.a(d,a3)
a3=d[a3]
a2+=h
if(!(a2>=0&&a2<a0))return A.a(d,a2)
a2=B.a.p(B.b.K((a*a1+b*f)*(1-e)+(a3*a1+d[a2]*f)*e),0,255)
if(!(c>=0&&c<b9))return A.a(c0,c)
c0[c]=a2}}if(c1&&c6!=null&&c2.c!=null&&c2.h(0,"\uacbd\uacc4 \uc815\ubc00\ud654")===1)if(c2.h(0,"\ub9e4\ud2b8 \uc5f4")>0)A.vu(c0,c2.h(0,"\uacbd\uacc4 \ucd95\uc18c"))
else A.vt(c0,c6,c3,c4,c2.h(0,"\uacbd\uacc4 \ucd95\uc18c"))
for(r=c2.b,q=r.length,o=c2.a,a4=0;a4<r.length;r.length===q||(0,A.J)(r),++a4){n=r[a4].a
if(n[1]>=2!==c5)continue
a5=n[2]*c3
a6=n[3]*c4
a7=Math.max(1,n[0]*Math.min(c3,c4))
for(p=Math.max(0,B.b.aw(a6-a7)),c=Math.min(c4,a6+a7),b=a5-a7,a=a5+a7;p<c;++p)for(m=Math.max(0,B.b.aw(b)),a0=Math.min(c3,a),a1=p*c3,a2=p-a6,a2*=a2;m<a0;++m){a3=m-a5
a3=Math.sqrt(a3*a3+a2)
if(c5)a8=0.18
else{a8=o.h(0,"\ube0c\ub7ec\uc2dc \uacbd\ub3c4")
a8=Math.max(0.01,1-(a8==null?96:a8)/100)}a9=B.b.p((1-a3/a7)/a8,0,1)
b0=a1+m
if((n[1]&1)===1){if(!(b0>=0&&b0<b9))return A.a(c0,b0)
a3=Math.min(c0[b0],B.a.p(B.b.K(255*(1-a9)),0,255))}else{if(!(b0>=0&&b0<b9))return A.a(c0,b0)
a3=Math.max(c0[b0],B.a.p(B.b.K(255*a9),0,255))}B.d.i(c0,b0,a3)}}if(c1&&c2.h(0,"\ubc18\uc804")>0)for(b0=0;b0<b9;++b0){q=c0[b0]
if(!(b0<b9))return A.a(c0,b0)
c0[b0]=255-q}if(c1)c1=c2.c!=null||B.c.bC(r,new A.m0())
else c1=!1
if(c1){b1=o.h(0,"\ud398\ub354")
if(b1==null)b1=10
b2=B.b.K(Math.min(c3,c4)*b1/2000)
if(b2>0){b3=new Uint8Array(b9)
for(c1=b2*2+1,r=c4-1,b4=-b2,q=c3-1,b5=0;b5<2;++b5){for(p=0;p<c4;++p){b6=p*c3
for(b7=b4,b8=0;b7<=b2;++b7){o=b6+B.a.p(b7,0,q)
if(!(o>=0&&o<b9))return A.a(c0,o)
b8+=c0[o]}for(m=0;m<c3;++m){o=b6+m
n=B.a.a_(b8+b2,c1)
if(!(o>=0&&o<b9))return A.a(b3,o)
b3[o]=n
b8+=B.d.h(c0,b6+Math.min(q,m+b2+1))-B.d.h(c0,b6+Math.max(0,m-b2))}}for(m=0;m<c3;++m){for(b7=b4,b8=0;b7<=b2;++b7){o=m+B.a.p(b7,0,r)*c3
if(!(o>=0&&o<b9))return A.a(b3,o)
b8+=b3[o]}for(p=0;p<c4;++p){o=p*c3+m
n=B.a.a_(b8+b2,c1)
if(!(o>=0&&o<b9))return A.a(c0,o)
c0[o]=n
b8+=B.d.h(b3,m+Math.min(r,p+b2+1)*c3)-B.d.h(b3,m+Math.max(0,p-b2)*c3)}}}}}return c0},
v0(a,a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.t,d=A.j([],e),c=A.j([-1,1,-a1,a1],e),b=new A.lP(a1,a2)
for(t=a0.length,s=a0.$flags|0,r=0;r<t;++r)if(a0[r]>0){s&2&&A.b(a0)
a0[r]=2}for(r=0;r<t;++r)if(a0[r]===2&&B.c.bC(c,new A.lO(b,r,a0))){B.c.D(d,r)
a0.$flags&2&&A.b(a0)
a0[r]=1}for(s=a.length;d.length!==0;d=q){q=A.j([],e)
for(p=d.length,o=0;n=d.length,o<n;d.length===p||(0,A.J)(d),++o){r=d[o]
for(m=0,l=0,k=0,j=0,i=0;i<4;++i){h=r+c[i]
if(!b.$2(r,h))continue
if(!(h>=0&&h<t))return A.a(a0,h)
n=a0[h]
if(n===0){g=4*h
if(!(g>=0&&g<s))return A.a(a,g)
m+=a[g]
f=g+1
if(!(f<s))return A.a(a,f)
l+=a[f]
g+=2
if(!(g<s))return A.a(a,g)
k+=a[g];++j}if(n===2){B.c.D(q,h)
a0.$flags&2&&A.b(a0)
a0[h]=1}}if(j>0){n=4*r
g=B.a.a_(m,j)
a.$flags&2&&A.b(a)
if(!(n>=0&&n<s))return A.a(a,n)
a[n]=g
g=n+1
f=B.a.a_(l,j)
if(!(g<s))return A.a(a,g)
a[g]=f
n+=2
f=B.a.a_(k,j)
if(!(n<s))return A.a(a,n)
a[n]=f}}for(p=a0.$flags|0,o=0;o<n;++o){r=d[o]
p&2&&A.b(a0)
if(!(r>=0&&r<t))return A.a(a0,r)
a0[r]=0}}},
uw(a,b,c){if(c<=0||Math.max(a,b)<=c)return new A.ak(a,b)
return a>=b?new A.ak(c,Math.max(1,B.b.K(c*(b/a)))):new A.ak(Math.max(1,B.b.K(c*(a/b))),c)},
m1(i7,i8,i9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2=null,i3=i7.gW(),i4=i7.gN(),i5=A.aM(i7,!1,!1),i6=i5.Y()
if(B.c.bC(i8.b,new A.m2()))A.v0(i6,A.m_(i8,i3,i4,!0,i2),i3,i4)
t=A.E(u.N,u.i)
for(s=["\ub178\uc774\uc988 \uac10\uc18c","\uba85\ub8cc\ub3c4","\ub300\uae30 \ubcf4\uc815"],r=i8.a,q=0;q<3;++q){p=s[q]
if(r.aa(p)){if(p==="\uba85\ub8cc\ub3c4")o="\uc9c8\uac10"
else o=p==="\ub300\uae30 \ubcf4\uc815"?"\uc548\uac1c \uc81c\uac70":p
n=r.h(0,p)
t.i(0,o,n==null?0:n)}}A.p9(i6,i3,i4,A.e9(t,i2,i2),i2)
m=Math.pow(2,i8.h(0,"\ub178\ucd9c"))
l=1+i8.h(0,"\ub300\ube44")/100
k=i8.h(0,"\uadf8\ub9bc\uc790")*0.85
j=i8.h(0,"\ud558\uc774\ub77c\uc774\ud2b8")*0.85
i=i8.h(0,"\ube14\ub799")*0.55
h=i8.h(0,"\ud654\uc774\ud2b8")*0.55
g=i8.h(0,"\uc0c9\uc628\ub3c4")*0.52
f=i8.h(0,"\uc0c9\uc870")*0.4
e=1+i8.h(0,"\ucc44\ub3c4")/100
d=i8.h(0,"\uc0dd\ub3d9\uac10")/100
c=i8.h(0,"\ube44\ub124\ud305")/100
b=i8.h(0,"\uc120\uba85\ub3c4")/65
a=i8.h(0,"\ud53c\ubd80\uacb0")/100
a0=b!==0||a!==0?A.v5(A.aM(i5,!1,!1),Math.max(2,B.b.S(Math.min(i3,i4),260))).Y():i2
a1=i8.e!=null&&i8.h(0,"\uc2a4\ud29c\ub514\uc624")===1?A.vh(i8):i2
a2=0.5+i8.h(0,"\uac00\ub85c")/200
a3=0.5+i8.h(0,"\uc138\ub85c")/200
t=r.h(0,"\ubc94\uc704")
a4=0.03+(t==null?45:t)/100
a5=i8.h(0,"\uad11\ub7c9")/100
a6=i8.h(0,"\ube5b \uc628\ub3c4")*0.5
a7=i8.h(0,"\uce21\uba74\uad11")/100
a8=i8.h(0,"\uc0c1\ub2e8\uad11")/100
a9=i8.h(0,"\uc100\ub3c4 \uc0c9\uac10")*0.33
b0=i8.h(0,"\ubc1d\uc740 \uc0c9\uac10")*0.33
b1=i8.h(0,"\ucee4\ube0c \uc554\ubd80")*0.52
b2=i8.h(0,"\ucee4\ube0c \uba85\ubd80")*0.52
b3=i8.h(0,"\uc0c9\uc0c1 \uc120\ud0dd")
b4=i8.h(0,"\uc0c9\ubcc4 \ucc44\ub3c4")*0.01
b5=i8.h(0,"\uc0c9\ubcc4 \ubc1d\uae30")*0.6
b6=i8.h(0,"\uc911\uac04\ud1a4")*0.62
t=r.h(0,"\uc0c9\uc0c1 \ubc94\uc704")
b7=(t==null?27.7777778:t)*1.8+0.1
b8=i8.h(0,"\uc0c9\uc0c1 \uc774\ub3d9")*1.8
b9=r.h(0,"wbR")
if(b9==null)b9=1
c0=r.h(0,"wbG")
if(c0==null)c0=1
c1=r.h(0,"wbB")
if(c1==null)c1=1
t=a1==null
if(!(t&&a0==null&&m===1&&l===1&&e===1&&b9===1&&c0===1&&c1===1&&B.c.ej(A.j([k,j,i,h,g,f,d,c,a5,a7,a8,a9,b0,b1,b2,b4,b5,b6,b8],u.n),new A.m3())))for(s=i3*i4,o=f*0.4,n=b4===0,c2=a4*a4,c3=a5===0,c4=!t,c5=a0!=null,c6=i6.length,c7=b5===0,c8=b8!==0,c9=0;c9<s;++c9){p=c9*4
d0=B.a.T(c9,i3)
d1=d0/i3
d2=B.a.a_(c9,i3)
d3=d2/i4
if(!(p<c6))return A.a(i6,p)
d4=i6[p]
d5=p+1
if(!(d5<c6))return A.a(i6,d5)
d6=i6[d5]
d7=p+2
if(!(d7<c6))return A.a(i6,d7)
d8=i6[d7]
if(c5){d9=a0.length
if(!(p<d9))return A.a(a0,p)
e0=d4-a0[p]
if(!(d5<d9))return A.a(a0,d5)
e1=d6-a0[d5]
if(!(d7<d9))return A.a(a0,d7)
e2=d8-a0[d7]
e3=b-a*(B.b.p((d4-d8)/22,0,1)*B.b.p((d4-d6+6)/15,0,1)*B.b.p((d6-d8+9)/15,0,1)*B.b.p(1-(Math.abs(e0)+Math.abs(e1)+Math.abs(e2))/80,0,1))
d4+=e0*e3
d6+=e1*e3
d8+=e2*e3}d4*=b9
d6*=c0
d8*=c1
e4=0.213*d4+0.715*d6+0.072*d8
e5=B.b.p(e4/255,0,1)
e6=1-e5
d9=Math.min(i3,i4)
e7=(d1-a2)*i3/d9
e8=(d3-a3)*i4/d9
if(c4){e9=B.b.p((d0+0.5)/i3*320-0.5,0,319)
f0=B.b.p((d2+0.5)/i4*320-0.5,0,319)
f1=B.b.aw(e9)
f2=B.b.aw(f0)
e7=e9-f1
e8=f0-f2
f3=f2*320+f1
f4=Math.min(319,f2+1)*320+f1
f5=f1===319?0:1
d0=a1.length
if(!(f3>=0&&f3<d0))return A.a(a1,f3)
d2=a1[f3]
d9=1-e7
f6=f3+f5
if(!(f6<d0))return A.a(a1,f6)
f6=a1[f6]
if(f4>>>0!==f4||f4>=d0)return A.a(a1,f4)
f7=a1[f4]
f8=f4+f5
if(!(f8<d0))return A.a(a1,f8)
f9=(d2*d9+f6*e7)*(1-e8)+(f7*d9+a1[f8]*e7)*e8}else f9=c3?0:Math.exp(-(e7*e7+e8*e8)/c2)*a5
if(t)g0=1
else if(f9>0){d0=Math.max(d4,Math.max(d6,d8))
d0=B.b.p((255-d0)/(115+f9*d0),0,1)
g0=d0}else{d0=B.b.p(e4/65,0,1)*0.79
g0=d0}d0=d1-0.5
d2=d3-0.5
g1=m*(1+a7*(0.5-d1)+a8*(0.5-d3))*(1+f9*g0)*(1-c*(d0*d0+d2*d2)*1.85)
g2=(e4*g1-127.5)*l+127.5+4*e5*e6*(b6+k*e6*e6+j*e5*e5)+i*e6*e6*e6+h*e5*e5*e5+16*e5*e6*(b1*e6*e6*e6+b2*e5*e5*e5)
g3=Math.max(d4,Math.max(d6,d8))
g4=g3-Math.min(d4,Math.min(d6,d8))
g5=e+d*(1-g4/255)
if((!n||!c7||c8)&&g4>0){if(g3===d4)d0=(d6-d8)/g4
else d0=g3===d6?2+(d8-d4)/g4:4+(d4-d6)/g4
g6=B.b.T(60*d0,360)
g7=B.b.p(1-Math.abs(B.b.T(g6-b3+180,360)-180)/b7,0,1)*B.b.p(g4/24,0,1)
if(c8&&g7>0){g8=B.b.T(g6+b8*g7,360)/60
g9=g4*(1-Math.abs(B.b.T(g8,2)-1))
h0=B.b.aw(g8)
A:{if(0===h0){d0=new A.bk(g4,g9,0)
break A}if(1===h0){d0=new A.bk(g9,g4,0)
break A}if(2===h0){d0=new A.bk(0,g4,g9)
break A}if(3===h0){d0=new A.bk(0,g9,g4)
break A}if(4===h0){d0=new A.bk(g9,0,g4)
break A}d0=new A.bk(g4,0,g9)
break A}h1=d0.a
h2=d0.b
h3=d0.c
h4=e4-(0.213*h1+0.715*h2+0.072*h3)
d4=h1+h4
d6=h2+h4
d8=h3+h4}g5+=b4*g7
g2+=b5*g7}h5=g+a6*(t?f9:Math.abs(f9)*g0*1.65)+a9*e6*e6+b0*e5*e5
d0=B.a.p(B.b.K(g2+(d4-e4)*g5*g1+h5+o),0,255)
i6.$flags&2&&A.b(i6)
i6[p]=d0
d0=B.a.p(B.b.K(g2+(d6-e4)*g5*g1-f),0,255)
i6.$flags&2&&A.b(i6)
i6[d5]=d0
d0=B.a.p(B.b.K(g2+(d8-e4)*g5*g1-h5+o),0,255)
i6.$flags&2&&A.b(i6)
i6[d7]=d0}h6=i7.Y()
t=A.nV(i8)
for(s=A.k(t).m("ab<2>"),o=new A.ab(t,t.r,t.e,s);o.E();){n=o.d
c2=n.a.h(0,"\ucc38\uace0 \uc601\uc5ed")
if((c2==null?0:c2)===1)continue
A.mS(i6,i3,i4,n,!1,h6)}o=A.ni(r)
if(o!=null)o.lj(i6)
A.v1(i6,i8)
for(t=new A.ab(t,t.r,t.e,s);t.E();){s=t.d
o=s.a
n=o.h(0,"\ucc38\uace0 \uc601\uc5ed")
if((n==null?0:n)===1){n=r.h(0,"\ucc38\uace0 \uac15\ub3c4")
g7=B.b.p((n==null?100:n)/100,0,1)
if(g7===0)continue
h7=s.h4()
s=o.h(0,"\ubd88\ud22c\uba85\ub3c4")
if(s==null)s=100
h7.a.i(0,"\ubd88\ud22c\uba85\ub3c4",s*g7)
A.mS(i6,i3,i4,h7,!1,h6)}}t=r.h(0,"\ubcf4\uc815 \uac15\ub3c4")
A.vl(i6,h6,B.b.p((t==null?100:t)/100,0,1))
if(i9&&A.jH(i8)){t=A.nW(i8)
t.a.i(0,"\uc228\uae40",1)
A.mS(i6,i3,i4,t,!0,h6)}A.qq(i8,i6,i3,i4,h6,i9)
h8=i8.h(0,"\ube44\uc728")
if(h8>0){h9=h8<=0?new A.ak(i3,i4):new A.ak(Math.min(i3,Math.max(1,B.b.K(i4*h8))),Math.min(i4,Math.max(1,B.b.K(i3/h8))))
i0=h9.a
i1=h9.b
i5=A.uT(i5,i1,i0,B.b.K((i3-i0)*(0.5+i8.h(0,"\uc88c\uc6b0")/200)),B.b.K((i4-i1)*(0.5+i8.h(0,"\uc0c1\ud558")/200)))}return i8.h(0,"\ud68c\uc804")!==0?A.it(i5,i8.h(0,"\ud68c\uc804"),B.F):i5},
v2(a){var t,s,r,q,p,o,n,m
for(t=a.length,s=a.$flags|0,r=0;r<t;r+=4){q=r+3
if(!(q<t))return A.a(a,q)
p=a[q]
if(p===255)continue
for(o=0;o<3;++o){n=r+o
if(!(n<t))return A.a(a,n)
m=B.a.S((255-a[n])*p+127,255)
s&2&&A.b(a)
a[n]=255-m}s&2&&A.b(a)
a[q]=255}},
uY(a,b,c,d,e){var t,s,r,q,p,o,n,m=A.m1(a,b,!1)
if(c==="jpg")A.v2(m.Y())
if(e>0&&Math.max(m.gW(),m.gN())>e){t=A.uw(m.gW(),m.gN(),e)
m=A.p7(m,null,t.b,B.bj,null,t.a)}m.gb3().a.bK(0)
A:{if("png"===c){s=A.pa(m,3)
break A}if("tiff"===c){s=new A.kr().cT(m,!1)
break A}if("webp"===c){s=new A.l0(!0,!0,75,4,100).cT(m,!1)
break A}s=new Uint8Array(64)
r=new Uint8Array(64)
q=new Float32Array(64)
p=new Float32Array(64)
o=new Int32Array(64)
n=new Int32Array(64)
s=new A.jw(s,r,q,p,o,n,new Int32Array(2048))
s.e=s.dg(B.c9,B.ad)
s.f=s.dg(B.bJ,B.ad)
s.r=s.dg(B.bo,B.by)
s.w=s.dg(B.bD,B.bR)
s.jK()
s.hG(d)
s=s.lE(m,B.bk)
break A}return s},
jH(a){return a.c!=null||B.c.bC(a.b,new A.jI())},
nW(a){var t,s,r,q,p,o=A.E(u.N,u.i)
for(t=$.pZ(),t=A.tq(t,t.r,A.k(t).c),s=a.a,r=t.$ti.c;t.E();){q=t.d
if(q==null)q=r.a(q)
if(s.aa(q)){p=s.h(0,q)
p.toString
o.i(0,q,p)}}t=a.b
s=A.a9(t)
r=s.m("aT<1>")
t=A.r(new A.aT(t,s.m("U(1)").a(new A.jG()),r),r.m("e.E"))
o=A.e9(o,t,a.c)
o.d=a.d
return o},
fH(a,b,c,d){var t,s,r,q,p,o,n,m=a.length,l=new Float32Array(m),k=new Float32Array(m),j=1/(2*d+1)
for(t=b-1,s=-d,r=0;r<c;++r){q=r*b
for(p=s,o=0;p<=d;++p){n=q+B.a.p(p,0,t)
if(!(n>=0&&n<m))return A.a(a,n)
o+=a[n]}for(p=0;p<b;++p){n=q+p
if(!(n>=0&&n<m))return A.a(l,n)
l[n]=o*j
o+=B.r.h(a,q+Math.min(t,p+d+1))-B.r.h(a,q+Math.max(0,p-d))}}for(t=c-1,p=0;p<b;++p){for(r=s,o=0;r<=d;++r){n=p+b*B.a.p(r,0,t)
if(!(n>=0&&n<m))return A.a(l,n)
o+=l[n]}for(r=0;r<c;++r){n=p+r*b
if(!(n>=0&&n<m))return A.a(k,n)
k[n]=o*j
o+=B.r.h(l,p+b*Math.min(t,r+d+1))-B.r.h(l,p+b*Math.max(0,r-d))}}return k},
p9(c3,c4,c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=c6.h(0,"\ub178\uc774\uc988 \uac10\uc18c")/100,b7=c6.h(0,"\ubbf8\uc138 \uc120\uba85\ub3c4")/100,b8=c6.h(0,"\uc9c8\uac10")/100,b9=c6.h(0,"\ud1a4 \uade0\uc77c\ud654")/100,c0=c6.h(0,"\ub2f7\uc9c0 \uc564 \ubc88")/100,c1=c6.h(0,"\uc7a1\ud2f0 \uc644\ud654")/100,c2=c6.h(0,"\uc548\uac1c \uc81c\uac70")/100
if(B.c.ej(A.j([b6,b7,b8,b9,c0,c1,c2],u.n),new A.lM()))return
t=new Uint8Array(A.p(c3))
s=Math.max(1,B.b.K(Math.min(c4,c5)/480))
r=8*s
for(q=t.length,p=c6.a,o=c7==null,n=3*s,m=0;m<c5;m=k){l=Math.max(0,m-r)
k=m+256
j=Math.min(c5,k)
i=Math.min(c5,j+r)-l
h=c4*i
g=new Float32Array(h)
for(f=l*c4,e=0;e<h;++e){d=4*(f+e)
if(!(d>=0&&d<q))return A.a(t,d)
c=t[d]
b=d+1
if(!(b<q))return A.a(t,b)
b=t[b]
a=d+2
if(!(a<q))return A.a(t,a)
a=t[a]
if(!(e<h))return A.a(g,e)
g[e]=0.213*c+0.715*b+0.072*a}a0=A.fH(g,c4,i,s)
a1=A.fH(g,c4,i,n)
a2=A.fH(g,c4,i,r)
for(a3=m*c4,c=j*c4,b=a0.length,a=a1.length,a4=a2.length;a3<c;++a3){if(o)a5=1
else{if(!(a3>=0&&a3<c7.length))return A.a(c7,a3)
a6=c7[a3]
a7=p.h(0,"\ubd88\ud22c\uba85\ub3c4")
if(a7==null)a7=100
a5=a6/255*(a7/100)}if(a5===0)continue
e=a3-f
d=4*a3
if(!(e>=0&&e<h))return A.a(g,e)
a6=g[e]
if(!(e<b))return A.a(a0,e)
a7=a0[e]
a8=a6-a7
if(!(e<a))return A.a(a1,e)
a6=a1[e]
a9=a7-a6
if(!(e<a4))return A.a(a2,e)
b0=a6-a2[e]
a6=Math.abs(b0)
a7=B.b.p(1-(Math.abs(a9)+a6)/45,0,1)
b1=Math.abs(a8)
b2=B.b.p(1-b1/60,0,1)
b3=B.b.p((-a8-a9-4)/16,0,1)
a6=B.b.p(1-a6/28,0,1)
b4=a5*(-(0.68*a9*c0+0.55*b0*b9)*(a7*b2)+a9*b8*0.82+a8*b7*0.9-a8*b6*B.b.p(1-b1/32,0,1)-c1*(b3*a6)*(a9+a8)*0.79+c2*((g[e]-123)*0.26+b0*0.58))
for(b5=0;b5<3;++b5){a6=d+b5
if(!(a6>=0&&a6<q))return A.a(t,a6)
a7=B.a.p(B.b.K(t[a6]+b4),0,255)
c3.$flags&2&&A.b(c3)
if(!(a6<c3.length))return A.a(c3,a6)
c3[a6]=a7}}}},
mS(b8,b9,c0,c1,c2,c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
if(A.jH(c1))t=c1.h(0,"\uc228\uae40")>0&&!c2
else t=!0
if(t)return
if(!c2)t=c1.a.h(0,"\ubd88\ud22c\uba85\ub3c4")===0||!B.c.bC(B.hb,new A.lD(c1))
else t=!1
if(t)return
s=A.m_(c1,b9,c0,!1,c3)
A.mX(s,c3,c1)
r=c1.h(0,"\uc228\uae40")===0
if(r){t=c1.a.h(0,"\ubd88\ud22c\uba85\ub3c4")
q=(t==null?100:t)/100}else q=0
p=Math.pow(2,c1.h(0,"\ubd80\ubd84 \ub178\ucd9c"))
t=c1.h(0,"\ubd80\ubd84 \ucc44\ub3c4")
o=c1.h(0,"\ubd80\ubd84 \uc628\ub3c4")*0.6
n=1+c1.h(0,"\ubd80\ubd84 \ub300\ube44")/100
m=c1.h(0,"\ubd89\uc740\uae30 \uc644\ud654")/100
l=c1.h(0,"\uc720\ubd84 \uc5b5\uc81c")/100
k=c1.h(0,"\uc0dd\uae30")/100
j=c1.h(0,"\ucc44\ub3c4 \uc815\ub3c8")/100
if(r&&c1.h(0,"\ucc38\uace0 \uc601\uc5ed")===1)A.ty(c1).lk(b8,s,c1,q)
if(r)A.p9(b8,b9,c0,c1,s)
i=c1.h(0,"\ubc30\uacbd \ud750\ub9bc")
if(i>0&&r){h=Math.max(1,B.b.K(i*Math.min(b9,c0)/6000))
g=A.aX(s)
f=g.m("cC<F.E,u>")
g=A.r(new A.cC(s,g.m("u(F.E)").a(new A.lE()),f),f.m("ac.E"))
e=new Float32Array(A.p(g))
d=A.fH(e,b9,c0,h)
for(g=s.length,f=b8.length,c=e.length,b=d.length,a=0;a<3;++a){a0=new Float32Array(g)
for(a1=0;a1<g;++a1){a2=a1*4+a
if(!(a2<f))return A.a(b8,a2)
a2=b8[a2]
if(!(a1<c))return A.a(e,a1)
a3=e[a1]
if(!(a1<g))return A.a(a0,a1)
a0[a1]=a2*a3}a4=A.fH(a0,b9,c0,h)
for(a2=a4.length,a1=0;a1<g;++a1){if(!(a1<b))return A.a(d,a1)
a3=d[a1]
if(a3<0.01)continue
a5=a1*4+a
if(!(a5<f))return A.a(b8,a5)
a6=b8[a5]
if(!(a1<c))return A.a(e,a1)
a7=e[a1]
if(!(a1<a2))return A.a(a4,a1)
a6=B.a.p(B.b.K(a6+a7*q*(a4[a1]/a3-a6)),0,255)
b8.$flags&2&&A.b(b8)
b8[a5]=a6}}}for(g=s.length,f=b8.length,t=(1+t/100)*p,a1=0;a1<g;++a1){c=s[a1]
if(c===0)continue
a5=a1*4
c/=255
a8=c*q
a9=c2?c*0.48:0
if(!(a5<f))return A.a(b8,a5)
b0=b8[a5]
c=a5+1
if(!(c<f))return A.a(b8,c)
b1=b8[c]
b=a5+2
if(!(b<f))return A.a(b8,b)
b2=b8[b]
b3=b0*0.213+b1*0.715+b2*0.072
b4=Math.max(0,b0-b1-(b1-b2)*0.65-5)*m*0.62
b5=(b3*p-127.5)*n+127.5-l*B.b.p((b3-158)/76,0,1)*26
b6=k*B.b.p(b3/65,0,1)*B.b.p((255-b3)/45,0,1)*25
b7=t*(1-j*B.b.p((b0-b2-30)/55,0,1)*0.52)
a2=1-a9
a3=B.a.p(B.b.K((b0+a8*(b5+(b0-b3)*b7+o+b6-b4-b0))*a2+255*a9),0,255)
b8.$flags&2&&A.b(b8)
b8[a5]=a3
a3=B.a.p(B.b.K((b1+a8*(b5+(b1-b3)*b7+b4*0.27-b6*0.38-b1))*a2+64*a9),0,255)
b8.$flags&2&&A.b(b8)
b8[c]=a3
a2=B.a.p(B.b.K((b2+a8*(b5+(b2-b3)*b7-o+b6*0.14-b2))*a2+98*a9),0,255)
b8.$flags&2&&A.b(b8)
b8[b]=a2}},
vh(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=b1.e
b0.toString
t=new Float32Array(102400)
s=b1.h(0,"\uac00\ub85c")/65
r=b1.h(0,"\uc138\ub85c")/65
q=b1.a
p=q.h(0,"\ubc94\uc704")
o=(p==null?45:p)/100
p=q.h(0,"\ubcf4\uc870\uad11")
if(p==null)p=30
q=q.h(0,"\uc785\uccb4\uac10")
if(q==null)q=55
n=0.36+o*0.88
m=Math.sqrt(s*s+r*r+n*n)
l=b1.h(0,"\uc870\uba85 \ub300\uc0c1")
k=b1.h(0,"\uad11\ub7c9")/100
j=b1.h(0,"\uc724\uacfd\uad11")/100
for(i=o*0.32,h=1+i,q=0.85+q/100*1.6,p=p/100*0.78,g=l===2,f=l===1,e=b0.length,d=0;d<102400;++d){c=d*4
if(!(c<e))return A.a(b0,c)
b=(b0[c]-128)/127
a=c+1
if(!(a<e))return A.a(b0,a)
a0=(b0[a]-128)/127
a1=Math.sqrt(Math.max(0,1-b*b-a0*a0))
a=c+2
if(!(a<e))return A.a(b0,a)
a2=b0[a]/255
a=c+3
if(!(a<e))return A.a(b0,a)
a=b0[a]
if(f)a3=a2
else a3=g?1-a2:1
a4=(b*s+a0*r)/m
a5=B.b.p((a4+a1*n/m+i)/h,0,1)
a6=B.b.p((1-a1)*2.7,0,1)
a7=B.b.p(a4*2+0.15,0,1)
a8=B.a.T(d,320)
a9=B.a.S(d,320)
if(!(d<102400))return A.a(t,d)
t[d]=a3*(k*((a5-0.45)*q+p-0.1+(s*(a8/320-0.5)+r*(a9/320-0.5))/m*0.43)*(0.76+0.24*(a/255))+a6*a7*j*0.8)}return A.fH(t,320,320,1)},
uV(a,b){var t,s,r,q,p,o,n,m,l,k=u.nF,j=A.j([],k)
for(t=a.a,s="curve."+b,r=s+".x",q=s+".y",p=0;p<14;++p){o=""+p
n=t.h(0,r+o)
m=t.h(0,q+o)
if(n==null||m==null||n<0||n>1||m<0||m>1)break
if(j.length!==0&&n<=B.c.gbP(j).a)break
B.c.D(j,new A.cf(n,m))}if(j.length>=2&&B.c.gcV(j).a===0&&B.c.gbP(j).a===1)return j
l=J.aN(5,u.p)
for(p=0;p<5;++p)l[p]=p
if(B.c.bC(l,new A.lL(a,b))){l=J.aN(5,u.aM)
for(k=s+".",p=0;p<5;++p){s=p/4
r=t.h(0,k+p)
l[p]=new A.cf(s,B.b.p(r==null?s:r,0,1))}return l}return A.j([B.ki,B.kj],k)},
iu(a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.uV(a1,a2),b=c.length,a=b-1,a0=J.aN(a,u.i)
for(t=c.length,s=0;s<a;s=r){r=s+1
if(!(r<t))return A.a(c,r)
q=c[r]
if(!(s<t))return A.a(c,s)
p=c[s]
a0[s]=(q.b-p.b)/(q.a-p.a)}t=A.j([B.c.gcV(a0)],u.n)
for(s=1;s<a;++s){q=s-1
p=a0.length
if(!(q<p))return A.a(a0,q)
q=a0[q]
if(!(s<p))return A.a(a0,s)
p=a0[s]
t.push(q*p<=0?0:2*q*p/(q+p))}t.push(B.c.gbP(a0))
o=new Uint8Array(256)
for(q=b-2,s=0,n=0;n<256;++n){m=n/255
p=c.length
for(;;){if(s<q){l=s+1
if(!(l>=0&&l<p))return A.a(c,l)
l=m>c[l].a}else l=!1
if(!l)break;++s}l=s+1
if(!(l>=0&&l<p))return A.a(c,l)
k=c[l]
if(!(s>=0&&s<p))return A.a(c,s)
p=c[s]
j=p.a
i=k.a-j
h=(m-j)/i
g=1-h
j=g*g
f=h*h
e=t.length
if(!(s<e))return A.a(t,s)
d=t[s]
if(!(l<e))return A.a(t,l)
l=B.a.p(B.b.K(255*(j*(1+2*h)*p.b+f*(1+2*g)*k.b+i*(j*h*d-f*g*t[l]))),0,255)
if(!(n<256))return A.a(o,n)
o[n]=l}return o},
vl(a,b,c){var t,s,r,q,p,o
if(c>=1)return
for(t=a.length,s=b.length,r=0;r<t;r+=4)for(q=r+3,p=r;p<q;++p){if(!(p<s))return A.a(b,p)
o=b[p]
if(!(p<t))return A.a(a,p)
o=B.a.p(B.b.K(o+(a[p]-o)*c),0,255)
a.$flags&2&&A.b(a)
a[p]=o}},
v1(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=b.h(0,"\ud544\ub984 \uc785\uc790")*0.32,h=i===0
if(h){t=b.a
t=!new A.ay(t,A.k(t).m("ay<1>")).bC(0,new A.lQ())}else t=!1
if(t)return
s=A.iu(b,"RGB")
r=A.iu(b,"R")
q=A.iu(b,"G")
p=A.iu(b,"B")
for(t=a.length,h=!h,o=179,n=0;n<t;n+=4){if(h){o=B.a.T(o*16807,2147483647)
m=n+1
if(!(m<t))return A.a(a,m)
l=a[m]/255
k=(o/2147483647-0.5)*i*(0.22+3.12*l*(1-l))}else k=0
m=a[n]
if(!(m<256))return A.a(s,m)
m=s[m]
if(!(m>=0&&m<256))return A.a(r,m)
m=B.a.p(B.b.K(r[m]+k),0,255)
a.$flags&2&&A.b(a)
a[n]=m
m=n+1
if(!(m<t))return A.a(a,m)
j=a[m]
if(!(j<256))return A.a(s,j)
j=s[j]
if(!(j>=0&&j<256))return A.a(q,j)
j=B.a.p(B.b.K(q[j]+k),0,255)
a.$flags&2&&A.b(a)
a[m]=j
j=n+2
if(!(j<t))return A.a(a,j)
m=a[j]
if(!(m<256))return A.a(s,m)
m=s[m]
if(!(m>=0&&m<256))return A.a(p,m)
m=B.a.p(B.b.K(p[m]+k),0,255)
a.$flags&2&&A.b(a)
a[j]=m}},
mX(a,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.h(0,"\ubc1d\uae30 \ud558\ud55c")*2.55,d=a1.a,c=d.h(0,"\ubc1d\uae30 \uc0c1\ud55c"),b=(c==null?100:c)*2.55
c=d.h(0,"\ubc94\uc704 \uc644\ud654")
t=(c==null?18:c)*1.28
s=d.h(0,"\ub300\uc0c1 \uc0c9")
if(e===0&&b>254.99&&s==null)return
d=d.h(0,"\uc0c9 \ud5c8\uc6a9\ud3ed")
r=(d==null?25:d)*1.8+0.5
for(d=a.length,c=s!=null,q=t===0,p=a0.length,o=0;o<d;++o){if(a[o]===0)continue
n=o*4
if(!(n<p))return A.a(a0,n)
m=a0[n]
l=n+1
if(!(l<p))return A.a(a0,l)
k=a0[l]
l=n+2
if(!(l<p))return A.a(a0,l)
j=a0[l]
i=0.213*m+0.715*k+0.072*j
if(i>=e&&i<=b)h=1
else h=q?0:B.b.p(1-Math.max(e-i,i-b)/t,0,1)
if(c){g=A.vo(m,k,j)
l=Math.max(m,Math.max(k,j))
f=Math.min(m,Math.min(k,j))
h*=B.b.p(1.75-1.75*Math.abs(B.b.T(g-s+180,360)-180)/r,0,1)*B.b.p((l-f)/20,0,1)}l=B.a.p(B.b.K(a[o]*h*h*(3-2*h)),0,255)
a.$flags&2&&A.b(a)
a[o]=l}},
vo(a,b,c){var t,s=Math.max(a,Math.max(b,c)),r=s-Math.min(a,Math.min(b,c))
if(r===0)return 0
if(s===a)t=(b-c)/r
else t=s===b?2+(c-a)/r:4+(a-b)/r
return B.b.T(60*t,360)},
nV(a){var t,s,r,q,p=u.N,o=u.B,n=A.nY(a.y,p,o)
if(A.jH(a)){t=a.d
if(t==null)t="\ube0c\ub7ec\uc2dc"
n.i(0,t,A.nW(a))}t=A.k(n).m("ay<1>")
s=A.r(new A.ay(n,t),t.m("e.E"))
B.c.dL(s,new A.jF(n))
p=A.E(p,o)
for(o=s.length,r=0;r<s.length;s.length===o||(0,A.J)(s),++r){q=s[r]
t=n.h(0,q)
t.toString
p.i(0,q,t)}return p},
ty(a){var t=new Float64Array(256),s=new Float64Array(256),r=new Float64Array(256)
t=new A.lj(t,s,r,new Float64Array(256))
t.ig(a)
return t},
iE:function iE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iF:function iF(a){this.a=a},
iG:function iG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
c8:function c8(a,b){this.c=a
this.d=b},
iQ:function iQ(){},
iR:function iR(){},
iS:function iS(a){this.a=a},
iT:function iT(){},
iU:function iU(a){this.a=a},
iV:function iV(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
fU:function fU(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=null
_.r=d
_.w=null
_.x=e
_.y=f},
m0:function m0(){},
lP:function lP(a,b){this.a=a
this.b=b},
lO:function lO(a,b,c){this.a=a
this.b=b
this.c=c},
m2:function m2(){},
m3:function m3(){},
jI:function jI(){},
jG:function jG(){},
lM:function lM(){},
lD:function lD(a){this.a=a},
lE:function lE(){},
lL:function lL(a,b){this.a=a
this.b=b},
lQ:function lQ(){},
jF:function jF(a){this.a=a},
lj:function lj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lk:function lk(a,b,c){this.a=a
this.b=b
this.c=c},
iP:function iP(a,b){this.a=a
this.b=b},
V:function V(a){this.a=-1
this.b=a},
br:function br(a,b){this.a=a
this.b=b},
da:function da(a){this.a=a},
qo(a,b,c,d){var t=new Float32Array(4)
t[0]=a
t[1]=b
t[2]=c
t[3]=d
return new A.db(t)},
db:function db(a){this.a=a},
dc:function dc(a){this.a=a},
dd:function dd(a){this.a=a},
de:function de(a){this.a=a},
df:function df(a){this.a=a},
dh:function dh(a,b){this.a=a
this.b=b},
di:function di(a){this.a=a},
dj:function dj(a,b){this.a=a
this.b=b},
dk:function dk(a){this.a=a},
dl:function dl(a,b){this.a=a
this.b=b},
qp(a,b,c,d){var t=new A.dg(new Uint8Array(4))
t.hQ(a,b,c,d)
return t},
be:function be(a){this.a=a},
fP:function fP(a){this.a=a},
dg:function dg(a){this.a=a},
e6:function e6(a){this.a=a},
fS:function fS(a){this.a=a},
e_(a,b,c){var t
if(b===c)return a
switch(b.a){case 0:if(a===0)t=0
else{t=B.cc.h(0,c)
t.toString}return t
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*75
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42
case 7:return a*10922
case 8:return a*715827882
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.k(A.l(a),1)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8
case 7:return a*2184
case 8:return a*143165576
case 9:case 10:case 11:return a/3}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.k(A.l(a),6)
case 2:return B.a.k(A.l(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.k(A.l(a),1)
case 7:return a*128
case 8:return a*8421504
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.k(A.l(a),14)
case 2:return B.a.k(A.l(a),12)
case 3:return B.a.k(A.l(a),8)
case 4:return a
case 5:return A.l(a)<<8>>>0
case 6:return B.a.k(A.l(a),9)
case 7:return B.a.k(A.l(a),1)
case 8:return a*524296
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.k(A.l(a),30)
case 2:return B.a.k(A.l(a),28)
case 3:return B.a.k(A.l(a),24)
case 4:return B.a.k(A.l(a),16)
case 5:return a
case 6:return B.a.k(A.l(a),25)
case 7:return B.a.k(A.l(a),17)
case 8:return B.a.k(A.l(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a===0?0:1
case 1:return a<=0?0:B.a.k(A.l(a),5)
case 2:return a<=0?0:B.a.k(A.l(a),3)
case 3:return a<=0?0:A.l(a)<<1>>>0
case 4:return a<=0?0:A.l(a)*516
case 5:return a<=0?0:A.l(a)*33818640
case 6:return a
case 7:return a*258
case 8:return a*16909320
case 9:case 10:case 11:return a/127}break
case 7:switch(c.a){case 0:return a===0?0:1
case 1:return a<=0?0:B.a.k(A.l(a),15)
case 2:return a<=0?0:B.a.k(A.l(a),11)
case 3:return a<=0?0:B.a.k(A.l(a),7)
case 4:return a<=0?0:A.l(a)<<1>>>0
case 5:return a<=0?0:A.l(a)*131076
case 6:return B.a.k(A.l(a),8)
case 7:return a
case 8:return A.l(a)*65538
case 9:case 10:case 11:return a/32767}break
case 8:switch(c.a){case 0:return a===0?0:1
case 1:return a<=0?0:B.a.k(A.l(a),29)
case 2:return a<=0?0:B.a.k(A.l(a),27)
case 3:return a<=0?0:B.a.k(A.l(a),23)
case 4:return a<=0?0:B.a.k(A.l(a),16)
case 5:return a<=0?0:A.l(a)<<1>>>0
case 6:return B.a.k(A.l(a),24)
case 7:return B.a.k(A.l(a),16)
case 8:return a
case 9:case 10:case 11:return a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.j(B.b.p(a,0,1)*3)
case 2:return B.b.j(B.b.p(a,0,1)*15)
case 3:return B.b.j(B.b.p(a,0,1)*255)
case 4:return B.b.j(B.b.p(a,0,1)*65535)
case 5:return B.b.j(B.b.p(a,0,1)*4294967295)
case 6:return B.b.j(a<0?B.b.p(a,-1,1)*128:B.b.p(a,-1,1)*127)
case 7:return B.b.j(a<0?B.b.p(a,-1,1)*32768:B.b.p(a,-1,1)*32767)
case 8:return B.b.j(a<0?B.b.p(a,-1,1)*2147483648:B.b.p(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
ar:function ar(a,b){this.a=a
this.b=b},
eh:function eh(a,b){this.a=a
this.b=b},
ed(a){var t,s=new A.bY(A.E(u.N,u.P))
s.hW(a)
t=a.b
if(t!=null)s.b=new Uint8Array(A.p(t))
return s},
nu(a){var t=new A.bY(A.E(u.N,u.P))
t.bR(a)
return t},
bY:function bY(a){this.b=null
this.c=0
this.a=a},
id:function id(a,b){this.a=a
this.b=b},
i(a,b,c){return new A.fW(a,b)},
fW:function fW(a,b){this.a=a
this.b=b},
b0:function b0(a){this.a=a},
ji:function ji(a){this.a=a},
nC(a){var t=new A.aL(A.E(u.p,u.r),new A.b0(A.E(u.N,u.P)))
t.h5(a)
return t},
aL:function aL(a,b){this.a=a
this.b=b},
jj:function jj(a){this.a=a},
jk:function jk(a){this.a=a},
qJ(a){var t=new Uint16Array(1)
t[0]=a
return new A.bD(t)},
nJ(a,b){var t=new A.bD(new Uint16Array(b))
t.i0(a,b)
return t},
jl(a){var t=new Uint32Array(1)
t[0]=a
return new A.b1(t)},
nE(a,b){var t=new A.b1(new Uint32Array(b))
t.hY(a,b)
return t},
nF(a,b){var t,s=J.aN(b,u.j)
for(t=0;t<b;++t)s[t]=new A.b5(a.l(),a.l())
return new A.bt(s)},
nI(a,b){var t=new A.bC(new Int16Array(b))
t.i_(a,b)
return t},
nG(a,b){var t=new A.bB(new Int32Array(b))
t.hZ(a,b)
return t},
nH(a,b){var t,s,r,q,p=J.aN(b,u.j)
for(t=0;t<b;++t){s=a.l()
r=$.T()
r.$flags&2&&A.b(r)
r[0]=s
s=$.aa()
if(0>=s.length)return A.a(s,0)
q=s[0]
r[0]=a.l()
p[t]=new A.b5(q,s[0])}return new A.bv(p)},
nK(a,b){var t=new A.c3(new Float32Array(b))
t.i1(a,b)
return t},
nD(a,b){var t=new A.c2(new Float64Array(b))
t.hX(a,b)
return t},
am:function am(a,b){this.a=a
this.b=b},
a7:function a7(){},
bg:function bg(a){this.a=a},
cr:function cr(a){this.a=a},
bD:function bD(a){this.a=a},
b1:function b1(a){this.a=a},
bt:function bt(a){this.a=a},
bu:function bu(a){this.a=a},
bC:function bC(a){this.a=a},
bB:function bB(a){this.a=a},
bv:function bv(a){this.a=a},
c3:function c3(a){this.a=a},
c2:function c2(a){this.a=a},
c4:function c4(a){this.a=a},
cs:function cs(a){this.a=a},
hX:function hX(a,b){this.a=a
this.b=b},
as(a,b,c,d){var t
if(d)t=a<0||b<0
else t=a<1||b<1
if(t)throw A.f(A.m("Invalid image dimensions "+a+"x"+b))
if(c>0&&b!==0&&a>B.a.a_(c,b))throw A.f(A.m("Image dimensions "+a+"x"+b+" exceed the maximum of "+c+" pixels"))},
vp(a){return a<=4?1:B.a.S(a+3,4)},
mT(a,b,c,d){var t=A.vp(c),s=!1
if(d>0)if(t>1)if(a>0)if(b>0)if(!(b!==0&&a>B.a.a_(d,b)))s=t!==0&&a*b>B.a.a_(d,t)
else s=!0
if(s)throw A.f(A.m("Image of "+a+"x"+b+" with "+c+" samples a pixel exceeds the maximum of "+d+" pixels"))},
hC:function hC(a,b){this.a=a
this.b=b
this.c=0},
nk(a){var t,s,r=new A.iO()
if(!A.nl(a))A.a1(A.m("Not a bitmap file."))
a.d+=2
t=a.l()
s=$.T()
s.$flags&2&&A.b(s)
s[0]=t
t=$.aa()
if(0>=t.length)return A.a(t,0)
a.d+=4
s[0]=a.l()
r.b=t[0]
return r},
nl(a){if(a.c-a.d<2)return!1
return A.w(a,null,0).n()===19778},
qe(a,b){var t,s,r,q,p=b==null?A.nk(a):b,o=a.d,n=a.l(),m=a.l(),l=$.T()
l.$flags&2&&A.b(l)
l[0]=m
m=$.aa()
if(0>=m.length)return A.a(m,0)
t=m[0]
l[0]=a.l()
m=m[0]
s=a.n()
r=a.n()
q=a.l()
if(q>=14)A.a1(A.m("Unsupported BMP compression type: "+q))
if(!(q<14))return A.a(B.an,q)
q=B.an[q]
a.l()
l[0]=a.l()
l[0]=a.l()
l=a.l()
a.l()
o=new A.aZ(p,t,m,n,s,r,q,l,o)
o.eA(a,b)
return o},
al:function al(a,b){this.a=a
this.b=b},
iO:function iO(){this.b=$},
aZ:function aZ(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.z=h
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=i},
qd(a,b){return new A.fM(a,b==null?268435456:b)},
fM:function fM(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
iN:function iN(a,b){this.a=a
this.b=b},
iL:function iL(a,b){this.a=a
this.b=b},
iK:function iK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iM:function iM(a,b,c){this.a=a
this.b=b
this.c=c},
iZ:function iZ(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
M:function M(){},
iX:function iX(){},
j_:function j_(){},
fY:function fY(){},
ev:function ev(a,b,c,d){var _=this
_.r=a
_.w=b
_.x=c
_.b=_.a=0
_.c=d},
co:function co(a,b){this.a=a
this.b=b},
cn:function cn(a,b){this.a=a
this.b=b},
fZ:function fZ(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
nw(a,b,c,d){var t,s
switch(a.a){case 1:return new A.hh(c,b)
case 2:return new A.ew(c,d==null?1:d,b)
case 3:return new A.ew(c,d==null?16:d,b)
case 4:t=d==null?32:d
s=new A.hf(c,t,b)
s.i5(b,c,t)
return s
case 5:return new A.hg(c,d==null?16:d,b)
case 6:return new A.ev(c,d==null?32:d,!1,b)
case 7:return new A.ev(c,d==null?32:d,!0,b)
default:throw A.f(A.m("Invalid compression type: "+a.H(0)))}},
bf:function bf(a,b){this.a=a
this.b=b},
bA:function bA(){},
hd:function hd(){},
qy(a,b,c,d){var t,s,r,q,p,o,n,m
if(b===0){if(d!==0)throw A.f(A.m("Incomplete huffman data"))
return}t=a.d
s=a.l()
r=a.l()
a.d+=4
q=a.l()
p=!0
if(s<65537)p=r>=65537
if(p)throw A.f(A.m("Invalid huffman table size"))
a.d+=4
o=A.O(65537,0,!1,u.p)
n=J.ap(16384,u.ho)
for(m=0;m<16384;++m)n[m]=new A.h_()
A.qz(a,b-20,s,r,o)
if(q>8*(b-(a.d-t)))throw A.f(A.m("Error in header for Huffman-encoded data (invalid number of bits)."))
A.qv(o,s,r,n)
A.qx(o,n,a,q,r,d,c)},
qx(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k="Error in Huffman-encoded data (invalid code).",j=A.j([0,0],u.t),i=c.d+B.a.S(d+7,8)
for(t=b.length,s=0;c.d<i;){A.md(j,c)
while(r=j[1],r>=14){q=B.a.aC(j[0],r-14)&16383
if(!(q<t))return A.a(b,q)
p=b[q]
q=p.a
if(q!==0){B.c.i(j,1,r-q)
s=A.me(p.b,e,j,c,g,s,f)}else{if(p.c==null)throw A.f(A.m(k))
for(o=0;o<p.b;++o){r=p.c
if(!(o<r.length))return A.a(r,o)
r=r[o]
if(!(r<65537))return A.a(a,r)
n=a[r]&63
for(;;){r=j[1]
if(!(r<n&&c.d<i))break
A.md(j,c)}if(r>=n){q=p.c
if(!(o<q.length))return A.a(q,o)
q=q[o]
if(!(q<65537))return A.a(a,q)
r-=n
if(a[q]>>>6===(B.a.aC(j[0],r)&B.a.O(1,n)-1)>>>0){B.c.i(j,1,r)
r=p.c
if(!(o<r.length))return A.a(r,o)
m=A.me(r[o],e,j,c,g,s,f)
s=m
break}}}if(o===p.b)throw A.f(A.m(k))}}}l=8-d&7
B.c.i(j,0,B.a.k(j[0],l))
B.c.i(j,1,j[1]-l)
while(r=j[1],r>0){q=B.a.U(j[0],14-r)&16383
if(!(q<t))return A.a(b,q)
p=b[q]
q=p.a
if(q!==0){B.c.i(j,1,r-q)
s=A.me(p.b,e,j,c,g,s,f)}else throw A.f(A.m(k))}if(s!==f)throw A.f(A.m("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
me(a,b,c,d,e,f,g){var t,s,r,q,p,o,n="Error in Huffman-encoded data (decoded data are longer than expected)."
if(a===b){if(c[1]<8)A.md(c,d)
B.c.i(c,1,c[1]-8)
t=B.a.aC(c[0],c[1])&255
if(f+t>g)throw A.f(A.m(n))
s=f-1
r=e.length
if(!(s>=0&&s<r))return A.a(e,s)
q=e[s]
for(s=e.$flags|0;p=t-1,t>0;t=p,f=o){o=f+1
s&2&&A.b(e)
if(!(f<r))return A.a(e,f)
e[f]=q}}else{if(f<g){e.toString
o=f+1
e.$flags&2&&A.b(e)
if(!(f<e.length))return A.a(e,f)
e[f]=a}else throw A.f(A.m(n))
f=o}return f},
qv(a,b,c,d){var t,s,r,q,p,o,n,m,l="Error in Huffman-encoded data (invalid code table entry)."
for(t=d.length,s=u.t;b<=c;++b){if(!(b<65537))return A.a(a,b)
r=a[b]
q=r>>>6
p=r&63
if(B.a.a5(q,p)!==0)throw A.f(A.m(l))
if(p>14){r=B.a.a2(q,p-14)
if(!(r<t))return A.a(d,r)
o=d[r]
if(o.a!==0)throw A.f(A.m(l));++o.b
r=o.c
if(r==null){r=A.j([],s)
o.slZ(r)}B.c.D(r,b)}else if(p!==0){r=14-p
n=B.a.U(q,r)
if(!(n<t))return A.a(d,n)
for(m=B.a.U(1,r);m>0;--m,++n){if(!(n<t))return A.a(d,n)
o=d[n]
if(o.a!==0||o.c!=null)throw A.f(A.m(l))
o.a=p
o.b=b}}}},
qz(a,b,c,d,e){var t,s,r,q,p,o="Error in Huffman-encoded data (unexpected end of code table data).",n="Error in Huffman-encoded data (code table is longer than expected).",m=a.d,l=A.j([0,0],u.t)
for(t=d+1;c<=d;++c){if(a.d-m>b)throw A.f(A.m(o))
s=A.nx(6,l,a)
B.c.i(e,c,s)
if(s===63){if(a.d-m>b)throw A.f(A.m(o))
r=A.nx(8,l,a)+6
if(c+r>t)throw A.f(A.m(n))
for(;q=r-1,r!==0;r=q,c=p){p=c+1
B.c.i(e,c,0)}--c}else if(s>=59){r=s-59+2
if(c+r>t)throw A.f(A.m(n))
for(;q=r-1,r!==0;r=q,c=p){p=c+1
B.c.i(e,c,0)}--c}}A.qw(e)},
qw(a){var t,s,r,q,p,o=A.O(59,0,!1,u.p)
for(t=0;t<65537;++t){s=a[t]
if(!(s<59))return A.a(o,s)
B.c.i(o,s,o[s]+1)}for(r=0,t=58;t>0;--t,r=q){q=r+o[t]>>>1
B.c.i(o,t,r)}for(t=0;t<65537;++t){p=a[t]
if(p>0){if(!(p<59))return A.a(o,p)
s=o[p]
B.c.i(o,p,s+1)
B.c.i(a,t,(p|s<<6)>>>0)}}},
md(a,b){B.c.i(a,0,((a[0]<<8|b.F())&-1)>>>0)
B.c.i(a,1,(a[1]+8&-1)>>>0)},
nx(a,b,c){var t
while(t=b[1],t<a){B.c.i(b,0,((b[0]<<8|J.d(c.a,c.d++))&-1)>>>0)
B.c.i(b,1,(b[1]+8&-1)>>>0)}B.c.i(b,1,t-a)
return(B.a.aC(b[0],b[1])&B.a.O(1,a)-1)>>>0},
h_:function h_(){this.b=this.a=0
this.c=null},
qA(a){var t
if(a.length<8)return!1
t=A.x(a,!1,null,0)
if(t.l()!==20000630)return!1
if(t.F()!==2)return!1
if((t.bu()&4294967289)>>>0!==0)return!1
return!0},
h0:function h0(a){var _=this
_.b=_.a=0
_.c=a
_.d=null
_.e=$},
nO(a,b,c,d){var t=new A.he(a,A.j([],u.a_),A.E(u.N,u.iW),B.b7,b)
t.hT(a,b,c,d)
return t},
ee:function ee(){},
j5:function j5(a,b){this.a=a
this.b=b},
he:function he(a,b,c,d,e){var _=this
_.a=a
_.b=null
_.c=b
_.d=0
_.e=c
_.r=$
_.x=_.w=0
_.at=$
_.ax=d
_.ay=null
_.ch=$
_.CW=null
_.cx=0
_.cy=null
_.db=e
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.k2=$
_.k3=null},
hf:function hf(a,b,c){var _=this
_.r=null
_.w=a
_.x=b
_.y=$
_.z=null
_.b=_.a=0
_.c=c},
fv:function fv(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
hg:function hg(a,b,c){var _=this
_.r=a
_.w=b
_.x=null
_.b=_.a=0
_.c=c},
hh:function hh(a,b){var _=this
_.r=null
_.w=a
_.b=_.a=0
_.c=b},
ew:function ew(a,b,c){var _=this
_.w=a
_.x=b
_.y=null
_.b=_.a=0
_.c=c},
j1:function j1(a){this.a=null
this.b=a},
j4:function j4(a,b){this.a=a
this.b=b},
j2:function j2(a,b){this.a=a
this.b=b},
j3:function j3(a,b,c){this.a=a
this.b=b
this.c=c},
nA(a){var t=new Uint8Array(a*3)
return new A.ej(A.qH(a),a,null,new A.b3(t,a,3))},
qG(a){return new A.ej(a.a,a.b,a.c,A.o4(a.d))},
qH(a){var t
for(t=1;t<=8;++t)if(B.a.O(1,t)>=a)return t
return 0},
ej:function ej(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ek:function ek(){},
hi:function hi(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.y=$},
c_:function c_(a){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=a},
j9:function j9(a){var _=this
_.a=null
_.b=a
_.f=_.e=_.d=_.c=0
_.r=null
_.w=0
_.x=null
_.z=_.y=$
_.Q=null
_.as=0
_.at=null
_.ch=_.ay=_.ax=0
_.CW=null
_.fr=_.dy=_.dx=_.db=_.cy=_.cx=0},
jc:function jc(a,b){this.a=a
this.b=b},
ja:function ja(a,b){this.a=a
this.b=b},
jb:function jb(a,b,c){this.a=a
this.b=b
this.c=c},
nB(a){var t,s,r,q
if(a.n()!==0)return null
t=a.n()
if(t>=3)return null
if(B.dk[t]===B.b9)return null
s=a.n()
r=J.aN(s,u.aw)
for(q=0;q<s;++q){J.d(a.a,a.d++)
J.d(a.a,a.d++)
J.d(a.a,a.d++);++a.d
a.n()
a.n()
r[q]=new A.h8(a.l(),a.l())}return new A.h7(s,r)},
dq:function dq(a,b){this.a=a
this.b=b},
h7:function h7(a,b){this.d=a
this.e=b},
h8:function h8(a,b){this.d=a
this.e=b},
h6:function h6(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.z=h
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=i},
je:function je(a){this.b=this.a=null
this.c=a},
jh:function jh(a,b){this.a=a
this.b=b},
jg:function jg(a,b,c){this.a=a
this.b=b
this.c=c},
jf:function jf(a,b){this.a=a
this.b=b},
ns(a,b,c,d,e){var t,s
if(a===b)t=0
else t=a===1&&b===4?2:1
if(c===d)s=0
else s=c===1&&d===4?2:1
return new A.fQ(e,t,s)},
fQ:function fQ(a,b,c){this.e=a
this.f=b
this.r=c},
pi(a){var t,s,r=$.pX()
A.qu(a)
t=r.a
s=t.get(a)
if(s==null){s=A.tT(a)
r.$ti.m("1?").a(s)
t.set(a,s)
r=s}else r=s
return r},
tT(a){var t,s,r,q,p,o=new Uint16Array(512)
for(t=0;t<512;++t)for(s=a,r=1;r<=9;++r){q=s[B.a.a2(t,9-r)&1]
if(q instanceof A.dp){p=q.a
if(!(t<512))return A.a(o,t)
o[t]=(r<<8|p)>>>0
break}if(!(q instanceof A.cq))break
s=q.a}return o},
c0:function c0(){},
cq:function cq(a){this.a=a},
dp:function dp(a){this.a=a},
wj(a,b){var t,s,r,q=b.length,p=B.a.S(q+65519-1,65519)
if(p>255)throw A.f(A.m("ICC profile is too large for a JPEG"))
for(t=0;t<p;){s=t*65519
r=Math.min(s+65519,q)
a.C(255)
a.C(226)
a.ar(16+r-s)
a.ap(B.c3);++t
a.C(t)
a.C(p)
a.ap(A.kw(b,s,r))}},
jx:function jx(a){this.a=a
this.b=0
this.c=!0},
nT(a){var t,s=a.f.e
s.toString
t=a.b
t=new A.jy(a,B.a.a_(s+t-1,t),a.gdI())
t.i6(a)
return t},
pf(a){var t,s=A.nT(a)
s.ht(0,a.gdI())
t=s.d
t===$&&A.c()
return t},
jy:function jy(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.w=_.r=_.f=_.e=_.d=$},
js:function js(){this.d=null},
c5:function c5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.y=!1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=$},
mn(){var t,s,r,q,p=A.O(4,null,!1,u.jH),o=A.j([],u.gU),n=u.iM,m=J.ml(0,n)
n=J.ml(0,n)
t=A.j([],u.an)
s=A.j([],u.hg)
r=new Uint8Array(64)
q=new Int32Array(64)
return new A.hq(new A.bY(A.E(u.N,u.P)),p,o,m,n,t,new A.jx(A.E(u.p,u.D)),s,r,q,new Int16Array(0))},
qS(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.a.a_(8,b),f=g*g
for(t=f>>>1,s=c.length,r=0;r<b;++r){q=d+r
if(!(q<s))return A.a(c,q)
q=c[q]
q.toString
for(p=q.$flags|0,o=r*g,n=0;n<b;++n){for(m=n*g,l=0,k=0;k<g;++k){j=(o+k)*8+m
for(i=0;i<g;++i){h=j+i
if(!(h<64))return A.a(a,h)
l+=a[h]}}m=e+n
h=B.a.a_(l+t,f)
p&2&&A.b(q)
if(!(m<q.length))return A.a(q,m)
q[m]=h}}},
hq:function hq(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=0
_.b=1
_.d=_.c=$
_.x=_.r=_.f=_.e=null
_.y=a
_.z=b
_.Q=c
_.as=d
_.at=e
_.ax=f
_.ay=!1
_.ch=0
_.cx=_.CW=!1
_.cy=null
_.db=g
_.dx=h
_.dy=i
_.fr=j
_.fx=k},
dQ:function dQ(a){this.a=a
this.b=0},
il:function il(){},
hr:function hr(a,b){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=a
_.z=b},
jz:function jz(){this.r=this.f=$},
hs:function hs(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.f=$
_.r=null
_.y=c
_.z=d
_.Q=e
_.as=f
_.at=g
_.ax=h
_.ay=null
_.cx=_.CW=_.ch=0
_.cy=!1
_.dx=_.db=0
_.dy=$
_.fr=i},
nS(a){var t=a==null?268435456:a
return new A.ju(t)},
ju:function ju(a){this.a=a},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
qT(a,b){return a>0?a:a+B.a.U(1,b)-1},
jt:function jt(a,b){this.a=a
this.b=b},
jw:function jw(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.r=_.f=_.e=$
_.x=e
_.y=f
_.z=g
_.Q=null
_.at=_.as=0},
lc:function lc(a,b){this.a=a
this.b=b},
jW:function jW(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b){this.a=a
this.b=b},
eY:function eY(a,b){this.a=a
this.b=b},
eZ:function eZ(){},
hj:function hj(a,b,c,d,e,f,g,h,i){var _=this
_.y=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
c9:function c9(a,b){this.a=a
this.b=b},
hI:function hI(){},
hk:function hk(a,b,c){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=a
_.CW=1
_.cy=b
_.db=c},
oe(a){var t=u.N,s=A.j([],u.fi),r=A.j([],u.t),q=a==null?268435456:a
return new A.jS(new A.hk(A.E(t,t),s,r),q)},
jS:function jS(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=0
_.e=$
_.f=0},
jV:function jV(a,b){this.a=a
this.b=b},
jT:function jT(a,b){this.a=a
this.b=b},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
ih:function ih(){},
rh(a){var t,s,r=new A.aw(a),q=!r.ga8(r)&&a.length<=79&&r.gcV(r)!==32&&r.gbP(r)!==32,p=a.length,o=0
for(;;){if(!(q&&o<p))break
if(!(o<p))return A.a(a,o)
t=a.charCodeAt(o)
if(!(t>=32&&t<=126))s=t>=161&&t<=255
else s=!0
if(s){if(t===32){s=o-1
if(!(s>=0))return A.a(a,s)
s=a.charCodeAt(s)===32}else s=!1
q=!s}else q=!1;++o}return q?a:"ICC_PROFILE"},
rf(a,b,c){var t,s,r,q=a.length,p=c.$flags|0,o=1,n=0
for(;;){if(!(n<b&&n<q))break
t=o+1
if(!(n<q))return A.a(a,n)
s=a[n]
p&2&&A.b(c)
if(!(o<c.length))return A.a(c,o)
c[o]=s;++n
o=t}for(n=b;n<q;++n,o=t){t=o+1
s=a[n]
r=n-b
if(!(r>=0))return A.a(a,r)
r=a[r]
p&2&&A.b(c)
if(!(o<c.length))return A.a(c,o)
c[o]=s-r}},
rg(a,b,c){var t,s,r,q,p,o,n,m=a.length
for(t=b.length,s=c.$flags|0,r=1,q=0;q<m;++q,r=p){p=r+1
o=a[q]
if(!(q<t))return A.a(b,q)
n=b[q]
s&2&&A.b(c)
if(!(r<c.length))return A.a(c,r)
c[r]=o-n}},
rd(a,b,c,d){var t,s,r,q,p=a.length,o=b.length,n=d.$flags|0,m=1,l=0
for(;;){if(!(l<c&&l<p))break
t=m+1
if(!(l<p))return A.a(a,l)
s=a[l]
if(!(l<o))return A.a(b,l)
r=b[l]
n&2&&A.b(d)
if(!(m<d.length))return A.a(d,m)
d[m]=s-(r>>>1);++l
m=t}for(l=c;l<p;++l,m=t){t=m+1
s=a[l]
r=l-c
if(!(r>=0))return A.a(a,r)
r=a[r]
if(!(l<o))return A.a(b,l)
q=b[l]
n&2&&A.b(d)
if(!(m<d.length))return A.a(d,m)
d[m]=s-(r+q>>>1)}},
re(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=a.length,j=b.length,i=d.$flags|0,h=1,g=0
for(;;){if(!(g<c&&g<k))break
t=h+1
if(!(g<k))return A.a(a,g)
s=a[g]
if(!(g<j))return A.a(b,g)
r=b[g]
i&2&&A.b(d)
if(!(h<d.length))return A.a(d,h)
d[h]=s-r;++g
h=t}for(g=c;g<k;++g,h=t){s=g-c
if(!(s>=0))return A.a(a,s)
q=a[s]
if(!(g<j))return A.a(b,g)
p=b[g]
if(!(s<j))return A.a(b,s)
o=b[s]
n=p-o
m=q-o
l=n+m
if(n<0)n=-n
if(m<0)m=-m
if(l<0)l=-l
t=h+1
s=a[g]
if(n<=m&&n<=l)r=q
else r=m<=l?p:o
i&2&&A.b(d)
if(!(h<d.length))return A.a(d,h)
d[h]=s-r}},
hH:function hH(a,b){this.a=a
this.b=b},
jX:function jX(a,b,c){var _=this
_.a=null
_.b=a
_.c=0
_.d=b
_.e=$
_.f=0
_.r=!1
_.w=null
_.z=c},
jZ:function jZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jY:function jY(a,b,c){this.a=a
this.b=b
this.c=c},
ca:function ca(a,b){this.a=a
this.b=b},
cb:function cb(a){this.b=this.a=0
this.e=a},
k_:function k_(a,b){var _=this
_.b=_.a=null
_.c=a
_.d=b},
k2:function k2(a,b,c){this.a=a
this.b=b
this.c=c},
k3:function k3(a,b){this.a=a
this.b=b},
k1:function k1(a,b){this.a=a
this.b=b},
k0:function k0(){},
hK:function hK(){this.a=null},
hL:function hL(){this.a=null},
bw:function bw(){},
hO:function hO(){this.a=null},
hP:function hP(){this.a=null},
hS:function hS(){this.a=null},
hT:function hT(){this.a=null},
f0:function f0(a){this.b=a},
hR:function hR(){},
k4:function k4(){var _=this
_.w=_.r=_.f=_.e=$},
cS:function cS(a){this.a=a
this.c=null},
oj(a,b){var t=A.j([],u.l),s=b==null?268435456:b
s=new A.hM(t,A.E(u.p,u.ok),a.length,s)
s.i8(a,b)
return s},
mw(a,b,c,d){var t=a/255,s=b/255,r=c/255,q=d/255,p=s*(1-r),o=t*(1-q)
return B.b.j(B.b.p((2*t<r?2*s*t+p+o:q*r-2*(r-t)*(q-s)+p+o)*255,0,255))},
k9(a,b){if(b===0)return 0
return B.a.j(B.a.p(B.b.j(255*(1-(1-a/255)/(b/255))),0,255))},
kb(a,b){return B.a.j(B.a.p(a+b-255,0,255))},
my(a,b){return B.a.j(B.a.p(255-(255-b)*(255-a),0,255))},
ka(a,b){if(b===255)return 255
return B.b.j(B.b.p(a/255/(1-b/255)*255,0,255))},
mz(a,b){var t=a/255,s=b/255,r=1-s
return B.b.K(255*(r*s*t+s*(1-r*(1-t))))},
mu(a,b){var t=b/255,s=a/255
if(s<0.5)return B.b.K(510*t*s)
else return B.b.K(255*(1-2*(1-t)*(1-s)))},
mA(a,b){if(b<128)return A.k9(a,2*b)
else return A.ka(a,2*(b-128))},
mv(a,b){var t
if(b<128)return A.kb(a,2*b)
else{t=2*(b-128)
return t+a>255?255:a+t}},
mx(a,b){return b<128?Math.min(a,2*b):Math.max(a,2*(b-128))},
mt(a,b){return B.b.K(b+a-2*b*a/255)},
aH(a,b,c){var t,s,r
if(a==null)t=0
else{t=a.length
if(c===1){if(!(b>=0&&b<t))return A.a(a,b)
t=a[b]}else{if(!(b>=0&&b<t))return A.a(a,b)
s=a[b]
r=b+1
if(!(r<t))return A.a(a,r)
r=(s<<8|a[r])>>>8
t=r}}return t},
ok(b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5=A.E(u.p,u.dS)
for(t=c0.length,s=0;r=c0.length,s<r;c0.length===t||(0,A.J)(c0),++s){q=c0[s]
b5.i(0,q.a,q)}if(b7===8)p=1
else p=b7===16?2:-1
o=A.a_(b4,b4,B.f,0,B.j,b9,b4,0,r,b4,B.f,b8,!1)
if(p===-1)throw A.f(A.m("PSD: unsupported bit depth: "+A.C(b7)))
n=b5.h(0,0)
m=b5.h(0,1)
l=b5.h(0,2)
k=b5.h(0,-1)
j=A.j([0,0,0],u.t)
i=-p
for(t=o.a,t=t.gG(t),h=r>=5,g=r===4,f=r>=2,r=r>=4;t.E();){e=t.gI()
i+=p
switch(b6){case B.ci:e.su(A.aH(n.c,i,p))
e.sB(A.aH(m.c,i,p))
e.sA(A.aH(l.c,i,p))
e.sv(r?A.aH(k.c,i,p):255)
if(e.gv()!==0){e.su((e.gu()+e.gv()-255)*255/e.gv())
e.sB((e.gB()+e.gv()-255)*255/e.gv())
e.sA((e.gA()+e.gv()-255)*255/e.gv())}break
case B.ck:d=A.aH(n.c,i,p)
c=A.aH(m.c,i,p)
b=A.aH(l.c,i,p)
a=r?A.aH(k.c,i,p):255
a0=((d*100>>>8)+16)/116
a1=(c-128)/500+a0
a2=a0-(b-128)/200
a3=Math.pow(a0,3)
a0=a3>0.008856?a3:(a0-0.13793103448275862)/7.787
a4=Math.pow(a1,3)
a1=a4>0.008856?a4:(a1-0.13793103448275862)/7.787
a5=Math.pow(a2,3)
a2=a5>0.008856?a5:(a2-0.13793103448275862)/7.787
a1=a1*95.047/100
a0=a0*100/100
a2=a2*108.883/100
a6=a1*3.240454836+a0*-1.53713885+a2*-0.498531547
a7=a1*-0.96926639+a0*1.87601093+a2*0.041556082
a8=a1*0.05564342+a0*-0.20402585+a2*1.05722516
a6=a6>0.0031308?1.055*Math.pow(a6,0.4166666666666667)-0.055:12.92*a6
a7=a7>0.0031308?1.055*Math.pow(a7,0.4166666666666667)-0.055:12.92*a7
a8=a8>0.0031308?1.055*Math.pow(a8,0.4166666666666667)-0.055:12.92*a8
a9=[B.b.K(B.b.p(a6*255,0,255)),B.b.K(B.b.p(a7*255,0,255)),B.b.K(B.b.p(a8*255,0,255))]
e.su(a9[0])
e.sB(a9[1])
e.sA(a9[2])
e.sv(a)
break
case B.ch:b0=A.aH(n.c,i,p)
a=f?A.aH(k.c,i,p):255
e.su(b0)
e.sB(b0)
e.sA(b0)
e.sv(a)
break
case B.cj:b1=A.aH(n.c,i,p)
b2=A.aH(m.c,i,p)
a0=A.aH(l.c,i,p)
b3=A.aH(b5.h(0,g?-1:3).c,i,p)
a=h?A.aH(k.c,i,p):255
A.p6(255-b1,255-b2,255-a0,255-b3,j)
e.su(j[0])
e.sB(j[1])
e.sA(j[2])
e.sv(a)
break
default:throw A.f(A.m("Unhandled color mode: "+A.C(b6)))}}return o},
bi:function bi(a,b){this.a=a
this.b=b},
hM:function hM(a,b,c,d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.w=a
_.x=$
_.y=null
_.z=b
_.as=$
_.at=c
_.ch=_.ay=_.ax=null
_.CW=d},
hN:function hN(){},
hQ:function hQ(a,b,c){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=a
_.ch=b
_.cx=null
_.cy=c},
rl(a,b){var t
switch(a){case"lsct":t=b.c-b.d
b.l()
if(t>=12){if(b.am(4)!=="8BIM")A.a1(A.m("Invalid key in layer additional data"))
b.am(4)}if(t>=16)b.l()
return new A.hR()
default:return new A.f0(b)}},
dH:function dH(){},
k5:function k5(a){this.a=null
this.b=a},
k7:function k7(a,b,c){this.a=a
this.b=b
this.c=c},
k8:function k8(a,b){this.a=a
this.b=b},
k6:function k6(a,b){this.a=a
this.b=b},
hU:function hU(){},
dJ:function dJ(a,b,c){this.a=a
this.b=b
this.c=c},
az:function az(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dI:function dI(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
cT:function cT(a){var _=this
_.b=0
_.c=a
_.Q=_.r=_.f=0},
f1:function f1(){this.y=this.b=this.a=0},
bH(a,b){var t,s=a>>>8
if(!(s<256))return A.a(B.Z,s)
s=B.Z[s]
t=b>>>8
if(!(t<256))return A.a(B.Z,t)
return(s<<17|B.Z[t]<<16|B.Z[a&255]<<1|B.Z[b&255])>>>0},
b4:function b4(a){var _=this
_.a=a
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
kc:function kc(a){this.b=this.a=null
this.c=a},
kf:function kf(a,b){this.a=a
this.b=b},
kd:function kd(a,b){this.a=a
this.b=b},
ke:function ke(a,b,c){this.a=a
this.b=b
this.c=c},
f9:function f9(a){var _=this
_.b=_.a=0
_.c=a
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
aA:function aA(a,b){this.a=a
this.b=b},
kj:function kj(a){this.a=null
this.b=$
this.c=a},
kl:function kl(a,b,c){this.a=a
this.b=b
this.c=c},
km:function km(a,b){this.a=a
this.b=b},
kk:function kk(a,b){this.a=a
this.b=b},
kn:function kn(a){this.a=a
this.c=this.b=0},
i_:function i_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e},
mD(a,b,c){var t=new A.ks(b,a),s=u.I
t.e=A.O(b,null,!1,s)
t.f=A.O(b,null,!1,s)
return t},
ks:function ks(a,b){var _=this
_.a=a
_.c=b
_.d=0
_.f=_.e=null
_.r=$
_.x=_.w=null
_.y=0
_.z=2
_.as=0
_.at=null},
i0:function i0(a,b,c,d){var _=this
_.a=a
_.c=_.b=0
_.d=b
_.w=_.r=_.f=_.e=1
_.x=c
_.y=d
_.z=!1
_.Q=1
_.at=_.as=$
_.ch=_.ay=0
_.cx=_.CW=null
_.db=_.cy=$
_.dy=1
_.fx=_.fr=0
_.id=null
_.k3=_.k2=_.k1=$},
cV:function cV(a,b){this.a=a
this.b=b},
ae:function ae(a,b){this.a=a
this.b=b},
b6:function b6(a,b){this.a=a
this.b=b},
i1:function i1(a){var _=this
_.b=_.a=0
_.d=null
_.f=a},
o1(){return new A.jM(new Uint8Array(4096))},
jM:function jM(a){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=a
_.z=_.y=$
_.Q=null
_.as=$},
ko:function ko(a){this.a=null
this.c=$
this.d=a},
kp:function kp(a,b){this.a=a
this.b=b},
kq:function kq(a,b,c){this.a=a
this.b=b
this.c=c},
kr:function kr(){},
ky(a,b){var t=new Int32Array(4),s=new Int32Array(4),r=new Int8Array(4),q=new Int8Array(4),p=A.O(8,null,!1,u.nX),o=A.O(4,null,!1,u.nk)
return new A.kx(a,b,new A.kG(),new A.kS(),new A.kA(t,s),new A.kU(r,q),p,o,new Uint8Array(4))},
aB(a,b,c,d,e){var t,s,r,q,p
for(t=c.length,s=a.$flags|0,r=0;r<e;++r){q=b+r
p=d+r
if(!(p>=0&&p<t))return A.a(c,p)
p=c[p]
s&2&&A.b(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=p}},
ot(a,b,c){if(c===0)if(a===0)return b===0?6:5
else return b===0?4:0
return c},
kx:function kx(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=$
_.d=null
_.e=$
_.f=c
_.r=d
_.w=e
_.x=f
_.as=_.Q=_.z=_.y=0
_.ax=_.at=null
_.ch=_.ay=$
_.cx=_.CW=null
_.cy=$
_.db=g
_.dy=h
_.fr=null
_.fy=_.fx=$
_.go=null
_.id=i
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=$
_.R8=_.p4=null
_.x2=_.x1=_.to=_.ry=_.rx=_.RG=$
_.xr=null
_.y2=_.y1=0
_.bN=$
_.aM=null
_.bO=$
_.bZ=_.cj=null
_.aS=$},
or(a){var t=new A.fd(a)
t.b=254
t.c=0
t.d=-8
return t},
fd:function fd(a){var _=this
_.a=a
_.d=_.c=_.b=$
_.e=!1},
I(a,b,c){return B.a.aZ(B.a.k(a+2*b+c+2,2),32)},
rE(a){var t,s=A.j([A.I(J.d(a.a,a.d+-33),J.d(a.a,a.d+-32),J.d(a.a,a.d+-31)),A.I(J.d(a.a,a.d+-32),J.d(a.a,a.d+-31),J.d(a.a,a.d+-30)),A.I(J.d(a.a,a.d+-31),J.d(a.a,a.d+-30),J.d(a.a,a.d+-29)),A.I(J.d(a.a,a.d+-30),J.d(a.a,a.d+-29),J.d(a.a,a.d+-28))],u.t)
for(t=0;t<4;++t)a.dC(t*32,4,s)},
rw(a){var t=J.d(a.a,a.d+-33),s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+95),o=A.w(a,null,0),n=o.dH(),m=A.I(t,s,r)
n.$flags&2&&A.b(n)
if(0>=n.length)return A.a(n,0)
n[0]=16843009*m
o.d+=32
m=o.dH()
n=A.I(s,r,q)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*n
o.d+=32
n=o.dH()
m=A.I(r,q,p)
n.$flags&2&&A.b(n)
if(0>=n.length)return A.a(n,0)
n[0]=16843009*m
o.d+=32
m=o.dH()
n=A.I(q,p,p)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*n},
ru(a){var t,s,r,q
for(t=4,s=0;s<4;++s)t+=J.d(a.a,a.d+(s-32))+J.d(a.a,a.d+(-1+s*32))
t=B.a.k(t,3)
for(s=0;s<4;++s){r=a.a
q=a.d+s*32
J.e1(r,q,q+4,t)}},
mE(a,b){var t,s,r,q,p,o,n=255-J.d(a.a,a.d+-33)
for(t=0,s=0;s<b;++s){r=n+J.d(a.a,a.d+(t-1))
for(q=0;q<b;++q){p=$.m4()
o=r+J.d(a.a,a.d+(-32+q))
if(!(o>=0&&o<766))return A.a(p,o)
o=p[o]
J.Z(a.a,a.d+(t+q),o)}t+=32}},
rC(a){A.mE(a,4)},
rD(a){A.mE(a,8)},
rB(a){A.mE(a,16)},
rA(a){var t,s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+95),o=J.d(a.a,a.d+-33),n=J.d(a.a,a.d+-32),m=J.d(a.a,a.d+-31),l=J.d(a.a,a.d+-30),k=J.d(a.a,a.d+-29)
a.i(0,96,A.I(r,q,p))
t=A.I(s,r,q)
a.i(0,97,t)
a.i(0,64,t)
t=A.I(o,s,r)
a.i(0,98,t)
a.i(0,65,t)
a.i(0,32,t)
t=A.I(n,o,s)
a.i(0,99,t)
a.i(0,66,t)
a.i(0,33,t)
a.i(0,0,t)
t=A.I(m,n,o)
a.i(0,67,t)
a.i(0,34,t)
a.i(0,1,t)
t=A.I(l,m,n)
a.i(0,35,t)
a.i(0,2,t)
a.i(0,3,A.I(k,l,m))},
rz(a){var t,s=J.d(a.a,a.d+-32),r=J.d(a.a,a.d+-31),q=J.d(a.a,a.d+-30),p=J.d(a.a,a.d+-29),o=J.d(a.a,a.d+-28),n=J.d(a.a,a.d+-27),m=J.d(a.a,a.d+-26),l=J.d(a.a,a.d+-25)
a.i(0,0,A.I(s,r,q))
t=A.I(r,q,p)
a.i(0,32,t)
a.i(0,1,t)
t=A.I(q,p,o)
a.i(0,64,t)
a.i(0,33,t)
a.i(0,2,t)
t=A.I(p,o,n)
a.i(0,96,t)
a.i(0,65,t)
a.i(0,34,t)
a.i(0,3,t)
t=A.I(o,n,m)
a.i(0,97,t)
a.i(0,66,t)
a.i(0,35,t)
t=A.I(n,m,l)
a.i(0,98,t)
a.i(0,67,t)
a.i(0,99,A.I(m,l,l))},
rG(a){var t=J.d(a.a,a.d+-1),s=J.d(a.a,a.d+31),r=J.d(a.a,a.d+63),q=J.d(a.a,a.d+-33),p=J.d(a.a,a.d+-32),o=J.d(a.a,a.d+-31),n=J.d(a.a,a.d+-30),m=J.d(a.a,a.d+-29),l=B.a.aZ(B.a.k(q+p+1,1),32)
a.i(0,65,l)
a.i(0,0,l)
l=B.a.aZ(B.a.k(p+o+1,1),32)
a.i(0,66,l)
a.i(0,1,l)
l=B.a.aZ(B.a.k(o+n+1,1),32)
a.i(0,67,l)
a.i(0,2,l)
a.i(0,3,B.a.aZ(B.a.k(n+m+1,1),32))
a.i(0,96,A.I(r,s,t))
a.i(0,64,A.I(s,t,q))
l=A.I(t,q,p)
a.i(0,97,l)
a.i(0,32,l)
l=A.I(q,p,o)
a.i(0,98,l)
a.i(0,33,l)
l=A.I(p,o,n)
a.i(0,99,l)
a.i(0,34,l)
a.i(0,35,A.I(o,n,m))},
rF(a){var t,s=J.d(a.a,a.d+-32),r=J.d(a.a,a.d+-31),q=J.d(a.a,a.d+-30),p=J.d(a.a,a.d+-29),o=J.d(a.a,a.d+-28),n=J.d(a.a,a.d+-27),m=J.d(a.a,a.d+-26),l=J.d(a.a,a.d+-25)
a.i(0,0,B.a.aZ(B.a.k(s+r+1,1),32))
t=B.a.aZ(B.a.k(r+q+1,1),32)
a.i(0,64,t)
a.i(0,1,t)
t=B.a.aZ(B.a.k(q+p+1,1),32)
a.i(0,65,t)
a.i(0,2,t)
t=B.a.aZ(B.a.k(p+o+1,1),32)
a.i(0,66,t)
a.i(0,3,t)
a.i(0,32,A.I(s,r,q))
t=A.I(r,q,p)
a.i(0,96,t)
a.i(0,33,t)
t=A.I(q,p,o)
a.i(0,97,t)
a.i(0,34,t)
t=A.I(p,o,n)
a.i(0,98,t)
a.i(0,35,t)
a.i(0,67,A.I(o,n,m))
a.i(0,99,A.I(n,m,l))},
rx(a){var t,s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+95)
a.i(0,0,B.a.aZ(B.a.k(s+r+1,1),32))
t=B.a.aZ(B.a.k(r+q+1,1),32)
a.i(0,32,t)
a.i(0,2,t)
t=B.a.aZ(B.a.k(q+p+1,1),32)
a.i(0,64,t)
a.i(0,34,t)
a.i(0,1,A.I(s,r,q))
t=A.I(r,q,p)
a.i(0,33,t)
a.i(0,3,t)
t=A.I(q,p,p)
a.i(0,65,t)
a.i(0,35,t)
a.i(0,99,p)
a.i(0,98,p)
a.i(0,97,p)
a.i(0,96,p)
a.i(0,66,p)
a.i(0,67,p)},
rv(a){var t=J.d(a.a,a.d+-1),s=J.d(a.a,a.d+31),r=J.d(a.a,a.d+63),q=J.d(a.a,a.d+95),p=J.d(a.a,a.d+-33),o=J.d(a.a,a.d+-32),n=J.d(a.a,a.d+-31),m=J.d(a.a,a.d+-30),l=B.a.aZ(B.a.k(t+p+1,1),32)
a.i(0,34,l)
a.i(0,0,l)
l=B.a.aZ(B.a.k(s+t+1,1),32)
a.i(0,66,l)
a.i(0,32,l)
l=B.a.aZ(B.a.k(r+s+1,1),32)
a.i(0,98,l)
a.i(0,64,l)
a.i(0,96,B.a.aZ(B.a.k(q+r+1,1),32))
a.i(0,3,A.I(o,n,m))
a.i(0,2,A.I(p,o,n))
l=A.I(t,p,o)
a.i(0,35,l)
a.i(0,1,l)
l=A.I(s,t,p)
a.i(0,67,l)
a.i(0,33,l)
l=A.I(r,s,t)
a.i(0,99,l)
a.i(0,65,l)
a.i(0,97,A.I(q,r,s))},
rR(a){var t
for(t=0;t<16;++t)a.cB(t*32,16,a,-32)},
rP(a){var t,s,r,q,p
for(t=0,s=16;s>0;--s){r=J.d(a.a,a.d+(t-1))
q=a.a
p=a.d+t
J.e1(q,p,p+16,r)
t+=32}},
kE(a,b){var t,s,r
for(t=0;t<16;++t){s=b.a
r=b.d+t*32
J.e1(s,r,r+16,a)}},
rH(a){var t,s
for(t=16,s=0;s<16;++s)t+=J.d(a.a,a.d+(-1+s*32))+J.d(a.a,a.d+(s-32))
A.kE(B.a.k(t,5),a)},
rJ(a){var t,s
for(t=8,s=0;s<16;++s)t+=J.d(a.a,a.d+(-1+s*32))
A.kE(B.a.k(t,4),a)},
rI(a){var t,s
for(t=8,s=0;s<16;++s)t+=J.d(a.a,a.d+(s-32))
A.kE(B.a.k(t,4),a)},
rK(a){A.kE(128,a)},
rS(a){var t
for(t=0;t<8;++t)a.cB(t*32,8,a,-32)},
rQ(a){var t,s,r,q,p
for(t=0,s=0;s<8;++s){r=J.d(a.a,a.d+(t-1))
q=a.a
p=a.d+t
J.e1(q,p,p+8,r)
t+=32}},
kF(a,b){var t,s,r
for(t=0;t<8;++t){s=b.a
r=b.d+t*32
J.e1(s,r,r+8,a)}},
rL(a){var t,s
for(t=8,s=0;s<8;++s)t+=J.d(a.a,a.d+(s-32))+J.d(a.a,a.d+(-1+s*32))
A.kF(B.a.k(t,4),a)},
rM(a){var t,s
for(t=4,s=0;s<8;++s)t+=J.d(a.a,a.d+(s-32))
A.kF(B.a.k(t,3),a)},
rN(a){var t,s
for(t=4,s=0;s<8;++s)t+=J.d(a.a,a.d+(-1+s*32))
A.kF(B.a.k(t,3),a)},
rO(a){A.kF(128,a)},
kB(a,b){return B.a.k(a*b+1073741824,16)-16384},
kC(a,b,c,d,e){var t=b+c+d*32
a.i(0,t,A.rt(J.d(a.a,a.d+t)+(B.a.k(e+65536,3)-8192)))},
kD(a,b,c,d,e){A.kC(a,0,0,b,c+d)
A.kC(a,0,1,b,c+e)
A.kC(a,0,2,b,c-e)
A.kC(a,0,3,b,c-d)},
ry(){var t,s,r,q
if(!$.os){for(t=-255;t<=255;++t){s=$.n3()
r=255+t
q=t<0?-t:t
s.$flags&2&&A.b(s)
s[r]=q
q=$.n4()
s=B.a.k(s[r],1)
q.$flags&2&&A.b(q)
q[r]=s}for(t=-1020;t<=1020;++t){s=$.n5()
if(t<-128)r=-128
else r=t>127?127:t
s.$flags&2&&A.b(s)
s[1020+t]=r}for(t=-112;t<=112;++t){s=$.n6()
if(t<-16)r=-16
else r=t>15?15:t
s.$flags&2&&A.b(s)
s[112+t]=r}for(t=-255;t<=510;++t){s=$.m4()
if(t<0)r=0
else r=t>255?255:t
s.$flags&2&&A.b(s)
s[255+t]=r}$.os=!0}},
rt(a){var t
if((a&-256)>>>0===0)t=a
else t=a<0?0:255
return t},
kz:function kz(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rs(){var t,s=J.ap(3,u.D)
for(t=0;t<3;++t)s[t]=new Uint8Array(11)
return new A.fc(s)},
ta(){var t,s,r,q,p=new Uint8Array(3),o=J.ap(4,u.ac)
for(t=u.e5,s=0;s<4;++s){r=J.ap(8,t)
for(q=0;q<8;++q)r[q]=A.rs()
o[s]=r}B.d.a7(p,0,3,255)
return new A.kT(p,o)},
kG:function kG(){this.d=$},
kS:function kS(){},
kU:function kU(a,b){var _=this
_.b=_.a=!1
_.c=!0
_.d=a
_.e=b},
fc:function fc(a){this.a=a},
kT:function kT(a,b){this.a=a
this.b=b},
kA:function kA(a,b){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=a
_.f=b},
bN:function bN(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
fi:function fi(){this.b=this.a=0},
ia:function ia(a,b,c){this.a=a
this.b=b
this.c=c},
fj:function fj(a,b){var _=this
_.a=a
_.b=$
_.c=b
_.e=_.d=null
_.f=$},
fk:function fk(a,b,c){this.a=a
this.b=b
this.c=c},
kH(a,b){var t,s=A.j([],u.F),r=A.j([],u.O),q=new Uint32Array(2),p=new A.i6(a,q)
q=p.e=J.H(B.m.gt(q),0,null)
t=a.F()
q.$flags&2&&A.b(q)
if(0>=q.length)return A.a(q,0)
q[0]=t
t=a.F()
q.$flags&2&&A.b(q)
if(1>=q.length)return A.a(q,1)
q[1]=t
t=a.F()
q.$flags&2&&A.b(q)
if(2>=q.length)return A.a(q,2)
q[2]=t
t=a.F()
q.$flags&2&&A.b(q)
if(3>=q.length)return A.a(q,3)
q[3]=t
t=a.F()
q.$flags&2&&A.b(q)
if(4>=q.length)return A.a(q,4)
q[4]=t
t=a.F()
q.$flags&2&&A.b(q)
if(5>=q.length)return A.a(q,5)
q[5]=t
t=a.F()
q.$flags&2&&A.b(q)
if(6>=q.length)return A.a(q,6)
q[6]=t
t=a.F()
q.$flags&2&&A.b(q)
if(7>=q.length)return A.a(q,7)
q[7]=t
p.b=!1
return new A.fe(p,b,s,r)},
cd(a,b){return B.a.k(a+B.a.O(1,b)-1,b)},
fe:function fe(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=c
_.ay=null
_.ch=d
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
hl:function hl(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=c
_.ay=null
_.ch=d
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
uJ(d3,d4,d5,d6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=J.ap(12,u.mC)
for(t=0;t<12;++t)d2[t]=new Uint32Array(256)
s=d2[0]
r=d2[1]
q=d2[2]
p=d2[3]
o=d2[4]
n=d2[5]
m=d2[6]
l=d2[7]
k=d2[8]
j=d2[9]
i=d2[10]
h=d2[11]
g=d3.length
if(0>=g)return A.a(d3,0)
f=d3[0]
for(e=s.$flags|0,d=r.$flags|0,c=q.$flags|0,b=p.$flags|0,a=o.$flags|0,a0=n.$flags|0,a1=m.$flags|0,a2=l.$flags|0,a3=k.$flags|0,a4=j.$flags|0,a5=i.$flags|0,a6=h.$flags|0,a7=0;a7<d5;++a7){a8=a7*d4
for(a9=a7>0,b0=a8-d4,b1=0;b1<d4;++b1,f=b3){b2=a8+b1
if(!(b2>=0&&b2<g))return A.a(d3,b2)
b3=d3[b2]
b4=(16711935+((b3&4278255360)>>>0)-((f&4278255360)>>>0)&4278255360|4278255360+(b3&16711935)-(f&16711935)&16711935)>>>0
if(b4!==0)if(a9){b2=b0+b1
if(!(b2>=0&&b2<g))return A.a(d3,b2)
b2=b3===d3[b2]}else b2=!1
else b2=!0
if(b2)continue
b2=b3>>>24&255
b5=s[b2]
e&2&&A.b(s)
if(!(b2<256))return A.a(s,b2)
s[b2]=b5+1
b5=b3>>>16
b2=b5&255
b6=r[b2]
d&2&&A.b(r)
if(!(b2<256))return A.a(r,b2)
r[b2]=b6+1
b6=b3>>>8&255
b2=q[b6]
c&2&&A.b(q)
if(!(b6<256))return A.a(q,b6)
q[b6]=b2+1
b2=b3&255
b7=p[b2]
b&2&&A.b(p)
if(!(b2<256))return A.a(p,b2)
p[b2]=b7+1
b7=b4>>>24&255
b2=o[b7]
a&2&&A.b(o)
if(!(b7<256))return A.a(o,b7)
o[b7]=b2+1
b2=b4>>>16
b7=b2&255
b8=n[b7]
a0&2&&A.b(n)
if(!(b7<256))return A.a(n,b7)
n[b7]=b8+1
b8=b4>>>8&255
b7=m[b8]
a1&2&&A.b(m)
if(!(b8<256))return A.a(m,b8)
m[b8]=b7+1
b7=b4&255
b9=l[b7]
a2&2&&A.b(l)
if(!(b7<256))return A.a(l,b7)
l[b7]=b9+1
b5=b5-b6&255
b9=k[b5]
a3&2&&A.b(k)
if(!(b5<256))return A.a(k,b5)
k[b5]=b9+1
b6=b3-b6&255
b9=j[b6]
a4&2&&A.b(j)
if(!(b6<256))return A.a(j,b6)
j[b6]=b9+1
b2=b2-b8&255
b9=i[b2]
a5&2&&A.b(i)
if(!(b2<256))return A.a(i,b2)
i[b2]=b9+1
b8=b4-b8&255
b9=h[b8]
a6&2&&A.b(h)
if(!(b8<256))return A.a(h,b8)
h[b8]=b9+1}}g=i[0]
a5&2&&A.b(i)
if(0>=256)return A.a(i,0)
i[0]=g+1
g=h[0]
a6&2&&A.b(h)
if(0>=256)return A.a(h,0)
h[0]=g+1
g=n[0]
a0&2&&A.b(n)
if(0>=256)return A.a(n,0)
n[0]=g+1
g=m[0]
a1&2&&A.b(m)
if(0>=256)return A.a(m,0)
m[0]=g+1
g=l[0]
a2&2&&A.b(l)
if(0>=256)return A.a(l,0)
l[0]=g+1
g=o[0]
a&2&&A.b(o)
if(0>=256)return A.a(o,0)
o[0]=g+1
c0=new Float64Array(12)
for(c1=0;c1<12;++c1){g=A.tS(d2[c1])
if(!(c1<12))return A.a(c0,c1)
c0[c1]=g}g=c0[0]
e=c0[1]
d=c0[2]
c2=g+e+d+c0[3]
e=c0[4]
c=c0[5]
b=c0[6]
a=c0[7]
c3=g+c0[8]+d+c0[9]
d=c0[10]
g=c0[11]
c4=A.oZ(d4,d6)*A.oZ(d5,d6)
c5=e+c+b+a+c4*(Math.log(14)/0.6931471805599453)
a=Math.log(24)
c6=c5<c2
c7=c6?c5:c2
c8=c3<c7
if(c8){c7=c3
c6=!1}if(e+d+b+g+c4*(a/0.6931471805599453)<c7){c6=!0
c8=!0}if(c6&&c8){c9=h
d0=i}else if(c6){c9=l
d0=n}else if(c8){c9=j
d0=k}else{c9=p
d0=r}c1=1
for(;;){if(!(c1<256)){d1=!0
break}if(d0[c1]!==0||c9[c1]!==0){d1=!1
break}++c1}return new A.kI(c8,c6,c6&&!d1)},
oZ(a,b){return B.a.k(a+B.a.O(1,b)-1,b)},
tS(a){var t,s,r,q,p,o,n,m,l
for(t=0,s=0,r=0,q=0,p=0;p<256;++p){o=a[p]
if(o!==0){t+=o;++s
q+=o*(Math.log(o)/0.6931471805599453)
if(o>r)r=o}}if(t===0)return 0
q=t*(Math.log(t)/0.6931471805599453)-q
n=s<5
if(n){if(s<=1)return 0
if(s===2)return(99*t+q)/100}if(n)m=s===3?0.95:0.7
else m=0.627
l=m*(2*t-r)+(1-m)*q
return q<l?l:q},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
uP(b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
if(b4.length<b8||b5.length<b8||b6.length<b8||b7.length<b8)throw A.f(A.bq("computeMatches needs "+b8+" of every plane"))
t=new Uint32Array(b8)
s=new Int32Array(b8)
r=new A.lf(b8,t,s)
r.ic(b4,b5,b6,b7,b8)
r.lL()
q=new Uint32Array(b8)
p=u.fT
p=A.o_(new A.aT(A.j([1,2,b9-1,b9,b9+1],u.t),u.gw.a(new A.lI(b8)),p),p.m("e.E"))
p=A.r(p,A.k(p).c)
B.c.ev(p)
o=new Int32Array(A.p(p))
n=o.length
if(n>5)throw A.f(A.kh("the near-neighbor walk has five slots, not "+n))
m=new Int32Array(5)
B.q.a7(m,0,5,b8)
for(l=0;l<n;++l){p=o[l]
if(!(l<5))return A.a(m,l)
m[l]=p}k=m[0]
j=m[1]
i=m[2]
h=m[3]
g=m[4]
f=b8-1
for(e=b8,d=0,c=0,b=0,a=0,a0=0;f>0;){for(;e>f;e=a1){a1=e-1
if(!(a1<b8))return A.a(t,a1)
a2=t[a1]
if(a1>=k){p=a1-k
if(!(p>=0&&p<b8))return A.a(t,p)
p=a2===t[p]}else p=!1
if(p){if(d<4095)++d}else d=0
if(a1>=j){p=a1-j
if(!(p>=0&&p<b8))return A.a(t,p)
p=a2===t[p]}else p=!1
if(p){if(c<4095)++c}else c=0
if(a1>=i){p=a1-i
if(!(p>=0&&p<b8))return A.a(t,p)
p=a2===t[p]}else p=!1
if(p){if(b<4095)++b}else b=0
if(a1>=h){p=a1-h
if(!(p>=0&&p<b8))return A.a(t,p)
p=a2===t[p]}else p=!1
if(p){if(a<4095)++a}else a=0
if(a1>=g){p=a1-g
if(!(p>=0&&p<b8))return A.a(t,p)
p=a2===t[p]}else p=!1
if(p){if(a0<4095)++a0}else a0=0}a3=b8-f
if(a3>4095)a3=4095
if(d>0){a4=k
a5=d}else{a5=0
a4=0}if(c>a5){a4=j
a5=c}if(b>a5){a4=i
a5=b}if(a>a5){a4=h
a5=a}if(a0>a5){a4=g
a5=a0}if(a5<a3){a6=a3<256?a3:256
if(!(f<b8))return A.a(s,f)
l=s[f]
a7=0
for(;;){if(!(l>=0&&a7<86))break;++a7
a8=f-l
if(a8>1048456)break
p=l+a5
if(!(p>=0&&p<b8))return A.a(t,p)
p=t[p]
a9=f+a5
if(!(a9>=0&&a9<b8))return A.a(t,a9)
if(p===t[a9]){b0=0
for(;;){if(b0<a3){p=f+b0
if(!(p<b8))return A.a(t,p)
p=t[p]
a9=l+b0
if(!(a9>=0&&a9<b8))return A.a(t,a9)
a9=p===t[a9]
p=a9}else p=!1
if(!p)break;++b0}if(b0>a5){if(b0>=a6){a4=a8
a5=b0
break}a4=a8
a5=b0}}if(!(l>=0&&l<b8))return A.a(s,l)
l=s[l]}}p=a4<<12
if(!(f<b8))return A.a(q,f)
q[f]=(p|a5)>>>0
a9=a4>0
b1=f
for(;;){if(!(a9&&a5<4095))break
b2=b1-1
b3=!0
if(b2>0)if(b2>=a4){b3=b2-a4
if(!(b3>=0&&b3<b8))return A.a(t,b3)
b3=t[b3]
if(!(b2>=0&&b2<b8))return A.a(t,b2)
b3=b3!==t[b2]}if(b3)break;++a5
if(!(b2>=0))return A.a(q,b2)
q[b2]=(p|a5)>>>0
b1=b2}f=b1-1}return new A.kQ(q,o)},
vv(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.a,a=a1.b,a0=a1.c
for(t=a.length,s=0,r=0,q=0;q<b;){if(!(q>=0&&q<t))return A.a(a,q)
p=a[q];++s
if(p<=1){++r;++q}else q+=p}o=new Uint8Array(s)
n=new Int32Array(r)
m=s-r
l=new Int32Array(m)
k=new Int32Array(m)
j=new Int32Array(s)
for(i=a0.length,h=0,g=0,f=0,q=0;q<b;){if(!(q>=0&&q<t))return A.a(a,q)
p=a[q]
if(!(h<s))return A.a(j,h)
j[h]=q
if(p<=1){if(!(h<s))return A.a(o,h)
o[h]=1
e=g+1
if(!(g<r))return A.a(n,g)
n[g]=q;++q
g=e}else{if(!(f<m))return A.a(l,f)
l[f]=p
d=f+1
if(!(q<i))return A.a(a0,q)
c=a0[q]
if(!(f<m))return A.a(k,f)
k[f]=c
q+=p
f=d}++h}return new A.kJ(o,n,l,k,j)},
rT(a,b,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j=new Float64Array(280),i=new Float64Array(256),h=new Float64Array(256),g=new Float64Array(256),f=new Float64Array(40),e=a.a,d=a.b,c=a.c
for(t=c.length,s=d.length,r=a0.length,q=b.length,p=a1.length,o=a2.length,n=0;n<e;){if(!(n>=0&&n<s))return A.a(d,n)
m=d[n]
if(m<=1){if(!(n<r))return A.a(a0,n)
l=a0[n]
B.l.i(j,l,B.l.h(j,l)+1)
if(!(n<q))return A.a(b,n)
l=b[n]
B.l.i(i,l,B.l.h(i,l)+1)
if(!(n<p))return A.a(a1,n)
l=a1[n]
B.l.i(h,l,B.l.h(h,l)+1)
if(!(n<o))return A.a(a2,n)
l=a2[n]
B.l.i(g,l,B.l.h(g,l)+1);++n}else{l=A.ix(m)
if(!(l>=0&&l<280))return A.a(j,l)
k=j[l]
if(!(l<280))return A.a(j,l)
j[l]=k+1
if(!(n<t))return A.a(c,n)
k=A.fG(A.fF(a3,c[n]))
if(!(k>=0&&k<40))return A.a(f,k)
l=f[k]
if(!(k<40))return A.a(f,k)
f[k]=l+1
n+=m}}return new A.kM(A.i8(j),A.i8(i),A.i8(h),A.i8(g),A.i8(f))},
i8(a){var t,s,r,q,p,o,n,m
for(t=a.length,s=0,r=0;r<t;++r)s+=a[r]
if(s===0){q=new Float64Array(t)
B.l.a7(q,0,t,8)
return q}p=new Float64Array(t)
for(q=s+1,o=0;o<t;++o){n=a[o]
m=Math.log((n>0?n:1)/q)
if(!(o<t))return A.a(p,o)
p[o]=-(m/0.6931471805599453)}return p},
kJ:function kJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kO:function kO(a,b,c){this.a=a
this.b=b
this.c=c},
kQ:function kQ(a,b){this.a=a
this.b=b},
lI:function lI(a){this.a=a},
lf:function lf(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$},
kM:function kM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
kN:function kN(a){this.a=a},
i6:function i6(a,b){var _=this
_.a=0
_.b=!0
_.c=a
_.d=b
_.e=$},
i7:function i7(a){var _=this
_.a=a
_.d=_.c=_.b=0},
kL:function kL(a,b){this.a=a
this.b=b},
vx(a,b,c,d,e,f,g,h,i,j){var t,s,r,q,p,o,n,m
for(t=j.length,s=0,r=1/0,q=null,p=0;p<3;++p){o=B.di[p]
n=new Int32Array(t)
if(o>0)A.uI(a,b,c,d,e,f,g,o,n)
else B.q.a7(n,0,t,-1)
m=A.u0(a,b,c,d,e,f,g,h,i,o,n)
if(m<r){q=n
r=m
s=o}}q.toString
B.q.dJ(j,0,q)
return s},
uI(a,b,a0,a1,a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.a.U(1,a5),f=new Uint32Array(g),e=new Uint8Array(g),d=new A.lB(a1,a,b,a0),c=new A.lC(32-a5)
for(t=a2.length,s=a4.length,r=a3.length,q=0,p=0,o=0,n=0;n<t;++n)if(a2[n]!==0){if(!(q<r))return A.a(a3,q)
m=d.$1(a3[q])
l=c.$1(m)
if(l>>>0!==l||l>=g)return A.a(e,l)
if(e[l]!==0){if(l>>>0!==l||l>=g)return A.a(f,l)
k=f[l]===m}else k=!1
k=k?l:-1
a6.$flags&2&&A.b(a6)
if(!(q<a6.length))return A.a(a6,q)
a6[q]=k
if(l>>>0!==l||l>=g)return A.a(f,l)
f[l]=m
if(l>>>0!==l||l>=g)return A.a(e,l)
e[l]=1;++q;++o}else{j=p+1
if(!(p<s))return A.a(a4,p)
i=a4[p]
for(h=0;h<i;++h){m=d.$1(o+h)
l=c.$1(m)
if(l>>>0!==l||l>=g)return A.a(f,l)
f[l]=m
if(l>>>0!==l||l>=g)return A.a(e,l)
e[l]=1}o+=i
p=j}},
u0(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=280+(b2>0?B.a.U(1,b2):0),c=u.p,b=A.O(d,0,!1,c),a=A.O(256,0,!1,c),a0=A.O(256,0,!1,c),a1=A.O(256,0,!1,c),a2=A.O(40,0,!1,c)
for(c=a7.length,t=a9.length,s=b0.length,r=a4.length,q=a3.length,p=a5.length,o=a6.length,n=b3.length,m=a8.length,l=0,k=0,j=0;j<c;++j)if(a7[j]!==0){if(!(l<n))return A.a(b3,l)
i=b3[l]
h=l+1
if(!(l<m))return A.a(a8,l)
g=a8[l]
if(i>=0){f=280+i
if(!(f<d))return A.a(b,f)
B.c.i(b,f,b[f]+1)}else{if(!(g>=0&&g<r))return A.a(a4,g)
f=a4[g]
B.c.i(b,f,B.c.h(b,f)+1)
if(!(g<q))return A.a(a3,g)
f=a3[g]
B.c.i(a,f,B.c.h(a,f)+1)
if(!(g<p))return A.a(a5,g)
f=a5[g]
B.c.i(a0,f,B.c.h(a0,f)+1)
if(!(g<o))return A.a(a6,g)
f=a6[g]
B.c.i(a1,f,B.c.h(a1,f)+1)}l=h}else{if(!(k<t))return A.a(a9,k)
f=A.ix(a9[k])
if(!(f>=0&&f<d))return A.a(b,f)
B.c.i(b,f,b[f]+1)
if(!(k<s))return A.a(b0,k)
f=A.fG(A.fF(b1,b0[k]))
if(!(f>=0&&f<40))return A.a(a2,f)
B.c.i(a2,f,a2[f]+1);++k}e=A.ir(b)+A.ir(a)+A.ir(a0)+A.ir(a1)+A.ir(a2)
for(d=[b,a,a0,a1,a2],j=0;j<5;++j)for(c=B.c.gG(d[j]);c.E();)if(c.gI()>0)e+=4
return e},
ir(a){var t,s,r,q,p
for(t=a.length,s=0,r=0;r<t;++r)s+=a[r]
if(s===0)return 0
for(q=0,r=0;r<t;++r){p=a[r]
if(p>0)q-=p*(Math.log(p/s)/0.6931471805599453)}return q},
lB:function lB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lC:function lC(a){this.a=a},
mN(a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
for(t=a1.length,s=a0.length,r=0,q=0,p=0;p<a2;++p){if(!(p<s))return A.a(a0,p)
o=a0[p]
o=o<128?o:o-256
if(!(p<t))return A.a(a1,p)
n=a1[p]
r+=o*(n<128?n:n-256)
q+=o*o}if(q===0)return 0
m=B.a.p(B.b.K(32*r/q),-128,127)
a3.$flags&2&&A.b(a3)
if(0>=6)return A.a(a3,0)
a3[0]=0
a4.$flags&2&&A.b(a4)
if(0>=6)return A.a(a4,0)
a4[0]=0
for(l=m-2,k=m+2,j=1;l<=k;++l)if(l>=-128&&l<=127){i=l&255
i=i<128?i:i-256
if(!(j<6))return A.a(a4,j)
a4[j]=i
h=j+1
if(!(j<6))return A.a(a3,j)
a3[j]=l
j=h}B.q.a7(a5,0,j,0)
for(k=a5.$flags|0,p=0;p<a2;++p){if(!(p<s))return A.a(a0,p)
g=a0[p]
g=g<128?g:g-256
if(!(p<t))return A.a(a1,p)
l=a1[p]
for(f=0;f<j;++f){if(!(f<6))return A.a(a4,f)
e=l-B.a.k(a4[f]*g,5)&255
i=a5[f]
d=e<128?e:256-e
k&2&&A.b(a5)
if(!(f<6))return A.a(a5,f)
a5[f]=i+d}}c=a5[0]
for(b=0,f=1;f<j;++f){if(!(f<6))return A.a(a5,f)
a=a5[f]
if(a<c){b=a3[f]
c=a}}return b&255},
vy(c0,c1,c2,c3,c4,c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=B.a.O(1,c5),a7=B.a.k(c3+a6-1,c5),a8=B.a.k(c4+a6-1,c5),a9=A.j([],u.l3),b0=new Uint32Array(512),b1=new Uint32Array(512),b2=a6*a6,b3=new Uint8Array(b2),b4=new Uint8Array(b2),b5=new Uint8Array(b2),b6=new Uint8Array(b2),b7=new Int32Array(6),b8=new Int32Array(6),b9=new Int32Array(6)
for(t=c1.length,s=c0.length,r=c2.length,q=0;q<a8;++q)for(p=q*a6,o=p+a6,n=0;n<a7;++n){m=n*a6
l=m+a6
l=l<c3?l:c3
k=o<c4?o:c4
for(j=p,i=0;j<k;++j){h=j*c3
for(g=m;g<l;++g){f=h+g
if(!(f>=0&&f<t))return A.a(c1,f)
B.d.i(b3,i,c1[f])
if(!(f<s))return A.a(c0,f)
B.d.i(b4,i,c0[f])
if(!(f<r))return A.a(c2,f)
B.d.i(b5,i,c2[f]);++i}}e=A.mN(b3,b4,i,b7,b8,b9)
d=A.mN(b3,b5,i,b7,b8,b9)
for(c=d-256,b=d<128,a=0;a<i;++a){if(!(a<b2))return A.a(b5,a)
a0=b5[a]
a1=b3[a]
a2=b?d:c
a1=B.a.k(a2*(a1<128?a1:a1-256),5)
if(!(a<b2))return A.a(b6,a)
b6[a]=a0-a1&255}a3=A.mN(b4,b6,i,b7,b8,b9)
B.c.D(a9,new A.ff(e,d,a3))
for(c=a3-256,b=a3<128,a0=e-256,a1=e<128,a=0;a<i;++a){if(!(a<b2))return A.a(b4,a)
a2=b4[a]
if(!(a2<512))return A.a(b0,a2)
a4=b0[a2]
if(!(a2<512))return A.a(b0,a2)
b0[a2]=a4+1
a4=256+b5[a]
if(!(a4<512))return A.a(b0,a4)
a2=b0[a4]
if(!(a4<512))return A.a(b0,a4)
b0[a4]=a2+1
a2=b4[a]
a4=b3[a]
a5=a1?e:a0
a2=a2-B.a.k(a5*(a4<128?a4:a4-256),5)&255
a4=b1[a2]
if(!(a2<512))return A.a(b1,a2)
b1[a2]=a4+1
a4=b6[a]
a2=b4[a]
a5=b?a3:c
a2=256+(a4-B.a.k(a5*(a2<128?a2:a2-256),5)&255)
a4=b1[a2]
if(!(a2<512))return A.a(b1,a2)
b1[a2]=a4+1}}return A.lx(b0,256,0)+A.lx(b0,256,256)-A.lx(b1,256,0)-A.lx(b1,256,256)>a7*a8*24?a9:null},
lx(a,b,c){var t,s,r,q,p
for(t=0,s=0;s<b;++s){r=c+s
if(!(r<512))return A.a(a,r)
t+=a[r]}if(t===0)return 0
for(q=0,s=0;s<b;++s){r=c+s
if(!(r<512))return A.a(a,r)
p=a[r]
if(p>0)q-=p*(Math.log(p/t)/0.6931471805599453)}return q},
uL(a,b,c,d,a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=B.a.k(d+B.a.O(1,a1)-1,a1)
for(t=c.$flags|0,s=a.$flags|0,r=c.length,q=b.length,p=a2.length,o=a.length,n=0;n<a0;++n)for(m=n*d,l=0;l<d;++l){k=m+l
j=B.a.a5(n,a1)*e+B.a.a5(l,a1)
if(!(j<p))return A.a(a2,j)
i=a2[j]
if(!(k>=0&&k<o))return A.a(a,k)
h=a[k]
j=i.a
if(!(k<q))return A.a(b,k)
g=b[k]
j=j<128?j:j-256
j=B.b.k(j*(g<128?g:g-256),5)
s&2&&A.b(a)
a[k]=h-j&255
if(!(k<r))return A.a(c,k)
j=c[k]
g=i.b
f=b[k]
g=g<128?g:g-256
g=B.b.k(g*(f<128?f:f-256),5)
f=i.c
f=f<128?f:f-256
f=B.b.k(f*(h<128?h:h-256),5)
t&2&&A.b(c)
c[k]=j-g-f&255}},
ff:function ff(a,b,c){this.a=a
this.b=b
this.c=c},
rV(a,b){return B.a.aC(a+B.a.U(1,b)-1,b)},
rU(a,b){var t,s,r,q,p,o,n,m,l=b.a,k=b.b,j=b.c
for(t=k.$flags|0,s=a.a,r=s.length,q=j.$flags|0,p=0;p<l;){if(!(p>=0&&p<r))return A.a(s,p)
o=s[p]&4095
n=o>=3?o:1
t&2&&A.b(k)
if(!(p<k.length))return A.a(k,p)
k[p]=n
m=s[p]
q&2&&A.b(j)
if(!(p<j.length))return A.a(j,p)
j[p]=m>>>12
p+=n}},
kP:function kP(a){this.a=a},
lg:function lg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ig:function ig(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.z=_.y=_.x=_.w=_.r=$},
fh(a){var t=new Float64Array(5),s=new Int32Array(5),r=new Int32Array(5),q=A.O(5,$.pI(),!1,u.bW),p=new Int32Array(5),o=new Uint32Array(a),n=new Uint32Array(256),m=new Uint32Array(256),l=new Uint32Array(256)
return new A.fg(a,o,n,m,l,new Uint32Array(40),t,s,r,q,p)},
uO(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5=a6.length
if(a5<2)return a4
t=u.cy
s=A.j([],t)
r=new Int32Array(a5)
for(q=0;q<a5;++q){p=a6[q]
if(p.gcg()===0){r[q]=0
if(s.length===0){o=A.fh(p.a)
p.cQ(o)
B.c.D(s,o)}continue}for(n=-1,m=1/0,l=0;k=s.length,l<k;++l){k=s[l].hf(p)
if(!(l<s.length))return A.a(s,l)
j=k-s[l].gcg()-p.gcg()
if(j<m){m=j
n=l}}if(n>=0)i=m>160&&k<16
else i=!0
if(i){r[q]=k
o=A.fh(p.a)
p.cQ(o)
B.c.D(s,o)}else{r[q]=n
if(!(n>=0&&n<k))return A.a(s,n)
p.cQ(s[n])}}if(s.length<2)return a4
h=B.c.gcV(a6).a
g=s.length
f=J.ap(g,u.d)
for(e=0;e<g;++e)f[e]=A.fh(h)
for(q=0;q<a5;++q){p=a6[q]
if(p.gcg()===0)r[q]=q>0?r[q-1]:0
else{for(d=0,m=1/0,l=0;l<s.length;++l){k=s[l].hf(p)
if(!(l<s.length))return A.a(s,l)
j=k-s[l].gcg()
if(j<m){m=j
d=l}}r[q]=d}k=r[q]
if(!(k>=0&&k<g))return A.a(f,k)
p.cQ(f[k])}k=s.length
c=new Uint32Array(k)
for(e=0;e<a5;++e){l=r[e]
if(!(l>=0&&l<k))return A.a(c,l)
c[l]=c[l]+1}b=new Int32Array(k)
a=A.j([],t)
for(l=0;l<s.length;++l){t=a.length
if(!(l<k))return A.a(b,l)
b[l]=t
if(!(l<k))return A.a(c,l)
if(c[l]>0){if(!(l<g))return A.a(f,l)
B.c.D(a,f[l])}}if(a.length<2)return a4
for(q=0;q<a5;++q){t=r[q]
if(!(t>=0&&t<k))return A.a(b,t)
r[q]=b[t]}B.c.bK(s)
B.c.bB(s,a)
a0=A.fh(h)
for(e=0;e<a5;++e)a6[e].cQ(a0)
for(t=s.length,a1=0,e=0;k=s.length,e<k;s.length===t||(0,A.J)(s),++e)a1+=s[e].gcg()
a2=new Uint32Array(k)
for(e=0;e<a5;++e){l=r[e]
if(!(l>=0&&l<k))return A.a(a2,l)
a2[l]=a2[l]+1}for(a3=0,e=0;e<k;++e){o=a2[e]
if(o>0)a3-=o*(Math.log(o/a5)/0.6931471805599453)}a1+=a3+160
return a1<a0.gcg()?new A.kK(r,s.length,a1):a4},
lz:function lz(){},
fg:function fg(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=$
_.w=g
_.x=h
_.y=i
_.z=!1
_.Q=j
_.as=k},
kK:function kK(a,b,c){this.a=a
this.b=b
this.c=c},
ix(a){var t,s
if(a<=4)return 255+a
t=a-1
s=A.ly(t)
return 256+2*s+(B.a.aC(t,s-1)&1)},
pj(a){var t,s
if(a<=4)return B.cl
t=a-1
s=A.ly(t)-1
return new A.ak(s,t-B.a.U(2+(B.a.aC(t,s)&1),s))},
fF(a,b){var t,s=B.a.a_(b,a),r=b-s*a
if(r<=8&&s<8){t=s*16+8-r
if(!(t>=0&&t<128))return A.a(B.ae,t)
return B.ae[t]+1}else if(r>a-8&&s<7){t=(s+1)*16+8+a-r
if(!(t>=0&&t<128))return A.a(B.ae,t)
return B.ae[t]+1}return b+120},
fG(a){var t,s=a-1
if(s<4)return s
t=A.ly(s)
return 2*t+(B.a.aC(s,t-1)&1)},
n_(a){var t,s=a-1
if(s<4)return B.cl
t=A.ly(s)-1
return new A.ak(t,s-B.a.U(2+(B.a.aC(s,t)&1),t))},
ly(a){var t
for(t=0;a>1;){a=B.a.k(a,1);++t}return t},
dY(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=u.p,a=A.O(a3,0,!1,b),a0=u.t,a1=A.j([],a0)
for(t=0;t<a3;++t){if(!(t<a2.length))return A.a(a2,t)
if(a2[t]>0)B.c.D(a1,t)}s=a1.length
if(s===0){B.c.i(a,0,1)
return a}if(s===1){if(0>=s)return A.a(a1,0)
B.c.i(a,a1[0],1)
return a}r=2*s
q=A.O(r,0,!1,b)
p=A.O(r,-1,!1,b)
o=A.O(r,-1,!1,b)
for(n=1;;n*=2){for(t=0;m=a1.length,t<m;++t){b=a1[t]
if(!(b<a2.length))return A.a(a2,b)
B.c.i(q,t,a2[b])
if(!(t<r))return A.a(q,t)
if(q[t]<n)B.c.i(q,t,n)}b=A.j(new Array(m),a0)
for(t=0;t<m;++t)b[t]=t
B.c.dL(b,new A.lG(q))
for(;b.length>1;m=j){l=B.c.hm(b,0)
k=B.c.hm(b,0)
j=m+1
if(!(l<r))return A.a(q,l)
s=q[l]
if(!(k<r))return A.a(q,k)
B.c.i(q,m,s+q[k])
B.c.i(p,m,l)
B.c.i(o,m,k)
s=b.length
i=0
for(;;){if(i<s){h=b[i]
if(!(h<r))return A.a(q,h)
h=q[h]
if(!(m<r))return A.a(q,m)
h=h<=q[m]}else h=!1
if(!h)break;++i}B.c.lR(b,i,m)}g=A.j([b[0]],a0)
f=A.j([0],a0)
for(e=0;b=g.length,b!==0;){if(0>=b)return A.a(g,-1)
d=g.pop()
if(0>=f.length)return A.a(f,-1)
c=f.pop()
if(!(d>=0&&d<r))return A.a(p,d)
b=p[d]
if(b===-1){if(!(d<a1.length))return A.a(a1,d)
B.c.i(a,a1[d],c)
if(c>e)e=c}else{B.c.D(g,b)
if(!(d<r))return A.a(o,d)
B.c.D(g,o[d])
b=c+1
B.c.D(f,b)
B.c.D(f,b)}}if(e<=a4)break}return a},
fI(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.j([],u.t)
for(t=c.length,s=0;s<b;++s){if(!(s<t))return A.a(c,s)
if(c[s]>0)B.c.D(f,s)}t=f.length
if(t<=2)t=t===0||B.c.gbP(f)<=255
else t=!1
if(t){a.P(1,1)
t=f.length
if(t===0){a.P(0,1)
a.P(0,1)
a.P(0,1)
return}a.P(t-1,1)
if(0>=f.length)return A.a(f,0)
r=f[0]
if(r<=1){a.P(0,1)
a.P(r,1)}else{a.P(1,1)
a.P(r,8)}t=f.length
if(t===2){if(1>=t)return A.a(f,1)
a.P(f[1],8)}else B.c.i(c,r,0)
return}q=A.tU(c,b)
p=A.O(19,0,!1,u.p)
for(t=q.length,o=0;o<q.length;q.length===t||(0,A.J)(q),++o){n=q[o].a
if(!(n>=0&&n<19))return A.a(p,n)
B.c.i(p,n,p[n]+1)}m=A.dY(p,19,7)
l=A.dZ(new Int32Array(A.p(m)),19)
t=m.length
s=18
for(;;){if(!(s>=4)){k=4
break}n=B.ag[s]
if(!(n<t))return A.a(m,n)
if(m[n]!==0){k=s+1
break}--s}a.P(0,1)
a.P(k-4,4)
for(s=0;s<k;++s){n=B.ag[s]
if(!(n<t))return A.a(m,n)
a.P(m[n],3)}a.P(0,1)
for(n=q.length,j=l.length,o=0;o<q.length;q.length===n||(0,A.J)(q),++o){i=q[o]
h=i.a
if(!(h>=0&&h<j))return A.a(l,h)
g=l[h]
if(!(h<t))return A.a(m,h)
a.P(g,m[h])
h=i.b
if(h>0)a.P(i.c,h)}t=f.length
if(t===1){if(0>=t)return A.a(f,0)
B.c.i(c,f[0],0)}},
tU(a,b){var t,s,r,q,p,o,n,m,l,k=A.j([],u.cF)
for(t=a.length,s=0;s<b;){if(!(s>=0&&s<t))return A.a(a,s)
r=a[s]
if(r===0){q=0
for(;;){p=s+q
if(p<b){if(!(p<t))return A.a(a,p)
o=a[p]===0}else o=!1
if(!o)break;++q}for(n=q;n>0;)if(n>=11){m=B.a.p(n,11,138)
B.c.D(k,new A.bR(18,7,m-11))
n-=m}else if(n>=3){m=B.a.p(n,3,10)
B.c.D(k,new A.bR(17,3,m-3))
n-=m}else{B.c.D(k,new A.bR(0,0,0));--n}s=p}else{B.c.D(k,new A.bR(r,0,0));++s
for(;;){if(s<b){if(!(s>=0&&s<t))return A.a(a,s)
o=a[s]===r}else o=!1
if(!o)break
q=0
for(;;){p=s+q
if(p<b){if(!(p>=0&&p<t))return A.a(a,p)
o=a[p]===r&&q<6}else o=!1
if(!o)break;++q}if(q>=3)B.c.D(k,new A.bR(16,2,q-3))
else for(l=0;l<q;++l)B.c.D(k,new A.bR(r,0,0))
s=p}}}return k},
dZ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=u.p,h=A.O(b,0,!1,i)
for(t=a.length,s=0,r=0;r<b;++r){if(!(r<t))return A.a(a,r)
q=a[r]
if(q>s)s=q}if(s===0)return h
p=s+1
o=A.O(p,0,!1,i)
for(r=0;r<b;++r){if(!(r<t))return A.a(a,r)
n=a[r]
if(n>0){if(!(n<p))return A.a(o,n)
B.c.i(o,n,o[n]+1)}}B.c.i(o,0,0)
m=A.O(p,0,!1,i)
for(l=0,k=1;k<=s;++k){i=k-1
if(!(i<p))return A.a(o,i)
l=l+o[i]<<1>>>0
B.c.i(m,k,l)}for(r=0;r<b;++r){if(!(r<t))return A.a(a,r)
j=a[r]
if(j>0){if(!(j<p))return A.a(m,j)
B.c.i(h,r,A.ux(m[j],j))
B.c.i(m,j,m[j]+1)}}return h},
ux(a,b){var t,s
for(t=0,s=0;s<b;++s){t=(t<<1|a&1)>>>0
a=a>>>1}return t},
lG:function lG(a){this.a=a},
bR:function bR(a,b,c){this.a=a
this.b=b
this.c=c},
bO(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
cX(a){if(a<0)return 0
if(a>255)return 255
return a},
kR(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
rW(a,b,c){return 4278190080},
rX(a,b,c){return a},
t1(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return b[c]},
t2(a,b,c){var t=c+1
if(!(t>=0&&t<b.length))return A.a(b,t)
return b[t]},
t3(a,b,c){var t=c-1
if(!(t>=0&&t<b.length))return A.a(b,t)
return b[t]},
t4(a,b,c){var t,s,r=b.length
if(!(c>=0&&c<r))return A.a(b,c)
t=b[c]
s=c+1
if(!(s<r))return A.a(b,s)
return A.bO(A.bO(a,b[s]),t)},
t5(a,b,c){var t=c-1
if(!(t>=0&&t<b.length))return A.a(b,t)
return A.bO(a,b[t])},
t6(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return A.bO(a,b[c])},
t7(a,b,c){var t=c-1,s=b.length
if(!(t>=0&&t<s))return A.a(b,t)
t=b[t]
if(!(c>=0&&c<s))return A.a(b,c)
return A.bO(t,b[c])},
t8(a,b,c){var t,s,r=b.length
if(!(c>=0&&c<r))return A.a(b,c)
t=b[c]
s=c+1
if(!(s<r))return A.a(b,s)
return A.bO(t,b[s])},
rY(a,b,c){var t,s,r=c-1,q=b.length
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
if(!(c>=0&&c<q))return A.a(b,c)
t=b[c]
s=c+1
if(!(s<q))return A.a(b,s)
s=b[s]
return A.bO(A.bO(a,r),A.bO(t,s))},
rZ(a,b,c){var t,s,r=b.length
if(!(c>=0&&c<r))return A.a(b,c)
t=b[c]
s=c-1
if(!(s>=0&&s<r))return A.a(b,s)
s=b[s]
return A.kR(t>>>24,a>>>24,s>>>24)+A.kR(t>>>16&255,a>>>16&255,s>>>16&255)+A.kR(t>>>8&255,a>>>8&255,s>>>8&255)+A.kR(t&255,a&255,s&255)<=0?t:a},
t_(a,b,c){var t,s,r=b.length
if(!(c>=0&&c<r))return A.a(b,c)
t=b[c]
s=c-1
if(!(s>=0&&s<r))return A.a(b,s)
s=b[s]
return(A.cX((a>>>24)+(t>>>24)-(s>>>24))<<24|A.cX((a>>>16&255)+(t>>>16&255)-(s>>>16&255))<<16|A.cX((a>>>8&255)+(t>>>8&255)-(s>>>8&255))<<8|A.cX((a&255)+(t&255)-(s&255)))>>>0},
t0(a,b,c){var t,s,r,q,p,o=b.length
if(!(c>=0&&c<o))return A.a(b,c)
t=b[c]
s=c-1
if(!(s>=0&&s<o))return A.a(b,s)
s=b[s]
r=A.bO(a,t)
t=r>>>24
o=r>>>16&255
q=r>>>8&255
p=r>>>0&255
return(A.cX(t+B.a.S(t-(s>>>24),2))<<24|A.cX(o+B.a.S(o-(s>>>16&255),2))<<16|A.cX(q+B.a.S(q-(s>>>8&255),2))<<8|A.cX(p+B.a.S(p-(s&255),2)))>>>0},
cW:function cW(a,b){this.a=a
this.b=b},
i9:function i9(a){var _=this
_.a=a
_.c=_.b=0
_.d=null
_.e=0},
kV:function kV(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
n1(a){var t,s=a.length,r=new Uint8Array(s)
for(t=0;t<s;++t){if(!(t<s))return A.a(r,t)
r[t]=a.charCodeAt(t)}return r},
uK(a,b,c,d,e,f,g,h){var t,s,r=A.ad(!1,8192)
A.dW(r,g>>>1)
A.dW(r,h>>>1)
A.dW(r,f-1)
A.dW(r,e-1)
A.dW(r,B.a.p(c,0,16777215))
r.C(3)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s)d[s].hv(r)
return J.H(B.d.gt(r.c),0,r.a)},
p1(a){var t,s,r,q,p,o
for(t=a.length,s=4,r=0;r<t;++r){q=a[r].b.length
p=(q&1)===1?1:0
s+=8+q+p}o=A.ad(!1,8192)
o.ap(A.n1("RIFF"))
o.ad(s)
o.ap(A.n1("WEBP"))
for(t=a.length,r=0;r<a.length;a.length===t||(0,A.J)(a),++r)a[r].hv(o)
return J.H(B.d.gt(o.c),0,o.a)},
dW(a,b){a.C(b&255)
a.C(B.a.k(b,8)&255)
a.C(B.a.k(b,16)&255)},
bP:function bP(a,b){this.a=a
this.b=b},
fl:function fl(){},
hm:function hm(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=_.f=$
_.w=1
_.y=_.x=$},
mf(a){var t,s=J.aN(a,u.a6)
for(t=0;t<a;++t)s[t]=new A.h2()
return new A.em(s,0)},
qI(){var t,s,r=J.ap(5,u.lJ)
for(t=0;t<5;++t)r[t]=A.mf(0)
s=J.ap(64,u.lq)
for(t=0;t<64;++t)s[t]=new A.h3()
return new A.el(r,s)},
h2:function h2(){this.b=this.a=0},
h3:function h3(){this.b=this.a=0},
em:function em(a,b){this.a=a
this.b=b},
el:function el(a,b){var _=this
_.a=a
_.b=!1
_.c=0
_.e=_.d=!1
_.f=b},
en:function en(){var _=this
_.b=_.a=null
_.e=_.d=0},
h4:function h4(a){this.a=a
this.b=null},
dO:function dO(a,b){this.a=a
this.b=b},
bQ:function bQ(a,b){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=a
_.r=null
_.w=""
_.y=0
_.z=b
_.as=0
_.at=null
_.ch=_.ay=0},
ex:function ex(a,b){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=a
_.r=null
_.w=""
_.y=0
_.z=b
_.as=0
_.at=null
_.ch=_.ay=0},
kW:function kW(a){this.a=null
this.b=a
this.c=null},
l_:function l_(a,b){this.a=a
this.b=b},
kY:function kY(a,b){this.a=a
this.b=b},
kZ:function kZ(a,b,c){this.a=a
this.b=b
this.c=c},
kX:function kX(a,b){this.a=a
this.b=b},
tb(a){var t,s,r,q,p,o,n,m,l,k=null,j=u.g,i=0
for(;;){t=a.x
if(t===$){t=a.x=A.j([],j)
s=t}else s=t
if(!(i<t.length))break
if(!(i<s.length))return A.a(s,i)
r=s[i]
q=r.a
p=q==null
o=p?k:q.a
if(o==null)o=0
n=a.a
m=n==null
l=m?k:n.a
if(o<=(l==null?0:l)){q=p?k:q.b
if(q==null)q=0
p=m?k:n.b
q=q>(p==null?0:p)}else q=!0
if(q)throw A.f(A.m("WebP animation frames must fit the "+a.gW()+"x"+a.gN()+" canvas, but frame "+i+" is "+r.gW()+"x"+r.gN()+"."));++i}},
l1(a,b){var t
if(a==null)return 0
t=b.$1(a)
return B.a.p(B.b.K(t),0,255)},
te(a){var t=a.c
if(t==null)return null
return t.b===B.X?t.c:A.mh(t).h7()},
td(a){var t,s,r,q,p,o
for(t=a.gac(),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
if(!(q.gaz()===2||q.gaz()===4))continue
for(p=q.a,p=p.gG(p);p.E();){o=p.gI()
if(o.gv()!==o.gL())return!0}}return!1},
tc(a){var t
if(a.gb3().ga8(0))return null
t=A.ad(!1,8192)
a.gb3().aP(t)
return J.H(B.d.gt(t.c),0,t.a)},
l0:function l0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
l2:function l2(){},
l3:function l3(){},
l4:function l4(){},
l5:function l5(){},
mh(a){return new A.c1(a.a,a.b,B.d.hL(a.c,0))},
h5:function h5(a,b){this.a=a
this.b=b},
c1:function c1(a,b,c){this.a=a
this.b=b
this.c=c},
a_(a,b,c,d,e,f,g,h,i,j,k,l,m){var t=new A.an(null,null,null,a,h,e,d,0)
B.c.D(t.gac(),t)
t.fd(l,f,b,c,g,i,j,k,m)
return t},
eo(a,b,c,d){var t,s,r,q,p=null,o=a.e
o=o==null?p:A.ed(o)
t=a.c
t=t==null?p:A.mh(t)
s=a.w
r=a.r
q=a.f
q=q==null?p:new A.be(new Uint8Array(A.p(q.a)))
s=new A.an(p,t,o,q,r,s,a.y,a.z)
s.i4(a,b,c,d)
return s},
aM(a,b,c){var t,s,r,q,p,o=null,n=a.a
n=n==null?o:n.bs(c)
t=a.e
t=t==null?o:A.ed(t)
s=a.c
s=s==null?o:A.mh(s)
r=a.w
q=a.r
p=a.f
p=p==null?o:new A.be(new Uint8Array(A.p(p.a)))
r=new A.an(n,s,t,p,q,r,a.y,a.z)
r.i2(a,b,c)
return r},
j8:function j8(a,b){this.a=a
this.b=b},
an:function an(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=d
_.r=e
_.w=f
_.x=$
_.y=g
_.z=h},
jn:function jn(a,b){this.a=a
this.b=b},
jm:function jm(){},
ao:function ao(){},
qK(a,b,c){return new A.dr(new Uint16Array(a*b*c),a,b,c)},
dr:function dr(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
qL(a,b,c){return new A.ct(new Float32Array(a*b*c),a,b,c)},
ct:function ct(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
ep:function ep(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eq:function eq(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
er:function er(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
es:function es(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
ds:function ds(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
cu:function cu(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
dt:function dt(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
qM(a,b,c){return new A.du(new Uint32Array(a*b*c),a,b,c)},
du:function du(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dv:function dv(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
nL(a,b,c){return new A.dw(new Uint8Array(a*b*c),null,a,b,c)},
dw:function dw(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
ey:function ey(a,b){this.a=a
this.b=b},
b2:function b2(){},
eR:function eR(a,b,c){this.c=a
this.a=b
this.b=c},
eS:function eS(a,b,c){this.c=a
this.a=b
this.b=c},
eT:function eT(a,b,c){this.c=a
this.a=b
this.b=c},
eU:function eU(a,b,c){this.c=a
this.a=b
this.b=c},
eV:function eV(a,b,c){this.c=a
this.a=b
this.b=c},
eW:function eW(a,b,c){this.c=a
this.a=b
this.b=c},
eX:function eX(a,b,c){this.c=a
this.a=b
this.b=c},
dE:function dE(a,b,c){this.c=a
this.a=b
this.b=c},
o4(a){return new A.b3(new Uint8Array(A.p(a.c)),a.a,a.b)},
b3:function b3(a,b,c){this.c=a
this.a=b
this.b=c},
o6(a){return new A.cG(-1,0,-a.c,a)},
cG:function cG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o7(a){return new A.cH(-1,0,-a.c,a)},
cH:function cH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o8(a){return new A.cI(-1,0,-a.c,a)},
cI:function cI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o9(a){return new A.cJ(-1,0,-a.c,a)},
cJ:function cJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oa(a){return new A.cK(-1,0,-a.c,a)},
cK:function cK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ob(a){return new A.cL(-1,0,-a.c,a)},
cL:function cL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hD(a){return new A.cM(-1,0,0,-1,0,a)},
cM:function cM(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
oc(a){return new A.cN(-1,0,-a.c,a)},
cN:function cN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hE(a){return new A.cO(-1,0,0,-2,0,a)},
cO:function cO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
od(a){return new A.cP(-1,0,-a.c,a)},
cP:function cP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hF(a){return new A.cQ(-1,0,0,-(a.c<<2>>>0),a)},
cQ:function cQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ms(a){return new A.cR(-1,0,-a.c,a)},
cR:function cR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
L:function L(){},
p2(a,b){var t
if(b===B.F)t=A.ba(a)>0
else t=a.gM()===B.f&&!a.gaY()
return t},
pm(a,b){return b>=5&&b<=8?a.gN():a.gW()},
pl(a,b){return b>=5&&b<=8?a.gW():a.gN()},
vw(a,b,c,d,e,f,g,h,i,j,k,l){var t,s,r,q,p
if(!A.p2(a,c))return!1
t=a.Y()
s=A.ba(a)
r=new A.lh(t,s,A.pm(a,l),A.pl(a,l))
r.ie(a,l)
q=b.Y()
p=b.a.gaq()
if(c===B.F){if(A.ba(b)!==s)return!1
A.uv(r,q,p,d,e,f,g,j,k)
return!0}if(b.gM()!==B.f||b.a.c!==a.a.c)return!1
switch(c.a){case 1:A.uu(r,q,p,d,e,f,g,h,i)
return!0
case 3:A.us(r,q,p,d,e,f,g,h,i)
return!0
case 2:A.ut(r,q,p,d,e,f,g,h,i)
return!0
case 0:return!1}},
uv(a,b,c,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.b,e=a.a,d=new Int32Array(a2)
for(t=a4.length,s=a.f,r=0;r<a2;++r){if(!(r<t))return A.a(a4,r)
q=a4[r]
s===$&&A.c()
if(!(r<a2))return A.a(d,r)
d[r]=q*s}for(t=e.length,s=b.$flags|0,q=a5.length,p=a.e,o=a.r,n=a0*f,m=0;m<a3;++m){if(!(m<q))return A.a(a5,m)
l=a5[m]
p===$&&A.c()
o===$&&A.c()
k=p+l*o
j=(a1+m)*c+n
for(r=0;r<a2;++r){i=k+d[r]
for(h=0;h<f;++h,j=g){g=j+1
l=i+h
if(!(l>=0&&l<t))return A.a(e,l)
l=e[l]
s&2&&A.b(b)
if(!(j>=0&&j<b.length))return A.a(b,j)
b[j]=l}}}},
uu(a,b,c,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=a.b,h=a.c-1,g=a.d-1,f=new Int32Array(a2),e=new Int32Array(a2),d=new Float64Array(a2)
for(t=0;t<a2;++t){s=t*a4
r=B.b.j(s)
if(!(t<a2))return A.a(d,t)
d[t]=s-r
q=a.f
q===$&&A.c()
if(!(t<a2))return A.a(f,t)
f[t]=r*q
p=B.a.p(r+1,0,h)
if(!(t<a2))return A.a(e,t)
e[t]=p*q}for(q=a.a,p=a0*i,o=0;o<a3;++o){n=o*a5
m=B.b.j(n)
l=B.a.p(m+1,0,g)
k=a.e
k===$&&A.c()
j=a.r
j===$&&A.c()
A.uo(q,k+m*j,k+l*j,b,(a1+o)*c+p,i,a2,f,e,d,n-m)}},
uo(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(t=a.length,s=a4.length,r=a5.length,q=a6.length,p=0;p<a3;++p){if(!(p<s))return A.a(a4,p)
o=a4[p]
n=b+o
if(!(p<r))return A.a(a5,p)
m=a5[p]
l=b+m
k=c+o
j=c+m
if(!(p<q))return A.a(a6,p)
i=a6[p]
for(h=0;h<a2;++h,a1=d){o=n+h
if(!(o>=0&&o<t))return A.a(a,o)
g=a[o]
f=B.d.h(a,l+h)
o=k+h
if(!(o>=0&&o<t))return A.a(a,o)
e=a[o]
d=a1+1
o=B.b.j(g+i*(f-g+a7*(g+B.d.h(a,j+h)-e-f))+a7*(e-g))
a0.$flags&2&&A.b(a0)
if(!(a1>=0&&a1<a0.length))return A.a(a0,a1)
a0[a1]=o}}},
us(a4,a5,a6,a7,a8,a9,b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(t=0;t<a9;t=r){s=B.b.j(t*b1)
r=t+1
q=B.b.j(r*b1)
if(q===s)++q
if(!(t<a9))return A.a(a2,t)
a2[t]=s
if(!(t<a9))return A.a(a3,t)
a3[t]=q}p=new Int32Array(a1)
for(o=a4.a,n=a7*a1,m=0;m<b0;m=k){l=B.b.j(m*b2)
k=m+1
j=B.b.j(k*b2)
if(j===l)++j
i=(a8+m)*a6+n
for(h=j-l,t=0;t<a9;++t){s=a2[t]
q=a3[t]
for(g=0;g<a1;++g){if(!(g<a1))return A.a(p,g)
p[g]=0}for(f=q-s,e=l;e<j;++e){d=a4.e
d===$&&A.c()
c=a4.r
c===$&&A.c()
b=a4.f
b===$&&A.c()
A.uF(o,d+e*c+s*b,f,b,a1,p)}a=1/(h*f)
for(f=a5.$flags|0,g=0;g<a1;++g,i=a0){a0=i+1
d=B.b.j(p[g]*a)
f&2&&A.b(a5)
if(!(i>=0&&i<a5.length))return A.a(a5,i)
a5[i]=d}}}},
uF(a,b,c,d,e,f){var t,s,r,q,p,o,n
for(t=f.length,s=a.length,r=f.$flags|0,q=0;q<c;++q,b+=d)for(p=0;p<e;++p){if(!(p<t))return A.a(f,p)
o=f[p]
n=b+p
if(!(n>=0&&n<s))return A.a(a,n)
n=a[n]
r&2&&A.b(f)
f[p]=o+n}},
ut(b9,c0,c1,c2,c3,c4,c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b9.b,b4=b9.a,b5=c4*4,b6=new Int32Array(b5),b7=new Uint8Array(b5),b8=new Float64Array(c4)
for(t=b9.f,s=b9.c,r=0;r<c4;++r){q=r*c6
p=B.b.j(q)
if(!(r<c4))return A.a(b8,r)
b8[r]=q-p
for(o=r*4,n=0;n<4;++n){m=p+n-1
l=o+n
t===$&&A.c()
if(!(l<b5))return A.a(b6,l)
b6[l]=m*t
k=m<0||m>=s?0:1
if(!(l<b5))return A.a(b7,l)
b7[l]=k}}j=new Int32Array(4)
i=new Uint8Array(4)
h=new Int32Array(16)
g=new Float64Array(4)
for(t=c0.$flags|0,s=b4.length,o=c2*b3,l=b9.e,k=b9.r,f=b9.d,e=0;e<c5;++e){d=e*c7
c=B.b.j(d)
b=d-c
for(n=0;n<4;++n){a=c+n-1
l===$&&A.c()
k===$&&A.c()
if(!(n<4))return A.a(j,n)
j[n]=l+a*k
a0=a<0||a>=f?0:1
if(!(n<4))return A.a(i,n)
i[n]=a0}a1=(c3+e)*c1+o
for(r=0;r<c4;++r){a0=j[1]
a2=r*4
a3=a2+1
if(!(a3<b5))return A.a(b6,a3)
a4=a0+b6[a3]
for(a5=0;a5<4;++a5)for(a0=a5*4,n=0;n<4;++n){a3=a0+n
if(i[a5]!==0){a6=a2+n
if(!(a6<b5))return A.a(b7,a6)
a6=b7[a6]===0}else a6=!0
if(a6)a6=a4
else{a6=j[a5]
a7=a2+n
if(!(a7<b5))return A.a(b6,a7)
a7=a6+b6[a7]
a6=a7}if(!(a3<16))return A.a(h,a3)
h[a3]=a6}a8=b8[r]
for(a9=0;a9<b3;++a9,a1=b2){for(a5=0;a5<4;++a5){b0=a5*4
if(!(b0<16))return A.a(h,b0)
a0=h[b0]+a9
if(!(a0>=0&&a0<s))return A.a(b4,a0)
a0=b4[a0]
a2=b0+1
if(!(a2<16))return A.a(h,a2)
a2=h[a2]+a9
if(!(a2>=0&&a2<s))return A.a(b4,a2)
a2=b4[a2]
a3=b0+2
if(!(a3<16))return A.a(h,a3)
a3=h[a3]+a9
if(!(a3>=0&&a3<s))return A.a(b4,a3)
a3=b4[a3]
a6=b0+3
if(!(a6<16))return A.a(h,a6)
a6=h[a6]+a9
if(!(a6>=0&&a6<s))return A.a(b4,a6)
a6=A.oR(a8,a0,a2,a3,b4[a6])
if(!(a5<4))return A.a(g,a5)
g[a5]=a6}b1=A.oR(b,g[0],g[1],g[2],g[3])
b2=a1+1
if(b1<0)a0=0
else a0=b1>255?255:B.b.j(b1)
t&2&&A.b(c0)
if(!(a1>=0&&a1<c0.length))return A.a(c0,a1)
c0[a1]=a0}}}},
oR(a,b,c,d,e){var t=-b,s=a*a
return c+0.5*(a*(t+d)+s*(2*b-5*c+4*d-e)+s*a*(t+3*c-3*d+e))},
lh:function lh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=$},
p7(e9,f0,f1,f2,f3,f4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6=null,e7="ifd0",e8={}
e8.a=f2
t=f4==null
if(t&&f1==null)throw A.f(A.m("Invalid size"))
if(e9.gaY())e8.a=B.F
s=1
if(e9.gb3().h(0,e7).a.aa(274)&&e9.gb3().h(0,e7).gc0()!==1){r=e9.gb3().h(0,e7).gc0()
r.toString
if(r>=2&&r<=8&&B.c.ej(e9.gac(),new A.lJ(e8)))s=r
else e9=A.lF(e9)}q=A.pm(e9,s)
p=A.pl(e9,s)
if(f1==null||f1<=0){f4.toString
f1=B.b.K(f4*(p/q))}if(t||f4<=0)f4=B.b.K(f1*(q/p))
if(f4===q&&f1===p)return s===1?A.aM(e9,!1,!1):A.lF(e9)
o=new Int32Array(f4)
for(n=0;n<f4;++n){t=B.a.a_(n*q,f4)
if(!(n<f4))return A.a(o,n)
o[n]=t}m=new Int32Array(f1)
for(l=0;l<f1;++l){t=B.a.a_(l*p,f1)
if(!(l<f1))return A.a(m,l)
m[l]=t}k=e9.gac().length
for(t=s>=5,r=u.g,j=s<=8,i=e6,h=0;h<k;++h){g=e9.x
if(g===$)g=e9.x=A.j([],r)
if(!(h<g.length))return A.a(g,h)
f=g[h]
e=A.eo(f,f1,!0,f4)
d=i==null
if(!d)i.bW(e)
if(d)i=e
d=t&&j
c=f.a
if(d){d=c==null?e6:c.a
if(d==null)d=0}else{d=c==null?e6:c.b
if(d==null)d=0}b=d/f1
if(t&&j){d=c==null?e6:c.b
if(d==null)d=0}else{d=c==null?e6:c.a
if(d==null)d=0}a=d/f4
if(A.vw(f,e,e8.a,0,0,f4,f1,a,b,o,m,s))continue
d=e8.a
if(d===B.bj){a0=f.ah(0,0)
for(l=0;l<f1;l=a2){a1=B.b.j(l*b)
a2=l+1
a3=B.b.j(a2*b)
if(a3===a1)++a3
for(n=0;n<f4;n=a5){a4=B.b.j(n*a)
a5=n+1
a6=B.b.j(a5*a)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0;a7<a3;++a7)for(b3=a4;b3<a6;++b3,++b2){d=f.a
if(d!=null)d.R(b3,a7,a0)
a8+=a0.gu()
a9+=a0.gB()
b0+=a0.gA()
b1+=a0.gv()}b4=1/b2
d=e.a
if(d!=null)d.ao(n,l,a8*b4,a9*b4,b0*b4,b1*b4)}}}else if(d===B.F){d=f.a
if((d==null?e6:d.gZ())!=null)for(l=0;l<f1;++l){if(!(l<f1))return A.a(m,l)
b5=m[l]
for(n=0;n<f4;++n){if(!(n<f4))return A.a(o,n)
d=o[n]
c=f.a
d=c==null?e6:B.b.j(c.bp(d,b5).gV())
if(d==null)d=0
c=e.a
if(c!=null)c.aQ(n,l,d)}}else{a0=f.ah(0,0)
for(l=0;l<f1;++l){if(!(l<f1))return A.a(m,l)
a7=m[l]
for(n=0;n<f4;++n){if(!(n<f4))return A.a(o,n)
d=o[n]
c=f.a
if(c!=null)c.R(d,a7,a0)
d=a0.gu()
c=a0.gB()
b6=a0.gA()
b7=a0.gv()
b8=e.a
if(b8!=null)b8.ao(n,l,d,c,b6,b7)}}}}else if(d===B.bi){b9=f.ah(0,0)
c0=f.ah(0,0)
c1=f.ah(0,0)
c2=f.ah(0,0)
d=f.a
c=d==null
b6=c?e6:d.a
c3=(b6==null?0:b6)-1
d=c?e6:d.b
c4=(d==null?0:d)-1
for(l=0;l<f1;++l){c5=l*b
c6=B.b.j(c5)
c7=c5-c6
c8=B.a.p(c6+1,0,c4)
for(n=0;n<f4;++n){c9=n*a
d0=B.b.j(c9)
d1=c9-d0
d2=B.a.p(d0+1,0,c3)
d=f.a
if(d!=null)d.R(d0,c6,b9)
d=f.a
if(d!=null)d.R(d0,c8,c0)
d=f.a
if(d!=null)d.R(d2,c6,c1)
d=f.a
if(d!=null)d.R(d2,c8,c2)
d=b9.gu()
c=c1.gu()
b6=c0.gu()
b7=c2.gu()
b8=b9.gB()
d3=c1.gB()
d4=c0.gB()
d5=c2.gB()
d6=b9.gA()
d7=c1.gA()
d8=c0.gA()
d9=c2.gA()
e0=b9.gv()
e1=c1.gv()
e2=c0.gv()
e3=c2.gv()
e4=e.a
if(e4!=null)e4.ao(n,l,d+d1*(c-d+c7*(d+b7-b6-c))+c7*(b6-d),b8+d1*(d3-b8+c7*(b8+d5-d4-d3))+c7*(d4-b8),d6+d1*(d7-d6+c7*(d6+d9-d8-d7))+c7*(d8-d6),e0+d1*(e1-e0+c7*(e0+e3-e2-e1))+c7*(e2-e0))}}}else for(l=0;l<f1;++l){e5=l*b
for(n=0;n<f4;++n)e.cl(n,l,f.er(n*a,e5,e8.a))}}if(s!==1)i.gb3().h(0,e7).sc0(e6)
i.toString
return i},
lJ:function lJ(a){this.a=a},
v3(a,b){switch(b.a){case 0:A.lR(a)
break
case 1:A.pd(a)
break
case 2:A.v4(a)
break}return a},
pd(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1=a2.gac().length
for(t=u.g,s=0;s<a1;++s){r=a2.x
if(r===$)r=a2.x=A.j([],t)
if(!(s<r.length))return A.a(r,s)
q=r[s]
p=q.a
o=p==null
n=o?a0:p.a
if(n==null)n=0
m=o?a0:p.b
if(m==null)m=0
l=B.a.S(m,2)
if(!o){k=J.G(p.gt(p))
if(k==null){p=q.a
p=p==null?a0:p.gt(p)
if(p==null)p=B.d.gt(new Uint8Array(0))
k=J.G(p)}j=q.a.gaq()
i=new Uint8Array(j)
for(h=m-1,g=0;g<l;++g,--h){f=g*j
e=h*j
B.d.a4(i,0,j,k,f)
B.d.a4(k,f,f+j,k,e)
B.d.ai(k,e,e+j,i)}continue}p=a2.a
if((p==null?a0:p.gZ())!=null)for(h=m-1,g=0;g<l;++g,--h)for(d=0;d<n;++d){p=q.a
c=p==null?a0:p.R(d,g,a0)
if(c==null)c=new A.L()
p=q.a
b=p==null?a0:p.R(d,h,a0)
if(b==null)b=new A.L()
a=c.gV()
c.sV(b.gV())
b.sV(a)}else for(h=m-1,g=0;g<l;++g,--h)for(d=0;d<n;++d){p=q.a
c=p==null?a0:p.R(d,g,a0)
if(c==null)c=new A.L()
p=q.a
b=p==null?a0:p.R(d,h,a0)
if(b==null)b=new A.L()
a=c.gu()
c.su(b.gu())
b.su(a)
a=c.gB()
c.sB(b.gB())
b.sB(a)
a=c.gA()
c.sA(b.gA())
b.sA(a)
a=c.gv()
c.sv(b.gv())
b.sv(a)}}return a2},
lR(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=a1.gac().length
for(t=u.g,s=0;s<a0;++s){r=a1.x
if(r===$)r=a1.x=A.j([],t)
if(!(s<r.length))return A.a(r,s)
q=r[s]
p=q.a
o=p==null
n=o?a:p.a
if(n==null)n=0
m=o?a:p.b
if(m==null)m=0
l=B.a.S(n,2)
k=A.ba(q)
if(k>0){p=q.a
j=p==null?a:J.G(p.gt(p))
if(j==null){p=q.a
p=p==null?a:p.gt(p)
if(p==null)p=B.d.gt(new Uint8Array(0))
j=J.G(p)}i=q.a.gaq()
for(h=0;h<m;++h)A.pp(j,h*i,n,k)
continue}p=a1.a
if((p==null?a:p.gZ())!=null)for(g=n-1,h=0;h<m;++h)for(f=g,e=0;e<l;++e,--f){p=q.a
d=p==null?a:p.R(e,h,a)
if(d==null)d=new A.L()
p=q.a
c=p==null?a:p.R(f,h,a)
if(c==null)c=new A.L()
b=d.gV()
d.sV(c.gV())
c.sV(b)}else for(g=n-1,h=0;h<m;++h)for(f=g,e=0;e<l;++e,--f){p=q.a
d=p==null?a:p.R(e,h,a)
if(d==null)d=new A.L()
p=q.a
c=p==null?a:p.R(f,h,a)
if(c==null)c=new A.L()
b=d.gu()
d.su(c.gu())
c.su(b)
b=d.gB()
d.sB(c.gB())
c.sB(b)
b=d.gA()
d.sA(c.gA())
c.sA(b)
b=d.gv()
d.sv(c.gv())
c.sv(b)}}return a1},
v4(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a=a0.gac().length
for(t=u.g,s=0;s<a;++s){r=a0.x
if(r===$)r=a0.x=A.j([],t)
if(!(s<r.length))return A.a(r,s)
q=r[s]
p=q.a
o=p==null
n=o?b:p.a
if(n==null)n=0
m=o?b:p.b
if(m==null)m=0
l=A.ba(q)
if(l>0){p=q.a
p=p==null?b:J.G(p.gt(p))
if(p==null){p=q.a
p=p==null?b:p.gt(p)
if(p==null)p=B.d.gt(new Uint8Array(0))
p=J.G(p)}A.pp(p,0,n*m,l)
continue}p=q.a
if((p==null?b:p.gZ())!=null)for(k=m-1,j=n-1,i=0;i<=k;++i,--k){h=i===k?B.a.S(n,2):n
for(g=j,f=0;f<h;++f,--g){p=q.a
e=p==null?b:p.R(f,i,b)
if(e==null)e=new A.L()
p=q.a
d=p==null?b:p.R(g,k,b)
if(d==null)d=new A.L()
c=e.gV()
e.sV(d.gV())
d.sV(c)}}else for(k=m-1,j=n-1,i=0;i<=k;++i,--k){h=i===k?B.a.S(n,2):n
for(g=j,f=0;f<h;++f,--g){p=q.a
e=p==null?b:p.R(f,i,b)
if(e==null)e=new A.L()
p=q.a
d=p==null?b:p.R(g,k,b)
if(d==null)d=new A.L()
c=e.gu()
e.su(d.gu())
d.su(c)
c=e.gB()
e.sB(d.gB())
d.sB(c)
c=e.gA()
e.sA(d.gA())
d.sA(c)
c=e.gv()
e.sv(d.gv())
d.sv(c)}}}return a0},
j6:function j6(a,b){this.a=a
this.b=b},
iw(a,b){var t,s,r,q=A.oD(a),p=A.nM(new A.et(q,B.U,!0,B.aT))
try{t=p.a9(b).Y()
if(J.av(t)===b)p.a9(1).Y()
return t}catch(r){q=A.d7(r)
if(q instanceof A.b_){s=q
q=A.m("Invalid compressed data: "+s.a)
throw A.f(q)}else throw r}finally{p.h1()}},
oD(a){var t=new A.im(B.W)
t.eC(a,B.W,null,null)
return t},
im:function im(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
m(a){return new A.h9(a)},
h9:function h9(a){this.a=a},
x(a,b,c,d){var t=J.a3(a),s=t.gq(a)
t=c==null?t.gq(a):d+c
return new A.ah(a,d,Math.min(s,t),d,b)},
w(a,b,c){var t=a.a,s=a.d,r=J.av(t),q=b==null?a.c:a.d+c+b
return new A.ah(t,a.b,Math.min(r,q),s+c,a.e)},
ah:function ah(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hy:function hy(a,b,c,d){var _=this
_.a=$
_.b=10
_.c=16
_.d=3
_.f=_.e=$
_.r=null
_.Q=_.z=_.y=_.x=_.w=$
_.as=a
_.at=b
_.ax=c
_.ay=d
_.CW=_.ch=$},
ad(a,b){return new A.hA(a,new Uint8Array(b))},
hA:function hA(a,b){this.a=0
this.b=a
this.c=b},
hV:function hV(){},
b5:function b5(a,b){this.a=a
this.b=b},
vj(){var t,s,r={}
r.a=A.j([],u.g)
t=v.G.self
r=new A.lY(r)
if(typeof r=="function")A.a1(A.bq("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.tW,r)
s[$.n2()]=r
t.onmessage=s},
lY:function lY(a){this.a=a},
lX:function lX(){},
rq(a){throw A.f(A.by("Uint64List not supported on the web."))},
nq(a){var t=a.BYTES_PER_ELEMENT,s=A.aS(0,null,B.a.a_(a.byteLength,t))
return J.nf(B.d.gt(a),a.byteOffset+0*t,s*t)},
qN(a,b,c){return J.m9(a,b,c)},
kw(a,b,c){var t=a.BYTES_PER_ELEMENT
c=A.aS(b,c,B.a.a_(a.byteLength,t))
return J.H(B.d.gt(a),a.byteOffset+b*t,(c-b)*t)},
op(a,b,c){return J.aG(a,b,c)},
qE(a){return J.ng(a,0,null)},
qF(a){return a.mr(0,0,null)},
tW(a,b,c){u.Z.a(a)
if(A.l(c)>=1)return a.$1(b)
return a.$0()},
uN(a){var t,s=a.c
try{if(A.u7(a,s)){t=A.mb("Invalid gzip header checksum")
throw A.f(t)}}finally{a.c=A.l(s)}},
u7(a,b){var t,s,r,q,p,o,n,m,l
if(a.gq(0)<10)return!1
if(a.F()!==31||a.F()!==139||a.F()!==8)return!1
t=a.F()
if((t&2)===0)return!1
a.b7(0,6)
if((t&4)!==0){if(a.gq(0)<2)return!1
s=(a.F()|a.F()<<8)>>>0
if(a.gq(0)<s)return!1
a.b7(0,s)}for(r=0;r<2;++r)if((t&B.eC[r])!==0)for(;;){q=a.c
p=a.d
p===$&&A.c()
if(q<p){p=a.b
p.toString
a.c=q+1
if(!(q>=0&&q<p.length))return A.a(p,q)
q=p[q]!==0}else q=!1
if(!q)break}if(a.gq(0)<2)return!1
o=a.c
q=a.F()
p=a.F()
a.c=b
for(n=o-b,m=0;n>0;){l=Math.min(n,8192)
m=A.bb(a.ey(l<8192?l:8192).Y(),m)
n-=l}return(m&65535)!==(q|p<<8)>>>0},
p8(a,b){var t,s,r,q,p=a.gdD()
try{t=a.gq(a)
q=t
if(typeof q!=="number")return q.hC()
if(q<=0)return
q=t
if(typeof q!=="number")return q.da()
q=q<65536?t:65536
s=new Uint8Array(q)
while(!a.gel()){r=a.hi(s,0,J.av(s))
q=r
if(typeof q!=="number")return q.hC()
if(q<=0)break
b.d3(s,r)}}finally{a.dK(p)}},
v6(a){var t=A.pe(a.a9(a.gq(0)).Y(),1)
return t},
pe(a,b){var t=A.tL(a,b)
return t},
tL(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=b&65535,f=b>>>16,e=a.length
for(t=e,s=0;t>0;){r=t<3800?t:3800
t-=r
q=s+r
p=q-8
for(;s<=p;g=h){if(!(s>=0&&s<e))return A.a(a,s)
g+=a[s]
o=s+1
if(!(o<e))return A.a(a,o)
n=g+a[o]
o=s+2
if(!(o<e))return A.a(a,o)
m=n+a[o]
o=s+3
if(!(o<e))return A.a(a,o)
l=m+a[o]
o=s+4
if(!(o<e))return A.a(a,o)
k=l+a[o]
o=s+5
if(!(o<e))return A.a(a,o)
j=k+a[o]
o=s+6
if(!(o<e))return A.a(a,o)
i=j+a[o]
o=s+7
if(!(o<e))return A.a(a,o)
h=i+a[o]
f=f+g+n+m+l+k+j+i+h
s+=8}for(;s<q;++s){if(!(s>=0&&s<e))return A.a(a,s)
g+=a[s]
f+=g}g=B.a.T(g,65521)
f=B.a.T(f,65521)}return(f<<16|g)>>>0},
bb(a,b){var t,s,r,q
if(u.D.b(a)&&a.length>=32)return A.tZ(a,b)
t=J.a3(a)
s=t.gq(a)
b^=4294967295
for(r=0;s>=8;){q=r+1
b=B.G[(b^t.h(a,r))&255]^b>>>8
r=q+1
b=B.G[(b^t.h(a,q))&255]^b>>>8
q=r+1
b=B.G[(b^t.h(a,r))&255]^b>>>8
r=q+1
b=B.G[(b^t.h(a,q))&255]^b>>>8
q=r+1
b=B.G[(b^t.h(a,r))&255]^b>>>8
r=q+1
b=B.G[(b^t.h(a,q))&255]^b>>>8
q=r+1
b=B.G[(b^t.h(a,r))&255]^b>>>8
r=q+1
b=B.G[(b^t.h(a,q))&255]^b>>>8
s-=8}if(s>0)do{q=r+1
b=B.G[(b^t.h(a,r))&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
tV(a){var t,s,r,q,p,o,n,m=new Uint32Array(8192)
for(t=0;t<256;++t){s=a[t]
if(!(t<8192))return A.a(m,t)
m[t]=s}for(r=1;r<32;++r)for(s=(r-1)*256,q=r*256,t=0;t<256;++t){p=s+t
if(!(p>=0&&p<8192))return A.a(m,p)
o=m[p]
p=q+t
n=m[o&255]
if(!(p<8192))return A.a(m,p)
m[p]=(o>>>8^n)>>>0}return m},
tZ(c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=$.p_
if(c6==null)c6=$.p_=A.tV(B.G)
t=c7.length
s=J.nf(B.d.gt(c7),c7.byteOffset,t)
r=c8^4294967295
q=t-32
for(p=0;p<=q;){o=r^s.getUint32(p,!0)
n=s.getUint32(p+4,!0)
m=s.getUint32(p+8,!0)
l=s.getUint32(p+12,!0)
k=s.getUint32(p+16,!0)
j=s.getUint32(p+20,!0)
i=s.getUint32(p+24,!0)
h=s.getUint32(p+28,!0)
g=c6[7936+(o&255)]
f=c6[7680+(o>>>8&255)]
e=c6[7424+(o>>>16&255)]
d=7168+(o>>>24)
if(!(d<8192))return A.a(c6,d)
d=c6[d]
c=c6[6912+(n&255)]
b=c6[6656+(n>>>8&255)]
a=c6[6400+(n>>>16&255)]
a0=6144+(n>>>24)
if(!(a0<8192))return A.a(c6,a0)
a0=c6[a0]
a1=c6[5888+(m&255)]
a2=c6[5632+(m>>>8&255)]
a3=c6[5376+(m>>>16&255)]
a4=5120+(m>>>24)
if(!(a4<8192))return A.a(c6,a4)
a4=c6[a4]
a5=c6[4864+(l&255)]
a6=c6[4608+(l>>>8&255)]
a7=c6[4352+(l>>>16&255)]
a8=4096+(l>>>24)
if(!(a8<8192))return A.a(c6,a8)
a8=c6[a8]
a9=c6[3840+(k&255)]
b0=c6[3584+(k>>>8&255)]
b1=c6[3328+(k>>>16&255)]
b2=3072+(k>>>24)
if(!(b2<8192))return A.a(c6,b2)
b2=c6[b2]
b3=c6[2816+(j&255)]
b4=c6[2560+(j>>>8&255)]
b5=c6[2304+(j>>>16&255)]
b6=2048+(j>>>24)
if(!(b6<8192))return A.a(c6,b6)
b6=c6[b6]
b7=c6[1792+(i&255)]
b8=c6[1536+(i>>>8&255)]
b9=c6[1280+(i>>>16&255)]
c0=1024+(i>>>24)
if(!(c0<8192))return A.a(c6,c0)
c0=c6[c0]
c1=c6[768+(h&255)]
c2=c6[512+(h>>>8&255)]
c3=c6[256+(h>>>16&255)]
c4=h>>>24
if(!(c4<8192))return A.a(c6,c4)
r=g^f^e^d^c^b^a^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c6[c4]
p+=32}for(;p<t;p=c5){c5=p+1
r=c6[(r^c7[p])&255]^r>>>8}return(r^4294967295)>>>0},
pt(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=u.N,a0=u.i,a1=A.E(a,a0)
for(t=u.av,s=t.a(a2.h(0,"settings")).gcU(),s=s.gG(s);s.E();){r=s.gI()
q=A.ch(r.b)
if(!isFinite(q)||Math.abs(q)>360)throw A.f(B.ay)
a1.i(0,A.S(r.a),q)}p=A.e9(a1,null,null)
p.d=A.lv(a2.h(0,"name"))
s=!a3
if(s&&a2.h(0,"surface")!=null){r=B.av.bM(A.S(a2.h(0,"surface")))
p.e=r
if(r.length!==409600)throw A.f(B.ay)}if(a2.h(0,"mask")!=null){p.c=B.av.bM(A.S(a2.h(0,"mask")))
o=A.pk(p)
if(p.h(0,"\ub9e4\ud2b8 \uc5f4")===0)r=p.c.length!==102400
else{r=!0
if(o>=128)if(o<=1536){n=p.c.length
if(B.a.T(n,32*o)===0){r=B.a.a_(n,o)
r=r<128||r>1536}}}if(r)throw A.f(B.ay)}for(r=u.R,n=J.bo(r.a(a2.h(0,"brush"))),m=p.b;n.E();){l=n.gI()
k=J.a3(l)
j=B.b.p(A.ch(k.h(l,0)),0,1)
i=B.b.p(A.ch(k.h(l,1)),0,1)
B.c.D(m,new A.fw([B.b.p(B.b.p(A.ch(k.h(l,2)),0,1),0.0025,0.18),B.a.p(A.l(k.h(l,3)),0,3),j,i]))}if(s){p.f=A.lv(a2.h(0,"cut"))
s=a2.h(0,"photos")
s=J.bo(r.a(s==null?[]:s))
n=p.x
while(s.E()){h=s.gI()
m=J.a3(h)
g=B.av.bM(A.S(m.h(h,"data")))
f=A.E(a,a0)
for(k=t.a(m.h(h,"values")).gcU(),k=k.gG(k);k.E();){j=k.gI()
e=A.S(j.a)
A:{if("\ud06c\uae30"===e){i=B.ke
break A}if("\uac00\ub85c"===e||"\uc138\ub85c"===e){i=B.kh
break A}if("\ub178\ucd9c"===e){i=B.kg
break A}if("\ubd88\ud22c\uba85\ub3c4"===e){i=B.kd
break A}if("\ub4a4"===e||"\uc228\uae40"===e||"\ucc44\uc6b0\uae30"===e){i=B.kc
break A}i=B.kf
break A}f.i(0,e,B.b.p(A.ch(j.b),i.a,i.b))}A.S(m.h(h,"name"))
d=A.pc(g)
c=d==null?null:d.b2(g,0)
if(c==null)A.a1(B.b8)
B.c.D(n,new A.c8(A.lF(c).h3(B.f,4),f))}for(a=J.bo(r.a(a2.h(0,"layers"))),a0=u.ea,t=p.y;a.E();){b=A.pt(a0.a(a.gI()),!0)
s=b.d
s.toString
t.i(0,s,b)}}return p},
iy(a,b){var t
if(b<0)b=-b
if(b>=a)b=a-(b-a)-1
if(b<0)t=0
else t=b
return t},
v5(a,b){var t,s,r,q,p,o,n
if(b<=0)return a
if($.mO.aa(b)){t=$.mO.h(0,b)
t.toString
s=t}else{r=b*0.6666666666666666
q=2*r*r
t=A.O(2*b+1,0,!1,u.q)
s=new A.hX(t,b)
for(p=-b,o=0;p<=b;++p){n=Math.exp(-(p*p)/q)
o+=n
B.c.i(t,p+b,n)}s.hD(1/o)
$.mO.i(0,b,s)}return A.vA(a,s,!1,null,B.cR)},
vA(a,b,c,d,e){var t,s,r,q,p,o
if(a.gaY())a=a.ls(a.gaz())
for(t=a.gac(),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
p=A.tY(q,b)||A.tX(q,b)
if(p)continue
o=A.aM(q,!0,!1)
b.ll(q,o,d,e)
b.fR(o,q,!1,d,e)}return a},
tY(a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a5.b,a2=a4.gW(),a3=a4.gN()
if(a4.gM()!==B.f||a2<2||a3<2)return!1
t=a4.a
s=J.G(t.gt(t))
t=a4.a
r=t.c
q=t.gaq()
t=2*a1
p=t+1
o=new Float64Array(p)
for(n=a5.a,m=n.length,l=0;l<p;++l){if(!(l<m))return A.a(n,l)
k=n[l]
if(!(l<p))return A.a(o,l)
o[l]=k}t=a2+t
j=new Int32Array(t)
for(i=-a1,n=a2+a1;i<n;++i){m=i+a1
k=A.iy(a2,i)
if(!(m>=0&&m<t))return A.a(j,m)
j[m]=k*r}h=new Uint8Array(t*r)
g=new Uint8Array(p*q)
f=new Float64Array(q)
e=new Int32Array(p)
for(d=a3-1,c=0,b=0;b<a3;++b){a=b+a1
a=a<a3?a:d
for(;c<=a;++c){A.up(s,c*q,h,j,r)
A.u2(h,g,B.a.T(c,p)*q,q,r,o,f)}for(a0=0;a0<p;++a0){t=B.a.T(A.iy(a3,b+a0-a1),p)
if(!(a0<p))return A.a(e,a0)
e[a0]=t*q}A.u1(g,e,s,b*q,q,o,f)}return!0},
up(a,b,c,d,e){var t,s,r,q,p,o,n,m,l
for(t=d.length,s=a.length,r=c.$flags|0,q=0,p=0;q<t;++q){o=b+d[q]
for(n=0;n<e;++n,p=m){m=p+1
l=o+n
if(!(l>=0&&l<s))return A.a(a,l)
l=a[l]
r&2&&A.b(c)
if(!(p>=0&&p<c.length))return A.a(c,p)
c[p]=l}}},
u2(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k,j=f.length
if(0>=j)return A.a(f,0)
t=f[0]
for(s=a.length,r=g.$flags|0,q=0;q<d;++q){if(!(q<s))return A.a(a,q)
p=a[q]
r&2&&A.b(g)
if(!(q<g.length))return A.a(g,q)
g[q]=t*p}for(p=g.length,o=1;o<j;++o){n=f[o]
m=o*e
for(q=0;q<d;++q){if(!(q<p))return A.a(g,q)
l=g[q]
k=m+q
if(!(k>=0&&k<s))return A.a(a,k)
k=a[k]
r&2&&A.b(g)
g[q]=l+n*k}}for(j=b.$flags|0,q=0;q<d;++q){s=c+q
if(!(q<p))return A.a(g,q)
r=B.b.j(g[q])
j&2&&A.b(b)
if(!(s>=0&&s<b.length))return A.a(b,s)
b[s]=r}},
u1(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k,j,i,h=f.length
if(0>=h)return A.a(f,0)
t=f[0]
s=b.length
if(0>=s)return A.a(b,0)
r=b[0]
for(q=a.length,p=g.$flags|0,o=0;o<e;++o){n=r+o
if(!(n>=0&&n<q))return A.a(a,n)
n=a[n]
p&2&&A.b(g)
if(!(o<g.length))return A.a(g,o)
g[o]=t*n}for(n=g.length,m=1;m<h;++m){l=f[m]
if(!(m<s))return A.a(b,m)
k=b[m]
for(o=0;o<e;++o){if(!(o<n))return A.a(g,o)
j=g[o]
i=k+o
if(!(i>=0&&i<q))return A.a(a,i)
i=a[i]
p&2&&A.b(g)
g[o]=j+l*i}}for(h=c.$flags|0,o=0;o<e;++o){s=d+o
if(!(o<n))return A.a(g,o)
q=B.b.j(g[o])
h&2&&A.b(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=q}},
tX(b7,b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b8.b,b5=b7.gW(),b6=b7.gN()
if(b7.gM()!==B.D||b7.gaY()||b5<2||b6<2)return!1
t=b7.a
t.toString
s=u.or.a(t).d
r=b7.gaz()
q=b5*r
t=2*b4
p=t+1
o=new Float64Array(p)
for(n=b8.a,m=n.length,l=0;l<p;++l){if(!(l<m))return A.a(n,l)
k=n[l]
if(!(l<p))return A.a(o,l)
o[l]=k}t=b5+t
j=new Int32Array(t)
for(i=-b4,n=b5+b4;i<n;++i){m=i+b4
k=A.iy(b5,i)
if(!(m>=0&&m<t))return A.a(j,m)
j[m]=k*r}n=t*r
h=new Float32Array(n)
m=p*q
g=new Float32Array(m)
f=new Float64Array(q)
e=new Int32Array(p)
for(k=s.$flags|0,d=s.length,c=b6-1,b=0,a=0;a<b6;++a){a0=a+b4
a0=a0<b6?a0:c
for(;b<=a0;++b){a1=b*q
for(i=0,l=0;i<t;++i){if(!(i<t))return A.a(j,i)
a2=a1+j[i]
for(a3=0;a3<r;++a3,l=a4){a4=l+1
a5=a2+a3
if(!(a5>=0&&a5<d))return A.a(s,a5)
a5=s[a5]
if(!(l>=0&&l<n))return A.a(h,l)
h[l]=a5}}a6=B.a.T(b,p)*q
if(0>=p)return A.a(o,0)
a7=o[0]
for(l=0;l<q;++l){if(!(l<n))return A.a(h,l)
a5=h[l]
if(!(l<q))return A.a(f,l)
f[l]=a7*a5}for(a8=1;a8<p;++a8){a9=o[a8]
b0=a8*r
for(l=0;l<q;++l){a5=f[l]
b1=b0+l
if(!(b1>=0&&b1<n))return A.a(h,b1)
b1=h[b1]
if(!(l<q))return A.a(f,l)
f[l]=a5+a9*b1}}for(l=0;l<q;++l){a5=a6+l
b1=f[l]
if(!(a5>=0&&a5<m))return A.a(g,a5)
g[a5]=b1}}for(a8=0;a8<p;++a8){a5=B.a.T(A.iy(b6,a+a8-b4),p)
if(!(a8<p))return A.a(e,a8)
e[a8]=a5*q}if(0>=p)return A.a(o,0)
a7=o[0]
if(0>=p)return A.a(e,0)
b2=e[0]
for(l=0;l<q;++l){a5=b2+l
if(!(a5>=0&&a5<m))return A.a(g,a5)
a5=g[a5]
if(!(l<q))return A.a(f,l)
f[l]=a7*a5}for(a8=1;a8<p;++a8){a9=o[a8]
a6=e[a8]
for(l=0;l<q;++l){a5=f[l]
b1=a6+l
if(!(b1>=0&&b1<m))return A.a(g,b1)
b1=g[b1]
if(!(l<q))return A.a(f,l)
f[l]=a5+a9*b1}}b3=a*q
for(l=0;l<q;++l){a5=b3+l
b1=f[l]
k&2&&A.b(s)
if(!(a5>=0&&a5<d))return A.a(s,a5)
s[a5]=b1}}return!0},
lH(a){if(a.gW()<1||a.gN()<1||a.a==null)throw A.f(A.m("Cannot encode an empty image"))},
P(a,b){var t,s,r
try{s=a.$0()
return s}catch(r){t=A.d7(r)
if(t instanceof A.h9)throw r
throw A.f(A.m("Invalid image data: "+A.C(t)))}},
qB(a5,a6,a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=b1<16384,a4=a7>a9?a9:a7
for(t=1;t<=a4;)t=t<<1>>>0
t=t>>>1
s=t>>>1
r=A.j([0,0],u.t)
for(q=a5.length,p=t,t=s;t>=1;p=t,t=s){o=a6+b0*(a9-p)
n=b0*t
m=b0*p
l=a8*t
k=a8*p
for(j=(a7&t)>>>0!==0,i=a8*(a7-p),h=a6;h<=o;h+=m){g=h+i
for(f=h;f<=g;f+=k){e=f+l
d=f+n
c=d+l
if(a3){if(!(f>=0&&f<q))return A.a(a5,f)
b=a5[f]
if(!(d>=0&&d<q))return A.a(a5,d)
A.ef(b,a5[d],r)
a=r[0]
a0=r[1]
if(!(e>=0&&e<q))return A.a(a5,e)
b=a5[e]
if(!(c>=0&&c<q))return A.a(a5,c)
A.ef(b,a5[c],r)
a1=r[0]
a2=r[1]
A.ef(a,a1,r)
b=r[0]
a5.$flags&2&&A.b(a5)
a5[f]=b
a5[e]=r[1]
A.ef(a0,a2,r)
b=r[0]
a5.$flags&2&&A.b(a5)
a5[d]=b
a5[c]=r[1]}else{if(!(f>=0&&f<q))return A.a(a5,f)
b=a5[f]
if(!(d>=0&&d<q))return A.a(a5,d)
A.eg(b,a5[d],r)
a=r[0]
a0=r[1]
if(!(e>=0&&e<q))return A.a(a5,e)
b=a5[e]
if(!(c>=0&&c<q))return A.a(a5,c)
A.eg(b,a5[c],r)
a1=r[0]
a2=r[1]
A.eg(a,a1,r)
b=r[0]
a5.$flags&2&&A.b(a5)
a5[f]=b
a5[e]=r[1]
A.eg(a0,a2,r)
b=r[0]
a5.$flags&2&&A.b(a5)
a5[d]=b
a5[c]=r[1]}}if(j){d=f+n
if(a3){if(!(f>=0&&f<q))return A.a(a5,f)
b=a5[f]
if(!(d>=0&&d<q))return A.a(a5,d)
A.ef(b,a5[d],r)
a=r[0]
b=r[1]
a5.$flags&2&&A.b(a5)
a5[d]=b}else{if(!(f>=0&&f<q))return A.a(a5,f)
b=a5[f]
if(!(d>=0&&d<q))return A.a(a5,d)
A.eg(b,a5[d],r)
a=r[0]
b=r[1]
a5.$flags&2&&A.b(a5)
a5[d]=b}a5.$flags&2&&A.b(a5)
if(!(f>=0&&f<q))return A.a(a5,f)
a5[f]=a}}if((a9&t)>>>0!==0){g=h+i
for(f=h;f<=g;f+=k){e=f+l
if(a3){if(!(f>=0&&f<q))return A.a(a5,f)
j=a5[f]
if(!(e>=0&&e<q))return A.a(a5,e)
A.ef(j,a5[e],r)
a=r[0]
j=r[1]
a5.$flags&2&&A.b(a5)
a5[e]=j}else{if(!(f>=0&&f<q))return A.a(a5,f)
j=a5[f]
if(!(e>=0&&e<q))return A.a(a5,e)
A.eg(j,a5[e],r)
a=r[0]
j=r[1]
a5.$flags&2&&A.b(a5)
a5[e]=j}a5.$flags&2&&A.b(a5)
if(!(f>=0&&f<q))return A.a(a5,f)
a5[f]=a}}s=t>>>1}},
ef(a,b,c){var t,s,r,q,p=$.at()
p.$flags&2&&A.b(p)
p[0]=a
t=$.aE()
if(0>=t.length)return A.a(t,0)
s=t[0]
p[0]=b
r=t[0]
q=s+(r&1)+B.a.k(r,1)
B.c.i(c,0,q)
B.c.i(c,1,q-r)},
eg(a,b,c){var t=a-B.a.k(b,1)&65535
B.c.i(c,1,t)
B.c.i(c,0,b+t-32768&65535)},
pc(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=268435456,f=A.nS(h)
if(f.aN(a))return f
t=A.oe(h)
if(t.aN(a))return t
s=new A.j9(g)
if(s.aN(a))return s
r=new A.kW(g)
if(r.aN(a))return r
q=new A.ko(g)
if(q.fm(A.x(a,!1,h,0),!0)!=null)return q
p=new A.k5(g)
if(p.aN(a))return p
if(A.qA(a))return new A.j1(g)
o=A.qd(!1,h)
if(o.aN(a))return o
n=A.O(A.qY(h),h,!1,u.jv)
m=new A.k_(new A.eE(n,u.p8),g)
if(m.aN(a))return m
l=new A.kj(g)
k=A.x(a,!1,h,0)
n=l.a=new A.f9(B.ap)
n.bR(k)
if(n.hb())return l
j=new A.je(g)
if(j.aN(a))return j
i=new A.kc(g)
if(i.aN(a))return i
return h},
pa(a,b){return new A.jX(B.k7,b,null).cT(a,!1)},
vr(b2,b3,b4,b5,b6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
if($.mM==null){t=new Uint8Array(768)
for(s=0;s<256;++s){r=256+s
if(!(r<768))return A.a(t,r)
t[r]=s}for(s=256;s<512;++s){r=256+s
if(!(r<768))return A.a(t,r)
t[r]=255}$.mM=t}for(r=b3.length,q=b6.$flags|0,s=0;s<64;++s){p=b4+s
if(!(p<r))return A.a(b3,p)
p=b3[p]
o=b2[s]
q&2&&A.b(b6)
if(!(s<64))return A.a(b6,s)
b6[s]=p*o}for(n=0,s=0;s<8;++s,n+=8){r=1+n
if(!(r<64))return A.a(b6,r)
p=b6[r]
o=!1
if(p===0){m=2+n
if(!(m<64))return A.a(b6,m)
if(b6[m]===0){m=3+n
if(!(m<64))return A.a(b6,m)
if(b6[m]===0){m=4+n
if(!(m<64))return A.a(b6,m)
if(b6[m]===0){m=5+n
if(!(m<64))return A.a(b6,m)
if(b6[m]===0){m=6+n
if(!(m<64))return A.a(b6,m)
if(b6[m]===0){o=7+n
if(!(o<64))return A.a(b6,o)
o=b6[o]===0}}}}}}if(o){if(!(n<64))return A.a(b6,n)
r=B.a.k(5793*b6[n]+512,10)
l=(r&2147483647)-((r&2147483648)>>>0)
q&2&&A.b(b6)
if(!(n<64))return A.a(b6,n)
b6[n]=l
r=n+1
if(!(r<64))return A.a(b6,r)
b6[r]=l
r=n+2
if(!(r<64))return A.a(b6,r)
b6[r]=l
r=n+3
if(!(r<64))return A.a(b6,r)
b6[r]=l
r=n+4
if(!(r<64))return A.a(b6,r)
b6[r]=l
r=n+5
if(!(r<64))return A.a(b6,r)
b6[r]=l
r=n+6
if(!(r<64))return A.a(b6,r)
b6[r]=l
r=n+7
if(!(r<64))return A.a(b6,r)
b6[r]=l
continue}if(!(n<64))return A.a(b6,n)
o=B.a.k(5793*b6[n]+128,8)
k=(o&2147483647)-((o&2147483648)>>>0)
o=4+n
if(!(o<64))return A.a(b6,o)
m=B.a.k(5793*b6[o]+128,8)
j=(m&2147483647)-((m&2147483648)>>>0)
m=2+n
if(!(m<64))return A.a(b6,m)
i=b6[m]
h=6+n
if(!(h<64))return A.a(b6,h)
g=b6[h]
f=7+n
if(!(f<64))return A.a(b6,f)
e=b6[f]
d=B.a.k(2896*(p-e)+128,8)
c=(d&2147483647)-((d&2147483648)>>>0)
e=B.a.k(2896*(p+e)+128,8)
b=(e&2147483647)-((e&2147483648)>>>0)
e=3+n
if(!(e<64))return A.a(b6,e)
p=b6[e]<<4
a=(p&2147483647)-((p&2147483648)>>>0)
p=5+n
if(!(p<64))return A.a(b6,p)
d=b6[p]<<4
a0=(d&2147483647)-((d&2147483648)>>>0)
d=B.a.k(k-j+1,1)
l=(d&2147483647)-((d&2147483648)>>>0)
d=B.a.k(k+j+1,1)
k=(d&2147483647)-((d&2147483648)>>>0)
d=B.a.k(i*3784+g*1567+128,8)
d=(d&2147483647)-((d&2147483648)>>>0)
a1=B.a.k(i*1567-g*3784+128,8)
i=(a1&2147483647)-((a1&2147483648)>>>0)
a1=B.a.k(c-a0+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
a2=B.a.k(c+a0+1,1)
c=(a2&2147483647)-((a2&2147483648)>>>0)
a2=B.a.k(b+a+1,1)
a2=(a2&2147483647)-((a2&2147483648)>>>0)
a3=B.a.k(b-a+1,1)
a=(a3&2147483647)-((a3&2147483648)>>>0)
a3=B.a.k(k-d+1,1)
a3=(a3&2147483647)-((a3&2147483648)>>>0)
d=B.a.k(k+d+1,1)
k=(d&2147483647)-((d&2147483648)>>>0)
d=B.a.k(l-i+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a4=B.a.k(l+i+1,1)
j=(a4&2147483647)-((a4&2147483648)>>>0)
a4=B.a.k(c*2276+a2*3406+2048,12)
l=(a4&2147483647)-((a4&2147483648)>>>0)
a2=B.a.k(c*3406-a2*2276+2048,12)
c=(a2&2147483647)-((a2&2147483648)>>>0)
a2=B.a.k(a*799+a1*4017+2048,12)
a2=(a2&2147483647)-((a2&2147483648)>>>0)
a1=B.a.k(a*4017-a1*799+2048,12)
a=(a1&2147483647)-((a1&2147483648)>>>0)
q&2&&A.b(b6)
if(!(n<64))return A.a(b6,n)
b6[n]=k+l
if(!(f<64))return A.a(b6,f)
b6[f]=k-l
if(!(r<64))return A.a(b6,r)
b6[r]=j+a2
if(!(h<64))return A.a(b6,h)
b6[h]=j-a2
if(!(m<64))return A.a(b6,m)
b6[m]=d+a
if(!(p<64))return A.a(b6,p)
b6[p]=d-a
if(!(e<64))return A.a(b6,e)
b6[e]=a3+c
if(!(o<64))return A.a(b6,o)
b6[o]=a3-c}for(s=0;s<8;++s){a5=8+s
a6=16+s
a7=24+s
a8=32+s
a9=40+s
b0=48+s
b1=56+s
r=b6[a5]
if(r===0&&b6[a6]===0&&b6[a7]===0&&b6[a8]===0&&b6[a9]===0&&b6[b0]===0&&b6[b1]===0){r=B.a.k(5793*b6[s]+8192,14)
l=(r&2147483647)-((r&2147483648)>>>0)
q&2&&A.b(b6)
if(!(s<64))return A.a(b6,s)
b6[s]=l
if(!(a5<64))return A.a(b6,a5)
b6[a5]=l
if(!(a6<64))return A.a(b6,a6)
b6[a6]=l
if(!(a7<64))return A.a(b6,a7)
b6[a7]=l
if(!(a8<64))return A.a(b6,a8)
b6[a8]=l
if(!(a9<64))return A.a(b6,a9)
b6[a9]=l
if(!(b0<64))return A.a(b6,b0)
b6[b0]=l
if(!(b1<64))return A.a(b6,b1)
b6[b1]=l
continue}p=B.a.k(5793*b6[s]+2048,12)
k=(p&2147483647)-((p&2147483648)>>>0)
p=B.a.k(5793*b6[a8]+2048,12)
j=(p&2147483647)-((p&2147483648)>>>0)
i=b6[a6]
g=b6[b0]
p=b6[b1]
o=B.a.k(2896*(r-p)+2048,12)
c=(o&2147483647)-((o&2147483648)>>>0)
p=B.a.k(2896*(r+p)+2048,12)
b=(p&2147483647)-((p&2147483648)>>>0)
a=b6[a7]
a0=b6[a9]
p=B.a.k(k-j+1,1)
l=(p&2147483647)-((p&2147483648)>>>0)
p=B.a.k(k+j+1,1)
k=(p&2147483647)-((p&2147483648)>>>0)
p=B.a.k(i*3784+g*1567+2048,12)
r=(p&2147483647)-((p&2147483648)>>>0)
p=B.a.k(i*1567-g*3784+2048,12)
i=(p&2147483647)-((p&2147483648)>>>0)
p=B.a.k(c-a0+1,1)
p=(p&2147483647)-((p&2147483648)>>>0)
o=B.a.k(c+a0+1,1)
c=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.k(b+a+1,1)
o=(o&2147483647)-((o&2147483648)>>>0)
m=B.a.k(b-a+1,1)
a=(m&2147483647)-((m&2147483648)>>>0)
m=B.a.k(k-r+1,1)
m=(m&2147483647)-((m&2147483648)>>>0)
r=B.a.k(k+r+1,1)
k=(r&2147483647)-((r&2147483648)>>>0)
r=B.a.k(l-i+1,1)
r=(r&2147483647)-((r&2147483648)>>>0)
h=B.a.k(l+i+1,1)
j=(h&2147483647)-((h&2147483648)>>>0)
h=B.a.k(c*2276+o*3406+2048,12)
l=(h&2147483647)-((h&2147483648)>>>0)
o=B.a.k(c*3406-o*2276+2048,12)
c=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.k(a*799+p*4017+2048,12)
o=(o&2147483647)-((o&2147483648)>>>0)
p=B.a.k(a*4017-p*799+2048,12)
a=(p&2147483647)-((p&2147483648)>>>0)
q&2&&A.b(b6)
if(!(s<64))return A.a(b6,s)
b6[s]=k+l
if(!(b1<64))return A.a(b6,b1)
b6[b1]=k-l
b6[a5]=j+o
b6[b0]=j-o
b6[a6]=r+a
b6[a9]=r-a
b6[a7]=m+c
b6[a8]=m-c}for(r=$.mM,q=b5.$flags|0,s=0;s<64;++s){r.toString
p=B.a.k(b6[s]+8,4)
p=384+((p&2147483647)-((p&2147483648)>>>0))
if(!(p>=0&&p<768))return A.a(r,p)
p=r[p]
q&2&&A.b(b5)
if(!(s<64))return A.a(b5,s)
b5[s]=p}},
ci(a,b){return(a&65535)*b+((a>>>16)*b&65535)*65536>>>0},
vm(d4,d5,d6,d7,d8,d9,e0,e1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=e1.a,c9=e1.b,d0=e1.c,d1=d4.b,d2=d1.length,d3=d2<=5
for(t=0;t<d2;++t){s=d1[t]
d3=d3&&s>=1&&s<c8}r=d6.length
if(r<c8||d7.length<c8||d8.length<c8||d9.length<c8||d4.a.length!==c8||d5.ghc().length<=4095||!d3)throw A.f(A.bq("optimalCover needs "+c8+" of every array"))
q=c8+1
p=new Float64Array(q)
B.l.a7(p,1,q,1/0)
o=new Uint16Array(q)
n=new Uint8Array(q)
m=d5.ghc()
l=d4.a
k=new Float64Array(d2)
for(j=d5.e,i=j.length,t=0;t<d2;++t){h=A.fF(e0,d1[t])
g=A.n_(h)
f=A.fG(h)
if(!(f>=0&&f<i))return A.a(j,f)
f=j[f]
if(!(t<d2))return A.a(k,t)
k[t]=f+g.a}e=new Int32Array(d2)
d=1+d2
for(f=m.length,c=d7.length,b=d8.length,a=d9.length,a0=l.length,a1=d5.a,a2=a1.length,a3=d5.b,a4=a3.length,a5=d5.c,a6=a5.length,a7=d5.d,a8=a7.length,a9=0;a9<c8;a9=b6){b0=p[a9]
if(!(a9<c))return A.a(d7,a9)
b1=d7[a9]
if(!(b1<a2))return A.a(a1,b1)
b1=a1[b1]
if(!(a9<r))return A.a(d6,a9)
b2=d6[a9]
if(!(b2<a4))return A.a(a3,b2)
b2=a3[b2]
if(!(a9<b))return A.a(d8,a9)
b3=d8[a9]
if(!(b3<a6))return A.a(a5,b3)
b3=a5[b3]
if(!(a9<a))return A.a(d9,a9)
b4=d9[a9]
if(!(b4<a8))return A.a(a7,b4)
b5=b0+(b1+b2+b3+a7[b4])
b6=a9+1
if(b5<p[b6]){if(!(b6<q))return A.a(p,b6)
p[b6]=b5
if(!(b6<q))return A.a(o,b6)
o[b6]=1}for(b7=0;b7<d;++b7){if(b7===0){if(!(a9<a0))return A.a(l,a9)
b8=l[a9]
b9=b8&4095
if(b9<3)continue
h=A.fF(e0,b8>>>12)
g=A.n_(h)
b1=A.fG(h)
if(!(b1>=0&&b1<i))return A.a(j,b1)
c0=b0+(j[b1]+g.a)}else{t=b7-1
if(!(t>=0))return A.a(d1,t)
s=d1[t]
if(a9<s)continue
if(e[t]<=a9){b1=d7[a9]
b2=a9-s
if(!(b2>=0&&b2<c))return A.a(d7,b2)
b3=!0
if(b1===d7[b2]){b1=d6[a9]
if(!(b2<r))return A.a(d6,b2)
if(b1===d6[b2]){b1=d8[a9]
if(!(b2<b))return A.a(d8,b2)
if(b1===d8[b2]){b1=d9[a9]
if(!(b2<a))return A.a(d9,b2)
b2=b1!==d9[b2]
b1=b2}else b1=b3}else b1=b3}else b1=b3
if(b1)continue
c1=b6
for(;;){b1=!1
if(c1<c8){if(!(c1<c))return A.a(d7,c1)
b2=d7[c1]
b3=c1-s
if(!(b3>=0&&b3<c))return A.a(d7,b3)
if(b2===d7[b3]){if(!(c1<r))return A.a(d6,c1)
b2=d6[c1]
if(!(b3<r))return A.a(d6,b3)
if(b2===d6[b3]){if(!(c1<b))return A.a(d8,c1)
b2=d8[c1]
if(!(b3<b))return A.a(d8,b3)
if(b2===d8[b3]){if(!(c1<a))return A.a(d9,c1)
b1=d9[c1]
if(!(b3<a))return A.a(d9,b3)
b3=b1===d9[b3]
b1=b3}}}}if(!b1)break;++c1}if(!(t<d2))return A.a(e,t)
e[t]=c1}c2=e[t]-a9
b9=c2>4095?4095:c2
if(b9<3)continue
c0=b0+k[t]}c3=b9<16?b9:16
for(c4=3;c4<=c3;++c4){if(!(c4<f))return A.a(m,c4)
t=c0+m[c4]
b1=a9+c4
if(!(b1<q))return A.a(p,b1)
if(t<p[b1]){if(!(b1<q))return A.a(p,b1)
p[b1]=t
if(!(b1<q))return A.a(o,b1)
o[b1]=c4
if(!(b1<q))return A.a(n,b1)
n[b1]=b7}}if(b9>c3){if(!(b9<f))return A.a(m,b9)
t=c0+m[b9]
b1=a9+b9
if(!(b1<q))return A.a(p,b1)
if(t<p[b1]){if(!(b1<q))return A.a(p,b1)
p[b1]=t
if(!(b1<q))return A.a(o,b1)
o[b1]=b9
if(!(b1<q))return A.a(n,b1)
n[b1]=b7}}}}for(r=d0.$flags|0,j=c9.$flags|0,c5=c8;c5>0;c5=c6){if(!(c5<q))return A.a(o,c5)
c4=o[c5]
c6=c5-c4
j&2&&A.b(c9)
if(!(c6>=0&&c6<c9.length))return A.a(c9,c6)
c9[c6]=c4
c7=n[c5]
if(c7===0){if(!(c6<a0))return A.a(l,c6)
i=l[c6]>>>12}else{i=c7-1
if(!(i>=0&&i<d2))return A.a(d1,i)
i=d1[i]}r&2&&A.b(d0)
if(!(c6<d0.length))return A.a(d0,c6)
d0[c6]=i}},
bT(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
oM(a,b,c){var t,s,r,q,p=(a>>>24)+(b>>>24)-(c>>>24)
if(p<0)t=0
else t=p>255?255:p
p=(a>>>16&255)+(b>>>16&255)-(c>>>16&255)
if(p<0)s=0
else s=p>255?255:p
p=(a>>>8&255)+(b>>>8&255)-(c>>>8&255)
if(p<0)r=0
else r=p>255?255:p
p=(a&255)+(b&255)-(c&255)
if(p<0)q=0
else q=p>255?255:p
return(t<<24|s<<16|r<<8|q)>>>0},
oN(a,b,c){var t,s,r,q,p=A.bT(a,b),o=p>>>24
o+=B.a.S(o-(c>>>24),2)
if(o<0)t=0
else t=o>255?255:o
o=p>>>16&255
o+=B.a.S(o-(c>>>16&255),2)
if(o<0)s=0
else s=o>255?255:o
o=p>>>8&255
o+=B.a.S(o-(c>>>8&255),2)
if(o<0)r=0
else r=o>255?255:o
o=p&255
o+=B.a.S(o-(c&255),2)
if(o<0)q=0
else q=o>255?255:o
return(t<<24|s<<16|r<<8|q)>>>0},
lA(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
oY(a,b,c){return A.lA(a>>>24,b>>>24,c>>>24)+A.lA(a>>>16&255,b>>>16&255,c>>>16&255)+A.lA(a>>>8&255,b>>>8&255,c>>>8&255)+A.lA(a&255,b&255,c&255)<=0?a:b},
vq(a,b,c,d,e){switch(a){case 0:return 4278190080
case 1:return b
case 2:return c
case 3:return e
case 4:return d
case 5:return A.bT(A.bT(b,e),c)
case 6:return A.bT(b,d)
case 7:return A.bT(b,c)
case 8:return A.bT(d,c)
case 9:return A.bT(c,e)
case 10:return A.bT(A.bT(b,d),A.bT(c,e))
case 11:return A.oY(c,b,d)
case 12:return A.oM(b,c,d)
default:return A.oN(b,c,d)}},
vz(b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=A.O(b7*b8,11,!1,u.p),b2=new Int32Array(14),b3=new Uint32Array(14)
for(t=b4.length,s=0;s<b8;++s)for(r=s*b7,q=s*b9,p=q+b9,o=0;o<b7;++o){n=o*b9
m=B.a.p(n+b9,0,b5)
l=B.a.p(p,0,b6)
B.q.a7(b2,0,14,0)
k=q===0?1:q
j=n===0?1:n
for(i=k;i<l;++i){h=i*b5
for(g=j;g<m;++g){f=h+g
if(!(f>=0&&f<t))return A.a(b4,f)
e=b4[f]
d=f-1
if(!(d>=0))return A.a(b4,d)
d=b4[d]
c=f-b5
if(!(c>=0&&c<t))return A.a(b4,c)
b=b4[c]
a=c-1
if(!(a>=0))return A.a(b4,a)
a=b4[a];++c
if(!(c<t))return A.a(b4,c)
c=b4[c]
a0=((d^a)>>>1&2139062143)+((d&a)>>>0)
a1=((b^c)>>>1&2139062143)+((b&c)>>>0)
b3[0]=4278190080
b3[1]=d
b3[2]=b
b3[3]=c
b3[4]=a
c=((d^c)>>>1&2139062143)+((d&c)>>>0)
b3[5]=((c^b)>>>1&2139062143)+((c&b)>>>0)
b3[6]=a0
b3[7]=((d^b)>>>1&2139062143)+((d&b)>>>0)
b3[8]=((a^b)>>>1&2139062143)+((a&b)>>>0)
b3[9]=a1
b3[10]=((a0^a1)>>>1&2139062143)+((a0&a1)>>>0)
b3[11]=A.oY(b,d,a)
b3[12]=A.oM(d,b,a)
b3[13]=A.oN(d,b,a)
for(d=e>>>8,c=e>>>16,b=e>>>24,a2=0;a2<14;++a2){a=b2[a2]
a3=b3[a2]
a4=b-(a3>>>24)&255
a5=a4<128?a4:256-a4
a4=c-(a3>>>16)&255
a6=a4<128?a4:256-a4
a4=d-(a3>>>8)&255
a7=a4<128?a4:256-a4
a4=e-a3&255
a3=a4<128?a4:256-a4
if(!(a2<14))return A.a(b2,a2)
b2[a2]=a+(a5+a6+a7+a3)}}}a8=b2[0]
for(a9=0,a2=1;a2<14;++a2){b0=b2[a2]
if(b0<a8){a8=b0
a9=a2}}B.c.i(b1,r+o,a9)}return b1},
uM(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=B.a.geg(a8)-1
for(t=a0.length,s=a9.length,r=a4.$flags|0,q=a1.$flags|0,p=a2.$flags|0,o=a3.$flags|0,n=0;n<a6;++n){m=n*a5
l=B.a.a2(n,a)*a7
for(k=n===0,j=0;j<a5;++j){i=m+j
if(k)if(j===0)h=4278190080
else{g=i-1
if(!(g>=0&&g<t))return A.a(a0,g)
h=a0[g]}else{g=i-a5
if(j===0){if(!(g>=0&&g<t))return A.a(a0,g)
h=a0[g]}else{f=l+B.a.a2(j,a)
if(!(f>=0&&f<s))return A.a(a9,f)
f=a9[f]
e=i-1
if(!(e>=0&&e<t))return A.a(a0,e)
e=a0[e]
if(!(g>=0&&g<t))return A.a(a0,g)
d=a0[g]
c=g-1
if(!(c>=0))return A.a(a0,c)
c=a0[c];++g
if(!(g<t))return A.a(a0,g)
h=A.vq(f,e,d,c,a0[g])}}if(!(i>=0&&i<t))return A.a(a0,i)
b=a0[i]
r&2&&A.b(a4)
if(!(i<a4.length))return A.a(a4,i)
a4[i]=(b>>>24)-(h>>>24)&255
q&2&&A.b(a1)
if(!(i<a1.length))return A.a(a1,i)
a1[i]=(b>>>16)-(h>>>16)&255
p&2&&A.b(a2)
if(!(i<a2.length))return A.a(a2,i)
a2[i]=(b>>>8)-(h>>>8)&255
o&2&&A.b(a3)
if(!(i<a3.length))return A.a(a3,i)
a3[i]=b-h&255}}},
wk(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=b*c,j=A.O(280,0,!1,u.p)
for(t=d.length,s=0;s<t;++s){r=d[s]
if(!(r<280))return A.a(j,r)
B.c.i(j,r,j[r]+1)}q=A.dY(j,280,15)
p=A.dZ(new Int32Array(A.p(q)),280)
a.P(0,1)
A.fI(a,280,q)
a.P(1,1)
a.P(0,1)
a.P(0,1)
a.P(0,1)
a.P(1,1)
a.P(0,1)
a.P(0,1)
a.P(0,1)
a.P(1,1)
a.P(0,1)
a.P(1,1)
a.P(255,8)
a.P(1,1)
a.P(0,1)
a.P(0,1)
a.P(0,1)
for(o=p.length,n=q.length,m=0;m<k;++m){if(!(m<t))return A.a(d,m)
r=d[m]
if(!(r<o))return A.a(p,r)
l=p[r]
if(!(r<n))return A.a(q,r)
a.P(l,q[r])}},
tj(a,b,c,d,e,f){A.tg(f,a,b,c,d,e,!0,f)},
tk(a,b,c,d,e,f){A.th(f,a,b,c,d,e,!0,f)},
ti(a,b,c,d,e,f){A.tf(f,a,b,c,d,e,!0,f)},
dN(a,b,c,d,e){var t,s,r
if(e)for(t=0;t<d;++t){s=J.d(a.a,a.d+t)
r=J.d(b.a,b.d+t)
J.Z(c.a,c.d+t,s+r)}else for(t=0;t<d;++t){s=J.d(a.a,a.d+t)
r=J.d(b.a,b.d+t)
J.Z(c.a,c.d+t,s-r)}},
tg(a,b,c,d,e,f,g,h){var t,s,r=null,q=e*d,p=e+f,o=A.x(a,!1,r,q),n=A.x(h,!1,r,q),m=A.w(g?n:o,r,0)
if(e===0){n.i(0,0,J.d(o.a,o.d))
A.dN(A.w(o,r,1),m,A.w(n,r,1),b-1,g)
m.d+=d
o.d+=d
n.d+=d
e=1}for(t=-d,s=b-1;e<p;){A.dN(o,A.w(m,r,t),n,1,g)
A.dN(A.w(o,r,1),m,A.w(n,r,1),s,g);++e
m.d+=d
o.d+=d
n.d+=d}},
th(a,b,c,d,e,f,g,h){var t=null,s=e*d,r=e+f,q=A.x(a,!1,t,s),p=A.x(h,!1,t,s),o=A.w(g?p:q,t,0)
if(e===0){p.i(0,0,J.d(q.a,q.d))
A.dN(A.w(q,t,1),o,A.w(p,t,1),b-1,g)
q.d+=d
p.d+=d
e=1}else o.d-=d
while(e<r){A.dN(q,o,p,b,g);++e
o.d+=d
q.d+=d
p.d+=d}},
tf(a,b,c,d,e,f,g,h){var t,s,r,q,p,o,n=null,m=e*d,l=e+f,k=A.x(a,!1,n,m),j=A.x(h,!1,n,m),i=A.w(g?j:k,n,0)
if(e===0){j.i(0,0,J.d(k.a,k.d))
A.dN(A.w(k,n,1),i,A.w(j,n,1),b-1,g)
i.d+=d
k.d+=d
j.d+=d
e=1}for(t=-d;e<l;){A.dN(k,A.w(i,n,t),j,1,g)
for(s=1;s<b;++s){r=s-d
q=J.d(i.a,i.d+(s-1))+J.d(i.a,i.d+r)-J.d(i.a,i.d+(r-1))
if((q&4294967040)>>>0===0)p=q
else p=q<0?0:255
r=J.d(k.a,k.d+s)
o=g?p:-p
J.Z(j.a,j.d+s,r+o)}++e
i.d+=d
k.d+=d
j.d+=d}},
ba(a){var t,s,r=a.a
if(r==null)return 0
t=a.gaK()*r.c
if((t&7)!==0)return 0
s=B.a.k(t,3)
return r.gaq()===a.gW()*s?s:0},
vB(a,b,c,d){var t,s,r,q,p,o,n
for(t=a.length,s=a.$flags|0,r=0;r<d;++r){q=b+r
if(!(q>=0&&q<t))return A.a(a,q)
p=a[q]
o=c+r
if(!(o>=0&&o<t))return A.a(a,o)
n=a[o]
s&2&&A.b(a)
a[q]=n
a[o]=p}},
pp(a,b,c,d){var t,s
for(t=b+(c-1)*d,s=b;s<t;s+=d,t-=d)A.vB(a,s,t,d)},
lF(a){var t,s="ifd0"
if(!a.gb3().h(0,s).a.aa(274)||a.gb3().h(0,s).gc0()===1)return A.aM(a,!1,!1)
switch(a.gb3().h(0,s).gc0()){case 2:t=A.lR(A.aM(a,!1,!1))
break
case 3:t=A.v3(A.aM(a,!1,!1),B.d5)
break
case 4:t=A.pd(A.aM(a,!1,!1))
break
case 5:t=A.lR(A.it(a,90,B.F))
break
case 6:t=A.it(a,90,B.F)
break
case 7:t=A.lR(A.it(a,-90,B.F))
break
case 8:t=A.it(a,-90,B.F)
break
default:t=A.aM(a,!1,!1)
break}t.e=A.ed(a.gb3())
t.gb3().h(0,s).sc0(null)
return t},
uT(a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
a3=B.a.j(B.a.p(a3,0,a0.gW()-1))
a4=B.a.j(B.a.p(a4,0,a0.gN()-1))
if(a3+a2>a0.gW())a2=a0.gW()-a3
if(a4+a1>a0.gN())a1=a0.gN()-a4
t=a0.gac().length
for(s=u.g,r=a,q=0;q<t;++q){p=a0.x
if(p===$)p=a0.x=A.j([],s)
if(!(q<p.length))return A.a(p,q)
o=p[q]
n=r==null
m=n?a:r.cP()
if(m==null)m=A.eo(o,a1,!0,a2)
if(n)r=m
l=A.ba(o)
n=!1
if(l>0)if(A.ba(m)===l){n=m.a
n=n==null?a:n.gM()
if(n==null)n=B.f
k=o.a
k=k==null?a:k.gM()
n=n===(k==null?B.f:k)}if(n){n=o.a
j=n==null?a:J.G(n.gt(n))
if(j==null){n=o.a
n=n==null?a:n.gt(n)
if(n==null)n=B.d.gt(new Uint8Array(0))
j=J.G(n)}n=m.a
i=n==null?a:J.G(n.gt(n))
if(i==null){n=m.a
n=n==null?a:n.gt(n)
if(n==null)n=B.d.gt(new Uint8Array(0))
i=J.G(n)}h=o.a.gaq()
g=a2*l
for(n=a3*l,f=0;f<a1;f=e){e=f+1
B.d.a4(i,f*g,e*g,j,(a4+f)*h+n)}}else for(n=m.a,n=n.gG(n);n.E();){d=n.gI()
k=d.gbd()
c=d.gbe()
b=o.a
k=b==null?a:b.R(a3+k,a4+c,a)
d.b6(k==null?new A.L():k)}}r.toString
return r},
it(b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9=B.b.T(b1,360)
if(b0.gaY())b2=B.F
if(B.b.T(a9,90)===0)switch(B.b.S(a9,90)){case 1:return A.uA(b0)
case 2:return A.uy(b0)
case 3:return A.uz(b0)
default:return A.aM(b0,!1,!1)}t=a9*3.141592653589793/180
s=Math.cos(t)
r=Math.sin(t)
q=b0.gW()
p=b0.gW()
o=b0.gN()
n=b0.gN()
m=0.5*b0.gW()
l=0.5*b0.gN()
o=Math.abs(q*s)+Math.abs(o*r)
k=0.5*o
n=Math.abs(p*r)+Math.abs(n*s)
j=0.5*n
i=b0.gac().length
for(q=u.g,h=b0.f,g=a8,f=0;f<i;++f){e=b0.x
if(e===$)e=b0.x=A.j([],q)
if(!(f<e.length))return A.a(e,f)
d=e[f]
p=g==null
c=p?a8:g.cP()
if(c==null){b=B.b.j(o)
c=A.eo(b0,B.b.j(n),!0,b)}if(p)g=c
a=d.f
if(a==null)a=h
if(a!=null){p=c.a
if(p!=null)p.b1(0,a)}for(p=c.a,p=p.gG(p);p.E();){a0=p.gI()
a1=a0.gbd()
a2=a0.gbe()
b=a1-k
a3=a2-j
a4=m+b*s+a3*r
a5=l-b*r+a3*s
b=!1
if(a4>=0)if(a5>=0){a3=d.a
a6=a3==null
a7=a6?a8:a3.a
if(a4<(a7==null?0:a7)){b=a6?a8:a3.b
b=a5<(b==null?0:b)}}if(b)c.cl(a1,a2,d.er(a4,a5,b2))}}g.toString
return g},
uA(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(t=a.gac(),s=t.length,r=c,q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=r==null
n=o?c:r.cP()
if(n==null){m=p.a
l=m==null
k=l?c:m.b
if(k==null)k=0
m=l?c:m.a
n=A.eo(p,m==null?0:m,!0,k)}if(o)r=n
o=p.a
o=o==null?c:o.b
j=(o==null?0:o)-1
i=A.ba(p)
if(i>0&&A.ba(n)===i){o=p.a
m=o==null
l=m?c:o.a
h=-(l==null?0:l)*i
g=m?c:J.G(o.gt(o))
if(g==null){o=p.a
o=o==null?c:o.gt(o)
if(o==null)o=B.d.gt(new Uint8Array(0))
g=J.G(o)}o=n.a
f=o==null?c:J.G(o.gt(o))
if(f==null){o=n.a
o=o==null?c:o.gt(o)
if(o==null)o=B.d.gt(new Uint8Array(0))
f=J.G(o)}e=0
for(;;){o=n.a
m=o==null
l=m?c:o.b
if(!(e<(l==null?0:l)))break
l=p.a
l=l==null?c:l.a
if(l==null)l=0
k=m?c:o.a
if(k==null)k=0
o=m?c:o.a
if(o==null)o=0
A.mL(g,(j*l+e)*i,h,f,e*k*i,o,i);++e}continue}e=0
for(;;){o=n.a
o=o==null?c:o.b
if(!(e<(o==null?0:o)))break
d=0
for(;;){o=n.a
o=o==null?c:o.a
if(!(d<(o==null?0:o)))break
o=p.a
o=o==null?c:o.R(e,j-d,c)
n.cl(d,e,o==null?new A.L():o);++d}++e}}r.toString
return r},
uy(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
for(t=a.gac(),s=t.length,r=d,q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.a
n=o==null
m=n?d:o.a
l=(m==null?0:m)-1
o=n?d:o.b
k=(o==null?0:o)-1
o=r==null
j=o?d:r.cP()
if(j==null)j=A.aM(p,!0,!0)
if(o)r=j
i=A.ba(p)
if(i>0&&A.ba(j)===i){o=p.a
n=o==null
m=n?d:o.a
if(m==null)m=0
h=n?d:o.b
g=m*(h==null?0:h)
o=n?d:J.G(o.gt(o))
if(o==null){o=p.a
o=o==null?d:o.gt(o)
if(o==null)o=B.d.gt(new Uint8Array(0))
o=J.G(o)}n=j.a
n=n==null?d:J.G(n.gt(n))
if(n==null){n=j.a
n=n==null?d:n.gt(n)
if(n==null)n=B.d.gt(new Uint8Array(0))
n=J.G(n)}A.mL(o,(g-1)*i,-i,n,0,g,i)
continue}f=0
for(;;){o=j.a
o=o==null?d:o.b
if(!(f<(o==null?0:o)))break
o=k-f
e=0
for(;;){n=j.a
n=n==null?d:n.a
if(!(e<(n==null?0:n)))break
n=p.a
n=n==null?d:n.R(l-e,o,d)
j.cl(e,f,n==null?new A.L():n);++e}++f}}r.toString
return r},
uz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(t=a.gac(),s=t.length,r=c,q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=a.a
o=o==null?c:o.a
n=(o==null?0:o)-1
o=r==null
m=o?c:r.cP()
if(m==null){l=p.a
k=l==null
j=k?c:l.b
if(j==null)j=0
l=k?c:l.a
m=A.eo(p,l==null?0:l,!0,j)}if(o)r=m
i=A.ba(p)
o=!1
if(i>0)if(A.ba(m)===i){o=p.a
o=o==null?c:o.a
if(o==null)o=0
l=a.a
l=l==null?c:l.a
o=o===(l==null?0:l)}if(o){o=p.a
l=o==null
k=l?c:o.a
h=(k==null?0:k)*i
g=l?c:J.G(o.gt(o))
if(g==null){o=p.a
o=o==null?c:o.gt(o)
if(o==null)o=B.d.gt(new Uint8Array(0))
g=J.G(o)}o=m.a
f=o==null?c:J.G(o.gt(o))
if(f==null){o=m.a
o=o==null?c:o.gt(o)
if(o==null)o=B.d.gt(new Uint8Array(0))
f=J.G(o)}e=0
for(;;){o=m.a
l=o==null
k=l?c:o.b
if(!(e<(k==null?0:k)))break
k=l?c:o.a
if(k==null)k=0
o=l?c:o.a
if(o==null)o=0
A.mL(g,(n-e)*i,h,f,e*k*i,o,i);++e}continue}e=0
for(;;){o=m.a
o=o==null?c:o.b
if(!(e<(o==null?0:o)))break
o=n-e
d=0
for(;;){l=m.a
l=l==null?c:l.a
if(!(d<(l==null?0:l)))break
l=p.a
l=l==null?c:l.R(o,d,c)
m.cl(d,e,l==null?new A.L():l);++d}++e}}r.toString
return r},
mL(a,b,c,d,e,f,g){var t,s,r,q,p,o
for(t=a.length,s=d.$flags|0,r=0;r<f;++r,b+=c)for(q=0;q<g;++q,e=p){p=e+1
o=b+q
if(!(o>=0&&o<t))return A.a(a,o)
o=a[o]
s&2&&A.b(d)
if(!(e>=0&&e<d.length))return A.a(d,e)
d[e]=o}},
lK(a){var t
a=(a&-a)>>>0
t=a!==0?31:32
if((a&65535)!==0)t-=16
if((a&16711935)!==0)t-=8
if((a&252645135)!==0)t-=4
if((a&858993459)!==0)t-=2
return(a&1431655765)!==0?t-1:t},
vF(a){var t
$.nd().i(0,0,a)
t=$.pW()
if(0>=t.length)return A.a(t,0)
return t[0]},
pq(a,b,c,d){return(B.a.p(a,0,255)|B.a.p(b,0,255)<<8|B.a.p(c,0,255)<<16|B.a.p(d,0,255)<<24)>>>0},
bl(a,b,c){var t,s,r,q,p,o=b.gq(b),n=b.gM(),m=a.gZ(),l=m==null?null:m.gM()
if(l==null)l=a.gM()
t=a.gq(a)
if(o===1){s=a.gq(a)>2?a.gak():a.h(0,0)
b.i(0,0,A.e_(!B.cm.bL(0,l)?B.b.aw(s):s,l,n))}else if(o===2){s=t>2?a.gak():a.h(0,0)
b.i(0,0,A.e_(!B.cm.bL(0,l)?B.b.aw(s):s,l,n))
b.i(0,1,A.e_(t===2?a.h(0,1):a.gv(),l,n))}else if(o<=t)for(r=0;r<o;++r)b.i(0,r,A.e_(a.h(0,r),l,n))
else if(t===2){q=A.e_(a.h(0,0),l,n)
if(o===3){b.i(0,0,q)
b.i(0,1,q)
b.i(0,2,q)}else{c=A.e_(a.h(0,1),l,n)
b.i(0,0,q)
b.i(0,1,q)
b.i(0,2,q)
b.i(0,3,c)}}else{for(r=0;r<t;++r)b.i(0,r,A.e_(a.h(0,r),l,n))
p=t===1?b.h(0,0):0
for(r=t;r<o;++r)b.i(0,r,r===3?c:p)}return b},
aD(a,b,c,d,e){var t,s,r=a.gZ(),q=r==null?null:r.gM()
if(q==null)q=a.gM()
r=e==null
t=r?null:e.gM()
c=t==null?c:t
if(c==null)c=a.gM()
t=r?null:e.gq(e)
d=t==null?d:t
if(d==null)d=a.gq(a)
if(b==null)b=0
if(c===q&&d===a.gq(a)){if(r)return a.X()
e.b6(a)
return e}switch(c.a){case 3:if(r)s=new A.be(new Uint8Array(d))
else s=e
return A.bl(a,s,b)
case 0:return A.bl(a,r?new A.dh(d,0):e,b)
case 1:return A.bl(a,r?new A.dj(d,0):e,b)
case 2:if(r){r=d<3?1:2
s=new A.dl(d,new Uint8Array(r))}else s=e
return A.bl(a,s,b)
case 4:if(r)s=new A.di(new Uint16Array(d))
else s=e
return A.bl(a,s,b)
case 5:if(r)s=new A.dk(new Uint32Array(d))
else s=e
return A.bl(a,s,b)
case 6:if(r)s=new A.df(new Int8Array(d))
else s=e
return A.bl(a,s,b)
case 7:if(r)s=new A.dd(new Int16Array(d))
else s=e
return A.bl(a,s,b)
case 8:if(r)s=new A.de(new Int32Array(d))
else s=e
return A.bl(a,s,b)
case 9:if(r)s=new A.da(new Uint16Array(d))
else s=e
return A.bl(a,s,b)
case 10:if(r)s=new A.db(new Float32Array(d))
else s=e
return A.bl(a,s,b)
case 11:if(r)s=new A.dc(new Float64Array(d))
else s=e
return A.bl(a,s,b)}},
a4(a){return 0.299*a.gu()+0.587*a.gB()+0.114*a.gA()},
p6(a,b,c,d,e){var t=1-d/255
B.c.i(e,0,B.b.K(255*(1-a/255)*t))
B.c.i(e,1,B.b.K(255*(1-b/255)*t))
B.c.i(e,2,B.b.K(255*(1-c/255)*t))},
K(a){var t,s,r,q=$.nc()
q.$flags&2&&A.b(q)
q[0]=a
q=$.pV()
if(0>=q.length)return A.a(q,0)
t=q[0]
if(a===0)return t>>>16
if($.N==null)A.Q()
s=t>>>23&511
q=$.ny.cL()
if(!(s<q.length))return A.a(q,s)
s=q[s]
if(s!==0){r=t&8388607
return s+(r+4095+(r>>>13&1)>>>13)}return A.qC(t)},
qC(a){var t,s,r=a>>>16&32768,q=(a>>>23&255)-112,p=a&8388607
if(q<=0){if(q<-10)return r
p|=8388608
t=14-q
return(r|B.a.aC(p+(B.a.U(1,t-1)-1)+(B.a.a2(p,t)&1),t))>>>0}else if(q===143)if(p===0)return r|31744
else{p=p>>>13
s=p===0?1:0
return r|p|s|31744}else{p=p+4095+(p>>>13&1)
if((p&8388608)!==0){++q
p=0}if(q>30)return r|31744
return(r|q<<10|p>>>13)>>>0}},
Q(){var t,s,r,q,p,o=$.N
if(o!=null)return o
t=new Uint32Array(65536)
$.N=J.ng(B.m.gt(t),0,null)
o=new Uint16Array(512)
$.ny.b=o
for(s=0;s<256;++s){r=(s&255)-112
if(r<=0||r>=30){o[s]=0
q=(s|256)>>>0
if(!(q<512))return A.a(o,q)
o[q]=0}else{q=r<<10>>>0
o[s]=q
p=(s|256)>>>0
if(!(p<512))return A.a(o,p)
o[p]=(q|32768)>>>0}}for(s=0;s<65536;++s)t[s]=A.qD(s)
o=$.N
o.toString
return o},
qD(a){var t,s=a>>>15&1,r=a>>>10&31,q=a&1023
if(r===0)if(q===0)return s<<31>>>0
else{while((q&1024)===0){q=q<<1;--r}++r
q&=4294966271}else if(r===31){t=s<<31
if(q===0)return(t|2139095040)>>>0
else return(t|q<<13|2139095040)>>>0}return(s<<31|r+112<<23|q<<13)>>>0}},B={}
var w=[A,J,B]
var $={}
A.mm.prototype={}
J.hc.prototype={
a0(a,b){return a===b},
gJ(a){return A.f_(a)},
H(a){return"Instance of '"+A.hJ(a)+"'"},
gaO(a){return A.d2(A.mP(this))}}
J.ho.prototype={
H(a){return String(a)},
gJ(a){return a?519018:218159},
gaO(a){return A.d2(u.y)},
$iR:1,
$iU:1}
J.eB.prototype={
a0(a,b){return null==b},
H(a){return"null"},
gJ(a){return 0},
$iR:1}
J.eC.prototype={$ia5:1}
J.c6.prototype={
gJ(a){return 0},
H(a){return String(a)}}
J.hG.prototype={}
J.dL.prototype={}
J.bE.prototype={
H(a){var t=a[$.pu()]
if(t==null)t=a[$.n2()]
if(t==null)return this.hO(a)
return"JavaScript function for "+J.d8(t)},
$icp:1}
J.dz.prototype={
gJ(a){return 0},
H(a){return String(a)}}
J.dA.prototype={
gJ(a){return 0},
H(a){return String(a)}}
J.q.prototype={
D(a,b){A.a9(a).c.a(b)
a.$flags&1&&A.b(a,29)
a.push(b)},
hm(a,b){var t
a.$flags&1&&A.b(a,"removeAt",1)
t=a.length
if(b>=t)throw A.f(A.mB(b,null))
return a.splice(b,1)[0]},
lR(a,b,c){var t
A.a9(a).c.a(c)
a.$flags&1&&A.b(a,"insert",2)
t=a.length
if(b>t)throw A.f(A.mB(b,null))
a.splice(b,0,c)},
bB(a,b){var t
A.a9(a).m("e<1>").a(b)
a.$flags&1&&A.b(a,"addAll",2)
if(Array.isArray(b)){this.ii(a,b)
return}for(t=J.bo(b);t.E();)a.push(t.gI())},
ii(a,b){var t,s
u.C.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.f(A.aK(a))
for(s=0;s<t;++s)a.push(b[s])},
bK(a){a.$flags&1&&A.b(a,"clear","clear")
a.length=0},
ho(a,b){return A.cU(a,0,A.p3(b,"count",u.p),A.a9(a).c)},
b7(a,b){return A.cU(a,b,null,A.a9(a).c)},
aR(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
cc(a,b,c){if(b<0||b>a.length)throw A.f(A.aj(b,0,a.length,"start",null))
if(c<b||c>a.length)throw A.f(A.aj(c,b,a.length,"end",null))
if(b===c)return A.j([],A.a9(a))
return A.j(a.slice(b,c),A.a9(a))},
d8(a,b,c){A.aS(b,c,a.length)
return A.cU(a,b,c,A.a9(a).c)},
gcV(a){if(a.length>0)return a[0]
throw A.f(A.ez())},
gbP(a){var t=a.length
if(t>0)return a[t-1]
throw A.f(A.ez())},
a4(a,b,c,d,e){var t,s,r,q,p
A.a9(a).m("e<1>").a(d)
a.$flags&2&&A.b(a,5)
A.aS(b,c,a.length)
t=c-b
if(t===0)return
A.aR(e,"skipCount")
if(u.c.b(d)){s=d
r=e}else{s=J.iD(d,e).dF(0,!1)
r=0}q=J.a3(s)
if(r+t>q.gq(s))throw A.f(A.nP())
if(r<b)for(p=t-1;p>=0;--p)a[b+p]=q.h(s,r+p)
else for(p=0;p<t;++p)a[b+p]=q.h(s,r+p)},
a7(a,b,c,d){var t
A.a9(a).m("1?").a(d)
a.$flags&2&&A.b(a,"fillRange")
A.aS(b,c,a.length)
for(t=b;t<c;++t)a[t]=d},
bC(a,b){var t,s
A.a9(a).m("U(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.f(A.aK(a))}return!1},
ej(a,b){var t,s
A.a9(a).m("U(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.f(A.aK(a))}return!0},
dL(a,b){var t,s,r,q,p,o=A.a9(a)
o.m("h(1,1)?").a(b)
a.$flags&2&&A.b(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.ub()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.hB()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.uR(b,2))
if(q>0)this.kO(a,q)},
ev(a){return this.dL(a,null)},
kO(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
bL(a,b){var t
for(t=0;t<a.length;++t)if(J.aY(a[t],b))return!0
return!1},
H(a){return A.jq(a,"[","]")},
gG(a){return new J.ck(a,a.length,A.a9(a).m("ck<1>"))},
gJ(a){return A.f_(a)},
gq(a){return a.length},
sq(a,b){a.$flags&1&&A.b(a,"set length","change the length of")
if(b<0)throw A.f(A.aj(b,0,null,"newLength",null))
if(b>a.length)A.a9(a).c.a(null)
a.length=b},
h(a,b){A.l(b)
if(!(b>=0&&b<a.length))throw A.f(A.iv(a,b))
return a[b]},
i(a,b,c){A.a9(a).c.a(c)
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))throw A.f(A.iv(a,b))
a[b]=c},
$iaq:1,
$iy:1,
$ie:1,
$it:1}
J.hn.prototype={
mf(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.hJ(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.jr.prototype={}
J.ck.prototype={
gI(){var t=this.d
return t==null?this.$ti.c.a(t):t},
E(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.J(r)
throw A.f(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iA:1}
J.dy.prototype={
cb(a,b){var t
A.ch(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gem(b)
if(this.gem(a)===t)return 0
if(this.gem(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gem(a){return a===0?1/a<0:a<0},
j(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.f(A.by(""+a+".toInt()"))},
aX(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.f(A.by(""+a+".ceil()"))},
aw(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.f(A.by(""+a+".floor()"))},
K(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.by(""+a+".round()"))},
p(a,b,c){if(this.cb(b,c)>0)throw A.f(A.bV(b))
if(this.cb(a,b)<0)return b
if(this.cb(a,c)>0)return c
return a},
dG(a,b){var t,s,r,q,p
if(b<2||b>36)throw A.f(A.aj(b,2,36,"radix",null))
t=a.toString(b)
s=t.length
r=s-1
if(!(r>=0))return A.a(t,r)
if(t.charCodeAt(r)!==41)return t
q=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(t)
if(q==null)A.a1(A.by("Unexpected toString result: "+t))
s=q.length
if(1>=s)return A.a(q,1)
t=q[1]
if(3>=s)return A.a(q,3)
p=+q[3]
s=q[2]
if(s!=null){t+=s
p-=s.length}return t+B.t.bE("0",p)},
H(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gJ(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
T(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
a_(a,b){A.ch(b)
if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.fB(a,b)},
S(a,b){return(a|0)===a?a/b|0:this.fB(a,b)},
fB(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.f(A.by("Result of truncating division is "+A.C(t)+": "+A.C(a)+" ~/ "+b))},
U(a,b){if(b<0)throw A.f(A.bV(b))
return b>31?0:a<<b>>>0},
O(a,b){return b>31?0:a<<b>>>0},
aC(a,b){var t
if(b<0)throw A.f(A.bV(b))
if(a>0)t=this.a5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
k(a,b){var t
if(a>0)t=this.a5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
a2(a,b){if(0>b)throw A.f(A.bV(b))
return this.a5(a,b)},
a5(a,b){return b>31?0:a>>>b},
hI(a,b){if(b<0)throw A.f(A.bV(b))
return this.kU(a,b)},
kU(a,b){if(b>31)return 0
return a>>>b},
gaO(a){return A.d2(u.q)},
$ibz:1,
$iu:1,
$in:1}
J.eA.prototype={
aZ(a,b){var t=this.U(1,b-1)
return((a&t-1)>>>0)-((a&t)>>>0)},
geg(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.S(r,4294967296)
t+=32}return t-Math.clz32(r)},
gaO(a){return A.d2(u.p)},
$iR:1,
$ih:1}
J.hp.prototype={
gaO(a){return A.d2(u.i)},
$iR:1}
J.cy.prototype={
dc(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
ex(a,b,c){return a.substring(b,A.aS(b,c,a.length))},
hr(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.a(q,0)
if(q.charCodeAt(0)===133){t=J.qQ(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.a(q,s)
r=q.charCodeAt(s)===133?J.qR(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
bE(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.cO)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
cb(a,b){var t
A.S(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
H(a){return a},
gJ(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gaO(a){return A.d2(u.N)},
gq(a){return a.length},
h(a,b){A.l(b)
if(!(b>=0&&b<a.length))throw A.f(A.iv(a,b))
return a[b]},
$iaq:1,
$iR:1,
$ibz:1,
$io5:1,
$iD:1}
A.l8.prototype={
D(a,b){u.L.a(b)
B.c.D(this.b,b)
this.a=this.a+b.length},
mb(){var t,s,r,q,p,o,n,m=this,l=m.a
if(l===0)return $.pL()
t=m.b
s=t.length
if(s===1){if(0>=s)return A.a(t,0)
r=t[0]
m.a=0
B.c.bK(t)
return r}r=new Uint8Array(l)
for(q=0,p=0;p<t.length;t.length===s||(0,A.J)(t),++p,q=n){o=t[p]
n=q+o.length
B.d.ai(r,q,n,o)}m.a=0
B.c.bK(t)
return r},
gq(a){return this.a}}
A.ce.prototype={
gG(a){return new A.e4(J.bo(this.gcz()),A.k(this).m("e4<1,2>"))},
gq(a){return J.av(this.gcz())},
b7(a,b){var t=A.k(this)
return A.mc(J.iD(this.gcz(),b),t.c,t.y[1])},
aR(a,b){return A.k(this).y[1].a(J.iC(this.gcz(),b))},
H(a){return J.d8(this.gcz())}}
A.e4.prototype={
E(){return this.a.E()},
gI(){return this.$ti.y[1].a(this.a.gI())},
$iA:1}
A.cl.prototype={
gcz(){return this.a}}
A.fo.prototype={$iy:1}
A.fn.prototype={
h(a,b){return this.$ti.y[1].a(J.d(this.a,A.l(b)))},
i(a,b,c){var t=this.$ti
J.Z(this.a,b,t.c.a(t.y[1].a(c)))},
d8(a,b,c){var t=this.$ti
return A.mc(J.q8(this.a,b,c),t.c,t.y[1])},
a4(a,b,c,d,e){var t=this.$ti
J.qa(this.a,b,c,A.mc(t.m("e<2>").a(d),t.y[1],t.c),e)},
ai(a,b,c,d){return this.a4(0,b,c,d,0)},
$iy:1,
$it:1}
A.e5.prototype={
gcz(){return this.a}}
A.dB.prototype={
H(a){return"LateInitializationError: "+this.a}}
A.aw.prototype={
gq(a){return this.a.length},
h(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t.charCodeAt(b)}}
A.kg.prototype={}
A.y.prototype={}
A.ac.prototype={
gG(a){var t=this
return new A.cA(t,t.gq(t),A.k(t).m("cA<ac.E>"))},
hd(a,b,c){var t=A.k(this)
return new A.cC(this,t.b0(c).m("1(ac.E)").a(b),t.m("@<ac.E>").b0(c).m("cC<1,2>"))},
b7(a,b){return A.cU(this,b,null,A.k(this).m("ac.E"))}}
A.f8.prototype={
gji(){var t=J.av(this.a),s=this.c
if(s==null||s>t)return t
return s},
gkY(){var t=J.av(this.a),s=this.b
if(s>t)return t
return s},
gq(a){var t,s=J.av(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
aR(a,b){var t=this,s=t.gkY()+b
if(b<0||s>=t.gji())throw A.f(A.hb(b,t.gq(0),t,null,"index"))
return J.iC(t.a,s)},
b7(a,b){var t,s,r=this
A.aR(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.eb(r.$ti.m("eb<1>"))
return A.cU(r.a,t,s,r.$ti.c)},
dF(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.a3(o),m=n.gq(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=J.mk(0,q.$ti.c)
return o}s=A.O(t,n.aR(o,p),!1,q.$ti.c)
for(r=1;r<t;++r){B.c.i(s,r,n.aR(o,p+r))
if(n.gq(o)<m)throw A.f(A.aK(q))}return s}}
A.cA.prototype={
gI(){var t=this.d
return t==null?this.$ti.c.a(t):t},
E(){var t,s=this,r=s.a,q=J.a3(r),p=q.gq(r)
if(s.b!==p)throw A.f(A.aK(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.aR(r,t);++s.c
return!0},
$iA:1}
A.cB.prototype={
gG(a){return new A.eF(J.bo(this.a),this.b,A.k(this).m("eF<1,2>"))},
gq(a){return J.av(this.a)},
aR(a,b){return this.b.$1(J.iC(this.a,b))}}
A.ea.prototype={$iy:1}
A.eF.prototype={
E(){var t=this,s=t.b
if(s.E()){t.a=t.c.$1(s.gI())
return!0}t.a=null
return!1},
gI(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iA:1}
A.cC.prototype={
gq(a){return J.av(this.a)},
aR(a,b){return this.b.$1(J.iC(this.a,b))}}
A.aT.prototype={
gG(a){return new A.fm(J.bo(this.a),this.b,this.$ti.m("fm<1>"))}}
A.fm.prototype={
E(){var t,s
for(t=this.a,s=this.b;t.E();)if(s.$1(t.gI()))return!0
return!1},
gI(){return this.a.gI()},
$iA:1}
A.bJ.prototype={
b7(a,b){A.iI(b,"count",u.p)
A.aR(b,"count")
return new A.bJ(this.a,this.b+b,A.k(this).m("bJ<1>"))},
gG(a){var t=this.a
return new A.f4(t.gG(t),this.b,A.k(this).m("f4<1>"))}}
A.dn.prototype={
gq(a){var t=this.a,s=t.gq(t)-this.b
if(s>=0)return s
return 0},
b7(a,b){A.iI(b,"count",u.p)
A.aR(b,"count")
return new A.dn(this.a,this.b+b,this.$ti)},
$iy:1}
A.f4.prototype={
E(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.E()
this.b=0
return t.E()},
gI(){return this.a.gI()},
$iA:1}
A.eb.prototype={
gG(a){return B.cG},
gq(a){return 0},
aR(a,b){throw A.f(A.aj(b,0,0,"index",null))},
b7(a,b){A.aR(b,"count")
return this},
dF(a,b){var t=J.mk(0,this.$ti.c)
return t}}
A.ec.prototype={
E(){return!1},
gI(){throw A.f(A.ez())},
$iA:1}
A.ax.prototype={}
A.bM.prototype={
i(a,b,c){A.k(this).m("bM.E").a(c)
throw A.f(A.by("Cannot modify an unmodifiable list"))},
a4(a,b,c,d,e){A.k(this).m("e<bM.E>").a(d)
throw A.f(A.by("Cannot modify an unmodifiable list"))},
ai(a,b,c,d){return this.a4(0,b,c,d,0)},
a7(a,b,c,d){A.k(this).m("bM.E?").a(d)
throw A.f(A.by("Cannot modify an unmodifiable list"))}}
A.dM.prototype={}
A.f2.prototype={
gq(a){return J.av(this.a)},
aR(a,b){var t=this.a,s=J.a3(t)
return s.aR(t,s.gq(t)-1-b)}}
A.fE.prototype={}
A.ak.prototype={$r:"+(1,2)",$s:1}
A.cf.prototype={$r:"+x,y(1,2)",$s:2}
A.bk.prototype={$r:"+(1,2,3)",$s:3}
A.fw.prototype={$r:"+size,tool,x,y(1,2,3,4)",$s:4}
A.dm.prototype={
H(a){return A.mr(this)},
gcU(){return new A.dU(this.lI(),A.k(this).m("dU<a8<1,2>>"))},
lI(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gcU(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gbD(),p=p.gG(p),o=A.k(t),n=o.y[1],o=o.m("a8<1,2>")
case 2:if(!p.E()){s=3
break}m=p.gI()
l=t.h(0,m)
s=4
return a.b=new A.a8(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
he(a,b,c,d){var t=A.E(c,d)
this.bm(0,new A.iW(this,A.k(this).b0(c).b0(d).m("a8<1,2>(3,4)").a(b),t))
return t},
$iaP:1}
A.iW.prototype={
$2(a,b){var t=A.k(this.a),s=this.b.$2(t.c.a(a),t.y[1].a(b))
this.c.i(0,s.a,s.b)},
$S(){return A.k(this.a).m("~(1,2)")}}
A.e8.prototype={
gq(a){return this.b.length},
gff(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
aa(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.aa(b))return null
return this.b[this.a[b]]},
bm(a,b){var t,s,r,q
this.$ti.m("~(1,2)").a(b)
t=this.gff()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gbD(){return new A.fp(this.gff(),this.$ti.m("fp<1>"))}}
A.fp.prototype={
gq(a){return this.a.length},
gG(a){var t=this.a
return new A.cY(t,t.length,this.$ti.m("cY<1>"))}}
A.cY.prototype={
gI(){var t=this.d
return t==null?this.$ti.c.a(t):t},
E(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iA:1}
A.bZ.prototype={
cs(){var t=this,s=t.$map
if(s==null){s=new A.cz(t.$ti.m("cz<1,2>"))
A.pb(t.a,s)
t.$map=s}return s},
h(a,b){return this.cs().h(0,b)},
bm(a,b){this.$ti.m("~(1,2)").a(b)
this.cs().bm(0,b)},
gbD(){var t=this.cs()
return new A.ay(t,A.k(t).m("ay<1>"))},
gq(a){return this.cs().a}}
A.e7.prototype={
D(a,b){A.k(this).c.a(b)
A.qs()}}
A.ei.prototype={
gq(a){return this.a.length},
gG(a){var t=this.a
return new A.cY(t,t.length,this.$ti.m("cY<1>"))},
cs(){var t,s,r,q,p=this,o=p.$map
if(o==null){o=new A.cz(p.$ti.m("cz<1,1>"))
for(t=p.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
o.i(0,q,q)}p.$map=o}return o},
bL(a,b){return this.cs().aa(b)}}
A.f3.prototype={}
A.kt.prototype={
bQ(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.eP.prototype={
H(a){return"Null check operator used on a null value"}}
A.ht.prototype={
H(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.i3.prototype={
H(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.jQ.prototype={
H(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bW.prototype={
H(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.ps(s==null?"unknown":s)+"'"},
$icp:1,
gml(){return this},
$C:"$1",
$R:1,
$D:null}
A.fN.prototype={$C:"$0",$R:0}
A.fO.prototype={$C:"$2",$R:2}
A.hZ.prototype={}
A.hY.prototype={
H(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.ps(t)+"'"}}
A.d9.prototype={
a0(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.d9))return!1
return this.$_target===b.$_target&&this.a===b.a},
gJ(a){return(A.mZ(this.a)^A.f_(this.$_target))>>>0},
H(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.hJ(this.a)+"'")}}
A.hW.prototype={
H(a){return"RuntimeError: "+this.a}}
A.bh.prototype={
gq(a){return this.a},
gbD(){return new A.ay(this,A.k(this).m("ay<1>"))},
gcU(){return new A.bF(this,A.k(this).m("bF<1,2>"))},
aa(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.lS(a)},
lS(a){var t=this.d
if(t==null)return!1
return this.cY(t[this.cX(a)],a)>=0},
bB(a,b){A.k(this).m("aP<1,2>").a(b).bm(0,new A.jA(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.lT(b)},
lT(a){var t,s,r=this.d
if(r==null)return null
t=r[this.cX(a)]
s=this.cY(t,a)
if(s<0)return null
return t[s].b},
i(a,b,c){var t,s,r=this,q=A.k(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.eE(t==null?r.b=r.e5():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.eE(s==null?r.c=r.e5():s,b,c)}else r.lV(b,c)},
lV(a,b){var t,s,r,q,p=this,o=A.k(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.e5()
s=p.cX(a)
r=t[s]
if(r==null)t[s]=[p.e6(a,b)]
else{q=p.cY(r,a)
if(q>=0)r[q].b=b
else r.push(p.e6(a,b))}},
c1(a,b){var t=this
if(typeof b=="string")return t.fp(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.fp(t.c,b)
else return t.lU(b)},
lU(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.cX(a)
s=o[t]
r=p.cY(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.fF(q)
if(s.length===0)delete o[t]
return q.b},
bK(a){var t=this
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.e4()}},
bm(a,b){var t,s,r=this
A.k(r).m("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.f(A.aK(r))
t=t.c}},
eE(a,b,c){var t,s=A.k(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.e6(b,c)
else t.b=c},
fp(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.fF(t)
delete a[b]
return t.b},
e4(){this.r=this.r+1&1073741823},
e6(a,b){var t=this,s=A.k(t),r=new A.jJ(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.e4()
return r},
fF(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.e4()},
cX(a){return J.bn(a)&1073741823},
cY(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aY(a[s].a,b))return s
return-1},
H(a){return A.mr(this)},
e5(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$imp:1}
A.jA.prototype={
$2(a,b){var t=this.a,s=A.k(t)
t.i(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.k(this.a).m("~(1,2)")}}
A.jJ.prototype={}
A.ay.prototype={
gq(a){return this.a.a},
gG(a){var t=this.a
return new A.X(t,t.r,t.e,this.$ti.m("X<1>"))}}
A.X.prototype={
gI(){return this.d},
E(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.aK(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iA:1}
A.jK.prototype={
gq(a){return this.a.a},
gG(a){var t=this.a
return new A.ab(t,t.r,t.e,this.$ti.m("ab<1>"))}}
A.ab.prototype={
gI(){return this.d},
E(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.aK(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iA:1}
A.bF.prototype={
gq(a){return this.a.a},
gG(a){var t=this.a
return new A.eD(t,t.r,t.e,this.$ti.m("eD<1,2>"))}}
A.eD.prototype={
gI(){var t=this.d
t.toString
return t},
E(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.aK(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.a8(t.a,t.b,s.$ti.m("a8<1,2>"))
s.c=t.c
return!0}},
$iA:1}
A.cz.prototype={
cX(a){return A.uQ(a)&1073741823},
cY(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aY(a[s].a,b))return s
return-1}}
A.lT.prototype={
$1(a){return this.a(a)},
$S:21}
A.lU.prototype={
$2(a,b){return this.a(a,b)},
$S:28}
A.lV.prototype={
$1(a){return this.a(A.S(a))},
$S:31}
A.aU.prototype={
H(a){return this.fC(!1)},
fC(a){var t,s,r,q,p,o=this.jo(),n=this.dr(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.oh(p):m+A.C(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
jo(){var t,s=this.$s
while($.li.length<=s)B.c.D($.li,null)
t=$.li[s]
if(t==null){t=this.iA()
B.c.i($.li,s,t)}return t},
iA(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.aN(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.c.i(k,r,s[t])}}k=A.dC(k,!1,l)
k.$flags=3
return k}}
A.d0.prototype={
dr(){return[this.a,this.b]},
a0(a,b){if(b==null)return!1
return b instanceof A.d0&&this.$s===b.$s&&J.aY(this.a,b.a)&&J.aY(this.b,b.b)},
gJ(a){return A.jR(this.$s,this.a,this.b,B.P)}}
A.dR.prototype={
dr(){return[this.a,this.b,this.c]},
a0(a,b){var t=this
if(b==null)return!1
return b instanceof A.dR&&t.$s===b.$s&&J.aY(t.a,b.a)&&J.aY(t.b,b.b)&&J.aY(t.c,b.c)},
gJ(a){var t=this
return A.jR(t.$s,t.a,t.b,t.c)}}
A.dS.prototype={
dr(){return this.a},
a0(a,b){if(b==null)return!1
return b instanceof A.dS&&this.$s===b.$s&&A.tx(this.a,b.a)},
gJ(a){return A.jR(this.$s,A.o(this.a),B.P,B.P)}}
A.l9.prototype={
cL(){var t=this.b
if(t===this)throw A.f(A.jC(""))
return t}}
A.cD.prototype={
gcZ(a){return a.byteLength},
gaO(a){return B.kM},
cR(a,b,c){A.aC(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fZ(a){return this.cR(a,0,null)},
fW(a,b,c){A.aC(a,b,c)
return c==null?new Int8Array(a,b):new Int8Array(a,b,c)},
dB(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
fX(a){return this.dB(a,0,null)},
fU(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,2)
return new Int16Array(a,b,c)},
fY(a,b,c){A.aC(a,b,c)
if(c==null)c=B.a.S(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fV(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,4)
return new Int32Array(a,b,c)},
fT(a,b,c){A.aC(a,b,c)
c=B.a.S(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fS(a,b,c){A.aC(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iR:1,
$icD:1}
A.eL.prototype={
gt(a){if(((a.$flags|0)&2)!==0)return new A.lp(a.buffer)
else return a.buffer},
jL(a,b,c,d){var t=A.aj(b,0,c,d,null)
throw A.f(t)},
eO(a,b,c,d){if(b>>>0!==b||b>c)this.jL(a,b,c,d)},
$ia6:1}
A.lp.prototype={
gcZ(a){return this.a.byteLength},
cR(a,b,c){var t=A.rb(this.a,b,c)
t.$flags=3
return t},
fZ(a){return this.cR(0,0,null)},
fW(a,b,c){var t=A.r6(this.a,b,c)
t.$flags=3
return t},
dB(a,b,c){var t=A.r8(this.a,b,c)
t.$flags=3
return t},
fX(a){return this.dB(0,0,null)},
fU(a,b,c){var t=A.r3(this.a,b,c)
t.$flags=3
return t},
fY(a,b,c){var t=A.ra(this.a,b,c)
t.$flags=3
return t},
fV(a,b,c){var t=A.r4(this.a,b,c)
t.$flags=3
return t},
fT(a,b,c){var t=A.r2(this.a,b,c)
t.$flags=3
return t},
fS(a,b,c){var t=A.r0(this.a,b,c)
t.$flags=3
return t}}
A.hx.prototype={
gaO(a){return B.kN},
$iR:1}
A.ai.prototype={
gq(a){return a.length},
fu(a,b,c,d,e){var t,s,r
u.dO.a(d)
t=a.length
this.eO(a,b,t,"start")
this.eO(a,c,t,"end")
if(b>c)throw A.f(A.aj(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.bq(e))
r=d.length
if(r-e<s)throw A.f(A.kh("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaq:1,
$iaO:1}
A.c7.prototype={
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
i(a,b,c){A.lu(c)
a.$flags&2&&A.b(a)
A.bU(b,a,a.length)
a[b]=c},
a4(a,b,c,d,e){u.id.a(d)
a.$flags&2&&A.b(a,5)
if(u.dQ.b(d)){this.fu(a,b,c,d,e)
return}this.ez(a,b,c,d,e)},
ai(a,b,c,d){return this.a4(a,b,c,d,0)},
$iy:1,
$ie:1,
$it:1}
A.aQ.prototype={
i(a,b,c){A.l(c)
a.$flags&2&&A.b(a)
A.bU(b,a,a.length)
a[b]=c},
a4(a,b,c,d,e){u.fm.a(d)
a.$flags&2&&A.b(a,5)
if(u.aj.b(d)){this.fu(a,b,c,d,e)
return}this.ez(a,b,c,d,e)},
ai(a,b,c,d){return this.a4(a,b,c,d,0)},
$iy:1,
$ie:1,
$it:1}
A.eG.prototype={
gaO(a){return B.kO},
$iR:1,
$ij7:1}
A.eH.prototype={
gaO(a){return B.kP},
$iR:1,
$ih1:1}
A.eI.prototype={
gaO(a){return B.kQ},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
cc(a,b,c){return new Int16Array(a.subarray(b,A.iq(b,c,a.length)))},
$iR:1,
$icx:1}
A.eJ.prototype={
gaO(a){return B.kR},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
$iR:1,
$ijp:1}
A.eK.prototype={
gaO(a){return B.kS},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
$iR:1,
$imj:1}
A.eM.prototype={
gaO(a){return B.kU},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
$iR:1,
$ikv:1}
A.eN.prototype={
gaO(a){return B.kV},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
$iR:1,
$ibx:1}
A.eO.prototype={
gaO(a){return B.kW},
gq(a){return a.length},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
$iR:1}
A.bG.prototype={
gaO(a){return B.kX},
gq(a){return a.length},
h(a,b){A.l(b)
A.bU(b,a,a.length)
return a[b]},
cc(a,b,c){return new Uint8Array(a.subarray(b,A.iq(b,c,a.length)))},
hL(a,b){return this.cc(a,b,null)},
$iR:1,
$ibG:1,
$ib7:1}
A.fr.prototype={}
A.fs.prototype={}
A.ft.prototype={}
A.fu.prototype={}
A.bj.prototype={
m(a){return A.fD(v.typeUniverse,this,a)},
b0(a){return A.oJ(v.typeUniverse,this,a)}}
A.ie.prototype={}
A.io.prototype={
H(a){return A.aV(this.a,null)}}
A.ic.prototype={
H(a){return this.a}}
A.fz.prototype={}
A.fy.prototype={
gI(){var t=this.b
return t==null?this.$ti.c.a(t):t},
kP(a,b){var t,s,r
a=A.l(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
E(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.E()){p.b=t.gI()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.kP(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.oE
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.oE
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.f(A.kh("sync*"))}return!1},
mq(a){var t,s,r=this
if(a instanceof A.dU){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.c.D(s,r.a)
r.a=t
return 2}else{r.d=J.bo(a)
return 2}},
$iA:1}
A.dU.prototype={
gG(a){return new A.fy(this.a(),this.$ti.m("fy<1>"))}}
A.bS.prototype={
gG(a){var t=this,s=new A.cZ(t,t.r,A.k(t).m("cZ<1>"))
s.c=t.e
return s},
gq(a){return this.a},
D(a,b){var t,s,r=this
A.k(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.eP(t==null?r.b=A.mG():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.eP(s==null?r.c=A.mG():s,b)}else return r.ih(b)},
ih(a){var t,s,r,q=this
A.k(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.mG()
s=q.iB(a)
r=t[s]
if(r==null)t[s]=[q.dQ(a)]
else{if(q.jr(r,a)>=0)return!1
r.push(q.dQ(a))}return!0},
eP(a,b){A.k(this).c.a(b)
if(u.gJ.a(a[b])!=null)return!1
a[b]=this.dQ(b)
return!0},
dQ(a){var t=this,s=new A.ik(A.k(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
iB(a){return J.bn(a)&1073741823},
jr(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aY(a[s].a,b))return s
return-1},
$inZ:1}
A.ik.prototype={}
A.cZ.prototype={
gI(){var t=this.d
return t==null?this.$ti.c.a(t):t},
E(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.f(A.aK(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.m("1?").a(s.a)
t.c=s.b
return!0}},
$iA:1}
A.jL.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:35}
A.F.prototype={
gG(a){return new A.cA(a,this.gq(a),A.aX(a).m("cA<F.E>"))},
aR(a,b){return this.h(a,b)},
ga8(a){return this.gq(a)===0},
gcV(a){if(this.gq(a)===0)throw A.f(A.ez())
return this.h(a,0)},
gbP(a){if(this.gq(a)===0)throw A.f(A.ez())
return this.h(a,this.gq(a)-1)},
bL(a,b){var t,s=this.gq(a)
for(t=0;t<s;++t){if(J.aY(this.h(a,t),b))return!0
if(s!==this.gq(a))throw A.f(A.aK(a))}return!1},
b7(a,b){return A.cU(a,b,null,A.aX(a).m("F.E"))},
ho(a,b){return A.cU(a,0,A.p3(b,"count",u.p),A.aX(a).m("F.E"))},
cc(a,b,c){var t,s=this.gq(a)
A.aS(b,c,s)
t=A.r(this.d8(a,b,c),A.aX(a).m("F.E"))
return t},
d8(a,b,c){A.aS(b,c,this.gq(a))
return A.cU(a,b,c,A.aX(a).m("F.E"))},
a7(a,b,c,d){var t
A.aX(a).m("F.E?").a(d)
A.aS(b,c,this.gq(a))
for(t=b;t<c;++t)this.i(a,t,d)},
a4(a,b,c,d,e){var t,s,r,q,p
A.aX(a).m("e<F.E>").a(d)
A.aS(b,c,this.gq(a))
t=c-b
if(t===0)return
A.aR(e,"skipCount")
if(u.c.b(d)){s=e
r=d}else{r=J.iD(d,e).dF(0,!1)
s=0}q=J.a3(r)
if(s+t>q.gq(r))throw A.f(A.nP())
if(s<b)for(p=t-1;p>=0;--p)this.i(a,b+p,q.h(r,s+p))
else for(p=0;p<t;++p)this.i(a,b+p,q.h(r,s+p))},
ai(a,b,c,d){return this.a4(a,b,c,d,0)},
dJ(a,b,c){A.aX(a).m("e<F.E>").a(c)
this.ai(a,b,b+c.length,c)},
H(a){return A.jq(a,"[","]")},
$iy:1,
$ie:1,
$it:1}
A.Y.prototype={
bm(a,b){var t,s,r,q=A.k(this)
q.m("~(Y.K,Y.V)").a(b)
for(t=this.gbD(),t=t.gG(t),q=q.m("Y.V");t.E();){s=t.gI()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gcU(){return this.gbD().hd(0,new A.jN(this),A.k(this).m("a8<Y.K,Y.V>"))},
he(a,b,c,d){var t,s,r,q,p,o=A.k(this)
o.b0(c).b0(d).m("a8<1,2>(Y.K,Y.V)").a(b)
t=A.E(c,d)
for(s=this.gbD(),s=s.gG(s),o=o.m("Y.V");s.E();){r=s.gI()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.i(0,p.a,p.b)}return t},
gq(a){var t=this.gbD()
return t.gq(t)},
H(a){return A.mr(this)},
$iaP:1}
A.jN.prototype={
$1(a){var t=this.a,s=A.k(t)
s.m("Y.K").a(a)
t=t.h(0,a)
if(t==null)t=s.m("Y.V").a(t)
return new A.a8(a,t,s.m("a8<Y.K,Y.V>"))},
$S(){return A.k(this.a).m("a8<Y.K,Y.V>(Y.K)")}}
A.jO.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.C(a)
s.a=(s.a+=t)+": "
t=A.C(b)
s.a+=t},
$S:43}
A.eE.prototype={
gG(a){var t=this
return new A.fq(t,t.c,t.d,t.b,t.$ti.m("fq<1>"))},
ga8(a){return this.b===this.c},
gq(a){return(this.c-this.b&this.a.length-1)>>>0},
aR(a,b){var t,s,r=this,q=r.gq(0)
if(0>b||b>=q)A.a1(A.hb(b,q,r,null,"index"))
q=r.a
t=q.length
s=(r.b+b&t-1)>>>0
if(!(s>=0&&s<t))return A.a(q,s)
s=q[s]
return s==null?r.$ti.c.a(s):s},
bB(a,b){var t,s,r,q,p,o,n,m,l=this,k=l.$ti
k.m("e<1>").a(b)
t=b.length
s=l.gq(0)
r=s+t
q=l.a
p=q.length
if(r>=p){o=A.O(A.qZ(r+(r>>>1)),null,!1,k.m("1?"))
l.c=l.le(o)
l.a=o
l.b=0
B.c.a4(o,s,r,b,0)
l.c+=t}else{k=l.c
n=p-k
if(t<n){B.c.a4(q,k,k+t,b,0)
l.c+=t}else{m=t-n
B.c.a4(q,k,k+n,b,0)
B.c.a4(l.a,0,m,b,n)
l.c=m}}++l.d},
H(a){return A.jq(this,"{","}")},
hn(){var t,s,r=this,q=r.b
if(q===r.c)throw A.f(A.ez());++r.d
t=r.a
if(!(q<t.length))return A.a(t,q)
s=t[q]
if(s==null)s=r.$ti.c.a(s)
B.c.i(t,q,null)
r.b=(r.b+1&r.a.length-1)>>>0
return s},
le(a){var t,s,r,q,p,o=this
o.$ti.m("t<1?>").a(a)
t=o.b
s=o.c
r=o.a
if(t<=s){q=s-t
B.c.a4(a,0,q,r,t)
return q}else{p=r.length-t
B.c.a4(a,0,p,r,t)
B.c.a4(a,p,p+o.c,o.a,0)
return o.c+p}},
$irm:1}
A.fq.prototype={
gI(){var t=this.e
return t==null?this.$ti.c.a(t):t},
E(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.a1(A.aK(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iA:1}
A.cc.prototype={
bB(a,b){var t
A.k(this).m("e<1>").a(b)
for(t=b.gG(b);t.E();)this.D(0,t.gI())},
H(a){return A.jq(this,"{","}")},
b7(a,b){return A.om(this,b,A.k(this).c)},
aR(a,b){var t,s
A.aR(b,"index")
t=this.gG(this)
for(s=b;t.E();){if(s===0)return t.gI();--s}throw A.f(A.hb(b,b-s,this,null,"index"))},
$iy:1,
$ie:1}
A.fx.prototype={}
A.ii.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.iD(b):t}},
gq(a){return this.b==null?this.c.a:this.dh().length},
gbD(){if(this.b==null){var t=this.c
return new A.ay(t,A.k(t).m("ay<1>"))}return new A.ij(this)},
bm(a,b){var t,s,r,q,p=this
u.lc.a(b)
if(p.b==null)return p.c.bm(0,b)
t=p.dh()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.lw(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.f(A.aK(p))}},
dh(){var t=u.lH.a(this.c)
if(t==null)t=this.c=A.j(Object.keys(this.a),u.s)
return t},
iD(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.lw(this.a[a])
return this.b[a]=t}}
A.ij.prototype={
gq(a){return this.a.gq(0)},
aR(a,b){var t=this.a
if(t.b==null)t=t.gbD().aR(0,b)
else{t=t.dh()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gG(a){var t=this.a
if(t.b==null){t=t.gbD()
t=t.gG(t)}else{t=t.dh()
t=new J.ck(t,t.length,A.a9(t).m("ck<1>"))}return t}}
A.lr.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:true})
return t}catch(s){}return null},
$S:14}
A.lq.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:false})
return t}catch(s){}return null},
$S:14}
A.ln.prototype={
bM(a){var t,s,r=a.length,q=A.aS(0,null,r),p=new Uint8Array(q)
for(t=0;t<q;++t){if(!(t<r))return A.a(a,t)
s=a.charCodeAt(t)
if((s&4294967040)!==0)throw A.f(A.nj(a,"string","Contains invalid characters."))
if(!(t<q))return A.a(p,t)
p[t]=s}return p}}
A.lm.prototype={
bM(a){var t,s,r,q
u.L.a(a)
t=a.length
s=A.aS(0,null,t)
for(r=0;r<s;++r){if(!(r<t))return A.a(a,r)
q=a[r]
if((q&4294967040)!==0){if(!this.a)throw A.f(A.bs("Invalid value in input: "+q,null,null))
return this.iE(a,0,s)}}return A.f7(a,0,s)},
iE(a,b,c){var t,s,r,q
u.L.a(a)
for(t=a.length,s=b,r="";s<c;++s){if(!(s<t))return A.a(a,s)
q=a[s]
r+=A.dG((q&4294967040)!==0?65533:q)}return r.charCodeAt(0)==0?r:r}}
A.iJ.prototype={
bM(a){var t,s,r,q=A.aS(0,null,a.length)
if(0===q)return new Uint8Array(0)
t=new A.l7()
s=t.ei(a,0,q)
s.toString
r=t.a
if(r<-1)A.a1(A.bs("Missing padding character",a,q))
if(r>0)A.a1(A.bs("Invalid length, must be multiple of four",a,q))
t.a=-1
return s}}
A.l7.prototype={
ei(a,b,c){var t,s=this,r=s.a
if(r<0){s.a=A.ou(a,b,c,r)
return null}if(b===c)return new Uint8Array(0)
t=A.tl(a,b,c,r)
s.a=A.tn(a,b,c,t,0,s.a)
return t}}
A.cm.prototype={}
A.fT.prototype={}
A.fV.prototype={}
A.hu.prototype={
lu(a,b){var t=A.uq(a,this.glD().a)
return t},
glD(){return B.df}}
A.jB.prototype={}
A.hv.prototype={
cA(a){var t
u.L.a(a)
t=B.dg.bM(a)
return t}}
A.jE.prototype={}
A.jD.prototype={}
A.i4.prototype={
lt(a,b){u.L.a(a)
return(b===!0?B.kZ:B.kY).bM(a)}}
A.i5.prototype={
bM(a){return new A.ip(this.a).eR(u.L.a(a),0,null,!0)}}
A.ip.prototype={
eR(a,b,c,d){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=A.aS(b,c,a.length)
if(b===t)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.tJ(a,b,t)
t-=b
q=b
b=0}if(t-b>=15){p=m.a
o=A.tI(p,r,b,t)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.dT(r,b,t,!0)
p=m.b
if((p&1)!==0){n=A.tK(p)
m.b=0
throw A.f(A.bs(n,a,q+m.c))}return o},
dT(a,b,c,d){var t,s,r=this
if(c-b>1000){t=B.a.S(b+c,2)
s=r.dT(a,b,t,!1)
if((r.b&1)!==0)return s
return s+r.dT(a,t,c,d)}return r.ly(a,b,c,d)},
ly(a,b,c,a0){var t,s,r,q,p,o,n,m,l=this,k="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",i=65533,h=l.b,g=l.c,f=new A.f6(""),e=b+1,d=a.length
if(!(b>=0&&b<d))return A.a(a,b)
t=a[b]
A:for(s=l.a;;){for(;;e=p){if(!(t>=0&&t<256))return A.a(k,t)
r=k.charCodeAt(t)&31
g=h<=32?t&61694>>>r:(t&63|g<<6)>>>0
q=h+r
if(!(q>=0&&q<144))return A.a(j,q)
h=j.charCodeAt(q)
if(h===0){q=A.dG(g)
f.a+=q
if(e===c)break A
break}else if((h&1)!==0){if(s)switch(h){case 69:case 67:q=A.dG(i)
f.a+=q
break
case 65:q=A.dG(i)
f.a+=q;--e
break
default:q=A.dG(i)
f.a=(f.a+=q)+q
break}else{l.b=h
l.c=e-1
return""}h=0}if(e===c)break A
p=e+1
if(!(e>=0&&e<d))return A.a(a,e)
t=a[e]}p=e+1
if(!(e>=0&&e<d))return A.a(a,e)
t=a[e]
if(t<128){for(;;){if(!(p<c)){o=c
break}n=p+1
if(!(p>=0&&p<d))return A.a(a,p)
t=a[p]
if(t>=128){o=n-1
p=n
break}p=n}if(o-e<20)for(m=e;m<o;++m){if(!(m<d))return A.a(a,m)
q=A.dG(a[m])
f.a+=q}else{q=A.f7(a,e,o)
f.a+=q}if(o===c)break A
e=p}else e=p}if(a0&&h>32)if(s){d=A.dG(i)
f.a+=d}else{l.b=77
l.c=c
return""}l.b=h
l.c=g
d=f.a
return d.charCodeAt(0)==0?d:d}}
A.la.prototype={
H(a){return this.ab()}}
A.a2.prototype={}
A.fK.prototype={
H(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.j0(t)
return"Assertion failed"}}
A.fa.prototype={}
A.bp.prototype={
gdX(){return"Invalid argument"+(!this.a?"(s)":"")},
gdW(){return""},
H(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.C(q),o=t.gdX()+r+p
if(!t.a)return o
return o+t.gdW()+": "+A.j0(t.gek())},
gek(){return this.b}}
A.bI.prototype={
gek(){return A.oP(this.b)},
gdX(){return"RangeError"},
gdW(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.C(r):""
else if(r==null)t=": Not greater than or equal to "+A.C(s)
else if(r>s)t=": Not in inclusive range "+A.C(s)+".."+A.C(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.C(s)
return t}}
A.ha.prototype={
gek(){return A.l(this.b)},
gdX(){return"RangeError"},
gdW(){if(A.l(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
$ibI:1,
gq(a){return this.f}}
A.fb.prototype={
H(a){return"Unsupported operation: "+this.a}}
A.i2.prototype={
H(a){return"UnimplementedError: "+this.a}}
A.dK.prototype={
H(a){return"Bad state: "+this.a}}
A.fR.prototype={
H(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.j0(t)+"."}}
A.hz.prototype={
H(a){return"Out of Memory"},
$ia2:1}
A.f5.prototype={
H(a){return"Stack Overflow"},
$ia2:1}
A.lb.prototype={
H(a){return"Exception: "+this.a}}
A.b_.prototype={
H(a){var t,s,r,q,p,o,n,m,l,k,j,i=this.a,h=""!==i?"FormatException: "+i:"FormatException",g=this.c,f=this.b
if(typeof f=="string"){if(g!=null)t=g<0||g>f.length
else t=!1
if(t)g=null
if(g==null){if(f.length>78)f=B.t.ex(f,0,75)+"..."
return h+"\n"+f}for(s=f.length,r=1,q=0,p=!1,o=0;o<g;++o){if(!(o<s))return A.a(f,o)
n=f.charCodeAt(o)
if(n===10){if(q!==o||!p)++r
q=o+1
p=!1}else if(n===13){++r
q=o+1
p=!0}}h=r>1?h+(" (at line "+r+", character "+(g-q+1)+")\n"):h+(" (at character "+(g+1)+")\n")
for(o=g;o<s;++o){if(!(o>=0))return A.a(f,o)
n=f.charCodeAt(o)
if(n===10||n===13){s=o
break}}m=""
if(s-q>78){l="..."
if(g-q<75){k=q+75
j=q}else{if(s-g<75){j=s-75
k=s
l=""}else{j=g-36
k=g+36}m="..."}}else{k=s
j=q
l=""}return h+m+B.t.ex(f,j,k)+l+"\n"+B.t.bE(" ",g-j+m.length)+"^\n"}else return g!=null?h+(" (at offset "+A.C(g)+")"):h}}
A.e.prototype={
hd(a,b,c){var t=A.k(this)
return A.r_(this,t.b0(c).m("1(e.E)").a(b),t.m("e.E"),c)},
mi(a,b){var t=A.k(this)
return new A.aT(this,t.m("U(e.E)").a(b),t.m("aT<e.E>"))},
bC(a,b){var t
A.k(this).m("U(e.E)").a(b)
for(t=this.gG(this);t.E();)if(b.$1(t.gI()))return!0
return!1},
dF(a,b){var t=A.k(this).m("e.E")
if(b)t=A.r(this,t)
else{t=A.r(this,t)
t.$flags=1
t=t}return t},
gq(a){var t,s=this.gG(this)
for(t=0;s.E();)++t
return t},
b7(a,b){return A.om(this,b,A.k(this).m("e.E"))},
aR(a,b){var t,s
A.aR(b,"index")
t=this.gG(this)
for(s=b;t.E();){if(s===0)return t.gI();--s}throw A.f(A.hb(b,b-s,this,null,"index"))},
H(a){return A.qO(this,"(",")")}}
A.a8.prototype={
H(a){return"MapEntry("+A.C(this.a)+": "+A.C(this.b)+")"}}
A.cF.prototype={
gJ(a){return A.W.prototype.gJ.call(this,0)},
H(a){return"null"}}
A.W.prototype={$iW:1,
a0(a,b){return this===b},
gJ(a){return A.f_(this)},
H(a){return"Instance of '"+A.hJ(this)+"'"},
gaO(a){return A.v8(this)},
toString(){return this.H(this)}}
A.f6.prototype={
gq(a){return this.a.length},
H(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.fX.prototype={
h(a,b){var t=!0
if(typeof b!="number")t=typeof b=="string"
if(t)A.nv(b)
return this.a.get(b)},
H(a){return"Expando:null"}}
A.jd.prototype={
hV(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a0.length
for(t=0;t<a;++t){s=a0[t]
if(s>b.b)b.b=s
if(s<b.c)b.c=s}s=b.b
if(s>15)throw A.f(B.d6)
r=s+1
q=new Uint16Array(r)
for(p=0;p<a;++p){o=a0[p]
if(o!==0){if(!(o>=0&&o<r))return A.a(q,o)
n=q[o]
if(!(o<r))return A.a(q,o)
q[o]=n+1}}for(m=1,l=1;l<=s;++l){m=(m<<1>>>0)-q[l]
if(m<0)throw A.f(B.d8)}if(m>0)r=s>(a1?0:1)
else r=!1
if(r)throw A.f(B.d7)
k=B.a.U(1,s)
s=b.a=new Uint32Array(k)
for(r=b.b,n=a0.length,j=1,i=0,h=2;j<=r;){for(g=j<<16,t=0;t<a;++t){if(!(t<n))return A.a(a0,t)
if(a0[t]===j){for(f=i,e=0,d=0;d<j;++d){e=(e<<1|f&1)>>>0
f=f>>>1}for(c=(g|t)>>>0,d=e;d<k;d+=h){if(!(d>=0&&d<k))return A.a(s,d)
s[d]=c}++i}}++j
i=i<<1>>>0
h=h<<1>>>0}}}
A.eu.prototype={
ab(){return"InflateFormat."+this.b}}
A.et.prototype={
glP(){var t,s=this.x
if(s==null)return 32768
t=s.e+s.f-this.y
return t>32768?t:32768},
lx(a){var t,s,r,q,p,o,n,m,l,k,j,i=this,h="Truncated zlib stream"
switch(i.w.a){case 0:t=i.a
s=t.c
r=t.d
r===$&&A.c()
if(s>=r){if(i.e===0&&i.b!==B.db)throw A.f(A.aJ("Empty input is not a "+i.b.b+" stream"))
i.w=B.cu
return!1}if(i.b===B.aa){A.uN(t)
if(!i.kw()){if(i.e!==0)throw A.f(A.aJ("Data after the last gzip member"))
t.c=s
i.b=B.U}}if(i.b===B.U){if(t.gq(0)<2)A.a1(A.aJ(h))
q=t.F()
p=t.F()
if((q&15)!==8)A.a1(A.aJ("Only deflate compression is supported"))
if(B.a.T(q*256+p,31)!==0)A.a1(A.aJ("Invalid zlib header"))
if((p&32)!==0)A.a1(A.aJ("zlib preset dictionaries are not supported"))}i.f=a.e+a.f
i.r=i.b===B.U?1:0
i.d=new A.jo(t,a)
i.w=B.l3
return!0
case 1:t=a.e
s=a.f
i.x=a
o=i.y=t+s
if(!i.d.lQ())i.w=B.l4
i.x=null
t=a.e
s=a.f
if(t+s>o){n=a.au(o)
t=i.b
if(t===B.aa)i.r=A.bb(n,i.r)
else if(t===B.U)i.r=A.pe(n,i.r)}return!0
case 2:t=i.b
if(t===B.aa){t=i.a
if(t.gq(0)<8)throw A.f(A.aJ("Truncated gzip stream"))
m=t.l()
l=t.l()
if(B.a.T(a.e+a.f-i.f,4294967296)!==l)throw A.f(A.aJ("gzip member length does not match"))
t=i.r
if(m!==t)throw A.f(A.mb("Invalid gzip checksum"))}else if(t===B.U){t=i.a
if(t.gq(0)<4)throw A.f(A.aJ(h))
for(k=0,j=0;j<4;++j){s=t.b
s.toString
r=t.c++
if(!(r>=0&&r<s.length))return A.a(s,r)
k=(k<<8|s[r])>>>0}t=i.r
if(k!==t)throw A.f(A.mb("Invalid zlib checksum"))}++i.e
t=i.b===B.aa
i.w=t?B.aT:B.cu
return t
case 3:return!1}},
kw(){var t,s,r=this.a
if(r.gq(0)<10)return!1
if(r.n()!==35615)return!1
if(r.F()!==8)return!1
t=r.F()
r.l()
r.F()
r.F()
if((t&4)!==0){if(r.gq(0)<2)return!1
s=r.n()
if(r.gq(0)<s)return!1
r.b7(0,s)}if((t&8)!==0&&!this.fw())return!1
if((t&16)!==0&&!this.fw())return!1
if((t&2)!==0){if(r.gq(0)<2)return!1
r.n()}return!0},
fw(){var t,s,r=this.a
for(;;){t=r.c
s=r.d
s===$&&A.c()
if(!(t<s))break
s=r.b
s.toString
r.c=t+1
if(!(t>=0&&t<s.length))return A.a(s,t)
if(s[t]===0)return!0}return!1},
$iqi:1}
A.dT.prototype={
ab(){return"_State."+this.b}}
A.l6.prototype={}
A.lt.prototype={
h8(a,b,c){var t,s
u.L.a(a)
t=a.length
s=A.rc(B.a3,t<32768?t+64:null)
this.lF(A.mi(a,B.W,null,null),s,b,!1,c)
return J.H(B.d.gt(s.c),s.c.byteOffset,s.b)},
lF(a,b,c,d,e){var t=b.a
b.a=B.a3
try{this.lf(a,b,c,e)}finally{b.sln(t)}},
lf(a,b,c,d){var t,s,r,q,p,o,n,m,l,k
if(d===8)t=9
else t=d
s=(t-8<<4|8)>>>0
b.C(s)
r=s*256
for(q=0;p=(q|0)>>>0,B.a.T(r+p,31)!==0;)++q
b.C(p)
o=a.c
n=A.v6(a)
a.c=o
p=c==null?6:c
m=a.gq(0)
A.qt(a,m,p,b,d)
p=n&255
m=n>>>24&255
l=n>>>16&255
k=n>>>8&255
if(b.a===B.a3){b.C(m)
b.C(l)
b.C(k)
b.C(p)}else{b.C(p)
b.C(k)
b.C(l)
b.C(m)}}}
A.dP.prototype={
ab(){return"_DeflateFlushMode."+this.b}}
A.iY.prototype={
jH(a,b,c){var t,s,r,q,p,o,n=this
if(c===8)c=9
t=!0
if(c>=9)if(c<=15)t=a>9
if(t)throw A.f(A.bq("Invalid Deflate parameters"))
s=n.jw(a)
if(s==null)return!1
$.bX.b=s
n.p1=new Uint16Array(1146)
n.p2=new Uint16Array(122)
n.p3=new Uint16Array(78)
if(b!=null&&b>=0){t=b+262
r=9
for(;;){if(!(r<c&&B.a.O(1,r)<=t))break;++r}t=b+2
q=10
for(;;){if(!(q<14&&B.a.O(1,q)<t))break;++q}p=q
c=r}else p=14
n.as=c
t=n.Q=B.a.O(1,c)
n.at=t-1
n.db=15
n.cy=32768
n.dx=32767
n.dy=5
n.ax=new Uint8Array(t*2)
n.ch=new Uint16Array(t)
n.CW=new Uint16Array(32768)
t=n.y1=B.a.O(1,p)
o=t*4
n.f=new Uint8Array(o)
n.r=o
n.bN=t
n.xr=3*t
n.k4=a
n.w=n.x=n.ok=0
n.c=113
n.d=0
t=n.p4
t.a=n.p1
t.c=$.pR()
t=n.R8
t.a=n.p2
t.c=$.pQ()
t=n.RG
t.a=n.p3
t.c=$.pP()
n.bl=n.aS=0
n.bZ=8
n.fc()
n.ay=2*n.Q
n.k2=n.fr=n.id=0
n.fx=n.k3=2
n.cx=n.go=0
return!0},
ja(a){var t,s,r,q,p=this,o=p.x
o===$&&A.c()
if(o!==0)p.e_()
o=p.a
t=o.c
o=o.d
o===$&&A.c()
s=!0
if(t>=o){o=p.k2
o===$&&A.c()
if(o===0)o=a!==B.as&&p.c!==666
else o=s}else o=s
if(o){switch($.bX.cL().e){case 0:r=p.jd(a)
break
case 1:r=p.jb(a)
break
case 2:r=p.jc(a)
break
default:r=-1
break}o=r===2
if(o||r===3)p.c=666
if(r===0||o)return 0
if(r===1){if(a===B.l1){p.aE(2,3)
o=$.m6()
p.cv(256,o)
p.h_()
t=p.bZ
t===$&&A.c()
s=p.bl
s===$&&A.c()
if(1+t+10-s<9){p.aE(2,3)
p.cv(256,o)
p.h_()}p.bZ=7}else{p.fD(0,0,!1)
if(a===B.l2){o=p.cy
o===$&&A.c()
t=p.CW
q=0
for(;q<o;++q){t===$&&A.c()
t.$flags&2&&A.b(t)
if(!(q<t.length))return A.a(t,q)
t[q]=0}}}p.e_()}}if(a!==B.a8)return 0
return 1},
fc(){var t=this,s=t.p1
s===$&&A.c()
B.w.a7(s,0,572,0)
s=t.p2
s===$&&A.c()
B.w.a7(s,0,60,0)
s=t.p3
s===$&&A.c()
B.w.a7(s,0,38,0)
s=t.p1
s.$flags&2&&A.b(s)
s[512]=1
t.y2=t.cj=t.aM=t.bO=0},
ea(a,b){var t,s,r,q,p,o,n=this.ry
if(!(b>=0&&b<573))return A.a(n,b)
t=n[b]
s=b<<1>>>0
r=n.$flags|0
q=this.x2
for(;;){p=this.to
p===$&&A.c()
if(!(s<=p))break
if(s<p){p=s+1
if(!(p>=0&&p<573))return A.a(n,p)
p=n[p]
if(!(s>=0&&s<573))return A.a(n,s)
p=A.nt(a,p,n[s],q)}else p=!1
if(p)++s
if(!(s>=0&&s<573))return A.a(n,s)
if(A.nt(a,t,n[s],q))break
p=n[s]
r&2&&A.b(n)
if(!(b>=0&&b<573))return A.a(n,b)
n[b]=p
o=s<<1>>>0
b=s
s=o}r&2&&A.b(n)
if(!(b>=0&&b<573))return A.a(n,b)
n[b]=t},
fq(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=a.length
if(1>=i)return A.a(a,1)
t=a[1]
if(t===0){s=138
r=3}else{s=7
r=4}q=(b+1)*2+1
a.$flags&2&&A.b(a)
if(!(q>=0&&q<i))return A.a(a,q)
a[q]=65535
for(q=this.p3,p=0,o=-1,n=0;p<=b;t=l){++p
m=p*2+1
if(!(m<i))return A.a(a,m)
l=a[m];++n
if(n<s&&t===l)continue
else{k=3
if(n<r){q===$&&A.c()
m=t*2
if(!(m<78))return A.a(q,m)
j=q[m]
q.$flags&2&&A.b(q)
q[m]=j+n}else if(t!==0){if(t!==o){q===$&&A.c()
m=t*2
if(!(m<78))return A.a(q,m)
j=q[m]
q.$flags&2&&A.b(q)
q[m]=j+1}q===$&&A.c()
m=q[32]
q.$flags&2&&A.b(q)
q[32]=m+1}else if(n<=10){q===$&&A.c()
m=q[34]
q.$flags&2&&A.b(q)
q[34]=m+1}else{q===$&&A.c()
m=q[36]
q.$flags&2&&A.b(q)
q[36]=m+1}}if(l===0){r=k
s=138}else if(t===l){r=k
s=6}else{s=7
r=4}o=t
n=0}},
is(){var t,s,r=this,q=r.p1
q===$&&A.c()
t=r.p4.b
t===$&&A.c()
r.fq(q,t)
t=r.p2
t===$&&A.c()
q=r.R8.b
q===$&&A.c()
r.fq(t,q)
r.RG.dN(r)
for(s=18;s>=3;--s){q=r.p3
q===$&&A.c()
t=$.n8()
if(!(s<t.length))return A.a(t,s)
t=t[s]*2+1
if(!(t<78))return A.a(q,t)
if(q[t]!==0)break}q=r.aM
q===$&&A.c()
r.aM=q+(3*(s+1)+5+5+4)
return s},
kS(a,b,c){var t,s,r,q,p=this
p.aE(a-257,5)
t=b-1
p.aE(t,5)
p.aE(c-4,4)
for(s=0;s<c;++s){r=p.p3
r===$&&A.c()
q=$.n8()
if(!(s<q.length))return A.a(q,s)
q=q[s]*2+1
if(!(q<78))return A.a(r,q)
p.aE(r[q],3)}r=p.p1
r===$&&A.c()
p.fs(r,a-1)
r=p.p2
r===$&&A.c()
p.fs(r,t)},
fs(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.length
if(1>=g)return A.a(a,1)
t=a[1]
if(t===0){s=138
r=3}else{s=7
r=4}for(q=0,p=-1,o=0;q<=b;t=m){++q
n=q*2+1
if(!(n<g))return A.a(a,n)
m=a[n];++o
if(o<s&&t===m)continue
else{l=3
if(o<r){n=t*2
k=n+1
do{j=h.p3
j===$&&A.c()
if(!(n<78))return A.a(j,n)
i=j[n]
if(!(k<78))return A.a(j,k)
h.aE(i&65535,j[k]&65535)}while(--o,o!==0)}else if(t!==0){if(t!==p){n=h.p3
n===$&&A.c()
k=t*2
if(!(k<78))return A.a(n,k)
j=n[k];++k
if(!(k<78))return A.a(n,k)
h.aE(j&65535,n[k]&65535);--o}n=h.p3
n===$&&A.c()
h.aE(n[32]&65535,n[33]&65535)
h.aE(o-3,2)}else{n=h.p3
if(o<=10){n===$&&A.c()
h.aE(n[34]&65535,n[35]&65535)
h.aE(o-3,3)}else{n===$&&A.c()
h.aE(n[36]&65535,n[37]&65535)
h.aE(o-11,7)}}}if(m===0){r=l
s=138}else if(t===m){r=l
s=6}else{s=7
r=4}p=t
o=0}},
kn(a,b,c){var t,s,r=this
if(c===0)return
t=r.f
t===$&&A.c()
s=r.x
s===$&&A.c()
B.d.a4(t,s,s+c,a,b)
r.x=r.x+c},
bq(a){var t,s=this.f
s===$&&A.c()
t=this.x
t===$&&A.c()
this.x=t+1
s.$flags&2&&A.b(s)
if(!(t>=0&&t<s.length))return A.a(s,t)
s[t]=a},
cv(a,b){var t,s=a*2,r=b.length
if(!(s<r))return A.a(b,s)
t=b[s];++s
if(!(s<r))return A.a(b,s)
this.aE(t&65535,b[s]&65535)},
aE(a,b){var t,s=this,r=s.bl
r===$&&A.c()
t=s.aS
if(r>16-b){t===$&&A.c()
r=s.aS=(t|B.a.U(a,r)&65535)>>>0
s.bq(r)
s.bq(A.aI(r,8))
s.aS=A.aI(a,16-s.bl)
s.bl=s.bl+(b-16)}else{t===$&&A.c()
s.aS=(t|B.a.U(a,r)&65535)>>>0
s.bl=r+b}},
cN(a,b){var t,s,r,q,p,o=this,n=o.f
n===$&&A.c()
t=o.bN
t===$&&A.c()
s=o.y2
s===$&&A.c()
s=t+s*2
t=A.aI(a,8)
n.$flags&2&&A.b(n)
if(!(s<n.length))return A.a(n,s)
n[s]=t
t=o.f
s=o.bN
n=o.y2
s=s+n*2+1
t.$flags&2&&A.b(t)
r=t.length
if(!(s<r))return A.a(t,s)
t[s]=a
s=o.xr
s===$&&A.c()
s+=n
if(!(s<r))return A.a(t,s)
t[s]=b
o.y2=n+1
if(a===0){n=o.p1
n===$&&A.c()
t=b*2
if(!(t>=0&&t<1146))return A.a(n,t)
s=n[t]
n.$flags&2&&A.b(n)
n[t]=s+1}else{n=o.cj
n===$&&A.c()
o.cj=n+1
n=o.p1
n===$&&A.c()
t=$.na()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=(t[b]+256+1)*2
if(!(t<1146))return A.a(n,t)
s=n[t]
n.$flags&2&&A.b(n)
n[t]=s+1
s=o.p2
s===$&&A.c()
t=A.ox(a-1)*2
if(!(t<122))return A.a(s,t)
n=s[t]
s.$flags&2&&A.b(s)
s[t]=n+1}n=o.y2
if((n&8191)===0){t=o.k4
t===$&&A.c()
t=t>2}else t=!1
if(t){q=n*8
n=o.id
n===$&&A.c()
t=o.fr
t===$&&A.c()
for(p=0;p<30;++p){s=o.p2
s===$&&A.c()
r=p*2
if(!(r<122))return A.a(s,r)
r=s[r]
s=$.m5()
if(!(p<s.length))return A.a(s,p)
q+=r*(5+s[p])}q=A.aI(q,3)
s=o.cj
s===$&&A.c()
r=o.y2
if(s<r/2&&q<(n-t)/2)return!0
n=r}t=o.y1
t===$&&A.c()
return n===t-1},
eQ(a,b){var t,s,r,q,p,o,n,m,l=this,k=l.y2
k===$&&A.c()
if(k!==0){t=0
do{k=l.f
k===$&&A.c()
s=l.bN
s===$&&A.c()
s+=t*2
r=k.length
if(!(s<r))return A.a(k,s)
q=k[s];++s
if(!(s<r))return A.a(k,s)
p=q<<8&65280|k[s]&255
s=l.xr
s===$&&A.c()
s+=t
if(!(s<r))return A.a(k,s)
o=k[s]&255;++t
if(p===0)l.cv(o,a)
else{k=$.na()
if(!(o<k.length))return A.a(k,o)
n=k[o]
l.cv(n+256+1,a)
k=$.n9()
if(!(n<k.length))return A.a(k,n)
m=k[n]
if(m!==0){k=$.pN()
if(!(n<k.length))return A.a(k,n)
l.aE(o-k[n],m)}--p
n=A.ox(p)
l.cv(n,b)
k=$.m5()
if(!(n<k.length))return A.a(k,n)
m=k[n]
if(m!==0){k=$.pM()
if(!(n<k.length))return A.a(k,n)
l.aE(p-k[n],m)}}}while(t<l.y2)}l.cv(256,a)
if(513>=a.length)return A.a(a,513)
l.bZ=a[513]},
hE(){var t,s,r,q,p
for(t=this.p1,s=0,r=0;s<7;){t===$&&A.c()
q=s*2
if(!(q<1146))return A.a(t,q)
r+=t[q];++s}for(p=0;s<128;){t===$&&A.c()
q=s*2
if(!(q<1146))return A.a(t,q)
p+=t[q];++s}while(s<256){t===$&&A.c()
q=s*2
if(!(q<1146))return A.a(t,q)
r+=t[q];++s}this.y=r>A.aI(p,2)?0:1},
h_(){var t=this,s=t.bl
s===$&&A.c()
if(s===16){s=t.aS
s===$&&A.c()
t.bq(s)
t.bq(A.aI(s,8))
t.bl=t.aS=0}else if(s>=8){s=t.aS
s===$&&A.c()
t.bq(s)
t.aS=A.aI(t.aS,8)
t.bl=t.bl-8}},
eJ(){var t=this,s=t.bl
s===$&&A.c()
if(s>8){s=t.aS
s===$&&A.c()
t.bq(s)
t.bq(A.aI(s,8))}else if(s>0){s=t.aS
s===$&&A.c()
t.bq(s)}t.bl=t.aS=0},
c4(a){var t,s,r,q,p,o=this,n=o.fr
n===$&&A.c()
if(n>=0)t=n
else t=-1
s=o.id
s===$&&A.c()
n=s-n
s=o.k4
s===$&&A.c()
if(s>0){if(o.y===2)o.hE()
o.p4.dN(o)
o.R8.dN(o)
r=o.is()
s=o.aM
s===$&&A.c()
q=A.aI(s+3+7,3)
s=o.bO
s===$&&A.c()
p=A.aI(s+3+7,3)
if(p<=q)q=p}else{p=n+5
q=p
r=0}if(n+4<=q&&t!==-1)o.fD(t,n,a)
else if(p===q){o.aE(2+(a?1:0),3)
o.eQ($.m6(),$.nb())}else{o.aE(4+(a?1:0),3)
n=o.p4.b
n===$&&A.c()
t=o.R8.b
t===$&&A.c()
o.kS(n+1,t+1,r+1)
t=o.p1
t===$&&A.c()
n=o.p2
n===$&&A.c()
o.eQ(t,n)}o.fc()
if(a)o.eJ()
o.fr=o.id
o.e_()},
jd(a){var t,s,r,q,p,o=this,n=o.r
n===$&&A.c()
t=n-5
t=65535>t?t:65535
for(n=a===B.as;;){s=o.k2
s===$&&A.c()
if(s<=1){o.dZ()
s=o.k2
r=s===0
if(r&&n)return 0
if(r)break}r=o.id
r===$&&A.c()
s=o.id=r+s
o.k2=0
r=o.fr
r===$&&A.c()
q=r+t
if(s>=q){o.k2=s-q
o.id=q
o.c4(!1)}s=o.id
r=o.fr
p=o.Q
p===$&&A.c()
if(s-r>=p-262)o.c4(!1)}n=a===B.a8
o.c4(n)
return n?3:1},
fD(a,b,c){var t,s=this
s.aE(c?1:0,3)
s.eJ()
s.bZ=8
s.bq(b)
s.bq(A.aI(b,8))
t=(~b>>>0)+65536&65535
s.bq(t)
s.bq(A.aI(t,8))
t=s.ax
t===$&&A.c()
s.kn(t,a,b)},
dZ(){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.a
do{t=i.ay
t===$&&A.c()
s=i.k2
s===$&&A.c()
r=i.id
r===$&&A.c()
q=t-s-r
if(q===0&&r===0&&s===0){t=i.Q
t===$&&A.c()
q=t}else{t=i.Q
t===$&&A.c()
if(r>=t+t-262){s=i.ax
s===$&&A.c()
B.d.a4(s,0,t,s,t)
t=i.k1
p=i.Q
i.k1=t-p
i.id=i.id-p
t=i.fr
t===$&&A.c()
i.fr=t-p
t=i.cy
t===$&&A.c()
s=i.CW
s===$&&A.c()
r=s.length
o=s.$flags|0
n=t
m=n
do{--n
if(!(n>=0&&n<r))return A.a(s,n)
l=s[n]&65535
t=l>=p?l-p:0
o&2&&A.b(s)
s[n]=t}while(--m,m!==0)
t=i.ch
t===$&&A.c()
s=t.length
r=t.$flags|0
n=p
m=n
do{--n
if(!(n>=0&&n<s))return A.a(t,n)
l=t[n]&65535
o=l>=p?l-p:0
r&2&&A.b(t)
t[n]=o}while(--m,m!==0)
q+=p}}t=h.c
s=h.d
s===$&&A.c()
if(t>=s)return
t=i.ax
t===$&&A.c()
m=i.kr(t,i.id+i.k2,q)
t=i.k2=i.k2+m
if(t>=3){s=i.ax
r=i.id
o=s.length
if(r>>>0!==r||r>=o)return A.a(s,r)
k=s[r]&255
i.cx=k
j=i.dy
j===$&&A.c()
j=B.a.U(k,j);++r
if(!(r<o))return A.a(s,r)
r=s[r]
s=i.dx
s===$&&A.c()
i.cx=((j^r&255)&s)>>>0}}while(t<262&&!(h.c>=h.d))},
jb(a){var t,s,r,q,p,o,n,m,l,k,j=this
for(t=a===B.as,s=0;;){r=j.k2
r===$&&A.c()
if(r<262){j.dZ()
r=j.k2
if(r<262&&t)return 0
if(r===0)break}if(r>=3){r=j.cx
r===$&&A.c()
q=j.dy
q===$&&A.c()
q=B.a.U(r,q)
r=j.ax
r===$&&A.c()
p=j.id
p===$&&A.c()
o=p+2
if(!(o>=0&&o<r.length))return A.a(r,o)
o=r[o]
r=j.dx
r===$&&A.c()
r=((q^o&255)&r)>>>0
j.cx=r
o=j.CW
o===$&&A.c()
if(!(r<o.length))return A.a(o,r)
q=o[r]
s=q&65535
n=j.ch
n===$&&A.c()
m=j.at
m===$&&A.c()
m=(p&m)>>>0
n.$flags&2&&A.b(n)
if(!(m>=0&&m<n.length))return A.a(n,m)
n[m]=q
o.$flags&2&&A.b(o)
o[r]=p}if(s!==0){r=j.id
r===$&&A.c()
q=j.Q
q===$&&A.c()
q=(r-s&65535)<=q-262
r=q}else r=!1
if(r){r=j.ok
r===$&&A.c()
if(r!==2)j.fx=j.fg(s)}r=j.fx
r===$&&A.c()
q=j.id
if(r>=3){q===$&&A.c()
l=j.cN(q-j.k1,r-3)
r=j.k2
q=j.fx
r-=q
j.k2=r
p=$.bX.b
if(p===$.bX)A.a1(A.jC(""))
if(q<=p.b&&r>=3){r=j.fx=q-1
do{q=j.id=j.id+1
p=j.cx
p===$&&A.c()
o=j.dy
o===$&&A.c()
o=B.a.U(p,o)
p=j.ax
p===$&&A.c()
n=q+2
if(!(n>=0&&n<p.length))return A.a(p,n)
n=p[n]
p=j.dx
p===$&&A.c()
p=((o^n&255)&p)>>>0
j.cx=p
n=j.CW
n===$&&A.c()
if(!(p<n.length))return A.a(n,p)
o=n[p]
s=o&65535
m=j.ch
m===$&&A.c()
k=j.at
k===$&&A.c()
k=(q&k)>>>0
m.$flags&2&&A.b(m)
if(!(k>=0&&k<m.length))return A.a(m,k)
m[k]=o
n.$flags&2&&A.b(n)
n[p]=q}while(r=j.fx=r-1,r!==0)
j.id=q+1}else{r=j.id=j.id+q
j.fx=0
q=j.ax
q===$&&A.c()
p=q.length
if(!(r>=0&&r<p))return A.a(q,r)
o=q[r]&255
j.cx=o
n=j.dy
n===$&&A.c()
n=B.a.U(o,n);++r
if(!(r<p))return A.a(q,r)
r=q[r]
q=j.dx
q===$&&A.c()
j.cx=((n^r&255)&q)>>>0}}else{r=j.ax
r===$&&A.c()
q===$&&A.c()
if(!(q>=0&&q<r.length))return A.a(r,q)
l=j.cN(0,r[q]&255)
j.k2=j.k2-1
j.id=j.id+1}if(l)j.c4(!1)}t=a===B.a8
j.c4(t)
return t?3:1},
jc(a){var t,s,r,q,p,o,n,m,l,k,j,i=this
for(t=a===B.as,s=0;;){r=i.k2
r===$&&A.c()
if(r<262){i.dZ()
r=i.k2
if(r<262&&t)return 0
if(r===0)break}if(r>=3){r=i.cx
r===$&&A.c()
q=i.dy
q===$&&A.c()
q=B.a.U(r,q)
r=i.ax
r===$&&A.c()
p=i.id
p===$&&A.c()
o=p+2
if(!(o>=0&&o<r.length))return A.a(r,o)
o=r[o]
r=i.dx
r===$&&A.c()
r=((q^o&255)&r)>>>0
i.cx=r
o=i.CW
o===$&&A.c()
if(!(r<o.length))return A.a(o,r)
q=o[r]
s=q&65535
n=i.ch
n===$&&A.c()
m=i.at
m===$&&A.c()
m=(p&m)>>>0
n.$flags&2&&A.b(n)
if(!(m>=0&&m<n.length))return A.a(n,m)
n[m]=q
o.$flags&2&&A.b(o)
o[r]=p}r=i.fx
r===$&&A.c()
i.k3=r
i.fy=i.k1
i.fx=2
q=!1
if(s!==0){p=$.bX.b
if(p===$.bX)A.a1(A.jC(""))
if(r<p.b){r=i.id
r===$&&A.c()
q=i.Q
q===$&&A.c()
q=(r-s&65535)<=q-262
r=q}else r=q}else r=q
q=2
if(r){r=i.ok
r===$&&A.c()
if(r!==2){r=i.fg(s)
i.fx=r}else r=q
p=!1
if(r<=5)if(i.ok!==1){if(r===3){p=i.id
p===$&&A.c()
p=p-i.k1>4096}}else p=!0
if(p){i.fx=2
r=q}}else r=q
q=i.k3
if(q>=3&&r<=q){r=i.id
r===$&&A.c()
l=r+i.k2-3
k=i.cN(r-1-i.fy,q-3)
q=i.k2
r=i.k3
i.k2=q-(r-1)
r=i.k3=r-2
do{q=i.id=i.id+1
if(q<=l){p=i.cx
p===$&&A.c()
o=i.dy
o===$&&A.c()
o=B.a.U(p,o)
p=i.ax
p===$&&A.c()
n=q+2
if(!(n>=0&&n<p.length))return A.a(p,n)
n=p[n]
p=i.dx
p===$&&A.c()
p=((o^n&255)&p)>>>0
i.cx=p
n=i.CW
n===$&&A.c()
if(!(p<n.length))return A.a(n,p)
o=n[p]
s=o&65535
m=i.ch
m===$&&A.c()
j=i.at
j===$&&A.c()
j=(q&j)>>>0
m.$flags&2&&A.b(m)
if(!(j>=0&&j<m.length))return A.a(m,j)
m[j]=o
n.$flags&2&&A.b(n)
n[p]=q}}while(r=i.k3=r-1,r!==0)
i.go=0
i.fx=2
i.id=q+1
if(k)i.c4(!1)}else{r=i.go
r===$&&A.c()
if(r!==0){r=i.ax
r===$&&A.c()
q=i.id
q===$&&A.c();--q
if(!(q>=0&&q<r.length))return A.a(r,q)
if(i.cN(0,r[q]&255))i.c4(!1)
i.id=i.id+1
i.k2=i.k2-1}else{i.go=1
r=i.id
r===$&&A.c()
i.id=r+1
i.k2=i.k2-1}}}t=i.go
t===$&&A.c()
if(t!==0){t=i.ax
t===$&&A.c()
r=i.id
r===$&&A.c();--r
if(!(r>=0&&r<t.length))return A.a(t,r)
i.cN(0,t[r]&255)
i.go=0}t=a===B.a8
i.c4(t)
return t?3:1},
fg(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=$.bX.cL().d,a=c.id
a===$&&A.c()
t=c.k3
t===$&&A.c()
s=c.Q
s===$&&A.c()
s-=262
r=a>s?a-s:0
q=$.bX.cL().c
s=c.at
s===$&&A.c()
p=c.ax
p===$&&A.c()
o=c.ch
o===$&&A.c()
n=c.id+258
m=a+t
l=m-1
k=p.length
if(!(l>=0&&l<k))return A.a(p,l)
j=p[l]
if(!(m>=0&&m<k))return A.a(p,m)
i=p[m]
if(c.k3>=$.bX.cL().a)b=b>>>2
m=c.k2
m===$&&A.c()
if(q>m)q=m
m=o.length
h=n-258
g=t
f=a
do{A:{a=a0+g
if(!(a>=0&&a<k))return A.a(p,a)
t=!0
if(p[a]===i){--a
if(!(a>=0))return A.a(p,a)
if(p[a]===j){if(!(a0>=0&&a0<k))return A.a(p,a0)
a=p[a0]
if(!(f>=0&&f<k))return A.a(p,f)
if(a===p[f]){e=a0+1
if(!(e<k))return A.a(p,e)
a=p[e]
t=f+1
if(!(t<k))return A.a(p,t)
t=a!==p[t]
a=t}else{a=t
e=a0}}else{a=t
e=a0}}else{a=t
e=a0}if(a)break A
f+=2;++e
do{++f
if(!(f>=0&&f<k))return A.a(p,f)
a=p[f];++e
if(!(e>=0&&e<k))return A.a(p,e)
t=!1
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
if(a===p[e]){++f
if(!(f<k))return A.a(p,f)
a=p[f];++e
if(!(e<k))return A.a(p,e)
a=a===p[e]&&f<n}else a=t}else a=t}else a=t}else a=t}else a=t}else a=t}else a=t}while(a)
d=258-(n-f)
if(d>g){c.k1=a0
if(d>=q){g=d
break}a=h+d
t=a-1
if(!(t>=0&&t<k))return A.a(p,t)
j=p[t]
if(!(a<k))return A.a(p,a)
i=p[a]
g=d}f=h}a=a0&s
if(!(a>=0&&a<m))return A.a(o,a)
a0=o[a]&65535
if(a0>r){--b
a=b!==0}else a=!1}while(a)
a=c.k2
if(g<=a)return g
return a},
kr(a,b,c){var t,s,r,q,p,o,n=this
if(c!==0){t=n.a
s=t.c
t=t.d
t===$&&A.c()
t=s>=t}else t=!0
if(t)return 0
r=n.a.a9(c)
q=r.gq(r)
if(q===0)return 0
p=r.Y()
o=p.length
if(q>o)q=o
B.d.ai(a,b,b+q,p)
n.e+=q
n.d=A.bb(p,n.d)
return q},
e_(){var t,s=this,r=s.x
r===$&&A.c()
t=s.f
t===$&&A.c()
s.b.d3(t,r)
t=s.w
t===$&&A.c()
s.w=t+r
r=s.x-r
s.x=r
if(r===0)s.w=0},
jw(a){switch(a){case 0:return new A.b8(0,0,0,0,0)
case 1:return new A.b8(4,4,8,4,1)
case 2:return new A.b8(4,5,16,8,1)
case 3:return new A.b8(4,6,32,32,1)
case 4:return new A.b8(4,4,16,16,2)
case 5:return new A.b8(8,16,32,32,2)
case 6:return new A.b8(8,16,128,128,2)
case 7:return new A.b8(8,32,128,256,2)
case 8:return new A.b8(32,128,258,1024,2)
case 9:return new A.b8(32,258,258,4096,2)}return null}}
A.b8.prototype={}
A.ld.prototype={
ju(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
a2===$&&A.c()
t=a1.c
t===$&&A.c()
s=t.a
r=t.b
q=t.c
p=t.e
for(t=a3.rx,o=t.$flags|0,n=0;n<=15;++n){o&2&&A.b(t)
t[n]=0}m=a3.ry
l=a3.x1
l===$&&A.c()
if(!(l>=0&&l<573))return A.a(m,l)
k=m[l]*2+1
a2.$flags&2&&A.b(a2)
j=a2.length
if(!(k>=0&&k<j))return A.a(a2,k)
a2[k]=0
for(i=l+1,l=s!=null,k=r.length,h=0;i<573;++i){g=m[i]
f=g*2
e=f+1
if(!(e>=0&&e<j))return A.a(a2,e)
d=a2[e]*2+1
if(!(d<j))return A.a(a2,d)
n=a2[d]+1
if(n>p){++h
n=p}a2.$flags&2&&A.b(a2)
a2[e]=n
d=a1.b
d===$&&A.c()
if(g>d)continue
if(!(n<16))return A.a(t,n)
d=t[n]
o&2&&A.b(t)
t[n]=d+1
if(g>=q){d=g-q
if(!(d>=0&&d<k))return A.a(r,d)
c=r[d]}else c=0
if(!(f>=0&&f<j))return A.a(a2,f)
b=a2[f]
f=a3.aM
f===$&&A.c()
a3.aM=f+b*(n+c)
if(l){f=a3.bO
f===$&&A.c()
if(!(e<s.length))return A.a(s,e)
a3.bO=f+b*(s[e]+c)}}if(h===0)return
n=p-1
do{a=n
for(;;){if(!(a>=0&&a<16))return A.a(t,a)
l=t[a]
if(!(l===0))break;--a}o&2&&A.b(t)
t[a]=l-1
l=a+1
if(!(l<16))return A.a(t,l)
t[l]=t[l]+2
if(!(p<16))return A.a(t,p)
t[p]=t[p]-1
h-=2}while(h>0)
for(n=p;n!==0;--n){if(!(n>=0))return A.a(t,n)
g=t[n]
while(g!==0){--i
if(!(i>=0&&i<573))return A.a(m,i)
a0=m[i]
o=a1.b
o===$&&A.c()
if(a0>o)continue
o=a0*2
l=o+1
if(!(l>=0&&l<j))return A.a(a2,l)
k=a2[l]
if(k!==n){f=a3.aM
f===$&&A.c()
if(!(o>=0&&o<j))return A.a(a2,o)
a3.aM=f+(n-k)*a2[o]
a2.$flags&2&&A.b(a2)
a2[l]=n}--g}}},
dN(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a
a===$&&A.c()
t=b.c
t===$&&A.c()
s=t.a
r=t.d
a0.to=0
a0.x1=573
for(t=a.length,q=a0.ry,p=q.$flags|0,o=a0.x2,n=o.$flags|0,m=a.$flags|0,l=0,k=-1;l<r;++l){j=l*2
if(!(j<t))return A.a(a,j)
if(a[j]!==0){j=++a0.to
p&2&&A.b(q)
if(!(j>=0&&j<573))return A.a(q,j)
q[j]=l
n&2&&A.b(o)
if(!(l<573))return A.a(o,l)
o[l]=0
k=l}else{++j
m&2&&A.b(a)
if(!(j<t))return A.a(a,j)
a[j]=0}}for(j=s!=null;i=a0.to,i<2;){++i
a0.to=i
if(k<2){++k
h=k}else h=0
p&2&&A.b(q)
if(!(i>=0))return A.a(q,i)
q[i]=h
i=h*2
m&2&&A.b(a)
if(!(i>=0&&i<t))return A.a(a,i)
a[i]=1
n&2&&A.b(o)
if(!(h>=0))return A.a(o,h)
o[h]=0
g=a0.aM
g===$&&A.c()
a0.aM=g-1
if(j){g=a0.bO
g===$&&A.c();++i
if(!(i<s.length))return A.a(s,i)
a0.bO=g-s[i]}}b.b=k
for(l=B.a.S(i,2);l>=1;--l)a0.ea(a,l)
h=r
do{l=q[1]
j=a0.to--
if(!(j>=0&&j<573))return A.a(q,j)
j=q[j]
p&2&&A.b(q)
q[1]=j
a0.ea(a,1)
f=q[1]
j=--a0.x1
if(!(j>=0&&j<573))return A.a(q,j)
q[j]=l;--j
a0.x1=j
if(!(j>=0))return A.a(q,j)
q[j]=f
j=h*2
i=l*2
if(!(i>=0&&i<t))return A.a(a,i)
g=a[i]
e=f*2
if(!(e>=0&&e<t))return A.a(a,e)
d=a[e]
m&2&&A.b(a)
if(!(j<t))return A.a(a,j)
a[j]=g+d
if(!(l>=0&&l<573))return A.a(o,l)
d=o[l]
if(!(f>=0&&f<573))return A.a(o,f)
g=o[f]
j=d>g?d:g
n&2&&A.b(o)
if(!(h<573))return A.a(o,h)
o[h]=j+1;++i;++e
if(!(e<t))return A.a(a,e)
a[e]=h
if(!(i<t))return A.a(a,i)
a[i]=h
c=h+1
q[1]=h
a0.ea(a,1)
if(a0.to>=2){h=c
continue}else break}while(!0)
t=--a0.x1
p=q[1]
if(!(t>=0&&t<573))return A.a(q,t)
q[t]=p
b.ju(a0)
A.to(a,k,a0.rx)}}
A.ll.prototype={}
A.jo.prototype={
lQ(){var t,s="Invalid deflate data",r=null
try{r=this.jV()}catch(t){if(u.b0.b(A.d7(t)))throw A.f(A.aJ(s))
else throw t}if(!r&&!this.f)throw A.f(A.aJ(s))
return r},
gc6(){var t=this.a
if(t==null)return t
t.d===$&&A.c()
return t},
jV(){var t,s,r,q=this,p=q.gc6()
if(p!=null){t=p.c
s=p.d
s===$&&A.c()
s=t>=s
t=s}else t=!0
if(t)return!1
r=q.br(3)
t=(r&1)===0
switch(B.a.k(r,1)){case 0:if(q.k8()===-1)return!1
break
case 1:if(q.eV($.pw(),$.pv())===-1)return!1
break
case 2:if(q.jW()===-1)return!1
break
default:return!1}if(!t)q.f=!0
return t},
br(a){var t,s,r,q,p=this
if(a===0)return 0
while(t=p.w,t<a){t=p.gc6()
s=t.c
t=t.d
t===$&&A.c()
if(s>=t)return-1
t=p.gc6()
s=t.b
s.toString
t=t.c++
if(!(t>=0&&t<s.length))return A.a(s,t)
r=s[t]
t=p.r
s=p.w
p.r=(t|B.a.U(r,s))>>>0
p.w=s+8}s=p.r
q=B.a.O(1,a)
p.r=B.a.a5(s,a)
p.w=t-a
return(s&q-1)>>>0},
eb(a){var t,s,r,q,p,o,n=this,m=a.a
m===$&&A.c()
t=a.b
while(n.w<t){s=n.gc6()
r=s.c
s=s.d
s===$&&A.c()
if(r>=s)break
s=n.gc6()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=n.r
r=n.w
n.r=(s|B.a.U(q,r))>>>0
n.w=r+8}s=n.r
r=(s&B.a.U(1,t)-1)>>>0
if(!(r<m.length))return A.a(m,r)
p=m[r]
o=p>>>16
if(o===0||o>n.w)return-1
n.r=B.a.a5(s,o)
n.w-=o
return p&65535},
k8(){var t,s,r=this
r.w=r.r=0
t=r.br(16)
if(t!==(r.br(16)^65535)>>>0)return-1
if(t>r.gc6().gq(0))return-1
s=r.gc6()
s.toString
r.c.hu(s.ey(t<8192?t:8192))
return 0},
jW(){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.br(5)
if(g===-1)return-1
g+=257
if(g>286)return-1
t=h.br(5)
if(t===-1)return-1;++t
if(t>32)return-1
s=h.br(4)
if(s===-1)return-1
s+=4
if(s>19)return-1
r=new Uint8Array(19)
for(q=0;q<s;++q){p=h.br(3)
if(p===-1)return-1
o=B.bW[q]
if(!(o<19))return A.a(r,o)
r[o]=p}n=h.fA(r,!0)
if(n==null)return-1
o=g+t
m=new Uint8Array(o)
l=J.H(B.d.gt(m),0,g)
k=J.H(B.d.gt(m),g,t)
if(h.iH(o,n,m)===-1)return-1
j=h.fz(l)
o=j==null
i=o?null:h.fz(k)
if(o||i==null)return-1
return h.eV(j,i)},
fA(a,b){var t,s
u.L.a(a)
try{t=A.mg(a,b)
return t}catch(s){if(A.d7(s) instanceof A.b_)return null
else throw s}},
fz(a){return this.fA(a,!1)},
eV(a,b){var t,s,r,q,p,o,n,m,l,k=this
for(t=k.c;;){s=k.eb(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){t.C(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.c8,r)
q=k.br(B.c8[r])
if(q<0)return-1
if(!(r<29))return A.a(B.bZ,r)
p=B.bZ[r]
o=k.eb(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.aG,o)
n=k.br(B.aG[o])
if(n<0)return-1
m=B.je[o]+n
if(m<1||m>t.gq(t))return-1
t.hs(m,p+q)}while(t=k.w,t>=8){k.w=t-8
t=k.gc6()
p=t.c
if(1>=p)t.c=0
else{l=t.d
l===$&&A.c()
if(1<=p-l)t.c=l
else t.c=p-1}}return 0},
iH(a,b,c){var t,s,r,q,p,o,n,m,l=this
for(t=0,s=0;s<a;){r=l.eb(b)
if(r===-1)return-1
q=0
switch(r){case 16:if(s===0)return-1
p=l.br(2)
if(p===-1)return-1
p+=3
if(s+p>a)return-1
for(o=c.$flags|0;n=p-1,p>0;p=n,s=m){m=s+1
o&2&&A.b(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=t}break
case 17:p=l.br(3)
if(p===-1)return-1
p+=3
if(s+p>a)return-1
for(o=c.$flags|0;n=p-1,p>0;p=n,s=m){m=s+1
o&2&&A.b(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=0}t=q
break
case 18:p=l.br(7)
if(p===-1)return-1
p+=11
if(s+p>a)return-1
for(o=c.$flags|0;n=p-1,p>0;p=n,s=m){m=s+1
o&2&&A.b(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=0}t=q
break
default:if(r<0||r>15)return-1
m=s+1
c.$flags&2&&A.b(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=r
s=m
t=r
break}}return 0}}
A.e2.prototype={}
A.iH.prototype={}
A.e3.prototype={
ab(){return"ByteOrder."+this.b}}
A.cv.prototype={
gdD(){return this.e},
dK(a){return this.e=a},
gq(a){var t=this,s=t.d
if(s!=null)return Math.max(0,s-t.e)
return t.b.hl(t.c+t.e)},
gel(){var t,s,r=this,q=r.d
if(q!=null&&r.e>=q)return!0
t=r.b
s=r.c+r.e
t.dl(s,1)
return s>=t.e+t.f},
h1(){if(this.c===0&&this.d==null){var t=this.b
t.d=new Uint8Array(0)
t.e=t.e+t.f
t.f=0
t.w=!0}},
ew(a,b){var t=this.d
if(t!=null)a=Math.min(a,Math.max(0,t-b))
return A.nN(this,b,a)},
F(){var t,s=this
if(s.gel())return 0
t=s.b.lm(s.c+s.e);++s.e
return t},
a9(a){var t,s,r=this,q=r.d
if(q!=null)a=Math.max(0,Math.min(a,q-r.e))
t=r.e
s=A.nN(r,t,a)
r.e=t+a
return s},
hi(a,b,c){var t,s,r,q=this
if(c<=0)return 0
t=q.d
if(t!=null)c=Math.max(0,Math.min(c,t-q.e))
s=q.b.en(q.c+q.e,c)
r=s.length
B.d.ai(a,b,b+r,s)
q.e+=r
return r},
Y(){var t,s,r=this,q=r.d
if(q!=null){t=r.e
return r.b.en(r.c+t,Math.max(0,q-t))}t=r.b
s=r.c+r.e
return t.en(s,t.hl(s))}}
A.ib.prototype={
gq(a){return this.e+this.f},
dl(a,b){var t,s=this,r=s.e
if(a<r)throw A.f(A.aJ("Position "+a+" of the decoded data has already been read past, only the last "+s.f+" bytes from "+r+" are still held"))
s.r=a
r=s.b
t=a+b
for(;;){if(!(!s.w&&s.e+s.f<t))break
if(!r.lx(s))s.w=!0}},
lm(a){var t,s,r=this
r.dl(a,1)
t=r.e
if(a>=t+r.f)return 0
s=r.d
t=a-t
if(!(t>=0&&t<s.length))return A.a(s,t)
return s[t]},
en(a,b){var t,s,r=this
r.dl(a,b)
t=r.e
s=Math.max(0,Math.min(b,t+r.f-a))
if(s===0)return new Uint8Array(0)
t=a-t
return B.d.cc(r.d,t,t+s)},
hl(a){this.dl(a,1125899906842624)
return Math.max(0,this.e+this.f-a)},
ee(a){var t,s,r,q,p=this,o=p.f,n=p.d
if(o+a<=n.length)return
t=p.e
s=Math.max(t,Math.min(p.r-p.c,t+o-p.b.glP()))-t
if(s>0){B.d.a4(n,0,o-s,n,s)
o=p.f-=s
p.e+=s}n=o+a
t=p.d
r=t.length
if(n>r){n=Math.max(r*2,n)
q=new Uint8Array(n)
B.d.ai(q,0,o,t)
p.d=q}},
C(a){var t,s,r=this
if(r.f===r.d.length)r.ee(1)
t=r.d
s=r.f++
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a},
d3(a,b){var t,s,r=this
u.L.a(a)
if(b==null)b=a.length
r.ee(b)
t=r.d
s=r.f
B.d.ai(t,s,s+b,a)
r.f+=b},
ap(a){return this.d3(a,null)},
hu(a){if(a instanceof A.cv){this.ap(a.Y())
return}A.p8(a,this)},
hs(a,b){var t,s,r,q,p,o,n,m,l,k,j=this
j.ee(b)
t=j.f
s=t-a
if(s<0)throw A.f(A.aJ("Back reference before the start of the data"))
r=t+b
if(a>=b){q=j.d
B.d.a4(q,t,r,q,s)}else for(q=j.d,p=q.length,o=q.$flags|0,n=s;t<r;t=m,n=l){m=t+1
l=n+1
if(!(n<p))return A.a(q,n)
k=q[n]
o&2&&A.b(q)
if(!(t>=0&&t<p))return A.a(q,t)
q[t]=k}j.f+=b},
hM(a,b){var t,s=this
if(a<0)a=s.e+s.f+a
if(b==null)b=s.e+s.f
else if(b<0)b=s.e+s.f+b
t=s.e
if(a<t)throw A.f(A.aJ("Position "+a+" of the decoded data is no longer held"))
return B.d.cc(s.d,a-t,b-t)},
au(a){return this.hM(a,null)}}
A.dx.prototype={
eC(a,b,c,d){var t,s,r,q
if(d==null)d=0
A.aR(d,"offset")
if(d<0)d=0
else{t=a.length
if(d>t)d=t}s=a.length-d
if(c==null)c=s
if(c<0||c>s)c=s
r=u.D.b(a)?a:new Uint8Array(A.p(a))
q=J.H(B.d.gt(r),r.byteOffset+d,c)
this.b=q
this.d=q.length},
gdD(){return this.c},
gq(a){var t=this.b
return t==null?0:t.length-this.c},
gel(){var t=this.c,s=this.d
s===$&&A.c()
return t>=s},
dK(a){this.c=a},
b7(a,b){var t,s=this,r=s.d
r===$&&A.c()
t=s.c
if(b>=r-t)s.c=r
else if(b<=-t)s.c=0
else s.c=t+b},
h(a,b){var t,s
A.l(b)
t=this.b
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
ew(a,b){var t=this.b
if(t==null)return A.mi(A.j([],u.t),B.W,null,null)
return A.mi(t,this.a,a,b)},
F(){var t,s=this.b
s.toString
t=this.c++
if(!(t>=0&&t<s.length))return A.a(s,t)
return s[t]},
hi(a,b,c){var t,s,r,q=this.b
if(q==null)return 0
t=q.length
s=this.c
r=t-s
r=c>r?r:c
if(r<=0)return 0
B.d.a4(a,b,b+r,q,s)
this.c+=r
return r},
Y(){var t,s,r,q,p=this,o=p.b
if(o==null)return new Uint8Array(0)
t=p.gq(0)
s=o.length
r=p.c
q=s-r
if(t<0||t>q)t=q
if(r<0)throw A.f(A.aj(r,0,s,"position",null))
return J.H(B.d.gt(o),p.b.byteOffset+p.c,t)}}
A.cw.prototype={
n(){var t=this.F(),s=this.F()
if(this.a===B.a3)return(t<<8|s)>>>0
return(s<<8|t)>>>0},
l(){var t=this,s=t.F(),r=t.F(),q=t.F(),p=t.F()
if(t.a===B.a3)return(s<<24|r<<16|q<<8|p)>>>0
return(p<<24|q<<16|r<<8|s)>>>0},
a9(a){var t=this,s=t.ew(a,t.gdD())
t.dK(t.gdD()+s.gq(s))
return s}}
A.hB.prototype={
C(a){var t,s,r=this
if(r.b===r.c.length)r.jU()
t=r.c
s=r.b++
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a},
d3(a,b){var t,s,r,q,p=this
u.L.a(a)
if(b==null)b=a.length
while(t=p.b,s=t+b,r=p.c,q=r.length,s>q)p.dt(s-q)
B.d.ai(r,t,s,a)
p.b+=b},
ap(a){return this.d3(a,null)},
hu(a){var t,s,r,q,p,o=this
if(a instanceof A.dx){t=a.gq(0)
while(s=o.b,r=s+t,q=o.c,p=q.length,r>p)o.dt(r-p)
p=a.b
if(p!=null)B.d.a4(q,s,r,p,a.c)
o.b+=t
return}if(a instanceof A.cv){o.ap(a.Y())
return}s=o.b+a.gq(a)
r=o.c
if(s>r.length){s=new Uint8Array(s)
B.d.ai(s,0,o.b,r)
o.c=s}A.p8(a,o)},
hs(a,b){var t,s,r,q,p,o,n,m,l,k,j=this
while(t=j.b,s=t+b,r=j.c,q=r.length,s>q)j.dt(s-q)
p=t-a
if(a>=b)B.d.a4(r,t,s,r,p)
else for(o=r.$flags|0,n=p;t<s;t=m,n=l){m=t+1
l=n+1
if(!(n>=0&&n<q))return A.a(r,n)
k=r[n]
o&2&&A.b(r)
if(!(t>=0))return A.a(r,t)
r[t]=k}j.b+=b},
dt(a){var t,s=this.c,r=s.length,q=r+(a==null?1:a),p=r===0?32768:r*2
if(p<q)p=q
t=new Uint8Array(p)
B.d.ai(t,0,this.b,s)
this.c=t},
jU(){return this.dt(null)},
gq(a){return this.b}}
A.eQ.prototype={
sln(a){this.a=u.aO.a(a)}}
A.iE.prototype={
hP(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.iF(a3),a2=a1.$1("\uc790\ub3d9 \uac15\ub3c4")
if(typeof a2!=="number")return a2.hw()
t=B.b.p(a2/100,0,1)
a2=a1.$1("\uc0c9\uac10 \uac15\ub3c4")
if(typeof a2!=="number")return a2.hw()
s=B.b.p(a2/100,0,1)
for(a2=a0.a,r=a2.$flags|0,q=a0.b,p=q.$flags|0,o=a0.c,n=a0.d,m=0,l=0;l<256;++l,m=a){k=l/255
j=1-k
i=4*k*j
h=a1.$1("\uc790\ub3d9 \ubc1d\uae30")
g=a1.$1("\uc790\ub3d9 \ub300\ube44")
f=2*k-1
if(typeof g!=="number")return g.bE()
if(typeof h!=="number")return h.an()
e=a1.$1("\uc790\ub3d9 \uc554\ubd80")
if(typeof e!=="number")return e.bE()
d=a1.$1("\uc790\ub3d9 \uba85\ubd80")
if(typeof d!=="number")return d.bE()
c=a1.$1("\uc0c9\uac10 \ubc1d\uae30")
b=a1.$1("\uc0c9\uac10 \ub300\ube44")
if(typeof b!=="number")return b.bE()
if(typeof c!=="number")return c.an()
a=B.b.p(l+i*(t*(h+g*f+e*2*j*j-d*2*k*k)+s*(c+b*f)),m,255)
r&2&&A.b(a2)
a2[l]=a-l
f=a1.$1("\uc790\ub3d9 \ucc44\ub3c4")
if(typeof f!=="number")return A.d4(f)
b=a1.$1("\uc0c9\uac10 \ucc44\ub3c4")
if(typeof b!=="number")return A.d4(b)
p&2&&A.b(q)
q[l]=(t*f+s*b)/100
b=new A.iG(s,i,a1,j,k)
B.r.i(o,l,b.$1("\uc0c9\uac10 \uc801\uc0c9"))
B.r.i(n,l,b.$1("\uc0c9\uac10 \uccad\uc0c9"))}},
hg(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=0.213*a+0.715*b+0.072*c,d=B.a.p(B.b.K(e),0,255)
if(f.e){t=a-c
s=B.b.p(t/30,0,1)*B.b.p((a-b+4)/15,0,1)*B.b.p((b-c+6)/16,0,1)*B.b.p((190-t)/85,0,1)}else s=0
r=1-0.72*s
t=f.c
if(!(d>=0&&d<256))return A.a(t,d)
q=t[d]*r
p=f.d[d]*r
t=f.b[d]
o=t>0?B.b.p(1-(Math.max(a,Math.max(b,c))-Math.min(a,Math.min(b,c)))/255,0,1):1
n=1+t*r*o
m=B.b.p(e+f.a[d],0,255)
l=(a-e)*n+q
k=(b-e)*n+-(0.213*q+0.072*p)/0.715
j=(c-e)*n+p
i=Math.max(l,Math.max(k,j))
h=Math.min(l,Math.min(k,j))
t=255-m
t=i>t?t/i:1
o=-m
o=h<o?o/h:1
g=Math.min(t,o)
return new A.bk(m+l*g,m+k*g,m+j*g)},
lj(a){var t,s,r,q,p,o,n
for(t=a.length,s=0;s<t;s+=4){r=s+3
if(!(r<t))return A.a(a,r)
if(a[r]===0)continue
r=a[s]
q=s+1
if(!(q<t))return A.a(a,q)
p=a[q]
o=s+2
if(!(o<t))return A.a(a,o)
n=this.hg(r,p,a[o])
p=B.a.p(B.b.K(n.a),0,255)
a.$flags&2&&A.b(a)
a[s]=p
p=B.a.p(B.b.K(n.b),0,255)
a.$flags&2&&A.b(a)
a[q]=p
p=B.a.p(B.b.K(n.c),0,255)
a.$flags&2&&A.b(a)
a[o]=p}}}
A.iF.prototype={
$1(a){var t=this.a.h(0,a)
return t==null?0:t},
$S:15}
A.iG.prototype={
$1(a){var t,s,r=this,q=Math.sqrt(r.b),p=r.c,o=p.$1(a+"0"),n=r.d
if(typeof o!=="number")return o.bE()
t=p.$1(a+"1")
if(typeof t!=="number")return t.bE()
s=r.e
p=p.$1(a+"2")
if(typeof p!=="number")return p.bE()
return r.a*q*(o*n*n+t*2*s*n+p*s*s)},
$S:15}
A.c8.prototype={}
A.iQ.prototype={
$1(a){return u.e.a(a).d.h(0,"\ub4a4")===1},
$S:17}
A.iR.prototype={
$1(a){return u.e.a(a).d.h(0,"\ub4a4")!==1},
$S:17}
A.iS.prototype={
$1(a){var t=this.a.h(0,A.S(a))
return(t==null?0:t)!==0},
$S:5}
A.iT.prototype={
$1(a){return B.t.dc(A.S(a),"curve.")},
$S:5}
A.iU.prototype={
$1(a){var t=this.a.h(0,A.S(a))
return(t==null?0:t)!==0},
$S:5}
A.iV.prototype={
$1(a){var t,s,r,q=this,p=q.c,o=q.d+a,n=p.length
if(!(o>=0&&o<n))return A.a(p,o)
o=p[o]
t=q.f+a
if(!(t>=0&&t<n))return A.a(p,t)
t=p[t]
s=q.w+a
if(!(s>=0&&s<n))return A.a(p,s)
s=p[s]
r=q.y+a
if(!(r>=0&&r<n))return A.a(p,r)
return(q.b*o+q.e*t+q.r*s+q.x*p[r])/q.a.a},
$S:9}
A.fU.prototype={
h4(){var t=this,s=A.nY(t.a,u.N,u.i),r=A.r(t.b,u.A)
s=A.e9(s,r,t.c)
s.r=t.r
s.w=t.w
s.f=t.f
B.c.bB(s.x,t.x)
s.e=t.e
s.d=t.d
s.y.bB(0,t.y)
return s},
h(a,b){var t=this.a.h(0,A.S(b))
return t==null?0:t}}
A.m0.prototype={
$1(a){return u.A.a(a).a[1]<2},
$S:7}
A.lP.prototype={
$2(a,b){var t
if(b>=0){t=this.a
t=b<t*this.b&&Math.abs(B.a.T(a,t)-B.a.T(b,t))<=1}else t=!1
return t},
$S:42}
A.lO.prototype={
$1(a){var t=this.b,s=t+A.l(a)
if(this.a.$2(t,s)){t=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]===0
t=s}else t=!1
return t},
$S:10}
A.m2.prototype={
$1(a){return u.A.a(a).a[1]===2},
$S:7}
A.m3.prototype={
$1(a){return A.lu(a)===0},
$S:13}
A.jI.prototype={
$1(a){return u.A.a(a).a[1]<2},
$S:7}
A.jG.prototype={
$1(a){return u.A.a(a).a[1]<2},
$S:7}
A.lM.prototype={
$1(a){return A.lu(a)===0},
$S:13}
A.lD.prototype={
$1(a){return this.a.h(0,A.S(a))!==0},
$S:5}
A.lE.prototype={
$1(a){return A.l(a)/255},
$S:9}
A.lL.prototype={
$1(a){return this.a.a.aa("curve."+this.b+"."+A.l(a))},
$S:10}
A.lQ.prototype={
$1(a){return B.t.dc(A.S(a),"curve.")},
$S:5}
A.jF.prototype={
$2(a,b){var t,s,r
A.S(a)
A.S(b)
t=this.a
s=t.h(0,a).h(0,"\uc801\uc6a9 \uc21c\uc11c")
r=t.h(0,b).h(0,"\uc801\uc6a9 \uc21c\uc11c")
return s===r?B.t.cb(a,b):B.b.cb(s,r)},
$S:20}
A.lj.prototype={
ig(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=A.j([],u.iA)
for(t=a.a,s=u.n,r=u.i,q=0;q<9;++q){p=A.j([],s)
for(o=["x","y","u","v","gain"],n=q,m=0;m<5;++m){l=t.h(0,"ref."+o[m]+"."+n)
p.push(l==null?0:l)}if(c.length!==0){if(0>=p.length)return A.a(p,0)
o=p[0]
n=B.c.gbP(c)
if(0>=n.length)return A.a(n,0)
n=o-n[0]>=6
o=n}else o=!0
if(o){p=A.r(p,r)
p.push(1)
B.c.D(c,p)}else{k=B.c.gbP(c)
if(5>=k.length)return A.a(k,5)
B.c.i(k,5,k[5]+1)
for(j=0;j<5;++j){o=k.length
if(!(j<o))return A.a(k,j)
n=k[j]
if(!(j<p.length))return A.a(p,j)
l=p[j]
if(5>=o)return A.a(k,5)
B.c.i(k,j,n+(l-n)/k[5])}}}for(t=d.b,s=d.c,r=d.d,p=d.a,q=0,i=0;i<256;++i){o=c.length
n=o-1
for(;;){h=q+1
if(h<n){if(!(h>=0))return A.a(c,h)
l=c[h]
if(0>=l.length)return A.a(l,0)
l=i>l[0]}else l=!1
if(!l)break
q=h}if(!(q>=0&&q<o))return A.a(c,q)
g=c[q]
f=B.c.h(c,Math.min(h,n))
if(0>=g.length)return A.a(g,0)
o=g[0]
if(0>=f.length)return A.a(f,0)
o=new A.lk(g,B.b.p((i-o)/Math.max(1,f[0]-o),0,1),f)
n=o.$1(1)
l=o.$1(0)
if(typeof n!=="number")return n.mm()
if(typeof l!=="number")return A.d4(l)
e=i+B.b.p(n-l,-110,110)
if(i===0)n=e
else{n=i-1
if(!(n>=0))return A.a(p,n)
n=p[n]
n=B.b.p(e,n+0.12,n+3)}p.$flags&2&&A.b(p)
p[i]=n
B.l.i(t,i,o.$1(2))
B.l.i(s,i,o.$1(3))
B.l.i(r,i,o.$1(4))}},
lk(b2,b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=b4.a,b0=a9.h(0,"\ucc38\uace0 \ube5b"),b1=B.b.p((b0==null?100:b0)/100,0,1)
a9=a9.h(0,"\ucc38\uace0 \uc0c9")
t=B.b.p((a9==null?100:a9)/100,0,1)
s=b4.h(0,"\ucc38\uace0 \ud53c\ubd80")===1
for(a9=b3.length,b0=a8.a,r=a8.d,q=a8.b,p=a8.c,o=b2.length,n=0;n<a9;++n){m=n*4
if(b3[n]!==0){l=m+3
if(!(l<o))return A.a(b2,l)
l=b2[l]===0}else l=!0
if(l)continue
if(!(m<o))return A.a(b2,m)
k=b2[m]
l=m+1
if(!(l<o))return A.a(b2,l)
j=b2[l]
i=m+2
if(!(i<o))return A.a(b2,i)
h=b2[i]
g=0.213*k+0.715*j+0.072*h
f=B.a.p(B.b.K(g),0,255)
e=b3[n]/255*b5
d=s?B.b.p((k-h)/25,0,1)*B.b.p((k-j+6)/15,0,1)*B.b.p((j-h+8)/16,0,1):0
c=t*e*(1-0.78*d)
if(!(f>=0&&f<256))return A.a(b0,f)
b=B.b.p(g+b1*e*(b0[f]-f)*(1-0.34*d),0,255)
a=1+c*(r[f]-1)
a0=(k-g)*a+c*q[f]
a1=(h-g)*a+c*p[f]
a2=-(0.213*a0+0.072*a1)/0.715
a3=Math.max(a0,Math.max(a1,a2))
a4=Math.min(a0,Math.min(a1,a2))
a5=255-b
a5=a3>a5?a5/a3:1
a6=-b
a6=a4<a6?a6/a4:1
a7=Math.min(a5,a6)
a6=B.a.p(B.b.K(b+a0*a7),0,255)
b2.$flags&2&&A.b(b2)
b2[m]=a6
a6=B.a.p(B.b.K(b+a2*a7),0,255)
b2.$flags&2&&A.b(b2)
b2[l]=a6
a6=B.a.p(B.b.K(b+a1*a7),0,255)
b2.$flags&2&&A.b(b2)
b2[i]=a6}}}
A.lk.prototype={
$1(a){var t,s=this.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
t=this.c
if(!(a<t.length))return A.a(t,a)
return s+this.b*(t[a]-s)},
$S:9}
A.iP.prototype={
ab(){return"Channel."+this.b}}
A.V.prototype={
E(){var t=this.b
return++this.a<t.gq(t)},
gI(){return this.b.h(0,this.a)},
$iA:1}
A.br.prototype={
ab(){return"ChannelOrder."+this.b}}
A.da.prototype={
X(){return new A.da(new Uint16Array(A.p(this.a)))},
gM(){return B.E},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=A.K(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){return this.gu()},
gu(){var t,s=this.a
if(!B.w.ga8(s)){if(0>=s.length)return A.a(s,0)
s=s[0]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else if(s>1){t=t[1]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else t=0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else if(s>2){t=t[2]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else t=0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else if(s>3){t=t[3]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]}else t=0
return t},
gae(){return this.gv()/1},
gak(){return this.a.length===2?this.gu():A.a4(this)},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.db.prototype={
X(){return new A.db(new Float32Array(A.p(this.a)))},
gM(){return B.D},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t=this.a,s=t.length
if(b<s){t.$flags&2&&A.b(t)
if(!(b>=0))return A.a(t,b)
t[b]=c}},
gV(){var t=this.a
if(!B.r.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.r.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:1
return t},
gaU(){var t=this.a
if(!B.r.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t/1},
gaV(){return this.gB()/1},
gaW(){return this.gA()/1},
gae(){return this.gv()/1},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.r.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iz:1}
A.dc.prototype={
X(){return new A.dc(new Float64Array(A.p(this.a)))},
gM(){return B.I},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t=this.a,s=t.length
if(b<s){t.$flags&2&&A.b(t)
if(!(b>=0))return A.a(t,b)
t[b]=c}},
gV(){var t=this.a
if(!B.l.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.l.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:1
return t},
gae(){return this.gv()/1},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.l.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.dd.prototype={
X(){return new A.dd(new Int16Array(A.p(this.a)))},
gM(){return B.S},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){var t=this.a
if(!B.M.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.M.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:0
return t},
gae(){return this.gv()/32767},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.M.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.de.prototype={
X(){return new A.de(new Int32Array(A.p(this.a)))},
gM(){return B.T},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){var t=this.a
if(!B.q.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.q.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:0
return t},
gae(){return this.gv()/2147483647},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.q.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.df.prototype={
X(){return new A.df(new Int8Array(A.p(this.a)))},
gM(){return B.R},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){var t=this.a
if(!B.V.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.V.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:0
return t},
gae(){return this.gv()/127},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.V.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.dh.prototype={
X(){var t=this.b
t===$&&A.c()
return new A.dh(this.a,t)},
gM(){return B.y},
gZ(){return null},
c2(a){var t
if(a<this.a){t=this.b
t===$&&A.c()
t=B.a.a2(t,7-a)&1}else t=0
return t},
co(a,b){var t
if(a>=this.a)return
a=7-a
t=this.b
t===$&&A.c()
this.b=b!==0?(t|B.a.U(1,a))>>>0:(t&~(B.a.U(1,a)&255))>>>0},
h(a,b){return this.c2(A.l(b))},
i(a,b,c){return this.co(b,c)},
gV(){return this.c2(0)},
gu(){return this.c2(0)},
gB(){return this.c2(this.a===2?0:1)},
gA(){return this.c2(this.a===2?0:2)},
gv(){return this.c2(this.a===2?1:3)},
gae(){return this.c2(this.a===2?1:3)/1},
gak(){return this.a===2?this.c2(0):A.a4(this)},
aj(a,b,c,d){var t,s=this
s.co(0,a)
t=s.a
if(t===2)s.co(1,d)
else if(t>2){s.co(1,b)
s.co(2,c)
s.co(3,d)}},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1,
gq(a){return this.a}}
A.di.prototype={
X(){return new A.di(new Uint16Array(A.p(this.a)))},
gM(){return B.n},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){var t=this.a
if(!B.w.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.w.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:0
return t},
gae(){return this.gv()/65535},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.w.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.dj.prototype={
X(){var t=this.b
t===$&&A.c()
return new A.dj(this.a,t)},
gM(){return B.B},
gZ(){return null},
c3(a){var t
if(a<this.a){t=this.b
t===$&&A.c()
t=B.a.a2(t,6-(a<<1>>>0))&3}else t=0
return t},
cp(a,b){var t,s,r
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.bs,a)
t=B.bs[a]
s=B.b.j(b)
r=this.b
r===$&&A.c()
this.b=(r&t|B.a.U(s&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.c3(A.l(b))},
i(a,b,c){return this.cp(b,c)},
gV(){return this.c3(0)},
gu(){return this.c3(0)},
gB(){return this.c3(this.a===2?0:1)},
gA(){return this.c3(this.a===2?0:2)},
gv(){return this.c3(this.a===2?1:3)},
gae(){return this.c3(this.a===2?1:3)/3},
gak(){return this.a===2?this.c3(0):A.a4(this)},
aj(a,b,c,d){var t,s=this
s.cp(0,a)
t=s.a
if(t===2)s.cp(1,d)
else if(t>2){s.cp(1,b)
s.cp(2,c)
s.cp(3,d)}},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1,
gq(a){return this.a}}
A.dk.prototype={
X(){return new A.dk(new Uint32Array(A.p(this.a)))},
gM(){return B.J},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){var t=this.a
if(!B.m.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.m.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:0
return t},
gae(){return this.gv()/4294967295},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.m.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.dl.prototype={
X(){return new A.dl(this.a,new Uint8Array(A.p(this.b)))},
gM(){return B.C},
gZ(){return null},
c5(a){var t,s
if(a<0||a>=this.a)t=0
else{t=this.b
s=t.length
if(a<2){if(0>=s)return A.a(t,0)
t=B.a.a2(t[0],4-(a<<2>>>0))&15}else{if(1>=s)return A.a(t,1)
t=B.a.a2(t[1],4-((a&1)<<2))&15}}return t},
cw(a,b){var t,s,r,q
if(a>=this.a)return
t=B.a.p(B.b.j(b),0,15)
if(a>1){a&=1
s=1}else s=0
if(a===0){r=this.b
if(!(s<r.length))return A.a(r,s)
q=r[s]
r.$flags&2&&A.b(r)
r[s]=(q&15|t<<4)>>>0}else if(a===1){r=this.b
if(!(s<r.length))return A.a(r,s)
q=r[s]
r.$flags&2&&A.b(r)
r[s]=(q&240|t)>>>0}},
h(a,b){return this.c5(A.l(b))},
i(a,b,c){return this.cw(b,c)},
gV(){return this.c5(0)},
gu(){return this.c5(0)},
gB(){return this.c5(this.a===2?0:1)},
gA(){return this.c5(this.a===2?0:2)},
gv(){return this.c5(this.a===2?1:3)},
gae(){return this.c5(this.a===2?1:3)/15},
gak(){return this.a===2?this.c5(0):A.a4(this)},
aj(a,b,c,d){var t,s=this
s.cw(0,a)
t=s.a
if(t===2)s.cw(1,d)
else if(t>2){s.cw(1,b)
s.cw(2,c)
s.cw(3,d)}},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1,
gq(a){return this.a}}
A.be.prototype={
hQ(a,b,c,d){var t,s=this.a
s.$flags&2&&A.b(s)
t=s.length
if(0>=t)return A.a(s,0)
s[0]=a
if(1>=t)return A.a(s,1)
s[1]=b
if(2>=t)return A.a(s,2)
s[2]=c
if(3>=t)return A.a(s,3)
s[3]=d},
X(){return new A.be(new Uint8Array(A.p(this.a)))},
gM(){return B.f},
gq(a){return this.a.length},
gZ(){return null},
h(a,b){var t,s
A.l(b)
t=this.a
s=t.length
if(b<s){if(!(b>=0))return A.a(t,b)
t=t[b]}else t=0
return t},
i(a,b,c){var t,s=this.a,r=s.length
if(b<r){t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=t}},
gV(){var t=this.a
if(!B.d.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gu(){var t=this.a
if(!B.d.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
gB(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>1?t[1]:0
return t},
gA(){var t=this.a,s=t.length
if(s===2){if(0>=s)return A.a(t,0)
t=t[0]}else t=s>2?t[2]:0
return t},
gv(){var t=this.a,s=t.length
if(s===2){if(1>=s)return A.a(t,1)
t=t[1]}else t=s>3?t[3]:255
return t},
gaU(){var t=this.a
if(!B.d.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t/255},
gaV(){return this.gB()/255},
gaW(){return this.gA()/255},
gae(){return this.gv()/255},
gak(){var t=this.a,s=t.length
if(s===2)if(!B.d.ga8(t)){if(0>=s)return A.a(t,0)
t=t[0]}else t=0
else t=A.a4(this)
return t},
gG(a){return new A.V(this)},
a0(a,b){var t,s
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===this.a.length){t=b.gJ(b)
s=A.r(this,A.k(this).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iz:1}
A.fP.prototype={}
A.dg.prototype={}
A.e6.prototype={
X(){return new A.e6(this.a)},
gM(){return B.f},
gq(a){return 4},
gZ(){return null},
h(a,b){var t
A.l(b)
if(b>=0&&b<4){t=b<<3>>>0
t=B.a.a5((this.a&B.a.O(255,t))>>>0,t)}else t=0
return t},
i(a,b,c){},
gV(){return this.h(0,0)},
gu(){return this.h(0,0)},
gB(){return this.h(0,1)},
gA(){return this.h(0,2)},
gv(){return this.h(0,3)},
gae(){return this.gv()/255},
gak(){return A.a4(this)},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r=this
if(b==null)return!1
t=!1
if(u.G.b(b))if(b.gq(b)===r.gq(r)){t=b.gJ(b)
s=A.r(r,A.k(r).m("e.E"))
t=t===A.o(s)}return t},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
$iz:1}
A.fS.prototype={
gv(){return 255},
gae(){return 1},
gq(a){return 3}}
A.ar.prototype={
ab(){return"Format."+this.b}}
A.eh.prototype={
ab(){return"FormatType."+this.b}}
A.bY.prototype={
d9(a){var t=$.m8()
if(!t.aa(a))return"<unknown>"
return t.h(0,a).a},
H(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
for(t=f.a,s=new A.X(t,t.r,t.e,A.k(t).m("X<1>")),r=u.p,q=u.r,p=u.N,o=u.P,n="";s.E();){m=s.d
n+=m+"\n"
l=t.h(0,m)
for(m=l.a,m=new A.X(m,m.r,m.e,A.k(m).m("X<1>"));m.E();){k=m.d
j=l.h(0,k)
n=j==null?n+("\t"+f.d9(k)+"\n"):n+("\t"+f.d9(k)+": "+j.H(0)+"\n")}for(m=l.b.a,k=new A.X(m,m.r,m.e,A.k(m).m("X<1>"));k.E();){i=k.d
n+=i+"\n"
if(!m.aa(i))m.i(0,i,new A.aL(A.E(r,q),new A.b0(A.E(p,o))))
h=m.h(0,i)
for(i=h.a,i=new A.X(i,i.r,i.e,A.k(i).m("X<1>"));i.E();){g=i.d
j=h.h(0,g)
n=j==null?n+("\t"+f.d9(g)+"\n"):n+("\t"+f.d9(g)+": "+j.H(0)+"\n")}}}return n.charCodeAt(0)==0?n:n},
aP(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="exif",a6="interop",a7=a8.b
a8.b=!0
a8.ar(19789)
a8.ar(42)
a8.ad(8)
t=a4.a
if(t.h(0,"ifd0")==null)t.i(0,"ifd0",new A.aL(A.E(u.p,u.r),new A.b0(A.E(u.N,u.P))))
s=t.h(0,"ifd1")
r=a4.b
q=r!=null&&!B.d.ga8(r)&&s!=null
if(q){s.i(0,513,A.jl(0))
s.i(0,514,A.jl(r.length))}else if(s!=null){p=s.a
p.c1(0,513)
p.c1(0,514)}o=A.j(["ifd0"],u.s)
for(p=new A.X(t,t.r,t.e,A.k(t).m("X<1>"));p.E();){n=p.d
if(n!=="ifd0")B.c.D(o,n)}p=u.N
n=u.p
m=A.E(p,n)
for(l=o.length,k=u.r,j=u.P,i=8,h=0;h<o.length;o.length===l||(0,A.J)(o),++h){g=o[h]
f=t.h(0,g)
f.toString
m.i(0,g,i)
e=f.b.a
if(e.aa(a5)){d=new Uint32Array(1)
d[0]=0
f.i(0,34665,new A.b1(d))}else f.a.c1(0,34665)
if(e.aa(a6)){d=new Uint32Array(1)
d[0]=0
f.i(0,40965,new A.b1(d))}else f.a.c1(0,40965)
if(e.aa("gps")){d=new Uint32Array(1)
d[0]=0
f.i(0,34853,new A.b1(d))}else f.a.c1(0,34853)
f=f.a
i+=2+12*f.a+4
for(f=new A.ab(f,f.r,f.e,A.k(f).m("ab<2>"));f.E();){d=f.d
c=d.gaB().a
if(!(c<14))return A.a(B.u,c)
b=B.u[c]*d.gq(d)
if(b>4)i+=b}for(f=new A.X(e,e.r,e.e,A.k(e).m("X<1>"));f.E();){d=f.d
if(!e.aa(d))e.i(0,d,new A.aL(A.E(n,k),new A.b0(A.E(p,j))))
c=e.h(0,d)
c.toString
m.i(0,d,i)
c=c.a
a=2+12*c.a
for(d=new A.ab(c,c.r,c.e,A.k(c).m("ab<2>"));d.E();){c=d.d
a0=c.gaB().a
if(!(a0<14))return A.a(B.u,a0)
b=B.u[a0]*c.gq(c)
if(b>4)a+=b}i+=a}}if(q)s.h(0,513).by(i)
a1=o.length
for(l=a1-1,a2=0;a2<a1;++a2){if(!(a2<o.length))return A.a(o,a2)
g=o[a2]
a3=t.h(0,g)
f=a3.b.a
if(f.aa(a5)){e=a3.h(0,34665)
e.toString
d=m.h(0,a5)
d.toString
e.by(d)}if(f.aa(a6)){e=a3.h(0,40965)
e.toString
d=m.h(0,a6)
d.toString
e.by(d)}if(f.aa("gps")){e=a3.h(0,34853)
e.toString
d=m.h(0,"gps")
d.toString
e.by(d)}e=m.h(0,g)
e.toString
a4.fI(a8,a3,e+2+12*a3.a.a+4)
if(a2===l)a8.ad(0)
else{e=a2+1
if(!(e<o.length))return A.a(o,e)
e=m.h(0,o[e])
e.toString
a8.ad(e)}a4.fJ(a8,a3)
for(e=new A.X(f,f.r,f.e,A.k(f).m("X<1>"));e.E();){d=e.d
if(!f.aa(d))f.i(0,d,new A.aL(A.E(n,k),new A.b0(A.E(p,j))))
c=f.h(0,d)
c.toString
d=m.h(0,d)
d.toString
a4.fI(a8,c,d+2+12*c.a.a)
a4.fJ(a8,c)}}if(q)a8.ap(r)
a8.b=a7},
fI(a,b,c){var t,s,r,q,p,o,n=b.a
a.ar(n.a)
for(n=new A.X(n,n.r,n.e,A.k(n).m("X<1>"));n.E();){t=n.d
s=b.h(0,t)
s.toString
r=t===273
q=r&&s.gaB()===B.K?B.p:s.gaB()
p=r&&s.gaB()===B.K?1:s.gq(s)
a.ar(t)
a.ar(q.a)
a.ad(p)
t=s.gaB().a
if(!(t<14))return A.a(B.u,t)
o=B.u[t]*s.gq(s)
if(o<=4){s.aP(a)
while(o<4){a.C(0);++o}}else{a.ad(c)
c+=o}}return c},
fJ(a,b){var t,s,r
for(t=b.a,t=new A.ab(t,t.r,t.e,A.k(t).m("ab<2>"));t.E();){s=t.d
r=s.gaB().a
if(!(r<14))return A.a(B.u,r)
if(B.u[r]*s.gq(s)>4)s.aP(a)}},
bR(c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=this,c3="Length must be a non-negative integer: ",c4=c5.e
c5.e=!0
t=c5.d
a0=c5.n()
if(a0===18761){c5.e=!1
if(c5.n()!==42){c5.e=c4
return!1}}else if(a0===19789){c5.e=!0
if(c5.n()!==42){c5.e=c4
return!1}}else return!1
s=c5.l()
c2.c=0
r=0
a1=u.p
a2=A.mq(a1)
a3=c2.a
a4=u.n0
a5=c5.c
a6=u.r
a7=u.N
a8=u.P
for(;;){a9=s
if(typeof a9!=="number")return a9.hB()
if(a9>0){a9=r
if(typeof a9!=="number")return a9.da()
a9=a9<64&&a2.D(0,s)}else a9=!1
if(!a9)break
try{a9=t
b0=s
if(typeof a9!=="number")return a9.an()
if(typeof b0!=="number")return A.d4(b0)
b0=a9+b0
c5.d=b0
if(a5-b0<2)break
q=new A.aL(A.E(a1,a6),new A.b0(A.E(a7,a8)))
p=c5.n()
a9=p
if(typeof a9!=="number")return a9.bE()
if(a9*12>a5-c5.d)break
o=p
a9=o
if(a9<0)A.a1(A.bq(c3+A.C(a9)))
n=A.j(new Array(a9),a4)
m=0
for(;;){a9=m
b0=o
if(typeof a9!=="number")return a9.da()
if(typeof b0!=="number")return A.d4(b0)
if(!(a9<b0))break
J.Z(n,m,c2.fl(c5,t))
a9=m
if(typeof a9!=="number")return a9.an()
m=a9+1}l=n
for(a9=l,b0=a9.length,b1=0;b1<a9.length;a9.length===b0||(0,A.J)(a9),++b1){k=a9[b1]
if(k.b!=null){b2=k.a
b3=k.b
b3.toString
J.Z(q,b2,b3)}}a3.i(0,"ifd"+A.C(r),q)
a9=r
if(typeof a9!=="number")return a9.an()
r=a9+1
s=c5.l()}catch(b4){break}}for(a9=new A.ab(a3,a3.r,a3.e,A.k(a3).m("ab<2>"));a9.E();){j=a9.d
for(b0=B.cb.gbD(),b0=b0.gG(b0);b0.E();){i=b0.gI()
b2=A.l(i)
if(j.a.aa(b2))try{h=J.d(j,i).j(0)
b2=t
b3=h
if(typeof b2!=="number")return b2.an()
if(typeof b3!=="number")return A.d4(b3)
c5.d=b2+b3
g=new A.aL(A.E(a1,a6),new A.b0(A.E(a7,a8)))
f=c5.n()
e=f
b3=e
if(b3<0)A.a1(A.bq(c3+A.C(b3)))
d=A.j(new Array(b3),a4)
c=0
for(;;){b2=c
b3=e
if(typeof b2!=="number")return b2.da()
if(typeof b3!=="number")return A.d4(b3)
if(!(b2<b3))break
J.Z(d,c,c2.fl(c5,t))
b2=c
if(typeof b2!=="number")return b2.an()
c=b2+1}b=d
for(b2=b,b3=b2.length,b1=0;b1<b2.length;b2.length===b3||(0,A.J)(b2),++b1){a=b2[b1]
if(a.b!=null){b5=a.a
b6=a.b
b6.toString
J.Z(g,b5,b6)}}b2=j.b
b3=B.cb.h(0,i)
b3.toString
b2.a.i(0,b3,a8.a(g))}catch(b4){continue}}}c2.b=null
b7=a3.h(0,"ifd1")
if(b7!=null){a1=b7.a
a1=a1.aa(513)&&a1.aa(514)}else a1=!1
if(a1){b8=b7.h(0,513).j(0)
b9=b7.h(0,514).j(0)
a1=t
if(typeof a1!=="number")return a1.an()
c0=a1+b8
if(b9>0){a1=t
if(typeof a1!=="number")return A.d4(a1)
a1=c0>=a1&&c0+b9<=a5}else a1=!1
if(a1){c1=c5.d
c5.d=c0
c2.b=c5.a9(b9).Y()
c5.d=c1}}c5.e=c4
return!1},
fl(a,b){var t,s,r,q,p,o,n,m=a.n(),l=a.n(),k=a.l(),j=new A.id(m,null)
if(l>=14)return j
t=B.bM[l]
s=k*B.u[l]
if(this.c+s>16777216)return j
r=a.d
if((s>4?a.d=a.l()+b:r)+s>a.c)return j
q=a.a9(s)
this.c+=s
switch(t.a){case 0:break
case 6:j.b=new A.bu(new Int8Array(A.p(J.m9(B.d.gt(q.Y()),0,k))))
break
case 1:j.b=new A.bg(new Uint8Array(A.p(q.a9(k).Y())))
break
case 7:j.b=new A.c4(new Uint8Array(A.p(q.a9(k).Y())))
break
case 2:j.b=new A.cr(k===0?"":q.am(k-1))
break
case 3:j.b=A.nJ(q,k)
break
case 4:j.b=A.nE(q,k)
break
case 5:j.b=A.nF(q,k)
break
case 10:j.b=A.nH(q,k)
break
case 8:j.b=A.nI(q,k)
break
case 9:j.b=A.nG(q,k)
break
case 11:j.b=A.nK(q,k)
break
case 12:j.b=A.nD(q,k)
break
case 13:if(k===1){p=new A.cs(0)
o=q.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=o
o=$.aa()
if(0>=o.length)return A.a(o,0)
p.a=o[0]
j.b=p}break}a.d=r+4
return j}}
A.id.prototype={}
A.fW.prototype={}
A.b0.prototype={
hW(a){a.a.bm(0,new A.ji(this))},
ga8(a){var t,s=this.a
if(s.a===0)return!0
for(s=new A.ab(s,s.r,s.e,A.k(s).m("ab<2>"));s.E();){t=s.d
if(!(t.a.a===0&&t.b.ga8(0)))return!1}return!0},
h(a,b){var t
A.S(b)
t=this.a
if(!t.aa(b))t.i(0,b,new A.aL(A.E(u.p,u.r),new A.b0(A.E(u.N,u.P))))
t=t.h(0,b)
t.toString
return t}}
A.ji.prototype={
$2(a,b){var t
A.S(a)
t=A.nC(u.P.a(b))
this.a.a.i(0,a,t)
return t},
$S:12}
A.aL.prototype={
h5(a){a.a.bm(0,new A.jj(this))
a.b.a.bm(0,new A.jk(this))},
h(a,b){if(typeof b=="string")b=B.ca.h(0,b)
if(typeof b=="number")return this.a.h(0,b)
return null},
i(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(typeof b=="string")b=B.ca.h(0,b)
if(!A.is(b))return
if(c instanceof A.a7)l.a.i(0,b,c)
else{t=$.m8().h(0,b)
if(t!=null)switch(t.b.a){case 1:if(u.L.b(c))l.a.i(0,b,new A.bg(new Uint8Array(A.p(new Uint8Array(A.p(c))))))
else if(typeof c=="number"){s=B.a.j(c)
r=new Uint8Array(1)
r[0]=s
l.a.i(0,b,new A.bg(r))}break
case 2:break
case 3:if(u.L.b(c))l.a.i(0,b,new A.bD(new Uint16Array(A.p(new Uint16Array(A.p(c))))))
else if(typeof c=="number")l.a.i(0,b,A.qJ(B.a.j(c)))
break
case 4:if(u.L.b(c))l.a.i(0,b,new A.b1(new Uint32Array(A.p(new Uint32Array(A.p(c))))))
else if(typeof c=="number")l.a.i(0,b,A.jl(B.a.j(c)))
break
case 5:if(u.k.b(c))l.a.i(0,b,new A.bt(A.dC(c,!0,u.j)))
else if(u.L.b(c)&&c.length===2){s=c.length
if(0>=s)return A.a(c,0)
r=c[0]
if(1>=s)return A.a(c,1)
l.a.i(0,b,new A.bt(A.j([new A.b5(r,c[1])],u.h)))}else if(u.f.b(c)){q=c.length
s=u.j
p=J.aN(q,s)
for(o=0;o<q;++o){r=c[o]
n=r.length
if(0>=n)return A.a(r,0)
m=r[0]
if(1>=n)return A.a(r,1)
p[o]=new A.b5(m,r[1])}l.a.i(0,b,new A.bt(A.dC(p,!0,s)))}break
case 6:if(u.L.b(c))l.a.i(0,b,new A.bu(new Int8Array(A.p(new Int8Array(A.p(c))))))
else if(typeof c=="number"){s=B.a.j(c)
r=new Int8Array(1)
r[0]=s
l.a.i(0,b,new A.bu(r))}break
case 7:if(u.L.b(c))l.a.i(0,b,new A.c4(new Uint8Array(A.p(new Uint8Array(A.p(c))))))
break
case 8:if(u.L.b(c))l.a.i(0,b,new A.bC(new Int16Array(A.p(new Int16Array(A.p(c))))))
else if(typeof c=="number"){s=B.a.j(c)
r=new Int16Array(1)
r[0]=s
l.a.i(0,b,new A.bC(r))}break
case 9:if(u.L.b(c))l.a.i(0,b,new A.bB(new Int32Array(A.p(new Int32Array(A.p(c))))))
else if(typeof c=="number"){s=B.a.j(c)
r=new Int32Array(1)
r[0]=s
l.a.i(0,b,new A.bB(r))}break
case 10:if(u.k.b(c))l.a.i(0,b,new A.bv(A.dC(c,!0,u.j)))
else if(u.L.b(c)&&c.length===2){s=c.length
if(0>=s)return A.a(c,0)
r=c[0]
if(1>=s)return A.a(c,1)
l.a.i(0,b,new A.bv(A.j([new A.b5(r,c[1])],u.h)))}else if(u.f.b(c)){q=c.length
s=u.j
p=J.aN(q,s)
for(o=0;o<q;++o){r=c[o]
n=r.length
if(0>=n)return A.a(r,0)
m=r[0]
if(1>=n)return A.a(r,1)
p[o]=new A.b5(m,r[1])}l.a.i(0,b,new A.bv(A.dC(p,!0,s)))}break
case 11:if(u.bd.b(c))l.a.i(0,b,new A.c3(new Float32Array(A.p(new Float32Array(A.p(c))))))
else if(typeof c=="number"){s=new Float32Array(1)
s[0]=c
l.a.i(0,b,new A.c3(s))}break
case 12:if(u.bd.b(c))l.a.i(0,b,new A.c2(new Float64Array(A.p(new Float64Array(A.p(c))))))
else if(typeof c=="number"){s=new Float64Array(1)
s[0]=c
l.a.i(0,b,new A.c2(s))}break
case 13:if(typeof c=="number")l.a.i(0,b,new A.cs(B.a.j(c)))
break
case 0:break}}},
gc0(){var t=this.a.h(0,274)
return t==null?null:t.j(0)},
sc0(a){this.a.c1(0,274)}}
A.jj.prototype={
$2(a,b){var t
A.l(a)
t=u.r.a(b).X()
this.a.a.i(0,a,t)
return t},
$S:22}
A.jk.prototype={
$2(a,b){var t
A.S(a)
t=A.nC(u.P.a(b))
this.a.b.a.i(0,a,t)
return t},
$S:12}
A.am.prototype={
ab(){return"IfdValueType."+this.b}}
A.a7.prototype={
af(a,b){A.l(b)
return 0},
j(a){return this.af(0,0)},
bv(){return new Uint8Array(0)},
H(a){return""},
a0(a,b){var t=this
if(b==null)return!1
return b instanceof A.a7&&t.gaB()===b.gaB()&&t.gq(t)===b.gq(b)&&t.gJ(t)===b.gJ(b)},
gJ(a){return 0},
by(a){}}
A.bg.prototype={
X(){return new A.bg(new Uint8Array(A.p(this.a)))},
gaB(){return B.ba},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.bg){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b]},
j(a){return this.af(0,0)},
by(a){var t=this.a
t.$flags&2&&A.b(t)
if(0>=t.length)return A.a(t,0)
t[0]=a},
bv(){return this.a},
aP(a){a.ap(this.a)},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=""+t[0]}else t=A.C(t)
return t}}
A.cr.prototype={
X(){return new A.cr(this.a)},
gaB(){return B.k},
gq(a){return this.a.length+1},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.cr){t=this.a
s=b.a
t=t.length+1===s.length+1&&B.t.gJ(t)===B.t.gJ(s)}else t=!1
return t},
gJ(a){return B.t.gJ(this.a)},
bv(){return new Uint8Array(A.p(new A.aw(this.a)))},
aP(a){a.ap(new A.aw(this.a))
a.C(0)},
H(a){return this.a}}
A.bD.prototype={
i0(a,b){var t,s,r,q
for(t=this.a,s=t.$flags|0,r=0;r<b;++r){q=a.n()
s&2&&A.b(t)
if(!(r<t.length))return A.a(t,r)
t[r]=q}},
X(){return new A.bD(new Uint16Array(A.p(this.a)))},
gaB(){return B.i},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.bD){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b]},
j(a){return this.af(0,0)},
by(a){var t=this.a
t.$flags&2&&A.b(t)
if(0>=t.length)return A.a(t,0)
t[0]=a},
bv(){return J.G(B.w.gt(this.a))},
aP(a){var t,s=this.a,r=s.length
for(t=0;t<r;++t)a.ar(s[t])},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=""+t[0]}else t=A.C(t)
return t}}
A.b1.prototype={
hY(a,b){var t,s,r,q
for(t=this.a,s=t.$flags|0,r=0;r<b;++r){q=a.l()
s&2&&A.b(t)
if(!(r<t.length))return A.a(t,r)
t[r]=q}},
X(){return new A.b1(new Uint32Array(A.p(this.a)))},
gaB(){return B.p},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.b1){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b]},
j(a){return this.af(0,0)},
by(a){var t=this.a
t.$flags&2&&A.b(t)
if(0>=t.length)return A.a(t,0)
t[0]=a},
bv(){return J.G(B.m.gt(this.a))},
aP(a){var t,s=this.a,r=s.length
for(t=0;t<r;++t)a.ad(s[t])},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=""+t[0]}else t=A.C(t)
return t}}
A.bt.prototype={
X(){return new A.bt(A.dC(this.a,!0,u.j))},
gaB(){return B.x},
gq(a){return this.a.length},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b].j(0)},
j(a){return this.af(0,0)},
a0(a,b){var t,s,r
if(b==null)return!1
if(b instanceof A.bt){t=this.a
s=t.length
r=b.a
t=s===r.length&&A.o(t)===A.o(r)}else t=!1
return t},
gJ(a){return A.o(this.a)},
aP(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
a.ad(q.a)
a.ad(q.b)}},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=t[0].H(0)}else t=A.C(t)
return t}}
A.bu.prototype={
X(){return new A.bu(new Int8Array(A.p(this.a)))},
gaB(){return B.bf},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.bu){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b]},
j(a){return this.af(0,0)},
by(a){var t=this.a
t.$flags&2&&A.b(t)
if(0>=t.length)return A.a(t,0)
t[0]=a},
bv(){return J.G(B.V.gt(this.a))},
aP(a){a.ap(J.H(B.V.gt(this.a),0,null))},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=""+t[0]}else t=A.C(t)
return t}}
A.bC.prototype={
i_(a,b){var t,s,r,q,p
for(t=this.a,s=t.$flags|0,r=0;r<b;++r){q=a.n()
p=$.at()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
q=q[0]
s&2&&A.b(t)
if(!(r<t.length))return A.a(t,r)
t[r]=q}},
X(){return new A.bC(new Int16Array(A.p(this.a)))},
gaB(){return B.bg},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.bC){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b]},
j(a){return this.af(0,0)},
by(a){var t=this.a
t.$flags&2&&A.b(t)
if(0>=t.length)return A.a(t,0)
t[0]=a},
bv(){return J.G(B.M.gt(this.a))},
aP(a){var t,s,r,q=new Int16Array(1),p=J.nh(B.M.gt(q),0,null),o=this.a,n=o.length
for(t=p.length,s=0;s<n;++s){r=o[s]
if(0>=1)return A.a(q,0)
q[0]=r
if(0>=t)return A.a(p,0)
a.ar(p[0])}},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=""+t[0]}else t=A.C(t)
return t}}
A.bB.prototype={
hZ(a,b){var t,s,r,q,p
for(t=this.a,s=t.$flags|0,r=0;r<b;++r){q=a.l()
p=$.T()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
q=q[0]
s&2&&A.b(t)
if(!(r<t.length))return A.a(t,r)
t[r]=q}},
X(){return new A.bB(new Int32Array(A.p(this.a)))},
gaB(){return B.bh},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.bB){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b]},
j(a){return this.af(0,0)},
by(a){var t=this.a
t.$flags&2&&A.b(t)
if(0>=t.length)return A.a(t,0)
t[0]=a},
bv(){return J.G(B.q.gt(this.a))},
aP(a){var t,s,r,q=this.a,p=q.length
for(t=0;t<p;++t){s=q[t]
r=$.iA()
r.$flags&2&&A.b(r)
r[0]=s
s=$.m7()
if(0>=s.length)return A.a(s,0)
a.ad(s[0])}},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=""+t[0]}else t=A.C(t)
return t}}
A.bv.prototype={
X(){return new A.bv(A.dC(this.a,!0,u.j))},
gaB(){return B.bb},
gq(a){return this.a.length},
a0(a,b){var t,s,r
if(b==null)return!1
if(b instanceof A.bv){t=this.a
s=t.length
r=b.a
t=s===r.length&&A.o(t)===A.o(r)}else t=!1
return t},
gJ(a){return A.o(this.a)},
af(a,b){var t
A.l(b)
t=this.a
if(!(b>=0&&b<t.length))return A.a(t,b)
return t[b].j(0)},
j(a){return this.af(0,0)},
aP(a){var t,s,r,q,p,o
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
p=$.iA()
p.$flags&2&&A.b(p)
p[0]=q.a
o=$.m7()
if(0>=o.length)return A.a(o,0)
a.ad(o[0])
p[0]=q.b
a.ad(o[0])}},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=t[0].H(0)}else t=A.C(t)
return t}}
A.c3.prototype={
i1(a,b){var t,s,r,q,p
for(t=this.a,s=t.$flags|0,r=0;r<b;++r){q=a.l()
p=$.T()
p.$flags&2&&A.b(p)
p[0]=q
q=$.cj()
if(0>=q.length)return A.a(q,0)
q=q[0]
s&2&&A.b(t)
if(!(r<t.length))return A.a(t,r)
t[r]=q}},
X(){return new A.c3(new Float32Array(A.p(this.a)))},
gaB(){return B.bc},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.c3){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
bv(){return J.G(B.r.gt(this.a))},
aP(a){var t,s=this.a,r=s.length
for(t=0;t<r;++t)a.mj(s[t])},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=A.C(t[0])}else t=A.C(t)
return t}}
A.c2.prototype={
hX(a,b){var t,s
for(t=this.a,s=0;s<b;++s)B.l.i(t,s,a.dE())},
X(){return new A.c2(new Float64Array(A.p(this.a)))},
gaB(){return B.bd},
gq(a){return this.a.length},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.c2){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
bv(){return J.G(B.l.gt(this.a))},
aP(a){var t,s=this.a,r=s.length
for(t=0;t<r;++t)a.mk(s[t])},
H(a){var t=this.a,s=t.length
if(s===1){if(0>=s)return A.a(t,0)
t=A.C(t[0])}else t=A.C(t)
return t}}
A.c4.prototype={
X(){return new A.c4(new Uint8Array(A.p(this.a)))},
gaB(){return B.K},
gq(a){return this.a.length},
bv(){return this.a},
a0(a,b){var t,s
if(b==null)return!1
if(b instanceof A.c4){t=this.a
s=b.a
t=t.length===s.length&&A.o(t)===A.o(s)}else t=!1
return t},
gJ(a){return A.o(this.a)},
aP(a){a.ap(this.a)},
H(a){return"<data>"}}
A.cs.prototype={
X(){return A.jl(this.a)},
gaB(){return B.be},
gq(a){return 1},
a0(a,b){var t
if(b==null)return!1
t=!1
if(b instanceof A.cs)t=this.a===b.a
return t},
gJ(a){return this.a},
af(a,b){if(A.l(b)!==0)throw A.f(A.rn("Ifd tags must have exactly one entry (the offset)"))
return this.a},
j(a){return this.af(0,0)},
by(a){this.a=a},
bv(){var t=this.a
return new Uint8Array(A.p(A.j([B.a.k(t,24),B.a.k(t,16),B.a.k(t,8),t],u.t)))},
aP(a){a.ad(this.a)},
H(a){return"Ifd@"+this.a}}
A.hX.prototype={
gq(a){return this.a.length},
h(a,b){var t
A.l(b)
t=this.a
if(!(b<t.length))return A.a(t,b)
return t[b]},
fR(a,b,c,d,e){var t,s,r,q,p,o=null
if(c){t=0
for(;;){s=a.a
r=s==null
q=r?o:s.b
if(!(t<(q==null?0:q)))break
s=r?o:s.a
this.eH(a,b,t,s==null?0:s,!0,d,e);++t}}else{p=0
for(;;){s=a.a
r=s==null
q=r?o:s.a
if(!(p<(q==null?0:q)))break
s=r?o:s.b
this.eH(a,b,p,s==null?0:s,!1,d,e);++p}}},
ll(a,b,c,d){return this.fR(a,b,!0,c,d)},
hD(a){var t,s,r
for(t=this.a,s=t.length,r=0;r<s;++r)B.c.i(t,r,t[r]*a)},
eH(a,b,c,d,e,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.ah(0,0),f=b.ah(0,0)
if(!g.gaT()||!f.gaT())return
for(t=this.b,s=-t,r=this.a,q=r.length,p=0;p<d;++p){for(o=s,n=0,m=0,l=0,k=0,j=0;o<=t;++o,++j){if(!(j<q))return A.a(r,j)
i=r[j]
h=A.iy(d,p+o)
if(e)g.a6(h,c)
else g.a6(c,h)
n+=i*g.gu()
m+=i*g.gB()
l+=i*g.gA()
k+=i*g.gv()}if(e)f.a6(p,c)
else f.a6(c,p)
f.aj(n,m,l,k)}}}
A.hC.prototype={
lg(a,b,c,d){var t,s,r,q,p=this
if(b<=0||c<=0||d<=0)return
t=p.a
if(t<=0)return
s=p.c
r=t-s
if(!(c!==0&&b>B.a.a_(r,c)))q=d!==0&&b*c>B.a.a_(r,d)
else q=!0
if(q)throw A.f(A.m(p.b+" exceed the maximum of "+t+" pixels"))
p.c=s+b*c*d},
fM(a,b,c){return this.lg(0,b,c,1)}}
A.al.prototype={
ab(){return"BmpCompression."+this.b}}
A.iO.prototype={}
A.aZ.prototype={
eA(a,b){var t,s,r,q,p,o,n,m=this,l=m.d,k=l<=40
if(k){t=m.r
t=t===B.at||t===B.au}else t=!0
if(t){t=m.as=a.l()
s=A.lK(t)
m.CW=s
r=B.a.a2(t,s)
t=r>0
m.cx=t?255/r:0
s=m.at=a.l()
q=A.lK(s)
m.cy=q
p=B.a.a2(s,q)
m.db=t?255/p:0
s=m.ax=a.l()
q=A.lK(s)
m.dx=q
o=B.a.a2(s,q)
m.dy=t?255/o:0
if(!k||m.r===B.au){k=m.ay=a.l()
t=A.lK(k)
m.fr=t
n=B.a.a2(k,t)
m.fx=n>0?255/n:0}else if(m.f===16){m.ay=4278190080
m.fr=24
m.fx=1}else{m.ay=4278190080
m.fr=24
m.fx=1}}else if(m.f===16){m.as=31744
m.CW=10
m.cx=8.225806451612904
m.at=992
m.cy=5
m.db=8.225806451612904
m.ax=31
m.dx=0
m.dy=8.225806451612904
m.fx=m.fr=m.ay=0}else{m.as=16711680
m.CW=16
m.cx=1
m.at=65280
m.cy=8
m.db=1
m.ax=255
m.dx=0
m.dy=1
m.ay=4278190080
m.fr=24
m.fx=1}k=a.d
a.d=k+(l-(k-m.fy))
if(m.f<=8)m.m4(a)},
gcW(){var t=this.d
if(t!==40)if(t===124){t=this.ay
t===$&&A.c()
t=t===0}else t=!1
else t=!0
return t},
gN(){return Math.abs(this.c)},
m4(a){var t,s,r,q,p,o=this,n=o.z
if(n===0)n=B.a.O(1,o.f)
if(n>B.a.S(a.c-a.d,4))throw A.f(A.m("BMP palette of "+n+" colors is larger than the file"))
o.ch=new A.b3(new Uint8Array(n*3),n,3)
for(t=0;t<n;++t){s=J.d(a.a,a.d++)
r=J.d(a.a,a.d++)
q=J.d(a.a,a.d++)
p=J.d(a.a,a.d++)
o.ch.bj(t,q,r,s,p)}},
lB(a,b){var t,s,r,q,p,o,n,m,l,k=this
u.jO.a(b)
if(k.ch!=null){t=k.f
if(t===1){s=a.F()
for(r=7;r>=0;--r)b.$4(B.a.aC(s,r)&1,0,0,0)
return}else if(t===2){s=a.F()
for(r=6;r>=0;r-=2)b.$4(B.a.aC(s,r)&2,0,0,0)}else if(t===4){s=a.F()
b.$4(B.a.k(s,4)&15,0,0,0)
b.$4(s&15,0,0,0)
return}else if(t===8){b.$4(a.F(),0,0,0)
return}}t=k.r
if(t===B.at&&k.f===32){q=a.l()
t=k.as
t===$&&A.c()
p=k.CW
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.cx
t===$&&A.c()
o=B.b.j(p*t)
t=k.at
t===$&&A.c()
p=k.cy
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.db
t===$&&A.c()
n=B.b.j(p*t)
t=k.ax
t===$&&A.c()
p=k.dx
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.dy
t===$&&A.c()
m=B.b.j(p*t)
if(k.gcW())l=255
else{t=k.ay
t===$&&A.c()
p=k.fr
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.fx
t===$&&A.c()
l=B.b.j(p*t)}return b.$4(o,n,m,l)}else{p=k.f
if(p===32&&t===B.aU){m=a.F()
n=a.F()
o=a.F()
l=a.F()
return b.$4(o,n,m,k.gcW()?255:l)}else if(p===24){m=a.F()
n=a.F()
return b.$4(a.F(),n,m,255)}else if(p===16){q=a.n()
t=k.as
t===$&&A.c()
p=k.CW
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.cx
t===$&&A.c()
o=B.b.j(p*t)
t=k.at
t===$&&A.c()
p=k.cy
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.db
t===$&&A.c()
n=B.b.j(p*t)
t=k.ax
t===$&&A.c()
p=k.dx
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.dy
t===$&&A.c()
m=B.b.j(p*t)
if(k.gcW())l=255
else{t=k.ay
t===$&&A.c()
p=k.fr
p===$&&A.c()
p=B.a.a2((q&t)>>>0,p)
t=k.fx
t===$&&A.c()
l=B.b.j(p*t)}return b.$4(o,n,m,l)}else throw A.f(A.m("Unsupported bitsPerPixel ("+p+") or compression ("+t.H(0)+")."))}},
$iM:1}
A.fM.prototype={
aN(a){var t,s
if(!A.nl(A.x(a,!1,null,0))||a.length<18)return!1
t=A.x(a,!1,null,0)
t.d+=14
s=t.l()
return s>=12&&s<=124},
aD(a){return A.P(new A.iN(this,a),u.bL)},
iq(a){var t
if(!this.aN(a))return null
t=A.x(a,!1,null,0)
this.a=t
return this.b=A.qe(t,null)},
av(a){return A.P(new A.iL(this,a),u.w)},
ip(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=null,a=c.b
if(a==null)return new A.an(b,b,b,b,0,B.j,0,0)
t=c.a
t===$&&A.c()
s=a.a.b
s===$&&A.c()
t.d=s
s=a.b
A.as(s,a.gN(),c.d,!1)
r=a.f
q=B.a.S(s*r+31,32)*4
t=a.gN()
p=c.a
if(q*t>p.c-p.d)throw A.f(A.m("Truncated BMP data"))
t=c.c
if(t)o=4
else if(r===1||r===4||r===8)o=1
else{p=r===32?4:3
o=p}if(t)n=B.f
else if(r===1)n=B.y
else{if(r===2)p=B.B
else if(r===4)p=B.C
else p=B.f
n=p}m=t?b:a.ch
l=A.a_(b,b,n,0,B.j,a.gN(),b,0,o,m,B.f,s,!1)
for(k=l.gN()-1,t=a.c,s=1/t<0,p=t<0,t=t===0;k>=0;--k){j={}
if(!(t?s:p))i=k
else{h=l.a
h=h==null?b:h.b
i=(h==null?0:h)-1-k}h=c.a
g=h.au(q)
h.d=h.d+(g.c-g.d)
h=l.a
f=h==null
e=f?b:h.a
if(e==null)e=0
j.a=0
d=f?b:h.R(0,i,b)
if(d==null)d=new A.L()
while(j.a<e)a.lB(g,new A.iK(j,c,e,a,d))}return l},
b2(a,b){return A.P(new A.iM(this,a,b),u.H)},
io(a,b){var t=this.aD(a)
if(t==null||t.b<1||t.gN()<1)return null
return this.av(b)}}
A.iN.prototype={
$0(){return this.a.iq(this.b)},
$S:23}
A.iL.prototype={
$0(){return this.a.ip(this.b)},
$S:24}
A.iK.prototype={
$4(a,b,c,d){var t,s,r=this,q=r.a
if(q.a<r.c){t=r.b.c&&r.d.ch!=null
s=r.e
if(t){t=r.d
s.aj(t.ch.bh(a),t.ch.bg(a),t.ch.bf(a),t.ch.bo(a))}else s.aj(a,b,c,d)
s.E();++q.a}},
$S:25}
A.iM.prototype={
$0(){return this.a.io(this.b,this.c)},
$S:1}
A.iZ.prototype={}
A.M.prototype={}
A.iX.prototype={}
A.j_.prototype={}
A.fY.prototype={}
A.ev.prototype={
d_(){return this.w},
bw(a,b,c,d,e){throw A.f(A.m("B44 compression not yet supported."))},
cC(a,b,c){return this.bw(a,b,c,null,null)},
H(a){return A.C(this.r)+" "+this.x}}
A.co.prototype={
ab(){return"ExrChannelType."+this.b}}
A.cn.prototype={
ab(){return"ExrChannelName."+this.b}}
A.fZ.prototype={
hR(a){var t=this,s=a.d1()
t.a=s
if(s.length===0)return
s=a.l()
if(!(s<3))return A.a(B.bE,s)
t.c=B.bE[s]
a.F()
a.d+=3
t.f=a.l()
t.r=a.l()
s=t.a
if(s==="R"){t.w=!0
t.b=B.cT}else if(s==="G"){t.w=!0
t.b=B.cU}else if(s==="B"){t.w=!0
t.b=B.cV}else if(s==="A"){t.w=!0
t.b=B.cW}else{t.w=!1
t.b=B.cX}switch(t.c.a){case 0:t.d=4
break
case 1:t.d=2
break
case 2:t.d=4
break}}}
A.bf.prototype={
ab(){return"ExrCompressorType."+this.b}}
A.bA.prototype={
bw(a,b,c,d,e){throw A.f(A.m("Unsupported compression type"))},
cC(a,b,c){return this.bw(a,b,c,null,null)}}
A.hd.prototype={}
A.h_.prototype={
slZ(a){this.c=u.T.a(a)}}
A.h0.prototype={
hS(a,b){var t,s,r,q,p,o=this,n=A.x(a,!1,null,0)
if(n.l()!==20000630)throw A.f(A.m("File is not an OpenEXR image file."))
t=o.d=n.F()
if(t!==2)throw A.f(A.m("Cannot read version "+t+" image files."))
t=o.e=n.bu()
if((t&4294967289)>>>0!==0)throw A.f(A.m("The file format version number's flag field contains unrecognized flags."))
s=new A.hC(b,"Animation frames")
if((t&16)===0){r=o.c
q=A.nO(r.length,(t&2)!==0,n,b)
if(q.w>0)B.c.D(r,q)}else for(t=o.c;;){q=A.nO(t.length,(o.e&2)!==0,n,b)
r=q.w
if(r<=0)break
s.fM(0,r,q.x)
B.c.D(t,q)}t=o.c
r=t.length
if(r===0)throw A.f(A.m("Error reading image header"))
for(p=0;p<t.length;t.length===r||(0,A.J)(t),++p)t[p].m3(n)
o.kC(n)},
kC(a){var t,s,r,q,p=this
for(t=p.c,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
p.a=Math.max(p.a,q.w)
p.b=Math.max(p.b,q.x)
if(q.db)p.kL(q,a)
else p.kK(q,a)}},
kL(b5,b6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=this.e
b4===$&&A.c()
t=(b4&16)!==0
b4=b5.b
b4.toString
s=b5.CW
r=b5.ay
q=A.w(b6,b3,0)
p=b5.c
o=b5.a
n=0
m=0
for(;;){l=b5.k1
l.toString
if(!(n<l))break
k=0
for(;;){l=b5.id
l.toString
if(!(k<l))break
l=m!==0
j=0
i=0
for(;;){h=b5.go
if(!(n<h.length))return A.a(h,n)
if(!(j<h[n]))break
g=0
for(;;){h=b5.fy
if(!(k<h.length))return A.a(h,k)
if(!(g<h[k]))break
if(l)break
if(!(m>=0&&m<r.length))return A.a(r,m)
h=r[m]
if(!(i>=0&&i<h.length))return A.a(h,i)
q.d=h[i]
if(t)if(q.l()!==o)throw A.f(A.m("Invalid Image Data"))
f=q.l()
e=q.l()
q.l()
q.l()
d=q.au(q.l())
q.d=q.d+(d.c-d.d)
h=b5.dy
h.toString
c=e*h
b=b5.dx
b.toString
h=s.bw(d,f*b,c,b,h)
b=h.length
b=Math.min(b,b)
a=new A.ah(h,0,b,0,!1)
a0=s.a
a1=s.b
a2=p.length
a3=0
a4=0
for(;;){if(!(a4<a1&&c<this.b))break
for(a5=0;a5<a2;++a5){if(a3>=b)break
if(!(a5<p.length))return A.a(p,a5)
a6=p[a5]
h=b5.dx
h.toString
a7=f*h
for(a8=0;a8<a0;++a8,++a7){h=a6.c
h===$&&A.c()
switch(h.a){case 1:h=a.n()
a9=$.N
a9=a9!=null?a9:A.Q()
if(!(h<a9.length))return A.a(a9,h)
b0=a9[h]
break
case 2:b0=a.n()
break
case 0:b0=a.l()
break
default:b0=b3}h=a6.d
h===$&&A.c()
a3+=h
h=a6.w
h===$&&A.c()
if(h){h=b4.a
b1=h==null?b3:h.R(a7,c,b3)
if(b1==null)b1=new A.L()
h=a6.b
h===$&&A.c()
b1.i(0,h.a,b0)}else{h=a6.a
h===$&&A.c()
a9=b4.b
b2=a9!=null?a9.h(0,h):b3
if(b2!=null)b2.aG(a7,c,b0,0,0)}}}++a4;++c}++g;++i}++j}++k;++m}++n}},
kK(a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.e
a6===$&&A.c()
t=(a6&16)!==0
a6=a7.b
a6.toString
s=a7.CW
r=a7.ay
if(0>=r.length)return A.a(r,0)
q=r[0]
p=a7.cx
o=A.w(a8,a5,0)
for(r=q.length,n=a7.c,m=s!=null,l=0,k=0;k<r;++k){o.d=q[k]
if(t)if(o.l()!==3.141592653589793)throw A.f(A.m("Invalid Image Data"))
j=o.l()
i=$.T()
i.$flags&2&&A.b(i)
i[0]=j
j=$.aa()
if(0>=j.length)return A.a(j,0)
i[0]=o.l()
h=o.au(j[0])
o.d=o.d+(h.c-h.d)
if(m){j=s.cC(h,0,l)
i=j.length
g=new A.ah(j,0,Math.min(i,i),0,!1)}else g=h
f=g.c-g.d
e=n.length
d=0
for(;;){if(!(d<p&&l<this.b))break
j=a7.cy
if(!(l>=0&&l<j.length))return A.a(j,l)
c=j[l]
if(c>=f)break
for(b=0;b<e;++b){if(c>=f)break
if(!(b<n.length))return A.a(n,b)
a=n[b]
a0=a7.w
for(a1=0;a1<a0;++a1){j=a.c
j===$&&A.c()
switch(j.a){case 1:j=g.n()
i=$.N
i=i!=null?i:A.Q()
if(!(j<i.length))return A.a(i,j)
a2=i[j]
break
case 2:a2=g.n()
break
case 0:a2=g.l()
break
default:a2=a5}j=a.d
j===$&&A.c()
c+=j
j=a.w
j===$&&A.c()
if(j){j=a6.a
a3=j==null?a5:j.R(a1,l,a5)
if(a3==null)a3=new A.L()
j=a.b
j===$&&A.c()
a3.i(0,j.a,a2)}else{j=a.a
j===$&&A.c()
i=a6.b
a4=i!=null?i.h(0,j):a5
if(a4!=null)a4.aG(a1,l,a2,0,0)}}}++d;++l}}},
$iM:1}
A.ee.prototype={
hT(b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.E(u.N,u.oD)
for(t=b1.e,s=u.t,r=u.L,q=b1.c,p=B.E;;){o=b6.d1()
if(o.length===0)break
b6.d1()
n=b6.au(b6.l())
b6.d=b6.d+(n.c-n.d)
t.i(0,o,new A.fY())
switch(o){case"channels":for(;;){m=new A.fZ()
m.hR(n)
l=m.a
l===$&&A.c()
if(l.length===0)break
k=m.w
k===$&&A.c()
if(k){++b1.d
l=m.c
l===$&&A.c()
if(l===B.b5)p=B.E
else p=l===B.b6?B.D:B.J}else{k=m.c
k===$&&A.c()
b3.i(0,l,k)}B.c.D(q,m)}break
case"chromaticities":l=new Float32Array(8)
b1.at=l
k=n.l()
j=$.T()
j.$flags&2&&A.b(j)
j[0]=k
k=$.cj()
if(0>=k.length)return A.a(k,0)
l[0]=k[0]
l=b1.at
j[0]=n.l()
i=k[0]
l.$flags&2&&A.b(l)
l[1]=i
i=b1.at
j[0]=n.l()
l=k[0]
i.$flags&2&&A.b(i)
i[2]=l
l=b1.at
j[0]=n.l()
i=k[0]
l.$flags&2&&A.b(l)
l[3]=i
i=b1.at
j[0]=n.l()
l=k[0]
i.$flags&2&&A.b(i)
i[4]=l
l=b1.at
j[0]=n.l()
i=k[0]
l.$flags&2&&A.b(l)
l[5]=i
i=b1.at
j[0]=n.l()
l=k[0]
i.$flags&2&&A.b(i)
i[6]=l
l=b1.at
j[0]=n.l()
k=k[0]
l.$flags&2&&A.b(l)
l[7]=k
break
case"compression":l=J.d(n.a,n.d++)
if(!(l>=0&&l<8))return A.a(B.bO,l)
b1.ax=B.bO[l]
break
case"dataWindow":l=n.l()
k=$.T()
k.$flags&2&&A.b(k)
k[0]=l
l=$.aa()
if(0>=l.length)return A.a(l,0)
j=l[0]
k[0]=n.l()
i=l[0]
k[0]=n.l()
h=l[0]
k[0]=n.l()
l=r.a(A.j([j,i,h,l[0]],s))
b1.r=l
b1.w=l[2]-l[0]+1
b1.x=l[3]-l[1]+1
break
case"displayWindow":l=n.l()
k=$.T()
k.$flags&2&&A.b(k)
k[0]=l
l=$.aa()
if(0>=l.length)return A.a(l,0)
k[0]=n.l()
k[0]=n.l()
k[0]=n.l()
break
case"lineOrder":break
case"pixelAspectRatio":l=n.l()
k=$.T()
k.$flags&2&&A.b(k)
k[0]=l
l=$.cj()
if(0>=l.length)return A.a(l,0)
break
case"screenWindowCenter":l=n.l()
k=$.T()
k.$flags&2&&A.b(k)
k[0]=l
l=$.cj()
if(0>=l.length)return A.a(l,0)
k[0]=n.l()
break
case"screenWindowWidth":l=n.l()
k=$.T()
k.$flags&2&&A.b(k)
k[0]=l
l=$.cj()
if(0>=l.length)return A.a(l,0)
break
case"tiles":b1.dx=n.l()
b1.dy=n.l()
g=J.d(n.a,n.d++)
b1.fr=g&15
b1.fx=B.a.k(g,4)&15
break
case"type":f=n.d1()
if(f!=="deepscanline")if(f!=="deeptile")throw A.f(A.m("EXR Invalid type: "+f))
break
default:break}}t=b1.w
if(t===0&&b1.x===0)return
A.as(t,b1.x,b7,!1)
A.mT(b1.w,b1.x,q.length,b7)
t=b1.w
b1.b=A.a_(b2,b2,p,0,B.j,b1.x,b2,0,b1.d,b2,B.f,t,!1)
for(t=new A.bF(b3,b3.$ti.m("bF<1,2>")).gG(0);t.E();){e=t.d
switch(e.b.a){case 1:s=b1.w
r=b1.x
s=new A.dr(new Uint16Array(s*r),s,r,1)
break
case 2:s=b1.w
r=b1.x
s=new A.ct(new Float32Array(s*r),s,r,1)
break
case 0:s=b1.w
r=b1.x
s=new A.du(new Uint32Array(s*r),s,r,1)
break
default:s=b2}r=b1.b
r.toString
r.hF(e.a,s)}if(b1.db){d={}
c=b1.dx
if(c==null)c=0
b=b1.dy
if(b==null)b=0
if(c<1||b<1)throw A.f(A.m("Invalid EXR tile size"))
A.as(c,b,b7,!1)
t=b1.r
t===$&&A.c()
b1.id=b1.ix(t[0],t[2],t[1],t[3])
t=b1.r
b1.k1=b1.iy(t[0],t[2],t[1],t[3])
if(b1.fr!==2)b1.k1=1
t=b1.id
t.toString
s=b1.r
b1.fy=b1.eN(t,s[0],s[2],b1.dx,b1.fx)
s=b1.k1
s.toString
t=b1.r
b1.go=b1.eN(s,t[1],t[3],b1.dy,b1.fx)
t=b1.iw()
b1.k2=t
s=b1.dx
s.toString
s=t*s
b1.k3=s
b1.CW=A.nw(b1.ax,b1,s,b1.dy)
t=b1.k1
t.toString
s=b1.id
r=b1.fy
q=b1.go
a=0
a0=0
for(;a0<t;++a0){s.toString
a1=0
for(;a1<s;++a1){if(!(a1<r.length))return A.a(r,a1)
l=r[a1]
if(!(a0<q.length))return A.a(q,a0)
a+=l*q[a0]}}if(a*8>b6.c-b6.d)throw A.f(A.m("Truncated EXR data"))
d.a=d.b=0
t=b1.id
t.toString
s=b1.k1
s.toString
b1.ay=A.o0(t*s,new A.j5(d,b1),u.mC)}else{t=b1.x
b1.ch=new Uint32Array(t+1)
t=u.p
a2=A.E(t,t)
for(t=q.length,a3=0;a3<q.length;q.length===t||(0,A.J)(q),++a3){a4=q[a3]
s=a4.d
s===$&&A.c()
r=b1.w
l=a4.f
l===$&&A.c()
a5=B.a.a_(s*r,l)
l=a4.r
l===$&&A.c()
r=a2.h(0,l)
a2.i(0,l,(r==null?0:r)+a5)}for(t=new A.bF(a2,a2.$ti.m("bF<1,2>")).gG(0);t.E();){s=t.d
a6=s.a
a5=s.b
s=b1.r
s===$&&A.c()
a7=B.a.T(-s[1],a6)
s=b1.x
r=b1.ch
q=r.length
l=r.$flags|0
for(;a7<s;a7+=a6){if(!(a7>=0&&a7<q))return A.a(r,a7)
k=r[a7]
l&2&&A.b(r)
r[a7]=k+a5}}for(t=b1.x,s=b1.ch,r=s.length,a8=0,a7=0;a7<t;++a7){if(!(a7<r))return A.a(s,a7)
a8=Math.max(a8,s[a7])}t=A.nw(b1.ax,b1,a8,b2)
b1.CW=t
t=b1.cx=t.d_()
s=b1.ch
r=s.length
q=new Uint32Array(r)
b1.cy=q
for(--r,a9=0,b0=0;b0<=r;++b0){if(B.a.T(b0,t)===0)a9=0
q[b0]=a9
a9+=s[b0]}t=B.a.a_(b1.x+t,t)
b1.ay=A.j([new Uint32Array(t-1)],u.mD)}},
ix(a,b,c,d){var t,s,r,q,p=this
switch(p.fr){case 0:t=1
break
case 1:s=Math.max(b-a+1,d-c+1)
r=p.fx
A.l(s)
t=(r===0?p.dn(s):p.df(s))+1
break
case 2:q=b-a+1
t=(p.fx===0?p.dn(q):p.df(q))+1
break
default:throw A.f(A.m("Unknown LevelMode format."))}return t},
iy(a,b,c,d){var t,s,r,q,p=this
switch(p.fr){case 0:t=1
break
case 1:s=Math.max(b-a+1,d-c+1)
r=p.fx
A.l(s)
t=(r===0?p.dn(s):p.df(s))+1
break
case 2:q=d-c+1
t=(p.fx===0?p.dn(q):p.df(q))+1
break
default:throw A.f(A.m("Unknown LevelMode format."))}return t},
dn(a){var t
for(t=0;a>1;){++t
a=B.a.k(a,1)}return t},
df(a){var t,s
for(t=0,s=0;a>1;){if((a&1)!==0)s=1;++t
a=B.a.k(a,1)}return t+s},
iw(){var t,s,r,q,p
for(t=this.c,s=t.length,r=0,q=0;q<s;++q){p=t[q].d
p===$&&A.c()
r+=p}return r},
eN(a,b,c,d,e){var t,s,r,q,p,o,n=J.ap(a,u.p)
for(t=e===1,s=c-b+1,r=0;r<a;++r){q=B.a.O(1,r)
p=B.a.a_(s,q)
if(t&&p*q<s)++p
o=Math.max(p,1)
d.toString
n[r]=B.a.a_(o+d-1,d)}return n}}
A.j5.prototype={
$1(a){var t,s,r,q,p=this.b,o=p.fy,n=this.a,m=n.b
if(!(m<o.length))return A.a(o,m)
o=o[m]
t=p.go
s=n.a
if(!(s<t.length))return A.a(t,s)
t=t[s]
r=new Uint32Array(o*t)
q=m+1
n.b=q
if(q===p.id){n.b=0
n.a=s+1}return r},
$S:44}
A.he.prototype={
m3(a){var t,s,r,q,p,o=this
if(o.db)for(t=0;t<o.ay.length;++t){s=0
for(;;){r=o.ay
if(!(t<r.length))return A.a(r,t)
r=r[t]
if(!(s<r.length))break
q=a.eo()
r.$flags&2&&A.b(r)
r[s]=q;++s}}else{r=o.ay
if(0>=r.length)return A.a(r,0)
p=r[0].length
for(t=0;t<p;++t){r=o.ay
if(0>=r.length)return A.a(r,0)
r=r[0]
q=a.eo()
r.$flags&2&&A.b(r)
if(!(t<r.length))return A.a(r,t)
r[t]=q}}}}
A.hf.prototype={
i5(a,b,c){var t,s,r,q=this,p=a.c.length,o=J.ap(p,u.nA)
for(t=0;t<p;++t)o[t]=new A.fv()
q.y=u.a3.a(o)
s=q.w
s.toString
r=B.a.S(s*q.x,2)
q.z=new Uint16Array(r)},
d_(){return this.x},
bw(a5,a6,a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
if(a8==null)a8=a4.c.w
if(a9==null)a9=a4.c.cx
t=a6+a8-1
s=a7+a9-1
r=a4.c
q=r.w
if(t>q)t=q-1
q=r.x
if(s>q)s=q-1
a4.a=t-a6+1
a4.b=s-a7+1
p=r.c
o=p.length
for(n=0,m=0;m<o;++m){l=p[m]
r=a4.y
r===$&&A.c()
if(!(m<r.length))return A.a(r,m)
k=r[m]
k.b=k.a=n
r=l.f
r===$&&A.c()
j=B.a.a_(a6,r)
i=B.a.a_(t,r)
r=j*r<a6?0:1
r=i-j+r
k.c=r
q=l.r
q===$&&A.c()
j=B.a.a_(a7,q)
i=B.a.a_(s,q)
h=j*q<a7?0:1
h=i-j+h
k.d=h
k.e=q
q=l.d
q===$&&A.c()
q=q/2|0
k.f=q
n+=r*h*q}g=a5.n()
f=a5.n()
if(f>=8192)throw A.f(A.m("Error in header for PIZ-compressed data (invalid bitmap size)."))
e=new Uint8Array(8192)
if(g<=f){d=a5.a9(f-g+1)
c=d.c-d.d
for(b=g,m=0;m<c;++m,b=a){a=b+1
r=J.d(d.a,d.d+m)
if(!(b<8192))return A.a(e,b)
e[b]=r}}a0=new Uint16Array(65536)
a1=a4.kQ(e,a0)
A.qy(a5,a5.l(),a4.z,n)
for(m=0;m<o;++m){r=a4.y
r===$&&A.c()
if(!(m<r.length))return A.a(r,m)
k=r[m]
b=0
for(;;){r=k.f
r===$&&A.c()
if(!(b<r))break
q=a4.z
q.toString
h=k.a
h===$&&A.c()
a2=k.c
a2===$&&A.c()
a3=k.d
a3===$&&A.c()
A.qB(q,h+b,a2,r,a3,a2*r,a1);++b}}r=a4.z
r.toString
a4.ik(a0,r,n)
r=a4.r
if(r==null){r=a4.w
r.toString
r=a4.r=A.ad(!1,r*a4.x+73728)}r.a=0
for(;a7<=s;++a7)for(m=0;m<o;++m){r=a4.y
r===$&&A.c()
if(!(m<r.length))return A.a(r,m)
k=r[m]
r=k.e
r===$&&A.c()
if(B.a.T(a7,r)!==0)continue
r=k.c
r===$&&A.c()
q=k.f
q===$&&A.c()
a6=r*q
for(;a6>0;--a6){r=a4.r
r.toString
q=a4.z
q.toString
h=k.b
h===$&&A.c()
k.b=h+1
if(!(h>=0&&h<q.length))return A.a(q,h)
r.ar(q[h])}}r=a4.r
return J.H(B.d.gt(r.c),0,r.a)},
cC(a,b,c){return this.bw(a,b,c,null,null)},
ik(a,b,c){var t,s,r,q=u.L
q.a(a)
q.a(b)
for(q=b.length,t=b.$flags|0,s=0;s<c;++s){if(!(s<q))return A.a(b,s)
r=b[s]
if(!(r>=0&&r<65536))return A.a(a,r)
r=a[r]
t&2&&A.b(b)
b[s]=r}},
kQ(a,b){var t,s,r,q,p,o
for(t=b.$flags|0,s=0,r=0;r<65536;++r){if(r!==0){q=r>>>3
if(!(q<8192))return A.a(a,q)
q=(a[q]&1<<(r&7))>>>0!==0}else q=!0
if(q){p=s+1
t&2&&A.b(b)
if(!(s<65536))return A.a(b,s)
b[s]=r
s=p}}for(p=s;p<65536;p=o){o=p+1
t&2&&A.b(b)
if(!(p<65536))return A.a(b,p)
b[p]=0}return s-1}}
A.fv.prototype={}
A.hg.prototype={
d_(){return this.w},
bw(a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a3.Y(),a2=a0.r
a2.toString
a2=a0.w*a2
t=A.iw(a1,a2)
a1=a0.x;(a1==null?a0.x=A.ad(!1,a2):a1).a=0
s=A.j([0,0,0,0],u.t)
r=new Uint32Array(1)
q=J.H(B.m.gt(r),0,null)
if(a6==null)a6=a0.c.w
if(a7==null)a7=a0.c.cx
p=a4+a6-1
o=a5+a7-1
a1=a0.c
a2=a1.w
if(p>a2)p=a2-1
a2=a1.x
if(o>a2)o=a2-1
a0.a=p-a4+1
a0.b=o-a5+1
a1=a1.c
n=a1.length
for(a2=q.length,m=t.length,l=a5,k=0;l<=o;++l)for(j=0;j<n;++j){if(!(j<a1.length))return A.a(a1,j)
i=a1[j]
h=i.r
h===$&&A.c()
if(B.a.T(a5,h)!==0)continue
h=i.f
h===$&&A.c()
g=B.a.a_(a4,h)
f=B.a.a_(p,h)
h=g*h<a4?0:1
e=f-g+h
if(0>=1)return A.a(r,0)
r[0]=0
h=i.c
h===$&&A.c()
switch(h.a){case 0:B.c.i(s,0,k)
B.c.i(s,1,s[0]+e)
B.c.i(s,2,s[1]+e)
k=s[2]+e
for(d=0;d<e;++d){h=s[0]
B.c.i(s,0,h+1)
if(!(h>=0&&h<m))return A.a(t,h)
h=t[h]
c=s[1]
B.c.i(s,1,c+1)
if(!(c>=0&&c<m))return A.a(t,c)
c=t[c]
b=s[2]
B.c.i(s,2,b+1)
if(!(b>=0&&b<m))return A.a(t,b)
b=t[b]
r[0]=r[0]+((h<<24|c<<16|b<<8)>>>0)
for(a=0;a<4;++a){h=a0.x
h.toString
if(!(a<a2))return A.a(q,a)
h.C(q[a])}}break
case 1:B.c.i(s,0,k)
B.c.i(s,1,s[0]+e)
k=s[1]+e
for(d=0;d<e;++d){h=s[0]
B.c.i(s,0,h+1)
if(!(h>=0&&h<m))return A.a(t,h)
h=t[h]
c=s[1]
B.c.i(s,1,c+1)
if(!(c>=0&&c<m))return A.a(t,c)
c=t[c]
r[0]=r[0]+((h<<8|c)>>>0)
for(a=0;a<2;++a){h=a0.x
h.toString
if(!(a<a2))return A.a(q,a)
h.C(q[a])}}break
case 2:B.c.i(s,0,k)
B.c.i(s,1,s[0]+e)
B.c.i(s,2,s[1]+e)
k=s[2]+e
for(d=0;d<e;++d){h=s[0]
B.c.i(s,0,h+1)
if(!(h>=0&&h<m))return A.a(t,h)
h=t[h]
c=s[1]
B.c.i(s,1,c+1)
if(!(c>=0&&c<m))return A.a(t,c)
c=t[c]
b=s[2]
B.c.i(s,2,b+1)
if(!(b>=0&&b<m))return A.a(t,b)
b=t[b]
r[0]=r[0]+((h<<24|c<<16|b<<8)>>>0)
for(a=0;a<4;++a){h=a0.x
h.toString
if(!(a<a2))return A.a(q,a)
h.C(q[a])}}break}}a1=a0.x
return J.H(B.d.gt(a1.c),0,a1.a)},
cC(a,b,c){return this.bw(a,b,c,null,null)}}
A.hh.prototype={
d_(){return 1},
bw(a,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a.c,b=A.ad(!1,(c-a.d)*2)
if(a2==null)a2=d.c.w
if(a3==null)a3=d.c.cx
t=a0+a2-1
s=a1+a3-1
r=d.c
q=r.w
if(t>q)t=q-1
r=r.x
if(s>r)s=r-1
d.a=t-a0+1
d.b=s-a1+1
while(r=a.d,r<c){q=a.a
a.d=r+1
r=J.d(q,r)
q=$.au()
q.$flags&2&&A.b(q)
q[0]=r
r=$.aF()
if(0>=r.length)return A.a(r,0)
p=r[0]
if(p<0){o=-p
for(;n=o-1,o>0;o=n)b.C(J.d(a.a,a.d++))}else for(o=p;n=o-1,o>=0;o=n)b.C(J.d(a.a,a.d++))}m=J.H(B.d.gt(b.c),0,b.a)
l=m.length
for(c=m.$flags|0,k=1;k<l;++k){r=m[k-1]
q=m[k]
c&2&&A.b(m)
m[k]=r+q-128}c=d.r
if(c==null||c.length!==l)c=d.r=new Uint8Array(l)
r=B.a.S(l+1,2)
for(j=0,i=0;;r=e,j=g){if(i<l){h=i+1
g=j+1
if(!(j<l))return A.a(m,j)
q=m[j]
c.$flags&2&&A.b(c)
f=c.length
if(!(i<f))return A.a(c,i)
c[i]=q}else break
if(h<l){i=h+1
e=r+1
if(!(r<l))return A.a(m,r)
r=m[r]
if(!(h<f))return A.a(c,h)
c[h]=r}else break}return c},
cC(a,b,c){return this.bw(a,b,c,null,null)},
H(a){return A.C(this.w)}}
A.ew.prototype={
d_(){return this.x},
bw(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.Y(),f=h.w
if(f==null)f=0
t=A.iw(g,f*h.x)
if(d==null)d=h.c.w
if(e==null)e=h.c.cx
s=b+d-1
r=c+e-1
g=h.c
f=g.w
if(s>f)s=f-1
g=g.x
if(r>g)r=g-1
h.a=s-b+1
h.b=r-c+1
q=t.length
for(g=t.$flags|0,p=1;p<q;++p){f=t[p-1]
o=t[p]
g&2&&A.b(t)
t[p]=f+o-128}g=h.y
if(g==null||g.length!==q)g=h.y=new Uint8Array(q)
f=B.a.S(q+1,2)
for(n=0,m=0;;f=i,n=k){if(m<q){l=m+1
k=n+1
if(!(n<q))return A.a(t,n)
o=t[n]
g.$flags&2&&A.b(g)
j=g.length
if(!(m<j))return A.a(g,m)
g[m]=o}else break
if(l<q){m=l+1
i=f+1
if(!(f<q))return A.a(t,f)
f=t[f]
if(!(l<j))return A.a(g,l)
g[l]=f}else break}return g},
cC(a,b,c){return this.bw(a,b,c,null,null)},
H(a){return A.C(this.w)}}
A.j1.prototype={
aD(a){return A.P(new A.j4(this,a),u._)},
av(a){return A.P(new A.j2(this,a),u.H)},
jl(a){var t=this.a
if(t==null)return null
t=t.c
if(!(a<t.length))return A.a(t,a)
return t[a].b},
b2(a,b){return A.P(new A.j3(this,a,b),u.H)},
jk(a,b){if(this.aD(a)==null)return null
return this.av(b)}}
A.j4.prototype={
$0(){var t=this.a,s=new A.h0(A.j([],u.lv))
s.hS(this.b,t.b)
return t.a=s},
$S:4}
A.j2.prototype={
$0(){return this.a.jl(this.b)},
$S:1}
A.j3.prototype={
$0(){return this.a.jk(this.b,this.c)},
$S:1}
A.ej.prototype={
hy(){var t,s,r,q,p,o,n,m=this
if(m.c==null)return m.d
t=m.d
s=t.a
r=new A.b3(new Uint8Array(s*4),s,4)
for(q=0;q<s;++q){p=t.bh(q)
o=t.bg(q)
n=t.bf(q)
r.bj(q,p,o,n,q===m.c?0:255)}return r}}
A.ek.prototype={
hU(a){var t,s,r,q,p,o,n=this
n.a=a.n()
n.b=a.n()
n.c=a.n()
n.d=a.n()
t=a.F()
n.e=(t&64)!==0
if((t&128)!==0){n.f=A.nA(B.a.O(1,(t&7)+1))
for(s=0;r=n.f,s<r.b;++s){q=J.d(a.a,a.d++)
p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
r.d.bi(s,q,p,o)}}n.y=a.d-a.b}}
A.hi.prototype={}
A.c_.prototype={$iM:1}
A.j9.prototype={
aN(a){var t,s
this.r=A.x(a,!1,null,0)
this.a=new A.c_(A.j([],u.x))
try{t=this.fa()
return t}catch(s){return!1}},
aD(a){return A.P(new A.jc(this,a),u.ju)},
jD(a){var t,s,r,q,p,o,n,m,l,k,j=this
j.r=A.x(a,!1,null,0)
j.a=new A.c_(A.j([],u.x))
if(!j.fa())return null
q=j.a
A.as(q.a,q.b,j.b,!0)
try{while(q=j.r,p=q.d,p<q.c){o=q.a
q.d=p+1
t=J.d(o,p)
switch(t){case 44:s=j.fv()
if(s==null){q=j.a
return q}q=s
q.r=j.f
q.w=j.d
if(j.c!==0){if(s.f==null&&j.a.e!=null){q=j.a.e
p=q.a
o=q.b
n=q.c
q=q.d
s.f=new A.ej(p,o,n,new A.b3(new Uint8Array(A.p(q.c)),q.a,q.b))}if(s.f!=null)s.f.c=j.e}B.c.D(j.a.r,s)
break
case 33:q=j.r
r=J.d(q.a,q.d++)
if(J.aY(r,255)){q=j.r
if(q.am(J.d(q.a,q.d++))==="NETSCAPE2.0"){m=J.d(q.a,q.d++)
l=J.d(q.a,q.d++)
if(m===3&&l===1)j.w=q.n()}else j.dz()}else if(J.aY(r,249)){q=j.r
q.toString
j.kx(q)}else j.dz()
break
case 59:q=j.a
return q
default:break}}}catch(k){}return j.a},
kx(a){var t,s,r,q=this
a.F()
t=a.F()
q.f=a.n()
q.e=a.F()
a.F()
q.d=B.a.k(t,2)&7
q.c=t&1
s=a.dd(1,0)
if(J.d(s.a,s.d)===44){++a.d
r=q.fv()
if(r==null)return
r.r=q.f
r.w=q.d
if(q.c!==0){s=r.f
if(s==null&&q.a.e!=null){s=q.a.e
s.toString
s=r.f=A.qG(s)}if(s!=null)s.c=q.e}B.c.D(q.a.r,r)}},
av(a){return A.P(new A.ja(this,a),u.H)},
jC(a){var t,s,r,q=this,p=q.r
if(p==null||q.a==null)return null
t=q.a.r
s=t.length
if(a>=s)return null
r=t[a]
t=r.y
t===$&&A.c()
p.d=t
return q.iZ(r)},
b2(a,b){return A.P(new A.jb(this,a,b),u.H)},
jB(a,b){if(this.aD(a)==null)return null
this.a.toString
return this.av(b)},
fv(){var t,s=this.r
if(s.d>=s.c)return null
t=new A.hi()
t.hU(s);++this.r.d
this.dz()
return t},
iZ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.x==null){g.x=new Uint8Array(256)
g.y=new Uint8Array(4095)
g.z=new Uint8Array(4096)
g.Q=new Uint32Array(4096)}t=g.as=g.r.F()
s=B.a.U(1,t)
g.fr=s;++s
g.dy=s
g.dx=s+1;++t
g.db=t
g.cy=B.a.U(1,t)
g.ch=0
g.cx=4098
g.ax=g.ay=0
t=g.x
t.toString
t.$flags&2&&A.b(t)
t[0]=0
t=g.Q
t.toString
B.m.a7(t,0,4096,4098)
t=a.c
t===$&&A.c()
s=a.d
s===$&&A.c()
r=a.a
r===$&&A.c()
q=g.a
if(r+t<=q.a){r=a.b
r===$&&A.c()
r=r+s>q.b}else r=!0
if(r)return f
p=a.f
if(!(p!=null)){r=q.e
r.toString
p=r}g.at=t*s
o=A.a_(f,f,B.f,0,B.j,s,f,0,1,p.hy(),B.f,t,!1)
n=new Uint8Array(t)
r=a.e
r===$&&A.c()
if(r){r=a.b
r===$&&A.c()
for(s=r+s,m=0,l=0;m<4;++m)for(k=r+B.dh[m];k<s;k+=B.eE[m],++l){if(!g.f6(n))return o
q=o.a
j=q==null
i=j?f:q.a
h=k*(i==null?0:i)
q=j?f:J.G(q.gt(q))
if(q==null){q=o.a
q=q==null?f:q.gt(q)
if(q==null)q=B.d.gt(new Uint8Array(0))
q=J.G(q)}B.d.ai(q,h,h+t,n)}}else for(k=0;k<s;++k){if(!g.f6(n))return o
r=o.a
q=r==null
j=q?f:r.a
h=k*(j==null?0:j)
r=q?f:J.G(r.gt(r))
if(r==null){r=o.a
r=r==null?f:r.gt(r)
if(r==null)r=B.d.gt(new Uint8Array(0))
r=J.G(r)}B.d.ai(r,h,h+t,n)}return o},
fa(){var t,s,r,q,p,o=this,n=o.r.am(6)
if(n!=="GIF87a"&&n!=="GIF89a")return!1
t=o.a
t.toString
t.a=o.r.n()
t=o.a
t.toString
t.b=o.r.n()
s=o.r.F()
t=o.a
t.toString
t.c=new A.be(new Uint8Array(A.p(A.j([o.r.F()],u.t))));++o.r.d
if((s&128)!==0){t=o.a
t.toString
t.e=A.nA(B.a.O(1,(s&7)+1))
for(r=0;r<o.a.e.b;++r){t=o.r
q=J.d(t.a,t.d++)
t=o.r
p=J.d(t.a,t.d++)
t=o.r
s=J.d(t.a,t.d++)
o.a.e.d.bi(r,q,p,s)}}o.a.toString
return!0},
f6(a){var t=this,s=t.at
s.toString
t.at=s-a.length
if(!t.j9(a))return!1
if(t.at===0)t.dz()
return!0},
dz(){var t,s,r,q=this.r
if(q.d>=q.c)return!0
t=q.F()
for(;;){if(t!==0){q=this.r
q=q.d<q.c}else q=!1
if(!q)break
q=this.r
s=q.d+=t
if(s>=q.c)return!0
r=q.a
q.d=s+1
t=J.d(r,s)}return!0},
j9(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.ch
if(g>4095)return!1
t=a.length
s=0
if(g!==0){r=a.$flags|0
for(;;){if(!(g!==0&&s<t))break
q=s+1
p=h.y
p===$&&A.c()
g=h.ch=g-1
if(!(g>=0))return A.a(p,g)
p=p[g]
r&2&&A.b(a)
if(!(s<t))return A.a(a,s)
a[s]=p
s=q}}for(g=a.$flags|0;s<t;){o=h.CW=h.j8()
if(o==null)return!1
r=h.dy
if(o===r)return!1
p=h.fr
if(o===p){for(p=h.Q,n=0;n<=4095;++n){p.toString
p.$flags&2&&A.b(p)
p[n]=4098}h.dx=r+1
r=h.as+1
h.db=r
h.cy=B.a.U(1,r)
h.cx=4098}else{if(o<p){q=s+1
g&2&&A.b(a)
if(!(s>=0))return A.a(a,s)
a[s]=o
s=q}else{r=h.Q
r.toString
if(o>>>0!==o||o>=4096)return A.a(r,o)
if(r[o]===4098){m=h.dx-2
if(o===m){o=h.cx
l=h.z
l===$&&A.c()
k=h.y
k===$&&A.c()
j=h.ch++
p=h.e3(r,o,p)
k.$flags&2&&A.b(k)
if(!(j>=0&&j<4095))return A.a(k,j)
k[j]=p
l.$flags&2&&A.b(l)
if(!(m>=0&&m<4096))return A.a(l,m)
l[m]=p}else return!1}n=0
for(;;){i=n+1
if(!(n<=4095&&o>h.fr&&o<=4095))break
r=h.y
r===$&&A.c()
p=h.ch++
m=h.z
m===$&&A.c()
if(!(o>=0&&o<4096))return A.a(m,o)
m=m[o]
r.$flags&2&&A.b(r)
if(!(p>=0&&p<4095))return A.a(r,p)
r[p]=m
o=h.Q[o]
n=i}if(i>=4095||o>4095)return!1
r=h.y
r===$&&A.c()
p=h.ch
m=h.ch=p+1
r.$flags&2&&A.b(r)
if(!(p>=0&&p<4095))return A.a(r,p)
r[p]=o
p=m
for(;;){if(!(p!==0&&s<t))break
q=s+1
p=h.ch=p-1
if(!(p>=0&&p<4095))return A.a(r,p)
m=r[p]
g&2&&A.b(a)
if(!(s>=0&&s<t))return A.a(a,s)
a[s]=m
s=q}}r=h.cx
if(r!==4098){p=h.Q
p.toString
m=h.dx-2
if(!(m>=0&&m<4096))return A.a(p,m)
m=p[m]===4098
p=m}else p=!1
if(p){p=h.Q
p.toString
m=h.dx-2
p.$flags&2&&A.b(p)
if(!(m>=0&&m<4096))return A.a(p,m)
p[m]=r
l=h.CW
k=h.z
j=h.fr
if(l===m){k===$&&A.c()
r=h.e3(p,r,j)
k.$flags&2&&A.b(k)
k[m]=r}else{k===$&&A.c()
l.toString
r=h.e3(p,l,j)
k.$flags&2&&A.b(k)
k[m]=r}}r=h.CW
r.toString
h.cx=r}}return!0},
j8(){var t,s,r,q,p=this
if(p.db>12)return null
while(t=p.ay,s=p.db,t<s){t=p.ir()
t.toString
s=p.ax
r=p.ay
p.ax=(s|B.a.U(t,r))>>>0
p.ay=r+8}r=p.ax
if(!(s>=0&&s<13))return A.a(B.bx,s)
q=B.bx[s]
p.ax=B.a.a5(r,s)
p.ay=t-s
t=p.dx
if(t<4097){++t
p.dx=t
t=t>p.cy&&s<12}else t=!1
if(t){p.cy=p.cy<<1>>>0
p.db=s+1}return r&q},
e3(a,b,c){var t,s,r=0
for(;;){if(b>c){t=r+1
s=r<=4095
r=t}else s=!1
if(!s)break
if(b>4095)return 4098
a.toString
if(!(b>=0))return A.a(a,b)
b=a[b]}return b},
ir(){var t,s,r=this,q=r.x,p=q[0],o=q.$flags|0
if(p===0){p=r.r.F()
o&2&&A.b(q)
q[0]=p
q=r.x
p=q[0]
if(p===0)return null
B.d.ai(q,1,1+p,r.r.a9(p).Y())
q=r.x
t=q[1]
q.$flags&2&&A.b(q)
q[1]=2
q[0]=q[0]-1}else{s=q[1]
o&2&&A.b(q)
q[1]=s+1
if(!(s<256))return A.a(q,s)
t=q[s]
q[0]=p-1}return t}}
A.jc.prototype={
$0(){return this.a.jD(this.b)},
$S:26}
A.ja.prototype={
$0(){return this.a.jC(this.b)},
$S:1}
A.jb.prototype={
$0(){return this.a.jB(this.b,this.c)},
$S:1}
A.dq.prototype={
ab(){return"IcoType."+this.b}}
A.h7.prototype={$iM:1}
A.h8.prototype={}
A.h6.prototype={
gN(){return B.a.S(A.aZ.prototype.gN.call(this),2)},
gcW(){return!(this.d===40&&this.f===32)&&A.aZ.prototype.gcW.call(this)}}
A.je.prototype={
aN(a){var t,s=this,r=A.x(a,!1,null,0)
s.a=r
try{s.b=A.nB(r)}catch(t){s.b=null}return s.b!=null},
aD(a){return A.P(new A.jh(this,a),u._)},
b2(a,b){return A.P(new A.jg(this,a,b),u.H)},
jF(a,b){if(this.aD(a)==null)return null
this.b.toString
return this.av(b)},
av(a){return A.P(new A.jf(this,a),u.H)},
jG(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.a
if(b0!=null){t=a8.b
t=t==null||b1>=t.d}else t=!0
if(t)return a9
t=a8.b.e
if(!(b1<t.length))return A.a(t,b1)
s=t[b1]
t=b0.a
b0=b0.b+s.e
r=s.d
q=J.ma(t,b0,b0+r)
b0=a8.c
p=A.oe(b0)
u.D.a(q)
if(p.aN(q))return p.b2(q,0)
o=A.ad(!1,14)
o.ar(19778)
o.ad(r)
o.ad(0)
o.ad(0)
t=A.x(q,!1,a9,0)
r=A.nk(A.x(J.H(B.d.gt(o.c),0,o.a),!1,a9,0))
n=t.d
m=t.l()
l=t.l()
k=$.T()
k.$flags&2&&A.b(k)
k[0]=l
l=$.aa()
if(0>=l.length)return A.a(l,0)
j=l[0]
k[0]=t.l()
l=l[0]
i=t.n()
h=t.n()
g=t.l()
if(g>=14)A.a1(A.m("Unsupported BMP compression type: "+g))
if(!(g<14))return A.a(B.an,g)
g=B.an[g]
t.l()
k[0]=t.l()
k[0]=t.l()
k=t.l()
t.l()
f=new A.h6(r,j,l,m,i,h,g,k,n)
f.eA(t,r)
if(m!==40&&i!==1)return a9
e=k===0&&h<=8?40+4*B.a.O(1,h):40+4*k
r.b=e
o.a-=4
o.ad(e)
d=A.x(q,!1,a9,0)
c=new A.iZ(!0,b0)
c.a=d
c.b=f
b=c.av(0)
if(h>=32)return b
a=32-B.a.T(j,32)
a0=B.a.S(a===32?j:j+a,8)
for(b0=l<0,t=l===0,l=1/l<0,a1=0;a1<B.a.S(A.aZ.prototype.gN.call(f),2);++a1){if(!(t?l:b0))a2=a1
else{r=b.a
r=r==null?a9:r.b
a2=(r==null?0:r)-1-a1}a3=d.au(a0)
d.d=d.d+(a3.c-a3.d)
r=b.a
a4=r==null?a9:r.R(0,a2,a9)
if(a4==null)a4=new A.L()
for(a5=0;a5<j;){a6=J.d(a3.a,a3.d++)
a7=7
for(;;){if(!(a7>-1&&a5<j))break
if((a6&B.a.U(1,a7))>>>0!==0)a4.sv(0)
a4.E();++a5;--a7}}}return b}}
A.jh.prototype={
$0(){var t=this.a,s=A.x(this.b,!1,null,0)
t.a=s
return t.b=A.nB(s)},
$S:4}
A.jg.prototype={
$0(){return this.a.jF(this.b,this.c)},
$S:1}
A.jf.prototype={
$0(){return this.a.jG(this.b)},
$S:1}
A.fQ.prototype={}
A.c0.prototype={}
A.cq.prototype={}
A.dp.prototype={}
A.jx.prototype={
bR(a){var t,s,r,q,p
if(a.c-a.d<14)return
for(t=0;t<12;++t){s=B.c3[t]
if(J.d(a.a,a.d++)!==s)return}r=a.Y()
q=r.length
if(q>=4&&r[0]===0&&A.nq(r).getUint32(0,!1)===q)this.eD(1,1,r)
else{if(0>=q)return A.a(r,0)
p=r[0]
if(1>=q)return A.a(r,1)
this.eD(p,r[1],A.kw(r,2,null))}},
gm1(){var t,s,r,q,p=this
if(p.c){t=p.a.a
t=t===0||t!==p.b}else t=!0
if(t)return null
s=new A.l8(A.j([],u.a))
for(t=p.a,r=1;r<=p.b;++r){q=t.h(0,r)
q.toString
s.D(0,q)}return s.mb()},
eD(a,b,c){var t=this,s=t.b
if(s===0)s=t.b=b
if(a===0||a>b||b!==s||t.a.aa(a)){t.c=!1
return}t.a.i(0,a,c)}}
A.jy.prototype={
i6(a){var t,s,r,q,p,o,n,m=this,l=null,k="ifd0",j=m.a,i=j.y
if(i.h(0,k).a.aa(274)){t=i.h(0,k).gc0()
t.toString
s=t}else s=0
r=s>=5&&s<=8
q=r?m.c:m.b
t=A.a_(l,l,B.f,0,B.j,r?m.b:m.c,l,0,3,l,B.f,q,!1)
t.e=A.ed(i)
t.gb3().h(0,k).sc0(l)
t.c=j.x
m.d!==$&&A.B()
m.d=t
j=t.a
j=J.G(j.gt(j))
m.e!==$&&A.B()
m.e=j
p=t.a.gaq()
o=m.b-1
n=m.c-1
j=m.f
switch(s){case 2:j!==$&&A.B()
m.f=o*3
m.r!==$&&A.B()
m.r=-3
m.w!==$&&A.B()
m.w=p
break
case 3:j!==$&&A.B()
m.f=n*p+o*3
m.r!==$&&A.B()
m.r=-3
m.w!==$&&A.B()
m.w=-p
break
case 4:j!==$&&A.B()
m.f=n*p
m.r!==$&&A.B()
m.r=3
m.w!==$&&A.B()
m.w=-p
break
case 5:j!==$&&A.B()
m.f=0
m.r!==$&&A.B()
m.r=p
m.w!==$&&A.B()
m.w=3
break
case 6:j!==$&&A.B()
m.f=n*3
m.r!==$&&A.B()
m.r=p
m.w!==$&&A.B()
m.w=-3
break
case 7:j!==$&&A.B()
m.f=o*p+n*3
m.r!==$&&A.B()
m.r=-p
m.w!==$&&A.B()
m.w=-3
break
case 8:j!==$&&A.B()
m.f=o*p
m.r!==$&&A.B()
m.r=-p
m.w!==$&&A.B()
m.w=3
break
default:j!==$&&A.B()
m.f=0
m.r!==$&&A.B()
m.r=3
m.w!==$&&A.B()
m.w=p
break}},
ht(d2,d3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=this,c9=c8.a,d0=c9.ax,d1=d0.length
switch(d1){case 1:if(0>=d1)return A.a(d0,0)
t=d0[0]
s=t.f
r=t.r
c9=c8.f
c9===$&&A.c()
d1=c8.w
d1===$&&A.c()
q=c9+d2*d1
for(c9=c8.b,p=c8.r,o=c8.e,n=t.e,m=n.length,l=d2;l<d3;++l,q+=d1){k=B.a.k(l,r)
if(!(k<m))return A.a(n,k)
j=n[k]
k=j.length
i=q
h=0
while(h<c9){g=B.a.a5(h,s)
if(!(g<k))return A.a(j,g)
f=j[g]
o===$&&A.c()
o.$flags&2&&A.b(o)
g=o.length
if(!(i>=0&&i<g))return A.a(o,i)
o[i]=f
e=i+1
if(!(e<g))return A.a(o,e)
o[e]=f
e=i+2
if(!(e<g))return A.a(o,e)
o[e]=f;++h
p===$&&A.c()
i+=p}}break
case 3:c9=c9.e
d=c9==null||c9.d===1
if(0>=d1)return A.a(d0,0)
t=d0[0]
if(1>=d1)return A.a(d0,1)
c=d0[1]
if(2>=d1)return A.a(d0,2)
b=d0[2]
s=t.f
r=t.r
a=c.f
a0=c.r
a1=b.f
a2=b.r
a3=$.ne()
c9=c8.f
c9===$&&A.c()
d1=c8.w
d1===$&&A.c()
q=c9+d2*d1
for(c9=c8.b,p=c8.r,o=c8.e,n=t.e,m=n.length,k=c.e,g=k.length,e=b.e,a4=e.length,l=d2;l<d3;++l,q+=d1){a5=B.a.k(l,r)
if(!(a5<m))return A.a(n,a5)
a5=n[a5]
a5.toString
a6=B.a.k(l,a0)
if(!(a6<g))return A.a(k,a6)
a6=k[a6]
a6.toString
a7=B.a.k(l,a2)
if(!(a7<a4))return A.a(e,a7)
a7=e[a7]
a7.toString
if(d){a8=a5.length
a9=a6.length
b0=a7.length
i=q
h=0
while(h<c9){b1=B.a.a5(h,s)
if(!(b1<a8))return A.a(a5,b1)
f=(a5[b1]<<8>>>0)+65536
b1=B.a.a5(h,a)
if(!(b1<a9))return A.a(a6,b1)
b2=a6[b1]-128
b1=B.a.a5(h,a1)
if(!(b1<b0))return A.a(a7,b1)
b3=a7[b1]-128
o===$&&A.c()
b1=B.a.k(f+359*b3,8)
if(!(b1<768))return A.a(a3,b1)
b1=a3[b1]
o.$flags&2&&A.b(o)
b4=o.length
if(!(i>=0&&i<b4))return A.a(o,i)
o[i]=b1
b1=i+1
b5=B.a.k(f-88*b2-183*b3,8)
if(!(b5<768))return A.a(a3,b5)
b5=a3[b5]
if(!(b1<b4))return A.a(o,b1)
o[b1]=b5
b5=i+2
b1=B.a.k(f+454*b2,8)
if(!(b1<768))return A.a(a3,b1)
b1=a3[b1]
if(!(b5<b4))return A.a(o,b5)
o[b5]=b1;++h
p===$&&A.c()
i+=p}}else{a8=a5.length
a9=a6.length
b0=a7.length
i=q
h=0
while(h<c9){o===$&&A.c()
b1=B.a.a5(h,s)
if(!(b1<a8))return A.a(a5,b1)
b1=a5[b1]
o.$flags&2&&A.b(o)
b4=o.length
if(!(i>=0&&i<b4))return A.a(o,i)
o[i]=b1
b1=i+1
b5=B.a.a5(h,a)
if(!(b5<a9))return A.a(a6,b5)
b5=a6[b5]
if(!(b1<b4))return A.a(o,b1)
o[b1]=b5
b5=i+2
b1=B.a.a5(h,a1)
if(!(b1<b0))return A.a(a7,b1)
b1=a7[b1]
if(!(b5<b4))return A.a(o,b5)
o[b5]=b1;++h
p===$&&A.c()
i+=p}}}break
case 4:c9=c9.e
if(c9==null)throw A.f(A.m("Unsupported color mode (4 components)"))
c9=c9.d===0
if(0>=d1)return A.a(d0,0)
t=d0[0]
if(1>=d1)return A.a(d0,1)
c=d0[1]
if(2>=d1)return A.a(d0,2)
b=d0[2]
if(3>=d1)return A.a(d0,3)
b6=d0[3]
s=t.f
r=t.r
a=c.f
a0=c.r
a1=b.f
a2=b.r
b7=b6.f
b8=b6.r
a3=$.ne()
d1=c8.f
d1===$&&A.c()
p=c8.w
p===$&&A.c()
q=d1+d2*p
for(d1=c8.b,o=c8.r,n=c8.e,m=t.e,k=m.length,g=c.e,e=g.length,a4=b.e,a5=a4.length,a6=b6.e,a7=a6.length,l=d2;l<d3;++l,q+=p){a8=B.a.k(l,r)
if(!(a8<k))return A.a(m,a8)
a8=m[a8]
a8.toString
a9=B.a.k(l,a0)
if(!(a9<e))return A.a(g,a9)
a9=g[a9]
a9.toString
b0=B.a.k(l,a2)
if(!(b0<a5))return A.a(a4,b0)
b0=a4[b0]
b0.toString
b1=B.a.k(l,b8)
if(!(b1<a7))return A.a(a6,b1)
b9=a6[b1]
b1=a8.length
b4=a9.length
b5=b0.length
c0=b9.length
i=q
h=0
while(h<d1){c1=B.a.a5(h,b7)
if(!(c1<c0))return A.a(b9,c1)
c2=b9[c1]
if(c9){c1=B.a.a5(h,s)
if(!(c1<b1))return A.a(a8,c1)
c3=a8[c1]
c1=B.a.a5(h,a)
if(!(c1<b4))return A.a(a9,c1)
c4=a9[c1]
c1=B.a.a5(h,a1)
if(!(c1<b5))return A.a(b0,c1)
f=b0[c1]}else{c1=B.a.a5(h,s)
if(!(c1<b1))return A.a(a8,c1)
c5=(a8[c1]<<8>>>0)+65536
c1=B.a.a5(h,a)
if(!(c1<b4))return A.a(a9,c1)
b2=a9[c1]-128
c1=B.a.a5(h,a1)
if(!(c1<b5))return A.a(b0,c1)
b3=b0[c1]-128
c1=B.a.k(c5+359*b3,8)
if(!(c1<768))return A.a(a3,c1)
c3=255-a3[c1]
c1=B.a.k(c5-88*b2-183*b3,8)
if(!(c1<768))return A.a(a3,c1)
c4=255-a3[c1]
c1=B.a.k(c5+454*b2,8)
if(!(c1<768))return A.a(a3,c1)
f=255-a3[c1]}n===$&&A.c()
c1=B.a.k(c3*c2,8)
n.$flags&2&&A.b(n)
c6=n.length
if(!(i>=0&&i<c6))return A.a(n,i)
n[i]=c1
c1=i+1
c7=B.a.k(c4*c2,8)
if(!(c1<c6))return A.a(n,c1)
n[c1]=c7
c7=i+2
c1=B.a.k(f*c2,8)
if(!(c7<c6))return A.a(n,c7)
n[c7]=c1;++h
o===$&&A.c()
i+=o}}break
default:throw A.f(A.m("Unsupported color mode"))}}}
A.js.prototype={}
A.c5.prototype={}
A.hq.prototype={
mh(a){var t,s,r,q,p,o=this,n=A.x(u.L.a(a),!0,null,0)
o.c=n
t=n.dd(2,0)
if(J.d(t.a,t.d)!==255||J.d(t.a,t.d+1)!==216)return!1
if(o.cd()!==216)return!1
s=o.cd()
r=!1
q=!1
for(;;){if(s!==217){n=o.c
n=n.d<n.c}else n=!1
if(!n)break
p=o.c.n()
if(p<2)break
n=o.c
n.d=n.d+(p-2)
switch(s){case 192:case 193:case 194:r=!0
break
case 218:if(r)return!0
q=!0
break}s=o.cd()}return r&&q},
bR(a){var t,s,r,q,p,o,n=this
n.c=A.x(u.L.a(a),!0,null,0)
n.kp()
if(n.Q.length!==1)throw A.f(A.m("Only single frame JPEGs supported"))
t=n.f
t.toString
if(n.cy!=null)return
if(!n.ay){n.ay=!0
t.m0(n.b===8)}for(s=t.z,r=t.y,q=n.ax,p=0;p<s.length;++p){o=r.h(0,s[p])
B.c.D(q,A.ns(o.a,t.f,o.b,t.r,n.it(t,o)))}},
gdI(){var t,s=this.f.d
s.toString
t=this.b
return B.a.a_(s+t-1,t)},
kp(){var t,s,r,q,p,o,n=this
n.ch=0
if(n.cd()!==216)throw A.f(A.m("Start Of Image marker not found."))
t=n.cd()
for(;;){if(t!==217){s=n.c
s===$&&A.c()
s=s.d<s.c}else s=!1
if(!s)break
A:{if(t>=208&&t<=215||t===1){t=n.cd()
break A}s=n.c
s===$&&A.c()
r=s.n()
if(r<2)A.a1(A.m("Invalid Block"))
s=n.c
q=s.au(r-2)
s.d=s.d+(q.c-q.d)
switch(t){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:n.kq(t,q)
break
case 219:n.kt(q)
break
case 192:case 193:case 194:n.kv(t,q)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw A.f(A.m("Unhandled frame type "+B.a.dG(t,16)))
case 196:n.ks(q)
break
case 221:n.r=q.n()
break
case 218:n.kJ(q)
break
case 255:s=n.c
if(J.d(s.a,s.d)!==255)--n.c.d
break
default:s=n.c
p=!1
if(J.d(s.a,s.d+-3)===255){s=n.c
if(J.d(s.a,s.d+-2)>=192){s=n.c
s=J.d(s.a,s.d+-2)<=254}else s=p}else s=p
if(s){n.c.d-=3
break}if(t!==0)throw A.f(A.m("Unknown JPEG marker "+B.a.dG(t,16)))
break}t=n.cd()}}o=n.db.gm1()
if(o!=null)n.x=new A.c1("ICC_PROFILE",B.X,o)},
cd(){var t,s=this,r=s.c
r===$&&A.c()
if(r.d>=r.c)return 0
do{do{t=s.c.F()
if(t!==255){r=s.c
r=r.d<r.c}else r=!1}while(r)
r=s.c
if(r.d>=r.c)return t
do{t=s.c.F()
if(t===255){r=s.c
r=r.d<r.c}else r=!1}while(r)
if(t===0){r=s.c
r=r.d<r.c}else r=!1}while(r)
return t},
ku(a){if(a.l()!==1165519206)return
if(a.n()!==0)return
this.y.bR(a)},
kq(a,b){var t,s,r,q,p,o=this,n=b
if(o.cy!=null)t=a===225||a===238
else t=!1
if(t)o.cx=!0
if(a===224){t=n
s=!1
if(J.d(t.a,t.d)===74){t=n
if(J.d(t.a,t.d+1)===70){t=n
if(J.d(t.a,t.d+2)===73){t=n
if(J.d(t.a,t.d+3)===70){t=n
t=J.d(t.a,t.d+4)===0}else t=s}else t=s}else t=s}else t=s
if(t){t=new A.jz()
s=n
J.d(s.a,s.d+5)
s=n
J.d(s.a,s.d+6)
s=n
J.d(s.a,s.d+7)
s=n
J.d(s.a,s.d+8)
s=n
J.d(s.a,s.d+9)
s=n
J.d(s.a,s.d+10)
s=n
J.d(s.a,s.d+11)
s=n
s=J.d(s.a,s.d+12)
t.f=s
r=n
r=J.d(r.a,r.d+13)
t.r=r
o.d=t
n.dd(14+3*s*r,14)}}else if(a===225)o.ku(n)
else if(a===226)o.db.bR(n)
else if(a===238){t=n
s=!1
if(J.d(t.a,t.d)===65){t=n
if(J.d(t.a,t.d+1)===100){t=n
if(J.d(t.a,t.d+2)===111){t=n
if(J.d(t.a,t.d+3)===98){t=n
if(J.d(t.a,t.d+4)===101){t=n
t=J.d(t.a,t.d+5)===0}else t=s}else t=s}else t=s}else t=s}else t=s
if(t){q=new A.js()
t=n
J.d(t.a,t.d+6)
t=n
J.d(t.a,t.d+7)
t=n
J.d(t.a,t.d+8)
t=n
J.d(t.a,t.d+9)
t=n
J.d(t.a,t.d+10)
t=n
q.d=J.d(t.a,t.d+11)
o.e=q}}else if(a===254)try{n.m7()}catch(p){}},
kt(a){var t,s,r,q,p,o,n,m,l
for(t=a.c,s=this.z;r=a.d,q=r<t,q;){q=a.a
a.d=r+1
p=J.d(q,r)
o=B.a.k(p,4)
p&=15
if(p>=4)throw A.f(A.m("Invalid number of quantization tables"))
if(s[p]==null)B.c.i(s,p,new Int16Array(64))
n=s[p]
for(r=o!==0,m=0;m<64;++m){l=r?a.n():J.d(a.a,a.d++)
n.toString
q=$.iz()
if(!(m<q.length))return A.a(q,m)
q=q[m]
n.$flags&2&&A.b(n)
if(!(q<64))return A.a(n,q)
n[q]=l}}if(q)throw A.f(A.m("Bad length for DQT block"))},
kv(a,b){var t,s,r,q,p,o,n,m,l,k,j=this
if(j.f!=null)throw A.f(A.m("Duplicate JPG frame data found."))
t=A.E(u.p,u.e7)
s=A.j([],u.t)
r=new A.hr(t,s)
r.b=a===194
r.c=b.F()
r.d=b.n()
r.e=b.n()
q=b.F()
for(p=j.z,o=0;o<q;++o){n=J.d(b.a,b.d++)
m=J.d(b.a,b.d++)
l=B.a.k(m,4)
k=J.d(b.a,b.d++)
B.c.D(s,n)
t.i(0,n,new A.c5(l&15,m&15,p,k))}j.l4(r)
j.f=r
B.c.D(j.Q,r)},
l4(a){var t,s,r,q=a.e
q.toString
t=a.d
t.toString
if(q===0||t===0)throw A.f(A.m("Invalid JPEG dimensions "+q+"x"+t))
s=this.a
if(s>0&&q*t>s)throw A.f(A.m("JPEG dimensions "+q+"x"+t+" exceed the maximum of "+s+" pixels"))
q=a.y
t=q.a
if(t===0||t>4)throw A.f(A.m("Unsupported number of JPEG components: "+t))
for(q=new A.ab(q,q.r,q.e,A.k(q).m("ab<2>"));q.E();){t=q.d
s=t.a
r=!0
if(s>=1)if(s<=4){t=t.b
t=t<1||t>4}else t=r
else t=r
if(t)throw A.f(A.m("Invalid JPEG sampling factor"))}},
ks(a){var t,s,r,q,p,o,n,m,l,k,j,i
for(t=a.c,s=this.at,r=this.as;q=a.d,q<t;){p=a.a
a.d=q+1
o=J.d(p,q)
n=new Uint8Array(16)
for(m=0,l=0;l<16;++l){q=J.d(a.a,a.d++)
if(!(l<16))return A.a(n,l)
n[l]=q
m+=n[l]}k=a.au(m)
a.d=a.d+(k.c-k.d)
j=k.Y()
if((o&16)!==0){o-=16
i=r}else i=s
if(i.length<=o)B.c.sq(i,o+1)
B.c.i(i,o,this.jQ(n,j))}},
kJ(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
if(++a.ch>100)throw A.f(A.m("Too many JPEG scans"))
t=a0.F()
if(t<1||t>4)throw A.f(A.m("Invalid SOS block"))
s=a.f
r=s.y
if(r.a===4&&a.e==null)throw A.f(A.m("Unsupported color mode (4 components)"))
q=A.j([],u.ns)
for(p=a.as,o=a.at,n=u.hQ,m=0;m<t;++m){l=J.d(a0.a,a0.d++)
k=J.d(a0.a,a0.d++)
if(!r.aa(l))throw A.f(A.m("Invalid Component in SOS block"))
j=r.h(0,l)
j.toString
i=B.a.k(k,4)&15
h=k&15
g=o.length
if(i<g){if(!(i<g))return A.a(o,i)
g=o[i]
g.toString
j.Q=n.a(g)
j.at=A.pi(g)}g=p.length
if(h<g){if(!(h<g))return A.a(p,h)
g=p[h]
g.toString
j.as=n.a(g)
j.ax=A.pi(g)}B.c.D(q,j)}f=a0.F()
e=a0.F()
d=a0.F()
p=B.a.k(d,4)
o=s.b
o.toString
if(o&&a.b===8&&f>0)return
if(a.cy!=null)throw A.f(B.cQ)
c=!1
if(!a.ay){a.ay=!0
o=s.z
if(0>=o.length)return A.a(o,0)
o=r.h(0,o[0])
o.toString
if(a.CW){n=s.b
n.toString
if(!n){n=q.length
if(n===r.a)if(n<=1)r=o.a===1&&o.b===1
else r=!0
else r=c
c=r}}s.hh(c,a.b===8)
if(c)a.kW(s)}r=a.c
r===$&&A.c()
o=a.r
b=new A.hs(r,s,q,o,f,e,p&15,d&15,new Int16Array(64))
r=s.w
r===$&&A.c()
b.f=r
b.r=s.b
if(c)b.slY(a.giO())
b.bY()},
jQ(a,b){var t,s,r,q,p,o,n,m,l=A.j([],u.kv),k=16
for(;;){if(!(k>0&&a[k-1]===0))break;--k}t=u.er
B.c.D(l,new A.dQ(A.O(2,null,!1,t)))
if(0>=l.length)return A.a(l,0)
s=l[0]
for(r=b.length,q=0,p=0;p<k;){for(o=0;o<a[p];++o){if(0>=l.length)return A.a(l,-1)
s=l.pop()
n=s.b
if(!(q>=0&&q<r))return A.a(b,q)
B.c.i(s.a,n,new A.dp(b[q]))
while(n=s.b,n>0){if(0>=l.length)return A.a(l,-1)
s=l.pop()}s.b=n+1
B.c.D(l,s)
for(;l.length<=p;s=m){n=A.O(2,null,!1,t)
m=new A.dQ(n)
B.c.D(l,m)
B.c.i(s.a,s.b,new A.cq(n))}++q}++p
if(p<k){n=A.O(2,null,!1,t)
m=new A.dQ(n)
B.c.D(l,m)
B.c.i(s.a,s.b,new A.cq(n))
s=m}}if(0>=l.length)return A.a(l,0)
return l[0].a},
it(a,b){var t,s,r,q,p,o,n,m,l=b.e
l===$&&A.c()
t=b.f
t===$&&A.c()
s=B.a.a_(8,this.b)
r=l*s
q=new Int32Array(64)
p=new Uint8Array(64)
o=A.O(t*s,null,!1,u.nh)
for(n=0;n<t;++n){for(l=n*s,m=0;m<s;++m)B.c.i(o,l+m,new Uint8Array(r))
this.eL(b,n,o,l,p,q)}b.x=new Int16Array(0)
return o},
eL(a,b,c,a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
u.bi.a(c)
t=B.a.a_(8,this.b)
s=a.x
s===$&&A.c()
r=a.r
r===$&&A.c()
q=a.c
p=a.d
if(!(p>=0&&p<4))return A.a(q,p)
p=q[p]
p.toString
q=t===8
o=t===1
r=b*r
n=c.length
m=s.length
l=0
for(;;){k=a.e
k===$&&A.c()
if(!(l<k))break
A:{j=r+l
i=j<<6>>>0
if(o){k=a.y?j:i
if(!(k>=0&&k<m))return A.a(s,k)
h=s[k]
if(!(a0<n))return A.a(c,a0)
k=c[a0]
k.toString
g=128+B.b.aw((B.b.aw((5793*B.b.aw((5793*(h*p[0])+512)/1024)+8192)/16384)+8)/16)
if(g<0)f=0
else f=g>255?255:g
k.$flags&2&&A.b(k)
if(!(l<k.length))return A.a(k,l)
k[l]=f
break A}A.vr(p,s,i,a1,a2)
e=l*t
if(q)for(k=e+8,d=0;d<8;++d){f=a0+d
if(!(f<n))return A.a(c,f)
f=c[f]
if(f!=null)B.d.a4(f,e,k,a1,d<<3>>>0)}else A.qS(a1,t,c,a0,e)}++l}},
lA(a){var t,s,r,q=this
u.L.a(a)
q.CW=!0
try{q.bR(a)}catch(t){if(A.d7(t) instanceof A.il)return q.eU(a)
else throw t}s=q.cy
if(s==null)return A.pf(q)
if(q.cx)return q.eU(a)
r=s.d
r===$&&A.c()
r.c=q.x
return r},
eU(a){var t
u.L.a(a)
t=A.mn()
t.a=this.a
t.b=this.b
t.bR(a)
return A.pf(t)},
kW(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.a.a_(8,d.b),b=d.dx
B.c.bK(b)
for(t=a.z,s=t.length,r=u.a,q=a.y,p=d.ax,o=u.nh,n=0;n<t.length;t.length===s||(0,A.J)(t),++n){m=q.h(0,t[n])
l=m.a
k=a.f
j=m.b
i=a.r
h=m.f
h===$&&A.c()
B.c.D(p,A.ns(l,k,j,i,A.O(h*c,null,!1,o)))
g=j*c
f=A.j(new Array(g),r)
for(l=m.e,e=0;e<g;++e){l===$&&A.c()
f[e]=new Uint8Array(l*c)}B.c.D(b,f)}d.cy=A.nT(d)},
iP(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.f
a5.toString
t=B.a.a_(8,a4.b)
for(s=a5.z,r=a4.dy,q=a4.fr,p=a5.y,o=a4.ax,n=a4.dx,m=0;m<s.length;++m){l=p.h(0,s[m])
l.toString
if(!(m<o.length))return A.a(o,m)
k=o[m].e
if(!(m<n.length))return A.a(n,m)
j=n[m]
for(i=l.b,h=a6*i,g=0;g<i;++g){f=h+g
e=l.f
e===$&&A.c()
if(f>=e)break
for(e=f*t,d=g*t,c=0;c<t;++c){b=d+c
if(!(b<j.length))return A.a(j,b)
B.c.i(k,e+c,j[b])}a4.eL(l,g,k,e,r,q)}l=l.x
l===$&&A.c()
i=a4.fx
h=l.length
if(i.length<h)i=a4.fx=new Int16Array(h)
B.M.ai(l,0,h,i)}a=a5.r*t
a0=a6*a
a1=Math.min(a0+a,a4.gdI())
if(a0<a1)a4.cy.ht(a0,a1)
for(m=0;m<s.length;++m){a5=p.h(0,s[m])
a5.toString
if(!(m<o.length))return A.a(o,m)
k=o[m].e
a5=a5.b
a2=a6*a5*t
a5=a2+a5*t
r=k.length
a3=a2
for(;;){if(!(a3<a5&&a3<r))break
B.c.i(k,a3,null);++a3}}}}
A.dQ.prototype={}
A.il.prototype={}
A.hr.prototype={
hh(a,b){var t,s,r,q,p,o,n,m,l,k,j=this
for(t=j.y,s=A.k(t).m("X<1>"),r=new A.X(t,t.r,t.e,s);r.E();){q=t.h(0,r.d)
j.f=Math.max(j.f,q.a)
j.r=Math.max(j.r,q.b)}r=j.e
r.toString
j.w=B.b.aX(r/8/j.f)
r=j.d
r.toString
j.x=B.b.aX(r/8/j.r)
for(s=new A.X(t,t.r,t.e,s);s.E();){r=t.h(0,s.d)
r.toString
p=j.e
p.toString
o=r.a
n=B.b.aX(B.b.aX(p/8)*o/j.f)
p=j.d
p.toString
m=r.b
l=B.b.aX(B.b.aX(p/8)*m/j.r)
k=j.w*o
o=j.x
r.e=n
r.f=l
r.r=k
o=r.w=o*m
r.y=b
r.z=a?m:0
p=a?m:o
o=b?1:64
r.x=new Int16Array(k*p*o)}},
m0(a){return this.hh(!1,a)}}
A.jz.prototype={}
A.hs.prototype={
bY(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.y,a0=a.length,a1=b.r
a1.toString
if(a1)if(b.Q===0)t=b.at===0?b.giT():b.giV()
else t=b.at===0?b.giI():b.giK()
else t=b.giQ()
a1=a0===1
if(a1){if(0>=a0)return A.a(a,0)
s=a[0]
r=s.e
r===$&&A.c()
s=s.f
s===$&&A.c()
q=r*s}else{s=b.f
s===$&&A.c()
r=b.b.x
r===$&&A.c()
q=s*r}s=b.z
if(s==null||s===0)b.z=q
for(s=b.a,r=u.E,p=0;p<q;){for(o=0;o<a0;++o){if(!(o<a.length))return A.a(a,o)
a[o].ay=0}b.db=0
if(a1){if(0>=a.length)return A.a(a,0)
n=a[0]
m=0
for(;;){l=b.z
l.toString
if(!(m<l))break
r.a(t)
l=n.e
l===$&&A.c()
k=B.a.a_(p,l)
j=B.a.T(p,l)
l=n.z
l=l>0?B.a.T(k,l):k
i=n.r
i===$&&A.c()
b.eW(n,t,l*i+j);++p
if(b.ay!=null&&B.a.T(p,n.e)===0)b.ef(B.a.a_(p,n.e));++m}}else{m=0
for(;;){l=b.z
l.toString
if(!(m<l))break
for(o=0;o<a0;++o){if(!(o<a.length))return A.a(a,o)
n=a[o]
h=n.a
g=n.b
for(f=0;f<g;++f)for(e=0;e<h;++e)b.j_(n,t,p,f,e)}++p
if(b.ay!=null){l=b.f
l===$&&A.c()
l=B.a.T(p,l)===0}else l=!1
if(l){l=b.f
l===$&&A.c()
b.ef(B.a.a_(p,l))}++m}}b.cx=b.CW=0
l=b.cy=!1
if(p>=q)break
d=J.d(s.a,s.d)
c=J.d(s.a,s.d+1)
if(d===255)if(c>=208?c<=215:l)s.d+=2
else break}if(b.ay!=null){if(a1){if(0>=a.length)return A.a(a,0)
a=a[0].f
a===$&&A.c()}else{a=b.b.x
a===$&&A.c()}b.ef(a)}},
ef(a){var t,s
while(t=this.ch,t<a){s=this.ay
s.toString
this.ch=t+1
s.$1(t)}},
dY(){var t,s,r=this,q=r.a,p=q.c
for(;;){if(!(r.cx<=24&&!r.cy))break
t=q.d
if(t>=p){r.cy=!0
break}s=J.d(q.a,t)
if(s===255){t=q.d
if(p-t<2||J.d(q.a,t+1)!==0){r.cy=!0
break}q.d+=2}else ++q.d
r.CW=(r.CW<<8|s)>>>0
r.cx+=8}},
ct(){var t=this,s=t.cx
if(s===0){t.dY()
s=t.cx
if(s===0)return null}--s
t.cx=s
return B.a.a2(t.CW,s)&1},
cJ(a,b){var t,s,r,q,p,o,n=this
u.hQ.a(a)
if(n.cx<9)n.dY()
t=n.cx
if(t>=9){s=B.a.a2(n.CW,t-9)&511
if(!(s<b.length))return A.a(b,s)
r=b[s]
if(r!==0){n.cx=t-(r>>>8)
return r&255}}for(q=a;;){p=n.ct()
if(p==null)return null
if(p>>>0!==p||p>=2)return A.a(q,p)
o=q[p]
if(o instanceof A.dp)return o.a
if(!(o instanceof A.cq))return null
q=o.a}},
ec(a){var t=this,s=t.cx
if(s<a){t.dY()
s=t.cx
if(s<a){t.cx=0
return null}}s-=a
t.cx=s
return(B.a.a2(t.CW,s)&B.a.O(1,a)-1)>>>0},
cM(a){var t
if(a==null)return 0
if(a===1)return this.ct()===1?1:-1
t=this.ec(a)
if(t==null)return 0
if(t>=B.a.U(1,a-1))return t
return t+B.a.O(-1,a)+1},
iR(a,b,c){var t,s,r,q,p,o,n,m,l=this,k=a.Q
k===$&&A.c()
t=a.at
t===$&&A.c()
s=l.cJ(k,t)
r=s===0?0:l.cM(s)
k=a.ay
k===$&&A.c()
k+=r
a.ay=k
b.$flags&2&&A.b(b)
t=b.length
if(!(c<t))return A.a(b,c)
b[c]=k
for(q=1;q<64;){k=a.as
k===$&&A.c()
p=a.ax
p===$&&A.c()
o=l.cJ(k,p)
if(o==null)break
n=o&15
m=o>>>4
if(n===0){if(m<15)break
q+=16
continue}q+=m
n=l.cM(n)
k=$.iz()
if(!(q>=0&&q<k.length))return A.a(k,q)
k=c+k[q]
b.$flags&2&&A.b(b)
if(!(k<t))return A.a(b,k)
b[k]=n;++q}},
iU(a,b,c){var t,s,r,q=a.Q
q===$&&A.c()
t=a.at
t===$&&A.c()
s=this.cJ(q,t)
r=s===0?0:B.a.O(this.cM(s),this.ax)
q=a.ay
q===$&&A.c()
q+=r
a.ay=q
b.$flags&2&&A.b(b)
if(!(c<b.length))return A.a(b,c)
b[c]=q},
iW(a,b,c){var t,s
if(!(c<b.length))return A.a(b,c)
t=b[c]
s=this.ct()
s.toString
s=B.a.O(s,this.ax)
b.$flags&2&&A.b(b)
b[c]=(t|s)>>>0},
iJ(a,b,c){var t,s,r,q,p,o,n,m=this,l=m.db
if(l>0){m.db=l-1
return}t=m.Q
s=m.as
for(l=m.ax;t<=s;){r=a.as
r===$&&A.c()
q=a.ax
q===$&&A.c()
q=m.cJ(r,q)
q.toString
p=q&15
o=q>>>4
if(p===0){if(o<15){l=m.ec(o)
l.toString
m.db=l+B.a.O(1,o)-1
break}t+=16
continue}t+=o
r=$.iz()
if(!(t>=0&&t<r.length))return A.a(r,t)
r=c+r[t]
q=m.cM(p)
n=B.a.O(1,l)
b.$flags&2&&A.b(b)
if(!(r<b.length))return A.a(b,r)
b[r]=q*n;++t}},
iL(a,b,c){var t,s,r,q,p,o,n,m,l=this,k=l.Q,j=l.as
A:for(t=b.length,s=l.ax,r=0;k<=j;){q=$.iz()
if(!(k>=0&&k<q.length))return A.a(q,k)
p=c+q[k]
q=l.dx
switch(q){case 0:q=a.as
q===$&&A.c()
o=a.ax
o===$&&A.c()
n=l.cJ(q,o)
if(n==null)throw A.f(A.m("Invalid progressive encoding"))
m=n&15
r=n>>>4
if(m===0)if(r<15){q=l.ec(r)
q.toString
l.db=q+B.a.O(1,r)
l.dx=4}else{l.dx=1
r=16}else{if(m!==1)throw A.f(A.m("invalid ACn encoding"))
l.dy=l.cM(m)
l.dx=r!==0?2:3}continue A
case 1:case 2:if(!(p<t))return A.a(b,p)
o=b[p]
if(o!==0){q=l.ct()
q.toString
q=B.a.O(q,s)
b.$flags&2&&A.b(b)
b[p]=o+q}else{--r
if(r===0)l.dx=q===2?3:0}break
case 3:if(!(p<t))return A.a(b,p)
q=b[p]
if(q!==0){o=l.ct()
o.toString
o=B.a.O(o,s)
b.$flags&2&&A.b(b)
b[p]=q+o}else{q=l.dy
q===$&&A.c()
q=B.a.O(q,s)
b.$flags&2&&A.b(b)
b[p]=q
l.dx=0}break
case 4:if(!(p<t))return A.a(b,p)
q=b[p]
if(q!==0){o=l.ct()
o.toString
o=B.a.O(o,s)
b.$flags&2&&A.b(b)
b[p]=q+o}break}++k}if(l.dx===4)if(--l.db===0)l.dx=0},
j_(a,b,c,d,e){var t,s,r,q
u.E.a(b)
t=this.f
t===$&&A.c()
s=B.a.a_(c,t)*a.b+d
r=B.a.T(c,t)*a.a+e
t=a.w
t===$&&A.c()
if(s<t){t=a.r
t===$&&A.c()
t=r>=t}else t=!0
if(t)return
t=a.z
t=t>0?B.a.T(s,t):s
q=a.r
q===$&&A.c()
this.eW(a,b,t*q+r)},
eW(a,b,c){var t,s,r
u.E.a(b)
t=a.x
t===$&&A.c()
if(!a.y){b.$3(a,t,c<<6>>>0)
return}s=this.fr
if(!(c>=0&&c<t.length))return A.a(t,c)
r=t[c]
s.$flags&2&&A.b(s)
s[0]=r
b.$3(a,s,0)
r=s[0]
t.$flags&2&&A.b(t)
t[c]=r},
slY(a){this.ay=u.bZ.a(a)}}
A.ju.prototype={
aN(a){var t,s=a.length,r=!0
if(s>=2){if(0>=s)return A.a(a,0)
if(a[0]===255){if(1>=s)return A.a(a,1)
s=a[1]!==216}else s=r}else s=r
if(s)return!1
try{s=A.mn().mh(a)
return s}catch(t){return!1}},
b2(a,b){return A.P(new A.jv(this,a,b),u.H)},
cA(a){return this.b2(a,null)}}
A.jv.prototype={
$0(){var t=A.mn()
t.a=this.a.a
t.b=1
return t.lA(this.b)},
$S:1}
A.jt.prototype={
ab(){return"JpegChroma."+this.b}}
A.jw.prototype={
hG(a){a=B.a.j(B.a.p(a,1,100))
if(this.Q===a)return
this.jJ(a<50?B.b.aw(5000/a):B.a.aw(200-a*2))
this.Q=a},
lE(b3,b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
A.lH(b3)
t=A.ad(!0,8192)
b2.c9(t,216)
b2.c9(t,224)
t.ar(16)
t.C(74)
t.C(70)
t.C(73)
t.C(70)
t.C(0)
t.C(1)
t.C(1)
t.C(0)
t.ar(1)
t.ar(1)
t.C(0)
t.C(0)
b2.lc(t,b3.gb3())
s=b3.c
if(s!=null)A.wj(t,s.h7())
b2.la(t)
s=b3.gW()
r=b3.gN()
b2.c9(t,192)
t.ar(17)
t.C(8)
t.ar(r)
t.ar(s)
t.C(3)
t.C(1)
s=b4===B.bk
t.C(s?17:34)
t.C(0)
t.C(2)
t.C(17)
t.C(1)
t.C(3)
t.C(17)
t.C(1)
b2.l9(t)
b2.c9(t,218)
t.ar(12)
t.C(3)
t.C(1)
t.C(0)
t.C(2)
t.C(17)
t.C(3)
t.C(17)
t.C(0)
t.C(63)
t.C(0)
b2.at=b2.as=0
q=b3.gW()
p=b3.gN()
o=b3.f
if(o==null)o=B.cS
if(s){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(s=b2.c,r=b2.d,k=0,j=0,i=0,h=0;h<p;h+=8)for(g=0;g<q;g+=8){b2.cF(b3,g,h,q,p,n,m,l,o)
f=b2.e
f===$&&A.c()
e=b2.r
e===$&&A.c()
k=b2.bU(t,n,s,k,f,e)
e=b2.f
e===$&&A.c()
f=b2.w
f===$&&A.c()
j=b2.bU(t,m,r,j,e,f)
i=b2.bU(t,l,r,i,b2.f,b2.w)}}else{s=u.pk
n=J.aN(4,s)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.aN(4,s)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.aN(4,s)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(s=b2.c,r=b2.d,k=0,j=0,i=0,h=0;h<p;h+=16)for(f=h+8,g=0;g<q;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.cF(b3,g,h,q,p,e,a,a0,o)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.cF(b3,a1,h,q,p,a2,a3,a4,o)
a5=n[2]
a6=m[2]
a7=l[2]
b2.cF(b3,g,f,q,p,a5,a6,a7,o)
a8=n[3]
a9=m[3]
b0=l[3]
b2.cF(b3,a1,f,q,p,a8,a9,b0,o)
b2.f0(c,a,a3,a6,a9)
b2.f0(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.c()
a7=b2.r
a7===$&&A.c()
k=b2.bU(t,a8,s,b2.bU(t,a5,s,b2.bU(t,a2,s,b2.bU(t,e,s,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.c()
b0=b2.w
b0===$&&A.c()
j=b2.bU(t,c,r,j,a7,b0)
i=b2.bU(t,b,r,i,b2.f,b2.w)}}b1=8-b2.at
b2.bV(t,B.a.U(1,b1)-1,b1)
b2.c9(t,217)
return J.H(B.d.gt(t.c),0,t.a)},
cF(a,b,c,d,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(a.gM()===B.f&&!a.gaY()&&a.gaz()>=3){t=a.a
this.iz(J.G(t.gt(t)),a.a.gaq(),a.gaz(),b,c,d,a0,a1,a2,a3,a4)
return}for(t=this.z,s=c+1,r=null,q=0;q<64;++q){p=q>>>3
o=c+p
n=b+(q&7)
if(o>=a0)o-=s+p-a0
if(n>=d)n-=n-d+1
m=a.a
r=m==null?null:m.R(n,o,r)
if(r==null)r=new A.L()
l=r.gM()!==B.f?r.aL(B.f):r
k=B.b.j(l.gu())
j=B.b.j(l.gB())
i=B.b.j(l.gA())
if(l.gq(l)>3){h=l.gae()
g=1-h
k=B.a.p(B.b.K(k*h+a4.gu()*g),0,255)
j=B.a.p(B.b.K(j*h+a4.gB()*g),0,255)
i=B.a.p(B.b.K(i*h+a4.gA()*g),0,255)}if(!(k>=0&&k<2048))return A.a(t,k)
m=t[k]
f=j+256
if(!(f>=0&&f<2048))return A.a(t,f)
f=t[f]
e=i+512
if(!(e>=0&&e<2048))return A.a(t,e)
e=B.a.k(m+f+t[e],16)
a1.$flags&2&&A.b(a1)
if(!(q<64))return A.a(a1,q)
a1[q]=e-128
e=k+768
if(!(e<2048))return A.a(t,e)
e=t[e]
f=j+1024
if(!(f>=0&&f<2048))return A.a(t,f)
f=t[f]
m=i+1280
if(!(m>=0&&m<2048))return A.a(t,m)
m=B.a.k(e+f+t[m],16)
a2.$flags&2&&A.b(a2)
if(!(q<64))return A.a(a2,q)
a2[q]=m-128
m=k+1280
if(!(m<2048))return A.a(t,m)
m=t[m]
f=j+1536
if(!(f>=0&&f<2048))return A.a(t,f)
f=t[f]
e=i+1792
if(!(e>=0&&e<2048))return A.a(t,e)
e=B.a.k(m+f+t[e],16)
a3.$flags&2&&A.b(a3)
if(!(q<64))return A.a(a3,q)
a3[q]=e-128}},
iz(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this.z,a0=b3.gu(),a1=b3.gB(),a2=b3.gA()
for(t=a5>3,s=a3.length,r=a8-1,q=a9-1,p=0,o=0;p<8;++p){n=a7+p
m=(n<a9?n:q)*a4
for(l=0;l<8;++l,++o){k=a6+l
j=m+(k<a8?k:r)*a5
if(!(j>=0&&j<s))return A.a(a3,j)
i=a3[j]
h=j+1
if(!(h<s))return A.a(a3,h)
g=a3[h]
h=j+2
if(!(h<s))return A.a(a3,h)
f=a3[h]
if(t){h=j+3
if(!(h<s))return A.a(a3,h)
e=a3[h]/255
d=1-e
i=B.a.p(B.b.K(i*e+a0*d),0,255)
g=B.a.p(B.b.K(g*e+a1*d),0,255)
f=B.a.p(B.b.K(f*e+a2*d),0,255)}if(!(i>=0&&i<2048))return A.a(a,i)
h=a[i]
c=g+256
if(!(c>=0&&c<2048))return A.a(a,c)
c=a[c]
b=f+512
if(!(b>=0&&b<2048))return A.a(a,b)
b=B.a.k(h+c+a[b],16)
b0.$flags&2&&A.b(b0)
if(!(o>=0&&o<64))return A.a(b0,o)
b0[o]=b-128
b=i+768
if(!(b<2048))return A.a(a,b)
b=a[b]
c=g+1024
if(!(c>=0&&c<2048))return A.a(a,c)
c=a[c]
h=f+1280
if(!(h>=0&&h<2048))return A.a(a,h)
h=B.a.k(b+c+a[h],16)
b1.$flags&2&&A.b(b1)
if(!(o<64))return A.a(b1,o)
b1[o]=h-128
h=i+1280
if(!(h<2048))return A.a(a,h)
h=a[h]
c=g+1536
if(!(c>=0&&c<2048))return A.a(a,c)
c=a[c]
b=f+1792
if(!(b>=0&&b<2048))return A.a(a,b)
b=B.a.k(h+c+a[b],16)
b2.$flags&2&&A.b(b2)
if(!(o<64))return A.a(b2,o)
b2[o]=b-128}}},
f0(a,b,c,d,e){var t,s,r,q,p,o,n,m
for(t=a.$flags|0,s=0;s<64;++s){if(s<32)r=B.a.T(s,8)<4?b:c
else r=B.a.T(s,8)<4?d:e
q=(B.a.S(B.a.T(s,32),8)<<4>>>0)+(B.a.T(s,4)<<1>>>0)
if(!(q<64))return A.a(r,q)
p=r[q]
o=q+1
if(!(o<64))return A.a(r,o)
o=r[o]
n=q+8
if(!(n<64))return A.a(r,n)
n=r[n]
m=q+9
if(!(m<64))return A.a(r,m)
m=r[m]
t&2&&A.b(a)
if(!(s<64))return A.a(a,s)
a[s]=(p+o+n+m)/4}},
c9(a,b){a.C(255)
a.C(b&255)},
jJ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
for(t=c.a,s=t.$flags|0,r=0;r<64;++r){q=B.b.aw((B.i6[r]*a+50)/100)
if(q<1)q=1
else if(q>255)q=255
p=B.a4[r]
s&2&&A.b(t)
if(!(p<64))return A.a(t,p)
t[p]=q}for(s=c.b,p=s.$flags|0,o=0;o<64;++o){n=B.b.aw((B.eo[o]*a+50)/100)
if(n<1)n=1
else if(n>255)n=255
m=B.a4[o]
p&2&&A.b(s)
if(!(m<64))return A.a(s,m)
s[m]=n}for(p=c.c,m=p.$flags|0,l=c.d,k=l.$flags|0,j=0,i=0;i<8;++i)for(h=0;h<8;++h){if(!(j>=0&&j<64))return A.a(B.a4,j)
g=B.a4[j]
if(!(g<64))return A.a(t,g)
f=t[g]
e=B.bw[i]
d=B.bw[h]
m&2&&A.b(p)
p[j]=1/(f*e*d*8)
g=s[g]
k&2&&A.b(l)
l[j]=1/(g*e*d*8);++j}},
dg(a,b){var t,s,r,q,p,o,n,m=u.L
m.a(a)
m.a(b)
m=new Int32Array(256)
t=new Uint8Array(256)
for(s=b.length,r=0,q=0,p=1;p<=16;++p){for(o=1;o<=a[p];++o){if(!(q>=0&&q<s))return A.a(b,q)
n=b[q]
if(!(n<256))return A.a(m,n)
m[n]=r
t[n]=p;++q;++r}r*=2}return new A.lc(m,t)},
jK(){var t,s,r
for(t=this.z,s=t.$flags|0,r=0;r<256;++r){s&2&&A.b(t)
t[r]=19595*r
t[r+256]=38470*r
t[r+512]=7471*r+32768
t[r+768]=-11059*r
t[r+1024]=-21709*r
t[r+1280]=32768*r+8421375
t[r+1536]=-27439*r
t[r+1792]=-5329*r}},
jn(d5,d6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4
for(t=d5.$flags|0,s=0,r=0;r<8;++r){if(!(s<64))return A.a(d5,s)
q=d5[s]
p=s+1
if(!(p<64))return A.a(d5,p)
o=d5[p]
n=s+2
if(!(n<64))return A.a(d5,n)
m=d5[n]
l=s+3
if(!(l<64))return A.a(d5,l)
k=d5[l]
j=s+4
if(!(j<64))return A.a(d5,j)
i=d5[j]
h=s+5
if(!(h<64))return A.a(d5,h)
g=d5[h]
f=s+6
if(!(f<64))return A.a(d5,f)
e=d5[f]
d=s+7
if(!(d<64))return A.a(d5,d)
c=d5[d]
b=q+c
a=q-c
a0=o+e
a1=o-e
a2=m+g
a3=m-g
a4=k+i
a5=b+a4
a6=b-a4
a7=a0+a2
t&2&&A.b(d5)
if(!(s<64))return A.a(d5,s)
d5[s]=a5+a7
if(!(j<64))return A.a(d5,j)
d5[j]=a5-a7
a8=(a0-a2+a6)*0.707106781
if(!(n<64))return A.a(d5,n)
d5[n]=a6+a8
if(!(f<64))return A.a(d5,f)
d5[f]=a6-a8
a5=k-i+a3
a9=a1+a
b0=(a5-a9)*0.382683433
b1=0.5411961*a5+b0
b2=1.306562965*a9+b0
b3=(a3+a1)*0.707106781
b4=a+b3
b5=a-b3
if(!(h<64))return A.a(d5,h)
d5[h]=b5+b1
if(!(l<64))return A.a(d5,l)
d5[l]=b5-b1
if(!(p<64))return A.a(d5,p)
d5[p]=b4+b2
if(!(d<64))return A.a(d5,d)
d5[d]=b4-b2
s+=8}for(s=0,r=0;r<8;++r){if(!(s<64))return A.a(d5,s)
q=d5[s]
p=s+8
if(!(p<64))return A.a(d5,p)
o=d5[p]
n=s+16
if(!(n<64))return A.a(d5,n)
m=d5[n]
l=s+24
if(!(l<64))return A.a(d5,l)
k=d5[l]
j=s+32
if(!(j<64))return A.a(d5,j)
i=d5[j]
h=s+40
if(!(h<64))return A.a(d5,h)
g=d5[h]
f=s+48
if(!(f<64))return A.a(d5,f)
e=d5[f]
d=s+56
if(!(d<64))return A.a(d5,d)
c=d5[d]
b6=q+c
b7=q-c
b8=o+e
b9=o-e
c0=m+g
c1=m-g
c2=k+i
c3=b6+c2
c4=b6-c2
c5=b8+c0
t&2&&A.b(d5)
if(!(s<64))return A.a(d5,s)
d5[s]=c3+c5
if(!(j<64))return A.a(d5,j)
d5[j]=c3-c5
c6=(b8-c0+c4)*0.707106781
if(!(n<64))return A.a(d5,n)
d5[n]=c4+c6
if(!(f<64))return A.a(d5,f)
d5[f]=c4-c6
c3=k-i+c1
c7=b9+b7
c8=(c3-c7)*0.382683433
c9=0.5411961*c3+c8
d0=1.306562965*c7+c8
d1=(c1+b9)*0.707106781
d2=b7+d1
d3=b7-d1
if(!(h<64))return A.a(d5,h)
d5[h]=d3+c9
if(!(l<64))return A.a(d5,l)
d5[l]=d3-c9
if(!(p<64))return A.a(d5,p)
d5[p]=d2+d0
if(!(d<64))return A.a(d5,d)
d5[d]=d2-d0;++s}for(t=this.x,r=0;r<64;++r){d4=d5[r]*d6[r]
p=d4>0?B.b.j(d4+0.5):B.b.j(d4-0.5)
t.$flags&2&&A.b(t)
t[r]=p}return t},
lc(a,b){var t,s
if(b.ga8(0))return
t=A.ad(!1,8192)
b.aP(t)
s=J.H(B.d.gt(t.c),0,t.a)
this.c9(a,225)
a.ar(s.length+8)
a.ad(1165519206)
a.ar(0)
a.ap(s)},
la(a){var t,s,r
this.c9(a,219)
a.ar(132)
a.C(0)
for(t=this.a,s=0;s<64;++s)a.C(t[s])
a.C(1)
for(t=this.b,r=0;r<64;++r)a.C(t[r])},
l9(a){var t,s,r,q,p,o,n,m
this.c9(a,196)
a.ar(418)
a.C(0)
for(t=0;t<16;){++t
a.C(B.c9[t])}for(s=0;s<=11;++s)a.C(B.ad[s])
a.C(16)
for(r=0;r<16;){++r
a.C(B.bo[r])}for(q=0;q<=161;++q)a.C(B.by[q])
a.C(1)
for(p=0;p<16;){++p
a.C(B.bJ[p])}for(o=0;o<=11;++o)a.C(B.ad[o])
a.C(17)
for(n=0;n<16;){++n
a.C(B.bD[n])}for(m=0;m<=161;++m)a.C(B.bR[m])},
bU(a,b,c,a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.jn(b,c),d=f.y
for(t=d.$flags|0,s=0;s<64;++s){r=B.a4[s]
q=e[s]
t&2&&A.b(d)
if(!(r<64))return A.a(d,r)
d[r]=q}t=d[0]
p=t-a0
if(p===0)f.bV(a,a1.a[0],a1.b[0])
else{o=B.a.geg(p<0?-p:p)
r=a1.a
if(!(o>=0&&o<256))return A.a(r,o)
f.bV(a,r[o],a1.b[o])
f.bV(a,A.qT(p,o),o)}n=63
for(;;){if(!(n>0&&d[n]===0))break;--n}if(n===0){f.bV(a,a2.a[0],a2.b[0])
return t}for(r=a2.a,q=a2.b,m=1;m<=n;){l=m
for(;;){if(!(l>=0&&l<64))return A.a(d,l)
if(!(d[l]===0&&l<=n))break;++l}k=l-m
if(k>=16){j=B.a.k(k,4)
for(i=1;i<=j;++i)f.bV(a,r[240],q[240])
k&=15}h=d[l]
o=B.a.geg(h<0?-h:h)
g=(k<<4>>>0)+o
if(!(g>=0&&g<256))return A.a(r,g)
f.bV(a,r[g],q[g])
f.bV(a,h>0?h:h+B.a.U(1,o)-1,o)
m=l+1}if(n!==63)f.bV(a,r[0],q[0])
return t},
bV(a,b,c){var t,s,r=this
r.as=(B.a.U(r.as,c)|b)>>>0
r.at+=c
while(t=r.at,t>=8){t-=8
r.at=t
s=B.a.a2(r.as,t)&255
a.C(s)
if(s===255)a.C(0)}r.as=(r.as&B.a.U(1,t)-1)>>>0}}
A.lc.prototype={
gq(a){return this.b}}
A.jW.prototype={}
A.dF.prototype={
ab(){return"PngDisposeMode."+this.b}}
A.eY.prototype={
ab(){return"PngBlendMode."+this.b}}
A.eZ.prototype={}
A.hj.prototype={}
A.c9.prototype={
ab(){return"PngFilterType."+this.b}}
A.hI.prototype={
sW(a){this.a=A.l(a)},
sN(a){this.b=A.l(a)},
sZ(a){this.w=u.gy.a(a)},
sme(a){this.x=u.T.a(a)},
$iM:1}
A.hk.prototype={}
A.jS.prototype={
aN(a){var t
if(a.length<8)return!1
for(t=0;t<8;++t)if(a[t]!==B.bY[t])return!1
return!0},
aD(a){return A.P(new A.jV(this,a),u._)},
kb(b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=A.x(b7,!0,b5,0)
b4.e=b6
t=b6.a9(8)
for(s=0;s<8;++s)if(J.d(t.a,t.d+s)!==B.bY[s])return b5
for(b6=b4.a,r=b6.cy,q=u.t,p=b6.db,o=u.L,n=b4.b,m=b6.ax;;){l=b4.e
k=l.d-l.b
j=l.l()
i=b4.e.am(4)
switch(i){case"tEXt":l=b4.e
h=l.au(j)
l.d=l.d+(h.c-h.d)
g=h.Y()
f=g.length
for(s=0;s<f;++s)if(g[s]===0){l=s+1
m.i(0,B.aX.cA(new Uint8Array(g.subarray(0,A.iq(0,s,f)))),B.aX.cA(new Uint8Array(g.subarray(l,A.iq(l,b5,f)))))
break}b4.e.d+=4
break
case"pHYs":l=b4.e
h=l.au(j)
l.d=l.d+(h.c-h.d)
e=A.w(h,b5,0)
e.l()
e.l()
J.d(e.a,e.d++)
b4.e.d+=4
break
case"IHDR":l=b4.e
h=l.au(j)
l.d=l.d+(h.c-h.d)
d=A.w(h,b5,0)
c=d.Y()
b6.a=d.l()
l=d.l()
b6.b=l
A.as(b6.a,l,n,!1)
b6.c=J.d(d.a,d.d++)
b6.d=J.d(d.a,d.d++)
J.d(d.a,d.d++)
b6.f=J.d(d.a,d.d++)
b6.r=J.d(d.a,d.d++)
l=b6.d
if(!(l===0||l===2||l===3||l===4||l===6))return b5
if(b6.f!==0)return b5
switch(l){case 0:if(!B.c.bL(A.j([1,2,4,8,16],q),b6.c))return b5
break
case 2:if(!B.c.bL(A.j([8,16],q),b6.c))return b5
break
case 3:if(!B.c.bL(A.j([1,2,4,8],q),b6.c))return b5
break
case 4:if(!B.c.bL(A.j([8,16],q),b6.c))return b5
break
case 6:if(!B.c.bL(A.j([8,16],q),b6.c))return b5
break}if(b4.e.l()!==A.bb(o.a(c),A.bb(new A.aw(i),0)))throw A.f(A.m("Invalid "+i+" checksum"))
break
case"PLTE":l=b4.e
h=l.au(j)
l.d=l.d+(h.c-h.d)
b6.sZ(h.Y())
if(b4.e.l()!==A.bb(o.a(o.a(b6.w)),A.bb(new A.aw(i),0)))throw A.f(A.m("Invalid "+i+" checksum"))
break
case"tRNS":l=b4.e
h=l.au(j)
l.d=l.d+(h.c-h.d)
b6.sme(h.Y())
b=b4.e.l()
l=b6.x
l.toString
if(b!==A.bb(o.a(l),A.bb(new A.aw(i),0)))throw A.f(A.m("Invalid "+i+" checksum"))
break
case"IEND":b4.e.d+=4
break
case"gAMA":if(j!==4)throw A.f(A.m("Invalid gAMA chunk"))
b4.e.l()
b4.e.d+=4
break
case"IDAT":B.c.D(p,k)
l=b4.e
l.d=(l.d+=j)+4
break
case"acTL":b6.CW=b4.e.l()
b4.e.l()
b4.e.d+=4
break
case"fcTL":b4.e.l()
a=b4.e.l()
a0=b4.e.l()
a1=b4.e.l()
a2=b4.e.l()
a3=b4.e.n()
a4=b4.e.n()
l=b4.e
a5=J.d(l.a,l.d++)
l=b4.e
a6=J.d(l.a,l.d++)
l=b6.a
if(a1+a>l||a2+a0>b6.b)throw A.f(A.m("APNG frame "+a+"x"+a0+" at "+a1+","+a2+" is outside the "+l+"x"+b6.b+" canvas"))
if(!(a5>=0&&a5<3))return A.a(B.bn,a5)
l=B.bn[a5]
if(!(a6>=0&&a6<2))return A.a(B.bK,a6)
a7=B.bK[a6]
B.c.D(r,new A.hj(A.j([],q),a,a0,a1,a2,a3,a4,l,a7))
b4.e.d+=4
break
case"fdAT":b4.e.l()
B.c.D(B.c.gbP(r).y,k)
l=b4.e
l.d=(l.d+=j-4)+4
break
case"bKGD":l=b6.d
if(l===3){l=b4.e
a8=J.d(l.a,l.d++);--j
a9=a8*3
l=b6.w
a7=l.length
if(!(a9>=0&&a9<a7))return A.a(l,a9)
b0=l[a9]
b1=a9+1
if(!(b1<a7))return A.a(l,b1)
b2=l[b1]
b1=a9+2
if(!(b1<a7))return A.a(l,b1)
b3=l[b1]
l=b6.x
if(l!=null){l=B.d.bL(l,a8)?0:255
a7=new Uint8Array(4)
a7[0]=b0
a7[1]=b2
a7[2]=b3
a7[3]=l
b6.z=new A.dg(a7)}else{l=new Uint8Array(3)
l[0]=b0
l[1]=b2
l[2]=b3
b6.z=new A.fP(l)}}else if(l===0||l===4){b4.e.n()
j-=2}else if(l===2||l===6){l=b4.e
l.n()
l.n()
l.n()
j-=24}if(j>0)b4.e.d+=j
b4.e.d+=4
break
case"iCCP":b6.Q=b4.e.d1()
l=b4.e
J.d(l.a,l.d++)
l=b6.Q
a7=b4.e
h=a7.au(j-(l.length+2))
a7.d=a7.d+(h.c-h.d)
b6.at=h.Y()
b4.e.d+=4
break
case"cICP":l=b4.e
a7=l.d
if(j===4){b1=l.a
l.d=a7+1
J.d(b1,a7)
a7=b4.e
J.d(a7.a,a7.d++)
a7=b4.e
J.d(a7.a,a7.d++)
a7=b4.e
J.d(a7.a,a7.d++)}else l.d=a7+j
b4.e.d+=4
break
default:l=b4.e
l.d=(l.d+=j)+4
break}if(i==="IEND")break
l=b4.e
if(l.d>=l.c)return b5}return b6},
av(a){return A.P(new A.jT(this,a),u.H)},
ka(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this,b7=null,b8=b6.a,b9=b8.a,c0=b8.b,c1=b8.cy,c2=c1.length
if(c2===0||c3===0){n=A.j([],u.a)
c1=b8.db
m=c1.length
for(c2=u.L,l=0,k=0;k<m;++k){j=b6.e
j===$&&A.c()
if(!(k<c1.length))return A.a(c1,k)
j.d=c1[k]
i=j.l()
h=b6.e.am(4)
j=b6.e
g=j.au(i)
j.d=j.d+(g.c-g.d)
f=g.Y()
l+=f.length
B.c.D(n,f)
if(b6.e.l()!==A.bb(c2.a(f),A.bb(new A.aw(h),0)))throw A.f(A.m("Invalid "+h+" checksum"))}e=new Uint8Array(l)
for(c1=n.length,d=0,c=0;c<n.length;n.length===c1||(0,A.J)(n),++c){f=n[c]
B.d.dJ(e,d,f)
d+=f.length}}else{if(c3>=c2)throw A.f(A.m("Invalid Frame Number: "+c3))
if(!(c3<c2))return A.a(c1,c3)
b=c1[c3]
b9=b.b
c0=b.c
A.as(b9,c0,b6.b,!1)
n=A.j([],u.a)
for(c1=b.y,l=0,k=0;k<c1.length;++k){c2=b6.e
c2===$&&A.c()
c2.d=c1[k]
i=c2.l()
c2=b6.e
c2.am(4)
c2.d+=4
c2=b6.e
g=c2.au(i-4)
c2.d=c2.d+(g.c-g.d)
f=g.Y()
l+=f.length
B.c.D(n,f)}e=new Uint8Array(l)
for(c1=n.length,d=0,c=0;c<n.length;n.length===c1||(0,A.J)(n),++c){f=n[c]
B.d.dJ(e,d,f)
d+=f.length}}c1=b8.d
a=1
if(!(c1===3))if(!(c1===0)){if(c1===4)c1=2
else c1=c1===6?4:3
a=c1}c1=A.oD(e)
t=A.nM(new A.et(c1,B.U,!0,B.aT))
b6.d=b6.c=0
a0=b7
if(b8.d===3){c1=b8.w
if(c1!=null){c2=c1.length
a1=c2/3|0
a2=b8.x
j=a2!=null
a3=j?a2.length:0
a4=j?4:3
a0=new A.b3(new Uint8Array(a1*a4),a1,a4)
for(j=a4===4,k=0,a5=0;k<a1;++k,a5+=3){if(j&&k<a3){if(!(k<a2.length))return A.a(a2,k)
a6=a2[k]}else a6=255
if(!(a5<c2))return A.a(c1,a5)
a7=c1[a5]
a8=a5+1
if(!(a8<c2))return A.a(c1,a8)
a8=c1[a8]
a9=a5+2
if(!(a9<c2))return A.a(c1,a9)
a0.bj(k,a7,a8,c1[a9],a6)}}}if(b8.d===0&&b8.x!=null&&a0==null&&b8.c<=8){a2=b8.x
b0=a2.length
c1=b8.c
a1=B.a.U(1,c1)
c2=a1*4
j=new Uint8Array(c2)
a0=new A.b3(j,a1,4)
if(c1===1)b1=255
else if(c1===2)b1=85
else{c1=c1===4?17:1
b1=c1}for(k=0;k<a1;++k){b2=k*b1
a0.bj(k,b2,b2,b2,255)}for(k=0;k<b0;k+=2){c1=a2[k]
a7=k+1
if(!(a7<b0))return A.a(a2,a7)
b3=(c1&255)<<8|a2[a7]&255
if(b3<a1){c1=b3*4+3
if(!(c1<c2))return A.a(j,c1)
j[c1]=0}}}c1=b8.c
if(c1===1)b4=B.y
else if(c1===2)b4=B.B
else{if(c1===4)c2=B.C
else c2=c1===16?B.n:B.f
b4=c2}c2=b8.d
if(c2===0&&b8.x!=null&&c1>8)a=4
s=A.a_(b7,b7,b4,0,B.j,c0,b7,0,c2===2&&b8.x!=null?4:a,a0,B.f,b9,!1)
r=b8.a
q=b8.b
b8.a=b9
b8.b=c0
p=b9
o=c0
b6.f=0
try{if(b8.r!==0){c1=p
if(typeof c1!=="number")return c1.an()
c1=B.b.k(c1+7,3)
c2=o
if(typeof c2!=="number")return c2.an()
b6.ce(t,s,0,0,8,8,c1,B.b.k(c2+7,3))
c2=p
if(typeof c2!=="number")return c2.an()
c2=B.b.k(c2+3,3)
c1=o
if(typeof c1!=="number")return c1.an()
b6.ce(t,s,4,0,8,8,c2,B.b.k(c1+7,3))
c1=p
if(typeof c1!=="number")return c1.an()
c1=B.b.k(c1+3,2)
c2=o
if(typeof c2!=="number")return c2.an()
b6.ce(t,s,0,4,4,8,c1,B.b.k(c2+3,3))
c2=p
if(typeof c2!=="number")return c2.an()
c2=B.b.k(c2+1,2)
c1=o
if(typeof c1!=="number")return c1.an()
b6.ce(t,s,2,0,4,4,c2,B.b.k(c1+3,2))
c1=p
if(typeof c1!=="number")return c1.an()
c1=B.b.k(c1+1,1)
c2=o
if(typeof c2!=="number")return c2.an()
b6.ce(t,s,0,2,2,4,c1,B.b.k(c2+1,2))
c2=p
if(typeof c2!=="number")return c2.aC()
c2=B.b.k(c2,1)
c1=o
if(typeof c1!=="number")return c1.an()
b6.ce(t,s,1,0,2,2,c2,B.b.k(c1+1,1))
c1=o
if(typeof c1!=="number")return c1.aC()
b6.ce(t,s,0,1,1,2,p,B.b.k(c1,1))}else b6.kg(t,s)
t.a9(1).Y()}catch(b5){c1=A.d7(b5)
if(c1 instanceof A.e2)return b7
else if(c1 instanceof A.b_)return b7
else if(c1 instanceof A.ih)return b7
else throw b5}finally{t.h1()
b8.sW(r)
b8.sN(q)}c1=b8.at
if(c1!=null)s.c=new A.c1(b8.Q,B.aB,c1)
b8=b8.ax
if(b8.a!==0)s.li(b8)
return s},
b2(a,b){return A.P(new A.jU(this,u.D.a(a),b),u.H)},
k9(a,b){if(this.aD(a)==null)return null
return this.av(b)},
ge9(){var t=this.a.d
if(t===4)t=2
else if(t===2)t=3
else t=t===6?4:1
return t},
ce(a,b,c,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a3===0||a4===0)return
t=d.ge9()
s=d.a.c
r=t*s
q=B.a.k(r+7,3)
p=B.a.S(r*a3+7,8)
o=s===8||s===16
n=A.j([0,0,0,0],u.t)
for(m=a0,l=null,k=null,j=0;j<a4;++j,m+=a2,++d.f,k=h){t=a.F()
i=t<5?B.bV[t]:A.a1(B.a9)
h=a.a9(p).Y()
t=h.length
if(t!==p)throw A.f(B.a9)
d.fE(i,q,h,k)
if(o){d.fL(h,b,m,c,a1,a3)
continue}d.d=d.c=0
g=new A.ah(h,0,Math.min(t,t),0,!0)
for(f=c,e=0;e<a3;++e,f+=a1){d.fo(g,n)
t=b.a
l=t==null?null:t.R(f,m,l)
if(l==null)l=new A.L()
d.ft(l,n)}}},
kg(a,b){var t,s,r,q,p,o,n,m=this,l=m.ge9(),k=m.a,j=k.c,i=l*j,h=k.a,g=k.b,f=B.a.S(h*i+7,8),e=B.a.k(i+7,3),d=j===8||j===16,c=A.j([0,0,0,0],u.t)
l=b.a
t=l.gG(l)
t.E()
for(s=null,r=0;r<g;++r,s=p){l=a.F()
q=l<5?B.bV[l]:A.a1(B.a9)
p=a.a9(f).Y()
l=p.length
if(l!==f)throw A.f(B.a9)
m.fE(q,e,p,s)
if(d){m.fL(p,b,r,0,1,h)
continue}m.d=m.c=0
o=new A.ah(p,0,Math.min(l,l),0,!0)
for(n=0;n<h;++n){m.fo(o,c)
m.ft(t.gI(),c)
t.E()}}},
fL(a1,a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this.ge9(),c=a2.a,b=c.c,a=this.a,a0=a.x
if(a.c===8){t=J.G(c.gt(c))
s=a3*a2.a.gaq()+a4*b
r=a5*b
if(b===d){if(a5===1){B.d.ai(t,s,s+a6*d,a1)
return}for(c=a1.length,a=t.$flags|0,q=0,p=0;q<a6;++q,s+=r)for(o=0;o<d;++o,p=m){n=s+o
m=p+1
if(!(p>=0&&p<c))return A.a(a1,p)
l=a1[p]
a&2&&A.b(t)
if(!(n>=0&&n<t.length))return A.a(t,n)
t[n]=l}return}c=a0.length
if(0>=c)return A.a(a0,0)
a=a0[0]
if(1>=c)return A.a(a0,1)
k=(a&255)<<8|a0[1]&255
if(2>=c)return A.a(a0,2)
a=a0[2]
if(3>=c)return A.a(a0,3)
j=(a&255)<<8|a0[3]&255
if(4>=c)return A.a(a0,4)
a=a0[4]
if(5>=c)return A.a(a0,5)
i=(a&255)<<8|a0[5]&255
for(c=a1.length,a=t.$flags|0,q=0,p=0;q<a6;++q,p+=3,s+=r){if(!(p<c))return A.a(a1,p)
h=a1[p]
n=p+1
if(!(n<c))return A.a(a1,n)
g=a1[n]
n=p+2
if(!(n<c))return A.a(a1,n)
f=a1[n]
a&2&&A.b(t)
n=t.length
if(!(s>=0&&s<n))return A.a(t,s)
t[s]=h
l=s+1
if(!(l<n))return A.a(t,l)
t[l]=g
l=s+2
if(!(l<n))return A.a(t,l)
t[l]=f
l=s+3
e=h===k&&g===j&&f===i?0:255
if(!(l<n))return A.a(t,l)
t[l]=e}return}t=u.iI.a(c).d
s=(a3*a2.gW()+a4)*b
r=a5*b
if(b===d)for(c=a1.length,a=t.$flags|0,q=0,p=0;q<a6;++q,s+=r)for(o=0;o<d;++o,p+=2){n=s+o
if(!(p>=0&&p<c))return A.a(a1,p)
l=a1[p]
e=p+1
if(!(e<c))return A.a(a1,e)
e=a1[e]
a&2&&A.b(t)
if(!(n>=0&&n<t.length))return A.a(t,n)
t[n]=(l<<8|e)>>>0}else if(d===3){c=a0.length
if(0>=c)return A.a(a0,0)
a=a0[0]
if(1>=c)return A.a(a0,1)
k=(a&255)<<8|a0[1]&255
if(2>=c)return A.a(a0,2)
a=a0[2]
if(3>=c)return A.a(a0,3)
j=(a&255)<<8|a0[3]&255
if(4>=c)return A.a(a0,4)
a=a0[4]
if(5>=c)return A.a(a0,5)
i=(a&255)<<8|a0[5]&255
for(c=a1.length,a=t.$flags|0,q=0,p=0;q<a6;++q,p+=6,s+=r){if(!(p<c))return A.a(a1,p)
n=a1[p]
l=p+1
if(!(l<c))return A.a(a1,l)
h=(n<<8|a1[l])>>>0
l=p+2
if(!(l<c))return A.a(a1,l)
l=a1[l]
n=p+3
if(!(n<c))return A.a(a1,n)
g=(l<<8|a1[n])>>>0
n=p+4
if(!(n<c))return A.a(a1,n)
n=a1[n]
l=p+5
if(!(l<c))return A.a(a1,l)
f=(n<<8|a1[l])>>>0
a&2&&A.b(t)
l=t.length
if(!(s>=0&&s<l))return A.a(t,s)
t[s]=h
n=s+1
if(!(n<l))return A.a(t,n)
t[n]=g
n=s+2
if(!(n<l))return A.a(t,n)
t[n]=f
n=s+3
e=h===k&&g===j&&f===i?0:65535
if(!(n<l))return A.a(t,n)
t[n]=e}}else{c=a0.length
if(0>=c)return A.a(a0,0)
a=a0[0]
if(1>=c)return A.a(a0,1)
j=(a&255)<<8|a0[1]&255
for(c=a1.length,a=t.$flags|0,q=0,p=0;q<a6;++q,p+=2,s+=r){if(!(p<c))return A.a(a1,p)
n=a1[p]
l=p+1
if(!(l<c))return A.a(a1,l)
g=(n<<8|a1[l])>>>0
a&2&&A.b(t)
l=t.length
if(!(s>=0&&s<l))return A.a(t,s)
t[s]=g
n=s+1
if(!(n<l))return A.a(t,n)
t[n]=g
n=s+2
if(!(n<l))return A.a(t,n)
t[n]=g
n=s+3
e=g===j?0:65535
if(!(n<l))return A.a(t,n)
t[n]=e}}},
fE(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h=c.length,g=b<h?b:h
switch(a.a){case 0:break
case 1:for(t=c.$flags|0,s=b;s<h;++s){r=c[s]
q=s-b
if(!(q>=0))return A.a(c,q)
q=c[q]
t&2&&A.b(c)
c[s]=r+q}break
case 2:if(d!=null)for(t=d.length,r=c.$flags|0,s=0;s<h;++s){q=c[s]
if(!(s<t))return A.a(d,s)
p=d[s]
r&2&&A.b(c)
c[s]=q+p}break
case 3:if(d==null)for(t=c.$flags|0,s=b;s<h;++s){r=c[s]
q=s-b
if(!(q>=0))return A.a(c,q)
q=c[q]
t&2&&A.b(c)
c[s]=r+(q>>>1)}else{for(t=d.length,r=c.$flags|0,s=0;s<g;++s){if(!(s<h))return A.a(c,s)
q=c[s]
if(!(s<t))return A.a(d,s)
p=d[s]
r&2&&A.b(c)
c[s]=q+(p>>>1)}for(s=b;s<h;++s){q=c[s]
p=s-b
if(!(p>=0))return A.a(c,p)
p=c[p]
if(!(s<t))return A.a(d,s)
o=d[s]
r&2&&A.b(c)
c[s]=q+(p+o>>>1)}}break
case 4:if(d==null)for(t=c.$flags|0,s=b;s<h;++s){r=c[s]
q=s-b
if(!(q>=0))return A.a(c,q)
q=c[q]
t&2&&A.b(c)
c[s]=r+q}else{for(t=d.length,r=c.$flags|0,s=0;s<g;++s){if(!(s<h))return A.a(c,s)
q=c[s]
if(!(s<t))return A.a(d,s)
p=d[s]
r&2&&A.b(c)
c[s]=q+p}for(s=b;s<h;++s){q=s-b
if(!(q>=0))return A.a(c,q)
n=c[q]
if(!(s<t))return A.a(d,s)
m=d[s]
if(!(q<t))return A.a(d,q)
l=d[q]
k=m-l
j=n-l
i=k+j
if(k<0)k=-k
if(j<0)j=-j
if(i<0)i=-i
q=c[s]
if(k<=j&&k<=i)p=n
else p=j<=i?m:l
r&2&&A.b(c)
c[s]=q+p}}break}},
bz(a,b){var t,s,r,q,p,o=this
if(b===0)return 0
if(b===8)return a.F()
if(b===16)return a.n()
for(t=a.c;s=o.d,s<b;){s=a.d
if(s>=t)throw A.f(A.m("Invalid PNG data."))
r=a.a
a.d=s+1
q=J.d(r,s)
s=o.d
o.c=B.a.U(q,s)
o.d=s+8}if(b===1)p=1
else if(b===2)p=3
else{if(b===4)t=15
else t=0
p=t}t=s-b
s=B.a.a2(o.c,t)
o.d=t
return s&p},
fo(a,b){var t,s,r=this
u.L.a(b)
t=r.a
s=t.d
switch(s){case 0:B.c.i(b,0,r.bz(a,t.c))
return
case 2:B.c.i(b,0,r.bz(a,t.c))
B.c.i(b,1,r.bz(a,t.c))
B.c.i(b,2,r.bz(a,t.c))
return
case 3:B.c.i(b,0,r.bz(a,t.c))
return
case 4:B.c.i(b,0,r.bz(a,t.c))
B.c.i(b,1,r.bz(a,t.c))
return
case 6:B.c.i(b,0,r.bz(a,t.c))
B.c.i(b,1,r.bz(a,t.c))
B.c.i(b,2,r.bz(a,t.c))
B.c.i(b,3,r.bz(a,t.c))
return}throw A.f(A.m("Invalid color type: "+s+"."))},
ft(a,b){var t,s,r,q,p,o,n,m,l,k
u.L.a(b)
t=this.a
s=t.d
switch(s){case 0:s=t.x
if(s!=null&&t.c>8){t=s.length
if(0>=t)return A.a(s,0)
r=s[0]
if(1>=t)return A.a(s,1)
s=s[1]
q=b[0]
a.aj(q,q,q,q!==((r&255)<<8|s&255)?a.gL():0)
return}a.aA(b[0],0,0)
return
case 2:p=b[0]
q=b[1]
o=b[2]
t=t.x
if(t!=null){s=t.length
if(0>=s)return A.a(t,0)
r=t[0]
if(1>=s)return A.a(t,1)
n=t[1]
if(2>=s)return A.a(t,2)
m=t[2]
if(3>=s)return A.a(t,3)
l=t[3]
if(4>=s)return A.a(t,4)
k=t[4]
if(5>=s)return A.a(t,5)
t=t[5]
if(p!==((r&255)<<8|n&255)||q!==((m&255)<<8|l&255)||o!==((k&255)<<8|t&255)){a.aj(p,q,o,a.gL())
return}}a.aA(p,q,o)
return
case 3:a.sV(b[0])
return
case 4:a.aj(b[0],0,0,b[1])
return
case 6:a.aj(b[0],b[1],b[2],b[3])
return}throw A.f(A.m("Invalid color type: "+s+"."))}}
A.jV.prototype={
$0(){return this.a.kb(this.b)},
$S:4}
A.jT.prototype={
$0(){return this.a.ka(this.b)},
$S:1}
A.jU.prototype={
$0(){return this.a.k9(this.b,this.c)},
$S:1}
A.ih.prototype={}
A.hH.prototype={
ab(){return"PngFilter."+this.b}}
A.jX.prototype={
bW(a){var t,s,r,q,p,o,n,m=this,l=8192,k={}
if(!(a.gb4()&&a.gM()!==B.n))t=a.gaK()<8&&!a.gaY()&&a.gaz()>1
else t=!0
if(t)a=a.aL(B.f)
if(m.w==null){t=A.ad(!0,l)
m.w=t
t.ap(A.j([137,80,78,71,13,10,26,10],u.t))
s=A.ad(!0,l)
s.ad(a.gW())
s.ad(a.gN())
s.C(a.gaK())
if(a.gaY())t=3
else if(a.gaz()===1)t=0
else if(a.gaz()===2)t=4
else t=a.gaz()===3?2:6
s.C(t)
s.C(0)
s.C(0)
s.C(0)
t=m.w
t.toString
m.bA(t,"IHDR",J.H(B.d.gt(s.c),0,s.a))
t=a.c
if(t!=null){s=A.ad(!0,l)
s.ap(new A.aw(A.rh(t.a)))
s.C(0)
s.C(0)
s.ap(t.lr())
t=m.w
t.toString
m.bA(t,"iCCP",J.H(B.d.gt(s.c),0,s.a))}if(a.gaY()){t=m.a
if(t!=null){t=t.a
t===$&&A.c()
m.fK(t)}else{t=a.a
t=t==null?null:t.gZ()
t.toString
m.fK(t)}}if(m.r){s=A.ad(!0,l)
t=m.e
t===$&&A.c()
s.ad(t)
s.ad(m.c)
t=m.w
t.toString
m.bA(t,"acTL",J.H(B.d.gt(s.c),0,s.a))}}t=a.d
if(t!=null)for(t=new A.X(t,t.r,t.e,A.k(t).m("X<1>"));t.E();){r=t.d
q=a.d.h(0,r)
q.toString
s=new A.hA(!0,new Uint8Array(8192))
s.ap(B.aY.bM(r))
s.C(0)
s.ap(B.aY.bM(q))
r=m.w
r.toString
m.bA(r,"tEXt",J.H(B.d.gt(s.c),0,s.a))}if(m.r){s=A.ad(!0,l)
s.ad(m.f)
s.ad(a.gW())
s.ad(a.gN())
s.ad(0)
s.ad(0)
s.ar(a.y)
s.ar(1000)
s.C(1)
s.C(0)
t=m.w
t.toString
m.bA(t,"fcTL",J.H(B.d.gt(s.c),0,s.a));++m.f}p=m.f<=1
o=p?0:4
s=new Uint8Array(o+65536)
k.a=o
k.b=0
t=new A.jZ(k,m,p,s,o)
r=m.d
q=new A.jY(k,s,t)
n=A.ad(!1,(a.a.gaq()+1)*a.gN())
m.jp(0,a,new A.jW(r,q,n))
q.$1(B.aZ.h8(u.L.a(J.H(B.d.gt(n.c),0,n.a)),r,15))
if(k.a>o||k.b===0)t.$0()},
lM(){var t,s=this,r=s.w
if(r==null)return null
s.bA(r,"IEND",A.j([],u.t))
s.f=0
r=s.w
t=J.H(B.d.gt(r.c),0,r.a)
s.w=null
return t},
cT(a,b){var t,s,r,q,p,o,n=this
A.lH(a)
t=a.gac().length
if(t<=1){n.e=1
n.r=!1
n.bW(a)}else{t=a.gac().length
n.e=t
n.r=t>1
n.c=a.r
if(a.gaY()){t=new Int32Array(256)
s=new Int32Array(0)
r=new Int32Array(65536)
q=new A.hy(t,s,r,new Uint16Array(65536))
q.jS(256)
q.fP(a)
n.a=q
for(t=a.gac(),s=t.length,p=0;p<t.length;t.length===s||(0,A.J)(t),++p){o=t[p]
if(o!==a)q.fP(o)}}for(t=a.gac(),s=t.length,p=0;p<t.length;t.length===s||(0,A.J)(t),++p){o=t[p]
r=n.a
if(r!=null)n.bW(r.hx(o))
else n.bW(o)}}t=n.lM()
t.toString
return t},
fK(a){var t,s,r,q=this
if(a.gM()===B.f&&a.b===3&&a.a===256){t=q.w
t.toString
q.bA(t,"PLTE",J.H(a.gt(a),0,null))}else{t=a.a
s=A.ad(!0,t*3)
for(r=0;r<t;++r){s.C(B.b.j(a.bh(r)))
s.C(B.b.j(a.bg(r)))
s.C(B.b.j(a.bf(r)))}t=q.w
t.toString
q.bA(t,"PLTE",J.H(B.d.gt(s.c),0,s.a))}if(a.b===4){t=a.a
s=A.ad(!0,t)
for(r=0;r<t;++r)s.C(B.b.j(a.bo(r)))
t=q.w
t.toString
q.bA(t,"tRNS",J.H(B.d.gt(s.c),0,s.a))}},
bA(a,b,c){u.L.a(c)
a.ad(c.length)
a.ap(new A.aw(b))
a.ap(c)
a.ad(A.bb(c,A.bb(new A.aw(b),0)))},
jp(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a7.gaY()?B.k6:this.b,b=a7.gt(0),a=a7.a.gaq(),a0=a7.gaY()?1:a7.gaz(),a1=B.a.k(a0*a7.gaK()+7,3),a2=a7.gaK()+7>>>3,a3=new Uint8Array(a),a4=[a3,new Uint8Array(a)],a5=a4[1]
a3=a+1
t=new Uint8Array(a3)
s=c.a
if(0>=a3)return A.a(t,0)
t[0]=s
r=a8.c
q=a2>1
p=J.bd(b)
o=a2-1
n=0
m=0
for(;;){l=a7.a
l=l==null?null:l.b
if(!(m<(l==null?0:l)))break
k=p.cR(b,n,a)
j=a4[m&1]
if(q)for(l=k.length,i=j.$flags|0,h=0;h<a;h+=a2)for(g=o,f=0;f<a2;++f,--g){e=h+f
d=h+g
if(!(d>=0&&d<l))return A.a(k,d)
d=k[d]
i&2&&A.b(j)
if(!(e<j.length))return A.a(j,e)
j[e]=d}else B.d.ai(j,0,a,k)
switch(s){case 0:B.d.ai(t,1,a3,j)
break
case 1:A.rf(j,a1,t)
break
case 2:A.rg(j,a5,t)
break
case 3:A.rd(j,a5,a1,t)
break
case 4:A.re(j,a5,a1,t)
break}r.ap(t);++m
n+=a
a5=j}}}
A.jZ.prototype={
$0(){var t,s,r=this,q=r.b,p=r.d,o=r.a
if(r.c){t=q.w
t.toString
q.bA(t,"IDAT",J.H(B.d.gt(p),0,o.a))}else{t=q.f
p.$flags&2&&A.b(p)
s=p.length
if(0>=s)return A.a(p,0)
p[0]=t>>>24&255
if(1>=s)return A.a(p,1)
p[1]=t>>>16&255
if(2>=s)return A.a(p,2)
p[2]=t>>>8&255
if(3>=s)return A.a(p,3)
p[3]=t&255
q.f=t+1
t=q.w
t.toString
q.bA(t,"fdAT",J.H(B.d.gt(p),0,o.a))}o.a=r.e;++o.b},
$S:29}
A.jY.prototype={
$1(a){var t,s,r,q,p,o,n,m
for(t=a.length,s=this.a,r=this.b,q=r.length,p=this.c,o=0;o<t;){n=s.a
m=Math.min(t-o,q-n)
B.d.a4(r,n,n+m,a,o)
o+=m
if((s.a+=m)===q)p.$0()}},
$S:30}
A.ca.prototype={
ab(){return"PnmFormat."+this.b}}
A.cb.prototype={}
A.k_.prototype={
aN(a){var t
this.b=A.x(a,!1,null,0)
t=this.ds()
if(t==="P1"||t==="P2"||t==="P5"||t==="P3"||t==="P6")return!0
return!1},
b2(a,b){return A.P(new A.k2(this,a,b),u.H)},
kc(a,b){if(this.aD(a)==null)return null
return this.av(b)},
aD(a){return A.P(new A.k3(this,a),u._)},
ke(a){var t,s,r,q=this
q.b=A.x(a,!1,null,0)
t=q.ds()
if(t==="P1"){s=q.a=new A.cb(B.a6)
s.e=B.ce}else if(t==="P2"){s=q.a=new A.cb(B.a6)
s.e=B.cf}else if(t==="P5"){s=q.a=new A.cb(B.a6)
s.e=B.aK}else if(t==="P3"){s=q.a=new A.cb(B.a6)
s.e=B.cg}else if(t==="P6"){s=q.a=new A.cb(B.a6)
s.e=B.aL}else return q.b=null
s.a=q.cK()
s=q.a
s.toString
s.b=q.cK()
s=q.a
r=s.a
if(r<1||s.b<1)return q.a=q.b=null
A.as(r,s.b,q.d,!1)
return q.a},
av(a){return A.P(new A.k1(this,a),u.H)},
kd(a){var t,s,r,q,p,o=this,n=null,m=o.a
if(m==null)return n
m=m.e
if(m===B.ce){o.dO(1)
m=o.a
t=m.a
s=A.a_(n,n,B.y,0,B.j,m.b,n,0,1,n,B.f,t,!1)
for(m=s.a,m=m.gG(m);m.E();){r=m.gI()
if(o.ds()==="1")r.aA(1,1,1)
else r.aA(0,0,0)}return s}else if(m===B.cf||m===B.aK){q=o.cK()
if(q===0)return n
o.dO(1)
m=o.a
t=m.a
m=m.b
s=A.a_(n,n,o.ha(q),0,B.j,m,n,0,1,n,B.f,t,!1)
for(m=s.a,m=m.gG(m);m.E();){r=m.gI()
p=o.dw(o.a.e,q)
r.aA(p,p,p)}return s}else if(m===B.cg||m===B.aL){q=o.cK()
if(q===0)return n
o.dO(3)
m=o.a
t=m.a
m=m.b
s=A.a_(n,n,o.ha(q),0,B.j,m,n,0,3,n,B.f,t,!1)
for(m=s.a,m=m.gG(m);m.E();)m.gI().aA(o.dw(o.a.e,q),o.dw(o.a.e,q),o.dw(o.a.e,q))
return s}return n},
dO(a){var t,s=this.a,r=s.a
s=s.b
t=this.b
if(t.c-t.d+this.c.gq(0)<r*s*a)throw A.f(A.m("Truncated PNM data"))},
ha(a){if(a>255)return B.n
if(a>15)return B.f
if(a>3)return B.C
if(a>1)return B.B
return B.y},
dw(a,b){if(a===B.aK||a===B.aL)return this.b.F()
return this.cK()},
cK(){var t,s,r=this.ds()
if(J.av(r)===0)return 0
try{t=A.ve(r)
return t}catch(s){return 0}},
ds(){var t,s,r,q,p=this.b
if(p==null)return""
t=this.c
if(!t.ga8(0))return t.hn()
s=B.t.hr(p.m6())
if(s.length===0)return""
while(B.t.dc(s,"#"))s=B.t.hr(this.b.hk(70))
p=u.no
r=A.r(new A.aT(A.j(s.split(" "),u.s),u.gS.a(new A.k0()),p),p.m("e.E"))
for(p=r.length,q=0;q<p;++q)if(B.t.dc(r[q],"#")){B.c.sq(r,q)
break}t.bB(0,r)
if(t.b===t.c)return""
return t.hn()}}
A.k2.prototype={
$0(){return this.a.kc(this.b,this.c)},
$S:1}
A.k3.prototype={
$0(){return this.a.ke(this.b)},
$S:4}
A.k1.prototype={
$0(){return this.a.kd(this.b)},
$S:1}
A.k0.prototype={
$1(a){return A.S(a)!==""},
$S:5}
A.hK.prototype={
slO(a){u.T.a(a)},
shH(a){u.T.a(a)},
sm8(a){u.T.a(a)},
sm9(a){u.T.a(a)}}
A.hL.prototype={
sbX(a){u.T.a(a)},
sc_(a){u.T.a(a)}}
A.bw.prototype={}
A.hO.prototype={
sbX(a){u.T.a(a)},
sc_(a){u.T.a(a)}}
A.hP.prototype={
sbX(a){u.T.a(a)},
sc_(a){u.T.a(a)}}
A.hS.prototype={
sbX(a){u.T.a(a)},
sc_(a){u.T.a(a)}}
A.hT.prototype={
sbX(a){u.T.a(a)},
sc_(a){u.T.a(a)}}
A.f0.prototype={}
A.hR.prototype={}
A.k4.prototype={
i7(a){var t,s,r,q,p=this
a.n()
a.n()
a.n()
a.n()
t=B.a.S(a.c-a.d,8)
if(t>0){p.e=new Uint16Array(t)
p.f=new Uint16Array(t)
p.r=new Uint16Array(t)
p.w=new Uint16Array(t)
for(s=0;s<t;++s){r=p.e
q=a.n()
r.$flags&2&&A.b(r)
if(!(s<r.length))return A.a(r,s)
r[s]=q
q=p.f
r=a.n()
q.$flags&2&&A.b(q)
if(!(s<q.length))return A.a(q,s)
q[s]=r
r=p.r
q=a.n()
r.$flags&2&&A.b(r)
if(!(s<r.length))return A.a(r,s)
r[s]=q
q=p.w
r=a.n()
q.$flags&2&&A.b(q)
if(!(s<q.length))return A.a(q,s)
q[s]=r}}}}
A.cS.prototype={
hj(a,b,c,d,e,f,g){if(a.c-a.d<2)return
if(e==null)e=a.n()
switch(e){case 0:d.toString
this.kI(a,b,c,d)
break
case 1:if(f==null)f=this.kF(a,c)
d.toString
this.kH(a,b,c,d,f,g)
break
default:throw A.f(A.m("Unsupported compression: "+e))}},
m5(a,b,c,d){return this.hj(a,b,c,d,null,null,0)},
kF(a,b){var t,s,r=new Uint16Array(b)
for(t=0;t<b;++t){s=a.n()
if(!(t<b))return A.a(r,t)
r[t]=s}return r},
kI(a,b,c,d){var t,s=b*c
if(d===16)s*=2
if(s>a.c-a.d){t=new Uint8Array(s)
this.c=t
B.d.a7(t,0,s,255)
return}this.c=a.a9(s).Y()},
kH(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=b*c
if(d===16)m*=2
t=new Uint8Array(m)
this.c=t
s=f*c
r=e.length
if(s>=r){B.d.a7(t,0,m,255)
return}for(q=0,p=0;p<c;++p,s=o){o=s+1
if(!(s>=0&&s<r))return A.a(e,s)
n=a.au(e[s])
a.d=a.d+(n.c-n.d)
t=this.c
t.toString
this.j4(n,t,q)
q+=b}},
j4(a,b,c){var t,s,r,q,p,o,n,m
for(t=a.c,s=b.length;r=a.d,r<t;){q=a.a
a.d=r+1
r=J.d(q,r)
q=$.au()
q.$flags&2&&A.b(q)
q[0]=r
r=$.aF()
if(0>=r.length)return A.a(r,0)
p=r[0]
if(p<0){p=1-p
r=a.d
if(r>=t)break
q=a.a
a.d=r+1
o=J.d(q,r)
if(c+p>s)p=s-c
for(r=b.$flags|0,n=0;n<p;++n,c=m){m=c+1
r&2&&A.b(b)
if(!(c>=0&&c<s))return A.a(b,c)
b[c]=o}}else{++p
if(c+p>s)p=s-c
p=Math.min(p,t-a.d)
for(n=0;n<p;++n,c=m){m=c+1
r=J.d(a.a,a.d++)
b.$flags&2&&A.b(b)
if(!(c>=0&&c<s))return A.a(b,c)
b[c]=r}}}}}
A.bi.prototype={
ab(){return"PsdColorMode."+this.b}}
A.hM.prototype={
glo(){var t=this.e
t===$&&A.c()
return t},
i8(a,b){var t,s,r=this
r.as=A.x(a,!0,null,0)
r.kl()
if(r.c!==943870035)return
t=r.as.l()
r.as.a9(t)
t=r.as.l()
r.ax=r.as.a9(t)
t=r.as.l()
r.ay=r.as.a9(t)
s=r.as
r.ch=s.a9(s.c-s.d)},
bY(){var t,s=this
if(s.c===943870035){t=s.as
t===$&&A.c()
t=t==null}else t=!0
if(t)return!1
A.as(s.a,s.b,s.CW,!1)
t=s.e
t===$&&A.c()
if(t<1||t>56)throw A.f(A.m("Invalid number of PSD channels: "+s.glo()))
s.kD()
s.kE()
s.kG()
s.ch=s.ay=s.ax=s.as=null
return!0},
lz(){if(!this.bY())return null
return this.ma()},
ma(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.y
if(a1!=null)return a1
a1=a.a
a1=A.a_(a0,a0,B.f,0,B.j,a.b,a0,0,4,a0,B.f,a1,!1)
a.y=a1
a1.bK(0)
for(a1=a.w,t=0;t<a1.length;++t){s=a1[t]
r=s.y
r===$&&A.c()
if((r&2)!==0)continue
r=s.w
r===$&&A.c()
q=r/255
p=s.r
o=s.cx
r=s.a
r.toString
n=r
m=0
for(;;){r=s.f
r===$&&A.c()
if(!(m<r))break
r=s.a
r.toString
l=r+m
k=s.b
r=n>=0
j=0
for(;;){i=s.e
i===$&&A.c()
if(!(j<i))break
i=o.a
h=i==null?a0:i.R(j,m,a0)
if(h==null)h=new A.L()
g=B.b.j(h.gu())
f=B.b.j(h.gB())
e=B.b.j(h.gA())
d=B.b.j(h.gv())
k.toString
if(k>=0&&k<a.a&&r&&n<a.b){i=s.b
i.toString
c=a.y.a
b=c==null?a0:c.R(i+j,l,a0)
if(b==null)b=new A.L()
a.im(B.b.j(b.gu()),B.b.j(b.gB()),B.b.j(b.gA()),B.b.j(b.gv()),g,f,e,d,p,q,b)}++j;++k}++m;++n}}a1=a.y
a1.toString
return a1},
im(a,b,c,d,e,f,g,h,i,j,k){var t,s,r,q,p,o=h/255*j
switch(i){case 1885434739:t=d
s=c
r=b
q=a
break
case 1852797549:t=h
s=g
r=f
q=e
break
case 1684632435:t=h
s=g
r=f
q=e
break
case 1684107883:q=Math.min(a,e)
r=Math.min(b,f)
s=Math.min(c,g)
t=h
break
case 1836411936:q=B.a.k(a*e,8)
r=B.a.k(b*f,8)
s=B.a.k(c*g,8)
t=h
break
case 1768188278:q=A.k9(a,e)
r=A.k9(b,f)
s=A.k9(c,g)
t=h
break
case 1818391150:q=A.kb(a,e)
r=A.kb(b,f)
s=A.kb(c,g)
t=h
break
case 1684751212:t=h
s=g
r=f
q=e
break
case 1818850405:q=Math.max(a,e)
r=Math.max(b,f)
s=Math.max(c,g)
t=h
break
case 1935897198:q=A.my(a,e)
r=A.my(b,f)
s=A.my(c,g)
t=h
break
case 1684633120:q=A.ka(a,e)
r=A.ka(b,f)
s=A.ka(c,g)
t=h
break
case 1818518631:q=e+a>255?255:a+e
r=f+b>255?255:b+f
s=g+c>255?255:c+g
t=h
break
case 1818706796:t=h
s=g
r=f
q=e
break
case 1870030194:q=A.mw(a,e,d,h)
r=A.mw(b,f,d,h)
s=A.mw(c,g,d,h)
t=h
break
case 1934387572:q=A.mz(a,e)
r=A.mz(b,f)
s=A.mz(c,g)
t=h
break
case 1749838196:q=A.mu(a,e)
r=A.mu(b,f)
s=A.mu(c,g)
t=h
break
case 1984719220:q=A.mA(a,e)
r=A.mA(b,f)
s=A.mA(c,g)
t=h
break
case 1816947060:q=A.mv(a,e)
r=A.mv(b,f)
s=A.mv(c,g)
t=h
break
case 1884055924:q=A.mx(a,e)
r=A.mx(b,f)
s=A.mx(c,g)
t=h
break
case 1749903736:q=e<255-a?0:255
r=f<255-b?0:255
s=g<255-c?0:255
t=h
break
case 1684629094:q=Math.abs(e-a)
r=Math.abs(f-b)
s=Math.abs(g-c)
t=h
break
case 1936553316:q=A.mt(a,e)
r=A.mt(b,f)
s=A.mt(c,g)
t=h
break
case 1718842722:t=h
s=g
r=f
q=e
break
case 1717856630:t=h
s=g
r=f
q=e
break
case 1752524064:t=h
s=g
r=f
q=e
break
case 1935766560:t=h
s=g
r=f
q=e
break
case 1668246642:t=h
s=g
r=f
q=e
break
case 1819634976:t=h
s=g
r=f
q=e
break
default:t=h
s=g
r=f
q=e}p=1-o
k.su(B.b.j(a*p+q*o))
k.sB(B.b.j(b*p+r*o))
k.sA(B.b.j(c*p+s*o))
k.sv(B.b.j(d*p+t*o))},
kl(){var t,s,r=this,q=r.as
q===$&&A.c()
r.c=q.l()
q=r.as.n()
r.d=q
if(q!==1){r.c=0
return}t=r.as.a9(6)
for(s=0;s<6;++s)if(J.d(t.a,t.d+s)!==0){r.c=0
return}r.e=r.as.n()
r.b=r.as.l()
r.a=r.as.l()
r.f=r.as.n()
q=r.as.n()
if(!(q<8))return A.a(B.c7,q)
r.r=B.c7[q]},
kD(){var t,s,r,q,p,o=this,n=o.ax
n.d=n.b
for(n=o.z;t=o.ax,t.d<t.c;){s=t.l()
r=o.ax.n()
t=o.ax
q=J.d(t.a,t.d++)
o.ax.am(q)
if((q&1)===0)++o.ax.d
q=o.ax.l()
t=o.ax
p=t.au(q)
t.d=t.d+(p.c-p.d)
if((q&1)===1)++o.ax.d
if(s===943868237)n.i(0,r,new A.hN())}},
kE(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.ay
d.d=d.b
t=d.l()
if((t&1)!==0)++t
s=e.ay.a9(t)
d=e.w
B.c.bK(d)
if(t>0){r=s.n()
q=$.at()
q.$flags&2&&A.b(q)
q[0]=r
r=$.aE()
if(0>=r.length)return A.a(r,0)
p=r[0]
if(p<0)p=-p
for(r=u.N,q=u.mi,o=u.l,n=u.na,m=0;m<p;++m){l=new A.hQ(A.E(r,q),A.j([],o),A.j([],n))
l.i9(s)
B.c.D(d,l)}}r=e.CW
k=new A.hC(r,"Animation frames")
j=e.f===16?2:1
q=e.a
o=e.b
n=e.e
n===$&&A.c()
i=q*o*n*j
for(q=d.length,h=0;h<d.length;d.length===q||(0,A.J)(d),++h){l=d[h]
o=l.e
o===$&&A.c()
n=l.f
n===$&&A.c()
A.as(o,n,r,!0)
k.fM(0,l.e,l.f)
n=l.e
o=l.f
g=l.as
g===$&&A.c()
i+=n*o*g.length*j}if(i>Math.max(128*e.at,16777216))throw A.f(A.m("PSD data is too small for its size"))
for(m=0;m<d.length;++m)d[m].m2(s,e)
t=e.ay.l()
f=e.ay.a9(t)
if(t>0){f.n()
f.n()
f.n()
f.n()
f.n()
f.n()
f.F()}},
kG(){var t,s,r,q,p,o,n=this,m=n.ch
m.d=m.b
t=m.n()
if(t===1){m=n.b
s=n.e
s===$&&A.c()
r=m*s
q=new Uint16Array(r)
for(p=0;p<r;++p)q[p]=n.ch.n()}else q=null
n.x=u.W.a(A.j([],u.Y))
p=0
for(;;){m=n.e
m===$&&A.c()
if(!(p<m))break
m=n.x
s=n.ch
s.toString
o=p===3?-1:p
o=new A.cS(o)
o.hj(s,n.a,n.b,n.f,t,q,p)
B.c.D(m,o);++p}n.y=A.ok(n.r,n.f,n.a,n.b,n.x)},
$iM:1}
A.hN.prototype={}
A.hQ.prototype={
i9(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a3.l(),a2=$.T()
a2.$flags&2&&A.b(a2)
a2[0]=a1
a1=$.aa()
if(0>=a1.length)return A.a(a1,0)
a0.a=a1[0]
a2[0]=a3.l()
a0.b=a1[0]
a2[0]=a3.l()
a0.c=a1[0]
a2[0]=a3.l()
a1=a1[0]
a0.d=a1
a2=a0.b
a2.toString
a0.e=a1-a2
a2=a0.c
a1=a0.a
a1.toString
a0.f=a2-a1
a0.as=u.W.a(A.j([],u.Y))
t=a3.n()
for(s=0;s<t;++s){a1=a3.n()
a2=$.at()
a2.$flags&2&&A.b(a2)
a2[0]=a1
a1=$.aE()
if(0>=a1.length)return A.a(a1,0)
r=a1[0]
a3.l()
B.c.D(a0.as,new A.cS(r))}q=a3.l()
if(q!==943868237)throw A.f(A.m("Invalid PSD layer signature: "+B.a.dG(q,16)))
a0.r=a3.l()
a0.w=a3.F()
a3.F()
a0.y=a3.F()
if(a3.F()!==0)throw A.f(A.m("Invalid PSD layer data"))
p=a3.l()
o=a3.a9(p)
if(p>0){p=o.l()
if(p>0){n=o.a9(p)
a1=n.d
n.l()
n.l()
n.l()
n.l()
n.F()
n.F()
if(n.c-a1===20)n.d+=2
else{n.F()
n.F()
n.l()
n.l()
n.l()
n.l()}}p=o.l()
if(p>0)new A.k4().i7(o.a9(p))
p=o.F()
o.am(p)
m=4-B.a.T(p,4)-1
if(m>0)o.d+=m
for(a1=o.c,a2=a0.ay,l=a0.cy,k=u.t,j=u.dM;o.d<a1;){q=o.l()
if(q!==943868237)throw A.f(A.m("PSD invalid signature for layer additional data: "+B.a.dG(q,16)))
i=o.am(4)
p=o.l()
h=o.au(p)
g=o.d+(h.c-h.d)
o.d=g
if((p&1)===1)o.d=g+1
a2.i(0,i,A.rl(i,h))
if(i==="lrFX"){f=A.w(j.a(a2.h(0,"lrFX")).b,null,0)
f.n()
e=f.n()
for(d=0;d<e;++d){f.am(4)
c=f.am(4)
b=f.l()
if(c==="dsdw"){a=new A.hL()
B.c.D(l,a)
a.a=f.l()
f.l()
f.l()
f.l()
f.l()
a.sbX(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
f.am(8)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
a.sc_(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))}else if(c==="isdw"){a=new A.hP()
B.c.D(l,a)
a.a=f.l()
f.l()
f.l()
f.l()
f.l()
a.sbX(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
f.am(8)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
a.sc_(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))}else if(c==="oglw"){a=new A.hS()
B.c.D(l,a)
a.a=f.l()
f.l()
f.l()
a.sbX(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
f.am(8)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
if(a.a===2)a.sc_(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))}else if(c==="iglw"){a=new A.hO()
B.c.D(l,a)
a.a=f.l()
f.l()
f.l()
a.sbX(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
f.am(8)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
if(a.a===2){J.d(f.a,f.d++)
a.sc_(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))}}else if(c==="bevl"){a=new A.hK()
B.c.D(l,a)
a.a=f.l()
f.l()
f.l()
f.l()
f.am(8)
f.am(8)
a.slO(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
a.shH(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
J.d(f.a,f.d++)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
J.d(f.a,f.d++)
if(a.a===2){a.sm8(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
a.sm9(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))}}else if(c==="sofi"){a=new A.hT()
B.c.D(l,a)
a.a=f.l()
f.am(4)
a.sbX(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))
J.d(f.a,f.d++)
J.d(f.a,f.d++)
a.sc_(A.j([f.n(),f.n(),f.n(),f.n(),f.n()],k))}else f.d+=b}}}}},
m2(a,b){var t,s,r,q,p,o=this,n=0
for(;;){t=o.as
t===$&&A.c()
if(!(n<t.length))break
t=t[n]
s=o.e
s===$&&A.c()
r=o.f
r===$&&A.c()
t.m5(a,s,r,b.f);++n}s=b.r
r=b.f
q=o.e
q===$&&A.c()
p=o.f
p===$&&A.c()
o.cx=A.ok(s,r,q,p,t)}}
A.dH.prototype={}
A.k5.prototype={
aN(a){var t,s
try{t=A.oj(a,null).c
return t===943870035}catch(s){return!1}},
b2(a,b){return A.P(new A.k7(this,a,b),u.H)},
kj(a,b){if(this.aD(a)==null)return null
return this.av(b)},
aD(a){return A.P(new A.k8(this,a),u._)},
kk(a){var t=A.oj(a,this.b)
if(t.c!==943870035)return this.a=null
return this.a=t},
av(a){return A.P(new A.k6(this,a),u.H)}}
A.k7.prototype={
$0(){return this.a.kj(this.b,this.c)},
$S:1}
A.k8.prototype={
$0(){return this.a.kk(this.b)},
$S:4}
A.k6.prototype={
$0(){var t=this.a.a
return t==null?null:t.lz()},
$S:1}
A.hU.prototype={}
A.dJ.prototype={}
A.az.prototype={
an(a,b){var t=this
return new A.az(t.a+b.a,t.b+b.b,t.c+b.c,t.d+b.d)}}
A.dI.prototype={$iM:1,
gW(){return this.a},
gN(){return this.b}}
A.cT.prototype={$iM:1,
gN(){return this.f},
gW(){return this.r}}
A.f1.prototype={$iM:1,
gW(){return this.a},
gN(){return this.b}}
A.b4.prototype={
scS(a){var t=this.a,s=this.b+1
t.$flags&2&&A.b(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a},
d4(){var t,s=this.e,r=this.d
if(s){t=r>>>9
if(!(t<32))return A.a(B.v,t)
return new A.dJ(B.v[t],B.v[r>>>4&31],B.A[r&15])}else return new A.dJ(B.A[r>>>7&15],B.A[r>>>3&15],B.ao[r&7])},
d6(){var t,s=this.e,r=this.d
if(s){t=r>>>9
if(!(t<32))return A.a(B.v,t)
return new A.az(B.v[t],B.v[r>>>4&31],B.A[r&15],255)}else return new A.az(B.A[r>>>7&15],B.A[r>>>3&15],B.ao[r&7],B.ao[r>>>11&7])},
d5(){var t,s=this.r,r=this.f
if(s){t=r>>>10
if(!(t<32))return A.a(B.v,t)
return new A.dJ(B.v[t],B.v[r>>>5&31],B.v[r&31])}else return new A.dJ(B.A[r>>>8&15],B.A[r>>>4&15],B.A[r&15])},
d7(){var t,s=this.r,r=this.f
if(s){t=r>>>10
if(!(t<32))return A.a(B.v,t)
return new A.az(B.v[t],B.v[r>>>5&31],B.v[r&31],255)}else return new A.az(B.A[r>>>8&15],B.A[r>>>4&15],B.A[r&15],B.ao[r>>>12&7])},
cH(){var t=this,s=t.c?1:0,r=t.d,q=t.e?1:0,p=t.f,o=t.r?1:0
return(s|(r&16383)<<1|q<<15|(p&32767)<<16|o<<31)>>>0},
bJ(){var t,s=this,r=s.a,q=s.b+1
if(!(q<r.length))return A.a(r,q)
t=r[q]
s.c=(t&1)===1
s.scS(s.cH())
s.d=t>>>1&16383
s.scS(s.cH())
s.e=(t>>>15&1)===1
s.scS(s.cH())
s.f=t>>>16&32767
s.scS(s.cH())
s.r=(t>>>31&1)===1
s.scS(s.cH())}}
A.kc.prototype={
aN(a){var t,s
try{t=this.aD(a)
return t!=null}catch(s){return!1}},
aD(a){return A.P(new A.kf(this,a),u._)},
kX(a){var t,s=this,r=a.length,q=r-(r>>>1&1431655765)>>>0
q=(q&858993459)+(q>>>2&858993459)
if((q+(q>>>4)>>>0&252645135)*16843009>>>0>>>24===1){t=s.iN(a)
if(t!=null){s.a=a
return s.b=t}}t=s.j3(a)
if(t!=null){s.a=a
return s.b=t}t=s.j1(a)
if(t!=null){s.a=a
return s.b=t}return null},
j3(a){var t,s,r=A.x(a,!1,null,0)
if(r.c-r.d<52)return null
if(r.l()!==55727696)return null
t=A.j([0,0,0,0],u.t)
s=new A.cT(t)
r.l()
s.b=r.l()
B.c.i(t,0,r.F())
B.c.i(t,1,r.F())
B.c.i(t,2,r.F())
B.c.i(t,3,r.F())
r.l()
r.l()
s.f=r.l()
s.r=r.l()
r.l()
r.l()
r.l()
r.l()
s.Q=r.l()
return s},
j1(a){var t,s,r=A.x(a,!1,null,0)
if(r.l()!==52)return null
t=new A.dI()
t.b=r.l()
t.a=r.l()
r.l()
t.d=r.l()
r.l()
t.f=r.l()
r.l()
r.l()
r.l()
t.y=r.l()
s=r.l()
t.z=s
t.Q=r.l()
if(s!==559044176)return null
return t},
iN(a){var t,s,r,q,p,o,n=null,m=a.length,l=A.x(a,!1,n,0)
if(l.l()!==0)return n
t=new A.f1()
t.b=l.l()
t.a=l.l()
l.l()
l.l()
l.l()
l.l()
l.l()
l.l()
l.l()
s=l.l()
t.y=s
if(s===559044176)return n
r=0
q=8
if(!(m===32)){p=0
for(;;){if(!(p<10)){r=1
break}o=p<<1>>>0
if((B.a.O(64,o)&m)>>>0!==0){q=B.a.O(16,p)
r=1
break}if((B.a.O(128,o)&m)>>>0!==0){q=B.a.O(16,p)
break}++p}if(p===10)return n}if((r+1)*2===4)return n
t.b=t.a=q
return t},
av(a){return A.P(new A.kd(this,a),u.H)},
iX(a){var t,s,r=this,q=r.b
if(q==null||r.a==null)return null
A.as(q.gW(),r.b.gN(),r.c,!1)
q=r.b
if(q instanceof A.f1){q=q.a
t=r.b.gN()
s=r.a
s.toString
return r.dU(q,t,s)}else if(q instanceof A.dI){q=r.a
q.toString
return r.j0(q)}else if(q instanceof A.cT){q=r.a
q.toString
return r.j2(q)}return null},
b2(a,b){return A.P(new A.ke(this,a,b),u.H)},
ko(a,b){if(this.aD(a)==null)return null
return this.av(b)},
j0(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=a.length
if(f<52||h.b==null)return g
t=h.b
t.toString
u.fF.a(t)
s=A.x(a,!1,g,0)
s.d+=52
r=t.Q
if(r<1)r=(t.d&4096)!==0?6:1
if(r!==1)return g
q=t.a
p=t.b
if(q*p*t.f/8>f-52)return g
switch(t.d&255){case 16:o=A.a_(g,g,B.f,0,B.j,p,g,0,4,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
m=J.d(s.a,s.d++)
l=J.d(s.a,s.d++)
n.su(l&240)
n.sB((l&15)<<4)
n.sA(m&240)
n.sv((m&15)<<4)}return o
case 17:o=A.a_(g,g,B.f,0,B.j,p,g,0,4,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
k=s.n()
j=(k&1)!==0?255:0
n.su(k>>>8&248)
n.sB(k>>>3&248)
n.sA((k&62)<<2)
n.sv(j)}return o
case 18:o=A.a_(g,g,B.f,0,B.j,p,g,0,4,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
n.su(J.d(s.a,s.d++))
n.sB(J.d(s.a,s.d++))
n.sA(J.d(s.a,s.d++))
n.sv(J.d(s.a,s.d++))}return o
case 19:o=A.a_(g,g,B.f,0,B.j,p,g,0,3,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
k=s.n()
n.su(k>>>8&248)
n.sB(k>>>3&252)
n.sA((k&31)<<3)}return o
case 20:o=A.a_(g,g,B.f,0,B.j,p,g,0,3,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
k=s.n()
n.su((k&31)<<3)
n.sB(k>>>2&248)
n.sA(k>>>7&248)}return o
case 21:o=A.a_(g,g,B.f,0,B.j,p,g,0,3,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
n.su(J.d(s.a,s.d++))
n.sB(J.d(s.a,s.d++))
n.sA(J.d(s.a,s.d++))}return o
case 22:o=A.a_(g,g,B.f,0,B.j,p,g,0,1,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();)t.gI().su(J.d(s.a,s.d++))
return o
case 23:o=A.a_(g,g,B.f,0,B.j,p,g,0,4,g,B.f,q,!1)
for(t=o.a,t=t.gG(t);t.E();){n=t.gI()
j=J.d(s.a,s.d++)
i=J.d(s.a,s.d++)
n.su(i)
n.sB(i)
n.sA(i)
n.sv(j)}return o
case 24:return g
case 25:return t.y===0?h.eZ(q,p,s.Y()):h.dU(q,p,s.Y())}return g},
j2(a){var t,s,r,q=this
if(!(q.b instanceof A.cT))return null
t=A.x(a,!1,null,0)
s=t.d+=52
r=u.gH.a(q.b)
t.d=s+r.Q
if(r.c[0]===0)switch(r.b){case 2:return q.eZ(r.r,r.f,t.Y())
case 3:return q.dU(r.r,r.f,t.Y())}return null},
eZ(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.a_(b5,b5,B.f,0,B.j,c6,b5,0,3,b5,B.f,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.aG(B.d.gt(c7),0,null),c0=new A.b4(b9),c1=new A.b4(J.aG(B.d.gt(c7),0,null)),c2=new A.b4(J.aG(B.d.gt(c7),0,null)),c3=new A.b4(J.aG(B.d.gt(c7),0,null)),c4=new A.b4(J.aG(B.d.gt(c7),0,null))
for(t=b9.length,s=0,r=0;s<b7;++s,r+=4)for(q=0,p=0;q<b7;++q,p+=4){c0.b=A.bH(q,s)<<1>>>0
c0.bJ()
o=c0.b
if(!(o<t))return A.a(b9,o)
n=b9[o]
m=c0.c?4:0
for(l=0,k=0;k<4;++k){j=(s+(k<2?-1:0)&b8)>>>0
i=(j+1&b8)>>>0
for(o=k+r,h=0;h<4;++h){g=(q+(h<2?-1:0)&b8)>>>0
f=(g+1&b8)>>>0
c1.b=A.bH(g,j)<<1>>>0
c1.bJ()
c2.b=A.bH(f,j)<<1>>>0
c2.bJ()
c3.b=A.bH(g,i)<<1>>>0
c3.bJ()
c4.b=A.bH(f,i)<<1>>>0
c4.bJ()
e=c1.d4()
if(!(l>=0&&l<16))return A.a(B.o,l)
d=B.o[l][0]
c=c2.d4()
b=B.o[l][1]
a=c3.d4()
a0=B.o[l][2]
a1=c4.d4()
a2=B.o[l][3]
a3=c1.d5()
a4=B.o[l][0]
a5=c2.d5()
a6=B.o[l][1]
a7=c3.d5()
a8=B.o[l][2]
a9=c4.d5()
b0=B.o[l][3]
b1=B.bT[m+n&3]
b2=b1[0]
b3=b1[1]
b4=b6.a
if(b4!=null)b4.aG(h+p,o,(e.a*d+c.a*b+a.a*a0+a1.a*a2)*b2+(a3.a*a4+a5.a*a6+a7.a*a8+a9.a*b0)*b3>>>7,(e.b*d+c.b*b+a.b*a0+a1.b*a2)*b2+(a3.b*a4+a5.b*a6+a7.b*a8+a9.b*b0)*b3>>>7,(e.c*d+c.c*b+a.c*a0+a1.c*a2)*b2+(a3.c*a4+a5.c*a6+a7.c*a8+a9.c*b0)*b3>>>7)
n=n>>>2;++l}}}return b6},
dU(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=A.a_(a3,a3,B.f,0,B.j,b4,a3,0,4,a3,B.f,b3,!1),a5=b3/4|0,a6=a5-1,a7=J.aG(B.d.gt(b5),0,null),a8=new A.b4(a7),a9=new A.b4(J.aG(B.d.gt(b5),0,null)),b0=new A.b4(J.aG(B.d.gt(b5),0,null)),b1=new A.b4(J.aG(B.d.gt(b5),0,null)),b2=new A.b4(J.aG(B.d.gt(b5),0,null))
for(t=a7.length,s=0,r=0;s<a5;++s,r+=4)for(q=0,p=0;q<a5;++q,p+=4){a8.b=A.bH(q,s)<<1>>>0
a8.bJ()
o=a8.b
if(!(o<t))return A.a(a7,o)
n=a7[o]
m=a8.c?4:0
for(l=0,k=0;k<4;++k){j=(s+(k<2?-1:0)&a6)>>>0
i=(j+1&a6)>>>0
for(o=k+r,h=0;h<4;++h){g=(q+(h<2?-1:0)&a6)>>>0
f=(g+1&a6)>>>0
a9.b=A.bH(g,j)<<1>>>0
a9.bJ()
b0.b=A.bH(f,j)<<1>>>0
b0.bJ()
b1.b=A.bH(g,i)<<1>>>0
b1.bJ()
b2.b=A.bH(f,i)<<1>>>0
b2.bJ()
e=a9.d6()
if(!(l>=0&&l<16))return A.a(B.o,l)
d=B.o[l][0]
c=b0.d6()
b=B.o[l][1]
b=new A.az(e.a*d,e.b*d,e.c*d,e.d*d).an(0,new A.az(c.a*b,c.b*b,c.c*b,c.d*b))
c=b1.d6()
d=B.o[l][2]
d=b.an(0,new A.az(c.a*d,c.b*d,c.c*d,c.d*d))
c=b2.d6()
b=B.o[l][3]
a=d.an(0,new A.az(c.a*b,c.b*b,c.c*b,c.d*b))
b=a9.d7()
c=B.o[l][0]
d=b0.d7()
e=B.o[l][1]
e=new A.az(b.a*c,b.b*c,b.c*c,b.d*c).an(0,new A.az(d.a*e,d.b*e,d.c*e,d.d*e))
d=b1.d7()
c=B.o[l][2]
c=e.an(0,new A.az(d.a*c,d.b*c,d.c*c,d.d*c))
d=b2.d7()
e=B.o[l][3]
a0=c.an(0,new A.az(d.a*e,d.b*e,d.c*e,d.d*e))
a1=B.bT[m+n&3]
e=a1[0]
d=a1[1]
c=a1[2]
b=a1[3]
a2=a4.a
if(a2!=null)a2.ao(h+p,o,a.a*e+a0.a*d>>>7,a.b*e+a0.b*d>>>7,a.c*e+a0.c*d>>>7,a.d*c+a0.d*b>>>7)
n=n>>>2;++l}}}return a4}}
A.kf.prototype={
$0(){return this.a.kX(this.b)},
$S:4}
A.kd.prototype={
$0(){return this.a.iX(this.b)},
$S:1}
A.ke.prototype={
$0(){return this.a.ko(this.b,this.c)},
$S:1}
A.f9.prototype={
bR(a){var t,s,r=this
if(a.c-a.d<18)return
r.a=a.F()
r.b=a.F()
t=a.F()
if(t<12){if(!(t>=0))return A.a(B.bQ,t)
s=B.bQ[t]}else s=B.ap
r.c=s
a.n()
r.e=a.n()
r.f=a.F()
a.n()
a.n()
r.x=a.n()
r.y=a.n()
r.z=a.F()
r.Q=a.F()},
hb(){var t=this,s=t.z
if(s!==8&&s!==16&&s!==24&&s!==32)return!1
s=t.c
if(s===B.N||s===B.O){if(t.e>256||t.b!==1)return!1
s=t.f
if(s!==16&&s!==24&&s!==32)return!1}else if(t.b===1)return!1
return!0},
$iM:1}
A.aA.prototype={
ab(){return"TgaImageType."+this.b}}
A.kj.prototype={
b2(a,b){return A.P(new A.kl(this,a,b),u.H)},
kZ(a,b){if(this.aD(a)==null)return null
return this.av(b)},
aD(a){return A.P(new A.km(this,a),u._)},
l0(a){var t,s,r,q,p=this
p.a=new A.f9(B.ap)
t=A.x(a,!1,null,0)
p.b=t
s=t.a9(18)
p.a.bR(s)
t=p.a
if(!t.hb()||t.x<1||t.y<1)return null
r=p.b
r.d+=t.a
q=t.c
if(q===B.N||q===B.O)t.as=r.a9(t.e*B.a.k(t.f,3)).Y()
t=p.a
t.ax=p.b.d
return t},
av(a){return A.P(new A.kk(this,a),u.H)},
l_(a){var t=this,s=t.a
if(s==null)return null
A.as(s.x,s.y,t.c,!1)
s=t.a.c
if(s===B.co)return t.eY()
else if(s===B.cn||s===B.O)return t.j5()
else if(s===B.N)return t.eY()
return null},
eT(a,b){var t,s,r,q,p,o,n,m=this,l=A.x(a,!1,null,0),k=m.a.f
if(k===16){k=m.b
k===$&&A.c()
t=k.n()
s=t>>>7&248
r=t>>>2&248
q=(t&31)<<3
p=(t&32768)!==0?0:255
for(o=0;o<m.a.e;++o){b.bI(o,s)
b.bH(o,r)
b.bG(o,q)
b.bF(o,p)}}else{n=k===32
for(o=0;o<m.a.e;++o){q=J.d(l.a,l.d++)
r=J.d(l.a,l.d++)
s=J.d(l.a,l.d++)
p=n?J.d(l.a,l.d++):255
b.bI(o,s)
b.bH(o,r)
b.bG(o,q)
b.bF(o,p)}}},
j5(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.a,c=d.z,b=c===16,a=b||c===32,a0=d.x,a1=d.y,a2=a?4:3
d=d.c
t=A.a_(e,e,B.f,0,B.j,a1,e,0,a2,e,B.f,a0,d===B.N||d===B.O)
d=t.a
if((d==null?e:d.gZ())!=null){d=f.a.as
d.toString
a0=t.a
a0=a0==null?e:a0.gZ()
a0.toString
f.eT(d,a0)}s=t.gW()
r=t.gN()-1
d=c===8
q=0
for(;;){a0=f.b
a0===$&&A.c()
a1=a0.d
if(!(a1<a0.c&&r>=0))break
a2=a0.a
a0.d=a1+1
p=J.d(a2,a1)
o=(p&127)+1
n=0
if((p&128)!==0)if(d){a0=f.b
m=J.d(a0.a,a0.d++)
for(l=0;l<o;++l){k=q+1
a0=t.a
if(a0!=null)a0.aQ(q,r,m)
if(k>=s){--r
if(r<0){q=n
break}q=0}else q=k}}else{a0=f.b
if(b){j=a0.n()
m=j>>>7&248
i=j>>>2&248
h=(j&31)<<3
g=(j&32768)!==0?0:255
for(l=0;l<o;++l){k=q+1
a0=t.a
if(a0!=null)a0.ao(q,r,m,i,h,g)
if(k>=s){--r
if(r<0){q=n
break}q=0}else q=k}}else{h=J.d(a0.a,a0.d++)
a0=f.b
i=J.d(a0.a,a0.d++)
a0=f.b
m=J.d(a0.a,a0.d++)
if(a){a0=f.b
g=J.d(a0.a,a0.d++)}else g=255
for(l=0;l<o;++l){k=q+1
a0=t.a
if(a0!=null)a0.ao(q,r,m,i,h,g)
if(k>=s){--r
if(r<0){q=n
break}q=0}else q=k}}}else if(d)for(l=0;l<o;++l){a0=f.b
m=J.d(a0.a,a0.d++)
k=q+1
a0=t.a
if(a0!=null)a0.aQ(q,r,m)
if(k>=s){--r
if(r<0){q=n
break}q=0}else q=k}else if(b)for(l=0;l<o;++l){j=f.b.n()
g=(j&32768)!==0?0:255
k=q+1
a0=t.a
if(a0!=null)a0.ao(q,r,j>>>7&248,j>>>2&248,(j&31)<<3,g)
a0=f.b
if(a0.d>=a0.c){q=k
break}if(k>=s){--r
if(r<0){q=n
break}q=0}else q=k}else for(l=0;l<o;++l){a0=f.b
h=J.d(a0.a,a0.d++)
a0=f.b
i=J.d(a0.a,a0.d++)
a0=f.b
m=J.d(a0.a,a0.d++)
if(a){a0=f.b
g=J.d(a0.a,a0.d++)}else g=255
k=q+1
a0=t.a
if(a0!=null)a0.ao(q,r,m,i,h,g)
if(k>=s){--r
if(r<0){q=n
break}q=0}else q=k}if(q>=s){--r
if(r<0)break
q=0}}return t},
eY(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c=e.b
c===$&&A.c()
t=e.a
c.d=t.ax
s=t.z
c=s===16
r=!0
if(!c)if(s!==32){q=t.c
if(q===B.N||q===B.O){q=t.f
q=q===16||q===32}else q=!1
r=q}q=t.x
p=t.y
o=r?4:3
t=t.c
n=A.a_(d,d,B.f,0,B.j,p,d,0,o,d,B.f,q,t===B.N||t===B.O)
t=e.a
q=t.c
if(q===B.N||q===B.O){t=t.as
t.toString
q=n.a
q=q==null?d:q.gZ()
q.toString
e.eT(t,q)}if(s===8)for(m=n.gN()-1;m>=0;--m){l=0
for(;;){c=n.a
c=c==null?d:c.a
if(!(l<(c==null?0:c)))break
c=e.b
k=J.d(c.a,c.d++)
c=n.a
if(c!=null)c.aQ(l,m,k);++l}}else if(c)for(m=n.gN()-1;m>=0;--m){l=0
for(;;){c=n.a
c=c==null?d:c.a
if(!(l<(c==null?0:c)))break
j=e.b.n()
i=(j&32768)!==0?0:255
c=n.a
if(c!=null)c.ao(l,m,j>>>7&248,j>>>2&248,(j&31)<<3,i);++l}}else for(m=n.gN()-1;m>=0;--m){l=0
for(;;){c=n.a
c=c==null?d:c.a
if(!(l<(c==null?0:c)))break
c=e.b
h=J.d(c.a,c.d++)
c=e.b
g=J.d(c.a,c.d++)
c=e.b
f=J.d(c.a,c.d++)
if(r){c=e.b
i=J.d(c.a,c.d++)}else i=255
c=n.a
if(c!=null)c.ao(l,m,f,g,h,i);++l}}return n}}
A.kl.prototype={
$0(){return this.a.kZ(this.b,this.c)},
$S:1}
A.km.prototype={
$0(){return this.a.l0(this.b)},
$S:4}
A.kk.prototype={
$0(){return this.a.l_(this.b)},
$S:1}
A.kn.prototype={
al(a){var t,s,r,q,p,o=this
if(a===0)return 0
if(o.c===0){o.c=8
o.b=o.a.F()}for(t=o.a,s=0;r=o.c,a>r;){q=B.a.U(s,r)
p=o.b
if(!(r>=0&&r<9))return A.a(B.H,r)
s=q+(p&B.H[r])
a-=r
o.c=8
o.b=J.d(t.a,t.d++)}if(a>0){if(r===0){o.c=8
o.b=t.F()}t=B.a.U(s,a)
r=o.b
q=o.c-a
r=B.a.aC(r,q)
if(!(a<9))return A.a(B.H,a)
s=t+(r&B.H[a])
o.c=q}return s}}
A.i_.prototype={
H(a){var t=this,s=t.a,r=$.m8().h(0,s)
if(r!=null)return r.a+": "+t.b.H(0)+" "+t.c
return"<"+s+">: "+t.b.H(0)+" "+t.c},
bt(){var t,s,r,q,p,o,n=this,m=n.e
if(m!=null)return m
m=n.f
t=n.d
m.d=t
s=n.c
r=n.b
q=r!==B.e
if(q){p=r.a
if(!(p<14))return A.a(B.u,p)
p=B.u[p]}else p=0
if(s*p>m.c-t)throw A.f(A.m("Invalid TIFF tag "+n.a+" count: "+s))
if(q){t=r.a
if(!(t<14))return A.a(B.u,t)
t=B.u[t]}else t=0
o=m.a9(s*t)
switch(r.a){case 1:return n.e=new A.bg(new Uint8Array(A.p(o.a9(s).Y())))
case 2:return n.e=new A.cr(s===0?"":o.am(s-1))
case 7:return n.e=new A.bg(new Uint8Array(A.p(o.a9(s).Y())))
case 3:return n.e=A.nJ(o,s)
case 4:return n.e=A.nE(o,s)
case 5:return n.e=A.nF(o,s)
case 11:return n.e=A.nK(o,s)
case 12:return n.e=A.nD(o,s)
case 6:return n.e=new A.bu(new Int8Array(A.p(J.m9(B.d.gt(o.Y()),0,s))))
case 8:return n.e=A.nI(o,s)
case 9:return n.e=A.nG(o,s)
case 10:return n.e=A.nH(o,s)
case 13:case 0:return null}}}
A.ks.prototype={
lv(a,b,c,d){var t,s,r,q=this
q.r=b
q.x=q.w=0
t=B.a.S(q.a+7,8)
for(s=0,r=0;r<d;++r){q.dS(a,s,c)
s+=t}},
dS(a,b,c){var t,s,r,q,p,o,n,m,l=this
l.d=0
for(t=l.a,s=!0;c<t;){while(s){r=l.c7(10)
if(!(r<1024))return A.a(B.ak,r)
q=B.ak[r]
p=B.a.k(q,1)&15
if(p===12){r=(r<<2&12|l.b8(2))>>>0
if(!(r<16))return A.a(B.L,r)
q=B.L[r]
o=B.a.k(q,1)
c+=B.a.k(q,4)&4095
l.aF(4-(o&7))}else if(p===0)throw A.f(A.m("TIFFFaxDecoder0"))
else if(p===15)throw A.f(A.m("TIFFFaxDecoder1"))
else{c+=B.a.k(q,5)&2047
l.aF(10-p)
if((q&1)===0){B.c.i(l.f,l.d++,c)
s=!1}}}if(c===t){if(l.z===2)if(l.w!==0){t=l.x
t.toString
l.x=t+1
l.w=0}break}while(!s){r=l.b8(4)
if(!(r<16))return A.a(B.ac,r)
q=B.ac[r]
n=q>>>5&2047
m=!0
if(n===100){r=l.c7(9)
if(!(r<512))return A.a(B.af,r)
q=B.af[r]
p=B.a.k(q,1)&15
n=B.a.k(q,5)&2047
if(p===12){l.aF(5)
r=l.b8(4)
if(!(r<16))return A.a(B.L,r)
q=B.L[r]
o=B.a.k(q,1)
n=B.a.k(q,4)&4095
l.bk(a,b,c,n)
c+=n
l.aF(4-(o&7))}else if(p===15)throw A.f(A.m("TIFFFaxDecoder2"))
else{l.bk(a,b,c,n)
c+=n
l.aF(9-p)
if((q&1)===0){B.c.i(l.f,l.d++,c)
s=m}}}else{if(n===200){r=l.b8(2)
if(!(r<4))return A.a(B.ab,r)
q=B.ab[r]
n=q>>>5&2047
l.bk(a,b,c,n)
c+=n
l.aF(2-(q>>>1&15))
B.c.i(l.f,l.d++,c)}else{l.bk(a,b,c,n)
c+=n
l.aF(4-(q>>>1&15))
B.c.i(l.f,l.d++,c)}s=m}}if(c===t){if(l.z===2)if(l.w!==0){t=l.x
t.toString
l.x=t+1
l.w=0}break}}B.c.i(l.f,l.d++,c)},
lw(a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
a.r=a1
a.z=3
a.x=a.w=0
t=a.a
s=B.a.S(t+7,8)
r=A.O(2,null,!1,u.I)
a.at=a4&1
a.as=a4>>>2&1
if(a.fk()!==1)throw A.f(A.m("TIFFFaxDecoder3"))
a.dS(a0,0,a2)
for(q=s,p=1;p<a3;++p){if(a.fk()===0){o=a.e
a.e=a.f
a.f=o
a.y=0
n=a2
m=-1
l=!0
k=0
for(;;){n.toString
if(!(n<t))break
a.f7(m,l,r)
j=r[0]
i=r[1]
h=a.b8(7)
if(!(h<128))return A.a(B.ai,h)
h=B.ai[h]&255
g=h>>>3&15
f=h&7
if(g===0){if(!l){i.toString
a.bk(a0,q,n,i-n)}a.aF(7-f)
n=i
m=n}else if(g===1){a.aF(7-f)
e=k+1
d=e+1
if(l){n+=a.dj()
B.c.i(a.f,k,n)
c=a.di()
a.bk(a0,q,n,c)
n+=c
B.c.i(a.f,e,n)}else{c=a.di()
a.bk(a0,q,n,c)
n+=c
B.c.i(a.f,k,n)
n+=a.dj()
B.c.i(a.f,e,n)}k=d
m=n}else{if(g<=8){j.toString
b=j+(g-5)
e=k+1
B.c.i(a.f,k,b)
l=!l
if(l)a.bk(a0,q,n,b-n)
a.aF(7-f)}else throw A.f(A.m("TIFFFaxDecoder4"))
n=b
k=e
m=n}}B.c.i(a.f,k,n)
a.d=k+1}else a.dS(a0,q,a2)
q+=s}},
lC(a4,a5,a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
a3.r=a5
a3.z=4
a3.x=a3.w=0
t=a3.a
s=B.a.S(t+7,8)
r=A.O(2,null,!1,u.I)
q=a3.f
a3.d=0
a3.d=1
B.c.i(q,0,t)
B.c.i(q,a3.d++,t)
for(p=0,o=0;o<a7;++o){n=a3.e
a3.e=a3.f
a3.f=n
a3.y=0
m=a6
l=-1
k=!0
j=0
for(;;){m.toString
if(!(m<t))break
a3.f7(l,k,r)
i=r[0]
h=r[1]
g=a3.b8(7)
if(!(g<128))return A.a(B.ai,g)
g=B.ai[g]&255
f=g>>>3&15
e=g&7
if(f===0){if(!k){h.toString
a3.bk(a4,p,m,h-m)}a3.aF(7-e)
m=h
l=m}else if(f===1){a3.aF(7-e)
d=j+1
c=d+1
if(k){m+=a3.dj()
B.c.i(n,j,m)
b=a3.di()
a3.bk(a4,p,m,b)
m+=b
B.c.i(n,d,m)}else{b=a3.di()
a3.bk(a4,p,m,b)
m+=b
B.c.i(n,j,m)
m+=a3.dj()
B.c.i(n,d,m)}j=c
l=m}else if(f<=8){i.toString
a=i+(f-5)
d=j+1
B.c.i(n,j,a)
k=!k
if(k)a3.bk(a4,p,m,a-m)
a3.aF(7-e)
m=a
j=d
l=m}else if(f===11){if(a3.b8(3)!==7)throw A.f(A.m("TIFFFaxDecoder5"))
for(a0=0,a1=!1;!a1;k=a2){while(a3.b8(1)!==1)++a0
if(a0>5){a0-=6
if(!k&&a0>0){d=j+1
B.c.i(n,j,m)
j=d}m+=a0
if(a0>0)k=!0
a2=a3.b8(1)===0
if(a2){if(!k){d=j+1
B.c.i(n,j,m)
j=d}}else if(k){d=j+1
B.c.i(n,j,m)
j=d}k=a2
a1=!0}a2=a0===5
if(a2){if(!k){d=j+1
B.c.i(n,j,m)
j=d}m+=a0}else{m+=a0
d=j+1
B.c.i(n,j,m)
a3.bk(a4,p,m,1);++m
j=d}}}else throw A.f(A.m("TIFFFaxDecoder5 "+f))}B.c.i(n,j,m)
a3.d=j+1
p+=s}},
dj(){var t,s,r,q,p,o,n=this
for(t=0,s=!0;s;){r=n.c7(10)
if(!(r<1024))return A.a(B.ak,r)
q=B.ak[r]
p=B.a.k(q,1)&15
if(p===12){r=(r<<2&12|n.b8(2))>>>0
if(!(r<16))return A.a(B.L,r)
q=B.L[r]
o=B.a.k(q,1)
t+=B.a.k(q,4)&4095
n.aF(4-(o&7))}else if(p===0)throw A.f(A.m("TIFFFaxDecoder0"))
else if(p===15)throw A.f(A.m("TIFFFaxDecoder1"))
else{t+=B.a.k(q,5)&2047
n.aF(10-p)
if((q&1)===0)s=!1}}return t},
di(){var t,s,r,q,p,o,n,m=this
for(t=0,s=!1;!s;){r=m.b8(4)
if(!(r<16))return A.a(B.ac,r)
q=B.ac[r]
p=q>>>5&2047
if(p===100){r=m.c7(9)
if(!(r<512))return A.a(B.af,r)
q=B.af[r]
o=B.a.k(q,1)&15
n=B.a.k(q,5)
if(o===12){m.aF(5)
r=m.b8(4)
if(!(r<16))return A.a(B.L,r)
q=B.L[r]
n=B.a.k(q,1)
t+=B.a.k(q,4)&4095
m.aF(4-(n&7))}else if(o===15)throw A.f(A.m("TIFFFaxDecoder2"))
else{t+=n&2047
m.aF(9-o)
if((q&1)===0)s=!0}}else{if(p===200){r=m.b8(2)
if(!(r<4))return A.a(B.ab,r)
q=B.ab[r]
t+=q>>>5&2047
m.aF(2-(q>>>1&15))}else{t+=p
m.aF(4-(q>>>1&15))}s=!0}}return t},
fk(){var t,s,r=this,q="TIFFFaxDecoder8",p=r.as
if(p===0){if(r.c7(12)!==1)throw A.f(A.m("TIFFFaxDecoder6"))}else if(p===1){p=r.w
p.toString
t=8-p
if(r.c7(t)!==0)throw A.f(A.m(q))
if(t<4)if(r.c7(8)!==0)throw A.f(A.m(q))
while(s=r.c7(8),s!==1)if(s!==0)throw A.f(A.m(q))}if(r.at===0)return 1
else return r.b8(1)},
f7(a,b,c){var t,s,r,q,p,o,n=this
u.dW.a(c)
t=n.e
s=n.d
r=n.y
q=r>0?r-1:0
q=b?(q&4294967294)>>>0:(q|1)>>>0
for(r=t.length,p=q;p<s;p+=2){if(!(p<r))return A.a(t,p)
o=t[p]
o.toString
a.toString
if(o>a){n.y=p
B.c.i(c,0,o)
break}}o=p+1
if(o<s){if(!(o<r))return A.a(t,o)
B.c.i(c,1,t[o])}},
bk(a,b,c,d){var t,s,r,q,p,o=8*b+A.l(c),n=o+d,m=B.a.k(o,3),l=o&7
if(l>0){t=B.a.U(1,7-l)
s=J.d(a.a,a.d+m)
for(;;){if(!(t>0&&o<n))break
s=(s|t)>>>0
t=t>>>1;++o}a.i(0,m,s)}m=B.a.k(o,3)
for(r=n-7;o<r;m=q){q=m+1
J.Z(a.a,a.d+m,255)
o+=8}while(o<n){m=B.a.k(o,3)
r=J.d(a.a,a.d+m)
p=B.a.U(1,7-(o&7))
J.Z(a.a,a.d+m,(r|p)>>>0);++o}},
c7(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.r
f===$&&A.c()
t=f.d
s=f.c-t-1
r=g.x
q=g.c
p=0
o=0
if(q===1){r.toString
n=J.d(f.a,t+r)
if(!(r===s)){f=r+1
t=g.r
q=t.a
t=t.d
if(f===s)p=J.d(q,t+f)
else{p=J.d(q,t+f)
f=g.r
o=J.d(f.a,f.d+(r+2))}}}else if(q===2){r.toString
n=B.a1[J.d(f.a,t+r)&255]
if(!(r===s)){f=r+1
t=g.r
q=t.a
t=t.d
if(f===s)p=B.a1[J.d(q,t+f)&255]
else{p=B.a1[J.d(q,t+f)&255]
f=g.r
o=B.a1[J.d(f.a,f.d+(r+2))&255]}}}else throw A.f(A.m("TIFFFaxDecoder7"))
f=g.w
f.toString
m=8-f
l=a-m
if(l>8){k=l-8
j=8}else{j=l
k=0}f=g.x
f.toString
f=g.x=f+1
if(!(m>=0&&m<9))return A.a(B.H,m)
i=B.a.U(n&B.H[m],l)
if(!(j>=0))return A.a(B.a_,j)
h=B.a.a2(p&B.a_[j],8-j)
if(k!==0){h=B.a.U(h,k)
if(!(k<9))return A.a(B.a_,k)
h|=B.a.a2(o&B.a_[k],8-k)
g.x=f+1
g.w=k}else if(j===8){g.w=0
g.x=f+1}else g.w=j
return(i|h)>>>0},
b8(a){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.r
i===$&&A.c()
t=i.d
s=i.c-t-1
r=j.x
q=j.c
p=0
if(q===1){r.toString
o=J.d(i.a,t+r)
if(!(r===s)){i=j.r
p=J.d(i.a,i.d+(r+1))}}else if(q===2){r.toString
o=B.a1[J.d(i.a,t+r)&255]
if(!(r===s)){i=j.r
p=B.a1[J.d(i.a,i.d+(r+1))&255]}}else throw A.f(A.m("TIFFFaxDecoder7"))
i=j.w
i.toString
n=8-i
m=a-n
l=n-a
if(l>=0){if(!(n>=0&&n<9))return A.a(B.H,n)
k=B.a.a2(o&B.H[n],l)
i+=a
j.w=i
if(i===8){j.w=0
i=j.x
i.toString
j.x=i+1}}else{if(!(n>=0&&n<9))return A.a(B.H,n)
k=B.a.U(o&B.H[n],-l)
if(!(m>=0&&m<9))return A.a(B.a_,m)
k=(k|B.a.a2(p&B.a_[m],8-m))>>>0
i=j.x
i.toString
j.x=i+1
j.w=m}return k},
aF(a){var t,s=this,r=s.w
r.toString
t=r-a
if(t<0){r=s.x
r.toString
s.x=r-1
s.w=8+t}else s.w=t}}
A.i0.prototype={
ia(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c=A.w(a,d,0),b=a.n()
for(t=e.a,s=0;s<b;++s){r=a.n()
q=a.n()
p=a.l()
if(q>13){a.d+=4
continue}o=B.bM[q]
if(p*B.u[q]>4)n=a.l()
else{n=a.d
a.d=n+4}m=new A.i_(r,o,p,n,c)
t.i(0,r,m)
if(r===256){l=m.bt()
l=l==null?d:l.j(0)
e.b=l==null?0:l}else if(r===257){l=m.bt()
l=l==null?d:l.j(0)
e.c=l==null?0:l}else if(r===262){k=m.bt()
j=k==null?d:k.j(0)
if(j==null)j=17
if(j<17){if(!(j>=0))return A.a(B.bH,j)
e.d=B.bH[j]}else e.d=B.aP}else if(r===259){l=m.bt()
l=l==null?d:l.j(0)
e.e=l==null?0:l}else if(r===258){l=m.bt()
l=l==null?d:l.j(0)
e.f=l==null?0:l}else if(r===277){l=m.bt()
l=l==null?d:l.j(0)
e.r=l==null?0:l}else if(r===317){l=m.bt()
l=l==null?d:l.j(0)
e.Q=l==null?0:l}else if(r===339){l=m.bt()
k=l==null?d:l.j(0)
if(k==null)k=0
if(!(k>=0&&k<4))return A.a(B.bL,k)
e.x=B.bL[k]}else if(r===320){k=m.bt()
if(k!=null){l=J.q3(B.d.gt(k.bv()))
e.id=l
e.k1=0
l=l.length/3|0
e.k2=l
e.k3=l*2}}}l=e.id
i=l!=null
if(i&&e.d===B.aQ)e.r=1
if(e.b===0||e.c===0)return
if(i&&e.f===8){h=l.length
for(i=l.$flags|0,s=0;s<h;++s){g=l[s]
i&2&&A.b(l)
l[s]=g>>>8}}if(e.d===B.aO)e.z=!0
e.w=e.r
if(t.aa(324)){e.ay=e.cu(322)
e.ch=e.cu(323)
e.CW=e.dv(324)
e.cx=e.dv(325)}else{e.ay=e.du(322,e.b)
if(!t.aa(278))l=e.ch=e.du(323,e.c)
else{f=e.cu(278)
if(f===-1){l=e.c
e.ch=l}else{e.ch=f
l=f}}i=e.c
if(l>i)e.ch=i
e.CW=e.dv(273)
e.cx=e.dv(279)}l=e.b
i=e.ay
e.cy=B.a.a_(l+i-1,i)
i=e.c
l=e.ch
e.db=B.a.a_(i+l-1,l)
e.dy=e.du(266,1)
e.fr=e.cu(292)
e.fx=e.cu(293)
e.cu(338)
switch(e.d.a){case 0:case 1:t=e.f
if(t===1&&e.r===1)e.y=B.aN
else if(t===4&&e.r===1)e.y=B.ks
else if(B.a.T(t,8)===0){t=e.r
if(t===1)e.y=B.kt
else if(t===2)e.y=B.ku
else e.y=B.a7}break
case 2:if(B.a.T(e.f,8)===0){t=e.r
if(t===3)e.y=B.cp
else if(t===4)e.y=B.kw
else e.y=B.a7}break
case 3:t=!1
if(e.r===1)if(e.id!=null){t=e.f
t=t===4||t===8||t===16}if(t)e.y=B.kv
break
case 4:if(e.f===1&&e.r===1)e.y=B.aN
break
case 6:if(e.e===7&&e.f===8&&e.r===3)e.y=B.cp
else{if(t.aa(530)){k=t.h(0,530).bt()
e.as=k.j(0)
t=e.at=k.af(0,1)}else t=e.at=e.as=2
l=e.as
l===$&&A.c()
if(l*t===1)e.y=B.a7
else if(e.f===8&&e.r===3)e.y=B.kx}break
case 5:if(B.a.T(e.f,8)===0)e.y=B.a7
t=e.r
if(t===4)e.w=3
else if(t===5)e.w=4
break
default:if(B.a.T(e.f,8)===0)e.y=B.a7
break}},
cA(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=null,a=c.x,a0=a===B.a2,a1=a===B.h
a=c.f
if(a===1)t=B.y
else if(a===2)t=B.B
else{if(a===4)a=B.C
else if(a0&&a===16)a=B.E
else if(a0&&a===32)a=B.D
else if(a0&&a===64)a=B.I
else if(a1&&a===8)a=B.R
else if(a1&&a===16)a=B.S
else if(a1&&a===32)a=B.T
else if(a===16)a=B.n
else a=a===32?B.J:B.f
t=a}s=c.id!=null&&c.d===B.aQ
r=s?3:c.w
a=c.b
q=A.a_(b,b,t,0,B.j,c.c,b,0,r,b,t,a,s)
if(s){a=q.a
a=a==null?b:a.gZ()
a.toString
p=c.id
o=p.length
n=o/3|0
m=c.k1
m===$&&A.c()
l=c.k2
l===$&&A.c()
k=c.k3
k===$&&A.c()
for(j=k,i=l,h=m,g=0;g<n;++g,++h,++i,++j){if(j>=o)break
if(!(h<o))return A.a(p,h)
m=p[h]
if(!(i<o))return A.a(p,i)
a.bi(g,m,p[i],p[j])}}f=0
e=0
for(;;){a=c.db
a===$&&A.c()
if(!(f<a))break
d=0
for(;;){a=c.cy
a===$&&A.c()
if(!(d<a))break
c.j6(a2,q,d,f);++d;++e}++f}return q},
j6(b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null
if(b2.y===B.aN){b2.iS(b4,b5,b6,b7)
return}q=b2.cy
q===$&&A.c()
p=b7*q+b6
q=b2.CW
if(!(p>=0&&p<q.length))return A.a(q,p)
b4.d=q[p]
q=b2.ay
o=b6*q
n=b2.ch
m=b7*n
l=b2.cx
if(!(p<l.length))return A.a(l,p)
t=l[p]
k=q*n*b2.r
q=b2.f
n=q===16
if(n)k*=2
else if(q===32)k*=4
s=null
if(q===8||n||q===32||q===64){q=b2.e
if(q===1)s=b4
else if(q===5){s=A.x(new Uint8Array(k),!1,b3,0)
r=A.o1()
try{r.h6(A.w(b4,t,0),s.a)}catch(j){}if(b2.Q===2)for(i=0;i<b2.ch;++i){h=b2.r
q=b2.ay
g=h*(i*q+1)
f=q*h
for(;h<f;++h){q=s
n=J.d(q.a,q.d+g)
l=s
e=b2.r
e=J.d(l.a,l.d+(g-e))
J.Z(q.a,q.d+g,n+e);++g}}}else if(q===32773){s=A.x(new Uint8Array(k),!1,b3,0)
b2.eX(b4,k,s.a)}else if(q===32946||q===8){d=b4.ep(0,0,t)
q=b2.f
c=q<8?1:B.a.k(q+7,3)
s=A.x(A.iw(d,b2.ay*b2.ch*b2.r*c),!1,b3,0)}else if(q===6||q===7){d=b4.ep(0,0,t)
b=A.nS(b2.ay*b2.ch).cA(u.D.a(d))
if(b!=null)b2.jP(b,b5,o,m,b2.ay,b2.ch)
return}else throw A.f(A.m("Unsupported Compression Type: "+q))
a=A.j([0,0,0],u.t)
for(a0=m,a1=0;a1<b2.ch;++a1,++a0)for(a2=o,a3=0;a3<b2.ay;++a3,++a2){q=s
if(q.d>=q.c||a2>=b2.b||a0>=b2.c)break
q=b2.r
if(q===1){q=b2.x
if(q===B.a2){q=b2.f
if(q===32){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.cj()
if(0>=q.length)return A.a(q,0)
a4=q[0]}else if(q===64)a4=s.dE()
else if(q===16){q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
a4=n[q]}else a4=0
if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.aQ(a2,a0,a4)}}else{n=b2.f
if(n===8)if(q===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a4=q[0]}else{q=s
a4=J.d(q.a,q.d++)}else if(n===16)if(q===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a4=q[0]}else a4=s.n()
else if(n===32)if(q===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a4=q[0]}else a4=s.l()
else a4=0
if(b2.d===B.aO){q=b5.a
a5=q==null?b3:q.gL()
a4=(a5==null?0:a5)-a4}if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.aQ(a2,a0,a4)}}}else if(q===2){q=b2.f
if(q===8){if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a6=q[0]}else{q=s
a6=J.d(q.a,q.d++)}if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a7=q[0]}else{q=s
a7=J.d(q.a,q.d++)}}else if(q===16){if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a6=q[0]}else a6=s.n()
if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a7=q[0]}else a7=s.n()}else if(q===32){if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a6=q[0]}else a6=s.l()
if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a7=q[0]}else a7=s.l()}else{a6=0
a7=0}if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.ao(a2,a0,a6,0,0,a7)}}else if(q===3){q=b2.x
if(q===B.a2){q=b2.f
if(q===32){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.cj()
if(0>=q.length)return A.a(q,0)
a8=q[0]
n[0]=s.l()
a9=q[0]
n[0]=s.l()
b0=q[0]}else{a9=0
b0=0
if(q===64)a8=s.dE()
else if(q===16){q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
a8=n[q]
q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
a9=n[q]
q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
b0=n[q]}else a8=0}if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.aG(a2,a0,a8,a9,b0)}}else{n=b2.f
if(n===8){if(q===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a8=q[0]}else{q=s
a8=J.d(q.a,q.d++)}if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a9=q[0]}else{q=s
a9=J.d(q.a,q.d++)}if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
b0=q[0]}else{q=s
b0=J.d(q.a,q.d++)}}else if(n===16){if(q===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a8=q[0]}else a8=s.n()
if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a9=q[0]}else a9=s.n()
if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
b0=q[0]}else b0=s.n()}else if(n===32){if(q===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a8=q[0]}else a8=s.l()
if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a9=q[0]}else a9=s.l()
if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
b0=q[0]}else b0=s.l()}else{a8=0
a9=0
b0=0}if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.aG(a2,a0,a8,a9,b0)}}}else if(q>=4)if(b2.x===B.a2){q=b2.f
if(q===32){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.cj()
if(0>=q.length)return A.a(q,0)
a8=q[0]
n[0]=s.l()
a9=q[0]
n[0]=s.l()
b0=q[0]
n[0]=s.l()
b1=q[0]}else{a9=0
b0=0
b1=0
if(q===64)a8=s.dE()
else if(q===16){q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
a8=n[q]
q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
a9=n[q]
q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
b0=n[q]
q=s.n()
n=$.N
n=n!=null?n:A.Q()
if(!(q<n.length))return A.a(n,q)
b1=n[q]}else a8=0}if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.ao(a2,a0,a8,a9,b0,b1)}}else{q=b5.a
a7=q==null?b3:q.gL()
if(a7==null)a7=0
q=b2.f
if(q===8){if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a8=q[0]}else{q=s
a8=J.d(q.a,q.d++)}if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a9=q[0]}else{q=s
a9=J.d(q.a,q.d++)}if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
b0=q[0]}else{q=s
b0=J.d(q.a,q.d++)}if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
b1=q[0]}else{q=s
b1=J.d(q.a,q.d++)}if(b2.r===5)if(b2.x===B.h){q=s
q=J.d(q.a,q.d++)
n=$.au()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aF()
if(0>=q.length)return A.a(q,0)
a7=q[0]}else{q=s
a7=J.d(q.a,q.d++)}}else if(q===16){if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a8=q[0]}else a8=s.n()
if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a9=q[0]}else a9=s.n()
if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
b0=q[0]}else b0=s.n()
if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
b1=q[0]}else b1=s.n()
if(b2.r===5)if(b2.x===B.h){q=s.n()
n=$.at()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aE()
if(0>=q.length)return A.a(q,0)
a7=q[0]}else a7=s.n()}else if(q===32){if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a8=q[0]}else a8=s.l()
if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a9=q[0]}else a9=s.l()
if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
b0=q[0]}else b0=s.l()
if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
b1=q[0]}else b1=s.l()
if(b2.r===5)if(b2.x===B.h){q=s.l()
n=$.T()
n.$flags&2&&A.b(n)
n[0]=q
q=$.aa()
if(0>=q.length)return A.a(q,0)
a7=q[0]}else a7=s.l()}else{a8=0
a9=0
b0=0
b1=0}if(b2.d===B.cq){A.p6(a8,a9,b0,b1,a)
a8=a[0]
a9=a[1]
b0=a[2]
b1=a7}if(a2<b2.b&&a0<b2.c){q=b5.a
if(q!=null)q.ao(a2,a0,a8,a9,b0,b1)}}}}else throw A.f(A.m("Unsupported bitsPerSample: "+q))},
jP(a,b,c,d,e,f){var t,s,r,q
for(t=0;t<f;++t)for(s=t+d,r=0;r<e;++r){q=a.a
q=q==null?null:q.R(r,t,null)
if(q==null)q=new A.L()
b.cl(r+c,s,q)}},
iS(a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=a1.cy
a3===$&&A.c()
s=a7*a3+a6
a3=a1.CW
if(!(s>=0&&s<a3.length))return A.a(a3,s)
a4.d=a3[s]
a3=a1.ay
r=a6*a3
q=a1.ch
p=a7*q
o=a1.cx
if(!(s<o.length))return A.a(o,s)
n=o[s]
t=null
o=a1.e
if(o===32773){m=B.a.T(a3,8)===0?B.a.S(a3,8)*q:(B.a.S(a3,8)+1)*q
t=A.x(new Uint8Array(a3*q),!1,a2,0)
a1.eX(a4,m,t.a)}else if(o===5){t=A.x(new Uint8Array(a3*q),!1,a2,0)
A.o1().h6(A.w(a4,n,0),t.a)
if(a1.Q===2)for(l=0;l<a1.c;++l){k=a1.r
j=k*(l*a1.b+1)
for(;k<a1.b*a1.r;++k){a3=t
q=J.d(a3.a,a3.d+j)
o=t
i=a1.r
i=J.d(o.a,o.d+(j-i))
J.Z(a3.a,a3.d+j,q+i);++j}}}else if(o===2){t=A.x(new Uint8Array(a3*q),!1,a2,0)
try{A.mD(a1.dy,a1.ay,a1.ch).lv(t,a4,0,a1.ch)}catch(h){}}else if(o===3){t=A.x(new Uint8Array(a3*q),!1,a2,0)
try{A.mD(a1.dy,a1.ay,a1.ch).lw(t,a4,0,a1.ch,a1.fr)}catch(h){}}else if(o===4){t=A.x(new Uint8Array(a3*q),!1,a2,0)
try{A.mD(a1.dy,a1.ay,a1.ch).lC(t,a4,0,a1.ch,a1.fx)}catch(h){}}else if(o===8||o===32946)t=A.x(A.iw(a4.ep(0,0,n),B.a.k(a1.ay+7,3)*a1.ch),!1,a2,0)
else if(o===1)t=a4
else throw A.f(A.m("Unsupported Compression Type: "+o))
g=new A.kn(t)
f=a5.gL()
a3=a1.z
e=a3?f:0
d=a3?0:f
for(c=p,b=0;b<a1.ch;++b,++c){for(a=r,a0=0;a0<a1.ay;++a0,++a){a3=a5.a
q=a3==null
o=q?a2:a3.b
if(c<(o==null?0:o)){a3=q?a2:a3.a
a3=a>=(a3==null?0:a3)}else a3=!0
if(a3)break
a3=g.al(1)
q=a5.a
if(a3===0){if(q!=null)q.aG(a,c,e,0,0)}else if(q!=null)q.aG(a,c,d,0,0)}g.c=0}},
eX(a,b,c){var t,s,r,q,p,o,n,m,l,k
u.L.a(c)
for(t=J.bc(c),s=0,r=0;r<b;){q=s+1
p=J.d(a.a,a.d+s)
o=$.au()
o.$flags&2&&A.b(o)
o[0]=p
p=$.aF()
if(0>=p.length)return A.a(p,0)
n=p[0]
if(n>=0&&n<=127)for(p=n+1,s=q,m=0;m<p;++m,r=l,s=q){l=r+1
q=s+1
t.i(c,r,J.d(a.a,a.d+s))}else{p=n<=-1&&n>=-127
s=q+1
if(p){k=J.d(a.a,a.d+q)
for(p=-n+1,m=0;m<p;++m,r=l){l=r+1
t.i(c,r,k)}}}}},
du(a,b){var t=this.a
if(!t.aa(a))return b
t=t.h(0,a).bt()
t=t==null?null:t.j(0)
return t==null?0:t},
cu(a){return this.du(a,0)},
dv(a){var t,s=this.a
if(!s.aa(a))return null
t=s.h(0,a)
s=t.bt()
s.toString
return A.o0(t.c,s.gbS(s),u.p)}}
A.cV.prototype={
ab(){return"TiffFormat."+this.b}}
A.ae.prototype={
ab(){return"TiffPhotometricType."+this.b}}
A.b6.prototype={
ab(){return"TiffImageType."+this.b}}
A.i1.prototype={$iM:1}
A.jM.prototype={
h6(a,b){var t,s,r,q,p,o,n,m,l=this
u.L.a(b)
l.r=b
t=J.av(b)
l.w=0
s=u.D.a(a.a)
l.e=s
r=l.f=s.length
l.b=a.d
if(0>=r)return A.a(s,0)
if(s[0]===0){if(1>=r)return A.a(s,1)
s=s[1]===1}else s=!1
if(s)throw A.f(A.m("Invalid LZW Data"))
l.fe()
l.d=l.c=0
q=l.e2()
s=l.x
p=0
for(;;){if(!(q!==257&&l.w<t))break
if(q===256){l.fe()
q=l.e2()
l.as=0
if(q===257)break
J.Z(l.r,l.w++,q)
p=q}else{r=l.Q
r.toString
if(q<r){l.f9(q)
r=l.as
r===$&&A.c()
o=r-1
for(;o>=0;--o){r=l.r
n=l.w++
if(!(o<4096))return A.a(s,o)
J.Z(r,n,s[o])}r=l.as-1
if(!(r>=0&&r<4096))return A.a(s,r)
l.eF(p,s[r])}else{l.f9(p)
r=l.as
r===$&&A.c()
o=r-1
for(;o>=0;--o){r=l.r
n=l.w++
if(!(o<4096))return A.a(s,o)
J.Z(r,n,s[o])}r=l.r
n=l.w++
m=l.as-1
if(!(m>=0&&m<4096))return A.a(s,m)
J.Z(r,n,s[m])
m=l.as-1
if(!(m>=0&&m<4096))return A.a(s,m)
l.eF(p,s[m])}p=q}q=l.e2()}},
eF(a,b){var t,s=this,r=s.y
r===$&&A.c()
t=s.Q
t.toString
r.$flags&2&&A.b(r)
if(!(t<4096))return A.a(r,t)
r[t]=b
r=s.z
r===$&&A.c()
r.$flags&2&&A.b(r)
r[t]=a
t=s.Q=t+1
if(t===511)s.a=10
else if(t===1023)s.a=11
else if(t===2047)s.a=12},
f9(a){var t,s,r,q,p,o,n,m=this
m.as=0
t=m.x
m.as=1
s=m.y
s===$&&A.c()
if(!(a<4096))return A.a(s,a)
r=s[a]
t.$flags&2&&A.b(t)
t[0]=r
r=m.z
r===$&&A.c()
q=r[a]
for(p=1;q!==4098;p=o){o=p+1
m.as=o
if(!(q>=0&&q<4096))return A.a(s,q)
n=s[q]
if(!(p<4096))return A.a(t,p)
t[p]=n
q=r[q]}},
e2(){var t,s,r,q,p=this,o=p.b,n=p.f
n===$&&A.c()
if(o>=n)return 257
for(;t=p.d,s=p.a,t<s;o=q){if(o>=n)return 257
s=p.c
r=p.e
r===$&&A.c()
q=o+1
p.b=q
if(!(o>=0&&o<r.length))return A.a(r,o)
p.c=(s<<8>>>0)+r[o]>>>0
p.d=t+8}o=t-s
p.d=o
o=B.a.a2(p.c,o)
s-=9
if(!(s>=0&&s<4))return A.a(B.br,s)
return o&B.br[s]},
fe(){var t,s,r=this
r.y=new Uint8Array(4096)
t=new Uint32Array(4096)
r.z=t
B.m.a7(t,0,4096,4098)
for(t=r.y,s=0;s<256;++s){t.$flags&2&&A.b(t)
t[s]=s}r.a=9
r.Q=258}}
A.ko.prototype={
av(a){return A.P(new A.kp(this,a),u.H)},
l2(a){var t,s,r=this.a
if(r==null)return null
r=r.f
if(!(a<r.length))return A.a(r,a)
t=r[a]
r=this.d
A.as(t.b,t.c,r,!1)
A.as(t.ay,t.ch,r,!1)
A.mT(t.b,t.c,t.r,r)
A.mT(t.ay,t.ch,t.r,r)
r=this.c
r===$&&A.c()
s=t.cA(r)
return s},
b2(a,b){return A.P(new A.kq(this,a,b),u.H)},
l1(a,b){var t,s=this,r=null,q=A.x(a,!1,r,0)
s.c=q
q=s.a=s.ky(q)
if(q==null)return r
t=q.f.length
if(b>=t)throw A.f(A.aj(b,0,t-1,r,r))
return s.av(b)},
fm(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=A.j([],u.fZ),f=new A.i1(g),e=a.c
if(e-a.d<8)return h
r=a.n()
if(r!==18761&&r!==19789)return h
if(r===19789)a.e=!0
else a.e=!1
q=a.n()
f.d=q
if(q!==42)return h
p=a.l()
o=A.w(a,h,0)
o.d=p
t=o
q=u.p
n=A.mq(q)
m=u.e8
for(;;){if(!(p!==0&&p<e&&g.length<1024&&n.D(0,p)))break
s=null
try{l=new A.i0(A.E(q,m),B.aP,B.aM,B.ky)
l.ia(t)
s=l
k=s
if(!(k.b!==0&&k.c!==0))break}catch(j){break}B.c.D(g,s)
k=g.length
if(k===1){if(0>=k)return A.a(g,0)
i=g[0]
f.a=i.b
if(0>=k)return A.a(g,0)
f.b=i.c}if(b)break
p=t.l()
if(p!==0)t.d=p}return g.length!==0?f:h},
ky(a){return this.fm(a,!1)}}
A.kp.prototype={
$0(){return this.a.l2(this.b)},
$S:1}
A.kq.prototype={
$0(){return this.a.l1(this.b,this.c)},
$S:1}
A.kr.prototype={
cT(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="ifd0"
A.lH(a)
t=new A.bY(A.E(u.N,u.P))
if(a.e!=null)t.h(0,f).h5(a.gb3().h(0,f))
if(a.gb4())a=a.aL(B.f)
if(a.gaz()===1)s=1
else s=a.gaY()?3:2
r=a.gaz()
q=t.h(0,f)
q.i(0,"ImageWidth",a.gW())
q.i(0,"ImageHeight",a.gN())
q.i(0,"BitsPerSample",a.gaK())
q.i(0,"SampleFormat",this.jz(a).a)
q.i(0,"SamplesPerPixel",a.gaY()?1:r)
q.i(0,"Compression",1)
q.i(0,"PhotometricInterpretation",s)
q.i(0,"RowsPerStrip",a.gN())
q.i(0,"PlanarConfiguration",1)
q.i(0,"TileWidth",a.gW())
q.i(0,"TileLength",a.gN())
q.i(0,"StripByteCounts",a.gcZ(0))
q.i(0,"StripOffsets",new A.c4(a.Y()))
if(a.gaY()){p=a.a
o=p==null?null:p.gZ()
n=o.a
p=n*3
m=new Uint16Array(p)
for(l=0,k=0;l<3;++l)for(j=0;j<n;++j,k=i){i=k+1
h=B.b.j(o.b5(j,l))
if(!(k>=0&&k<p))return A.a(m,k)
m[k]=h<<8>>>0}q.i(0,"ColorMap",m)}g=A.ad(!1,a.gcZ(0)+8192)
t.aP(g)
return J.H(B.d.gt(g.c),0,g.a)},
jz(a){switch(a.gbc().a){case 0:return B.aM
case 1:return B.h
case 2:return B.a2}}}
A.kx.prototype={
ci(){var t,s=this.a,r=s.bu()
if((r&1)!==0)return!1
if((r>>>1&7)>3)return!1
if((r>>>4&1)===0)return!1
this.f.d=r>>>5
if(s.bu()!==2752925)return!1
t=this.b
t.a=s.n()&16383
t.b=s.n()&16383
return!0},
bY(){var t,s,r,q,p=this,o=null
if(!p.jx())return o
t=p.b
s=t.a
p.d=A.a_(o,o,B.f,0,B.j,t.b,o,0,4,o,B.f,s,!1)
p.jI()
if(!p.jY())return o
s=t.w
if(s.length!==0){r=A.x(new A.aw(s),!1,o,0)
s=p.d
s.toString
s.e=A.nu(r)}q=t.r
if(q!=null)p.d.c=new A.c1("ICC_PROFILE",B.X,q)
return p.d},
jx(){var t,s,r,q,p=this
if(!p.ci())return!1
p.fr=A.ta()
for(t=p.dy,s=0;s<4;++s){r=new Int32Array(2)
q=new Int32Array(2)
B.c.i(t,s,new A.ia(r,q,new Int32Array(2)))}p.y=p.Q=0
t=p.b
r=t.a
p.z=r
t=t.b
p.as=t
p.at=r+15>>>4
p.ax=t+15>>>4
p.k1=0
t=p.a
r=p.f
q=r.d
q===$&&A.c()
q=A.or(t.au(q))
p.c=q
t.d+=r.d
q.a3(1)
p.c.a3(1)
p.k7(p.x,p.fr)
p.jX()
if(!p.k_(t))return!1
p.k5()
p.c.a3(1)
p.k0()
return!0},
k7(a,b){var t,s,r,q=this,p=q.c
p===$&&A.c()
p=p.a3(1)!==0
a.a=p
if(p){a.b=q.c.a3(1)!==0
if(q.c.a3(1)!==0){a.c=q.c.a3(1)!==0
for(p=a.d,t=0;t<4;++t){if(q.c.a3(1)!==0){s=q.c
r=s.a3(7)
s=s.a3(1)===1?-r:r}else s=0
p.$flags&2&&A.b(p)
p[t]=s}for(p=a.e,t=0;t<4;++t){if(q.c.a3(1)!==0){s=q.c
r=s.a3(6)
s=s.a3(1)===1?-r:r}else s=0
p.$flags&2&&A.b(p)
p[t]=s}}if(a.b)for(t=0;t<3;++t){p=b.a
s=q.c.a3(1)!==0?q.c.a3(8):255
p.$flags&2&&A.b(p)
p[t]=s}}else a.b=!1
return!0},
jX(){var t,s,r,q=this,p=q.w,o=q.c
o===$&&A.c()
p.a=o.a3(1)!==0
p.b=q.c.a3(6)
p.c=q.c.a3(3)
o=q.c.a3(1)!==0
p.d=o
if(o)if(q.c.a3(1)!==0){for(o=p.e,t=0;t<4;++t)if(q.c.a3(1)!==0){s=q.c
r=s.a3(6)
s=s.a3(1)===1?-r:r
o.$flags&2&&A.b(o)
o[t]=s}for(o=p.f,t=0;t<4;++t)if(q.c.a3(1)!==0){s=q.c
r=s.a3(6)
s=s.a3(1)===1?-r:r
o.$flags&2&&A.b(o)
o[t]=s}}if(p.b===0)o=0
else o=p.a?1:2
q.aM=o
return!0},
k_(a){var t,s,r,q,p,o,n,m=a.c-a.d,l=this.c
l===$&&A.c()
l=B.a.O(1,l.a3(2))
this.cy=l
t=l-1
s=t*3
if(m<s)return!1
for(l=this.db,r=0,q=0;q<t;++q,s=o){p=a.dd(3,r)
o=s+((J.d(p.a,p.d)|J.d(p.a,p.d+1)<<8|J.d(p.a,p.d+2)<<16)>>>0)
if(o>m)o=m
n=new A.fd(a.cm(o-s,s))
n.b=254
n.c=0
n.d=-8
B.c.i(l,q,n)
r+=3}B.c.i(l,t,A.or(a.cm(m-s,a.d-a.b+s)))
return s<m},
k5(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
f===$&&A.c()
t=f.a3(7)
s=g.c.a3(1)!==0?g.c.cD(4):0
r=g.c.a3(1)!==0?g.c.cD(4):0
q=g.c.a3(1)!==0?g.c.cD(4):0
p=g.c.a3(1)!==0?g.c.cD(4):0
o=g.c.a3(1)!==0?g.c.cD(4):0
n=g.x
for(f=g.dy,m=n.d,l=0;l<4;++l){if(n.a){k=m[l]
if(!n.c)k+=t}else{if(l>0){j=f[0]
if(!(l>=0&&l<4))return A.a(f,l)
f[l]=j
continue}k=t}i=f[l]
j=i.a
h=k+s
if(h<0)h=0
else if(h>127)h=127
h=B.aE[h]
j.$flags&2&&A.b(j)
j[0]=h
if(k<0)h=0
else h=k>127?127:k
j[1]=B.aF[h]
h=i.b
j=k+r
if(j<0)j=0
else if(j>127)j=127
j=B.aE[j]
h.$flags&2&&A.b(h)
h[0]=j*2
j=k+q
if(j<0)j=0
else if(j>127)j=127
h[1]=B.aF[j]*101581>>>16
if(h[1]<8)h[1]=8
j=i.c
h=k+p
if(h<0)h=0
else if(h>117)h=117
h=B.aE[h]
j.$flags&2&&A.b(j)
j[0]=h
h=k+o
if(h<0)h=0
else if(h>127)h=127
j[1]=B.aF[h]}},
k0(){var t,s,r,q,p,o,n=this,m=n.fr
for(t=0;t<4;++t)for(s=0;s<8;++s)for(r=0;r<3;++r)for(q=0;q<11;++q){p=n.c
p===$&&A.c()
o=p.ag(B.j1[t][s][r][q])!==0?n.c.a3(8):B.e6[t][s][r][q]
p=m.b
if(!(t<p.length))return A.a(p,t)
p=p[t]
if(!(s<p.length))return A.a(p,s)
p=p[s].a
if(!(r<p.length))return A.a(p,r)
p=p[r]
p.$flags&2&&A.b(p)
p[q]=o}p=n.c
p===$&&A.c()
p=p.a3(1)!==0
n.fx=p
if(p)n.fy=n.c.a3(8)},
kf(){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.aM
g.toString
if(g>0){t=h.w
for(g=t.e,s=t.f,r=h.x,q=r.e,p=0;p<4;++p){if(r.a){o=q[p]
if(!r.c){n=t.b
n.toString
o+=n}}else o=t.b
for(m=0;m<=1;++m){n=h.bO
n===$&&A.c()
if(!(p<n.length))return A.a(n,p)
l=n[p][m]
n=t.d
n===$&&A.c()
if(n){o.toString
k=o+g[0]
if(m!==0)k+=s[0]}else k=o
k.toString
if(k<0)k=0
else if(k>63)k=63
if(k>0){n=t.c
n===$&&A.c()
if(n>0){j=n>4?B.a.k(k,2):B.a.k(k,1)
i=9-n
if(j>i)j=i}else j=k
if(j<1)j=1
l.b=j
l.a=2*k+j
if(k>=40)n=2
else n=k>=15?1:0
l.d=n}else l.a=0
l.c=m!==0}}}},
jI(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b,d=e.at
if(d!=null)g.bZ=d
d=u.jz
t=J.ap(4,d)
for(s=u.by,r=0;r<4;++r)t[r]=A.j([new A.bN(),new A.bN()],s)
g.bO=u.mL.a(t)
s=g.at
s.toString
t=J.ap(s,u.ij)
for(q=0;q<s;++q){p=new Uint8Array(16)
o=new Uint8Array(8)
t[q]=new A.fk(p,o,new Uint8Array(8))}g.k2=u.f4.a(t)
g.ok=new Uint8Array(832)
s=g.at
s.toString
g.go=new Uint8Array(4*s)
p=g.p4=16*s
s=8*s
g.R8=s
o=g.aM
o.toString
if(!(o<3))return A.a(B.Y,o)
n=B.Y[o]
m=n*p
l=(n/2|0)*s
g.p1=A.x(new Uint8Array(16*p+m),!1,f,m)
s=g.R8
s.toString
g.p2=A.x(new Uint8Array(8*s+l),!1,f,l)
s=g.R8
s.toString
g.p3=A.x(new Uint8Array(8*s+l),!1,f,l)
s=e.a
g.RG=A.x(new Uint8Array(s),!1,f,0)
k=e.a+1>>>1
g.rx=A.x(new Uint8Array(k),!1,f,0)
g.ry=A.x(new Uint8Array(k),!1,f,0)
e=g.aM
e.toString
if(!(e<3))return A.a(B.Y,e)
j=B.Y[e]
if(e===2)g.ch=g.ay=0
else{e=B.a.S(g.y-j,16)
g.ay=e
s=B.a.S(g.Q-j,16)
g.ch=s
if(e<0)g.ay=0
if(s<0)g.ch=0}e=B.a.S(g.as+15+j,16)
g.cx=e
s=B.a.S(g.z+15+j,16)
g.CW=s
p=g.at
p.toString
if(s>p)g.CW=p
s=g.ax
s.toString
if(e>s)g.cx=s
i=p+1
t=J.ap(i,u.f_)
for(q=0;q<i;++q)t[q]=new A.fi()
g.k3=u.jt.a(t)
e=g.at
e.toString
t=J.ap(e,u.h2)
for(q=0;q<e;++q){s=new Int16Array(384)
t[q]=new A.fj(s,new Uint8Array(16))}g.bN=u.as.a(t)
e=g.at
e.toString
t=J.ap(e,u.nC)
for(q=0;q<e;++q)t[q]=new A.bN()
g.k4=d.a(t)
g.kf()
e=$.n3()
d=$.n4()
s=$.n5()
p=$.n6()
o=$.m4()
h=new Int32Array(16)
A.ry()
g.e=new A.kz(e,d,s,p,o,h)
return!0},
jY(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
f.y2=0
t=f.id
s=f.x
r=f.db
q=0
for(;;){p=f.cx
p.toString
if(!(q<p))break
p=f.cy
p===$&&A.c()
p=(q&p-1)>>>0
if(!(p>=0&&p<8))return A.a(r,p)
o=r[p]
for(;;){q=f.y1
p=f.at
p.toString
if(!(q<p))break
p=f.k3
p===$&&A.c()
n=p.length
if(0>=n)return A.a(p,0)
m=p[0]
l=1+q
if(!(l<n))return A.a(p,l)
k=p[l]
l=f.bN
l===$&&A.c()
if(!(q<l.length))return A.a(l,q)
j=l[q]
if(s.b){q=f.c
q===$&&A.c()
q=q.ag(f.fr.a[0])
p=f.c
n=f.fr
f.k1=q===0?p.ag(n.a[1]):2+p.ag(n.a[2])}q=f.fx
q===$&&A.c()
if(q){q=f.c
q===$&&A.c()
p=f.fy
p===$&&A.c()
i=q.ag(p)!==0}else i=!1
f.jZ()
if(!i)i=f.k6(k,o)
else{m.a=k.a=0
q=j.b
q===$&&A.c()
if(!q)m.b=k.b=0
j.f=j.e=0}q=f.aM
q.toString
if(q>0){q=f.bO
q===$&&A.c()
p=f.k1
p===$&&A.c()
if(!(p<q.length))return A.a(q,p)
p=q[p]
q=j.b
q===$&&A.c()
h=p[q?1:0]
p=f.k4
p===$&&A.c()
n=f.y1
if(!(n<p.length))return A.a(p,n)
n=p[n]
n.a=h.a
n.b=h.b
n.d=h.d
n.c=h.c||!i}++f.y1}q=f.k3
q===$&&A.c()
if(0>=q.length)return A.a(q,0)
q=q[0]
q.b=q.a=0
B.d.a7(t,0,4,0)
f.y1=0
f.kN()
q=f.aM
q.toString
g=!1
if(q>0){q=f.y2
p=f.ch
p===$&&A.c()
if(q>=p){p=f.cx
p.toString
p=q<=p
g=p}}if(!f.js(g))return!1
q=++f.y2}return!0},
kN(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.y2,b1=a8.ok
b1===$&&A.c()
t=A.x(b1,!1,a9,40)
s=A.x(b1,!1,a9,584)
r=A.x(b1,!1,a9,600)
q=a8.p1
q===$&&A.c()
p=u.D
o=p.a(q.a)
q=a8.p2
q===$&&A.c()
n=p.a(q.a)
q=a8.p3
q===$&&A.c()
m=p.a(q.a)
q=a8.p4
q.toString
p=a8.R8
p.toString
l=b0>0
k=b1.$flags|0
j=0
for(;;){i=a8.at
i.toString
if(!(j<i))break
i=a8.bN
i===$&&A.c()
if(!(j<i.length))return A.a(i,j)
h=i[j]
if(j>0){for(g=-1;g<16;++g){i=40+g*32
A.aB(b1,i-4,b1,i+12,4)}for(g=-1;g<8;++g){i=g*32
f=584+i
A.aB(b1,f-4,b1,f+4,4)
i=600+i
A.aB(b1,i-4,b1,i+4,4)}}else{for(g=0;g<16;++g){i=40+g*32-1
k&2&&A.b(b1)
if(!(i<832))return A.a(b1,i)
b1[i]=129}for(g=0;g<8;++g){i=g*32
f=584+i-1
k&2&&A.b(b1)
if(!(f<832))return A.a(b1,f)
b1[f]=129
i=600+i-1
if(!(i<832))return A.a(b1,i)
b1[i]=129}if(l){k&2&&A.b(b1)
b1[567]=129
b1[551]=129
b1[7]=129}}i=a8.k2
i===$&&A.c()
if(!(j<i.length))return A.a(i,j)
e=i[j]
d=h.a
c=h.e
if(l){A.aB(b1,8,e.a,0,16)
A.aB(b1,552,e.b,0,8)
A.aB(b1,568,e.c,0,8)}else if(j===0){B.d.a7(b1,7,28,127)
B.d.a7(b1,551,560,127)
B.d.a7(b1,567,576,127)}i=h.b
i===$&&A.c()
if(i){if(l){i=a8.at
i.toString
if(j>=i-1)B.d.a7(b1,24,28,e.a[15])
else{i=a8.k2
f=j+1
if(!(f<i.length))return A.a(i,f)
A.aB(b1,24,i[f].a,0,4)}}A.aB(b1,152,b1,24,4)
A.aB(b1,280,b1,24,4)
A.aB(b1,408,b1,24,4)
for(i=h.c,b=0;b<16;++b,c=c<<2>>>0){a=A.w(t,a9,B.c5[b])
f=i[b]
if(!(f<10))return A.a(B.bS,f)
B.bS[f].$1(a)
c.toString
f=b*16
a8.f_(c,new A.ah(d,f,Math.min(384,384),f,!1),a)}}else{i=A.ot(j,b0,h.c[0])
i.toString
if(!(i<7))return A.a(B.c4,i)
B.c4[i].$1(t)
if(c!==0)for(b=0;b<16;++b,c=c<<2>>>0){a=A.w(t,a9,B.c5[b])
c.toString
i=b*16
a8.f_(c,new A.ah(d,i,Math.min(384,384),i,!1),a)}}i=h.f
i===$&&A.c()
f=A.ot(j,b0,h.d)
f.toString
if(!(f<7))return A.a(B.aH,f)
B.aH[f].$1(s)
B.aH[f].$1(r)
f=Math.min(384,384)
a0=new A.ah(d,256,f,256,!1)
if((i&255)!==0){a1=a8.e
if((i&170)!==0){a1===$&&A.c()
a1.bT(a0,s)
a1.bT(A.w(a0,a9,16),A.w(s,a9,4))
a2=A.w(a0,a9,32)
a3=A.w(s,a9,128)
a1.bT(a2,a3)
a1.bT(A.w(a2,a9,16),A.w(a3,a9,4))}else{a1===$&&A.c()
a1.hq(a0,s)}}a4=new A.ah(d,320,f,320,!1)
i=i>>>8
if((i&255)!==0){f=a8.e
if((i&170)!==0){f===$&&A.c()
f.bT(a4,r)
f.bT(A.w(a4,a9,16),A.w(r,a9,4))
i=A.w(a4,a9,32)
a1=A.w(r,a9,128)
f.bT(i,a1)
f.bT(A.w(i,a9,16),A.w(a1,a9,4))}else{f===$&&A.c()
f.hq(a4,r)}}i=a8.ax
i.toString
if(b0<i-1){A.aB(e.a,0,b1,520,16)
A.aB(e.b,0,b1,808,8)
A.aB(e.c,0,b1,824,8)}a5=a8.p1.d+j*16
i=j*8
a6=a8.p2.d+i
a7=a8.p3.d+i
for(g=0;g<16;++g)A.aB(o,a5+g*q,b1,40+g*32,16)
for(g=0;g<8;++g){i=g*p
f=g*32
A.aB(n,a6+i,b1,584+f,8)
A.aB(m,a7+i,b1,600+f,8)}++j}},
f_(a,b,c){var t,s,r,q,p,o
switch(a>>>30){case 3:t=this.e
t===$&&A.c()
t.md(b,c,!1)
break
case 2:this.e===$&&A.c()
s=J.d(b.a,b.d)+4
r=A.kB(J.d(b.a,b.d+4),35468)
q=A.kB(J.d(b.a,b.d+4),85627)
p=A.kB(J.d(b.a,b.d+1),35468)
o=A.kB(J.d(b.a,b.d+1),85627)
A.kD(c,0,s+q,o,p)
A.kD(c,1,s+r,o,p)
A.kD(c,2,s-r,o,p)
A.kD(c,3,s-q,o,p)
break
case 1:t=this.e
t===$&&A.c()
t.d2(b,c)
break
default:break}},
jf(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.p4
e.toString
t=f.k4
t===$&&A.c()
if(!(a>=0&&a<t.length))return A.a(t,a)
s=t[a]
t=f.p1
t===$&&A.c()
r=u.D
q=r.a(t.a)
p=t.d+a*16
o=s.a
if(o===0)return
if(f.aM===1){if(a>0){t=f.e
t===$&&A.c()
t.es(q,p,e,o+4)}if(s.c){t=f.e
t===$&&A.c()
t.hJ(q,p,e,o)}if(b>0){t=f.e
t===$&&A.c()
t.eu(q,p,e,o+4)}if(s.c){t=f.e
t===$&&A.c()
t.hK(q,p,e,o)}}else{n=s.b
t=f.R8
t.toString
m=f.p2
m===$&&A.c()
l=r.a(m.a)
k=a*8
j=m.d+k
m=f.p3
m===$&&A.c()
i=r.a(m.a)
h=m.d+k
g=s.d
if(a>0){r=f.e
r===$&&A.c()
m=o+4
r.cr(q,p,1,e,16,m,n,g)
r.cr(l,j,1,t,8,m,n,g)
r.cr(i,h,1,t,8,m,n,g)}if(s.c){r=f.e
r===$&&A.c()
r.lN(q,p,e,o,n,g)
r.cq(l,j+4,1,t,8,o,n,g)
r.cq(i,h+4,1,t,8,o,n,g)}if(b>0){r=f.e
r===$&&A.c()
m=o+4
r.cr(q,p,e,1,16,m,n,g)
r.cr(l,j,t,1,8,m,n,g)
r.cr(i,h,t,1,8,m,n,g)}if(s.c){r=f.e
r===$&&A.c()
r.mg(q,p,e,o,n,g)
e=4*t
r.cq(l,j+e,t,1,8,o,n,g)
r.cq(i,h+e,t,1,8,o,n,g)}}},
jq(){var t,s=this,r=s.ay
r===$&&A.c()
t=r
for(;;){r=s.CW
r.toString
if(!(t<r))break
s.jf(t,s.y2);++t}},
js(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.aM
a0.toString
if(!(a0<3))return A.a(B.Y,a0)
t=B.Y[a0]
a0=b.p4
a0.toString
s=t*a0
a0=b.R8
a0.toString
r=(t/2|0)*a0
a0=b.p1
a0===$&&A.c()
q=-s
p=A.w(a0,a,q)
a0=b.p2
a0===$&&A.c()
o=-r
n=A.w(a0,a,o)
a0=b.p3
a0===$&&A.c()
m=A.w(a0,a,o)
l=b.y2
a0=b.cx
a0.toString
k=l*16
j=(l+1)*16
if(a1)b.jq()
if(l!==0){k-=t
b.to=A.w(p,a,0)
b.x1=A.w(n,a,0)
b.x2=A.w(m,a,0)}else{b.to=A.w(b.p1,a,0)
b.x1=A.w(b.p2,a,0)
b.x2=A.w(b.p3,a,0)}a0=l<a0-1
if(a0)j-=t
i=b.as
if(j>i)j=i
b.xr=null
if(b.bZ!=null&&k<j){h=b.xr=b.j7(k,j-k)
if(h==null)return!1}else h=a
g=b.Q
if(k<g){f=g-k
e=b.to
e===$&&A.c()
d=e.d
c=b.p4
c.toString
e.d=d+c*f
c=b.x1
c===$&&A.c()
d=c.d
e=b.R8
e.toString
e*=B.a.k(f,1)
c.d=d+e
d=b.x2
d===$&&A.c()
d.d+=e
if(h!=null)h.d=h.d+b.b.a*f
k=g}if(k<j){e=b.to
e===$&&A.c()
d=e.d
c=b.y
e.d=d+c
d=b.x1
d===$&&A.c()
e=c>>>1
d.d=d.d+e
d=b.x2
d===$&&A.c()
d.d+=e
if(h!=null)h.d+=c
b.km(k-g,b.z-c,j-k)}if(a0){a0=b.p1
h=b.p4
h.toString
a0.cB(q,s,p,16*h)
h=b.p2
q=b.R8
q.toString
h.cB(o,r,n,8*q)
q=b.p3
h=b.R8
h.toString
q.cB(o,r,m,8*h)}return!0},
km(a,b,c){if(b<=0||c<=0)return!1
this.jh(a,b,c)
this.jg(a,b,c)
return!0},
dP(a){var t
if((a&-4194304)>>>0===0)t=B.a.k(a,14)
else t=a<0?0:255
return t},
ca(a,b,c,d,e){var t,s,r,q
u.D.a(d)
t=19077*a
s=this.dP(t+26149*c+-3644112)
d.$flags&2&&A.b(d)
r=d.length
if(!(e>=0&&e<r))return A.a(d,e)
d[e]=s
s=e+1
q=this.dP(t-6419*b-13320*c+2229552)
if(!(s<r))return A.a(d,s)
d[s]=q
q=e+2
t=this.dP(t+33050*b+-4527440)
if(!(q<r))return A.a(d,q)
d[q]=t
t=e+3
if(!(t<r))return A.a(d,t)
d[t]=255},
dA(c1,c2,c3,c4,c5,c6,c7,c8,c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=null,a5=u.D,a6=a5.a(c1.a),a7=c1.d,a8=a5.a(c3.a),a9=c3.d,b0=a5.a(c4.a),b1=c4.d,b2=a5.a(c5.a),b3=c5.d,b4=a5.a(c6.a),b5=c6.d,b6=a5.a(c7.a),b7=c7.d,b8=c2==null,b9=b8?a4:a5.a(c2.a),c0=b8?a4:c2.d
if(c0==null)c0=0
b8=c8==null
t=b8?a4:a5.a(c8.a)
s=b8?a4:c8.d
if(s==null)s=0
a5=c9-1
r=B.a.k(a5,1)
b8=a8.length
if(!(a9>=0&&a9<b8))return A.a(a8,a9)
q=a8[a9]
p=b0.length
if(!(b1>=0&&b1<p))return A.a(b0,b1)
o=(q|b0[b1]<<16)>>>0
q=b2.length
if(!(b3>=0&&b3<q))return A.a(b2,b3)
n=b2[b3]
m=b4.length
if(!(b5>=0&&b5<m))return A.a(b4,b5)
l=(n|b4[b5]<<16)>>>0
k=3*o+l+131074>>>2
n=a6.length
if(!(a7>=0&&a7<n))return A.a(a6,a7)
a3.ca(a6[a7],k&255,k>>>16,b6,b7)
j=b9!=null
if(j){k=3*l+o+131074>>>2
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
i=b9[c0]
t.toString
a3.ca(i,k&255,k>>>16,t,s)}for(h=1;h<=r;++h,l=e,o=f){i=a9+h
if(!(i<b8))return A.a(a8,i)
i=a8[i]
g=b1+h
if(!(g<p))return A.a(b0,g)
f=(i|b0[g]<<16)>>>0
g=b3+h
if(!(g<q))return A.a(b2,g)
g=b2[g]
i=b5+h
if(!(i<m))return A.a(b4,i)
e=(g|b4[i]<<16)>>>0
d=o+f+l+e+524296
c=d+2*(f+l)>>>3
b=d+2*(o+e)>>>3
k=c+o>>>1
a=b+f>>>1
i=2*h
g=a7+i
a0=g-1
if(!(a0>=0&&a0<n))return A.a(a6,a0)
a1=(i-1)*4
a3.ca(a6[a0],k&255,k>>>16,b6,b7+a1)
if(!(g<n))return A.a(a6,g)
a0=i*4
a3.ca(a6[g],a&255,a>>>16,b6,b7+a0)
if(j){k=b+l>>>1
a=c+e>>>1
i=c0+i
g=i-1
a2=b9.length
if(!(g>=0&&g<a2))return A.a(b9,g)
g=b9[g]
t.toString
a3.ca(g,k&255,k>>>16,t,s+a1)
if(!(i>=0&&i<a2))return A.a(b9,i)
a3.ca(b9[i],a&255,a>>>16,t,s+a0)}}if((c9&1)===0){k=3*o+l+131074>>>2
b8=a7+c9-1
if(!(b8>=0&&b8<n))return A.a(a6,b8)
a5*=4
a3.ca(a6[b8],k&255,k>>>16,b6,b7+a5)
if(j){k=3*l+o+131074>>>2
b8=c0+c9-1
if(!(b8>=0&&b8<b9.length))return A.a(b9,b8)
b8=b9[b8]
t.toString
a3.ca(b8,k&255,k>>>16,t,s+a5)}}},
jg(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.xr
if(g==null)return
t=u.D.a(g.a)
s=g.d
if(a===0){r=c-1
q=a}else{q=a-1
s-=h.b.a
r=c}g=h.Q
p=h.as
if(g+a+c===p)r=p-g-q
o=h.d.Y()
n=h.d.gW()*4
for(g=h.b.a,p=t.length,m=o.$flags|0,l=0;l<r;++l){k=(l+q)*n+3
for(j=0;j<b;++j,k+=4){i=s+j
if(!(i>=0&&i<p))return A.a(t,i)
i=t[i]
m&2&&A.b(o)
if(!(k>=0&&k<o.length))return A.a(o,k)
o[k]=i}s+=g}},
jh(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=A.x(J.H(h.d.gt(0),0,null),!1,g,a*f.a*4),d=h.to
d===$&&A.c()
t=A.w(d,g,0)
d=h.x1
d===$&&A.c()
s=A.w(d,g,0)
d=h.x2
d===$&&A.c()
r=A.w(d,g,0)
q=a+c
p=B.a.k(b+1,1)
o=f.a*4
f=h.rx
f===$&&A.c()
n=A.w(f,g,0)
f=h.ry
f===$&&A.c()
m=A.w(f,g,0)
if(a===0){h.dA(t,g,s,r,s,r,e,g,b)
l=c}else{f=h.RG
f===$&&A.c()
h.dA(f,t,n,m,s,r,A.w(e,g,-o),e,b)
l=c+1}n.st(0,s.a)
m.st(0,r.a)
for(f=2*o,d=-o,k=a;k+=2,k<q;){n.d=s.d
m.d=r.d
j=s.d
i=h.R8
i.toString
s.d=j+i
r.d+=i
e.d+=f
i=t.d
j=h.p4
j.toString
t.d=i+2*j
h.dA(A.w(t,g,-j),t,n,m,s,r,A.w(e,g,d),e,b)}f=t.d
d=h.p4
d.toString
t.d=f+d
if(h.Q+q<h.as){f=h.RG
f===$&&A.c()
f.dC(0,b,t)
h.rx.dC(0,p,s)
h.ry.dC(0,p,r);--l}else if((q&1)===0)h.dA(t,g,s,r,s,r,A.w(e,g,o),g,b)
return l},
j7(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=k.b,i=j.a,h=j.b
if(a<0||b<=0||a+b>h)return null
if(a===0){j=i*h
k.aS=new Uint8Array(j)
t=k.bZ
s=new A.kV(t,i,h)
r=t.F()
q=s.d=r&3
s.e=B.a.k(r,2)&3
s.f=B.a.k(r,4)&3
s.r=B.a.k(r,6)&3
if(s.gaT())if(q===0){if(t.c-t.d<j)s.r=1}else if(q===1){p=new A.bQ(B.aq,A.j([],u.J))
p.a=i
p.b=h
j=A.j([],u.F)
q=A.j([],u.O)
o=new Uint32Array(2)
n=new A.i6(t,o)
o=n.e=J.H(B.m.gt(o),0,null)
m=t.F()
o.$flags&2&&A.b(o)
if(0>=o.length)return A.a(o,0)
o[0]=m
m=t.F()
o.$flags&2&&A.b(o)
if(1>=o.length)return A.a(o,1)
o[1]=m
m=t.F()
o.$flags&2&&A.b(o)
if(2>=o.length)return A.a(o,2)
o[2]=m
m=t.F()
o.$flags&2&&A.b(o)
if(3>=o.length)return A.a(o,3)
o[3]=m
m=t.F()
o.$flags&2&&A.b(o)
if(4>=o.length)return A.a(o,4)
o[4]=m
m=t.F()
o.$flags&2&&A.b(o)
if(5>=o.length)return A.a(o,5)
o[5]=m
m=t.F()
o.$flags&2&&A.b(o)
if(6>=o.length)return A.a(o,6)
o[6]=m
t=t.F()
o.$flags&2&&A.b(o)
if(7>=o.length)return A.a(o,7)
o[7]=t
n.b=!1
q=new A.hl(n,p,j,q)
q.dy=i
q.fr=h
s.x=q
q.cG(i,h,!0)
j=s.x
t=j.ch
q=t.length
if(q===1){if(0>=q)return A.a(t,0)
j=t[0].a===B.cs&&j.jO()}else j=!1
if(j){s.y=!0
j=s.x
t=j.c
l=t.a*t.b
j.db=0
t=B.a.T(l,4)
t=new Uint8Array(l+(4-t))
j.cy=t
j.cx=J.aG(B.d.gt(t),0,null)}else{s.y=!1
s.x.eG(i)}}else s.r=1
k.cj=s}j=k.cj
if(j!=null)if(!j.w){t=k.aS
t===$&&A.c()
if(!j.ei(a,b,t))return null}j=k.aS
j===$&&A.c()
return A.x(j,!1,null,a*i)},
k6(a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.fr.b,a3=a1.dy,a4=a1.k1
a4===$&&A.c()
if(!(a4<4))return A.a(a3,a4)
t=a3[a4]
a4=a1.bN
a4===$&&A.c()
a3=a1.y1
if(!(a3<a4.length))return A.a(a4,a3)
s=a4[a3]
r=A.x(s.a,!1,null,0)
a3=a1.k3
a3===$&&A.c()
if(0>=a3.length)return A.a(a3,0)
q=a3[0]
r.lX(0,r.c-r.d,0)
a3=s.b
a3===$&&A.c()
if(!a3){p=A.x(new Int16Array(16),!1,null,0)
a3=a5.b
a4=q.b
if(1>=a2.length)return A.a(a2,1)
o=a1.e1(a6,a2[1],a3+a4,t.b,0,p)
a5.b=q.b=o>0?1:0
if(o>1)a1.l3(p,r)
else{n=B.a.k(J.d(p.a,p.d)+3,3)
for(m=0;m<256;m+=16)J.Z(r.a,r.d+m,n)}l=a2[0]
k=1}else{if(3>=a2.length)return A.a(a2,3)
l=a2[3]
k=0}j=a5.a&15
i=q.a&15
for(h=0,g=0;g<4;++g){f=i&1
for(e=0,d=0;d<4;++d){o=a1.e1(a6,l,f+(j&1),t.a,k,r)
f=o>k?1:0
j=j>>>1|f<<7
a3=J.d(r.a,r.d)!==0?1:0
if(o>3)a3=3
else if(o>1)a3=2
e=e<<2|a3
r.d+=16}j=j>>>4
i=i>>>1|f<<7
h=(h<<8|e)>>>0}c=i>>>4
for(a3=a2.length,b=j,a=0,a0=0;a0<4;a0+=2){a4=4+a0
j=B.a.a5(a5.a,a4)
i=B.a.a5(q.a,a4)
for(e=0,g=0;g<2;++g){f=i&1
for(d=0;d<2;++d){if(2>=a3)return A.a(a2,2)
o=a1.e1(a6,a2[2],f+(j&1),t.c,0,r)
f=o>0?1:0
j=j>>>1|f<<3
a4=J.d(r.a,r.d)!==0?1:0
if(o>3)a4=3
else if(o>1)a4=2
e=(e<<2|a4)>>>0
r.d+=16}j=j>>>2
i=i>>>1|f<<5}a=(a|B.a.O(e,4*a0))>>>0
b=(b|B.a.O(j<<4>>>0,a0))>>>0
c=(c|B.a.O(i&240,a0))>>>0}a5.a=b
q.a=c
s.e=h
s.f=a
if((a&43690)===0)t.toString
return(h|a)>>>0===0},
l3(a,b){var t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
for(t=0;t<4;++t){s=12+t
r=J.d(a.a,a.d+t)+J.d(a.a,a.d+s)
q=4+t
p=8+t
o=J.d(a.a,a.d+q)+J.d(a.a,a.d+p)
n=J.d(a.a,a.d+q)-J.d(a.a,a.d+p)
m=J.d(a.a,a.d+t)-J.d(a.a,a.d+s)
if(!(t<16))return A.a(j,t)
j[t]=r+o
if(!(p<16))return A.a(j,p)
j[p]=r-o
j[q]=m+n
if(!(s<16))return A.a(j,s)
j[s]=m-n}for(l=0,t=0;t<4;++t){s=t*4
if(!(s<16))return A.a(j,s)
k=j[s]+3
q=3+s
if(!(q<16))return A.a(j,q)
q=j[q]
r=k+q
p=1+s
if(!(p<16))return A.a(j,p)
p=j[p]
s=2+s
if(!(s<16))return A.a(j,s)
s=j[s]
o=p+s
n=p-s
m=k-q
q=B.a.k(r+o,3)
J.Z(b.a,b.d+l,q)
q=B.a.k(m+n,3)
J.Z(b.a,b.d+(l+16),q)
q=B.a.k(r-o,3)
J.Z(b.a,b.d+(l+32),q)
q=B.a.k(m-n,3)
J.Z(b.a,b.d+(l+48),q)
l+=64}},
jy(a,b){var t,s,r,q,p,o,n
u.L.a(b)
if(a.ag(b[3])===0)t=a.ag(b[4])===0?2:3+a.ag(b[5])
else if(a.ag(b[6])===0)t=a.ag(b[7])===0?5+a.ag(159):7+2*a.ag(165)+a.ag(145)
else{s=a.ag(b[8])
r=9+s
if(!(r<11))return A.a(b,r)
q=2*s+a.ag(b[r])
if(!(q<4))return A.a(B.bu,q)
p=B.bu[q]
o=p.length
for(t=0,n=0;n<o;++n)t+=t+a.ag(p[n])
t+=3+B.a.O(8,q)}return t},
e1(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k
u.ac.a(b)
u.L.a(d)
t=b.length
if(!(e<t))return A.a(b,e)
s=b[e].a
if(!(c<s.length))return A.a(s,c)
r=s[c]
for(;e<16;e=q){if(a.ag(r[0])===0)return e
while(a.ag(r[1])===0){++e
if(!(e>=0&&e<17))return A.a(B.am,e)
s=B.am[e]
if(!(s<t))return A.a(b,s)
s=b[s].a
if(0>=s.length)return A.a(s,0)
r=s[0]
if(e===16)return 16}q=e+1
if(!(q>=0&&q<17))return A.a(B.am,q)
s=B.am[q]
if(!(s<t))return A.a(b,s)
p=b[s].a
s=p.length
if(a.ag(r[2])===0){if(1>=s)return A.a(p,1)
r=p[1]
o=1}else{o=this.jy(a,r)
if(2>=s)return A.a(p,2)
r=p[2]}if(!(e>=0&&e<16))return A.a(B.bN,e)
s=B.bN[e]
n=a.b
n===$&&A.c()
m=a.eK(B.a.k(n,1))
n=a.b
if(n>>>0!==n||n>=128)return A.a(B.aj,n)
l=B.aj[n]
a.b=B.bU[n]
n=a.d
n===$&&A.c()
a.d=n-l
n=m!==0?-o:o
k=d[e>0?1:0]
J.Z(f.a,f.d+s,n*k)}return 16},
jZ(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.y1,h=4*i,g=j.go,f=j.id,e=j.bN
e===$&&A.c()
if(!(i<e.length))return A.a(e,i)
t=e[i]
i=j.c
i===$&&A.c()
i=i.ag(145)===0
t.b=i
if(!i){if(j.c.ag(156)!==0)s=j.c.ag(128)!==0?1:3
else s=j.c.ag(163)!==0?2:0
i=t.c
i.$flags&2&&A.b(i)
i[0]=s
g.toString
B.d.a7(g,h,h+4,s)
B.d.a7(f,0,4,s)}else{r=t.c
for(q=0,p=0;p<4;++p,q=k){s=f[p]
for(o=0;o<4;++o){i=h+o
if(!(i<g.length))return A.a(g,i)
e=g[i]
if(!(e<10))return A.a(B.bP,e)
e=B.bP[e]
if(!(s>=0&&s<10))return A.a(e,s)
n=e[s]
m=j.c.ag(n[0])
if(!(m<18))return A.a(B.ah,m)
l=B.ah[m]
while(l>0){e=j.c
if(!(l<9))return A.a(n,l)
e=2*l+e.ag(n[l])
if(!(e>=0&&e<18))return A.a(B.ah,e)
l=B.ah[e]}s=-l
g.$flags&2&&A.b(g)
g[i]=s}k=q+4
g.toString
B.d.a4(r,q,k,g,h)
f.$flags&2&&A.b(f)
if(!(p<4))return A.a(f,p)
f[p]=s}}if(j.c.ag(142)===0)i=0
else if(j.c.ag(114)===0)i=2
else i=j.c.ag(183)!==0?1:3
t.d=i}}
A.fd.prototype={
a3(a){var t,s
for(t=0;s=a-1,a>0;a=s)t=(t|B.a.U(this.ag(128),s))>>>0
return t},
cD(a){var t=this.a3(a)
return this.a3(1)===1?-t:t},
ag(a){var t,s=this,r=s.b
r===$&&A.c()
t=s.eK(B.a.k(r*a,8))
if(s.b<=126)s.kT()
return t},
eK(a){var t,s,r,q,p,o=this,n=o.d
n===$&&A.c()
if(n<0){t=o.a
s=t.c
r=t.d
if(s-r>=1){q=t.F()
n=o.c
n===$&&A.c()
o.c=(q|n<<8)>>>0
n=o.d+8
o.d=n
p=n}else{if(r<s){n=t.F()
t=o.c
t===$&&A.c()
o.c=(n|t<<8)>>>0
t=o.d+8
o.d=t
n=t}else if(!o.e){t=o.c
t===$&&A.c()
o.c=t<<8>>>0
n+=8
o.d=n
o.e=!0}p=n}}else p=n
n=o.c
n===$&&A.c()
if(B.a.aC(n,p)>a){t=o.b
t===$&&A.c()
s=a+1
o.b=t-s
o.c=n-B.a.U(s,p)
return 1}else{o.b=a
return 0}},
kT(){var t,s=this,r=s.b
r===$&&A.c()
if(!(r>=0&&r<128))return A.a(B.aj,r)
t=B.aj[r]
s.b=B.bU[r]
r=s.d
r===$&&A.c()
s.d=r-t}}
A.kz.prototype={
eu(a,b,c,d){var t,s
u.D.a(a)
for(t=0;t<16;++t){s=b+t
if(this.fh(a,s,c,d))this.dk(a,s,c)}},
es(a,b,c,d){var t,s
u.D.a(a)
for(t=0;t<16;++t){s=b+t*c
if(this.fh(a,s,1,d))this.dk(a,s,1)}},
hK(a,b,c,d){var t
u.D.a(a)
for(t=1;t<=3;++t)this.eu(a,b+4*t*c,c,d)},
hJ(a,b,c,d){var t
u.D.a(a)
for(t=1;t<=3;++t)this.es(a,b+4*t,c,d)},
mg(a,b,c,d,e,f){var t
u.D.a(a)
for(t=1;t<=3;++t)this.cq(a,b+4*t*c,c,1,16,d,e,f)},
lN(a,b,c,d,e,f){var t
u.D.a(a)
for(t=1;t<=3;++t)this.cq(a,b+4*t,1,c,16,d,e,f)},
cr(a4,a5,a6,a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
u.D.a(a4)
for(t=3*a6,s=a4.length,r=2*a6,q=a3.c,p=a3.e,o=a4.$flags|0,n=0;n<a8;++n,a5+=a7)if(a3.fi(a4,a5,a6,a9,b0))if(a3.fb(a4,a5,a6,b1))a3.dk(a4,a5,a6)
else{m=a5-t
if(!(m>=0&&m<s))return A.a(a4,m)
l=a4[m]
k=a5-r
if(!(k>=0&&k<s))return A.a(a4,k)
j=a4[k]
i=a5-a6
if(!(i>=0&&i<s))return A.a(a4,i)
h=a4[i]
if(!(a5>=0&&a5<s))return A.a(a4,a5)
g=a4[a5]
f=a5+a6
if(!(f<s))return A.a(a4,f)
e=a4[f]
d=a5+r
if(!(d<s))return A.a(a4,d)
c=a4[d]
b=1020+j-e
if(!(b>=0&&b<2041))return A.a(q,b)
b=1020+3*(g-h)+q[b]
if(!(b>=0&&b<2041))return A.a(q,b)
a=q[b]
a0=B.a.k(27*a+63+3456,7)-27
a1=B.a.k(18*a+63+2304,7)-18
a2=B.a.k(9*a+63+1152,7)-9
b=255+l+a2
if(!(b<766))return A.a(p,b)
b=p[b]
o&2&&A.b(a4)
a4[m]=b
b=255+j+a1
if(!(b<766))return A.a(p,b)
a4[k]=p[b]
b=255+h+a0
if(!(b<766))return A.a(p,b)
a4[i]=p[b]
b=255+g-a0
if(!(b>=0&&b<766))return A.a(p,b)
a4[a5]=p[b]
b=255+e-a1
if(!(b>=0&&b<766))return A.a(p,b)
a4[f]=p[b]
b=255+c-a2
if(!(b>=0&&b<766))return A.a(p,b)
a4[d]=p[b]}},
cq(a,a0,a1,a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
u.D.a(a)
for(t=2*a1,s=a.length,r=b.d,q=b.e,p=a.$flags|0,o=0;o<a3;++o,a0+=a2)if(b.fi(a,a0,a1,a4,a5))if(b.fb(a,a0,a1,a6))b.dk(a,a0,a1)
else{n=a0-t
if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
l=a0-a1
if(!(l>=0&&l<s))return A.a(a,l)
k=a[l]
if(!(a0>=0&&a0<s))return A.a(a,a0)
j=a[a0]
i=a0+a1
if(!(i<s))return A.a(a,i)
h=a[i]
g=3*(j-k)
f=B.a.k(g+4+1024,3)-128+112
if(!(f>=0&&f<225))return A.a(r,f)
e=r[f]
f=B.a.k(g+3+1024,3)-128+112
if(!(f>=0&&f<225))return A.a(r,f)
d=r[f]
c=B.a.k(e+1+16,1)-8
f=255+m+c
if(!(f<766))return A.a(q,f)
f=q[f]
p&2&&A.b(a)
a[n]=f
f=255+k+d
if(!(f>=0&&f<766))return A.a(q,f)
a[l]=q[f]
f=255+j-e
if(!(f>=0&&f<766))return A.a(q,f)
a[a0]=q[f]
f=255+h-c
if(!(f>=0&&f<766))return A.a(q,f)
a[i]=q[f]}},
dk(a,b,c){var t,s,r,q,p,o,n,m,l
u.D.a(a)
t=b-2*c
s=a.length
if(!(t>=0&&t<s))return A.a(a,t)
r=a[t]
t=b-c
if(!(t>=0&&t<s))return A.a(a,t)
q=a[t]
if(!(b>=0&&b<s))return A.a(a,b)
p=a[b]
o=b+c
if(!(o<s))return A.a(a,o)
s=this.c
o=1020+r-a[o]
if(!(o>=0&&o<2041))return A.a(s,o)
n=3*(p-q)+s[o]
o=this.d
s=B.a.k(n+4+1024,3)-128+112
if(!(s>=0&&s<225))return A.a(o,s)
m=o[s]
s=B.a.k(n+3+1024,3)-128+112
if(!(s>=0&&s<225))return A.a(o,s)
l=this.e
s=255+q+o[s]
if(!(s>=0&&s<766))return A.a(l,s)
s=l[s]
a.$flags&2&&A.b(a)
a[t]=s
s=255+p-m
if(!(s>=0&&s<766))return A.a(l,s)
a[b]=l[s]},
fb(a,b,c,d){var t,s,r,q,p,o
u.D.a(a)
t=b-2*c
s=a.length
if(!(t>=0&&t<s))return A.a(a,t)
r=a[t]
t=b-c
if(!(t>=0&&t<s))return A.a(a,t)
q=a[t]
if(!(b>=0&&b<s))return A.a(a,b)
p=a[b]
t=b+c
if(!(t<s))return A.a(a,t)
o=a[t]
t=this.a
s=255+r-q
if(!(s>=0&&s<511))return A.a(t,s)
if(t[s]<=d){s=255+o-p
if(!(s>=0&&s<511))return A.a(t,s)
s=t[s]>d
t=s}else t=!0
return t},
fh(a,b,c,d){var t,s,r,q,p,o,n
u.D.a(a)
t=b-2*c
s=a.length
if(!(t>=0&&t<s))return A.a(a,t)
r=a[t]
t=b-c
if(!(t>=0&&t<s))return A.a(a,t)
q=a[t]
if(!(b>=0&&b<s))return A.a(a,b)
p=a[b]
t=b+c
if(!(t<s))return A.a(a,t)
o=a[t]
t=this.a
s=255+q-p
if(!(s>=0&&s<511))return A.a(t,s)
s=t[s]
t=this.b
n=255+r-o
if(!(n>=0&&n<511))return A.a(t,n)
return 2*s+t[n]<=d},
fi(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.D.a(a)
t=b-4*c
s=a.length
if(!(t>=0&&t<s))return A.a(a,t)
r=a[t]
t=3*c
q=b-t
if(!(q>=0&&q<s))return A.a(a,q)
p=a[q]
q=2*c
o=b-q
if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]
o=b-c
if(!(o>=0&&o<s))return A.a(a,o)
m=a[o]
if(!(b>=0&&b<s))return A.a(a,b)
l=a[b]
o=b+c
if(!(o<s))return A.a(a,o)
k=a[o]
q=b+q
if(!(q<s))return A.a(a,q)
j=a[q]
t=b+t
if(!(t<s))return A.a(a,t)
i=a[t]
t=this.a
s=255+m-l
if(!(s>=0&&s<511))return A.a(t,s)
s=t[s]
q=this.b
o=255+n
h=o-k
if(!(h>=0&&h<511))return A.a(q,h)
if(2*s+q[h]>d)return!1
s=255+r-p
if(!(s>=0&&s<511))return A.a(t,s)
q=!1
if(t[s]<=e){s=255+p-n
if(!(s>=0&&s<511))return A.a(t,s)
if(t[s]<=e){s=o-m
if(!(s>=0&&s<511))return A.a(t,s)
if(t[s]<=e){s=255+i-j
if(!(s>=0&&s<511))return A.a(t,s)
if(t[s]<=e){s=255+j-k
if(!(s>=0&&s<511))return A.a(t,s)
if(t[s]<=e){s=255+k-l
if(!(s>=0&&s<511))return A.a(t,s)
s=t[s]<=e
t=s}else t=q}else t=q}else t=q}else t=q}else t=q
return t},
bT(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=u.m6.a(a.a),e=u.D.a(b.a),d=this.f,c=a.d
for(t=f.length,s=d.$flags|0,r=0,q=0;q<4;++q){if(!(c>=0&&c<t))return A.a(f,c)
p=f[c]
o=c+8
if(!(o<t))return A.a(f,o)
o=f[o]
n=p+o
m=p-o
o=c+4
if(!(o<t))return A.a(f,o)
o=f[o]
p=B.a.k(o*35468+1073741824,16)
l=c+12
if(!(l<t))return A.a(f,l)
l=f[l]
k=p-16384-(B.a.k(l*85627+1073741824,16)-16384)
j=B.a.k(o*85627+1073741824,16)-16384+(B.a.k(l*35468+1073741824,16)-16384)
i=r+1
s&2&&A.b(d)
if(!(r<16))return A.a(d,r)
d[r]=n+j
r=i+1
if(!(i<16))return A.a(d,i)
d[i]=m+k
i=r+1
if(!(r<16))return A.a(d,r)
d[r]=m-k
r=i+1
if(!(i<16))return A.a(d,i)
d[i]=n-j;++c}h=b.d
for(t=e.$flags|0,s=e.length,r=0,q=0;q<4;++q){if(!(r<16))return A.a(d,r)
g=d[r]+4
p=r+8
if(!(p<16))return A.a(d,p)
p=d[p]
n=g+p
m=g-p
p=r+4
if(!(p<16))return A.a(d,p)
p=d[p]
o=B.a.k(p*35468+1073741824,16)
l=r+12
if(!(l<16))return A.a(d,l)
l=d[l]
k=o-16384-(B.a.k(l*85627+1073741824,16)-16384)
j=B.a.k(p*85627+1073741824,16)-16384+(B.a.k(l*35468+1073741824,16)-16384)
if(!(h>=0&&h<s))return A.a(e,h)
l=e[h]+(B.a.k(n+j+65536,3)-8192)
if((l&-256)>>>0===0)p=l
else p=l<0?0:255
t&2&&A.b(e)
e[h]=p
p=h+1
if(!(p<s))return A.a(e,p)
o=e[p]+(B.a.k(m+k+65536,3)-8192)
if(!((o&-256)>>>0===0))o=o<0?0:255
e[p]=o
o=h+2
if(!(o<s))return A.a(e,o)
p=e[o]+(B.a.k(m-k+65536,3)-8192)
if(!((p&-256)>>>0===0))p=p<0?0:255
e[o]=p
p=h+3
if(!(p<s))return A.a(e,p)
o=e[p]+(B.a.k(n-j+65536,3)-8192)
if(!((o&-256)>>>0===0))o=o<0?0:255
e[p]=o;++r
h+=32}},
md(a,b,c){this.bT(a,b)
if(c)this.bT(A.w(a,null,16),A.w(b,null,4))},
d2(a,b){var t,s,r,q,p,o
for(t=J.d(a.a,a.d)+4+65536,s=0;s<4;++s)for(r=s*32,q=0;q<4;++q){p=q+r
o=J.d(b.a,b.d+p)+(B.a.k(t,3)-8192)
if(!((o&-256)>>>0===0))o=o<0?0:255
J.Z(b.a,b.d+p,o)}},
hq(a,b){var t=this,s=null
if(J.d(a.a,a.d)!==0)t.d2(a,b)
if(J.d(a.a,a.d+16)!==0)t.d2(A.w(a,s,16),A.w(b,s,4))
if(J.d(a.a,a.d+32)!==0)t.d2(A.w(a,s,32),A.w(b,s,128))
if(J.d(a.a,a.d+48)!==0)t.d2(A.w(a,s,48),A.w(b,s,132))}}
A.kG.prototype={}
A.kS.prototype={}
A.kU.prototype={}
A.fc.prototype={}
A.kT.prototype={}
A.kA.prototype={}
A.bN.prototype={}
A.fi.prototype={}
A.ia.prototype={}
A.fj.prototype={}
A.fk.prototype={}
A.fe.prototype={
ci(){var t,s,r,q,p=this,o=p.b
if(o.al(8)!==47)return!1
t=o.al(14)+1
s=o.al(14)+1
r=o.al(1)
p.dy=t
p.fr=s
q=p.c
q.f=B.ar
q.a=t
q.b=s
q.d=r!==0
if(o.al(3)!==0)return!1
return!0},
bY(){var t,s,r,q,p,o,n=this,m=null
n.f=0
if(!n.ci())return m
n.cG(n.dy,n.fr,!0)
n.eG(n.dy)
t=n.dy
n.d=A.a_(m,m,B.f,0,B.j,n.fr,m,0,4,m,B.f,t,!1)
t=n.cx
t.toString
s=n.c
r=s.a
q=s.b
if(!n.dR(t,r,q,q,n.gkh()))return m
t=s.w
if(t.length!==0){p=A.x(new A.aw(t),!1,m,0)
t=n.d
t.toString
t.e=A.nu(p)}o=s.r
if(o!=null)n.d.c=new A.c1("ICC_PROFILE",B.X,o)
return n.d},
eG(a){var t,s=this,r=s.c
r=r.a*r.b+a
t=new Uint32Array(r+a*16)
s.cx=t
s.cy=J.H(B.m.gt(t),0,null)
s.db=r
return!0},
kM(a){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=m.b
s=t.al(2)
r=m.CW
q=B.a.O(1,s)
if((r&q)>>>0!==0)return!1
m.CW=(r|q)>>>0
p=new A.i9(B.cr)
B.c.D(m.ch,p)
if(!(s<4))return A.a(B.c0,s)
r=B.c0[s]
p.a=r
p.b=a[0]
p.c=a[1]
switch(r.a){case 0:case 1:t=t.al(3)+2
p.e=t
p.d=m.cG(A.cd(p.b,t),A.cd(p.c,p.e),!1)
break
case 3:o=t.al(8)+1
if(o>16)n=0
else if(o>4)n=1
else{t=o>2?2:3
n=t}B.c.i(a,0,A.cd(p.b,n))
p.e=n
p.d=m.cG(o,1,!1)
m.jj(o,p)
break
case 2:break}return!0},
cG(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(c)for(t=l.b,s=u.t,r=b,q=a;t.al(1)!==0;){p=A.j([q,r],s)
if(!l.kM(p))throw A.f(A.m("Invalid Transform"))
q=p[0]
r=p[1]}else{r=b
q=a}t=l.b
if(t.al(1)!==0){o=t.al(4)
if(!(o>=1&&o<=11))throw A.f(A.m("Invalid Color Cache"))}else o=0
if(!l.kA(q,r,o,c))throw A.f(A.m("Invalid Huffman Codes"))
if(o>0){t=B.a.O(1,o)
l.w=t
l.x=new A.kL(new Uint32Array(t),32-o)}else l.w=0
t=l.c
t.a=q
t.b=r
n=l.z
l.Q=A.cd(q,n)
l.y=n===0?4294967295:B.a.O(1,n)-1
if(c){l.f=0
return null}m=new Uint32Array(q*r)
if(!l.dR(m,q,r,r,null))throw A.f(A.m("Failed to decode image data."))
l.f=0
return m},
dR(b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=506832829
u.ec.a(b9)
t=b3.f
s=B.a.a_(t,b6)
r=B.a.T(t,b6)
q=b6*b7
p=b6*b8
if(t>=p){if(b9!=null)b9.$2(b8,!1)
return!0}o=b3.f4(r,s)
n=b3.w
m=280+n
l=n>0?b3.x:null
k=b3.y
for(n=b5.length,j=b3.b,i=b9!=null,h=b5.$flags|0,g=t;g<p;){if((r&k)>>>0===0){f=b3.cI(b3.as,b3.Q,b3.z,r,s)
e=b3.ax
if(!(f<e.length))return A.a(e,f)
o=e[f]}d=0
if(o.d){e=o.c
h&2&&A.b(b5)
if(!(g>=0&&g<n))return A.a(b5,g)
b5[g]=e;++g;++r
if(r>=b6){++s
if(i&&s<=b8)b9.$2(s,!0)
if(l!=null)for(e=l.a,c=l.b,b=e.$flags|0;t<g;){if(!(t>=0&&t<n))return A.a(b5,t)
a=b5[t]
a0=B.a.a2(A.ci(a,b4),c)
b&2&&A.b(e)
if(!(a0<e.length))return A.a(e,a0)
e[a0]=a;++t}r=d}continue}if(j.a>=32)j.cf()
if(o.e){a1=j.d0()&63
e=o.f
if(!(a1<e.length))return A.a(e,a1)
a2=e[a1]
e=a2.a
c=j.a
if(e<256){j.a=c+e
e=a2.b
h&2&&A.b(b5)
if(!(g>=0&&g<n))return A.a(b5,g)
b5[g]=e
a3=0}else{j.a=c+(e-256)
a3=a2.b}if(j.b)break
if(a3===0){++g;++r
if(r>=b6){++s
if(i&&s<=b8)b9.$2(s,!0)
if(l!=null)for(e=l.a,c=l.b,b=e.$flags|0;t<g;){if(!(t>=0&&t<n))return A.a(b5,t)
a=b5[t]
a0=B.a.a2(A.ci(a,b4),c)
b&2&&A.b(e)
if(!(a0<e.length))return A.a(e,a0)
e[a0]=a;++t}r=d}continue}}else a3=o.ck(0,j)
if(a3<256){if(o.b){e=o.c
h&2&&A.b(b5)
if(!(g>=0&&g<n))return A.a(b5,g)
b5[g]=(e|a3<<8)>>>0}else{a4=o.ck(1,j)
if(j.a>=32)j.cf()
a5=A.pq(o.ck(2,j),a3,a4,o.ck(3,j))
h&2&&A.b(b5)
if(!(g>=0&&g<n))return A.a(b5,g)
b5[g]=a5}++g;++r
if(r>=b6){++s
if(i&&s<=b8)b9.$2(s,!0)
if(l!=null)for(e=l.a,c=l.b,b=e.$flags|0;t<g;){if(!(t>=0&&t<n))return A.a(b5,t)
a=b5[t]
a0=B.a.a2(A.ci(a,b4),c)
b&2&&A.b(e)
if(!(a0<e.length))return A.a(e,a0)
e[a0]=a;++t}r=d}}else if(a3<280){a6=b3.dq(a3-256)
a7=o.ck(4,j)
if(j.a>=32)j.cf()
a8=b3.fj(b6,b3.dq(a7))
if(g<a8||q-g<a6)return!1
else{a9=g-a8
for(b0=0;b0<a6;++b0){e=g+b0
c=a9+b0
if(!(c>=0&&c<n))return A.a(b5,c)
c=b5[c]
h&2&&A.b(b5)
if(!(e>=0&&e<n))return A.a(b5,e)
b5[e]=c}}g+=a6
r+=a6
while(r>=b6){r-=b6;++s
if(i&&s<=b8)b9.$2(s,!0)}if((r&k)>>>0!==0){f=b3.cI(b3.as,b3.Q,b3.z,r,s)
e=b3.ax
if(!(f<e.length))return A.a(e,f)
o=e[f]}if(l!=null)for(e=l.a,c=l.b,b=e.$flags|0;t<g;){if(!(t>=0&&t<n))return A.a(b5,t)
a=b5[t]
a0=B.a.a2(A.ci(a,b4),c)
b&2&&A.b(e)
if(!(a0<e.length))return A.a(e,a0)
e[a0]=a;++t}}else if(a3<m){b1=a3-280
while(t<g){l.toString
if(!(t>=0&&t<n))return A.a(b5,t)
e=b5[t]
c=l.a
b=B.a.a2(A.ci(e,b4),l.b)
c.$flags&2&&A.b(c)
if(!(b<c.length))return A.a(c,b)
c[b]=e;++t}e=l.a
c=e.length
if(!(b1<c))return A.a(e,b1)
b=e[b1]
h&2&&A.b(b5)
if(!(g>=0&&g<n))return A.a(b5,g)
b5[g]=b;++g;++r
if(r>=b6){++s
if(i&&s<=b8)b9.$2(s,!0)
for(b=l.b,a=e.$flags|0;t<g;){if(!(t>=0&&t<n))return A.a(b5,t)
a0=b5[t]
b2=B.a.a2(A.ci(a0,b4),b)
a&2&&A.b(e)
if(!(b2<c))return A.a(e,b2)
e[b2]=a0;++t}r=d}}else return!1}if(i)b9.$2(s>b8?b8:s,!1)
b3.f=g
return!0},
jO(){var t,s,r,q,p,o,n,m
if(this.w>0)return!1
for(t=this.at,s=this.ax,r=s.length,q=0;q<t;++q){if(!(q<r))return A.a(s,q)
p=s[q].a
o=p.length
if(1>=o)return A.a(p,1)
n=p[1]
m=n.a
n=n.b
if(!(n<m.length))return A.a(m,n)
if(m[n].a>0)return!1
if(2>=o)return A.a(p,2)
n=p[2]
m=n.a
n=n.b
if(!(n<m.length))return A.a(m,n)
if(m[n].a>0)return!1
if(3>=o)return A.a(p,3)
o=p[3]
n=o.a
o=o.b
if(!(o<n.length))return A.a(n,o)
if(n[o].a>0)return!1}return!0},
jm(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=this
if(b&&B.a.T(a,16)!==0)return
t=h.r
s=a-t
r=h.dy
q=r*t
while(s>0){p=s>16?16:s
o=r*p
n=r*t
m=h.db
h.eI(t,p,q)
for(r=h.dx,l=h.cx,k=0;k<o;++k){r.toString
j=n+k
i=m+k
if(!(i<l.length))return A.a(l,i)
i=l[i]
r.$flags&2&&A.b(r)
if(!(j>=0&&j<r.length))return A.a(r,j)
r[j]=i>>>8&255}s-=p
r=h.dy
q+=p*r
t+=p}h.r=a},
iM(a,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.f,e=B.a.a_(f,a),d=B.a.T(f,a),c=a*a0,b=a*a1
if(f>=b){g.dm(e)
return!0}t=g.f4(d,e)
s=g.y
r=g.b
for(;;){if(!(!r.b&&f<b))break
if((d&s)>>>0===0){q=g.cI(g.as,g.Q,g.z,d,e)
p=g.ax
if(!(q<p.length))return A.a(p,q)
t=p[q]}if(r.a>=32)r.cf()
o=t.ck(0,r)
if(o<256){p=g.cy
p===$&&A.c()
p.$flags&2&&A.b(p)
if(!(f>=0&&f<p.length))return A.a(p,f)
p[f]=o;++f;++d
if(d>=a){++e
if(B.a.T(e,16)===0)g.dm(e)
d=0}}else if(o<280){n=g.dq(o-256)
m=t.ck(4,r)
if(r.a>=32)r.cf()
l=g.fj(a,g.dq(m))
if(f>=l&&c-f>=n)for(p=g.cy,k=0;k<n;++k){p===$&&A.c()
j=f+k
i=j-l
h=p.length
if(!(i>=0&&i<h))return A.a(p,i)
i=p[i]
p.$flags&2&&A.b(p)
if(!(j>=0&&j<h))return A.a(p,j)
p[j]=i}else{g.f=f
return!0}f+=n
d+=n
while(d>=a){d-=a;++e
if(B.a.T(e,16)===0)g.dm(e)}if(f<b&&(d&s)>>>0!==0){q=g.cI(g.as,g.Q,g.z,d,e)
p=g.ax
if(!(q<p.length))return A.a(p,q)
t=p[q]}}else return!1}g.dm(e)
g.f=f
return!0},
dm(a){var t,s,r,q=this,p=q.r,o=a-p,n=q.cy
n===$&&A.c()
t=A.x(n,!1,null,q.c.a*p)
if(o>0){s=q.r
p=q.dx
p.toString
r=A.x(p,!1,null,q.dy*s)
p=q.ch
if(0>=p.length)return A.a(p,0)
p[0].lp(s,s+o,t,r)}q.r=a},
ki(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c.a,g=i.r
if(b)if(B.a.T(a,16)!==0)return
t=a-g
if(t<=0){i.r=a
return}i.eI(g,t,h*g)
h=i.cx
h.toString
s=i.d.Y()
g=i.r
r=i.dy
q=g*r*4
for(p=i.db,g=h.length,o=s.$flags|0,n=0;n<t;++n)for(m=0;m<r;++m,++p){if(!(p>=0&&p<g))return A.a(h,p)
l=h[p]
k=q+1
o&2&&A.b(s)
j=s.length
if(!(q>=0&&q<j))return A.a(s,q)
s[q]=l>>>16&255
q=k+1
if(!(k>=0&&k<j))return A.a(s,k)
s[k]=l>>>8&255
k=q+1
if(!(q>=0&&q<j))return A.a(s,q)
s[q]=l&255
q=k+1
if(!(k>=0&&k<j))return A.a(s,k)
s[k]=l>>>24&255}i.r=a},
eI(a,b,c){var t,s=this,r=s.ch,q=r.length,p=s.c.a,o=a+b,n=s.db,m=s.cx
m.toString
B.m.a4(m,n,n+p*b,m,c)
for(;t=q-1,q>0;q=t){if(!(t>=0&&t<r.length))return A.a(r,t)
p=r[t]
m=s.cx
m.toString
p.lW(a,o,m,n,m,n)}},
kA(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=1,d=null
if(a0&&f.b.al(1)!==0){t=2+f.b.al(3)
s=A.cd(a,t)
r=A.cd(b,t)
q=s*r
p=f.cG(s,r,!1)
if(p==null)return!1
f.z=t
for(o=p.length,n=p.$flags|0,m=e,l=0;l<q;++l){if(!(l<o))return A.a(p,l)
k=p[l]>>>8&65535
n&2&&A.b(p)
p[l]=k
if(k>=m)m=k+1}if(m>1){d=new Int32Array(m)
B.q.a7(d,0,m,-1)
for(e=0,l=0;l<q;++l){if(!(l<o))return A.a(p,l)
j=p[l]
if(!(j<m))return A.a(d,j)
if(d[j]===-1){i=e+1
d[j]=e
e=i}h=d[j]
n&2&&A.b(p)
p[l]=h}}else e=m}else{p=null
m=1}if(f.b.b)return!1
g=f.kB(c,e,m,d)
if(g==null)return!1
f.as=p
f.at=e
f.ax=g
return!0},
ed(a,b,c,d,e,f){var t,s=a.a,r=a.b,q=d
do{q-=c
t=r+(b+q)
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
t.a=e
t.b=f}while(q>0)},
jT(a,b,c){var t=B.a.U(1,b-c)
while(b<15){t-=a[b]
if(t<=0)break;++b
t=t<<1>>>0}return b-c},
f8(a,b){var t=B.a.U(1,b-1)
while((a&t)>>>0!==0)t=t>>>1
return t!==0?((a&t-1)>>>0)+t:a},
eM(a4,a5,a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=B.a.O(1,a5),a2=new Int32Array(16),a3=new Int32Array(16)
for(t=a6.length,s=0;s<a7;++s){if(!(s<t))return A.a(a6,s)
r=a6[s]
if(r>15)return 0
if(!(r>=0))return A.a(a2,r)
a2[r]=a2[r]+1}if(a2[0]===a7)return 0
a3[1]=0
for(q=1;q<15;q=p){r=a2[q]
if(r>B.a.O(1,q))return 0
p=q+1
a3[p]=a3[q]+r}for(r=a8!=null,s=0;s<a7;++s){if(!(s<t))return A.a(a6,s)
o=a6[s]
if(o>0)if(r){if(!(o<16))return A.a(a3,o)
n=a3[o]
if(n>=a7)return 0
a3[o]=n+1
a8.$flags&2&&A.b(a8)
if(!(n>=0&&n<a8.length))return A.a(a8,n)
a8[n]=s}else{if(!(o<16))return A.a(a3,o)
a3[o]=a3[o]+1}}if(a3[15]===1){if(r){a4.toString
if(0>=a8.length)return A.a(a8,0)
a0.ed(a4,0,1,a1,0,a8[0])}return a1}m=a1-1
for(t=a4==null,l=0,k=1,j=1,s=0,q=1,i=2;q<=a5;++q,i=i<<1>>>0){j=j<<1>>>0
k+=j
if(!(q<16))return A.a(a2,q)
j-=a2[q]
if(j<0)return 0
if(t)continue
for(h=q&255;a2[q]>0;a2[q]=a2[q]-1,s=g){g=s+1
if(!(s>=0&&s<a8.length))return A.a(a8,s)
a0.ed(a4,l,i,a1,h,a8[s])
l=a0.f8(l,q)}}for(q=a5+1,t=!t,f=a1,e=0,d=4294967295,i=2;q<=15;++q,i=i<<1>>>0){j=j<<1>>>0
k+=j
j-=a2[q]
if(j<0)return 0
for(h=q-a5&255;a2[q]>0;a2[q]=a2[q]-1){c=(l&m)>>>0
if(c!==d){if(t)e+=f
b=a0.jT(a2,q,a5)
f=B.a.U(1,b)
a1+=f
if(t){r=a4.a
n=a4.b+c
if(!(n>=0&&n<r.length))return A.a(r,n)
n=r[n]
n.a=b+a5&255
n.b=e-c}d=c}if(t){g=s+1
if(!(s>=0&&s<a8.length))return A.a(a8,s)
a=a8[s]
a0.ed(a4,e+B.a.a5(l,a5),i,f,h,a)
s=g}l=a0.f8(l,q)}}if(k!==2*a3[15]-1)return 0
return a1},
fH(a,b,c,d){var t,s,r,q,p,o,n=this.eM(null,b,c,d,null)
if(n===0||a==null)return n
t=a.b
s=t.d
r=t.e
if(s+n>=r){q=new A.en()
if(n>r)r=n
p=A.mf(r)
q.e=r
q.b=q.a=p
a.b=q
t=q}o=new Uint16Array(d)
this.eM(t.b,b,c,d,o)
return n},
kz(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=new A.h4(new A.en())
d.eB(128)
if(this.fH(d,7,a,19)===0)return!1
t=this.b
if(t.al(1)!==0){s=2+t.al(2+2*t.al(3))
if(s>b)return!1}else s=b
for(r=8,q=0;q<b;s=p){p=s-1
if(s===0)break
if(t.a>=32)t.cf()
o=d.b.a
o.toString
n=o.a
o=o.b+(t.d0()&127)
if(!(o<n.length))return A.a(n,o)
m=n[o]
t.a=t.a+m.a
l=m.b
if(l<16){k=q+1
c.$flags&2&&A.b(c)
if(!(q>=0&&q<c.length))return A.a(c,q)
c[q]=l
if(l!==0)r=l
q=k}else{j=l-16
if(!(j<3))return A.a(B.bp,j)
i=B.bp[j]
h=B.dP[j]
g=t.al(i)+h
if(q+g>b)return!1
f=l===16?r:0
for(o=c.$flags|0;e=g-1,g>0;g=e,q=k){k=q+1
o&2&&A.b(c)
if(!(q>=0&&q<c.length))return A.a(c,q)
c[q]=f}}}return!0},
fn(a,b,c){var t,s,r,q,p,o,n,m=this.b,l=m.al(1)
B.q.a7(b,0,a,0)
if(l!==0){t=m.al(1)
s=m.al(m.al(1)===0?1:8)
b.$flags&2&&A.b(b)
r=b.length
if(!(s<r))return A.a(b,s)
b[s]=1
if(t+1===2){s=m.al(8)
if(!(s<r))return A.a(b,s)
b[s]=1}q=!0}else{p=new Int32Array(19)
o=m.al(4)+4
for(n=0;n<o;++n){if(!(n<19))return A.a(B.ag,n)
t=B.ag[n]
r=m.al(3)
if(!(t<19))return A.a(p,t)
p[t]=r}q=this.kz(p,a,b)}return q&&!m.b?this.fH(c,8,b,a):0},
de(a,b,c){var t=c.a,s=a.a
c.a=t+s
c.b=(c.b|B.a.O(a.b,b))>>>0
return s},
iu(a){var t,s,r,q,p,o,n,m,l,k,j=this
for(t=a.a,s=t.length,r=a.f,q=r.length,p=0;p<64;++p){if(!(p<q))return A.a(r,p)
o=r[p]
if(0>=s)return A.a(t,0)
n=t[0]
m=n.a
n=n.b+p
if(!(n<m.length))return A.a(m,n)
l=m[n]
n=l.b
if(n>=256){o.a=l.a+256
o.b=n}else{o.b=o.a=0
k=B.a.a5(p,j.de(l,8,o))
if(1>=s)return A.a(t,1)
n=t[1]
m=n.a
n=n.b+k
if(!(n<m.length))return A.a(m,n)
k=B.a.a5(k,j.de(m[n],16,o))
if(2>=s)return A.a(t,2)
n=t[2]
m=n.a
n=n.b+k
if(!(n<m.length))return A.a(m,n)
k=B.a.a5(k,j.de(m[n],0,o))
if(3>=s)return A.a(t,3)
n=t[3]
m=n.a
n=n.b+k
if(!(n<m.length))return A.a(m,n)
B.a.a5(k,j.de(m[n],24,o))}}},
kB(a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null,a6=a8>0,a7=280+(a6?B.a.O(1,a8):0)
if(!(a8<12))return A.a(B.bz,a8)
t=B.bz[a8]
s=b1==null
if(s&&a9!==b0)return a5
r=new Int32Array(a7)
q=J.ap(a9,u.co)
for(p=0;p<a9;++p)q[p]=A.qI()
o=new A.h4(new A.en())
o.eB(a9*t)
a4.ay=o
for(o=!s,n=0;n<b0;++n){if(o){if(!(n<b1.length))return A.a(b1,n)
m=b1[n]===-1}else m=!1
if(m)for(l=0;l<5;++l){k=B.bB[l]
if(a4.fn(l===0&&a6?k+B.a.O(1,a8):k,r,a5)===0)return a5}else{if(s)m=n
else{if(!(n<b1.length))return A.a(b1,n)
m=b1[n]}if(!(m>=0&&m<a9))return A.a(q,m)
j=q[m]
i=j.a
for(m=i.length,h=0,g=!0,f=0,l=0;l<5;++l){k=B.bB[l]
if(l===0&&a6)k+=B.a.O(1,a8)
e=a4.fn(k,r,a4.ay)
d=a4.ay.b.b
d.toString
B.c.i(i,l,d)
if(e===0)return a5
if(g&&B.hL[l]===1){if(!(l<m))return A.a(i,l)
d=i[l]
c=d.a
d=d.b
if(!(d<c.length))return A.a(c,d)
g=c[d].a===0}if(!(l<m))return A.a(i,l)
d=i[l]
c=d.a
d=d.b
if(!(d<c.length))return A.a(c,d)
f+=c[d].a
d=a4.ay.b
d.d+=e
c=d.b
d.b=new A.em(c.a,c.b+e)
if(l<=3){b=r[0]
for(a=1;a<k;++a){if(!(a<a7))return A.a(r,a)
a0=r[a]
if(a0>b)b=a0}h+=b}}j.b=g
j.d=!1
d=!1
if(g){if(1>=m)return A.a(i,1)
c=i[1]
a1=c.a
c=c.b
if(!(c<a1.length))return A.a(a1,c)
a2=a1[c].b
if(2>=m)return A.a(i,2)
c=i[2]
a1=c.a
c=c.b
if(!(c<a1.length))return A.a(a1,c)
a3=a1[c].b
if(3>=m)return A.a(i,3)
m=i[3]
c=m.a
m=m.b
if(!(m<c.length))return A.a(c,m)
m=(c[m].b<<24|a2<<16|a3)>>>0
j.c=m
if(f===0){d=i[0]
c=d.a
d=d.b
if(!(d<c.length))return A.a(c,d)
d=c[d].b<256}if(d){j.d=!0
c=i[0]
a1=c.a
c=c.b
if(!(c<a1.length))return A.a(a1,c)
j.c=(m|a1[c].b<<8)>>>0}m=d}else m=d
m=!m&&h<6
j.e=m
if(m)a4.iu(j)}}return q},
dq(a){var t
if(a<4)return a+1
t=B.a.k(a-2,1)
return B.a.O(2+(a&1),t)+this.b.al(t)+1},
fj(a,b){var t,s,r
if(b>120)return b-120
else{t=b-1
if(!(t>=0))return A.a(B.bC,t)
s=B.bC[t]
r=(s>>>4)*a+(8-(s&15))
return r>=1?r:1}},
jj(a,b){var t,s,r,q,p,o,n,m,l=B.a.O(1,B.a.a5(8,b.e)),k=new Uint32Array(l),j=b.d
j.toString
t=J.H(B.m.gt(j),0,null)
s=J.H(B.m.gt(k),0,null)
j=b.d
if(0>=j.length)return A.a(j,0)
j=j[0]
if(0>=l)return A.a(k,0)
k[0]=j
r=4*a
for(j=t.length,q=s.length,p=s.$flags|0,o=4;o<r;++o){if(!(o<j))return A.a(t,o)
n=t[o]
m=o-4
if(!(m<q))return A.a(s,m)
m=s[m]
p&2&&A.b(s)
if(!(o<q))return A.a(s,o)
s[o]=n+m&255}for(r=4*l;o<r;++o){p&2&&A.b(s)
if(!(o<q))return A.a(s,o)
s[o]=0}b.d=k
return!0},
cI(a,b,c,d,e){var t
if(c===0||a==null)return 0
t=b*B.a.k(e,c)+B.a.k(d,c)
if(!(t<a.length))return A.a(a,t)
return a[t]},
f4(a,b){var t=this,s=t.cI(t.as,t.Q,t.z,a,b),r=t.ax
if(!(s<r.length))return A.a(r,s)
return r[s]}}
A.hl.prototype={
lK(a,b){return this.jm(a,b)}}
A.kI.prototype={}
A.kJ.prototype={
gq(a){return this.c}}
A.kO.prototype={}
A.kQ.prototype={}
A.lI.prototype={
$1(a){A.l(a)
return a>=1&&a<this.a},
$S:10}
A.lf.prototype={
ic(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=1
for(;;){t=B.a.O(1,g)
if(!(t<h&&g<18))break;++g}i.e!==$&&A.B()
i.e=32-g
s=new Int32Array(t)
B.q.a7(s,0,t,-1)
i.d!==$&&A.B()
i.d=s
r=i.b
for(t=b.length,s=a.length,q=c.length,p=d.length,o=r.$flags|0,n=0;n<h;++n){if(!(n<t))return A.a(b,n)
m=b[n]
if(!(n<s))return A.a(a,n)
l=a[n]
if(!(n<q))return A.a(c,n)
k=c[n]
if(!(n<p))return A.a(d,n)
j=d[n]
o&2&&A.b(r)
if(!(n<r.length))return A.a(r,n)
r[n]=(m<<24|l<<16|k<<8|j)>>>0}},
lL(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a
if(e<=2)return
t=f.b
s=f.c
r=f.d
r===$&&A.c()
for(q=e-1,p=t.length,o=f.e,n=r.length,m=s.$flags|0,l=r.$flags|0,k=0;k<q;k=i){if(!(k<p))return A.a(t,k)
j=t[k]
i=k+1
if(!(i<p))return A.a(t,i)
h=A.ci(t[i],3332679571)
j=A.ci(j,1540483478)
o===$&&A.c()
g=B.a.hI(h+j>>>0,o)
if(!(g<n))return A.a(r,g)
j=r[g]
m&2&&A.b(s)
if(!(k<s.length))return A.a(s,k)
s[k]=j
l&2&&A.b(r)
r[g]=k}m&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=-1}}
A.kM.prototype={
ghc(){var t,s=this,r=s.f
if(r===$){t=new A.kN(s).$0()
s.f!==$&&A.pr()
s.f=t
r=t}return r}}
A.kN.prototype={
$0(){var t,s,r,q,p,o=new Float64Array(4096)
for(t=this.a.a,s=t.length,r=1;r<=4095;++r){q=A.pj(r)
p=A.ix(r)
if(!(p>=0&&p<s))return A.a(t,p)
p=t[p]
if(!(r<4096))return A.a(o,r)
o[r]=p+q.a}return o},
$S:18}
A.i6.prototype={
d0(){var t,s,r,q=this.a
if(q<32){t=this.d
s=B.a.a2(t[0],q)
t=t[1]
if(!(q>=0))return A.a(B.a5,q)
r=s+((t&B.a5[q])>>>0)*(B.a5[32-q]+1)}else{t=this.d
r=q===32?t[1]:B.a.a2(t[1],q-32)}return r},
al(a){var t,s,r=this
if(!r.b&&a<25){t=r.d0()
if(!(a<33))return A.a(B.a5,a)
s=B.a5[a]
r.a+=a
r.cf()
return(t&s)>>>0}else{r.b=!0
throw A.f(A.m("Not enough data in input."))}},
cf(){var t,s,r,q=this,p=q.c,o=q.d,n=o.$flags|0,m=p.c
for(;;){if(!(q.a>=8&&p.d<m))break
t=J.d(p.a,p.d++)
s=o[0]
r=o[1]
n&2&&A.b(o)
o[0]=(s>>>8)+(r&255)*16777216
o[1]=r>>>8
o[1]=(o[1]|t*16777216)>>>0
q.a-=8}}}
A.i7.prototype={
jE(){var t=this.a,s=new Uint8Array(t.length*2)
B.d.ai(s,0,this.b,t)
this.a=s},
P(a,b){var t,s,r,q,p,o=this
while(b>0){t=o.d
s=8-t
r=b<s?b:s
q=B.a.U(1,r)
o.c=(o.c|B.a.U((a&q-1)>>>0,t))>>>0
a=B.a.aC(a,r)
b-=r
t+=r
o.d=t
if(t===8){t=o.b
q=o.a
p=q.length
if(t===p){p=new Uint8Array(p*2)
B.d.ai(p,0,t,q)
o.a=p
t=p}else t=q
q=o.b++
p=o.c
t.$flags&2&&A.b(t)
if(!(q<t.length))return A.a(t,q)
t[q]=p
o.d=o.c=0}}},
h9(){var t,s,r,q=this
if(q.d>0){if(q.b===q.a.length)q.jE()
t=q.a
s=q.b++
r=q.c
t.$flags&2&&A.b(t)
if(!(s<t.length))return A.a(t,s)
t[s]=r
q.d=q.c=0}},
eq(){var t=this.b,s=this.a
return t===s.length?s:new Uint8Array(A.p(A.kw(s,0,t)))}}
A.kL.prototype={}
A.lB.prototype={
$1(a){var t,s,r,q=this,p=q.a
if(!(a>=0&&a<p.length))return A.a(p,a)
p=p[a]
t=q.b
if(!(a<t.length))return A.a(t,a)
t=t[a]
s=q.c
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=q.d
if(!(a<r.length))return A.a(r,a)
return(p<<24|t<<16|s<<8|r[a])>>>0},
$S:19}
A.lC.prototype={
$1(a){return B.a.a2(A.ci(a,506832829),this.a)},
$S:19}
A.ff.prototype={}
A.kP.prototype={
lH(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.gW(),a1=a2.gN()
if(a0<=0||a1<=0||a0>16383||a1>16383)throw A.f(A.m("WebP images must be between 1x1 and 16383x16383, got "+a0+"x"+a1))
t=a0*a1
s=new Uint8Array(t)
r=new Uint8Array(t)
q=new Uint8Array(t)
p=new Uint8Array(t)
o=a2.gaz()===2||a2.gaz()===4
n=a2.gaz()===1
m=a2.gL()
l=m===255?1:255/m
for(k=l===1,j=!1,i=0,h=0;h<a1;++h)for(g=0;g<a0;++g){f=a2.a
e=f==null?null:f.R(g,h,null)
if(e==null)e=new A.L()
d=n?e.gu():e.gB()
c=n?e.gu():e.gA()
if(k){f=B.a.p(B.b.j(d),0,255)
if(!(i>=0&&i<t))return A.a(s,i)
s[i]=f
f=B.a.p(B.b.j(e.gu()),0,255)
if(!(i<t))return A.a(r,i)
r[i]=f
f=B.a.p(B.b.j(c),0,255)
if(!(i<t))return A.a(q,i)
q[i]=f
f=o?B.a.p(B.b.j(e.gv()),0,255):255
if(!(i<t))return A.a(p,i)
p[i]=f}else{f=B.a.p(B.b.K(d*l),0,255)
if(!(i>=0&&i<t))return A.a(s,i)
s[i]=f
f=B.a.p(B.b.K(e.gu()*l),0,255)
if(!(i<t))return A.a(r,i)
r[i]=f
f=B.a.p(B.b.K(c*l),0,255)
if(!(i<t))return A.a(q,i)
q[i]=f
f=o?B.a.p(B.b.K(e.gv()*l),0,255):255
if(!(i<t))return A.a(p,i)
p[i]=f}if(!(i>=0&&i<t))return A.a(p,i)
if(p[i]!==255)j=!0;++i}k=j?1:0
b=a0-1|a1-1<<14|k<<28
a=A.ad(!1,8192)
a.C(47)
a.C(b&255)
a.C(b>>>8&255)
a.C(b>>>16&255)
a.C(b>>>24&255)
a.ap(this.lG(r,s,q,p,a0,a1,j))
return J.H(B.d.gt(a.c),0,a.a)},
lG(a3,a4,a5,a6,a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a7+16-1,b=B.a.S(c,16),a=a8+16-1,a0=B.a.S(a,16),a1=a7*a8,a2=new Uint32Array(a1)
for(t=a6.length,s=a3.length,r=a4.length,q=a5.length,p=0;p<a1;++p){if(!(p<t))return A.a(a6,p)
o=a6[p]
if(!(p<s))return A.a(a3,p)
n=a3[p]
if(!(p<r))return A.a(a4,p)
m=a4[p]
if(!(p<q))return A.a(a5,p)
a2[p]=(o<<24|n<<16|m<<8|a5[p])>>>0}l=d.iv(a3,a4,a5,a6,a1)
if(l!=null){k=new A.i7(new Uint8Array(4096))
d.ld(k,l,a3,a4,a5,a6,a7,a8)
k.h9()
return k.eq()}j=A.uJ(a2,a7,a8,4)
o=j.a
if(o){d.il(a3,a4,a5,a1)
for(p=0;p<a1;++p){if(!(p<t))return A.a(a6,p)
n=a6[p]
if(!(p<s))return A.a(a3,p)
m=a3[p]
if(!(p<r))return A.a(a4,p)
i=a4[p]
if(!(p<q))return A.a(a5,p)
a2[p]=(n<<24|m<<16|i<<8|a5[p])>>>0}}if(j.b){h=A.vz(a2,a7,a8,b,a0,16)
A.uM(a2,a3,a4,a5,a6,a7,a8,b,16,h)}else h=null
if(j.c){g=A.vy(a3,a4,a5,a7,a8,4)
if(g!=null)A.uL(a3,a4,a5,a7,a8,4,g)}else g=null
k=new A.i7(new Uint8Array(4096))
if(o){k.P(1,1)
k.P(2,2)}if(h!=null){k.P(1,1)
k.P(0,2)
k.P(2,3)
A.wk(k,b,a0,h)}if(g!=null){f=B.a.k(c,4)
e=B.a.k(a,4)
k.P(1,1)
k.P(1,2)
k.P(2,3)
d.l8(k,f,e,g)}k.P(0,1)
d.cO(k,a3,a4,a5,a6,a7,a1,!0)
k.h9()
return k.eq()},
cO(d6,d7,d8,d9,e0,e1,e2,e3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=A.uP(d7,d8,d9,e0,e2,e1),d4=new Int32Array(e2),d5=new A.kO(e2,d4,new Int32Array(e2))
A.rU(d3,d5)
A.vm(d3,A.rT(d5,d7,d8,d9,e0,e1),d7,d8,d9,e0,e1,d5)
t=A.vv(d5)
s=t.a
r=t.b
q=t.c
p=t.d
o=t.e
n=q.length
m=new Int32Array(n)
l=new Int32Array(n)
for(d4=p.length,k=0;k<n;++k){m[k]=A.ix(q[k])
if(!(k<d4))return A.a(p,k)
l[k]=A.fG(A.fF(e1,p[k]))}j=r.length
i=new Int32Array(j)
h=A.vx(d7,d8,d9,e0,s,r,q,p,e1,i)
g=h>0
f=280+(g?B.a.U(1,h):0)
if(g){d6.P(1,1)
d6.P(h,4)}else d6.P(0,1)
e=e3?this.kR(d7,d8,d9,e0,s,r,m,l,o,i,e1,e2,f):null
if(e3)if(e==null)d6.P(0,1)
else{d6.P(1,1)
d6.P(e.a-2,3)
this.lb(d6,e)}g=e==null
d=g?null:e.d.b
if(d==null)d=1
c=s.length
b=new Int32Array(c)
if(!g){a=e.d.a
a0=e.a
a1=e.b
for(g=a.length,a2=o.length,a3=0,a4=0,a5=0;a5<c;++a5){if(!(a5<a2))return A.a(o,a5)
a6=o[a5]
while(a7=a6-a3,a7>=e1){a3+=e1;++a4}a7=B.a.a2(a4,a0)*a1+B.a.aC(a7,a0)
if(!(a7<g))return A.a(a,a7)
b[a5]=a[a7]}}a8=J.ap(d,u.d)
for(a9=0;a9<d;++a9)a8[a9]=A.fh(f)
for(g=d7.length,a2=d8.length,a7=d9.length,b0=e0.length,b1=0,b2=0,a5=0;a5<c;++a5){b3=b[a5]
if(!(b3>=0&&b3<d))return A.a(a8,b3)
b4=a8[b3]
if(s[a5]!==0){if(!(b1<j))return A.a(i,b1)
b5=i[b1]
b6=b1+1
b7=r[b1]
if(b5>=0)b4.fN(b5)
else{if(!(b7>=0&&b7<g))return A.a(d7,b7)
b3=d7[b7]
if(!(b7<a2))return A.a(d8,b7)
b8=d8[b7]
if(!(b7<a7))return A.a(d9,b7)
b9=d9[b7]
if(!(b7<b0))return A.a(e0,b7)
b4.fQ(b3,b8,b9,e0[b7])}b1=b6}else{if(!(b2<n))return A.a(m,b2)
b4.fO(m[b2],l[b2]);++b2}}c0=A.j([],u.bm)
for(b3=u.L,a9=0;a9<d;++a9){b4=a8[a9]
b8=A.dY(b4.b,f,15)
b9=A.dY(b4.c,256,15)
c1=A.dY(b4.d,256,15)
c2=A.dY(b4.e,256,15)
c3=A.dY(b4.f,40,15)
c4=new A.ig(f,b8,b9,c1,c2,c3)
A.fI(d6,f,b8)
A.fI(d6,256,b9)
A.fI(d6,256,c1)
A.fI(d6,256,c2)
A.fI(d6,40,c3)
c4.r=b3.a(A.dZ(new Int32Array(A.p(b8)),f))
c4.w=b3.a(A.dZ(new Int32Array(A.p(b9)),256))
c4.x=b3.a(A.dZ(new Int32Array(A.p(c1)),256))
c4.y=b3.a(A.dZ(new Int32Array(A.p(c2)),256))
c4.z=b3.a(A.dZ(new Int32Array(A.p(c3)),40))
B.c.D(c0,c4)}for(b1=0,b2=0,a5=0;a5<c;++a5){b8=b[a5]
if(!(b8>=0&&b8<c0.length))return A.a(c0,b8)
c5=c0[b8]
if(s[a5]!==0){if(!(b1<j))return A.a(i,b1)
b5=i[b1]
b6=b1+1
b7=r[b1]
b8=c5.r
b9=c5.b
if(b5>=0){b8===$&&A.c()
c1=280+b5
b3.a(b8)
b3.a(b9)
if(!(c1<b8.length))return A.a(b8,c1)
b8=b8[c1]
if(!(c1<b9.length))return A.a(b9,c1)
d6.P(b8,b9[c1])}else{b8===$&&A.c()
if(!(b7>=0&&b7<a2))return A.a(d8,b7)
c1=d8[b7]
b3.a(b8)
b3.a(b9)
b8=B.c.h(b8,c1)
if(c1>>>0!==c1||c1>=b9.length)return A.a(b9,c1)
d6.P(b8,b9[c1])
c1=c5.w
c1===$&&A.c()
if(!(b7<g))return A.a(d7,b7)
b9=d7[b7]
b3.a(c1)
b8=b3.a(c5.c)
c1=B.c.h(c1,b9)
if(b9>>>0!==b9||b9>=b8.length)return A.a(b8,b9)
d6.P(c1,b8[b9])
b9=c5.x
b9===$&&A.c()
if(!(b7<a7))return A.a(d9,b7)
b8=d9[b7]
b3.a(b9)
c1=b3.a(c5.d)
b9=B.c.h(b9,b8)
if(b8>>>0!==b8||b8>=c1.length)return A.a(c1,b8)
d6.P(b9,c1[b8])
b8=c5.y
b8===$&&A.c()
if(!(b7<b0))return A.a(e0,b7)
c1=e0[b7]
b3.a(b8)
b9=b3.a(c5.e)
b8=B.c.h(b8,c1)
if(c1>>>0!==c1||c1>=b9.length)return A.a(b9,c1)
d6.P(b8,b9[c1])}b1=b6}else{if(!(b2<n))return A.a(q,b2)
c6=q[b2]
if(!(b2<d4))return A.a(p,b2)
c7=p[b2];++b2
b8=c5.r
b8===$&&A.c()
b9=A.ix(c6)
b3.a(b8)
c1=b3.a(c5.b)
if(!(b9>=0&&b9<b8.length))return A.a(b8,b9)
b8=b8[b9]
if(!(b9<c1.length))return A.a(c1,b9)
d6.P(b8,c1[b9])
c8=A.pj(c6)
c9=c8.a
if(c9>0)d6.P(c8.b,c9)
d0=A.fF(e1,c7)
b8=c5.z
b8===$&&A.c()
b9=A.fG(d0)
b3.a(b8)
c1=b3.a(c5.f)
if(!(b9>=0&&b9<b8.length))return A.a(b8,b9)
b8=b8[b9]
if(!(b9<c1.length))return A.a(c1,b9)
d6.P(b8,c1[b9])
d1=A.n_(d0)
d2=d1.a
if(d2>0)d6.P(d1.b,d2)}}},
kR(b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=B.a.a_(c5,c4)
for(t=b8.length,s=c0.length,r=c1.length,q=c2.length,p=b4.length,o=b5.length,n=b6.length,m=b7.length,l=c3.length,k=b9.length,j=u.d,i=null,h=0;h<3;++h){g=B.e2[h]
f=B.a.O(1,g)
e=B.a.k(c4+f-1,g)
d=B.a.k(b3+f-1,g)
f=e*d
if(f<2||f>2600)continue
c=J.ap(f,j)
for(b=0;b<f;++b)c[b]=A.fh(c6)
for(a=0,a0=0,a1=0,a2=0,a3=0;a3<t;++a3){if(!(a3<q))return A.a(c2,a3)
a4=c2[a3]
while(a5=a4-a1,a5>=c4){a1+=c4;++a2}a5=B.a.a5(a2,g)*e+B.a.k(a5,g)
if(!(a5<f))return A.a(c,a5)
a6=c[a5]
if(b8[a3]!==0){if(!(a<l))return A.a(c3,a)
a7=c3[a]
a8=a+1
if(!(a<k))return A.a(b9,a)
a9=b9[a]
if(a7>=0)a6.fN(a7)
else{if(!(a9>=0&&a9<p))return A.a(b4,a9)
a5=b4[a9]
if(!(a9<o))return A.a(b5,a9)
b0=b5[a9]
if(!(a9<n))return A.a(b6,a9)
b1=b6[a9]
if(!(a9<m))return A.a(b7,a9)
a6.fQ(a5,b0,b1,b7[a9])}a=a8}else{if(!(a0<s))return A.a(c0,a0)
a5=c0[a0]
if(!(a0<r))return A.a(c1,a0)
a6.fO(a5,c1[a0]);++a0}}b2=A.uO(c)
if(b2!=null)f=i==null||b2.c<i.d.c
else f=!1
if(f)i=new A.lg(g,e,d,b2)}return i},
lb(a,b){var t,s,r,q,p,o=b.b,n=o*b.c,m=new Uint8Array(n),l=new Uint8Array(n),k=new Uint8Array(n),j=new Uint8Array(n)
B.d.a7(j,0,n,255)
for(t=b.d.a,s=t.length,r=0;r<n;++r){if(!(r<s))return A.a(t,r)
q=t[r]
p=B.a.k(q,8)
if(!(r<n))return A.a(m,r)
m[r]=p&255
if(!(r<n))return A.a(l,r)
l[r]=q&255}this.cO(a,m,l,k,j,o,n,!1)},
iv(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.mq(u.p)
for(t=d.length,s=a.length,r=b.length,q=c.length,p=0;p<e;++p){if(!(p<t))return A.a(d,p)
o=d[p]
if(!(p<s))return A.a(a,p)
n=a[p]
if(!(p<r))return A.a(b,p)
m=b[p]
if(!(p<q))return A.a(c,p)
if(l.D(0,(o<<24|n<<16|m<<8|c[p])>>>0)&&l.a>256)return null}t=A.r(l,l.$ti.c)
B.c.ev(t)
return new Uint32Array(A.p(t))},
ld(b4,b5,b6,b7,b8,b9,c0,c1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b5.length
b4.P(1,1)
b4.P(3,2)
b4.P(b3-1,8)
t=new Uint8Array(b3)
s=new Uint8Array(b3)
r=new Uint8Array(b3)
q=new Uint8Array(b3)
for(p=0,o=0,n=0,m=0,l=0;l<b3;++l,m=j,n=g,o=h,p=i){k=b5[l]
j=k>>>24&255
i=k>>>16&255
h=k>>>8&255
g=k&255
if(!(l<b3))return A.a(t,l)
t[l]=i-p&255
if(!(l<b3))return A.a(s,l)
s[l]=h-o&255
if(!(l<b3))return A.a(r,l)
r[l]=g-n&255
if(!(l<b3))return A.a(q,l)
q[l]=j-m&255}this.cO(b4,t,s,r,q,b3,b3,!1)
b4.P(0,1)
f=u.p
e=A.E(f,f)
for(l=0;l<b3;++l)e.i(0,b5[l],l)
if(b3>16)d=0
else if(b3>4)d=1
else{f=b3>2?2:3
d=f}c=A.rV(c0,d)
b=c*c1
a=new Uint8Array(b)
a0=new Uint8Array(b)
if(d===0)for(f=c0*c1,a1=b9.length,a2=b6.length,a3=b7.length,a4=b8.length,l=0;l<f;++l){if(!(l<a1))return A.a(b9,l)
a5=b9[l]
if(!(l<a2))return A.a(b6,l)
a6=b6[l]
if(!(l<a3))return A.a(b7,l)
a7=b7[l]
if(!(l<a4))return A.a(b8,l)
a7=e.h(0,(a5<<24|a6<<16|a7<<8|b8[l])>>>0)
a7.toString
if(!(l<b))return A.a(a,l)
a[l]=a7}else{a8=B.a.a5(8,d)
for(f=b9.length,a1=b6.length,a2=b7.length,a3=b8.length,a4=B.a.O(1,d)-1,a9=0;a9<c1;++a9)for(a5=a9*c0,a6=a9*c,b0=0;b0<c0;++b0){l=a5+b0
if(!(l>=0&&l<f))return A.a(b9,l)
a7=b9[l]
if(!(l<a1))return A.a(b6,l)
b1=b6[l]
if(!(l<a2))return A.a(b7,l)
b2=b7[l]
if(!(l<a3))return A.a(b8,l)
b2=e.h(0,(a7<<24|b1<<16|b2<<8|b8[l])>>>0)
b2.toString
b1=a6+B.a.a5(b0,d)
if(!(b1<b))return A.a(a,b1)
a7=a[b1]
b2=B.a.O(b2,((b0&a4)>>>0)*a8)
if(!(b1<b))return A.a(a,b1)
a[b1]=(a7|b2)>>>0}}this.cO(b4,a0,a,a0,a0,c,b,!0)},
il(a,b,c,d){var t,s,r,q,p,o,n,m
for(t=a.length,s=b.length,r=a.$flags|0,q=c.length,p=c.$flags|0,o=0;o<d;++o){if(!(o<t))return A.a(a,o)
n=a[o]
if(!(o<s))return A.a(b,o)
m=b[o]
r&2&&A.b(a)
a[o]=n-m&255
if(!(o<q))return A.a(c,o)
m=c[o]
n=b[o]
p&2&&A.b(c)
c[o]=m-n&255}},
l8(a,b,c,d){var t,s,r,q,p,o,n,m
u.o6.a(d)
t=b*c
s=new Uint8Array(t)
r=new Uint8Array(t)
q=new Uint8Array(t)
p=new Uint8Array(t)
B.d.a7(p,0,t,255)
for(o=d.length,n=0;n<t;++n){if(!(n<o))return A.a(d,n)
m=d[n]
s[n]=m.c&255
r[n]=m.b&255
q[n]=m.a&255}this.cO(a,s,r,q,p,b,t,!1)}}
A.lg.prototype={}
A.ig.prototype={}
A.lz.prototype={
$0(){var t,s,r=new Float64Array(4096)
for(t=1;t<4096;++t){s=Math.log(t)
if(!(t<4096))return A.a(r,t)
r[t]=s}return r},
$S:18}
A.fg.prototype={
fQ(a,b,c,d){var t,s=this,r=s.b
if(!(b>=0&&b<r.length))return A.a(r,b)
t=r[b]
r.$flags&2&&A.b(r)
r[b]=t+1
if(t===0)s.c8(0,b)
r=s.c
if(!(a>=0&&a<256))return A.a(r,a)
t=r[a]
r.$flags&2&&A.b(r)
r[a]=t+1
if(t===0)s.c8(1,a)
r=s.d
if(!(c>=0&&c<256))return A.a(r,c)
t=r[c]
r.$flags&2&&A.b(r)
r[c]=t+1
if(t===0)s.c8(2,c)
r=s.e
if(!(d>=0&&d<256))return A.a(r,d)
t=r[d]
r.$flags&2&&A.b(r)
r[d]=t+1
if(t===0)s.c8(3,d)},
fN(a){var t,s=this.b,r=280+a
if(!(r>=0&&r<s.length))return A.a(s,r)
t=s[r]
s.$flags&2&&A.b(s)
s[r]=t+1
if(t===0)this.c8(0,r)},
fO(a,b){var t,s=this,r=s.b
if(!(a>=0&&a<r.length))return A.a(r,a)
t=r[a]
r.$flags&2&&A.b(r)
r[a]=t+1
if(t===0)s.c8(0,a)
r=s.f
if(!(b>=0&&b<40))return A.a(r,b)
t=r[b]
r.$flags&2&&A.b(r)
r[b]=t+1
if(t===0)s.c8(4,b)},
cQ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
for(t=this.Q,s=this.as,r=0;r<5;++r){q=this.gcE()[r]
p=a.gcE()[r]
o=t[r]
n=s[r]
for(m=p.length,l=q.length,k=o.length,j=0;j<n;++j){if(!(j<k))return A.a(o,j)
i=o[j]
if(!(i>=0&&i<m))return A.a(p,i)
if(p[i]===0)a.c8(r,i)
h=p[i]
if(!(i<l))return A.a(q,i)
g=q[i]
p.$flags&2&&A.b(p)
p[i]=h+g}}a.z=!1},
gcg(){var t,s,r,q,p,o,n,m,l=this
l.dV()
for(t=l.y,s=l.w,r=l.x,q=0,p=0;p<5;++p){o=s[p]
n=r[p]
if(n===0)o=0
else{if(n<4096){m=$.fJ()
if(!(n>=0&&n<m.length))return A.a(m,n)
m=m[n]}else m=Math.log(n)
m=(o+n*m)/0.6931471805599453
o=m}q+=o+t[p]*4}return q},
hf(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
a3.dV()
a4.dV()
for(t=a3.x,s=a4.x,r=a3.w,q=a3.y,p=a4.Q,o=a4.as,n=0,m=0;m<5;++m){l=a3.gcE()[m]
k=a4.gcE()[m]
j=r[m]
i=q[m]
h=p[m]
g=o[m]
for(f=h.length,e=l.length,d=k.length,c=0;c<g;++c){if(!(c<f))return A.a(h,c)
b=h[c]
if(!(b>=0&&b<e))return A.a(l,b)
a=l[b]
if(!(b<d))return A.a(k,b)
a0=k[b]
if(a>0){if(a<4096){a1=$.fJ()
if(!(a<a1.length))return A.a(a1,a)
a1=a1[a]}else a1=Math.log(a)
j+=a*a1}else ++i
a2=a+a0
if(a2<4096){a1=$.fJ()
if(!(a2<a1.length))return A.a(a1,a2)
a1=a1[a2]}else a1=Math.log(a2)
j-=a2*a1}f=t[m]+s[m]
if(f===0)f=0
else{if(f<4096){e=$.fJ()
if(!(f>=0&&f<e.length))return A.a(e,f)
e=e[f]}else e=Math.log(f)
e=(j+f*e)/0.6931471805599453
f=e}n+=f+i*4}return n},
gcE(){var t,s=this,r=s.r
if(r===$){t=A.j([s.b,s.c,s.d,s.e,s.f],u.gF)
s.r!==$&&A.pr()
s.r=t
r=t}return r},
c8(a,b){var t,s,r,q,p,o=this.Q
if(!(a<5))return A.a(o,a)
t=o[a]
s=this.as
r=s[a]
if(r===t.length){q=r===0?8:r*2
p=new Int32Array(q)
B.q.ai(p,0,r,t)
B.c.i(o,a,p)
t=p}t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=b
s.$flags&2&&A.b(s)
s[a]=r+1},
dV(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
if(a.z)return
for(t=a.w,s=t.$flags|0,r=a.x,q=r.$flags|0,p=a.y,o=p.$flags|0,n=a.Q,m=a.as,l=0;l<5;++l){k=a.gcE()[l]
j=n[l]
i=m[l]
for(h=j.length,g=k.length,f=0,e=0,d=0;d<i;++d){if(!(d<h))return A.a(j,d)
c=j[d]
if(!(c>=0&&c<g))return A.a(k,c)
b=k[c]
if(b<4096){c=$.fJ()
if(!(b<c.length))return A.a(c,b)
c=c[b]}else c=Math.log(b)
f-=b*c
e+=b}s&2&&A.b(t)
t[l]=f
q&2&&A.b(r)
r[l]=e
o&2&&A.b(p)
p[l]=i}a.z=!0}}
A.kK.prototype={}
A.lG.prototype={
$2(a,b){var t,s,r
A.l(a)
A.l(b)
t=this.a
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
r=t[a]
if(!(b>=0&&b<s))return A.a(t,b)
return B.a.cb(r,t[b])},
$S:32}
A.bR.prototype={}
A.cW.prototype={
ab(){return"VP8LImageTransformType."+this.b}}
A.i9.prototype={
lW(a,b,c,d,e,f){var t,s,r,q,p=this,o=p.b
switch(p.a.a){case 2:p.lh(e,f,(b-a)*o)
break
case 0:p.m_(a,b,c,d,e,f)
if(b!==p.c){t=f-o
B.m.a4(e,t,t+o,c,f+(b-a-1)*o)}break
case 1:p.lq(a,b,c,d,e,f)
break
case 3:if(d===f&&p.e>0){s=b-a
r=s*A.cd(o,p.e)
q=f+s*o-r
B.m.a4(e,q,q+r,c,f)
p.h2(a,b,c,q,e,f)}else p.h2(a,b,c,d,e,f)
break}},
lp(a,b,c,d){var t,s,r,q,p,o,n=this.e,m=B.a.a5(8,n),l=this.b,k=this.d
if(m<8){t=B.a.O(1,n)-1
s=B.a.O(1,m)-1
for(r=a;r<b;++r)for(q=0,p=0;p<l;++p){if((p&t)>>>0===0){q=J.d(c.a,c.d);++c.d}n=(q&s)>>>0
if(!(n>=0&&n<k.length))return A.a(k,n)
n=k[n]
J.Z(d.a,d.d,n>>>8&255);++d.d
q=B.a.k(q,m)}}else for(r=a;r<b;++r)for(p=0;p<l;++p){o=J.d(c.a,c.d);++c.d
if(!(o>=0&&o<k.length))return A.a(k,o)
n=k[o]
J.Z(d.a,d.d,n>>>8&255);++d.d}},
h2(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this.e,j=B.a.a5(8,k),i=this.b,h=this.d
if(j<8){t=B.a.O(1,k)-1
s=B.a.O(1,j)-1
for(k=e.$flags|0,r=c.length,q=a;q<b;++q)for(p=0,o=0;o<i;++o,f=m){if((o&t)>>>0===0){n=d+1
if(!(d>=0&&d<r))return A.a(c,d)
p=c[d]>>>8&255
d=n}m=f+1
l=p&s
if(!(l>=0&&l<h.length))return A.a(h,l)
l=h[l]
k&2&&A.b(e)
if(!(f>=0&&f<e.length))return A.a(e,f)
e[f]=l
p=B.a.a5(p,j)}}else for(k=c.length,r=e.$flags|0,q=a;q<b;++q)for(o=0;o<i;++o,f=m,d=n){m=f+1
h.toString
n=d+1
if(!(d>=0&&d<k))return A.a(c,d)
l=c[d]>>>8&255
if(!(l<h.length))return A.a(h,l)
l=h[l]
r&2&&A.b(e)
if(!(f>=0&&f<e.length))return A.a(e,f)
e[f]=l}},
lq(a4,a5,a6,a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.b,a0=b.e,a1=B.a.O(1,a0)-1,a2=A.cd(a,a0),a3=B.a.k(a4,b.e)*a2
for(a0=a6.length,t=a8.$flags|0,s=a4;s<a5;){r=new Uint8Array(3)
for(q=a3,p=0;p<a;++p){if((p&a1)>>>0===0){o=b.d
n=q+1
if(!(q<o.length))return A.a(o,q)
o=o[q]
r[0]=o&255
r[1]=o>>>8&255
r[2]=o>>>16&255
q=n}o=a9+p
m=a7+p
if(!(m<a0))return A.a(a6,m)
m=a6[m]
l=m>>>8&255
k=r[0]
j=$.au()
j.$flags&2&&A.b(j)
j[0]=k
k=$.aF()
if(0>=k.length)return A.a(k,0)
i=k[0]
j[0]=l
h=k[0]
g=$.iA()
g.$flags&2&&A.b(g)
g[0]=i*h
f=$.m7()
if(0>=f.length)return A.a(f,0)
e=(m>>>16&255)+(f[0]>>>5)>>>0&255
j[0]=r[1]
i=k[0]
j[0]=l
g[0]=i*k[0]
d=f[0]
j[0]=r[2]
i=k[0]
j[0]=e
g[0]=i*k[0]
c=f[0]
t&2&&A.b(a8)
if(!(o<a8.length))return A.a(a8,o)
a8[o]=(m&4278255360|e<<16|((m&255)+(d>>>5)>>>0)+(c>>>5)>>>0&255)>>>0}a9+=a
a7+=a;++s
if((s&a1)>>>0===0)a3+=a2}},
cn(a,b){return(((a&4278255360)>>>0)+((b&4278255360)>>>0)&4278255360|(a&16711935)+(b&16711935)&16711935)>>>0},
m_(b0,b1,b2,b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=4278190080,a9=a7.b
if(b0===0){t=b2.length
if(!(b3<t))return A.a(b2,b3)
s=a7.cn(b2[b3],a8)
b4.$flags&2&&A.b(b4)
r=b4.length
if(!(b5<r))return A.a(b4,b5)
b4[b5]=s
q=b3+1
p=b5+1
o=a9-1
n=b4[b5]
for(s=b4.$flags|0,m=0;m<o;++m){l=q+m
if(!(l<t))return A.a(b2,l)
n=a7.cn(b2[l],n)
l=p+m
s&2&&A.b(b4)
if(!(l<r))return A.a(b4,l)
b4[l]=n}b3+=a9
b5+=a9;++b0}t=a7.e
k=B.a.O(1,t)
j=k-1
i=A.cd(a9,t)
h=B.a.k(b0,a7.e)*i
for(t=b2.length,s=~j,r=b4.length,g=b0;g<b1;){l=b5-a9
if(!(l>=0&&l<r))return A.a(b4,l)
f=b4[l]
if(!(b3<t))return A.a(b2,b3)
l=a7.cn(b2[b3],f)
b4.$flags&2&&A.b(b4)
if(!(b5<r))return A.a(b4,b5)
b4[b5]=l
for(e=h,d=1;d<a9;d=a0,e=c){l=a7.d
c=e+1
if(!(e<l.length))return A.a(l,e)
b=l[e]>>>8&15
a=$.t9[b]
a0=((d&s)>>>0)+k
if(a0>a9)a0=a9
a1=b3+d
l=b5+d
a2=l-a9
a3=a0-d
if(b===0)for(a4=b4.$flags|0,m=0;m<a3;++m){a5=l+m
a6=a1+m
if(!(a6>=0&&a6<t))return A.a(b2,a6)
a6=a7.cn(b2[a6],a8)
a4&2&&A.b(b4)
if(!(a5>=0&&a5<r))return A.a(b4,a5)
b4[a5]=a6}else if(b===1){a4=l-1
if(!(a4>=0&&a4<r))return A.a(b4,a4)
n=b4[a4]
for(a4=b4.$flags|0,m=0;m<a3;++m){a5=a1+m
if(!(a5>=0&&a5<t))return A.a(b2,a5)
n=a7.cn(b2[a5],n)
a5=l+m
a4&2&&A.b(b4)
if(!(a5>=0&&a5<r))return A.a(b4,a5)
b4[a5]=n}}else for(m=0;m<a3;++m){a4=l+m
a5=a4-1
if(!(a5>=0&&a5<r))return A.a(b4,a5)
f=a.$3(b4[a5],b4,a2+m)
a5=a1+m
if(!(a5>=0&&a5<t))return A.a(b2,a5)
a5=a7.cn(b2[a5],f)
b4.$flags&2&&A.b(b4)
if(!(a4>=0&&a4<r))return A.a(b4,a4)
b4[a4]=a5}}b3+=a9
b5+=a9;++g
if((g&j)>>>0===0)h+=i}},
lh(a,b,c){var t,s,r,q,p,o
for(t=a.length,s=a.$flags|0,r=0;r<c;++r){q=b+r
if(!(q<t))return A.a(a,q)
p=a[q]
o=p>>>8&255
s&2&&A.b(a)
a[q]=(p&4278255360|(p&16711935)+(o<<16|o)&16711935)>>>0}}}
A.kV.prototype={
gaT(){var t=this,s=t.d
if(s>1||t.e>=4||t.f>1||t.r!==0)return!1
return!0},
ei(a,b,c){var t,s,r,q,p,o,n=this
if(!n.gaT())return!1
t=n.e
if(!(t<4))return A.a(B.c6,t)
s=B.c6[t]
if(n.d===0){t=n.b
r=a*t
q=n.a
B.d.a4(c,r,r+b*t,q.a,q.d-q.b+r)}else{t=a+b
q=n.x
q===$&&A.c()
q.dx=c
p=q.c
if(n.y)t=q.iM(p.a,p.b,t)
else{o=q.cx
o.toString
q=q.dR(o,p.a,p.b,t,u.kX.a(q.glJ()))
t=q}if(!t)return!1}if(s!=null){t=n.b
s.$6(t,n.c,t,a,b,c)}if(n.f===1)if(!n.je(c,n.b,n.c,a,b))return!1
if(a+b>=n.c)n.w=!0
return!0},
je(a,b,c,d,e){if(b<=0||c<=0||d<0||e<0||d+e>c)return!1
return!0}}
A.bP.prototype={
hv(a){var t,s
a.ap(A.n1(this.a))
t=this.b
s=t.length
a.ad(s)
a.ap(t)
if((s&1)===1)a.C(0)}}
A.fl.prototype={
ib(a,b){var t=this,s=a.F()
t.w=0
t.f=(s&1)!==0
t.r=(s&2)===0
t.x=a.d-a.b
t.y=b-16}}
A.hm.prototype={}
A.h2.prototype={}
A.h3.prototype={}
A.em.prototype={
gq(a){return this.a.length-this.b},
h(a,b){var t=this.a,s=this.b+A.l(b)
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]}}
A.el.prototype={
h(a,b){var t
A.l(b)
t=this.a
if(!(b<t.length))return A.a(t,b)
return t[b]},
ck(a,b){var t,s,r,q,p,o=b.d0()&255,n=this.a
if(!(a<n.length))return A.a(n,a)
t=n[a]
s=t.a
r=t.b+o
if(!(r<s.length))return A.a(s,r)
q=s[r].a-8
if(q>0){b.a+=8
p=b.d0()
n=n[a]
t=n.a
s=n.b+o
if(!(s<t.length))return A.a(t,s)
o=o+t[s].b+((p&B.a.U(1,q)-1)>>>0)}else n=t
t=b.a
s=n.a
n=n.b+o
if(!(n>=0&&n<s.length))return A.a(s,n)
n=s[n]
b.a=t+n.a
return n.b}}
A.en.prototype={}
A.h4.prototype={
eB(a){var t=this.b=this.a,s=A.mf(a)
t.e=a
t.b=t.a=s}}
A.dO.prototype={
ab(){return"WebPFormat."+this.b}}
A.bQ.prototype={$iM:1}
A.ex.prototype={}
A.kW.prototype={
aN(a){var t,s=A.x(u.L.a(a),!1,null,0)
this.c=s
try{s=this.f3(s)
return s}catch(t){return!1}},
aD(a){return A.P(new A.l_(this,u.L.a(a)),u.f7)},
l7(a){var t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.x(u.L.a(a),!1,j,0)
k.c=i
if(!k.f3(i))return j
i=new A.ex(B.aq,A.j([],u.J))
k.a=i
t=k.c
t.toString
if(!k.f5(t,i))return j
i=k.a
switch(i.f.a){case 3:t=k.b
A.as(i.a,i.b,t,!1)
for(i=k.a,s=i.z,r=s.length,q=0;q<s.length;s.length===r||(0,A.J)(s),++q,i=m){p=s[q]
i=p.c
o=p.d
A.as(i,o,t,!1)
n=p.a
m=k.a
l=m.a
if(n+i>l||p.b+o>m.b)throw A.f(A.m("WebP frame "+i+"x"+o+" at "+n+","+p.b+" is outside the "+l+"x"+m.b+" canvas"))}i.as=i.z.length
return i
case 2:t=k.c
t.toString
t.d=i.ay
if(!A.kH(t,i).ci())return j
i=k.a
A.as(i.a,i.b,k.b,!1)
i=k.a
i.as=i.z.length
return i
case 1:t=k.c
t.toString
t.d=i.ay
if(!A.ky(t,i).ci())return j
i=k.a
A.as(i.a,i.b,k.b,!1)
i=k.a
i.as=i.z.length
return i
case 0:throw A.f(A.m("Unknown format for WebP"))}},
av(a){return A.P(new A.kY(this,a),u.H)},
iY(a){var t,s,r,q,p=this,o=p.c
if(o==null||p.a==null)return null
t=p.a
if(t.e){t=t.z
s=t.length
if(a>=s)return null
if(!(a<s))return A.a(t,a)
r=t[a]
t=r.y
t===$&&A.c()
s=r.x
s===$&&A.c()
return p.l6(o.cm(t,s),a,r.d,r.c)}s=t.f
if(s===B.ar){q=o.cm(t.ch,t.ay)
o=p.a
o.toString
return A.kH(q,o).bY()}else if(s===B.aS){q=o.cm(t.ch,t.ay)
o=p.a
o.toString
return A.ky(q,o).bY()}return null},
b2(a,b){return A.P(new A.kZ(this,u.L.a(a),b),u.H)},
l5(a,b){if(this.aD(u.L.a(a))==null)return null
this.a.toString
return this.av(b)},
l6(a,b,c,d){var t,s,r=A.j([],u.J),q=new A.ex(B.aq,r)
if(!this.f5(a,q))return null
if(q.e||r.length!==0||q.f===B.ct)throw A.f(A.m("WebP frame holds an animation"))
r=q.f
t=r===B.ar
if(!t&&r!==B.aS)return null
q.as=this.a.as
r=new A.kX(a,q)
if(!(t?A.kH(r.$0(),q).ci():A.ky(r.$0(),q).ci()))return null
s=q.a
if(s!==d||q.b!==c)throw A.f(A.m("WebP frame bitstream size "+s+"x"+q.b+" does not match its frame size "+d+"x"+c))
return t?A.kH(r.$0(),q).bY():A.ky(r.$0(),q).bY()},
f3(a){if(a.am(4)!=="RIFF")return!1
a.l()
if(a.am(4)!=="WEBP")return!1
return!0},
f5(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h
for(t=a.c,s=a.b;a.d<t;){r=a.am(4)
q=a.l()
p=q+1>>>1<<1>>>0
o=a.d
n=o-s
switch(r){case"VP8X":if(!this.jA(a,b))return!1
break
case"VP8 ":b.ay=n
b.ch=q
b.f=B.aS
break
case"VP8L":b.ay=n
b.ch=q
b.f=B.ar
break
case"ALPH":b.toString
o=a.a
m=a.e
l=J.a3(o)
k=l.gq(o)
l=l.gq(o)
o=new A.ah(o,0,Math.min(k,l),0,m)
b.at=o
o.d=a.d
a.d+=p
break
case"ANIM":b.f=B.ct
j=a.l()
o=new Uint8Array(4)
o[0]=j>>>16&255
o[1]=j>>>8&255
o[2]=j&255
o[3]=j>>>24&255
b.c=new A.dg(o)
b.y=a.n()
break
case"ANMF":if(!this.jv(a,b,q))return!1
break
case"ICCP":b.toString
i=a.au(q)
a.d=a.d+(i.c-i.d)
b.r=i.Y()
break
case"EXIF":b.toString
b.w=a.am(q)
break
case"XMP ":b.toString
a.am(q)
break
default:a.d=o+p
break}o=a.d
h=p-(o-s-n)
if(h>0)a.d=o+h}if(!b.d)b.d=b.at!=null
return b.f!==B.aq},
jA(a,b){var t,s,r,q,p=a.F()
if((p&192)!==0)return!1
t=B.a.k(p,4)
s=B.a.k(p,1)
if((p&1)!==0)return!1
if(a.bu()!==0)return!1
r=a.bu()
q=a.bu()
b.a=r+1
b.b=q+1
b.e=(s&1)!==0
b.d=(t&1)!==0
return!0},
jv(a,b,c){var t=new A.hm(a.bu()*2,a.bu()*2,a.bu()+1,a.bu()+1,a.bu())
t.ib(a,c)
if(t.w!==0)return!1
B.c.D(b.z,t)
return!0}}
A.l_.prototype={
$0(){return this.a.l7(this.b)},
$S:33}
A.kY.prototype={
$0(){return this.a.iY(this.b)},
$S:1}
A.kZ.prototype={
$0(){return this.a.l5(this.b,this.c)},
$S:1}
A.kX.prototype={
$0(){var t=this.b
return this.a.cm(t.ch,t.ay)},
$S:34}
A.l0.prototype={
cT(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
A.lH(a)
t=a.gac().length>1
if(t)A.tb(a)
s=A.tc(a)
r=A.te(a)
q=this.f1(a)
p=q.length>1
if(!t&&s==null&&r==null&&!p)return A.p1(q)
o=r!=null
n=p||A.td(a)
m=s!=null
l=o?32:0
n=n?16:0
k=m?8:0
j=t?2:0
i=a.gW()
h=a.gN()
g=A.ad(!1,8192)
g.C(l|n|k|j|0)
g.C(0)
g.C(0)
g.C(0)
A.dW(g,i-1)
A.dW(g,h-1)
f=A.j([new A.bP("VP8X",J.H(B.d.gt(g.c),0,g.a))],u.V)
if(o)B.c.D(f,new A.bP("ICCP",r))
if(t){e=a.f
o=A.l1(e,new A.l2())
n=A.l1(e,new A.l3())
l=A.l1(e,new A.l4())
k=A.l1(e,new A.l5())
j=a.r
g=A.ad(!1,8192)
g.ad((k<<24|o<<16|n<<8|l)>>>0)
g.ar(B.a.p(j,0,65535))
B.c.D(f,new A.bP("ANIM",J.H(B.d.gt(g.c),0,g.a)))
for(o=a.gac(),n=o.length,d=0;d<o.length;o.length===n||(0,A.J)(o),++d){c=o[d]
l=c.a
k=l==null
j=k?null:l.a
if(j==null)j=0
l=k?null:l.b
if(l==null)l=0
k=c.y
B.c.D(f,new A.bP("ANMF",A.uK(!1,!0,k,c===a?q:this.f1(c),l,j,0,0)))}}else B.c.bB(f,q)
if(m)B.c.D(f,new A.bP("EXIF",s))
return A.p1(f)},
f1(a){var t=A.j([new A.bP("VP8L",new A.kP(!0).lH(a))],u.V)
return t}}
A.l2.prototype={
$1(a){var t=a.a
if(!B.d.ga8(t)){if(0>=t.length)return A.a(t,0)
t=t[0]}else t=0
return t},
$S:8}
A.l3.prototype={
$1(a){return a.gB()},
$S:8}
A.l4.prototype={
$1(a){return a.gA()},
$S:8}
A.l5.prototype={
$1(a){return a.gv()},
$S:8}
A.h5.prototype={
ab(){return"IccProfileCompression."+this.b}}
A.c1.prototype={
lr(){var t,s=this
if(s.b===B.aB)return s.c
t=B.aZ.h8(u.L.a(s.c),null,15)
s.c=t
s.b=B.aB
return t},
h7(){var t,s=this
if(s.b===B.X)return s.c
t=A.iw(s.c,16777216)
s.c=t
s.b=B.X
return t}}
A.j8.prototype={
ab(){return"FrameType."+this.b}}
A.an.prototype={
gac(){var t=this.x
return t===$?this.x=A.j([],u.g):t},
i4(a,b,c,d){var t,s,r,q=this,p=a.gM(),o=a.gaz(),n=a.a
q.eS(d,b,p,o,n==null?null:n.gZ())
p=a.b
if(p!=null)q.b=A.hw(p,u.N,u.v)
p=a.d
if(p!=null){o=u.N
q.d=A.hw(p,o,o)}B.c.D(q.gac(),q)
if(!c){t=a.gac().length
for(p=u.g,s=1;s<t;++s){r=a.x
if(r===$)r=a.x=A.j([],p)
if(!(s<r.length))return A.a(r,s)
q.bW(A.eo(r[s],b,!1,d))}}},
i2(a,b,c){var t,s,r,q,p=this,o=a.b
if(o!=null)p.b=A.hw(o,u.N,u.v)
o=a.d
if(o!=null){t=u.N
p.d=A.hw(o,t,t)}B.c.D(p.gac(),p)
if(!b&&a.gac().length>1){s=a.gac().length
for(o=u.g,r=1;r<s;++r){q=a.x
if(q===$)q=a.x=A.j([],o)
if(!(r<q.length))return A.a(q,r)
p.bW(A.aM(q[r],!1,!1))}}},
i3(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
B.c.D(f.gac(),f)
if(a6>4)throw A.f(A.m("An Image can only have 1-4 channels."))
if(a6===3)a7=B.ax
else if(a6===4)a7=B.aw
else{t=a6===1?B.b4:B.b3
a7=t}if(a6===1)a7=B.b4
else if(a6===2)a7=B.b3
else if(a6===3){if(a7!==B.ax&&a7!==B.b2)a7=B.ax}else if(a6===4)if(a7!==B.b_&&a7!==B.aw&&a7!==B.b0&&a7!==B.b1)a7=B.aw
f.fd(b2,a3,d,e,a4,a6,a8,a9,!1)
t=f.a
if(t==null)return
s=J.G(t.gt(t))
r=J.H(b,c,null)
if(e===B.y)b0=B.b.aX(b2*a6/8)
else if(e===B.B){t=B.b.aX(b2*a6/4)
b0=t}else{t=b2*a6
if(e===B.C)t=B.b.aX(t/2)
else{q=B.jV.h(0,e)
q.toString
q=t*q
t=q}b0=t}p=f.a.gaq()
o=Math.min(b0,p)
for(n=0,m=0,l=0;l<a3;++l,m+=b0,n+=p)B.d.ai(s,n,n+o,A.kw(r,m,m+o))
if(a6===3&&a7===B.b2)for(t=f.a,t=t.gG(t);t.E();){k=t.gI()
j=k.gu()
k.su(k.gA())
k.sA(j)}else{t=a6===4
if(t&&a7===B.b0)for(t=f.a,t=t.gG(t);t.E();){k=t.gI()
j=k.gu()
i=k.gB()
h=k.gA()
k.su(k.gv())
k.sB(h)
k.sA(i)
k.sv(j)}else if(t&&a7===B.b1)for(t=f.a,t=t.gG(t);t.E();){k=t.gI()
j=k.gu()
i=k.gB()
h=k.gA()
k.su(k.gv())
k.sB(j)
k.sA(i)
k.sv(h)}else if(t&&a7===B.b_)for(t=f.a,t=t.gG(t);t.E();){k=t.gI()
j=k.gu()
i=k.gB()
h=k.gA()
g=k.gv()
k.su(h)
k.sB(i)
k.sA(j)
k.sv(g)}}},
bW(a){var t=this
if(a==null)a=A.aM(t,!0,!0)
a.z=t.gac().length
if(t.gac().length===0||B.c.gbP(t.gac())!==a)B.c.D(t.gac(),a)
return a},
cP(){return this.bW(null)},
fd(a,b,c,d,e,f,g,h,i){var t,s=this
if(a<0||b<0)throw A.f(A.bq("Invalid image dimensions "+a+"x"+b))
s.c=e
if(c!=null)s.e=A.ed(c)
t=!1
if(g==null)if(i)t=s.gM()===B.y||s.gM()===B.B||s.gM()===B.C||s.gM()===B.f||s.gM()===B.n
s.eS(a,b,d,f,t?s.iG(d,h,f):g)},
eS(a,b,c,d,e){var t,s,r=this,q=null
switch(c.a){case 0:if(e==null){t=B.b.aX(a*d/8)
s=new A.ds($,t,q,a,b,d)
t=Math.max(t*b,1)
s.d=new Uint8Array(t)
r.a=s}else{t=B.b.aX(a/8)
s=new A.ds($,t,e,a,b,1)
t=Math.max(t*b,1)
s.d=new Uint8Array(t)
r.a=s}break
case 1:if(e==null){t=B.b.aX(a*(d<<1>>>0)/8)
s=new A.dt($,t,q,a,b,d)
t=Math.max(t*b,1)
s.d=new Uint8Array(t)
r.a=s}else{t=B.b.aX(a/4)
s=new A.dt($,t,e,a,b,1)
t=Math.max(t*b,1)
s.d=new Uint8Array(t)
r.a=s}break
case 2:if(e==null){if(d===2)t=a
else if(d===4)t=a*2
else t=d===3?B.b.aX(a*1.5):B.b.aX(a/2)
s=new A.dv($,t,q,a,b,d)
t=Math.max(t*b,1)
s.d=new Uint8Array(t)
r.a=s}else{t=B.b.aX(a/2)
s=new A.dv($,t,e,a,b,1)
t=Math.max(t*b,1)
s.d=new Uint8Array(t)
r.a=s}break
case 3:if(e==null)r.a=A.nL(a,b,d)
else r.a=new A.dw(new Uint8Array(a*b),e,a,b,1)
break
case 4:t=a*b
if(e==null)r.a=new A.cu(new Uint16Array(t*d),q,a,b,d)
else r.a=new A.cu(new Uint16Array(t),e,a,b,1)
break
case 5:r.a=A.qM(a,b,d)
break
case 6:r.a=new A.es(new Int8Array(a*b*d),a,b,d)
break
case 7:r.a=new A.eq(new Int16Array(a*b*d),a,b,d)
break
case 8:r.a=new A.er(new Int32Array(a*b*d),a,b,d)
break
case 9:r.a=A.qK(a,b,d)
break
case 10:r.a=A.qL(a,b,d)
break
case 11:r.a=new A.ep(new Float64Array(a*b*4*d),a,b,d)
break}},
H(a){var t=this
return"Image("+t.gW()+", "+t.gN()+", "+t.gM().b+", "+t.gaz()+")"},
gW(){var t=this.a
t=t==null?null:t.a
return t==null?0:t},
gN(){var t=this.a
t=t==null?null:t.b
return t==null?0:t},
gM(){var t=this.a
t=t==null?null:t.gM()
return t==null?B.f:t},
gbc(){var t=this.a
t=t==null?null:t.gbc()
return t==null?B.Q:t},
gb3(){var t=this.e
return t==null?this.e=new A.bY(A.E(u.N,u.P)):t},
hF(a,b){var t=this,s=t.b;(s==null?t.b=A.E(u.N,u.v):s).i(0,a,b)
if(t.b.a===0)t.b=null},
gG(a){var t=this.a
return t.gG(t)},
gt(a){var t=this.a
t=t==null?null:t.gt(t)
if(t==null)t=B.d.gt(new Uint8Array(0))
return t},
Y(){var t=this.a
t=t==null?null:J.G(t.gt(t))
return t==null?J.G(this.gt(0)):t},
gcZ(a){var t=this.a
t=t==null?null:J.q6(t.gt(t))
return t==null?0:t},
gaz(){var t=this.a
t=t==null?null:t.gZ()
t=t==null?null:t.b
if(t==null){t=this.a
t=t==null?null:t.c}return t==null?0:t},
gb4(){var t=this.a
t=t==null?null:t.gb4()
return t===!0},
gaY(){var t=this.a
return(t==null?null:t.gZ())!=null},
gaK(){var t=this.a
t=t==null?null:t.gaK()
return t==null?0:t},
b_(a,b,c,d){var t=this.a
t=t==null?null:t.b_(a,b,c,d)
if(t==null)t=new A.be(new Uint8Array(0))
return t},
R(a,b,c){var t=this.a
t=t==null?null:t.R(a,b,c)
return t==null?new A.L():t},
ah(a,b){if(a<0||a>=this.gW()||b<0||b>=this.gN())return new A.L()
return this.R(a,b,null)},
er(a,b,c){switch(c.a){case 0:return this.ah(B.b.j(a),B.b.j(b))
case 1:case 3:return this.hA(a,b)
case 2:return this.hz(a,b)}},
hA(a,b){var t,s,r,q,p,o,n=this,m=B.b.j(a),l=m-(a>=0?0:1),k=l+1
m=B.b.j(b)
t=m-(b>=0?0:1)
s=t+1
m=new A.jn(a-l,b-t)
r=n.ah(l,t)
q=s>=n.gN()?r:n.ah(l,s)
p=k>=n.gW()?r:n.ah(k,t)
o=k>=n.gW()||s>=n.gN()?r:n.ah(k,s)
return n.b_(m.$4(r.gu(),p.gu(),q.gu(),o.gu()),m.$4(r.gB(),p.gB(),q.gB(),o.gB()),m.$4(r.gA(),p.gA(),q.gA(),o.gA()),m.$4(r.gv(),p.gv(),q.gv(),o.gv()))},
hz(c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=this,c2=B.b.j(c7),c3=c2-(c7>=0?0:1),c4=c3-1,c5=c3+1,c6=c3+2
c2=B.b.j(c8)
t=c2-(c8>=0?0:1)
s=t-1
r=t+1
q=t+2
p=c7-c3
o=c8-t
c2=new A.jm()
n=c1.ah(c3,t)
m=c4<0
l=!m
k=!l||s<0?n:c1.ah(c4,s)
j=s<0
i=j?n:c1.ah(c3,s)
h=j||c5>=c1.gW()?n:c1.ah(c5,s)
g=c6>=c1.gW()||j?n:c1.ah(c6,s)
f=c2.$5(p,k.gu(),i.gu(),h.gu(),g.gu())
e=c2.$5(p,k.gB(),i.gB(),h.gB(),g.gB())
d=c2.$5(p,k.gA(),i.gA(),h.gA(),g.gA())
c=c2.$5(p,k.gv(),i.gv(),h.gv(),g.gv())
b=m?n:c1.ah(c4,t)
a=c5>=c1.gW()?n:c1.ah(c5,t)
a0=c6>=c1.gW()?n:c1.ah(c6,t)
a1=c2.$5(p,b.gu(),n.gu(),a.gu(),a0.gu())
a2=c2.$5(p,b.gB(),n.gB(),a.gB(),a0.gB())
a3=c2.$5(p,b.gA(),n.gA(),a.gA(),a0.gA())
a4=c2.$5(p,b.gv(),n.gv(),a.gv(),a0.gv())
a5=!l||r>=c1.gN()?n:c1.ah(c4,r)
a6=r>=c1.gN()?n:c1.ah(c3,r)
a7=c5>=c1.gW()||r>=c1.gN()?n:c1.ah(c5,r)
a8=c6>=c1.gW()||r>=c1.gN()?n:c1.ah(c6,r)
a9=c2.$5(p,a5.gu(),a6.gu(),a7.gu(),a8.gu())
b0=c2.$5(p,a5.gB(),a6.gB(),a7.gB(),a8.gB())
b1=c2.$5(p,a5.gA(),a6.gA(),a7.gA(),a8.gA())
b2=c2.$5(p,a5.gv(),a6.gv(),a7.gv(),a8.gv())
b3=!l||q>=c1.gN()?n:c1.ah(c4,q)
b4=q>=c1.gN()?n:c1.ah(c3,q)
b5=c5>=c1.gW()||q>=c1.gN()?n:c1.ah(c5,q)
b6=c6>=c1.gW()||q>=c1.gN()?n:c1.ah(c6,q)
b7=c2.$5(p,b3.gu(),b4.gu(),b5.gu(),b6.gu())
b8=c2.$5(p,b3.gB(),b4.gB(),b5.gB(),b6.gB())
b9=c2.$5(p,b3.gA(),b4.gA(),b5.gA(),b6.gA())
c0=c2.$5(p,b3.gv(),b4.gv(),b5.gv(),b6.gv())
return c1.b_(c2.$5(o,f,a1,a9,b7),c2.$5(o,e,a2,b0,b8),c2.$5(o,d,a3,b1,b9),c2.$5(o,c,a4,b2,c0))},
cl(a,b,c){var t
if(u.mK.b(c))if(c.gbn().gZ()!=null)if(this.gaY()){t=this.a
if(t!=null)t.aG(a,b,c.gV(),0,0)
return}t=this.a
if(t!=null)t.ao(a,b,c.gu(),c.gB(),c.gA(),c.gv())},
gL(){var t=this.a
t=t==null?null:t.gL()
return t==null?0:t},
b1(a,b){var t=this.a
return t==null?null:t.b1(0,b)},
bK(a){return this.b1(0,null)},
eh(b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(b1==null)b1=a8.gM()
if(b2==null)b2=a8.gaz()
t=b0==null
if(t)b0=B.cc.h(0,b1)
s=!1
if(b1===a8.gM())if(b2===a8.gaz()){r=a8.a
s=(r==null?a9:r.gZ())==null}if(s){q=A.aM(a8,!1,!1)
if(!t)t=q.gaz()===2||q.gaz()===4
else t=!1
if(t)for(t=q.gac(),s=t.length,p=0;p<t.length;t.length===s||(0,A.J)(t),++p)for(r=t[p].a,r=r.gG(r);r.E();){o=r.gI()
b0.toString
o.sv(b0)}return q}for(t=a8.gac(),s=t.length,r=u.N,n=u.p,m=a9,p=0;p<t.length;t.length===s||(0,A.J)(t),++p,m=d){l=t[p]
k=l.a
j=k==null
i=j?a9:k.a
if(i==null)i=0
k=j?a9:k.b
if(k==null)k=0
j=l.e
j=j==null?a9:A.ed(j)
h=l.c
if(h==null)h=a9
else{g=h.a
f=h.b
h=h.c
h=new A.c1(g,f,new Uint8Array(h.subarray(0,A.iq(0,a9,h.length))))}g=l.f
g=g==null?a9:new A.be(new Uint8Array(A.p(g.a)))
f=l.w
e=l.r
q=A.a_(g,j,b1,l.y,f,k,h,e,b2,a9,B.f,i,!1)
k=l.d
q.smc(k!=null?A.hw(k,r,r):a9)
if(m!=null){m.bW(q)
d=m}else d=q
k=q.a
c=k==null?a9:k.gZ()
k=q.a
k=k==null?a9:k.gZ()
b=k==null?a9:k.gM()
if(b==null)b=b1
k=l.a
if(c!=null){a=A.E(n,n)
a0=k==null?a9:k.R(0,0,a9)
if(a0==null)a0=new A.L()
for(k=q.a,k=k.gG(k),j=c.b>3,a1=0;k.E();){a2=k.gI()
a3=B.b.aw(a0.gaU()*255)
a4=B.b.aw(a0.gaV()*255)
a5=B.b.aw(a0.gaW()*255)
a6=A.pq(a3,a4,a5,j?B.b.aw(a0.gae()*255):0)
if(a.aa(a6)){i=a.h(0,a6)
i.toString
a2.sV(i)}else{a.i(0,a6,a1)
a2.sV(a1)
a7=A.aD(a0,b0,b,b2,a9)
if(j)c.bj(a1,a7.gu(),a7.gB(),a7.gA(),a7.gv())
else c.bi(a1,a7.gu(),a7.gB(),a7.gA());++a1}a0.E()}}else{a0=k==null?a9:k.R(0,0,a9)
if(a0==null)a0=new A.L()
for(k=q.a,k=k.gG(k);k.E();){A.aD(a0,b0,a9,a9,k.gI())
a0.E()}}}m.toString
return m},
h3(a,b){return this.eh(null,a,b)},
aL(a){return this.eh(null,a,null)},
ls(a){return this.eh(null,null,a)},
li(a){var t,s,r,q
u.je.a(a)
if(this.d==null){t=u.N
this.d=A.E(t,t)}for(t=new A.X(a,a.r,a.e,A.k(a).m("X<1>"));t.E();){s=t.d
r=this.d
r.toString
q=a.h(0,s)
q.toString
r.i(0,s,q)}},
iG(a,b,c){var t,s=65536
switch(b.a){case 0:return null
case 1:return null
case 2:return null
case 3:t=a===B.n?s:256
return new A.b3(new Uint8Array(t*c),t,c)
case 4:t=a===B.n?s:256
return new A.eX(new Uint16Array(t*c),t,c)
case 5:t=a===B.n?s:256
return new A.dE(new Uint32Array(t*c),t,c)
case 6:t=a===B.n?s:256
return new A.eW(new Int8Array(t*c),t,c)
case 7:t=a===B.n?s:256
return new A.eU(new Int16Array(t*c),t,c)
case 8:t=a===B.n?s:256
return new A.eV(new Int32Array(t*c),t,c)
case 9:t=a===B.n?s:256
return new A.eR(new Uint16Array(t*c),t,c)
case 10:t=a===B.n?s:256
return new A.eS(new Float32Array(t*c),t,c)
case 11:t=a===B.n?s:256
return new A.eT(new Float64Array(t*c),t,c)}},
smc(a){this.d=u.lG.a(a)}}
A.jn.prototype={
$4(a,b,c,d){var t=this.b
return a+this.a*(b-a+t*(a+d-c-b))+t*(c-a)},
$S:36}
A.jm.prototype={
$5(a,b,c,d,e){var t=-b,s=a*a
return c+0.5*(a*(t+d)+s*(2*b-5*c+4*d-e)+s*a*(t+3*c-3*d+e))},
$S:37}
A.ao.prototype={
gZ(){return null}}
A.dr.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Uint16Array(s.length)
else s=new Uint16Array(A.p(s))
return new A.dr(s,t.a,t.b,t.c)},
gM(){return B.E},
gbc(){return B.aA},
gt(a){return B.w.gt(this.d)},
gaK(){return 16},
gaq(){return this.a*this.c*2},
gG(a){return A.o6(this)},
gq(a){return this.d.byteLength},
gL(){return 1},
gb4(){return!0},
b_(a,b,c,d){var t=new Uint16Array(4),s=new A.da(t)
t[0]=A.K(a)
t[1]=A.K(b)
t[2]=A.K(c)
t[3]=A.K(d)
t=s
return t},
R(a,b,c){if(c==null||!(c instanceof A.cG)||c.d!==this)c=A.o6(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*this.a*s+a*s
s=this.d
t=A.K(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d,p=A.K(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=A.K(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=A.K(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=A.K(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=A.K(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=A.K(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=A.K(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=A.K(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){}}
A.ct.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Float32Array(s.length)
else s=new Float32Array(A.p(s))
return new A.ct(s,t.a,t.b,t.c)},
gM(){return B.D},
gbc(){return B.aA},
gt(a){return B.r.gt(this.d)},
gaK(){return 32},
gG(a){return A.o7(this)},
gq(a){return this.d.byteLength},
gL(){return 1},
gaq(){return this.a*this.c*4},
gb4(){return!0},
b_(a,b,c,d){var t=A.qo(a,b,c,d)
return t},
R(a,b,c){if(c==null||!(c instanceof A.cH)||c.d!==this)c=A.o7(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t=this.c,s=b*this.a*t+a*t
t=this.d
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=c},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=c
if(s>2){s=r+1
if(!(s<t))return A.a(q,s)
q[s]=d
s=r+2
if(!(s<t))return A.a(q,s)
q[s]=e}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=c
if(r===2){r=q+1
if(!(r<t))return A.a(p,r)
p[r]=f}else if(r>2){s=q+1
if(!(s<t))return A.a(p,s)
p[s]=d
s=q+2
if(!(s<t))return A.a(p,s)
p[s]=e
if(r>3){r=q+3
if(!(r<t))return A.a(p,r)
p[r]=f}}},
H(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){var t,s,r,q,p,o,n,m,l,k,j=this
if(b==null){t=j.d
B.r.a7(t,0,t.length,0)
return}t=j.c
s=u.g2
r=t===2?A.j([b.gaU(),b.gae()],s):A.j([b.gaU(),b.gaV(),b.gaW(),b.gae()],s)
q=j.a*j.b*t
for(s=j.d,p=r.length,o=s.$flags|0,n=0;n<q;n+=t)for(m=0;m<t;++m){l=n+m
if(!(m<p))return A.a(r,m)
k=r[m]
o&2&&A.b(s)
if(!(l>=0&&l<s.length))return A.a(s,l)
s[l]=k}}}
A.ep.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Float64Array(s.length)
else s=new Float64Array(A.p(s))
return new A.ep(s,t.a,t.b,t.c)},
gM(){return B.I},
gbc(){return B.aA},
gt(a){return B.l.gt(this.d)},
gq(a){return this.d.byteLength},
gaK(){return 64},
gG(a){return A.o8(this)},
gL(){return 1},
gaq(){return this.a*this.c*8},
gb4(){return!0},
b_(a,b,c,d){var t=new Float64Array(4),s=new A.dc(t)
t[0]=a
t[1]=b
t[2]=c
t[3]=d
t=s
return t},
R(a,b,c){if(c==null||!(c instanceof A.cI)||c.d!==this)c=A.o8(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t=this.c,s=b*this.a*t+a*t
t=this.d
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=c},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=c
if(s>2){s=r+1
if(!(s<t))return A.a(q,s)
q[s]=d
s=r+2
if(!(s<t))return A.a(q,s)
q[s]=e}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=c
if(r===2){r=q+1
if(!(r<t))return A.a(p,r)
p[r]=f}else if(r>2){s=q+1
if(!(s<t))return A.a(p,s)
p[s]=d
s=q+2
if(!(s<t))return A.a(p,s)
p[s]=e
if(r>3){r=q+3
if(!(r<t))return A.a(p,r)
p[r]=f}}},
H(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){}}
A.eq.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Int16Array(s.length)
else s=new Int16Array(A.p(s))
return new A.eq(s,t.a,t.b,t.c)},
gM(){return B.S},
gbc(){return B.az},
gt(a){return B.M.gt(this.d)},
gG(a){return A.o9(this)},
gq(a){return this.d.byteLength},
gL(){return 32767},
gb4(){return!0},
gaK(){return 16},
gaq(){return this.a*this.c*2},
b_(a,b,c,d){var t=B.b.j(a),s=B.b.j(b),r=B.b.j(c),q=B.b.j(d),p=new Int16Array(4),o=new A.dd(p)
p[0]=t
p[1]=s
p[2]=r
p[3]=q
t=o
return t},
R(a,b,c){if(c==null||!(c instanceof A.cJ)||c.d!==this)c=A.o9(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*this.a*s+a*s
s=this.d
t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d,p=B.b.j(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=B.b.j(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=B.b.j(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.j(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=B.b.j(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=B.b.j(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){}}
A.er.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Int32Array(s.length)
else s=new Int32Array(A.p(s))
return new A.er(s,t.a,t.b,t.c)},
gM(){return B.T},
gbc(){return B.az},
gt(a){return B.q.gt(this.d)},
gaK(){return 32},
gaq(){return this.a*this.c*4},
gG(a){return A.oa(this)},
gq(a){return this.d.byteLength},
gL(){return 2147483647},
gb4(){return!0},
b_(a,b,c,d){var t=B.b.j(a),s=B.b.j(b),r=B.b.j(c),q=B.b.j(d),p=new Int32Array(4),o=new A.de(p)
p[0]=t
p[1]=s
p[2]=r
p[3]=q
t=o
return t},
R(a,b,c){if(c==null||!(c instanceof A.cK)||c.d!==this)c=A.oa(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*this.a*s+a*s
s=this.d
t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d,p=B.b.j(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=B.b.j(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=B.b.j(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.j(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=B.b.j(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=B.b.j(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){}}
A.es.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Int8Array(s.length)
else s=new Int8Array(A.p(s))
return new A.es(s,t.a,t.b,t.c)},
gM(){return B.R},
gbc(){return B.az},
gt(a){return B.V.gt(this.d)},
gaq(){return this.a*this.c},
gG(a){return A.ob(this)},
gq(a){return this.d.byteLength},
gL(){return 127},
gb4(){return!0},
gaK(){return 8},
b_(a,b,c,d){var t=B.b.j(a),s=B.b.j(b),r=B.b.j(c),q=B.b.j(d),p=new Int8Array(4),o=new A.df(p)
p[0]=t
p[1]=s
p[2]=r
p[3]=q
t=o
return t},
R(a,b,c){if(c==null||!(c instanceof A.cL)||c.d!==this)c=A.ob(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*(this.a*s)+a*s
s=this.d
t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*(this.a*s)+a*s,q=this.d,p=B.b.j(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=B.b.j(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=B.b.j(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.j(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=B.b.j(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=B.b.j(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){}}
A.ds.prototype={
mn(a,b,c){var t=Math.max(this.e*b,1)
t=new Uint8Array(t)
this.d!==$&&A.B()
this.d=t},
bs(a){var t,s=this,r=s.d
if(a){r===$&&A.c()
r=new Uint8Array(r.length)}else{r===$&&A.c()
r=new Uint8Array(A.p(r))}t=s.f
t=t==null?null:t.X()
return new A.ds(r,s.e,t,s.a,s.b,s.c)},
gM(){return B.y},
gbc(){return B.Q},
gq(a){var t=this.d
t===$&&A.c()
return t.byteLength},
gL(){var t=this.f
t=t==null?null:t.gL()
return t==null?1:t},
gb4(){return!1},
gt(a){var t=this.d
t===$&&A.c()
return B.d.gt(t)},
gaK(){return 1},
gG(a){return A.hD(this)},
b_(a,b,c,d){var t=new A.dh(4,0)
t.aj(B.b.j(a),B.b.j(b),B.b.j(c),B.b.j(d))
return t},
R(a,b,c){if(c==null||!(c instanceof A.cM)||c.f!==this)c=A.hD(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hD(s):t).a6(a,b)
s.r.aH(0,c)},
aG(a,b,c,d,e){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hD(s):t).a6(a,b)
s.r.aA(c,d,e)},
ao(a,b,c,d,e,f){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hD(s):t).a6(a,b)
s.r.aj(c,d,e,f)},
H(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){},
gaq(){return this.e},
gZ(){return this.f}}
A.cu.prototype={
bs(a){var t,s=this,r=s.d
if(a)r=new Uint16Array(r.length)
else r=new Uint16Array(A.p(r))
t=s.e
t=t==null?null:t.X()
return new A.cu(r,t,s.a,s.b,s.c)},
gM(){return B.n},
gbc(){return B.Q},
gt(a){return B.w.gt(this.d)},
gaK(){return 16},
gL(){var t=this.e
t=t==null?null:t.gL()
return t==null?65535:t},
gaq(){return this.a*this.c*2},
gG(a){return A.oc(this)},
gq(a){return this.d.byteLength},
gb4(){return!0},
b_(a,b,c,d){var t=B.b.j(a),s=B.b.j(b),r=B.b.j(c),q=B.b.j(d),p=new Uint16Array(4),o=new A.di(p)
p[0]=t
p[1]=s
p[2]=r
p[3]=q
t=o
return t},
R(a,b,c){if(c==null||!(c instanceof A.cN)||c.d!==this)c=A.oc(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*this.a*s+a*s
s=this.d
t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d,p=B.b.j(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=B.b.j(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=B.b.j(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.j(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=B.b.j(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=B.b.j(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){},
gZ(){return this.e}}
A.dt.prototype={
mo(a,b,c){var t=Math.max(this.e*b,1)
t=new Uint8Array(t)
this.d!==$&&A.B()
this.d=t},
bs(a){var t,s=this,r=s.d
if(a){r===$&&A.c()
r=new Uint8Array(r.length)}else{r===$&&A.c()
r=new Uint8Array(A.p(r))}t=s.f
t=t==null?null:t.X()
return new A.dt(r,s.e,t,s.a,s.b,s.c)},
gM(){return B.B},
gbc(){return B.Q},
gaK(){return 2},
gt(a){var t=this.d
t===$&&A.c()
return B.d.gt(t)},
gG(a){return A.hE(this)},
gq(a){var t=this.d
t===$&&A.c()
return t.byteLength},
gL(){var t=this.f
t=t==null?null:t.gL()
return t==null?3:t},
gb4(){return!1},
b_(a,b,c,d){var t=new A.dj(4,0)
t.aj(B.b.j(a),B.b.j(b),B.b.j(c),B.b.j(d))
return t},
R(a,b,c){if(c==null||!(c instanceof A.cO)||c.f!==this)c=A.hE(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hE(s):t).a6(a,b)
s.r.aI(0,c)},
aG(a,b,c,d,e){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hE(s):t).a6(a,b)
s.r.aA(c,d,e)},
ao(a,b,c,d,e,f){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hE(s):t).a6(a,b)
s.r.aj(c,d,e,f)},
H(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){},
gaq(){return this.e},
gZ(){return this.f}}
A.du.prototype={
bs(a){var t=this,s=t.d
if(a)s=new Uint32Array(s.length)
else s=new Uint32Array(A.p(s))
return new A.du(s,t.a,t.b,t.c)},
gM(){return B.J},
gbc(){return B.Q},
gt(a){return B.m.gt(this.d)},
gaq(){return this.a*this.c*4},
gaK(){return 32},
gL(){return 4294967295},
gG(a){return A.od(this)},
gq(a){return this.d.byteLength},
gb4(){return!0},
b_(a,b,c,d){var t=B.b.j(a),s=B.b.j(b),r=B.b.j(c),q=B.b.j(d),p=new Uint32Array(4),o=new A.dk(p)
p[0]=t
p[1]=s
p[2]=r
p[3]=q
t=o
return t},
R(a,b,c){if(c==null||!(c instanceof A.cP)||c.d!==this)c=A.od(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*this.a*s+a*s
s=this.d
t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*this.a*s+a*s,q=this.d,p=B.b.j(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=B.b.j(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=B.b.j(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.j(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=B.b.j(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=B.b.j(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){}}
A.dv.prototype={
mp(a,b,c){var t=Math.max(this.e*b,1)
t=new Uint8Array(t)
this.d!==$&&A.B()
this.d=t},
bs(a){var t,s=this,r=s.d
if(a){r===$&&A.c()
r=new Uint8Array(r.length)}else{r===$&&A.c()
r=new Uint8Array(A.p(r))}t=s.f
t=t==null?null:t.X()
return new A.dv(r,s.e,t,s.a,s.b,s.c)},
gM(){return B.C},
gbc(){return B.Q},
gt(a){var t=this.d
t===$&&A.c()
return B.d.gt(t)},
gG(a){return A.hF(this)},
gq(a){var t=this.d
t===$&&A.c()
return t.byteLength},
gL(){var t=this.f
t=t==null?null:t.gL()
return t==null?15:t},
gb4(){return!1},
gaK(){return 4},
b_(a,b,c,d){var t=B.b.j(a),s=B.b.j(b),r=B.b.j(c),q=B.b.j(d),p=new A.dl(4,new Uint8Array(2))
p.aj(t,s,r,q)
t=p
return t},
R(a,b,c){if(c==null||!(c instanceof A.cQ)||c.e!==this)c=A.hF(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hF(s):t).a6(a,b)
s.r.aJ(0,c)},
aG(a,b,c,d,e){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hF(s):t).a6(a,b)
s.r.aA(c,d,e)},
ao(a,b,c,d,e,f){var t,s=this
if(s.c<1)return
t=s.r;(t==null?s.r=A.hF(s):t).a6(a,b)
s.r.aj(c,d,e,f)},
H(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){},
gaq(){return this.e},
gZ(){return this.f}}
A.dw.prototype={
bs(a){var t,s=this,r=s.d
if(a)r=new Uint8Array(r.length)
else r=new Uint8Array(A.p(r))
t=s.e
t=t==null?null:t.X()
return new A.dw(r,t,s.a,s.b,s.c)},
gM(){return B.f},
gbc(){return B.Q},
gt(a){return B.d.gt(this.d)},
gaq(){return this.a*this.c},
gaK(){return 8},
gG(a){return A.ms(this)},
gq(a){return this.d.byteLength},
gL(){var t=this.e
t=t==null?null:t.gL()
return t==null?255:t},
gb4(){return!1},
b_(a,b,c,d){var t=A.qp(B.b.j(B.b.p(a,0,255)),B.b.j(B.b.p(b,0,255)),B.b.j(B.b.p(c,0,255)),B.b.j(B.b.p(d,0,255)))
return t},
R(a,b,c){if(c==null||!(c instanceof A.cR)||c.d!==this)c=A.ms(this)
c.a6(a,b)
return c},
bp(a,b){return this.R(a,b,null)},
aQ(a,b,c){var t,s=this.c,r=b*(this.a*s)+a*s
s=this.d
t=B.b.j(c)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t},
aG(a,b,c,d,e){var t,s=this.c,r=b*(this.a*s)+a*s,q=this.d,p=B.b.j(c)
q.$flags&2&&A.b(q)
t=q.length
if(!(r>=0&&r<t))return A.a(q,r)
q[r]=p
if(s>2){s=r+1
p=B.b.j(d)
if(!(s<t))return A.a(q,s)
q[s]=p
p=r+2
s=B.b.j(e)
if(!(p<t))return A.a(q,p)
q[p]=s}},
ao(a,b,c,d,e,f){var t,s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.j(c)
p.$flags&2&&A.b(p)
t=p.length
if(!(q>=0&&q<t))return A.a(p,q)
p[q]=o
if(r===2){r=q+1
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}else if(r>2){o=q+1
s=B.b.j(d)
if(!(o<t))return A.a(p,o)
p[o]=s
s=q+2
o=B.b.j(e)
if(!(s<t))return A.a(p,s)
p[s]=o
if(r>3){r=q+3
o=B.b.j(f)
if(!(r<t))return A.a(p,r)
p[r]=o}}},
H(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
b1(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=b==null?null:b.aL(B.f),g=i.c
if(g===1){t=h==null?0:B.a.p(A.l(h.gu()),0,255)
g=i.d
B.d.a7(g,0,g.length,t)}else if(g===2){g=h==null
t=g?0:B.a.p(A.l(h.gu()),0,255)
s=g?0:B.a.p(A.l(h.gv()),0,255)
r=J.nh(B.d.gt(i.d),0,null)
B.w.a7(r,0,r.length,(s<<8|t)>>>0)}else if(g===4){g=h==null
t=g?0:B.a.p(A.l(h.gu()),0,255)
q=g?0:B.a.p(A.l(h.gB()),0,255)
p=g?0:B.a.p(A.l(h.gA()),0,255)
s=g?0:B.a.p(A.l(h.gv()),0,255)
o=J.aG(B.d.gt(i.d),0,null)
B.m.a7(o,0,o.length,(s<<24|p<<16|q<<8|t)>>>0)}else{g=h==null
t=g?0:B.a.p(A.l(h.gu()),0,255)
q=g?0:B.a.p(A.l(h.gB()),0,255)
p=g?0:B.a.p(A.l(h.gA()),0,255)
for(n=A.ms(i),g=n.d,m=g.c>0,g=g.d,l=g.$flags|0;n.E();){if(m){k=n.c
j=B.b.j(B.a.p(t,0,255))
l&2&&A.b(g)
if(!(k>=0&&k<g.length))return A.a(g,k)
g[k]=j}n.sB(q)
n.sA(p)}}},
gZ(){return this.e}}
A.ey.prototype={
ab(){return"Interpolation."+this.b}}
A.b2.prototype={}
A.eR.prototype={
X(){return new A.eR(new Uint16Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.w.gt(this.c)},
gM(){return B.E},
gL(){return 1},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=A.K(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=A.K(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=A.K(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=A.K(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=A.K(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=A.K(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=A.K(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=A.K(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t,s
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
return s[t]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.eS.prototype={
X(){return new A.eS(new Float32Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.r.gt(this.c)},
gM(){return B.D},
gL(){return 1},
a1(a,b,c){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=c}},
bi(a,b,c,d){var t,s,r,q=this.b
a*=q
t=this.c
t.$flags&2&&A.b(t)
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
t[a]=b
if(q>1){r=a+1
if(!(r<s))return A.a(t,r)
t[r]=c
if(q>2){q=a+2
if(!(q<s))return A.a(t,q)
t[q]=d}}},
bj(a,b,c,d,e){var t,s,r,q=this.b
a*=q
t=this.c
t.$flags&2&&A.b(t)
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
t[a]=b
if(q>1){r=a+1
if(!(r<s))return A.a(t,r)
t[r]=c
if(q>2){r=a+2
if(!(r<s))return A.a(t,r)
t[r]=d
if(q>3){q=a+3
if(!(q<s))return A.a(t,q)
t[q]=e}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.eT.prototype={
X(){return new A.eT(new Float64Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.l.gt(this.c)},
gM(){return B.I},
gL(){return 1},
a1(a,b,c){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=c}},
bi(a,b,c,d){var t,s,r,q=this.b
a*=q
t=this.c
t.$flags&2&&A.b(t)
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
t[a]=b
if(q>1){r=a+1
if(!(r<s))return A.a(t,r)
t[r]=c
if(q>2){q=a+2
if(!(q<s))return A.a(t,q)
t[q]=d}}},
bj(a,b,c,d,e){var t,s,r,q=this.b
a*=q
t=this.c
t.$flags&2&&A.b(t)
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
t[a]=b
if(q>1){r=a+1
if(!(r<s))return A.a(t,r)
t[r]=c
if(q>2){r=a+2
if(!(r<s))return A.a(t,r)
t[r]=d
if(q>3){q=a+3
if(!(q<s))return A.a(t,q)
t[q]=e}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.eU.prototype={
X(){return new A.eU(new Int16Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.M.gt(this.c)},
gM(){return B.S},
gL(){return 32767},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=B.a.j(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=B.b.j(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=B.b.j(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=B.b.j(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.eV.prototype={
X(){return new A.eV(new Int32Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.q.gt(this.c)},
gM(){return B.T},
gL(){return 2147483647},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=B.a.j(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=B.b.j(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=B.b.j(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=B.b.j(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.eW.prototype={
X(){return new A.eW(new Int8Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.V.gt(this.c)},
gM(){return B.R},
gL(){return 127},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=B.a.j(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=B.b.j(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=B.b.j(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=B.b.j(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.eX.prototype={
X(){return new A.eX(new Uint16Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.w.gt(this.c)},
gM(){return B.n},
gL(){return 65535},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=B.a.j(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=B.b.j(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=B.b.j(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=B.b.j(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.dE.prototype={
X(){return new A.dE(new Uint32Array(A.p(this.c)),this.a,this.b)},
gt(a){return B.m.gt(this.c)},
gM(){return B.J},
gL(){return 4294967295},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=B.a.j(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=B.b.j(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=B.b.j(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=B.b.j(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t
a*=this.b
t=this.c
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
bg(a){var t,s=this.b
if(s<2)return 0
t=this.c
s=a*s+1
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bf(a){var t,s=this.b
if(s<3)return 0
t=this.c
s=a*s+2
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bo(a){var t,s=this.b
if(s<4)return 0
t=this.c
s=a*s+3
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.b3.prototype={
X(){return A.o4(this)},
gt(a){return B.d.gt(this.c)},
gM(){return B.f},
gL(){return 255},
a1(a,b,c){var t,s,r=this.b
if(b<r){t=this.c
r=a*r+b
s=B.a.j(c)
t.$flags&2&&A.b(t)
if(!(r>=0&&r<t.length))return A.a(t,r)
t[r]=s}},
bi(a,b,c,d){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){p=a+2
s=B.b.j(d)
if(!(p<r))return A.a(t,p)
t[p]=s}}},
bj(a,b,c,d,e){var t,s,r,q,p=this.b
a*=p
t=this.c
s=B.b.j(b)
t.$flags&2&&A.b(t)
r=t.length
if(!(a>=0&&a<r))return A.a(t,a)
t[a]=s
if(p>1){s=a+1
q=B.b.j(c)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>2){s=a+2
q=B.b.j(d)
if(!(s<r))return A.a(t,s)
t[s]=q
if(p>3){p=a+3
s=B.b.j(e)
if(!(p<r))return A.a(t,p)
t[p]=s}}}},
b5(a,b){var t,s=this.b
if(b<s){t=this.c
s=a*s+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}else s=0
return s},
bh(a){var t,s
a*=this.b
t=this.c
s=t.length
if(a>=s)return 0
if(!(a>=0))return A.a(t,a)
return t[a]},
bg(a){var t,s,r=this.b
if(r<2)return 0
a*=r
r=this.c
t=r.length
if(a>=t)return 0
s=a+1
if(!(s>=0&&s<t))return A.a(r,s)
return r[s]},
bf(a){var t,s,r=this.b
if(r<3)return 0
a*=r
r=this.c
t=r.length
if(a>=t)return 0
s=a+2
if(!(s>=0&&s<t))return A.a(r,s)
return r[s]},
bo(a){var t,s,r=this.b
if(r<4)return 255
a*=r
r=this.c
t=r.length
if(a>=t)return 0
s=a+3
if(!(s>=0&&s<t))return A.a(r,s)
return r[s]},
bI(a,b){return this.a1(a,0,b)},
bH(a,b){return this.a1(a,1,b)},
bG(a,b){return this.a1(a,2,b)},
bF(a,b){return this.a1(a,3,b)}}
A.cG.prototype={
X(){var t=this
return new A.cG(t.a,t.b,t.c,t.d)},
gM(){return B.E},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 1},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=A.K(c)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=$.N
s=s!=null?s:A.Q()
if(!(t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=A.K(a)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=A.K(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=A.K(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=A.K(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=A.K(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=$.N
t=t!=null?t:A.Q()
if(!(s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=1
return t},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=A.K(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=A.K(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/1},
gaV(){return this.gB()/1},
gaW(){return this.gA()/1},
gae(){return this.gv()/1},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
if(t.d.c>0){t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())}},
aA(a,b,c){var t,s,r,q=this,p=q.d,o=p.c
if(o>0){p=p.d
t=q.c
s=A.K(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o>2){o=q.c+1
t=A.K(b)
if(!(o>=0&&o<r))return A.a(p,o)
p[o]=t
t=q.c+2
o=A.K(c)
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=o}}},
aj(a,b,c,d){var t,s,r,q=this,p=q.d,o=p.c
if(o>0){p=p.d
t=q.c
s=A.K(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=q.c+1
t=A.K(d)
if(!(o>=0&&o<r))return A.a(p,o)
p[o]=t}else if(o>2){t=q.c+1
s=A.K(b)
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
s=q.c+2
t=A.K(c)
if(!(s>=0&&s<r))return A.a(p,s)
p[s]=t
if(o>3){o=q.c+3
t=A.K(d)
if(!(o>=0&&o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cG){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cH.prototype={
X(){var t=this
return new A.cH(t.a,t.b,t.c,t.d)},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 1},
gM(){return B.D},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s=this.d
if(b<s.c){s=s.d
t=this.c+b
s.$flags&2&&A.b(s)
if(!(t>=0&&t<s.length))return A.a(s,t)
s[t]=c}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
s.$flags&2&&A.b(s)
if(!(t>=0&&t<s.length))return A.a(s,t)
s[t]=a}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}else if(s>1){t=t.d
s=this.c+1
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}else if(s>2){t=t.d
s=this.c+2
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=1
return t},
sv(a){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}else if(s>3){t=t.d
s=this.c+3
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}},
gaU(){return this.gu()/1},
gaV(){return this.gB()/1},
gaW(){return this.gA()/1},
gae(){return this.gv()/1},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s=this.d,r=s.d,q=this.c
r.$flags&2&&A.b(r)
t=r.length
if(!(q>=0&&q<t))return A.a(r,q)
r[q]=a
if(s.c>2){s=q+1
if(!(s<t))return A.a(r,s)
r[s]=b
q+=2
if(!(q<t))return A.a(r,q)
r[q]=c}},
aj(a,b,c,d){var t,s,r=this.d,q=r.d,p=this.c
q.$flags&2&&A.b(q)
t=q.length
if(!(p>=0&&p<t))return A.a(q,p)
q[p]=a
r=r.c
if(r===2){r=p+1
if(!(r<t))return A.a(q,r)
q[r]=d}else if(r>2){s=p+1
if(!(s<t))return A.a(q,s)
q[s]=b
s=p+2
if(!(s<t))return A.a(q,s)
q[s]=c
if(r>3){r=p+3
if(!(r<t))return A.a(q,r)
q[r]=d}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cH){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cI.prototype={
X(){var t=this
return new A.cI(t.a,t.b,t.c,t.d)},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 1},
gM(){return B.I},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s=this.d
if(b<s.c){s=s.d
t=this.c+b
s.$flags&2&&A.b(s)
if(!(t>=0&&t<s.length))return A.a(s,t)
s[t]=c}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
s.$flags&2&&A.b(s)
if(!(t>=0&&t<s.length))return A.a(s,t)
s[t]=a}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}else if(s>1){t=t.d
s=this.c+1
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}else if(s>2){t=t.d
s=this.c+2
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=1
return t},
sv(a){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}else if(s>3){t=t.d
s=this.c+3
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=a}},
gaU(){return this.gu()/1},
gaV(){return this.gB()/1},
gaW(){return this.gA()/1},
gae(){return this.gv()/1},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s=this.d,r=s.d,q=this.c
r.$flags&2&&A.b(r)
t=r.length
if(!(q>=0&&q<t))return A.a(r,q)
r[q]=a
if(s.c>2){s=q+1
if(!(s<t))return A.a(r,s)
r[s]=b
q+=2
if(!(q<t))return A.a(r,q)
r[q]=c}},
aj(a,b,c,d){var t,s,r=this.d,q=r.d,p=this.c
q.$flags&2&&A.b(q)
t=q.length
if(!(p>=0&&p<t))return A.a(q,p)
q[p]=a
r=r.c
if(r===2){r=p+1
if(!(r<t))return A.a(q,r)
q[r]=d}else if(r>2){s=p+1
if(!(s<t))return A.a(q,s)
q[s]=b
s=p+2
if(!(s<t))return A.a(q,s)
q[s]=c
if(r>3){r=p+3
if(!(r<t))return A.a(q,r)
q[r]=d}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cI){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cJ.prototype={
X(){var t=this
return new A.cJ(t.a,t.b,t.c,t.d)},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 32767},
gM(){return B.S},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=B.b.j(c)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=B.b.j(a)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=32767
return t},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/32767},
gaV(){return this.gB()/32767},
gaW(){return this.gA()/32767},
gae(){return this.gv()/32767},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s,r,q=this.d,p=q.c
if(p>0){q=q.d
t=this.c
s=B.a.j(a)
q.$flags&2&&A.b(q)
r=q.length
if(!(t>=0&&t<r))return A.a(q,t)
q[t]=s
if(p>2){p=t+1
s=B.a.j(b)
if(!(p<r))return A.a(q,p)
q[p]=s
t+=2
s=B.a.j(c)
if(!(t<r))return A.a(q,t)
q[t]=s}}},
aj(a,b,c,d){var t,s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
t=this.c
s=B.b.j(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=t+1
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}else if(o>2){s=t+1
q=B.b.j(b)
if(!(s<r))return A.a(p,s)
p[s]=q
q=t+2
s=B.b.j(c)
if(!(q<r))return A.a(p,q)
p[q]=s
if(o>3){o=t+3
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cJ){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cK.prototype={
X(){var t=this
return new A.cK(t.a,t.b,t.c,t.d)},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 2147483647},
gM(){return B.T},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=B.b.j(c)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=B.b.j(a)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=2147483647
return t},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/2147483647},
gaV(){return this.gB()/2147483647},
gaW(){return this.gA()/2147483647},
gae(){return this.gv()/2147483647},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s,r,q=this.d,p=q.c
if(p>0){q=q.d
t=this.c
s=B.a.j(a)
q.$flags&2&&A.b(q)
r=q.length
if(!(t>=0&&t<r))return A.a(q,t)
q[t]=s
if(p>2){p=t+1
s=B.a.j(b)
if(!(p<r))return A.a(q,p)
q[p]=s
t+=2
s=B.a.j(c)
if(!(t<r))return A.a(q,t)
q[t]=s}}},
aj(a,b,c,d){var t,s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
t=this.c
s=B.b.j(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=t+1
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}else if(o>2){s=t+1
q=B.b.j(b)
if(!(s<r))return A.a(p,s)
p[s]=q
q=t+2
s=B.b.j(c)
if(!(q<r))return A.a(p,q)
p[q]=s
if(o>3){o=t+3
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cK){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cL.prototype={
X(){var t=this
return new A.cL(t.a,t.b,t.c,t.d)},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 127},
gM(){return B.R},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=B.b.j(c)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=B.b.j(a)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=127
return t},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/127},
gaV(){return this.gB()/127},
gaW(){return this.gA()/127},
gae(){return this.gv()/127},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s,r,q=this.d,p=q.c
if(p>0){q=q.d
t=this.c
s=B.a.j(a)
q.$flags&2&&A.b(q)
r=q.length
if(!(t>=0&&t<r))return A.a(q,t)
q[t]=s
if(p>2){p=t+1
s=B.a.j(b)
if(!(p<r))return A.a(q,p)
q[p]=s
t+=2
s=B.a.j(c)
if(!(t<r))return A.a(q,t)
q[t]=s}}},
aj(a,b,c,d){var t,s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
t=this.c
s=B.b.j(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=t+1
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}else if(o>2){s=t+1
q=B.b.j(b)
if(!(s<r))return A.a(p,s)
p[s]=q
q=t+2
s=B.b.j(c)
if(!(q<r))return A.a(p,q)
p[q]=s
if(o>3){o=t+3
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cL){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cM.prototype={
X(){var t=this
return new A.cM(t.a,t.b,t.c,t.d,t.e,t.f)},
gq(a){var t=this.f,s=t.f
s=s==null?null:s.b
return s==null?t.c:s},
gZ(){return this.f.f},
gL(){return this.f.gL()},
gM(){return B.y},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.f
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.f
s=b*t.e
r.e=s
t=a*t.c
r.c=s+B.a.k(t,3)
r.d=t&7},
gI(){return this},
E(){var t,s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0;++s.c
s.e=s.e+q.e
return r<q.b}t=q.c
if(q.f!=null||t===1){if(++s.d>7){s.d=0;++s.c}}else{r*=t
s.d=r&7
s.c=s.e+B.a.k(r,3)}r=s.c
q=q.d
q===$&&A.c()
return r<q.byteLength},
e7(a){var t,s,r=this.c,q=7-(this.d+a)
if(q<0){q+=8;++r}t=this.f.d
t===$&&A.c()
s=t.length
if(r>=s)return 0
if(!(r>=0))return A.a(t,r)
return B.a.a2(t[r],q)&1},
b9(a){var t=this.f,s=t.f
if(s==null)t=t.c>a?this.e7(a):0
else t=s.b5(this.e7(0),a)
return t},
aH(a,b){var t,s,r,q,p,o,n=this.f
if(a>=n.c)return
t=this.c
s=7-(this.d+a)
if(s<0){++t
s+=8}r=n.d
r===$&&A.c()
if(!(t>=0&&t<r.length))return A.a(r,t)
q=r[t]
p=B.a.p(B.b.j(b),0,1)
if(!(s>=0&&s<8))return A.a(B.bF,s)
o=B.bF[s]
r=B.a.U(p,s)
n=n.d
n.$flags&2&&A.b(n)
if(!(t<n.length))return A.a(n,t)
n[t]=(q&o|r)>>>0},
h(a,b){return this.b9(A.l(b))},
i(a,b,c){return this.aH(b,c)},
gV(){return this.e7(0)},
sV(a){this.aH(0,a)},
gu(){return this.b9(0)},
su(a){this.aH(0,a)},
gB(){return this.f.c===2?this.b9(0):this.b9(1)},
sB(a){this.aH(this.f.c===2?0:1,a)},
gA(){return this.f.c===2?this.b9(0):this.b9(2)},
sA(a){this.aH(this.f.c===2?0:2,a)},
gv(){var t=this.f,s=t.f==null
if(s&&t.c===2)t=this.b9(1)
else t=s&&t.c<4?t.gL():this.b9(3)
return t},
sv(a){this.aH(this.f.c===2?1:3,a)},
gaU(){return this.b9(0)/this.f.gL()},
gaV(){return this.gB()/this.f.gL()},
gaW(){return this.gA()/this.f.gL()},
gae(){return this.gv()/this.f.gL()},
gak(){return this.f.c===2?this.b9(0):A.a4(this)},
b6(a){var t,s,r=this
r.aH(0,a.gu())
t=a.gB()
s=r.f.c===2
r.aH(s?0:1,t)
t=a.gA()
r.aH(s?0:2,t)
t=a.gv()
r.aH(s?1:3,t)},
aA(a,b,c){var t=this,s=t.f.c
if(s>0){t.aH(0,a)
if(s>2){t.aH(1,b)
t.aH(2,c)}}},
aj(a,b,c,d){var t=this,s=t.f.c
if(s>0){t.aH(0,a)
if(s===2)t.aH(1,d)
else if(s>2){t.aH(1,b)
t.aH(2,c)
if(s>3)t.aH(3,d)}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q=this
if(b==null)return!1
if(b instanceof A.cM){t=A.r(q,A.k(q).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=q.f
s=t.f
r=s!=null?s.b:t.c
t=J.a3(b)
if(t.gq(b)!==r)return!1
if(q.b9(0)!==t.h(b,0))return!1
if(r>1){if(q.b9(1)!==t.h(b,1))return!1
if(r>2){if(q.b9(2)!==t.h(b,2))return!1
if(r>3)if(q.b9(3)!==t.h(b,3))return!1}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.f}}
A.cN.prototype={
X(){var t=this
return new A.cN(t.a,t.b,t.c,t.d)},
gq(a){var t=this.d,s=t.e
s=s==null?null:s.b
return s==null?t.c:s},
gZ(){return this.d.e},
gL(){return this.d.gL()},
gM(){return B.n},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c
t+=r.e==null?r.c:1
s.c=t
return t<r.d.length},
bx(a){var t,s=this.d,r=s.e
if(r!=null){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=r.b5(s[t],a)
s=t}else if(a<s.c){s=s.d
r=this.c+a
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
h(a,b){return this.bx(A.l(b))},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=B.b.j(c)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d,r=s.e
if(r==null)if(s.c>0){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
else{s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=r.bh(s[t])
s=t}return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=B.b.j(a)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t,s=this,r=s.d,q=r.e
if(q==null){q=r.c
if(q===2){r=r.d
q=s.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else if(q>1){r=r.d
q=s.c+1
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0}else{r=r.d
t=s.c
if(!(t>=0&&t<r.length))return A.a(r,t)
t=q.bg(r[t])
r=t}return r},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t,s=this,r=s.d,q=r.e
if(q==null){q=r.c
if(q===2){r=r.d
q=s.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else if(q>2){r=r.d
q=s.c+2
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0}else{r=r.d
t=s.c
if(!(t>=0&&t<r.length))return A.a(r,t)
t=q.bf(r[t])
r=t}return r},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t,s=this,r=s.d,q=r.e
if(q==null){q=r.c
if(q===2){r=r.d
q=s.c+1
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else if(q>3){r=r.d
q=s.c+3
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=r.gL()}else{r=r.d
t=s.c
if(!(t>=0&&t<r.length))return A.a(r,t)
t=q.bo(r[t])
r=t}return r},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/this.d.gL()},
gaV(){return this.gB()/this.d.gL()},
gaW(){return this.gA()/this.d.gL()},
gae(){return this.gv()/this.d.gL()},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s,r,q=this.d,p=q.c
if(p>0){q=q.d
t=this.c
s=B.a.j(a)
q.$flags&2&&A.b(q)
r=q.length
if(!(t>=0&&t<r))return A.a(q,t)
q[t]=s
if(p>2){p=t+1
s=B.a.j(b)
if(!(p<r))return A.a(q,p)
q[p]=s
t+=2
s=B.a.j(c)
if(!(t<r))return A.a(q,t)
q[t]=s}}},
aj(a,b,c,d){var t,s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
t=this.c
s=B.b.j(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=t+1
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}else if(o>2){s=t+1
q=B.b.j(b)
if(!(s<r))return A.a(p,s)
p[s]=q
q=t+2
s=B.b.j(c)
if(!(q<r))return A.a(p,q)
p[q]=s
if(o>3){o=t+3
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q=this
if(b==null)return!1
if(b instanceof A.cN){t=A.r(q,A.k(q).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=q.d
s=t.e
r=s!=null?s.b:t.c
t=J.a3(b)
if(t.gq(b)!==r)return!1
if(q.bx(0)!==t.h(b,0))return!1
if(r>1){if(q.bx(1)!==t.h(b,1))return!1
if(r>2){if(q.bx(2)!==t.h(b,2))return!1
if(r>3)if(q.bx(3)!==t.h(b,3))return!1}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cO.prototype={
X(){var t=this
return new A.cO(t.a,t.b,t.c,t.d,t.e,t.f)},
gq(a){var t=this.f,s=t.f
s=s==null?null:s.b
return s==null?t.c:s},
gZ(){return this.f.f},
gL(){return this.f.gL()},
gM(){return B.B},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.f
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gh0(){var t=this.f
return t.f!=null?2:t.c<<1>>>0},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r,q=this
q.a=a
q.b=b
t=q.gh0()
s=b*q.f.e
q.e=s
r=a*t
q.c=s+B.a.k(r,3)
q.d=r&7},
gI(){return this},
E(){var t=this,s=++t.a,r=t.f
if(s===r.a){t.a=0
s=++t.b
t.d=0;++t.c
t.e=t.e+r.e
return s<r.b}if(r.f!=null||r.c===1){if((t.d+=2)>7){t.d=0;++t.c}}else{s*=t.gh0()
t.d=s&7
t.c=t.e+B.a.k(s,3)}s=t.c
r=r.d
r===$&&A.c()
return s<r.length},
e8(a){var t,s=this.c,r=6-(this.d+(a<<1>>>0))
if(r<0){r+=8;++s}t=this.f.d
t===$&&A.c()
if(!(s>=0&&s<t.length))return A.a(t,s)
return B.a.a2(t[s],r)&3},
ba(a){var t=this.f,s=t.f
if(s==null)t=t.c>a?this.e8(a):0
else t=s.b5(this.e8(0),a)
return t},
aI(a,b){var t,s,r,q,p,o,n=this.f
if(a>=n.c)return
t=this.c
s=6-(this.d+(a<<1>>>0))
if(s<0){++t
s+=8}r=n.d
r===$&&A.c()
if(!(t>=0&&t<r.length))return A.a(r,t)
q=r[t]
p=B.a.p(B.b.j(b),0,3)
r=B.a.k(s,1)
if(!(r<4))return A.a(B.bm,r)
o=B.bm[r]
r=B.a.U(p,s)
n=n.d
n.$flags&2&&A.b(n)
if(!(t<n.length))return A.a(n,t)
n[t]=(q&o|r)>>>0},
h(a,b){return this.ba(A.l(b))},
i(a,b,c){return this.aI(b,c)},
gV(){return this.e8(0)},
sV(a){this.aI(0,a)},
gu(){return this.ba(0)},
su(a){this.aI(0,a)},
gB(){return this.f.c===2?this.ba(0):this.ba(1)},
sB(a){this.aI(this.f.c===2?0:1,a)},
gA(){return this.f.c===2?this.ba(0):this.ba(2)},
sA(a){this.aI(this.f.c===2?0:2,a)},
gv(){var t=this.f,s=t.f==null
if(s&&t.c===2)t=this.ba(1)
else t=s&&t.c<4?t.gL():this.ba(3)
return t},
sv(a){this.aI(this.f.c===2?1:3,a)},
gaU(){return this.ba(0)/this.f.gL()},
gaV(){return this.gB()/this.f.gL()},
gaW(){return this.gA()/this.f.gL()},
gae(){return this.gv()/this.f.gL()},
gak(){return this.f.c===2?this.ba(0):A.a4(this)},
b6(a){var t,s,r=this
r.aI(0,a.gu())
t=a.gB()
s=r.f.c===2
r.aI(s?0:1,t)
t=a.gA()
r.aI(s?0:2,t)
t=a.gv()
r.aI(s?1:3,t)},
aA(a,b,c){var t=this,s=t.f.c
if(s>0){t.aI(0,a)
if(s>2){t.aI(1,b)
t.aI(2,c)}}},
aj(a,b,c,d){var t=this,s=t.f.c
if(s>0){t.aI(0,a)
if(s===2)t.aI(1,d)
else if(s>2){t.aI(1,b)
t.aI(2,c)
if(s>3)t.aI(3,d)}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q=this
if(b==null)return!1
if(b instanceof A.cO){t=A.r(q,A.k(q).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=q.f
s=t.f
r=s!=null?s.b:t.c
t=J.a3(b)
if(t.gq(b)!==r)return!1
if(q.ba(0)!==t.h(b,0))return!1
if(r>1){if(q.ba(1)!==t.h(b,1))return!1
if(r>2){if(q.ba(2)!==t.h(b,2))return!1
if(r>3)if(q.ba(3)!==t.h(b,3))return!1}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.f}}
A.cP.prototype={
X(){var t=this
return new A.cP(t.a,t.b,t.c,t.d)},
gq(a){return this.d.c},
gZ(){return null},
gL(){return 4294967295},
gM(){return B.J},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c+r.c
s.c=t
return t<r.d.length},
h(a,b){var t,s
A.l(b)
t=this.d
if(b<t.c){t=t.d
s=this.c+b
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=B.b.j(c)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){return this.gu()},
sV(a){this.su(a)},
gu(){var t,s=this.d
if(s.c>0){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]
s=t}else s=0
return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=B.b.j(a)
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>1){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>2){t=t.d
s=this.c+2
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=0
return t},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t=this.d,s=t.c
if(s===2){t=t.d
s=this.c+1
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else if(s>3){t=t.d
s=this.c+3
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]
t=s}else t=4294967295
return t},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=B.b.j(a)
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/4294967295},
gaV(){return this.gB()/4294967295},
gaW(){return this.gA()/4294967295},
gae(){return this.gv()/4294967295},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())},
aA(a,b,c){var t,s,r,q=this.d,p=q.c
if(p>0){q=q.d
t=this.c
s=B.a.j(a)
q.$flags&2&&A.b(q)
r=q.length
if(!(t>=0&&t<r))return A.a(q,t)
q[t]=s
if(p>2){p=t+1
s=B.a.j(b)
if(!(p<r))return A.a(q,p)
q[p]=s
t+=2
s=B.a.j(c)
if(!(t<r))return A.a(q,t)
q[t]=s}}},
aj(a,b,c,d){var t,s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
t=this.c
s=B.b.j(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=t+1
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}else if(o>2){s=t+1
q=B.b.j(b)
if(!(s<r))return A.a(p,s)
p[s]=q
q=t+2
s=B.b.j(c)
if(!(q<r))return A.a(p,q)
p[q]=s
if(o>3){o=t+3
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q,p,o=this
if(b==null)return!1
if(b instanceof A.cP){t=A.r(o,A.k(o).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=J.a3(b)
s=o.d
r=s.c
if(t.gq(b)!==r)return!1
s=s.d
q=o.c
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,0))return!1
if(r>1){q=o.c+1
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,1))return!1
if(r>2){q=o.c+2
if(!(q>=0&&q<p))return A.a(s,q)
if(s[q]!==t.h(b,2))return!1
if(r>3){r=o.c+3
if(!(r>=0&&r<p))return A.a(s,r)
if(s[r]!==t.h(b,3))return!1}}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.cQ.prototype={
X(){var t=this
return new A.cQ(t.a,t.b,t.c,t.d,t.e)},
gq(a){var t=this.e,s=t.f
s=s==null?null:s.b
return s==null?t.c:s},
gZ(){return this.e.f},
gL(){return this.e.gL()},
gM(){return B.C},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.e
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r,q=this
q.a=a
q.b=b
t=q.e
s=t.c*4
r=t.e
if(s===4)t=b*r+B.a.k(a,1)
else if(s===8)t=b*t.a+a
else{t=b*r
t=s===16?t+(a<<1>>>0):t+B.a.k(a*s,3)}q.c=t
t=a*s
q.d=s>7?t&4:t&7},
gI(){return this},
E(){var t,s,r,q=this,p=q.e
if(++q.a===p.a){q.a=0
t=++q.b
q.d=0
q.c=t*p.e
return t<p.b}s=p.c
t=p.f!=null||s===1
r=q.d
if(t){t=r+4
q.d=t
if(t>7){q.d=0;++q.c}}else{t=q.d=r+(s<<2>>>0)
while(t>7){t-=8
q.d=t;++q.c}}t=q.c
p=p.d
p===$&&A.c()
return t<p.length},
e0(a){var t,s=this.c,r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}t=this.e.d
t===$&&A.c()
if(!(s>=0&&s<t.length))return A.a(t,s)
return B.a.a2(t[s],r)&15},
bb(a){var t=this.e,s=t.f
if(s==null)t=t.c>a?this.e0(a):0
else t=s.b5(this.e0(0),a)
return t},
aJ(a,b){var t,s,r,q,p,o,n=this.e
if(a>=n.c)return
t=this.c
s=4-(this.d+(a<<2>>>0))
if(s<0){s+=8;++t}r=n.d
r===$&&A.c()
if(!(t>=0&&t<r.length))return A.a(r,t)
q=r[t]
p=B.a.p(B.b.j(b),0,15)
o=s===4?15:240
r=B.a.U(p,s)
n=n.d
n.$flags&2&&A.b(n)
if(!(t<n.length))return A.a(n,t)
n[t]=(q&o|r)>>>0},
h(a,b){return this.bb(A.l(b))},
i(a,b,c){return this.aJ(b,c)},
gV(){return this.e0(0)},
sV(a){this.aJ(0,a)},
gu(){return this.bb(0)},
su(a){this.aJ(0,a)},
gB(){return this.e.c===2?this.bb(0):this.bb(1)},
sB(a){this.aJ(this.e.c===2?0:1,a)},
gA(){return this.e.c===2?this.bb(0):this.bb(2)},
sA(a){this.aJ(this.e.c===2?0:2,a)},
gv(){var t=this.e,s=t.f==null
if(s&&t.c===2)t=this.bb(1)
else t=s&&t.c<4?t.gL():this.bb(3)
return t},
sv(a){this.aJ(this.e.c===2?1:3,a)},
gaU(){return this.bb(0)/this.e.gL()},
gaV(){return this.gB()/this.e.gL()},
gaW(){return this.gA()/this.e.gL()},
gae(){return this.gv()/this.e.gL()},
gak(){return this.e.c===2?this.bb(0):A.a4(this)},
b6(a){var t,s,r=this
r.aJ(0,a.gu())
t=a.gB()
s=r.e.c===2
r.aJ(s?0:1,t)
t=a.gA()
r.aJ(s?0:2,t)
t=a.gv()
r.aJ(s?1:3,t)},
aA(a,b,c){var t=this,s=t.e.c
if(s>0){t.aJ(0,a)
if(s>2){t.aJ(1,b)
t.aJ(2,c)}}},
aj(a,b,c,d){var t=this,s=t.e.c
if(s>0){t.aJ(0,a)
if(s===2)t.aJ(1,d)
else if(s>2){t.aJ(1,b)
t.aJ(2,c)
if(s>3)t.aJ(3,d)}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q=this
if(b==null)return!1
if(b instanceof A.cQ){t=A.r(q,A.k(q).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){r=q.e.c
t=J.a3(b)
if(t.gq(b)!==r)return!1
if(q.bb(0)!==t.h(b,0))return!1
if(r>1){if(q.bb(1)!==t.h(b,1))return!1
if(r>2){if(q.bb(2)!==t.h(b,2))return!1
if(r>3)if(q.bb(3)!==t.h(b,3))return!1}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.e}}
A.cR.prototype={
X(){var t=this
return new A.cR(t.a,t.b,t.c,t.d)},
gq(a){var t=this.d,s=t.e
s=s==null?null:s.b
return s==null?t.c:s},
gZ(){return this.d.e},
gL(){return this.d.gL()},
gM(){return B.f},
gaT(){var t,s=this.a,r=!1
if(s>=0){t=this.d
if(s<t.a-1){s=this.b
s=s>=0&&s<t.b-1}else s=r}else s=r
return s},
gbd(){return this.a},
gbe(){return this.b},
a6(a,b){var t,s,r=this
r.a=a
r.b=b
t=r.d
s=t.c
r.c=b*t.a*s+a*s},
gI(){return this},
E(){var t,s=this,r=s.d
if(++s.a===r.a){s.a=0
if(++s.b===r.b)return!1}t=s.c
t+=r.e==null?r.c:1
s.c=t
return t<r.d.length},
bx(a){var t,s=this.d,r=s.e
if(r!=null){s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=r.b5(s[t],a)
s=t}else if(a<s.c){s=s.d
r=this.c+a
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
h(a,b){return this.bx(A.l(b))},
i(a,b,c){var t,s,r=this.d
if(b<r.c){r=r.d
t=this.c+b
s=B.b.j(B.b.p(c,0,255))
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gV(){var t=this.d.d,s=this.c
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]},
sV(a){var t=this.d.d,s=this.c,r=B.b.j(B.b.p(a,0,255))
t.$flags&2&&A.b(t)
if(!(s>=0&&s<t.length))return A.a(t,s)
t[s]=r},
gu(){var t,s=this.d,r=s.e
if(r==null)if(s.c>0){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
else{s=s.d
t=this.c
if(!(t>=0&&t<s.length))return A.a(s,t)
t=r.bh(s[t])
s=t}return s},
su(a){var t,s,r=this.d
if(r.c>0){r=r.d
t=this.c
s=B.b.j(B.b.p(a,0,255))
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=s}},
gB(){var t,s=this,r=s.d,q=r.e
if(q==null){q=r.c
if(q===2){r=r.d
q=s.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else if(q>1){r=r.d
q=s.c+1
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0}else{r=r.d
t=s.c
if(!(t>=0&&t<r.length))return A.a(r,t)
t=q.bg(r[t])
r=t}return r},
sB(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(B.b.p(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>1){s=s.d
r=this.c+1
t=B.b.j(B.b.p(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gA(){var t,s=this,r=s.d,q=r.e
if(q==null){q=r.c
if(q===2){r=r.d
q=s.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else if(q>2){r=r.d
q=s.c+2
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0}else{r=r.d
t=s.c
if(!(t>=0&&t<r.length))return A.a(r,t)
t=q.bf(r[t])
r=t}return r},
sA(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
t=B.b.j(B.b.p(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>2){s=s.d
r=this.c+2
t=B.b.j(B.b.p(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gv(){var t,s=this,r=s.d,q=r.e
if(q==null){q=r.c
if(q===2){r=r.d
q=s.c+1
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else if(q>3){r=r.d
q=s.c+3
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=255}else{r=r.d
t=s.c
if(!(t>=0&&t<r.length))return A.a(r,t)
t=q.bo(r[t])
r=t}return r},
sv(a){var t,s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
t=B.b.j(B.b.p(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}else if(r>3){s=s.d
r=this.c+3
t=B.b.j(B.b.p(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=t}},
gaU(){return this.gu()/this.d.gL()},
gaV(){return this.gB()/this.d.gL()},
gaW(){return this.gA()/this.d.gL()},
gae(){return this.gv()/this.d.gL()},
gak(){return this.d.c===2?this.gu():A.a4(this)},
b6(a){var t=this
if(t.d.e!=null)t.sV(a.gV())
else{t.su(a.gu())
t.sB(a.gB())
t.sA(a.gA())
t.sv(a.gv())}},
aA(a,b,c){var t,s,r,q=this.d,p=q.c
if(p>0){q=q.d
t=this.c
s=B.a.j(a)
q.$flags&2&&A.b(q)
r=q.length
if(!(t>=0&&t<r))return A.a(q,t)
q[t]=s
if(p>2){p=t+1
s=B.a.j(b)
if(!(p<r))return A.a(q,p)
q[p]=s
t+=2
s=B.a.j(c)
if(!(t<r))return A.a(q,t)
q[t]=s}}},
aj(a,b,c,d){var t,s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
t=this.c
s=B.b.j(a)
p.$flags&2&&A.b(p)
r=p.length
if(!(t>=0&&t<r))return A.a(p,t)
p[t]=s
if(o===2){o=t+1
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}else if(o>2){s=t+1
q=B.b.j(b)
if(!(s<r))return A.a(p,s)
p[s]=q
q=t+2
s=B.b.j(c)
if(!(q<r))return A.a(p,q)
p[q]=s
if(o>3){o=t+3
t=B.b.j(d)
if(!(o<r))return A.a(p,o)
p[o]=t}}}},
gG(a){return new A.V(this)},
a0(a,b){var t,s,r,q=this
if(b==null)return!1
if(b instanceof A.cR){t=A.r(q,A.k(q).m("e.E"))
t=A.o(t)
s=A.r(b,A.k(b).m("e.E"))
return t===A.o(s)}if(u.L.b(b)){t=q.d
s=t.e
r=s!=null?s.b:t.c
t=J.a3(b)
if(t.gq(b)!==r)return!1
if(q.bx(0)!==t.h(b,0))return!1
if(r>1){if(q.bx(1)!==t.h(b,1))return!1
if(r>2){if(q.bx(2)!==t.h(b,2))return!1
if(r>3)if(q.bx(3)!==t.h(b,3))return!1}}return!0}return!1},
gJ(a){var t=A.r(this,A.k(this).m("e.E"))
return A.o(t)},
aL(a){return A.aD(this,null,a,null,null)},
$iA:1,
$iz:1,
$iv:1,
gbn(){return this.d}}
A.L.prototype={
X(){return new A.L()},
gbn(){return $.px()},
gbd(){return 0},
gbe(){return 0},
gq(a){return 0},
gL(){return 0},
gM(){return B.f},
gZ(){return null},
gaT(){return!1},
h(a,b){A.l(b)
return 0},
i(a,b,c){},
gV(){return 0},
sV(a){},
gu(){return 0},
su(a){},
gB(){return 0},
sB(a){},
gA(){return 0},
sA(a){},
gv(){return 0},
sv(a){},
gaU(){return 0},
gaV(){return 0},
gaW(){return 0},
gae(){return 0},
gak(){return 0},
b6(a){},
aA(a,b,c){},
aj(a,b,c,d){},
a6(a,b){},
gI(){return this},
E(){return!1},
a0(a,b){if(b==null)return!1
return b instanceof A.L},
gJ(a){return 0},
gG(a){return new A.V(this)},
aL(a){return this},
$iA:1,
$iz:1,
$iv:1}
A.lh.prototype={
ie(a,b){var t=this,s=a.a.gaq(),r=t.b,q=(a.gW()-1)*r,p=(a.gN()-1)*s,o=t.e
switch(b){case 2:o!==$&&A.B()
t.e=q
t.f!==$&&A.B()
t.f=-r
t.r!==$&&A.B()
t.r=s
break
case 3:o!==$&&A.B()
t.e=p+q
t.f!==$&&A.B()
t.f=-r
t.r!==$&&A.B()
t.r=-s
break
case 4:o!==$&&A.B()
t.e=p
t.f!==$&&A.B()
t.f=r
t.r!==$&&A.B()
t.r=-s
break
case 5:o!==$&&A.B()
t.e=0
t.f!==$&&A.B()
t.f=s
t.r!==$&&A.B()
t.r=r
break
case 6:o!==$&&A.B()
t.e=p
t.f!==$&&A.B()
t.f=-s
t.r!==$&&A.B()
t.r=r
break
case 7:o!==$&&A.B()
t.e=p+q
t.f!==$&&A.B()
t.f=-s
t.r!==$&&A.B()
t.r=-r
break
case 8:o!==$&&A.B()
t.e=q
t.f!==$&&A.B()
t.f=s
t.r!==$&&A.B()
t.r=-r
break
default:o!==$&&A.B()
t.e=0
t.f!==$&&A.B()
t.f=r
t.r!==$&&A.B()
t.r=s
break}}}
A.lJ.prototype={
$1(a){return A.p2(u.w.a(a),this.a.a)},
$S:38}
A.j6.prototype={
ab(){return"FlipDirection."+this.b}}
A.im.prototype={}
A.h9.prototype={
H(a){return"ImageException: "+this.a}}
A.ah.prototype={
gq(a){return this.c-this.d},
h(a,b){A.l(b)
return J.d(this.a,this.d+b)},
i(a,b,c){J.Z(this.a,this.d+b,c)
return c},
cB(a,b,c,d){var t=this.a,s=J.bc(t),r=this.d+a
if(c instanceof A.ah)s.a4(t,r,r+b,c.a,c.d+d)
else s.a4(t,r,r+b,u.L.a(c),d)},
dC(a,b,c){return this.cB(a,b,c,0)},
lX(a,b,c){var t=this.a,s=this.d+a
J.e1(t,s,s+b,c)},
dM(a,b,c){var t=this,s=c!=null?t.b+c:t.d
return A.x(t.a,t.e,a,s+b)},
au(a){return this.dM(a,0,null)},
cm(a,b){return this.dM(a,0,b)},
dd(a,b){return this.dM(a,b,null)},
F(){return J.d(this.a,this.d++)},
a9(a){var t=this.au(a)
this.d=this.d+(t.c-t.d)
return t},
am(a){var t,s,r,q,p,o=this
if(a==null){t=A.j([],u.t)
for(s=o.c;r=o.d,r<s;){q=o.a
o.d=r+1
p=J.d(q,r)
if(p===0)return A.f7(t,0,null)
B.c.D(t,p)}throw A.f(A.m("EOF reached without finding string terminator (length: "+A.C(a)+")"))}return A.f7(o.a9(a).Y(),0,null)},
d1(){return this.am(null)},
hk(a){var t,s,r,q,p=this,o=A.j([],u.t)
for(t=p.c;s=p.d,s<t;){r=p.a
p.d=s+1
q=J.d(r,s)
B.c.D(o,q)
if(q===10||o.length>=a)return A.f7(o,0,null)}return A.f7(o,0,null)},
m6(){return this.hk(256)},
m7(){var t,s,r,q,p=this,o=A.j([],u.t)
for(t=p.c;s=p.d,s<t;){r=p.a
p.d=s+1
q=J.d(r,s)
if(q===0){u.L.a(o)
return new A.ip(!0).eR(o,0,null,!0)}B.c.D(o,q)}return B.cP.lt(o,!0)},
n(){var t=this,s=J.d(t.a,t.d++)&255,r=J.d(t.a,t.d++)&255
if(t.e)return s<<8|r
return r<<8|s},
bu(){var t=this,s=J.d(t.a,t.d++)&255,r=J.d(t.a,t.d++)&255,q=J.d(t.a,t.d++)&255
if(t.e)return q|r<<8|s<<16
return s|r<<8|q<<16},
l(){var t=this,s=J.d(t.a,t.d++)&255,r=J.d(t.a,t.d++)&255,q=J.d(t.a,t.d++)&255,p=J.d(t.a,t.d++)&255
if(t.e)return(s<<24|r<<16|q<<8|p)>>>0
return(p<<24|q<<16|r<<8|s)>>>0},
dE(){return A.vF(this.eo())},
eo(){var t=this,s=J.d(t.a,t.d++)&255,r=J.d(t.a,t.d++)&255,q=J.d(t.a,t.d++)&255,p=J.d(t.a,t.d++)&255,o=J.d(t.a,t.d++)&255,n=J.d(t.a,t.d++)&255,m=J.d(t.a,t.d++)&255,l=J.d(t.a,t.d++)&255
if(t.e)return(B.a.O(s,56)|B.a.O(r,48)|B.a.O(q,40)|B.a.O(p,32)|o<<24|n<<16|m<<8|l)>>>0
return(B.a.O(l,56)|B.a.O(m,48)|B.a.O(n,40)|B.a.O(o,32)|p<<24|q<<16|r<<8|s)>>>0},
ep(a,b,c){var t,s=this,r=s.a
if(u.D.b(r))return s.hp(b,c)
t=s.b+s.d+b
return J.ma(r,t,c<=0?s.c:t+c)},
hp(a,b){var t,s=this,r=b==null?s.c-s.d-a:b,q=s.a
if(u.D.b(q))return J.H(B.d.gt(q),q.byteOffset+s.d+a,r)
t=s.d+a
t=new Uint8Array(A.p(J.ma(q,t,t+r)))
return t},
Y(){return this.hp(0,null)},
dH(){var t=this.a
if(u.D.b(t))return J.aG(B.d.gt(t),t.byteOffset+this.d,null)
return J.aG(B.d.gt(this.Y()),0,null)},
st(a,b){this.a=u.L.a(b)}}
A.hy.prototype={
fP(a){var t,s,r,q,p,o,n,m,l,k,j=this
j.jR(a)
j.jt()
j.jM()
j.iF()
B.q.a7(j.ax,0,65536,0)
t=j.c
s=t*4
r=j.at=new Int32Array(s)
for(q=j.Q,p=0;p<t;++p)for(o=p*4,n=0;n<4;++n){m=o+n
q===$&&A.c()
l=q.b
if(n<l){k=q.c
l=p*l+n
if(!(l>=0&&l<k.length))return A.a(k,l)
l=k[l]}else l=0
l=B.a.j(l)
if(!(m<s))return A.a(r,m)
r[m]=l}},
jS(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.c=Math.max(a,4)
h.f=g-h.d
h.r=g-1
t=B.b.S(g,8)
h.w=t
h.x=t*256
h.Q=new A.dE(new Uint32Array(1024),256,4)
h.a=new A.b3(new Uint8Array(768),256,3)
h.d=3
h.e=2
t=B.b.k(g,3)
h.y=new Int32Array(t)
t=h.z=new Float64Array(g*3)
s=h.ch=new Float64Array(g)
r=h.CW=new Float64Array(g)
q=t.length
if(0>=q)return A.a(t,0)
t[0]=0
if(1>=q)return A.a(t,1)
t[1]=0
if(2>=q)return A.a(t,2)
t[2]=0
if(3>=q)return A.a(t,3)
t[3]=255
if(4>=q)return A.a(t,4)
t[4]=255
if(5>=q)return A.a(t,5)
t[5]=255
p=1/g
for(o=r.length,n=s.length,m=0;m<3;++m){if(!(m<o))return A.a(r,m)
r[m]=p
if(!(m<n))return A.a(s,m)
s[m]=0}for(l=3*3,k=h.f,m=3;m<g;++m,l=j){j=l+1
i=255*(m-3)/k
if(!(l<q))return A.a(t,l)
t[l]=i
l=j+1
if(!(j<q))return A.a(t,j)
t[j]=i
j=l+1
if(!(l<q))return A.a(t,l)
t[l]=i
if(!(m<o))return A.a(r,m)
r[m]=p
if(!(m<n))return A.a(s,m)
s[m]=0}},
iF(){var t,s,r,q,p,o,n
for(t=0;t<this.c;++t){s=this.a
s===$&&A.c()
r=this.Q
r===$&&A.c()
q=r.b
if(2<q){p=r.c
o=t*q+2
if(!(o>=0&&o<p.length))return A.a(p,o)
o=p[o]
p=o}else p=0
if(1<q){o=r.c
n=t*q+1
if(!(n>=0&&n<o.length))return A.a(o,n)
n=o[n]
o=n}else o=0
if(0<q){r=r.c
q=t*q
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
s.bi(t,Math.abs(p),Math.abs(o),Math.abs(r))}},
jN(a,b,c){var t,s,r,q,p,o,n,m,l,k=this.at,j=this.as
if(!(b>=0&&b<256))return A.a(j,b)
t=j[b]
s=t-1
r=this.c
j=k.length
q=1000
p=-1
for(;;){o=t<r
if(!(o||s>=0))break
if(o){o=t*4
n=o+1
if(!(n>=0&&n<j))return A.a(k,n)
m=k[n]-b
if(m>=q)t=r
else{if(m<0)m=-m
if(!(o>=0&&o<j))return A.a(k,o)
l=k[o]-a
m+=l<0?-l:l
if(m<q){o+=2
if(!(o<j))return A.a(k,o)
l=k[o]-c
m+=l<0?-l:l
if(m<q){p=t
q=m}}++t}}if(s>=0){o=s*4
n=o+1
if(!(n>=0&&n<j))return A.a(k,n)
m=b-k[n]
if(m>=q)s=-1
else{if(m<0)m=-m
if(!(o>=0&&o<j))return A.a(k,o)
l=k[o]-a
m+=l<0?-l:l
if(m<q){o+=2
if(!(o<j))return A.a(k,o)
l=k[o]-c
m+=l<0?-l:l
if(m<q){p=s
q=m}}--s}}}return p},
jt(){var t,s,r,q,p,o,n,m=this
for(t=0,s=0;t<m.c;++t){for(r=0;r<3;++r,++s){q=m.z
q===$&&A.c()
if(!(s>=0&&s<q.length))return A.a(q,s)
p=B.a.p(B.b.j(0.5+q[s]),0,255)
q=m.Q
q===$&&A.c()
o=q.b
if(r<o){q=q.c
o=t*o+r
n=B.a.j(p)
q.$flags&2&&A.b(q)
if(!(o>=0&&o<q.length))return A.a(q,o)
q[o]=n}}q=m.Q
q===$&&A.c()
o=q.b
if(3<o){q=q.c
o=t*o+3
n=B.a.j(t)
q.$flags&2&&A.b(q)
if(!(o>=0&&o<q.length))return A.a(q,o)
q[o]=n}}},
jM(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
for(t=c.c,s=c.Q,r=c.as,q=r.$flags|0,p=0,o=0,n=0;n<t;n=h){s===$&&A.c()
m=s.b
l=1<m
if(l){k=s.c
j=n*m+1
if(!(j>=0&&j<k.length))return A.a(k,j)
i=k[j]}else i=0
for(h=n+1,g=h,f=n;g<t;++g){if(l){k=s.c
j=g*m+1
if(!(j>=0&&j<k.length))return A.a(k,j)
j=k[j]
k=j}else k=0
if(k<i){if(l){k=s.c
j=g*m+1
if(!(j>=0&&j<k.length))return A.a(k,j)
i=k[j]}else i=0
f=g}}if(n!==f){k=0<m
if(k){j=s.c
e=f*m
if(!(e>=0&&e<j.length))return A.a(j,e)
g=j[e]}else g=0
if(k){j=s.c
e=n*m
if(!(e>=0&&e<j.length))return A.a(j,e)
e=j[e]
j=e}else j=0
if(k){d=f*m
e=s.c
j=B.a.j(j)
e.$flags&2&&A.b(e)
if(!(d>=0&&d<e.length))return A.a(e,d)
e[d]=j}if(k){d=n*m
k=s.c
j=B.a.j(g)
k.$flags&2&&A.b(k)
if(!(d>=0&&d<k.length))return A.a(k,d)
k[d]=j}if(l){k=s.c
j=f*m+1
if(!(j>=0&&j<k.length))return A.a(k,j)
g=k[j]}else g=0
if(l){k=s.c
j=n*m+1
if(!(j>=0&&j<k.length))return A.a(k,j)
j=k[j]
k=j}else k=0
if(l){j=s.c
e=f*m+1
k=B.a.j(k)
j.$flags&2&&A.b(j)
if(!(e>=0&&e<j.length))return A.a(j,e)
j[e]=k}if(l){l=s.c
k=n*m+1
j=B.a.j(g)
l.$flags&2&&A.b(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=j}l=2<m
if(l){k=s.c
j=f*m+2
if(!(j>=0&&j<k.length))return A.a(k,j)
g=k[j]}else g=0
if(l){k=s.c
j=n*m+2
if(!(j>=0&&j<k.length))return A.a(k,j)
j=k[j]
k=j}else k=0
if(l){j=s.c
e=f*m+2
k=B.a.j(k)
j.$flags&2&&A.b(j)
if(!(e>=0&&e<j.length))return A.a(j,e)
j[e]=k}if(l){l=s.c
k=n*m+2
j=B.a.j(g)
l.$flags&2&&A.b(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=j}l=3<m
if(l){k=s.c
j=f*m+3
if(!(j>=0&&j<k.length))return A.a(k,j)
g=k[j]}else g=0
if(l){k=s.c
j=n*m+3
if(!(j>=0&&j<k.length))return A.a(k,j)
j=k[j]
k=j}else k=0
if(l){j=s.c
e=f*m+3
k=B.a.j(k)
j.$flags&2&&A.b(j)
if(!(e>=0&&e<j.length))return A.a(j,e)
j[e]=k}if(l){l=s.c
m=n*m+3
k=B.a.j(g)
l.$flags&2&&A.b(l)
if(!(m>=0&&m<l.length))return A.a(l,m)
l[m]=k}}if(i!==p){q&2&&A.b(r)
if(!(p>=0&&p<256))return A.a(r,p)
r[p]=o+n>>>1
for(g=p+1;g<i;++g){if(!(g<256))return A.a(r,g)
r[g]=n}o=n
p=i}}t=c.r
t.toString
s=B.a.k(o+t,1)
q&2&&A.b(r)
if(!(p>=0&&p<256))return A.a(r,p)
r[p]=s
for(h=p+1;h<256;++h)r[h]=t},
fG(a,b){var t,s,r,q
for(t=this.y,s=a*a,r=0;r<a;++r){t===$&&A.c()
q=B.b.j(b*((s-r*r)*256/s))
t.$flags&2&&A.b(t)
if(!(r<t.length))return A.a(t,r)
t[r]=q}},
jR(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.x
a5===$&&A.c()
t=a4.b
s=30+B.a.S(t-1,3)
r=a6.gW()*a6.gN()
q=B.a.a_(r,t)
p=Math.max(B.a.S(q,100),1)
if(p===0)p=1
o=B.a.k(a5,8)
if(o<=1)o=0
a4.fG(o,1024)
if(r<1509)n=a4.b=1
else if(B.a.T(r,499)!==0)n=499
else if(B.a.T(r,491)!==0)n=491
else n=B.a.T(r,487)!==0?487:503
m=a6.gW()
l=a6.gN()
for(k=a5,j=1024,i=0,h=0,g=0,f=0,e=null;f<q;){a5=a6.a
e=a5==null?null:a5.R(h,g,e)
if(e==null)e=new A.L()
d=e.gu()
c=e.gB()
b=e.gA()
if(f===0){a5=a4.z
a5===$&&A.c()
t=a4.e
t===$&&A.c()
t*=3
a5.$flags&2&&A.b(a5)
a=a5.length
if(!(t>=0&&t<a))return A.a(a5,t)
a5[t]=b
a0=t+1
if(!(a0<a))return A.a(a5,a0)
a5[a0]=c
t+=2
if(!(t<a))return A.a(a5,t)
a5[t]=d}a1=a4.kV(b,c,d)
if(a1<0)a1=a4.iC(b,c,d)
if(a1>=a4.d){a2=j/1024
a3=a1*3
a5=a4.z
a5===$&&A.c()
t=a5.length
if(!(a3>=0&&a3<t))return A.a(a5,a3)
a=a5[a3]
a5.$flags&2&&A.b(a5)
a5[a3]=a-a2*(a-b)
a=a3+1
if(!(a<t))return A.a(a5,a)
a0=a5[a]
a5[a]=a0-a2*(a0-c)
a0=a3+2
if(!(a0<t))return A.a(a5,a0)
t=a5[a0]
a5[a0]=t-a2*(t-d)
if(o>0)a4.ij(a2,o,a1,b,c,d)}i+=n
h+=n
while(h>m){h-=m;++g}while(i>=r){i-=r
g-=l}++f
if(B.a.T(f,p)===0){j-=B.a.a_(j,s)
k-=B.a.S(k,30)
o=B.a.k(k,8)
if(o<=1)o=0
a4.fG(o,j)}}},
ij(a,b,c,d,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=c-b,e=g.d-1
if(f<e)f=e
t=c+b
s=g.c
if(t>s)t=s
r=c+1
q=c-1
p=g.y
o=g.z
n=1
for(;;){m=r<t
if(!(m||q>f))break
p===$&&A.c()
l=n+1
if(!(n<p.length))return A.a(p,n)
k=p[n]
if(m){j=r*3
o===$&&A.c()
m=o.length
if(!(j>=0&&j<m))return A.a(o,j)
i=o[j]
o.$flags&2&&A.b(o)
o[j]=i-k*(i-d)/262144
i=j+1
if(!(i<m))return A.a(o,i)
h=o[i]
o[i]=h-k*(h-a0)/262144
h=j+2
if(!(h<m))return A.a(o,h)
m=o[h]
o[h]=m-k*(m-a1)/262144;++r}if(q>f){j=q*3
o===$&&A.c()
m=o.length
if(!(j>=0&&j<m))return A.a(o,j)
i=o[j]
o.$flags&2&&A.b(o)
o[j]=i-k*(i-d)/262144
i=j+1
if(!(i<m))return A.a(o,i)
h=o[i]
o[i]=h-k*(h-a0)/262144
h=j+2
if(!(h<m))return A.a(o,h)
m=o[h]
o[h]=m-k*(m-a1)/262144;--q}n=l}},
iC(a,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=1e30
for(t=c.d,s=t*3,r=c.c,q=c.CW,p=c.ch,o=c.z,n=b,m=n,l=-1,k=-1;t<r;++t,s=j){o===$&&A.c()
j=s+1
i=o.length
if(!(s<i))return A.a(o,s)
h=o[s]-a
if(h<0)h=-h
s=j+1
if(!(j<i))return A.a(o,j)
g=o[j]-a0
if(g<0)g=-g
j=s+1
if(!(s<i))return A.a(o,s)
f=o[s]-a1
if(f<0)f=-f
h=h+g+f
if(h<m){l=t
m=h}p===$&&A.c()
if(!(t<p.length))return A.a(p,t)
e=h-p[t]
if(e<n){k=t
n=e}q===$&&A.c()
if(!(t<q.length))return A.a(q,t)
i=q[t]
q.$flags&2&&A.b(q)
q[t]=i-0.0009765625*i
i=p[t]
d=q[t]
p.$flags&2&&A.b(p)
p[t]=i+d}q===$&&A.c()
if(!(l>=0&&l<q.length))return A.a(q,l)
r=q[l]
q.$flags&2&&A.b(q)
q[l]=r+0.0009765625
p===$&&A.c()
if(!(l<p.length))return A.a(p,l)
r=p[l]
p.$flags&2&&A.b(p)
p[l]=r-1
return k},
kV(a,b,c){var t,s,r,q,p,o,n
for(t=this.d,s=this.z,r=0,q=0;r<t;++r){s===$&&A.c()
p=q+1
o=s.length
if(!(q<o))return A.a(s,q)
n=!1
if(s[q]===a){q=p+1
if(!(p<o))return A.a(s,p)
if(s[p]===b){p=q+1
if(!(q<o))return A.a(s,q)
o=s[q]===c
q=p}else o=n}else{o=n
q=p}if(o)return r}return-1}}
A.hA.prototype={
C(a){var t,s=this,r=s.a
if(r===s.c.length)s.f2(r+1)
r=s.c
t=s.a++
r.$flags&2&&A.b(r)
if(!(t>=0&&t<r.length))return A.a(r,t)
r[t]=a&255},
ap(a){var t,s,r,q=this
u.L.a(a)
t=J.av(a)
s=q.a+t
if(s>q.c.length)q.f2(s)
s=q.c
r=q.a
B.d.ai(s,r,r+t,a)
q.a+=t},
ar(a){var t=this
A.l(a)
if(t.b){t.C(B.a.k(a,8)&255)
t.C(a&255)
return}t.C(a&255)
t.C(B.a.k(a,8)&255)},
ad(a){var t=this
if(t.b){t.C(B.a.k(a,24)&255)
t.C(B.a.k(a,16)&255)
t.C(B.a.k(a,8)&255)
t.C(a&255)
return}t.C(a&255)
t.C(B.a.k(a,8)&255)
t.C(B.a.k(a,16)&255)
t.C(B.a.k(a,24)&255)},
mj(a){var t,s,r=this,q=new Float32Array(1)
q[0]=a
t=J.H(B.r.gt(q),0,null)
if(r.b){if(3>=t.length)return A.a(t,3)
r.C(t[3])
r.C(t[2])
r.C(t[1])
r.C(t[0])
return}s=t.length
if(0>=s)return A.a(t,0)
r.C(t[0])
if(1>=s)return A.a(t,1)
r.C(t[1])
if(2>=s)return A.a(t,2)
r.C(t[2])
if(3>=s)return A.a(t,3)
r.C(t[3])},
mk(a){var t,s,r=this,q=new Float64Array(1)
q[0]=a
t=J.H(B.l.gt(q),0,null)
if(r.b){if(7>=t.length)return A.a(t,7)
r.C(t[7])
r.C(t[6])
r.C(t[5])
r.C(t[4])
r.C(t[3])
r.C(t[2])
r.C(t[1])
r.C(t[0])
return}s=t.length
if(0>=s)return A.a(t,0)
r.C(t[0])
if(1>=s)return A.a(t,1)
r.C(t[1])
if(2>=s)return A.a(t,2)
r.C(t[2])
if(3>=s)return A.a(t,3)
r.C(t[3])
if(4>=s)return A.a(t,4)
r.C(t[4])
if(5>=s)return A.a(t,5)
r.C(t[5])
if(6>=s)return A.a(t,6)
r.C(t[6])
if(7>=s)return A.a(t,7)
r.C(t[7])},
f2(a){var t=this.c,s=Math.max(t.length*3,a+8192),r=new Uint8Array(s)
B.d.ai(r,0,this.a,t)
this.c=r},
gq(a){return this.a}}
A.hV.prototype={
hx(a){var t,s,r,q,p,o,n=a.gW(),m=a.gN(),l=this.a
l===$&&A.c()
t=A.a_(null,null,B.f,0,B.j,m,null,0,1,l,B.f,n,!1)
n=t.a
s=n.gG(n)
s.E()
t.z=a.z
t.w=a.w
t.y=a.y
for(n=a.a,n=n.gG(n);n.E();){r=n.gI()
q=s.gI()
p=B.b.j(r.gu())
o=B.b.j(r.gB())
q.i(0,0,this.jN(B.b.j(r.gA()),o,p))
s.E()}return t}}
A.b5.prototype={
j(a){var t=this.b
return t===0?0:B.a.a_(this.a,t)},
a0(a,b){if(b==null)return!1
return b instanceof A.b5&&this.a===b.a&&this.b===b.b},
gJ(a){return A.jR(this.a,this.b,B.P,B.P)},
H(a){return""+this.a+"/"+this.b}}
A.lY.prototype={
$1(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null
A.mK(a4)
try{t=A.mK(a4.data)
s=u.hD.a(t.pixels)
f=A.l(t.width)
e=A.l(t.height)
d=new A.an(a3,a3,a3,a3,0,B.j,0,0)
d.i3(a3,J.q5(s),s.byteOffset,a3,B.f,0,0,B.j,e,a3,0,4,a3,a3,B.f,a3,a3,f,!1)
r=d
q=B.cN.lu(A.S(t.settings),a3)
p=A.pt(u.ea.a(q),!1)
if(A.S(t.format)==="selection"){v.G.self.postMessage(A.uZ(r,p))
return}if(A.S(t.format)==="preview"||A.S(t.format)==="maskPreview"){o=u.kM.a(t.layers)
if(o!=null){n=A.j([],u.g)
f=o
f=J.bo(u.eh.b(f)?f:new A.e5(f,A.a9(f).m("e5<1,bG>")))
while(f.E()){m=f.gI()
e=m
c=A.pc(e)
s=c==null?a3:c.b2(e,0)
if(s==null)A.a1(B.b8)
J.q0(n,A.vD(A.lF(s).h3(B.f,4),2048))}this.a.a=n}l=0
n=this.a
f=u.av
e=u.N
b=u.i
for(;;){a=l
a0=n.a.length
if(typeof a!=="number")return a.da()
if(!(a<a0))break
k=f.a(J.d(J.d(q,"placement"),l)).he(0,new A.lX(),e,b)
a=p.x
new Uint8Array(0)
B.c.D(a,new A.c8(B.c.h(n.a,l),k))
a=l
if(typeof a!=="number")return a.an()
l=a+1}j=A.m1(r,p,A.S(t.format)==="maskPreview")
n=j.gW()
f=j.gN()
i=new Uint8Array(8+n*f*4)
n=A.nq(i)
f=j.gW()
n.$flags&2&&A.b(n,11)
n.setUint32(0,f,!1)
n.setUint32(4,j.gN(),!1)
J.q9(i,8,J.av(i),j.Y())
v.G.self.postMessage(i)
return}h=A.uY(r,p,A.S(t.format),A.l(t.quality),A.l(t.size))
v.G.self.postMessage(h)}catch(a1){g=A.d7(a1)
n=v.G.self
a2=J.d8(g)
n.postMessage(a2)}},
$S:39}
A.lX.prototype={
$2(a,b){return new A.a8(A.S(a),A.ch(b),u.nn)},
$S:40};(function aliases(){var t=J.c6.prototype
t.hO=t.H
t=A.F.prototype
t.ez=t.a4
t=A.e.prototype
t.hN=t.mi
t=A.cw.prototype
t.ey=t.a9})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers.installInstanceTearOff,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers.installStaticTearOff
t(J,"ub","qP",41)
s(A.a7.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bg.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bD.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.b1.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bt.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bu.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bC.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bB.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.bv.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
s(A.cs.prototype,"gbS",1,0,null,["$1","$0"],["af","j"],3,0,0)
r(A.hq.prototype,"giO","iP",27)
var n
s(n=A.hs.prototype,"giQ",0,3,null,["$3"],["iR"],6,0,0)
s(n,"giT",0,3,null,["$3"],["iU"],6,0,0)
s(n,"giV",0,3,null,["$3"],["iW"],6,0,0)
s(n,"giI",0,3,null,["$3"],["iJ"],6,0,0)
s(n,"giK",0,3,null,["$3"],["iL"],6,0,0)
q(A,"vP","rE",0)
q(A,"vI","rw",0)
q(A,"vG","ru",0)
q(A,"vN","rC",0)
q(A,"vO","rD",0)
q(A,"vM","rB",0)
q(A,"vL","rA",0)
q(A,"vK","rz",0)
q(A,"vR","rG",0)
q(A,"vQ","rF",0)
q(A,"vJ","rx",0)
q(A,"vH","rv",0)
q(A,"w1","rR",0)
q(A,"w_","rP",0)
q(A,"vS","rH",0)
q(A,"vU","rJ",0)
q(A,"vT","rI",0)
q(A,"vV","rK",0)
q(A,"w2","rS",0)
q(A,"w0","rQ",0)
q(A,"vW","rL",0)
q(A,"vX","rM",0)
q(A,"vY","rN",0)
q(A,"vZ","rO",0)
p(A.fe.prototype,"gkh","ki",16)
p(A.hl.prototype,"glJ","lK",16)
o(A,"n0",3,null,["$3"],["rW"],2,0)
o(A,"w3",3,null,["$3"],["rX"],2,0)
o(A,"w8",3,null,["$3"],["t1"],2,0)
o(A,"w9",3,null,["$3"],["t2"],2,0)
o(A,"wa",3,null,["$3"],["t3"],2,0)
o(A,"wb",3,null,["$3"],["t4"],2,0)
o(A,"wc",3,null,["$3"],["t5"],2,0)
o(A,"wd",3,null,["$3"],["t6"],2,0)
o(A,"we",3,null,["$3"],["t7"],2,0)
o(A,"wf",3,null,["$3"],["t8"],2,0)
o(A,"w4",3,null,["$3"],["rY"],2,0)
o(A,"w5",3,null,["$3"],["rZ"],2,0)
o(A,"w6",3,null,["$3"],["t_"],2,0)
o(A,"w7",3,null,["$3"],["t0"],2,0)
o(A,"wh",6,null,["$6"],["tj"],11,0)
o(A,"wi",6,null,["$6"],["tk"],11,0)
o(A,"wg",6,null,["$6"],["ti"],11,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.W,null)
r(A.W,[A.mm,J.hc,A.f3,J.ck,A.l8,A.e,A.e4,A.a2,A.F,A.kg,A.cA,A.eF,A.fm,A.f4,A.ec,A.ax,A.bM,A.aU,A.dm,A.bW,A.cY,A.cc,A.kt,A.jQ,A.Y,A.jJ,A.X,A.ab,A.eD,A.l9,A.lp,A.bj,A.ie,A.io,A.fy,A.ik,A.cZ,A.fq,A.fT,A.l7,A.cm,A.ip,A.la,A.hz,A.f5,A.lb,A.b_,A.a8,A.cF,A.f6,A.fX,A.jd,A.et,A.l6,A.iY,A.b8,A.ld,A.ll,A.jo,A.cw,A.eQ,A.iE,A.c8,A.fU,A.lj,A.V,A.b0,A.id,A.fW,A.aL,A.a7,A.hX,A.hC,A.iO,A.aZ,A.iX,A.M,A.j_,A.fY,A.bA,A.fZ,A.h_,A.h0,A.ee,A.fv,A.ej,A.ek,A.c_,A.h7,A.h8,A.fQ,A.c0,A.jx,A.jy,A.js,A.c5,A.hq,A.dQ,A.il,A.hr,A.jz,A.hs,A.lc,A.jW,A.eZ,A.hI,A.ih,A.bw,A.dH,A.k4,A.cS,A.hM,A.hN,A.hQ,A.hU,A.dI,A.cT,A.f1,A.b4,A.f9,A.kn,A.i_,A.ks,A.i0,A.i1,A.jM,A.kx,A.fd,A.kz,A.kG,A.kS,A.kU,A.fc,A.kT,A.kA,A.bN,A.fi,A.ia,A.fj,A.fk,A.fe,A.kI,A.kJ,A.kO,A.kQ,A.lf,A.kM,A.i6,A.i7,A.kL,A.ff,A.kP,A.lg,A.ig,A.fg,A.kK,A.bR,A.i9,A.kV,A.bP,A.fl,A.h2,A.h3,A.em,A.el,A.en,A.h4,A.bQ,A.c1,A.b2,A.lh,A.h9,A.ah,A.hV,A.hA,A.b5])
r(J.hc,[J.ho,J.eB,J.eC,J.dz,J.dA,J.dy,J.cy])
r(J.eC,[J.c6,J.q,A.cD,A.eL])
r(J.c6,[J.hG,J.dL,J.bE])
s(J.hn,A.f3)
s(J.jr,J.q)
r(J.dy,[J.eA,J.hp])
r(A.e,[A.ce,A.y,A.cB,A.aT,A.bJ,A.fp,A.dU,A.da,A.db,A.dc,A.dd,A.de,A.df,A.dh,A.di,A.dj,A.dk,A.dl,A.be,A.e6,A.an,A.ao,A.cG,A.cH,A.cI,A.cJ,A.cK,A.cL,A.cM,A.cN,A.cO,A.cP,A.cQ,A.cR,A.L])
r(A.ce,[A.cl,A.fE])
s(A.fo,A.cl)
s(A.fn,A.fE)
s(A.e5,A.fn)
r(A.a2,[A.dB,A.fa,A.ht,A.i3,A.hW,A.ic,A.fK,A.bp,A.fb,A.i2,A.dK,A.fR])
s(A.dM,A.F)
s(A.aw,A.dM)
r(A.y,[A.ac,A.eb,A.ay,A.jK,A.bF])
r(A.ac,[A.f8,A.cC,A.f2,A.eE,A.ij])
s(A.ea,A.cB)
s(A.dn,A.bJ)
r(A.aU,[A.d0,A.dR,A.dS])
r(A.d0,[A.ak,A.cf])
s(A.bk,A.dR)
s(A.fw,A.dS)
r(A.bW,[A.fO,A.fN,A.hZ,A.lT,A.lV,A.jN,A.iF,A.iG,A.iQ,A.iR,A.iS,A.iT,A.iU,A.iV,A.m0,A.lO,A.m2,A.m3,A.jI,A.jG,A.lM,A.lD,A.lE,A.lL,A.lQ,A.lk,A.iK,A.j5,A.jY,A.k0,A.lI,A.lB,A.lC,A.l2,A.l3,A.l4,A.l5,A.jn,A.jm,A.lJ,A.lY])
r(A.fO,[A.iW,A.jA,A.lU,A.jL,A.jO,A.lP,A.jF,A.ji,A.jj,A.jk,A.lG,A.lX])
r(A.dm,[A.e8,A.bZ])
r(A.cc,[A.e7,A.fx])
s(A.ei,A.e7)
s(A.eP,A.fa)
r(A.hZ,[A.hY,A.d9])
r(A.Y,[A.bh,A.ii])
s(A.cz,A.bh)
r(A.eL,[A.hx,A.ai])
r(A.ai,[A.fr,A.ft])
s(A.fs,A.fr)
s(A.c7,A.fs)
s(A.fu,A.ft)
s(A.aQ,A.fu)
r(A.c7,[A.eG,A.eH])
r(A.aQ,[A.eI,A.eJ,A.eK,A.eM,A.eN,A.eO,A.bG])
s(A.fz,A.ic)
s(A.bS,A.fx)
r(A.fN,[A.lr,A.lq,A.iN,A.iL,A.iM,A.j4,A.j2,A.j3,A.jc,A.ja,A.jb,A.jh,A.jg,A.jf,A.jv,A.jV,A.jT,A.jU,A.jZ,A.k2,A.k3,A.k1,A.k7,A.k8,A.k6,A.kf,A.kd,A.ke,A.kl,A.km,A.kk,A.kp,A.kq,A.kN,A.lz,A.l_,A.kY,A.kZ,A.kX])
r(A.fT,[A.ln,A.lm,A.iJ,A.jB,A.i5])
r(A.cm,[A.fV,A.hu])
r(A.fV,[A.hv,A.i4])
s(A.jE,A.ln)
s(A.jD,A.lm)
r(A.bp,[A.bI,A.ha])
r(A.la,[A.eu,A.dT,A.dP,A.e3,A.iP,A.br,A.ar,A.eh,A.am,A.al,A.co,A.cn,A.bf,A.dq,A.jt,A.dF,A.eY,A.c9,A.hH,A.ca,A.bi,A.aA,A.cV,A.ae,A.b6,A.cW,A.dO,A.h5,A.j8,A.ey,A.j6])
s(A.lt,A.l6)
s(A.e2,A.b_)
s(A.iH,A.e2)
r(A.cw,[A.cv,A.dx])
r(A.eQ,[A.ib,A.hB])
r(A.be,[A.fP,A.dg])
s(A.fS,A.e6)
s(A.bY,A.b0)
r(A.a7,[A.bg,A.cr,A.bD,A.b1,A.bt,A.bu,A.bC,A.bB,A.bv,A.c3,A.c2,A.c4,A.cs])
r(A.iX,[A.fM,A.j1,A.j9,A.je,A.ju,A.jS,A.k_,A.k5,A.kc,A.kj,A.ko,A.kW])
s(A.iZ,A.fM)
s(A.hd,A.bA)
r(A.hd,[A.ev,A.hf,A.hg,A.hh,A.ew])
s(A.he,A.ee)
s(A.hi,A.ek)
s(A.h6,A.aZ)
r(A.c0,[A.cq,A.dp])
r(A.j_,[A.jw,A.jX,A.kr,A.l0])
s(A.hj,A.eZ)
s(A.hk,A.hI)
s(A.cb,A.M)
r(A.bw,[A.hK,A.hL,A.hO,A.hP,A.hS,A.hT])
r(A.dH,[A.f0,A.hR])
r(A.hU,[A.dJ,A.az])
s(A.hl,A.fe)
s(A.hm,A.fl)
s(A.ex,A.bQ)
r(A.ao,[A.dr,A.ct,A.ep,A.eq,A.er,A.es,A.ds,A.cu,A.dt,A.du,A.dv,A.dw])
r(A.b2,[A.eR,A.eS,A.eT,A.eU,A.eV,A.eW,A.eX,A.dE,A.b3])
s(A.im,A.dx)
s(A.hy,A.hV)
t(A.dM,A.bM)
t(A.fE,A.F)
t(A.fr,A.F)
t(A.fs,A.ax)
t(A.ft,A.F)
t(A.fu,A.ax)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",u:"double",n:"num",D:"String",U:"bool",cF:"Null",t:"List",W:"Object",aP:"Map",a5:"JSObject"},mangledNames:{},types:["~(ah)","an?()","h(h,bx,h)","h([h])","M?()","U(D)","~(c5,cx,h)","U(+size,tool,x,y(u,h,u,u))","n(z)","u(h)","U(h)","~(h,h,h,h,h,b7)","~(D,aL)","U(u)","@()","u(D)","~(h,U)","U(c8)","h1()","h(h)","h(D,D)","@(@)","~(h,a7)","aZ?()","an()","~(n,n,n,n)","c_?()","~(h)","@(@,D)","~()","~(b7)","@(D)","h(h,h)","bQ?()","ah()","~(@,@)","n(n,n,n,n)","n(n,n,n,n,n)","U(an)","cF(a5)","a8<D,u>(@,@)","h(@,@)","U(h,h)","~(W?,W?)","bx(h)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.ak&&a.b(c.a)&&b.b(c.b),"2;x,y":(a,b)=>c=>c instanceof A.cf&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bk&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;size,tool,x,y":a=>b=>b instanceof A.fw&&A.vn(a,b.a)}}
A.tF(v.typeUniverse,JSON.parse('{"bE":"c6","hG":"c6","dL":"c6","wr":"cD","q":{"t":["1"],"y":["1"],"a5":[],"e":["1"],"aq":["1"]},"ho":{"U":[],"R":[]},"eB":{"R":[]},"eC":{"a5":[]},"c6":{"a5":[]},"hn":{"f3":[]},"jr":{"q":["1"],"t":["1"],"y":["1"],"a5":[],"e":["1"],"aq":["1"]},"ck":{"A":["1"]},"dy":{"u":[],"n":[],"bz":["n"]},"eA":{"u":[],"h":[],"n":[],"bz":["n"],"R":[]},"hp":{"u":[],"n":[],"bz":["n"],"R":[]},"cy":{"D":[],"bz":["D"],"o5":[],"aq":["@"],"R":[]},"ce":{"e":["2"]},"e4":{"A":["2"]},"cl":{"ce":["1","2"],"e":["2"],"e.E":"2"},"fo":{"cl":["1","2"],"ce":["1","2"],"y":["2"],"e":["2"],"e.E":"2"},"fn":{"F":["2"],"t":["2"],"ce":["1","2"],"y":["2"],"e":["2"]},"e5":{"fn":["1","2"],"F":["2"],"t":["2"],"ce":["1","2"],"y":["2"],"e":["2"],"F.E":"2","e.E":"2"},"dB":{"a2":[]},"aw":{"F":["h"],"bM":["h"],"t":["h"],"y":["h"],"e":["h"],"F.E":"h","bM.E":"h"},"y":{"e":["1"]},"ac":{"y":["1"],"e":["1"]},"f8":{"ac":["1"],"y":["1"],"e":["1"],"e.E":"1","ac.E":"1"},"cA":{"A":["1"]},"cB":{"e":["2"],"e.E":"2"},"ea":{"cB":["1","2"],"y":["2"],"e":["2"],"e.E":"2"},"eF":{"A":["2"]},"cC":{"ac":["2"],"y":["2"],"e":["2"],"e.E":"2","ac.E":"2"},"aT":{"e":["1"],"e.E":"1"},"fm":{"A":["1"]},"bJ":{"e":["1"],"e.E":"1"},"dn":{"bJ":["1"],"y":["1"],"e":["1"],"e.E":"1"},"f4":{"A":["1"]},"eb":{"y":["1"],"e":["1"],"e.E":"1"},"ec":{"A":["1"]},"dM":{"F":["1"],"bM":["1"],"t":["1"],"y":["1"],"e":["1"]},"f2":{"ac":["1"],"y":["1"],"e":["1"],"e.E":"1","ac.E":"1"},"ak":{"d0":[],"aU":[]},"cf":{"d0":[],"aU":[]},"bk":{"dR":[],"aU":[]},"fw":{"dS":[],"aU":[]},"dm":{"aP":["1","2"]},"e8":{"dm":["1","2"],"aP":["1","2"]},"fp":{"e":["1"],"e.E":"1"},"cY":{"A":["1"]},"bZ":{"dm":["1","2"],"aP":["1","2"]},"e7":{"cc":["1"],"y":["1"],"e":["1"]},"ei":{"e7":["1"],"cc":["1"],"y":["1"],"e":["1"]},"eP":{"a2":[]},"ht":{"a2":[]},"i3":{"a2":[]},"bW":{"cp":[]},"fN":{"cp":[]},"fO":{"cp":[]},"hZ":{"cp":[]},"hY":{"cp":[]},"d9":{"cp":[]},"hW":{"a2":[]},"bh":{"Y":["1","2"],"mp":["1","2"],"aP":["1","2"],"Y.K":"1","Y.V":"2"},"ay":{"y":["1"],"e":["1"],"e.E":"1"},"X":{"A":["1"]},"jK":{"y":["1"],"e":["1"],"e.E":"1"},"ab":{"A":["1"]},"bF":{"y":["a8<1,2>"],"e":["a8<1,2>"],"e.E":"a8<1,2>"},"eD":{"A":["a8<1,2>"]},"cz":{"bh":["1","2"],"Y":["1","2"],"mp":["1","2"],"aP":["1","2"],"Y.K":"1","Y.V":"2"},"d0":{"aU":[]},"dR":{"aU":[]},"dS":{"aU":[]},"bG":{"aQ":[],"b7":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"cD":{"a5":[],"R":[]},"eL":{"a5":[],"a6":[]},"hx":{"a5":[],"a6":[],"R":[]},"ai":{"aO":["1"],"a5":[],"a6":[],"aq":["1"]},"c7":{"F":["u"],"ai":["u"],"t":["u"],"aO":["u"],"y":["u"],"a5":[],"a6":[],"aq":["u"],"e":["u"],"ax":["u"]},"aQ":{"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"]},"eG":{"c7":[],"j7":[],"F":["u"],"ai":["u"],"t":["u"],"aO":["u"],"y":["u"],"a5":[],"a6":[],"aq":["u"],"e":["u"],"ax":["u"],"R":[],"F.E":"u"},"eH":{"c7":[],"h1":[],"F":["u"],"ai":["u"],"t":["u"],"aO":["u"],"y":["u"],"a5":[],"a6":[],"aq":["u"],"e":["u"],"ax":["u"],"R":[],"F.E":"u"},"eI":{"aQ":[],"cx":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"eJ":{"aQ":[],"jp":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"eK":{"aQ":[],"mj":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"eM":{"aQ":[],"kv":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"eN":{"aQ":[],"bx":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"eO":{"aQ":[],"F":["h"],"ai":["h"],"t":["h"],"aO":["h"],"y":["h"],"a5":[],"a6":[],"aq":["h"],"e":["h"],"ax":["h"],"R":[],"F.E":"h"},"ic":{"a2":[]},"fz":{"a2":[]},"fy":{"A":["1"]},"dU":{"e":["1"],"e.E":"1"},"bS":{"cc":["1"],"nZ":["1"],"y":["1"],"e":["1"]},"cZ":{"A":["1"]},"F":{"t":["1"],"y":["1"],"e":["1"]},"Y":{"aP":["1","2"]},"eE":{"rm":["1"],"ac":["1"],"y":["1"],"e":["1"],"e.E":"1","ac.E":"1"},"fq":{"A":["1"]},"cc":{"y":["1"],"e":["1"]},"fx":{"cc":["1"],"y":["1"],"e":["1"]},"ii":{"Y":["D","@"],"aP":["D","@"],"Y.K":"D","Y.V":"@"},"ij":{"ac":["D"],"y":["D"],"e":["D"],"e.E":"D","ac.E":"D"},"fV":{"cm":["D","t<h>"]},"hu":{"cm":["W?","D"]},"hv":{"cm":["D","t<h>"]},"i4":{"cm":["D","t<h>"]},"u":{"n":[],"bz":["n"]},"h":{"n":[],"bz":["n"]},"t":{"y":["1"],"e":["1"]},"n":{"bz":["n"]},"D":{"bz":["D"],"o5":[]},"fK":{"a2":[]},"fa":{"a2":[]},"bp":{"a2":[]},"bI":{"a2":[]},"ha":{"bI":[],"a2":[]},"fb":{"a2":[]},"i2":{"a2":[]},"dK":{"a2":[]},"fR":{"a2":[]},"hz":{"a2":[]},"f5":{"a2":[]},"et":{"qi":[]},"cv":{"cw":[]},"ib":{"eQ":[]},"dx":{"cw":[]},"hB":{"eQ":[]},"V":{"A":["n"]},"da":{"z":[],"e":["n"],"e.E":"n"},"db":{"z":[],"e":["n"],"e.E":"n"},"dc":{"z":[],"e":["n"],"e.E":"n"},"dd":{"z":[],"e":["n"],"e.E":"n"},"de":{"z":[],"e":["n"],"e.E":"n"},"df":{"z":[],"e":["n"],"e.E":"n"},"dh":{"z":[],"e":["n"],"e.E":"n"},"di":{"z":[],"e":["n"],"e.E":"n"},"dj":{"z":[],"e":["n"],"e.E":"n"},"dk":{"z":[],"e":["n"],"e.E":"n"},"dl":{"z":[],"e":["n"],"e.E":"n"},"be":{"z":[],"e":["n"],"e.E":"n"},"fP":{"z":[],"e":["n"],"e.E":"n"},"dg":{"z":[],"e":["n"],"e.E":"n"},"e6":{"z":[],"e":["n"],"e.E":"n"},"fS":{"z":[],"e":["n"],"e.E":"n"},"bY":{"b0":[]},"bg":{"a7":[]},"cr":{"a7":[]},"bD":{"a7":[]},"b1":{"a7":[]},"bt":{"a7":[]},"bu":{"a7":[]},"bC":{"a7":[]},"bB":{"a7":[]},"bv":{"a7":[]},"c3":{"a7":[]},"c2":{"a7":[]},"c4":{"a7":[]},"cs":{"a7":[]},"aZ":{"M":[]},"ev":{"bA":[]},"hd":{"bA":[]},"h0":{"M":[]},"he":{"ee":[]},"hf":{"bA":[]},"hg":{"bA":[]},"hh":{"bA":[]},"ew":{"bA":[]},"hi":{"ek":[]},"c_":{"M":[]},"h7":{"M":[]},"h6":{"aZ":[],"M":[]},"cq":{"c0":[]},"dp":{"c0":[]},"hj":{"eZ":[]},"hI":{"M":[]},"hk":{"M":[]},"cb":{"M":[]},"hK":{"bw":[]},"hL":{"bw":[]},"hO":{"bw":[]},"hP":{"bw":[]},"hS":{"bw":[]},"hT":{"bw":[]},"f0":{"dH":[]},"hR":{"dH":[]},"hM":{"M":[]},"dI":{"M":[]},"cT":{"M":[]},"f1":{"M":[]},"f9":{"M":[]},"i1":{"M":[]},"hm":{"fl":[]},"bQ":{"M":[]},"ex":{"bQ":[],"M":[]},"an":{"e":["v"],"e.E":"v"},"ao":{"e":["v"]},"dr":{"ao":[],"e":["v"],"e.E":"v"},"ct":{"ao":[],"e":["v"],"e.E":"v"},"ep":{"ao":[],"e":["v"],"e.E":"v"},"eq":{"ao":[],"e":["v"],"e.E":"v"},"er":{"ao":[],"e":["v"],"e.E":"v"},"es":{"ao":[],"e":["v"],"e.E":"v"},"ds":{"ao":[],"e":["v"],"e.E":"v"},"cu":{"ao":[],"e":["v"],"e.E":"v"},"dt":{"ao":[],"e":["v"],"e.E":"v"},"du":{"ao":[],"e":["v"],"e.E":"v"},"dv":{"ao":[],"e":["v"],"e.E":"v"},"dw":{"ao":[],"e":["v"],"e.E":"v"},"eR":{"b2":[]},"eS":{"b2":[]},"eT":{"b2":[]},"eU":{"b2":[]},"eV":{"b2":[]},"eW":{"b2":[]},"eX":{"b2":[]},"dE":{"b2":[]},"b3":{"b2":[]},"cG":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cH":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cI":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cJ":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cK":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cL":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cM":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cN":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cO":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cP":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cQ":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"cR":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"L":{"v":[],"z":[],"e":["n"],"A":["v"],"e.E":"n"},"im":{"cw":[]},"hy":{"hV":[]},"qh":{"a6":[]},"mj":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"b7":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"rr":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"cx":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"kv":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"jp":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"bx":{"t":["h"],"y":["h"],"a6":[],"e":["h"]},"j7":{"t":["u"],"y":["u"],"a6":[],"e":["u"]},"h1":{"t":["u"],"y":["u"],"a6":[],"e":["u"]},"z":{"e":["n"]},"v":{"z":[],"A":["v"],"e":["n"]}}'))
A.tE(v.typeUniverse,JSON.parse('{"dM":1,"fE":2,"ai":1,"fx":1,"fT":2,"hU":1}'))
var u=(function rtii(){var t=A.a0
return{aO:t("e3"),G:t("z"),bP:t("bz<@>"),B:t("fU"),X:t("y<@>"),fz:t("a2"),iW:t("fY"),oD:t("co"),ho:t("h_"),pk:t("j7"),Z:t("cp"),U:t("bZ<ar,h>"),co:t("el"),a6:t("h2"),lq:t("h3"),lJ:t("em"),aw:t("h8"),P:t("aL"),r:t("a7"),w:t("an"),v:t("ao"),or:t("ct"),iI:t("cu"),m6:t("cx"),bW:t("jp"),id:t("e<u>"),R:t("e<@>"),fm:t("e<h>"),an:t("q<fQ>"),a_:t("q<fZ>"),lv:t("q<ee>"),x:t("q<ek>"),F:t("q<el>"),g:t("q<an>"),ns:t("q<c5>"),M:t("q<t<t<t<h>>>>"),o:t("q<t<t<h>>>"),hg:t("q<t<b7>>"),iA:t("q<t<u>>"),S:t("q<t<h>>"),ck:t("q<c8>"),fi:t("q<eZ>"),Y:t("q<cS>"),na:t("q<bw>"),l:t("q<hQ>"),h:t("q<b5>"),nF:t("q<+x,y(u,u)>"),bT:t("q<+size,tool,x,y(u,h,u,u)>"),s:t("q<D>"),fZ:t("q<i0>"),gF:t("q<bx>"),a:t("q<b7>"),by:t("q<bN>"),l3:t("q<ff>"),cy:t("q<fg>"),O:t("q<i9>"),V:t("q<bP>"),J:t("q<fl>"),cF:t("q<bR>"),n0:t("q<id>"),bm:t("q<ig>"),kv:t("q<dQ>"),n:t("q<u>"),C:t("q<@>"),t:t("q<h>"),gU:t("q<hr?>"),mD:t("q<bx?>"),g2:t("q<n>"),z:t("q<~(ah)>"),iy:t("aq<@>"),u:t("eB"),m:t("a5"),Q:t("bE"),dX:t("aO<@>"),e7:t("c5"),p8:t("eE<D>"),mL:t("t<t<bN>>"),f:t("t<t<h>>"),eh:t("t<bG>"),W:t("t<cS>"),k:t("t<b5>"),ac:t("t<fc>"),jz:t("t<bN>"),o6:t("t<ff>"),jt:t("t<fi>"),as:t("t<fj>"),f4:t("t<fk>"),bd:t("t<u>"),c:t("t<@>"),L:t("t<h>"),hQ:t("t<c0?>"),bi:t("t<b7?>"),a3:t("t<fv?>"),dW:t("t<h?>"),nn:t("a8<D,u>"),je:t("aP<D,D>"),ea:t("aP<D,@>"),av:t("aP<@,@>"),dQ:t("c7"),aj:t("aQ"),dO:t("ai<@>"),hD:t("bG"),b:t("cF"),K:t("W"),e:t("c8"),mK:t("v"),dS:t("cS"),ok:t("hN"),dM:t("f0"),mi:t("dH"),fF:t("dI"),gH:t("cT"),b0:t("bI"),j:t("b5"),lZ:t("wt"),aK:t("+()"),aM:t("+x,y(u,u)"),A:t("+size,tool,x,y(u,h,u,u)"),N:t("D"),e8:t("i_"),aJ:t("R"),mC:t("bx"),D:t("b7"),cx:t("dL"),e5:t("fc"),nC:t("bN"),d:t("fg"),f_:t("fi"),h2:t("fj"),ij:t("fk"),no:t("aT<D>"),fT:t("aT<h>"),nA:t("fv"),y:t("U"),gS:t("U(D)"),gw:t("U(h)"),i:t("u"),oH:t("@"),p:t("h"),bL:t("aZ?"),_:t("M?"),gK:t("nz<cF>?"),ju:t("c_?"),er:t("c0?"),H:t("an?"),jH:t("cx?"),kM:t("q<W?>?"),mU:t("a5?"),lH:t("t<@>?"),T:t("t<h>?"),iM:t("t<c0?>?"),gy:t("t<h?>?"),lG:t("aP<D,D>?"),iD:t("W?"),jv:t("D?"),nh:t("b7?"),nX:t("fd?"),nk:t("ia?"),f7:t("bQ?"),gJ:t("ik?"),fU:t("U?"),jX:t("u?"),I:t("h?"),jh:t("n?"),bZ:t("~(h)?"),ec:t("~(h,U)?"),q:t("n"),E:t("~(c5,cx,h)"),lc:t("~(D,@)"),kX:t("~(h,U)"),jO:t("~(n,n,n,n)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.dc=J.hc.prototype
B.c=J.q.prototype
B.a=J.eA.prototype
B.b=J.dy.prototype
B.t=J.cy.prototype
B.dd=J.bE.prototype
B.de=J.eC.prototype
B.r=A.eG.prototype
B.l=A.eH.prototype
B.M=A.eI.prototype
B.q=A.eJ.prototype
B.V=A.eK.prototype
B.w=A.eM.prototype
B.m=A.eN.prototype
B.d=A.bG.prototype
B.cd=J.hG.prototype
B.aR=J.dL.prototype
B.aU=new A.al(0,"none")
B.at=new A.al(3,"bitfields")
B.au=new A.al(6,"alphaBitfields")
B.W=new A.e3(0,"littleEndian")
B.a3=new A.e3(1,"bigEndian")
B.av=new A.iJ()
B.cG=new A.ec(A.a0("ec<0&>"))
B.aV=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.cH=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.cM=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.cI=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.cL=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.cK=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.cJ=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.aW=function(hooks) { return hooks; }

B.cN=new A.hu()
B.aX=new A.hv()
B.aY=new A.jE()
B.cO=new A.hz()
B.P=new A.kg()
B.cP=new A.i4()
B.a9=new A.ih()
B.cQ=new A.il()
B.aZ=new A.lt()
B.aw=new A.br(0,"rgba")
B.b_=new A.br(1,"bgra")
B.b0=new A.br(2,"abgr")
B.b1=new A.br(3,"argb")
B.ax=new A.br(4,"rgb")
B.b2=new A.br(5,"bgr")
B.b3=new A.br(6,"grayAlpha")
B.b4=new A.br(7,"red")
B.cR=new A.iP(4,"luminance")
B.cS=new A.fS(4294967295)
B.cT=new A.cn(0,"red")
B.cU=new A.cn(1,"green")
B.cV=new A.cn(2,"blue")
B.cW=new A.cn(3,"alpha")
B.cX=new A.cn(4,"other")
B.b5=new A.co(1,"half")
B.b6=new A.co(2,"float")
B.b7=new A.bf(0,"none")
B.d5=new A.j6(2,"both")
B.ay=new A.b_("",null,null)
B.d6=new A.b_("Invalid Huffman code length",null,null)
B.b8=new A.b_("\uc0ac\uc9c4 \ud615\uc2dd \uc624\ub958",null,null)
B.d7=new A.b_("Incomplete Huffman table",null,null)
B.d8=new A.b_("Oversubscribed Huffman table",null,null)
B.Q=new A.eh(0,"uint")
B.az=new A.eh(1,"int")
B.aA=new A.eh(2,"float")
B.y=new A.ar(0,"uint1")
B.B=new A.ar(1,"uint2")
B.D=new A.ar(10,"float32")
B.I=new A.ar(11,"float64")
B.C=new A.ar(2,"uint4")
B.f=new A.ar(3,"uint8")
B.n=new A.ar(4,"uint16")
B.J=new A.ar(5,"uint32")
B.R=new A.ar(6,"int8")
B.S=new A.ar(7,"int16")
B.T=new A.ar(8,"int32")
B.E=new A.ar(9,"float16")
B.j=new A.j8(2,"sequence")
B.X=new A.h5(0,"none")
B.aB=new A.h5(1,"deflate")
B.b9=new A.dq(2,"cur")
B.e=new A.am(0,"none")
B.ba=new A.am(1,"byte")
B.bb=new A.am(10,"sRational")
B.bc=new A.am(11,"single")
B.bd=new A.am(12,"double")
B.be=new A.am(13,"ifd")
B.k=new A.am(2,"ascii")
B.i=new A.am(3,"short")
B.p=new A.am(4,"long")
B.x=new A.am(5,"rational")
B.bf=new A.am(6,"sByte")
B.K=new A.am(7,"undefined")
B.bg=new A.am(8,"sShort")
B.bh=new A.am(9,"sLong")
B.aa=new A.eu(0,"gzip")
B.U=new A.eu(1,"zlib")
B.db=new A.eu(2,"raw")
B.F=new A.ey(0,"nearest")
B.bi=new A.ey(1,"linear")
B.bj=new A.ey(3,"average")
B.bk=new A.jt(0,"yuv444")
B.df=new A.jB(null)
B.dg=new A.jD(!1)
B.Y=t([0,2,8],u.t)
B.dh=t([0,4,2,1],u.t)
B.di=t([0,8,10],u.t)
B.d9=new A.dq(0,"invalid")
B.da=new A.dq(1,"ico")
B.dk=t([B.d9,B.da,B.b9],A.a0("q<dq>"))
B.dz=t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],u.t)
B.bm=t([252,243,207,63],u.t)
B.jZ=new A.dF(0,"none")
B.k_=new A.dF(1,"background")
B.k0=new A.dF(2,"previous")
B.bn=t([B.jZ,B.k_,B.k0],A.a0("q<dF>"))
B.ab=t([292,260,226,226],u.t)
B.bo=t([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],u.t)
B.dE=t([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],u.t)
B.bp=t([2,3,7],u.t)
B.ac=t([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],u.t)
B.dH=t([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],u.t)
B.dP=t([3,3,11],u.t)
B.e2=t([4,5,6],u.t)
B.aI=t([128,128,128,128,128,128,128,128,128,128,128],u.t)
B.bv=t([B.aI,B.aI,B.aI],u.S)
B.eA=t([253,136,254,255,228,219,128,128,128,128,128],u.t)
B.fx=t([189,129,242,255,227,213,255,219,128,128,128],u.t)
B.fC=t([106,126,227,252,214,209,255,255,128,128,128],u.t)
B.i1=t([B.eA,B.fx,B.fC],u.S)
B.i8=t([1,98,248,255,236,226,255,255,128,128,128],u.t)
B.dV=t([181,133,238,254,221,234,255,154,128,128,128],u.t)
B.dT=t([78,134,202,247,198,180,255,219,128,128,128],u.t)
B.iy=t([B.i8,B.dV,B.dT],u.S)
B.ev=t([1,185,249,255,243,255,128,128,128,128,128],u.t)
B.i5=t([184,150,247,255,236,224,128,128,128,128,128],u.t)
B.jl=t([77,110,216,255,236,230,128,128,128,128,128],u.t)
B.hy=t([B.ev,B.i5,B.jl],u.S)
B.hG=t([1,101,251,255,241,255,128,128,128,128,128],u.t)
B.ey=t([170,139,241,252,236,209,255,255,128,128,128],u.t)
B.hM=t([37,116,196,243,228,255,255,255,128,128,128],u.t)
B.eh=t([B.hG,B.ey,B.hM],u.S)
B.fR=t([1,204,254,255,245,255,128,128,128,128,128],u.t)
B.jz=t([207,160,250,255,238,128,128,128,128,128,128],u.t)
B.jy=t([102,103,231,255,211,171,128,128,128,128,128],u.t)
B.eY=t([B.fR,B.jz,B.jy],u.S)
B.ea=t([1,152,252,255,240,255,128,128,128,128,128],u.t)
B.jE=t([177,135,243,255,234,225,128,128,128,128,128],u.t)
B.ht=t([80,129,211,255,194,224,128,128,128,128,128],u.t)
B.i0=t([B.ea,B.jE,B.ht],u.S)
B.bA=t([1,1,255,128,128,128,128,128,128,128,128],u.t)
B.ip=t([246,1,255,128,128,128,128,128,128,128,128],u.t)
B.he=t([255,128,128,128,128,128,128,128,128,128,128],u.t)
B.jN=t([B.bA,B.ip,B.he],u.S)
B.eR=t([B.bv,B.i1,B.iy,B.hy,B.eh,B.eY,B.i0,B.jN],u.o)
B.jn=t([198,35,237,223,193,187,162,160,145,155,62],u.t)
B.ez=t([131,45,198,221,172,176,220,157,252,221,1],u.t)
B.jm=t([68,47,146,208,149,167,221,162,255,223,128],u.t)
B.h_=t([B.jn,B.ez,B.jm],u.S)
B.iz=t([1,149,241,255,221,224,255,255,128,128,128],u.t)
B.iO=t([184,141,234,253,222,220,255,199,128,128,128],u.t)
B.h9=t([81,99,181,242,176,190,249,202,255,255,128],u.t)
B.j9=t([B.iz,B.iO,B.h9],u.S)
B.j0=t([1,129,232,253,214,197,242,196,255,255,128],u.t)
B.jw=t([99,121,210,250,201,198,255,202,128,128,128],u.t)
B.i2=t([23,91,163,242,170,187,247,210,255,255,128],u.t)
B.hg=t([B.j0,B.jw,B.i2],u.S)
B.fc=t([1,200,246,255,234,255,128,128,128,128,128],u.t)
B.iY=t([109,178,241,255,231,245,255,255,128,128,128],u.t)
B.dD=t([44,130,201,253,205,192,255,255,128,128,128],u.t)
B.jd=t([B.fc,B.iY,B.dD],u.S)
B.e4=t([1,132,239,251,219,209,255,165,128,128,128],u.t)
B.dl=t([94,136,225,251,218,190,255,255,128,128,128],u.t)
B.j2=t([22,100,174,245,186,161,255,199,128,128,128],u.t)
B.hE=t([B.e4,B.dl,B.j2],u.S)
B.iN=t([1,182,249,255,232,235,128,128,128,128,128],u.t)
B.hV=t([124,143,241,255,227,234,128,128,128,128,128],u.t)
B.fu=t([35,77,181,251,193,211,255,205,128,128,128],u.t)
B.fE=t([B.iN,B.hV,B.fu],u.S)
B.jO=t([1,157,247,255,236,231,255,255,128,128,128],u.t)
B.eQ=t([121,141,235,255,225,227,255,255,128,128,128],u.t)
B.iZ=t([45,99,188,251,195,217,255,224,128,128,128],u.t)
B.eg=t([B.jO,B.eQ,B.iZ],u.S)
B.dm=t([1,1,251,255,213,255,128,128,128,128,128],u.t)
B.dJ=t([203,1,248,255,255,128,128,128,128,128,128],u.t)
B.iP=t([137,1,177,255,224,255,128,128,128,128,128],u.t)
B.eb=t([B.dm,B.dJ,B.iP],u.S)
B.iG=t([B.h_,B.j9,B.hg,B.jd,B.hE,B.fE,B.eg,B.eb],u.o)
B.f1=t([253,9,248,251,207,208,255,192,128,128,128],u.t)
B.iq=t([175,13,224,243,193,185,249,198,255,255,128],u.t)
B.jM=t([73,17,171,221,161,179,236,167,255,234,128],u.t)
B.ih=t([B.f1,B.iq,B.jM],u.S)
B.iD=t([1,95,247,253,212,183,255,255,128,128,128],u.t)
B.hm=t([239,90,244,250,211,209,255,255,128,128,128],u.t)
B.jk=t([155,77,195,248,188,195,255,255,128,128,128],u.t)
B.iM=t([B.iD,B.hm,B.jk],u.S)
B.fT=t([1,24,239,251,218,219,255,205,128,128,128],u.t)
B.is=t([201,51,219,255,196,186,128,128,128,128,128],u.t)
B.hl=t([69,46,190,239,201,218,255,228,128,128,128],u.t)
B.iB=t([B.fT,B.is,B.hl],u.S)
B.fA=t([1,191,251,255,255,128,128,128,128,128,128],u.t)
B.hK=t([223,165,249,255,213,255,128,128,128,128,128],u.t)
B.i7=t([141,124,248,255,255,128,128,128,128,128,128],u.t)
B.j_=t([B.fA,B.hK,B.i7],u.S)
B.h1=t([1,16,248,255,255,128,128,128,128,128,128],u.t)
B.eO=t([190,36,230,255,236,255,128,128,128,128,128],u.t)
B.eB=t([149,1,255,128,128,128,128,128,128,128,128],u.t)
B.e5=t([B.h1,B.eO,B.eB],u.S)
B.i4=t([1,226,255,128,128,128,128,128,128,128,128],u.t)
B.ik=t([247,192,255,128,128,128,128,128,128,128,128],u.t)
B.jj=t([240,128,255,128,128,128,128,128,128,128,128],u.t)
B.dL=t([B.i4,B.ik,B.jj],u.S)
B.jc=t([1,134,252,255,255,128,128,128,128,128,128],u.t)
B.hU=t([213,62,250,255,255,128,128,128,128,128,128],u.t)
B.jC=t([55,93,255,128,128,128,128,128,128,128,128],u.t)
B.i3=t([B.jc,B.hU,B.jC],u.S)
B.er=t([B.ih,B.iM,B.iB,B.j_,B.e5,B.dL,B.i3,B.bv],u.o)
B.hW=t([202,24,213,235,186,191,220,160,240,175,255],u.t)
B.ex=t([126,38,182,232,169,184,228,174,255,187,128],u.t)
B.e7=t([61,46,138,219,151,178,240,170,255,216,128],u.t)
B.iK=t([B.hW,B.ex,B.e7],u.S)
B.hs=t([1,112,230,250,199,191,247,159,255,255,128],u.t)
B.ef=t([166,109,228,252,211,215,255,174,128,128,128],u.t)
B.hI=t([39,77,162,232,172,180,245,178,255,255,128],u.t)
B.iI=t([B.hs,B.ef,B.hI],u.S)
B.hu=t([1,52,220,246,198,199,249,220,255,255,128],u.t)
B.eW=t([124,74,191,243,183,193,250,221,255,255,128],u.t)
B.ft=t([24,71,130,219,154,170,243,182,255,255,128],u.t)
B.iH=t([B.hu,B.eW,B.ft],u.S)
B.fr=t([1,182,225,249,219,240,255,224,128,128,128],u.t)
B.jB=t([149,150,226,252,216,205,255,171,128,128,128],u.t)
B.jS=t([28,108,170,242,183,194,254,223,255,255,128],u.t)
B.ju=t([B.fr,B.jB,B.jS],u.S)
B.jT=t([1,81,230,252,204,203,255,192,128,128,128],u.t)
B.iV=t([123,102,209,247,188,196,255,233,128,128,128],u.t)
B.jh=t([20,95,153,243,164,173,255,203,128,128,128],u.t)
B.iW=t([B.jT,B.iV,B.jh],u.S)
B.h6=t([1,222,248,255,216,213,128,128,128,128,128],u.t)
B.hT=t([168,175,246,252,235,205,255,255,128,128,128],u.t)
B.fw=t([47,116,215,255,211,212,255,255,128,128,128],u.t)
B.eK=t([B.h6,B.hT,B.fw],u.S)
B.h5=t([1,121,236,253,212,214,255,255,128,128,128],u.t)
B.hv=t([141,84,213,252,201,202,255,219,128,128,128],u.t)
B.ie=t([42,80,160,240,162,185,255,205,128,128,128],u.t)
B.fG=t([B.h5,B.hv,B.ie],u.S)
B.jI=t([244,1,255,128,128,128,128,128,128,128,128],u.t)
B.dj=t([238,1,255,128,128,128,128,128,128,128,128],u.t)
B.il=t([B.bA,B.jI,B.dj],u.S)
B.dB=t([B.iK,B.iI,B.iH,B.ju,B.iW,B.eK,B.fG,B.il],u.o)
B.e6=t([B.eR,B.iG,B.er,B.dB],u.M)
B.br=t([511,1023,2047,4095],u.t)
B.bs=t([63,207,243,252],u.t)
B.eo=t([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],u.t)
B.ad=t([0,1,2,3,4,5,6,7,8,9,10,11],u.t)
B.bt=t(["\uc911\uac04\ud1a4","\ucee4\ube0c \uc554\ubd80","\ucee4\ube0c \uba85\ubd80","\uc100\ub3c4 \uc0c9\uac10","\ubc1d\uc740 \uc0c9\uac10","\uc120\uba85\ub3c4","\uba85\ub8cc\ub3c4","\ub300\uae30 \ubcf4\uc815","\ub178\uc774\uc988 \uac10\uc18c","\ube44\ub124\ud305","\ud544\ub984 \uc785\uc790","\uad11\ub7c9","\ubc94\uc704","\ube5b \uc628\ub3c4","\uce21\uba74\uad11","\uc0c1\ub2e8\uad11","\ud53c\ubd80\uacb0","\uc870\uba85 \uac00\ub85c","\uc870\uba85 \uc138\ub85c"],u.s)
B.eC=t([8,16],u.t)
B.eE=t([8,8,4,2],u.t)
B.dw=t([173,148,140],u.t)
B.dx=t([176,155,140,135],u.t)
B.du=t([180,157,141,134,130],u.t)
B.dI=t([254,254,243,230,196,177,153,140,133,130,129],u.t)
B.bu=t([B.dw,B.dx,B.du,B.dI],u.S)
B.eG=t([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],u.t)
B.bw=t([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],u.n)
B.bx=t([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],u.t)
B.eU=t([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],u.t)
B.by=t([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],u.t)
B.ae=t([96,73,55,39,23,13,5,1,255,255,255,255,255,255,255,255,101,78,58,42,26,16,8,2,0,3,9,17,27,43,59,79,102,86,62,46,32,20,10,6,4,7,11,21,33,47,63,87,105,90,70,52,37,28,18,14,12,15,19,29,38,53,71,91,110,99,82,66,48,35,30,24,22,25,31,36,49,67,83,100,115,108,94,76,64,50,44,40,34,41,45,51,65,77,95,109,118,113,103,92,80,68,60,56,54,57,61,69,81,93,104,114,119,116,111,106,97,88,84,74,72,75,85,89,98,107,112,117],u.t)
B.u=t([0,1,1,2,4,8,1,1,2,4,8,4,8,4],u.t)
B.bz=t([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],u.t)
B.bB=t([280,256,256,256,40],u.t)
B.a4=t([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],u.t)
B.af=t([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],u.t)
B.aE=t([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],u.t)
B.bC=t([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],u.t)
B.aF=t([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],u.t)
B.bD=t([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],u.t)
B.fk=t([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],u.t)
B.cY=new A.co(0,"uint")
B.bE=t([B.cY,B.b5,B.b6],A.a0("q<co>"))
B.aG=t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],u.t)
B.bF=t([254,253,251,247,239,223,191,127],u.t)
B.fL=t(["\ub178\ucd9c","\ub300\ube44","\ud558\uc774\ub77c\uc774\ud2b8","\uadf8\ub9bc\uc790","\ud654\uc774\ud2b8","\ube14\ub799","\uc0c9\uc628\ub3c4","\uc0c9\uc870","\uc0dd\ub3d9\uac10","\ucc44\ub3c4"],u.s)
B.fN=t([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],u.t)
B.aH=t([A.vW(),A.vO(),A.w2(),A.w0(),A.vY(),A.vX(),A.vZ()],u.z)
B.fO=t([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],u.t)
B.aO=new A.ae(0,"whiteIsZero")
B.kz=new A.ae(1,"blackIsZero")
B.kG=new A.ae(2,"rgb")
B.aQ=new A.ae(3,"palette")
B.kH=new A.ae(4,"transparencyMask")
B.cq=new A.ae(5,"cmyk")
B.kI=new A.ae(6,"yCbCr")
B.kJ=new A.ae(7,"reserved7")
B.kK=new A.ae(8,"cieLab")
B.kL=new A.ae(9,"iccLab")
B.kA=new A.ae(10,"ituLab")
B.kB=new A.ae(11,"logL")
B.kC=new A.ae(12,"logLuv")
B.kD=new A.ae(13,"colorFilterArray")
B.kE=new A.ae(14,"linearRaw")
B.kF=new A.ae(15,"depth")
B.aP=new A.ae(16,"unknown")
B.bH=t([B.aO,B.kz,B.kG,B.aQ,B.kH,B.cq,B.kI,B.kJ,B.kK,B.kL,B.kA,B.kB,B.kC,B.kD,B.kE,B.kF,B.aP],A.a0("q<ae>"))
B.bJ=t([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],u.t)
B.jX=new A.eY(0,"source")
B.jY=new A.eY(1,"over")
B.bK=t([B.jX,B.jY],A.a0("q<eY>"))
B.kr=new A.cV(0,"invalid")
B.aM=new A.cV(1,"uint")
B.h=new A.cV(2,"int")
B.a2=new A.cV(3,"float")
B.bL=t([B.kr,B.aM,B.h,B.a2],A.a0("q<cV>"))
B.ag=t([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],u.t)
B.ah=t([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],u.t)
B.bM=t([B.e,B.ba,B.k,B.i,B.p,B.x,B.bf,B.K,B.bg,B.bh,B.bb,B.bc,B.bd,B.be],A.a0("q<am>"))
B.hb=t(["\ucc38\uace0 \uc601\uc5ed","\ubd80\ubd84 \ub178\ucd9c","\ubd80\ubd84 \ucc44\ub3c4","\ubd80\ubd84 \uc628\ub3c4","\ubd80\ubd84 \ub300\ube44","\ubd89\uc740\uae30 \uc644\ud654","\uc720\ubd84 \uc5b5\uc81c","\uc0dd\uae30","\ucc44\ub3c4 \uc815\ub3c8","\ubc30\uacbd \ud750\ub9bc","\ub178\uc774\uc988 \uac10\uc18c","\ubbf8\uc138 \uc120\uba85\ub3c4","\uc9c8\uac10","\ud1a4 \uade0\uc77c\ud654","\ub2f7\uc9c0 \uc564 \ubc88","\uc7a1\ud2f0 \uc644\ud654","\uc548\uac1c \uc81c\uac70"],u.s)
B.bN=t([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],u.t)
B.cZ=new A.bf(1,"rle")
B.d_=new A.bf(2,"zips")
B.d0=new A.bf(3,"zip")
B.d1=new A.bf(4,"piz")
B.d2=new A.bf(5,"pxr24")
B.d3=new A.bf(6,"b44")
B.d4=new A.bf(7,"b44a")
B.bO=t([B.b7,B.cZ,B.d_,B.d0,B.d1,B.d2,B.d3,B.d4],A.a0("q<bf>"))
B.ib=t([231,120,48,89,115,113,120,152,112],u.t)
B.dC=t([152,179,64,126,170,118,46,70,95],u.t)
B.hk=t([175,69,143,80,85,82,72,155,103],u.t)
B.dY=t([56,58,10,171,218,189,17,13,152],u.t)
B.hH=t([114,26,17,163,44,195,21,10,173],u.t)
B.hS=t([121,24,80,195,26,62,44,64,85],u.t)
B.hD=t([144,71,10,38,171,213,144,34,26],u.t)
B.j4=t([170,46,55,19,136,160,33,206,71],u.t)
B.fd=t([63,20,8,114,114,208,12,9,226],u.t)
B.fS=t([81,40,11,96,182,84,29,16,36],u.t)
B.dn=t([B.ib,B.dC,B.hk,B.dY,B.hH,B.hS,B.hD,B.j4,B.fd,B.fS],u.S)
B.eN=t([134,183,89,137,98,101,106,165,148],u.t)
B.iR=t([72,187,100,130,157,111,32,75,80],u.t)
B.hZ=t([66,102,167,99,74,62,40,234,128],u.t)
B.dK=t([41,53,9,178,241,141,26,8,107],u.t)
B.fM=t([74,43,26,146,73,166,49,23,157],u.t)
B.fm=t([65,38,105,160,51,52,31,115,128],u.t)
B.fp=t([104,79,12,27,217,255,87,17,7],u.t)
B.hi=t([87,68,71,44,114,51,15,186,23],u.t)
B.iJ=t([47,41,14,110,182,183,21,17,194],u.t)
B.io=t([66,45,25,102,197,189,23,18,22],u.t)
B.ji=t([B.eN,B.iR,B.hZ,B.dK,B.fM,B.fm,B.fp,B.hi,B.iJ,B.io],u.S)
B.ia=t([88,88,147,150,42,46,45,196,205],u.t)
B.hJ=t([43,97,183,117,85,38,35,179,61],u.t)
B.fv=t([39,53,200,87,26,21,43,232,171],u.t)
B.hd=t([56,34,51,104,114,102,29,93,77],u.t)
B.hz=t([39,28,85,171,58,165,90,98,64],u.t)
B.fh=t([34,22,116,206,23,34,43,166,73],u.t)
B.dp=t([107,54,32,26,51,1,81,43,31],u.t)
B.j7=t([68,25,106,22,64,171,36,225,114],u.t)
B.eM=t([34,19,21,102,132,188,16,76,124],u.t)
B.jr=t([62,18,78,95,85,57,50,48,51],u.t)
B.f_=t([B.ia,B.hJ,B.fv,B.hd,B.hz,B.fh,B.dp,B.j7,B.eM,B.jr],u.S)
B.hw=t([193,101,35,159,215,111,89,46,111],u.t)
B.eq=t([60,148,31,172,219,228,21,18,111],u.t)
B.e3=t([112,113,77,85,179,255,38,120,114],u.t)
B.jo=t([40,42,1,196,245,209,10,25,109],u.t)
B.h3=t([88,43,29,140,166,213,37,43,154],u.t)
B.fj=t([61,63,30,155,67,45,68,1,209],u.t)
B.fB=t([100,80,8,43,154,1,51,26,71],u.t)
B.dN=t([142,78,78,16,255,128,34,197,171],u.t)
B.hr=t([41,40,5,102,211,183,4,1,221],u.t)
B.f5=t([51,50,17,168,209,192,23,25,82],u.t)
B.eZ=t([B.hw,B.eq,B.e3,B.jo,B.h3,B.fj,B.fB,B.dN,B.hr,B.f5],u.S)
B.fs=t([138,31,36,171,27,166,38,44,229],u.t)
B.eX=t([67,87,58,169,82,115,26,59,179],u.t)
B.ix=t([63,59,90,180,59,166,93,73,154],u.t)
B.jf=t([40,40,21,116,143,209,34,39,175],u.t)
B.dS=t([47,15,16,183,34,223,49,45,183],u.t)
B.ew=t([46,17,33,183,6,98,15,32,183],u.t)
B.jU=t([57,46,22,24,128,1,54,17,37],u.t)
B.fD=t([65,32,73,115,28,128,23,128,205],u.t)
B.hY=t([40,3,9,115,51,192,18,6,223],u.t)
B.fJ=t([87,37,9,115,59,77,64,21,47],u.t)
B.hq=t([B.fs,B.eX,B.ix,B.jf,B.dS,B.ew,B.jU,B.fD,B.hY,B.fJ],u.S)
B.jH=t([104,55,44,218,9,54,53,130,226],u.t)
B.ee=t([64,90,70,205,40,41,23,26,57],u.t)
B.iw=t([54,57,112,184,5,41,38,166,213],u.t)
B.fi=t([30,34,26,133,152,116,10,32,134],u.t)
B.ii=t([39,19,53,221,26,114,32,73,255],u.t)
B.f3=t([31,9,65,234,2,15,1,118,73],u.t)
B.hp=t([75,32,12,51,192,255,160,43,51],u.t)
B.fl=t([88,31,35,67,102,85,55,186,85],u.t)
B.fX=t([56,21,23,111,59,205,45,37,192],u.t)
B.fY=t([55,38,70,124,73,102,1,34,98],u.t)
B.jL=t([B.jH,B.ee,B.iw,B.fi,B.ii,B.f3,B.hp,B.fl,B.fX,B.fY],u.S)
B.fW=t([125,98,42,88,104,85,117,175,82],u.t)
B.fo=t([95,84,53,89,128,100,113,101,45],u.t)
B.hN=t([75,79,123,47,51,128,81,171,1],u.t)
B.ec=t([57,17,5,71,102,57,53,41,49],u.t)
B.ir=t([38,33,13,121,57,73,26,1,85],u.t)
B.jA=t([41,10,67,138,77,110,90,47,114],u.t)
B.hn=t([115,21,2,10,102,255,166,23,6],u.t)
B.eP=t([101,29,16,10,85,128,101,196,26],u.t)
B.fz=t([57,18,10,102,102,213,34,20,43],u.t)
B.h2=t([117,20,15,36,163,128,68,1,26],u.t)
B.hh=t([B.fW,B.fo,B.hN,B.ec,B.ir,B.jA,B.hn,B.eP,B.fz,B.h2],u.S)
B.fH=t([102,61,71,37,34,53,31,243,192],u.t)
B.jx=t([69,60,71,38,73,119,28,222,37],u.t)
B.fK=t([68,45,128,34,1,47,11,245,171],u.t)
B.dt=t([62,17,19,70,146,85,55,62,70],u.t)
B.jQ=t([37,43,37,154,100,163,85,160,1],u.t)
B.jv=t([63,9,92,136,28,64,32,201,85],u.t)
B.iU=t([75,15,9,9,64,255,184,119,16],u.t)
B.eV=t([86,6,28,5,64,255,25,248,1],u.t)
B.im=t([56,8,17,132,137,255,55,116,128],u.t)
B.e8=t([58,15,20,82,135,57,26,121,40],u.t)
B.hC=t([B.fH,B.jx,B.fK,B.dt,B.jQ,B.jv,B.iU,B.eV,B.im,B.e8],u.S)
B.hQ=t([164,50,31,137,154,133,25,35,218],u.t)
B.eT=t([51,103,44,131,131,123,31,6,158],u.t)
B.jt=t([86,40,64,135,148,224,45,183,128],u.t)
B.hj=t([22,26,17,131,240,154,14,1,209],u.t)
B.et=t([45,16,21,91,64,222,7,1,197],u.t)
B.jg=t([56,21,39,155,60,138,23,102,213],u.t)
B.jK=t([83,12,13,54,192,255,68,47,28],u.t)
B.i_=t([85,26,85,85,128,128,32,146,171],u.t)
B.hf=t([18,11,7,63,144,171,4,4,246],u.t)
B.f0=t([35,27,10,146,174,171,12,26,128],u.t)
B.h7=t([B.hQ,B.eT,B.jt,B.hj,B.et,B.jg,B.jK,B.i_,B.hf,B.f0],u.S)
B.iF=t([190,80,35,99,180,80,126,54,45],u.t)
B.j3=t([85,126,47,87,176,51,41,20,32],u.t)
B.it=t([101,75,128,139,118,146,116,128,85],u.t)
B.iQ=t([56,41,15,176,236,85,37,9,62],u.t)
B.e9=t([71,30,17,119,118,255,17,18,138],u.t)
B.hB=t([101,38,60,138,55,70,43,26,142],u.t)
B.ha=t([146,36,19,30,171,255,97,27,20],u.t)
B.i9=t([138,45,61,62,219,1,81,188,64],u.t)
B.jp=t([32,41,20,117,151,142,20,21,163],u.t)
B.j5=t([112,19,12,61,195,128,48,4,24],u.t)
B.iA=t([B.iF,B.j3,B.it,B.iQ,B.e9,B.hB,B.ha,B.i9,B.jp,B.j5],u.S)
B.bP=t([B.dn,B.ji,B.f_,B.eZ,B.hq,B.jL,B.hh,B.hC,B.h7,B.iA],u.o)
B.ap=new A.aA(0,"none")
B.N=new A.aA(1,"palette")
B.co=new A.aA(2,"rgb")
B.kl=new A.aA(3,"gray")
B.km=new A.aA(4,"reserved4")
B.kn=new A.aA(5,"reserved5")
B.ko=new A.aA(6,"reserved6")
B.kp=new A.aA(7,"reserved7")
B.kq=new A.aA(8,"reserved8")
B.O=new A.aA(9,"paletteRle")
B.cn=new A.aA(10,"rgbRle")
B.kk=new A.aA(11,"grayRle")
B.bQ=t([B.ap,B.N,B.co,B.kl,B.km,B.kn,B.ko,B.kp,B.kq,B.O,B.cn,B.kk],A.a0("q<aA>"))
B.bR=t([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],u.t)
B.hL=t([0,1,1,1,0],u.t)
B.bS=t([A.vG(),A.vN(),A.vP(),A.vI(),A.vL(),A.vR(),A.vK(),A.vQ(),A.vH(),A.vJ()],u.z)
B.aD=t([8,0,8,0],u.t)
B.ed=t([5,3,5,3],u.t)
B.dQ=t([3,5,3,5],u.t)
B.bl=t([0,8,0,8],u.t)
B.bq=t([4,4,4,4],u.t)
B.e1=t([4,4,0,0],u.t)
B.bT=t([B.aD,B.ed,B.dQ,B.bl,B.aD,B.bq,B.e1,B.bl],u.S)
B.ai=t([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],u.t)
B.i6=t([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],u.t)
B.Z=t([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],u.t)
B.bU=t([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],u.t)
B.aj=t([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],u.t)
B.L=t([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],u.t)
B.ak=t([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],u.t)
B.iu=t([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],u.t)
B.am=t([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],u.t)
B.k1=new A.c9(0,"none")
B.k2=new A.c9(1,"sub")
B.k3=new A.c9(2,"up")
B.k4=new A.c9(3,"average")
B.k5=new A.c9(4,"paeth")
B.bV=t([B.k1,B.k2,B.k3,B.k4,B.k5],A.a0("q<c9>"))
B.G=t([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],u.t)
B.H=t([0,1,3,7,15,31,63,127,255],u.t)
B.bW=t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],u.t)
B.z=t([255,255,255,255,255,255,255,255,255,255,255],u.t)
B.a0=t([B.z,B.z,B.z],u.S)
B.hc=t([176,246,255,255,255,255,255,255,255,255,255],u.t)
B.jD=t([223,241,252,255,255,255,255,255,255,255,255],u.t)
B.eJ=t([249,253,253,255,255,255,255,255,255,255,255],u.t)
B.ho=t([B.hc,B.jD,B.eJ],u.S)
B.fU=t([255,244,252,255,255,255,255,255,255,255,255],u.t)
B.fF=t([234,254,254,255,255,255,255,255,255,255,255],u.t)
B.c_=t([253,255,255,255,255,255,255,255,255,255,255],u.t)
B.eS=t([B.fU,B.fF,B.c_],u.S)
B.js=t([255,246,254,255,255,255,255,255,255,255,255],u.t)
B.ij=t([239,253,254,255,255,255,255,255,255,255,255],u.t)
B.bX=t([254,255,254,255,255,255,255,255,255,255,255],u.t)
B.iS=t([B.js,B.ij,B.bX],u.S)
B.bG=t([255,248,254,255,255,255,255,255,255,255,255],u.t)
B.f9=t([251,255,254,255,255,255,255,255,255,255,255],u.t)
B.hR=t([B.bG,B.f9,B.z],u.S)
B.aC=t([255,253,254,255,255,255,255,255,255,255,255],u.t)
B.hP=t([251,254,254,255,255,255,255,255,255,255,255],u.t)
B.fg=t([B.aC,B.hP,B.bX],u.S)
B.dW=t([255,254,253,255,254,255,255,255,255,255,255],u.t)
B.fQ=t([250,255,254,255,254,255,255,255,255,255,255],u.t)
B.al=t([254,255,255,255,255,255,255,255,255,255,255],u.t)
B.h4=t([B.dW,B.fQ,B.al],u.S)
B.fy=t([B.a0,B.ho,B.eS,B.iS,B.hR,B.fg,B.h4,B.a0],u.o)
B.dA=t([217,255,255,255,255,255,255,255,255,255,255],u.t)
B.h8=t([225,252,241,253,255,255,254,255,255,255,255],u.t)
B.iv=t([234,250,241,250,253,255,253,254,255,255,255],u.t)
B.j6=t([B.dA,B.h8,B.iv],u.S)
B.aJ=t([255,254,255,255,255,255,255,255,255,255,255],u.t)
B.eL=t([223,254,254,255,255,255,255,255,255,255,255],u.t)
B.eu=t([238,253,254,254,255,255,255,255,255,255,255],u.t)
B.ig=t([B.aJ,B.eL,B.eu],u.S)
B.fI=t([249,254,255,255,255,255,255,255,255,255,255],u.t)
B.jq=t([B.bG,B.fI,B.z],u.S)
B.j8=t([255,253,255,255,255,255,255,255,255,255,255],u.t)
B.hO=t([247,254,255,255,255,255,255,255,255,255,255],u.t)
B.hF=t([B.j8,B.hO,B.z],u.S)
B.ep=t([252,255,255,255,255,255,255,255,255,255,255],u.t)
B.dM=t([B.aC,B.ep,B.z],u.S)
B.c1=t([255,254,254,255,255,255,255,255,255,255,255],u.t)
B.es=t([B.c1,B.c_,B.z],u.S)
B.id=t([255,254,253,255,255,255,255,255,255,255,255],u.t)
B.bI=t([250,255,255,255,255,255,255,255,255,255,255],u.t)
B.en=t([B.id,B.bI,B.al],u.S)
B.dZ=t([B.j6,B.ig,B.jq,B.hF,B.dM,B.es,B.en,B.a0],u.o)
B.iC=t([186,251,250,255,255,255,255,255,255,255,255],u.t)
B.f6=t([234,251,244,254,255,255,255,255,255,255,255],u.t)
B.iT=t([251,251,243,253,254,255,254,255,255,255,255],u.t)
B.fe=t([B.iC,B.f6,B.iT],u.S)
B.fb=t([236,253,254,255,255,255,255,255,255,255,255],u.t)
B.ic=t([251,253,253,254,254,255,255,255,255,255,255],u.t)
B.fZ=t([B.aC,B.fb,B.ic],u.S)
B.iE=t([254,254,254,255,255,255,255,255,255,255,255],u.t)
B.f7=t([B.c1,B.iE,B.z],u.S)
B.iX=t([254,254,255,255,255,255,255,255,255,255,255],u.t)
B.fa=t([B.aJ,B.iX,B.al],u.S)
B.c2=t([B.z,B.al,B.z],u.S)
B.dX=t([B.fe,B.fZ,B.f7,B.fa,B.c2,B.a0,B.a0,B.a0],u.o)
B.fP=t([248,255,255,255,255,255,255,255,255,255,255],u.t)
B.fn=t([250,254,252,254,255,255,255,255,255,255,255],u.t)
B.f4=t([248,254,249,253,255,255,255,255,255,255,255],u.t)
B.h0=t([B.fP,B.fn,B.f4],u.S)
B.dU=t([255,253,253,255,255,255,255,255,255,255,255],u.t)
B.jb=t([246,253,253,255,255,255,255,255,255,255,255],u.t)
B.ff=t([252,254,251,254,254,255,255,255,255,255,255],u.t)
B.ja=t([B.dU,B.jb,B.ff],u.S)
B.jP=t([255,254,252,255,255,255,255,255,255,255,255],u.t)
B.f2=t([248,254,253,255,255,255,255,255,255,255,255],u.t)
B.em=t([253,255,254,254,255,255,255,255,255,255,255],u.t)
B.hX=t([B.jP,B.f2,B.em],u.S)
B.jJ=t([255,251,254,255,255,255,255,255,255,255,255],u.t)
B.hx=t([245,251,254,255,255,255,255,255,255,255,255],u.t)
B.hA=t([253,253,254,255,255,255,255,255,255,255,255],u.t)
B.eF=t([B.jJ,B.hx,B.hA],u.S)
B.eH=t([255,251,253,255,255,255,255,255,255,255,255],u.t)
B.fV=t([252,253,254,255,255,255,255,255,255,255,255],u.t)
B.iL=t([B.eH,B.fV,B.aJ],u.S)
B.ei=t([255,252,255,255,255,255,255,255,255,255,255],u.t)
B.jG=t([249,255,254,255,255,255,255,255,255,255,255],u.t)
B.fq=t([255,255,254,255,255,255,255,255,255,255,255],u.t)
B.ds=t([B.ei,B.jG,B.fq],u.S)
B.jR=t([255,255,253,255,255,255,255,255,255,255,255],u.t)
B.f8=t([B.jR,B.bI,B.z],u.S)
B.el=t([B.h0,B.ja,B.hX,B.eF,B.iL,B.ds,B.f8,B.c2],u.o)
B.j1=t([B.fy,B.dZ,B.dX,B.el],u.M)
B.cv=new A.al(1,"rle8")
B.cA=new A.al(2,"rle4")
B.cB=new A.al(4,"jpeg")
B.cC=new A.al(5,"png")
B.cD=new A.al(7,"reserved7")
B.cE=new A.al(8,"reserved8")
B.cF=new A.al(9,"reserved9")
B.cw=new A.al(10,"reserved10")
B.cx=new A.al(11,"cmyk")
B.cy=new A.al(12,"cmykRle8")
B.cz=new A.al(13,"cmykRle4")
B.an=t([B.aU,B.cv,B.cA,B.at,B.cB,B.cC,B.au,B.cD,B.cE,B.cF,B.cw,B.cx,B.cy,B.cz],A.a0("q<al>"))
B.a_=t([0,128,192,224,240,248,252,254,255],u.t)
B.bY=t([137,80,78,71,13,10,26,10],u.t)
B.a5=t([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],u.t)
B.bZ=t([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],u.t)
B.je=t([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],u.t)
B.cr=new A.cW(0,"predictor")
B.l_=new A.cW(1,"crossColor")
B.l0=new A.cW(2,"subtractGreen")
B.cs=new A.cW(3,"colorIndexing")
B.c0=t([B.cr,B.l_,B.l0,B.cs],A.a0("q<cW>"))
B.A=t([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],u.t)
B.c3=t([73,67,67,95,80,82,79,70,73,76,69,0],u.t)
B.c4=t([A.vS(),A.vM(),A.w1(),A.w_(),A.vU(),A.vT(),A.vV()],u.z)
B.c5=t([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],u.t)
B.c6=t([null,A.wh(),A.wi(),A.wg()],A.a0("q<~(h,h,h,h,h,b7)?>"))
B.ao=t([0,36,72,109,145,182,218,255],u.t)
B.v=t([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],u.t)
B.jF=t([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],u.t)
B.k8=new A.bi(0,"bitmap")
B.ch=new A.bi(1,"grayscale")
B.k9=new A.bi(2,"indexed")
B.ci=new A.bi(3,"rgb")
B.cj=new A.bi(4,"cmyk")
B.ka=new A.bi(5,"multiChannel")
B.kb=new A.bi(6,"duoTone")
B.ck=new A.bi(7,"lab")
B.c7=t([B.k8,B.ch,B.k9,B.ci,B.cj,B.ka,B.kb,B.ck],A.a0("q<bi>"))
B.c8=t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],u.t)
B.c9=t([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],u.t)
B.dG=t([2,6,2,6],u.t)
B.ej=t([6,2,6,2],u.t)
B.dF=t([2,2,6,6],u.t)
B.dy=t([1,3,3,9],u.t)
B.e_=t([4,0,12,0],u.t)
B.dO=t([3,1,9,3],u.t)
B.eD=t([8,8,0,0],u.t)
B.e0=t([4,12,0,0],u.t)
B.dv=t([16,0,0,0],u.t)
B.dr=t([12,4,0,0],u.t)
B.ek=t([6,6,2,2],u.t)
B.dR=t([3,9,1,3],u.t)
B.dq=t([12,0,4,0],u.t)
B.eI=t([9,3,3,1],u.t)
B.o=t([B.bq,B.dG,B.aD,B.ej,B.dF,B.dy,B.e_,B.dO,B.eD,B.e0,B.dv,B.dr,B.ek,B.dR,B.dq,B.eI],u.S)
B.a1=t([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],u.t)
B.jW={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.ca=new A.e8(B.jW,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],A.a0("e8<D,h>"))
B.cb=new A.bZ([34665,"exif",40965,"interop",34853,"gps"],A.a0("bZ<h,D>"))
B.cc=new A.bZ([B.y,1,B.B,3,B.C,15,B.f,255,B.n,65535,B.J,4294967295,B.R,127,B.S,32767,B.T,2147483647,B.E,1,B.D,1,B.I,1],u.U)
B.jV=new A.bZ([B.y,1,B.B,1,B.C,1,B.f,1,B.n,2,B.J,4,B.R,1,B.S,2,B.T,4,B.E,2,B.D,4,B.I,8],u.U)
B.k6=new A.hH(0,"none")
B.k7=new A.hH(4,"paeth")
B.a6=new A.ca(0,"invalid")
B.ce=new A.ca(1,"pbm")
B.cf=new A.ca(2,"pgm2")
B.aK=new A.ca(3,"pgm5")
B.cg=new A.ca(4,"ppm3")
B.aL=new A.ca(5,"ppm6")
B.cl=new A.ak(0,0)
B.kc=new A.ak(0,1)
B.kd=new A.ak(0,100)
B.ke=new A.ak(1,300)
B.kf=new A.ak(-100,100)
B.kg=new A.ak(-4,4)
B.kh=new A.ak(-600,600)
B.ki=new A.cf(0,0)
B.kj=new A.cf(1,1)
B.cm=new A.ei([B.E,B.D,B.I],A.a0("ei<ar>"))
B.aN=new A.b6(0,"bilevel")
B.ks=new A.b6(1,"gray4bit")
B.kt=new A.b6(2,"gray")
B.ku=new A.b6(3,"grayAlpha")
B.kv=new A.b6(4,"palette")
B.cp=new A.b6(5,"rgb")
B.kw=new A.b6(6,"rgba")
B.kx=new A.b6(7,"yCbCrSub")
B.a7=new A.b6(8,"generic")
B.ky=new A.b6(9,"invalid")
B.kM=A.bm("wl")
B.kN=A.bm("qh")
B.kO=A.bm("j7")
B.kP=A.bm("h1")
B.kQ=A.bm("cx")
B.kR=A.bm("jp")
B.kS=A.bm("mj")
B.kT=A.bm("W")
B.kU=A.bm("kv")
B.kV=A.bm("bx")
B.kW=A.bm("rr")
B.kX=A.bm("b7")
B.kY=new A.i5(!1)
B.kZ=new A.i5(!0)
B.aq=new A.dO(0,"undefined")
B.aS=new A.dO(1,"lossy")
B.ar=new A.dO(2,"lossless")
B.ct=new A.dO(3,"animated")
B.as=new A.dP(0,"none")
B.l1=new A.dP(1,"partial")
B.l2=new A.dP(2,"full")
B.a8=new A.dP(3,"finish")
B.aT=new A.dT(0,"header")
B.l3=new A.dT(1,"blocks")
B.l4=new A.dT(2,"trailer")
B.cu=new A.dT(3,"done")})();(function staticFields(){$.le=null
$.aW=A.j([],A.a0("q<W>"))
$.og=null
$.no=null
$.nn=null
$.ph=null
$.p0=null
$.po=null
$.lN=null
$.lW=null
$.mV=null
$.li=A.j([],A.a0("q<t<W>?>"))
$.bX=A.ov()
$.p_=null
$.mO=A.E(u.p,A.a0("hX"))
$.mM=null
$.os=!1
$.t9=A.j([A.n0(),A.w3(),A.w8(),A.w9(),A.wa(),A.wb(),A.wc(),A.wd(),A.we(),A.wf(),A.w4(),A.w5(),A.w6(),A.w7(),A.n0(),A.n0()],A.a0("q<h(h,bx,h)>"))
$.N=null
$.ny=A.ov()})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"wn","pu",()=>A.pg("_$dart_dartClosure"))
t($,"wm","n2",()=>A.pg("_$dart_dartClosure_dartJSInterop"))
t($,"wM","pL",()=>A.cE(0))
t($,"xj","pY",()=>A.j([new J.hn()],A.a0("q<f3>")))
t($,"wu","py",()=>A.bL(A.ku({
toString:function(){return"$receiver$"}})))
t($,"wv","pz",()=>A.bL(A.ku({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"ww","pA",()=>A.bL(A.ku(null)))
t($,"wx","pB",()=>A.bL(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"wA","pE",()=>A.bL(A.ku(void 0)))
t($,"wB","pF",()=>A.bL(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"wz","pD",()=>A.bL(A.oo(null)))
t($,"wy","pC",()=>A.bL(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"wD","pH",()=>A.bL(A.oo(void 0)))
t($,"wC","pG",()=>A.bL(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"x1","pU",()=>A.cE(4096))
t($,"x_","pS",()=>new A.lr().$0())
t($,"x0","pT",()=>new A.lq().$0())
t($,"wL","pK",()=>A.r5(A.j([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],u.t)))
t($,"wK","pJ",()=>A.cE(0))
t($,"xg","iB",()=>A.mZ(B.kT))
t($,"wT","n9",()=>A.dD(B.dz))
t($,"wS","m5",()=>A.dD(B.aG))
t($,"wR","pO",()=>A.dD(B.dH))
t($,"wQ","n8",()=>A.dD(B.bW))
t($,"wN","n7",()=>A.dD(B.eU))
t($,"wU","na",()=>A.dD(B.fk))
t($,"wP","pN",()=>A.jP(B.dE))
t($,"wO","pM",()=>A.jP(B.eG))
t($,"wZ","m6",()=>A.jP(B.fN))
t($,"wX","nb",()=>A.jP(B.fO))
t($,"wY","pR",()=>A.mH($.m6(),$.n9(),257,286,15))
t($,"wW","pQ",()=>A.mH($.nb(),$.m5(),0,30,15))
t($,"wV","pP",()=>A.mH(null,$.pO(),0,19,7))
t($,"wp","pw",()=>A.mg(B.jF,!1))
t($,"wo","pv",()=>A.mg(B.iu,!1))
t($,"xm","pZ",()=>{var r=A.o_($.q_(),u.N)
r.D(0,"\ubc1d\uae30 \ud558\ud55c")
r.D(0,"\ubc1d\uae30 \uc0c1\ud55c")
r.D(0,"\ubc94\uc704 \uc644\ud654")
r.D(0,"\ub300\uc0c1 \uc0c9")
r.D(0,"\uc0c9 \ud5c8\uc6a9\ud3ed")
r.D(0,"\uc801\uc6a9 \uc21c\uc11c")
r.D(0,"\ube0c\ub7ec\uc2dc \uacbd\ub3c4")
r.D(0,"\ubd80\ubd84 \ub178\ucd9c")
r.D(0,"\ubd80\ubd84 \ucc44\ub3c4")
r.D(0,"\ubd80\ubd84 \uc628\ub3c4")
r.D(0,"\ubd80\ubd84 \ub300\ube44")
r.D(0,"\uc9c8\uac10")
r.D(0,"\ud1a4 \uade0\uc77c\ud654")
r.D(0,"\ub2f7\uc9c0 \uc564 \ubc88")
r.D(0,"\ubd89\uc740\uae30 \uc644\ud654")
r.D(0,"\uc720\ubd84 \uc5b5\uc81c")
r.D(0,"\uc0dd\uae30")
r.D(0,"\ucc44\ub3c4 \uc815\ub3c8")
r.D(0,"\uc7a1\ud2f0 \uc644\ud654")
r.D(0,"\ubbf8\uc138 \uc120\uba85\ub3c4")
r.D(0,"\ubd88\ud22c\uba85\ub3c4")
r.D(0,"\ud398\ub354")
r.D(0,"\uacbd\uacc4 \uc815\ubc00\ud654")
r.D(0,"\ub9e4\ud2b8 \uc5f4")
r.D(0,"\ud14c\ub450\ub9ac \uc0c9 \uc81c\uac70")
r.D(0,"\uacbd\uacc4 \ucd95\uc18c")
r.D(0,"\ubc18\uc804")
r.D(0,"\uc228\uae40")
r.D(0,"\ubc30\uacbd \ud750\ub9bc")
r.D(0,"\uc548\uac1c \uc81c\uac70")
return r})
t($,"xn","q_",()=>{var r,q,p,o,n=A.qX(["\ucc38\uace0 \uc601\uc5ed","\ucc38\uace0 \uc0c9","\ucc38\uace0 \ube5b","\ucc38\uace0 \ud53c\ubd80"],u.N)
for(r=0;r<9;++r)for(q=["x","y","u","v","gain"],p=r,o=0;o<5;++o)n.D(0,"ref."+q[o]+"."+p)
return n})
t($,"xl","m8",()=>{var r=null,q="ISOSpeed"
return A.qV([11,A.i("ProcessingSoftware",B.k,r),254,A.i("SubfileType",B.p,1),255,A.i("OldSubfileType",B.p,1),256,A.i("ImageWidth",B.p,1),257,A.i("ImageLength",B.p,1),258,A.i("BitsPerSample",B.i,1),259,A.i("Compression",B.i,1),262,A.i("PhotometricInterpretation",B.i,1),263,A.i("Thresholding",B.i,1),264,A.i("CellWidth",B.i,1),265,A.i("CellLength",B.i,1),266,A.i("FillOrder",B.i,1),269,A.i("DocumentName",B.k,r),270,A.i("ImageDescription",B.k,r),271,A.i("Make",B.k,r),272,A.i("Model",B.k,r),273,A.i("StripOffsets",B.p,r),274,A.i("Orientation",B.i,1),277,A.i("SamplesPerPixel",B.i,1),278,A.i("RowsPerStrip",B.p,1),279,A.i("StripByteCounts",B.p,1),280,A.i("MinSampleValue",B.i,1),281,A.i("MaxSampleValue",B.i,1),282,A.i("XResolution",B.x,1),283,A.i("YResolution",B.x,1),284,A.i("PlanarConfiguration",B.i,1),285,A.i("PageName",B.k,r),286,A.i("XPosition",B.x,1),287,A.i("YPosition",B.x,1),290,A.i("GrayResponseUnit",B.i,1),291,A.i("GrayResponseCurve",B.e,r),292,A.i("T4Options",B.e,r),293,A.i("T6Options",B.e,r),296,A.i("ResolutionUnit",B.i,1),297,A.i("PageNumber",B.i,2),300,A.i("ColorResponseUnit",B.e,r),301,A.i("TransferFunction",B.i,768),305,A.i("Software",B.k,r),306,A.i("DateTime",B.k,r),315,A.i("Artist",B.k,r),316,A.i("HostComputer",B.k,r),317,A.i("Predictor",B.i,1),318,A.i("WhitePoint",B.x,2),319,A.i("PrimaryChromaticities",B.x,6),320,A.i("ColorMap",B.i,r),321,A.i("HalftoneHints",B.i,2),322,A.i("TileWidth",B.p,1),323,A.i("TileLength",B.p,1),324,A.i("TileOffsets",B.p,r),325,A.i("TileByteCounts",B.e,r),326,A.i("BadFaxLines",B.e,r),327,A.i("CleanFaxData",B.e,r),328,A.i("ConsecutiveBadFaxLines",B.e,r),332,A.i("InkSet",B.e,r),333,A.i("InkNames",B.e,r),334,A.i("NumberofInks",B.e,r),336,A.i("DotRange",B.e,r),337,A.i("TargetPrinter",B.k,r),338,A.i("ExtraSamples",B.e,r),339,A.i("SampleFormat",B.i,1),340,A.i("SMinSampleValue",B.e,r),341,A.i("SMaxSampleValue",B.e,r),342,A.i("TransferRange",B.e,r),343,A.i("ClipPath",B.e,r),512,A.i("JPEGProc",B.e,r),513,A.i("JPEGInterchangeFormat",B.e,r),514,A.i("JPEGInterchangeFormatLength",B.e,r),529,A.i("YCbCrCoefficients",B.x,3),530,A.i("YCbCrSubSampling",B.i,1),531,A.i("YCbCrPositioning",B.i,1),532,A.i("ReferenceBlackWhite",B.x,6),700,A.i("ApplicationNotes",B.i,1),18246,A.i("Rating",B.i,1),33421,A.i("CFARepeatPatternDim",B.e,r),33422,A.i("CFAPattern",B.e,r),33423,A.i("BatteryLevel",B.e,r),33432,A.i("Copyright",B.k,r),33434,A.i("ExposureTime",B.x,1),33437,A.i("FNumber",B.x,r),33723,A.i("IPTC-NAA",B.p,1),34665,A.i("ExifOffset",B.e,r),34675,A.i("InterColorProfile",B.e,r),34850,A.i("ExposureProgram",B.i,1),34852,A.i("SpectralSensitivity",B.k,r),34853,A.i("GPSOffset",B.e,r),34855,A.i(q,B.p,1),34856,A.i("OECF",B.e,r),34864,A.i("SensitivityType",B.i,1),34866,A.i("RecommendedExposureIndex",B.p,1),34867,A.i(q,B.p,1),36864,A.i("ExifVersion",B.K,r),36867,A.i("DateTimeOriginal",B.k,r),36868,A.i("DateTimeDigitized",B.k,r),36880,A.i("OffsetTime",B.k,r),36881,A.i("OffsetTimeOriginal",B.k,r),36882,A.i("OffsetTimeDigitized",B.k,r),37121,A.i("ComponentsConfiguration",B.K,r),37122,A.i("CompressedBitsPerPixel",B.e,r),37377,A.i("ShutterSpeedValue",B.e,r),37378,A.i("ApertureValue",B.e,r),37379,A.i("BrightnessValue",B.e,r),37380,A.i("ExposureBiasValue",B.e,r),37381,A.i("MaxApertureValue",B.e,r),37382,A.i("SubjectDistance",B.e,r),37383,A.i("MeteringMode",B.e,r),37384,A.i("LightSource",B.e,r),37385,A.i("Flash",B.e,r),37386,A.i("FocalLength",B.e,r),37396,A.i("SubjectArea",B.e,r),37500,A.i("MakerNote",B.K,r),37510,A.i("UserComment",B.K,r),37520,A.i("SubSecTime",B.e,r),37521,A.i("SubSecTimeOriginal",B.e,r),37522,A.i("SubSecTimeDigitized",B.e,r),40091,A.i("XPTitle",B.e,r),40092,A.i("XPComment",B.e,r),40093,A.i("XPAuthor",B.e,r),40094,A.i("XPKeywords",B.e,r),40095,A.i("XPSubject",B.e,r),40960,A.i("FlashPixVersion",B.e,r),40961,A.i("ColorSpace",B.i,1),40962,A.i("ExifImageWidth",B.i,1),40963,A.i("ExifImageLength",B.i,1),40964,A.i("RelatedSoundFile",B.e,r),40965,A.i("InteroperabilityOffset",B.e,r),41483,A.i("FlashEnergy",B.e,r),41484,A.i("SpatialFrequencyResponse",B.e,r),41486,A.i("FocalPlaneXResolution",B.e,r),41487,A.i("FocalPlaneYResolution",B.e,r),41488,A.i("FocalPlaneResolutionUnit",B.e,r),41492,A.i("SubjectLocation",B.e,r),41493,A.i("ExposureIndex",B.e,r),41495,A.i("SensingMethod",B.e,r),41728,A.i("FileSource",B.e,r),41729,A.i("SceneType",B.e,r),41730,A.i("CVAPattern",B.e,r),41985,A.i("CustomRendered",B.e,r),41986,A.i("ExposureMode",B.e,r),41987,A.i("WhiteBalance",B.e,r),41988,A.i("DigitalZoomRatio",B.e,r),41989,A.i("FocalLengthIn35mmFilm",B.e,r),41990,A.i("SceneCaptureType",B.e,r),41991,A.i("GainControl",B.e,r),41992,A.i("Contrast",B.e,r),41993,A.i("Saturation",B.e,r),41994,A.i("Sharpness",B.e,r),41995,A.i("DeviceSettingDescription",B.e,r),41996,A.i("SubjectDistanceRange",B.e,r),42016,A.i("ImageUniqueID",B.e,r),42032,A.i("CameraOwnerName",B.k,r),42033,A.i("BodySerialNumber",B.k,r),42034,A.i("LensSpecification",B.e,r),42035,A.i("LensMake",B.k,r),42036,A.i("LensModel",B.k,r),42037,A.i("LensSerialNumber",B.k,r),42240,A.i("Gamma",B.x,1),50341,A.i("PrintIM",B.e,r),59932,A.i("Padding",B.e,r),59933,A.i("OffsetSchema",B.e,r),65e3,A.i("OwnerName",B.k,r),65001,A.i("SerialNumber",B.k,r)],u.p,A.a0("fW"))})
t($,"xi","pX",()=>new A.fX(new WeakMap(),A.a0("fX<kv>")))
t($,"xf","ne",()=>{var r,q=A.cE(768),p=J.aN(256,u.p)
for(r=0;r<256;++r)p[r]=r
B.d.ai(q,256,512,p)
B.d.a7(q,512,768,255)
return q})
t($,"wq","iz",()=>A.dD(A.j([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],u.t)))
s($,"wE","n3",()=>A.cE(511))
s($,"wF","n4",()=>A.cE(511))
s($,"wH","n5",()=>A.o3(2041))
s($,"wI","n6",()=>A.o3(225))
s($,"wG","m4",()=>A.cE(766))
t($,"xh","fJ",()=>new A.lz().$0())
t($,"wJ","pI",()=>A.o2(0))
t($,"ws","px",()=>A.nL(0,0,0))
t($,"xd","au",()=>A.cE(1))
t($,"xe","aF",()=>A.qN(B.d.gt($.au()),0,null))
t($,"x6","at",()=>A.r7(1))
t($,"x7","aE",()=>J.q1(B.w.gt($.at()),0,null))
t($,"x8","T",()=>A.r9(1))
t($,"xa","aa",()=>J.q2(B.m.gt($.T()),0,null))
t($,"x9","cj",()=>A.qE(B.m.gt($.T())))
t($,"x4","iA",()=>A.o2(1))
t($,"x5","m7",()=>A.op(B.q.gt($.iA()),0,null))
t($,"x2","nc",()=>A.r1(1))
t($,"x3","pV",()=>A.op(B.r.gt($.nc()),0,null))
t($,"xb","nd",()=>A.rq(1))
t($,"xc","pW",()=>{var r=$.nd()
return A.qF(r.gt(r))})})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.cD,SharedArrayBuffer:A.cD,ArrayBufferView:A.eL,DataView:A.hx,Float32Array:A.eG,Float64Array:A.eH,Int16Array:A.eI,Int32Array:A.eJ,Int8Array:A.eK,Uint16Array:A.eM,Uint32Array:A.eN,Uint8ClampedArray:A.eO,CanvasPixelArray:A.eO,Uint8Array:A.bG})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ai.$nativeSuperclassTag="ArrayBufferView"
A.fr.$nativeSuperclassTag="ArrayBufferView"
A.fs.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"
A.ft.$nativeSuperclassTag="ArrayBufferView"
A.fu.$nativeSuperclassTag="ArrayBufferView"
A.aQ.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$2$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.vj
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()