goog.provide('mug.track.stdlibm$macros');
mug.track.stdlibm$macros.fnt_QMARK_ = (function mug$track$stdlibm$macros$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.track.stdlibm$macros.channel = (function mug$track$stdlibm$macros$channel(index,x){
if(cljs.core.vector_QMARK_(x)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(x,index);
} else {
return x;
}
});
mug.track.stdlibm$macros.built_once = (function mug$track$stdlibm$macros$built_once(name){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"s/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": build the signal once, e.g. (def osc (s/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" ...)), then call (osc t)"),cljs.core.PersistentArrayMap.EMPTY);
});
mug.track.stdlibm$macros.signal_form = (function mug$track$stdlibm$macros$signal_form(name,signal){
return (function() { 
var mug$track$stdlibm$macros$signal_form_$_form__delegate = function (opts){
if(cljs.core.truth_(mug.track.stdlibm$macros.fnt_QMARK_(cljs.core.first(opts)))){
return mug.track.stdlibm$macros.built_once(name);
} else {
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__27373_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$track$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm$macros.channel,p1__27373_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$track$stdlibm$macros$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__27407__i = 0, G__27407__a = new Array(arguments.length -  0);
while (G__27407__i < G__27407__a.length) {G__27407__a[G__27407__i] = arguments[G__27407__i + 0]; ++G__27407__i;}
  opts = new cljs.core.IndexedSeq(G__27407__a,0,null);
} 
return mug$track$stdlibm$macros$signal_form_$_form__delegate.call(this,opts);};
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__27408){
var opts = cljs.core.seq(arglist__27408);
return mug$track$stdlibm$macros$signal_form_$_form__delegate(opts);
});
mug$track$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlibm$macros$signal_form_$_form__delegate;
return mug$track$stdlibm$macros$signal_form_$_form;
})()
;
});
mug.track.stdlibm$macros.arity = (function mug$track$stdlibm$macros$arity(name,signal,form,n){
var vec__27376 = cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(n,cljs.core.gensym));
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27376,(0),null);
var args = vec__27376;
var i = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
if((n === (0))){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$0()))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)))));
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1(args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","cond","cljs.core/cond",2005388338,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","fnt?","mug.track.stdlibm/fnt?",-930386445,null),null,(1),null)),(new cljs.core.List(null,a,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","built-once","mug.track.stdlibm/built-once",-718098769,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","or","cljs.core/or",1201033885,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__27374_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),(new cljs.core.List(null,p1__27374_SHARP_,null,(1),null)),(2),null));
}),args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","mapv","cljs.core/mapv",433728488,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,i,null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,form,null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__27375_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","channel","mug.track.stdlibm/channel",-925409208,null),(new cljs.core.List(null,i,(new cljs.core.List(null,p1__27375_SHARP_,null,(1),null)),(2),null)),(3),null));
}),args)))),null,(1),null))], 0)))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,(0),null,(1),null)),(new cljs.core.List(null,(1),null,(1),null)))))),null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"else","else",-1508377146),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null)),args], 0)))),null,(1),null))], 0)))),null,(1),null)))));
}
});
var ret__5952__auto___27411 = (function (){
mug.track.stdlibm$macros.defsig = (function mug$track$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27412 = arguments.length;
var i__5898__auto___27413 = (0);
while(true){
if((i__5898__auto___27413 < len__5897__auto___27412)){
args__5903__auto__.push((arguments[i__5898__auto___27413]));

var G__27414 = (i__5898__auto___27413 + (1));
i__5898__auto___27413 = G__27414;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.track.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.track.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,body){
var signal = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("signal");
var form = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("form");
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,signal,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),body))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"general__27384__auto__","general__27384__auto__",-2095723040,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","signal-form","mug.track.stdlibm/signal-form",-395513347,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,signal,null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,form,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlibm$macros.arity,name,signal,form),cljs.core.range.cljs$core$IFn$_invoke$arity$1((4))),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"a__27385__auto__","a__27385__auto__",1215431350,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__27386__auto__","b__27386__auto__",-1321614860,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"c__27387__auto__","c__27387__auto__",46123989,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__27388__auto__","d__27388__auto__",1338065794,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"&","&",-2144855648,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__27389__auto__","more__27389__auto__",-538104177,null),null,(1),null))], 0))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","apply","cljs.core/apply",1757277831,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"general__27384__auto__","general__27384__auto__",-2095723040,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"a__27385__auto__","a__27385__auto__",1215431350,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__27386__auto__","b__27386__auto__",-1321614860,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"c__27387__auto__","c__27387__auto__",46123989,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__27388__auto__","d__27388__auto__",1338065794,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__27389__auto__","more__27389__auto__",-538104177,null),null,(1),null))], 0)))),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defsig.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.track.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq27390){
var G__27391 = cljs.core.first(seq27390);
var seq27390__$1 = cljs.core.next(seq27390);
var G__27392 = cljs.core.first(seq27390__$1);
var seq27390__$2 = cljs.core.next(seq27390__$1);
var G__27393 = cljs.core.first(seq27390__$2);
var seq27390__$3 = cljs.core.next(seq27390__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27391,G__27392,G__27393,seq27390__$3);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___27416 = mug.track.stdlibm$macros.defnotes = (function mug$track$stdlibm$macros$defnotes(_AMPERSAND_form,_AMPERSAND_env){
var names = new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c","cs","d","ds","e","f","fs","g","gs","a","as","b"], null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(function (){var iter__5649__auto__ = (function mug$track$stdlibm$macros$defnotes_$_iter__27394(s__27395){
return (new cljs.core.LazySeq(null,(function (){
var s__27395__$1 = s__27395;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__27395__$1);
if(temp__5825__auto__){
var s__27395__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__27395__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__27395__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__27397 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__27396 = (0);
while(true){
if((i__27396 < size__5648__auto__)){
var n = cljs.core._nth(c__5647__auto__,i__27396);
cljs.core.chunk_append(b__27397,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__27398 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__27398) : names.call(null,G__27398));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))));

var G__27417 = (i__27396 + (1));
i__27396 = G__27417;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__27397),mug$track$stdlibm$macros$defnotes_$_iter__27394(cljs.core.chunk_rest(s__27395__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__27397),null);
}
} else {
var n = cljs.core.first(s__27395__$2);
return cljs.core.cons(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__27399 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__27399) : names.call(null,G__27399));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))),mug$track$stdlibm$macros$defnotes_$_iter__27394(cljs.core.rest(s__27395__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1((128)));
})())));
});
(mug.track.stdlibm$macros.defnotes.cljs$lang$macro = true);

var ret__5952__auto___27418 = (function (){
mug.track.stdlibm$macros.defparam = (function mug$track$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27419 = arguments.length;
var i__5898__auto___27420 = (0);
while(true){
if((i__5898__auto___27420 < len__5897__auto___27419)){
args__5903__auto__.push((arguments[i__5898__auto___27420]));

var G__27421 = (i__5898__auto___27420 + (1));
i__5898__auto___27420 = G__27421;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__27405){
var map__27406 = p__27405;
var map__27406__$1 = cljs.core.__destructure_map(map__27406);
var opts = map__27406__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.params","declare!","mug.track.params/declare!",-1896283527,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.track.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq27400){
var G__27401 = cljs.core.first(seq27400);
var seq27400__$1 = cljs.core.next(seq27400);
var G__27402 = cljs.core.first(seq27400__$1);
var seq27400__$2 = cljs.core.next(seq27400__$1);
var G__27403 = cljs.core.first(seq27400__$2);
var seq27400__$3 = cljs.core.next(seq27400__$2);
var G__27404 = cljs.core.first(seq27400__$3);
var seq27400__$4 = cljs.core.next(seq27400__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27401,G__27402,G__27403,G__27404,seq27400__$4);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defparam.cljs$lang$macro = true);

