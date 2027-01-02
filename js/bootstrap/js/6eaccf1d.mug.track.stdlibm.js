goog.provide('mug.track.stdlibm');
mug.track.stdlibm.channel = (function mug$track$stdlibm$channel(index,x){
if(cljs.core.vector_QMARK_(x)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(x,index);
} else {
return x;
}
});
mug.track.stdlibm.signal_form = (function mug$track$stdlibm$signal_form(signal){
return (function() { 
var mug$track$stdlibm$signal_form_$_form__delegate = function (opts){
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39496_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$track$stdlibm$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm.channel,p1__39496_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);
}
};
var mug$track$stdlibm$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39519__i = 0, G__39519__a = new Array(arguments.length -  0);
while (G__39519__i < G__39519__a.length) {G__39519__a[G__39519__i] = arguments[G__39519__i + 0]; ++G__39519__i;}
  opts = new cljs.core.IndexedSeq(G__39519__a,0,null);
} 
return mug$track$stdlibm$signal_form_$_form__delegate.call(this,opts);};
mug$track$stdlibm$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$track$stdlibm$signal_form_$_form.cljs$lang$applyTo = (function (arglist__39520){
var opts = cljs.core.seq(arglist__39520);
return mug$track$stdlibm$signal_form_$_form__delegate(opts);
});
mug$track$stdlibm$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlibm$signal_form_$_form__delegate;
return mug$track$stdlibm$signal_form_$_form;
})()
;
});
mug.track.stdlibm.custom = (function mug$track$stdlibm$custom(p__39503){
var map__39504 = p__39503;
var map__39504__$1 = cljs.core.__destructure_map(map__39504);
var spec = map__39504__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39504__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39504__$1,new cljs.core.Keyword(null,"params","params",710516235));
return (function() { 
var G__39521__delegate = function (args){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(params),cljs.core.count(args))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": expected "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(params))+" arguments, got "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args))),cljs.core.PersistentArrayMap.EMPTY);
}

var stereo_QMARK_ = (function (p__39506,x){
var map__39509 = p__39506;
var map__39509__$1 = cljs.core.__destructure_map(map__39509);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39509__$1,new cljs.core.Keyword(null,"type","type",1174270348));
return ((cljs.core.vector_QMARK_(x)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(type,"table")));
});
if(cljs.core.truth_(cljs.core.some(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3(stereo_QMARK_,params,args)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (side){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"spec","spec",347520401),spec,new cljs.core.Keyword(null,"args","args",1315556576),cljs.core.mapv.cljs$core$IFn$_invoke$arity$3((function (p1__39499_SHARP_,p2__39500_SHARP_){
if(stereo_QMARK_(p1__39499_SHARP_,p2__39500_SHARP_)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(p2__39500_SHARP_,side);
} else {
return p2__39500_SHARP_;
}
}),params,args)], null);
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"spec","spec",347520401),spec,new cljs.core.Keyword(null,"args","args",1315556576),cljs.core.vec(args)], null);
}
};
var G__39521 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__39522__i = 0, G__39522__a = new Array(arguments.length -  0);
while (G__39522__i < G__39522__a.length) {G__39522__a[G__39522__i] = arguments[G__39522__i + 0]; ++G__39522__i;}
  args = new cljs.core.IndexedSeq(G__39522__a,0,null);
} 
return G__39521__delegate.call(this,args);};
G__39521.cljs$lang$maxFixedArity = 0;
G__39521.cljs$lang$applyTo = (function (arglist__39523){
var args = cljs.core.seq(arglist__39523);
return G__39521__delegate(args);
});
G__39521.cljs$core$IFn$_invoke$arity$variadic = G__39521__delegate;
return G__39521;
})()
;
});
mug.track.stdlibm.type_of = (function mug$track$stdlibm$type_of(form){
var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(form));
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentArrayMap(null, 3, ["","f32","int","i32","uint","u32"], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tag)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tag)));
});
mug.track.stdlibm.fields = (function mug$track$stdlibm$fields(forms){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39511_SHARP_){
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"type","type",1174270348)],[(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__39511_SHARP_)),mug.track.stdlibm.type_of(p1__39511_SHARP_)]);
}),forms);
});
