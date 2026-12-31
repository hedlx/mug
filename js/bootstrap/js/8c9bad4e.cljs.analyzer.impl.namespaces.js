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
var vec__22666 = libspec;
var seq__22667 = cljs.core.seq(vec__22666);
var first__22668 = cljs.core.first(seq__22667);
var seq__22667__$1 = cljs.core.next(seq__22667);
var lib = first__22668;
var spec = seq__22667__$1;
var libspec__$1 = vec__22666;
var vec__22669 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22669,(0),null);
var vec__22672 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22669,(1),null);
var seq__22673 = cljs.core.seq(vec__22672);
var first__22674 = cljs.core.first(seq__22673);
var seq__22673__$1 = cljs.core.next(seq__22673);
var _ = first__22674;
var first__22674__$1 = cljs.core.first(seq__22673__$1);
var seq__22673__$2 = cljs.core.next(seq__22673__$1);
var alias = first__22674__$1;
var post_spec = seq__22673__$2;
var post = vec__22672;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));

var G__22678 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__22678,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__22678;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__22680 = cljs.core.seq(new_as_aliases);
var chunk__22681 = null;
var count__22682 = (0);
var i__22683 = (0);
while(true){
if((i__22683 < count__22682)){
var vec__22723 = chunk__22681.cljs$core$IIndexed$_nth$arity$2(null,i__22683);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22723,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22723,(1),null);


var G__22743 = seq__22680;
var G__22744 = chunk__22681;
var G__22745 = count__22682;
var G__22746 = (i__22683 + (1));
seq__22680 = G__22743;
chunk__22681 = G__22744;
count__22682 = G__22745;
i__22683 = G__22746;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22680);
if(temp__5825__auto__){
var seq__22680__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22680__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22680__$1);
var G__22748 = cljs.core.chunk_rest(seq__22680__$1);
var G__22749 = c__5694__auto__;
var G__22750 = cljs.core.count(c__5694__auto__);
var G__22751 = (0);
seq__22680 = G__22748;
chunk__22681 = G__22749;
count__22682 = G__22750;
i__22683 = G__22751;
continue;
} else {
var vec__22728 = cljs.core.first(seq__22680__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22728,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22728,(1),null);


var G__22755 = cljs.core.next(seq__22680__$1);
var G__22756 = null;
var G__22757 = (0);
var G__22758 = (0);
seq__22680 = G__22755;
chunk__22681 = G__22756;
count__22682 = G__22757;
i__22683 = G__22758;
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
var G__22732 = arguments.length;
switch (G__22732) {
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
var map__22733 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__22733__$1 = cljs.core.__destructure_map(map__22733);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22733__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22733__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__22734 = ret__$1;
var G__22734__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22734,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__22734);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22734__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__22734__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__22735,p__22736){
var map__22737 = p__22735;
var map__22737__$1 = cljs.core.__destructure_map(map__22737);
var ret__$1 = map__22737__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22737__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__22738 = p__22736;
var seq__22739 = cljs.core.seq(vec__22738);
var first__22740 = cljs.core.first(seq__22739);
var seq__22739__$1 = cljs.core.next(seq__22739);
var spec_key = first__22740;
var libspecs = seq__22739__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__22741 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__22741__$1 = cljs.core.__destructure_map(map__22741);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22741__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22741__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__22742 = ret__$1;
var G__22742__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22742,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__22742);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__22742__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__22742__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});
