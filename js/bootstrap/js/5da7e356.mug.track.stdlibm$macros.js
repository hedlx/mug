goog.provide('mug.track.stdlibm$macros');
mug.track.stdlibm$macros.channel = (function mug$track$stdlibm$macros$channel(index,x){
if(cljs.core.vector_QMARK_(x)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(x,index);
} else {
return x;
}
});
mug.track.stdlibm$macros.signal_form = (function mug$track$stdlibm$macros$signal_form(signal){
return (function() { 
var mug$track$stdlibm$macros$signal_form_$_form__delegate = function (opts){
if(cljs.core.truth_(cljs.core.some(cljs.core.vector_QMARK_,opts))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39497_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug$track$stdlibm$macros$signal_form_$_form,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(mug.track.stdlibm$macros.channel,p1__39497_SHARP_),opts));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(signal,opts);
}
};
var mug$track$stdlibm$macros$signal_form_$_form = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39542__i = 0, G__39542__a = new Array(arguments.length -  0);
while (G__39542__i < G__39542__a.length) {G__39542__a[G__39542__i] = arguments[G__39542__i + 0]; ++G__39542__i;}
  opts = new cljs.core.IndexedSeq(G__39542__a,0,null);
} 
return mug$track$stdlibm$macros$signal_form_$_form__delegate.call(this,opts);};
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$maxFixedArity = 0;
mug$track$stdlibm$macros$signal_form_$_form.cljs$lang$applyTo = (function (arglist__39543){
var opts = cljs.core.seq(arglist__39543);
return mug$track$stdlibm$macros$signal_form_$_form__delegate(opts);
});
mug$track$stdlibm$macros$signal_form_$_form.cljs$core$IFn$_invoke$arity$variadic = mug$track$stdlibm$macros$signal_form_$_form__delegate;
return mug$track$stdlibm$macros$signal_form_$_form;
})()
;
});
mug.track.stdlibm$macros.custom = (function mug$track$stdlibm$macros$custom(p__39502){
var map__39505 = p__39502;
var map__39505__$1 = cljs.core.__destructure_map(map__39505);
var spec = map__39505__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39505__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39505__$1,new cljs.core.Keyword(null,"params","params",710516235));
return (function() { 
var G__39544__delegate = function (args){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(params),cljs.core.count(args))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": expected "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(params))+" arguments, got "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args))),cljs.core.PersistentArrayMap.EMPTY);
}

var stereo_QMARK_ = (function (p__39507,x){
var map__39508 = p__39507;
var map__39508__$1 = cljs.core.__destructure_map(map__39508);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39508__$1,new cljs.core.Keyword(null,"type","type",1174270348));
return ((cljs.core.vector_QMARK_(x)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(type,"table")));
});
if(cljs.core.truth_(cljs.core.some(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3(stereo_QMARK_,params,args)))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (side){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"spec","spec",347520401),spec,new cljs.core.Keyword(null,"args","args",1315556576),cljs.core.mapv.cljs$core$IFn$_invoke$arity$3((function (p1__39498_SHARP_,p2__39501_SHARP_){
if(stereo_QMARK_(p1__39498_SHARP_,p2__39501_SHARP_)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(p2__39501_SHARP_,side);
} else {
return p2__39501_SHARP_;
}
}),params,args)], null);
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null));
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"spec","spec",347520401),spec,new cljs.core.Keyword(null,"args","args",1315556576),cljs.core.vec(args)], null);
}
};
var G__39544 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__39546__i = 0, G__39546__a = new Array(arguments.length -  0);
while (G__39546__i < G__39546__a.length) {G__39546__a[G__39546__i] = arguments[G__39546__i + 0]; ++G__39546__i;}
  args = new cljs.core.IndexedSeq(G__39546__a,0,null);
} 
return G__39544__delegate.call(this,args);};
G__39544.cljs$lang$maxFixedArity = 0;
G__39544.cljs$lang$applyTo = (function (arglist__39547){
var args = cljs.core.seq(arglist__39547);
return G__39544__delegate(args);
});
G__39544.cljs$core$IFn$_invoke$arity$variadic = G__39544__delegate;
return G__39544;
})()
;
});
mug.track.stdlibm$macros.type_of = (function mug$track$stdlibm$macros$type_of(form){
var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(form));
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentArrayMap(null, 3, ["","f32","int","i32","uint","u32"], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tag)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tag)));
});
mug.track.stdlibm$macros.fields = (function mug$track$stdlibm$macros$fields(forms){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39510_SHARP_){
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"type","type",1174270348)],[(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__39510_SHARP_)),mug.track.stdlibm$macros.type_of(p1__39510_SHARP_)]);
}),forms);
});
var ret__5952__auto___39548 = (function (){
mug.track.stdlibm$macros.defsig = (function mug$track$stdlibm$macros$defsig(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39549 = arguments.length;
var i__5898__auto___39550 = (0);
while(true){
if((i__5898__auto___39550 < len__5897__auto___39549)){
args__5903__auto__.push((arguments[i__5898__auto___39550]));

var G__39551 = (i__5898__auto___39550 + (1));
i__5898__auto___39550 = G__39551;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return mug.track.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(mug.track.stdlibm$macros.defsig.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,body){
var vec__39516 = body;
var seq__39517 = cljs.core.seq(vec__39516);
var first__39518 = cljs.core.first(seq__39517);
var seq__39517__$1 = cljs.core.next(seq__39517);
var params = first__39518;
var more = seq__39517__$1;
var options = ((cljs.core.map_QMARK_(cljs.core.first(more)))?cljs.core.first(more):cljs.core.PersistentArrayMap.EMPTY);
var code = cljs.core.last(more);
if(((cljs.core.vector_QMARK_(params)) && (((typeof code === 'string') && ((cljs.core.count(more) <= (2))))))){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","custom","mug.track.stdlibm/custom",-1453667544,null),null,(1),null)),(new cljs.core.List(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(options,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"params","params",710516235),mug.track.stdlibm$macros.fields(params),new cljs.core.Keyword(null,"linear","linear",872268697),cljs.core.not_empty(mug.track.stdlibm$macros.fields(new cljs.core.Keyword(null,"linear","linear",872268697).cljs$core$IFn$_invoke$arity$1(options))),new cljs.core.Keyword(null,"returns","returns",-615452578),mug.track.stdlibm$macros.type_of(params),new cljs.core.Keyword(null,"code","code",1586293142),code], 0)),null,(1),null))))),null,(1),null))], 0))));
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("mug.track.stdlibm","signal-form","mug.track.stdlibm/signal-form",-395513347,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),body))),null,(1),null))))),null,(1),null))], 0))));
}
}));

(mug.track.stdlibm$macros.defsig.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(mug.track.stdlibm$macros.defsig.cljs$lang$applyTo = (function (seq39512){
var G__39513 = cljs.core.first(seq39512);
var seq39512__$1 = cljs.core.next(seq39512);
var G__39514 = cljs.core.first(seq39512__$1);
var seq39512__$2 = cljs.core.next(seq39512__$1);
var G__39515 = cljs.core.first(seq39512__$2);
var seq39512__$3 = cljs.core.next(seq39512__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39513,G__39514,G__39515,seq39512__$3);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defsig.cljs$lang$macro = true);

var ret__5952__auto___39552 = mug.track.stdlibm$macros.defnotes = (function mug$track$stdlibm$macros$defnotes(_AMPERSAND_form,_AMPERSAND_env){
var names = new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c","cs","d","ds","e","f","fs","g","gs","a","as","b"], null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(function (){var iter__5649__auto__ = (function mug$track$stdlibm$macros$defnotes_$_iter__39524(s__39525){
return (new cljs.core.LazySeq(null,(function (){
var s__39525__$1 = s__39525;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__39525__$1);
if(temp__5825__auto__){
var s__39525__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__39525__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39525__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39527 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39526 = (0);
while(true){
if((i__39526 < size__5648__auto__)){
var n = cljs.core._nth(c__5647__auto__,i__39526);
cljs.core.chunk_append(b__39527,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__39528 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__39528) : names.call(null,G__39528));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))));

var G__39553 = (i__39526 + (1));
i__39526 = G__39553;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39527),mug$track$stdlibm$macros$defnotes_$_iter__39524(cljs.core.chunk_rest(s__39525__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39527),null);
}
} else {
var n = cljs.core.first(s__39525__$2);
return cljs.core.cons(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__39529 = cljs.core.mod(n,(12));
return (names.cljs$core$IFn$_invoke$arity$1 ? names.cljs$core$IFn$_invoke$arity$1(G__39529) : names.call(null,G__39529));
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.quot(n,(12)) - (1))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,n,null,(1),null))], 0)))),mug$track$stdlibm$macros$defnotes_$_iter__39524(cljs.core.rest(s__39525__$2)));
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
(mug.track.stdlibm$macros.defnotes.cljs$lang$macro = true);

var ret__5952__auto___39554 = (function (){
mug.track.stdlibm$macros.defparam = (function mug$track$stdlibm$macros$defparam(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39555 = arguments.length;
var i__5898__auto___39556 = (0);
while(true){
if((i__5898__auto___39556 < len__5897__auto___39555)){
args__5903__auto__.push((arguments[i__5898__auto___39556]));

var G__39557 = (i__5898__auto___39556 + (1));
i__5898__auto___39556 = G__39557;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(mug.track.stdlibm$macros.defparam.cljs$core$IFn$_invoke$arity$variadic = (function (_AMPERSAND_form,_AMPERSAND_env,name,value,p__39535){
var map__39536 = p__39535;
var map__39536__$1 = cljs.core.__destructure_map(map__39536);
var opts = map__39536__$1;
if(((typeof value === 'number') || (((cljs.core.boolean_QMARK_(value)) || ((((value instanceof cljs.core.Keyword)) || (typeof value === 'string'))))))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+": value must be a literal"),cljs.core.PersistentArrayMap.EMPTY);
}

return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("mug.track.params","declare!","mug.track.params/declare!",-1896283527,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,name,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,value,null,(1),null)),(new cljs.core.List(null,opts,null,(1),null)),(new cljs.core.List(null,cljs.core.select_keys(cljs.core.meta(_AMPERSAND_form),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(mug.track.stdlibm$macros.defparam.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(mug.track.stdlibm$macros.defparam.cljs$lang$applyTo = (function (seq39530){
var G__39531 = cljs.core.first(seq39530);
var seq39530__$1 = cljs.core.next(seq39530);
var G__39532 = cljs.core.first(seq39530__$1);
var seq39530__$2 = cljs.core.next(seq39530__$1);
var G__39533 = cljs.core.first(seq39530__$2);
var seq39530__$3 = cljs.core.next(seq39530__$2);
var G__39534 = cljs.core.first(seq39530__$3);
var seq39530__$4 = cljs.core.next(seq39530__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39531,G__39532,G__39533,G__39534,seq39530__$4);
}));

return null;
})()
;
(mug.track.stdlibm$macros.defparam.cljs$lang$macro = true);

