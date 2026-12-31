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
var vec__21829 = libspec;
var seq__21830 = cljs.core.seq(vec__21829);
var first__21831 = cljs.core.first(seq__21830);
var seq__21830__$1 = cljs.core.next(seq__21830);
var lib = first__21831;
var spec = seq__21830__$1;
var libspec__$1 = vec__21829;
var vec__21832 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21832,(0),null);
var vec__21835 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21832,(1),null);
var seq__21836 = cljs.core.seq(vec__21835);
var first__21837 = cljs.core.first(seq__21836);
var seq__21836__$1 = cljs.core.next(seq__21836);
var _ = first__21837;
var first__21837__$1 = cljs.core.first(seq__21836__$1);
var seq__21836__$2 = cljs.core.next(seq__21836__$1);
var alias = first__21837__$1;
var post_spec = seq__21836__$2;
var post = vec__21835;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__21842 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21842,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__21842;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__21843 = cljs.core.seq(new_as_aliases);
var chunk__21844 = null;
var count__21845 = (0);
var i__21846 = (0);
while(true){
if((i__21846 < count__21845)){
var vec__21859 = chunk__21844.cljs$core$IIndexed$_nth$arity$2(null,i__21846);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21859,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21859,(1),null);


var G__21902 = seq__21843;
var G__21903 = chunk__21844;
var G__21904 = count__21845;
var G__21905 = (i__21846 + (1));
seq__21843 = G__21902;
chunk__21844 = G__21903;
count__21845 = G__21904;
i__21846 = G__21905;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21843);
if(temp__5825__auto__){
var seq__21843__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21843__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21843__$1);
var G__21909 = cljs.core.chunk_rest(seq__21843__$1);
var G__21910 = c__5694__auto__;
var G__21911 = cljs.core.count(c__5694__auto__);
var G__21912 = (0);
seq__21843 = G__21909;
chunk__21844 = G__21910;
count__21845 = G__21911;
i__21846 = G__21912;
continue;
} else {
var vec__21864 = cljs.core.first(seq__21843__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21864,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21864,(1),null);


var G__21913 = cljs.core.next(seq__21843__$1);
var G__21914 = null;
var G__21915 = (0);
var G__21916 = (0);
seq__21843 = G__21913;
chunk__21844 = G__21914;
count__21845 = G__21915;
i__21846 = G__21916;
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
var G__21869 = arguments.length;
switch (G__21869) {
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
var map__21873 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__21873__$1 = cljs.core.__destructure_map(map__21873);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21873__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21873__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__21874 = ret__$1;
var G__21874__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21874,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__21874);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21874__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__21874__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__21876,p__21877){
var map__21878 = p__21876;
var map__21878__$1 = cljs.core.__destructure_map(map__21878);
var ret__$1 = map__21878__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21878__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__21879 = p__21877;
var seq__21880 = cljs.core.seq(vec__21879);
var first__21881 = cljs.core.first(seq__21880);
var seq__21880__$1 = cljs.core.next(seq__21880);
var spec_key = first__21881;
var libspecs = seq__21880__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__21884 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__21884__$1 = cljs.core.__destructure_map(map__21884);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21884__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21884__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__21891 = ret__$1;
var G__21891__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21891,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__21891);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21891__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__21891__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
