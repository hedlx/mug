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
var G__21722 = null;
var G__21722__1 = (function (freq){
return (mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.sine.call(null,freq,(0)));
});
var G__21722__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.sine$,freq,shift);
});
G__21722 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21722__1.call(this,freq);
case 2:
return G__21722__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21722.cljs$core$IFn$_invoke$arity$1 = G__21722__1;
G__21722.cljs$core$IFn$_invoke$arity$2 = G__21722__2;
return G__21722;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("sine",signal21402);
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
var G__21727__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21727 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21728__i = 0, G__21728__a = new Array(arguments.length -  4);
while (G__21728__i < G__21728__a.length) {G__21728__a[G__21728__i] = arguments[G__21728__i + 4]; ++G__21728__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21728__a,0,null);
} 
return G__21727__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21727.cljs$lang$maxFixedArity = 4;
G__21727.cljs$lang$applyTo = (function (arglist__21729){
var a__21347__auto__ = cljs.core.first(arglist__21729);
arglist__21729 = cljs.core.next(arglist__21729);
var b__21348__auto__ = cljs.core.first(arglist__21729);
arglist__21729 = cljs.core.next(arglist__21729);
var c__21349__auto__ = cljs.core.first(arglist__21729);
arglist__21729 = cljs.core.next(arglist__21729);
var d__21350__auto__ = cljs.core.first(arglist__21729);
var more__21351__auto__ = cljs.core.rest(arglist__21729);
return G__21727__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21727.cljs$core$IFn$_invoke$arity$variadic = G__21727__delegate;
return G__21727;
})()
;
mug$track$stdlib$form21403 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21403__0.call(this);
case 1:
return mug$track$stdlib$form21403__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21403__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21403__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21730 = null;
if (arguments.length > 4) {
var G__21731__i = 0, G__21731__a = new Array(arguments.length -  4);
while (G__21731__i < G__21731__a.length) {G__21731__a[G__21731__i] = arguments[G__21731__i + 4]; ++G__21731__i;}
G__21730 = new cljs.core.IndexedSeq(G__21731__a,0,null);
}
return mug$track$stdlib$form21403__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21730);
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
var G__21732 = null;
var G__21732__1 = (function (freq){
return (mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.saw.call(null,freq,(0)));
});
var G__21732__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.saw$,freq,shift);
});
G__21732 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21732__1.call(this,freq);
case 2:
return G__21732__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21732.cljs$core$IFn$_invoke$arity$1 = G__21732__1;
G__21732.cljs$core$IFn$_invoke$arity$2 = G__21732__2;
return G__21732;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("saw",signal21418);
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
var G__21734__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21734 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21735__i = 0, G__21735__a = new Array(arguments.length -  4);
while (G__21735__i < G__21735__a.length) {G__21735__a[G__21735__i] = arguments[G__21735__i + 4]; ++G__21735__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21735__a,0,null);
} 
return G__21734__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21734.cljs$lang$maxFixedArity = 4;
G__21734.cljs$lang$applyTo = (function (arglist__21736){
var a__21347__auto__ = cljs.core.first(arglist__21736);
arglist__21736 = cljs.core.next(arglist__21736);
var b__21348__auto__ = cljs.core.first(arglist__21736);
arglist__21736 = cljs.core.next(arglist__21736);
var c__21349__auto__ = cljs.core.first(arglist__21736);
arglist__21736 = cljs.core.next(arglist__21736);
var d__21350__auto__ = cljs.core.first(arglist__21736);
var more__21351__auto__ = cljs.core.rest(arglist__21736);
return G__21734__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21734.cljs$core$IFn$_invoke$arity$variadic = G__21734__delegate;
return G__21734;
})()
;
mug$track$stdlib$form21419 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21419__0.call(this);
case 1:
return mug$track$stdlib$form21419__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21419__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21419__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21737 = null;
if (arguments.length > 4) {
var G__21738__i = 0, G__21738__a = new Array(arguments.length -  4);
while (G__21738__i < G__21738__a.length) {G__21738__a[G__21738__i] = arguments[G__21738__i + 4]; ++G__21738__i;}
G__21737 = new cljs.core.IndexedSeq(G__21738__a,0,null);
}
return mug$track$stdlib$form21419__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21737);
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
var G__21740 = null;
var G__21740__2 = (function (freq,width){
return (mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.track.stdlib.pulse.call(null,freq,width,(0)));
});
var G__21740__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlib.pulse$,freq,width,shift);
});
G__21740 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__21740__2.call(this,freq,width);
case 3:
return G__21740__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21740.cljs$core$IFn$_invoke$arity$2 = G__21740__2;
G__21740.cljs$core$IFn$_invoke$arity$3 = G__21740__3;
return G__21740;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("pulse",signal21430);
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
var G__21746__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21746 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21747__i = 0, G__21747__a = new Array(arguments.length -  4);
while (G__21747__i < G__21747__a.length) {G__21747__a[G__21747__i] = arguments[G__21747__i + 4]; ++G__21747__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21747__a,0,null);
} 
return G__21746__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21746.cljs$lang$maxFixedArity = 4;
G__21746.cljs$lang$applyTo = (function (arglist__21748){
var a__21347__auto__ = cljs.core.first(arglist__21748);
arglist__21748 = cljs.core.next(arglist__21748);
var b__21348__auto__ = cljs.core.first(arglist__21748);
arglist__21748 = cljs.core.next(arglist__21748);
var c__21349__auto__ = cljs.core.first(arglist__21748);
arglist__21748 = cljs.core.next(arglist__21748);
var d__21350__auto__ = cljs.core.first(arglist__21748);
var more__21351__auto__ = cljs.core.rest(arglist__21748);
return G__21746__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21746.cljs$core$IFn$_invoke$arity$variadic = G__21746__delegate;
return G__21746;
})()
;
mug$track$stdlib$form21431 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21431__0.call(this);
case 1:
return mug$track$stdlib$form21431__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21431__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21431__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21750 = null;
if (arguments.length > 4) {
var G__21751__i = 0, G__21751__a = new Array(arguments.length -  4);
while (G__21751__i < G__21751__a.length) {G__21751__a[G__21751__i] = arguments[G__21751__i + 4]; ++G__21751__i;}
G__21750 = new cljs.core.IndexedSeq(G__21751__a,0,null);
}
return mug$track$stdlib$form21431__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21750);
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
var G__21752 = null;
var G__21752__1 = (function (freq){
return (mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.square.call(null,freq,(0)));
});
var G__21752__2 = (function (freq,shift){
return mug.track.stdlib.pulse(freq,0.5,shift);
});
G__21752 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21752__1.call(this,freq);
case 2:
return G__21752__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21752.cljs$core$IFn$_invoke$arity$1 = G__21752__1;
G__21752.cljs$core$IFn$_invoke$arity$2 = G__21752__2;
return G__21752;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("square",signal21442);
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
var G__21756__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21756 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21758__i = 0, G__21758__a = new Array(arguments.length -  4);
while (G__21758__i < G__21758__a.length) {G__21758__a[G__21758__i] = arguments[G__21758__i + 4]; ++G__21758__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21758__a,0,null);
} 
return G__21756__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21756.cljs$lang$maxFixedArity = 4;
G__21756.cljs$lang$applyTo = (function (arglist__21759){
var a__21347__auto__ = cljs.core.first(arglist__21759);
arglist__21759 = cljs.core.next(arglist__21759);
var b__21348__auto__ = cljs.core.first(arglist__21759);
arglist__21759 = cljs.core.next(arglist__21759);
var c__21349__auto__ = cljs.core.first(arglist__21759);
arglist__21759 = cljs.core.next(arglist__21759);
var d__21350__auto__ = cljs.core.first(arglist__21759);
var more__21351__auto__ = cljs.core.rest(arglist__21759);
return G__21756__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21756.cljs$core$IFn$_invoke$arity$variadic = G__21756__delegate;
return G__21756;
})()
;
mug$track$stdlib$form21443 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21443__0.call(this);
case 1:
return mug$track$stdlib$form21443__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21443__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21443__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21760 = null;
if (arguments.length > 4) {
var G__21761__i = 0, G__21761__a = new Array(arguments.length -  4);
while (G__21761__i < G__21761__a.length) {G__21761__a[G__21761__i] = arguments[G__21761__i + 4]; ++G__21761__i;}
G__21760 = new cljs.core.IndexedSeq(G__21761__a,0,null);
}
return mug$track$stdlib$form21443__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21760);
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
mug.track.stdlib.triangle = (function (){var signal21454 = (function() {
var G__21783 = null;
var G__21783__1 = (function (freq){
return (mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.triangle.call(null,freq,(0)));
});
var G__21783__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.triangle$,freq,shift);
});
G__21783 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21783__1.call(this,freq);
case 2:
return G__21783__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21783.cljs$core$IFn$_invoke$arity$1 = G__21783__1;
G__21783.cljs$core$IFn$_invoke$arity$2 = G__21783__2;
return G__21783;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("triangle",signal21454);
return (function() {
var mug$track$stdlib$form21455 = null;
var mug$track$stdlib$form21455__0 = (function (){
return signal21454.call(null);
});
var mug$track$stdlib$form21455__1 = (function (G__21457){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21457))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(cljs.core.vector_QMARK_(G__21457)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21458){
return mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21458,G__21457));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21454.call(null,G__21457);

}
}
});
var mug$track$stdlib$form21455__2 = (function (G__21459,G__21460){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21459))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__21459)) || (cljs.core.vector_QMARK_(G__21460)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21461){
return mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21461,G__21459),mug.track.stdlibm.channel(G__21461,G__21460));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21454.call(null,G__21459,G__21460);

}
}
});
var mug$track$stdlib$form21455__3 = (function (G__21462,G__21463,G__21464){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21462))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__21462)) || (((cljs.core.vector_QMARK_(G__21463)) || (cljs.core.vector_QMARK_(G__21464)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21465){
return mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21465,G__21462),mug.track.stdlibm.channel(G__21465,G__21463),mug.track.stdlibm.channel(G__21465,G__21464));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21454.call(null,G__21462,G__21463,G__21464);

}
}
});
var mug$track$stdlib$form21455__5 = (function() { 
var G__21784__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21784 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21785__i = 0, G__21785__a = new Array(arguments.length -  4);
while (G__21785__i < G__21785__a.length) {G__21785__a[G__21785__i] = arguments[G__21785__i + 4]; ++G__21785__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21785__a,0,null);
} 
return G__21784__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21784.cljs$lang$maxFixedArity = 4;
G__21784.cljs$lang$applyTo = (function (arglist__21786){
var a__21347__auto__ = cljs.core.first(arglist__21786);
arglist__21786 = cljs.core.next(arglist__21786);
var b__21348__auto__ = cljs.core.first(arglist__21786);
arglist__21786 = cljs.core.next(arglist__21786);
var c__21349__auto__ = cljs.core.first(arglist__21786);
arglist__21786 = cljs.core.next(arglist__21786);
var d__21350__auto__ = cljs.core.first(arglist__21786);
var more__21351__auto__ = cljs.core.rest(arglist__21786);
return G__21784__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21784.cljs$core$IFn$_invoke$arity$variadic = G__21784__delegate;
return G__21784;
})()
;
mug$track$stdlib$form21455 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21455__0.call(this);
case 1:
return mug$track$stdlib$form21455__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21455__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21455__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21787 = null;
if (arguments.length > 4) {
var G__21788__i = 0, G__21788__a = new Array(arguments.length -  4);
while (G__21788__i < G__21788__a.length) {G__21788__a[G__21788__i] = arguments[G__21788__i + 4]; ++G__21788__i;}
G__21787 = new cljs.core.IndexedSeq(G__21788__a,0,null);
}
return mug$track$stdlib$form21455__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21787);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21455.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21455.cljs$lang$applyTo = mug$track$stdlib$form21455__5.cljs$lang$applyTo;
mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21455__0;
mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21455__1;
mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21455__2;
mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21455__3;
mug$track$stdlib$form21455.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21455__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21455;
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
mug.track.stdlib.noise = (function (){var signal21472 = (function() {
var G__21789 = null;
var G__21789__0 = (function (){
return (mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.track.stdlib.noise.call(null,(0)));
});
var G__21789__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.noise$,seed);
});
G__21789 = function(seed){
switch(arguments.length){
case 0:
return G__21789__0.call(this);
case 1:
return G__21789__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21789.cljs$core$IFn$_invoke$arity$0 = G__21789__0;
G__21789.cljs$core$IFn$_invoke$arity$1 = G__21789__1;
return G__21789;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("noise",signal21472);
return (function() {
var mug$track$stdlib$form21473 = null;
var mug$track$stdlib$form21473__0 = (function (){
return signal21472.call(null);
});
var mug$track$stdlib$form21473__1 = (function (G__21475){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21475))){
return mug.track.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__21475)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21476){
return mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21476,G__21475));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21472.call(null,G__21475);

}
}
});
var mug$track$stdlib$form21473__2 = (function (G__21477,G__21478){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21477))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21477)) || (cljs.core.vector_QMARK_(G__21478)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21479){
return mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21479,G__21477),mug.track.stdlibm.channel(G__21479,G__21478));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21472.call(null,G__21477,G__21478);

}
}
});
var mug$track$stdlib$form21473__3 = (function (G__21480,G__21481,G__21482){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21480))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21480)) || (((cljs.core.vector_QMARK_(G__21481)) || (cljs.core.vector_QMARK_(G__21482)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21483){
return mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21483,G__21480),mug.track.stdlibm.channel(G__21483,G__21481),mug.track.stdlibm.channel(G__21483,G__21482));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21472.call(null,G__21480,G__21481,G__21482);

}
}
});
var mug$track$stdlib$form21473__5 = (function() { 
var G__21802__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21802 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21803__i = 0, G__21803__a = new Array(arguments.length -  4);
while (G__21803__i < G__21803__a.length) {G__21803__a[G__21803__i] = arguments[G__21803__i + 4]; ++G__21803__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21803__a,0,null);
} 
return G__21802__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21802.cljs$lang$maxFixedArity = 4;
G__21802.cljs$lang$applyTo = (function (arglist__21804){
var a__21347__auto__ = cljs.core.first(arglist__21804);
arglist__21804 = cljs.core.next(arglist__21804);
var b__21348__auto__ = cljs.core.first(arglist__21804);
arglist__21804 = cljs.core.next(arglist__21804);
var c__21349__auto__ = cljs.core.first(arglist__21804);
arglist__21804 = cljs.core.next(arglist__21804);
var d__21350__auto__ = cljs.core.first(arglist__21804);
var more__21351__auto__ = cljs.core.rest(arglist__21804);
return G__21802__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21802.cljs$core$IFn$_invoke$arity$variadic = G__21802__delegate;
return G__21802;
})()
;
mug$track$stdlib$form21473 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21473__0.call(this);
case 1:
return mug$track$stdlib$form21473__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21473__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21473__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21805 = null;
if (arguments.length > 4) {
var G__21806__i = 0, G__21806__a = new Array(arguments.length -  4);
while (G__21806__i < G__21806__a.length) {G__21806__a[G__21806__i] = arguments[G__21806__i + 4]; ++G__21806__i;}
G__21805 = new cljs.core.IndexedSeq(G__21806__a,0,null);
}
return mug$track$stdlib$form21473__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21805);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21473.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21473.cljs$lang$applyTo = mug$track$stdlib$form21473__5.cljs$lang$applyTo;
mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21473__0;
mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21473__1;
mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21473__2;
mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21473__3;
mug$track$stdlib$form21473.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21473__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21473;
})()
})();
mug.track.stdlib.gain = (function (){var signal21486 = (function() {
var G__21807 = null;
var G__21807__1 = (function (level){
return (function (p1__21485_SHARP_){
return (level * p1__21485_SHARP_);
});
});
var G__21807__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__21484_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__21484_SHARP_) : value.call(null,p1__21484_SHARP_)));
});
} else {
return (level * value);
}
});
G__21807 = function(value,level){
switch(arguments.length){
case 1:
return G__21807__1.call(this,value);
case 2:
return G__21807__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21807.cljs$core$IFn$_invoke$arity$1 = G__21807__1;
G__21807.cljs$core$IFn$_invoke$arity$2 = G__21807__2;
return G__21807;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("gain",signal21486);
return (function() {
var mug$track$stdlib$form21487 = null;
var mug$track$stdlib$form21487__0 = (function (){
return signal21486.call(null);
});
var mug$track$stdlib$form21487__1 = (function (G__21489){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21489))){
return mug.track.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__21489)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21490){
return mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21490,G__21489));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21486.call(null,G__21489);

}
}
});
var mug$track$stdlib$form21487__2 = (function (G__21491,G__21492){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21491))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21491)) || (cljs.core.vector_QMARK_(G__21492)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21493){
return mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21493,G__21491),mug.track.stdlibm.channel(G__21493,G__21492));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21486.call(null,G__21491,G__21492);

}
}
});
var mug$track$stdlib$form21487__3 = (function (G__21494,G__21495,G__21496){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21494))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21494)) || (((cljs.core.vector_QMARK_(G__21495)) || (cljs.core.vector_QMARK_(G__21496)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21497){
return mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21497,G__21494),mug.track.stdlibm.channel(G__21497,G__21495),mug.track.stdlibm.channel(G__21497,G__21496));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21486.call(null,G__21494,G__21495,G__21496);

}
}
});
var mug$track$stdlib$form21487__5 = (function() { 
var G__21824__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21824 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21825__i = 0, G__21825__a = new Array(arguments.length -  4);
while (G__21825__i < G__21825__a.length) {G__21825__a[G__21825__i] = arguments[G__21825__i + 4]; ++G__21825__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21825__a,0,null);
} 
return G__21824__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21824.cljs$lang$maxFixedArity = 4;
G__21824.cljs$lang$applyTo = (function (arglist__21826){
var a__21347__auto__ = cljs.core.first(arglist__21826);
arglist__21826 = cljs.core.next(arglist__21826);
var b__21348__auto__ = cljs.core.first(arglist__21826);
arglist__21826 = cljs.core.next(arglist__21826);
var c__21349__auto__ = cljs.core.first(arglist__21826);
arglist__21826 = cljs.core.next(arglist__21826);
var d__21350__auto__ = cljs.core.first(arglist__21826);
var more__21351__auto__ = cljs.core.rest(arglist__21826);
return G__21824__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21824.cljs$core$IFn$_invoke$arity$variadic = G__21824__delegate;
return G__21824;
})()
;
mug$track$stdlib$form21487 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21487__0.call(this);
case 1:
return mug$track$stdlib$form21487__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21487__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21487__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21827 = null;
if (arguments.length > 4) {
var G__21828__i = 0, G__21828__a = new Array(arguments.length -  4);
while (G__21828__i < G__21828__a.length) {G__21828__a[G__21828__i] = arguments[G__21828__i + 4]; ++G__21828__i;}
G__21827 = new cljs.core.IndexedSeq(G__21828__a,0,null);
}
return mug$track$stdlib$form21487__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21827);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21487.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21487.cljs$lang$applyTo = mug$track$stdlib$form21487__5.cljs$lang$applyTo;
mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21487__0;
mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21487__1;
mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21487__2;
mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21487__3;
mug$track$stdlib$form21487.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21487__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21487;
})()
})();
mug.track.stdlib.tanh$ = (function mug$track$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.track.stdlib.tanh = (function (){var signal21510 = (function() {
var G__21829 = null;
var G__21829__1 = (function (input){
return (mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.track.stdlib.tanh.call(null,(1),input));
});
var G__21829__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__21829 = function(drive,input){
switch(arguments.length){
case 1:
return G__21829__1.call(this,drive);
case 2:
return G__21829__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21829.cljs$core$IFn$_invoke$arity$1 = G__21829__1;
G__21829.cljs$core$IFn$_invoke$arity$2 = G__21829__2;
return G__21829;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("tanh",signal21510);
return (function() {
var mug$track$stdlib$form21511 = null;
var mug$track$stdlib$form21511__0 = (function (){
return signal21510.call(null);
});
var mug$track$stdlib$form21511__1 = (function (G__21513){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21513))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__21513)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21514){
return mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21514,G__21513));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21510.call(null,G__21513);

}
}
});
var mug$track$stdlib$form21511__2 = (function (G__21515,G__21516){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21515))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21515)) || (cljs.core.vector_QMARK_(G__21516)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21517){
return mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21517,G__21515),mug.track.stdlibm.channel(G__21517,G__21516));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21510.call(null,G__21515,G__21516);

}
}
});
var mug$track$stdlib$form21511__3 = (function (G__21518,G__21519,G__21520){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21518))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21518)) || (((cljs.core.vector_QMARK_(G__21519)) || (cljs.core.vector_QMARK_(G__21520)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21521){
return mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21521,G__21518),mug.track.stdlibm.channel(G__21521,G__21519),mug.track.stdlibm.channel(G__21521,G__21520));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21510.call(null,G__21518,G__21519,G__21520);

}
}
});
var mug$track$stdlib$form21511__5 = (function() { 
var G__21831__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21831 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21850__i = 0, G__21850__a = new Array(arguments.length -  4);
while (G__21850__i < G__21850__a.length) {G__21850__a[G__21850__i] = arguments[G__21850__i + 4]; ++G__21850__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21850__a,0,null);
} 
return G__21831__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21831.cljs$lang$maxFixedArity = 4;
G__21831.cljs$lang$applyTo = (function (arglist__21851){
var a__21347__auto__ = cljs.core.first(arglist__21851);
arglist__21851 = cljs.core.next(arglist__21851);
var b__21348__auto__ = cljs.core.first(arglist__21851);
arglist__21851 = cljs.core.next(arglist__21851);
var c__21349__auto__ = cljs.core.first(arglist__21851);
arglist__21851 = cljs.core.next(arglist__21851);
var d__21350__auto__ = cljs.core.first(arglist__21851);
var more__21351__auto__ = cljs.core.rest(arglist__21851);
return G__21831__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21831.cljs$core$IFn$_invoke$arity$variadic = G__21831__delegate;
return G__21831;
})()
;
mug$track$stdlib$form21511 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21511__0.call(this);
case 1:
return mug$track$stdlib$form21511__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21511__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21511__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21852 = null;
if (arguments.length > 4) {
var G__21853__i = 0, G__21853__a = new Array(arguments.length -  4);
while (G__21853__i < G__21853__a.length) {G__21853__a[G__21853__i] = arguments[G__21853__i + 4]; ++G__21853__i;}
G__21852 = new cljs.core.IndexedSeq(G__21853__a,0,null);
}
return mug$track$stdlib$form21511__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21852);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21511.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21511.cljs$lang$applyTo = mug$track$stdlib$form21511__5.cljs$lang$applyTo;
mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21511__0;
mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21511__1;
mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21511__2;
mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21511__3;
mug$track$stdlib$form21511.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21511__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21511;
})()
})();
mug.track.stdlib.combine = (function mug$track$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__21527 = (fs[(0)]);
return (fexpr__21527.cljs$core$IFn$_invoke$arity$1 ? fexpr__21527.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21527.call(null,fnt));
})();
while(true){
if((i < n)){
var G__21854 = (i + (1));
var G__21855 = (function (){var G__21528 = acc;
var G__21529 = (function (){var fexpr__21530 = (fs[i]);
return (fexpr__21530.cljs$core$IFn$_invoke$arity$1 ? fexpr__21530.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21530.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__21528,G__21529) : op.call(null,G__21528,G__21529));
})();
i = G__21854;
acc = G__21855;
continue;
} else {
return acc;
}
break;
}
});
});
mug.track.stdlib.add = (function (){var signal21533 = (function() { 
var G__21856__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21531_SHARP_,p2__21532_SHARP_){
return (p1__21531_SHARP_ + p2__21532_SHARP_);
}),opts);
};
var G__21856 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21857__i = 0, G__21857__a = new Array(arguments.length -  0);
while (G__21857__i < G__21857__a.length) {G__21857__a[G__21857__i] = arguments[G__21857__i + 0]; ++G__21857__i;}
  opts = new cljs.core.IndexedSeq(G__21857__a,0,null);
} 
return G__21856__delegate.call(this,opts);};
G__21856.cljs$lang$maxFixedArity = 0;
G__21856.cljs$lang$applyTo = (function (arglist__21858){
var opts = cljs.core.seq(arglist__21858);
return G__21856__delegate(opts);
});
G__21856.cljs$core$IFn$_invoke$arity$variadic = G__21856__delegate;
return G__21856;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("add",signal21533);
return (function() {
var mug$track$stdlib$form21534 = null;
var mug$track$stdlib$form21534__0 = (function (){
return signal21533.call(null);
});
var mug$track$stdlib$form21534__1 = (function (G__21536){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21536))){
return mug.track.stdlibm.built_once("add");
} else {
if(cljs.core.vector_QMARK_(G__21536)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21537){
return mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21537,G__21536));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21533.call(null,G__21536);

}
}
});
var mug$track$stdlib$form21534__2 = (function (G__21538,G__21539){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21538))){
return mug.track.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__21538)) || (cljs.core.vector_QMARK_(G__21539)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21540){
return mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21540,G__21538),mug.track.stdlibm.channel(G__21540,G__21539));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21533.call(null,G__21538,G__21539);

}
}
});
var mug$track$stdlib$form21534__3 = (function (G__21541,G__21542,G__21543){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21541))){
return mug.track.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__21541)) || (((cljs.core.vector_QMARK_(G__21542)) || (cljs.core.vector_QMARK_(G__21543)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21544){
return mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21544,G__21541),mug.track.stdlibm.channel(G__21544,G__21542),mug.track.stdlibm.channel(G__21544,G__21543));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21533.call(null,G__21541,G__21542,G__21543);

}
}
});
var mug$track$stdlib$form21534__5 = (function() { 
var G__21859__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21859 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21861__i = 0, G__21861__a = new Array(arguments.length -  4);
while (G__21861__i < G__21861__a.length) {G__21861__a[G__21861__i] = arguments[G__21861__i + 4]; ++G__21861__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21861__a,0,null);
} 
return G__21859__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21859.cljs$lang$maxFixedArity = 4;
G__21859.cljs$lang$applyTo = (function (arglist__21862){
var a__21347__auto__ = cljs.core.first(arglist__21862);
arglist__21862 = cljs.core.next(arglist__21862);
var b__21348__auto__ = cljs.core.first(arglist__21862);
arglist__21862 = cljs.core.next(arglist__21862);
var c__21349__auto__ = cljs.core.first(arglist__21862);
arglist__21862 = cljs.core.next(arglist__21862);
var d__21350__auto__ = cljs.core.first(arglist__21862);
var more__21351__auto__ = cljs.core.rest(arglist__21862);
return G__21859__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21859.cljs$core$IFn$_invoke$arity$variadic = G__21859__delegate;
return G__21859;
})()
;
mug$track$stdlib$form21534 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21534__0.call(this);
case 1:
return mug$track$stdlib$form21534__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21534__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21534__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21863 = null;
if (arguments.length > 4) {
var G__21864__i = 0, G__21864__a = new Array(arguments.length -  4);
while (G__21864__i < G__21864__a.length) {G__21864__a[G__21864__i] = arguments[G__21864__i + 4]; ++G__21864__i;}
G__21863 = new cljs.core.IndexedSeq(G__21864__a,0,null);
}
return mug$track$stdlib$form21534__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21863);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21534.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21534.cljs$lang$applyTo = mug$track$stdlib$form21534__5.cljs$lang$applyTo;
mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21534__0;
mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21534__1;
mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21534__2;
mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21534__3;
mug$track$stdlib$form21534.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21534__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21534;
})()
})();
mug.track.stdlib.mul = (function (){var signal21558 = (function() { 
var G__21865__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21556_SHARP_,p2__21557_SHARP_){
return (p1__21556_SHARP_ * p2__21557_SHARP_);
}),opts);
};
var G__21865 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21867__i = 0, G__21867__a = new Array(arguments.length -  0);
while (G__21867__i < G__21867__a.length) {G__21867__a[G__21867__i] = arguments[G__21867__i + 0]; ++G__21867__i;}
  opts = new cljs.core.IndexedSeq(G__21867__a,0,null);
} 
return G__21865__delegate.call(this,opts);};
G__21865.cljs$lang$maxFixedArity = 0;
G__21865.cljs$lang$applyTo = (function (arglist__21868){
var opts = cljs.core.seq(arglist__21868);
return G__21865__delegate(opts);
});
G__21865.cljs$core$IFn$_invoke$arity$variadic = G__21865__delegate;
return G__21865;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("mul",signal21558);
return (function() {
var mug$track$stdlib$form21559 = null;
var mug$track$stdlib$form21559__0 = (function (){
return signal21558.call(null);
});
var mug$track$stdlib$form21559__1 = (function (G__21561){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21561))){
return mug.track.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__21561)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21562){
return mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21562,G__21561));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21558.call(null,G__21561);

}
}
});
var mug$track$stdlib$form21559__2 = (function (G__21563,G__21564){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21563))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21563)) || (cljs.core.vector_QMARK_(G__21564)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21565){
return mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21565,G__21563),mug.track.stdlibm.channel(G__21565,G__21564));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21558.call(null,G__21563,G__21564);

}
}
});
var mug$track$stdlib$form21559__3 = (function (G__21566,G__21567,G__21568){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21566))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21566)) || (((cljs.core.vector_QMARK_(G__21567)) || (cljs.core.vector_QMARK_(G__21568)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21569){
return mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21569,G__21566),mug.track.stdlibm.channel(G__21569,G__21567),mug.track.stdlibm.channel(G__21569,G__21568));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21558.call(null,G__21566,G__21567,G__21568);

}
}
});
var mug$track$stdlib$form21559__5 = (function() { 
var G__21885__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21885 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21888__i = 0, G__21888__a = new Array(arguments.length -  4);
while (G__21888__i < G__21888__a.length) {G__21888__a[G__21888__i] = arguments[G__21888__i + 4]; ++G__21888__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21888__a,0,null);
} 
return G__21885__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21885.cljs$lang$maxFixedArity = 4;
G__21885.cljs$lang$applyTo = (function (arglist__21889){
var a__21347__auto__ = cljs.core.first(arglist__21889);
arglist__21889 = cljs.core.next(arglist__21889);
var b__21348__auto__ = cljs.core.first(arglist__21889);
arglist__21889 = cljs.core.next(arglist__21889);
var c__21349__auto__ = cljs.core.first(arglist__21889);
arglist__21889 = cljs.core.next(arglist__21889);
var d__21350__auto__ = cljs.core.first(arglist__21889);
var more__21351__auto__ = cljs.core.rest(arglist__21889);
return G__21885__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21885.cljs$core$IFn$_invoke$arity$variadic = G__21885__delegate;
return G__21885;
})()
;
mug$track$stdlib$form21559 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21559__0.call(this);
case 1:
return mug$track$stdlib$form21559__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21559__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21559__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21890 = null;
if (arguments.length > 4) {
var G__21891__i = 0, G__21891__a = new Array(arguments.length -  4);
while (G__21891__i < G__21891__a.length) {G__21891__a[G__21891__i] = arguments[G__21891__i + 4]; ++G__21891__i;}
G__21890 = new cljs.core.IndexedSeq(G__21891__a,0,null);
}
return mug$track$stdlib$form21559__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21890);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21559.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21559.cljs$lang$applyTo = mug$track$stdlib$form21559__5.cljs$lang$applyTo;
mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21559__0;
mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21559__1;
mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21559__2;
mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21559__3;
mug$track$stdlib$form21559.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21559__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21559;
})()
})();
mug.track.stdlib.stereo = (function mug$track$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.track.stdlib.mono = (function mug$track$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__21570 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21570,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21570,(1),null);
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
var vec__21584 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21584,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21584,(1),null);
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
var G__21588 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.track.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__21587 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__21587.cljs$core$IFn$_invoke$arity$1 ? fexpr__21587.cljs$core$IFn$_invoke$arity$1(G__21588) : fexpr__21587.call(null,G__21588));
} else {
return (0);
}
});
mug.track.stdlib.hold = (function mug$track$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__21590_SHARP_,p2__21589_SHARP_){
if((!((p2__21589_SHARP_ == null)))){
return p2__21589_SHARP_;
} else {
return p1__21590_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.track.stdlib.seq = (function mug$track$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21897 = arguments.length;
var i__5898__auto___21898 = (0);
while(true){
if((i__5898__auto___21898 < len__5897__auto___21897)){
args__5903__auto__.push((arguments[i__5898__auto___21898]));

var G__21899 = (i__5898__auto___21898 + (1));
i__5898__auto___21898 = G__21899;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21600_SHARP_){
var or__5162__auto__ = p1__21600_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.track.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21601_SHARP_){
return (p1__21601_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21602_SHARP_){
if((p1__21602_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__21602_SHARP_,args);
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
(mug.track.stdlib.seq.cljs$lang$applyTo = (function (seq21603){
var G__21604 = cljs.core.first(seq21603);
var seq21603__$1 = cljs.core.next(seq21603);
var G__21605 = cljs.core.first(seq21603__$1);
var seq21603__$2 = cljs.core.next(seq21603__$1);
var G__21606 = cljs.core.first(seq21603__$2);
var seq21603__$3 = cljs.core.next(seq21603__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21604,G__21605,G__21606,seq21603__$3);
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
if(cljs.core.truth_((function (){var G__21621 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__21621) : on_QMARK_.call(null,G__21621));
})())){
return k;
} else {
var G__21912 = (k - (1));
k = G__21912;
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
var vec__21622 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21622,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21622,(1),null);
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
var G__21626 = arguments.length;
switch (G__21626) {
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
var vec__21638 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21638,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21638,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__21641 = edges;
var G__21642 = a;
var G__21643 = d;
var G__21644 = s;
var G__21645 = r;
var G__21646 = (depth - (1));
var G__21647 = (on - 1.0E-9);
return (mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__21641,G__21642,G__21643,G__21644,G__21645,G__21646,G__21647) : mug.track.stdlib.adsr_level.call(null,G__21641,G__21642,G__21643,G__21644,G__21645,G__21646,G__21647));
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
mug.track.stdlib.adsr = (function (){var signal21652 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__21651_SHARP_){
return mug.track.stdlib.adsr_level(edges,a,d,s,r,(16),mug.track.stdlib.norm(mug.track.stdlib.unwrap(p1__21651_SHARP_)));
});
});
var general__21346__auto__ = mug.track.stdlibm.signal_form("adsr",signal21652);
return (function() {
var mug$track$stdlib$form21653 = null;
var mug$track$stdlib$form21653__0 = (function (){
return signal21652.call(null);
});
var mug$track$stdlib$form21653__1 = (function (G__21655){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21655))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__21655)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21656){
return mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21656,G__21655));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21652.call(null,G__21655);

}
}
});
var mug$track$stdlib$form21653__2 = (function (G__21657,G__21658){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21657))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21657)) || (cljs.core.vector_QMARK_(G__21658)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21659){
return mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21659,G__21657),mug.track.stdlibm.channel(G__21659,G__21658));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21652.call(null,G__21657,G__21658);

}
}
});
var mug$track$stdlib$form21653__3 = (function (G__21660,G__21661,G__21662){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21660))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21660)) || (((cljs.core.vector_QMARK_(G__21661)) || (cljs.core.vector_QMARK_(G__21662)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21663){
return mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21663,G__21660),mug.track.stdlibm.channel(G__21663,G__21661),mug.track.stdlibm.channel(G__21663,G__21662));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21652.call(null,G__21660,G__21661,G__21662);

}
}
});
var mug$track$stdlib$form21653__5 = (function() { 
var G__21916__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21916 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21917__i = 0, G__21917__a = new Array(arguments.length -  4);
while (G__21917__i < G__21917__a.length) {G__21917__a[G__21917__i] = arguments[G__21917__i + 4]; ++G__21917__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21917__a,0,null);
} 
return G__21916__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21916.cljs$lang$maxFixedArity = 4;
G__21916.cljs$lang$applyTo = (function (arglist__21918){
var a__21347__auto__ = cljs.core.first(arglist__21918);
arglist__21918 = cljs.core.next(arglist__21918);
var b__21348__auto__ = cljs.core.first(arglist__21918);
arglist__21918 = cljs.core.next(arglist__21918);
var c__21349__auto__ = cljs.core.first(arglist__21918);
arglist__21918 = cljs.core.next(arglist__21918);
var d__21350__auto__ = cljs.core.first(arglist__21918);
var more__21351__auto__ = cljs.core.rest(arglist__21918);
return G__21916__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21916.cljs$core$IFn$_invoke$arity$variadic = G__21916__delegate;
return G__21916;
})()
;
mug$track$stdlib$form21653 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21653__0.call(this);
case 1:
return mug$track$stdlib$form21653__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21653__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21653__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21919 = null;
if (arguments.length > 4) {
var G__21920__i = 0, G__21920__a = new Array(arguments.length -  4);
while (G__21920__i < G__21920__a.length) {G__21920__a[G__21920__i] = arguments[G__21920__i + 4]; ++G__21920__i;}
G__21919 = new cljs.core.IndexedSeq(G__21920__a,0,null);
}
return mug$track$stdlib$form21653__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21919);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21653.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21653.cljs$lang$applyTo = mug$track$stdlib$form21653__5.cljs$lang$applyTo;
mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21653__0;
mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21653__1;
mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21653__2;
mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21653__3;
mug$track$stdlib$form21653.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21653__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21653;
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

var G__21923 = (i + dir);
var G__21924 = (((2) * v1) - ic1);
var G__21925 = (((2) * v2) - ic2);
i = G__21923;
ic1 = G__21924;
ic2 = G__21925;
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
var temp__5823__auto___21926 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___21926)){
var prev_21927 = temp__5823__auto___21926;
(wx[i] = (prev_21927.xs[o]));

(wg[i] = (prev_21927.gs[o]));

(wk[i] = (prev_21927.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__21928 = (i + (1));
var G__21929 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.track.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__21928;
acc = G__21929;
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
var n__5762__auto___21931 = b;
var i_21932 = (0);
while(true){
if((i_21932 < n__5762__auto___21931)){
sample_BANG_(xs,gs,ks,i_21932,(start + i_21932));

var G__21934 = (i_21932 + (1));
i_21932 = G__21934;
continue;
} else {
}
break;
}

var w_21935 = warm_BANG_(start);
st.fill((0));

mug.track.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_21935 - (1)),(-1),(-1),st,null);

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
var G__21939 = null;
var G__21939__2 = (function (cutoff,input){
return (mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__21939__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__21939 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21939__2.call(this,cutoff,q);
case 3:
return G__21939__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21939.cljs$core$IFn$_invoke$arity$2 = G__21939__2;
G__21939.cljs$core$IFn$_invoke$arity$3 = G__21939__3;
return G__21939;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("lpf",signal21686);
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
var G__21940__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21940 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21941__i = 0, G__21941__a = new Array(arguments.length -  4);
while (G__21941__i < G__21941__a.length) {G__21941__a[G__21941__i] = arguments[G__21941__i + 4]; ++G__21941__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21941__a,0,null);
} 
return G__21940__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21940.cljs$lang$maxFixedArity = 4;
G__21940.cljs$lang$applyTo = (function (arglist__21942){
var a__21347__auto__ = cljs.core.first(arglist__21942);
arglist__21942 = cljs.core.next(arglist__21942);
var b__21348__auto__ = cljs.core.first(arglist__21942);
arglist__21942 = cljs.core.next(arglist__21942);
var c__21349__auto__ = cljs.core.first(arglist__21942);
arglist__21942 = cljs.core.next(arglist__21942);
var d__21350__auto__ = cljs.core.first(arglist__21942);
var more__21351__auto__ = cljs.core.rest(arglist__21942);
return G__21940__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21940.cljs$core$IFn$_invoke$arity$variadic = G__21940__delegate;
return G__21940;
})()
;
mug$track$stdlib$form21687 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21687__0.call(this);
case 1:
return mug$track$stdlib$form21687__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21687__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21687__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21943 = null;
if (arguments.length > 4) {
var G__21944__i = 0, G__21944__a = new Array(arguments.length -  4);
while (G__21944__i < G__21944__a.length) {G__21944__a[G__21944__i] = arguments[G__21944__i + 4]; ++G__21944__i;}
G__21943 = new cljs.core.IndexedSeq(G__21944__a,0,null);
}
return mug$track$stdlib$form21687__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21943);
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
mug.track.stdlib.hpf = (function (){var signal21705 = (function() {
var G__21945 = null;
var G__21945__2 = (function (cutoff,input){
return (mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__21945__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__21945 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21945__2.call(this,cutoff,q);
case 3:
return G__21945__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21945.cljs$core$IFn$_invoke$arity$2 = G__21945__2;
G__21945.cljs$core$IFn$_invoke$arity$3 = G__21945__3;
return G__21945;
})()
;
var general__21346__auto__ = mug.track.stdlibm.signal_form("hpf",signal21705);
return (function() {
var mug$track$stdlib$form21706 = null;
var mug$track$stdlib$form21706__0 = (function (){
return signal21705.call(null);
});
var mug$track$stdlib$form21706__1 = (function (G__21708){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21708))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__21708)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21709){
return mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21709,G__21708));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21705.call(null,G__21708);

}
}
});
var mug$track$stdlib$form21706__2 = (function (G__21710,G__21711){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21710))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21710)) || (cljs.core.vector_QMARK_(G__21711)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21712){
return mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21712,G__21710),mug.track.stdlibm.channel(G__21712,G__21711));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21705.call(null,G__21710,G__21711);

}
}
});
var mug$track$stdlib$form21706__3 = (function (G__21713,G__21714,G__21715){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21713))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21713)) || (((cljs.core.vector_QMARK_(G__21714)) || (cljs.core.vector_QMARK_(G__21715)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21716){
return mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21716,G__21713),mug.track.stdlibm.channel(G__21716,G__21714),mug.track.stdlibm.channel(G__21716,G__21715));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21705.call(null,G__21713,G__21714,G__21715);

}
}
});
var mug$track$stdlib$form21706__5 = (function() { 
var G__21950__delegate = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21346__auto__,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21351__auto__], 0));
};
var G__21950 = function (a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = null;
if (arguments.length > 4) {
var G__21951__i = 0, G__21951__a = new Array(arguments.length -  4);
while (G__21951__i < G__21951__a.length) {G__21951__a[G__21951__i] = arguments[G__21951__i + 4]; ++G__21951__i;}
  more__21351__auto__ = new cljs.core.IndexedSeq(G__21951__a,0,null);
} 
return G__21950__delegate.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);};
G__21950.cljs$lang$maxFixedArity = 4;
G__21950.cljs$lang$applyTo = (function (arglist__21952){
var a__21347__auto__ = cljs.core.first(arglist__21952);
arglist__21952 = cljs.core.next(arglist__21952);
var b__21348__auto__ = cljs.core.first(arglist__21952);
arglist__21952 = cljs.core.next(arglist__21952);
var c__21349__auto__ = cljs.core.first(arglist__21952);
arglist__21952 = cljs.core.next(arglist__21952);
var d__21350__auto__ = cljs.core.first(arglist__21952);
var more__21351__auto__ = cljs.core.rest(arglist__21952);
return G__21950__delegate(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,more__21351__auto__);
});
G__21950.cljs$core$IFn$_invoke$arity$variadic = G__21950__delegate;
return G__21950;
})()
;
mug$track$stdlib$form21706 = function(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__,var_args){
var more__21351__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21706__0.call(this);
case 1:
return mug$track$stdlib$form21706__1.call(this,a__21347__auto__);
case 2:
return mug$track$stdlib$form21706__2.call(this,a__21347__auto__,b__21348__auto__);
case 3:
return mug$track$stdlib$form21706__3.call(this,a__21347__auto__,b__21348__auto__,c__21349__auto__);
default:
var G__21953 = null;
if (arguments.length > 4) {
var G__21954__i = 0, G__21954__a = new Array(arguments.length -  4);
while (G__21954__i < G__21954__a.length) {G__21954__a[G__21954__i] = arguments[G__21954__i + 4]; ++G__21954__i;}
G__21953 = new cljs.core.IndexedSeq(G__21954__a,0,null);
}
return mug$track$stdlib$form21706__5.cljs$core$IFn$_invoke$arity$variadic(a__21347__auto__,b__21348__auto__,c__21349__auto__,d__21350__auto__, G__21953);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21706.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21706.cljs$lang$applyTo = mug$track$stdlib$form21706__5.cljs$lang$applyTo;
mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21706__0;
mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21706__1;
mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21706__2;
mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21706__3;
mug$track$stdlib$form21706.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21706__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21706;
})()
})();
