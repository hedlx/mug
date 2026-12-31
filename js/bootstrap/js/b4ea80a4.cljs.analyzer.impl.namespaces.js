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
var vec__22487 = libspec;
var seq__22488 = cljs.core.seq(vec__22487);
var first__22489 = cljs.core.first(seq__22488);
var seq__22488__$1 = cljs.core.next(seq__22488);
var lib = first__22489;
var spec = seq__22488__$1;
var libspec__$1 = vec__22487;
var vec__22490 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22490,(0),null);
var vec__22493 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22490,(1),null);
var seq__22494 = cljs.core.seq(vec__22493);
var first__22495 = cljs.core.first(seq__22494);
var seq__22494__$1 = cljs.core.next(seq__22494);
var _ = first__22495;
var first__22495__$1 = cljs.core.first(seq__22494__$1);
var seq__22494__$2 = cljs.core.next(seq__22494__$1);
var alias = first__22495__$1;
var post_spec = seq__22494__$2;
var post = vec__22493;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__22496 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__22496,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__22496;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__22497 = cljs.core.seq(new_as_aliases);
var chunk__22498 = null;
var count__22499 = (0);
var i__22500 = (0);
while(true){
if((i__22500 < count__22499)){
var vec__22530 = chunk__22498.cljs$core$IIndexed$_nth$arity$2(null,i__22500);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22530,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22530,(1),null);


var G__22584 = seq__22497;
var G__22585 = chunk__22498;
var G__22586 = count__22499;
var G__22587 = (i__22500 + (1));
seq__22497 = G__22584;
chunk__22498 = G__22585;
count__22499 = G__22586;
i__22500 = G__22587;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22497);
if(temp__5825__auto__){
var seq__22497__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22497__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22497__$1);
var G__22588 = cljs.core.chunk_rest(seq__22497__$1);
var G__22589 = c__5694__auto__;
var G__22590 = cljs.core.count(c__5694__auto__);
var G__22591 = (0);
seq__22497 = G__22588;
chunk__22498 = G__22589;
count__22499 = G__22590;
i__22500 = G__22591;
continue;
} else {
var vec__22536 = cljs.core.first(seq__22497__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22536,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22536,(1),null);


var G__22595 = cljs.core.next(seq__22497__$1);
var G__22596 = null;
var G__22597 = (0);
var G__22598 = (0);
seq__22497 = G__22595;
chunk__22498 = G__22596;
count__22499 = G__22597;
i__22500 = G__22598;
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
var G__22540 = arguments.length;
switch (G__22540) {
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
var map__22545 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__22545__$1 = cljs.core.__destructure_map(map__22545);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22545__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22545__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__22546 = ret__$1;
var G__22546__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22546,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__22546);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22546__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__22546__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__22568,p__22569){
var map__22570 = p__22568;
var map__22570__$1 = cljs.core.__destructure_map(map__22570);
var ret__$1 = map__22570__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22570__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__22571 = p__22569;
var seq__22572 = cljs.core.seq(vec__22571);
var first__22573 = cljs.core.first(seq__22572);
var seq__22572__$1 = cljs.core.next(seq__22572);
var spec_key = first__22573;
var libspecs = seq__22572__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__22582 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__22582__$1 = cljs.core.__destructure_map(map__22582);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22582__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22582__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__22583 = ret__$1;
var G__22583__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22583,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__22583);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22583__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__22583__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
