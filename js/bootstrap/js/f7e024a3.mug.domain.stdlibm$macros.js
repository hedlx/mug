goog.provide('mug.domain.stdlibm$macros');
mug.domain.stdlibm$macros.fnt_QMARK_ = (function mug$domain$stdlibm$macros$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.domain.stdlibm$macros.signal_form = (function mug$domain$stdlibm$macros$signal_form(signal){
return (function() { 
var G__26761__delegate = function (maybe_fnt,rest){
var opts = cljs.core.cons(maybe_fnt,rest);
if(cljs.core.truth_(mug.domain.stdlibm$macros.fnt_QMARK_(maybe_fnt))){
var fexpr__26747 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__26747.cljs$core$IFn$_invoke$arity$1 ? fexpr__26747.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__26747.call(null,maybe_fnt));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);
}
};
var G__26761 = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__26763__i = 0, G__26763__a = new Array(arguments.length -  1);
while (G__26763__i < G__26763__a.length) {G__26763__a[G__26763__i] = arguments[G__26763__i + 1]; ++G__26763__i;}
  rest = new cljs.core.IndexedSeq(G__26763__a,0,null);
} 
return G__26761__delegate.call(this,maybe_fnt,rest);};
G__26761.cljs$lang$maxFixedArity = 1;
G__26761.cljs$lang$applyTo = (function (arglist__26767){
var maybe_fnt = cljs.core.first(arglist__26767);
var rest = cljs.core.rest(arglist__26767);
return G__26761__delegate(maybe_fnt,rest);
});
G__26761.cljs$core$IFn$_invoke$arity$variadic = G__26761__delegate;
return G__26761;
})()
;
});
var ret__5952__auto___26768 = (function (){
mug.domain.stdlibm$macros.defsig = (function mug$domain$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___26770 = arguments.length;
var i__5898__auto___26771 = (0);
while(true){
if((i__5898__auto___26771 < len__5897__auto___26770)){
args__5903__auto__.push((arguments[i__5898__auto___26771]));

var G__26772 = (i__5898__auto___26771 + (1));
i__5898__auto___26771 = G__26772;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.domain.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.domain.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,body){
var foo = cljs.core.cons(new cljs.core.Symbol(null,"fn","fn",465265323,null),body);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.stdlibm","signal-form","mug.domain.stdlibm/signal-form",-2079169162,null),null,(1),null)),(new cljs.core.List(null,foo,null,(1),null))))),null,(1),null))], 0))));
}));

(mug.domain.stdlibm$macros.defsig.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.domain.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq26748){
var G__26749 = cljs.core.first(seq26748);
var seq26748__$1 = cljs.core.next(seq26748);
var G__26750 = cljs.core.first(seq26748__$1);
var seq26748__$2 = cljs.core.next(seq26748__$1);
var G__26751 = cljs.core.first(seq26748__$2);
var seq26748__$3 = cljs.core.next(seq26748__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__26749,G__26750,G__26751,seq26748__$3);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defsig.cljs$lang$macro = true);

