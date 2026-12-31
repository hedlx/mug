goog.provide('cljs.compiler');
cljs.compiler.js_reserved = cljs.analyzer.js_reserved;
cljs.compiler.es5_GT__EQ_ = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$1(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1((function (lang){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(cljs.core.name(lang),/^ecmascript/,"es"))], null);
}))),new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ecmascript5","ecmascript5",342717552),new cljs.core.Keyword(null,"ecmascript5-strict","ecmascript5-strict",888234811),new cljs.core.Keyword(null,"ecmascript6","ecmascript6",723864898),new cljs.core.Keyword(null,"ecmascript6-strict","ecmascript6-strict",-786049555),new cljs.core.Keyword(null,"ecmascript-2015","ecmascript-2015",-902254444),new cljs.core.Keyword(null,"ecmascript6-typed","ecmascript6-typed",-1978203054),new cljs.core.Keyword(null,"ecmascript-2016","ecmascript-2016",471574729),new cljs.core.Keyword(null,"ecmascript-2017","ecmascript-2017",620145058),new cljs.core.Keyword(null,"ecmascript-2018","ecmascript-2018",-811131980),new cljs.core.Keyword(null,"ecmascript-2019","ecmascript-2019",-1872209910),new cljs.core.Keyword(null,"ecmascript-2020","ecmascript-2020",1452286525),new cljs.core.Keyword(null,"ecmascript-2021","ecmascript-2021",-724420359),new cljs.core.Keyword(null,"ecmascript-next","ecmascript-next",-1935155962)], null));
cljs.compiler._STAR_recompiled_STAR_ = null;
cljs.compiler._STAR_inputs_STAR_ = null;
cljs.compiler._STAR_source_map_data_STAR_ = null;
cljs.compiler._STAR_source_map_data_gen_col_STAR_ = null;
cljs.compiler._STAR_lexical_renames_STAR_ = cljs.core.PersistentArrayMap.EMPTY;
cljs.compiler.cljs_reserved_file_names = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["deps.cljs",null], null), null);
/**
 * Gets the part up to the first `.` of a namespace.
 * Returns the empty string for nil.
 * Returns the entire string if no `.` in namespace
 */
cljs.compiler.get_first_ns_segment = (function cljs$compiler$get_first_ns_segment(ns){
var ns__$1 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns));
var idx = ns__$1.indexOf(".");
if(((-1) === idx)){
return ns__$1;
} else {
return cljs.core.subs.cljs$core$IFn$_invoke$arity$3(ns__$1,(0),idx);
}
});
cljs.compiler.find_ns_starts_with = (function cljs$compiler$find_ns_starts_with(needle){
return cljs.core.reduce_kv((function (xs,ns,_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(needle,cljs.compiler.get_first_ns_segment(ns))){
return cljs.core.reduced(needle);
} else {
return null;
}
}),null,new cljs.core.Keyword("cljs.analyzer","namespaces","cljs.analyzer/namespaces",-260788927).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
});
cljs.compiler.shadow_depth = (function cljs$compiler$shadow_depth(s){
var map__25640 = s;
var map__25640__$1 = cljs.core.__destructure_map(map__25640);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25640__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25640__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25642 = info;
var map__25643 = G__25642;
var map__25643__$1 = cljs.core.__destructure_map(map__25643);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25643__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25642__$1 = G__25642;
while(true){
var d__$2 = d__$1;
var map__25645 = G__25642__$1;
var map__25645__$1 = cljs.core.__destructure_map(map__25645);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25645__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26429 = (d__$2 + (1));
var G__26430 = shadow__$1;
d__$1 = G__26429;
G__25642__$1 = G__26430;
continue;
} else {
if(cljs.core.truth_(cljs.compiler.find_ns_starts_with.call(null,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name))))){
return (d__$2 + (1));
} else {
return d__$2;

}
}
break;
}
});
cljs.compiler.hash_scope = (function cljs$compiler$hash_scope(s){
return cljs.core.hash_combine(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(s).cljs$core$IHash$_hash$arity$1(null),cljs.compiler.shadow_depth(s));
});
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25646){
var map__25647 = p__25646;
var map__25647__$1 = cljs.core.__destructure_map(map__25647);
var name_var = map__25647__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25648 = info;
var map__25648__$1 = cljs.core.__destructure_map(map__25648);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25650 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25650) : cljs.compiler.munge.call(null,G__25650));
})());
});
cljs.compiler.munge_reserved = (function cljs$compiler$munge_reserved(reserved){
return (function (s){
if((!((cljs.core.get.cljs$core$IFn$_invoke$arity$2(reserved,s) == null)))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(s)+"$");
} else {
return s;
}
});
});
cljs.compiler.munge = (function cljs$compiler$munge(var_args){
var G__25654 = arguments.length;
switch (G__25654) {
case 1:
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 = (function (s){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(s,cljs.compiler.js_reserved);
}));

(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2 = (function (s,reserved){
if(cljs.analyzer.impl.cljs_map_QMARK_(s)){
var name_var = s;
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(name_var);
var field = new cljs.core.Keyword(null,"field","field",-1302436500).cljs$core$IFn$_invoke$arity$1(name_var);
var info = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(name_var);
if((!((new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531).cljs$core$IFn$_invoke$arity$1(info) == null)))){
return cljs.compiler.fn_self_name(s);
} else {
var depth = cljs.compiler.shadow_depth(s);
var code = cljs.compiler.hash_scope(s);
var renamed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,code);
var name__$1 = ((field === true)?(""+"self__."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)):(((!((renamed == null))))?renamed:name
));
var munged_name = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(name__$1,reserved);
if(((field === true) || ((depth === (0))))){
return munged_name;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(munged_name)+"__$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(depth)));
}
}
} else {
var ss = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(s)),"..","_DOT__DOT_");
var ss__$1 = clojure.string.replace(ss,(new RegExp("\\/(.)")),".$1");
var rf = cljs.compiler.munge_reserved(reserved);
var ss__$2 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(rf,clojure.string.split.cljs$core$IFn$_invoke$arity$2(ss__$1,/\./));
var ss__$3 = clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",ss__$2);
var ms = cljs.core.munge_str(ss__$3);
if((s instanceof cljs.core.Symbol)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(ms);
} else {
return ms;
}
}
}));

(cljs.compiler.munge.cljs$lang$maxFixedArity = 2);

cljs.compiler.comma_sep = (function cljs$compiler$comma_sep(xs){
return cljs.core.interpose.cljs$core$IFn$_invoke$arity$2(",",xs);
});
cljs.compiler.escape_char = (function cljs$compiler$escape_char(c){
var cp = goog.string.hashCode(c);
var G__25659 = cp;
switch (G__25659) {
case (34):
return "\\\"";

break;
case (92):
return "\\\\";

break;
case (8):
return "\\b";

break;
case (12):
return "\\f";

break;
case (10):
return "\\n";

break;
case (13):
return "\\r";

break;
case (9):
return "\\t";

break;
default:
if(((((31) < cp)) && ((cp < (127))))){
return c;
} else {
var unpadded = cp.toString((16));
var pad = cljs.core.subs.cljs$core$IFn$_invoke$arity$2("0000",unpadded.length);
return (""+"\\u"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pad)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(unpadded));
}

}
});
cljs.compiler.escape_string = (function cljs$compiler$escape_string(s){
var sb = (new goog.string.StringBuffer());
var seq__25674_26434 = cljs.core.seq(s);
var chunk__25675_26435 = null;
var count__25676_26436 = (0);
var i__25677_26437 = (0);
while(true){
if((i__25677_26437 < count__25676_26436)){
var c_26438 = chunk__25675_26435.cljs$core$IIndexed$_nth$arity$2(null,i__25677_26437);
sb.append(cljs.compiler.escape_char(c_26438));


var G__26439 = seq__25674_26434;
var G__26440 = chunk__25675_26435;
var G__26441 = count__25676_26436;
var G__26442 = (i__25677_26437 + (1));
seq__25674_26434 = G__26439;
chunk__25675_26435 = G__26440;
count__25676_26436 = G__26441;
i__25677_26437 = G__26442;
continue;
} else {
var temp__5825__auto___26444 = cljs.core.seq(seq__25674_26434);
if(temp__5825__auto___26444){
var seq__25674_26445__$1 = temp__5825__auto___26444;
if(cljs.core.chunked_seq_QMARK_(seq__25674_26445__$1)){
var c__5694__auto___26452 = cljs.core.chunk_first(seq__25674_26445__$1);
var G__26453 = cljs.core.chunk_rest(seq__25674_26445__$1);
var G__26454 = c__5694__auto___26452;
var G__26455 = cljs.core.count(c__5694__auto___26452);
var G__26456 = (0);
seq__25674_26434 = G__26453;
chunk__25675_26435 = G__26454;
count__25676_26436 = G__26455;
i__25677_26437 = G__26456;
continue;
} else {
var c_26457 = cljs.core.first(seq__25674_26445__$1);
sb.append(cljs.compiler.escape_char(c_26457));


var G__26459 = cljs.core.next(seq__25674_26445__$1);
var G__26460 = null;
var G__26461 = (0);
var G__26462 = (0);
seq__25674_26434 = G__26459;
chunk__25675_26435 = G__26460;
count__25676_26436 = G__26461;
i__25677_26437 = G__26462;
continue;
}
} else {
}
}
break;
}

return sb.toString();
});
cljs.compiler.wrap_in_double_quotes = (function cljs$compiler$wrap_in_double_quotes(x){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\"")+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\""));
});
cljs.compiler.emit_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25678 = cljs.core.get_global_hierarchy;
return (fexpr__25678.cljs$core$IFn$_invoke$arity$0 ? fexpr__25678.cljs$core$IFn$_invoke$arity$0() : fexpr__25678.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25679_26463 = ast;
var map__25679_26464__$1 = cljs.core.__destructure_map(map__25679_26463);
var env_26465 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25679_26464__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26465))){
var map__25680_26466 = env_26465;
var map__25680_26467__$1 = cljs.core.__destructure_map(map__25680_26466);
var line_26468 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25680_26467__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26469 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25680_26467__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25681 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25683 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25682 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25682.cljs$core$IFn$_invoke$arity$1 ? fexpr__25682.cljs$core$IFn$_invoke$arity$1(G__25683) : fexpr__25682.call(null,G__25683));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25681,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25681;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26468 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26469)?(column_26469 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(column__$1,minfo);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
}));
} else {
}
} else {
}

return cljs.compiler.emit_STAR_.cljs$core$IFn$_invoke$arity$1(ast);
});
cljs.compiler.emits = (function cljs$compiler$emits(var_args){
var G__25692 = arguments.length;
switch (G__25692) {
case 0:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___26475 = arguments.length;
var i__5898__auto___26476 = (0);
while(true){
if((i__5898__auto___26476 < len__5897__auto___26475)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26476]));

var G__26477 = (i__5898__auto___26476 + (1));
i__5898__auto___26476 = G__26477;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((5) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((5)),(0),null)):null);
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),argseq__5923__auto__);

}
});

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$0 = (function (){
return null;
}));

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1 = (function (a){
if((a == null)){
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(a)){
cljs.compiler.emit(a);
} else {
if(cljs.analyzer.impl.cljs_seq_QMARK_(a)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.compiler.emits,a);
} else {
if(typeof a === 'function'){
(a.cljs$core$IFn$_invoke$arity$0 ? a.cljs$core$IFn$_invoke$arity$0() : a.call(null));
} else {
var s_26478 = (function (){var G__25693 = a;
if((!(typeof a === 'string'))){
return G__25693.toString();
} else {
return G__25693;
}
})();
var temp__5829__auto___26479 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26479 == null)){
} else {
var sm_data_26480 = temp__5829__auto___26479;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26480,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25684_SHARP_){
return (p1__25684_SHARP_ + s_26478.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26478], 0));

}
}
}
}

return null;
}));

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);
}));

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);
}));

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);
}));

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);
}));

(cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic = (function (a,b,c,d,e,xs){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);

var seq__25695 = cljs.core.seq(xs);
var chunk__25696 = null;
var count__25697 = (0);
var i__25698 = (0);
while(true){
if((i__25698 < count__25697)){
var x = chunk__25696.cljs$core$IIndexed$_nth$arity$2(null,i__25698);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26481 = seq__25695;
var G__26482 = chunk__25696;
var G__26483 = count__25697;
var G__26484 = (i__25698 + (1));
seq__25695 = G__26481;
chunk__25696 = G__26482;
count__25697 = G__26483;
i__25698 = G__26484;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25695);
if(temp__5825__auto__){
var seq__25695__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25695__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25695__$1);
var G__26485 = cljs.core.chunk_rest(seq__25695__$1);
var G__26486 = c__5694__auto__;
var G__26487 = cljs.core.count(c__5694__auto__);
var G__26488 = (0);
seq__25695 = G__26485;
chunk__25696 = G__26486;
count__25697 = G__26487;
i__25698 = G__26488;
continue;
} else {
var x = cljs.core.first(seq__25695__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26489 = cljs.core.next(seq__25695__$1);
var G__26490 = null;
var G__26491 = (0);
var G__26492 = (0);
seq__25695 = G__26489;
chunk__25696 = G__26490;
count__25697 = G__26491;
i__25698 = G__26492;
continue;
}
} else {
return null;
}
}
break;
}
}));

/** @this {Function} */
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25686){
var G__25687 = cljs.core.first(seq25686);
var seq25686__$1 = cljs.core.next(seq25686);
var G__25688 = cljs.core.first(seq25686__$1);
var seq25686__$2 = cljs.core.next(seq25686__$1);
var G__25689 = cljs.core.first(seq25686__$2);
var seq25686__$3 = cljs.core.next(seq25686__$2);
var G__25690 = cljs.core.first(seq25686__$3);
var seq25686__$4 = cljs.core.next(seq25686__$3);
var G__25691 = cljs.core.first(seq25686__$4);
var seq25686__$5 = cljs.core.next(seq25686__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25687,G__25688,G__25689,G__25690,G__25691,seq25686__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25700){
var map__25701 = p__25700;
var map__25701__$1 = cljs.core.__destructure_map(map__25701);
var m = map__25701__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25701__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25710 = arguments.length;
switch (G__25710) {
case 0:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___26495 = arguments.length;
var i__5898__auto___26496 = (0);
while(true){
if((i__5898__auto___26496 < len__5897__auto___26495)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26496]));

var G__26497 = (i__5898__auto___26496 + (1));
i__5898__auto___26496 = G__26497;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((5) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((5)),(0),null)):null);
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),argseq__5923__auto__);

}
});

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.compiler._emitln();
}));

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1 = (function (a){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

return cljs.compiler._emitln();
}));

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

return cljs.compiler._emitln();
}));

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

return cljs.compiler._emitln();
}));

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

return cljs.compiler._emitln();
}));

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);

return cljs.compiler._emitln();
}));

(cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic = (function (a,b,c,d,e,xs){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);

var seq__25711_26500 = cljs.core.seq(xs);
var chunk__25712_26501 = null;
var count__25713_26502 = (0);
var i__25714_26503 = (0);
while(true){
if((i__25714_26503 < count__25713_26502)){
var x_26504 = chunk__25712_26501.cljs$core$IIndexed$_nth$arity$2(null,i__25714_26503);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26504);


var G__26505 = seq__25711_26500;
var G__26506 = chunk__25712_26501;
var G__26507 = count__25713_26502;
var G__26508 = (i__25714_26503 + (1));
seq__25711_26500 = G__26505;
chunk__25712_26501 = G__26506;
count__25713_26502 = G__26507;
i__25714_26503 = G__26508;
continue;
} else {
var temp__5825__auto___26509 = cljs.core.seq(seq__25711_26500);
if(temp__5825__auto___26509){
var seq__25711_26510__$1 = temp__5825__auto___26509;
if(cljs.core.chunked_seq_QMARK_(seq__25711_26510__$1)){
var c__5694__auto___26511 = cljs.core.chunk_first(seq__25711_26510__$1);
var G__26512 = cljs.core.chunk_rest(seq__25711_26510__$1);
var G__26513 = c__5694__auto___26511;
var G__26514 = cljs.core.count(c__5694__auto___26511);
var G__26515 = (0);
seq__25711_26500 = G__26512;
chunk__25712_26501 = G__26513;
count__25713_26502 = G__26514;
i__25714_26503 = G__26515;
continue;
} else {
var x_26516 = cljs.core.first(seq__25711_26510__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26516);


var G__26517 = cljs.core.next(seq__25711_26510__$1);
var G__26518 = null;
var G__26519 = (0);
var G__26520 = (0);
seq__25711_26500 = G__26517;
chunk__25712_26501 = G__26518;
count__25713_26502 = G__26519;
i__25714_26503 = G__26520;
continue;
}
} else {
}
}
break;
}

return cljs.compiler._emitln();
}));

/** @this {Function} */
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25704){
var G__25705 = cljs.core.first(seq25704);
var seq25704__$1 = cljs.core.next(seq25704);
var G__25706 = cljs.core.first(seq25704__$1);
var seq25704__$2 = cljs.core.next(seq25704__$1);
var G__25707 = cljs.core.first(seq25704__$2);
var seq25704__$3 = cljs.core.next(seq25704__$2);
var G__25708 = cljs.core.first(seq25704__$3);
var seq25704__$4 = cljs.core.next(seq25704__$3);
var G__25709 = cljs.core.first(seq25704__$4);
var seq25704__$5 = cljs.core.next(seq25704__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25705,G__25706,G__25707,G__25708,G__25709,seq25704__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25715_26527 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25716_26528 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25717_26529 = true;
var _STAR_print_fn_STAR__temp_val__25718_26530 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25717_26529);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25718_26530);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25716_26528);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25715_26527);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25719 = cljs.core.get_global_hierarchy;
return (fexpr__25719.cljs$core$IFn$_invoke$arity$0 ? fexpr__25719.cljs$core$IFn$_invoke$arity$0() : fexpr__25719.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit-constant*"),cljs.core.type,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();









cljs.compiler.all_distinct_QMARK_ = (function cljs$compiler$all_distinct_QMARK_(xs){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.distinct_QMARK_,xs);
});
cljs.compiler.emit_constant_no_meta = (function cljs$compiler$emit_constant_no_meta(x){
if(cljs.analyzer.impl.cljs_seq_QMARK_(x)){
return (cljs.compiler.emit_list.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_list.cljs$core$IFn$_invoke$arity$2(x,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_list.call(null,x,cljs.compiler.emit_constants_comma_sep));
} else {
if(cljs.core.record_QMARK_(x)){
var vec__25724 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25724,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25724,(1),null);
var G__25727 = ns;
var G__25728 = name;
var G__25729 = (function (){
var G__25730 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25730) : cljs.compiler.emit_constant.call(null,G__25730));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25727,G__25728,G__25729) : cljs.compiler.emit_record_value.call(null,G__25727,G__25728,G__25729));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25731 = cljs.core.keys(x);
var G__25732 = cljs.core.vals(x);
var G__25733 = cljs.compiler.emit_constants_comma_sep;
var G__25734 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25731,G__25732,G__25733,G__25734) : cljs.compiler.emit_map.call(null,G__25731,G__25732,G__25733,G__25734));
} else {
if(cljs.analyzer.impl.cljs_vector_QMARK_(x)){
return (cljs.compiler.emit_vector.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_vector.cljs$core$IFn$_invoke$arity$2(x,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_vector.call(null,x,cljs.compiler.emit_constants_comma_sep));
} else {
if(cljs.analyzer.impl.cljs_set_QMARK_(x)){
return (cljs.compiler.emit_set.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_set.cljs$core$IFn$_invoke$arity$3(x,cljs.compiler.emit_constants_comma_sep,cljs.compiler.all_distinct_QMARK_) : cljs.compiler.emit_set.call(null,x,cljs.compiler.emit_constants_comma_sep,cljs.compiler.all_distinct_QMARK_));
} else {
return cljs.compiler.emit_constant_STAR_.cljs$core$IFn$_invoke$arity$1(x);

}
}
}
}
}
});
cljs.compiler.emit_constant = (function cljs$compiler$emit_constant(v){
var m = cljs.analyzer.elide_irrelevant_meta(cljs.core.meta(v));
if((!((cljs.core.seq(m) == null)))){
var G__25735 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25736 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25735,G__25736) : cljs.compiler.emit_with_meta.call(null,G__25735,G__25736));
} else {
return cljs.compiler.emit_constant_no_meta(v);
}
});
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (x){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"failed compiling constant: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+"; "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.type(x)], 0)))+" is not a valid ClojureScript constant."),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"constant","constant",-379609303),x,new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.type(x),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),new cljs.core.Keyword(null,"compilation","compilation",-1328774561)], null));
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,null,(function (x){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("null");
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,Number,(function (x){
if(cljs.core.truth_(isNaN(x))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("NaN");
} else {
if(cljs.core.not(isFinite(x))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1((((x > (0)))?"Infinity":"-Infinity"));
} else {
if((((x === (0))) && ((((1) / x) < (0))))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("(-0)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(",x,")");

}
}
}
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,String,(function (x){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.wrap_in_double_quotes(cljs.compiler.escape_string(x)));
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,Boolean,(function (x){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(x)?"true":"false"));
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,RegExp,(function (x){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("(new RegExp(\"\"))");
} else {
var vec__25738 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25738,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25738,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25738,(2),null);
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(pattern);
}
}));
cljs.compiler.emits_keyword = (function cljs$compiler$emits_keyword(kw){
var ns = cljs.core.namespace(kw);
var name = cljs.core.name(kw);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("new cljs.core.Keyword(");

cljs.compiler.emit_constant(ns);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(name);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant((cljs.core.truth_(ns)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)):name));

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(cljs.core.hash(kw));

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(")");
});
cljs.compiler.emits_symbol = (function cljs$compiler$emits_symbol(sym){
var ns = cljs.core.namespace(sym);
var name = cljs.core.name(sym);
var symstr = (((!((ns == null))))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)):name);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("new cljs.core.Symbol(");

cljs.compiler.emit_constant(ns);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(name);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(symstr);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(cljs.core.hash(sym));

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(null);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(")");
});
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.Keyword,(function (x){
var temp__5823__auto__ = (function (){var and__5160__auto__ = new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
if(cljs.core.truth_(and__5160__auto__)){
var G__25741 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25741) : x.call(null,G__25741));
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var value = temp__5823__auto__;
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2("cljs.core.",value);
} else {
return cljs.compiler.emits_keyword(x);
}
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.Symbol,(function (x){
var temp__5823__auto__ = (function (){var and__5160__auto__ = new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
if(cljs.core.truth_(and__5160__auto__)){
var G__25742 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25742) : x.call(null,G__25742));
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var value = temp__5823__auto__;
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2("cljs.core.",value);
} else {
return cljs.compiler.emits_symbol(x);
}
}));
cljs.compiler.emit_constants_comma_sep = (function cljs$compiler$emit_constants_comma_sep(cs){
return (function (){
return cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (i,m){
if(cljs.core.even_QMARK_(i)){
return cljs.compiler.emit_constant(m);
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(m);
}
}),cljs.compiler.comma_sep(cs)));
});
});
cljs.compiler.array_map_threshold = (8);
cljs.compiler.emit_inst = (function cljs$compiler$emit_inst(inst_ms){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("new Date(",inst_ms,")");
});
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,Date,(function (date){
return cljs.compiler.emit_inst(date.getTime());
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.UUID,(function (uuid){
var uuid_str = uuid.toString();
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.UUID(\"",uuid_str,"\", ",cljs.core.hash(uuid_str),")");
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.tagged_literals.JSValue,(function (v){
var items = v.val;
if(cljs.core.map_QMARK_(items)){
var G__25750 = items;
var G__25751 = (function (p1__25748_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25748_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25750,G__25751) : cljs.compiler.emit_js_object.call(null,G__25750,G__25751));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25753){
var map__25754 = p__25753;
var map__25754__$1 = cljs.core.__destructure_map(map__25754);
var ast = map__25754__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25754__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25754__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25754__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25755 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25755__$1 = cljs.core.__destructure_map(map__25755);
var cenv = map__25755__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25755__$1,new cljs.core.Keyword(null,"options","options",99638489));
var var_name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info);
var info__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),"js"))?(function (){var js_module_name = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-module-index","js-module-index",2072061931),cljs.core.name(var_name),new cljs.core.Keyword(null,"name","name",1843675177)], null));
var or__5162__auto__ = js_module_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})():info);
if(cljs.core.truth_(new cljs.core.Keyword(null,"binding-form?","binding-form?",1728940169).cljs$core$IFn$_invoke$arity$1(ast))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ast));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var reserved = (function (){var G__25756 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25757 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25757) : cljs.compiler.es5_GT__EQ_.call(null,G__25757));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25756,cljs.analyzer.es5_allowed);
} else {
return G__25756;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25758 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25758,reserved);
} else {
return G__25758;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25760_26545 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25760_26546__$1 = (((G__25760_26545 instanceof cljs.core.Keyword))?G__25760_26545.fqn:null);
switch (G__25760_26546__$1) {
case "commonjs":
if(cljs.core.truth_(cljs.core.namespace(var_name))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),reserved),"[\"default\"].",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.name(var_name),reserved));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.name(var_name),reserved),"[\"default\"]");
}

break;
case "es6":
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("default",cljs.core.name(var_name));
} else {
return and__5160__auto__;
}
})())){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),reserved),"[\"default\"]");
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(info__$2);
}

break;
default:
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(info__$2);

}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"var","var",-769682797),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"binding","binding",539932593),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"local","local",-1497766724),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25761){
var map__25762 = p__25761;
var map__25762__$1 = cljs.core.__destructure_map(map__25762);
var arg = map__25762__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25763 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25763__$1 = cljs.core.__destructure_map(map__25763);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25763__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("new cljs.core.Var(function(){return ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),";},",sym,",",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([meta,")"], 0));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_with_meta = (function cljs$compiler$emit_with_meta(expr,meta){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.with_meta(",expr,",",meta,")");
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25764){
var map__25765 = p__25764;
var map__25765__$1 = cljs.core.__destructure_map(map__25765);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25765__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25765__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25765__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_with_meta(expr,meta);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.distinct_keys_QMARK_ = (function cljs$compiler$distinct_keys_QMARK_(keys){
var keys__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.unwrap_quote,keys);
return ((cljs.core.every_QMARK_((function (p1__25766_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25766_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),keys__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,keys__$1)),cljs.core.count(keys__$1))));
});
cljs.compiler.obj_map_key = (function cljs$compiler$obj_map_key(x){
if((x instanceof cljs.core.Keyword)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\"")+"\\uFDD0"+cljs.core.str.cljs$core$IFn$_invoke$arity$1("'")+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(cljs.core.namespace(x))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(x))+"/"):""))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(x))+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\""));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\"")+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\""));
}
});
cljs.compiler.emit_obj_map = (function cljs$compiler$emit_obj_map(str_keys,vals,comma_sep,distinct_keys_QMARK_){
if((cljs.core.count(str_keys) === (0))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.ObjMap.EMPTY");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25768 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25768) : comma_sep.call(null,G__25768));
})(),"})");
}
});
cljs.compiler.emit_lite_map = (function cljs$compiler$emit_lite_map(keys,vals,comma_sep,distinct_keys_QMARK_){
if((cljs.core.count(keys) === (0))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.HashMapLite.EMPTY");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.HashMapLite.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"], [",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");
}
});
cljs.compiler.emit_map = (function cljs$compiler$emit_map(keys,vals,comma_sep,distinct_keys_QMARK_){
if((cljs.core.count(keys) === (0))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentArrayMap.EMPTY");
} else {
if((cljs.core.count(keys) <= cljs.compiler.array_map_threshold)){
if(cljs.core.truth_((distinct_keys_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_keys_QMARK_.cljs$core$IFn$_invoke$arity$1(keys) : distinct_keys_QMARK_.call(null,keys)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25769 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25769) : comma_sep.call(null,G__25769));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25770 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25770) : comma_sep.call(null,G__25770));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25772){
var map__25773 = p__25772;
var map__25773__$1 = cljs.core.__destructure_map(map__25773);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26558 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25771_SHARP_){
return ((typeof p1__25771_SHARP_ === 'string') || ((p1__25771_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26558)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26558),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
} else {
cljs.compiler.emit_lite_map(keys,vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
}
} else {
cljs.compiler.emit_map(keys,vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_list = (function cljs$compiler$emit_list(items,comma_sep){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.List.EMPTY");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.list(",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),")");
}
});
cljs.compiler.emit_vector = (function cljs$compiler$emit_vector(items,comma_sep){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentVector.EMPTY");
} else {
var cnt = cljs.core.count(items);
if((cnt < (32))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentVector(null, ",cnt,", 5, cljs.core.PersistentVector.EMPTY_NODE, [",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentVector.fromArray([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"], true)");
}
}
});
cljs.compiler.emit_lite_vector = (function cljs$compiler$emit_lite_vector(items,comma_sep){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.VectorLite.EMPTY");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("new cljs.core.VectorLite(null, [",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"], null)");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25774){
var map__25775 = p__25774;
var map__25775__$1 = cljs.core.__destructure_map(map__25775);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25775__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25775__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
cljs.compiler.emit_lite_vector(items,cljs.compiler.comma_sep);
} else {
cljs.compiler.emit_vector(items,cljs.compiler.comma_sep);
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.distinct_constants_QMARK_ = (function cljs$compiler$distinct_constants_QMARK_(items){
var items__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.unwrap_quote,items);
return ((cljs.core.every_QMARK_((function (p1__25777_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25777_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25778 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25778) : comma_sep.call(null,G__25778));
})(),"], null), null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentHashSet.createAsIfByAssoc([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"])");

}
}
});
cljs.compiler.emit_lite_set = (function cljs$compiler$emit_lite_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.SetLite.EMPTY");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.set_lite([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"])");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25780){
var map__25781 = p__25780;
var map__25781__$1 = cljs.core.__destructure_map(map__25781);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25781__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25781__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
cljs.compiler.emit_lite_set(items,cljs.compiler.comma_sep,cljs.compiler.distinct_constants_QMARK_);
} else {
cljs.compiler.emit_set(items,cljs.compiler.comma_sep,cljs.compiler.distinct_constants_QMARK_);
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_js_object = (function cljs$compiler$emit_js_object(items,emit_js_object_val){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("({");

var temp__5825__auto___26559 = cljs.core.seq(items);
if(temp__5825__auto___26559){
var items_26560__$1 = temp__5825__auto___26559;
var vec__25782_26561 = items_26560__$1;
var seq__25783_26562 = cljs.core.seq(vec__25782_26561);
var first__25784_26563 = cljs.core.first(seq__25783_26562);
var seq__25783_26564__$1 = cljs.core.next(seq__25783_26562);
var vec__25785_26565 = first__25784_26563;
var k_26566 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25785_26565,(0),null);
var v_26567 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25785_26565,(1),null);
var r_26568 = seq__25783_26564__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26566),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26567) : emit_js_object_val.call(null,v_26567)));

var seq__25788_26569 = cljs.core.seq(r_26568);
var chunk__25789_26570 = null;
var count__25790_26571 = (0);
var i__25791_26572 = (0);
while(true){
if((i__25791_26572 < count__25790_26571)){
var vec__25801_26573 = chunk__25789_26570.cljs$core$IIndexed$_nth$arity$2(null,i__25791_26572);
var k_26574__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25801_26573,(0),null);
var v_26575__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25801_26573,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26574__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26575__$1) : emit_js_object_val.call(null,v_26575__$1)));


var G__26580 = seq__25788_26569;
var G__26581 = chunk__25789_26570;
var G__26582 = count__25790_26571;
var G__26583 = (i__25791_26572 + (1));
seq__25788_26569 = G__26580;
chunk__25789_26570 = G__26581;
count__25790_26571 = G__26582;
i__25791_26572 = G__26583;
continue;
} else {
var temp__5825__auto___26584__$1 = cljs.core.seq(seq__25788_26569);
if(temp__5825__auto___26584__$1){
var seq__25788_26585__$1 = temp__5825__auto___26584__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25788_26585__$1)){
var c__5694__auto___26586 = cljs.core.chunk_first(seq__25788_26585__$1);
var G__26587 = cljs.core.chunk_rest(seq__25788_26585__$1);
var G__26588 = c__5694__auto___26586;
var G__26589 = cljs.core.count(c__5694__auto___26586);
var G__26590 = (0);
seq__25788_26569 = G__26587;
chunk__25789_26570 = G__26588;
count__25790_26571 = G__26589;
i__25791_26572 = G__26590;
continue;
} else {
var vec__25804_26591 = cljs.core.first(seq__25788_26585__$1);
var k_26592__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25804_26591,(0),null);
var v_26593__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25804_26591,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26592__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26593__$1) : emit_js_object_val.call(null,v_26593__$1)));


var G__26594 = cljs.core.next(seq__25788_26585__$1);
var G__26595 = null;
var G__26596 = (0);
var G__26597 = (0);
seq__25788_26569 = G__26594;
chunk__25789_26570 = G__26595;
count__25790_26571 = G__26596;
i__25791_26572 = G__26597;
continue;
}
} else {
}
}
break;
}
} else {
}

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})");
});
cljs.compiler.emit_js_array = (function cljs$compiler$emit_js_array(items,comma_sep){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"]");
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25807){
var map__25808 = p__25807;
var map__25808__$1 = cljs.core.__destructure_map(map__25808);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25808__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25808__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25808__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_js_object(cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.vector,keys,vals),cljs.core.identity);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25813){
var map__25814 = p__25813;
var map__25814__$1 = cljs.core.__destructure_map(map__25814);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25814__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25814__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_js_array(items,cljs.compiler.comma_sep);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_record_value = (function cljs$compiler$emit_record_value(ns,name,items){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(ns,".map__GT_",name,"(",items,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25818){
var map__25819 = p__25818;
var map__25819__$1 = cljs.core.__destructure_map(map__25819);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25820){
var map__25823 = p__25820;
var map__25823__$1 = cljs.core.__destructure_map(map__25823);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25823__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25823__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_constant(form);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}));
cljs.compiler.truthy_constant_QMARK_ = (function cljs$compiler$truthy_constant_QMARK_(expr){
var map__25834 = cljs.analyzer.unwrap_quote(expr);
var map__25834__$1 = cljs.core.__destructure_map(map__25834);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
var or__5162__auto__ = (function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,new cljs.core.Keyword(null,"const","const",1709929842));
if(and__5160__auto__){
var and__5160__auto____$1 = form;
if(cljs.core.truth_(and__5160__auto____$1)){
return (!(((((typeof form === 'string') && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(form,"")))) || (((typeof form === 'number') && ((form === (0))))))));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var and__5160__auto__ = (!((const_expr == null)));
if(and__5160__auto__){
return (cljs.compiler.truthy_constant_QMARK_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.truthy_constant_QMARK_.cljs$core$IFn$_invoke$arity$1(const_expr) : cljs.compiler.truthy_constant_QMARK_.call(null,const_expr));
} else {
return and__5160__auto__;
}
}
});
cljs.compiler.falsey_constant_QMARK_ = (function cljs$compiler$falsey_constant_QMARK_(expr){
var map__25839 = cljs.analyzer.unwrap_quote(expr);
var map__25839__$1 = cljs.core.__destructure_map(map__25839);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
var or__5162__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,new cljs.core.Keyword(null,"const","const",1709929842))) && (((form === false) || ((form == null)))));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = (!((const_expr == null)));
if(and__5160__auto__){
return (cljs.compiler.falsey_constant_QMARK_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.falsey_constant_QMARK_.cljs$core$IFn$_invoke$arity$1(const_expr) : cljs.compiler.falsey_constant_QMARK_.call(null,const_expr));
} else {
return and__5160__auto__;
}
}
});
cljs.compiler.safe_test_QMARK_ = (function cljs$compiler$safe_test_QMARK_(env,e){
var tag = cljs.analyzer.infer_tag(env,e);
var or__5162__auto__ = (function (){var G__25841 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25840 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25840.cljs$core$IFn$_invoke$arity$1 ? fexpr__25840.cljs$core$IFn$_invoke$arity$1(G__25841) : fexpr__25840.call(null,G__25841));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25842){
var map__25843 = p__25842;
var map__25843__$1 = cljs.core.__destructure_map(map__25843);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25843__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25843__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25843__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25843__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25843__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
var checked = cljs.core.not((function (){var or__5162__auto__ = unchecked;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.safe_test_QMARK_(env,test);
}
})());
if(cljs.core.truth_(cljs.compiler.truthy_constant_QMARK_(test))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then);
} else {
if(cljs.core.truth_(cljs.compiler.falsey_constant_QMARK_(test))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(else$);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",((checked)?"cljs.core.truth_":null),"(",test,")?",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([then,":",else$,")"], 0));
} else {
if(checked){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(cljs.core.truth_(",test,")){");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(",test,"){");
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(then,"} else {");

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(else$,"}");
}

}
}
}));
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25844){
var map__25845 = p__25844;
var map__25845__$1 = cljs.core.__destructure_map(map__25845);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25845__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25846){
var map__25847 = p__25846;
var map__25847__$1 = cljs.core.__destructure_map(map__25847);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25847__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25849){
var map__25850 = p__25849;
var map__25850__$1 = cljs.core.__destructure_map(map__25850);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env),new cljs.core.Keyword(null,"expr","expr",745722291))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var gs = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("caseval__");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",gs,";");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("switch (",v,") {");

var seq__25852_26606 = cljs.core.seq(nodes);
var chunk__25853_26607 = null;
var count__25854_26608 = (0);
var i__25855_26609 = (0);
while(true){
if((i__25855_26609 < count__25854_26608)){
var map__25871_26610 = chunk__25853_26607.cljs$core$IIndexed$_nth$arity$2(null,i__25855_26609);
var map__25871_26611__$1 = cljs.core.__destructure_map(map__25871_26610);
var ts_26612 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25871_26611__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25872_26613 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25871_26611__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25872_26614__$1 = cljs.core.__destructure_map(map__25872_26613);
var then_26615 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25872_26614__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25873_26616 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26612));
var chunk__25874_26617 = null;
var count__25875_26618 = (0);
var i__25876_26619 = (0);
while(true){
if((i__25876_26619 < count__25875_26618)){
var test_26620 = chunk__25874_26617.cljs$core$IIndexed$_nth$arity$2(null,i__25876_26619);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26620,":");


var G__26621 = seq__25873_26616;
var G__26622 = chunk__25874_26617;
var G__26623 = count__25875_26618;
var G__26624 = (i__25876_26619 + (1));
seq__25873_26616 = G__26621;
chunk__25874_26617 = G__26622;
count__25875_26618 = G__26623;
i__25876_26619 = G__26624;
continue;
} else {
var temp__5825__auto___26625 = cljs.core.seq(seq__25873_26616);
if(temp__5825__auto___26625){
var seq__25873_26626__$1 = temp__5825__auto___26625;
if(cljs.core.chunked_seq_QMARK_(seq__25873_26626__$1)){
var c__5694__auto___26627 = cljs.core.chunk_first(seq__25873_26626__$1);
var G__26628 = cljs.core.chunk_rest(seq__25873_26626__$1);
var G__26629 = c__5694__auto___26627;
var G__26630 = cljs.core.count(c__5694__auto___26627);
var G__26631 = (0);
seq__25873_26616 = G__26628;
chunk__25874_26617 = G__26629;
count__25875_26618 = G__26630;
i__25876_26619 = G__26631;
continue;
} else {
var test_26632 = cljs.core.first(seq__25873_26626__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26632,":");


var G__26633 = cljs.core.next(seq__25873_26626__$1);
var G__26634 = null;
var G__26635 = (0);
var G__26636 = (0);
seq__25873_26616 = G__26633;
chunk__25874_26617 = G__26634;
count__25875_26618 = G__26635;
i__25876_26619 = G__26636;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26615);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26615);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26637 = seq__25852_26606;
var G__26638 = chunk__25853_26607;
var G__26639 = count__25854_26608;
var G__26640 = (i__25855_26609 + (1));
seq__25852_26606 = G__26637;
chunk__25853_26607 = G__26638;
count__25854_26608 = G__26639;
i__25855_26609 = G__26640;
continue;
} else {
var temp__5825__auto___26641 = cljs.core.seq(seq__25852_26606);
if(temp__5825__auto___26641){
var seq__25852_26642__$1 = temp__5825__auto___26641;
if(cljs.core.chunked_seq_QMARK_(seq__25852_26642__$1)){
var c__5694__auto___26643 = cljs.core.chunk_first(seq__25852_26642__$1);
var G__26644 = cljs.core.chunk_rest(seq__25852_26642__$1);
var G__26645 = c__5694__auto___26643;
var G__26646 = cljs.core.count(c__5694__auto___26643);
var G__26647 = (0);
seq__25852_26606 = G__26644;
chunk__25853_26607 = G__26645;
count__25854_26608 = G__26646;
i__25855_26609 = G__26647;
continue;
} else {
var map__25877_26648 = cljs.core.first(seq__25852_26642__$1);
var map__25877_26649__$1 = cljs.core.__destructure_map(map__25877_26648);
var ts_26650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25877_26649__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25878_26651 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25877_26649__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25878_26652__$1 = cljs.core.__destructure_map(map__25878_26651);
var then_26653 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878_26652__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25879_26654 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26650));
var chunk__25880_26655 = null;
var count__25881_26656 = (0);
var i__25882_26657 = (0);
while(true){
if((i__25882_26657 < count__25881_26656)){
var test_26658 = chunk__25880_26655.cljs$core$IIndexed$_nth$arity$2(null,i__25882_26657);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26658,":");


var G__26659 = seq__25879_26654;
var G__26660 = chunk__25880_26655;
var G__26661 = count__25881_26656;
var G__26662 = (i__25882_26657 + (1));
seq__25879_26654 = G__26659;
chunk__25880_26655 = G__26660;
count__25881_26656 = G__26661;
i__25882_26657 = G__26662;
continue;
} else {
var temp__5825__auto___26663__$1 = cljs.core.seq(seq__25879_26654);
if(temp__5825__auto___26663__$1){
var seq__25879_26664__$1 = temp__5825__auto___26663__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25879_26664__$1)){
var c__5694__auto___26665 = cljs.core.chunk_first(seq__25879_26664__$1);
var G__26666 = cljs.core.chunk_rest(seq__25879_26664__$1);
var G__26667 = c__5694__auto___26665;
var G__26668 = cljs.core.count(c__5694__auto___26665);
var G__26669 = (0);
seq__25879_26654 = G__26666;
chunk__25880_26655 = G__26667;
count__25881_26656 = G__26668;
i__25882_26657 = G__26669;
continue;
} else {
var test_26670 = cljs.core.first(seq__25879_26664__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26670,":");


var G__26671 = cljs.core.next(seq__25879_26664__$1);
var G__26672 = null;
var G__26673 = (0);
var G__26674 = (0);
seq__25879_26654 = G__26671;
chunk__25880_26655 = G__26672;
count__25881_26656 = G__26673;
i__25882_26657 = G__26674;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26653);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26653);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26675 = cljs.core.next(seq__25852_26642__$1);
var G__26676 = null;
var G__26677 = (0);
var G__26678 = (0);
seq__25852_26606 = G__26675;
chunk__25853_26607 = G__26676;
count__25854_26608 = G__26677;
i__25855_26609 = G__26678;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(default$)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",default$);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(default$);
}
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4("return ",gs,";",cljs.compiler.iife_close(env));
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25883){
var map__25884 = p__25883;
var map__25884__$1 = cljs.core.__destructure_map(map__25884);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25884__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25884__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(cljs.compiler.iife_open(env),"throw ",throw$,cljs.compiler.iife_close(env));
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw ",throw$,";");
}
}));
cljs.compiler.base_types = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 15, ["boolean",null,"object",null,"*",null,"string",null,"Object",null,"Number",null,"null",null,"Date",null,"number",null,"String",null,"RegExp",null,"...*",null,"Array",null,"array",null,"Boolean",null], null), null);
cljs.compiler.mapped_types = new cljs.core.PersistentArrayMap(null, 1, ["nil","null"], null);
cljs.compiler.resolve_type = (function cljs$compiler$resolve_type(env,t){
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler.base_types,t))){
return t;
} else {
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler.mapped_types,t))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler.mapped_types,t);
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"!"))){
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25892 = env;
var G__25893 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25892,G__25893) : cljs.compiler.resolve_type.call(null,G__25892,G__25893));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25896 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25896,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25896,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25885_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25885_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25885_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25899 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25899)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25899;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25900 = env;
var G__25901 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25900,G__25901) : cljs.compiler.resolve_type.call(null,G__25900,G__25901));
})())+"=");
} else {
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.analyzer.resolve_var.cljs$core$IFn$_invoke$arity$2(env,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(t))))));

}
}
}
}
}
}
});
cljs.compiler.resolve_types = (function cljs$compiler$resolve_types(env,ts){
var ts__$1 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(clojure.string.trim(ts),(1),(cljs.core.count(ts) - (1)));
var xs = clojure.string.split.cljs$core$IFn$_invoke$arity$2(ts__$1,/\|/);
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25902_SHARP_){
return cljs.compiler.resolve_type(env,p1__25902_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25903 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25904 = cljs.core.seq(vec__25903);
var first__25905 = cljs.core.first(seq__25904);
var seq__25904__$1 = cljs.core.next(seq__25904);
var p = first__25905;
var first__25905__$1 = cljs.core.first(seq__25904__$1);
var seq__25904__$2 = cljs.core.next(seq__25904__$1);
var ts = first__25905__$1;
var first__25905__$2 = cljs.core.first(seq__25904__$2);
var seq__25904__$3 = cljs.core.next(seq__25904__$2);
var n = first__25905__$2;
var xs = seq__25904__$3;
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("@param",p);
if(and__5160__auto__){
var and__5160__auto____$1 = ts;
if(cljs.core.truth_(and__5160__auto____$1)){
return goog.string.startsWith(ts,"{");
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [p,cljs.compiler.resolve_types(env,ts),cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(n)], null),xs));
} else {
return line;
}
} else {
if(cljs.core.truth_(cljs.core.re_find(/@return/,line))){
var vec__25906 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25907 = cljs.core.seq(vec__25906);
var first__25908 = cljs.core.first(seq__25907);
var seq__25907__$1 = cljs.core.next(seq__25907);
var p = first__25908;
var first__25908__$1 = cljs.core.first(seq__25907__$1);
var seq__25907__$2 = cljs.core.next(seq__25907__$1);
var ts = first__25908__$1;
var xs = seq__25907__$2;
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("@return",p);
if(and__5160__auto__){
var and__5160__auto____$1 = ts;
if(cljs.core.truth_(and__5160__auto____$1)){
return goog.string.startsWith(ts,"{");
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p,cljs.compiler.resolve_types(env,ts)], null),xs));
} else {
return line;
}
} else {
return line;

}
}
});
cljs.compiler.checking_types_QMARK_ = (function cljs$compiler$checking_types_QMARK_(){
var G__25910 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25909 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25909.cljs$core$IFn$_invoke$arity$1 ? fexpr__25909.cljs$core$IFn$_invoke$arity$1(G__25910) : fexpr__25909.call(null,G__25910));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25913 = arguments.length;
switch (G__25913) {
case 2:
return cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$2 = (function (doc,jsdoc){
return cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3(null,doc,jsdoc);
}));

(cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3 = (function (env,doc,jsdoc){
var docs = (cljs.core.truth_(doc)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [doc], null):null);
var docs__$1 = (cljs.core.truth_(jsdoc)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(docs,jsdoc):docs);
var docs__$2 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,docs__$1);
var print_comment_lines = (function cljs$compiler$print_comment_lines(e){
var vec__25929 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25911_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25911_SHARP_);
} else {
return p1__25911_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25930 = cljs.core.seq(vec__25929);
var first__25931 = cljs.core.first(seq__25930);
var seq__25930__$1 = cljs.core.next(seq__25930);
var x = first__25931;
var ys = seq__25930__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25932 = cljs.core.seq(ys);
var chunk__25933 = null;
var count__25934 = (0);
var i__25935 = (0);
while(true){
if((i__25935 < count__25934)){
var next_line = chunk__25933.cljs$core$IIndexed$_nth$arity$2(null,i__25935);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26683 = seq__25932;
var G__26684 = chunk__25933;
var G__26685 = count__25934;
var G__26686 = (i__25935 + (1));
seq__25932 = G__26683;
chunk__25933 = G__26684;
count__25934 = G__26685;
i__25935 = G__26686;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25932);
if(temp__5825__auto__){
var seq__25932__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25932__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25932__$1);
var G__26690 = cljs.core.chunk_rest(seq__25932__$1);
var G__26691 = c__5694__auto__;
var G__26692 = cljs.core.count(c__5694__auto__);
var G__26693 = (0);
seq__25932 = G__26690;
chunk__25933 = G__26691;
count__25934 = G__26692;
i__25935 = G__26693;
continue;
} else {
var next_line = cljs.core.first(seq__25932__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26694 = cljs.core.next(seq__25932__$1);
var G__26695 = null;
var G__26696 = (0);
var G__26697 = (0);
seq__25932 = G__26694;
chunk__25933 = G__26695;
count__25934 = G__26696;
i__25935 = G__26697;
continue;
}
} else {
return null;
}
}
break;
}
});
if(cljs.core.seq(docs__$2)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

var seq__25936_26698 = cljs.core.seq(docs__$2);
var chunk__25937_26699 = null;
var count__25938_26700 = (0);
var i__25939_26701 = (0);
while(true){
if((i__25939_26701 < count__25938_26700)){
var e_26702 = chunk__25937_26699.cljs$core$IIndexed$_nth$arity$2(null,i__25939_26701);
if(cljs.core.truth_(e_26702)){
print_comment_lines(e_26702);
} else {
}


var G__26703 = seq__25936_26698;
var G__26704 = chunk__25937_26699;
var G__26705 = count__25938_26700;
var G__26706 = (i__25939_26701 + (1));
seq__25936_26698 = G__26703;
chunk__25937_26699 = G__26704;
count__25938_26700 = G__26705;
i__25939_26701 = G__26706;
continue;
} else {
var temp__5825__auto___26707 = cljs.core.seq(seq__25936_26698);
if(temp__5825__auto___26707){
var seq__25936_26708__$1 = temp__5825__auto___26707;
if(cljs.core.chunked_seq_QMARK_(seq__25936_26708__$1)){
var c__5694__auto___26709 = cljs.core.chunk_first(seq__25936_26708__$1);
var G__26710 = cljs.core.chunk_rest(seq__25936_26708__$1);
var G__26711 = c__5694__auto___26709;
var G__26712 = cljs.core.count(c__5694__auto___26709);
var G__26713 = (0);
seq__25936_26698 = G__26710;
chunk__25937_26699 = G__26711;
count__25938_26700 = G__26712;
i__25939_26701 = G__26713;
continue;
} else {
var e_26714 = cljs.core.first(seq__25936_26708__$1);
if(cljs.core.truth_(e_26714)){
print_comment_lines(e_26714);
} else {
}


var G__26715 = cljs.core.next(seq__25936_26708__$1);
var G__26716 = null;
var G__26717 = (0);
var G__26718 = (0);
seq__25936_26698 = G__26715;
chunk__25937_26699 = G__26716;
count__25938_26700 = G__26717;
i__25939_26701 = G__26718;
continue;
}
} else {
}
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" */");
} else {
return null;
}
}));

(cljs.compiler.emit_comment.cljs$lang$maxFixedArity = 3);

cljs.compiler.valid_define_value_QMARK_ = (function cljs$compiler$valid_define_value_QMARK_(x){
return ((typeof x === 'string') || (((x === true) || (((x === false) || (typeof x === 'number'))))));
});
cljs.compiler.get_define = (function cljs$compiler$get_define(mname,jsdoc){
var opts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.Keyword(null,"options","options",99638489));
var and__5160__auto__ = cljs.core.some((function (p1__25941_SHARP_){
return goog.string.startsWith(p1__25941_SHARP_,"@define");
}),jsdoc);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = opts;
if(cljs.core.truth_(and__5160__auto____$1)){
var and__5160__auto____$2 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"none","none",1333468478));
if(and__5160__auto____$2){
var define = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(opts,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"closure-defines","closure-defines",-1213856476),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname))], null));
if(cljs.compiler.valid_define_value_QMARK_(define)){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([define], 0));
} else {
return null;
}
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25945){
var map__25946 = p__25945;
var map__25946__$1 = cljs.core.__destructure_map(map__25946);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
if(cljs.core.truth_((function (){var or__5162__auto__ = init;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"def-emits-var","def-emits-var",-1551927320).cljs$core$IFn$_invoke$arity$1(env);
}
})())){
var mname = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name);
cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3(env,doc,cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((cljs.core.truth_(goog_define)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"@define {"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog_define)+"}")], null):null),jsdoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516).cljs$core$IFn$_invoke$arity$1(init)], 0)));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("return (");
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"def-emits-var","def-emits-var",-1551927320).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(var$);

if(cljs.core.truth_(init)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(" = ",(function (){var temp__5823__auto__ = cljs.compiler.get_define(mname,jsdoc);
if(cljs.core.truth_(temp__5823__auto__)){
var define = temp__5823__auto__;
return define;
} else {
return init;
}
})());
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"def-emits-var","def-emits-var",-1551927320).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("; return (");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"the-var","the-var",1428415613),new cljs.core.Keyword(null,"env","env",-1815813235),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,new cljs.core.Keyword(null,"context","context",-830191113),new cljs.core.Keyword(null,"expr","expr",745722291))], null),var_ast], 0)));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(");",cljs.compiler.iife_close(env));
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(")");
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}

if(cljs.core.truth_(export$)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("goog.exportSymbol('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(export$),"', ",mname,");");
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.analyzer._STAR_load_tests_STAR_;
if(cljs.core.truth_(and__5160__auto__)){
return test;
} else {
return and__5160__auto__;
}
})())){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
} else {
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(var$,".cljs$lang$test = ",test,";");
} else {
return null;
}
} else {
return null;
}
}));
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25947){
var map__25948 = p__25947;
var map__25948__$1 = cljs.core.__destructure_map(map__25948);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25948__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25948__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25948__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25949_26719 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25950_26720 = null;
var count__25951_26721 = (0);
var i__25952_26722 = (0);
while(true){
if((i__25952_26722 < count__25951_26721)){
var vec__25962_26723 = chunk__25950_26720.cljs$core$IIndexed$_nth$arity$2(null,i__25952_26722);
var i_26724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25962_26723,(0),null);
var param_26725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25962_26723,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26725);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26726 = seq__25949_26719;
var G__26727 = chunk__25950_26720;
var G__26728 = count__25951_26721;
var G__26729 = (i__25952_26722 + (1));
seq__25949_26719 = G__26726;
chunk__25950_26720 = G__26727;
count__25951_26721 = G__26728;
i__25952_26722 = G__26729;
continue;
} else {
var temp__5825__auto___26730 = cljs.core.seq(seq__25949_26719);
if(temp__5825__auto___26730){
var seq__25949_26731__$1 = temp__5825__auto___26730;
if(cljs.core.chunked_seq_QMARK_(seq__25949_26731__$1)){
var c__5694__auto___26736 = cljs.core.chunk_first(seq__25949_26731__$1);
var G__26737 = cljs.core.chunk_rest(seq__25949_26731__$1);
var G__26738 = c__5694__auto___26736;
var G__26739 = cljs.core.count(c__5694__auto___26736);
var G__26740 = (0);
seq__25949_26719 = G__26737;
chunk__25950_26720 = G__26738;
count__25951_26721 = G__26739;
i__25952_26722 = G__26740;
continue;
} else {
var vec__25965_26741 = cljs.core.first(seq__25949_26731__$1);
var i_26742 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25965_26741,(0),null);
var param_26743 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25965_26741,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26743);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26744 = cljs.core.next(seq__25949_26731__$1);
var G__26745 = null;
var G__26746 = (0);
var G__26747 = (0);
seq__25949_26719 = G__26744;
chunk__25950_26720 = G__26745;
count__25951_26721 = G__26746;
i__25952_26722 = G__26747;
continue;
}
} else {
}
}
break;
}

if(((1) < cljs.core.count(params))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(cljs.core.butlast(params)));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = cljs.core.first(",arglist,");");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = cljs.core.rest(",arglist,");");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name,"(");

var seq__25972_26748 = cljs.core.seq(params);
var chunk__25973_26749 = null;
var count__25974_26750 = (0);
var i__25975_26751 = (0);
while(true){
if((i__25975_26751 < count__25974_26750)){
var param_26752 = chunk__25973_26749.cljs$core$IIndexed$_nth$arity$2(null,i__25975_26751);
cljs.compiler.emit(param_26752);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26752,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26753 = seq__25972_26748;
var G__26754 = chunk__25973_26749;
var G__26755 = count__25974_26750;
var G__26756 = (i__25975_26751 + (1));
seq__25972_26748 = G__26753;
chunk__25973_26749 = G__26754;
count__25974_26750 = G__26755;
i__25975_26751 = G__26756;
continue;
} else {
var temp__5825__auto___26757 = cljs.core.seq(seq__25972_26748);
if(temp__5825__auto___26757){
var seq__25972_26758__$1 = temp__5825__auto___26757;
if(cljs.core.chunked_seq_QMARK_(seq__25972_26758__$1)){
var c__5694__auto___26759 = cljs.core.chunk_first(seq__25972_26758__$1);
var G__26760 = cljs.core.chunk_rest(seq__25972_26758__$1);
var G__26761 = c__5694__auto___26759;
var G__26762 = cljs.core.count(c__5694__auto___26759);
var G__26763 = (0);
seq__25972_26748 = G__26760;
chunk__25973_26749 = G__26761;
count__25974_26750 = G__26762;
i__25975_26751 = G__26763;
continue;
} else {
var param_26764 = cljs.core.first(seq__25972_26758__$1);
cljs.compiler.emit(param_26764);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26764,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26765 = cljs.core.next(seq__25972_26758__$1);
var G__26766 = null;
var G__26767 = (0);
var G__26768 = (0);
seq__25972_26748 = G__26765;
chunk__25973_26749 = G__26766;
count__25974_26750 = G__26767;
i__25975_26751 = G__26768;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(");");
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = cljs.core.seq(",arglist,");");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name,"(");

var seq__25976_26769 = cljs.core.seq(params);
var chunk__25977_26770 = null;
var count__25978_26771 = (0);
var i__25979_26772 = (0);
while(true){
if((i__25979_26772 < count__25978_26771)){
var param_26773 = chunk__25977_26770.cljs$core$IIndexed$_nth$arity$2(null,i__25979_26772);
cljs.compiler.emit(param_26773);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26773,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26774 = seq__25976_26769;
var G__26775 = chunk__25977_26770;
var G__26776 = count__25978_26771;
var G__26777 = (i__25979_26772 + (1));
seq__25976_26769 = G__26774;
chunk__25977_26770 = G__26775;
count__25978_26771 = G__26776;
i__25979_26772 = G__26777;
continue;
} else {
var temp__5825__auto___26778 = cljs.core.seq(seq__25976_26769);
if(temp__5825__auto___26778){
var seq__25976_26779__$1 = temp__5825__auto___26778;
if(cljs.core.chunked_seq_QMARK_(seq__25976_26779__$1)){
var c__5694__auto___26780 = cljs.core.chunk_first(seq__25976_26779__$1);
var G__26781 = cljs.core.chunk_rest(seq__25976_26779__$1);
var G__26782 = c__5694__auto___26780;
var G__26783 = cljs.core.count(c__5694__auto___26780);
var G__26784 = (0);
seq__25976_26769 = G__26781;
chunk__25977_26770 = G__26782;
count__25978_26771 = G__26783;
i__25979_26772 = G__26784;
continue;
} else {
var param_26785 = cljs.core.first(seq__25976_26779__$1);
cljs.compiler.emit(param_26785);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26785,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26786 = cljs.core.next(seq__25976_26779__$1);
var G__26787 = null;
var G__26788 = (0);
var G__26789 = (0);
seq__25976_26769 = G__26786;
chunk__25977_26770 = G__26787;
count__25978_26771 = G__26788;
i__25979_26772 = G__26789;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(");");
}

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})");
});
cljs.compiler.emit_fn_params = (function cljs$compiler$emit_fn_params(params){
var seq__25986 = cljs.core.seq(params);
var chunk__25987 = null;
var count__25988 = (0);
var i__25989 = (0);
while(true){
if((i__25989 < count__25988)){
var param = chunk__25987.cljs$core$IIndexed$_nth$arity$2(null,i__25989);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26799 = seq__25986;
var G__26800 = chunk__25987;
var G__26801 = count__25988;
var G__26802 = (i__25989 + (1));
seq__25986 = G__26799;
chunk__25987 = G__26800;
count__25988 = G__26801;
i__25989 = G__26802;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25986);
if(temp__5825__auto__){
var seq__25986__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25986__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25986__$1);
var G__26803 = cljs.core.chunk_rest(seq__25986__$1);
var G__26804 = c__5694__auto__;
var G__26805 = cljs.core.count(c__5694__auto__);
var G__26806 = (0);
seq__25986 = G__26803;
chunk__25987 = G__26804;
count__25988 = G__26805;
i__25989 = G__26806;
continue;
} else {
var param = cljs.core.first(seq__25986__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26807 = cljs.core.next(seq__25986__$1);
var G__26808 = null;
var G__26809 = (0);
var G__26810 = (0);
seq__25986 = G__26807;
chunk__25987 = G__26808;
count__25988 = G__26809;
i__25989 = G__26810;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__26008){
var map__26009 = p__26008;
var map__26009__$1 = cljs.core.__destructure_map(map__26009);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26009__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26009__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26009__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26009__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26009__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26009__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var async = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("(",(cljs.core.truth_(async)?"async ":null),"function ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),"(");

cljs.compiler.emit_fn_params(params);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("){");

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("while(true){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
/**
 * Emit code that copies function arguments into an array starting at an index.
 *   Returns name of var holding the array.
 */
cljs.compiler.emit_arguments_to_array = (function cljs$compiler$emit_arguments_to_array(startslice){

var mname = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
var i = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname)+"__i");
var a = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname)+"__a");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",i," = 0, ",a," = new Array(arguments.length -  ",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([startslice,");"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("while (",i," < ",a,".length) {",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([a,"[",i,"] = arguments[",i," + ",startslice,"]; ++",i,";}"], 0));

return a;
});
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__26048){
var map__26049 = p__26048;
var map__26049__$1 = cljs.core.__destructure_map(map__26049);
var f = map__26049__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26811__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26812 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26811__$1);
var delegate_name_26813 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26812)+"__delegate");
var async_26814 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26813," = ",(cljs.core.truth_(async_26814)?"async ":null),"function (");

var seq__26062_26815 = cljs.core.seq(params);
var chunk__26063_26816 = null;
var count__26064_26817 = (0);
var i__26065_26818 = (0);
while(true){
if((i__26065_26818 < count__26064_26817)){
var param_26819 = chunk__26063_26816.cljs$core$IIndexed$_nth$arity$2(null,i__26065_26818);
cljs.compiler.emit(param_26819);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26819,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26820 = seq__26062_26815;
var G__26821 = chunk__26063_26816;
var G__26822 = count__26064_26817;
var G__26823 = (i__26065_26818 + (1));
seq__26062_26815 = G__26820;
chunk__26063_26816 = G__26821;
count__26064_26817 = G__26822;
i__26065_26818 = G__26823;
continue;
} else {
var temp__5825__auto___26824 = cljs.core.seq(seq__26062_26815);
if(temp__5825__auto___26824){
var seq__26062_26825__$1 = temp__5825__auto___26824;
if(cljs.core.chunked_seq_QMARK_(seq__26062_26825__$1)){
var c__5694__auto___26826 = cljs.core.chunk_first(seq__26062_26825__$1);
var G__26827 = cljs.core.chunk_rest(seq__26062_26825__$1);
var G__26828 = c__5694__auto___26826;
var G__26829 = cljs.core.count(c__5694__auto___26826);
var G__26830 = (0);
seq__26062_26815 = G__26827;
chunk__26063_26816 = G__26828;
count__26064_26817 = G__26829;
i__26065_26818 = G__26830;
continue;
} else {
var param_26831 = cljs.core.first(seq__26062_26825__$1);
cljs.compiler.emit(param_26831);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26831,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26832 = cljs.core.next(seq__26062_26825__$1);
var G__26833 = null;
var G__26834 = (0);
var G__26835 = (0);
seq__26062_26815 = G__26832;
chunk__26063_26816 = G__26833;
count__26064_26817 = G__26834;
i__26065_26818 = G__26835;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("){");

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("while(true){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26812," = ",(cljs.core.truth_(async_26814)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26836 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26836,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26813,".call(this,");

var seq__26083_26837 = cljs.core.seq(params);
var chunk__26084_26838 = null;
var count__26085_26839 = (0);
var i__26086_26840 = (0);
while(true){
if((i__26086_26840 < count__26085_26839)){
var param_26841 = chunk__26084_26838.cljs$core$IIndexed$_nth$arity$2(null,i__26086_26840);
cljs.compiler.emit(param_26841);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26841,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26842 = seq__26083_26837;
var G__26843 = chunk__26084_26838;
var G__26844 = count__26085_26839;
var G__26845 = (i__26086_26840 + (1));
seq__26083_26837 = G__26842;
chunk__26084_26838 = G__26843;
count__26085_26839 = G__26844;
i__26086_26840 = G__26845;
continue;
} else {
var temp__5825__auto___26846 = cljs.core.seq(seq__26083_26837);
if(temp__5825__auto___26846){
var seq__26083_26847__$1 = temp__5825__auto___26846;
if(cljs.core.chunked_seq_QMARK_(seq__26083_26847__$1)){
var c__5694__auto___26848 = cljs.core.chunk_first(seq__26083_26847__$1);
var G__26849 = cljs.core.chunk_rest(seq__26083_26847__$1);
var G__26850 = c__5694__auto___26848;
var G__26851 = cljs.core.count(c__5694__auto___26848);
var G__26852 = (0);
seq__26083_26837 = G__26849;
chunk__26084_26838 = G__26850;
count__26085_26839 = G__26851;
i__26086_26840 = G__26852;
continue;
} else {
var param_26853 = cljs.core.first(seq__26083_26847__$1);
cljs.compiler.emit(param_26853);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26853,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26856 = cljs.core.next(seq__26083_26847__$1);
var G__26857 = null;
var G__26858 = (0);
var G__26859 = (0);
seq__26083_26837 = G__26856;
chunk__26084_26838 = G__26857;
count__26085_26839 = G__26858;
i__26086_26840 = G__26859;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26812,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26812,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26811__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26812,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26813,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26812,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__26091){
var map__26092 = p__26091;
var map__26092__$1 = cljs.core.__destructure_map(map__26092);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26092__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__26088_SHARP_){
var and__5160__auto__ = p1__26088_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__26088_SHARP_));
} else {
return and__5160__auto__;
}
}),recur_frames)], 0));
var loop_locals = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(recur_params,(cljs.core.truth_((function (){var or__5162__auto__ = in_loop;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.seq(recur_params);
}
})())?cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([loop_lets], 0)):null))));
var async = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
if(loop_locals){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("((function (",cljs.compiler.comma_sep(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,loop_locals)),"){");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
}
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(methods$))){
if(cljs.core.truth_(variadic)){
cljs.compiler.emit_variadic_fn_method(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.first(methods$),new cljs.core.Keyword(null,"name","name",1843675177),name));
} else {
cljs.compiler.emit_fn_method(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.first(methods$),new cljs.core.Keyword(null,"name","name",1843675177),name));
}
} else {
var name_26860__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26861 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26860__$1);
var maxparams_26862 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26863 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26861)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26864 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__26089_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__26089_SHARP_)));
}),cljs.core.seq(mmap_26863));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26861," = null;");

var seq__26093_26870 = cljs.core.seq(ms_26864);
var chunk__26094_26871 = null;
var count__26095_26872 = (0);
var i__26096_26873 = (0);
while(true){
if((i__26096_26873 < count__26095_26872)){
var vec__26108_26874 = chunk__26094_26871.cljs$core$IIndexed$_nth$arity$2(null,i__26096_26873);
var n_26875 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26108_26874,(0),null);
var meth_26876 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26108_26874,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26875," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26876))){
cljs.compiler.emit_variadic_fn_method(meth_26876);
} else {
cljs.compiler.emit_fn_method(meth_26876);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26877 = seq__26093_26870;
var G__26878 = chunk__26094_26871;
var G__26879 = count__26095_26872;
var G__26880 = (i__26096_26873 + (1));
seq__26093_26870 = G__26877;
chunk__26094_26871 = G__26878;
count__26095_26872 = G__26879;
i__26096_26873 = G__26880;
continue;
} else {
var temp__5825__auto___26881 = cljs.core.seq(seq__26093_26870);
if(temp__5825__auto___26881){
var seq__26093_26882__$1 = temp__5825__auto___26881;
if(cljs.core.chunked_seq_QMARK_(seq__26093_26882__$1)){
var c__5694__auto___26883 = cljs.core.chunk_first(seq__26093_26882__$1);
var G__26884 = cljs.core.chunk_rest(seq__26093_26882__$1);
var G__26885 = c__5694__auto___26883;
var G__26886 = cljs.core.count(c__5694__auto___26883);
var G__26887 = (0);
seq__26093_26870 = G__26884;
chunk__26094_26871 = G__26885;
count__26095_26872 = G__26886;
i__26096_26873 = G__26887;
continue;
} else {
var vec__26111_26888 = cljs.core.first(seq__26093_26882__$1);
var n_26889 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26111_26888,(0),null);
var meth_26890 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26111_26888,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26889," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26890))){
cljs.compiler.emit_variadic_fn_method(meth_26890);
} else {
cljs.compiler.emit_fn_method(meth_26890);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26891 = cljs.core.next(seq__26093_26882__$1);
var G__26892 = null;
var G__26893 = (0);
var G__26894 = (0);
seq__26093_26870 = G__26891;
chunk__26094_26871 = G__26892;
count__26095_26872 = G__26893;
i__26096_26873 = G__26894;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26861," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26862),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26862)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26862));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__26116_26895 = cljs.core.seq(ms_26864);
var chunk__26117_26896 = null;
var count__26118_26897 = (0);
var i__26119_26898 = (0);
while(true){
if((i__26119_26898 < count__26118_26897)){
var vec__26151_26899 = chunk__26117_26896.cljs$core$IIndexed$_nth$arity$2(null,i__26119_26898);
var n_26900 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26151_26899,(0),null);
var meth_26901 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26151_26899,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26901))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26902 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26902," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26903 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26902," = new cljs.core.IndexedSeq(",a_26903,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26900,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26862)),(((cljs.core.count(maxparams_26862) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26902,");"], 0));
} else {
var pcnt_26904 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26901));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26904,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26900,".call(this",(((pcnt_26904 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26904,maxparams_26862)),null,(1),null)),(2),null))),");");
}


var G__26909 = seq__26116_26895;
var G__26910 = chunk__26117_26896;
var G__26911 = count__26118_26897;
var G__26912 = (i__26119_26898 + (1));
seq__26116_26895 = G__26909;
chunk__26117_26896 = G__26910;
count__26118_26897 = G__26911;
i__26119_26898 = G__26912;
continue;
} else {
var temp__5825__auto___26913 = cljs.core.seq(seq__26116_26895);
if(temp__5825__auto___26913){
var seq__26116_26914__$1 = temp__5825__auto___26913;
if(cljs.core.chunked_seq_QMARK_(seq__26116_26914__$1)){
var c__5694__auto___26915 = cljs.core.chunk_first(seq__26116_26914__$1);
var G__26916 = cljs.core.chunk_rest(seq__26116_26914__$1);
var G__26917 = c__5694__auto___26915;
var G__26918 = cljs.core.count(c__5694__auto___26915);
var G__26919 = (0);
seq__26116_26895 = G__26916;
chunk__26117_26896 = G__26917;
count__26118_26897 = G__26918;
i__26119_26898 = G__26919;
continue;
} else {
var vec__26154_26920 = cljs.core.first(seq__26116_26914__$1);
var n_26921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26154_26920,(0),null);
var meth_26922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26154_26920,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26922))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26923 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26923," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26924 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26923," = new cljs.core.IndexedSeq(",a_26924,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26921,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26862)),(((cljs.core.count(maxparams_26862) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26923,");"], 0));
} else {
var pcnt_26925 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26922));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26925,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26921,".call(this",(((pcnt_26925 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26925,maxparams_26862)),null,(1),null)),(2),null))),");");
}


var G__26926 = cljs.core.next(seq__26116_26914__$1);
var G__26927 = null;
var G__26928 = (0);
var G__26929 = (0);
seq__26116_26895 = G__26926;
chunk__26117_26896 = G__26927;
count__26118_26897 = G__26928;
i__26119_26898 = G__26929;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26930 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26864)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26930,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26861,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26861,".cljs$lang$applyTo = ",cljs.core.some((function (p1__26090_SHARP_){
var vec__26159 = p1__26090_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26159,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26159,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26864),".cljs$lang$applyTo;");
} else {
}

var seq__26162_26931 = cljs.core.seq(ms_26864);
var chunk__26163_26932 = null;
var count__26164_26933 = (0);
var i__26165_26934 = (0);
while(true){
if((i__26165_26934 < count__26164_26933)){
var vec__26180_26935 = chunk__26163_26932.cljs$core$IIndexed$_nth$arity$2(null,i__26165_26934);
var n_26936 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26180_26935,(0),null);
var meth_26937 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26180_26935,(1),null);
var c_26938 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26937));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26937))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26861,".cljs$core$IFn$_invoke$arity$variadic = ",n_26936,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26861,".cljs$core$IFn$_invoke$arity$",c_26938," = ",n_26936,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26939 = seq__26162_26931;
var G__26940 = chunk__26163_26932;
var G__26941 = count__26164_26933;
var G__26942 = (i__26165_26934 + (1));
seq__26162_26931 = G__26939;
chunk__26163_26932 = G__26940;
count__26164_26933 = G__26941;
i__26165_26934 = G__26942;
continue;
} else {
var temp__5825__auto___26943 = cljs.core.seq(seq__26162_26931);
if(temp__5825__auto___26943){
var seq__26162_26948__$1 = temp__5825__auto___26943;
if(cljs.core.chunked_seq_QMARK_(seq__26162_26948__$1)){
var c__5694__auto___26949 = cljs.core.chunk_first(seq__26162_26948__$1);
var G__26950 = cljs.core.chunk_rest(seq__26162_26948__$1);
var G__26951 = c__5694__auto___26949;
var G__26952 = cljs.core.count(c__5694__auto___26949);
var G__26953 = (0);
seq__26162_26931 = G__26950;
chunk__26163_26932 = G__26951;
count__26164_26933 = G__26952;
i__26165_26934 = G__26953;
continue;
} else {
var vec__26187_26954 = cljs.core.first(seq__26162_26948__$1);
var n_26955 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_26954,(0),null);
var meth_26956 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_26954,(1),null);
var c_26957 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26956));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26956))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26861,".cljs$core$IFn$_invoke$arity$variadic = ",n_26955,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26861,".cljs$core$IFn$_invoke$arity$",c_26957," = ",n_26955,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26958 = cljs.core.next(seq__26162_26948__$1);
var G__26959 = null;
var G__26960 = (0);
var G__26961 = (0);
seq__26162_26931 = G__26958;
chunk__26163_26932 = G__26959;
count__26164_26933 = G__26960;
i__26165_26934 = G__26961;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26861,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26190){
var map__26191 = p__26190;
var map__26191__$1 = cljs.core.__destructure_map(map__26191);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26191__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26191__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26191__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26195_26962 = cljs.core.seq(statements);
var chunk__26196_26963 = null;
var count__26197_26964 = (0);
var i__26198_26965 = (0);
while(true){
if((i__26198_26965 < count__26197_26964)){
var s_26966 = chunk__26196_26963.cljs$core$IIndexed$_nth$arity$2(null,i__26198_26965);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26966);


var G__26967 = seq__26195_26962;
var G__26968 = chunk__26196_26963;
var G__26969 = count__26197_26964;
var G__26970 = (i__26198_26965 + (1));
seq__26195_26962 = G__26967;
chunk__26196_26963 = G__26968;
count__26197_26964 = G__26969;
i__26198_26965 = G__26970;
continue;
} else {
var temp__5825__auto___26971 = cljs.core.seq(seq__26195_26962);
if(temp__5825__auto___26971){
var seq__26195_26972__$1 = temp__5825__auto___26971;
if(cljs.core.chunked_seq_QMARK_(seq__26195_26972__$1)){
var c__5694__auto___26973 = cljs.core.chunk_first(seq__26195_26972__$1);
var G__26974 = cljs.core.chunk_rest(seq__26195_26972__$1);
var G__26975 = c__5694__auto___26973;
var G__26976 = cljs.core.count(c__5694__auto___26973);
var G__26977 = (0);
seq__26195_26962 = G__26974;
chunk__26196_26963 = G__26975;
count__26197_26964 = G__26976;
i__26198_26965 = G__26977;
continue;
} else {
var s_26978 = cljs.core.first(seq__26195_26972__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26978);


var G__26979 = cljs.core.next(seq__26195_26972__$1);
var G__26980 = null;
var G__26981 = (0);
var G__26982 = (0);
seq__26195_26962 = G__26979;
chunk__26196_26963 = G__26980;
count__26197_26964 = G__26981;
i__26198_26965 = G__26982;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emit(ret);

if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_close(env));
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26216){
var map__26217 = p__26216;
var map__26217__$1 = cljs.core.__destructure_map(map__26217);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26217__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26217__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26217__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26217__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26217__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core.truth_((function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return finally$;
}
})())){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("try{",try$,"}");

if(cljs.core.truth_(name)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("catch (",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),"){",catch$,"}");
} else {
}

if(cljs.core.truth_(finally$)){

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("finally {",finally$,"}");
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_close(env));
} else {
return null;
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(try$);
}
}));
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26220,is_loop){
var map__26221 = p__26220;
var map__26221__$1 = cljs.core.__destructure_map(map__26221);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26221__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26221__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26221__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26222_26983 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26223_26984 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26223_26984);

try{var seq__26224_26985 = cljs.core.seq(bindings);
var chunk__26225_26986 = null;
var count__26226_26987 = (0);
var i__26227_26988 = (0);
while(true){
if((i__26227_26988 < count__26226_26987)){
var map__26230_26989 = chunk__26225_26986.cljs$core$IIndexed$_nth$arity$2(null,i__26227_26988);
var map__26230_26990__$1 = cljs.core.__destructure_map(map__26230_26989);
var binding_26991 = map__26230_26990__$1;
var init_26992 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26230_26990__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26991);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26992,";");


var G__26993 = seq__26224_26985;
var G__26994 = chunk__26225_26986;
var G__26995 = count__26226_26987;
var G__26996 = (i__26227_26988 + (1));
seq__26224_26985 = G__26993;
chunk__26225_26986 = G__26994;
count__26226_26987 = G__26995;
i__26227_26988 = G__26996;
continue;
} else {
var temp__5825__auto___26997 = cljs.core.seq(seq__26224_26985);
if(temp__5825__auto___26997){
var seq__26224_26998__$1 = temp__5825__auto___26997;
if(cljs.core.chunked_seq_QMARK_(seq__26224_26998__$1)){
var c__5694__auto___26999 = cljs.core.chunk_first(seq__26224_26998__$1);
var G__27000 = cljs.core.chunk_rest(seq__26224_26998__$1);
var G__27001 = c__5694__auto___26999;
var G__27002 = cljs.core.count(c__5694__auto___26999);
var G__27003 = (0);
seq__26224_26985 = G__27000;
chunk__26225_26986 = G__27001;
count__26226_26987 = G__27002;
i__26227_26988 = G__27003;
continue;
} else {
var map__26233_27004 = cljs.core.first(seq__26224_26998__$1);
var map__26233_27005__$1 = cljs.core.__destructure_map(map__26233_27004);
var binding_27006 = map__26233_27005__$1;
var init_27007 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26233_27005__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_27006);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_27007,";");


var G__27008 = cljs.core.next(seq__26224_26998__$1);
var G__27009 = null;
var G__27010 = (0);
var G__27011 = (0);
seq__26224_26985 = G__27008;
chunk__26225_26986 = G__27009;
count__26226_26987 = G__27010;
i__26227_26988 = G__27011;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(is_loop)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("while(true){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core.truth_(is_loop)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");
} else {
}
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26222_26983);
}
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_close(env));
} else {
return null;
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"let","let",-1282412701),(function (ast){
return cljs.compiler.emit_let(ast,false);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"loop","loop",-395552849),(function (ast){
return cljs.compiler.emit_let(ast,true);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26234){
var map__26235 = p__26234;
var map__26235__$1 = cljs.core.__destructure_map(map__26235);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26235__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26235__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26235__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___27017 = cljs.core.count(exprs);
var i_27018 = (0);
while(true){
if((i_27018 < n__5762__auto___27017)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27018) : temps.call(null,i_27018))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_27018) : exprs.call(null,i_27018)),";");

var G__27019 = (i_27018 + (1));
i_27018 = G__27019;
continue;
} else {
}
break;
}

var n__5762__auto___27020 = cljs.core.count(exprs);
var i_27021 = (0);
while(true){
if((i_27021 < n__5762__auto___27020)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_27021) : params.call(null,i_27021)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27021) : temps.call(null,i_27021)),";");

var G__27022 = (i_27021 + (1));
i_27021 = G__27022;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26236){
var map__26237 = p__26236;
var map__26237__$1 = cljs.core.__destructure_map(map__26237);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26237__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26237__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26237__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26238_27023 = cljs.core.seq(bindings);
var chunk__26239_27024 = null;
var count__26240_27025 = (0);
var i__26241_27026 = (0);
while(true){
if((i__26241_27026 < count__26240_27025)){
var map__26246_27027 = chunk__26239_27024.cljs$core$IIndexed$_nth$arity$2(null,i__26241_27026);
var map__26246_27028__$1 = cljs.core.__destructure_map(map__26246_27027);
var binding_27029 = map__26246_27028__$1;
var init_27030 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26246_27028__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27029)," = ",init_27030,";");


var G__27031 = seq__26238_27023;
var G__27032 = chunk__26239_27024;
var G__27033 = count__26240_27025;
var G__27034 = (i__26241_27026 + (1));
seq__26238_27023 = G__27031;
chunk__26239_27024 = G__27032;
count__26240_27025 = G__27033;
i__26241_27026 = G__27034;
continue;
} else {
var temp__5825__auto___27038 = cljs.core.seq(seq__26238_27023);
if(temp__5825__auto___27038){
var seq__26238_27039__$1 = temp__5825__auto___27038;
if(cljs.core.chunked_seq_QMARK_(seq__26238_27039__$1)){
var c__5694__auto___27040 = cljs.core.chunk_first(seq__26238_27039__$1);
var G__27041 = cljs.core.chunk_rest(seq__26238_27039__$1);
var G__27042 = c__5694__auto___27040;
var G__27043 = cljs.core.count(c__5694__auto___27040);
var G__27044 = (0);
seq__26238_27023 = G__27041;
chunk__26239_27024 = G__27042;
count__26240_27025 = G__27043;
i__26241_27026 = G__27044;
continue;
} else {
var map__26247_27045 = cljs.core.first(seq__26238_27039__$1);
var map__26247_27046__$1 = cljs.core.__destructure_map(map__26247_27045);
var binding_27047 = map__26247_27046__$1;
var init_27048 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26247_27046__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27047)," = ",init_27048,";");


var G__27049 = cljs.core.next(seq__26238_27039__$1);
var G__27050 = null;
var G__27051 = (0);
var G__27052 = (0);
seq__26238_27023 = G__27049;
chunk__26239_27024 = G__27050;
count__26240_27025 = G__27051;
i__26241_27026 = G__27052;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_close(env));
} else {
return null;
}
}));
cljs.compiler.protocol_prefix = (function cljs$compiler$protocol_prefix(psym){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(psym)).replace((new RegExp("\\.","g")),"$").replace("/","$"))+"$"));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26250){
var map__26251 = p__26250;
var map__26251__$1 = cljs.core.__destructure_map(map__26251);
var expr = map__26251__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26251__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26251__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26251__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var info = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(f);
var fn_QMARK_ = (function (){var and__5160__auto__ = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = cljs.core.not(new cljs.core.Keyword(null,"dynamic","dynamic",704819571).cljs$core$IFn$_invoke$arity$1(info));
if(and__5160__auto____$1){
return new cljs.core.Keyword(null,"fn-var","fn-var",1086204730).cljs$core$IFn$_invoke$arity$1(info);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
var protocol = new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(info);
var tag = cljs.analyzer.infer_tag(env,cljs.core.first(new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(expr)));
var proto_QMARK_ = (function (){var and__5160__auto__ = protocol;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = tag;
if(cljs.core.truth_(and__5160__auto____$1)){
var or__5162__auto__ = (function (){var and__5160__auto____$2 = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(cljs.core.truth_(and__5160__auto____$2)){
var and__5160__auto____$3 = protocol;
if(cljs.core.truth_(and__5160__auto____$3)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tag,new cljs.core.Symbol(null,"not-native","not-native",-236392494,null));
} else {
return and__5160__auto____$3;
}
} else {
return and__5160__auto____$2;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var and__5160__auto____$2 = (function (){var or__5162__auto____$1 = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"protocol-inline","protocol-inline",1550487556).cljs$core$IFn$_invoke$arity$1(env);
}
})();
if(cljs.core.truth_(and__5160__auto____$2)){
var or__5162__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(protocol,tag);
if(or__5162__auto____$1){
return or__5162__auto____$1;
} else {
var and__5160__auto____$3 = (!(cljs.core.set_QMARK_(tag)));
if(and__5160__auto____$3){
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26257 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26257.cljs$core$IFn$_invoke$arity$1 ? fexpr__26257.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26257.call(null,tag));
})());
if(and__5160__auto____$4){
var temp__5825__auto__ = new cljs.core.Keyword(null,"protocols","protocols",-5615896).cljs$core$IFn$_invoke$arity$1(cljs.analyzer.resolve_existing_var(env,cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(tag,cljs.core.assoc,new cljs.core.Keyword("cljs.analyzer","no-resolve","cljs.analyzer/no-resolve",-1872351017),true)));
if(cljs.core.truth_(temp__5825__auto__)){
var ps = temp__5825__auto__;
return (ps.cljs$core$IFn$_invoke$arity$1 ? ps.cljs$core$IFn$_invoke$arity$1(protocol) : ps.call(null,protocol));
} else {
return null;
}
} else {
return and__5160__auto____$4;
}
} else {
return and__5160__auto____$3;
}
}
} else {
return and__5160__auto____$2;
}
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
var first_arg_tag = cljs.analyzer.infer_tag(env,cljs.core.first(new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(expr)));
var opt_not_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","not","cljs.core/not",100665144,null))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(first_arg_tag,new cljs.core.Symbol(null,"boolean","boolean",-278886877,null))));
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26258 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26258.cljs$core$IFn$_invoke$arity$1 ? fexpr__26258.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26258.call(null,first_arg_tag));
})())));
var ns = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(info);
var ftag = cljs.analyzer.infer_tag(env,f);
var js_QMARK_ = (function (){var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,new cljs.core.Symbol(null,"js","js",-886355190,null));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,new cljs.core.Symbol(null,"Math","Math",2033287572,null));
if(or__5162__auto____$1){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"foreign","foreign",990521149).cljs$core$IFn$_invoke$arity$1(info);
}
}
})();
var goog_QMARK_ = (cljs.core.truth_(ns)?(function (){var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,new cljs.core.Symbol(null,"goog","goog",-70603925,null));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (function (){var temp__5825__auto__ = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns));
if(cljs.core.truth_(temp__5825__auto__)){
var ns_str = temp__5825__auto__;
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$3(clojure.string.split.cljs$core$IFn$_invoke$arity$2(ns_str,/\./),(0),null),"goog");
} else {
return null;
}
})();
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (!(cljs.core.contains_QMARK_(new cljs.core.Keyword("cljs.analyzer","namespaces","cljs.analyzer/namespaces",-260788927).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)),ns)));
}
}
})():null);
var keyword_QMARK_ = (function (){var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("cljs.core","Keyword","cljs.core/Keyword",-451434488,null),ftag);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var f__$1 = cljs.analyzer.unwrap_quote(f);
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1),new cljs.core.Keyword(null,"const","const",1709929842))) && ((new cljs.core.Keyword(null,"form","form",-1624062471).cljs$core$IFn$_invoke$arity$1(f__$1) instanceof cljs.core.Keyword)));
}
})();
var vec__26252 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
var variadic_QMARK_ = new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(info);
var mps = new cljs.core.Keyword(null,"method-params","method-params",-980792179).cljs$core$IFn$_invoke$arity$1(info);
var mfa = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(info);
if(((cljs.core.not(variadic_QMARK_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(mps),(1))))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = variadic_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return (arity > mfa);
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26248_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26248_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26249_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26249_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26252,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26252,(1),null);
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(opt_not_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(!(",cljs.core.first(args),"))");
} else {
if(opt_count_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("((",cljs.core.first(args),").length)");
} else {
if(cljs.core.truth_(proto_QMARK_)){
var pimpl_27058 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27058,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27063 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27063,args)),(((mfa_27063 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27063,args)),"], 0))"], 0));
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = fn_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = js_QMARK_;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return goog_QMARK_;
}
}
})())){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(f__$1,"(",cljs.compiler.comma_sep(args),")");
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(cljs.core.truth_(and__5160__auto__)){
var G__26260 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__26259 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__26259.cljs$core$IFn$_invoke$arity$1 ? fexpr__26259.cljs$core$IFn$_invoke$arity$1(G__26260) : fexpr__26259.call(null,G__26260));
} else {
return and__5160__auto__;
}
})())){
var fprop_27064 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27064," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27064,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27064," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27064,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
}
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),")");
}

}
}
}
}
}
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__26261){
var map__26262 = p__26261;
var map__26262__$1 = cljs.core.__destructure_map(map__26262);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26262__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26262__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26262__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("(new ",ctor,"(",cljs.compiler.comma_sep(args),"))");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__26263){
var map__26264 = p__26263;
var map__26264__$1 = cljs.core.__destructure_map(map__26264);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"name","name",1843675177));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"new","new",-2085437848),kind)){
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(function (...args) { return Reflect.construct(",ctor,", args) })");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
} else {
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("(function (x, ...args) { return Reflect.apply(",ctor,".prototype.",name,", x, args) })");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__26265){
var map__26266 = p__26265;
var map__26266__$1 = cljs.core.__destructure_map(map__26266);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26266__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26266__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26266__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("(",target," = ",val,")");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.sublib_select = (function cljs$compiler$sublib_select(sublib){
if(cljs.core.truth_(sublib)){
var xs = clojure.string.split.cljs$core$IFn$_invoke$arity$2(sublib,/\./);
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26267_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__26267_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__26268 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26268,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26268,(1),null);
var ref = (""+"goog.global"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (prop){
return (""+"[\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prop)+"\"]");
}),clojure.string.split.cljs$core$IFn$_invoke$arity$2(cljs.core.name((function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(global_exports,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(lib_SINGLEQUOTE_));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(global_exports,cljs.core.name(lib_SINGLEQUOTE_));
}
})()),/\./)))));
if(((cljs.analyzer.external_dep_QMARK_(lib_SINGLEQUOTE_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"none","none",1333468478),new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854).cljs$core$IFn$_invoke$arity$1(opts))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!",ref,") throw new Error(\"External library, ",lib_SINGLEQUOTE_,", never provided\");");
} else {
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_global_export(lib)," = ",ref,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.sublib_select(sublib),";"], 0));
});
cljs.compiler.load_libs = (function cljs$compiler$load_libs(libs,seen,reloads,deps,ns_name){
var map__26276 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__26276__$1 = cljs.core.__destructure_map(map__26276);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26276__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26276__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__26277 = options;
var map__26277__$1 = cljs.core.__destructure_map(map__26277);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26277__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26277__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26277__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__26278 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__26284 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__26284__$1 = cljs.core.__destructure_map(map__26284);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26284__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26284__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26278,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26278,(1),null);
var vec__26281 = (function (){var map__26285 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__26285__$1 = cljs.core.__destructure_map(map__26285);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26285__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26285__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26281,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26281,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__26286_27073 = cljs.core.seq(libs_to_load__$1);
var chunk__26287_27074 = null;
var count__26288_27075 = (0);
var i__26289_27076 = (0);
while(true){
if((i__26289_27076 < count__26288_27075)){
var lib_27077 = chunk__26287_27074.cljs$core$IIndexed$_nth$arity$2(null,i__26289_27076);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27077)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27077),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27077),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27077),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27077),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27077,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27077),"');");
}

}
}
}


var G__27078 = seq__26286_27073;
var G__27079 = chunk__26287_27074;
var G__27080 = count__26288_27075;
var G__27081 = (i__26289_27076 + (1));
seq__26286_27073 = G__27078;
chunk__26287_27074 = G__27079;
count__26288_27075 = G__27080;
i__26289_27076 = G__27081;
continue;
} else {
var temp__5825__auto___27082 = cljs.core.seq(seq__26286_27073);
if(temp__5825__auto___27082){
var seq__26286_27083__$1 = temp__5825__auto___27082;
if(cljs.core.chunked_seq_QMARK_(seq__26286_27083__$1)){
var c__5694__auto___27084 = cljs.core.chunk_first(seq__26286_27083__$1);
var G__27085 = cljs.core.chunk_rest(seq__26286_27083__$1);
var G__27086 = c__5694__auto___27084;
var G__27087 = cljs.core.count(c__5694__auto___27084);
var G__27088 = (0);
seq__26286_27073 = G__27085;
chunk__26287_27074 = G__27086;
count__26288_27075 = G__27087;
i__26289_27076 = G__27088;
continue;
} else {
var lib_27089 = cljs.core.first(seq__26286_27083__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27089)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27089),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27089),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27089),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27089),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27089,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27089),"');");
}

}
}
}


var G__27094 = cljs.core.next(seq__26286_27083__$1);
var G__27095 = null;
var G__27096 = (0);
var G__27097 = (0);
seq__26286_27073 = G__27094;
chunk__26287_27074 = G__27095;
count__26288_27075 = G__27096;
i__26289_27076 = G__27097;
continue;
}
} else {
}
}
break;
}

var seq__26290_27098 = cljs.core.seq(node_libs);
var chunk__26291_27099 = null;
var count__26292_27100 = (0);
var i__26293_27101 = (0);
while(true){
if((i__26293_27101 < count__26292_27100)){
var lib_27102 = chunk__26291_27099.cljs$core$IIndexed$_nth$arity$2(null,i__26293_27101);
var vec__26300_27103 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27102);
var lib_SINGLEQUOTE__27104 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26300_27103,(0),null);
var sublib_27105 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26300_27103,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27102)," = require('",lib_SINGLEQUOTE__27104,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27105),";"], 0));


var G__27106 = seq__26290_27098;
var G__27107 = chunk__26291_27099;
var G__27108 = count__26292_27100;
var G__27109 = (i__26293_27101 + (1));
seq__26290_27098 = G__27106;
chunk__26291_27099 = G__27107;
count__26292_27100 = G__27108;
i__26293_27101 = G__27109;
continue;
} else {
var temp__5825__auto___27110 = cljs.core.seq(seq__26290_27098);
if(temp__5825__auto___27110){
var seq__26290_27111__$1 = temp__5825__auto___27110;
if(cljs.core.chunked_seq_QMARK_(seq__26290_27111__$1)){
var c__5694__auto___27112 = cljs.core.chunk_first(seq__26290_27111__$1);
var G__27113 = cljs.core.chunk_rest(seq__26290_27111__$1);
var G__27114 = c__5694__auto___27112;
var G__27115 = cljs.core.count(c__5694__auto___27112);
var G__27116 = (0);
seq__26290_27098 = G__27113;
chunk__26291_27099 = G__27114;
count__26292_27100 = G__27115;
i__26293_27101 = G__27116;
continue;
} else {
var lib_27117 = cljs.core.first(seq__26290_27111__$1);
var vec__26303_27118 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27117);
var lib_SINGLEQUOTE__27119 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26303_27118,(0),null);
var sublib_27120 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26303_27118,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27117)," = require('",lib_SINGLEQUOTE__27119,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27120),";"], 0));


var G__27121 = cljs.core.next(seq__26290_27111__$1);
var G__27122 = null;
var G__27123 = (0);
var G__27124 = (0);
seq__26290_27098 = G__27121;
chunk__26291_27099 = G__27122;
count__26292_27100 = G__27123;
i__26293_27101 = G__27124;
continue;
}
} else {
}
}
break;
}

var seq__26306_27125 = cljs.core.seq(goog_modules);
var chunk__26307_27126 = null;
var count__26308_27127 = (0);
var i__26309_27128 = (0);
while(true){
if((i__26309_27128 < count__26308_27127)){
var lib_27129 = chunk__26307_27126.cljs$core$IIndexed$_nth$arity$2(null,i__26309_27128);
var vec__26325_27130 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27129);
var lib_SINGLEQUOTE__27131 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26325_27130,(0),null);
var sublib_27132 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26325_27130,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27131,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27129)," = goog.module.get('",lib_SINGLEQUOTE__27131,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27132),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27134 = seq__26306_27125;
var G__27135 = chunk__26307_27126;
var G__27136 = count__26308_27127;
var G__27137 = (i__26309_27128 + (1));
seq__26306_27125 = G__27134;
chunk__26307_27126 = G__27135;
count__26308_27127 = G__27136;
i__26309_27128 = G__27137;
continue;
} else {
var temp__5825__auto___27138 = cljs.core.seq(seq__26306_27125);
if(temp__5825__auto___27138){
var seq__26306_27139__$1 = temp__5825__auto___27138;
if(cljs.core.chunked_seq_QMARK_(seq__26306_27139__$1)){
var c__5694__auto___27140 = cljs.core.chunk_first(seq__26306_27139__$1);
var G__27141 = cljs.core.chunk_rest(seq__26306_27139__$1);
var G__27142 = c__5694__auto___27140;
var G__27143 = cljs.core.count(c__5694__auto___27140);
var G__27144 = (0);
seq__26306_27125 = G__27141;
chunk__26307_27126 = G__27142;
count__26308_27127 = G__27143;
i__26309_27128 = G__27144;
continue;
} else {
var lib_27145 = cljs.core.first(seq__26306_27139__$1);
var vec__26328_27146 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27145);
var lib_SINGLEQUOTE__27147 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26328_27146,(0),null);
var sublib_27148 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26328_27146,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27147,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27145)," = goog.module.get('",lib_SINGLEQUOTE__27147,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27148),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27152 = cljs.core.next(seq__26306_27139__$1);
var G__27153 = null;
var G__27154 = (0);
var G__27155 = (0);
seq__26306_27125 = G__27152;
chunk__26307_27126 = G__27153;
count__26308_27127 = G__27154;
i__26309_27128 = G__27155;
continue;
}
} else {
}
}
break;
}

var seq__26331_27156 = cljs.core.seq(global_exports_libs);
var chunk__26332_27157 = null;
var count__26333_27158 = (0);
var i__26334_27159 = (0);
while(true){
if((i__26334_27159 < count__26333_27158)){
var lib_27160 = chunk__26332_27157.cljs$core$IIndexed$_nth$arity$2(null,i__26334_27159);
var map__26339_27161 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27160))));
var map__26339_27162__$1 = cljs.core.__destructure_map(map__26339_27161);
var global_exports_27163 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26339_27162__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27163,lib_27160,options);


var G__27164 = seq__26331_27156;
var G__27165 = chunk__26332_27157;
var G__27166 = count__26333_27158;
var G__27167 = (i__26334_27159 + (1));
seq__26331_27156 = G__27164;
chunk__26332_27157 = G__27165;
count__26333_27158 = G__27166;
i__26334_27159 = G__27167;
continue;
} else {
var temp__5825__auto___27168 = cljs.core.seq(seq__26331_27156);
if(temp__5825__auto___27168){
var seq__26331_27169__$1 = temp__5825__auto___27168;
if(cljs.core.chunked_seq_QMARK_(seq__26331_27169__$1)){
var c__5694__auto___27170 = cljs.core.chunk_first(seq__26331_27169__$1);
var G__27171 = cljs.core.chunk_rest(seq__26331_27169__$1);
var G__27172 = c__5694__auto___27170;
var G__27173 = cljs.core.count(c__5694__auto___27170);
var G__27174 = (0);
seq__26331_27156 = G__27171;
chunk__26332_27157 = G__27172;
count__26333_27158 = G__27173;
i__26334_27159 = G__27174;
continue;
} else {
var lib_27175 = cljs.core.first(seq__26331_27169__$1);
var map__26340_27176 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27175))));
var map__26340_27177__$1 = cljs.core.__destructure_map(map__26340_27176);
var global_exports_27178 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26340_27177__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27178,lib_27175,options);


var G__27183 = cljs.core.next(seq__26331_27169__$1);
var G__27184 = null;
var G__27185 = (0);
var G__27186 = (0);
seq__26331_27156 = G__27183;
chunk__26332_27157 = G__27184;
count__26333_27158 = G__27185;
i__26334_27159 = G__27186;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("if(!COMPILED) ",loaded_libs," = cljs.core.into(",loaded_libs_temp,", ",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([loaded_libs,");"], 0));
} else {
return null;
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26341){
var map__26342 = p__26341;
var map__26342__$1 = cljs.core.__destructure_map(map__26342);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26342__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26343){
var map__26345 = p__26343;
var map__26345__$1 = cljs.core.__destructure_map(map__26345);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26345__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.provide('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),"');");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(name,new cljs.core.Symbol(null,"cljs.core","cljs.core",770546058,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.require('cljs.core');");

if(cljs.core.truth_(new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.analyzer.constants_ns_sym),"');");
} else {
}
}

cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

return cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26346){
var map__26347 = p__26346;
var map__26347__$1 = cljs.core.__destructure_map(map__26347);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26347__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26347__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26347__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26347__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26347__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26348_27187 = cljs.core.seq(protocols);
var chunk__26349_27188 = null;
var count__26350_27189 = (0);
var i__26351_27190 = (0);
while(true){
if((i__26351_27190 < count__26350_27189)){
var protocol_27191 = chunk__26349_27188.cljs$core$IIndexed$_nth$arity$2(null,i__26351_27190);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27191))),"}");


var G__27192 = seq__26348_27187;
var G__27193 = chunk__26349_27188;
var G__27194 = count__26350_27189;
var G__27195 = (i__26351_27190 + (1));
seq__26348_27187 = G__27192;
chunk__26349_27188 = G__27193;
count__26350_27189 = G__27194;
i__26351_27190 = G__27195;
continue;
} else {
var temp__5825__auto___27196 = cljs.core.seq(seq__26348_27187);
if(temp__5825__auto___27196){
var seq__26348_27197__$1 = temp__5825__auto___27196;
if(cljs.core.chunked_seq_QMARK_(seq__26348_27197__$1)){
var c__5694__auto___27198 = cljs.core.chunk_first(seq__26348_27197__$1);
var G__27199 = cljs.core.chunk_rest(seq__26348_27197__$1);
var G__27200 = c__5694__auto___27198;
var G__27201 = cljs.core.count(c__5694__auto___27198);
var G__27202 = (0);
seq__26348_27187 = G__27199;
chunk__26349_27188 = G__27200;
count__26350_27189 = G__27201;
i__26351_27190 = G__27202;
continue;
} else {
var protocol_27205 = cljs.core.first(seq__26348_27197__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27205))),"}");


var G__27209 = cljs.core.next(seq__26348_27197__$1);
var G__27210 = null;
var G__27211 = (0);
var G__27212 = (0);
seq__26348_27187 = G__27209;
chunk__26349_27188 = G__27210;
count__26350_27189 = G__27211;
i__26351_27190 = G__27212;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26352_27213 = cljs.core.seq(fields__$1);
var chunk__26353_27214 = null;
var count__26354_27215 = (0);
var i__26355_27216 = (0);
while(true){
if((i__26355_27216 < count__26354_27215)){
var fld_27217 = chunk__26353_27214.cljs$core$IIndexed$_nth$arity$2(null,i__26355_27216);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27217," = ",fld_27217,";");


var G__27218 = seq__26352_27213;
var G__27219 = chunk__26353_27214;
var G__27220 = count__26354_27215;
var G__27221 = (i__26355_27216 + (1));
seq__26352_27213 = G__27218;
chunk__26353_27214 = G__27219;
count__26354_27215 = G__27220;
i__26355_27216 = G__27221;
continue;
} else {
var temp__5825__auto___27222 = cljs.core.seq(seq__26352_27213);
if(temp__5825__auto___27222){
var seq__26352_27223__$1 = temp__5825__auto___27222;
if(cljs.core.chunked_seq_QMARK_(seq__26352_27223__$1)){
var c__5694__auto___27224 = cljs.core.chunk_first(seq__26352_27223__$1);
var G__27225 = cljs.core.chunk_rest(seq__26352_27223__$1);
var G__27226 = c__5694__auto___27224;
var G__27227 = cljs.core.count(c__5694__auto___27224);
var G__27228 = (0);
seq__26352_27213 = G__27225;
chunk__26353_27214 = G__27226;
count__26354_27215 = G__27227;
i__26355_27216 = G__27228;
continue;
} else {
var fld_27229 = cljs.core.first(seq__26352_27223__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27229," = ",fld_27229,";");


var G__27230 = cljs.core.next(seq__26352_27223__$1);
var G__27231 = null;
var G__27232 = (0);
var G__27233 = (0);
seq__26352_27213 = G__27230;
chunk__26353_27214 = G__27231;
count__26354_27215 = G__27232;
i__26355_27216 = G__27233;
continue;
}
} else {
}
}
break;
}

var seq__26356_27234 = cljs.core.seq(pmasks);
var chunk__26357_27235 = null;
var count__26358_27236 = (0);
var i__26359_27237 = (0);
while(true){
if((i__26359_27237 < count__26358_27236)){
var vec__26366_27238 = chunk__26357_27235.cljs$core$IIndexed$_nth$arity$2(null,i__26359_27237);
var pno_27239 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26366_27238,(0),null);
var pmask_27240 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26366_27238,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27239,"$ = ",pmask_27240,";");


var G__27241 = seq__26356_27234;
var G__27242 = chunk__26357_27235;
var G__27243 = count__26358_27236;
var G__27244 = (i__26359_27237 + (1));
seq__26356_27234 = G__27241;
chunk__26357_27235 = G__27242;
count__26358_27236 = G__27243;
i__26359_27237 = G__27244;
continue;
} else {
var temp__5825__auto___27245 = cljs.core.seq(seq__26356_27234);
if(temp__5825__auto___27245){
var seq__26356_27246__$1 = temp__5825__auto___27245;
if(cljs.core.chunked_seq_QMARK_(seq__26356_27246__$1)){
var c__5694__auto___27247 = cljs.core.chunk_first(seq__26356_27246__$1);
var G__27248 = cljs.core.chunk_rest(seq__26356_27246__$1);
var G__27249 = c__5694__auto___27247;
var G__27250 = cljs.core.count(c__5694__auto___27247);
var G__27251 = (0);
seq__26356_27234 = G__27248;
chunk__26357_27235 = G__27249;
count__26358_27236 = G__27250;
i__26359_27237 = G__27251;
continue;
} else {
var vec__26369_27252 = cljs.core.first(seq__26356_27246__$1);
var pno_27253 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26369_27252,(0),null);
var pmask_27254 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26369_27252,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27253,"$ = ",pmask_27254,";");


var G__27255 = cljs.core.next(seq__26356_27246__$1);
var G__27256 = null;
var G__27257 = (0);
var G__27258 = (0);
seq__26356_27234 = G__27255;
chunk__26357_27235 = G__27256;
count__26358_27236 = G__27257;
i__26359_27237 = G__27258;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");

return cljs.compiler.emit(body);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26372){
var map__26373 = p__26372;
var map__26373__$1 = cljs.core.__destructure_map(map__26373);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26373__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26373__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26373__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26373__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26373__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26374_27259 = cljs.core.seq(protocols);
var chunk__26375_27260 = null;
var count__26376_27261 = (0);
var i__26377_27262 = (0);
while(true){
if((i__26377_27262 < count__26376_27261)){
var protocol_27263 = chunk__26375_27260.cljs$core$IIndexed$_nth$arity$2(null,i__26377_27262);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27263))),"}");


var G__27264 = seq__26374_27259;
var G__27265 = chunk__26375_27260;
var G__27266 = count__26376_27261;
var G__27267 = (i__26377_27262 + (1));
seq__26374_27259 = G__27264;
chunk__26375_27260 = G__27265;
count__26376_27261 = G__27266;
i__26377_27262 = G__27267;
continue;
} else {
var temp__5825__auto___27268 = cljs.core.seq(seq__26374_27259);
if(temp__5825__auto___27268){
var seq__26374_27269__$1 = temp__5825__auto___27268;
if(cljs.core.chunked_seq_QMARK_(seq__26374_27269__$1)){
var c__5694__auto___27270 = cljs.core.chunk_first(seq__26374_27269__$1);
var G__27271 = cljs.core.chunk_rest(seq__26374_27269__$1);
var G__27272 = c__5694__auto___27270;
var G__27273 = cljs.core.count(c__5694__auto___27270);
var G__27274 = (0);
seq__26374_27259 = G__27271;
chunk__26375_27260 = G__27272;
count__26376_27261 = G__27273;
i__26377_27262 = G__27274;
continue;
} else {
var protocol_27279 = cljs.core.first(seq__26374_27269__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27279))),"}");


var G__27280 = cljs.core.next(seq__26374_27269__$1);
var G__27281 = null;
var G__27282 = (0);
var G__27283 = (0);
seq__26374_27259 = G__27280;
chunk__26375_27260 = G__27281;
count__26376_27261 = G__27282;
i__26377_27262 = G__27283;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26378_27284 = cljs.core.seq(fields__$1);
var chunk__26379_27285 = null;
var count__26380_27286 = (0);
var i__26381_27287 = (0);
while(true){
if((i__26381_27287 < count__26380_27286)){
var fld_27288 = chunk__26379_27285.cljs$core$IIndexed$_nth$arity$2(null,i__26381_27287);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27288," = ",fld_27288,";");


var G__27289 = seq__26378_27284;
var G__27290 = chunk__26379_27285;
var G__27291 = count__26380_27286;
var G__27292 = (i__26381_27287 + (1));
seq__26378_27284 = G__27289;
chunk__26379_27285 = G__27290;
count__26380_27286 = G__27291;
i__26381_27287 = G__27292;
continue;
} else {
var temp__5825__auto___27293 = cljs.core.seq(seq__26378_27284);
if(temp__5825__auto___27293){
var seq__26378_27294__$1 = temp__5825__auto___27293;
if(cljs.core.chunked_seq_QMARK_(seq__26378_27294__$1)){
var c__5694__auto___27295 = cljs.core.chunk_first(seq__26378_27294__$1);
var G__27296 = cljs.core.chunk_rest(seq__26378_27294__$1);
var G__27297 = c__5694__auto___27295;
var G__27298 = cljs.core.count(c__5694__auto___27295);
var G__27299 = (0);
seq__26378_27284 = G__27296;
chunk__26379_27285 = G__27297;
count__26380_27286 = G__27298;
i__26381_27287 = G__27299;
continue;
} else {
var fld_27300 = cljs.core.first(seq__26378_27294__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27300," = ",fld_27300,";");


var G__27301 = cljs.core.next(seq__26378_27294__$1);
var G__27302 = null;
var G__27303 = (0);
var G__27304 = (0);
seq__26378_27284 = G__27301;
chunk__26379_27285 = G__27302;
count__26380_27286 = G__27303;
i__26381_27287 = G__27304;
continue;
}
} else {
}
}
break;
}

var seq__26382_27305 = cljs.core.seq(pmasks);
var chunk__26383_27306 = null;
var count__26384_27307 = (0);
var i__26385_27308 = (0);
while(true){
if((i__26385_27308 < count__26384_27307)){
var vec__26392_27309 = chunk__26383_27306.cljs$core$IIndexed$_nth$arity$2(null,i__26385_27308);
var pno_27310 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26392_27309,(0),null);
var pmask_27311 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26392_27309,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27310,"$ = ",pmask_27311,";");


var G__27312 = seq__26382_27305;
var G__27313 = chunk__26383_27306;
var G__27314 = count__26384_27307;
var G__27315 = (i__26385_27308 + (1));
seq__26382_27305 = G__27312;
chunk__26383_27306 = G__27313;
count__26384_27307 = G__27314;
i__26385_27308 = G__27315;
continue;
} else {
var temp__5825__auto___27316 = cljs.core.seq(seq__26382_27305);
if(temp__5825__auto___27316){
var seq__26382_27317__$1 = temp__5825__auto___27316;
if(cljs.core.chunked_seq_QMARK_(seq__26382_27317__$1)){
var c__5694__auto___27318 = cljs.core.chunk_first(seq__26382_27317__$1);
var G__27319 = cljs.core.chunk_rest(seq__26382_27317__$1);
var G__27320 = c__5694__auto___27318;
var G__27321 = cljs.core.count(c__5694__auto___27318);
var G__27322 = (0);
seq__26382_27305 = G__27319;
chunk__26383_27306 = G__27320;
count__26384_27307 = G__27321;
i__26385_27308 = G__27322;
continue;
} else {
var vec__26395_27323 = cljs.core.first(seq__26382_27317__$1);
var pno_27324 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26395_27323,(0),null);
var pmask_27325 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26395_27323,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27324,"$ = ",pmask_27325,";");


var G__27326 = cljs.core.next(seq__26382_27317__$1);
var G__27327 = null;
var G__27328 = (0);
var G__27329 = (0);
seq__26382_27305 = G__27326;
chunk__26383_27306 = G__27327;
count__26384_27307 = G__27328;
i__26385_27308 = G__27329;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");

return cljs.compiler.emit(body);
}));
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26399){
var map__26400 = p__26399;
var map__26400__$1 = cljs.core.__destructure_map(map__26400);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26400__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26400__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26400__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26400__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26400__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(field)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3(target,".",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(field,cljs.core.PersistentHashSet.EMPTY));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(target,".",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(method,cljs.core.PersistentHashSet.EMPTY),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"host-field","host-field",-72662140),(function (ast){
return cljs.compiler.emit_dot(ast);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"host-call","host-call",1059629755),(function (ast){
return cljs.compiler.emit_dot(ast);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26401){
var map__26402 = p__26401;
var map__26402__$1 = cljs.core.__destructure_map(map__26402);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26402__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26402__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26402__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26402__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26402__$1,new cljs.core.Keyword(null,"args","args",1315556576));
if(cljs.core.truth_((function (){var and__5160__auto__ = code;
if(cljs.core.truth_(and__5160__auto__)){
return goog.string.startsWith(clojure.string.trim(code),"/*");
} else {
return and__5160__auto__;
}
})())){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(code);
} else {
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(code)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(code);
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1(null)),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(args,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [null], null))));
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}));
cljs.compiler.emit_constants_table = (function cljs$compiler$emit_constants_table(table){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.provide('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.analyzer.constants_ns_sym),"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.require('cljs.core');");

var seq__26408 = cljs.core.seq(table);
var chunk__26409 = null;
var count__26410 = (0);
var i__26411 = (0);
while(true){
if((i__26411 < count__26410)){
var vec__26418 = chunk__26409.cljs$core$IIndexed$_nth$arity$2(null,i__26411);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26418,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26418,(1),null);
var ns_27334 = cljs.core.namespace(sym);
var name_27335 = cljs.core.name(sym);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.",value," = ");

if((sym instanceof cljs.core.Keyword)){
cljs.compiler.emits_keyword(sym);
} else {
if((sym instanceof cljs.core.Symbol)){
cljs.compiler.emits_symbol(sym);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"Cannot emit constant for type "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(sym))),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"invalid-constant-type","invalid-constant-type",1294847471),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),new cljs.core.Keyword(null,"compilation","compilation",-1328774561)], null));

}
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(";\n");


var G__27336 = seq__26408;
var G__27337 = chunk__26409;
var G__27338 = count__26410;
var G__27339 = (i__26411 + (1));
seq__26408 = G__27336;
chunk__26409 = G__27337;
count__26410 = G__27338;
i__26411 = G__27339;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26408);
if(temp__5825__auto__){
var seq__26408__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26408__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26408__$1);
var G__27340 = cljs.core.chunk_rest(seq__26408__$1);
var G__27341 = c__5694__auto__;
var G__27342 = cljs.core.count(c__5694__auto__);
var G__27343 = (0);
seq__26408 = G__27340;
chunk__26409 = G__27341;
count__26410 = G__27342;
i__26411 = G__27343;
continue;
} else {
var vec__26421 = cljs.core.first(seq__26408__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26421,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26421,(1),null);
var ns_27344 = cljs.core.namespace(sym);
var name_27345 = cljs.core.name(sym);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.",value," = ");

if((sym instanceof cljs.core.Keyword)){
cljs.compiler.emits_keyword(sym);
} else {
if((sym instanceof cljs.core.Symbol)){
cljs.compiler.emits_symbol(sym);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"Cannot emit constant for type "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(sym))),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"invalid-constant-type","invalid-constant-type",1294847471),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),new cljs.core.Keyword(null,"compilation","compilation",-1328774561)], null));

}
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(";\n");


var G__27346 = cljs.core.next(seq__26408__$1);
var G__27347 = null;
var G__27348 = (0);
var G__27349 = (0);
seq__26408 = G__27346;
chunk__26409 = G__27347;
count__26410 = G__27348;
i__26411 = G__27349;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_externs = (function cljs$compiler$emit_externs(var_args){
var G__26425 = arguments.length;
switch (G__26425) {
case 1:
return cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 4:
return cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$1 = (function (externs){
return cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(cljs.core.PersistentVector.EMPTY,externs,cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashSet.EMPTY),(cljs.core.truth_(cljs.env._STAR_compiler_STAR_)?cljs.analyzer.get_externs():null));
}));

(cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4 = (function (prefix,externs,top_level,known_externs){
var ks = cljs.core.seq(cljs.core.keys(externs));
while(true){
if(ks){
var k_27351 = cljs.core.first(ks);
var vec__26426_27352 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27351);
var top_27353 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26426_27352,(0),null);
var prefix_SINGLEQUOTE__27354 = vec__26426_27352;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27351)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27354) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27353)) || (cljs.core.contains_QMARK_(known_externs,top_27353)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27354)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27353);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27354)),";");
}
} else {
}

var m_27355 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27351);
if(cljs.core.empty_QMARK_(m_27355)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27354,m_27355,top_level,known_externs);
}

var G__27356 = cljs.core.next(ks);
ks = G__27356;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

