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
var vec__21422 = libspec;
var seq__21423 = cljs.core.seq(vec__21422);
var first__21424 = cljs.core.first(seq__21423);
var seq__21423__$1 = cljs.core.next(seq__21423);
var lib = first__21424;
var spec = seq__21423__$1;
var libspec__$1 = vec__21422;
var vec__21425 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21425,(0),null);
var vec__21428 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21425,(1),null);
var seq__21429 = cljs.core.seq(vec__21428);
var first__21430 = cljs.core.first(seq__21429);
var seq__21429__$1 = cljs.core.next(seq__21429);
var _ = first__21430;
var first__21430__$1 = cljs.core.first(seq__21429__$1);
var seq__21429__$2 = cljs.core.next(seq__21429__$1);
var alias = first__21430__$1;
var post_spec = seq__21429__$2;
var post = vec__21428;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__21432 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21432,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__21432;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__21433 = cljs.core.seq(new_as_aliases);
var chunk__21434 = null;
var count__21435 = (0);
var i__21436 = (0);
while(true){
if((i__21436 < count__21435)){
var vec__21443 = chunk__21434.cljs$core$IIndexed$_nth$arity$2(null,i__21436);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21443,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21443,(1),null);


var G__21461 = seq__21433;
var G__21462 = chunk__21434;
var G__21463 = count__21435;
var G__21464 = (i__21436 + (1));
seq__21433 = G__21461;
chunk__21434 = G__21462;
count__21435 = G__21463;
i__21436 = G__21464;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21433);
if(temp__5825__auto__){
var seq__21433__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21433__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21433__$1);
var G__21465 = cljs.core.chunk_rest(seq__21433__$1);
var G__21466 = c__5694__auto__;
var G__21467 = cljs.core.count(c__5694__auto__);
var G__21468 = (0);
seq__21433 = G__21465;
chunk__21434 = G__21466;
count__21435 = G__21467;
i__21436 = G__21468;
continue;
} else {
var vec__21446 = cljs.core.first(seq__21433__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21446,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21446,(1),null);


var G__21469 = cljs.core.next(seq__21433__$1);
var G__21470 = null;
var G__21471 = (0);
var G__21472 = (0);
seq__21433 = G__21469;
chunk__21434 = G__21470;
count__21435 = G__21471;
i__21436 = G__21472;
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
var G__21450 = arguments.length;
switch (G__21450) {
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
var map__21451 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__21451__$1 = cljs.core.__destructure_map(map__21451);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21451__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21451__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__21452 = ret__$1;
var G__21452__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21452,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__21452);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21452__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__21452__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__21453,p__21454){
var map__21455 = p__21453;
var map__21455__$1 = cljs.core.__destructure_map(map__21455);
var ret__$1 = map__21455__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21455__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__21456 = p__21454;
var seq__21457 = cljs.core.seq(vec__21456);
var first__21458 = cljs.core.first(seq__21457);
var seq__21457__$1 = cljs.core.next(seq__21457);
var spec_key = first__21458;
var libspecs = seq__21457__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__21459 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__21459__$1 = cljs.core.__destructure_map(map__21459);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21459__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21459__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__21460 = ret__$1;
var G__21460__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21460,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__21460);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21460__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__21460__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
