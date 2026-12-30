goog.provide('mug.domain.stdlibm');
mug.domain.stdlibm.fnt_QMARK_ = (function mug$domain$stdlibm$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.domain.stdlibm.channel = (function mug$domain$stdlibm$channel(index,x){
if(cljs.core.vector_QMARK_(x)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(x,index);
} else {
return x;
}
});
mug.domain.stdlibm.signal_form = (function mug$domain$stdlibm$signal_form(signal){
return (function() { 
var mug$domain$stdlibm$signal_form_$_form__delegate = function (maybe_fnt,rest){
var opts = cljs.core.cons(maybe_fnt,rest);
if(cljs.core.truth_(mug.domain.stdlibm.fnt_QMARK_(maybe_fnt))){
var fexpr__21273 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__21273.cljs$core$IFn$_invoke$arity$1 ? fexpr__21273.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__21273.call(null,maybe_fnt));
} else {
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21268_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$domain$stdlibm$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm.channel,p1__21268_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$domain$stdlibm$signal_form_$_form = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__21376__i = 0, G__21376__a = new Array(arguments.length -  1);
while (G__21376__i < G__21376__a.length) {G__21376__a[G__21376__i] = arguments[G__21376__i + 1]; ++G__21376__i;}
  rest = new cljs.core.IndexedSeq(G__21376__a,0,null);
} 
return mug$domain$stdlibm$signal_form_$_form__delegate.call(this,maybe_fnt,rest);};
mug$domain$stdlibm$signal_form_$_form.cljs$lang$maxFixedArity = 1;
mug$domain$stdlibm$signal_form_$_form.cljs$lang$applyTo = (function (arglist__21379){
var maybe_fnt = cljs.core.first(arglist__21379);
var rest = cljs.core.rest(arglist__21379);
return mug$domain$stdlibm$signal_form_$_form__delegate(maybe_fnt,rest);
});
mug$domain$stdlibm$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlibm$signal_form_$_form__delegate;
return mug$domain$stdlibm$signal_form_$_form;
})()
;
});
