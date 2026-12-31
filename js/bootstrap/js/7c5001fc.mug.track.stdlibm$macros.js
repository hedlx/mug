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
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__26564_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$track$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm$macros.channel,p1__26564_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$track$stdlibm$macros$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__26690__i = 0, G__26690__a = new Array(arguments.length -  0);
while (G__26690__i < G__26690__a.length) {G__26690__a[G__26690__i] = arguments[G__26690__i + 0]; ++G__26690__i;}
  opts = new cljs.core.IndexedSeq(G__26690__a,0,null);
} 
return mug$track$stdlibm$macros$signal_form_$_form__delegate.call(this,opts);};
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__26691){
var opts = cljs.core.seq(arglist__26691);
return mug$track$stdlibm$macros$signal_form_$_form__delegate(opts);
});
mug$track$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlibm$macros$signal_form_$_form__delegate;
return mug$track$stdlibm$macros$signal_form_$_form;
})()
;
});
mug.track.stdlibm$macros.arity = (function mug$track$stdlibm$macros$arity(name,signal,form,n){
var vec__26571 = cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(n,cljs.core.gensym));
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26571,(0),null);
var args = vec__26571;
var i = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
if((n === (0))){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$0()))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)))));
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1(args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","cond","cljs.core/cond",2005388338,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","fnt?","mug.track.stdlibm/fnt?",-930386445,null),null,(1),null)),(new cljs.core.List(null,a,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","built-once","mug.track.stdlibm/built-once",-718098769,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","or","cljs.core/or",1201033885,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26569_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),(new cljs.core.List(null,p1__26569_SHARP_,null,(1),null)),(2),null));
}),args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","mapv","cljs.core/mapv",433728488,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,i,null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,form,null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26570_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","channel","mug.track.stdlibm/channel",-925409208,null),(new cljs.core.List(null,i,(new cljs.core.List(null,p1__26570_SHARP_,null,(1),null)),(2),null)),(3),null));
}),args)))),null,(1),null))], 0)))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,(0),null,(1),null)),(new cljs.core.List(null,(1),null,(1),null)))))),null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"else","else",-1508377146),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null)),args], 0)))),null,(1),null))], 0)))),null,(1),null)))));
}
});
var ret__5952__auto___26725 = (function (){
mug.track.stdlibm$macros.defsig = (function mug$track$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___26726 = arguments.length;
var i__5898__auto___26727 = (0);
while(true){
if((i__5898__auto___26727 < len__5897__auto___26726)){
args__5903__auto__.push((arguments[i__5898__auto___26727]));

var G__26728 = (i__5898__auto___26727 + (1));
i__5898__auto___26727 = G__26728;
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
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,signal,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),body))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"general__26578__auto__","general__26578__auto__",445956287,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","signal-form","mug.track.stdlibm/signal-form",-395513347,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,signal,null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,form,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.track.stdlibm$macros.arity,name,signal,form),cljs.core.range.cljs$core$IFn$_invoke$arity$1((4))),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"a__26579__auto__","a__26579__auto__",-1429113424,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__26580__auto__","b__26580__auto__",629359601,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"c__26581__auto__","c__26581__auto__",-1694965851,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__26582__auto__","d__26582__auto__",1693882930,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"&","&",-2144855648,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__26583__auto__","more__26583__auto__",1552328899,null),null,(1),null))], 0))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","apply","cljs.core/apply",1757277831,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"general__26578__auto__","general__26578__auto__",445956287,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"a__26579__auto__","a__26579__auto__",-1429113424,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__26580__auto__","b__26580__auto__",629359601,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"c__26581__auto__","c__26581__auto__",-1694965851,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__26582__auto__","d__26582__auto__",1693882930,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__26583__auto__","more__26583__auto__",1552328899,null),null,(1),null))], 0)))),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defsig.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.track.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq26584){
var G__26585 = cljs.core.first(seq26584);
var seq26584__$1 = cljs.core.next(seq26584);
var G__26586 = cljs.core.first(seq26584__$1);
var seq26584__$2 = cljs.core.next(seq26584__$1);
var G__26587 = cljs.core.first(seq26584__$2);
var seq26584__$3 = cljs.core.next(seq26584__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__26585,G__26586,G__26587,seq26584__$3);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___26732 = mug.track.stdlibm$macros.defnotes = (function mug$track$stdlibm$macros$defnotes(_AMPERSAND_form,_AMPERSAND_env){
var names = new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c","cs","d","ds","e","f","fs","g","gs","a","as","b"], null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(function (){var iter__5649__auto__ = (function mug$track$stdlibm$macros$defnotes_$_iter__26672(s__26673){
return (new cljs.core.LazySeq(null,(function (){
var s__26673__$1 = s__26673;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__26673__$1);
if(temp__5825__auto__){
var s__26673__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__26673__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__26673__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__26675 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__26674 = (0);
while(true){
if((i__26674 < size__5648__auto__)){
var n = cljs.core._nth(c__5647__auto__,i__26674);
cljs.core.chunk_append(b__26675,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__26676 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__26676) : names.call(null,G__26676));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))));

var G__26733 = (i__26674 + (1));
i__26674 = G__26733;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__26675),mug$track$stdlibm$macros$defnotes_$_iter__26672(cljs.core.chunk_rest(s__26673__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__26675),null);
}
} else {
var n = cljs.core.first(s__26673__$2);
return cljs.core.cons(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__26677 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__26677) : names.call(null,G__26677));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))),mug$track$stdlibm$macros$defnotes_$_iter__26672(cljs.core.rest(s__26673__$2)));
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

var ret__5952__auto___26734 = (function (){
mug.track.stdlibm$macros.defparam = (function mug$track$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___26735 = arguments.length;
var i__5898__auto___26736 = (0);
while(true){
if((i__5898__auto___26736 < len__5897__auto___26735)){
args__5903__auto__.push((arguments[i__5898__auto___26736]));

var G__26737 = (i__5898__auto___26736 + (1));
i__5898__auto___26736 = G__26737;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__26683){
var map__26684 = p__26683;
var map__26684__$1 = cljs.core.__destructure_map(map__26684);
var opts = map__26684__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.params","declare!","mug.track.params/declare!",-1896283527,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.track.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq26678){
var G__26679 = cljs.core.first(seq26678);
var seq26678__$1 = cljs.core.next(seq26678);
var G__26680 = cljs.core.first(seq26678__$1);
var seq26678__$2 = cljs.core.next(seq26678__$1);
var G__26681 = cljs.core.first(seq26678__$2);
var seq26678__$3 = cljs.core.next(seq26678__$2);
var G__26682 = cljs.core.first(seq26678__$3);
var seq26678__$4 = cljs.core.next(seq26678__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__26679,G__26680,G__26681,G__26682,seq26678__$4);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defparam.cljs$lang$macro = true);

