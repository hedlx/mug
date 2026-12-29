goog.provide('mug.domain.stdlibm');
mug.domain.stdlibm.fnt_QMARK_ = (function mug$domain$stdlibm$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.domain.stdlibm.signal_form = (function mug$domain$stdlibm$signal_form(signal){
return (function() { 
var G__21266__delegate = function (maybe_fnt,rest){
var opts = cljs.core.cons(maybe_fnt,rest);
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(maybe_fnt))){
var fexpr__21265 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__21265.cljs$core$IFn$_invoke$arity$1 ? fexpr__21265.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__21265.call(null,maybe_fnt));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);
}
};
var G__21266 = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__21267__i = 0, G__21267__a = new Array(arguments.length -  1);
while (G__21267__i < G__21267__a.length) {G__21267__a[G__21267__i] = arguments[G__21267__i + 1]; ++G__21267__i;}
  rest = new cljs.core.IndexedSeq(G__21267__a,0,null);
} 
return G__21266__delegate.call(this,maybe_fnt,rest);};
G__21266.cljs$lang$maxFixedArity = 1;
G__21266.cljs$lang$applyTo = (function (arglist__21268){
var maybe_fnt = cljs.core.first(arglist__21268);
var rest = cljs.core.rest(arglist__21268);
return G__21266__delegate(maybe_fnt,rest);
});
G__21266.cljs$core$IFn$_invoke$arity$variadic = G__21266__delegate;
return G__21266;
})()
;
});
