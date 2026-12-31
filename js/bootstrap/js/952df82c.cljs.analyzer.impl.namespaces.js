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
var vec__21765 = libspec;
var seq__21766 = cljs.core.seq(vec__21765);
var first__21767 = cljs.core.first(seq__21766);
var seq__21766__$1 = cljs.core.next(seq__21766);
var lib = first__21767;
var spec = seq__21766__$1;
var libspec__$1 = vec__21765;
var vec__21768 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21768,(0),null);
var vec__21771 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21768,(1),null);
var seq__21772 = cljs.core.seq(vec__21771);
var first__21773 = cljs.core.first(seq__21772);
var seq__21772__$1 = cljs.core.next(seq__21772);
var _ = first__21773;
var first__21773__$1 = cljs.core.first(seq__21772__$1);
var seq__21772__$2 = cljs.core.next(seq__21772__$1);
var alias = first__21773__$1;
var post_spec = seq__21772__$2;
var post = vec__21771;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__21775 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21775,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__21775;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__21776 = cljs.core.seq(new_as_aliases);
var chunk__21777 = null;
var count__21778 = (0);
var i__21779 = (0);
while(true){
if((i__21779 < count__21778)){
var vec__21796 = chunk__21777.cljs$core$IIndexed$_nth$arity$2(null,i__21779);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21796,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21796,(1),null);


var G__21834 = seq__21776;
var G__21835 = chunk__21777;
var G__21836 = count__21778;
var G__21837 = (i__21779 + (1));
seq__21776 = G__21834;
chunk__21777 = G__21835;
count__21778 = G__21836;
i__21779 = G__21837;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21776);
if(temp__5825__auto__){
var seq__21776__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21776__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21776__$1);
var G__21838 = cljs.core.chunk_rest(seq__21776__$1);
var G__21839 = c__5694__auto__;
var G__21840 = cljs.core.count(c__5694__auto__);
var G__21841 = (0);
seq__21776 = G__21838;
chunk__21777 = G__21839;
count__21778 = G__21840;
i__21779 = G__21841;
continue;
} else {
var vec__21799 = cljs.core.first(seq__21776__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21799,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21799,(1),null);


var G__21843 = cljs.core.next(seq__21776__$1);
var G__21844 = null;
var G__21845 = (0);
var G__21846 = (0);
seq__21776 = G__21843;
chunk__21777 = G__21844;
count__21778 = G__21845;
i__21779 = G__21846;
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
var G__21809 = arguments.length;
switch (G__21809) {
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
var map__21810 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__21810__$1 = cljs.core.__destructure_map(map__21810);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21810__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21810__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__21811 = ret__$1;
var G__21811__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21811,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__21811);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21811__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__21811__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__21812,p__21813){
var map__21814 = p__21812;
var map__21814__$1 = cljs.core.__destructure_map(map__21814);
var ret__$1 = map__21814__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21814__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__21815 = p__21813;
var seq__21816 = cljs.core.seq(vec__21815);
var first__21817 = cljs.core.first(seq__21816);
var seq__21816__$1 = cljs.core.next(seq__21816);
var spec_key = first__21817;
var libspecs = seq__21816__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__21819 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__21819__$1 = cljs.core.__destructure_map(map__21819);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21819__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21819__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__21820 = ret__$1;
var G__21820__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21820,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__21820);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__21820__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__21820__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
