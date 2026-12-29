goog.provide('mug.domain.stdlibm$macros');
mug.domain.stdlibm$macros.fnt_QMARK_ = (function mug$domain$stdlibm$macros$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.domain.stdlibm$macros.signal_form = (function mug$domain$stdlibm$macros$signal_form(signal){
return (function() { 
var G__27135__delegate = function (maybe_fnt,rest){
var opts = cljs.core.cons(maybe_fnt,rest);
if(cljs.core.truth_(mug.domain.stdlibm$macros.fnt_QMARK_(maybe_fnt))){
var fexpr__27127 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__27127.cljs$core$IFn$_invoke$arity$1 ? fexpr__27127.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__27127.call(null,maybe_fnt));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);
}
};
var G__27135 = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__27136__i = 0, G__27136__a = new Array(arguments.length -  1);
while (G__27136__i < G__27136__a.length) {G__27136__a[G__27136__i] = arguments[G__27136__i + 1]; ++G__27136__i;}
  rest = new cljs.core.IndexedSeq(G__27136__a,0,null);
} 
return G__27135__delegate.call(this,maybe_fnt,rest);};
G__27135.cljs$lang$maxFixedArity = 1;
G__27135.cljs$lang$applyTo = (function (arglist__27137){
var maybe_fnt = cljs.core.first(arglist__27137);
var rest = cljs.core.rest(arglist__27137);
return G__27135__delegate(maybe_fnt,rest);
});
G__27135.cljs$core$IFn$_invoke$arity$variadic = G__27135__delegate;
return G__27135;
})()
;
});
var ret__5952__auto___27141 = (function (){
mug.domain.stdlibm$macros.defsig = (function mug$domain$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27142 = arguments.length;
var i__5898__auto___27143 = (0);
while(true){
if((i__5898__auto___27143 < len__5897__auto___27142)){
args__5903__auto__.push((arguments[i__5898__auto___27143]));

var G__27144 = (i__5898__auto___27143 + (1));
i__5898__auto___27143 = G__27144;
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
(mug.domain.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq27128){
var G__27129 = cljs.core.first(seq27128);
var seq27128__$1 = cljs.core.next(seq27128);
var G__27130 = cljs.core.first(seq27128__$1);
var seq27128__$2 = cljs.core.next(seq27128__$1);
var G__27131 = cljs.core.first(seq27128__$2);
var seq27128__$3 = cljs.core.next(seq27128__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27129,G__27130,G__27131,seq27128__$3);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defsig.cljs$lang$macro = true);

