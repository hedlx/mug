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
mug.track.stdlib.sine = (function (){var signal21396 = (function() {
var G__21700 = null;
var G__21700__1 = (function (freq){
return (mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.sine.call(null,freq,(0)));
});
var G__21700__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.sine$,freq,shift);
});
G__21700 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21700__1.call(this,freq);
case 2:
return G__21700__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21700.cljs$core$IFn$_invoke$arity$1 = G__21700__1;
G__21700.cljs$core$IFn$_invoke$arity$2 = G__21700__2;
return G__21700;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("sine",signal21396);
return (function() {
var mug$track$stdlib$form21397 = null;
var mug$track$stdlib$form21397__0 = (function (){
return signal21396.call(null);
});
var mug$track$stdlib$form21397__1 = (function (G__21403){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21403))){
return mug.track.stdlibm.built_once("sine");
} else {
if(cljs.core.vector_QMARK_(G__21403)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21404){
return mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21404,G__21403));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21396.call(null,G__21403);

}
}
});
var mug$track$stdlib$form21397__2 = (function (G__21405,G__21406){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21405))){
return mug.track.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__21405)) || (cljs.core.vector_QMARK_(G__21406)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21407){
return mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21407,G__21405),mug.track.stdlibm.channel(G__21407,G__21406));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21396.call(null,G__21405,G__21406);

}
}
});
var mug$track$stdlib$form21397__3 = (function (G__21408,G__21409,G__21410){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21408))){
return mug.track.stdlibm.built_once("sine");
} else {
if(((cljs.core.vector_QMARK_(G__21408)) || (((cljs.core.vector_QMARK_(G__21409)) || (cljs.core.vector_QMARK_(G__21410)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21411){
return mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21411,G__21408),mug.track.stdlibm.channel(G__21411,G__21409),mug.track.stdlibm.channel(G__21411,G__21410));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21396.call(null,G__21408,G__21409,G__21410);

}
}
});
var mug$track$stdlib$form21397__5 = (function() { 
var G__21701__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21701 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21702__i = 0, G__21702__a = new Array(arguments.length -  4);
while (G__21702__i < G__21702__a.length) {G__21702__a[G__21702__i] = arguments[G__21702__i + 4]; ++G__21702__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21702__a,0,null);
} 
return G__21701__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21701.cljs$lang$maxFixedArity = 4;
G__21701.cljs$lang$applyTo = (function (arglist__21703){
var a__21318__auto__ = cljs.core.first(arglist__21703);
arglist__21703 = cljs.core.next(arglist__21703);
var b__21319__auto__ = cljs.core.first(arglist__21703);
arglist__21703 = cljs.core.next(arglist__21703);
var c__21320__auto__ = cljs.core.first(arglist__21703);
arglist__21703 = cljs.core.next(arglist__21703);
var d__21321__auto__ = cljs.core.first(arglist__21703);
var more__21322__auto__ = cljs.core.rest(arglist__21703);
return G__21701__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21701.cljs$core$IFn$_invoke$arity$variadic = G__21701__delegate;
return G__21701;
})()
;
mug$track$stdlib$form21397 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21397__0.call(this);
case 1:
return mug$track$stdlib$form21397__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21397__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21397__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21704 = null;
if (arguments.length > 4) {
var G__21705__i = 0, G__21705__a = new Array(arguments.length -  4);
while (G__21705__i < G__21705__a.length) {G__21705__a[G__21705__i] = arguments[G__21705__i + 4]; ++G__21705__i;}
G__21704 = new cljs.core.IndexedSeq(G__21705__a,0,null);
}
return mug$track$stdlib$form21397__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21704);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21397.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21397.cljs$lang$applyTo = mug$track$stdlib$form21397__5.cljs$lang$applyTo;
mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21397__0;
mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21397__1;
mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21397__2;
mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21397__3;
mug$track$stdlib$form21397.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21397__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21397;
})()
})();
mug.track.stdlib.saw$ = (function mug$track$stdlib$saw$(freq,shift,fnt){
var c = mug.track.stdlib.cycles(freq,shift,fnt);
return ((c - Math.trunc((0.5 + c))) * (2));
});
mug.track.stdlib.saw = (function (){var signal21412 = (function() {
var G__21708 = null;
var G__21708__1 = (function (freq){
return (mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.saw.call(null,freq,(0)));
});
var G__21708__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.saw$,freq,shift);
});
G__21708 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21708__1.call(this,freq);
case 2:
return G__21708__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21708.cljs$core$IFn$_invoke$arity$1 = G__21708__1;
G__21708.cljs$core$IFn$_invoke$arity$2 = G__21708__2;
return G__21708;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("saw",signal21412);
return (function() {
var mug$track$stdlib$form21413 = null;
var mug$track$stdlib$form21413__0 = (function (){
return signal21412.call(null);
});
var mug$track$stdlib$form21413__1 = (function (G__21416){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21416))){
return mug.track.stdlibm.built_once("saw");
} else {
if(cljs.core.vector_QMARK_(G__21416)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21417){
return mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21417,G__21416));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21412.call(null,G__21416);

}
}
});
var mug$track$stdlib$form21413__2 = (function (G__21418,G__21419){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21418))){
return mug.track.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__21418)) || (cljs.core.vector_QMARK_(G__21419)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21420){
return mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21420,G__21418),mug.track.stdlibm.channel(G__21420,G__21419));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21412.call(null,G__21418,G__21419);

}
}
});
var mug$track$stdlib$form21413__3 = (function (G__21421,G__21422,G__21423){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21421))){
return mug.track.stdlibm.built_once("saw");
} else {
if(((cljs.core.vector_QMARK_(G__21421)) || (((cljs.core.vector_QMARK_(G__21422)) || (cljs.core.vector_QMARK_(G__21423)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21424){
return mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21424,G__21421),mug.track.stdlibm.channel(G__21424,G__21422),mug.track.stdlibm.channel(G__21424,G__21423));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21412.call(null,G__21421,G__21422,G__21423);

}
}
});
var mug$track$stdlib$form21413__5 = (function() { 
var G__21710__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21710 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21711__i = 0, G__21711__a = new Array(arguments.length -  4);
while (G__21711__i < G__21711__a.length) {G__21711__a[G__21711__i] = arguments[G__21711__i + 4]; ++G__21711__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21711__a,0,null);
} 
return G__21710__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21710.cljs$lang$maxFixedArity = 4;
G__21710.cljs$lang$applyTo = (function (arglist__21712){
var a__21318__auto__ = cljs.core.first(arglist__21712);
arglist__21712 = cljs.core.next(arglist__21712);
var b__21319__auto__ = cljs.core.first(arglist__21712);
arglist__21712 = cljs.core.next(arglist__21712);
var c__21320__auto__ = cljs.core.first(arglist__21712);
arglist__21712 = cljs.core.next(arglist__21712);
var d__21321__auto__ = cljs.core.first(arglist__21712);
var more__21322__auto__ = cljs.core.rest(arglist__21712);
return G__21710__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21710.cljs$core$IFn$_invoke$arity$variadic = G__21710__delegate;
return G__21710;
})()
;
mug$track$stdlib$form21413 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21413__0.call(this);
case 1:
return mug$track$stdlib$form21413__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21413__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21413__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21713 = null;
if (arguments.length > 4) {
var G__21714__i = 0, G__21714__a = new Array(arguments.length -  4);
while (G__21714__i < G__21714__a.length) {G__21714__a[G__21714__i] = arguments[G__21714__i + 4]; ++G__21714__i;}
G__21713 = new cljs.core.IndexedSeq(G__21714__a,0,null);
}
return mug$track$stdlib$form21413__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21713);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21413.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21413.cljs$lang$applyTo = mug$track$stdlib$form21413__5.cljs$lang$applyTo;
mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21413__0;
mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21413__1;
mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21413__2;
mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21413__3;
mug$track$stdlib$form21413.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21413__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21413;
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
mug.track.stdlib.pulse = (function (){var signal21428 = (function() {
var G__21715 = null;
var G__21715__2 = (function (freq,width){
return (mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.track.stdlib.pulse.call(null,freq,width,(0)));
});
var G__21715__3 = (function (freq,width,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlib.pulse$,freq,width,shift);
});
G__21715 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__21715__2.call(this,freq,width);
case 3:
return G__21715__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21715.cljs$core$IFn$_invoke$arity$2 = G__21715__2;
G__21715.cljs$core$IFn$_invoke$arity$3 = G__21715__3;
return G__21715;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("pulse",signal21428);
return (function() {
var mug$track$stdlib$form21429 = null;
var mug$track$stdlib$form21429__0 = (function (){
return signal21428.call(null);
});
var mug$track$stdlib$form21429__1 = (function (G__21431){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21431))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(cljs.core.vector_QMARK_(G__21431)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21432){
return mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21432,G__21431));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21428.call(null,G__21431);

}
}
});
var mug$track$stdlib$form21429__2 = (function (G__21433,G__21434){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21433))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__21433)) || (cljs.core.vector_QMARK_(G__21434)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21435){
return mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21435,G__21433),mug.track.stdlibm.channel(G__21435,G__21434));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21428.call(null,G__21433,G__21434);

}
}
});
var mug$track$stdlib$form21429__3 = (function (G__21436,G__21437,G__21438){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21436))){
return mug.track.stdlibm.built_once("pulse");
} else {
if(((cljs.core.vector_QMARK_(G__21436)) || (((cljs.core.vector_QMARK_(G__21437)) || (cljs.core.vector_QMARK_(G__21438)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21439){
return mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21439,G__21436),mug.track.stdlibm.channel(G__21439,G__21437),mug.track.stdlibm.channel(G__21439,G__21438));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21428.call(null,G__21436,G__21437,G__21438);

}
}
});
var mug$track$stdlib$form21429__5 = (function() { 
var G__21721__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21721 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21723__i = 0, G__21723__a = new Array(arguments.length -  4);
while (G__21723__i < G__21723__a.length) {G__21723__a[G__21723__i] = arguments[G__21723__i + 4]; ++G__21723__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21723__a,0,null);
} 
return G__21721__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21721.cljs$lang$maxFixedArity = 4;
G__21721.cljs$lang$applyTo = (function (arglist__21724){
var a__21318__auto__ = cljs.core.first(arglist__21724);
arglist__21724 = cljs.core.next(arglist__21724);
var b__21319__auto__ = cljs.core.first(arglist__21724);
arglist__21724 = cljs.core.next(arglist__21724);
var c__21320__auto__ = cljs.core.first(arglist__21724);
arglist__21724 = cljs.core.next(arglist__21724);
var d__21321__auto__ = cljs.core.first(arglist__21724);
var more__21322__auto__ = cljs.core.rest(arglist__21724);
return G__21721__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21721.cljs$core$IFn$_invoke$arity$variadic = G__21721__delegate;
return G__21721;
})()
;
mug$track$stdlib$form21429 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21429__0.call(this);
case 1:
return mug$track$stdlib$form21429__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21429__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21429__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21725 = null;
if (arguments.length > 4) {
var G__21726__i = 0, G__21726__a = new Array(arguments.length -  4);
while (G__21726__i < G__21726__a.length) {G__21726__a[G__21726__i] = arguments[G__21726__i + 4]; ++G__21726__i;}
G__21725 = new cljs.core.IndexedSeq(G__21726__a,0,null);
}
return mug$track$stdlib$form21429__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21725);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21429.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21429.cljs$lang$applyTo = mug$track$stdlib$form21429__5.cljs$lang$applyTo;
mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21429__0;
mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21429__1;
mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21429__2;
mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21429__3;
mug$track$stdlib$form21429.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21429__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21429;
})()
})();
mug.track.stdlib.square = (function (){var signal21442 = (function() {
var G__21727 = null;
var G__21727__1 = (function (freq){
return (mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.square.call(null,freq,(0)));
});
var G__21727__2 = (function (freq,shift){
return mug.track.stdlib.pulse(freq,0.5,shift);
});
G__21727 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21727__1.call(this,freq);
case 2:
return G__21727__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21727.cljs$core$IFn$_invoke$arity$1 = G__21727__1;
G__21727.cljs$core$IFn$_invoke$arity$2 = G__21727__2;
return G__21727;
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
var G__21732__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21732 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21733__i = 0, G__21733__a = new Array(arguments.length -  4);
while (G__21733__i < G__21733__a.length) {G__21733__a[G__21733__i] = arguments[G__21733__i + 4]; ++G__21733__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21733__a,0,null);
} 
return G__21732__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21732.cljs$lang$maxFixedArity = 4;
G__21732.cljs$lang$applyTo = (function (arglist__21734){
var a__21318__auto__ = cljs.core.first(arglist__21734);
arglist__21734 = cljs.core.next(arglist__21734);
var b__21319__auto__ = cljs.core.first(arglist__21734);
arglist__21734 = cljs.core.next(arglist__21734);
var c__21320__auto__ = cljs.core.first(arglist__21734);
arglist__21734 = cljs.core.next(arglist__21734);
var d__21321__auto__ = cljs.core.first(arglist__21734);
var more__21322__auto__ = cljs.core.rest(arglist__21734);
return G__21732__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21732.cljs$core$IFn$_invoke$arity$variadic = G__21732__delegate;
return G__21732;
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
var G__21735 = null;
if (arguments.length > 4) {
var G__21736__i = 0, G__21736__a = new Array(arguments.length -  4);
while (G__21736__i < G__21736__a.length) {G__21736__a[G__21736__i] = arguments[G__21736__i + 4]; ++G__21736__i;}
G__21735 = new cljs.core.IndexedSeq(G__21736__a,0,null);
}
return mug$track$stdlib$form21443__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21735);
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
var G__21737 = null;
var G__21737__1 = (function (freq){
return (mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.triangle.call(null,freq,(0)));
});
var G__21737__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.triangle$,freq,shift);
});
G__21737 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21737__1.call(this,freq);
case 2:
return G__21737__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21737.cljs$core$IFn$_invoke$arity$1 = G__21737__1;
G__21737.cljs$core$IFn$_invoke$arity$2 = G__21737__2;
return G__21737;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("triangle",signal21454);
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
var G__21740__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21740 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21742__i = 0, G__21742__a = new Array(arguments.length -  4);
while (G__21742__i < G__21742__a.length) {G__21742__a[G__21742__i] = arguments[G__21742__i + 4]; ++G__21742__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21742__a,0,null);
} 
return G__21740__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21740.cljs$lang$maxFixedArity = 4;
G__21740.cljs$lang$applyTo = (function (arglist__21743){
var a__21318__auto__ = cljs.core.first(arglist__21743);
arglist__21743 = cljs.core.next(arglist__21743);
var b__21319__auto__ = cljs.core.first(arglist__21743);
arglist__21743 = cljs.core.next(arglist__21743);
var c__21320__auto__ = cljs.core.first(arglist__21743);
arglist__21743 = cljs.core.next(arglist__21743);
var d__21321__auto__ = cljs.core.first(arglist__21743);
var more__21322__auto__ = cljs.core.rest(arglist__21743);
return G__21740__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21740.cljs$core$IFn$_invoke$arity$variadic = G__21740__delegate;
return G__21740;
})()
;
mug$track$stdlib$form21455 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21455__0.call(this);
case 1:
return mug$track$stdlib$form21455__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21455__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21455__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21744 = null;
if (arguments.length > 4) {
var G__21745__i = 0, G__21745__a = new Array(arguments.length -  4);
while (G__21745__i < G__21745__a.length) {G__21745__a[G__21745__i] = arguments[G__21745__i + 4]; ++G__21745__i;}
G__21744 = new cljs.core.IndexedSeq(G__21745__a,0,null);
}
return mug$track$stdlib$form21455__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21744);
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
mug.track.stdlib.noise = (function (){var signal21466 = (function() {
var G__21746 = null;
var G__21746__0 = (function (){
return (mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.track.stdlib.noise.call(null,(0)));
});
var G__21746__1 = (function (seed){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.noise$,seed);
});
G__21746 = function(seed){
switch(arguments.length){
case 0:
return G__21746__0.call(this);
case 1:
return G__21746__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21746.cljs$core$IFn$_invoke$arity$0 = G__21746__0;
G__21746.cljs$core$IFn$_invoke$arity$1 = G__21746__1;
return G__21746;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("noise",signal21466);
return (function() {
var mug$track$stdlib$form21467 = null;
var mug$track$stdlib$form21467__0 = (function (){
return signal21466.call(null);
});
var mug$track$stdlib$form21467__1 = (function (G__21469){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21469))){
return mug.track.stdlibm.built_once("noise");
} else {
if(cljs.core.vector_QMARK_(G__21469)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21470){
return mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21470,G__21469));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21466.call(null,G__21469);

}
}
});
var mug$track$stdlib$form21467__2 = (function (G__21471,G__21472){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21471))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21471)) || (cljs.core.vector_QMARK_(G__21472)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21473){
return mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21473,G__21471),mug.track.stdlibm.channel(G__21473,G__21472));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21466.call(null,G__21471,G__21472);

}
}
});
var mug$track$stdlib$form21467__3 = (function (G__21474,G__21475,G__21476){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21474))){
return mug.track.stdlibm.built_once("noise");
} else {
if(((cljs.core.vector_QMARK_(G__21474)) || (((cljs.core.vector_QMARK_(G__21475)) || (cljs.core.vector_QMARK_(G__21476)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21477){
return mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21477,G__21474),mug.track.stdlibm.channel(G__21477,G__21475),mug.track.stdlibm.channel(G__21477,G__21476));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21466.call(null,G__21474,G__21475,G__21476);

}
}
});
var mug$track$stdlib$form21467__5 = (function() { 
var G__21748__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21748 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21750__i = 0, G__21750__a = new Array(arguments.length -  4);
while (G__21750__i < G__21750__a.length) {G__21750__a[G__21750__i] = arguments[G__21750__i + 4]; ++G__21750__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21750__a,0,null);
} 
return G__21748__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21748.cljs$lang$maxFixedArity = 4;
G__21748.cljs$lang$applyTo = (function (arglist__21751){
var a__21318__auto__ = cljs.core.first(arglist__21751);
arglist__21751 = cljs.core.next(arglist__21751);
var b__21319__auto__ = cljs.core.first(arglist__21751);
arglist__21751 = cljs.core.next(arglist__21751);
var c__21320__auto__ = cljs.core.first(arglist__21751);
arglist__21751 = cljs.core.next(arglist__21751);
var d__21321__auto__ = cljs.core.first(arglist__21751);
var more__21322__auto__ = cljs.core.rest(arglist__21751);
return G__21748__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21748.cljs$core$IFn$_invoke$arity$variadic = G__21748__delegate;
return G__21748;
})()
;
mug$track$stdlib$form21467 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21467__0.call(this);
case 1:
return mug$track$stdlib$form21467__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21467__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21467__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21752 = null;
if (arguments.length > 4) {
var G__21753__i = 0, G__21753__a = new Array(arguments.length -  4);
while (G__21753__i < G__21753__a.length) {G__21753__a[G__21753__i] = arguments[G__21753__i + 4]; ++G__21753__i;}
G__21752 = new cljs.core.IndexedSeq(G__21753__a,0,null);
}
return mug$track$stdlib$form21467__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21752);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21467.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21467.cljs$lang$applyTo = mug$track$stdlib$form21467__5.cljs$lang$applyTo;
mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21467__0;
mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21467__1;
mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21467__2;
mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21467__3;
mug$track$stdlib$form21467.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21467__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21467;
})()
})();
mug.track.stdlib.gain = (function (){var signal21480 = (function() {
var G__21754 = null;
var G__21754__1 = (function (level){
return (function (p1__21479_SHARP_){
return (level * p1__21479_SHARP_);
});
});
var G__21754__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__21478_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__21478_SHARP_) : value.call(null,p1__21478_SHARP_)));
});
} else {
return (level * value);
}
});
G__21754 = function(value,level){
switch(arguments.length){
case 1:
return G__21754__1.call(this,value);
case 2:
return G__21754__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21754.cljs$core$IFn$_invoke$arity$1 = G__21754__1;
G__21754.cljs$core$IFn$_invoke$arity$2 = G__21754__2;
return G__21754;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("gain",signal21480);
return (function() {
var mug$track$stdlib$form21481 = null;
var mug$track$stdlib$form21481__0 = (function (){
return signal21480.call(null);
});
var mug$track$stdlib$form21481__1 = (function (G__21483){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21483))){
return mug.track.stdlibm.built_once("gain");
} else {
if(cljs.core.vector_QMARK_(G__21483)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21484){
return mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21484,G__21483));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21480.call(null,G__21483);

}
}
});
var mug$track$stdlib$form21481__2 = (function (G__21485,G__21486){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21485))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21485)) || (cljs.core.vector_QMARK_(G__21486)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21487){
return mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21487,G__21485),mug.track.stdlibm.channel(G__21487,G__21486));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21480.call(null,G__21485,G__21486);

}
}
});
var mug$track$stdlib$form21481__3 = (function (G__21488,G__21489,G__21490){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21488))){
return mug.track.stdlibm.built_once("gain");
} else {
if(((cljs.core.vector_QMARK_(G__21488)) || (((cljs.core.vector_QMARK_(G__21489)) || (cljs.core.vector_QMARK_(G__21490)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21491){
return mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21491,G__21488),mug.track.stdlibm.channel(G__21491,G__21489),mug.track.stdlibm.channel(G__21491,G__21490));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21480.call(null,G__21488,G__21489,G__21490);

}
}
});
var mug$track$stdlib$form21481__5 = (function() { 
var G__21755__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21755 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21757__i = 0, G__21757__a = new Array(arguments.length -  4);
while (G__21757__i < G__21757__a.length) {G__21757__a[G__21757__i] = arguments[G__21757__i + 4]; ++G__21757__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21757__a,0,null);
} 
return G__21755__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21755.cljs$lang$maxFixedArity = 4;
G__21755.cljs$lang$applyTo = (function (arglist__21758){
var a__21318__auto__ = cljs.core.first(arglist__21758);
arglist__21758 = cljs.core.next(arglist__21758);
var b__21319__auto__ = cljs.core.first(arglist__21758);
arglist__21758 = cljs.core.next(arglist__21758);
var c__21320__auto__ = cljs.core.first(arglist__21758);
arglist__21758 = cljs.core.next(arglist__21758);
var d__21321__auto__ = cljs.core.first(arglist__21758);
var more__21322__auto__ = cljs.core.rest(arglist__21758);
return G__21755__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21755.cljs$core$IFn$_invoke$arity$variadic = G__21755__delegate;
return G__21755;
})()
;
mug$track$stdlib$form21481 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21481__0.call(this);
case 1:
return mug$track$stdlib$form21481__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21481__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21481__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21759 = null;
if (arguments.length > 4) {
var G__21760__i = 0, G__21760__a = new Array(arguments.length -  4);
while (G__21760__i < G__21760__a.length) {G__21760__a[G__21760__i] = arguments[G__21760__i + 4]; ++G__21760__i;}
G__21759 = new cljs.core.IndexedSeq(G__21760__a,0,null);
}
return mug$track$stdlib$form21481__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21759);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21481.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21481.cljs$lang$applyTo = mug$track$stdlib$form21481__5.cljs$lang$applyTo;
mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21481__0;
mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21481__1;
mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21481__2;
mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21481__3;
mug$track$stdlib$form21481.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21481__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21481;
})()
})();
mug.track.stdlib.tanh$ = (function mug$track$stdlib$tanh$(drive,input,fnt){
return Math.tanh((((cljs.core.fn_QMARK_(drive))?(drive.cljs$core$IFn$_invoke$arity$1 ? drive.cljs$core$IFn$_invoke$arity$1(fnt) : drive.call(null,fnt)):drive) * (input.cljs$core$IFn$_invoke$arity$1 ? input.cljs$core$IFn$_invoke$arity$1(fnt) : input.call(null,fnt))));
});
mug.track.stdlib.tanh = (function (){var signal21498 = (function() {
var G__21763 = null;
var G__21763__1 = (function (input){
return (mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.track.stdlib.tanh.call(null,(1),input));
});
var G__21763__2 = (function (drive,input){
if(cljs.core.fn_QMARK_(input)){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.track.stdlib.tanh$,drive,input);
} else {
return Math.tanh((drive * input));
}
});
G__21763 = function(drive,input){
switch(arguments.length){
case 1:
return G__21763__1.call(this,drive);
case 2:
return G__21763__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21763.cljs$core$IFn$_invoke$arity$1 = G__21763__1;
G__21763.cljs$core$IFn$_invoke$arity$2 = G__21763__2;
return G__21763;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("tanh",signal21498);
return (function() {
var mug$track$stdlib$form21499 = null;
var mug$track$stdlib$form21499__0 = (function (){
return signal21498.call(null);
});
var mug$track$stdlib$form21499__1 = (function (G__21501){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21501))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(cljs.core.vector_QMARK_(G__21501)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21502){
return mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21502,G__21501));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21498.call(null,G__21501);

}
}
});
var mug$track$stdlib$form21499__2 = (function (G__21503,G__21504){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21503))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21503)) || (cljs.core.vector_QMARK_(G__21504)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21505){
return mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21505,G__21503),mug.track.stdlibm.channel(G__21505,G__21504));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21498.call(null,G__21503,G__21504);

}
}
});
var mug$track$stdlib$form21499__3 = (function (G__21506,G__21507,G__21508){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21506))){
return mug.track.stdlibm.built_once("tanh");
} else {
if(((cljs.core.vector_QMARK_(G__21506)) || (((cljs.core.vector_QMARK_(G__21507)) || (cljs.core.vector_QMARK_(G__21508)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21509){
return mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21509,G__21506),mug.track.stdlibm.channel(G__21509,G__21507),mug.track.stdlibm.channel(G__21509,G__21508));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21498.call(null,G__21506,G__21507,G__21508);

}
}
});
var mug$track$stdlib$form21499__5 = (function() { 
var G__21775__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21775 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21776__i = 0, G__21776__a = new Array(arguments.length -  4);
while (G__21776__i < G__21776__a.length) {G__21776__a[G__21776__i] = arguments[G__21776__i + 4]; ++G__21776__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21776__a,0,null);
} 
return G__21775__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21775.cljs$lang$maxFixedArity = 4;
G__21775.cljs$lang$applyTo = (function (arglist__21777){
var a__21318__auto__ = cljs.core.first(arglist__21777);
arglist__21777 = cljs.core.next(arglist__21777);
var b__21319__auto__ = cljs.core.first(arglist__21777);
arglist__21777 = cljs.core.next(arglist__21777);
var c__21320__auto__ = cljs.core.first(arglist__21777);
arglist__21777 = cljs.core.next(arglist__21777);
var d__21321__auto__ = cljs.core.first(arglist__21777);
var more__21322__auto__ = cljs.core.rest(arglist__21777);
return G__21775__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21775.cljs$core$IFn$_invoke$arity$variadic = G__21775__delegate;
return G__21775;
})()
;
mug$track$stdlib$form21499 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21499__0.call(this);
case 1:
return mug$track$stdlib$form21499__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21499__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21499__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21779 = null;
if (arguments.length > 4) {
var G__21780__i = 0, G__21780__a = new Array(arguments.length -  4);
while (G__21780__i < G__21780__a.length) {G__21780__a[G__21780__i] = arguments[G__21780__i + 4]; ++G__21780__i;}
G__21779 = new cljs.core.IndexedSeq(G__21780__a,0,null);
}
return mug$track$stdlib$form21499__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21779);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21499.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21499.cljs$lang$applyTo = mug$track$stdlib$form21499__5.cljs$lang$applyTo;
mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21499__0;
mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21499__1;
mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21499__2;
mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21499__3;
mug$track$stdlib$form21499.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21499__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21499;
})()
})();
mug.track.stdlib.combine = (function mug$track$stdlib$combine(op,opts){
var fs = cljs.core.to_array(opts);
var n = fs.length;
return (function (fnt){
var i = (1);
var acc = (function (){var fexpr__21516 = (fs[(0)]);
return (fexpr__21516.cljs$core$IFn$_invoke$arity$1 ? fexpr__21516.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21516.call(null,fnt));
})();
while(true){
if((i < n)){
var G__21781 = (i + (1));
var G__21782 = (function (){var G__21517 = acc;
var G__21518 = (function (){var fexpr__21519 = (fs[i]);
return (fexpr__21519.cljs$core$IFn$_invoke$arity$1 ? fexpr__21519.cljs$core$IFn$_invoke$arity$1(fnt) : fexpr__21519.call(null,fnt));
})();
return (op.cljs$core$IFn$_invoke$arity$2 ? op.cljs$core$IFn$_invoke$arity$2(G__21517,G__21518) : op.call(null,G__21517,G__21518));
})();
i = G__21781;
acc = G__21782;
continue;
} else {
return acc;
}
break;
}
});
});
mug.track.stdlib.add = (function (){var signal21522 = (function() { 
var G__21783__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21520_SHARP_,p2__21521_SHARP_){
return (p1__21520_SHARP_ + p2__21521_SHARP_);
}),opts);
};
var G__21783 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21784__i = 0, G__21784__a = new Array(arguments.length -  0);
while (G__21784__i < G__21784__a.length) {G__21784__a[G__21784__i] = arguments[G__21784__i + 0]; ++G__21784__i;}
  opts = new cljs.core.IndexedSeq(G__21784__a,0,null);
} 
return G__21783__delegate.call(this,opts);};
G__21783.cljs$lang$maxFixedArity = 0;
G__21783.cljs$lang$applyTo = (function (arglist__21785){
var opts = cljs.core.seq(arglist__21785);
return G__21783__delegate(opts);
});
G__21783.cljs$core$IFn$_invoke$arity$variadic = G__21783__delegate;
return G__21783;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("add",signal21522);
return (function() {
var mug$track$stdlib$form21523 = null;
var mug$track$stdlib$form21523__0 = (function (){
return signal21522.call(null);
});
var mug$track$stdlib$form21523__1 = (function (G__21525){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21525))){
return mug.track.stdlibm.built_once("add");
} else {
if(cljs.core.vector_QMARK_(G__21525)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21526){
return mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21526,G__21525));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21522.call(null,G__21525);

}
}
});
var mug$track$stdlib$form21523__2 = (function (G__21527,G__21528){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21527))){
return mug.track.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__21527)) || (cljs.core.vector_QMARK_(G__21528)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21529){
return mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21529,G__21527),mug.track.stdlibm.channel(G__21529,G__21528));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21522.call(null,G__21527,G__21528);

}
}
});
var mug$track$stdlib$form21523__3 = (function (G__21530,G__21531,G__21532){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21530))){
return mug.track.stdlibm.built_once("add");
} else {
if(((cljs.core.vector_QMARK_(G__21530)) || (((cljs.core.vector_QMARK_(G__21531)) || (cljs.core.vector_QMARK_(G__21532)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21533){
return mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21533,G__21530),mug.track.stdlibm.channel(G__21533,G__21531),mug.track.stdlibm.channel(G__21533,G__21532));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21522.call(null,G__21530,G__21531,G__21532);

}
}
});
var mug$track$stdlib$form21523__5 = (function() { 
var G__21788__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21788 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21789__i = 0, G__21789__a = new Array(arguments.length -  4);
while (G__21789__i < G__21789__a.length) {G__21789__a[G__21789__i] = arguments[G__21789__i + 4]; ++G__21789__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21789__a,0,null);
} 
return G__21788__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21788.cljs$lang$maxFixedArity = 4;
G__21788.cljs$lang$applyTo = (function (arglist__21790){
var a__21318__auto__ = cljs.core.first(arglist__21790);
arglist__21790 = cljs.core.next(arglist__21790);
var b__21319__auto__ = cljs.core.first(arglist__21790);
arglist__21790 = cljs.core.next(arglist__21790);
var c__21320__auto__ = cljs.core.first(arglist__21790);
arglist__21790 = cljs.core.next(arglist__21790);
var d__21321__auto__ = cljs.core.first(arglist__21790);
var more__21322__auto__ = cljs.core.rest(arglist__21790);
return G__21788__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21788.cljs$core$IFn$_invoke$arity$variadic = G__21788__delegate;
return G__21788;
})()
;
mug$track$stdlib$form21523 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21523__0.call(this);
case 1:
return mug$track$stdlib$form21523__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21523__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21523__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21791 = null;
if (arguments.length > 4) {
var G__21792__i = 0, G__21792__a = new Array(arguments.length -  4);
while (G__21792__i < G__21792__a.length) {G__21792__a[G__21792__i] = arguments[G__21792__i + 4]; ++G__21792__i;}
G__21791 = new cljs.core.IndexedSeq(G__21792__a,0,null);
}
return mug$track$stdlib$form21523__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21791);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21523.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21523.cljs$lang$applyTo = mug$track$stdlib$form21523__5.cljs$lang$applyTo;
mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21523__0;
mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21523__1;
mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21523__2;
mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21523__3;
mug$track$stdlib$form21523.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21523__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21523;
})()
})();
mug.track.stdlib.mul = (function (){var signal21541 = (function() { 
var G__21793__delegate = function (opts){
return mug.track.stdlib.combine((function (p1__21539_SHARP_,p2__21540_SHARP_){
return (p1__21539_SHARP_ * p2__21540_SHARP_);
}),opts);
};
var G__21793 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21794__i = 0, G__21794__a = new Array(arguments.length -  0);
while (G__21794__i < G__21794__a.length) {G__21794__a[G__21794__i] = arguments[G__21794__i + 0]; ++G__21794__i;}
  opts = new cljs.core.IndexedSeq(G__21794__a,0,null);
} 
return G__21793__delegate.call(this,opts);};
G__21793.cljs$lang$maxFixedArity = 0;
G__21793.cljs$lang$applyTo = (function (arglist__21795){
var opts = cljs.core.seq(arglist__21795);
return G__21793__delegate(opts);
});
G__21793.cljs$core$IFn$_invoke$arity$variadic = G__21793__delegate;
return G__21793;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("mul",signal21541);
return (function() {
var mug$track$stdlib$form21542 = null;
var mug$track$stdlib$form21542__0 = (function (){
return signal21541.call(null);
});
var mug$track$stdlib$form21542__1 = (function (G__21544){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21544))){
return mug.track.stdlibm.built_once("mul");
} else {
if(cljs.core.vector_QMARK_(G__21544)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21545){
return mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21545,G__21544));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21541.call(null,G__21544);

}
}
});
var mug$track$stdlib$form21542__2 = (function (G__21546,G__21547){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21546))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21546)) || (cljs.core.vector_QMARK_(G__21547)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21548){
return mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21548,G__21546),mug.track.stdlibm.channel(G__21548,G__21547));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21541.call(null,G__21546,G__21547);

}
}
});
var mug$track$stdlib$form21542__3 = (function (G__21549,G__21550,G__21551){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21549))){
return mug.track.stdlibm.built_once("mul");
} else {
if(((cljs.core.vector_QMARK_(G__21549)) || (((cljs.core.vector_QMARK_(G__21550)) || (cljs.core.vector_QMARK_(G__21551)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21552){
return mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21552,G__21549),mug.track.stdlibm.channel(G__21552,G__21550),mug.track.stdlibm.channel(G__21552,G__21551));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21541.call(null,G__21549,G__21550,G__21551);

}
}
});
var mug$track$stdlib$form21542__5 = (function() { 
var G__21812__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21812 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21816__i = 0, G__21816__a = new Array(arguments.length -  4);
while (G__21816__i < G__21816__a.length) {G__21816__a[G__21816__i] = arguments[G__21816__i + 4]; ++G__21816__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21816__a,0,null);
} 
return G__21812__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21812.cljs$lang$maxFixedArity = 4;
G__21812.cljs$lang$applyTo = (function (arglist__21817){
var a__21318__auto__ = cljs.core.first(arglist__21817);
arglist__21817 = cljs.core.next(arglist__21817);
var b__21319__auto__ = cljs.core.first(arglist__21817);
arglist__21817 = cljs.core.next(arglist__21817);
var c__21320__auto__ = cljs.core.first(arglist__21817);
arglist__21817 = cljs.core.next(arglist__21817);
var d__21321__auto__ = cljs.core.first(arglist__21817);
var more__21322__auto__ = cljs.core.rest(arglist__21817);
return G__21812__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21812.cljs$core$IFn$_invoke$arity$variadic = G__21812__delegate;
return G__21812;
})()
;
mug$track$stdlib$form21542 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21542__0.call(this);
case 1:
return mug$track$stdlib$form21542__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21542__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21542__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21818 = null;
if (arguments.length > 4) {
var G__21819__i = 0, G__21819__a = new Array(arguments.length -  4);
while (G__21819__i < G__21819__a.length) {G__21819__a[G__21819__i] = arguments[G__21819__i + 4]; ++G__21819__i;}
G__21818 = new cljs.core.IndexedSeq(G__21819__a,0,null);
}
return mug$track$stdlib$form21542__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21818);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21542.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21542.cljs$lang$applyTo = mug$track$stdlib$form21542__5.cljs$lang$applyTo;
mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21542__0;
mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21542__1;
mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21542__2;
mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21542__3;
mug$track$stdlib$form21542.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21542__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21542;
})()
})();
mug.track.stdlib.stereo = (function mug$track$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.track.stdlib.mono = (function mug$track$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__21559 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21559,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21559,(1),null);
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
var vec__21564 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21564,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21564,(1),null);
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
var G__21579 = cljs.core.with_meta((function (){
return ((cycles / f) * cljs.core.deref(mug.track.stdlib.rate));
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fnt","fnt",-1528974463),true], null));
var fexpr__21578 = (oscs.cljs$core$IFn$_invoke$arity$1 ? oscs.cljs$core$IFn$_invoke$arity$1(i) : oscs.call(null,i));
return (fexpr__21578.cljs$core$IFn$_invoke$arity$1 ? fexpr__21578.cljs$core$IFn$_invoke$arity$1(G__21579) : fexpr__21578.call(null,G__21579));
} else {
return (0);
}
});
mug.track.stdlib.hold = (function mug$track$stdlib$hold(pattern){
return cljs.core.rest(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p1__21581_SHARP_,p2__21580_SHARP_){
if((!((p2__21580_SHARP_ == null)))){
return p2__21580_SHARP_;
} else {
return p1__21581_SHARP_;
}
}),cljs.core.last(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,pattern)),pattern));
});
mug.track.stdlib.seq = (function mug$track$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21836 = arguments.length;
var i__5898__auto___21837 = (0);
while(true){
if((i__5898__auto___21837 < len__5897__auto___21836)){
args__5903__auto__.push((arguments[i__5898__auto___21837]));

var G__21838 = (i__5898__auto___21837 + (1));
i__5898__auto___21837 = G__21838;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (len,pattern,osc,args){
var freqs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21588_SHARP_){
var or__5162__auto__ = p1__21588_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
}),mug.track.stdlib.hold(pattern));
var cums = cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21589_SHARP_){
return (p1__21589_SHARP_ * len);
}),freqs)));
var total = cljs.core.peek(cums);
var oscs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21590_SHARP_){
if((p1__21590_SHARP_ > (0))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,p1__21590_SHARP_,args);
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
(mug.track.stdlib.seq.cljs$lang$applyTo = (function (seq21592){
var G__21593 = cljs.core.first(seq21592);
var seq21592__$1 = cljs.core.next(seq21592);
var G__21594 = cljs.core.first(seq21592__$1);
var seq21592__$2 = cljs.core.next(seq21592__$1);
var G__21595 = cljs.core.first(seq21592__$2);
var seq21592__$3 = cljs.core.next(seq21592__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21593,G__21594,G__21595,seq21592__$3);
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
if(cljs.core.truth_((function (){var G__21601 = cljs.core.mod(k,n);
return (on_QMARK_.cljs$core$IFn$_invoke$arity$1 ? on_QMARK_.cljs$core$IFn$_invoke$arity$1(G__21601) : on_QMARK_.call(null,G__21601));
})())){
return k;
} else {
var G__21869 = (k - (1));
k = G__21869;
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
var vec__21608 = (edges.cljs$core$IFn$_invoke$arity$1 ? edges.cljs$core$IFn$_invoke$arity$1(t) : edges.call(null,t));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(1),null);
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
var G__21613 = arguments.length;
switch (G__21613) {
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
var vec__21625 = temp__5823__auto__;
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21625,(0),null);
var off = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21625,(1),null);
var x = (((t < off))?(t - on):(off - on));
var l0 = (((x < a))?(function (){var G__21632 = edges;
var G__21633 = a;
var G__21634 = d;
var G__21635 = s;
var G__21636 = r;
var G__21637 = (depth - (1));
var G__21638 = (on - 1.0E-9);
return (mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7 ? mug.track.stdlib.adsr_level.cljs$core$IFn$_invoke$arity$7(G__21632,G__21633,G__21634,G__21635,G__21636,G__21637,G__21638) : mug.track.stdlib.adsr_level.call(null,G__21632,G__21633,G__21634,G__21635,G__21636,G__21637,G__21638));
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
mug.track.stdlib.adsr = (function (){var signal21640 = (function (a,d,s,r,gate){
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(gate));
if(cljs.core.truth_(edges)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("adsr: gate must be made by gate",cljs.core.PersistentArrayMap.EMPTY);
}

return (function (p1__21639_SHARP_){
return mug.track.stdlib.adsr_level(edges,a,d,s,r,(16),mug.track.stdlib.norm(mug.track.stdlib.unwrap(p1__21639_SHARP_)));
});
});
var general__21317__auto__ = mug.track.stdlibm.signal_form("adsr",signal21640);
return (function() {
var mug$track$stdlib$form21641 = null;
var mug$track$stdlib$form21641__0 = (function (){
return signal21640.call(null);
});
var mug$track$stdlib$form21641__1 = (function (G__21643){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21643))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(cljs.core.vector_QMARK_(G__21643)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21644){
return mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21644,G__21643));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21640.call(null,G__21643);

}
}
});
var mug$track$stdlib$form21641__2 = (function (G__21645,G__21646){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21645))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21645)) || (cljs.core.vector_QMARK_(G__21646)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21647){
return mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21647,G__21645),mug.track.stdlibm.channel(G__21647,G__21646));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21640.call(null,G__21645,G__21646);

}
}
});
var mug$track$stdlib$form21641__3 = (function (G__21648,G__21649,G__21650){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21648))){
return mug.track.stdlibm.built_once("adsr");
} else {
if(((cljs.core.vector_QMARK_(G__21648)) || (((cljs.core.vector_QMARK_(G__21649)) || (cljs.core.vector_QMARK_(G__21650)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21651){
return mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21651,G__21648),mug.track.stdlibm.channel(G__21651,G__21649),mug.track.stdlibm.channel(G__21651,G__21650));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21640.call(null,G__21648,G__21649,G__21650);

}
}
});
var mug$track$stdlib$form21641__5 = (function() { 
var G__21887__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21887 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21891__i = 0, G__21891__a = new Array(arguments.length -  4);
while (G__21891__i < G__21891__a.length) {G__21891__a[G__21891__i] = arguments[G__21891__i + 4]; ++G__21891__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21891__a,0,null);
} 
return G__21887__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21887.cljs$lang$maxFixedArity = 4;
G__21887.cljs$lang$applyTo = (function (arglist__21892){
var a__21318__auto__ = cljs.core.first(arglist__21892);
arglist__21892 = cljs.core.next(arglist__21892);
var b__21319__auto__ = cljs.core.first(arglist__21892);
arglist__21892 = cljs.core.next(arglist__21892);
var c__21320__auto__ = cljs.core.first(arglist__21892);
arglist__21892 = cljs.core.next(arglist__21892);
var d__21321__auto__ = cljs.core.first(arglist__21892);
var more__21322__auto__ = cljs.core.rest(arglist__21892);
return G__21887__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21887.cljs$core$IFn$_invoke$arity$variadic = G__21887__delegate;
return G__21887;
})()
;
mug$track$stdlib$form21641 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21641__0.call(this);
case 1:
return mug$track$stdlib$form21641__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21641__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21641__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21893 = null;
if (arguments.length > 4) {
var G__21894__i = 0, G__21894__a = new Array(arguments.length -  4);
while (G__21894__i < G__21894__a.length) {G__21894__a[G__21894__i] = arguments[G__21894__i + 4]; ++G__21894__i;}
G__21893 = new cljs.core.IndexedSeq(G__21894__a,0,null);
}
return mug$track$stdlib$form21641__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21893);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21641.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21641.cljs$lang$applyTo = mug$track$stdlib$form21641__5.cljs$lang$applyTo;
mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21641__0;
mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21641__1;
mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21641__2;
mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21641__3;
mug$track$stdlib$form21641.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21641__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21641;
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

var G__21906 = (i + dir);
var G__21907 = (((2) * v1) - ic1);
var G__21908 = (((2) * v2) - ic2);
i = G__21906;
ic1 = G__21907;
ic2 = G__21908;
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
var temp__5823__auto___21913 = blocks.get(j);
if(cljs.core.truth_(temp__5823__auto___21913)){
var prev_21914 = temp__5823__auto___21913;
(wx[i] = (prev_21914.xs[o]));

(wg[i] = (prev_21914.gs[o]));

(wk[i] = (prev_21914.ks[o]));
} else {
sample_BANG_(wx,wg,wk,i,x);
}

var G__21916 = (i + (1));
var G__21917 = (acc + (function (){var or__5162__auto__ = d0;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mug.track.stdlib.svf_decay((wg[i]),(wk[i]));
}
})());
i = G__21916;
acc = G__21917;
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
var n__5762__auto___21919 = b;
var i_21920 = (0);
while(true){
if((i_21920 < n__5762__auto___21919)){
sample_BANG_(xs,gs,ks,i_21920,(start + i_21920));

var G__21921 = (i_21920 + (1));
i_21920 = G__21921;
continue;
} else {
}
break;
}

var w_21922 = warm_BANG_(start);
st.fill((0));

mug.track.stdlib.svf_run(high_QMARK_,wx,wg,wk,(w_21922 - (1)),(-1),(-1),st,null);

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
mug.track.stdlib.lpf = (function (){var signal21663 = (function() {
var G__21925 = null;
var G__21925__2 = (function (cutoff,input){
return (mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__21925__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"low","low",-1601362409),cutoff,q,input);
});
G__21925 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21925__2.call(this,cutoff,q);
case 3:
return G__21925__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21925.cljs$core$IFn$_invoke$arity$2 = G__21925__2;
G__21925.cljs$core$IFn$_invoke$arity$3 = G__21925__3;
return G__21925;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("lpf",signal21663);
return (function() {
var mug$track$stdlib$form21664 = null;
var mug$track$stdlib$form21664__0 = (function (){
return signal21663.call(null);
});
var mug$track$stdlib$form21664__1 = (function (G__21666){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21666))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(cljs.core.vector_QMARK_(G__21666)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21667){
return mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21667,G__21666));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21663.call(null,G__21666);

}
}
});
var mug$track$stdlib$form21664__2 = (function (G__21668,G__21669){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21668))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__21668)) || (cljs.core.vector_QMARK_(G__21669)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21670){
return mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21670,G__21668),mug.track.stdlibm.channel(G__21670,G__21669));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21663.call(null,G__21668,G__21669);

}
}
});
var mug$track$stdlib$form21664__3 = (function (G__21671,G__21672,G__21673){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21671))){
return mug.track.stdlibm.built_once("lpf");
} else {
if(((cljs.core.vector_QMARK_(G__21671)) || (((cljs.core.vector_QMARK_(G__21672)) || (cljs.core.vector_QMARK_(G__21673)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21674){
return mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21674,G__21671),mug.track.stdlibm.channel(G__21674,G__21672),mug.track.stdlibm.channel(G__21674,G__21673));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21663.call(null,G__21671,G__21672,G__21673);

}
}
});
var mug$track$stdlib$form21664__5 = (function() { 
var G__21926__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21926 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21927__i = 0, G__21927__a = new Array(arguments.length -  4);
while (G__21927__i < G__21927__a.length) {G__21927__a[G__21927__i] = arguments[G__21927__i + 4]; ++G__21927__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21927__a,0,null);
} 
return G__21926__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21926.cljs$lang$maxFixedArity = 4;
G__21926.cljs$lang$applyTo = (function (arglist__21928){
var a__21318__auto__ = cljs.core.first(arglist__21928);
arglist__21928 = cljs.core.next(arglist__21928);
var b__21319__auto__ = cljs.core.first(arglist__21928);
arglist__21928 = cljs.core.next(arglist__21928);
var c__21320__auto__ = cljs.core.first(arglist__21928);
arglist__21928 = cljs.core.next(arglist__21928);
var d__21321__auto__ = cljs.core.first(arglist__21928);
var more__21322__auto__ = cljs.core.rest(arglist__21928);
return G__21926__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21926.cljs$core$IFn$_invoke$arity$variadic = G__21926__delegate;
return G__21926;
})()
;
mug$track$stdlib$form21664 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21664__0.call(this);
case 1:
return mug$track$stdlib$form21664__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21664__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21664__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21929 = null;
if (arguments.length > 4) {
var G__21930__i = 0, G__21930__a = new Array(arguments.length -  4);
while (G__21930__i < G__21930__a.length) {G__21930__a[G__21930__i] = arguments[G__21930__i + 4]; ++G__21930__i;}
G__21929 = new cljs.core.IndexedSeq(G__21930__a,0,null);
}
return mug$track$stdlib$form21664__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21929);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21664.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21664.cljs$lang$applyTo = mug$track$stdlib$form21664__5.cljs$lang$applyTo;
mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21664__0;
mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21664__1;
mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21664__2;
mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21664__3;
mug$track$stdlib$form21664.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21664__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21664;
})()
})();
mug.track.stdlib.hpf = (function (){var signal21678 = (function() {
var G__21931 = null;
var G__21931__2 = (function (cutoff,input){
return (mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__21931__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(new cljs.core.Keyword(null,"high","high",2027297808),cutoff,q,input);
});
G__21931 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__21931__2.call(this,cutoff,q);
case 3:
return G__21931__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21931.cljs$core$IFn$_invoke$arity$2 = G__21931__2;
G__21931.cljs$core$IFn$_invoke$arity$3 = G__21931__3;
return G__21931;
})()
;
var general__21317__auto__ = mug.track.stdlibm.signal_form("hpf",signal21678);
return (function() {
var mug$track$stdlib$form21679 = null;
var mug$track$stdlib$form21679__0 = (function (){
return signal21678.call(null);
});
var mug$track$stdlib$form21679__1 = (function (G__21682){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21682))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(cljs.core.vector_QMARK_(G__21682)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21683){
return mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$1(mug.track.stdlibm.channel(G__21683,G__21682));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21678.call(null,G__21682);

}
}
});
var mug$track$stdlib$form21679__2 = (function (G__21684,G__21685){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21684))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21684)) || (cljs.core.vector_QMARK_(G__21685)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21686){
return mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel(G__21686,G__21684),mug.track.stdlibm.channel(G__21686,G__21685));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21678.call(null,G__21684,G__21685);

}
}
});
var mug$track$stdlib$form21679__3 = (function (G__21687,G__21688,G__21689){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(G__21687))){
return mug.track.stdlibm.built_once("hpf");
} else {
if(((cljs.core.vector_QMARK_(G__21687)) || (((cljs.core.vector_QMARK_(G__21688)) || (cljs.core.vector_QMARK_(G__21689)))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (G__21690){
return mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$3(mug.track.stdlibm.channel(G__21690,G__21687),mug.track.stdlibm.channel(G__21690,G__21688),mug.track.stdlibm.channel(G__21690,G__21689));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return signal21678.call(null,G__21687,G__21688,G__21689);

}
}
});
var mug$track$stdlib$form21679__5 = (function() { 
var G__21936__delegate = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(general__21317__auto__,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more__21322__auto__], 0));
};
var G__21936 = function (a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = null;
if (arguments.length > 4) {
var G__21937__i = 0, G__21937__a = new Array(arguments.length -  4);
while (G__21937__i < G__21937__a.length) {G__21937__a[G__21937__i] = arguments[G__21937__i + 4]; ++G__21937__i;}
  more__21322__auto__ = new cljs.core.IndexedSeq(G__21937__a,0,null);
} 
return G__21936__delegate.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);};
G__21936.cljs$lang$maxFixedArity = 4;
G__21936.cljs$lang$applyTo = (function (arglist__21938){
var a__21318__auto__ = cljs.core.first(arglist__21938);
arglist__21938 = cljs.core.next(arglist__21938);
var b__21319__auto__ = cljs.core.first(arglist__21938);
arglist__21938 = cljs.core.next(arglist__21938);
var c__21320__auto__ = cljs.core.first(arglist__21938);
arglist__21938 = cljs.core.next(arglist__21938);
var d__21321__auto__ = cljs.core.first(arglist__21938);
var more__21322__auto__ = cljs.core.rest(arglist__21938);
return G__21936__delegate(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,more__21322__auto__);
});
G__21936.cljs$core$IFn$_invoke$arity$variadic = G__21936__delegate;
return G__21936;
})()
;
mug$track$stdlib$form21679 = function(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__,var_args){
var more__21322__auto__ = var_args;
switch(arguments.length){
case 0:
return mug$track$stdlib$form21679__0.call(this);
case 1:
return mug$track$stdlib$form21679__1.call(this,a__21318__auto__);
case 2:
return mug$track$stdlib$form21679__2.call(this,a__21318__auto__,b__21319__auto__);
case 3:
return mug$track$stdlib$form21679__3.call(this,a__21318__auto__,b__21319__auto__,c__21320__auto__);
default:
var G__21940 = null;
if (arguments.length > 4) {
var G__21941__i = 0, G__21941__a = new Array(arguments.length -  4);
while (G__21941__i < G__21941__a.length) {G__21941__a[G__21941__i] = arguments[G__21941__i + 4]; ++G__21941__i;}
G__21940 = new cljs.core.IndexedSeq(G__21941__a,0,null);
}
return mug$track$stdlib$form21679__5.cljs$core$IFn$_invoke$arity$variadic(a__21318__auto__,b__21319__auto__,c__21320__auto__,d__21321__auto__, G__21940);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
mug$track$stdlib$form21679.cljs$lang$maxFixedArity = 4;
mug$track$stdlib$form21679.cljs$lang$applyTo = mug$track$stdlib$form21679__5.cljs$lang$applyTo;
mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$0 = mug$track$stdlib$form21679__0;
mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$1 = mug$track$stdlib$form21679__1;
mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$2 = mug$track$stdlib$form21679__2;
mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$3 = mug$track$stdlib$form21679__3;
mug$track$stdlib$form21679.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlib$form21679__5.cljs$core$IFn$_invoke$arity$variadic;
return mug$track$stdlib$form21679;
})()
})();
