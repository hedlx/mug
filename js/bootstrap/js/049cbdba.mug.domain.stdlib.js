goog.provide('mug.domain.stdlib');
mug.domain.stdlib.rate = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((8000));
mug.domain.stdlib.norm = (function mug$domain$stdlib$norm(t){
return (t / cljs.core.deref(mug.domain.stdlib.rate));
});
mug.domain.stdlib.byte__GT_signal = (function mug$domain$stdlib$byte__GT_signal(x){
return ((cljs.core.mod(x,(256)) - (128)) / (128));
});
mug.domain.stdlib.unwrap = (function mug$domain$stdlib$unwrap(fnt){
return (fnt.cljs$core$IFn$_invoke$arity$0 ? fnt.cljs$core$IFn$_invoke$arity$0() : fnt.call(null));
});
mug.domain.stdlib.midi = (function mug$domain$stdlib$midi(n){
return ((440) * Math.pow((2),((n - (69)) / (12))));
});
mug.domain.stdlib.step = (function mug$domain$stdlib$step(bpm,division){
return (((240) / bpm) / division);
});
mug.domain.stdlib.value = (function mug$domain$stdlib$value(x,fnt){
if(cljs.core.fn_QMARK_(x)){
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(fnt) : x.call(null,fnt));
} else {
return x;
}
});
mug.domain.stdlib.cycles = (function mug$domain$stdlib$cycles(freq,shift,fnt){
return ((mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(fnt)) * freq) + (mug.domain.stdlib.value(shift,fnt) / ((2) * Math.PI)));
});
mug.domain.stdlib.sine$ = (function mug$domain$stdlib$sine$(freq,shift,fnt){
var nt = mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(fnt));
return Math.sin((((((2) * Math.PI) * nt) * freq) + mug.domain.stdlib.value(shift,fnt)));
});
mug.domain.stdlib.sine = (function (){var signal22125 = (function() {
var G__22599 = null;
var G__22599__1 = (function (freq){
return (mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.sine.call(null,freq,(0)));
});
var G__22599__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.sine$,freq,shift);
});
G__22599 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22599__1.call(this,freq);
case 2:
return G__22599__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22599.cljs$core$IFn$_invoke$arity$1 = G__22599__1;
G__22599.cljs$core$IFn$_invoke$arity$2 = G__22599__2;
return G__22599;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("sine",signal22125);
return (function() {
var mug$domain$stdlib$form22126 = null;
var mug$domain$stdlib$form22126__0 = (function (){
return signal22125.call(null);
});
var mug$domain$stdlib$form22126__1 = (function (G__22129){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22129))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(cljs.core.vector_QMARK_(G__22129)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22130){
return mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22130,G__22129));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22125.call(null,G__22129);

}
}
});
var mug$domain$stdlib$form22126__2 = (function (G__22131,G__22132){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22131))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__22131)) || (cljs.core.vector_QMARK_(G__22132)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22133){
return mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22133,G__22131),mug.domain.stdlibm.channel(G__22133,G__22132));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22125.call(null,G__22131,G__22132);

}
}
});
var mug$domain$stdlib$form22126__3 = (function (G__22134,G__22135,G__22136){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22134))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__22134)) || (((cljs.core.vector_QMARK_(G__22135)) || (cljs.core.vector_QMARK_(G__22136)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22137){
return mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22137,G__22134),mug.domain.stdlibm.channel(G__22137,G__22135),mug.domain.stdlibm.channel(G__22137,G__22136));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22125.call(null,G__22134,G__22135,G__22136);

}
}
});
var mug$domain$stdlib$form22126__5 = (function() { 
var G__22602__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22602 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22603__i = 0, G__22603__a = new Array(arguments.length -  4);
while (G__22603__i < G__22603__a.length) {G__22603__a[G__22603__i] = arguments[G__22603__i + 4]; ++G__22603__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22603__a,0,null);
} 
return G__22602__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22602.cljs$lang$maxFixedArity = 4;
G__22602.cljs$lang$applyTo = (function (arglist__22604){
var a__22025__auto__ = cljs.core.first(arglist__22604);
arglist__22604 = cljs.core.next(arglist__22604);
var b__22026__auto__ = cljs.core.first(arglist__22604);
arglist__22604 = cljs.core.next(arglist__22604);
var c__22027__auto__ = cljs.core.first(arglist__22604);
arglist__22604 = cljs.core.next(arglist__22604);
var d__22028__auto__ = cljs.core.first(arglist__22604);
var more__22029__auto__ = cljs.core.rest(arglist__22604);
return G__22602__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22602.cljs$core$IFn$_invoke$arity$variadic = G__22602__delegate;
return G__22602;
})()
;
mug$domain$stdlib$form22126 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22126__0.call(this);
case 1:
return mug$domain$stdlib$form22126__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22126__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22126__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22608 = null;
if (arguments.length > 4) {
var G__22609__i = 0, G__22609__a = new Array(arguments.length -  4);
while (G__22609__i < G__22609__a.length) {G__22609__a[G__22609__i] = arguments[G__22609__i + 4]; ++G__22609__i;}
G__22608 = new cljs.core.IndexedSeq(G__22609__a,0,null);
}
return mug$domain$stdlib$form22126__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22608);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22126.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22126.cljs$lang$applyTo = mug$domain$stdlib$form22126__5.cljs$lang$applyTo;
mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22126__0;
mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22126__1;
mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22126__2;
mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22126__3;
mug$domain$stdlib$form22126.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22126__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22126;
})()
})();
mug.domain.stdlib.saw$ = (function mug$domain$stdlib$saw$(freq,shift,fnt){
var c = mug.domain.stdlib.cycles(freq,shift,fnt);
return ((c - Math.trunc((0.5 + c))) * (2));
});
mug.domain.stdlib.saw = (function (){var signal22139 = (function() {
var G__22610 = null;
var G__22610__1 = (function (freq){
return (mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.saw.call(null,freq,(0)));
});
var G__22610__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.saw$,freq,shift);
});
G__22610 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22610__1.call(this,freq);
case 2:
return G__22610__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22610.cljs$core$IFn$_invoke$arity$1 = G__22610__1;
G__22610.cljs$core$IFn$_invoke$arity$2 = G__22610__2;
return G__22610;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("saw",signal22139);
return (function() {
var mug$domain$stdlib$form22140 = null;
var mug$domain$stdlib$form22140__0 = (function (){
return signal22139.call(null);
});
var mug$domain$stdlib$form22140__1 = (function (G__22142){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22142))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(cljs.core.vector_QMARK_(G__22142)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22143){
return mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22143,G__22142));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22139.call(null,G__22142);

}
}
});
var mug$domain$stdlib$form22140__2 = (function (G__22144,G__22145){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22144))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__22144)) || (cljs.core.vector_QMARK_(G__22145)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22146){
return mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22146,G__22144),mug.domain.stdlibm.channel(G__22146,G__22145));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22139.call(null,G__22144,G__22145);

}
}
});
var mug$domain$stdlib$form22140__3 = (function (G__22147,G__22148,G__22149){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22147))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__22147)) || (((cljs.core.vector_QMARK_(G__22148)) || (cljs.core.vector_QMARK_(G__22149)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22150){
return mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22150,G__22147),mug.domain.stdlibm.channel(G__22150,G__22148),mug.domain.stdlibm.channel(G__22150,G__22149));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22139.call(null,G__22147,G__22148,G__22149);

}
}
});
var mug$domain$stdlib$form22140__5 = (function() { 
var G__22622__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22622 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22623__i = 0, G__22623__a = new Array(arguments.length -  4);
while (G__22623__i < G__22623__a.length) {G__22623__a[G__22623__i] = arguments[G__22623__i + 4]; ++G__22623__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22623__a,0,null);
} 
return G__22622__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22622.cljs$lang$maxFixedArity = 4;
G__22622.cljs$lang$applyTo = (function (arglist__22624){
var a__22025__auto__ = cljs.core.first(arglist__22624);
arglist__22624 = cljs.core.next(arglist__22624);
var b__22026__auto__ = cljs.core.first(arglist__22624);
arglist__22624 = cljs.core.next(arglist__22624);
var c__22027__auto__ = cljs.core.first(arglist__22624);
arglist__22624 = cljs.core.next(arglist__22624);
var d__22028__auto__ = cljs.core.first(arglist__22624);
var more__22029__auto__ = cljs.core.rest(arglist__22624);
return G__22622__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22622.cljs$core$IFn$_invoke$arity$variadic = G__22622__delegate;
return G__22622;
})()
;
mug$domain$stdlib$form22140 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22140__0.call(this);
case 1:
return mug$domain$stdlib$form22140__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22140__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22140__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22635 = null;
if (arguments.length > 4) {
var G__22636__i = 0, G__22636__a = new Array(arguments.length -  4);
while (G__22636__i < G__22636__a.length) {G__22636__a[G__22636__i] = arguments[G__22636__i + 4]; ++G__22636__i;}
G__22635 = new cljs.core.IndexedSeq(G__22636__a,0,null);
}
return mug$domain$stdlib$form22140__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22635);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22140.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22140.cljs$lang$applyTo = mug$domain$stdlib$form22140__5.cljs$lang$applyTo;
mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22140__0;
mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22140__1;
mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22140__2;
mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22140__3;
mug$domain$stdlib$form22140.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22140__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22140;
})()
})();
mug.domain.stdlib.pulse$ = (function mug$domain$stdlib$pulse$(freq,width,shift,fnt){
var c = mug.domain.stdlib.cycles(freq,shift,fnt);
if(((c - Math.floor(c)) < mug.domain.stdlib.value(width,fnt))){
return (1);
} else {
return (-1);
}
});
mug.domain.stdlib.pulse = (function (){var signal22159 = (function() {
var G__22640 = null;
var G__22640__2 = (function (freq,width){
return (mug.domain.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.domain.stdlib.pulse.call(null,freq,width,(0)));
});
var G__22640__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.domain.stdlib.pulse$,freq,width,shift);
});
G__22640 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__22640__2.call(this,freq,width);
case 3:
return G__22640__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22640.cljs$core$IFn$_invoke$arity$2 = G__22640__2;
G__22640.cljs$core$IFn$_invoke$arity$3 = G__22640__3;
return G__22640;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("pulse",signal22159);
return (function() {
var mug$domain$stdlib$form22160 = null;
var mug$domain$stdlib$form22160__0 = (function (){
return signal22159.call(null);
});
var mug$domain$stdlib$form22160__1 = (function (G__22169){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22169))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(cljs.core.vector_QMARK_(G__22169)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22170){
return mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22170,G__22169));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22159.call(null,G__22169);

}
}
});
var mug$domain$stdlib$form22160__2 = (function (G__22171,G__22172){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22171))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__22171)) || (cljs.core.vector_QMARK_(G__22172)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22173){
return mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22173,G__22171),mug.domain.stdlibm.channel(G__22173,G__22172));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22159.call(null,G__22171,G__22172);

}
}
});
var mug$domain$stdlib$form22160__3 = (function (G__22174,G__22175,G__22176){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22174))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__22174)) || (((cljs.core.vector_QMARK_(G__22175)) || (cljs.core.vector_QMARK_(G__22176)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22177){
return mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22177,G__22174),mug.domain.stdlibm.channel(G__22177,G__22175),mug.domain.stdlibm.channel(G__22177,G__22176));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22159.call(null,G__22174,G__22175,G__22176);

}
}
});
var mug$domain$stdlib$form22160__5 = (function() { 
var G__22647__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22647 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22648__i = 0, G__22648__a = new Array(arguments.length -  4);
while (G__22648__i < G__22648__a.length) {G__22648__a[G__22648__i] = arguments[G__22648__i + 4]; ++G__22648__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22648__a,0,null);
} 
return G__22647__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22647.cljs$lang$maxFixedArity = 4;
G__22647.cljs$lang$applyTo = (function (arglist__22649){
var a__22025__auto__ = cljs.core.first(arglist__22649);
arglist__22649 = cljs.core.next(arglist__22649);
var b__22026__auto__ = cljs.core.first(arglist__22649);
arglist__22649 = cljs.core.next(arglist__22649);
var c__22027__auto__ = cljs.core.first(arglist__22649);
arglist__22649 = cljs.core.next(arglist__22649);
var d__22028__auto__ = cljs.core.first(arglist__22649);
var more__22029__auto__ = cljs.core.rest(arglist__22649);
return G__22647__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22647.cljs$core$IFn$_invoke$arity$variadic = G__22647__delegate;
return G__22647;
})()
;
mug$domain$stdlib$form22160 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22160__0.call(this);
case 1:
return mug$domain$stdlib$form22160__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22160__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22160__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22650 = null;
if (arguments.length > 4) {
var G__22655__i = 0, G__22655__a = new Array(arguments.length -  4);
while (G__22655__i < G__22655__a.length) {G__22655__a[G__22655__i] = arguments[G__22655__i + 4]; ++G__22655__i;}
G__22650 = new cljs.core.IndexedSeq(G__22655__a,0,null);
}
return mug$domain$stdlib$form22160__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22650);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22160.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22160.cljs$lang$applyTo = mug$domain$stdlib$form22160__5.cljs$lang$applyTo;
mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22160__0;
mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22160__1;
mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22160__2;
mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22160__3;
mug$domain$stdlib$form22160.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22160__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22160;
})()
})();
mug.domain.stdlib.square = (function (){var signal22187 = (function() {
var G__22656 = null;
var G__22656__1 = (function (freq){
return (mug.domain.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.square.call(null,freq,(0)));
});
var G__22656__2 = (function (freq,shift){
return mug.domain.stdlib.pulse(freq,0.5,shift);
});
G__22656 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22656__1.call(this,freq);
case 2:
return G__22656__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22656.cljs$core$IFn$_invoke$arity$1 = G__22656__1;
G__22656.cljs$core$IFn$_invoke$arity$2 = G__22656__2;
return G__22656;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("square",signal22187);
return (function() {
var mug$domain$stdlib$form22188 = null;
var mug$domain$stdlib$form22188__0 = (function (){
return signal22187.call(null);
});
var mug$domain$stdlib$form22188__1 = (function (G__22190){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22190))){
return mug.domain.stdlibm.built_once("square");
} else {
if(cljs.core.vector_QMARK_(G__22190)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22191){
return mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22191,G__22190));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22187.call(null,G__22190);

}
}
});
var mug$domain$stdlib$form22188__2 = (function (G__22192,G__22193){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22192))){
return mug.domain.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__22192)) || (cljs.core.vector_QMARK_(G__22193)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22194){
return mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22194,G__22192),mug.domain.stdlibm.channel(G__22194,G__22193));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22187.call(null,G__22192,G__22193);

}
}
});
var mug$domain$stdlib$form22188__3 = (function (G__22195,G__22196,G__22197){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22195))){
return mug.domain.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__22195)) || (((cljs.core.vector_QMARK_(G__22196)) || (cljs.core.vector_QMARK_(G__22197)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22198){
return mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22198,G__22195),mug.domain.stdlibm.channel(G__22198,G__22196),mug.domain.stdlibm.channel(G__22198,G__22197));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22187.call(null,G__22195,G__22196,G__22197);

}
}
});
var mug$domain$stdlib$form22188__5 = (function() { 
var G__22664__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22664 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22665__i = 0, G__22665__a = new Array(arguments.length -  4);
while (G__22665__i < G__22665__a.length) {G__22665__a[G__22665__i] = arguments[G__22665__i + 4]; ++G__22665__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22665__a,0,null);
} 
return G__22664__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22664.cljs$lang$maxFixedArity = 4;
G__22664.cljs$lang$applyTo = (function (arglist__22666){
var a__22025__auto__ = cljs.core.first(arglist__22666);
arglist__22666 = cljs.core.next(arglist__22666);
var b__22026__auto__ = cljs.core.first(arglist__22666);
arglist__22666 = cljs.core.next(arglist__22666);
var c__22027__auto__ = cljs.core.first(arglist__22666);
arglist__22666 = cljs.core.next(arglist__22666);
var d__22028__auto__ = cljs.core.first(arglist__22666);
var more__22029__auto__ = cljs.core.rest(arglist__22666);
return G__22664__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22664.cljs$core$IFn$_invoke$arity$variadic = G__22664__delegate;
return G__22664;
})()
;
mug$domain$stdlib$form22188 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22188__0.call(this);
case 1:
return mug$domain$stdlib$form22188__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22188__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22188__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22667 = null;
if (arguments.length > 4) {
var G__22668__i = 0, G__22668__a = new Array(arguments.length -  4);
while (G__22668__i < G__22668__a.length) {G__22668__a[G__22668__i] = arguments[G__22668__i + 4]; ++G__22668__i;}
G__22667 = new cljs.core.IndexedSeq(G__22668__a,0,null);
}
return mug$domain$stdlib$form22188__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22667);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22188.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22188.cljs$lang$applyTo = mug$domain$stdlib$form22188__5.cljs$lang$applyTo;
mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22188__0;
mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22188__1;
mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22188__2;
mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22188__3;
mug$domain$stdlib$form22188.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22188__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22188;
})()
})();
mug.domain.stdlib.triangle$ = (function mug$domain$stdlib$triangle$(freq,shift,fnt){
var phase = (mug.domain.stdlib.cycles(freq,shift,fnt) + 0.25);
return ((1) - ((4) * Math.abs(((phase - Math.floor(phase)) - 0.5))));
});
mug.domain.stdlib.triangle = (function (){var signal22199 = (function() {
var G__22669 = null;
var G__22669__1 = (function (freq){
return (mug.domain.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.triangle.call(null,freq,(0)));
});
var G__22669__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.triangle$,freq,shift);
});
G__22669 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22669__1.call(this,freq);
case 2:
return G__22669__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22669.cljs$core$IFn$_invoke$arity$1 = G__22669__1;
G__22669.cljs$core$IFn$_invoke$arity$2 = G__22669__2;
return G__22669;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("triangle",signal22199);
return (function() {
var mug$domain$stdlib$form22200 = null;
var mug$domain$stdlib$form22200__0 = (function (){
return signal22199.call(null);
});
var mug$domain$stdlib$form22200__1 = (function (G__22202){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22202))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(cljs.core.vector_QMARK_(G__22202)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22203){
return mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22203,G__22202));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22199.call(null,G__22202);

}
}
});
var mug$domain$stdlib$form22200__2 = (function (G__22204,G__22205){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22204))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__22204)) || (cljs.core.vector_QMARK_(G__22205)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22206){
return mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22206,G__22204),mug.domain.stdlibm.channel(G__22206,G__22205));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22199.call(null,G__22204,G__22205);

}
}
});
var mug$domain$stdlib$form22200__3 = (function (G__22207,G__22208,G__22209){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22207))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__22207)) || (((cljs.core.vector_QMARK_(G__22208)) || (cljs.core.vector_QMARK_(G__22209)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22210){
return mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22210,G__22207),mug.domain.stdlibm.channel(G__22210,G__22208),mug.domain.stdlibm.channel(G__22210,G__22209));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22199.call(null,G__22207,G__22208,G__22209);

}
}
});
var mug$domain$stdlib$form22200__5 = (function() { 
var G__22688__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22688 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22689__i = 0, G__22689__a = new Array(arguments.length -  4);
while (G__22689__i < G__22689__a.length) {G__22689__a[G__22689__i] = arguments[G__22689__i + 4]; ++G__22689__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22689__a,0,null);
} 
return G__22688__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22688.cljs$lang$maxFixedArity = 4;
G__22688.cljs$lang$applyTo = (function (arglist__22690){
var a__22025__auto__ = cljs.core.first(arglist__22690);
arglist__22690 = cljs.core.next(arglist__22690);
var b__22026__auto__ = cljs.core.first(arglist__22690);
arglist__22690 = cljs.core.next(arglist__22690);
var c__22027__auto__ = cljs.core.first(arglist__22690);
arglist__22690 = cljs.core.next(arglist__22690);
var d__22028__auto__ = cljs.core.first(arglist__22690);
var more__22029__auto__ = cljs.core.rest(arglist__22690);
return G__22688__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22688.cljs$core$IFn$_invoke$arity$variadic = G__22688__delegate;
return G__22688;
})()
;
mug$domain$stdlib$form22200 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22200__0.call(this);
case 1:
return mug$domain$stdlib$form22200__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22200__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22200__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22691 = null;
if (arguments.length > 4) {
var G__22692__i = 0, G__22692__a = new Array(arguments.length -  4);
while (G__22692__i < G__22692__a.length) {G__22692__a[G__22692__i] = arguments[G__22692__i + 4]; ++G__22692__i;}
G__22691 = new cljs.core.IndexedSeq(G__22692__a,0,null);
}
return mug$domain$stdlib$form22200__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22691);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22200.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22200.cljs$lang$applyTo = mug$domain$stdlib$form22200__5.cljs$lang$applyTo;
mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22200__0;
mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22200__1;
mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22200__2;
mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22200__3;
mug$domain$stdlib$form22200.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22200__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22200;
})()
})();
mug.domain.stdlib.pcg = (function mug$domain$stdlib$pcg(x){
var state = ((Math.imul(x,(747796405)) + (2891336453)) >>> (0));
var word = Math.imul(((state >>> ((state >>> (28)) + (4))) ^ state),(277803737));
return (((word >>> (22)) ^ word) >>> (0));
});
mug.domain.stdlib.noise$ = (function mug$domain$stdlib$noise$(seed,fnt){
return ((mug.domain.stdlib.pcg((mug.domain.stdlib.unwrap(fnt) ^ mug.domain.stdlib.pcg(seed))) / (2147483648)) - (1));
});
mug.domain.stdlib.noise = (function (){var signal22225 = (function() {
var G__22706 = null;
var G__22706__0 = (function (){
return (mug.domain.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.domain.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.domain.stdlib.noise.call(null,(0)));
});
var G__22706__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlib.noise$,seed);
});
G__22706 = function(seed){
switch(arguments.length){
case 0:
return G__22706__0.call(this);
case 1:
return G__22706__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22706.cljs$core$IFn$_invoke$arity$0 = G__22706__0;
G__22706.cljs$core$IFn$_invoke$arity$1 = G__22706__1;
return G__22706;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("noise",signal22225);
return (function() {
var mug$domain$stdlib$form22226 = null;
var mug$domain$stdlib$form22226__0 = (function (){
return signal22225.call(null);
});
var mug$domain$stdlib$form22226__1 = (function (G__22228){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22228))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__22228)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22229){
return mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22229,G__22228));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22225.call(null,G__22228);

}
}
});
var mug$domain$stdlib$form22226__2 = (function (G__22230,G__22231){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22230))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__22230)) || (cljs.core.vector_QMARK_(G__22231)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22232){
return mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22232,G__22230),mug.domain.stdlibm.channel(G__22232,G__22231));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22225.call(null,G__22230,G__22231);

}
}
});
var mug$domain$stdlib$form22226__3 = (function (G__22233,G__22234,G__22235){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22233))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__22233)) || (((cljs.core.vector_QMARK_(G__22234)) || (cljs.core.vector_QMARK_(G__22235)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22236){
return mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22236,G__22233),mug.domain.stdlibm.channel(G__22236,G__22234),mug.domain.stdlibm.channel(G__22236,G__22235));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22225.call(null,G__22233,G__22234,G__22235);

}
}
});
var mug$domain$stdlib$form22226__5 = (function() { 
var G__22714__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22714 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22778__i = 0, G__22778__a = new Array(arguments.length -  4);
while (G__22778__i < G__22778__a.length) {G__22778__a[G__22778__i] = arguments[G__22778__i + 4]; ++G__22778__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22778__a,0,null);
} 
return G__22714__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22714.cljs$lang$maxFixedArity = 4;
G__22714.cljs$lang$applyTo = (function (arglist__22779){
var a__22025__auto__ = cljs.core.first(arglist__22779);
arglist__22779 = cljs.core.next(arglist__22779);
var b__22026__auto__ = cljs.core.first(arglist__22779);
arglist__22779 = cljs.core.next(arglist__22779);
var c__22027__auto__ = cljs.core.first(arglist__22779);
arglist__22779 = cljs.core.next(arglist__22779);
var d__22028__auto__ = cljs.core.first(arglist__22779);
var more__22029__auto__ = cljs.core.rest(arglist__22779);
return G__22714__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22714.cljs$core$IFn$_invoke$arity$variadic = G__22714__delegate;
return G__22714;
})()
;
mug$domain$stdlib$form22226 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22226__0.call(this);
case 1:
return mug$domain$stdlib$form22226__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22226__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22226__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22780 = null;
if (arguments.length > 4) {
var G__22781__i = 0, G__22781__a = new Array(arguments.length -  4);
while (G__22781__i < G__22781__a.length) {G__22781__a[G__22781__i] = arguments[G__22781__i + 4]; ++G__22781__i;}
G__22780 = new cljs.core.IndexedSeq(G__22781__a,0,null);
}
return mug$domain$stdlib$form22226__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22780);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22226.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22226.cljs$lang$applyTo = mug$domain$stdlib$form22226__5.cljs$lang$applyTo;
mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22226__0;
mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22226__1;
mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22226__2;
mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22226__3;
mug$domain$stdlib$form22226.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22226__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22226;
})()
})();
mug.domain.stdlib.gain = (function (){var signal22246 = (function() {
var G__22782 = null;
var G__22782__1 = (function (level){
return (function (p1__22245_SHARP_){
return (level * p1__22245_SHARP_);
});
});
var G__22782__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__22244_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__22244_SHARP_) : value.call(null,p1__22244_SHARP_)));
});
} else {
return (level * value);
}
});
G__22782 = function(value,level){
switch(arguments.length){
case 1:
return G__22782__1.call(this,value);
case 2:
return G__22782__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22782.cljs$core$IFn$_invoke$arity$1 = G__22782__1;
G__22782.cljs$core$IFn$_invoke$arity$2 = G__22782__2;
return G__22782;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("gain",signal22246);
return (function() {
var mug$domain$stdlib$form22247 = null;
var mug$domain$stdlib$form22247__0 = (function (){
return signal22246.call(null);
});
var mug$domain$stdlib$form22247__1 = (function (G__22253){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22253))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__22253)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22254){
return mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22254,G__22253));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22246.call(null,G__22253);

}
}
});
var mug$domain$stdlib$form22247__2 = (function (G__22255,G__22256){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22255))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__22255)) || (cljs.core.vector_QMARK_(G__22256)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22257){
return mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22257,G__22255),mug.domain.stdlibm.channel(G__22257,G__22256));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22246.call(null,G__22255,G__22256);

}
}
});
var mug$domain$stdlib$form22247__3 = (function (G__22258,G__22259,G__22260){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22258))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__22258)) || (((cljs.core.vector_QMARK_(G__22259)) || (cljs.core.vector_QMARK_(G__22260)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22261){
return mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22261,G__22258),mug.domain.stdlibm.channel(G__22261,G__22259),mug.domain.stdlibm.channel(G__22261,G__22260));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22246.call(null,G__22258,G__22259,G__22260);

}
}
});
var mug$domain$stdlib$form22247__5 = (function() { 
var G__22802__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22802 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22805__i = 0, G__22805__a = new Array(arguments.length -  4);
while (G__22805__i < G__22805__a.length) {G__22805__a[G__22805__i] = arguments[G__22805__i + 4]; ++G__22805__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22805__a,0,null);
} 
return G__22802__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22802.cljs$lang$maxFixedArity = 4;
G__22802.cljs$lang$applyTo = (function (arglist__22806){
var a__22025__auto__ = cljs.core.first(arglist__22806);
arglist__22806 = cljs.core.next(arglist__22806);
var b__22026__auto__ = cljs.core.first(arglist__22806);
arglist__22806 = cljs.core.next(arglist__22806);
var c__22027__auto__ = cljs.core.first(arglist__22806);
arglist__22806 = cljs.core.next(arglist__22806);
var d__22028__auto__ = cljs.core.first(arglist__22806);
var more__22029__auto__ = cljs.core.rest(arglist__22806);
return G__22802__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22802.cljs$core$IFn$_invoke$arity$variadic = G__22802__delegate;
return G__22802;
})()
;
mug$domain$stdlib$form22247 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22247__0.call(this);
case 1:
return mug$domain$stdlib$form22247__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22247__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22247__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22809 = null;
if (arguments.length > 4) {
var G__22810__i = 0, G__22810__a = new Array(arguments.length -  4);
while (G__22810__i < G__22810__a.length) {G__22810__a[G__22810__i] = arguments[G__22810__i + 4]; ++G__22810__i;}
G__22809 = new cljs.core.IndexedSeq(G__22810__a,0,null);
}
return mug$domain$stdlib$form22247__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22809);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22247.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22247.cljs$lang$applyTo = mug$domain$stdlib$form22247__5.cljs$lang$applyTo;
mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22247__0;
mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22247__1;
mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22247__2;
mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22247__3;
mug$domain$stdlib$form22247.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22247__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22247;
})()
})();
mug.domain.stdlib.tanh$ = (function mug$domain$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.domain.stdlib.tanh = (function (){var signal22268 = (function() {
var G__22812 = null;
var G__22812__1 = (function (input){
return (mug.domain.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.domain.stdlib.tanh.call(null,(1),input));
});
var G__22812__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__22812 = function(drive,input){
switch(arguments.length){
case 1:
return G__22812__1.call(this,drive);
case 2:
return G__22812__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22812.cljs$core$IFn$_invoke$arity$1 = G__22812__1;
G__22812.cljs$core$IFn$_invoke$arity$2 = G__22812__2;
return G__22812;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("tanh",signal22268);
return (function() {
var mug$domain$stdlib$form22269 = null;
var mug$domain$stdlib$form22269__0 = (function (){
return signal22268.call(null);
});
var mug$domain$stdlib$form22269__1 = (function (G__22273){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22273))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__22273)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22274){
return mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22274,G__22273));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22268.call(null,G__22273);

}
}
});
var mug$domain$stdlib$form22269__2 = (function (G__22275,G__22276){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22275))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__22275)) || (cljs.core.vector_QMARK_(G__22276)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22277){
return mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22277,G__22275),mug.domain.stdlibm.channel(G__22277,G__22276));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22268.call(null,G__22275,G__22276);

}
}
});
var mug$domain$stdlib$form22269__3 = (function (G__22278,G__22279,G__22280){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22278))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__22278)) || (((cljs.core.vector_QMARK_(G__22279)) || (cljs.core.vector_QMARK_(G__22280)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22281){
return mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22281,G__22278),mug.domain.stdlibm.channel(G__22281,G__22279),mug.domain.stdlibm.channel(G__22281,G__22280));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22268.call(null,G__22278,G__22279,G__22280);

}
}
});
var mug$domain$stdlib$form22269__5 = (function() { 
var G__22824__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22824 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22830__i = 0, G__22830__a = new Array(arguments.length -  4);
while (G__22830__i < G__22830__a.length) {G__22830__a[G__22830__i] = arguments[G__22830__i + 4]; ++G__22830__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22830__a,0,null);
} 
return G__22824__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22824.cljs$lang$maxFixedArity = 4;
G__22824.cljs$lang$applyTo = (function (arglist__22831){
var a__22025__auto__ = cljs.core.first(arglist__22831);
arglist__22831 = cljs.core.next(arglist__22831);
var b__22026__auto__ = cljs.core.first(arglist__22831);
arglist__22831 = cljs.core.next(arglist__22831);
var c__22027__auto__ = cljs.core.first(arglist__22831);
arglist__22831 = cljs.core.next(arglist__22831);
var d__22028__auto__ = cljs.core.first(arglist__22831);
var more__22029__auto__ = cljs.core.rest(arglist__22831);
return G__22824__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22824.cljs$core$IFn$_invoke$arity$variadic = G__22824__delegate;
return G__22824;
})()
;
mug$domain$stdlib$form22269 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22269__0.call(this);
case 1:
return mug$domain$stdlib$form22269__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22269__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22269__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22832 = null;
if (arguments.length > 4) {
var G__22833__i = 0, G__22833__a = new Array(arguments.length -  4);
while (G__22833__i < G__22833__a.length) {G__22833__a[G__22833__i] = arguments[G__22833__i + 4]; ++G__22833__i;}
G__22832 = new cljs.core.IndexedSeq(G__22833__a,0,null);
}
return mug$domain$stdlib$form22269__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22832);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22269.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22269.cljs$lang$applyTo = mug$domain$stdlib$form22269__5.cljs$lang$applyTo;
mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22269__0;
mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22269__1;
mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22269__2;
mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22269__3;
mug$domain$stdlib$form22269.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22269__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22269;
})()
})();
mug.domain.stdlib.combine = (function mug$domain$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__22290 = (fs[(0)]);
return (fexpr__22290.cljs$core$IFn$_invoke$arity$1 ? fexpr__22290.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__22290.call(null,fnt));
})();
while(true){
if((i < n)){
var G__22834 = (i + (1));
var G__22835 = (function (){var G__22294 = acc;
var G__22295 = (function (){var fexpr__22296 = (fs[i]);
return (fexpr__22296.cljs$core$IFn$_invoke$arity$1 ? fexpr__22296.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__22296.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__22294,G__22295) : op.call(null,G__22294,G__22295));
})();
i = G__22834;
acc = G__22835;
continue;
} else {
return acc;
}
break;
}
});
});
mug.domain.stdlib.add = (function (){var signal22299 = (function() { 
var G__22836__delegate = function (opts){
return mug.domain.stdlib.combine((function (p1__22297_SHARP_,p2__22298_SHARP_){
return (p1__22297_SHARP_ + p2__22298_SHARP_);
}),opts);
};
var G__22836 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__22837__i = 0, G__22837__a = new Array(arguments.length -  0);
while (G__22837__i < G__22837__a.length) {G__22837__a[G__22837__i] = arguments[G__22837__i + 0]; ++G__22837__i;}
  opts = new cljs.core.IndexedSeq(G__22837__a,0,null);
} 
return G__22836__delegate.call(this,opts);};
G__22836.cljs$lang$maxFixedArity = 0;
G__22836.cljs$lang$applyTo = (function (arglist__22838){
var opts = cljs.core.seq(arglist__22838);
return G__22836__delegate(opts);
});
G__22836.cljs$core$IFn$_invoke$arity$variadic = G__22836__delegate;
return G__22836;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("add",signal22299);
return (function() {
var mug$domain$stdlib$form22300 = null;
var mug$domain$stdlib$form22300__0 = (function (){
return signal22299.call(null);
});
var mug$domain$stdlib$form22300__1 = (function (G__22312){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22312))){
return mug.domain.stdlibm.built_once("add");
} else {
if(cljs.core.vector_QMARK_(G__22312)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22313){
return mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22313,G__22312));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22299.call(null,G__22312);

}
}
});
var mug$domain$stdlib$form22300__2 = (function (G__22314,G__22315){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22314))){
return mug.domain.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__22314)) || (cljs.core.vector_QMARK_(G__22315)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22316){
return mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22316,G__22314),mug.domain.stdlibm.channel(G__22316,G__22315));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22299.call(null,G__22314,G__22315);

}
}
});
var mug$domain$stdlib$form22300__3 = (function (G__22317,G__22318,G__22319){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22317))){
return mug.domain.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__22317)) || (((cljs.core.vector_QMARK_(G__22318)) || (cljs.core.vector_QMARK_(G__22319)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22320){
return mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22320,G__22317),mug.domain.stdlibm.channel(G__22320,G__22318),mug.domain.stdlibm.channel(G__22320,G__22319));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22299.call(null,G__22317,G__22318,G__22319);

}
}
});
var mug$domain$stdlib$form22300__5 = (function() { 
var G__22852__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22852 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22855__i = 0, G__22855__a = new Array(arguments.length -  4);
while (G__22855__i < G__22855__a.length) {G__22855__a[G__22855__i] = arguments[G__22855__i + 4]; ++G__22855__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22855__a,0,null);
} 
return G__22852__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22852.cljs$lang$maxFixedArity = 4;
G__22852.cljs$lang$applyTo = (function (arglist__22857){
var a__22025__auto__ = cljs.core.first(arglist__22857);
arglist__22857 = cljs.core.next(arglist__22857);
var b__22026__auto__ = cljs.core.first(arglist__22857);
arglist__22857 = cljs.core.next(arglist__22857);
var c__22027__auto__ = cljs.core.first(arglist__22857);
arglist__22857 = cljs.core.next(arglist__22857);
var d__22028__auto__ = cljs.core.first(arglist__22857);
var more__22029__auto__ = cljs.core.rest(arglist__22857);
return G__22852__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22852.cljs$core$IFn$_invoke$arity$variadic = G__22852__delegate;
return G__22852;
})()
;
mug$domain$stdlib$form22300 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22300__0.call(this);
case 1:
return mug$domain$stdlib$form22300__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22300__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22300__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22858 = null;
if (arguments.length > 4) {
var G__22859__i = 0, G__22859__a = new Array(arguments.length -  4);
while (G__22859__i < G__22859__a.length) {G__22859__a[G__22859__i] = arguments[G__22859__i + 4]; ++G__22859__i;}
G__22858 = new cljs.core.IndexedSeq(G__22859__a,0,null);
}
return mug$domain$stdlib$form22300__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22858);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22300.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22300.cljs$lang$applyTo = mug$domain$stdlib$form22300__5.cljs$lang$applyTo;
mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22300__0;
mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22300__1;
mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22300__2;
mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22300__3;
mug$domain$stdlib$form22300.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22300__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22300;
})()
})();
mug.domain.stdlib.mul = (function (){var signal22354 = (function() { 
var G__22860__delegate = function (opts){
return mug.domain.stdlib.combine((function (p1__22352_SHARP_,p2__22353_SHARP_){
return (p1__22352_SHARP_ * p2__22353_SHARP_);
}),opts);
};
var G__22860 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__22861__i = 0, G__22861__a = new Array(arguments.length -  0);
while (G__22861__i < G__22861__a.length) {G__22861__a[G__22861__i] = arguments[G__22861__i + 0]; ++G__22861__i;}
  opts = new cljs.core.IndexedSeq(G__22861__a,0,null);
} 
return G__22860__delegate.call(this,opts);};
G__22860.cljs$lang$maxFixedArity = 0;
G__22860.cljs$lang$applyTo = (function (arglist__22862){
var opts = cljs.core.seq(arglist__22862);
return G__22860__delegate(opts);
});
G__22860.cljs$core$IFn$_invoke$arity$variadic = G__22860__delegate;
return G__22860;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("mul",signal22354);
return (function() {
var mug$domain$stdlib$form22355 = null;
var mug$domain$stdlib$form22355__0 = (function (){
return signal22354.call(null);
});
var mug$domain$stdlib$form22355__1 = (function (G__22357){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22357))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__22357)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22358){
return mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22358,G__22357));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22354.call(null,G__22357);

}
}
});
var mug$domain$stdlib$form22355__2 = (function (G__22359,G__22360){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22359))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__22359)) || (cljs.core.vector_QMARK_(G__22360)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22361){
return mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22361,G__22359),mug.domain.stdlibm.channel(G__22361,G__22360));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22354.call(null,G__22359,G__22360);

}
}
});
var mug$domain$stdlib$form22355__3 = (function (G__22362,G__22363,G__22364){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22362))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__22362)) || (((cljs.core.vector_QMARK_(G__22363)) || (cljs.core.vector_QMARK_(G__22364)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22365){
return mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22365,G__22362),mug.domain.stdlibm.channel(G__22365,G__22363),mug.domain.stdlibm.channel(G__22365,G__22364));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22354.call(null,G__22362,G__22363,G__22364);

}
}
});
var mug$domain$stdlib$form22355__5 = (function() { 
var G__22867__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22867 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22869__i = 0, G__22869__a = new Array(arguments.length -  4);
while (G__22869__i < G__22869__a.length) {G__22869__a[G__22869__i] = arguments[G__22869__i + 4]; ++G__22869__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22869__a,0,null);
} 
return G__22867__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22867.cljs$lang$maxFixedArity = 4;
G__22867.cljs$lang$applyTo = (function (arglist__22870){
var a__22025__auto__ = cljs.core.first(arglist__22870);
arglist__22870 = cljs.core.next(arglist__22870);
var b__22026__auto__ = cljs.core.first(arglist__22870);
arglist__22870 = cljs.core.next(arglist__22870);
var c__22027__auto__ = cljs.core.first(arglist__22870);
arglist__22870 = cljs.core.next(arglist__22870);
var d__22028__auto__ = cljs.core.first(arglist__22870);
var more__22029__auto__ = cljs.core.rest(arglist__22870);
return G__22867__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22867.cljs$core$IFn$_invoke$arity$variadic = G__22867__delegate;
return G__22867;
})()
;
mug$domain$stdlib$form22355 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22355__0.call(this);
case 1:
return mug$domain$stdlib$form22355__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22355__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22355__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22872 = null;
if (arguments.length > 4) {
var G__22873__i = 0, G__22873__a = new Array(arguments.length -  4);
while (G__22873__i < G__22873__a.length) {G__22873__a[G__22873__i] = arguments[G__22873__i + 4]; ++G__22873__i;}
G__22872 = new cljs.core.IndexedSeq(G__22873__a,0,null);
}
return mug$domain$stdlib$form22355__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22872);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22355.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22355.cljs$lang$applyTo = mug$domain$stdlib$form22355__5.cljs$lang$applyTo;
mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22355__0;
mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22355__1;
mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22355__2;
mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22355__3;
mug$domain$stdlib$form22355.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22355__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22355;
})()
})();
mug.domain.stdlib.stereo = (function mug$domain$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.domain.stdlib.mono = (function mug$domain$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__22406 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22406,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22406,(1),null);
return (function (fnt){
return (((left.cljs$core$IFn$_invoke$arity$1 ? left.cljs$core$IFn$_invoke$arity$1(fnt) : left.call(null,fnt)) + (right.cljs$core$IFn$_invoke$arity$1 ? right.cljs$core$IFn$_invoke$arity$1(fnt) : right.call(null,fnt))) / (2));
});
} else {
return signal;
}
});
mug.domain.stdlib.angle = (function mug$domain$stdlib$angle(position,fnt){
return ((((cljs.core.fn_QMARK_(position))?(position.cljs$core$IFn$_invoke$arity$1 ? position.cljs$core$IFn$_invoke$arity$1(fnt) : position.call(null,fnt)):position) + (1)) * (Math.PI / (4)));
});
mug.domain.stdlib.pan = (function mug$domain$stdlib$pan(signal,position){
var vec__22420 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22420,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22420,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (fnt){
return ((left.cljs$core$IFn$_invoke$arity$1 ? left.cljs$core$IFn$_invoke$arity$1(fnt) : left.call(null,fnt)) * Math.cos(mug.domain.stdlib.angle(position,fnt)));
}),(function (fnt){
return ((right.cljs$core$IFn$_invoke$arity$1 ? right.cljs$core$IFn$_invoke$arity$1(fnt) : right.call(null,fnt)) * Math.sin(mug.domain.stdlib.angle(position,fnt)));
})], null);
});
mug.domain.stdlib.seq$ = (function mug$domain$stdlib$seq$(len,freqs,cums,total,oscs,fnt){
var t = mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(fnt));
var n = cljs.core.count(freqs);
var loop = Math.floor((t / (n * len)));
var i = cljs.core.mod(Math.floor((t / len)),n);
var f = (freqs.cljs$core$IFn$_invoke$arity$1 ? freqs.cljs$core$IFn$_invoke$arity$1(i) : freqs.call(null,i));
if((f > (0))){
var cycles = (((loop * total) + (cums.cljs$core$IFn$_invoke$arity$1 ? cums.cljs$core$IFn$_invoke$arity$1(i) : cums.call(null,i))) + (f * (t - (len * ((loop * n) + i)))));
var G__22443 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.domain.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__22442 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__22442.cljs$core$IFn$_invoke$arity$1 ? fexpr__22442.cljs$core$IFn$_invoke$arity$1(G__22443) : fexpr__22442.call(null,G__22443));
} else {
return (0);
}
});
mug.domain.stdlib.hold = (function mug$domain$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__22445_SHARP_,p2__22444_SHARP_){
if((!((p2__22444_SHARP_ == null)))){
return p2__22444_SHARP_;
} else {
return p1__22445_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.domain.stdlib.seq = (function mug$domain$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___22879 = arguments.length;
var i__5898__auto___22880 = (0);
while(true){
if((i__5898__auto___22880 < len__5897__auto___22879)){
args__5903__auto__.push((arguments[i__5898__auto___22880]));

var G__22881 = (i__5898__auto___22880 + (1));
i__5898__auto___22880 = G__22881;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.domain.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.domain.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__22446_SHARP_){
var or__5162__auto__ = p1__22446_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.domain.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22447_SHARP_){
return (p1__22447_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__22448_SHARP_){
if((p1__22448_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__22448_SHARP_,args);
} else {
return null;
}
}),freqs);
return (function (fnt){
return mug.domain.stdlib.seq$(len,freqs,cums,total,oscs,fnt);
});
}));

(mug.domain.stdlib.seq.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.domain.stdlib.seq.cljs$lang$applyTo = (function (seq22449){
var G__22450 = cljs.core.first(seq22449);
var seq22449__$1 = cljs.core.next(seq22449);
var G__22451 = cljs.core.first(seq22449__$1);
var seq22449__$2 = cljs.core.next(seq22449__$1);
var G__22452 = cljs.core.first(seq22449__$2);
var seq22449__$3 = cljs.core.next(seq22449__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__22450,G__22451,G__22452,seq22449__$3);
}));

mug.domain.stdlib.gate_on_QMARK_ = (function mug$domain$stdlib$gate_on_QMARK_(x){
var and__5160__auto__ = x;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(x,(0));
} else {
return and__5160__auto__;
}
});
mug.domain.stdlib.gate_edges = (function mug$domain$stdlib$gate_edges(len,on_QMARK_,width,t){
var n = cljs.core.count(on_QMARK_);
var i = Math.floor((t / len));
var stop = cljs.core.max.cljs$core$IFn$_invoke$arity$2((-1),(i - n));
var k = (function (){var k = i;
while(true){
if((k <= stop)){
return null;
} else {
if(cljs.core.truth_((function (){var G__22469 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__22469) : on_QMARK_.call(null,G__22469));
})())){
return k;
} else {
var G__22892 = (k - (1));
k = G__22892;
continue;

}
}
break;
}
})();
if(cljs.core.truth_(k)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(k * len),((k + width) * len)], null);
} else {
return null;
}
});
mug.domain.stdlib.gate$ = (function mug$domain$stdlib$gate$(edges,fnt){
var t = mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(fnt));
var vec__22481 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22481,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22481,(1),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = off;
if(cljs.core.truth_(and__5160__auto__)){
return (t < off);
} else {
return and__5160__auto__;
}
})())){
return (1);
} else {
return (0);
}
});
mug.domain.stdlib.gate = (function mug$domain$stdlib$gate(var_args){
var G__22486 = arguments.length;
switch (G__22486) {
case 3:
return mug.domain.stdlib.gate.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 2:
return mug.domain.stdlib.gate.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(mug.domain.stdlib.gate.cljs$core$IFn$_invoke$arity$3 = (function (len,pattern,width){
var edges = cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.domain.stdlib.gate_edges,len,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlib.gate_on_QMARK_,pattern),width);
return cljs.core.with_meta(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlib.gate$,edges),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"edges","edges",-694791395),edges], null));
}));

(mug.domain.stdlib.gate.cljs$core$IFn$_invoke$arity$2 = (function (len,pattern){
return mug.domain.stdlib.gate.cljs$core$IFn$_invoke$arity$3(len,pattern,0.5);
}));

(mug.domain.stdlib.gate.cljs$lang$maxFixedArity = 3);

mug.domain.stdlib.attack_decay = (function mug$domain$stdlib$attack_decay(a,d,s,l0,x){
if((x < a)){
return (l0 + (((1) - l0) * (x / a)));
} else {
if((x < (a + d))){
return ((1) - (((1) - s) * ((x - a) / d)));
} else {
return s;

}
}
});
mug.domain.stdlib.adsr_level = (function mug$domain$stdlib$adsr_level(edges,a,d,s,r,depth,t){
var temp__5823__auto__ = (((depth > (0)))?(edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t)):null);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__22500 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22500,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22500,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__22503 = edges;
var G__22504 = a;
var G__22505 = d;
var G__22506 = s;
var G__22507 = r;
var G__22508 = (depth - (1));
var G__22509 = (on - 1.0E-9);
return (mug.domain.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.domain.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__22503,G__22504,G__22505,G__22506,G__22507,G__22508,G__22509) : mug.domain.stdlib.adsr_level.call(null,G__22503,G__22504,G__22505,G__22506,G__22507,G__22508,G__22509));
})():(0));
if((t < off)){
return mug.domain.stdlib.attack_decay(a,d,s,l0,x);
} else {
return (mug.domain.stdlib.attack_decay(a,d,s,l0,x) * (((r > (0)))?cljs.core.max.cljs$core$IFn$_invoke$arity$2((0),((1) - ((t - off) / r))):(0)));
}
} else {
return (0);
}
});
mug.domain.stdlib.adsr = (function (){var signal22511 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__22510_SHARP_){
return mug.domain.stdlib.adsr_level(edges,a,d,s,r,(16),mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(p1__22510_SHARP_)));
});
});
var general__22024__auto__ = mug.domain.stdlibm.signal_form("adsr",signal22511);
return (function() {
var mug$domain$stdlib$form22512 = null;
var mug$domain$stdlib$form22512__0 = (function (){
return signal22511.call(null);
});
var mug$domain$stdlib$form22512__1 = (function (G__22516){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22516))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__22516)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22517){
return mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22517,G__22516));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22511.call(null,G__22516);

}
}
});
var mug$domain$stdlib$form22512__2 = (function (G__22518,G__22519){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22518))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__22518)) || (cljs.core.vector_QMARK_(G__22519)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22520){
return mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22520,G__22518),mug.domain.stdlibm.channel(G__22520,G__22519));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22511.call(null,G__22518,G__22519);

}
}
});
var mug$domain$stdlib$form22512__3 = (function (G__22521,G__22522,G__22523){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22521))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__22521)) || (((cljs.core.vector_QMARK_(G__22522)) || (cljs.core.vector_QMARK_(G__22523)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22524){
return mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22524,G__22521),mug.domain.stdlibm.channel(G__22524,G__22522),mug.domain.stdlibm.channel(G__22524,G__22523));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22511.call(null,G__22521,G__22522,G__22523);

}
}
});
var mug$domain$stdlib$form22512__5 = (function() { 
var G__22904__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22904 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22907__i = 0, G__22907__a = new Array(arguments.length -  4);
while (G__22907__i < G__22907__a.length) {G__22907__a[G__22907__i] = arguments[G__22907__i + 4]; ++G__22907__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22907__a,0,null);
} 
return G__22904__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22904.cljs$lang$maxFixedArity = 4;
G__22904.cljs$lang$applyTo = (function (arglist__22908){
var a__22025__auto__ = cljs.core.first(arglist__22908);
arglist__22908 = cljs.core.next(arglist__22908);
var b__22026__auto__ = cljs.core.first(arglist__22908);
arglist__22908 = cljs.core.next(arglist__22908);
var c__22027__auto__ = cljs.core.first(arglist__22908);
arglist__22908 = cljs.core.next(arglist__22908);
var d__22028__auto__ = cljs.core.first(arglist__22908);
var more__22029__auto__ = cljs.core.rest(arglist__22908);
return G__22904__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22904.cljs$core$IFn$_invoke$arity$variadic = G__22904__delegate;
return G__22904;
})()
;
mug$domain$stdlib$form22512 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22512__0.call(this);
case 1:
return mug$domain$stdlib$form22512__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22512__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22512__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22910 = null;
if (arguments.length > 4) {
var G__22911__i = 0, G__22911__a = new Array(arguments.length -  4);
while (G__22911__i < G__22911__a.length) {G__22911__a[G__22911__i] = arguments[G__22911__i + 4]; ++G__22911__i;}
G__22910 = new cljs.core.IndexedSeq(G__22911__a,0,null);
}
return mug$domain$stdlib$form22512__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22910);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22512.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22512.cljs$lang$applyTo = mug$domain$stdlib$form22512__5.cljs$lang$applyTo;
mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22512__0;
mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22512__1;
mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22512__2;
mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22512__3;
mug$domain$stdlib$form22512.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22512__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22512;
})()
})();
mug.domain.stdlib.svf_block = 0.05;
mug.domain.stdlib.svf_nepers = (20);
mug.domain.stdlib.svf_max_warm = (2);
mug.domain.stdlib.svf_kept = (48);
mug.domain.stdlib.fnt_at = (function mug$domain$stdlib$fnt_at(x){
return cljs.core.with_meta((function (){
return x;
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
});
mug.domain.stdlib.svf_g = (function mug$domain$stdlib$svf_g(r,fc){
return Math.tan(((Math.PI * cljs.core.min.cljs$core$IFn$_invoke$arity$2((0.49 * r),cljs.core.max.cljs$core$IFn$_invoke$arity$2((1),fc))) / r));
});
mug.domain.stdlib.svf_k = (function mug$domain$stdlib$svf_k(q){
return ((1) / cljs.core.max.cljs$core$IFn$_invoke$arity$2(0.01,q));
});
mug.domain.stdlib.svf_decay = (function mug$domain$stdlib$svf_decay(g,k){
if((k < (2))){
return (0.5 * Math.log(((((1) + (g * k)) + (g * g)) / (((1) - (g * k)) + (g * g)))));
} else {
var p = (((- k) + Math.sqrt(((k * k) - (4)))) / (2));
return (- Math.log(Math.abs((((1) + (g * p)) / ((1) - (g * p))))));
}
});
mug.domain.stdlib.svf_run = (function mug$domain$stdlib$svf_run(high_QMARK_,xs,gs,ks,from,to,dir,st,out){
var i = from;
var ic1 = (st[(0)]);
var ic2 = (st[(1)]);
while(true){
if((i === to)){
(st[(0)] = ic1);

return (st[(1)] = ic2);
} else {
var g = (gs[i]);
var k = (ks[i]);
var v0 = (xs[i]);
var a1 = ((1) / ((1) + (g * (g + k))));
var a2 = (g * a1);
var a3 = (g * a2);
var v3 = (v0 - ic2);
var v1 = ((a1 * ic1) + (a2 * v3));
var v2 = ((ic2 + (a2 * ic1)) + (a3 * v3));
if(cljs.core.truth_(out)){
(out[i] = (cljs.core.truth_(high_QMARK_)?((v0 - (k * v1)) - v2):v2));
} else {
}

var G__22925 = (i + dir);
var G__22926 = (((2) * v1) - ic1);
var G__22927 = (((2) * v2) - ic2);
i = G__22925;
ic1 = G__22926;
ic2 = G__22927;
continue;
}
break;
}
});
mug.domain.stdlib.svf = (function mug$domain$stdlib$svf(mode,cutoff,q,input){
var r = cljs.core.deref(mug.domain.stdlib.rate);
var b = Math.round((r * mug.domain.stdlib.svf_block));
var cap = Math.round((r * mug.domain.stdlib.svf_max_warm));
var high_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"high","high",2027297808));
var const_QMARK_ = (!(((cljs.core.fn_QMARK_(cutoff)) || (cljs.core.fn_QMARK_(q)))));
var g0 = ((const_QMARK_)?mug.domain.stdlib.svf_g(r,cutoff):null);
var k0 = ((const_QMARK_)?mug.domain.stdlib.svf_k(q):null);
var d0 = ((const_QMARK_)?mug.domain.stdlib.svf_decay(g0,k0):null);
var sample_BANG_ = (function (xs,gs,ks,i,x){
var f = mug.domain.stdlib.fnt_at(x);
(xs[i] = (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(f) : input.call(null,f)));

(gs[i] = ((const_QMARK_)?g0:mug.domain.stdlib.svf_g(r,mug.domain.stdlib.value(cutoff,f))));

return (ks[i] = ((const_QMARK_)?k0:mug.domain.stdlib.svf_k(mug.domain.stdlib.value(q,f))));
});
var blocks = (new Map());
var wx = (new Float64Array(cap));
var wg = (new Float64Array(cap));
var wk = (new Float64Array(cap));
var st = (new Float64Array((2)));
var warm_BANG_ = (function (start){
var i = (0);
var acc = (0);
while(true){
var x = ((start - i) - (1));
if((((acc >= mug.domain.stdlib.svf_nepers)) || ((((i >= cap)) || ((((start >= (0))) && ((x < (0))))))))){
return i;
} else {
var j = Math.floor((x / b));
var o = (x - (j * b));
var temp__5823__auto___22933 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___22933)){
var prev_22934 = temp__5823__auto___22933;
(wx[i] = (prev_22934.xs[o]));

(wg[i] = (prev_22934.gs[o]));

(wk[i] = (prev_22934.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__22935 = (i + (1));
var G__22936 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.domain.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__22935;
acc = G__22936;
continue;
}
break;
}
});
var compute_BANG_ = (function (j){
var start = (j * b);
var xs = (new Float64Array(b));
var gs = (new Float64Array(b));
var ks = (new Float64Array(b));
var out = (new Float64Array(b));
var n__5762__auto___22938 = b;
var i_22939 = (0);
while(true){
if((i_22939 < n__5762__auto___22938)){
sample_BANG_(xs,gs,ks,i_22939,(start + i_22939));

var G__22942 = (i_22939 + (1));
i_22939 = G__22942;
continue;
} else {
}
break;
}

var w_22943 = warm_BANG_(start);
st.fill((0));

mug.domain.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_22943 - (1)),(-1),(-1),st,null);

mug.domain.stdlib.svf_run(high_QMARK_,xs,gs,ks,(0),b,(1),st,out);

var block = ({"xs": xs, "gs": gs, "ks": ks, "out": out});
blocks.set(j,block);

if((blocks.size > mug.domain.stdlib.svf_kept)){
blocks.delete(blocks.keys().next().value);
} else {
}

return block;
});
return (function (fnt){
var t = Math.floor(mug.domain.stdlib.unwrap(fnt));
var j = Math.floor((t / b));
var block = (function (){var or__5162__auto__ = blocks.get(j);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return compute_BANG_(j);
}
})();
return (block.out[(t - (j * b))]);
});
});
mug.domain.stdlib.lpf = (function (){var signal22540 = (function() {
var G__22946 = null;
var G__22946__2 = (function (cutoff,input){
return (mug.domain.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.domain.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__22946__3 = (function (cutoff,q,input){
return mug.domain.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__22946 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22946__2.call(this,cutoff,q);
case 3:
return G__22946__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22946.cljs$core$IFn$_invoke$arity$2 = G__22946__2;
G__22946.cljs$core$IFn$_invoke$arity$3 = G__22946__3;
return G__22946;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("lpf",signal22540);
return (function() {
var mug$domain$stdlib$form22541 = null;
var mug$domain$stdlib$form22541__0 = (function (){
return signal22540.call(null);
});
var mug$domain$stdlib$form22541__1 = (function (G__22543){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22543))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(cljs.core.vector_QMARK_(G__22543)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22544){
return mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22544,G__22543));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22540.call(null,G__22543);

}
}
});
var mug$domain$stdlib$form22541__2 = (function (G__22545,G__22546){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22545))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__22545)) || (cljs.core.vector_QMARK_(G__22546)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22547){
return mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22547,G__22545),mug.domain.stdlibm.channel(G__22547,G__22546));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22540.call(null,G__22545,G__22546);

}
}
});
var mug$domain$stdlib$form22541__3 = (function (G__22548,G__22549,G__22550){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22548))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__22548)) || (((cljs.core.vector_QMARK_(G__22549)) || (cljs.core.vector_QMARK_(G__22550)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22551){
return mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22551,G__22548),mug.domain.stdlibm.channel(G__22551,G__22549),mug.domain.stdlibm.channel(G__22551,G__22550));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22540.call(null,G__22548,G__22549,G__22550);

}
}
});
var mug$domain$stdlib$form22541__5 = (function() { 
var G__22959__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22959 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22961__i = 0, G__22961__a = new Array(arguments.length -  4);
while (G__22961__i < G__22961__a.length) {G__22961__a[G__22961__i] = arguments[G__22961__i + 4]; ++G__22961__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22961__a,0,null);
} 
return G__22959__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22959.cljs$lang$maxFixedArity = 4;
G__22959.cljs$lang$applyTo = (function (arglist__22962){
var a__22025__auto__ = cljs.core.first(arglist__22962);
arglist__22962 = cljs.core.next(arglist__22962);
var b__22026__auto__ = cljs.core.first(arglist__22962);
arglist__22962 = cljs.core.next(arglist__22962);
var c__22027__auto__ = cljs.core.first(arglist__22962);
arglist__22962 = cljs.core.next(arglist__22962);
var d__22028__auto__ = cljs.core.first(arglist__22962);
var more__22029__auto__ = cljs.core.rest(arglist__22962);
return G__22959__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22959.cljs$core$IFn$_invoke$arity$variadic = G__22959__delegate;
return G__22959;
})()
;
mug$domain$stdlib$form22541 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22541__0.call(this);
case 1:
return mug$domain$stdlib$form22541__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22541__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22541__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__22964 = null;
if (arguments.length > 4) {
var G__22965__i = 0, G__22965__a = new Array(arguments.length -  4);
while (G__22965__i < G__22965__a.length) {G__22965__a[G__22965__i] = arguments[G__22965__i + 4]; ++G__22965__i;}
G__22964 = new cljs.core.IndexedSeq(G__22965__a,0,null);
}
return mug$domain$stdlib$form22541__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__22964);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22541.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22541.cljs$lang$applyTo = mug$domain$stdlib$form22541__5.cljs$lang$applyTo;
mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22541__0;
mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22541__1;
mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22541__2;
mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22541__3;
mug$domain$stdlib$form22541.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22541__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22541;
})()
})();
mug.domain.stdlib.hpf = (function (){var signal22558 = (function() {
var G__22975 = null;
var G__22975__2 = (function (cutoff,input){
return (mug.domain.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.domain.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__22975__3 = (function (cutoff,q,input){
return mug.domain.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__22975 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22975__2.call(this,cutoff,q);
case 3:
return G__22975__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22975.cljs$core$IFn$_invoke$arity$2 = G__22975__2;
G__22975.cljs$core$IFn$_invoke$arity$3 = G__22975__3;
return G__22975;
})()
;
var general__22024__auto__ = mug.domain.stdlibm.signal_form("hpf",signal22558);
return (function() {
var mug$domain$stdlib$form22559 = null;
var mug$domain$stdlib$form22559__0 = (function (){
return signal22558.call(null);
});
var mug$domain$stdlib$form22559__1 = (function (G__22569){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22569))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__22569)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22570){
return mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22570,G__22569));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22558.call(null,G__22569);

}
}
});
var mug$domain$stdlib$form22559__2 = (function (G__22571,G__22572){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22571))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__22571)) || (cljs.core.vector_QMARK_(G__22572)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22573){
return mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22573,G__22571),mug.domain.stdlibm.channel(G__22573,G__22572));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22558.call(null,G__22571,G__22572);

}
}
});
var mug$domain$stdlib$form22559__3 = (function (G__22574,G__22575,G__22576){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22574))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__22574)) || (((cljs.core.vector_QMARK_(G__22575)) || (cljs.core.vector_QMARK_(G__22576)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22577){
return mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22577,G__22574),mug.domain.stdlibm.channel(G__22577,G__22575),mug.domain.stdlibm.channel(G__22577,G__22576));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22558.call(null,G__22574,G__22575,G__22576);

}
}
});
var mug$domain$stdlib$form22559__5 = (function() { 
var G__22990__delegate = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22024__auto__,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22029__auto__], 0));
};
var G__22990 = function (a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = null;
if (arguments.length > 4) {
var G__22991__i = 0, G__22991__a = new Array(arguments.length -  4);
while (G__22991__i < G__22991__a.length) {G__22991__a[G__22991__i] = arguments[G__22991__i + 4]; ++G__22991__i;}
  more__22029__auto__ = new cljs.core.IndexedSeq(G__22991__a,0,null);
} 
return G__22990__delegate.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);};
G__22990.cljs$lang$maxFixedArity = 4;
G__22990.cljs$lang$applyTo = (function (arglist__23001){
var a__22025__auto__ = cljs.core.first(arglist__23001);
arglist__23001 = cljs.core.next(arglist__23001);
var b__22026__auto__ = cljs.core.first(arglist__23001);
arglist__23001 = cljs.core.next(arglist__23001);
var c__22027__auto__ = cljs.core.first(arglist__23001);
arglist__23001 = cljs.core.next(arglist__23001);
var d__22028__auto__ = cljs.core.first(arglist__23001);
var more__22029__auto__ = cljs.core.rest(arglist__23001);
return G__22990__delegate(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,more__22029__auto__);
});
G__22990.cljs$core$IFn$_invoke$arity$variadic = G__22990__delegate;
return G__22990;
})()
;
mug$domain$stdlib$form22559 = function(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__,var_args){
var more__22029__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22559__0.call(this);
case 1:
return mug$domain$stdlib$form22559__1.call(this,a__22025__auto__);
case 2:
return mug$domain$stdlib$form22559__2.call(this,a__22025__auto__,b__22026__auto__);
case 3:
return mug$domain$stdlib$form22559__3.call(this,a__22025__auto__,b__22026__auto__,c__22027__auto__);
default:
var G__23002 = null;
if (arguments.length > 4) {
var G__23003__i = 0, G__23003__a = new Array(arguments.length -  4);
while (G__23003__i < G__23003__a.length) {G__23003__a[G__23003__i] = arguments[G__23003__i + 4]; ++G__23003__i;}
G__23002 = new cljs.core.IndexedSeq(G__23003__a,0,null);
}
return mug$domain$stdlib$form22559__5.cljs$core$IFn$_invoke$arity$variadic(a__22025__auto__,b__22026__auto__,c__22027__auto__,d__22028__auto__, G__23002);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22559.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22559.cljs$lang$applyTo = mug$domain$stdlib$form22559__5.cljs$lang$applyTo;
mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22559__0;
mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22559__1;
mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22559__2;
mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22559__3;
mug$domain$stdlib$form22559.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22559__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22559;
})()
})();
