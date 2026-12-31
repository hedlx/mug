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
mug.domain.stdlib.sine = (function (){var signal22228 = (function() {
var G__22818 = null;
var G__22818__1 = (function (freq){
return (mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.sine.call(null,freq,(0)));
});
var G__22818__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.sine$,freq,shift);
});
G__22818 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22818__1.call(this,freq);
case 2:
return G__22818__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22818.cljs$core$IFn$_invoke$arity$1 = G__22818__1;
G__22818.cljs$core$IFn$_invoke$arity$2 = G__22818__2;
return G__22818;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("sine",signal22228);
return (function() {
var mug$domain$stdlib$form22229 = null;
var mug$domain$stdlib$form22229__0 = (function (){
return signal22228.call(null);
});
var mug$domain$stdlib$form22229__1 = (function (G__22231){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22231))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(cljs.core.vector_QMARK_(G__22231)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22232){
return mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22232,G__22231));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22228.call(null,G__22231);

}
}
});
var mug$domain$stdlib$form22229__2 = (function (G__22233,G__22234){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22233))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__22233)) || (cljs.core.vector_QMARK_(G__22234)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22235){
return mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22235,G__22233),mug.domain.stdlibm.channel(G__22235,G__22234));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22228.call(null,G__22233,G__22234);

}
}
});
var mug$domain$stdlib$form22229__3 = (function (G__22236,G__22237,G__22238){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22236))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__22236)) || (((cljs.core.vector_QMARK_(G__22237)) || (cljs.core.vector_QMARK_(G__22238)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22239){
return mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22239,G__22236),mug.domain.stdlibm.channel(G__22239,G__22237),mug.domain.stdlibm.channel(G__22239,G__22238));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22228.call(null,G__22236,G__22237,G__22238);

}
}
});
var mug$domain$stdlib$form22229__5 = (function() { 
var G__22819__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22819 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22820__i = 0, G__22820__a = new Array(arguments.length -  4);
while (G__22820__i < G__22820__a.length) {G__22820__a[G__22820__i] = arguments[G__22820__i + 4]; ++G__22820__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22820__a,0,null);
} 
return G__22819__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22819.cljs$lang$maxFixedArity = 4;
G__22819.cljs$lang$applyTo = (function (arglist__22821){
var a__22144__auto__ = cljs.core.first(arglist__22821);
arglist__22821 = cljs.core.next(arglist__22821);
var b__22145__auto__ = cljs.core.first(arglist__22821);
arglist__22821 = cljs.core.next(arglist__22821);
var c__22146__auto__ = cljs.core.first(arglist__22821);
arglist__22821 = cljs.core.next(arglist__22821);
var d__22147__auto__ = cljs.core.first(arglist__22821);
var more__22148__auto__ = cljs.core.rest(arglist__22821);
return G__22819__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22819.cljs$core$IFn$_invoke$arity$variadic = G__22819__delegate;
return G__22819;
})()
;
mug$domain$stdlib$form22229 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22229__0.call(this);
case 1:
return mug$domain$stdlib$form22229__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22229__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22229__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22822 = null;
if (arguments.length > 4) {
var G__22823__i = 0, G__22823__a = new Array(arguments.length -  4);
while (G__22823__i < G__22823__a.length) {G__22823__a[G__22823__i] = arguments[G__22823__i + 4]; ++G__22823__i;}
G__22822 = new cljs.core.IndexedSeq(G__22823__a,0,null);
}
return mug$domain$stdlib$form22229__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22822);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22229.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22229.cljs$lang$applyTo = mug$domain$stdlib$form22229__5.cljs$lang$applyTo;
mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22229__0;
mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22229__1;
mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22229__2;
mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22229__3;
mug$domain$stdlib$form22229.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22229__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22229;
})()
})();
mug.domain.stdlib.saw$ = (function mug$domain$stdlib$saw$(freq,shift,fnt){
var c = mug.domain.stdlib.cycles(freq,shift,fnt);
return ((c - Math.trunc((0.5 + c))) * (2));
});
mug.domain.stdlib.saw = (function (){var signal22254 = (function() {
var G__22824 = null;
var G__22824__1 = (function (freq){
return (mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.saw.call(null,freq,(0)));
});
var G__22824__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.saw$,freq,shift);
});
G__22824 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22824__1.call(this,freq);
case 2:
return G__22824__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22824.cljs$core$IFn$_invoke$arity$1 = G__22824__1;
G__22824.cljs$core$IFn$_invoke$arity$2 = G__22824__2;
return G__22824;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("saw",signal22254);
return (function() {
var mug$domain$stdlib$form22255 = null;
var mug$domain$stdlib$form22255__0 = (function (){
return signal22254.call(null);
});
var mug$domain$stdlib$form22255__1 = (function (G__22257){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22257))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(cljs.core.vector_QMARK_(G__22257)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22258){
return mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22258,G__22257));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22254.call(null,G__22257);

}
}
});
var mug$domain$stdlib$form22255__2 = (function (G__22259,G__22260){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22259))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__22259)) || (cljs.core.vector_QMARK_(G__22260)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22261){
return mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22261,G__22259),mug.domain.stdlibm.channel(G__22261,G__22260));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22254.call(null,G__22259,G__22260);

}
}
});
var mug$domain$stdlib$form22255__3 = (function (G__22262,G__22263,G__22264){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22262))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__22262)) || (((cljs.core.vector_QMARK_(G__22263)) || (cljs.core.vector_QMARK_(G__22264)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22265){
return mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22265,G__22262),mug.domain.stdlibm.channel(G__22265,G__22263),mug.domain.stdlibm.channel(G__22265,G__22264));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22254.call(null,G__22262,G__22263,G__22264);

}
}
});
var mug$domain$stdlib$form22255__5 = (function() { 
var G__22826__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22826 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22827__i = 0, G__22827__a = new Array(arguments.length -  4);
while (G__22827__i < G__22827__a.length) {G__22827__a[G__22827__i] = arguments[G__22827__i + 4]; ++G__22827__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22827__a,0,null);
} 
return G__22826__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22826.cljs$lang$maxFixedArity = 4;
G__22826.cljs$lang$applyTo = (function (arglist__22828){
var a__22144__auto__ = cljs.core.first(arglist__22828);
arglist__22828 = cljs.core.next(arglist__22828);
var b__22145__auto__ = cljs.core.first(arglist__22828);
arglist__22828 = cljs.core.next(arglist__22828);
var c__22146__auto__ = cljs.core.first(arglist__22828);
arglist__22828 = cljs.core.next(arglist__22828);
var d__22147__auto__ = cljs.core.first(arglist__22828);
var more__22148__auto__ = cljs.core.rest(arglist__22828);
return G__22826__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22826.cljs$core$IFn$_invoke$arity$variadic = G__22826__delegate;
return G__22826;
})()
;
mug$domain$stdlib$form22255 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22255__0.call(this);
case 1:
return mug$domain$stdlib$form22255__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22255__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22255__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22832 = null;
if (arguments.length > 4) {
var G__22833__i = 0, G__22833__a = new Array(arguments.length -  4);
while (G__22833__i < G__22833__a.length) {G__22833__a[G__22833__i] = arguments[G__22833__i + 4]; ++G__22833__i;}
G__22832 = new cljs.core.IndexedSeq(G__22833__a,0,null);
}
return mug$domain$stdlib$form22255__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22832);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22255.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22255.cljs$lang$applyTo = mug$domain$stdlib$form22255__5.cljs$lang$applyTo;
mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22255__0;
mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22255__1;
mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22255__2;
mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22255__3;
mug$domain$stdlib$form22255.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22255__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22255;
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
mug.domain.stdlib.pulse = (function (){var signal22266 = (function() {
var G__22834 = null;
var G__22834__2 = (function (freq,width){
return (mug.domain.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.domain.stdlib.pulse.call(null,freq,width,(0)));
});
var G__22834__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.domain.stdlib.pulse$,freq,width,shift);
});
G__22834 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__22834__2.call(this,freq,width);
case 3:
return G__22834__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22834.cljs$core$IFn$_invoke$arity$2 = G__22834__2;
G__22834.cljs$core$IFn$_invoke$arity$3 = G__22834__3;
return G__22834;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("pulse",signal22266);
return (function() {
var mug$domain$stdlib$form22267 = null;
var mug$domain$stdlib$form22267__0 = (function (){
return signal22266.call(null);
});
var mug$domain$stdlib$form22267__1 = (function (G__22269){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22269))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(cljs.core.vector_QMARK_(G__22269)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22270){
return mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22270,G__22269));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22266.call(null,G__22269);

}
}
});
var mug$domain$stdlib$form22267__2 = (function (G__22271,G__22272){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22271))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__22271)) || (cljs.core.vector_QMARK_(G__22272)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22273){
return mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22273,G__22271),mug.domain.stdlibm.channel(G__22273,G__22272));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22266.call(null,G__22271,G__22272);

}
}
});
var mug$domain$stdlib$form22267__3 = (function (G__22274,G__22275,G__22276){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22274))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__22274)) || (((cljs.core.vector_QMARK_(G__22275)) || (cljs.core.vector_QMARK_(G__22276)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22277){
return mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22277,G__22274),mug.domain.stdlibm.channel(G__22277,G__22275),mug.domain.stdlibm.channel(G__22277,G__22276));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22266.call(null,G__22274,G__22275,G__22276);

}
}
});
var mug$domain$stdlib$form22267__5 = (function() { 
var G__22835__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22835 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22836__i = 0, G__22836__a = new Array(arguments.length -  4);
while (G__22836__i < G__22836__a.length) {G__22836__a[G__22836__i] = arguments[G__22836__i + 4]; ++G__22836__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22836__a,0,null);
} 
return G__22835__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22835.cljs$lang$maxFixedArity = 4;
G__22835.cljs$lang$applyTo = (function (arglist__22837){
var a__22144__auto__ = cljs.core.first(arglist__22837);
arglist__22837 = cljs.core.next(arglist__22837);
var b__22145__auto__ = cljs.core.first(arglist__22837);
arglist__22837 = cljs.core.next(arglist__22837);
var c__22146__auto__ = cljs.core.first(arglist__22837);
arglist__22837 = cljs.core.next(arglist__22837);
var d__22147__auto__ = cljs.core.first(arglist__22837);
var more__22148__auto__ = cljs.core.rest(arglist__22837);
return G__22835__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22835.cljs$core$IFn$_invoke$arity$variadic = G__22835__delegate;
return G__22835;
})()
;
mug$domain$stdlib$form22267 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22267__0.call(this);
case 1:
return mug$domain$stdlib$form22267__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22267__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22267__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22838 = null;
if (arguments.length > 4) {
var G__22839__i = 0, G__22839__a = new Array(arguments.length -  4);
while (G__22839__i < G__22839__a.length) {G__22839__a[G__22839__i] = arguments[G__22839__i + 4]; ++G__22839__i;}
G__22838 = new cljs.core.IndexedSeq(G__22839__a,0,null);
}
return mug$domain$stdlib$form22267__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22838);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22267.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22267.cljs$lang$applyTo = mug$domain$stdlib$form22267__5.cljs$lang$applyTo;
mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22267__0;
mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22267__1;
mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22267__2;
mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22267__3;
mug$domain$stdlib$form22267.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22267__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22267;
})()
})();
mug.domain.stdlib.square = (function (){var signal22278 = (function() {
var G__22840 = null;
var G__22840__1 = (function (freq){
return (mug.domain.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.square.call(null,freq,(0)));
});
var G__22840__2 = (function (freq,shift){
return mug.domain.stdlib.pulse(freq,0.5,shift);
});
G__22840 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22840__1.call(this,freq);
case 2:
return G__22840__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22840.cljs$core$IFn$_invoke$arity$1 = G__22840__1;
G__22840.cljs$core$IFn$_invoke$arity$2 = G__22840__2;
return G__22840;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("square",signal22278);
return (function() {
var mug$domain$stdlib$form22279 = null;
var mug$domain$stdlib$form22279__0 = (function (){
return signal22278.call(null);
});
var mug$domain$stdlib$form22279__1 = (function (G__22281){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22281))){
return mug.domain.stdlibm.built_once("square");
} else {
if(cljs.core.vector_QMARK_(G__22281)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22282){
return mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22282,G__22281));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22278.call(null,G__22281);

}
}
});
var mug$domain$stdlib$form22279__2 = (function (G__22283,G__22284){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22283))){
return mug.domain.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__22283)) || (cljs.core.vector_QMARK_(G__22284)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22285){
return mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22285,G__22283),mug.domain.stdlibm.channel(G__22285,G__22284));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22278.call(null,G__22283,G__22284);

}
}
});
var mug$domain$stdlib$form22279__3 = (function (G__22286,G__22287,G__22288){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22286))){
return mug.domain.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__22286)) || (((cljs.core.vector_QMARK_(G__22287)) || (cljs.core.vector_QMARK_(G__22288)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22289){
return mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22289,G__22286),mug.domain.stdlibm.channel(G__22289,G__22287),mug.domain.stdlibm.channel(G__22289,G__22288));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22278.call(null,G__22286,G__22287,G__22288);

}
}
});
var mug$domain$stdlib$form22279__5 = (function() { 
var G__22848__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22848 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22852__i = 0, G__22852__a = new Array(arguments.length -  4);
while (G__22852__i < G__22852__a.length) {G__22852__a[G__22852__i] = arguments[G__22852__i + 4]; ++G__22852__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22852__a,0,null);
} 
return G__22848__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22848.cljs$lang$maxFixedArity = 4;
G__22848.cljs$lang$applyTo = (function (arglist__22853){
var a__22144__auto__ = cljs.core.first(arglist__22853);
arglist__22853 = cljs.core.next(arglist__22853);
var b__22145__auto__ = cljs.core.first(arglist__22853);
arglist__22853 = cljs.core.next(arglist__22853);
var c__22146__auto__ = cljs.core.first(arglist__22853);
arglist__22853 = cljs.core.next(arglist__22853);
var d__22147__auto__ = cljs.core.first(arglist__22853);
var more__22148__auto__ = cljs.core.rest(arglist__22853);
return G__22848__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22848.cljs$core$IFn$_invoke$arity$variadic = G__22848__delegate;
return G__22848;
})()
;
mug$domain$stdlib$form22279 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22279__0.call(this);
case 1:
return mug$domain$stdlib$form22279__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22279__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22279__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22854 = null;
if (arguments.length > 4) {
var G__22855__i = 0, G__22855__a = new Array(arguments.length -  4);
while (G__22855__i < G__22855__a.length) {G__22855__a[G__22855__i] = arguments[G__22855__i + 4]; ++G__22855__i;}
G__22854 = new cljs.core.IndexedSeq(G__22855__a,0,null);
}
return mug$domain$stdlib$form22279__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22854);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22279.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22279.cljs$lang$applyTo = mug$domain$stdlib$form22279__5.cljs$lang$applyTo;
mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22279__0;
mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22279__1;
mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22279__2;
mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22279__3;
mug$domain$stdlib$form22279.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22279__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22279;
})()
})();
mug.domain.stdlib.triangle$ = (function mug$domain$stdlib$triangle$(freq,shift,fnt){
var phase = (mug.domain.stdlib.cycles(freq,shift,fnt) + 0.25);
return ((1) - ((4) * Math.abs(((phase - Math.floor(phase)) - 0.5))));
});
mug.domain.stdlib.triangle = (function (){var signal22318 = (function() {
var G__22857 = null;
var G__22857__1 = (function (freq){
return (mug.domain.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.triangle.call(null,freq,(0)));
});
var G__22857__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.triangle$,freq,shift);
});
G__22857 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22857__1.call(this,freq);
case 2:
return G__22857__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22857.cljs$core$IFn$_invoke$arity$1 = G__22857__1;
G__22857.cljs$core$IFn$_invoke$arity$2 = G__22857__2;
return G__22857;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("triangle",signal22318);
return (function() {
var mug$domain$stdlib$form22319 = null;
var mug$domain$stdlib$form22319__0 = (function (){
return signal22318.call(null);
});
var mug$domain$stdlib$form22319__1 = (function (G__22321){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22321))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(cljs.core.vector_QMARK_(G__22321)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22322){
return mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22322,G__22321));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22318.call(null,G__22321);

}
}
});
var mug$domain$stdlib$form22319__2 = (function (G__22323,G__22324){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22323))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__22323)) || (cljs.core.vector_QMARK_(G__22324)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22325){
return mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22325,G__22323),mug.domain.stdlibm.channel(G__22325,G__22324));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22318.call(null,G__22323,G__22324);

}
}
});
var mug$domain$stdlib$form22319__3 = (function (G__22326,G__22327,G__22328){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22326))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__22326)) || (((cljs.core.vector_QMARK_(G__22327)) || (cljs.core.vector_QMARK_(G__22328)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22329){
return mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22329,G__22326),mug.domain.stdlibm.channel(G__22329,G__22327),mug.domain.stdlibm.channel(G__22329,G__22328));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22318.call(null,G__22326,G__22327,G__22328);

}
}
});
var mug$domain$stdlib$form22319__5 = (function() { 
var G__22863__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22863 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22864__i = 0, G__22864__a = new Array(arguments.length -  4);
while (G__22864__i < G__22864__a.length) {G__22864__a[G__22864__i] = arguments[G__22864__i + 4]; ++G__22864__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22864__a,0,null);
} 
return G__22863__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22863.cljs$lang$maxFixedArity = 4;
G__22863.cljs$lang$applyTo = (function (arglist__22865){
var a__22144__auto__ = cljs.core.first(arglist__22865);
arglist__22865 = cljs.core.next(arglist__22865);
var b__22145__auto__ = cljs.core.first(arglist__22865);
arglist__22865 = cljs.core.next(arglist__22865);
var c__22146__auto__ = cljs.core.first(arglist__22865);
arglist__22865 = cljs.core.next(arglist__22865);
var d__22147__auto__ = cljs.core.first(arglist__22865);
var more__22148__auto__ = cljs.core.rest(arglist__22865);
return G__22863__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22863.cljs$core$IFn$_invoke$arity$variadic = G__22863__delegate;
return G__22863;
})()
;
mug$domain$stdlib$form22319 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22319__0.call(this);
case 1:
return mug$domain$stdlib$form22319__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22319__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22319__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22866 = null;
if (arguments.length > 4) {
var G__22867__i = 0, G__22867__a = new Array(arguments.length -  4);
while (G__22867__i < G__22867__a.length) {G__22867__a[G__22867__i] = arguments[G__22867__i + 4]; ++G__22867__i;}
G__22866 = new cljs.core.IndexedSeq(G__22867__a,0,null);
}
return mug$domain$stdlib$form22319__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22866);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22319.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22319.cljs$lang$applyTo = mug$domain$stdlib$form22319__5.cljs$lang$applyTo;
mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22319__0;
mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22319__1;
mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22319__2;
mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22319__3;
mug$domain$stdlib$form22319.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22319__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22319;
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
mug.domain.stdlib.noise = (function (){var signal22392 = (function() {
var G__22868 = null;
var G__22868__0 = (function (){
return (mug.domain.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.domain.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.domain.stdlib.noise.call(null,(0)));
});
var G__22868__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlib.noise$,seed);
});
G__22868 = function(seed){
switch(arguments.length){
case 0:
return G__22868__0.call(this);
case 1:
return G__22868__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22868.cljs$core$IFn$_invoke$arity$0 = G__22868__0;
G__22868.cljs$core$IFn$_invoke$arity$1 = G__22868__1;
return G__22868;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("noise",signal22392);
return (function() {
var mug$domain$stdlib$form22393 = null;
var mug$domain$stdlib$form22393__0 = (function (){
return signal22392.call(null);
});
var mug$domain$stdlib$form22393__1 = (function (G__22396){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22396))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__22396)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22397){
return mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22397,G__22396));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22392.call(null,G__22396);

}
}
});
var mug$domain$stdlib$form22393__2 = (function (G__22398,G__22399){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22398))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__22398)) || (cljs.core.vector_QMARK_(G__22399)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22400){
return mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22400,G__22398),mug.domain.stdlibm.channel(G__22400,G__22399));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22392.call(null,G__22398,G__22399);

}
}
});
var mug$domain$stdlib$form22393__3 = (function (G__22401,G__22402,G__22403){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22401))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__22401)) || (((cljs.core.vector_QMARK_(G__22402)) || (cljs.core.vector_QMARK_(G__22403)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22404){
return mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22404,G__22401),mug.domain.stdlibm.channel(G__22404,G__22402),mug.domain.stdlibm.channel(G__22404,G__22403));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22392.call(null,G__22401,G__22402,G__22403);

}
}
});
var mug$domain$stdlib$form22393__5 = (function() { 
var G__22873__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22873 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22874__i = 0, G__22874__a = new Array(arguments.length -  4);
while (G__22874__i < G__22874__a.length) {G__22874__a[G__22874__i] = arguments[G__22874__i + 4]; ++G__22874__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22874__a,0,null);
} 
return G__22873__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22873.cljs$lang$maxFixedArity = 4;
G__22873.cljs$lang$applyTo = (function (arglist__22875){
var a__22144__auto__ = cljs.core.first(arglist__22875);
arglist__22875 = cljs.core.next(arglist__22875);
var b__22145__auto__ = cljs.core.first(arglist__22875);
arglist__22875 = cljs.core.next(arglist__22875);
var c__22146__auto__ = cljs.core.first(arglist__22875);
arglist__22875 = cljs.core.next(arglist__22875);
var d__22147__auto__ = cljs.core.first(arglist__22875);
var more__22148__auto__ = cljs.core.rest(arglist__22875);
return G__22873__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22873.cljs$core$IFn$_invoke$arity$variadic = G__22873__delegate;
return G__22873;
})()
;
mug$domain$stdlib$form22393 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22393__0.call(this);
case 1:
return mug$domain$stdlib$form22393__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22393__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22393__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22876 = null;
if (arguments.length > 4) {
var G__22877__i = 0, G__22877__a = new Array(arguments.length -  4);
while (G__22877__i < G__22877__a.length) {G__22877__a[G__22877__i] = arguments[G__22877__i + 4]; ++G__22877__i;}
G__22876 = new cljs.core.IndexedSeq(G__22877__a,0,null);
}
return mug$domain$stdlib$form22393__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22876);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22393.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22393.cljs$lang$applyTo = mug$domain$stdlib$form22393__5.cljs$lang$applyTo;
mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22393__0;
mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22393__1;
mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22393__2;
mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22393__3;
mug$domain$stdlib$form22393.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22393__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22393;
})()
})();
mug.domain.stdlib.gain = (function (){var signal22412 = (function() {
var G__22878 = null;
var G__22878__1 = (function (level){
return (function (p1__22411_SHARP_){
return (level * p1__22411_SHARP_);
});
});
var G__22878__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__22410_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__22410_SHARP_) : value.call(null,p1__22410_SHARP_)));
});
} else {
return (level * value);
}
});
G__22878 = function(value,level){
switch(arguments.length){
case 1:
return G__22878__1.call(this,value);
case 2:
return G__22878__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22878.cljs$core$IFn$_invoke$arity$1 = G__22878__1;
G__22878.cljs$core$IFn$_invoke$arity$2 = G__22878__2;
return G__22878;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("gain",signal22412);
return (function() {
var mug$domain$stdlib$form22413 = null;
var mug$domain$stdlib$form22413__0 = (function (){
return signal22412.call(null);
});
var mug$domain$stdlib$form22413__1 = (function (G__22419){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22419))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__22419)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22420){
return mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22420,G__22419));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22412.call(null,G__22419);

}
}
});
var mug$domain$stdlib$form22413__2 = (function (G__22421,G__22422){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22421))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__22421)) || (cljs.core.vector_QMARK_(G__22422)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22423){
return mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22423,G__22421),mug.domain.stdlibm.channel(G__22423,G__22422));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22412.call(null,G__22421,G__22422);

}
}
});
var mug$domain$stdlib$form22413__3 = (function (G__22424,G__22425,G__22426){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22424))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__22424)) || (((cljs.core.vector_QMARK_(G__22425)) || (cljs.core.vector_QMARK_(G__22426)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22427){
return mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22427,G__22424),mug.domain.stdlibm.channel(G__22427,G__22425),mug.domain.stdlibm.channel(G__22427,G__22426));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22412.call(null,G__22424,G__22425,G__22426);

}
}
});
var mug$domain$stdlib$form22413__5 = (function() { 
var G__22882__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22882 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22883__i = 0, G__22883__a = new Array(arguments.length -  4);
while (G__22883__i < G__22883__a.length) {G__22883__a[G__22883__i] = arguments[G__22883__i + 4]; ++G__22883__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22883__a,0,null);
} 
return G__22882__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22882.cljs$lang$maxFixedArity = 4;
G__22882.cljs$lang$applyTo = (function (arglist__22885){
var a__22144__auto__ = cljs.core.first(arglist__22885);
arglist__22885 = cljs.core.next(arglist__22885);
var b__22145__auto__ = cljs.core.first(arglist__22885);
arglist__22885 = cljs.core.next(arglist__22885);
var c__22146__auto__ = cljs.core.first(arglist__22885);
arglist__22885 = cljs.core.next(arglist__22885);
var d__22147__auto__ = cljs.core.first(arglist__22885);
var more__22148__auto__ = cljs.core.rest(arglist__22885);
return G__22882__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22882.cljs$core$IFn$_invoke$arity$variadic = G__22882__delegate;
return G__22882;
})()
;
mug$domain$stdlib$form22413 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22413__0.call(this);
case 1:
return mug$domain$stdlib$form22413__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22413__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22413__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22886 = null;
if (arguments.length > 4) {
var G__22887__i = 0, G__22887__a = new Array(arguments.length -  4);
while (G__22887__i < G__22887__a.length) {G__22887__a[G__22887__i] = arguments[G__22887__i + 4]; ++G__22887__i;}
G__22886 = new cljs.core.IndexedSeq(G__22887__a,0,null);
}
return mug$domain$stdlib$form22413__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22886);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22413.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22413.cljs$lang$applyTo = mug$domain$stdlib$form22413__5.cljs$lang$applyTo;
mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22413__0;
mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22413__1;
mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22413__2;
mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22413__3;
mug$domain$stdlib$form22413.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22413__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22413;
})()
})();
mug.domain.stdlib.tanh$ = (function mug$domain$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.domain.stdlib.tanh = (function (){var signal22463 = (function() {
var G__22888 = null;
var G__22888__1 = (function (input){
return (mug.domain.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.domain.stdlib.tanh.call(null,(1),input));
});
var G__22888__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__22888 = function(drive,input){
switch(arguments.length){
case 1:
return G__22888__1.call(this,drive);
case 2:
return G__22888__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22888.cljs$core$IFn$_invoke$arity$1 = G__22888__1;
G__22888.cljs$core$IFn$_invoke$arity$2 = G__22888__2;
return G__22888;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("tanh",signal22463);
return (function() {
var mug$domain$stdlib$form22464 = null;
var mug$domain$stdlib$form22464__0 = (function (){
return signal22463.call(null);
});
var mug$domain$stdlib$form22464__1 = (function (G__22466){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22466))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__22466)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22467){
return mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22467,G__22466));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22463.call(null,G__22466);

}
}
});
var mug$domain$stdlib$form22464__2 = (function (G__22468,G__22469){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22468))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__22468)) || (cljs.core.vector_QMARK_(G__22469)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22470){
return mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22470,G__22468),mug.domain.stdlibm.channel(G__22470,G__22469));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22463.call(null,G__22468,G__22469);

}
}
});
var mug$domain$stdlib$form22464__3 = (function (G__22471,G__22472,G__22473){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22471))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__22471)) || (((cljs.core.vector_QMARK_(G__22472)) || (cljs.core.vector_QMARK_(G__22473)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22474){
return mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22474,G__22471),mug.domain.stdlibm.channel(G__22474,G__22472),mug.domain.stdlibm.channel(G__22474,G__22473));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22463.call(null,G__22471,G__22472,G__22473);

}
}
});
var mug$domain$stdlib$form22464__5 = (function() { 
var G__22891__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22891 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22892__i = 0, G__22892__a = new Array(arguments.length -  4);
while (G__22892__i < G__22892__a.length) {G__22892__a[G__22892__i] = arguments[G__22892__i + 4]; ++G__22892__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22892__a,0,null);
} 
return G__22891__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22891.cljs$lang$maxFixedArity = 4;
G__22891.cljs$lang$applyTo = (function (arglist__22893){
var a__22144__auto__ = cljs.core.first(arglist__22893);
arglist__22893 = cljs.core.next(arglist__22893);
var b__22145__auto__ = cljs.core.first(arglist__22893);
arglist__22893 = cljs.core.next(arglist__22893);
var c__22146__auto__ = cljs.core.first(arglist__22893);
arglist__22893 = cljs.core.next(arglist__22893);
var d__22147__auto__ = cljs.core.first(arglist__22893);
var more__22148__auto__ = cljs.core.rest(arglist__22893);
return G__22891__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22891.cljs$core$IFn$_invoke$arity$variadic = G__22891__delegate;
return G__22891;
})()
;
mug$domain$stdlib$form22464 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22464__0.call(this);
case 1:
return mug$domain$stdlib$form22464__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22464__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22464__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22896 = null;
if (arguments.length > 4) {
var G__22897__i = 0, G__22897__a = new Array(arguments.length -  4);
while (G__22897__i < G__22897__a.length) {G__22897__a[G__22897__i] = arguments[G__22897__i + 4]; ++G__22897__i;}
G__22896 = new cljs.core.IndexedSeq(G__22897__a,0,null);
}
return mug$domain$stdlib$form22464__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22896);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22464.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22464.cljs$lang$applyTo = mug$domain$stdlib$form22464__5.cljs$lang$applyTo;
mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22464__0;
mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22464__1;
mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22464__2;
mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22464__3;
mug$domain$stdlib$form22464.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22464__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22464;
})()
})();
mug.domain.stdlib.combine = (function mug$domain$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__22501 = (fs[(0)]);
return (fexpr__22501.cljs$core$IFn$_invoke$arity$1 ? fexpr__22501.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__22501.call(null,fnt));
})();
while(true){
if((i < n)){
var G__22899 = (i + (1));
var G__22900 = (function (){var G__22502 = acc;
var G__22503 = (function (){var fexpr__22504 = (fs[i]);
return (fexpr__22504.cljs$core$IFn$_invoke$arity$1 ? fexpr__22504.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__22504.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__22502,G__22503) : op.call(null,G__22502,G__22503));
})();
i = G__22899;
acc = G__22900;
continue;
} else {
return acc;
}
break;
}
});
});
mug.domain.stdlib.add = (function (){var signal22507 = (function() { 
var G__22901__delegate = function (opts){
return mug.domain.stdlib.combine((function (p1__22505_SHARP_,p2__22506_SHARP_){
return (p1__22505_SHARP_ + p2__22506_SHARP_);
}),opts);
};
var G__22901 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__22902__i = 0, G__22902__a = new Array(arguments.length -  0);
while (G__22902__i < G__22902__a.length) {G__22902__a[G__22902__i] = arguments[G__22902__i + 0]; ++G__22902__i;}
  opts = new cljs.core.IndexedSeq(G__22902__a,0,null);
} 
return G__22901__delegate.call(this,opts);};
G__22901.cljs$lang$maxFixedArity = 0;
G__22901.cljs$lang$applyTo = (function (arglist__22903){
var opts = cljs.core.seq(arglist__22903);
return G__22901__delegate(opts);
});
G__22901.cljs$core$IFn$_invoke$arity$variadic = G__22901__delegate;
return G__22901;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("add",signal22507);
return (function() {
var mug$domain$stdlib$form22508 = null;
var mug$domain$stdlib$form22508__0 = (function (){
return signal22507.call(null);
});
var mug$domain$stdlib$form22508__1 = (function (G__22511){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22511))){
return mug.domain.stdlibm.built_once("add");
} else {
if(cljs.core.vector_QMARK_(G__22511)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22512){
return mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22512,G__22511));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22507.call(null,G__22511);

}
}
});
var mug$domain$stdlib$form22508__2 = (function (G__22513,G__22514){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22513))){
return mug.domain.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__22513)) || (cljs.core.vector_QMARK_(G__22514)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22515){
return mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22515,G__22513),mug.domain.stdlibm.channel(G__22515,G__22514));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22507.call(null,G__22513,G__22514);

}
}
});
var mug$domain$stdlib$form22508__3 = (function (G__22516,G__22517,G__22518){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22516))){
return mug.domain.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__22516)) || (((cljs.core.vector_QMARK_(G__22517)) || (cljs.core.vector_QMARK_(G__22518)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22519){
return mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22519,G__22516),mug.domain.stdlibm.channel(G__22519,G__22517),mug.domain.stdlibm.channel(G__22519,G__22518));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22507.call(null,G__22516,G__22517,G__22518);

}
}
});
var mug$domain$stdlib$form22508__5 = (function() { 
var G__22914__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22914 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22915__i = 0, G__22915__a = new Array(arguments.length -  4);
while (G__22915__i < G__22915__a.length) {G__22915__a[G__22915__i] = arguments[G__22915__i + 4]; ++G__22915__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22915__a,0,null);
} 
return G__22914__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22914.cljs$lang$maxFixedArity = 4;
G__22914.cljs$lang$applyTo = (function (arglist__22916){
var a__22144__auto__ = cljs.core.first(arglist__22916);
arglist__22916 = cljs.core.next(arglist__22916);
var b__22145__auto__ = cljs.core.first(arglist__22916);
arglist__22916 = cljs.core.next(arglist__22916);
var c__22146__auto__ = cljs.core.first(arglist__22916);
arglist__22916 = cljs.core.next(arglist__22916);
var d__22147__auto__ = cljs.core.first(arglist__22916);
var more__22148__auto__ = cljs.core.rest(arglist__22916);
return G__22914__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22914.cljs$core$IFn$_invoke$arity$variadic = G__22914__delegate;
return G__22914;
})()
;
mug$domain$stdlib$form22508 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22508__0.call(this);
case 1:
return mug$domain$stdlib$form22508__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22508__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22508__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22917 = null;
if (arguments.length > 4) {
var G__22918__i = 0, G__22918__a = new Array(arguments.length -  4);
while (G__22918__i < G__22918__a.length) {G__22918__a[G__22918__i] = arguments[G__22918__i + 4]; ++G__22918__i;}
G__22917 = new cljs.core.IndexedSeq(G__22918__a,0,null);
}
return mug$domain$stdlib$form22508__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22917);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22508.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22508.cljs$lang$applyTo = mug$domain$stdlib$form22508__5.cljs$lang$applyTo;
mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22508__0;
mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22508__1;
mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22508__2;
mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22508__3;
mug$domain$stdlib$form22508.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22508__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22508;
})()
})();
mug.domain.stdlib.mul = (function (){var signal22563 = (function() { 
var G__22919__delegate = function (opts){
return mug.domain.stdlib.combine((function (p1__22561_SHARP_,p2__22562_SHARP_){
return (p1__22561_SHARP_ * p2__22562_SHARP_);
}),opts);
};
var G__22919 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__22920__i = 0, G__22920__a = new Array(arguments.length -  0);
while (G__22920__i < G__22920__a.length) {G__22920__a[G__22920__i] = arguments[G__22920__i + 0]; ++G__22920__i;}
  opts = new cljs.core.IndexedSeq(G__22920__a,0,null);
} 
return G__22919__delegate.call(this,opts);};
G__22919.cljs$lang$maxFixedArity = 0;
G__22919.cljs$lang$applyTo = (function (arglist__22921){
var opts = cljs.core.seq(arglist__22921);
return G__22919__delegate(opts);
});
G__22919.cljs$core$IFn$_invoke$arity$variadic = G__22919__delegate;
return G__22919;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("mul",signal22563);
return (function() {
var mug$domain$stdlib$form22564 = null;
var mug$domain$stdlib$form22564__0 = (function (){
return signal22563.call(null);
});
var mug$domain$stdlib$form22564__1 = (function (G__22566){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22566))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__22566)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22567){
return mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22567,G__22566));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22563.call(null,G__22566);

}
}
});
var mug$domain$stdlib$form22564__2 = (function (G__22568,G__22569){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22568))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__22568)) || (cljs.core.vector_QMARK_(G__22569)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22570){
return mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22570,G__22568),mug.domain.stdlibm.channel(G__22570,G__22569));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22563.call(null,G__22568,G__22569);

}
}
});
var mug$domain$stdlib$form22564__3 = (function (G__22571,G__22572,G__22573){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22571))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__22571)) || (((cljs.core.vector_QMARK_(G__22572)) || (cljs.core.vector_QMARK_(G__22573)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22574){
return mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22574,G__22571),mug.domain.stdlibm.channel(G__22574,G__22572),mug.domain.stdlibm.channel(G__22574,G__22573));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22563.call(null,G__22571,G__22572,G__22573);

}
}
});
var mug$domain$stdlib$form22564__5 = (function() { 
var G__22924__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22924 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22925__i = 0, G__22925__a = new Array(arguments.length -  4);
while (G__22925__i < G__22925__a.length) {G__22925__a[G__22925__i] = arguments[G__22925__i + 4]; ++G__22925__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22925__a,0,null);
} 
return G__22924__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22924.cljs$lang$maxFixedArity = 4;
G__22924.cljs$lang$applyTo = (function (arglist__22926){
var a__22144__auto__ = cljs.core.first(arglist__22926);
arglist__22926 = cljs.core.next(arglist__22926);
var b__22145__auto__ = cljs.core.first(arglist__22926);
arglist__22926 = cljs.core.next(arglist__22926);
var c__22146__auto__ = cljs.core.first(arglist__22926);
arglist__22926 = cljs.core.next(arglist__22926);
var d__22147__auto__ = cljs.core.first(arglist__22926);
var more__22148__auto__ = cljs.core.rest(arglist__22926);
return G__22924__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22924.cljs$core$IFn$_invoke$arity$variadic = G__22924__delegate;
return G__22924;
})()
;
mug$domain$stdlib$form22564 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22564__0.call(this);
case 1:
return mug$domain$stdlib$form22564__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22564__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22564__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22931 = null;
if (arguments.length > 4) {
var G__22932__i = 0, G__22932__a = new Array(arguments.length -  4);
while (G__22932__i < G__22932__a.length) {G__22932__a[G__22932__i] = arguments[G__22932__i + 4]; ++G__22932__i;}
G__22931 = new cljs.core.IndexedSeq(G__22932__a,0,null);
}
return mug$domain$stdlib$form22564__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22931);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22564.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22564.cljs$lang$applyTo = mug$domain$stdlib$form22564__5.cljs$lang$applyTo;
mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22564__0;
mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22564__1;
mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22564__2;
mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22564__3;
mug$domain$stdlib$form22564.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22564__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22564;
})()
})();
mug.domain.stdlib.stereo = (function mug$domain$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.domain.stdlib.mono = (function mug$domain$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__22577 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22577,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22577,(1),null);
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
var vec__22583 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22583,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22583,(1),null);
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
var G__22615 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.domain.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__22614 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__22614.cljs$core$IFn$_invoke$arity$1 ? fexpr__22614.cljs$core$IFn$_invoke$arity$1(G__22615) : fexpr__22614.call(null,G__22615));
} else {
return (0);
}
});
mug.domain.stdlib.hold = (function mug$domain$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__22618_SHARP_,p2__22617_SHARP_){
if((!((p2__22617_SHARP_ == null)))){
return p2__22617_SHARP_;
} else {
return p1__22618_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.domain.stdlib.seq = (function mug$domain$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___22933 = arguments.length;
var i__5898__auto___22934 = (0);
while(true){
if((i__5898__auto___22934 < len__5897__auto___22933)){
args__5903__auto__.push((arguments[i__5898__auto___22934]));

var G__22935 = (i__5898__auto___22934 + (1));
i__5898__auto___22934 = G__22935;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.domain.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.domain.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__22620_SHARP_){
var or__5162__auto__ = p1__22620_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.domain.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22621_SHARP_){
return (p1__22621_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__22622_SHARP_){
if((p1__22622_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__22622_SHARP_,args);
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
(mug.domain.stdlib.seq.cljs$lang$applyTo = (function (seq22623){
var G__22624 = cljs.core.first(seq22623);
var seq22623__$1 = cljs.core.next(seq22623);
var G__22625 = cljs.core.first(seq22623__$1);
var seq22623__$2 = cljs.core.next(seq22623__$1);
var G__22626 = cljs.core.first(seq22623__$2);
var seq22623__$3 = cljs.core.next(seq22623__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__22624,G__22625,G__22626,seq22623__$3);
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
if(cljs.core.truth_((function (){var G__22655 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__22655) : on_QMARK_.call(null,G__22655));
})())){
return k;
} else {
var G__22937 = (k - (1));
k = G__22937;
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
var vec__22658 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22658,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22658,(1),null);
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
var G__22662 = arguments.length;
switch (G__22662) {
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
var vec__22693 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22693,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22693,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__22696 = edges;
var G__22697 = a;
var G__22698 = d;
var G__22699 = s;
var G__22700 = r;
var G__22701 = (depth - (1));
var G__22702 = (on - 1.0E-9);
return (mug.domain.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.domain.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__22696,G__22697,G__22698,G__22699,G__22700,G__22701,G__22702) : mug.domain.stdlib.adsr_level.call(null,G__22696,G__22697,G__22698,G__22699,G__22700,G__22701,G__22702));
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
mug.domain.stdlib.adsr = (function (){var signal22708 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__22707_SHARP_){
return mug.domain.stdlib.adsr_level(edges,a,d,s,r,(16),mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(p1__22707_SHARP_)));
});
});
var general__22143__auto__ = mug.domain.stdlibm.signal_form("adsr",signal22708);
return (function() {
var mug$domain$stdlib$form22709 = null;
var mug$domain$stdlib$form22709__0 = (function (){
return signal22708.call(null);
});
var mug$domain$stdlib$form22709__1 = (function (G__22714){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22714))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__22714)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22715){
return mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22715,G__22714));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22708.call(null,G__22714);

}
}
});
var mug$domain$stdlib$form22709__2 = (function (G__22716,G__22717){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22716))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__22716)) || (cljs.core.vector_QMARK_(G__22717)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22718){
return mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22718,G__22716),mug.domain.stdlibm.channel(G__22718,G__22717));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22708.call(null,G__22716,G__22717);

}
}
});
var mug$domain$stdlib$form22709__3 = (function (G__22719,G__22720,G__22721){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22719))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__22719)) || (((cljs.core.vector_QMARK_(G__22720)) || (cljs.core.vector_QMARK_(G__22721)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22722){
return mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22722,G__22719),mug.domain.stdlibm.channel(G__22722,G__22720),mug.domain.stdlibm.channel(G__22722,G__22721));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22708.call(null,G__22719,G__22720,G__22721);

}
}
});
var mug$domain$stdlib$form22709__5 = (function() { 
var G__22951__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22951 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22952__i = 0, G__22952__a = new Array(arguments.length -  4);
while (G__22952__i < G__22952__a.length) {G__22952__a[G__22952__i] = arguments[G__22952__i + 4]; ++G__22952__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22952__a,0,null);
} 
return G__22951__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22951.cljs$lang$maxFixedArity = 4;
G__22951.cljs$lang$applyTo = (function (arglist__22953){
var a__22144__auto__ = cljs.core.first(arglist__22953);
arglist__22953 = cljs.core.next(arglist__22953);
var b__22145__auto__ = cljs.core.first(arglist__22953);
arglist__22953 = cljs.core.next(arglist__22953);
var c__22146__auto__ = cljs.core.first(arglist__22953);
arglist__22953 = cljs.core.next(arglist__22953);
var d__22147__auto__ = cljs.core.first(arglist__22953);
var more__22148__auto__ = cljs.core.rest(arglist__22953);
return G__22951__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22951.cljs$core$IFn$_invoke$arity$variadic = G__22951__delegate;
return G__22951;
})()
;
mug$domain$stdlib$form22709 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22709__0.call(this);
case 1:
return mug$domain$stdlib$form22709__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22709__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22709__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22954 = null;
if (arguments.length > 4) {
var G__22955__i = 0, G__22955__a = new Array(arguments.length -  4);
while (G__22955__i < G__22955__a.length) {G__22955__a[G__22955__i] = arguments[G__22955__i + 4]; ++G__22955__i;}
G__22954 = new cljs.core.IndexedSeq(G__22955__a,0,null);
}
return mug$domain$stdlib$form22709__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22954);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22709.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22709.cljs$lang$applyTo = mug$domain$stdlib$form22709__5.cljs$lang$applyTo;
mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22709__0;
mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22709__1;
mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22709__2;
mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22709__3;
mug$domain$stdlib$form22709.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22709__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22709;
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

var G__22957 = (i + dir);
var G__22958 = (((2) * v1) - ic1);
var G__22959 = (((2) * v2) - ic2);
i = G__22957;
ic1 = G__22958;
ic2 = G__22959;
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
var temp__5823__auto___22966 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___22966)){
var prev_22967 = temp__5823__auto___22966;
(wx[i] = (prev_22967.xs[o]));

(wg[i] = (prev_22967.gs[o]));

(wk[i] = (prev_22967.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__22968 = (i + (1));
var G__22969 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.domain.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__22968;
acc = G__22969;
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
var n__5762__auto___22970 = b;
var i_22971 = (0);
while(true){
if((i_22971 < n__5762__auto___22970)){
sample_BANG_(xs,gs,ks,i_22971,(start + i_22971));

var G__22972 = (i_22971 + (1));
i_22971 = G__22972;
continue;
} else {
}
break;
}

var w_22973 = warm_BANG_(start);
st.fill((0));

mug.domain.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_22973 - (1)),(-1),(-1),st,null);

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
mug.domain.stdlib.lpf = (function (){var signal22759 = (function() {
var G__22974 = null;
var G__22974__2 = (function (cutoff,input){
return (mug.domain.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.domain.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__22974__3 = (function (cutoff,q,input){
return mug.domain.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__22974 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22974__2.call(this,cutoff,q);
case 3:
return G__22974__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22974.cljs$core$IFn$_invoke$arity$2 = G__22974__2;
G__22974.cljs$core$IFn$_invoke$arity$3 = G__22974__3;
return G__22974;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("lpf",signal22759);
return (function() {
var mug$domain$stdlib$form22760 = null;
var mug$domain$stdlib$form22760__0 = (function (){
return signal22759.call(null);
});
var mug$domain$stdlib$form22760__1 = (function (G__22763){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22763))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(cljs.core.vector_QMARK_(G__22763)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22764){
return mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22764,G__22763));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22759.call(null,G__22763);

}
}
});
var mug$domain$stdlib$form22760__2 = (function (G__22765,G__22766){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22765))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__22765)) || (cljs.core.vector_QMARK_(G__22766)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22767){
return mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22767,G__22765),mug.domain.stdlibm.channel(G__22767,G__22766));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22759.call(null,G__22765,G__22766);

}
}
});
var mug$domain$stdlib$form22760__3 = (function (G__22768,G__22769,G__22770){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22768))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__22768)) || (((cljs.core.vector_QMARK_(G__22769)) || (cljs.core.vector_QMARK_(G__22770)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22772){
return mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22772,G__22768),mug.domain.stdlibm.channel(G__22772,G__22769),mug.domain.stdlibm.channel(G__22772,G__22770));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22759.call(null,G__22768,G__22769,G__22770);

}
}
});
var mug$domain$stdlib$form22760__5 = (function() { 
var G__22976__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22976 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22977__i = 0, G__22977__a = new Array(arguments.length -  4);
while (G__22977__i < G__22977__a.length) {G__22977__a[G__22977__i] = arguments[G__22977__i + 4]; ++G__22977__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22977__a,0,null);
} 
return G__22976__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22976.cljs$lang$maxFixedArity = 4;
G__22976.cljs$lang$applyTo = (function (arglist__22978){
var a__22144__auto__ = cljs.core.first(arglist__22978);
arglist__22978 = cljs.core.next(arglist__22978);
var b__22145__auto__ = cljs.core.first(arglist__22978);
arglist__22978 = cljs.core.next(arglist__22978);
var c__22146__auto__ = cljs.core.first(arglist__22978);
arglist__22978 = cljs.core.next(arglist__22978);
var d__22147__auto__ = cljs.core.first(arglist__22978);
var more__22148__auto__ = cljs.core.rest(arglist__22978);
return G__22976__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22976.cljs$core$IFn$_invoke$arity$variadic = G__22976__delegate;
return G__22976;
})()
;
mug$domain$stdlib$form22760 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22760__0.call(this);
case 1:
return mug$domain$stdlib$form22760__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22760__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22760__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22979 = null;
if (arguments.length > 4) {
var G__22980__i = 0, G__22980__a = new Array(arguments.length -  4);
while (G__22980__i < G__22980__a.length) {G__22980__a[G__22980__i] = arguments[G__22980__i + 4]; ++G__22980__i;}
G__22979 = new cljs.core.IndexedSeq(G__22980__a,0,null);
}
return mug$domain$stdlib$form22760__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22979);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22760.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22760.cljs$lang$applyTo = mug$domain$stdlib$form22760__5.cljs$lang$applyTo;
mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22760__0;
mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22760__1;
mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22760__2;
mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22760__3;
mug$domain$stdlib$form22760.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22760__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22760;
})()
})();
mug.domain.stdlib.hpf = (function (){var signal22786 = (function() {
var G__22981 = null;
var G__22981__2 = (function (cutoff,input){
return (mug.domain.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.domain.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__22981__3 = (function (cutoff,q,input){
return mug.domain.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__22981 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22981__2.call(this,cutoff,q);
case 3:
return G__22981__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22981.cljs$core$IFn$_invoke$arity$2 = G__22981__2;
G__22981.cljs$core$IFn$_invoke$arity$3 = G__22981__3;
return G__22981;
})()
;
var general__22143__auto__ = mug.domain.stdlibm.signal_form("hpf",signal22786);
return (function() {
var mug$domain$stdlib$form22787 = null;
var mug$domain$stdlib$form22787__0 = (function (){
return signal22786.call(null);
});
var mug$domain$stdlib$form22787__1 = (function (G__22789){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22789))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__22789)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22790){
return mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22790,G__22789));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22786.call(null,G__22789);

}
}
});
var mug$domain$stdlib$form22787__2 = (function (G__22791,G__22792){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22791))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__22791)) || (cljs.core.vector_QMARK_(G__22792)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22793){
return mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22793,G__22791),mug.domain.stdlibm.channel(G__22793,G__22792));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22786.call(null,G__22791,G__22792);

}
}
});
var mug$domain$stdlib$form22787__3 = (function (G__22794,G__22795,G__22796){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22794))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__22794)) || (((cljs.core.vector_QMARK_(G__22795)) || (cljs.core.vector_QMARK_(G__22796)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22797){
return mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22797,G__22794),mug.domain.stdlibm.channel(G__22797,G__22795),mug.domain.stdlibm.channel(G__22797,G__22796));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22786.call(null,G__22794,G__22795,G__22796);

}
}
});
var mug$domain$stdlib$form22787__5 = (function() { 
var G__22983__delegate = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22143__auto__,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22148__auto__], 0));
};
var G__22983 = function (a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = null;
if (arguments.length > 4) {
var G__22985__i = 0, G__22985__a = new Array(arguments.length -  4);
while (G__22985__i < G__22985__a.length) {G__22985__a[G__22985__i] = arguments[G__22985__i + 4]; ++G__22985__i;}
  more__22148__auto__ = new cljs.core.IndexedSeq(G__22985__a,0,null);
} 
return G__22983__delegate.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);};
G__22983.cljs$lang$maxFixedArity = 4;
G__22983.cljs$lang$applyTo = (function (arglist__22986){
var a__22144__auto__ = cljs.core.first(arglist__22986);
arglist__22986 = cljs.core.next(arglist__22986);
var b__22145__auto__ = cljs.core.first(arglist__22986);
arglist__22986 = cljs.core.next(arglist__22986);
var c__22146__auto__ = cljs.core.first(arglist__22986);
arglist__22986 = cljs.core.next(arglist__22986);
var d__22147__auto__ = cljs.core.first(arglist__22986);
var more__22148__auto__ = cljs.core.rest(arglist__22986);
return G__22983__delegate(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,more__22148__auto__);
});
G__22983.cljs$core$IFn$_invoke$arity$variadic = G__22983__delegate;
return G__22983;
})()
;
mug$domain$stdlib$form22787 = function(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__,var_args){
var more__22148__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22787__0.call(this);
case 1:
return mug$domain$stdlib$form22787__1.call(this,a__22144__auto__);
case 2:
return mug$domain$stdlib$form22787__2.call(this,a__22144__auto__,b__22145__auto__);
case 3:
return mug$domain$stdlib$form22787__3.call(this,a__22144__auto__,b__22145__auto__,c__22146__auto__);
default:
var G__22987 = null;
if (arguments.length > 4) {
var G__22988__i = 0, G__22988__a = new Array(arguments.length -  4);
while (G__22988__i < G__22988__a.length) {G__22988__a[G__22988__i] = arguments[G__22988__i + 4]; ++G__22988__i;}
G__22987 = new cljs.core.IndexedSeq(G__22988__a,0,null);
}
return mug$domain$stdlib$form22787__5.cljs$core$IFn$_invoke$arity$variadic(a__22144__auto__,b__22145__auto__,c__22146__auto__,d__22147__auto__, G__22987);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22787.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22787.cljs$lang$applyTo = mug$domain$stdlib$form22787__5.cljs$lang$applyTo;
mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22787__0;
mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22787__1;
mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22787__2;
mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22787__3;
mug$domain$stdlib$form22787.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22787__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22787;
})()
})();
