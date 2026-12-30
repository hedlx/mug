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
var vec__22546 = libspec;
var seq__22547 = cljs.core.seq(vec__22546);
var first__22548 = cljs.core.first(seq__22547);
var seq__22547__$1 = cljs.core.next(seq__22547);
var lib = first__22548;
var spec = seq__22547__$1;
var libspec__$1 = vec__22546;
var vec__22549 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22549,(0),null);
var vec__22552 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22549,(1),null);
var seq__22554 = cljs.core.seq(vec__22552);
var first__22555 = cljs.core.first(seq__22554);
var seq__22554__$1 = cljs.core.next(seq__22554);
var _ = first__22555;
var first__22555__$1 = cljs.core.first(seq__22554__$1);
var seq__22554__$2 = cljs.core.next(seq__22554__$1);
var alias = first__22555__$1;
var post_spec = seq__22554__$2;
var post = vec__22552;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__22557 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__22557,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__22557;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__22559 = cljs.core.seq(new_as_aliases);
var chunk__22560 = null;
var count__22561 = (0);
var i__22562 = (0);
while(true){
if((i__22562 < count__22561)){
var vec__22575 = chunk__22560.cljs$core$IIndexed$_nth$arity$2(null,i__22562);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22575,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22575,(1),null);


var G__22610 = seq__22559;
var G__22611 = chunk__22560;
var G__22612 = count__22561;
var G__22613 = (i__22562 + (1));
seq__22559 = G__22610;
chunk__22560 = G__22611;
count__22561 = G__22612;
i__22562 = G__22613;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22559);
if(temp__5825__auto__){
var seq__22559__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22559__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22559__$1);
var G__22616 = cljs.core.chunk_rest(seq__22559__$1);
var G__22617 = c__5694__auto__;
var G__22618 = cljs.core.count(c__5694__auto__);
var G__22619 = (0);
seq__22559 = G__22616;
chunk__22560 = G__22617;
count__22561 = G__22618;
i__22562 = G__22619;
continue;
} else {
var vec__22578 = cljs.core.first(seq__22559__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22578,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22578,(1),null);


var G__22620 = cljs.core.next(seq__22559__$1);
var G__22621 = null;
var G__22622 = (0);
var G__22623 = (0);
seq__22559 = G__22620;
chunk__22560 = G__22621;
count__22561 = G__22622;
i__22562 = G__22623;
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
var G__22582 = arguments.length;
switch (G__22582) {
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
var map__22588 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__22588__$1 = cljs.core.__destructure_map(map__22588);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22588__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22588__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__22589 = ret__$1;
var G__22589__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22589,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__22589);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22589__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__22589__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__22590,p__22591){
var map__22592 = p__22590;
var map__22592__$1 = cljs.core.__destructure_map(map__22592);
var ret__$1 = map__22592__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22592__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__22593 = p__22591;
var seq__22594 = cljs.core.seq(vec__22593);
var first__22595 = cljs.core.first(seq__22594);
var seq__22594__$1 = cljs.core.next(seq__22594);
var spec_key = first__22595;
var libspecs = seq__22594__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__22596 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__22596__$1 = cljs.core.__destructure_map(map__22596);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22596__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22596__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__22598 = ret__$1;
var G__22598__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22598,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__22598);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22598__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__22598__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
