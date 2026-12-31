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
var vec__22301 = libspec;
var seq__22302 = cljs.core.seq(vec__22301);
var first__22303 = cljs.core.first(seq__22302);
var seq__22302__$1 = cljs.core.next(seq__22302);
var lib = first__22303;
var spec = seq__22302__$1;
var libspec__$1 = vec__22301;
var vec__22304 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22304,(0),null);
var vec__22307 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22304,(1),null);
var seq__22308 = cljs.core.seq(vec__22307);
var first__22309 = cljs.core.first(seq__22308);
var seq__22308__$1 = cljs.core.next(seq__22308);
var _ = first__22309;
var first__22309__$1 = cljs.core.first(seq__22308__$1);
var seq__22308__$2 = cljs.core.next(seq__22308__$1);
var alias = first__22309__$1;
var post_spec = seq__22308__$2;
var post = vec__22307;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__22321 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__22321,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__22321;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__22325 = cljs.core.seq(new_as_aliases);
var chunk__22326 = null;
var count__22327 = (0);
var i__22328 = (0);
while(true){
if((i__22328 < count__22327)){
var vec__22336 = chunk__22326.cljs$core$IIndexed$_nth$arity$2(null,i__22328);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22336,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22336,(1),null);


var G__22398 = seq__22325;
var G__22399 = chunk__22326;
var G__22400 = count__22327;
var G__22401 = (i__22328 + (1));
seq__22325 = G__22398;
chunk__22326 = G__22399;
count__22327 = G__22400;
i__22328 = G__22401;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22325);
if(temp__5825__auto__){
var seq__22325__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22325__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22325__$1);
var G__22402 = cljs.core.chunk_rest(seq__22325__$1);
var G__22403 = c__5694__auto__;
var G__22404 = cljs.core.count(c__5694__auto__);
var G__22405 = (0);
seq__22325 = G__22402;
chunk__22326 = G__22403;
count__22327 = G__22404;
i__22328 = G__22405;
continue;
} else {
var vec__22344 = cljs.core.first(seq__22325__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22344,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22344,(1),null);


var G__22409 = cljs.core.next(seq__22325__$1);
var G__22410 = null;
var G__22411 = (0);
var G__22412 = (0);
seq__22325 = G__22409;
chunk__22326 = G__22410;
count__22327 = G__22411;
i__22328 = G__22412;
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
var G__22350 = arguments.length;
switch (G__22350) {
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
var map__22366 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__22366__$1 = cljs.core.__destructure_map(map__22366);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22366__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22366__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__22367 = ret__$1;
var G__22367__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22367,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__22367);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22367__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__22367__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__22374,p__22375){
var map__22376 = p__22374;
var map__22376__$1 = cljs.core.__destructure_map(map__22376);
var ret__$1 = map__22376__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22376__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__22377 = p__22375;
var seq__22378 = cljs.core.seq(vec__22377);
var first__22379 = cljs.core.first(seq__22378);
var seq__22378__$1 = cljs.core.next(seq__22378);
var spec_key = first__22379;
var libspecs = seq__22378__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__22384 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__22384__$1 = cljs.core.__destructure_map(map__22384);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22384__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22384__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__22386 = ret__$1;
var G__22386__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22386,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__22386);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22386__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__22386__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
