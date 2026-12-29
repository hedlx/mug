goog.provide('cljs.analyzer.impl.namespaces');
/**
 * Given a libspec return a map of :as-alias alias, if was present. Return the
 * libspec with :as-alias elided. If the libspec was *only* :as-alias do not
 * return it.
 */
cljs.analyzer.impl.namespaces.check_and_remove_as_alias = (function cljs$analyzer$impl$namespaces$check_and_remove_as_alias(libspec){
if((((libspec instanceof cljs.core.Symbol)) || ((libspec instanceof cljs.core.Keyword)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec], null);
} else {
var vec__21424 = libspec;
var seq__21425 = cljs.core.seq(vec__21424);
var first__21426 = cljs.core.first(seq__21425);
var seq__21425__$1 = cljs.core.next(seq__21425);
var lib = first__21426;
var spec = seq__21425__$1;
var libspec__$1 = vec__21424;
var vec__21427 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21427,(0),null);
var vec__21430 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21427,(1),null);
var seq__21431 = cljs.core.seq(vec__21430);
var first__21432 = cljs.core.first(seq__21431);
var seq__21431__$1 = cljs.core.next(seq__21431);
var _ = first__21432;
var first__21432__$1 = cljs.core.first(seq__21431__$1);
var seq__21431__$2 = cljs.core.next(seq__21431__$1);
var alias = first__21432__$1;
var post_spec = seq__21431__$2;
var post = vec__21430;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__21433 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21433,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__21433;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__21436 = cljs.core.seq(new_as_aliases);
var chunk__21437 = null;
var count__21438 = (0);
var i__21439 = (0);
while(true){
if((i__21439 < count__21438)){
var vec__21446 = chunk__21437.cljs$core$IIndexed$_nth$arity$2(null,i__21439);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21446,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21446,(1),null);


var G__21482 = seq__21436;
var G__21483 = chunk__21437;
var G__21484 = count__21438;
var G__21485 = (i__21439 + (1));
seq__21436 = G__21482;
chunk__21437 = G__21483;
count__21438 = G__21484;
i__21439 = G__21485;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21436);
if(temp__5825__auto__){
var seq__21436__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21436__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21436__$1);
var G__21489 = cljs.core.chunk_rest(seq__21436__$1);
var G__21490 = c__5694__auto__;
var G__21491 = cljs.core.count(c__5694__auto__);
var G__21492 = (0);
seq__21436 = G__21489;
chunk__21437 = G__21490;
count__21438 = G__21491;
i__21439 = G__21492;
continue;
} else {
var vec__21449 = cljs.core.first(seq__21436__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21449,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21449,(1),null);


var G__21493 = cljs.core.next(seq__21436__$1);
var G__21494 = null;
var G__21495 = (0);
var G__21496 = (0);
seq__21436 = G__21493;
chunk__21437 = G__21494;
count__21438 = G__21495;
i__21439 = G__21496;
continue;
}
} else {
return null;
}
}
break;
}
});
/**
 * Given libspecs, elide all :as-alias. Return a map of :libspecs (filtered)
 * and :as-aliases.
 */
cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_libspecs(var_args){
var G__21453 = arguments.length;
switch (G__21453) {
case 1:
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$1 = (function (libspecs){
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2 = (function (libspecs,as_aliases){
var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),as_aliases,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__$1,libspec){
var map__21457 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__21457__$1 = cljs.core.__destructure_map(map__21457);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21457__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21457__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__21458 = ret__$1;
var G__21458__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21458,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__21458);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21458__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__21458__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__21462,p__21463){
var map__21464 = p__21462;
var map__21464__$1 = cljs.core.__destructure_map(map__21464);
var ret__$1 = map__21464__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21464__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__21465 = p__21463;
var seq__21466 = cljs.core.seq(vec__21465);
var first__21467 = cljs.core.first(seq__21466);
var seq__21466__$1 = cljs.core.next(seq__21466);
var spec_key = first__21467;
var libspecs = seq__21466__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__21470 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__21470__$1 = cljs.core.__destructure_map(map__21470);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21470__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21470__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__21471 = ret__$1;
var G__21471__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21471,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__21471);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21471__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__21471__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
