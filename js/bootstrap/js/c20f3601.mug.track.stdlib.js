goog.provide('mug.track.stdlib');
mug.track.stdlib.rate = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((8000));
mug.track.stdlib.norm = (function mug$track$stdlib$norm(t){
return (t / cljs.core.deref(mug.track.stdlib.rate));
});
mug.track.stdlib.byte__GT_signal = (function mug$track$stdlib$byte__GT_signal(x){
return ((cljs.core.mod(x,(256)) - (128)) / (128));
});
mug.track.stdlib.unwrap = (function mug$track$stdlib$unwrap(fnt){
return (fnt.cljs$core$IFn$_invoke$arity$0 ? fnt.cljs$core$IFn$_invoke$arity$0() : fnt.call(null));
});
mug.track.stdlib.midi = (function mug$track$stdlib$midi(n){
return ((440) * Math.pow((2),((n - (69)) / (12))));
});
mug.track.stdlib.step = (function mug$track$stdlib$step(bpm,division){
return (((240) / bpm) / division);
});
mug.track.stdlib.value = (function mug$track$stdlib$value(x,fnt){
if(cljs.core.fn_QMARK_(x)){
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(fnt) : x.call(null,fnt));
} else {
return x;
}
});
mug.track.stdlib.cycles = (function mug$track$stdlib$cycles(freq,shift,fnt){
return ((mug.track.stdlib.norm(mug.track.stdlib.unwrap(fnt)) * freq) + (mug.track.stdlib.value(shift,fnt) / ((2) * Math.PI)));
});
mug.track.stdlib.sine$ = (function mug$track$stdlib$sine$(freq,shift,fnt){
var nt = mug.track.stdlib.norm(mug.track.stdlib.unwrap(fnt));
return Math.sin((((((2) * Math.PI) * nt) * freq) + mug.track.stdlib.value(shift,fnt)));
});
mug.track.stdlib.sine = (function (){var signal21402 = (function() {
var G__21768 = null;
var G__21768__1 = (function (freq){
return (mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.sine.call(null,freq,(0)));
});
var G__21768__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.sine$,freq,shift);
});
G__21768 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21768__1.call(this,freq);
case 2:
return G__21768__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21768.cljs$core$IFn$_invoke$arity$1 = G__21768__1;
G__21768.cljs$core$IFn$_invoke$arity$2 = G__21768__2;
return G__21768;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("sine",signal21402);
return (function() {
var mug$track$stdlib$form21403 = null;
var mug$track$stdlib$form21403__0 = (function (){
return signal21402.call(null);
});
var mug$track$stdlib$form21403__1 = (function (G__21409){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21409))){
return mug.track.stdlibm.built_once("sine");
} else {
if(cljs.core.vector_QMARK_(G__21409)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21410){
return mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21410,G__21409));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21402.call(null,G__21409);

}
}
});
var mug$track$stdlib$form21403__2 = (function (G__21411,G__21412){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21411))){
return mug.track.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__21411)) || (cljs.core.vector_QMARK_(G__21412)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21413){
return mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21413,G__21411),mug.track.stdlibm.channel(G__21413,G__21412));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21402.call(null,G__21411,G__21412);

}
}
});
var mug$track$stdlib$form21403__3 = (function (G__21414,G__21415,G__21416){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21414))){
return mug.track.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__21414)) || (((cljs.core.vector_QMARK_(G__21415)) || (cljs.core.vector_QMARK_(G__21416)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21417){
return mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21417,G__21414),mug.track.stdlibm.channel(G__21417,G__21415),mug.track.stdlibm.channel(G__21417,G__21416));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21402.call(null,G__21414,G__21415,G__21416);

}
}
});
var mug$track$stdlib$form21403__5 = (function() { 
var G__21792__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21792 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21794__i = 0, G__21794__a = new Array(arguments.length -  4);
while (G__21794__i < G__21794__a.length) {G__21794__a[G__21794__i] = arguments[G__21794__i + 4]; ++G__21794__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21794__a,0,null);
} 
return G__21792__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21792.cljs$lang$maxFixedArity = 4;
G__21792.cljs$lang$applyTo = (function (arglist__21795){
var a__21318__auto__ = cljs.core.first(arglist__21795);
arglist__21795 = cljs.core.next(arglist__21795);
var b__21319__auto__ = cljs.core.first(arglist__21795);
arglist__21795 = cljs.core.next(arglist__21795);
var c__21320__auto__ = cljs.core.first(arglist__21795);
arglist__21795 = cljs.core.next(arglist__21795);
var d__21321__auto__ = cljs.core.first(arglist__21795);
var more__21322__auto__ = cljs.core.rest(arglist__21795);
return G__21792__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21792.cljs$core$IFn$_invoke$arity$variadic = G__21792__delegate;
return G__21792;
})()
;
mug$track$stdlib$form21403 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21403__0.call(this);
case 1:
return mug$track$stdlib$form21403__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21403__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21403__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21806 = null;
if (arguments.length > 4) {
var G__21807__i = 0, G__21807__a = new Array(arguments.length -  4);
while (G__21807__i < G__21807__a.length) {G__21807__a[G__21807__i] = arguments[G__21807__i + 4]; ++G__21807__i;}
G__21806 = new cljs.core.IndexedSeq(G__21807__a,0,null);
}
return mug$track$stdlib$form21403__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21806);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21403.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21403.cljs$lang$applyTo = mug$track$stdlib$form21403__5.cljs$lang$applyTo;
mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21403__0;
mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21403__1;
mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21403__2;
mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21403__3;
mug$track$stdlib$form21403.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21403__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21403;
})()
})();
mug.track.stdlib.saw$ = (function mug$track$stdlib$saw$(freq,shift,fnt){
var c = mug.track.stdlib.cycles(freq,shift,fnt);
return ((c - Math.trunc((0.5 + c))) * (2));
});
mug.track.stdlib.saw = (function (){var signal21418 = (function() {
var G__21809 = null;
var G__21809__1 = (function (freq){
return (mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.saw.call(null,freq,(0)));
});
var G__21809__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.saw$,freq,shift);
});
G__21809 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21809__1.call(this,freq);
case 2:
return G__21809__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21809.cljs$core$IFn$_invoke$arity$1 = G__21809__1;
G__21809.cljs$core$IFn$_invoke$arity$2 = G__21809__2;
return G__21809;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("saw",signal21418);
return (function() {
var mug$track$stdlib$form21419 = null;
var mug$track$stdlib$form21419__0 = (function (){
return signal21418.call(null);
});
var mug$track$stdlib$form21419__1 = (function (G__21421){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21421))){
return mug.track.stdlibm.built_once("saw");
} else {
if(cljs.core.vector_QMARK_(G__21421)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21422){
return mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21422,G__21421));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21418.call(null,G__21421);

}
}
});
var mug$track$stdlib$form21419__2 = (function (G__21423,G__21424){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21423))){
return mug.track.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__21423)) || (cljs.core.vector_QMARK_(G__21424)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21425){
return mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21425,G__21423),mug.track.stdlibm.channel(G__21425,G__21424));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21418.call(null,G__21423,G__21424);

}
}
});
var mug$track$stdlib$form21419__3 = (function (G__21426,G__21427,G__21428){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21426))){
return mug.track.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__21426)) || (((cljs.core.vector_QMARK_(G__21427)) || (cljs.core.vector_QMARK_(G__21428)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21429){
return mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21429,G__21426),mug.track.stdlibm.channel(G__21429,G__21427),mug.track.stdlibm.channel(G__21429,G__21428));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21418.call(null,G__21426,G__21427,G__21428);

}
}
});
var mug$track$stdlib$form21419__5 = (function() { 
var G__21817__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21817 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21818__i = 0, G__21818__a = new Array(arguments.length -  4);
while (G__21818__i < G__21818__a.length) {G__21818__a[G__21818__i] = arguments[G__21818__i + 4]; ++G__21818__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21818__a,0,null);
} 
return G__21817__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21817.cljs$lang$maxFixedArity = 4;
G__21817.cljs$lang$applyTo = (function (arglist__21819){
var a__21318__auto__ = cljs.core.first(arglist__21819);
arglist__21819 = cljs.core.next(arglist__21819);
var b__21319__auto__ = cljs.core.first(arglist__21819);
arglist__21819 = cljs.core.next(arglist__21819);
var c__21320__auto__ = cljs.core.first(arglist__21819);
arglist__21819 = cljs.core.next(arglist__21819);
var d__21321__auto__ = cljs.core.first(arglist__21819);
var more__21322__auto__ = cljs.core.rest(arglist__21819);
return G__21817__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21817.cljs$core$IFn$_invoke$arity$variadic = G__21817__delegate;
return G__21817;
})()
;
mug$track$stdlib$form21419 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21419__0.call(this);
case 1:
return mug$track$stdlib$form21419__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21419__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21419__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21821 = null;
if (arguments.length > 4) {
var G__21822__i = 0, G__21822__a = new Array(arguments.length -  4);
while (G__21822__i < G__21822__a.length) {G__21822__a[G__21822__i] = arguments[G__21822__i + 4]; ++G__21822__i;}
G__21821 = new cljs.core.IndexedSeq(G__21822__a,0,null);
}
return mug$track$stdlib$form21419__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21821);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21419.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21419.cljs$lang$applyTo = mug$track$stdlib$form21419__5.cljs$lang$applyTo;
mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21419__0;
mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21419__1;
mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21419__2;
mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21419__3;
mug$track$stdlib$form21419.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21419__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21419;
})()
})();
mug.track.stdlib.pulse$ = (function mug$track$stdlib$pulse$(freq,width,shift,fnt){
var c = mug.track.stdlib.cycles(freq,shift,fnt);
if(((c - Math.floor(c)) < mug.track.stdlib.value(width,fnt))){
return (1);
} else {
return (-1);
}
});
mug.track.stdlib.pulse = (function (){var signal21430 = (function() {
var G__21837 = null;
var G__21837__2 = (function (freq,width){
return (mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.track.stdlib.pulse.call(null,freq,width,(0)));
});
var G__21837__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlib.pulse$,freq,width,shift);
});
G__21837 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__21837__2.call(this,freq,width);
case 3:
return G__21837__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21837.cljs$core$IFn$_invoke$arity$2 = G__21837__2;
G__21837.cljs$core$IFn$_invoke$arity$3 = G__21837__3;
return G__21837;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("pulse",signal21430);
return (function() {
var mug$track$stdlib$form21431 = null;
var mug$track$stdlib$form21431__0 = (function (){
return signal21430.call(null);
});
var mug$track$stdlib$form21431__1 = (function (G__21433){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21433))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(cljs.core.vector_QMARK_(G__21433)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21434){
return mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21434,G__21433));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21430.call(null,G__21433);

}
}
});
var mug$track$stdlib$form21431__2 = (function (G__21435,G__21436){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21435))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__21435)) || (cljs.core.vector_QMARK_(G__21436)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21437){
return mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21437,G__21435),mug.track.stdlibm.channel(G__21437,G__21436));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21430.call(null,G__21435,G__21436);

}
}
});
var mug$track$stdlib$form21431__3 = (function (G__21438,G__21439,G__21440){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21438))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__21438)) || (((cljs.core.vector_QMARK_(G__21439)) || (cljs.core.vector_QMARK_(G__21440)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21441){
return mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21441,G__21438),mug.track.stdlibm.channel(G__21441,G__21439),mug.track.stdlibm.channel(G__21441,G__21440));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21430.call(null,G__21438,G__21439,G__21440);

}
}
});
var mug$track$stdlib$form21431__5 = (function() { 
var G__21841__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21841 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21842__i = 0, G__21842__a = new Array(arguments.length -  4);
while (G__21842__i < G__21842__a.length) {G__21842__a[G__21842__i] = arguments[G__21842__i + 4]; ++G__21842__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21842__a,0,null);
} 
return G__21841__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21841.cljs$lang$maxFixedArity = 4;
G__21841.cljs$lang$applyTo = (function (arglist__21843){
var a__21318__auto__ = cljs.core.first(arglist__21843);
arglist__21843 = cljs.core.next(arglist__21843);
var b__21319__auto__ = cljs.core.first(arglist__21843);
arglist__21843 = cljs.core.next(arglist__21843);
var c__21320__auto__ = cljs.core.first(arglist__21843);
arglist__21843 = cljs.core.next(arglist__21843);
var d__21321__auto__ = cljs.core.first(arglist__21843);
var more__21322__auto__ = cljs.core.rest(arglist__21843);
return G__21841__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21841.cljs$core$IFn$_invoke$arity$variadic = G__21841__delegate;
return G__21841;
})()
;
mug$track$stdlib$form21431 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21431__0.call(this);
case 1:
return mug$track$stdlib$form21431__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21431__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21431__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21844 = null;
if (arguments.length > 4) {
var G__21845__i = 0, G__21845__a = new Array(arguments.length -  4);
while (G__21845__i < G__21845__a.length) {G__21845__a[G__21845__i] = arguments[G__21845__i + 4]; ++G__21845__i;}
G__21844 = new cljs.core.IndexedSeq(G__21845__a,0,null);
}
return mug$track$stdlib$form21431__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21844);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21431.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21431.cljs$lang$applyTo = mug$track$stdlib$form21431__5.cljs$lang$applyTo;
mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21431__0;
mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21431__1;
mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21431__2;
mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21431__3;
mug$track$stdlib$form21431.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21431__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21431;
})()
})();
mug.track.stdlib.square = (function (){var signal21442 = (function() {
var G__21847 = null;
var G__21847__1 = (function (freq){
return (mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.square.call(null,freq,(0)));
});
var G__21847__2 = (function (freq,shift){
return mug.track.stdlib.pulse(freq,0.5,shift);
});
G__21847 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21847__1.call(this,freq);
case 2:
return G__21847__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21847.cljs$core$IFn$_invoke$arity$1 = G__21847__1;
G__21847.cljs$core$IFn$_invoke$arity$2 = G__21847__2;
return G__21847;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("square",signal21442);
return (function() {
var mug$track$stdlib$form21443 = null;
var mug$track$stdlib$form21443__0 = (function (){
return signal21442.call(null);
});
var mug$track$stdlib$form21443__1 = (function (G__21445){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21445))){
return mug.track.stdlibm.built_once("square");
} else {
if(cljs.core.vector_QMARK_(G__21445)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21446){
return mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21446,G__21445));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21442.call(null,G__21445);

}
}
});
var mug$track$stdlib$form21443__2 = (function (G__21447,G__21448){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21447))){
return mug.track.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__21447)) || (cljs.core.vector_QMARK_(G__21448)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21449){
return mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21449,G__21447),mug.track.stdlibm.channel(G__21449,G__21448));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21442.call(null,G__21447,G__21448);

}
}
});
var mug$track$stdlib$form21443__3 = (function (G__21450,G__21451,G__21452){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21450))){
return mug.track.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__21450)) || (((cljs.core.vector_QMARK_(G__21451)) || (cljs.core.vector_QMARK_(G__21452)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21453){
return mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21453,G__21450),mug.track.stdlibm.channel(G__21453,G__21451),mug.track.stdlibm.channel(G__21453,G__21452));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21442.call(null,G__21450,G__21451,G__21452);

}
}
});
var mug$track$stdlib$form21443__5 = (function() { 
var G__21857__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21857 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21858__i = 0, G__21858__a = new Array(arguments.length -  4);
while (G__21858__i < G__21858__a.length) {G__21858__a[G__21858__i] = arguments[G__21858__i + 4]; ++G__21858__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21858__a,0,null);
} 
return G__21857__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21857.cljs$lang$maxFixedArity = 4;
G__21857.cljs$lang$applyTo = (function (arglist__21859){
var a__21318__auto__ = cljs.core.first(arglist__21859);
arglist__21859 = cljs.core.next(arglist__21859);
var b__21319__auto__ = cljs.core.first(arglist__21859);
arglist__21859 = cljs.core.next(arglist__21859);
var c__21320__auto__ = cljs.core.first(arglist__21859);
arglist__21859 = cljs.core.next(arglist__21859);
var d__21321__auto__ = cljs.core.first(arglist__21859);
var more__21322__auto__ = cljs.core.rest(arglist__21859);
return G__21857__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21857.cljs$core$IFn$_invoke$arity$variadic = G__21857__delegate;
return G__21857;
})()
;
mug$track$stdlib$form21443 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21443__0.call(this);
case 1:
return mug$track$stdlib$form21443__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21443__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21443__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21860 = null;
if (arguments.length > 4) {
var G__21861__i = 0, G__21861__a = new Array(arguments.length -  4);
while (G__21861__i < G__21861__a.length) {G__21861__a[G__21861__i] = arguments[G__21861__i + 4]; ++G__21861__i;}
G__21860 = new cljs.core.IndexedSeq(G__21861__a,0,null);
}
return mug$track$stdlib$form21443__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21860);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21443.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21443.cljs$lang$applyTo = mug$track$stdlib$form21443__5.cljs$lang$applyTo;
mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21443__0;
mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21443__1;
mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21443__2;
mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21443__3;
mug$track$stdlib$form21443.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21443__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21443;
})()
})();
mug.track.stdlib.triangle$ = (function mug$track$stdlib$triangle$(freq,shift,fnt){
var phase = (mug.track.stdlib.cycles(freq,shift,fnt) + 0.25);
return ((1) - ((4) * Math.abs(((phase - Math.floor(phase)) - 0.5))));
});
mug.track.stdlib.triangle = (function (){var signal21459 = (function() {
var G__21862 = null;
var G__21862__1 = (function (freq){
return (mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.triangle.call(null,freq,(0)));
});
var G__21862__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.triangle$,freq,shift);
});
G__21862 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21862__1.call(this,freq);
case 2:
return G__21862__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21862.cljs$core$IFn$_invoke$arity$1 = G__21862__1;
G__21862.cljs$core$IFn$_invoke$arity$2 = G__21862__2;
return G__21862;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("triangle",signal21459);
return (function() {
var mug$track$stdlib$form21460 = null;
var mug$track$stdlib$form21460__0 = (function (){
return signal21459.call(null);
});
var mug$track$stdlib$form21460__1 = (function (G__21463){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21463))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(cljs.core.vector_QMARK_(G__21463)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21464){
return mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21464,G__21463));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21459.call(null,G__21463);

}
}
});
var mug$track$stdlib$form21460__2 = (function (G__21465,G__21466){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21465))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__21465)) || (cljs.core.vector_QMARK_(G__21466)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21467){
return mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21467,G__21465),mug.track.stdlibm.channel(G__21467,G__21466));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21459.call(null,G__21465,G__21466);

}
}
});
var mug$track$stdlib$form21460__3 = (function (G__21468,G__21469,G__21470){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21468))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__21468)) || (((cljs.core.vector_QMARK_(G__21469)) || (cljs.core.vector_QMARK_(G__21470)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21471){
return mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21471,G__21468),mug.track.stdlibm.channel(G__21471,G__21469),mug.track.stdlibm.channel(G__21471,G__21470));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21459.call(null,G__21468,G__21469,G__21470);

}
}
});
var mug$track$stdlib$form21460__5 = (function() { 
var G__21863__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21863 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21864__i = 0, G__21864__a = new Array(arguments.length -  4);
while (G__21864__i < G__21864__a.length) {G__21864__a[G__21864__i] = arguments[G__21864__i + 4]; ++G__21864__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21864__a,0,null);
} 
return G__21863__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21863.cljs$lang$maxFixedArity = 4;
G__21863.cljs$lang$applyTo = (function (arglist__21865){
var a__21318__auto__ = cljs.core.first(arglist__21865);
arglist__21865 = cljs.core.next(arglist__21865);
var b__21319__auto__ = cljs.core.first(arglist__21865);
arglist__21865 = cljs.core.next(arglist__21865);
var c__21320__auto__ = cljs.core.first(arglist__21865);
arglist__21865 = cljs.core.next(arglist__21865);
var d__21321__auto__ = cljs.core.first(arglist__21865);
var more__21322__auto__ = cljs.core.rest(arglist__21865);
return G__21863__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21863.cljs$core$IFn$_invoke$arity$variadic = G__21863__delegate;
return G__21863;
})()
;
mug$track$stdlib$form21460 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21460__0.call(this);
case 1:
return mug$track$stdlib$form21460__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21460__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21460__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21866 = null;
if (arguments.length > 4) {
var G__21867__i = 0, G__21867__a = new Array(arguments.length -  4);
while (G__21867__i < G__21867__a.length) {G__21867__a[G__21867__i] = arguments[G__21867__i + 4]; ++G__21867__i;}
G__21866 = new cljs.core.IndexedSeq(G__21867__a,0,null);
}
return mug$track$stdlib$form21460__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21866);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21460.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21460.cljs$lang$applyTo = mug$track$stdlib$form21460__5.cljs$lang$applyTo;
mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21460__0;
mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21460__1;
mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21460__2;
mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21460__3;
mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21460__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21460;
})()
})();
mug.track.stdlib.pcg = (function mug$track$stdlib$pcg(x){
var state = ((Math.imul(x,(747796405)) + (2891336453)) >>> (0));
var word = Math.imul(((state >>> ((state >>> (28)) + (4))) ^ state),(277803737));
return (((word >>> (22)) ^ word) >>> (0));
});
mug.track.stdlib.noise$ = (function mug$track$stdlib$noise$(seed,fnt){
return ((mug.track.stdlib.pcg((mug.track.stdlib.unwrap(fnt) ^ mug.track.stdlib.pcg(seed))) / (2147483648)) - (1));
});
mug.track.stdlib.noise = (function (){var signal21483 = (function() {
var G__21872 = null;
var G__21872__0 = (function (){
return (mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.track.stdlib.noise.call(null,(0)));
});
var G__21872__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.noise$,seed);
});
G__21872 = function(seed){
switch(arguments.length){
case 0:
return G__21872__0.call(this);
case 1:
return G__21872__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21872.cljs$core$IFn$_invoke$arity$0 = G__21872__0;
G__21872.cljs$core$IFn$_invoke$arity$1 = G__21872__1;
return G__21872;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("noise",signal21483);
return (function() {
var mug$track$stdlib$form21484 = null;
var mug$track$stdlib$form21484__0 = (function (){
return signal21483.call(null);
});
var mug$track$stdlib$form21484__1 = (function (G__21486){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21486))){
return mug.track.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__21486)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21487){
return mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21487,G__21486));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21483.call(null,G__21486);

}
}
});
var mug$track$stdlib$form21484__2 = (function (G__21488,G__21489){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21488))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21488)) || (cljs.core.vector_QMARK_(G__21489)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21490){
return mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21490,G__21488),mug.track.stdlibm.channel(G__21490,G__21489));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21483.call(null,G__21488,G__21489);

}
}
});
var mug$track$stdlib$form21484__3 = (function (G__21491,G__21492,G__21493){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21491))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21491)) || (((cljs.core.vector_QMARK_(G__21492)) || (cljs.core.vector_QMARK_(G__21493)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21494){
return mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21494,G__21491),mug.track.stdlibm.channel(G__21494,G__21492),mug.track.stdlibm.channel(G__21494,G__21493));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21483.call(null,G__21491,G__21492,G__21493);

}
}
});
var mug$track$stdlib$form21484__5 = (function() { 
var G__21874__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21874 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21875__i = 0, G__21875__a = new Array(arguments.length -  4);
while (G__21875__i < G__21875__a.length) {G__21875__a[G__21875__i] = arguments[G__21875__i + 4]; ++G__21875__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21875__a,0,null);
} 
return G__21874__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21874.cljs$lang$maxFixedArity = 4;
G__21874.cljs$lang$applyTo = (function (arglist__21876){
var a__21318__auto__ = cljs.core.first(arglist__21876);
arglist__21876 = cljs.core.next(arglist__21876);
var b__21319__auto__ = cljs.core.first(arglist__21876);
arglist__21876 = cljs.core.next(arglist__21876);
var c__21320__auto__ = cljs.core.first(arglist__21876);
arglist__21876 = cljs.core.next(arglist__21876);
var d__21321__auto__ = cljs.core.first(arglist__21876);
var more__21322__auto__ = cljs.core.rest(arglist__21876);
return G__21874__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21874.cljs$core$IFn$_invoke$arity$variadic = G__21874__delegate;
return G__21874;
})()
;
mug$track$stdlib$form21484 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21484__0.call(this);
case 1:
return mug$track$stdlib$form21484__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21484__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21484__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21877 = null;
if (arguments.length > 4) {
var G__21878__i = 0, G__21878__a = new Array(arguments.length -  4);
while (G__21878__i < G__21878__a.length) {G__21878__a[G__21878__i] = arguments[G__21878__i + 4]; ++G__21878__i;}
G__21877 = new cljs.core.IndexedSeq(G__21878__a,0,null);
}
return mug$track$stdlib$form21484__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21877);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21484.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21484.cljs$lang$applyTo = mug$track$stdlib$form21484__5.cljs$lang$applyTo;
mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21484__0;
mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21484__1;
mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21484__2;
mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21484__3;
mug$track$stdlib$form21484.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21484__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21484;
})()
})();
mug.track.stdlib.gain = (function (){var signal21509 = (function() {
var G__21879 = null;
var G__21879__1 = (function (level){
return (function (p1__21507_SHARP_){
return (level * p1__21507_SHARP_);
});
});
var G__21879__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__21506_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__21506_SHARP_) : value.call(null,p1__21506_SHARP_)));
});
} else {
return (level * value);
}
});
G__21879 = function(value,level){
switch(arguments.length){
case 1:
return G__21879__1.call(this,value);
case 2:
return G__21879__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21879.cljs$core$IFn$_invoke$arity$1 = G__21879__1;
G__21879.cljs$core$IFn$_invoke$arity$2 = G__21879__2;
return G__21879;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("gain",signal21509);
return (function() {
var mug$track$stdlib$form21510 = null;
var mug$track$stdlib$form21510__0 = (function (){
return signal21509.call(null);
});
var mug$track$stdlib$form21510__1 = (function (G__21512){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21512))){
return mug.track.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__21512)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21513){
return mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21513,G__21512));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21509.call(null,G__21512);

}
}
});
var mug$track$stdlib$form21510__2 = (function (G__21514,G__21515){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21514))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21514)) || (cljs.core.vector_QMARK_(G__21515)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21516){
return mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21516,G__21514),mug.track.stdlibm.channel(G__21516,G__21515));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21509.call(null,G__21514,G__21515);

}
}
});
var mug$track$stdlib$form21510__3 = (function (G__21517,G__21518,G__21519){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21517))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21517)) || (((cljs.core.vector_QMARK_(G__21518)) || (cljs.core.vector_QMARK_(G__21519)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21520){
return mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21520,G__21517),mug.track.stdlibm.channel(G__21520,G__21518),mug.track.stdlibm.channel(G__21520,G__21519));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21509.call(null,G__21517,G__21518,G__21519);

}
}
});
var mug$track$stdlib$form21510__5 = (function() { 
var G__21883__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21883 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21884__i = 0, G__21884__a = new Array(arguments.length -  4);
while (G__21884__i < G__21884__a.length) {G__21884__a[G__21884__i] = arguments[G__21884__i + 4]; ++G__21884__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21884__a,0,null);
} 
return G__21883__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21883.cljs$lang$maxFixedArity = 4;
G__21883.cljs$lang$applyTo = (function (arglist__21885){
var a__21318__auto__ = cljs.core.first(arglist__21885);
arglist__21885 = cljs.core.next(arglist__21885);
var b__21319__auto__ = cljs.core.first(arglist__21885);
arglist__21885 = cljs.core.next(arglist__21885);
var c__21320__auto__ = cljs.core.first(arglist__21885);
arglist__21885 = cljs.core.next(arglist__21885);
var d__21321__auto__ = cljs.core.first(arglist__21885);
var more__21322__auto__ = cljs.core.rest(arglist__21885);
return G__21883__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21883.cljs$core$IFn$_invoke$arity$variadic = G__21883__delegate;
return G__21883;
})()
;
mug$track$stdlib$form21510 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21510__0.call(this);
case 1:
return mug$track$stdlib$form21510__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21510__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21510__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21890 = null;
if (arguments.length > 4) {
var G__21891__i = 0, G__21891__a = new Array(arguments.length -  4);
while (G__21891__i < G__21891__a.length) {G__21891__a[G__21891__i] = arguments[G__21891__i + 4]; ++G__21891__i;}
G__21890 = new cljs.core.IndexedSeq(G__21891__a,0,null);
}
return mug$track$stdlib$form21510__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21890);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21510.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21510.cljs$lang$applyTo = mug$track$stdlib$form21510__5.cljs$lang$applyTo;
mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21510__0;
mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21510__1;
mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21510__2;
mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21510__3;
mug$track$stdlib$form21510.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21510__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21510;
})()
})();
mug.track.stdlib.tanh$ = (function mug$track$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.track.stdlib.tanh = (function (){var signal21539 = (function() {
var G__21894 = null;
var G__21894__1 = (function (input){
return (mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.track.stdlib.tanh.call(null,(1),input));
});
var G__21894__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__21894 = function(drive,input){
switch(arguments.length){
case 1:
return G__21894__1.call(this,drive);
case 2:
return G__21894__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21894.cljs$core$IFn$_invoke$arity$1 = G__21894__1;
G__21894.cljs$core$IFn$_invoke$arity$2 = G__21894__2;
return G__21894;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("tanh",signal21539);
return (function() {
var mug$track$stdlib$form21540 = null;
var mug$track$stdlib$form21540__0 = (function (){
return signal21539.call(null);
});
var mug$track$stdlib$form21540__1 = (function (G__21544){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21544))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__21544)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21545){
return mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21545,G__21544));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21539.call(null,G__21544);

}
}
});
var mug$track$stdlib$form21540__2 = (function (G__21546,G__21547){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21546))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21546)) || (cljs.core.vector_QMARK_(G__21547)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21548){
return mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21548,G__21546),mug.track.stdlibm.channel(G__21548,G__21547));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21539.call(null,G__21546,G__21547);

}
}
});
var mug$track$stdlib$form21540__3 = (function (G__21549,G__21550,G__21551){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21549))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21549)) || (((cljs.core.vector_QMARK_(G__21550)) || (cljs.core.vector_QMARK_(G__21551)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21552){
return mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21552,G__21549),mug.track.stdlibm.channel(G__21552,G__21550),mug.track.stdlibm.channel(G__21552,G__21551));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21539.call(null,G__21549,G__21550,G__21551);

}
}
});
var mug$track$stdlib$form21540__5 = (function() { 
var G__21895__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21895 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21896__i = 0, G__21896__a = new Array(arguments.length -  4);
while (G__21896__i < G__21896__a.length) {G__21896__a[G__21896__i] = arguments[G__21896__i + 4]; ++G__21896__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21896__a,0,null);
} 
return G__21895__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21895.cljs$lang$maxFixedArity = 4;
G__21895.cljs$lang$applyTo = (function (arglist__21897){
var a__21318__auto__ = cljs.core.first(arglist__21897);
arglist__21897 = cljs.core.next(arglist__21897);
var b__21319__auto__ = cljs.core.first(arglist__21897);
arglist__21897 = cljs.core.next(arglist__21897);
var c__21320__auto__ = cljs.core.first(arglist__21897);
arglist__21897 = cljs.core.next(arglist__21897);
var d__21321__auto__ = cljs.core.first(arglist__21897);
var more__21322__auto__ = cljs.core.rest(arglist__21897);
return G__21895__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21895.cljs$core$IFn$_invoke$arity$variadic = G__21895__delegate;
return G__21895;
})()
;
mug$track$stdlib$form21540 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21540__0.call(this);
case 1:
return mug$track$stdlib$form21540__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21540__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21540__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21899 = null;
if (arguments.length > 4) {
var G__21900__i = 0, G__21900__a = new Array(arguments.length -  4);
while (G__21900__i < G__21900__a.length) {G__21900__a[G__21900__i] = arguments[G__21900__i + 4]; ++G__21900__i;}
G__21899 = new cljs.core.IndexedSeq(G__21900__a,0,null);
}
return mug$track$stdlib$form21540__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21899);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21540.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21540.cljs$lang$applyTo = mug$track$stdlib$form21540__5.cljs$lang$applyTo;
mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21540__0;
mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21540__1;
mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21540__2;
mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21540__3;
mug$track$stdlib$form21540.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21540__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21540;
})()
})();
mug.track.stdlib.combine = (function mug$track$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__21557 = (fs[(0)]);
return (fexpr__21557.cljs$core$IFn$_invoke$arity$1 ? fexpr__21557.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21557.call(null,fnt));
})();
while(true){
if((i < n)){
var G__21904 = (i + (1));
var G__21905 = (function (){var G__21559 = acc;
var G__21560 = (function (){var fexpr__21561 = (fs[i]);
return (fexpr__21561.cljs$core$IFn$_invoke$arity$1 ? fexpr__21561.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21561.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__21559,G__21560) : op.call(null,G__21559,G__21560));
})();
i = G__21904;
acc = G__21905;
continue;
} else {
return acc;
}
break;
}
});
});
mug.track.stdlib.add = (function (){var signal21564 = (function() { 
var G__21906__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21562_SHARP_,p2__21563_SHARP_){
return (p1__21562_SHARP_ + p2__21563_SHARP_);
}),opts);
};
var G__21906 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21907__i = 0, G__21907__a = new Array(arguments.length -  0);
while (G__21907__i < G__21907__a.length) {G__21907__a[G__21907__i] = arguments[G__21907__i + 0]; ++G__21907__i;}
  opts = new cljs.core.IndexedSeq(G__21907__a,0,null);
} 
return G__21906__delegate.call(this,opts);};
G__21906.cljs$lang$maxFixedArity = 0;
G__21906.cljs$lang$applyTo = (function (arglist__21908){
var opts = cljs.core.seq(arglist__21908);
return G__21906__delegate(opts);
});
G__21906.cljs$core$IFn$_invoke$arity$variadic = G__21906__delegate;
return G__21906;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("add",signal21564);
return (function() {
var mug$track$stdlib$form21565 = null;
var mug$track$stdlib$form21565__0 = (function (){
return signal21564.call(null);
});
var mug$track$stdlib$form21565__1 = (function (G__21567){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21567))){
return mug.track.stdlibm.built_once("add");
} else {
if(cljs.core.vector_QMARK_(G__21567)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21568){
return mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21568,G__21567));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21564.call(null,G__21567);

}
}
});
var mug$track$stdlib$form21565__2 = (function (G__21569,G__21570){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21569))){
return mug.track.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__21569)) || (cljs.core.vector_QMARK_(G__21570)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21571){
return mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21571,G__21569),mug.track.stdlibm.channel(G__21571,G__21570));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21564.call(null,G__21569,G__21570);

}
}
});
var mug$track$stdlib$form21565__3 = (function (G__21572,G__21573,G__21574){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21572))){
return mug.track.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__21572)) || (((cljs.core.vector_QMARK_(G__21573)) || (cljs.core.vector_QMARK_(G__21574)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21575){
return mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21575,G__21572),mug.track.stdlibm.channel(G__21575,G__21573),mug.track.stdlibm.channel(G__21575,G__21574));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21564.call(null,G__21572,G__21573,G__21574);

}
}
});
var mug$track$stdlib$form21565__5 = (function() { 
var G__21911__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21911 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21916__i = 0, G__21916__a = new Array(arguments.length -  4);
while (G__21916__i < G__21916__a.length) {G__21916__a[G__21916__i] = arguments[G__21916__i + 4]; ++G__21916__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21916__a,0,null);
} 
return G__21911__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21911.cljs$lang$maxFixedArity = 4;
G__21911.cljs$lang$applyTo = (function (arglist__21917){
var a__21318__auto__ = cljs.core.first(arglist__21917);
arglist__21917 = cljs.core.next(arglist__21917);
var b__21319__auto__ = cljs.core.first(arglist__21917);
arglist__21917 = cljs.core.next(arglist__21917);
var c__21320__auto__ = cljs.core.first(arglist__21917);
arglist__21917 = cljs.core.next(arglist__21917);
var d__21321__auto__ = cljs.core.first(arglist__21917);
var more__21322__auto__ = cljs.core.rest(arglist__21917);
return G__21911__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21911.cljs$core$IFn$_invoke$arity$variadic = G__21911__delegate;
return G__21911;
})()
;
mug$track$stdlib$form21565 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21565__0.call(this);
case 1:
return mug$track$stdlib$form21565__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21565__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21565__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21918 = null;
if (arguments.length > 4) {
var G__21919__i = 0, G__21919__a = new Array(arguments.length -  4);
while (G__21919__i < G__21919__a.length) {G__21919__a[G__21919__i] = arguments[G__21919__i + 4]; ++G__21919__i;}
G__21918 = new cljs.core.IndexedSeq(G__21919__a,0,null);
}
return mug$track$stdlib$form21565__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21918);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21565.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21565.cljs$lang$applyTo = mug$track$stdlib$form21565__5.cljs$lang$applyTo;
mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21565__0;
mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21565__1;
mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21565__2;
mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21565__3;
mug$track$stdlib$form21565.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21565__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21565;
})()
})();
mug.track.stdlib.mul = (function (){var signal21579 = (function() { 
var G__21920__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21577_SHARP_,p2__21578_SHARP_){
return (p1__21577_SHARP_ * p2__21578_SHARP_);
}),opts);
};
var G__21920 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21921__i = 0, G__21921__a = new Array(arguments.length -  0);
while (G__21921__i < G__21921__a.length) {G__21921__a[G__21921__i] = arguments[G__21921__i + 0]; ++G__21921__i;}
  opts = new cljs.core.IndexedSeq(G__21921__a,0,null);
} 
return G__21920__delegate.call(this,opts);};
G__21920.cljs$lang$maxFixedArity = 0;
G__21920.cljs$lang$applyTo = (function (arglist__21922){
var opts = cljs.core.seq(arglist__21922);
return G__21920__delegate(opts);
});
G__21920.cljs$core$IFn$_invoke$arity$variadic = G__21920__delegate;
return G__21920;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("mul",signal21579);
return (function() {
var mug$track$stdlib$form21580 = null;
var mug$track$stdlib$form21580__0 = (function (){
return signal21579.call(null);
});
var mug$track$stdlib$form21580__1 = (function (G__21582){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21582))){
return mug.track.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__21582)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21583){
return mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21583,G__21582));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21579.call(null,G__21582);

}
}
});
var mug$track$stdlib$form21580__2 = (function (G__21586,G__21587){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21586))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21586)) || (cljs.core.vector_QMARK_(G__21587)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21588){
return mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21588,G__21586),mug.track.stdlibm.channel(G__21588,G__21587));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21579.call(null,G__21586,G__21587);

}
}
});
var mug$track$stdlib$form21580__3 = (function (G__21589,G__21590,G__21591){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21589))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21589)) || (((cljs.core.vector_QMARK_(G__21590)) || (cljs.core.vector_QMARK_(G__21591)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21592){
return mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21592,G__21589),mug.track.stdlibm.channel(G__21592,G__21590),mug.track.stdlibm.channel(G__21592,G__21591));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21579.call(null,G__21589,G__21590,G__21591);

}
}
});
var mug$track$stdlib$form21580__5 = (function() { 
var G__21923__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21923 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21924__i = 0, G__21924__a = new Array(arguments.length -  4);
while (G__21924__i < G__21924__a.length) {G__21924__a[G__21924__i] = arguments[G__21924__i + 4]; ++G__21924__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21924__a,0,null);
} 
return G__21923__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21923.cljs$lang$maxFixedArity = 4;
G__21923.cljs$lang$applyTo = (function (arglist__21925){
var a__21318__auto__ = cljs.core.first(arglist__21925);
arglist__21925 = cljs.core.next(arglist__21925);
var b__21319__auto__ = cljs.core.first(arglist__21925);
arglist__21925 = cljs.core.next(arglist__21925);
var c__21320__auto__ = cljs.core.first(arglist__21925);
arglist__21925 = cljs.core.next(arglist__21925);
var d__21321__auto__ = cljs.core.first(arglist__21925);
var more__21322__auto__ = cljs.core.rest(arglist__21925);
return G__21923__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21923.cljs$core$IFn$_invoke$arity$variadic = G__21923__delegate;
return G__21923;
})()
;
mug$track$stdlib$form21580 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21580__0.call(this);
case 1:
return mug$track$stdlib$form21580__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21580__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21580__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21926 = null;
if (arguments.length > 4) {
var G__21927__i = 0, G__21927__a = new Array(arguments.length -  4);
while (G__21927__i < G__21927__a.length) {G__21927__a[G__21927__i] = arguments[G__21927__i + 4]; ++G__21927__i;}
G__21926 = new cljs.core.IndexedSeq(G__21927__a,0,null);
}
return mug$track$stdlib$form21580__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21926);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21580.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21580.cljs$lang$applyTo = mug$track$stdlib$form21580__5.cljs$lang$applyTo;
mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21580__0;
mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21580__1;
mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21580__2;
mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21580__3;
mug$track$stdlib$form21580.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21580__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21580;
})()
})();
mug.track.stdlib.stereo = (function mug$track$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.track.stdlib.mono = (function mug$track$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__21595 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21595,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21595,(1),null);
return (function (fnt){
return (((left.cljs$core$IFn$_invoke$arity$1 ? left.cljs$core$IFn$_invoke$arity$1(fnt) : left.call(null,fnt)) + (right.cljs$core$IFn$_invoke$arity$1 ? right.cljs$core$IFn$_invoke$arity$1(fnt) : right.call(null,fnt))) / (2));
});
} else {
return signal;
}
});
mug.track.stdlib.angle = (function mug$track$stdlib$angle(position,fnt){
return ((((cljs.core.fn_QMARK_(position))?(position.cljs$core$IFn$_invoke$arity$1 ? position.cljs$core$IFn$_invoke$arity$1(fnt) : position.call(null,fnt)):position) + (1)) * (Math.PI / (4)));
});
mug.track.stdlib.pan = (function mug$track$stdlib$pan(signal,position){
var vec__21599 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21599,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21599,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (fnt){
return ((left.cljs$core$IFn$_invoke$arity$1 ? left.cljs$core$IFn$_invoke$arity$1(fnt) : left.call(null,fnt)) * Math.cos(mug.track.stdlib.angle(position,fnt)));
}),(function (fnt){
return ((right.cljs$core$IFn$_invoke$arity$1 ? right.cljs$core$IFn$_invoke$arity$1(fnt) : right.call(null,fnt)) * Math.sin(mug.track.stdlib.angle(position,fnt)));
})], null);
});
mug.track.stdlib.seq$ = (function mug$track$stdlib$seq$(len,freqs,cums,total,oscs,fnt){
var t = mug.track.stdlib.norm(mug.track.stdlib.unwrap(fnt));
var n = cljs.core.count(freqs);
var loop = Math.floor((t / (n * len)));
var i = cljs.core.mod(Math.floor((t / len)),n);
var f = (freqs.cljs$core$IFn$_invoke$arity$1 ? freqs.cljs$core$IFn$_invoke$arity$1(i) : freqs.call(null,i));
if((f > (0))){
var cycles = (((loop * total) + (cums.cljs$core$IFn$_invoke$arity$1 ? cums.cljs$core$IFn$_invoke$arity$1(i) : cums.call(null,i))) + (f * (t - (len * ((loop * n) + i)))));
var G__21603 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.track.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__21602 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__21602.cljs$core$IFn$_invoke$arity$1 ? fexpr__21602.cljs$core$IFn$_invoke$arity$1(G__21603) : fexpr__21602.call(null,G__21603));
} else {
return (0);
}
});
mug.track.stdlib.hold = (function mug$track$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__21605_SHARP_,p2__21604_SHARP_){
if((!((p2__21604_SHARP_ == null)))){
return p2__21604_SHARP_;
} else {
return p1__21605_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.track.stdlib.seq = (function mug$track$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21932 = arguments.length;
var i__5898__auto___21933 = (0);
while(true){
if((i__5898__auto___21933 < len__5897__auto___21932)){
args__5903__auto__.push((arguments[i__5898__auto___21933]));

var G__21934 = (i__5898__auto___21933 + (1));
i__5898__auto___21933 = G__21934;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21608_SHARP_){
var or__5162__auto__ = p1__21608_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.track.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21609_SHARP_){
return (p1__21609_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21610_SHARP_){
if((p1__21610_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__21610_SHARP_,args);
} else {
return null;
}
}),freqs);
return (function (fnt){
return mug.track.stdlib.seq$(len,freqs,cums,total,oscs,fnt);
});
}));

(mug.track.stdlib.seq.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.track.stdlib.seq.cljs$lang$applyTo = (function (seq21611){
var G__21612 = cljs.core.first(seq21611);
var seq21611__$1 = cljs.core.next(seq21611);
var G__21613 = cljs.core.first(seq21611__$1);
var seq21611__$2 = cljs.core.next(seq21611__$1);
var G__21614 = cljs.core.first(seq21611__$2);
var seq21611__$3 = cljs.core.next(seq21611__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21612,G__21613,G__21614,seq21611__$3);
}));

mug.track.stdlib.gate_on_QMARK_ = (function mug$track$stdlib$gate_on_QMARK_(x){
var and__5160__auto__ = x;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(x,(0));
} else {
return and__5160__auto__;
}
});
mug.track.stdlib.gate_edges = (function mug$track$stdlib$gate_edges(len,on_QMARK_,width,t){
var n = cljs.core.count(on_QMARK_);
var i = Math.floor((t / len));
var stop = cljs.core.max.cljs$core$IFn$_invoke$arity$2((-1),(i - n));
var k = (function (){var k = i;
while(true){
if((k <= stop)){
return null;
} else {
if(cljs.core.truth_((function (){var G__21618 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__21618) : on_QMARK_.call(null,G__21618));
})())){
return k;
} else {
var G__21936 = (k - (1));
k = G__21936;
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
mug.track.stdlib.gate$ = (function mug$track$stdlib$gate$(edges,fnt){
var t = mug.track.stdlib.norm(mug.track.stdlib.unwrap(fnt));
var vec__21619 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21619,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21619,(1),null);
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
mug.track.stdlib.gate = (function mug$track$stdlib$gate(var_args){
var G__21623 = arguments.length;
switch (G__21623) {
case 3:
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 2:
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$3 = (function (len,pattern,width){
var edges = cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlib.gate_edges,len,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.gate_on_QMARK_,pattern),width);
return cljs.core.with_meta(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.gate$,edges),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"edges","edges",-694791395),edges], null));
}));

(mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$2 = (function (len,pattern){
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$3(len,pattern,0.5);
}));

(mug.track.stdlib.gate.cljs$lang$maxFixedArity = 3);

mug.track.stdlib.attack_decay = (function mug$track$stdlib$attack_decay(a,d,s,l0,x){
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
mug.track.stdlib.adsr_level = (function mug$track$stdlib$adsr_level(edges,a,d,s,r,depth,t){
var temp__5823__auto__ = (((depth > (0)))?(edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t)):null);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__21624 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21624,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21624,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__21627 = edges;
var G__21628 = a;
var G__21629 = d;
var G__21630 = s;
var G__21631 = r;
var G__21632 = (depth - (1));
var G__21633 = (on - 1.0E-9);
return (mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__21627,G__21628,G__21629,G__21630,G__21631,G__21632,G__21633) : mug.track.stdlib.adsr_level.call(null,G__21627,G__21628,G__21629,G__21630,G__21631,G__21632,G__21633));
})():(0));
if((t < off)){
return mug.track.stdlib.attack_decay(a,d,s,l0,x);
} else {
return (mug.track.stdlib.attack_decay(a,d,s,l0,x) * (((r > (0)))?cljs.core.max.cljs$core$IFn$_invoke$arity$2((0),((1) - ((t - off) / r))):(0)));
}
} else {
return (0);
}
});
mug.track.stdlib.adsr = (function (){var signal21635 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__21634_SHARP_){
return mug.track.stdlib.adsr_level(edges,a,d,s,r,(16),mug.track.stdlib.norm(mug.track.stdlib.unwrap(p1__21634_SHARP_)));
});
});
var general__21317__auto__ = mug.track.stdlibm.signal_form("adsr",signal21635);
return (function() {
var mug$track$stdlib$form21636 = null;
var mug$track$stdlib$form21636__0 = (function (){
return signal21635.call(null);
});
var mug$track$stdlib$form21636__1 = (function (G__21638){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21638))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__21638)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21639){
return mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21639,G__21638));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21635.call(null,G__21638);

}
}
});
var mug$track$stdlib$form21636__2 = (function (G__21640,G__21641){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21640))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21640)) || (cljs.core.vector_QMARK_(G__21641)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21642){
return mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21642,G__21640),mug.track.stdlibm.channel(G__21642,G__21641));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21635.call(null,G__21640,G__21641);

}
}
});
var mug$track$stdlib$form21636__3 = (function (G__21643,G__21644,G__21645){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21643))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21643)) || (((cljs.core.vector_QMARK_(G__21644)) || (cljs.core.vector_QMARK_(G__21645)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21646){
return mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21646,G__21643),mug.track.stdlibm.channel(G__21646,G__21644),mug.track.stdlibm.channel(G__21646,G__21645));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21635.call(null,G__21643,G__21644,G__21645);

}
}
});
var mug$track$stdlib$form21636__5 = (function() { 
var G__21952__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21952 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21953__i = 0, G__21953__a = new Array(arguments.length -  4);
while (G__21953__i < G__21953__a.length) {G__21953__a[G__21953__i] = arguments[G__21953__i + 4]; ++G__21953__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21953__a,0,null);
} 
return G__21952__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21952.cljs$lang$maxFixedArity = 4;
G__21952.cljs$lang$applyTo = (function (arglist__21954){
var a__21318__auto__ = cljs.core.first(arglist__21954);
arglist__21954 = cljs.core.next(arglist__21954);
var b__21319__auto__ = cljs.core.first(arglist__21954);
arglist__21954 = cljs.core.next(arglist__21954);
var c__21320__auto__ = cljs.core.first(arglist__21954);
arglist__21954 = cljs.core.next(arglist__21954);
var d__21321__auto__ = cljs.core.first(arglist__21954);
var more__21322__auto__ = cljs.core.rest(arglist__21954);
return G__21952__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21952.cljs$core$IFn$_invoke$arity$variadic = G__21952__delegate;
return G__21952;
})()
;
mug$track$stdlib$form21636 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21636__0.call(this);
case 1:
return mug$track$stdlib$form21636__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21636__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21636__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21955 = null;
if (arguments.length > 4) {
var G__21956__i = 0, G__21956__a = new Array(arguments.length -  4);
while (G__21956__i < G__21956__a.length) {G__21956__a[G__21956__i] = arguments[G__21956__i + 4]; ++G__21956__i;}
G__21955 = new cljs.core.IndexedSeq(G__21956__a,0,null);
}
return mug$track$stdlib$form21636__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21955);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21636.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21636.cljs$lang$applyTo = mug$track$stdlib$form21636__5.cljs$lang$applyTo;
mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21636__0;
mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21636__1;
mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21636__2;
mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21636__3;
mug$track$stdlib$form21636.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21636__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21636;
})()
})();
mug.track.stdlib.svf_block = 0.05;
mug.track.stdlib.svf_nepers = (20);
mug.track.stdlib.svf_max_warm = (2);
mug.track.stdlib.svf_kept = (48);
mug.track.stdlib.fnt_at = (function mug$track$stdlib$fnt_at(x){
return cljs.core.with_meta((function (){
return x;
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
});
mug.track.stdlib.svf_g = (function mug$track$stdlib$svf_g(r,fc){
return Math.tan(((Math.PI * cljs.core.min.cljs$core$IFn$_invoke$arity$2((0.49 * r),cljs.core.max.cljs$core$IFn$_invoke$arity$2((1),fc))) / r));
});
mug.track.stdlib.svf_k = (function mug$track$stdlib$svf_k(q){
return ((1) / cljs.core.max.cljs$core$IFn$_invoke$arity$2(0.01,q));
});
mug.track.stdlib.svf_decay = (function mug$track$stdlib$svf_decay(g,k){
if((k < (2))){
return (0.5 * Math.log(((((1) + (g * k)) + (g * g)) / (((1) - (g * k)) + (g * g)))));
} else {
var p = (((- k) + Math.sqrt(((k * k) - (4)))) / (2));
return (- Math.log(Math.abs((((1) + (g * p)) / ((1) - (g * p))))));
}
});
mug.track.stdlib.svf_run = (function mug$track$stdlib$svf_run(high_QMARK_,xs,gs,ks,from,to,dir,st,out){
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

var G__21974 = (i + dir);
var G__21975 = (((2) * v1) - ic1);
var G__21976 = (((2) * v2) - ic2);
i = G__21974;
ic1 = G__21975;
ic2 = G__21976;
continue;
}
break;
}
});
mug.track.stdlib.svf = (function mug$track$stdlib$svf(mode,cutoff,q,input){
var r = cljs.core.deref(mug.track.stdlib.rate);
var b = Math.round((r * mug.track.stdlib.svf_block));
var cap = Math.round((r * mug.track.stdlib.svf_max_warm));
var high_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"high","high",2027297808));
var const_QMARK_ = (!(((cljs.core.fn_QMARK_(cutoff)) || (cljs.core.fn_QMARK_(q)))));
var g0 = ((const_QMARK_)?mug.track.stdlib.svf_g(r,cutoff):null);
var k0 = ((const_QMARK_)?mug.track.stdlib.svf_k(q):null);
var d0 = ((const_QMARK_)?mug.track.stdlib.svf_decay(g0,k0):null);
var sample_BANG_ = (function (xs,gs,ks,i,x){
var f = mug.track.stdlib.fnt_at(x);
(xs[i] = (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(f) : input.call(null,f)));

(gs[i] = ((const_QMARK_)?g0:mug.track.stdlib.svf_g(r,mug.track.stdlib.value(cutoff,f))));

return (ks[i] = ((const_QMARK_)?k0:mug.track.stdlib.svf_k(mug.track.stdlib.value(q,f))));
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
if((((acc >= mug.track.stdlib.svf_nepers)) || ((((i >= cap)) || ((((start >= (0))) && ((x < (0))))))))){
return i;
} else {
var j = Math.floor((x / b));
var o = (x - (j * b));
var temp__5823__auto___21980 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___21980)){
var prev_21981 = temp__5823__auto___21980;
(wx[i] = (prev_21981.xs[o]));

(wg[i] = (prev_21981.gs[o]));

(wk[i] = (prev_21981.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__21982 = (i + (1));
var G__21983 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.track.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__21982;
acc = G__21983;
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
var n__5762__auto___21987 = b;
var i_21988 = (0);
while(true){
if((i_21988 < n__5762__auto___21987)){
sample_BANG_(xs,gs,ks,i_21988,(start + i_21988));

var G__21990 = (i_21988 + (1));
i_21988 = G__21990;
continue;
} else {
}
break;
}

var w_21991 = warm_BANG_(start);
st.fill((0));

mug.track.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_21991 - (1)),(-1),(-1),st,null);

mug.track.stdlib.svf_run(high_QMARK_,xs,gs,ks,(0),b,(1),st,out);

var block = ({"xs": xs, "gs": gs, "ks": ks, "out": out});
blocks.set(j,block);

if((blocks.size > mug.track.stdlib.svf_kept)){
blocks.delete(blocks.keys().next().value);
} else {
}

return block;
});
return (function (fnt){
var t = Math.floor(mug.track.stdlib.unwrap(fnt));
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
mug.track.stdlib.lpf = (function (){var signal21686 = (function() {
var G__21993 = null;
var G__21993__2 = (function (cutoff,input){
return (mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__21993__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__21993 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21993__2.call(this,cutoff,q);
case 3:
return G__21993__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21993.cljs$core$IFn$_invoke$arity$2 = G__21993__2;
G__21993.cljs$core$IFn$_invoke$arity$3 = G__21993__3;
return G__21993;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("lpf",signal21686);
return (function() {
var mug$track$stdlib$form21687 = null;
var mug$track$stdlib$form21687__0 = (function (){
return signal21686.call(null);
});
var mug$track$stdlib$form21687__1 = (function (G__21690){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21690))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(cljs.core.vector_QMARK_(G__21690)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21691){
return mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21691,G__21690));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21686.call(null,G__21690);

}
}
});
var mug$track$stdlib$form21687__2 = (function (G__21692,G__21693){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21692))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__21692)) || (cljs.core.vector_QMARK_(G__21693)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21694){
return mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21694,G__21692),mug.track.stdlibm.channel(G__21694,G__21693));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21686.call(null,G__21692,G__21693);

}
}
});
var mug$track$stdlib$form21687__3 = (function (G__21695,G__21696,G__21697){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21695))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__21695)) || (((cljs.core.vector_QMARK_(G__21696)) || (cljs.core.vector_QMARK_(G__21697)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21698){
return mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21698,G__21695),mug.track.stdlibm.channel(G__21698,G__21696),mug.track.stdlibm.channel(G__21698,G__21697));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21686.call(null,G__21695,G__21696,G__21697);

}
}
});
var mug$track$stdlib$form21687__5 = (function() { 
var G__22001__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__22001 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__22002__i = 0, G__22002__a = new Array(arguments.length -  4);
while (G__22002__i < G__22002__a.length) {G__22002__a[G__22002__i] = arguments[G__22002__i + 4]; ++G__22002__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__22002__a,0,null);
} 
return G__22001__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__22001.cljs$lang$maxFixedArity = 4;
G__22001.cljs$lang$applyTo = (function (arglist__22003){
var a__21318__auto__ = cljs.core.first(arglist__22003);
arglist__22003 = cljs.core.next(arglist__22003);
var b__21319__auto__ = cljs.core.first(arglist__22003);
arglist__22003 = cljs.core.next(arglist__22003);
var c__21320__auto__ = cljs.core.first(arglist__22003);
arglist__22003 = cljs.core.next(arglist__22003);
var d__21321__auto__ = cljs.core.first(arglist__22003);
var more__21322__auto__ = cljs.core.rest(arglist__22003);
return G__22001__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__22001.cljs$core$IFn$_invoke$arity$variadic = G__22001__delegate;
return G__22001;
})()
;
mug$track$stdlib$form21687 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21687__0.call(this);
case 1:
return mug$track$stdlib$form21687__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21687__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21687__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__22004 = null;
if (arguments.length > 4) {
var G__22005__i = 0, G__22005__a = new Array(arguments.length -  4);
while (G__22005__i < G__22005__a.length) {G__22005__a[G__22005__i] = arguments[G__22005__i + 4]; ++G__22005__i;}
G__22004 = new cljs.core.IndexedSeq(G__22005__a,0,null);
}
return mug$track$stdlib$form21687__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__22004);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21687.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21687.cljs$lang$applyTo = mug$track$stdlib$form21687__5.cljs$lang$applyTo;
mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21687__0;
mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21687__1;
mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21687__2;
mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21687__3;
mug$track$stdlib$form21687.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21687__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21687;
})()
})();
mug.track.stdlib.hpf = (function (){var signal21699 = (function() {
var G__22006 = null;
var G__22006__2 = (function (cutoff,input){
return (mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__22006__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__22006 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__22006__2.call(this,cutoff,q);
case 3:
return G__22006__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__22006.cljs$core$IFn$_invoke$arity$2 = G__22006__2;
G__22006.cljs$core$IFn$_invoke$arity$3 = G__22006__3;
return G__22006;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("hpf",signal21699);
return (function() {
var mug$track$stdlib$form21700 = null;
var mug$track$stdlib$form21700__0 = (function (){
return signal21699.call(null);
});
var mug$track$stdlib$form21700__1 = (function (G__21705){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21705))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__21705)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21706){
return mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21706,G__21705));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21699.call(null,G__21705);

}
}
});
var mug$track$stdlib$form21700__2 = (function (G__21707,G__21708){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21707))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21707)) || (cljs.core.vector_QMARK_(G__21708)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21709){
return mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21709,G__21707),mug.track.stdlibm.channel(G__21709,G__21708));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21699.call(null,G__21707,G__21708);

}
}
});
var mug$track$stdlib$form21700__3 = (function (G__21710,G__21711,G__21712){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21710))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21710)) || (((cljs.core.vector_QMARK_(G__21711)) || (cljs.core.vector_QMARK_(G__21712)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21713){
return mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21713,G__21710),mug.track.stdlibm.channel(G__21713,G__21711),mug.track.stdlibm.channel(G__21713,G__21712));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21699.call(null,G__21710,G__21711,G__21712);

}
}
});
var mug$track$stdlib$form21700__5 = (function() { 
var G__22007__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__22007 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__22008__i = 0, G__22008__a = new Array(arguments.length -  4);
while (G__22008__i < G__22008__a.length) {G__22008__a[G__22008__i] = arguments[G__22008__i + 4]; ++G__22008__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__22008__a,0,null);
} 
return G__22007__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__22007.cljs$lang$maxFixedArity = 4;
G__22007.cljs$lang$applyTo = (function (arglist__22009){
var a__21318__auto__ = cljs.core.first(arglist__22009);
arglist__22009 = cljs.core.next(arglist__22009);
var b__21319__auto__ = cljs.core.first(arglist__22009);
arglist__22009 = cljs.core.next(arglist__22009);
var c__21320__auto__ = cljs.core.first(arglist__22009);
arglist__22009 = cljs.core.next(arglist__22009);
var d__21321__auto__ = cljs.core.first(arglist__22009);
var more__21322__auto__ = cljs.core.rest(arglist__22009);
return G__22007__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__22007.cljs$core$IFn$_invoke$arity$variadic = G__22007__delegate;
return G__22007;
})()
;
mug$track$stdlib$form21700 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21700__0.call(this);
case 1:
return mug$track$stdlib$form21700__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21700__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21700__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__22013 = null;
if (arguments.length > 4) {
var G__22014__i = 0, G__22014__a = new Array(arguments.length -  4);
while (G__22014__i < G__22014__a.length) {G__22014__a[G__22014__i] = arguments[G__22014__i + 4]; ++G__22014__i;}
G__22013 = new cljs.core.IndexedSeq(G__22014__a,0,null);
}
return mug$track$stdlib$form21700__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__22013);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21700.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21700.cljs$lang$applyTo = mug$track$stdlib$form21700__5.cljs$lang$applyTo;
mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21700__0;
mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21700__1;
mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21700__2;
mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21700__3;
mug$track$stdlib$form21700.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21700__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21700;
})()
})();
