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
var vec__21270 = libspec;
var seq__21271 = cljs.core.seq(vec__21270);
var first__21272 = cljs.core.first(seq__21271);
var seq__21271__$1 = cljs.core.next(seq__21271);
var lib = first__21272;
var spec = seq__21271__$1;
var libspec__$1 = vec__21270;
var vec__21273 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21273,(0),null);
var vec__21276 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21273,(1),null);
var seq__21277 = cljs.core.seq(vec__21276);
var first__21278 = cljs.core.first(seq__21277);
var seq__21277__$1 = cljs.core.next(seq__21277);
var _ = first__21278;
var first__21278__$1 = cljs.core.first(seq__21277__$1);
var seq__21277__$2 = cljs.core.next(seq__21277__$1);
var alias = first__21278__$1;
var post_spec = seq__21277__$2;
var post = vec__21276;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__21290 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21290,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__21290;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__21300 = cljs.core.seq(new_as_aliases);
var chunk__21301 = null;
var count__21302 = (0);
var i__21303 = (0);
while(true){
if((i__21303 < count__21302)){
var vec__21316 = chunk__21301.cljs$core$IIndexed$_nth$arity$2(null,i__21303);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21316,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21316,(1),null);


var G__21425 = seq__21300;
var G__21426 = chunk__21301;
var G__21427 = count__21302;
var G__21428 = (i__21303 + (1));
seq__21300 = G__21425;
chunk__21301 = G__21426;
count__21302 = G__21427;
i__21303 = G__21428;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21300);
if(temp__5825__auto__){
var seq__21300__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21300__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21300__$1);
var G__21430 = cljs.core.chunk_rest(seq__21300__$1);
var G__21431 = c__5694__auto__;
var G__21432 = cljs.core.count(c__5694__auto__);
var G__21433 = (0);
seq__21300 = G__21430;
chunk__21301 = G__21431;
count__21302 = G__21432;
i__21303 = G__21433;
continue;
} else {
var vec__21320 = cljs.core.first(seq__21300__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21320,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21320,(1),null);


var G__21435 = cljs.core.next(seq__21300__$1);
var G__21436 = null;
var G__21437 = (0);
var G__21438 = (0);
seq__21300 = G__21435;
chunk__21301 = G__21436;
count__21302 = G__21437;
i__21303 = G__21438;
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
var G__21339 = arguments.length;
switch (G__21339) {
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
var map__21352 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__21352__$1 = cljs.core.__destructure_map(map__21352);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21352__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21352__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__21360 = ret__$1;
var G__21360__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21360,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__21360);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21360__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__21360__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__21370,p__21371){
var map__21372 = p__21370;
var map__21372__$1 = cljs.core.__destructure_map(map__21372);
var ret__$1 = map__21372__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21372__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__21373 = p__21371;
var seq__21374 = cljs.core.seq(vec__21373);
var first__21375 = cljs.core.first(seq__21374);
var seq__21374__$1 = cljs.core.next(seq__21374);
var spec_key = first__21375;
var libspecs = seq__21374__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__21378 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__21378__$1 = cljs.core.__destructure_map(map__21378);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21378__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21378__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__21379 = ret__$1;
var G__21379__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21379,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__21379);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21379__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__21379__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
