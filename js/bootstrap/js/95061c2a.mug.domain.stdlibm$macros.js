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
mug.domain.stdlibm$macros.signal_form = (function mug$domain$stdlibm$macros$signal_form(signal){
return (function() { 
var mug$domain$stdlibm$macros$signal_form_$_form__delegate = function (maybe_fnt,rest){
var opts = cljs.core.cons(maybe_fnt,rest);
if(cljs.core.truth_(mug.domain.stdlibm$macros.fnt_QMARK_(maybe_fnt))){
var fexpr__27191 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__27191.cljs$core$IFn$_invoke$arity$1 ? fexpr__27191.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__27191.call(null,maybe_fnt));
} else {
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__27190_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$domain$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm$macros.channel,p1__27190_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$domain$stdlibm$macros$signal_form_$_form = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__27213__i = 0, G__27213__a = new Array(arguments.length -  1);
while (G__27213__i < G__27213__a.length) {G__27213__a[G__27213__i] = arguments[G__27213__i + 1]; ++G__27213__i;}
  rest = new cljs.core.IndexedSeq(G__27213__a,0,null);
} 
return mug$domain$stdlibm$macros$signal_form_$_form__delegate.call(this,maybe_fnt,rest);};
mug$domain$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 1;
mug$domain$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__27214){
var maybe_fnt = cljs.core.first(arglist__27214);
var rest = cljs.core.rest(arglist__27214);
return mug$domain$stdlibm$macros$signal_form_$_form__delegate(maybe_fnt,rest);
});
mug$domain$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlibm$macros$signal_form_$_form__delegate;
return mug$domain$stdlibm$macros$signal_form_$_form;
})()
;
});
var ret__5952__auto___27215 = (function (){
mug.domain.stdlibm$macros.defsig = (function mug$domain$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27216 = arguments.length;
var i__5898__auto___27217 = (0);
while(true){
if((i__5898__auto___27217 < len__5897__auto___27216)){
args__5903__auto__.push((arguments[i__5898__auto___27217]));

var G__27218 = (i__5898__auto___27217 + (1));
i__5898__auto___27217 = G__27218;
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
(mug.domain.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq27192){
var G__27193 = cljs.core.first(seq27192);
var seq27192__$1 = cljs.core.next(seq27192);
var G__27194 = cljs.core.first(seq27192__$1);
var seq27192__$2 = cljs.core.next(seq27192__$1);
var G__27195 = cljs.core.first(seq27192__$2);
var seq27192__$3 = cljs.core.next(seq27192__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27193,G__27194,G__27195,seq27192__$3);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___27219 = (function (){
mug.domain.stdlibm$macros.defparam = (function mug$domain$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27220 = arguments.length;
var i__5898__auto___27221 = (0);
while(true){
if((i__5898__auto___27221 < len__5897__auto___27220)){
args__5903__auto__.push((arguments[i__5898__auto___27221]));

var G__27222 = (i__5898__auto___27221 + (1));
i__5898__auto___27221 = G__27222;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.domain.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.domain.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__27204){
var map__27205 = p__27204;
var map__27205__$1 = cljs.core.__destructure_map(map__27205);
var opts = map__27205__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.params","declare!","mug.domain.params/declare!",1769241536,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.domain.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.domain.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq27199){
var G__27200 = cljs.core.first(seq27199);
var seq27199__$1 = cljs.core.next(seq27199);
var G__27201 = cljs.core.first(seq27199__$1);
var seq27199__$2 = cljs.core.next(seq27199__$1);
var G__27202 = cljs.core.first(seq27199__$2);
var seq27199__$3 = cljs.core.next(seq27199__$2);
var G__27203 = cljs.core.first(seq27199__$3);
var seq27199__$4 = cljs.core.next(seq27199__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__27200,G__27201,G__27202,G__27203,seq27199__$4);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defparam.cljs$lang$macro = true);

