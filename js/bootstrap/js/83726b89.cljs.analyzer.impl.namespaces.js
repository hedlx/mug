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
var vec__21444 = libspec;
var seq__21445 = cljs.core.seq(vec__21444);
var first__21446 = cljs.core.first(seq__21445);
var seq__21445__$1 = cljs.core.next(seq__21445);
var lib = first__21446;
var spec = seq__21445__$1;
var libspec__$1 = vec__21444;
var vec__21447 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21447,(0),null);
var vec__21450 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21447,(1),null);
var seq__21451 = cljs.core.seq(vec__21450);
var first__21452 = cljs.core.first(seq__21451);
var seq__21451__$1 = cljs.core.next(seq__21451);
var _ = first__21452;
var first__21452__$1 = cljs.core.first(seq__21451__$1);
var seq__21451__$2 = cljs.core.next(seq__21451__$1);
var alias = first__21452__$1;
var post_spec = seq__21451__$2;
var post = vec__21450;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__21453 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21453,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__21453;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__21454 = cljs.core.seq(new_as_aliases);
var chunk__21455 = null;
var count__21456 = (0);
var i__21457 = (0);
while(true){
if((i__21457 < count__21456)){
var vec__21472 = chunk__21455.cljs$core$IIndexed$_nth$arity$2(null,i__21457);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21472,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21472,(1),null);


var G__21502 = seq__21454;
var G__21503 = chunk__21455;
var G__21504 = count__21456;
var G__21505 = (i__21457 + (1));
seq__21454 = G__21502;
chunk__21455 = G__21503;
count__21456 = G__21504;
i__21457 = G__21505;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21454);
if(temp__5825__auto__){
var seq__21454__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21454__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21454__$1);
var G__21506 = cljs.core.chunk_rest(seq__21454__$1);
var G__21507 = c__5694__auto__;
var G__21508 = cljs.core.count(c__5694__auto__);
var G__21509 = (0);
seq__21454 = G__21506;
chunk__21455 = G__21507;
count__21456 = G__21508;
i__21457 = G__21509;
continue;
} else {
var vec__21475 = cljs.core.first(seq__21454__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21475,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21475,(1),null);


var G__21510 = cljs.core.next(seq__21454__$1);
var G__21511 = null;
var G__21512 = (0);
var G__21513 = (0);
seq__21454 = G__21510;
chunk__21455 = G__21511;
count__21456 = G__21512;
i__21457 = G__21513;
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
var G__21479 = arguments.length;
switch (G__21479) {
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
var map__21483 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__21483__$1 = cljs.core.__destructure_map(map__21483);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21483__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21483__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__21484 = ret__$1;
var G__21484__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21484,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__21484);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21484__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__21484__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__21485,p__21486){
var map__21487 = p__21485;
var map__21487__$1 = cljs.core.__destructure_map(map__21487);
var ret__$1 = map__21487__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21487__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__21488 = p__21486;
var seq__21489 = cljs.core.seq(vec__21488);
var first__21490 = cljs.core.first(seq__21489);
var seq__21489__$1 = cljs.core.next(seq__21489);
var spec_key = first__21490;
var libspecs = seq__21489__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__21491 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__21491__$1 = cljs.core.__destructure_map(map__21491);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21491__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21491__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__21492 = ret__$1;
var G__21492__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21492,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__21492);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21492__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__21492__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
