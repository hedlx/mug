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
mug.track.stdlib.sine = (function (){var signal21355 = (function() {
var G__21647 = null;
var G__21647__1 = (function (freq){
return (mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.sine.call(null,freq,(0)));
});
var G__21647__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.sine$,freq,shift);
});
G__21647 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21647__1.call(this,freq);
case 2:
return G__21647__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21647.cljs$core$IFn$_invoke$arity$1 = G__21647__1;
G__21647.cljs$core$IFn$_invoke$arity$2 = G__21647__2;
return G__21647;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("sine",signal21355);
return (function() {
var mug$track$stdlib$form21356 = null;
var mug$track$stdlib$form21356__0 = (function (){
return signal21355.call(null);
});
var mug$track$stdlib$form21356__1 = (function (G__21361){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21361))){
return mug.track.stdlibm.built_once("sine");
} else {
if(cljs.core.vector_QMARK_(G__21361)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21362){
return mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21362,G__21361));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21355.call(null,G__21361);

}
}
});
var mug$track$stdlib$form21356__2 = (function (G__21363,G__21365){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21363))){
return mug.track.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__21363)) || (cljs.core.vector_QMARK_(G__21365)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21366){
return mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21366,G__21363),mug.track.stdlibm.channel(G__21366,G__21365));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21355.call(null,G__21363,G__21365);

}
}
});
var mug$track$stdlib$form21356__3 = (function (G__21367,G__21368,G__21369){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21367))){
return mug.track.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__21367)) || (((cljs.core.vector_QMARK_(G__21368)) || (cljs.core.vector_QMARK_(G__21369)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21370){
return mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21370,G__21367),mug.track.stdlibm.channel(G__21370,G__21368),mug.track.stdlibm.channel(G__21370,G__21369));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21355.call(null,G__21367,G__21368,G__21369);

}
}
});
var mug$track$stdlib$form21356__5 = (function() { 
var G__21649__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21649 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21650__i = 0, G__21650__a = new Array(arguments.length -  4);
while (G__21650__i < G__21650__a.length) {G__21650__a[G__21650__i] = arguments[G__21650__i + 4]; ++G__21650__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21650__a,0,null);
} 
return G__21649__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21649.cljs$lang$maxFixedArity = 4;
G__21649.cljs$lang$applyTo = (function (arglist__21651){
var a__21311__auto__ = cljs.core.first(arglist__21651);
arglist__21651 = cljs.core.next(arglist__21651);
var b__21312__auto__ = cljs.core.first(arglist__21651);
arglist__21651 = cljs.core.next(arglist__21651);
var c__21313__auto__ = cljs.core.first(arglist__21651);
arglist__21651 = cljs.core.next(arglist__21651);
var d__21314__auto__ = cljs.core.first(arglist__21651);
var more__21315__auto__ = cljs.core.rest(arglist__21651);
return G__21649__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21649.cljs$core$IFn$_invoke$arity$variadic = G__21649__delegate;
return G__21649;
})()
;
mug$track$stdlib$form21356 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21356__0.call(this);
case 1:
return mug$track$stdlib$form21356__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21356__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21356__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21652 = null;
if (arguments.length > 4) {
var G__21653__i = 0, G__21653__a = new Array(arguments.length -  4);
while (G__21653__i < G__21653__a.length) {G__21653__a[G__21653__i] = arguments[G__21653__i + 4]; ++G__21653__i;}
G__21652 = new cljs.core.IndexedSeq(G__21653__a,0,null);
}
return mug$track$stdlib$form21356__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21652);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21356.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21356.cljs$lang$applyTo = mug$track$stdlib$form21356__5.cljs$lang$applyTo;
mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21356__0;
mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21356__1;
mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21356__2;
mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21356__3;
mug$track$stdlib$form21356.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21356__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21356;
})()
})();
mug.track.stdlib.saw$ = (function mug$track$stdlib$saw$(freq,shift,fnt){
var c = mug.track.stdlib.cycles(freq,shift,fnt);
return ((c - Math.trunc((0.5 + c))) * (2));
});
mug.track.stdlib.saw = (function (){var signal21389 = (function() {
var G__21654 = null;
var G__21654__1 = (function (freq){
return (mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.saw.call(null,freq,(0)));
});
var G__21654__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.saw$,freq,shift);
});
G__21654 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21654__1.call(this,freq);
case 2:
return G__21654__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21654.cljs$core$IFn$_invoke$arity$1 = G__21654__1;
G__21654.cljs$core$IFn$_invoke$arity$2 = G__21654__2;
return G__21654;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("saw",signal21389);
return (function() {
var mug$track$stdlib$form21390 = null;
var mug$track$stdlib$form21390__0 = (function (){
return signal21389.call(null);
});
var mug$track$stdlib$form21390__1 = (function (G__21392){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21392))){
return mug.track.stdlibm.built_once("saw");
} else {
if(cljs.core.vector_QMARK_(G__21392)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21393){
return mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21393,G__21392));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21389.call(null,G__21392);

}
}
});
var mug$track$stdlib$form21390__2 = (function (G__21394,G__21395){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21394))){
return mug.track.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__21394)) || (cljs.core.vector_QMARK_(G__21395)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21396){
return mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21396,G__21394),mug.track.stdlibm.channel(G__21396,G__21395));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21389.call(null,G__21394,G__21395);

}
}
});
var mug$track$stdlib$form21390__3 = (function (G__21397,G__21398,G__21399){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21397))){
return mug.track.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__21397)) || (((cljs.core.vector_QMARK_(G__21398)) || (cljs.core.vector_QMARK_(G__21399)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21400){
return mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21400,G__21397),mug.track.stdlibm.channel(G__21400,G__21398),mug.track.stdlibm.channel(G__21400,G__21399));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21389.call(null,G__21397,G__21398,G__21399);

}
}
});
var mug$track$stdlib$form21390__5 = (function() { 
var G__21657__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21657 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21658__i = 0, G__21658__a = new Array(arguments.length -  4);
while (G__21658__i < G__21658__a.length) {G__21658__a[G__21658__i] = arguments[G__21658__i + 4]; ++G__21658__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21658__a,0,null);
} 
return G__21657__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21657.cljs$lang$maxFixedArity = 4;
G__21657.cljs$lang$applyTo = (function (arglist__21659){
var a__21311__auto__ = cljs.core.first(arglist__21659);
arglist__21659 = cljs.core.next(arglist__21659);
var b__21312__auto__ = cljs.core.first(arglist__21659);
arglist__21659 = cljs.core.next(arglist__21659);
var c__21313__auto__ = cljs.core.first(arglist__21659);
arglist__21659 = cljs.core.next(arglist__21659);
var d__21314__auto__ = cljs.core.first(arglist__21659);
var more__21315__auto__ = cljs.core.rest(arglist__21659);
return G__21657__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21657.cljs$core$IFn$_invoke$arity$variadic = G__21657__delegate;
return G__21657;
})()
;
mug$track$stdlib$form21390 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21390__0.call(this);
case 1:
return mug$track$stdlib$form21390__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21390__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21390__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21660 = null;
if (arguments.length > 4) {
var G__21661__i = 0, G__21661__a = new Array(arguments.length -  4);
while (G__21661__i < G__21661__a.length) {G__21661__a[G__21661__i] = arguments[G__21661__i + 4]; ++G__21661__i;}
G__21660 = new cljs.core.IndexedSeq(G__21661__a,0,null);
}
return mug$track$stdlib$form21390__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21660);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21390.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21390.cljs$lang$applyTo = mug$track$stdlib$form21390__5.cljs$lang$applyTo;
mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21390__0;
mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21390__1;
mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21390__2;
mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21390__3;
mug$track$stdlib$form21390.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21390__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21390;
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
mug.track.stdlib.pulse = (function (){var signal21404 = (function() {
var G__21664 = null;
var G__21664__2 = (function (freq,width){
return (mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.track.stdlib.pulse.call(null,freq,width,(0)));
});
var G__21664__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlib.pulse$,freq,width,shift);
});
G__21664 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__21664__2.call(this,freq,width);
case 3:
return G__21664__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21664.cljs$core$IFn$_invoke$arity$2 = G__21664__2;
G__21664.cljs$core$IFn$_invoke$arity$3 = G__21664__3;
return G__21664;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("pulse",signal21404);
return (function() {
var mug$track$stdlib$form21405 = null;
var mug$track$stdlib$form21405__0 = (function (){
return signal21404.call(null);
});
var mug$track$stdlib$form21405__1 = (function (G__21411){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21411))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(cljs.core.vector_QMARK_(G__21411)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21412){
return mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21412,G__21411));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21404.call(null,G__21411);

}
}
});
var mug$track$stdlib$form21405__2 = (function (G__21413,G__21414){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21413))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__21413)) || (cljs.core.vector_QMARK_(G__21414)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21415){
return mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21415,G__21413),mug.track.stdlibm.channel(G__21415,G__21414));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21404.call(null,G__21413,G__21414);

}
}
});
var mug$track$stdlib$form21405__3 = (function (G__21416,G__21417,G__21418){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21416))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__21416)) || (((cljs.core.vector_QMARK_(G__21417)) || (cljs.core.vector_QMARK_(G__21418)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21419){
return mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21419,G__21416),mug.track.stdlibm.channel(G__21419,G__21417),mug.track.stdlibm.channel(G__21419,G__21418));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21404.call(null,G__21416,G__21417,G__21418);

}
}
});
var mug$track$stdlib$form21405__5 = (function() { 
var G__21668__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21668 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21669__i = 0, G__21669__a = new Array(arguments.length -  4);
while (G__21669__i < G__21669__a.length) {G__21669__a[G__21669__i] = arguments[G__21669__i + 4]; ++G__21669__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21669__a,0,null);
} 
return G__21668__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21668.cljs$lang$maxFixedArity = 4;
G__21668.cljs$lang$applyTo = (function (arglist__21670){
var a__21311__auto__ = cljs.core.first(arglist__21670);
arglist__21670 = cljs.core.next(arglist__21670);
var b__21312__auto__ = cljs.core.first(arglist__21670);
arglist__21670 = cljs.core.next(arglist__21670);
var c__21313__auto__ = cljs.core.first(arglist__21670);
arglist__21670 = cljs.core.next(arglist__21670);
var d__21314__auto__ = cljs.core.first(arglist__21670);
var more__21315__auto__ = cljs.core.rest(arglist__21670);
return G__21668__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21668.cljs$core$IFn$_invoke$arity$variadic = G__21668__delegate;
return G__21668;
})()
;
mug$track$stdlib$form21405 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21405__0.call(this);
case 1:
return mug$track$stdlib$form21405__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21405__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21405__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21671 = null;
if (arguments.length > 4) {
var G__21672__i = 0, G__21672__a = new Array(arguments.length -  4);
while (G__21672__i < G__21672__a.length) {G__21672__a[G__21672__i] = arguments[G__21672__i + 4]; ++G__21672__i;}
G__21671 = new cljs.core.IndexedSeq(G__21672__a,0,null);
}
return mug$track$stdlib$form21405__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21671);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21405.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21405.cljs$lang$applyTo = mug$track$stdlib$form21405__5.cljs$lang$applyTo;
mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21405__0;
mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21405__1;
mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21405__2;
mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21405__3;
mug$track$stdlib$form21405.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21405__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21405;
})()
})();
mug.track.stdlib.square = (function (){var signal21424 = (function() {
var G__21673 = null;
var G__21673__1 = (function (freq){
return (mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.square.call(null,freq,(0)));
});
var G__21673__2 = (function (freq,shift){
return mug.track.stdlib.pulse(freq,0.5,shift);
});
G__21673 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21673__1.call(this,freq);
case 2:
return G__21673__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21673.cljs$core$IFn$_invoke$arity$1 = G__21673__1;
G__21673.cljs$core$IFn$_invoke$arity$2 = G__21673__2;
return G__21673;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("square",signal21424);
return (function() {
var mug$track$stdlib$form21425 = null;
var mug$track$stdlib$form21425__0 = (function (){
return signal21424.call(null);
});
var mug$track$stdlib$form21425__1 = (function (G__21427){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21427))){
return mug.track.stdlibm.built_once("square");
} else {
if(cljs.core.vector_QMARK_(G__21427)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21428){
return mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21428,G__21427));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21424.call(null,G__21427);

}
}
});
var mug$track$stdlib$form21425__2 = (function (G__21429,G__21430){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21429))){
return mug.track.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__21429)) || (cljs.core.vector_QMARK_(G__21430)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21431){
return mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21431,G__21429),mug.track.stdlibm.channel(G__21431,G__21430));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21424.call(null,G__21429,G__21430);

}
}
});
var mug$track$stdlib$form21425__3 = (function (G__21432,G__21433,G__21434){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21432))){
return mug.track.stdlibm.built_once("square");
} else {
if(((cljs.core.vector_QMARK_(G__21432)) || (((cljs.core.vector_QMARK_(G__21433)) || (cljs.core.vector_QMARK_(G__21434)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21435){
return mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21435,G__21432),mug.track.stdlibm.channel(G__21435,G__21433),mug.track.stdlibm.channel(G__21435,G__21434));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21424.call(null,G__21432,G__21433,G__21434);

}
}
});
var mug$track$stdlib$form21425__5 = (function() { 
var G__21678__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21678 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21679__i = 0, G__21679__a = new Array(arguments.length -  4);
while (G__21679__i < G__21679__a.length) {G__21679__a[G__21679__i] = arguments[G__21679__i + 4]; ++G__21679__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21679__a,0,null);
} 
return G__21678__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21678.cljs$lang$maxFixedArity = 4;
G__21678.cljs$lang$applyTo = (function (arglist__21680){
var a__21311__auto__ = cljs.core.first(arglist__21680);
arglist__21680 = cljs.core.next(arglist__21680);
var b__21312__auto__ = cljs.core.first(arglist__21680);
arglist__21680 = cljs.core.next(arglist__21680);
var c__21313__auto__ = cljs.core.first(arglist__21680);
arglist__21680 = cljs.core.next(arglist__21680);
var d__21314__auto__ = cljs.core.first(arglist__21680);
var more__21315__auto__ = cljs.core.rest(arglist__21680);
return G__21678__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21678.cljs$core$IFn$_invoke$arity$variadic = G__21678__delegate;
return G__21678;
})()
;
mug$track$stdlib$form21425 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21425__0.call(this);
case 1:
return mug$track$stdlib$form21425__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21425__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21425__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21682 = null;
if (arguments.length > 4) {
var G__21683__i = 0, G__21683__a = new Array(arguments.length -  4);
while (G__21683__i < G__21683__a.length) {G__21683__a[G__21683__i] = arguments[G__21683__i + 4]; ++G__21683__i;}
G__21682 = new cljs.core.IndexedSeq(G__21683__a,0,null);
}
return mug$track$stdlib$form21425__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21682);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21425.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21425.cljs$lang$applyTo = mug$track$stdlib$form21425__5.cljs$lang$applyTo;
mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21425__0;
mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21425__1;
mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21425__2;
mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21425__3;
mug$track$stdlib$form21425.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21425__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21425;
})()
})();
mug.track.stdlib.triangle$ = (function mug$track$stdlib$triangle$(freq,shift,fnt){
var phase = (mug.track.stdlib.cycles(freq,shift,fnt) + 0.25);
return ((1) - ((4) * Math.abs(((phase - Math.floor(phase)) - 0.5))));
});
mug.track.stdlib.triangle = (function (){var signal21440 = (function() {
var G__21684 = null;
var G__21684__1 = (function (freq){
return (mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.triangle.call(null,freq,(0)));
});
var G__21684__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.triangle$,freq,shift);
});
G__21684 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21684__1.call(this,freq);
case 2:
return G__21684__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21684.cljs$core$IFn$_invoke$arity$1 = G__21684__1;
G__21684.cljs$core$IFn$_invoke$arity$2 = G__21684__2;
return G__21684;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("triangle",signal21440);
return (function() {
var mug$track$stdlib$form21441 = null;
var mug$track$stdlib$form21441__0 = (function (){
return signal21440.call(null);
});
var mug$track$stdlib$form21441__1 = (function (G__21443){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21443))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(cljs.core.vector_QMARK_(G__21443)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21444){
return mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21444,G__21443));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21440.call(null,G__21443);

}
}
});
var mug$track$stdlib$form21441__2 = (function (G__21445,G__21446){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21445))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__21445)) || (cljs.core.vector_QMARK_(G__21446)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21447){
return mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21447,G__21445),mug.track.stdlibm.channel(G__21447,G__21446));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21440.call(null,G__21445,G__21446);

}
}
});
var mug$track$stdlib$form21441__3 = (function (G__21448,G__21449,G__21450){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21448))){
return mug.track.stdlibm.built_once("triangle");
} else {
if(((cljs.core.vector_QMARK_(G__21448)) || (((cljs.core.vector_QMARK_(G__21449)) || (cljs.core.vector_QMARK_(G__21450)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21451){
return mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21451,G__21448),mug.track.stdlibm.channel(G__21451,G__21449),mug.track.stdlibm.channel(G__21451,G__21450));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21440.call(null,G__21448,G__21449,G__21450);

}
}
});
var mug$track$stdlib$form21441__5 = (function() { 
var G__21685__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21685 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21687__i = 0, G__21687__a = new Array(arguments.length -  4);
while (G__21687__i < G__21687__a.length) {G__21687__a[G__21687__i] = arguments[G__21687__i + 4]; ++G__21687__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21687__a,0,null);
} 
return G__21685__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21685.cljs$lang$maxFixedArity = 4;
G__21685.cljs$lang$applyTo = (function (arglist__21688){
var a__21311__auto__ = cljs.core.first(arglist__21688);
arglist__21688 = cljs.core.next(arglist__21688);
var b__21312__auto__ = cljs.core.first(arglist__21688);
arglist__21688 = cljs.core.next(arglist__21688);
var c__21313__auto__ = cljs.core.first(arglist__21688);
arglist__21688 = cljs.core.next(arglist__21688);
var d__21314__auto__ = cljs.core.first(arglist__21688);
var more__21315__auto__ = cljs.core.rest(arglist__21688);
return G__21685__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21685.cljs$core$IFn$_invoke$arity$variadic = G__21685__delegate;
return G__21685;
})()
;
mug$track$stdlib$form21441 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21441__0.call(this);
case 1:
return mug$track$stdlib$form21441__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21441__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21441__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21692 = null;
if (arguments.length > 4) {
var G__21693__i = 0, G__21693__a = new Array(arguments.length -  4);
while (G__21693__i < G__21693__a.length) {G__21693__a[G__21693__i] = arguments[G__21693__i + 4]; ++G__21693__i;}
G__21692 = new cljs.core.IndexedSeq(G__21693__a,0,null);
}
return mug$track$stdlib$form21441__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21692);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21441.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21441.cljs$lang$applyTo = mug$track$stdlib$form21441__5.cljs$lang$applyTo;
mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21441__0;
mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21441__1;
mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21441__2;
mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21441__3;
mug$track$stdlib$form21441.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21441__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21441;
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
mug.track.stdlib.noise = (function (){var signal21459 = (function() {
var G__21696 = null;
var G__21696__0 = (function (){
return (mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.track.stdlib.noise.call(null,(0)));
});
var G__21696__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.noise$,seed);
});
G__21696 = function(seed){
switch(arguments.length){
case 0:
return G__21696__0.call(this);
case 1:
return G__21696__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21696.cljs$core$IFn$_invoke$arity$0 = G__21696__0;
G__21696.cljs$core$IFn$_invoke$arity$1 = G__21696__1;
return G__21696;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("noise",signal21459);
return (function() {
var mug$track$stdlib$form21460 = null;
var mug$track$stdlib$form21460__0 = (function (){
return signal21459.call(null);
});
var mug$track$stdlib$form21460__1 = (function (G__21462){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21462))){
return mug.track.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__21462)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21463){
return mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21463,G__21462));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21459.call(null,G__21462);

}
}
});
var mug$track$stdlib$form21460__2 = (function (G__21464,G__21465){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21464))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21464)) || (cljs.core.vector_QMARK_(G__21465)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21466){
return mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21466,G__21464),mug.track.stdlibm.channel(G__21466,G__21465));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21459.call(null,G__21464,G__21465);

}
}
});
var mug$track$stdlib$form21460__3 = (function (G__21467,G__21468,G__21469){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21467))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21467)) || (((cljs.core.vector_QMARK_(G__21468)) || (cljs.core.vector_QMARK_(G__21469)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21470){
return mug$track$stdlib$form21460.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21470,G__21467),mug.track.stdlibm.channel(G__21470,G__21468),mug.track.stdlibm.channel(G__21470,G__21469));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21459.call(null,G__21467,G__21468,G__21469);

}
}
});
var mug$track$stdlib$form21460__5 = (function() { 
var G__21697__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21697 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21698__i = 0, G__21698__a = new Array(arguments.length -  4);
while (G__21698__i < G__21698__a.length) {G__21698__a[G__21698__i] = arguments[G__21698__i + 4]; ++G__21698__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21698__a,0,null);
} 
return G__21697__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21697.cljs$lang$maxFixedArity = 4;
G__21697.cljs$lang$applyTo = (function (arglist__21699){
var a__21311__auto__ = cljs.core.first(arglist__21699);
arglist__21699 = cljs.core.next(arglist__21699);
var b__21312__auto__ = cljs.core.first(arglist__21699);
arglist__21699 = cljs.core.next(arglist__21699);
var c__21313__auto__ = cljs.core.first(arglist__21699);
arglist__21699 = cljs.core.next(arglist__21699);
var d__21314__auto__ = cljs.core.first(arglist__21699);
var more__21315__auto__ = cljs.core.rest(arglist__21699);
return G__21697__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21697.cljs$core$IFn$_invoke$arity$variadic = G__21697__delegate;
return G__21697;
})()
;
mug$track$stdlib$form21460 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21460__0.call(this);
case 1:
return mug$track$stdlib$form21460__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21460__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21460__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21700 = null;
if (arguments.length > 4) {
var G__21701__i = 0, G__21701__a = new Array(arguments.length -  4);
while (G__21701__i < G__21701__a.length) {G__21701__a[G__21701__i] = arguments[G__21701__i + 4]; ++G__21701__i;}
G__21700 = new cljs.core.IndexedSeq(G__21701__a,0,null);
}
return mug$track$stdlib$form21460__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21700);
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
mug.track.stdlib.gain = (function (){var signal21474 = (function() {
var G__21702 = null;
var G__21702__1 = (function (level){
return (function (p1__21473_SHARP_){
return (level * p1__21473_SHARP_);
});
});
var G__21702__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__21472_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__21472_SHARP_) : value.call(null,p1__21472_SHARP_)));
});
} else {
return (level * value);
}
});
G__21702 = function(value,level){
switch(arguments.length){
case 1:
return G__21702__1.call(this,value);
case 2:
return G__21702__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21702.cljs$core$IFn$_invoke$arity$1 = G__21702__1;
G__21702.cljs$core$IFn$_invoke$arity$2 = G__21702__2;
return G__21702;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("gain",signal21474);
return (function() {
var mug$track$stdlib$form21475 = null;
var mug$track$stdlib$form21475__0 = (function (){
return signal21474.call(null);
});
var mug$track$stdlib$form21475__1 = (function (G__21481){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21481))){
return mug.track.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__21481)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21482){
return mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21482,G__21481));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21474.call(null,G__21481);

}
}
});
var mug$track$stdlib$form21475__2 = (function (G__21483,G__21484){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21483))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21483)) || (cljs.core.vector_QMARK_(G__21484)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21485){
return mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21485,G__21483),mug.track.stdlibm.channel(G__21485,G__21484));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21474.call(null,G__21483,G__21484);

}
}
});
var mug$track$stdlib$form21475__3 = (function (G__21486,G__21487,G__21488){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21486))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21486)) || (((cljs.core.vector_QMARK_(G__21487)) || (cljs.core.vector_QMARK_(G__21488)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21489){
return mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21489,G__21486),mug.track.stdlibm.channel(G__21489,G__21487),mug.track.stdlibm.channel(G__21489,G__21488));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21474.call(null,G__21486,G__21487,G__21488);

}
}
});
var mug$track$stdlib$form21475__5 = (function() { 
var G__21707__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21707 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21708__i = 0, G__21708__a = new Array(arguments.length -  4);
while (G__21708__i < G__21708__a.length) {G__21708__a[G__21708__i] = arguments[G__21708__i + 4]; ++G__21708__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21708__a,0,null);
} 
return G__21707__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21707.cljs$lang$maxFixedArity = 4;
G__21707.cljs$lang$applyTo = (function (arglist__21709){
var a__21311__auto__ = cljs.core.first(arglist__21709);
arglist__21709 = cljs.core.next(arglist__21709);
var b__21312__auto__ = cljs.core.first(arglist__21709);
arglist__21709 = cljs.core.next(arglist__21709);
var c__21313__auto__ = cljs.core.first(arglist__21709);
arglist__21709 = cljs.core.next(arglist__21709);
var d__21314__auto__ = cljs.core.first(arglist__21709);
var more__21315__auto__ = cljs.core.rest(arglist__21709);
return G__21707__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21707.cljs$core$IFn$_invoke$arity$variadic = G__21707__delegate;
return G__21707;
})()
;
mug$track$stdlib$form21475 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21475__0.call(this);
case 1:
return mug$track$stdlib$form21475__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21475__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21475__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21710 = null;
if (arguments.length > 4) {
var G__21711__i = 0, G__21711__a = new Array(arguments.length -  4);
while (G__21711__i < G__21711__a.length) {G__21711__a[G__21711__i] = arguments[G__21711__i + 4]; ++G__21711__i;}
G__21710 = new cljs.core.IndexedSeq(G__21711__a,0,null);
}
return mug$track$stdlib$form21475__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21710);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21475.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21475.cljs$lang$applyTo = mug$track$stdlib$form21475__5.cljs$lang$applyTo;
mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21475__0;
mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21475__1;
mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21475__2;
mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21475__3;
mug$track$stdlib$form21475.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21475__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21475;
})()
})();
mug.track.stdlib.tanh$ = (function mug$track$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.track.stdlib.tanh = (function (){var signal21490 = (function() {
var G__21712 = null;
var G__21712__1 = (function (input){
return (mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.track.stdlib.tanh.call(null,(1),input));
});
var G__21712__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__21712 = function(drive,input){
switch(arguments.length){
case 1:
return G__21712__1.call(this,drive);
case 2:
return G__21712__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21712.cljs$core$IFn$_invoke$arity$1 = G__21712__1;
G__21712.cljs$core$IFn$_invoke$arity$2 = G__21712__2;
return G__21712;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("tanh",signal21490);
return (function() {
var mug$track$stdlib$form21491 = null;
var mug$track$stdlib$form21491__0 = (function (){
return signal21490.call(null);
});
var mug$track$stdlib$form21491__1 = (function (G__21493){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21493))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__21493)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21494){
return mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21494,G__21493));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21490.call(null,G__21493);

}
}
});
var mug$track$stdlib$form21491__2 = (function (G__21495,G__21496){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21495))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21495)) || (cljs.core.vector_QMARK_(G__21496)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21497){
return mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21497,G__21495),mug.track.stdlibm.channel(G__21497,G__21496));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21490.call(null,G__21495,G__21496);

}
}
});
var mug$track$stdlib$form21491__3 = (function (G__21498,G__21499,G__21500){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21498))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21498)) || (((cljs.core.vector_QMARK_(G__21499)) || (cljs.core.vector_QMARK_(G__21500)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21501){
return mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21501,G__21498),mug.track.stdlibm.channel(G__21501,G__21499),mug.track.stdlibm.channel(G__21501,G__21500));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21490.call(null,G__21498,G__21499,G__21500);

}
}
});
var mug$track$stdlib$form21491__5 = (function() { 
var G__21715__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21715 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21716__i = 0, G__21716__a = new Array(arguments.length -  4);
while (G__21716__i < G__21716__a.length) {G__21716__a[G__21716__i] = arguments[G__21716__i + 4]; ++G__21716__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21716__a,0,null);
} 
return G__21715__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21715.cljs$lang$maxFixedArity = 4;
G__21715.cljs$lang$applyTo = (function (arglist__21717){
var a__21311__auto__ = cljs.core.first(arglist__21717);
arglist__21717 = cljs.core.next(arglist__21717);
var b__21312__auto__ = cljs.core.first(arglist__21717);
arglist__21717 = cljs.core.next(arglist__21717);
var c__21313__auto__ = cljs.core.first(arglist__21717);
arglist__21717 = cljs.core.next(arglist__21717);
var d__21314__auto__ = cljs.core.first(arglist__21717);
var more__21315__auto__ = cljs.core.rest(arglist__21717);
return G__21715__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21715.cljs$core$IFn$_invoke$arity$variadic = G__21715__delegate;
return G__21715;
})()
;
mug$track$stdlib$form21491 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21491__0.call(this);
case 1:
return mug$track$stdlib$form21491__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21491__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21491__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21718 = null;
if (arguments.length > 4) {
var G__21719__i = 0, G__21719__a = new Array(arguments.length -  4);
while (G__21719__i < G__21719__a.length) {G__21719__a[G__21719__i] = arguments[G__21719__i + 4]; ++G__21719__i;}
G__21718 = new cljs.core.IndexedSeq(G__21719__a,0,null);
}
return mug$track$stdlib$form21491__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21718);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21491.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21491.cljs$lang$applyTo = mug$track$stdlib$form21491__5.cljs$lang$applyTo;
mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21491__0;
mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21491__1;
mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21491__2;
mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21491__3;
mug$track$stdlib$form21491.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21491__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21491;
})()
})();
mug.track.stdlib.combine = (function mug$track$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__21504 = (fs[(0)]);
return (fexpr__21504.cljs$core$IFn$_invoke$arity$1 ? fexpr__21504.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21504.call(null,fnt));
})();
while(true){
if((i < n)){
var G__21720 = (i + (1));
var G__21721 = (function (){var G__21505 = acc;
var G__21506 = (function (){var fexpr__21507 = (fs[i]);
return (fexpr__21507.cljs$core$IFn$_invoke$arity$1 ? fexpr__21507.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21507.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__21505,G__21506) : op.call(null,G__21505,G__21506));
})();
i = G__21720;
acc = G__21721;
continue;
} else {
return acc;
}
break;
}
});
});
mug.track.stdlib.add = (function (){var signal21510 = (function() { 
var G__21722__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21508_SHARP_,p2__21509_SHARP_){
return (p1__21508_SHARP_ + p2__21509_SHARP_);
}),opts);
};
var G__21722 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21723__i = 0, G__21723__a = new Array(arguments.length -  0);
while (G__21723__i < G__21723__a.length) {G__21723__a[G__21723__i] = arguments[G__21723__i + 0]; ++G__21723__i;}
  opts = new cljs.core.IndexedSeq(G__21723__a,0,null);
} 
return G__21722__delegate.call(this,opts);};
G__21722.cljs$lang$maxFixedArity = 0;
G__21722.cljs$lang$applyTo = (function (arglist__21724){
var opts = cljs.core.seq(arglist__21724);
return G__21722__delegate(opts);
});
G__21722.cljs$core$IFn$_invoke$arity$variadic = G__21722__delegate;
return G__21722;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("add",signal21510);
return (function() {
var mug$track$stdlib$form21511 = null;
var mug$track$stdlib$form21511__0 = (function (){
return signal21510.call(null);
});
var mug$track$stdlib$form21511__1 = (function (G__21513){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21513))){
return mug.track.stdlibm.built_once("add");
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
return mug.track.stdlibm.built_once("add");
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
return mug.track.stdlibm.built_once("add");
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
var G__21728__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21728 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21729__i = 0, G__21729__a = new Array(arguments.length -  4);
while (G__21729__i < G__21729__a.length) {G__21729__a[G__21729__i] = arguments[G__21729__i + 4]; ++G__21729__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21729__a,0,null);
} 
return G__21728__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21728.cljs$lang$maxFixedArity = 4;
G__21728.cljs$lang$applyTo = (function (arglist__21730){
var a__21311__auto__ = cljs.core.first(arglist__21730);
arglist__21730 = cljs.core.next(arglist__21730);
var b__21312__auto__ = cljs.core.first(arglist__21730);
arglist__21730 = cljs.core.next(arglist__21730);
var c__21313__auto__ = cljs.core.first(arglist__21730);
arglist__21730 = cljs.core.next(arglist__21730);
var d__21314__auto__ = cljs.core.first(arglist__21730);
var more__21315__auto__ = cljs.core.rest(arglist__21730);
return G__21728__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21728.cljs$core$IFn$_invoke$arity$variadic = G__21728__delegate;
return G__21728;
})()
;
mug$track$stdlib$form21511 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21511__0.call(this);
case 1:
return mug$track$stdlib$form21511__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21511__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21511__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21731 = null;
if (arguments.length > 4) {
var G__21732__i = 0, G__21732__a = new Array(arguments.length -  4);
while (G__21732__i < G__21732__a.length) {G__21732__a[G__21732__i] = arguments[G__21732__i + 4]; ++G__21732__i;}
G__21731 = new cljs.core.IndexedSeq(G__21732__a,0,null);
}
return mug$track$stdlib$form21511__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21731);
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
mug.track.stdlib.mul = (function (){var signal21524 = (function() { 
var G__21733__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21522_SHARP_,p2__21523_SHARP_){
return (p1__21522_SHARP_ * p2__21523_SHARP_);
}),opts);
};
var G__21733 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21734__i = 0, G__21734__a = new Array(arguments.length -  0);
while (G__21734__i < G__21734__a.length) {G__21734__a[G__21734__i] = arguments[G__21734__i + 0]; ++G__21734__i;}
  opts = new cljs.core.IndexedSeq(G__21734__a,0,null);
} 
return G__21733__delegate.call(this,opts);};
G__21733.cljs$lang$maxFixedArity = 0;
G__21733.cljs$lang$applyTo = (function (arglist__21735){
var opts = cljs.core.seq(arglist__21735);
return G__21733__delegate(opts);
});
G__21733.cljs$core$IFn$_invoke$arity$variadic = G__21733__delegate;
return G__21733;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("mul",signal21524);
return (function() {
var mug$track$stdlib$form21525 = null;
var mug$track$stdlib$form21525__0 = (function (){
return signal21524.call(null);
});
var mug$track$stdlib$form21525__1 = (function (G__21527){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21527))){
return mug.track.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__21527)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21528){
return mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21528,G__21527));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21524.call(null,G__21527);

}
}
});
var mug$track$stdlib$form21525__2 = (function (G__21529,G__21530){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21529))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21529)) || (cljs.core.vector_QMARK_(G__21530)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21531){
return mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21531,G__21529),mug.track.stdlibm.channel(G__21531,G__21530));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21524.call(null,G__21529,G__21530);

}
}
});
var mug$track$stdlib$form21525__3 = (function (G__21532,G__21533,G__21534){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21532))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21532)) || (((cljs.core.vector_QMARK_(G__21533)) || (cljs.core.vector_QMARK_(G__21534)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21535){
return mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21535,G__21532),mug.track.stdlibm.channel(G__21535,G__21533),mug.track.stdlibm.channel(G__21535,G__21534));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21524.call(null,G__21532,G__21533,G__21534);

}
}
});
var mug$track$stdlib$form21525__5 = (function() { 
var G__21736__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21736 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21737__i = 0, G__21737__a = new Array(arguments.length -  4);
while (G__21737__i < G__21737__a.length) {G__21737__a[G__21737__i] = arguments[G__21737__i + 4]; ++G__21737__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21737__a,0,null);
} 
return G__21736__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21736.cljs$lang$maxFixedArity = 4;
G__21736.cljs$lang$applyTo = (function (arglist__21738){
var a__21311__auto__ = cljs.core.first(arglist__21738);
arglist__21738 = cljs.core.next(arglist__21738);
var b__21312__auto__ = cljs.core.first(arglist__21738);
arglist__21738 = cljs.core.next(arglist__21738);
var c__21313__auto__ = cljs.core.first(arglist__21738);
arglist__21738 = cljs.core.next(arglist__21738);
var d__21314__auto__ = cljs.core.first(arglist__21738);
var more__21315__auto__ = cljs.core.rest(arglist__21738);
return G__21736__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21736.cljs$core$IFn$_invoke$arity$variadic = G__21736__delegate;
return G__21736;
})()
;
mug$track$stdlib$form21525 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21525__0.call(this);
case 1:
return mug$track$stdlib$form21525__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21525__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21525__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21739 = null;
if (arguments.length > 4) {
var G__21740__i = 0, G__21740__a = new Array(arguments.length -  4);
while (G__21740__i < G__21740__a.length) {G__21740__a[G__21740__i] = arguments[G__21740__i + 4]; ++G__21740__i;}
G__21739 = new cljs.core.IndexedSeq(G__21740__a,0,null);
}
return mug$track$stdlib$form21525__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21739);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21525.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21525.cljs$lang$applyTo = mug$track$stdlib$form21525__5.cljs$lang$applyTo;
mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21525__0;
mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21525__1;
mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21525__2;
mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21525__3;
mug$track$stdlib$form21525.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21525__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21525;
})()
})();
mug.track.stdlib.stereo = (function mug$track$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.track.stdlib.mono = (function mug$track$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__21536 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21536,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21536,(1),null);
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
var vec__21539 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21539,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21539,(1),null);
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
var G__21543 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.track.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__21542 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__21542.cljs$core$IFn$_invoke$arity$1 ? fexpr__21542.cljs$core$IFn$_invoke$arity$1(G__21543) : fexpr__21542.call(null,G__21543));
} else {
return (0);
}
});
mug.track.stdlib.hold = (function mug$track$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__21545_SHARP_,p2__21544_SHARP_){
if((!((p2__21544_SHARP_ == null)))){
return p2__21544_SHARP_;
} else {
return p1__21545_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.track.stdlib.seq = (function mug$track$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21744 = arguments.length;
var i__5898__auto___21745 = (0);
while(true){
if((i__5898__auto___21745 < len__5897__auto___21744)){
args__5903__auto__.push((arguments[i__5898__auto___21745]));

var G__21746 = (i__5898__auto___21745 + (1));
i__5898__auto___21745 = G__21746;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21546_SHARP_){
var or__5162__auto__ = p1__21546_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.track.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21547_SHARP_){
return (p1__21547_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21548_SHARP_){
if((p1__21548_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__21548_SHARP_,args);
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
(mug.track.stdlib.seq.cljs$lang$applyTo = (function (seq21549){
var G__21550 = cljs.core.first(seq21549);
var seq21549__$1 = cljs.core.next(seq21549);
var G__21551 = cljs.core.first(seq21549__$1);
var seq21549__$2 = cljs.core.next(seq21549__$1);
var G__21552 = cljs.core.first(seq21549__$2);
var seq21549__$3 = cljs.core.next(seq21549__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21550,G__21551,G__21552,seq21549__$3);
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
if(cljs.core.truth_((function (){var G__21554 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__21554) : on_QMARK_.call(null,G__21554));
})())){
return k;
} else {
var G__21747 = (k - (1));
k = G__21747;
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
var vec__21560 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21560,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21560,(1),null);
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
var G__21564 = arguments.length;
switch (G__21564) {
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
var vec__21565 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21565,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21565,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__21573 = edges;
var G__21574 = a;
var G__21575 = d;
var G__21576 = s;
var G__21577 = r;
var G__21578 = (depth - (1));
var G__21579 = (on - 1.0E-9);
return (mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__21573,G__21574,G__21575,G__21576,G__21577,G__21578,G__21579) : mug.track.stdlib.adsr_level.call(null,G__21573,G__21574,G__21575,G__21576,G__21577,G__21578,G__21579));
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
mug.track.stdlib.adsr = (function (){var signal21582 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__21581_SHARP_){
return mug.track.stdlib.adsr_level(edges,a,d,s,r,(16),mug.track.stdlib.norm(mug.track.stdlib.unwrap(p1__21581_SHARP_)));
});
});
var general__21310__auto__ = mug.track.stdlibm.signal_form("adsr",signal21582);
return (function() {
var mug$track$stdlib$form21583 = null;
var mug$track$stdlib$form21583__0 = (function (){
return signal21582.call(null);
});
var mug$track$stdlib$form21583__1 = (function (G__21585){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21585))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__21585)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21586){
return mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21586,G__21585));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21582.call(null,G__21585);

}
}
});
var mug$track$stdlib$form21583__2 = (function (G__21587,G__21588){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21587))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21587)) || (cljs.core.vector_QMARK_(G__21588)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21589){
return mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21589,G__21587),mug.track.stdlibm.channel(G__21589,G__21588));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21582.call(null,G__21587,G__21588);

}
}
});
var mug$track$stdlib$form21583__3 = (function (G__21590,G__21591,G__21592){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21590))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21590)) || (((cljs.core.vector_QMARK_(G__21591)) || (cljs.core.vector_QMARK_(G__21592)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21593){
return mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21593,G__21590),mug.track.stdlibm.channel(G__21593,G__21591),mug.track.stdlibm.channel(G__21593,G__21592));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21582.call(null,G__21590,G__21591,G__21592);

}
}
});
var mug$track$stdlib$form21583__5 = (function() { 
var G__21755__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21755 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21756__i = 0, G__21756__a = new Array(arguments.length -  4);
while (G__21756__i < G__21756__a.length) {G__21756__a[G__21756__i] = arguments[G__21756__i + 4]; ++G__21756__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21756__a,0,null);
} 
return G__21755__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21755.cljs$lang$maxFixedArity = 4;
G__21755.cljs$lang$applyTo = (function (arglist__21757){
var a__21311__auto__ = cljs.core.first(arglist__21757);
arglist__21757 = cljs.core.next(arglist__21757);
var b__21312__auto__ = cljs.core.first(arglist__21757);
arglist__21757 = cljs.core.next(arglist__21757);
var c__21313__auto__ = cljs.core.first(arglist__21757);
arglist__21757 = cljs.core.next(arglist__21757);
var d__21314__auto__ = cljs.core.first(arglist__21757);
var more__21315__auto__ = cljs.core.rest(arglist__21757);
return G__21755__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21755.cljs$core$IFn$_invoke$arity$variadic = G__21755__delegate;
return G__21755;
})()
;
mug$track$stdlib$form21583 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21583__0.call(this);
case 1:
return mug$track$stdlib$form21583__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21583__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21583__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21758 = null;
if (arguments.length > 4) {
var G__21759__i = 0, G__21759__a = new Array(arguments.length -  4);
while (G__21759__i < G__21759__a.length) {G__21759__a[G__21759__i] = arguments[G__21759__i + 4]; ++G__21759__i;}
G__21758 = new cljs.core.IndexedSeq(G__21759__a,0,null);
}
return mug$track$stdlib$form21583__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21758);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21583.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21583.cljs$lang$applyTo = mug$track$stdlib$form21583__5.cljs$lang$applyTo;
mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21583__0;
mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21583__1;
mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21583__2;
mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21583__3;
mug$track$stdlib$form21583.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21583__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21583;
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

var G__21762 = (i + dir);
var G__21763 = (((2) * v1) - ic1);
var G__21764 = (((2) * v2) - ic2);
i = G__21762;
ic1 = G__21763;
ic2 = G__21764;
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
var temp__5823__auto___21769 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___21769)){
var prev_21770 = temp__5823__auto___21769;
(wx[i] = (prev_21770.xs[o]));

(wg[i] = (prev_21770.gs[o]));

(wk[i] = (prev_21770.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__21771 = (i + (1));
var G__21772 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.track.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__21771;
acc = G__21772;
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
var n__5762__auto___21774 = b;
var i_21775 = (0);
while(true){
if((i_21775 < n__5762__auto___21774)){
sample_BANG_(xs,gs,ks,i_21775,(start + i_21775));

var G__21776 = (i_21775 + (1));
i_21775 = G__21776;
continue;
} else {
}
break;
}

var w_21777 = warm_BANG_(start);
st.fill((0));

mug.track.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_21777 - (1)),(-1),(-1),st,null);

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
mug.track.stdlib.lpf = (function (){var signal21608 = (function() {
var G__21779 = null;
var G__21779__2 = (function (cutoff,input){
return (mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__21779__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__21779 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21779__2.call(this,cutoff,q);
case 3:
return G__21779__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21779.cljs$core$IFn$_invoke$arity$2 = G__21779__2;
G__21779.cljs$core$IFn$_invoke$arity$3 = G__21779__3;
return G__21779;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("lpf",signal21608);
return (function() {
var mug$track$stdlib$form21609 = null;
var mug$track$stdlib$form21609__0 = (function (){
return signal21608.call(null);
});
var mug$track$stdlib$form21609__1 = (function (G__21611){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21611))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(cljs.core.vector_QMARK_(G__21611)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21612){
return mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21612,G__21611));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21608.call(null,G__21611);

}
}
});
var mug$track$stdlib$form21609__2 = (function (G__21613,G__21614){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21613))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__21613)) || (cljs.core.vector_QMARK_(G__21614)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21615){
return mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21615,G__21613),mug.track.stdlibm.channel(G__21615,G__21614));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21608.call(null,G__21613,G__21614);

}
}
});
var mug$track$stdlib$form21609__3 = (function (G__21616,G__21617,G__21618){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21616))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__21616)) || (((cljs.core.vector_QMARK_(G__21617)) || (cljs.core.vector_QMARK_(G__21618)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21619){
return mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21619,G__21616),mug.track.stdlibm.channel(G__21619,G__21617),mug.track.stdlibm.channel(G__21619,G__21618));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21608.call(null,G__21616,G__21617,G__21618);

}
}
});
var mug$track$stdlib$form21609__5 = (function() { 
var G__21782__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21782 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21783__i = 0, G__21783__a = new Array(arguments.length -  4);
while (G__21783__i < G__21783__a.length) {G__21783__a[G__21783__i] = arguments[G__21783__i + 4]; ++G__21783__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21783__a,0,null);
} 
return G__21782__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21782.cljs$lang$maxFixedArity = 4;
G__21782.cljs$lang$applyTo = (function (arglist__21784){
var a__21311__auto__ = cljs.core.first(arglist__21784);
arglist__21784 = cljs.core.next(arglist__21784);
var b__21312__auto__ = cljs.core.first(arglist__21784);
arglist__21784 = cljs.core.next(arglist__21784);
var c__21313__auto__ = cljs.core.first(arglist__21784);
arglist__21784 = cljs.core.next(arglist__21784);
var d__21314__auto__ = cljs.core.first(arglist__21784);
var more__21315__auto__ = cljs.core.rest(arglist__21784);
return G__21782__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21782.cljs$core$IFn$_invoke$arity$variadic = G__21782__delegate;
return G__21782;
})()
;
mug$track$stdlib$form21609 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21609__0.call(this);
case 1:
return mug$track$stdlib$form21609__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21609__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21609__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21785 = null;
if (arguments.length > 4) {
var G__21786__i = 0, G__21786__a = new Array(arguments.length -  4);
while (G__21786__i < G__21786__a.length) {G__21786__a[G__21786__i] = arguments[G__21786__i + 4]; ++G__21786__i;}
G__21785 = new cljs.core.IndexedSeq(G__21786__a,0,null);
}
return mug$track$stdlib$form21609__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21785);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21609.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21609.cljs$lang$applyTo = mug$track$stdlib$form21609__5.cljs$lang$applyTo;
mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21609__0;
mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21609__1;
mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21609__2;
mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21609__3;
mug$track$stdlib$form21609.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21609__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21609;
})()
})();
mug.track.stdlib.hpf = (function (){var signal21622 = (function() {
var G__21787 = null;
var G__21787__2 = (function (cutoff,input){
return (mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__21787__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__21787 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21787__2.call(this,cutoff,q);
case 3:
return G__21787__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21787.cljs$core$IFn$_invoke$arity$2 = G__21787__2;
G__21787.cljs$core$IFn$_invoke$arity$3 = G__21787__3;
return G__21787;
})()
;
var general__21310__auto__ = mug.track.stdlibm.signal_form("hpf",signal21622);
return (function() {
var mug$track$stdlib$form21623 = null;
var mug$track$stdlib$form21623__0 = (function (){
return signal21622.call(null);
});
var mug$track$stdlib$form21623__1 = (function (G__21625){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21625))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__21625)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21626){
return mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21626,G__21625));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21622.call(null,G__21625);

}
}
});
var mug$track$stdlib$form21623__2 = (function (G__21627,G__21628){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21627))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21627)) || (cljs.core.vector_QMARK_(G__21628)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21629){
return mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21629,G__21627),mug.track.stdlibm.channel(G__21629,G__21628));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21622.call(null,G__21627,G__21628);

}
}
});
var mug$track$stdlib$form21623__3 = (function (G__21630,G__21631,G__21632){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21630))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21630)) || (((cljs.core.vector_QMARK_(G__21631)) || (cljs.core.vector_QMARK_(G__21632)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21633){
return mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21633,G__21630),mug.track.stdlibm.channel(G__21633,G__21631),mug.track.stdlibm.channel(G__21633,G__21632));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21622.call(null,G__21630,G__21631,G__21632);

}
}
});
var mug$track$stdlib$form21623__5 = (function() { 
var G__21791__delegate = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21310__auto__,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21315__auto__], 0));
};
var G__21791 = function (a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = null;
if (arguments.length > 4) {
var G__21792__i = 0, G__21792__a = new Array(arguments.length -  4);
while (G__21792__i < G__21792__a.length) {G__21792__a[G__21792__i] = arguments[G__21792__i + 4]; ++G__21792__i;}
  more__21315__auto__ = new cljs.core.IndexedSeq(G__21792__a,0,null);
} 
return G__21791__delegate.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);};
G__21791.cljs$lang$maxFixedArity = 4;
G__21791.cljs$lang$applyTo = (function (arglist__21793){
var a__21311__auto__ = cljs.core.first(arglist__21793);
arglist__21793 = cljs.core.next(arglist__21793);
var b__21312__auto__ = cljs.core.first(arglist__21793);
arglist__21793 = cljs.core.next(arglist__21793);
var c__21313__auto__ = cljs.core.first(arglist__21793);
arglist__21793 = cljs.core.next(arglist__21793);
var d__21314__auto__ = cljs.core.first(arglist__21793);
var more__21315__auto__ = cljs.core.rest(arglist__21793);
return G__21791__delegate(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,more__21315__auto__);
});
G__21791.cljs$core$IFn$_invoke$arity$variadic = G__21791__delegate;
return G__21791;
})()
;
mug$track$stdlib$form21623 = function(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__,var_args){
var more__21315__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21623__0.call(this);
case 1:
return mug$track$stdlib$form21623__1.call(this,a__21311__auto__);
case 2:
return mug$track$stdlib$form21623__2.call(this,a__21311__auto__,b__21312__auto__);
case 3:
return mug$track$stdlib$form21623__3.call(this,a__21311__auto__,b__21312__auto__,c__21313__auto__);
default:
var G__21794 = null;
if (arguments.length > 4) {
var G__21795__i = 0, G__21795__a = new Array(arguments.length -  4);
while (G__21795__i < G__21795__a.length) {G__21795__a[G__21795__i] = arguments[G__21795__i + 4]; ++G__21795__i;}
G__21794 = new cljs.core.IndexedSeq(G__21795__a,0,null);
}
return mug$track$stdlib$form21623__5.cljs$core$IFn$_invoke$arity$variadic(a__21311__auto__,b__21312__auto__,c__21313__auto__,d__21314__auto__, G__21794);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21623.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21623.cljs$lang$applyTo = mug$track$stdlib$form21623__5.cljs$lang$applyTo;
mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21623__0;
mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21623__1;
mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21623__2;
mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21623__3;
mug$track$stdlib$form21623.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21623__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21623;
})()
})();
