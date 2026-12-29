goog.provide('mug.domain.stdlibm$macros');
mug.domain.stdlibm$macros.fnt_QMARK_ = (function mug$domain$stdlibm$macros$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.domain.stdlibm$macros.signal_form = (function mug$domain$stdlibm$macros$signal_form(signal){
return (function() { 
var G__26689__delegate = function (maybe_fnt,rest){
var opts = cljs.core.cons(maybe_fnt,rest);
if(cljs.core.truth_(mug.domain.stdlibm$macros.fnt_QMARK_(maybe_fnt))){
var fexpr__26626 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__26626.cljs$core$IFn$_invoke$arity$1 ? fexpr__26626.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__26626.call(null,maybe_fnt));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);
}
};
var G__26689 = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__26690__i = 0, G__26690__a = new Array(arguments.length -  1);
while (G__26690__i < G__26690__a.length) {G__26690__a[G__26690__i] = arguments[G__26690__i + 1]; ++G__26690__i;}
  rest = new cljs.core.IndexedSeq(G__26690__a,0,null);
} 
return G__26689__delegate.call(this,maybe_fnt,rest);};
G__26689.cljs$lang$maxFixedArity = 1;
G__26689.cljs$lang$applyTo = (function (arglist__26691){
var maybe_fnt = cljs.core.first(arglist__26691);
var rest = cljs.core.rest(arglist__26691);
return G__26689__delegate(maybe_fnt,rest);
});
G__26689.cljs$core$IFn$_invoke$arity$variadic = G__26689__delegate;
return G__26689;
})()
;
});
var ret__5952__auto___26692 = (function (){
mug.domain.stdlibm$macros.defsig = (function mug$domain$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___26693 = arguments.length;
var i__5898__auto___26694 = (0);
while(true){
if((i__5898__auto___26694 < len__5897__auto___26693)){
args__5903__auto__.push((arguments[i__5898__auto___26694]));

var G__26695 = (i__5898__auto___26694 + (1));
i__5898__auto___26694 = G__26695;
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
(mug.domain.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq26627){
var G__26628 = cljs.core.first(seq26627);
var seq26627__$1 = cljs.core.next(seq26627);
var G__26629 = cljs.core.first(seq26627__$1);
var seq26627__$2 = cljs.core.next(seq26627__$1);
var G__26630 = cljs.core.first(seq26627__$2);
var seq26627__$3 = cljs.core.next(seq26627__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__26628,G__26629,G__26630,seq26627__$3);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defsig.cljs$lang$macro = true);

