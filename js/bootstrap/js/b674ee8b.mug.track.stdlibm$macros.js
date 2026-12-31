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
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__27279_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$track$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm$macros.channel,p1__27279_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$track$stdlibm$macros$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__27365__i = 0, G__27365__a = new Array(arguments.length -  0);
while (G__27365__i < G__27365__a.length) {G__27365__a[G__27365__i] = arguments[G__27365__i + 0]; ++G__27365__i;}
  opts = new cljs.core.IndexedSeq(G__27365__a,0,null);
} 
return mug$track$stdlibm$macros$signal_form_$_form__delegate.call(this,opts);};
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__27366){
var opts = cljs.core.seq(arglist__27366);
return mug$track$stdlibm$macros$signal_form_$_form__delegate(opts);
});
mug$track$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlibm$macros$signal_form_$_form__delegate;
return mug$track$stdlibm$macros$signal_form_$_form;
})()
;
});
mug.track.stdlibm$macros.arity = (function mug$track$stdlibm$macros$arity(name,signal,form,n){
var vec__27304 = cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(n,cljs.core.gensym));
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27304,(0),null);
var args = vec__27304;
var i = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
if((n === (0))){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$0()))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)))));
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1(args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","cond","cljs.core/cond",2005388338,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","fnt?","mug.track.stdlibm/fnt?",-930386445,null),null,(1),null)),(new cljs.core.List(null,a,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","built-once","mug.track.stdlibm/built-once",-718098769,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","or","cljs.core/or",1201033885,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__27302_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),(new cljs.core.List(null,p1__27302_SHARP_,null,(1),null)),(2),null));
}),args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","mapv","cljs.core/mapv",433728488,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,i,null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,form,null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__27303_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","channel","mug.track.stdlibm/channel",-925409208,null),(new cljs.core.List(null,i,(new cljs.core.List(null,p1__27303_SHARP_,null,(1),null)),(2),null)),(3),null));
}),args)))),null,(1),null))], 0)))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,(0),null,(1),null)),(new cljs.core.List(null,(1),null,(1),null)))))),null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"else","else",-1508377146),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null)),args], 0)))),null,(1),null))], 0)))),null,(1),null)))));
}
});
var ret__5952__auto___27367 = (function (){
mug.track.stdlibm$macros.defsig = (function mug$track$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27368 = arguments.length;
var i__5898__auto___27370 = (0);
while(true){
if((i__5898__auto___27370 < len__5897__auto___27368)){
args__5903__auto__.push((arguments[i__5898__auto___27370]));

var G__27374 = (i__5898__auto___27370 + (1));
i__5898__auto___27370 = G__27374;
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
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,signal,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),body))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"general__27313__auto__","general__27313__auto__",469858485,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","signal-form","mug.track.stdlibm/signal-form",-395513347,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,signal,null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,form,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlibm$macros.arity,name,signal,form),cljs.core.range.cljs$core$IFn$_invoke$arity$1((4))),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"a__27314__auto__","a__27314__auto__",-1869563909,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__27315__auto__","b__27315__auto__",400991410,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"c__27316__auto__","c__27316__auto__",1440408460,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__27317__auto__","d__27317__auto__",-2140151948,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"&","&",-2144855648,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__27318__auto__","more__27318__auto__",1945653400,null),null,(1),null))], 0))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","apply","cljs.core/apply",1757277831,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"general__27313__auto__","general__27313__auto__",469858485,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"a__27314__auto__","a__27314__auto__",-1869563909,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__27315__auto__","b__27315__auto__",400991410,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"c__27316__auto__","c__27316__auto__",1440408460,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__27317__auto__","d__27317__auto__",-2140151948,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__27318__auto__","more__27318__auto__",1945653400,null),null,(1),null))], 0)))),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defsig.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.track.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq27323){
var G__27324 = cljs.core.first(seq27323);
var seq27323__$1 = cljs.core.next(seq27323);
var G__27325 = cljs.core.first(seq27323__$1);
var seq27323__$2 = cljs.core.next(seq27323__$1);
var G__27326 = cljs.core.first(seq27323__$2);
var seq27323__$3 = cljs.core.next(seq27323__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27324,G__27325,G__27326,seq27323__$3);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___27379 = mug.track.stdlibm$macros.defnotes = (function mug$track$stdlibm$macros$defnotes(_AMPERSAND_form,_AMPERSAND_env){
var names = new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c","cs","d","ds","e","f","fs","g","gs","a","as","b"], null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(function (){var iter__5649__auto__ = (function mug$track$stdlibm$macros$defnotes_$_iter__27344(s__27345){
return (new cljs.core.LazySeq(null,(function (){
var s__27345__$1 = s__27345;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__27345__$1);
if(temp__5825__auto__){
var s__27345__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__27345__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__27345__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__27347 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__27346 = (0);
while(true){
if((i__27346 < size__5648__auto__)){
var n = cljs.core._nth(c__5647__auto__,i__27346);
cljs.core.chunk_append(b__27347,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__27352 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__27352) : names.call(null,G__27352));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))));

var G__27380 = (i__27346 + (1));
i__27346 = G__27380;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__27347),mug$track$stdlibm$macros$defnotes_$_iter__27344(cljs.core.chunk_rest(s__27345__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__27347),null);
}
} else {
var n = cljs.core.first(s__27345__$2);
return cljs.core.cons(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__27353 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__27353) : names.call(null,G__27353));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))),mug$track$stdlibm$macros$defnotes_$_iter__27344(cljs.core.rest(s__27345__$2)));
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

var ret__5952__auto___27381 = (function (){
mug.track.stdlibm$macros.defparam = (function mug$track$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27382 = arguments.length;
var i__5898__auto___27383 = (0);
while(true){
if((i__5898__auto___27383 < len__5897__auto___27382)){
args__5903__auto__.push((arguments[i__5898__auto___27383]));

var G__27384 = (i__5898__auto___27383 + (1));
i__5898__auto___27383 = G__27384;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__27363){
var map__27364 = p__27363;
var map__27364__$1 = cljs.core.__destructure_map(map__27364);
var opts = map__27364__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.params","declare!","mug.track.params/declare!",-1896283527,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.track.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq27358){
var G__27359 = cljs.core.first(seq27358);
var seq27358__$1 = cljs.core.next(seq27358);
var G__27360 = cljs.core.first(seq27358__$1);
var seq27358__$2 = cljs.core.next(seq27358__$1);
var G__27361 = cljs.core.first(seq27358__$2);
var seq27358__$3 = cljs.core.next(seq27358__$2);
var G__27362 = cljs.core.first(seq27358__$3);
var seq27358__$4 = cljs.core.next(seq27358__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27359,G__27360,G__27361,G__27362,seq27358__$4);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defparam.cljs$lang$macro = true);

