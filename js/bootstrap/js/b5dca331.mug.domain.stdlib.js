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
mug.domain.stdlib.sine = (function (){var signal22235 = (function() {
var G__22754 = null;
var G__22754__1 = (function (freq){
return (mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.sine.call(null,freq,(0)));
});
var G__22754__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.sine$,freq,shift);
});
G__22754 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22754__1.call(this,freq);
case 2:
return G__22754__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22754.cljs$core$IFn$_invoke$arity$1 = G__22754__1;
G__22754.cljs$core$IFn$_invoke$arity$2 = G__22754__2;
return G__22754;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("sine",signal22235);
return (function() {
var mug$domain$stdlib$form22236 = null;
var mug$domain$stdlib$form22236__0 = (function (){
return signal22235.call(null);
});
var mug$domain$stdlib$form22236__1 = (function (G__22244){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22244))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(cljs.core.vector_QMARK_(G__22244)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22245){
return mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22245,G__22244));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22235.call(null,G__22244);

}
}
});
var mug$domain$stdlib$form22236__2 = (function (G__22247,G__22248){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22247))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__22247)) || (cljs.core.vector_QMARK_(G__22248)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22249){
return mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22249,G__22247),mug.domain.stdlibm.channel(G__22249,G__22248));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22235.call(null,G__22247,G__22248);

}
}
});
var mug$domain$stdlib$form22236__3 = (function (G__22250,G__22251,G__22252){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22250))){
return mug.domain.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__22250)) || (((cljs.core.vector_QMARK_(G__22251)) || (cljs.core.vector_QMARK_(G__22252)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22253){
return mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22253,G__22250),mug.domain.stdlibm.channel(G__22253,G__22251),mug.domain.stdlibm.channel(G__22253,G__22252));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22235.call(null,G__22250,G__22251,G__22252);

}
}
});
var mug$domain$stdlib$form22236__5 = (function() { 
var G__22755__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22755 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22757__i = 0, G__22757__a = new Array(arguments.length -  4);
while (G__22757__i < G__22757__a.length) {G__22757__a[G__22757__i] = arguments[G__22757__i + 4]; ++G__22757__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22757__a,0,null);
} 
return G__22755__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22755.cljs$lang$maxFixedArity = 4;
G__22755.cljs$lang$applyTo = (function (arglist__22758){
var a__22196__auto__ = cljs.core.first(arglist__22758);
arglist__22758 = cljs.core.next(arglist__22758);
var b__22197__auto__ = cljs.core.first(arglist__22758);
arglist__22758 = cljs.core.next(arglist__22758);
var c__22198__auto__ = cljs.core.first(arglist__22758);
arglist__22758 = cljs.core.next(arglist__22758);
var d__22199__auto__ = cljs.core.first(arglist__22758);
var more__22200__auto__ = cljs.core.rest(arglist__22758);
return G__22755__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22755.cljs$core$IFn$_invoke$arity$variadic = G__22755__delegate;
return G__22755;
})()
;
mug$domain$stdlib$form22236 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22236__0.call(this);
case 1:
return mug$domain$stdlib$form22236__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22236__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22236__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22761 = null;
if (arguments.length > 4) {
var G__22762__i = 0, G__22762__a = new Array(arguments.length -  4);
while (G__22762__i < G__22762__a.length) {G__22762__a[G__22762__i] = arguments[G__22762__i + 4]; ++G__22762__i;}
G__22761 = new cljs.core.IndexedSeq(G__22762__a,0,null);
}
return mug$domain$stdlib$form22236__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22761);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22236.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22236.cljs$lang$applyTo = mug$domain$stdlib$form22236__5.cljs$lang$applyTo;
mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22236__0;
mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22236__1;
mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22236__2;
mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22236__3;
mug$domain$stdlib$form22236.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22236__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22236;
})()
})();
mug.domain.stdlib.saw$ = (function mug$domain$stdlib$saw$(freq,shift,fnt){
var c = mug.domain.stdlib.cycles(freq,shift,fnt);
return ((c - Math.trunc((0.5 + c))) * (2));
});
mug.domain.stdlib.saw = (function (){var signal22260 = (function() {
var G__22764 = null;
var G__22764__1 = (function (freq){
return (mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.saw.call(null,freq,(0)));
});
var G__22764__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.saw$,freq,shift);
});
G__22764 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22764__1.call(this,freq);
case 2:
return G__22764__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22764.cljs$core$IFn$_invoke$arity$1 = G__22764__1;
G__22764.cljs$core$IFn$_invoke$arity$2 = G__22764__2;
return G__22764;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("saw",signal22260);
return (function() {
var mug$domain$stdlib$form22261 = null;
var mug$domain$stdlib$form22261__0 = (function (){
return signal22260.call(null);
});
var mug$domain$stdlib$form22261__1 = (function (G__22271){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22271))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(cljs.core.vector_QMARK_(G__22271)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22272){
return mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22272,G__22271));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22260.call(null,G__22271);

}
}
});
var mug$domain$stdlib$form22261__2 = (function (G__22273,G__22274){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22273))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__22273)) || (cljs.core.vector_QMARK_(G__22274)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22275){
return mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22275,G__22273),mug.domain.stdlibm.channel(G__22275,G__22274));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22260.call(null,G__22273,G__22274);

}
}
});
var mug$domain$stdlib$form22261__3 = (function (G__22276,G__22277,G__22278){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22276))){
return mug.domain.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__22276)) || (((cljs.core.vector_QMARK_(G__22277)) || (cljs.core.vector_QMARK_(G__22278)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22279){
return mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22279,G__22276),mug.domain.stdlibm.channel(G__22279,G__22277),mug.domain.stdlibm.channel(G__22279,G__22278));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22260.call(null,G__22276,G__22277,G__22278);

}
}
});
var mug$domain$stdlib$form22261__5 = (function() { 
var G__22773__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22773 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22775__i = 0, G__22775__a = new Array(arguments.length -  4);
while (G__22775__i < G__22775__a.length) {G__22775__a[G__22775__i] = arguments[G__22775__i + 4]; ++G__22775__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22775__a,0,null);
} 
return G__22773__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22773.cljs$lang$maxFixedArity = 4;
G__22773.cljs$lang$applyTo = (function (arglist__22776){
var a__22196__auto__ = cljs.core.first(arglist__22776);
arglist__22776 = cljs.core.next(arglist__22776);
var b__22197__auto__ = cljs.core.first(arglist__22776);
arglist__22776 = cljs.core.next(arglist__22776);
var c__22198__auto__ = cljs.core.first(arglist__22776);
arglist__22776 = cljs.core.next(arglist__22776);
var d__22199__auto__ = cljs.core.first(arglist__22776);
var more__22200__auto__ = cljs.core.rest(arglist__22776);
return G__22773__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22773.cljs$core$IFn$_invoke$arity$variadic = G__22773__delegate;
return G__22773;
})()
;
mug$domain$stdlib$form22261 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22261__0.call(this);
case 1:
return mug$domain$stdlib$form22261__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22261__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22261__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22777 = null;
if (arguments.length > 4) {
var G__22778__i = 0, G__22778__a = new Array(arguments.length -  4);
while (G__22778__i < G__22778__a.length) {G__22778__a[G__22778__i] = arguments[G__22778__i + 4]; ++G__22778__i;}
G__22777 = new cljs.core.IndexedSeq(G__22778__a,0,null);
}
return mug$domain$stdlib$form22261__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22777);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22261.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22261.cljs$lang$applyTo = mug$domain$stdlib$form22261__5.cljs$lang$applyTo;
mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22261__0;
mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22261__1;
mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22261__2;
mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22261__3;
mug$domain$stdlib$form22261.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22261__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22261;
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
mug.domain.stdlib.pulse = (function (){var signal22284 = (function() {
var G__22779 = null;
var G__22779__2 = (function (freq,width){
return (mug.domain.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.domain.stdlib.pulse.call(null,freq,width,(0)));
});
var G__22779__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.domain.stdlib.pulse$,freq,width,shift);
});
G__22779 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__22779__2.call(this,freq,width);
case 3:
return G__22779__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22779.cljs$core$IFn$_invoke$arity$2 = G__22779__2;
G__22779.cljs$core$IFn$_invoke$arity$3 = G__22779__3;
return G__22779;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("pulse",signal22284);
return (function() {
var mug$domain$stdlib$form22285 = null;
var mug$domain$stdlib$form22285__0 = (function (){
return signal22284.call(null);
});
var mug$domain$stdlib$form22285__1 = (function (G__22287){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22287))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(cljs.core.vector_QMARK_(G__22287)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22288){
return mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22288,G__22287));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22284.call(null,G__22287);

}
}
});
var mug$domain$stdlib$form22285__2 = (function (G__22289,G__22290){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22289))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__22289)) || (cljs.core.vector_QMARK_(G__22290)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22291){
return mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22291,G__22289),mug.domain.stdlibm.channel(G__22291,G__22290));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22284.call(null,G__22289,G__22290);

}
}
});
var mug$domain$stdlib$form22285__3 = (function (G__22292,G__22293,G__22294){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22292))){
return mug.domain.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__22292)) || (((cljs.core.vector_QMARK_(G__22293)) || (cljs.core.vector_QMARK_(G__22294)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22295){
return mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22295,G__22292),mug.domain.stdlibm.channel(G__22295,G__22293),mug.domain.stdlibm.channel(G__22295,G__22294));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22284.call(null,G__22292,G__22293,G__22294);

}
}
});
var mug$domain$stdlib$form22285__5 = (function() { 
var G__22787__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22787 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22788__i = 0, G__22788__a = new Array(arguments.length -  4);
while (G__22788__i < G__22788__a.length) {G__22788__a[G__22788__i] = arguments[G__22788__i + 4]; ++G__22788__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22788__a,0,null);
} 
return G__22787__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22787.cljs$lang$maxFixedArity = 4;
G__22787.cljs$lang$applyTo = (function (arglist__22789){
var a__22196__auto__ = cljs.core.first(arglist__22789);
arglist__22789 = cljs.core.next(arglist__22789);
var b__22197__auto__ = cljs.core.first(arglist__22789);
arglist__22789 = cljs.core.next(arglist__22789);
var c__22198__auto__ = cljs.core.first(arglist__22789);
arglist__22789 = cljs.core.next(arglist__22789);
var d__22199__auto__ = cljs.core.first(arglist__22789);
var more__22200__auto__ = cljs.core.rest(arglist__22789);
return G__22787__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22787.cljs$core$IFn$_invoke$arity$variadic = G__22787__delegate;
return G__22787;
})()
;
mug$domain$stdlib$form22285 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22285__0.call(this);
case 1:
return mug$domain$stdlib$form22285__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22285__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22285__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22791 = null;
if (arguments.length > 4) {
var G__22792__i = 0, G__22792__a = new Array(arguments.length -  4);
while (G__22792__i < G__22792__a.length) {G__22792__a[G__22792__i] = arguments[G__22792__i + 4]; ++G__22792__i;}
G__22791 = new cljs.core.IndexedSeq(G__22792__a,0,null);
}
return mug$domain$stdlib$form22285__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22791);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22285.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22285.cljs$lang$applyTo = mug$domain$stdlib$form22285__5.cljs$lang$applyTo;
mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22285__0;
mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22285__1;
mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22285__2;
mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22285__3;
mug$domain$stdlib$form22285.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22285__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22285;
})()
})();
mug.domain.stdlib.square = (function (){var signal22300 = (function() {
var G__22794 = null;
var G__22794__1 = (function (freq){
return (mug.domain.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.square.call(null,freq,(0)));
});
var G__22794__2 = (function (freq,shift){
return mug.domain.stdlib.pulse(freq,0.5,shift);
});
G__22794 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22794__1.call(this,freq);
case 2:
return G__22794__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22794.cljs$core$IFn$_invoke$arity$1 = G__22794__1;
G__22794.cljs$core$IFn$_invoke$arity$2 = G__22794__2;
return G__22794;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("square",signal22300);
return (function() {
var mug$domain$stdlib$form22301 = null;
var mug$domain$stdlib$form22301__0 = (function (){
return signal22300.call(null);
});
var mug$domain$stdlib$form22301__1 = (function (G__22303){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22303))){
return mug.domain.stdlibm.built_once("square");
} else {
if(cljs.core.vector_QMARK_(G__22303)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22304){
return mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22304,G__22303));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22300.call(null,G__22303);

}
}
});
var mug$domain$stdlib$form22301__2 = (function (G__22305,G__22306){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22305))){
return mug.domain.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__22305)) || (cljs.core.vector_QMARK_(G__22306)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22307){
return mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22307,G__22305),mug.domain.stdlibm.channel(G__22307,G__22306));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22300.call(null,G__22305,G__22306);

}
}
});
var mug$domain$stdlib$form22301__3 = (function (G__22308,G__22309,G__22310){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22308))){
return mug.domain.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__22308)) || (((cljs.core.vector_QMARK_(G__22309)) || (cljs.core.vector_QMARK_(G__22310)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22311){
return mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22311,G__22308),mug.domain.stdlibm.channel(G__22311,G__22309),mug.domain.stdlibm.channel(G__22311,G__22310));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22300.call(null,G__22308,G__22309,G__22310);

}
}
});
var mug$domain$stdlib$form22301__5 = (function() { 
var G__22799__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22799 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22800__i = 0, G__22800__a = new Array(arguments.length -  4);
while (G__22800__i < G__22800__a.length) {G__22800__a[G__22800__i] = arguments[G__22800__i + 4]; ++G__22800__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22800__a,0,null);
} 
return G__22799__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22799.cljs$lang$maxFixedArity = 4;
G__22799.cljs$lang$applyTo = (function (arglist__22801){
var a__22196__auto__ = cljs.core.first(arglist__22801);
arglist__22801 = cljs.core.next(arglist__22801);
var b__22197__auto__ = cljs.core.first(arglist__22801);
arglist__22801 = cljs.core.next(arglist__22801);
var c__22198__auto__ = cljs.core.first(arglist__22801);
arglist__22801 = cljs.core.next(arglist__22801);
var d__22199__auto__ = cljs.core.first(arglist__22801);
var more__22200__auto__ = cljs.core.rest(arglist__22801);
return G__22799__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22799.cljs$core$IFn$_invoke$arity$variadic = G__22799__delegate;
return G__22799;
})()
;
mug$domain$stdlib$form22301 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22301__0.call(this);
case 1:
return mug$domain$stdlib$form22301__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22301__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22301__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22804 = null;
if (arguments.length > 4) {
var G__22805__i = 0, G__22805__a = new Array(arguments.length -  4);
while (G__22805__i < G__22805__a.length) {G__22805__a[G__22805__i] = arguments[G__22805__i + 4]; ++G__22805__i;}
G__22804 = new cljs.core.IndexedSeq(G__22805__a,0,null);
}
return mug$domain$stdlib$form22301__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22804);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22301.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22301.cljs$lang$applyTo = mug$domain$stdlib$form22301__5.cljs$lang$applyTo;
mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22301__0;
mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22301__1;
mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22301__2;
mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22301__3;
mug$domain$stdlib$form22301.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22301__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22301;
})()
})();
mug.domain.stdlib.triangle$ = (function mug$domain$stdlib$triangle$(freq,shift,fnt){
var phase = (mug.domain.stdlib.cycles(freq,shift,fnt) + 0.25);
return ((1) - ((4) * Math.abs(((phase - Math.floor(phase)) - 0.5))));
});
mug.domain.stdlib.triangle = (function (){var signal22313 = (function() {
var G__22808 = null;
var G__22808__1 = (function (freq){
return (mug.domain.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.triangle.call(null,freq,(0)));
});
var G__22808__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.triangle$,freq,shift);
});
G__22808 = function(freq,shift){
switch(arguments.length){
case 1:
return G__22808__1.call(this,freq);
case 2:
return G__22808__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22808.cljs$core$IFn$_invoke$arity$1 = G__22808__1;
G__22808.cljs$core$IFn$_invoke$arity$2 = G__22808__2;
return G__22808;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("triangle",signal22313);
return (function() {
var mug$domain$stdlib$form22314 = null;
var mug$domain$stdlib$form22314__0 = (function (){
return signal22313.call(null);
});
var mug$domain$stdlib$form22314__1 = (function (G__22316){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22316))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(cljs.core.vector_QMARK_(G__22316)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22317){
return mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22317,G__22316));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22313.call(null,G__22316);

}
}
});
var mug$domain$stdlib$form22314__2 = (function (G__22318,G__22319){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22318))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__22318)) || (cljs.core.vector_QMARK_(G__22319)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22320){
return mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22320,G__22318),mug.domain.stdlibm.channel(G__22320,G__22319));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22313.call(null,G__22318,G__22319);

}
}
});
var mug$domain$stdlib$form22314__3 = (function (G__22321,G__22322,G__22323){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22321))){
return mug.domain.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__22321)) || (((cljs.core.vector_QMARK_(G__22322)) || (cljs.core.vector_QMARK_(G__22323)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22324){
return mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22324,G__22321),mug.domain.stdlibm.channel(G__22324,G__22322),mug.domain.stdlibm.channel(G__22324,G__22323));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22313.call(null,G__22321,G__22322,G__22323);

}
}
});
var mug$domain$stdlib$form22314__5 = (function() { 
var G__22814__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22814 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22815__i = 0, G__22815__a = new Array(arguments.length -  4);
while (G__22815__i < G__22815__a.length) {G__22815__a[G__22815__i] = arguments[G__22815__i + 4]; ++G__22815__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22815__a,0,null);
} 
return G__22814__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22814.cljs$lang$maxFixedArity = 4;
G__22814.cljs$lang$applyTo = (function (arglist__22816){
var a__22196__auto__ = cljs.core.first(arglist__22816);
arglist__22816 = cljs.core.next(arglist__22816);
var b__22197__auto__ = cljs.core.first(arglist__22816);
arglist__22816 = cljs.core.next(arglist__22816);
var c__22198__auto__ = cljs.core.first(arglist__22816);
arglist__22816 = cljs.core.next(arglist__22816);
var d__22199__auto__ = cljs.core.first(arglist__22816);
var more__22200__auto__ = cljs.core.rest(arglist__22816);
return G__22814__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22814.cljs$core$IFn$_invoke$arity$variadic = G__22814__delegate;
return G__22814;
})()
;
mug$domain$stdlib$form22314 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22314__0.call(this);
case 1:
return mug$domain$stdlib$form22314__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22314__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22314__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22822 = null;
if (arguments.length > 4) {
var G__22823__i = 0, G__22823__a = new Array(arguments.length -  4);
while (G__22823__i < G__22823__a.length) {G__22823__a[G__22823__i] = arguments[G__22823__i + 4]; ++G__22823__i;}
G__22822 = new cljs.core.IndexedSeq(G__22823__a,0,null);
}
return mug$domain$stdlib$form22314__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22822);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22314.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22314.cljs$lang$applyTo = mug$domain$stdlib$form22314__5.cljs$lang$applyTo;
mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22314__0;
mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22314__1;
mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22314__2;
mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22314__3;
mug$domain$stdlib$form22314.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22314__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22314;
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
mug.domain.stdlib.noise = (function (){var signal22346 = (function() {
var G__22830 = null;
var G__22830__0 = (function (){
return (mug.domain.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.domain.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.domain.stdlib.noise.call(null,(0)));
});
var G__22830__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlib.noise$,seed);
});
G__22830 = function(seed){
switch(arguments.length){
case 0:
return G__22830__0.call(this);
case 1:
return G__22830__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22830.cljs$core$IFn$_invoke$arity$0 = G__22830__0;
G__22830.cljs$core$IFn$_invoke$arity$1 = G__22830__1;
return G__22830;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("noise",signal22346);
return (function() {
var mug$domain$stdlib$form22347 = null;
var mug$domain$stdlib$form22347__0 = (function (){
return signal22346.call(null);
});
var mug$domain$stdlib$form22347__1 = (function (G__22349){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22349))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__22349)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22350){
return mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22350,G__22349));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22346.call(null,G__22349);

}
}
});
var mug$domain$stdlib$form22347__2 = (function (G__22351,G__22353){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22351))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__22351)) || (cljs.core.vector_QMARK_(G__22353)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22354){
return mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22354,G__22351),mug.domain.stdlibm.channel(G__22354,G__22353));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22346.call(null,G__22351,G__22353);

}
}
});
var mug$domain$stdlib$form22347__3 = (function (G__22355,G__22356,G__22357){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22355))){
return mug.domain.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__22355)) || (((cljs.core.vector_QMARK_(G__22356)) || (cljs.core.vector_QMARK_(G__22357)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22358){
return mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22358,G__22355),mug.domain.stdlibm.channel(G__22358,G__22356),mug.domain.stdlibm.channel(G__22358,G__22357));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22346.call(null,G__22355,G__22356,G__22357);

}
}
});
var mug$domain$stdlib$form22347__5 = (function() { 
var G__22841__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22841 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22842__i = 0, G__22842__a = new Array(arguments.length -  4);
while (G__22842__i < G__22842__a.length) {G__22842__a[G__22842__i] = arguments[G__22842__i + 4]; ++G__22842__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22842__a,0,null);
} 
return G__22841__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22841.cljs$lang$maxFixedArity = 4;
G__22841.cljs$lang$applyTo = (function (arglist__22843){
var a__22196__auto__ = cljs.core.first(arglist__22843);
arglist__22843 = cljs.core.next(arglist__22843);
var b__22197__auto__ = cljs.core.first(arglist__22843);
arglist__22843 = cljs.core.next(arglist__22843);
var c__22198__auto__ = cljs.core.first(arglist__22843);
arglist__22843 = cljs.core.next(arglist__22843);
var d__22199__auto__ = cljs.core.first(arglist__22843);
var more__22200__auto__ = cljs.core.rest(arglist__22843);
return G__22841__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22841.cljs$core$IFn$_invoke$arity$variadic = G__22841__delegate;
return G__22841;
})()
;
mug$domain$stdlib$form22347 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22347__0.call(this);
case 1:
return mug$domain$stdlib$form22347__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22347__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22347__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22846 = null;
if (arguments.length > 4) {
var G__22847__i = 0, G__22847__a = new Array(arguments.length -  4);
while (G__22847__i < G__22847__a.length) {G__22847__a[G__22847__i] = arguments[G__22847__i + 4]; ++G__22847__i;}
G__22846 = new cljs.core.IndexedSeq(G__22847__a,0,null);
}
return mug$domain$stdlib$form22347__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22846);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22347.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22347.cljs$lang$applyTo = mug$domain$stdlib$form22347__5.cljs$lang$applyTo;
mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22347__0;
mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22347__1;
mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22347__2;
mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22347__3;
mug$domain$stdlib$form22347.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22347__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22347;
})()
})();
mug.domain.stdlib.gain = (function (){var signal22367 = (function() {
var G__22849 = null;
var G__22849__1 = (function (level){
return (function (p1__22366_SHARP_){
return (level * p1__22366_SHARP_);
});
});
var G__22849__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__22365_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__22365_SHARP_) : value.call(null,p1__22365_SHARP_)));
});
} else {
return (level * value);
}
});
G__22849 = function(value,level){
switch(arguments.length){
case 1:
return G__22849__1.call(this,value);
case 2:
return G__22849__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22849.cljs$core$IFn$_invoke$arity$1 = G__22849__1;
G__22849.cljs$core$IFn$_invoke$arity$2 = G__22849__2;
return G__22849;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("gain",signal22367);
return (function() {
var mug$domain$stdlib$form22368 = null;
var mug$domain$stdlib$form22368__0 = (function (){
return signal22367.call(null);
});
var mug$domain$stdlib$form22368__1 = (function (G__22388){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22388))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__22388)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22389){
return mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22389,G__22388));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22367.call(null,G__22388);

}
}
});
var mug$domain$stdlib$form22368__2 = (function (G__22390,G__22391){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22390))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__22390)) || (cljs.core.vector_QMARK_(G__22391)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22392){
return mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22392,G__22390),mug.domain.stdlibm.channel(G__22392,G__22391));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22367.call(null,G__22390,G__22391);

}
}
});
var mug$domain$stdlib$form22368__3 = (function (G__22393,G__22394,G__22395){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22393))){
return mug.domain.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__22393)) || (((cljs.core.vector_QMARK_(G__22394)) || (cljs.core.vector_QMARK_(G__22395)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22396){
return mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22396,G__22393),mug.domain.stdlibm.channel(G__22396,G__22394),mug.domain.stdlibm.channel(G__22396,G__22395));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22367.call(null,G__22393,G__22394,G__22395);

}
}
});
var mug$domain$stdlib$form22368__5 = (function() { 
var G__22850__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22850 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22851__i = 0, G__22851__a = new Array(arguments.length -  4);
while (G__22851__i < G__22851__a.length) {G__22851__a[G__22851__i] = arguments[G__22851__i + 4]; ++G__22851__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22851__a,0,null);
} 
return G__22850__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22850.cljs$lang$maxFixedArity = 4;
G__22850.cljs$lang$applyTo = (function (arglist__22852){
var a__22196__auto__ = cljs.core.first(arglist__22852);
arglist__22852 = cljs.core.next(arglist__22852);
var b__22197__auto__ = cljs.core.first(arglist__22852);
arglist__22852 = cljs.core.next(arglist__22852);
var c__22198__auto__ = cljs.core.first(arglist__22852);
arglist__22852 = cljs.core.next(arglist__22852);
var d__22199__auto__ = cljs.core.first(arglist__22852);
var more__22200__auto__ = cljs.core.rest(arglist__22852);
return G__22850__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22850.cljs$core$IFn$_invoke$arity$variadic = G__22850__delegate;
return G__22850;
})()
;
mug$domain$stdlib$form22368 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22368__0.call(this);
case 1:
return mug$domain$stdlib$form22368__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22368__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22368__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22854 = null;
if (arguments.length > 4) {
var G__22855__i = 0, G__22855__a = new Array(arguments.length -  4);
while (G__22855__i < G__22855__a.length) {G__22855__a[G__22855__i] = arguments[G__22855__i + 4]; ++G__22855__i;}
G__22854 = new cljs.core.IndexedSeq(G__22855__a,0,null);
}
return mug$domain$stdlib$form22368__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22854);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22368.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22368.cljs$lang$applyTo = mug$domain$stdlib$form22368__5.cljs$lang$applyTo;
mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22368__0;
mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22368__1;
mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22368__2;
mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22368__3;
mug$domain$stdlib$form22368.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22368__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22368;
})()
})();
mug.domain.stdlib.tanh$ = (function mug$domain$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.domain.stdlib.tanh = (function (){var signal22405 = (function() {
var G__22857 = null;
var G__22857__1 = (function (input){
return (mug.domain.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.domain.stdlib.tanh.call(null,(1),input));
});
var G__22857__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__22857 = function(drive,input){
switch(arguments.length){
case 1:
return G__22857__1.call(this,drive);
case 2:
return G__22857__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22857.cljs$core$IFn$_invoke$arity$1 = G__22857__1;
G__22857.cljs$core$IFn$_invoke$arity$2 = G__22857__2;
return G__22857;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("tanh",signal22405);
return (function() {
var mug$domain$stdlib$form22406 = null;
var mug$domain$stdlib$form22406__0 = (function (){
return signal22405.call(null);
});
var mug$domain$stdlib$form22406__1 = (function (G__22411){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22411))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__22411)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22412){
return mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22412,G__22411));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22405.call(null,G__22411);

}
}
});
var mug$domain$stdlib$form22406__2 = (function (G__22413,G__22414){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22413))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__22413)) || (cljs.core.vector_QMARK_(G__22414)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22415){
return mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22415,G__22413),mug.domain.stdlibm.channel(G__22415,G__22414));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22405.call(null,G__22413,G__22414);

}
}
});
var mug$domain$stdlib$form22406__3 = (function (G__22416,G__22417,G__22418){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22416))){
return mug.domain.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__22416)) || (((cljs.core.vector_QMARK_(G__22417)) || (cljs.core.vector_QMARK_(G__22418)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22419){
return mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22419,G__22416),mug.domain.stdlibm.channel(G__22419,G__22417),mug.domain.stdlibm.channel(G__22419,G__22418));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22405.call(null,G__22416,G__22417,G__22418);

}
}
});
var mug$domain$stdlib$form22406__5 = (function() { 
var G__22862__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22862 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22863__i = 0, G__22863__a = new Array(arguments.length -  4);
while (G__22863__i < G__22863__a.length) {G__22863__a[G__22863__i] = arguments[G__22863__i + 4]; ++G__22863__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22863__a,0,null);
} 
return G__22862__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22862.cljs$lang$maxFixedArity = 4;
G__22862.cljs$lang$applyTo = (function (arglist__22864){
var a__22196__auto__ = cljs.core.first(arglist__22864);
arglist__22864 = cljs.core.next(arglist__22864);
var b__22197__auto__ = cljs.core.first(arglist__22864);
arglist__22864 = cljs.core.next(arglist__22864);
var c__22198__auto__ = cljs.core.first(arglist__22864);
arglist__22864 = cljs.core.next(arglist__22864);
var d__22199__auto__ = cljs.core.first(arglist__22864);
var more__22200__auto__ = cljs.core.rest(arglist__22864);
return G__22862__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22862.cljs$core$IFn$_invoke$arity$variadic = G__22862__delegate;
return G__22862;
})()
;
mug$domain$stdlib$form22406 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22406__0.call(this);
case 1:
return mug$domain$stdlib$form22406__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22406__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22406__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22865 = null;
if (arguments.length > 4) {
var G__22866__i = 0, G__22866__a = new Array(arguments.length -  4);
while (G__22866__i < G__22866__a.length) {G__22866__a[G__22866__i] = arguments[G__22866__i + 4]; ++G__22866__i;}
G__22865 = new cljs.core.IndexedSeq(G__22866__a,0,null);
}
return mug$domain$stdlib$form22406__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22865);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22406.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22406.cljs$lang$applyTo = mug$domain$stdlib$form22406__5.cljs$lang$applyTo;
mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22406__0;
mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22406__1;
mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22406__2;
mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22406__3;
mug$domain$stdlib$form22406.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22406__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22406;
})()
})();
mug.domain.stdlib.combine = (function mug$domain$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__22431 = (fs[(0)]);
return (fexpr__22431.cljs$core$IFn$_invoke$arity$1 ? fexpr__22431.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__22431.call(null,fnt));
})();
while(true){
if((i < n)){
var G__22868 = (i + (1));
var G__22869 = (function (){var G__22432 = acc;
var G__22433 = (function (){var fexpr__22434 = (fs[i]);
return (fexpr__22434.cljs$core$IFn$_invoke$arity$1 ? fexpr__22434.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__22434.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__22432,G__22433) : op.call(null,G__22432,G__22433));
})();
i = G__22868;
acc = G__22869;
continue;
} else {
return acc;
}
break;
}
});
});
mug.domain.stdlib.add = (function (){var signal22437 = (function() { 
var G__22872__delegate = function (opts){
return mug.domain.stdlib.combine((function (p1__22435_SHARP_,p2__22436_SHARP_){
return (p1__22435_SHARP_ + p2__22436_SHARP_);
}),opts);
};
var G__22872 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__22874__i = 0, G__22874__a = new Array(arguments.length -  0);
while (G__22874__i < G__22874__a.length) {G__22874__a[G__22874__i] = arguments[G__22874__i + 0]; ++G__22874__i;}
  opts = new cljs.core.IndexedSeq(G__22874__a,0,null);
} 
return G__22872__delegate.call(this,opts);};
G__22872.cljs$lang$maxFixedArity = 0;
G__22872.cljs$lang$applyTo = (function (arglist__22875){
var opts = cljs.core.seq(arglist__22875);
return G__22872__delegate(opts);
});
G__22872.cljs$core$IFn$_invoke$arity$variadic = G__22872__delegate;
return G__22872;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("add",signal22437);
return (function() {
var mug$domain$stdlib$form22438 = null;
var mug$domain$stdlib$form22438__0 = (function (){
return signal22437.call(null);
});
var mug$domain$stdlib$form22438__1 = (function (G__22441){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22441))){
return mug.domain.stdlibm.built_once("add");
} else {
if(cljs.core.vector_QMARK_(G__22441)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22442){
return mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22442,G__22441));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22437.call(null,G__22441);

}
}
});
var mug$domain$stdlib$form22438__2 = (function (G__22443,G__22444){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22443))){
return mug.domain.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__22443)) || (cljs.core.vector_QMARK_(G__22444)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22445){
return mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22445,G__22443),mug.domain.stdlibm.channel(G__22445,G__22444));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22437.call(null,G__22443,G__22444);

}
}
});
var mug$domain$stdlib$form22438__3 = (function (G__22446,G__22447,G__22448){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22446))){
return mug.domain.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__22446)) || (((cljs.core.vector_QMARK_(G__22447)) || (cljs.core.vector_QMARK_(G__22448)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22449){
return mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22449,G__22446),mug.domain.stdlibm.channel(G__22449,G__22447),mug.domain.stdlibm.channel(G__22449,G__22448));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22437.call(null,G__22446,G__22447,G__22448);

}
}
});
var mug$domain$stdlib$form22438__5 = (function() { 
var G__22888__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22888 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22889__i = 0, G__22889__a = new Array(arguments.length -  4);
while (G__22889__i < G__22889__a.length) {G__22889__a[G__22889__i] = arguments[G__22889__i + 4]; ++G__22889__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22889__a,0,null);
} 
return G__22888__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22888.cljs$lang$maxFixedArity = 4;
G__22888.cljs$lang$applyTo = (function (arglist__22890){
var a__22196__auto__ = cljs.core.first(arglist__22890);
arglist__22890 = cljs.core.next(arglist__22890);
var b__22197__auto__ = cljs.core.first(arglist__22890);
arglist__22890 = cljs.core.next(arglist__22890);
var c__22198__auto__ = cljs.core.first(arglist__22890);
arglist__22890 = cljs.core.next(arglist__22890);
var d__22199__auto__ = cljs.core.first(arglist__22890);
var more__22200__auto__ = cljs.core.rest(arglist__22890);
return G__22888__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22888.cljs$core$IFn$_invoke$arity$variadic = G__22888__delegate;
return G__22888;
})()
;
mug$domain$stdlib$form22438 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22438__0.call(this);
case 1:
return mug$domain$stdlib$form22438__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22438__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22438__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22891 = null;
if (arguments.length > 4) {
var G__22892__i = 0, G__22892__a = new Array(arguments.length -  4);
while (G__22892__i < G__22892__a.length) {G__22892__a[G__22892__i] = arguments[G__22892__i + 4]; ++G__22892__i;}
G__22891 = new cljs.core.IndexedSeq(G__22892__a,0,null);
}
return mug$domain$stdlib$form22438__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22891);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22438.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22438.cljs$lang$applyTo = mug$domain$stdlib$form22438__5.cljs$lang$applyTo;
mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22438__0;
mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22438__1;
mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22438__2;
mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22438__3;
mug$domain$stdlib$form22438.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22438__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22438;
})()
})();
mug.domain.stdlib.mul = (function (){var signal22460 = (function() { 
var G__22893__delegate = function (opts){
return mug.domain.stdlib.combine((function (p1__22458_SHARP_,p2__22459_SHARP_){
return (p1__22458_SHARP_ * p2__22459_SHARP_);
}),opts);
};
var G__22893 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__22902__i = 0, G__22902__a = new Array(arguments.length -  0);
while (G__22902__i < G__22902__a.length) {G__22902__a[G__22902__i] = arguments[G__22902__i + 0]; ++G__22902__i;}
  opts = new cljs.core.IndexedSeq(G__22902__a,0,null);
} 
return G__22893__delegate.call(this,opts);};
G__22893.cljs$lang$maxFixedArity = 0;
G__22893.cljs$lang$applyTo = (function (arglist__22903){
var opts = cljs.core.seq(arglist__22903);
return G__22893__delegate(opts);
});
G__22893.cljs$core$IFn$_invoke$arity$variadic = G__22893__delegate;
return G__22893;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("mul",signal22460);
return (function() {
var mug$domain$stdlib$form22461 = null;
var mug$domain$stdlib$form22461__0 = (function (){
return signal22460.call(null);
});
var mug$domain$stdlib$form22461__1 = (function (G__22463){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22463))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__22463)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22464){
return mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22464,G__22463));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22460.call(null,G__22463);

}
}
});
var mug$domain$stdlib$form22461__2 = (function (G__22465,G__22466){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22465))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__22465)) || (cljs.core.vector_QMARK_(G__22466)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22467){
return mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22467,G__22465),mug.domain.stdlibm.channel(G__22467,G__22466));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22460.call(null,G__22465,G__22466);

}
}
});
var mug$domain$stdlib$form22461__3 = (function (G__22468,G__22469,G__22470){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22468))){
return mug.domain.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__22468)) || (((cljs.core.vector_QMARK_(G__22469)) || (cljs.core.vector_QMARK_(G__22470)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22471){
return mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22471,G__22468),mug.domain.stdlibm.channel(G__22471,G__22469),mug.domain.stdlibm.channel(G__22471,G__22470));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22460.call(null,G__22468,G__22469,G__22470);

}
}
});
var mug$domain$stdlib$form22461__5 = (function() { 
var G__22904__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22904 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22905__i = 0, G__22905__a = new Array(arguments.length -  4);
while (G__22905__i < G__22905__a.length) {G__22905__a[G__22905__i] = arguments[G__22905__i + 4]; ++G__22905__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22905__a,0,null);
} 
return G__22904__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22904.cljs$lang$maxFixedArity = 4;
G__22904.cljs$lang$applyTo = (function (arglist__22906){
var a__22196__auto__ = cljs.core.first(arglist__22906);
arglist__22906 = cljs.core.next(arglist__22906);
var b__22197__auto__ = cljs.core.first(arglist__22906);
arglist__22906 = cljs.core.next(arglist__22906);
var c__22198__auto__ = cljs.core.first(arglist__22906);
arglist__22906 = cljs.core.next(arglist__22906);
var d__22199__auto__ = cljs.core.first(arglist__22906);
var more__22200__auto__ = cljs.core.rest(arglist__22906);
return G__22904__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22904.cljs$core$IFn$_invoke$arity$variadic = G__22904__delegate;
return G__22904;
})()
;
mug$domain$stdlib$form22461 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22461__0.call(this);
case 1:
return mug$domain$stdlib$form22461__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22461__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22461__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22907 = null;
if (arguments.length > 4) {
var G__22908__i = 0, G__22908__a = new Array(arguments.length -  4);
while (G__22908__i < G__22908__a.length) {G__22908__a[G__22908__i] = arguments[G__22908__i + 4]; ++G__22908__i;}
G__22907 = new cljs.core.IndexedSeq(G__22908__a,0,null);
}
return mug$domain$stdlib$form22461__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22907);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22461.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22461.cljs$lang$applyTo = mug$domain$stdlib$form22461__5.cljs$lang$applyTo;
mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22461__0;
mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22461__1;
mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22461__2;
mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22461__3;
mug$domain$stdlib$form22461.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22461__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22461;
})()
})();
mug.domain.stdlib.stereo = (function mug$domain$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.domain.stdlib.mono = (function mug$domain$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__22504 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22504,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22504,(1),null);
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
var vec__22533 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22533,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22533,(1),null);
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
var G__22542 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.domain.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__22541 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__22541.cljs$core$IFn$_invoke$arity$1 ? fexpr__22541.cljs$core$IFn$_invoke$arity$1(G__22542) : fexpr__22541.call(null,G__22542));
} else {
return (0);
}
});
mug.domain.stdlib.hold = (function mug$domain$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__22544_SHARP_,p2__22543_SHARP_){
if((!((p2__22543_SHARP_ == null)))){
return p2__22543_SHARP_;
} else {
return p1__22544_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.domain.stdlib.seq = (function mug$domain$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___22930 = arguments.length;
var i__5898__auto___22931 = (0);
while(true){
if((i__5898__auto___22931 < len__5897__auto___22930)){
args__5903__auto__.push((arguments[i__5898__auto___22931]));

var G__22932 = (i__5898__auto___22931 + (1));
i__5898__auto___22931 = G__22932;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.domain.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.domain.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__22575_SHARP_){
var or__5162__auto__ = p1__22575_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.domain.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22576_SHARP_){
return (p1__22576_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__22577_SHARP_){
if((p1__22577_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__22577_SHARP_,args);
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
(mug.domain.stdlib.seq.cljs$lang$applyTo = (function (seq22578){
var G__22579 = cljs.core.first(seq22578);
var seq22578__$1 = cljs.core.next(seq22578);
var G__22580 = cljs.core.first(seq22578__$1);
var seq22578__$2 = cljs.core.next(seq22578__$1);
var G__22581 = cljs.core.first(seq22578__$2);
var seq22578__$3 = cljs.core.next(seq22578__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__22579,G__22580,G__22581,seq22578__$3);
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
if(cljs.core.truth_((function (){var G__22610 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__22610) : on_QMARK_.call(null,G__22610));
})())){
return k;
} else {
var G__22933 = (k - (1));
k = G__22933;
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
var vec__22611 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22611,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22611,(1),null);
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
var G__22615 = arguments.length;
switch (G__22615) {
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
var vec__22627 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22627,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22627,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__22630 = edges;
var G__22631 = a;
var G__22632 = d;
var G__22633 = s;
var G__22634 = r;
var G__22635 = (depth - (1));
var G__22636 = (on - 1.0E-9);
return (mug.domain.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.domain.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__22630,G__22631,G__22632,G__22633,G__22634,G__22635,G__22636) : mug.domain.stdlib.adsr_level.call(null,G__22630,G__22631,G__22632,G__22633,G__22634,G__22635,G__22636));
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
mug.domain.stdlib.adsr = (function (){var signal22646 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__22645_SHARP_){
return mug.domain.stdlib.adsr_level(edges,a,d,s,r,(16),mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(p1__22645_SHARP_)));
});
});
var general__22195__auto__ = mug.domain.stdlibm.signal_form("adsr",signal22646);
return (function() {
var mug$domain$stdlib$form22647 = null;
var mug$domain$stdlib$form22647__0 = (function (){
return signal22646.call(null);
});
var mug$domain$stdlib$form22647__1 = (function (G__22653){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22653))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__22653)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22654){
return mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22654,G__22653));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22646.call(null,G__22653);

}
}
});
var mug$domain$stdlib$form22647__2 = (function (G__22655,G__22656){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22655))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__22655)) || (cljs.core.vector_QMARK_(G__22656)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22657){
return mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22657,G__22655),mug.domain.stdlibm.channel(G__22657,G__22656));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22646.call(null,G__22655,G__22656);

}
}
});
var mug$domain$stdlib$form22647__3 = (function (G__22658,G__22659,G__22660){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22658))){
return mug.domain.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__22658)) || (((cljs.core.vector_QMARK_(G__22659)) || (cljs.core.vector_QMARK_(G__22660)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22661){
return mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22661,G__22658),mug.domain.stdlibm.channel(G__22661,G__22659),mug.domain.stdlibm.channel(G__22661,G__22660));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22646.call(null,G__22658,G__22659,G__22660);

}
}
});
var mug$domain$stdlib$form22647__5 = (function() { 
var G__22950__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22950 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22951__i = 0, G__22951__a = new Array(arguments.length -  4);
while (G__22951__i < G__22951__a.length) {G__22951__a[G__22951__i] = arguments[G__22951__i + 4]; ++G__22951__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22951__a,0,null);
} 
return G__22950__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22950.cljs$lang$maxFixedArity = 4;
G__22950.cljs$lang$applyTo = (function (arglist__22952){
var a__22196__auto__ = cljs.core.first(arglist__22952);
arglist__22952 = cljs.core.next(arglist__22952);
var b__22197__auto__ = cljs.core.first(arglist__22952);
arglist__22952 = cljs.core.next(arglist__22952);
var c__22198__auto__ = cljs.core.first(arglist__22952);
arglist__22952 = cljs.core.next(arglist__22952);
var d__22199__auto__ = cljs.core.first(arglist__22952);
var more__22200__auto__ = cljs.core.rest(arglist__22952);
return G__22950__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22950.cljs$core$IFn$_invoke$arity$variadic = G__22950__delegate;
return G__22950;
})()
;
mug$domain$stdlib$form22647 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22647__0.call(this);
case 1:
return mug$domain$stdlib$form22647__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22647__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22647__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22953 = null;
if (arguments.length > 4) {
var G__22954__i = 0, G__22954__a = new Array(arguments.length -  4);
while (G__22954__i < G__22954__a.length) {G__22954__a[G__22954__i] = arguments[G__22954__i + 4]; ++G__22954__i;}
G__22953 = new cljs.core.IndexedSeq(G__22954__a,0,null);
}
return mug$domain$stdlib$form22647__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22953);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22647.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22647.cljs$lang$applyTo = mug$domain$stdlib$form22647__5.cljs$lang$applyTo;
mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22647__0;
mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22647__1;
mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22647__2;
mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22647__3;
mug$domain$stdlib$form22647.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22647__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22647;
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

var G__22971 = (i + dir);
var G__22972 = (((2) * v1) - ic1);
var G__22973 = (((2) * v2) - ic2);
i = G__22971;
ic1 = G__22972;
ic2 = G__22973;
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
var temp__5823__auto___22974 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___22974)){
var prev_22975 = temp__5823__auto___22974;
(wx[i] = (prev_22975.xs[o]));

(wg[i] = (prev_22975.gs[o]));

(wk[i] = (prev_22975.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__22976 = (i + (1));
var G__22977 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.domain.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__22976;
acc = G__22977;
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
var n__5762__auto___22978 = b;
var i_22979 = (0);
while(true){
if((i_22979 < n__5762__auto___22978)){
sample_BANG_(xs,gs,ks,i_22979,(start + i_22979));

var G__22980 = (i_22979 + (1));
i_22979 = G__22980;
continue;
} else {
}
break;
}

var w_22981 = warm_BANG_(start);
st.fill((0));

mug.domain.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_22981 - (1)),(-1),(-1),st,null);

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
mug.domain.stdlib.lpf = (function (){var signal22710 = (function() {
var G__22982 = null;
var G__22982__2 = (function (cutoff,input){
return (mug.domain.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.domain.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__22982__3 = (function (cutoff,q,input){
return mug.domain.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__22982 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22982__2.call(this,cutoff,q);
case 3:
return G__22982__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22982.cljs$core$IFn$_invoke$arity$2 = G__22982__2;
G__22982.cljs$core$IFn$_invoke$arity$3 = G__22982__3;
return G__22982;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("lpf",signal22710);
return (function() {
var mug$domain$stdlib$form22711 = null;
var mug$domain$stdlib$form22711__0 = (function (){
return signal22710.call(null);
});
var mug$domain$stdlib$form22711__1 = (function (G__22713){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22713))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(cljs.core.vector_QMARK_(G__22713)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22714){
return mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22714,G__22713));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22710.call(null,G__22713);

}
}
});
var mug$domain$stdlib$form22711__2 = (function (G__22715,G__22716){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22715))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__22715)) || (cljs.core.vector_QMARK_(G__22716)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22717){
return mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22717,G__22715),mug.domain.stdlibm.channel(G__22717,G__22716));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22710.call(null,G__22715,G__22716);

}
}
});
var mug$domain$stdlib$form22711__3 = (function (G__22718,G__22719,G__22720){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22718))){
return mug.domain.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__22718)) || (((cljs.core.vector_QMARK_(G__22719)) || (cljs.core.vector_QMARK_(G__22720)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22721){
return mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22721,G__22718),mug.domain.stdlibm.channel(G__22721,G__22719),mug.domain.stdlibm.channel(G__22721,G__22720));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22710.call(null,G__22718,G__22719,G__22720);

}
}
});
var mug$domain$stdlib$form22711__5 = (function() { 
var G__22989__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22989 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22991__i = 0, G__22991__a = new Array(arguments.length -  4);
while (G__22991__i < G__22991__a.length) {G__22991__a[G__22991__i] = arguments[G__22991__i + 4]; ++G__22991__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22991__a,0,null);
} 
return G__22989__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22989.cljs$lang$maxFixedArity = 4;
G__22989.cljs$lang$applyTo = (function (arglist__22992){
var a__22196__auto__ = cljs.core.first(arglist__22992);
arglist__22992 = cljs.core.next(arglist__22992);
var b__22197__auto__ = cljs.core.first(arglist__22992);
arglist__22992 = cljs.core.next(arglist__22992);
var c__22198__auto__ = cljs.core.first(arglist__22992);
arglist__22992 = cljs.core.next(arglist__22992);
var d__22199__auto__ = cljs.core.first(arglist__22992);
var more__22200__auto__ = cljs.core.rest(arglist__22992);
return G__22989__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22989.cljs$core$IFn$_invoke$arity$variadic = G__22989__delegate;
return G__22989;
})()
;
mug$domain$stdlib$form22711 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22711__0.call(this);
case 1:
return mug$domain$stdlib$form22711__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22711__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22711__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__22993 = null;
if (arguments.length > 4) {
var G__22994__i = 0, G__22994__a = new Array(arguments.length -  4);
while (G__22994__i < G__22994__a.length) {G__22994__a[G__22994__i] = arguments[G__22994__i + 4]; ++G__22994__i;}
G__22993 = new cljs.core.IndexedSeq(G__22994__a,0,null);
}
return mug$domain$stdlib$form22711__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__22993);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22711.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22711.cljs$lang$applyTo = mug$domain$stdlib$form22711__5.cljs$lang$applyTo;
mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22711__0;
mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22711__1;
mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22711__2;
mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22711__3;
mug$domain$stdlib$form22711.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22711__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22711;
})()
})();
mug.domain.stdlib.hpf = (function (){var signal22723 = (function() {
var G__22995 = null;
var G__22995__2 = (function (cutoff,input){
return (mug.domain.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.domain.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.domain.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__22995__3 = (function (cutoff,q,input){
return mug.domain.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__22995 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22995__2.call(this,cutoff,q);
case 3:
return G__22995__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22995.cljs$core$IFn$_invoke$arity$2 = G__22995__2;
G__22995.cljs$core$IFn$_invoke$arity$3 = G__22995__3;
return G__22995;
})()
;
var general__22195__auto__ = mug.domain.stdlibm.signal_form("hpf",signal22723);
return (function() {
var mug$domain$stdlib$form22724 = null;
var mug$domain$stdlib$form22724__0 = (function (){
return signal22723.call(null);
});
var mug$domain$stdlib$form22724__1 = (function (G__22730){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22730))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__22730)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22731){
return mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$1(mug.domain.stdlibm.channel(G__22731,G__22730));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22723.call(null,G__22730);

}
}
});
var mug$domain$stdlib$form22724__2 = (function (G__22732,G__22733){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22732))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__22732)) || (cljs.core.vector_QMARK_(G__22733)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22734){
return mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel(G__22734,G__22732),mug.domain.stdlibm.channel(G__22734,G__22733));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22723.call(null,G__22732,G__22733);

}
}
});
var mug$domain$stdlib$form22724__3 = (function (G__22735,G__22736,G__22737){
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(G__22735))){
return mug.domain.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__22735)) || (((cljs.core.vector_QMARK_(G__22736)) || (cljs.core.vector_QMARK_(G__22737)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__22738){
return mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlibm.channel(G__22738,G__22735),mug.domain.stdlibm.channel(G__22738,G__22736),mug.domain.stdlibm.channel(G__22738,G__22737));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal22723.call(null,G__22735,G__22736,G__22737);

}
}
});
var mug$domain$stdlib$form22724__5 = (function() { 
var G__22997__delegate = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__22195__auto__,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__22200__auto__], 0));
};
var G__22997 = function (a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = null;
if (arguments.length > 4) {
var G__22999__i = 0, G__22999__a = new Array(arguments.length -  4);
while (G__22999__i < G__22999__a.length) {G__22999__a[G__22999__i] = arguments[G__22999__i + 4]; ++G__22999__i;}
  more__22200__auto__ = new cljs.core.IndexedSeq(G__22999__a,0,null);
} 
return G__22997__delegate.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);};
G__22997.cljs$lang$maxFixedArity = 4;
G__22997.cljs$lang$applyTo = (function (arglist__23008){
var a__22196__auto__ = cljs.core.first(arglist__23008);
arglist__23008 = cljs.core.next(arglist__23008);
var b__22197__auto__ = cljs.core.first(arglist__23008);
arglist__23008 = cljs.core.next(arglist__23008);
var c__22198__auto__ = cljs.core.first(arglist__23008);
arglist__23008 = cljs.core.next(arglist__23008);
var d__22199__auto__ = cljs.core.first(arglist__23008);
var more__22200__auto__ = cljs.core.rest(arglist__23008);
return G__22997__delegate(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,more__22200__auto__);
});
G__22997.cljs$core$IFn$_invoke$arity$variadic = G__22997__delegate;
return G__22997;
})()
;
mug$domain$stdlib$form22724 = function(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__,var_args){
var more__22200__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$domain$stdlib$form22724__0.call(this);
case 1:
return mug$domain$stdlib$form22724__1.call(this,a__22196__auto__);
case 2:
return mug$domain$stdlib$form22724__2.call(this,a__22196__auto__,b__22197__auto__);
case 3:
return mug$domain$stdlib$form22724__3.call(this,a__22196__auto__,b__22197__auto__,c__22198__auto__);
default:
var G__23009 = null;
if (arguments.length > 4) {
var G__23010__i = 0, G__23010__a = new Array(arguments.length -  4);
while (G__23010__i < G__23010__a.length) {G__23010__a[G__23010__i] = arguments[G__23010__i + 4]; ++G__23010__i;}
G__23009 = new cljs.core.IndexedSeq(G__23010__a,0,null);
}
return mug$domain$stdlib$form22724__5.cljs$core$IFn$_invoke$arity$variadic(a__22196__auto__,b__22197__auto__,c__22198__auto__,d__22199__auto__, G__23009);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$domain$stdlib$form22724.cljs$lang$maxFixedArity = 4;
mug$domain$stdlib$form22724.cljs$lang$applyTo = mug$domain$stdlib$form22724__5.cljs$lang$applyTo;
mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$0 = mug$domain$stdlib$form22724__0;
mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$1 = mug$domain$stdlib$form22724__1;
mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$2 = mug$domain$stdlib$form22724__2;
mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$3 = mug$domain$stdlib$form22724__3;
mug$domain$stdlib$form22724.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlib$form22724__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$domain$stdlib$form22724;
})()
})();
