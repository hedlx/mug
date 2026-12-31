goog.provide('mug.track.stdlibm');
mug.track.stdlibm.fnt_QMARK_ = (function mug$track$stdlibm$fnt_QMARK_(x){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(x),new cljs.core.Keyword(null,"fnt","fnt",-1528974463),false);
});
mug.track.stdlibm.channel = (function mug$track$stdlibm$channel(index,x){
if(cljs.core.vector_QMARK_(x)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(x,index);
} else {
return x;
}
});
mug.track.stdlibm.built_once = (function mug$track$stdlibm$built_once(name){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"s/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": build the signal once, e.g. (def osc (s/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" ...)), then call (osc t)"),cljs.core.PersistentArrayMap.EMPTY);
});
mug.track.stdlibm.signal_form = (function mug$track$stdlibm$signal_form(name,signal){
return (function() { 
var mug$track$stdlibm$signal_form_$_form__delegate = function (opts){
if(cljs.core.truth_(mug.track.stdlibm.fnt_QMARK_(cljs.core.first(opts)))){
return mug.track.stdlibm.built_once(name);
} else {
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__21267_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$track$stdlibm$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel,p1__21267_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);

}
}
};
var mug$track$stdlibm$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21279__i = 0, G__21279__a = new Array(arguments.length -  0);
while (G__21279__i < G__21279__a.length) {G__21279__a[G__21279__i] = arguments[G__21279__i + 0]; ++G__21279__i;}
  opts = new cljs.core.IndexedSeq(G__21279__a,0,null);
} 
return mug$track$stdlibm$signal_form_$_form__delegate.call(this,opts);};
mug$track$stdlibm$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$track$stdlibm$signal_form_$_form.cljs$lang$applyTo = (function (arglist__21280){
var opts = cljs.core.seq(arglist__21280);
return mug$track$stdlibm$signal_form_$_form__delegate(opts);
});
mug$track$stdlibm$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlibm$signal_form_$_form__delegate;
return mug$track$stdlibm$signal_form_$_form;
})()
;
});
mug.track.stdlibm.arity = (function mug$track$stdlibm$arity(name,signal,form,n){
var vec__21270 = cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(n,cljs.core.gensym));
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21270,(0),null);
var args = vec__21270;
var i = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
if((n === (0))){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$0()))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)))));
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1(args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","cond","cljs.core/cond",2005388338,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","fnt?","mug.track.stdlibm/fnt?",-930386445,null),null,(1),null)),(new cljs.core.List(null,a,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","built-once","mug.track.stdlibm/built-once",-718098769,null),null,(1),null)),(new cljs.core.List(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","or","cljs.core/or",1201033885,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21268_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),(new cljs.core.List(null,p1__21268_SHARP_,null,(1),null)),(2),null));
}),args)))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","mapv","cljs.core/mapv",433728488,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,i,null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,form,null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21269_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","channel","mug.track.stdlibm/channel",-925409208,null),(new cljs.core.List(null,i,(new cljs.core.List(null,p1__21269_SHARP_,null,(1),null)),(2),null)),(3),null));
}),args)))),null,(1),null))], 0)))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,(0),null,(1),null)),(new cljs.core.List(null,(1),null,(1),null)))))),null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"else","else",-1508377146),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".call",".call",1496874263,null),null,(1),null)),(new cljs.core.List(null,signal,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,null,null,(1),null)),args], 0)))),null,(1),null))], 0)))),null,(1),null)))));
}
});
