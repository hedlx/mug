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
var fexpr__21274 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,rest);
return (fexpr__21274.cljs$core$IFn$_invoke$arity$1 ? fexpr__21274.cljs$core$IFn$_invoke$arity$1(maybe_fnt) : fexpr__21274.call(null,maybe_fnt));
} else {
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21272_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$domain$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.domain.stdlibm$macros.channel,p1__21272_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$domain$stdlibm$macros$signal_form_$_form = function (maybe_fnt,var_args){
var rest = null;
if (arguments.length > 1) {
var G__21418__i = 0, G__21418__a = new Array(arguments.length -  1);
while (G__21418__i < G__21418__a.length) {G__21418__a[G__21418__i] = arguments[G__21418__i + 1]; ++G__21418__i;}
  rest = new cljs.core.IndexedSeq(G__21418__a,0,null);
} 
return mug$domain$stdlibm$macros$signal_form_$_form__delegate.call(this,maybe_fnt,rest);};
mug$domain$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 1;
mug$domain$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__21423){
var maybe_fnt = cljs.core.first(arglist__21423);
var rest = cljs.core.rest(arglist__21423);
return mug$domain$stdlibm$macros$signal_form_$_form__delegate(maybe_fnt,rest);
});
mug$domain$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$domain$stdlibm$macros$signal_form_$_form__delegate;
return mug$domain$stdlibm$macros$signal_form_$_form;
})()
;
});
var ret__5952__auto___21426 = (function (){
mug.domain.stdlibm$macros.defsig = (function mug$domain$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21430 = arguments.length;
var i__5898__auto___21431 = (0);
while(true){
if((i__5898__auto___21431 < len__5897__auto___21430)){
args__5903__auto__.push((arguments[i__5898__auto___21431]));

var G__21434 = (i__5898__auto___21431 + (1));
i__5898__auto___21431 = G__21434;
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
(mug.domain.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq21284){
var G__21286 = cljs.core.first(seq21284);
var seq21284__$1 = cljs.core.next(seq21284);
var G__21288 = cljs.core.first(seq21284__$1);
var seq21284__$2 = cljs.core.next(seq21284__$1);
var G__21290 = cljs.core.first(seq21284__$2);
var seq21284__$3 = cljs.core.next(seq21284__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21286,G__21288,G__21290,seq21284__$3);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___21474 = (function (){
mug.domain.stdlibm$macros.defparam = (function mug$domain$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21475 = arguments.length;
var i__5898__auto___21476 = (0);
while(true){
if((i__5898__auto___21476 < len__5897__auto___21475)){
args__5903__auto__.push((arguments[i__5898__auto___21476]));

var G__21477 = (i__5898__auto___21476 + (1));
i__5898__auto___21476 = G__21477;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.domain.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.domain.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__21355){
var map__21357 = p__21355;
var map__21357__$1 = cljs.core.__destructure_map(map__21357);
var opts = map__21357__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.domain.params","declare!","mug.domain.params/declare!",1769241536,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.domain.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.domain.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq21337){
var G__21338 = cljs.core.first(seq21337);
var seq21337__$1 = cljs.core.next(seq21337);
var G__21339 = cljs.core.first(seq21337__$1);
var seq21337__$2 = cljs.core.next(seq21337__$1);
var G__21340 = cljs.core.first(seq21337__$2);
var seq21337__$3 = cljs.core.next(seq21337__$2);
var G__21341 = cljs.core.first(seq21337__$3);
var seq21337__$4 = cljs.core.next(seq21337__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21338,G__21339,G__21340,G__21341,seq21337__$4);
}));

return null;
})()
;
(mug.domain.stdlibm$macros.defparam.cljs$lang$macro = true);

