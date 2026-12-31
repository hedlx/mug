goog.provide('mug.domain.stdlibm$macros');
mug.domain.stdlibm$macros.fnt_QMARK_ = (function mug$domain$stdlibm$macros$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.domain.stdlibm$macros.channel = (function mug$domain$stdlibm$macros$channel(index,x){
if(cljs.core.vector_QMARK_(x)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(x,index);
} else {
return x;
}
});
mug.domain.stdlibm$macros.built_once = (function mug$domain$stdlibm$macros$built_once(name){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"s/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": build the signal once, e.g. (def osc (s/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" ...)), then call (osc t)"),cljs.core.PersistentArrayMap.EMPTY);
});
mug.domain.stdlibm$macros.signal_form = (function mug$domain$stdlibm$macros$signal_form(name,signal){
return (function() { 
var mug$domain$stdlibm$macros$signal_form_$_form__delegate = function (opts){
if(cljs.core.truth_(mug.domain.stdlibm$macros.fnt_QMARK_(cljs.core.first(opts)))){
return mug.domain.stdlibm$macros.built_once(name);
} else {
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__27544_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$domain$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm$macros.channel,p1__27544_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$domain$stdlibm$macros$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__27594__i = 0, G__27594__a = new Array(arguments.length -  0);
while (G__27594__i < G__27594__a.length) {G__27594__a[G__27594__i] = arguments[G__27594__i + 0]; ++G__27594__i;}
  opts = new cljs.core.IndexedSeq(G__27594__a,0,null);
} 
return mug$domain$stdlibm$macros$signal_form_$_form__delegate.call(this,opts);};
mug$domain$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$domain$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__27595){
var opts = cljs.core.seq(arglist__27595);
return mug$domain$stdlibm$macros$signal_form_$_form__delegate(opts);
});
mug$domain$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlibm$macros$signal_form_$_form__delegate;
return mug$domain$stdlibm$macros$signal_form_$_form;
})()
;
});
mug.domain.stdlibm$macros.arity = (function mug$domain$stdlibm$macros$arity(name,signal,form,n){
var vec__27547 = cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(n,cljs.core.gensym));
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27547,(0),null);
var args = vec__27547;
var i = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
if((n === (0))){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$0()))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)))));
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1(args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","cond","cljs.core/cond",2005388338,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.stdlibm","fnt?","mug.domain.stdlibm/fnt?",-1666525110,null),null,(1),null)),(new cljs.core.List(null,a,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.stdlibm","built-once","mug.domain.stdlibm/built-once",554949174,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","or","cljs.core/or",1201033885,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__27545_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),(new cljs.core.List(null,p1__27545_SHARP_,null,(1),null)),(2),null));
}),args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","mapv","cljs.core/mapv",433728488,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,i,null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,form,null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__27546_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("mug.domain.stdlibm","channel","mug.domain.stdlibm/channel",-63834941,null),(new cljs.core.List(null,i,(new cljs.core.List(null,p1__27546_SHARP_,null,(1),null)),(2),null)),(3),null));
}),args)))),null,(1),null))], 0)))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,(0),null,(1),null)),(new cljs.core.List(null,(1),null,(1),null)))))),null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"else","else",-1508377146),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null)),args], 0)))),null,(1),null))], 0)))),null,(1),null)))));
}
});
var ret__5952__auto___27605 = (function (){
mug.domain.stdlibm$macros.defsig = (function mug$domain$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27606 = arguments.length;
var i__5898__auto___27607 = (0);
while(true){
if((i__5898__auto___27607 < len__5897__auto___27606)){
args__5903__auto__.push((arguments[i__5898__auto___27607]));

var G__27608 = (i__5898__auto___27607 + (1));
i__5898__auto___27607 = G__27608;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.domain.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.domain.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,body){
var signal = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("signal");
var form = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("form");
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,signal,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),body))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"general__27557__auto__","general__27557__auto__",-1328175194,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.stdlibm","signal-form","mug.domain.stdlibm/signal-form",-2079169162,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,signal,null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,form,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$4(mug.domain.stdlibm$macros.arity,name,signal,form),cljs.core.range.cljs$core$IFn$_invoke$arity$1((4))),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"a__27558__auto__","a__27558__auto__",846679408,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__27559__auto__","b__27559__auto__",-1672902413,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"c__27560__auto__","c__27560__auto__",424655769,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__27561__auto__","d__27561__auto__",-970135140,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"&","&",-2144855648,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__27562__auto__","more__27562__auto__",2098719662,null),null,(1),null))], 0))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","apply","cljs.core/apply",1757277831,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"general__27557__auto__","general__27557__auto__",-1328175194,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol(null,"a__27558__auto__","a__27558__auto__",846679408,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"b__27559__auto__","b__27559__auto__",-1672902413,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"c__27560__auto__","c__27560__auto__",424655769,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"d__27561__auto__","d__27561__auto__",-970135140,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"more__27562__auto__","more__27562__auto__",2098719662,null),null,(1),null))], 0)))),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.domain.stdlibm$macros.defsig.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.domain.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq27563){
var G__27564 = cljs.core.first(seq27563);
var seq27563__$1 = cljs.core.next(seq27563);
var G__27565 = cljs.core.first(seq27563__$1);
var seq27563__$2 = cljs.core.next(seq27563__$1);
var G__27566 = cljs.core.first(seq27563__$2);
var seq27563__$3 = cljs.core.next(seq27563__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27564,G__27565,G__27566,seq27563__$3);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___27609 = mug.domain.stdlibm$macros.defnotes = (function mug$domain$stdlibm$macros$defnotes(_AMPERSAND_form,_AMPERSAND_env){
var names = new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c","cs","d","ds","e","f","fs","g","gs","a","as","b"], null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(function (){var iter__5649__auto__ = (function mug$domain$stdlibm$macros$defnotes_$_iter__27574(s__27575){
return (new cljs.core.LazySeq(null,(function (){
var s__27575__$1 = s__27575;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__27575__$1);
if(temp__5825__auto__){
var s__27575__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__27575__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__27575__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__27577 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__27576 = (0);
while(true){
if((i__27576 < size__5648__auto__)){
var n = cljs.core._nth(c__5647__auto__,i__27576);
cljs.core.chunk_append(b__27577,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__27578 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__27578) : names.call(null,G__27578));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))));

var G__27610 = (i__27576 + (1));
i__27576 = G__27610;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__27577),mug$domain$stdlibm$macros$defnotes_$_iter__27574(cljs.core.chunk_rest(s__27575__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__27577),null);
}
} else {
var n = cljs.core.first(s__27575__$2);
return cljs.core.cons(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__27579 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__27579) : names.call(null,G__27579));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))),mug$domain$stdlibm$macros$defnotes_$_iter__27574(cljs.core.rest(s__27575__$2)));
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
(mug.domain.stdlibm$macros.defnotes.cljs$lang$macro = true);

var ret__5952__auto___27619 = (function (){
mug.domain.stdlibm$macros.defparam = (function mug$domain$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27621 = arguments.length;
var i__5898__auto___27622 = (0);
while(true){
if((i__5898__auto___27622 < len__5897__auto___27621)){
args__5903__auto__.push((arguments[i__5898__auto___27622]));

var G__27623 = (i__5898__auto___27622 + (1));
i__5898__auto___27622 = G__27623;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.domain.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.domain.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__27585){
var map__27586 = p__27585;
var map__27586__$1 = cljs.core.__destructure_map(map__27586);
var opts = map__27586__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.params","declare!","mug.domain.params/declare!",1769241536,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.domain.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.domain.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq27580){
var G__27581 = cljs.core.first(seq27580);
var seq27580__$1 = cljs.core.next(seq27580);
var G__27582 = cljs.core.first(seq27580__$1);
var seq27580__$2 = cljs.core.next(seq27580__$1);
var G__27583 = cljs.core.first(seq27580__$2);
var seq27580__$3 = cljs.core.next(seq27580__$2);
var G__27584 = cljs.core.first(seq27580__$3);
var seq27580__$4 = cljs.core.next(seq27580__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27581,G__27582,G__27583,G__27584,seq27580__$4);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defparam.cljs$lang$macro = true);

