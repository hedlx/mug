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
var G__26450 = (d__$2 + (1));
var G__26451 = shadow__$1;
d__$1 = G__26450;
G__25642__$1 = G__26451;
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
var map__25648 = p__25646;
var map__25648__$1 = cljs.core.__destructure_map(map__25648);
var name_var = map__25648__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25649 = info;
var map__25649__$1 = cljs.core.__destructure_map(map__25649);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25652 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25652) : cljs.compiler.munge.call(null,G__25652));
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
var G__25655 = arguments.length;
switch (G__25655) {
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
var G__25672 = cp;
switch (G__25672) {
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
var seq__25674_26458 = cljs.core.seq(s);
var chunk__25675_26459 = null;
var count__25676_26460 = (0);
var i__25677_26461 = (0);
while(true){
if((i__25677_26461 < count__25676_26460)){
var c_26462 = chunk__25675_26459.cljs$core$IIndexed$_nth$arity$2(null,i__25677_26461);
sb.append(cljs.compiler.escape_char(c_26462));


var G__26463 = seq__25674_26458;
var G__26464 = chunk__25675_26459;
var G__26465 = count__25676_26460;
var G__26466 = (i__25677_26461 + (1));
seq__25674_26458 = G__26463;
chunk__25675_26459 = G__26464;
count__25676_26460 = G__26465;
i__25677_26461 = G__26466;
continue;
} else {
var temp__5825__auto___26467 = cljs.core.seq(seq__25674_26458);
if(temp__5825__auto___26467){
var seq__25674_26468__$1 = temp__5825__auto___26467;
if(cljs.core.chunked_seq_QMARK_(seq__25674_26468__$1)){
var c__5694__auto___26469 = cljs.core.chunk_first(seq__25674_26468__$1);
var G__26470 = cljs.core.chunk_rest(seq__25674_26468__$1);
var G__26471 = c__5694__auto___26469;
var G__26472 = cljs.core.count(c__5694__auto___26469);
var G__26473 = (0);
seq__25674_26458 = G__26470;
chunk__25675_26459 = G__26471;
count__25676_26460 = G__26472;
i__25677_26461 = G__26473;
continue;
} else {
var c_26474 = cljs.core.first(seq__25674_26468__$1);
sb.append(cljs.compiler.escape_char(c_26474));


var G__26475 = cljs.core.next(seq__25674_26468__$1);
var G__26476 = null;
var G__26477 = (0);
var G__26478 = (0);
seq__25674_26458 = G__26475;
chunk__25675_26459 = G__26476;
count__25676_26460 = G__26477;
i__25677_26461 = G__26478;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25681 = cljs.core.get_global_hierarchy;
return (fexpr__25681.cljs$core$IFn$_invoke$arity$0 ? fexpr__25681.cljs$core$IFn$_invoke$arity$0() : fexpr__25681.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25682_26479 = ast;
var map__25682_26480__$1 = cljs.core.__destructure_map(map__25682_26479);
var env_26481 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682_26480__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26481))){
var map__25683_26482 = env_26481;
var map__25683_26483__$1 = cljs.core.__destructure_map(map__25683_26482);
var line_26484 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683_26483__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26485 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683_26483__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25684 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25686 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25685 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25685.cljs$core$IFn$_invoke$arity$1 ? fexpr__25685.cljs$core$IFn$_invoke$arity$1(G__25686) : fexpr__25685.call(null,G__25686));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25684,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25684;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26484 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26485)?(column_26485 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25706 = arguments.length;
switch (G__25706) {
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
var len__5897__auto___26487 = arguments.length;
var i__5898__auto___26488 = (0);
while(true){
if((i__5898__auto___26488 < len__5897__auto___26487)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26488]));

var G__26489 = (i__5898__auto___26488 + (1));
i__5898__auto___26488 = G__26489;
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
var s_26490 = (function (){var G__25708 = a;
if((!(typeof a === 'string'))){
return G__25708.toString();
} else {
return G__25708;
}
})();
var temp__5829__auto___26491 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26491 == null)){
} else {
var sm_data_26492 = temp__5829__auto___26491;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26492,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25697_SHARP_){
return (p1__25697_SHARP_ + s_26490.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26490], 0));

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

var seq__25712 = cljs.core.seq(xs);
var chunk__25713 = null;
var count__25714 = (0);
var i__25715 = (0);
while(true){
if((i__25715 < count__25714)){
var x = chunk__25713.cljs$core$IIndexed$_nth$arity$2(null,i__25715);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26493 = seq__25712;
var G__26494 = chunk__25713;
var G__26495 = count__25714;
var G__26496 = (i__25715 + (1));
seq__25712 = G__26493;
chunk__25713 = G__26494;
count__25714 = G__26495;
i__25715 = G__26496;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25712);
if(temp__5825__auto__){
var seq__25712__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25712__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25712__$1);
var G__26497 = cljs.core.chunk_rest(seq__25712__$1);
var G__26498 = c__5694__auto__;
var G__26499 = cljs.core.count(c__5694__auto__);
var G__26500 = (0);
seq__25712 = G__26497;
chunk__25713 = G__26498;
count__25714 = G__26499;
i__25715 = G__26500;
continue;
} else {
var x = cljs.core.first(seq__25712__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26501 = cljs.core.next(seq__25712__$1);
var G__26502 = null;
var G__26503 = (0);
var G__26504 = (0);
seq__25712 = G__26501;
chunk__25713 = G__26502;
count__25714 = G__26503;
i__25715 = G__26504;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25700){
var G__25701 = cljs.core.first(seq25700);
var seq25700__$1 = cljs.core.next(seq25700);
var G__25702 = cljs.core.first(seq25700__$1);
var seq25700__$2 = cljs.core.next(seq25700__$1);
var G__25703 = cljs.core.first(seq25700__$2);
var seq25700__$3 = cljs.core.next(seq25700__$2);
var G__25704 = cljs.core.first(seq25700__$3);
var seq25700__$4 = cljs.core.next(seq25700__$3);
var G__25705 = cljs.core.first(seq25700__$4);
var seq25700__$5 = cljs.core.next(seq25700__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25701,G__25702,G__25703,G__25704,G__25705,seq25700__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25719){
var map__25720 = p__25719;
var map__25720__$1 = cljs.core.__destructure_map(map__25720);
var m = map__25720__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25720__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25728 = arguments.length;
switch (G__25728) {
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
var len__5897__auto___26506 = arguments.length;
var i__5898__auto___26507 = (0);
while(true){
if((i__5898__auto___26507 < len__5897__auto___26506)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26507]));

var G__26508 = (i__5898__auto___26507 + (1));
i__5898__auto___26507 = G__26508;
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

var seq__25752_26509 = cljs.core.seq(xs);
var chunk__25753_26510 = null;
var count__25754_26511 = (0);
var i__25755_26512 = (0);
while(true){
if((i__25755_26512 < count__25754_26511)){
var x_26513 = chunk__25753_26510.cljs$core$IIndexed$_nth$arity$2(null,i__25755_26512);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26513);


var G__26514 = seq__25752_26509;
var G__26515 = chunk__25753_26510;
var G__26516 = count__25754_26511;
var G__26517 = (i__25755_26512 + (1));
seq__25752_26509 = G__26514;
chunk__25753_26510 = G__26515;
count__25754_26511 = G__26516;
i__25755_26512 = G__26517;
continue;
} else {
var temp__5825__auto___26518 = cljs.core.seq(seq__25752_26509);
if(temp__5825__auto___26518){
var seq__25752_26519__$1 = temp__5825__auto___26518;
if(cljs.core.chunked_seq_QMARK_(seq__25752_26519__$1)){
var c__5694__auto___26520 = cljs.core.chunk_first(seq__25752_26519__$1);
var G__26521 = cljs.core.chunk_rest(seq__25752_26519__$1);
var G__26522 = c__5694__auto___26520;
var G__26523 = cljs.core.count(c__5694__auto___26520);
var G__26524 = (0);
seq__25752_26509 = G__26521;
chunk__25753_26510 = G__26522;
count__25754_26511 = G__26523;
i__25755_26512 = G__26524;
continue;
} else {
var x_26525 = cljs.core.first(seq__25752_26519__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26525);


var G__26526 = cljs.core.next(seq__25752_26519__$1);
var G__26527 = null;
var G__26528 = (0);
var G__26529 = (0);
seq__25752_26509 = G__26526;
chunk__25753_26510 = G__26527;
count__25754_26511 = G__26528;
i__25755_26512 = G__26529;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25722){
var G__25723 = cljs.core.first(seq25722);
var seq25722__$1 = cljs.core.next(seq25722);
var G__25724 = cljs.core.first(seq25722__$1);
var seq25722__$2 = cljs.core.next(seq25722__$1);
var G__25725 = cljs.core.first(seq25722__$2);
var seq25722__$3 = cljs.core.next(seq25722__$2);
var G__25726 = cljs.core.first(seq25722__$3);
var seq25722__$4 = cljs.core.next(seq25722__$3);
var G__25727 = cljs.core.first(seq25722__$4);
var seq25722__$5 = cljs.core.next(seq25722__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25723,G__25724,G__25725,G__25726,G__25727,seq25722__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25761_26530 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25762_26531 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25763_26532 = true;
var _STAR_print_fn_STAR__temp_val__25764_26533 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25763_26532);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25764_26533);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25762_26531);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25761_26530);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25765 = cljs.core.get_global_hierarchy;
return (fexpr__25765.cljs$core$IFn$_invoke$arity$0 ? fexpr__25765.cljs$core$IFn$_invoke$arity$0() : fexpr__25765.call(null));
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
var vec__25766 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25766,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25766,(1),null);
var G__25769 = ns;
var G__25770 = name;
var G__25771 = (function (){
var G__25772 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25772) : cljs.compiler.emit_constant.call(null,G__25772));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25769,G__25770,G__25771) : cljs.compiler.emit_record_value.call(null,G__25769,G__25770,G__25771));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25773 = cljs.core.keys(x);
var G__25774 = cljs.core.vals(x);
var G__25775 = cljs.compiler.emit_constants_comma_sep;
var G__25776 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25773,G__25774,G__25775,G__25776) : cljs.compiler.emit_map.call(null,G__25773,G__25774,G__25775,G__25776));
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
var G__25777 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25778 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25777,G__25778) : cljs.compiler.emit_with_meta.call(null,G__25777,G__25778));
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
var vec__25787 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25787,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25787,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25787,(2),null);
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
var G__25790 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25790) : x.call(null,G__25790));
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
var G__25791 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25791) : x.call(null,G__25791));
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
var G__25799 = items;
var G__25800 = (function (p1__25798_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25798_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25799,G__25800) : cljs.compiler.emit_js_object.call(null,G__25799,G__25800));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25803){
var map__25804 = p__25803;
var map__25804__$1 = cljs.core.__destructure_map(map__25804);
var ast = map__25804__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25804__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25804__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25804__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25806 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25806__$1 = cljs.core.__destructure_map(map__25806);
var cenv = map__25806__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25807 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25808 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25808) : cljs.compiler.es5_GT__EQ_.call(null,G__25808));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25807,cljs.analyzer.es5_allowed);
} else {
return G__25807;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25809 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25809,reserved);
} else {
return G__25809;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25810_26545 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25810_26546__$1 = (((G__25810_26545 instanceof cljs.core.Keyword))?G__25810_26545.fqn:null);
switch (G__25810_26546__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25811){
var map__25812 = p__25811;
var map__25812__$1 = cljs.core.__destructure_map(map__25812);
var arg = map__25812__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25812__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25812__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25812__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25812__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25813 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25813__$1 = cljs.core.__destructure_map(map__25813);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25813__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25817){
var map__25818 = p__25817;
var map__25818__$1 = cljs.core.__destructure_map(map__25818);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25819_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25819_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25820 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25820) : comma_sep.call(null,G__25820));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25821 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25821) : comma_sep.call(null,G__25821));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25822 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25822) : comma_sep.call(null,G__25822));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25824){
var map__25825 = p__25824;
var map__25825__$1 = cljs.core.__destructure_map(map__25825);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26548 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25823_SHARP_){
return ((typeof p1__25823_SHARP_ === 'string') || ((p1__25823_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26548)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26548),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25833){
var map__25834 = p__25833;
var map__25834__$1 = cljs.core.__destructure_map(map__25834);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25835_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25835_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25836 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25836) : comma_sep.call(null,G__25836));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25837){
var map__25838 = p__25837;
var map__25838__$1 = cljs.core.__destructure_map(map__25838);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26555 = cljs.core.seq(items);
if(temp__5825__auto___26555){
var items_26556__$1 = temp__5825__auto___26555;
var vec__25839_26557 = items_26556__$1;
var seq__25840_26558 = cljs.core.seq(vec__25839_26557);
var first__25841_26559 = cljs.core.first(seq__25840_26558);
var seq__25840_26560__$1 = cljs.core.next(seq__25840_26558);
var vec__25842_26561 = first__25841_26559;
var k_26562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25842_26561,(0),null);
var v_26563 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25842_26561,(1),null);
var r_26564 = seq__25840_26560__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26562),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26563) : emit_js_object_val.call(null,v_26563)));

var seq__25851_26565 = cljs.core.seq(r_26564);
var chunk__25852_26566 = null;
var count__25853_26567 = (0);
var i__25854_26568 = (0);
while(true){
if((i__25854_26568 < count__25853_26567)){
var vec__25864_26569 = chunk__25852_26566.cljs$core$IIndexed$_nth$arity$2(null,i__25854_26568);
var k_26570__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26569,(0),null);
var v_26571__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26569,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26570__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26571__$1) : emit_js_object_val.call(null,v_26571__$1)));


var G__26572 = seq__25851_26565;
var G__26573 = chunk__25852_26566;
var G__26574 = count__25853_26567;
var G__26575 = (i__25854_26568 + (1));
seq__25851_26565 = G__26572;
chunk__25852_26566 = G__26573;
count__25853_26567 = G__26574;
i__25854_26568 = G__26575;
continue;
} else {
var temp__5825__auto___26576__$1 = cljs.core.seq(seq__25851_26565);
if(temp__5825__auto___26576__$1){
var seq__25851_26577__$1 = temp__5825__auto___26576__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25851_26577__$1)){
var c__5694__auto___26578 = cljs.core.chunk_first(seq__25851_26577__$1);
var G__26579 = cljs.core.chunk_rest(seq__25851_26577__$1);
var G__26580 = c__5694__auto___26578;
var G__26581 = cljs.core.count(c__5694__auto___26578);
var G__26582 = (0);
seq__25851_26565 = G__26579;
chunk__25852_26566 = G__26580;
count__25853_26567 = G__26581;
i__25854_26568 = G__26582;
continue;
} else {
var vec__25875_26583 = cljs.core.first(seq__25851_26577__$1);
var k_26584__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25875_26583,(0),null);
var v_26585__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25875_26583,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26584__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26585__$1) : emit_js_object_val.call(null,v_26585__$1)));


var G__26586 = cljs.core.next(seq__25851_26577__$1);
var G__26587 = null;
var G__26588 = (0);
var G__26589 = (0);
seq__25851_26565 = G__26586;
chunk__25852_26566 = G__26587;
count__25853_26567 = G__26588;
i__25854_26568 = G__26589;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25885){
var map__25886 = p__25885;
var map__25886__$1 = cljs.core.__destructure_map(map__25886);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25886__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25886__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25886__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25887){
var map__25888 = p__25887;
var map__25888__$1 = cljs.core.__destructure_map(map__25888);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25927){
var map__25928 = p__25927;
var map__25928__$1 = cljs.core.__destructure_map(map__25928);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25928__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25929){
var map__25930 = p__25929;
var map__25930__$1 = cljs.core.__destructure_map(map__25930);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25930__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25930__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25931 = cljs.analyzer.unwrap_quote(expr);
var map__25931__$1 = cljs.core.__destructure_map(map__25931);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25932 = cljs.analyzer.unwrap_quote(expr);
var map__25932__$1 = cljs.core.__destructure_map(map__25932);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25934 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25933 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25933.cljs$core$IFn$_invoke$arity$1 ? fexpr__25933.cljs$core$IFn$_invoke$arity$1(G__25934) : fexpr__25933.call(null,G__25934));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25964){
var map__25965 = p__25964;
var map__25965__$1 = cljs.core.__destructure_map(map__25965);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25965__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25965__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25965__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25965__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25965__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25967){
var map__25968 = p__25967;
var map__25968__$1 = cljs.core.__destructure_map(map__25968);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25968__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25969){
var map__25970 = p__25969;
var map__25970__$1 = cljs.core.__destructure_map(map__25970);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25970__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25971){
var map__25972 = p__25971;
var map__25972__$1 = cljs.core.__destructure_map(map__25972);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25972__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25972__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25972__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25972__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25978_26594 = cljs.core.seq(nodes);
var chunk__25979_26595 = null;
var count__25980_26596 = (0);
var i__25981_26597 = (0);
while(true){
if((i__25981_26597 < count__25980_26596)){
var map__26031_26598 = chunk__25979_26595.cljs$core$IIndexed$_nth$arity$2(null,i__25981_26597);
var map__26031_26599__$1 = cljs.core.__destructure_map(map__26031_26598);
var ts_26600 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031_26599__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__26032_26601 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031_26599__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__26032_26602__$1 = cljs.core.__destructure_map(map__26032_26601);
var then_26603 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26032_26602__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__26037_26604 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26600));
var chunk__26038_26605 = null;
var count__26039_26606 = (0);
var i__26040_26607 = (0);
while(true){
if((i__26040_26607 < count__26039_26606)){
var test_26608 = chunk__26038_26605.cljs$core$IIndexed$_nth$arity$2(null,i__26040_26607);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26608,":");


var G__26609 = seq__26037_26604;
var G__26610 = chunk__26038_26605;
var G__26611 = count__26039_26606;
var G__26612 = (i__26040_26607 + (1));
seq__26037_26604 = G__26609;
chunk__26038_26605 = G__26610;
count__26039_26606 = G__26611;
i__26040_26607 = G__26612;
continue;
} else {
var temp__5825__auto___26613 = cljs.core.seq(seq__26037_26604);
if(temp__5825__auto___26613){
var seq__26037_26614__$1 = temp__5825__auto___26613;
if(cljs.core.chunked_seq_QMARK_(seq__26037_26614__$1)){
var c__5694__auto___26615 = cljs.core.chunk_first(seq__26037_26614__$1);
var G__26616 = cljs.core.chunk_rest(seq__26037_26614__$1);
var G__26617 = c__5694__auto___26615;
var G__26618 = cljs.core.count(c__5694__auto___26615);
var G__26619 = (0);
seq__26037_26604 = G__26616;
chunk__26038_26605 = G__26617;
count__26039_26606 = G__26618;
i__26040_26607 = G__26619;
continue;
} else {
var test_26620 = cljs.core.first(seq__26037_26614__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26620,":");


var G__26621 = cljs.core.next(seq__26037_26614__$1);
var G__26622 = null;
var G__26623 = (0);
var G__26624 = (0);
seq__26037_26604 = G__26621;
chunk__26038_26605 = G__26622;
count__26039_26606 = G__26623;
i__26040_26607 = G__26624;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26603);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26603);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26625 = seq__25978_26594;
var G__26626 = chunk__25979_26595;
var G__26627 = count__25980_26596;
var G__26628 = (i__25981_26597 + (1));
seq__25978_26594 = G__26625;
chunk__25979_26595 = G__26626;
count__25980_26596 = G__26627;
i__25981_26597 = G__26628;
continue;
} else {
var temp__5825__auto___26629 = cljs.core.seq(seq__25978_26594);
if(temp__5825__auto___26629){
var seq__25978_26630__$1 = temp__5825__auto___26629;
if(cljs.core.chunked_seq_QMARK_(seq__25978_26630__$1)){
var c__5694__auto___26631 = cljs.core.chunk_first(seq__25978_26630__$1);
var G__26632 = cljs.core.chunk_rest(seq__25978_26630__$1);
var G__26633 = c__5694__auto___26631;
var G__26634 = cljs.core.count(c__5694__auto___26631);
var G__26635 = (0);
seq__25978_26594 = G__26632;
chunk__25979_26595 = G__26633;
count__25980_26596 = G__26634;
i__25981_26597 = G__26635;
continue;
} else {
var map__26045_26636 = cljs.core.first(seq__25978_26630__$1);
var map__26045_26637__$1 = cljs.core.__destructure_map(map__26045_26636);
var ts_26638 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26045_26637__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__26046_26639 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26045_26637__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__26046_26640__$1 = cljs.core.__destructure_map(map__26046_26639);
var then_26641 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26046_26640__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__26047_26642 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26638));
var chunk__26048_26643 = null;
var count__26049_26644 = (0);
var i__26050_26645 = (0);
while(true){
if((i__26050_26645 < count__26049_26644)){
var test_26646 = chunk__26048_26643.cljs$core$IIndexed$_nth$arity$2(null,i__26050_26645);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26646,":");


var G__26647 = seq__26047_26642;
var G__26648 = chunk__26048_26643;
var G__26649 = count__26049_26644;
var G__26650 = (i__26050_26645 + (1));
seq__26047_26642 = G__26647;
chunk__26048_26643 = G__26648;
count__26049_26644 = G__26649;
i__26050_26645 = G__26650;
continue;
} else {
var temp__5825__auto___26651__$1 = cljs.core.seq(seq__26047_26642);
if(temp__5825__auto___26651__$1){
var seq__26047_26652__$1 = temp__5825__auto___26651__$1;
if(cljs.core.chunked_seq_QMARK_(seq__26047_26652__$1)){
var c__5694__auto___26653 = cljs.core.chunk_first(seq__26047_26652__$1);
var G__26654 = cljs.core.chunk_rest(seq__26047_26652__$1);
var G__26655 = c__5694__auto___26653;
var G__26656 = cljs.core.count(c__5694__auto___26653);
var G__26657 = (0);
seq__26047_26642 = G__26654;
chunk__26048_26643 = G__26655;
count__26049_26644 = G__26656;
i__26050_26645 = G__26657;
continue;
} else {
var test_26658 = cljs.core.first(seq__26047_26652__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26658,":");


var G__26659 = cljs.core.next(seq__26047_26652__$1);
var G__26660 = null;
var G__26661 = (0);
var G__26662 = (0);
seq__26047_26642 = G__26659;
chunk__26048_26643 = G__26660;
count__26049_26644 = G__26661;
i__26050_26645 = G__26662;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26641);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26641);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26663 = cljs.core.next(seq__25978_26630__$1);
var G__26664 = null;
var G__26665 = (0);
var G__26666 = (0);
seq__25978_26594 = G__26663;
chunk__25979_26595 = G__26664;
count__25980_26596 = G__26665;
i__25981_26597 = G__26666;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__26069){
var map__26070 = p__26069;
var map__26070__$1 = cljs.core.__destructure_map(map__26070);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__26076 = env;
var G__26077 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__26076,G__26077) : cljs.compiler.resolve_type.call(null,G__26076,G__26077));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__26078 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26078,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26078,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__26071_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__26071_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__26071_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__26081 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__26081)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__26081;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__26082 = env;
var G__26083 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__26082,G__26083) : cljs.compiler.resolve_type.call(null,G__26082,G__26083));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26084_SHARP_){
return cljs.compiler.resolve_type(env,p1__26084_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__26087 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__26088 = cljs.core.seq(vec__26087);
var first__26089 = cljs.core.first(seq__26088);
var seq__26088__$1 = cljs.core.next(seq__26088);
var p = first__26089;
var first__26089__$1 = cljs.core.first(seq__26088__$1);
var seq__26088__$2 = cljs.core.next(seq__26088__$1);
var ts = first__26089__$1;
var first__26089__$2 = cljs.core.first(seq__26088__$2);
var seq__26088__$3 = cljs.core.next(seq__26088__$2);
var n = first__26089__$2;
var xs = seq__26088__$3;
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
var vec__26090 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__26091 = cljs.core.seq(vec__26090);
var first__26092 = cljs.core.first(seq__26091);
var seq__26091__$1 = cljs.core.next(seq__26091);
var p = first__26092;
var first__26092__$1 = cljs.core.first(seq__26091__$1);
var seq__26091__$2 = cljs.core.next(seq__26091__$1);
var ts = first__26092__$1;
var xs = seq__26091__$2;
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
var G__26094 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__26093 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__26093.cljs$core$IFn$_invoke$arity$1 ? fexpr__26093.cljs$core$IFn$_invoke$arity$1(G__26094) : fexpr__26093.call(null,G__26094));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__26097 = arguments.length;
switch (G__26097) {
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
var vec__26105 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26095_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__26095_SHARP_);
} else {
return p1__26095_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__26106 = cljs.core.seq(vec__26105);
var first__26107 = cljs.core.first(seq__26106);
var seq__26106__$1 = cljs.core.next(seq__26106);
var x = first__26107;
var ys = seq__26106__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__26108 = cljs.core.seq(ys);
var chunk__26109 = null;
var count__26110 = (0);
var i__26111 = (0);
while(true){
if((i__26111 < count__26110)){
var next_line = chunk__26109.cljs$core$IIndexed$_nth$arity$2(null,i__26111);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26672 = seq__26108;
var G__26673 = chunk__26109;
var G__26674 = count__26110;
var G__26675 = (i__26111 + (1));
seq__26108 = G__26672;
chunk__26109 = G__26673;
count__26110 = G__26674;
i__26111 = G__26675;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26108);
if(temp__5825__auto__){
var seq__26108__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26108__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26108__$1);
var G__26676 = cljs.core.chunk_rest(seq__26108__$1);
var G__26677 = c__5694__auto__;
var G__26678 = cljs.core.count(c__5694__auto__);
var G__26679 = (0);
seq__26108 = G__26676;
chunk__26109 = G__26677;
count__26110 = G__26678;
i__26111 = G__26679;
continue;
} else {
var next_line = cljs.core.first(seq__26108__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26680 = cljs.core.next(seq__26108__$1);
var G__26681 = null;
var G__26682 = (0);
var G__26683 = (0);
seq__26108 = G__26680;
chunk__26109 = G__26681;
count__26110 = G__26682;
i__26111 = G__26683;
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

var seq__26117_26684 = cljs.core.seq(docs__$2);
var chunk__26118_26685 = null;
var count__26119_26686 = (0);
var i__26120_26687 = (0);
while(true){
if((i__26120_26687 < count__26119_26686)){
var e_26688 = chunk__26118_26685.cljs$core$IIndexed$_nth$arity$2(null,i__26120_26687);
if(cljs.core.truth_(e_26688)){
print_comment_lines(e_26688);
} else {
}


var G__26689 = seq__26117_26684;
var G__26690 = chunk__26118_26685;
var G__26691 = count__26119_26686;
var G__26692 = (i__26120_26687 + (1));
seq__26117_26684 = G__26689;
chunk__26118_26685 = G__26690;
count__26119_26686 = G__26691;
i__26120_26687 = G__26692;
continue;
} else {
var temp__5825__auto___26693 = cljs.core.seq(seq__26117_26684);
if(temp__5825__auto___26693){
var seq__26117_26694__$1 = temp__5825__auto___26693;
if(cljs.core.chunked_seq_QMARK_(seq__26117_26694__$1)){
var c__5694__auto___26695 = cljs.core.chunk_first(seq__26117_26694__$1);
var G__26696 = cljs.core.chunk_rest(seq__26117_26694__$1);
var G__26697 = c__5694__auto___26695;
var G__26698 = cljs.core.count(c__5694__auto___26695);
var G__26699 = (0);
seq__26117_26684 = G__26696;
chunk__26118_26685 = G__26697;
count__26119_26686 = G__26698;
i__26120_26687 = G__26699;
continue;
} else {
var e_26700 = cljs.core.first(seq__26117_26694__$1);
if(cljs.core.truth_(e_26700)){
print_comment_lines(e_26700);
} else {
}


var G__26701 = cljs.core.next(seq__26117_26694__$1);
var G__26702 = null;
var G__26703 = (0);
var G__26704 = (0);
seq__26117_26684 = G__26701;
chunk__26118_26685 = G__26702;
count__26119_26686 = G__26703;
i__26120_26687 = G__26704;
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
var and__5160__auto__ = cljs.core.some((function (p1__26122_SHARP_){
return goog.string.startsWith(p1__26122_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__26134){
var map__26136 = p__26134;
var map__26136__$1 = cljs.core.__destructure_map(map__26136);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26136__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__26137){
var map__26138 = p__26137;
var map__26138__$1 = cljs.core.__destructure_map(map__26138);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26138__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26138__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26138__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__26139_26705 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__26140_26706 = null;
var count__26141_26707 = (0);
var i__26142_26708 = (0);
while(true){
if((i__26142_26708 < count__26141_26707)){
var vec__26149_26709 = chunk__26140_26706.cljs$core$IIndexed$_nth$arity$2(null,i__26142_26708);
var i_26710 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26149_26709,(0),null);
var param_26711 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26149_26709,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26711);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26712 = seq__26139_26705;
var G__26713 = chunk__26140_26706;
var G__26714 = count__26141_26707;
var G__26715 = (i__26142_26708 + (1));
seq__26139_26705 = G__26712;
chunk__26140_26706 = G__26713;
count__26141_26707 = G__26714;
i__26142_26708 = G__26715;
continue;
} else {
var temp__5825__auto___26716 = cljs.core.seq(seq__26139_26705);
if(temp__5825__auto___26716){
var seq__26139_26717__$1 = temp__5825__auto___26716;
if(cljs.core.chunked_seq_QMARK_(seq__26139_26717__$1)){
var c__5694__auto___26718 = cljs.core.chunk_first(seq__26139_26717__$1);
var G__26719 = cljs.core.chunk_rest(seq__26139_26717__$1);
var G__26720 = c__5694__auto___26718;
var G__26721 = cljs.core.count(c__5694__auto___26718);
var G__26722 = (0);
seq__26139_26705 = G__26719;
chunk__26140_26706 = G__26720;
count__26141_26707 = G__26721;
i__26142_26708 = G__26722;
continue;
} else {
var vec__26152_26723 = cljs.core.first(seq__26139_26717__$1);
var i_26724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26152_26723,(0),null);
var param_26725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26152_26723,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26725);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26726 = cljs.core.next(seq__26139_26717__$1);
var G__26727 = null;
var G__26728 = (0);
var G__26729 = (0);
seq__26139_26705 = G__26726;
chunk__26140_26706 = G__26727;
count__26141_26707 = G__26728;
i__26142_26708 = G__26729;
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

var seq__26156_26734 = cljs.core.seq(params);
var chunk__26157_26735 = null;
var count__26158_26736 = (0);
var i__26159_26737 = (0);
while(true){
if((i__26159_26737 < count__26158_26736)){
var param_26738 = chunk__26157_26735.cljs$core$IIndexed$_nth$arity$2(null,i__26159_26737);
cljs.compiler.emit(param_26738);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26738,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26739 = seq__26156_26734;
var G__26740 = chunk__26157_26735;
var G__26741 = count__26158_26736;
var G__26742 = (i__26159_26737 + (1));
seq__26156_26734 = G__26739;
chunk__26157_26735 = G__26740;
count__26158_26736 = G__26741;
i__26159_26737 = G__26742;
continue;
} else {
var temp__5825__auto___26743 = cljs.core.seq(seq__26156_26734);
if(temp__5825__auto___26743){
var seq__26156_26744__$1 = temp__5825__auto___26743;
if(cljs.core.chunked_seq_QMARK_(seq__26156_26744__$1)){
var c__5694__auto___26745 = cljs.core.chunk_first(seq__26156_26744__$1);
var G__26746 = cljs.core.chunk_rest(seq__26156_26744__$1);
var G__26747 = c__5694__auto___26745;
var G__26748 = cljs.core.count(c__5694__auto___26745);
var G__26749 = (0);
seq__26156_26734 = G__26746;
chunk__26157_26735 = G__26747;
count__26158_26736 = G__26748;
i__26159_26737 = G__26749;
continue;
} else {
var param_26750 = cljs.core.first(seq__26156_26744__$1);
cljs.compiler.emit(param_26750);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26750,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26751 = cljs.core.next(seq__26156_26744__$1);
var G__26752 = null;
var G__26753 = (0);
var G__26754 = (0);
seq__26156_26734 = G__26751;
chunk__26157_26735 = G__26752;
count__26158_26736 = G__26753;
i__26159_26737 = G__26754;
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

var seq__26161_26755 = cljs.core.seq(params);
var chunk__26162_26756 = null;
var count__26163_26757 = (0);
var i__26164_26758 = (0);
while(true){
if((i__26164_26758 < count__26163_26757)){
var param_26759 = chunk__26162_26756.cljs$core$IIndexed$_nth$arity$2(null,i__26164_26758);
cljs.compiler.emit(param_26759);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26759,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26760 = seq__26161_26755;
var G__26761 = chunk__26162_26756;
var G__26762 = count__26163_26757;
var G__26763 = (i__26164_26758 + (1));
seq__26161_26755 = G__26760;
chunk__26162_26756 = G__26761;
count__26163_26757 = G__26762;
i__26164_26758 = G__26763;
continue;
} else {
var temp__5825__auto___26764 = cljs.core.seq(seq__26161_26755);
if(temp__5825__auto___26764){
var seq__26161_26765__$1 = temp__5825__auto___26764;
if(cljs.core.chunked_seq_QMARK_(seq__26161_26765__$1)){
var c__5694__auto___26766 = cljs.core.chunk_first(seq__26161_26765__$1);
var G__26767 = cljs.core.chunk_rest(seq__26161_26765__$1);
var G__26768 = c__5694__auto___26766;
var G__26769 = cljs.core.count(c__5694__auto___26766);
var G__26770 = (0);
seq__26161_26755 = G__26767;
chunk__26162_26756 = G__26768;
count__26163_26757 = G__26769;
i__26164_26758 = G__26770;
continue;
} else {
var param_26771 = cljs.core.first(seq__26161_26765__$1);
cljs.compiler.emit(param_26771);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26771,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26772 = cljs.core.next(seq__26161_26765__$1);
var G__26773 = null;
var G__26774 = (0);
var G__26775 = (0);
seq__26161_26755 = G__26772;
chunk__26162_26756 = G__26773;
count__26163_26757 = G__26774;
i__26164_26758 = G__26775;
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
var seq__26165 = cljs.core.seq(params);
var chunk__26166 = null;
var count__26167 = (0);
var i__26168 = (0);
while(true){
if((i__26168 < count__26167)){
var param = chunk__26166.cljs$core$IIndexed$_nth$arity$2(null,i__26168);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26776 = seq__26165;
var G__26777 = chunk__26166;
var G__26778 = count__26167;
var G__26779 = (i__26168 + (1));
seq__26165 = G__26776;
chunk__26166 = G__26777;
count__26167 = G__26778;
i__26168 = G__26779;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26165);
if(temp__5825__auto__){
var seq__26165__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26165__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26165__$1);
var G__26780 = cljs.core.chunk_rest(seq__26165__$1);
var G__26781 = c__5694__auto__;
var G__26782 = cljs.core.count(c__5694__auto__);
var G__26783 = (0);
seq__26165 = G__26780;
chunk__26166 = G__26781;
count__26167 = G__26782;
i__26168 = G__26783;
continue;
} else {
var param = cljs.core.first(seq__26165__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26784 = cljs.core.next(seq__26165__$1);
var G__26785 = null;
var G__26786 = (0);
var G__26787 = (0);
seq__26165 = G__26784;
chunk__26166 = G__26785;
count__26167 = G__26786;
i__26168 = G__26787;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__26177){
var map__26178 = p__26177;
var map__26178__$1 = cljs.core.__destructure_map(map__26178);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26178__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26178__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26178__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26178__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26178__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26178__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__26191){
var map__26192 = p__26191;
var map__26192__$1 = cljs.core.__destructure_map(map__26192);
var f = map__26192__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26192__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26788__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26789 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26788__$1);
var delegate_name_26790 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26789)+"__delegate");
var async_26791 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26790," = ",(cljs.core.truth_(async_26791)?"async ":null),"function (");

var seq__26193_26792 = cljs.core.seq(params);
var chunk__26194_26793 = null;
var count__26195_26794 = (0);
var i__26196_26795 = (0);
while(true){
if((i__26196_26795 < count__26195_26794)){
var param_26796 = chunk__26194_26793.cljs$core$IIndexed$_nth$arity$2(null,i__26196_26795);
cljs.compiler.emit(param_26796);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26796,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26801 = seq__26193_26792;
var G__26802 = chunk__26194_26793;
var G__26803 = count__26195_26794;
var G__26804 = (i__26196_26795 + (1));
seq__26193_26792 = G__26801;
chunk__26194_26793 = G__26802;
count__26195_26794 = G__26803;
i__26196_26795 = G__26804;
continue;
} else {
var temp__5825__auto___26805 = cljs.core.seq(seq__26193_26792);
if(temp__5825__auto___26805){
var seq__26193_26806__$1 = temp__5825__auto___26805;
if(cljs.core.chunked_seq_QMARK_(seq__26193_26806__$1)){
var c__5694__auto___26807 = cljs.core.chunk_first(seq__26193_26806__$1);
var G__26808 = cljs.core.chunk_rest(seq__26193_26806__$1);
var G__26809 = c__5694__auto___26807;
var G__26810 = cljs.core.count(c__5694__auto___26807);
var G__26811 = (0);
seq__26193_26792 = G__26808;
chunk__26194_26793 = G__26809;
count__26195_26794 = G__26810;
i__26196_26795 = G__26811;
continue;
} else {
var param_26812 = cljs.core.first(seq__26193_26806__$1);
cljs.compiler.emit(param_26812);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26812,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26813 = cljs.core.next(seq__26193_26806__$1);
var G__26814 = null;
var G__26815 = (0);
var G__26816 = (0);
seq__26193_26792 = G__26813;
chunk__26194_26793 = G__26814;
count__26195_26794 = G__26815;
i__26196_26795 = G__26816;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26789," = ",(cljs.core.truth_(async_26791)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26817 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26817,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26790,".call(this,");

var seq__26197_26818 = cljs.core.seq(params);
var chunk__26198_26819 = null;
var count__26199_26820 = (0);
var i__26200_26821 = (0);
while(true){
if((i__26200_26821 < count__26199_26820)){
var param_26822 = chunk__26198_26819.cljs$core$IIndexed$_nth$arity$2(null,i__26200_26821);
cljs.compiler.emit(param_26822);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26822,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26823 = seq__26197_26818;
var G__26824 = chunk__26198_26819;
var G__26825 = count__26199_26820;
var G__26826 = (i__26200_26821 + (1));
seq__26197_26818 = G__26823;
chunk__26198_26819 = G__26824;
count__26199_26820 = G__26825;
i__26200_26821 = G__26826;
continue;
} else {
var temp__5825__auto___26827 = cljs.core.seq(seq__26197_26818);
if(temp__5825__auto___26827){
var seq__26197_26828__$1 = temp__5825__auto___26827;
if(cljs.core.chunked_seq_QMARK_(seq__26197_26828__$1)){
var c__5694__auto___26829 = cljs.core.chunk_first(seq__26197_26828__$1);
var G__26830 = cljs.core.chunk_rest(seq__26197_26828__$1);
var G__26831 = c__5694__auto___26829;
var G__26832 = cljs.core.count(c__5694__auto___26829);
var G__26833 = (0);
seq__26197_26818 = G__26830;
chunk__26198_26819 = G__26831;
count__26199_26820 = G__26832;
i__26200_26821 = G__26833;
continue;
} else {
var param_26834 = cljs.core.first(seq__26197_26828__$1);
cljs.compiler.emit(param_26834);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26834,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26835 = cljs.core.next(seq__26197_26828__$1);
var G__26836 = null;
var G__26837 = (0);
var G__26838 = (0);
seq__26197_26818 = G__26835;
chunk__26198_26819 = G__26836;
count__26199_26820 = G__26837;
i__26200_26821 = G__26838;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26789,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26789,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26788__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26789,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26790,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26789,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__26204){
var map__26205 = p__26204;
var map__26205__$1 = cljs.core.__destructure_map(map__26205);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26205__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__26201_SHARP_){
var and__5160__auto__ = p1__26201_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__26201_SHARP_));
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
var name_26839__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26840 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26839__$1);
var maxparams_26841 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26842 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26840)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26843 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__26202_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__26202_SHARP_)));
}),cljs.core.seq(mmap_26842));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26840," = null;");

var seq__26206_26844 = cljs.core.seq(ms_26843);
var chunk__26207_26845 = null;
var count__26208_26846 = (0);
var i__26209_26847 = (0);
while(true){
if((i__26209_26847 < count__26208_26846)){
var vec__26216_26848 = chunk__26207_26845.cljs$core$IIndexed$_nth$arity$2(null,i__26209_26847);
var n_26849 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26216_26848,(0),null);
var meth_26850 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26216_26848,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26849," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26850))){
cljs.compiler.emit_variadic_fn_method(meth_26850);
} else {
cljs.compiler.emit_fn_method(meth_26850);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26851 = seq__26206_26844;
var G__26852 = chunk__26207_26845;
var G__26853 = count__26208_26846;
var G__26854 = (i__26209_26847 + (1));
seq__26206_26844 = G__26851;
chunk__26207_26845 = G__26852;
count__26208_26846 = G__26853;
i__26209_26847 = G__26854;
continue;
} else {
var temp__5825__auto___26855 = cljs.core.seq(seq__26206_26844);
if(temp__5825__auto___26855){
var seq__26206_26856__$1 = temp__5825__auto___26855;
if(cljs.core.chunked_seq_QMARK_(seq__26206_26856__$1)){
var c__5694__auto___26857 = cljs.core.chunk_first(seq__26206_26856__$1);
var G__26858 = cljs.core.chunk_rest(seq__26206_26856__$1);
var G__26859 = c__5694__auto___26857;
var G__26860 = cljs.core.count(c__5694__auto___26857);
var G__26861 = (0);
seq__26206_26844 = G__26858;
chunk__26207_26845 = G__26859;
count__26208_26846 = G__26860;
i__26209_26847 = G__26861;
continue;
} else {
var vec__26219_26862 = cljs.core.first(seq__26206_26856__$1);
var n_26863 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26219_26862,(0),null);
var meth_26864 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26219_26862,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26863," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26864))){
cljs.compiler.emit_variadic_fn_method(meth_26864);
} else {
cljs.compiler.emit_fn_method(meth_26864);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26865 = cljs.core.next(seq__26206_26856__$1);
var G__26866 = null;
var G__26867 = (0);
var G__26868 = (0);
seq__26206_26844 = G__26865;
chunk__26207_26845 = G__26866;
count__26208_26846 = G__26867;
i__26209_26847 = G__26868;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26840," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26841),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26841)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26841));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__26222_26869 = cljs.core.seq(ms_26843);
var chunk__26223_26870 = null;
var count__26224_26871 = (0);
var i__26225_26872 = (0);
while(true){
if((i__26225_26872 < count__26224_26871)){
var vec__26232_26873 = chunk__26223_26870.cljs$core$IIndexed$_nth$arity$2(null,i__26225_26872);
var n_26874 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26232_26873,(0),null);
var meth_26875 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26232_26873,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26875))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26876 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26876," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26877 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26876," = new cljs.core.IndexedSeq(",a_26877,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26874,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26841)),(((cljs.core.count(maxparams_26841) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26876,");"], 0));
} else {
var pcnt_26878 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26875));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26878,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26874,".call(this",(((pcnt_26878 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26878,maxparams_26841)),null,(1),null)),(2),null))),");");
}


var G__26879 = seq__26222_26869;
var G__26880 = chunk__26223_26870;
var G__26881 = count__26224_26871;
var G__26882 = (i__26225_26872 + (1));
seq__26222_26869 = G__26879;
chunk__26223_26870 = G__26880;
count__26224_26871 = G__26881;
i__26225_26872 = G__26882;
continue;
} else {
var temp__5825__auto___26883 = cljs.core.seq(seq__26222_26869);
if(temp__5825__auto___26883){
var seq__26222_26884__$1 = temp__5825__auto___26883;
if(cljs.core.chunked_seq_QMARK_(seq__26222_26884__$1)){
var c__5694__auto___26885 = cljs.core.chunk_first(seq__26222_26884__$1);
var G__26886 = cljs.core.chunk_rest(seq__26222_26884__$1);
var G__26887 = c__5694__auto___26885;
var G__26888 = cljs.core.count(c__5694__auto___26885);
var G__26889 = (0);
seq__26222_26869 = G__26886;
chunk__26223_26870 = G__26887;
count__26224_26871 = G__26888;
i__26225_26872 = G__26889;
continue;
} else {
var vec__26235_26890 = cljs.core.first(seq__26222_26884__$1);
var n_26891 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26235_26890,(0),null);
var meth_26892 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26235_26890,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26892))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26893 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26893," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26894 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26893," = new cljs.core.IndexedSeq(",a_26894,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26891,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26841)),(((cljs.core.count(maxparams_26841) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26893,");"], 0));
} else {
var pcnt_26895 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26892));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26895,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26891,".call(this",(((pcnt_26895 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26895,maxparams_26841)),null,(1),null)),(2),null))),");");
}


var G__26896 = cljs.core.next(seq__26222_26884__$1);
var G__26897 = null;
var G__26898 = (0);
var G__26899 = (0);
seq__26222_26869 = G__26896;
chunk__26223_26870 = G__26897;
count__26224_26871 = G__26898;
i__26225_26872 = G__26899;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26900 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26843)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26900,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26840,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26840,".cljs$lang$applyTo = ",cljs.core.some((function (p1__26203_SHARP_){
var vec__26238 = p1__26203_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26238,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26238,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26843),".cljs$lang$applyTo;");
} else {
}

var seq__26241_26901 = cljs.core.seq(ms_26843);
var chunk__26242_26902 = null;
var count__26243_26903 = (0);
var i__26244_26904 = (0);
while(true){
if((i__26244_26904 < count__26243_26903)){
var vec__26251_26905 = chunk__26242_26902.cljs$core$IIndexed$_nth$arity$2(null,i__26244_26904);
var n_26906 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26251_26905,(0),null);
var meth_26907 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26251_26905,(1),null);
var c_26908 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26907));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26907))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26840,".cljs$core$IFn$_invoke$arity$variadic = ",n_26906,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26840,".cljs$core$IFn$_invoke$arity$",c_26908," = ",n_26906,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26909 = seq__26241_26901;
var G__26910 = chunk__26242_26902;
var G__26911 = count__26243_26903;
var G__26912 = (i__26244_26904 + (1));
seq__26241_26901 = G__26909;
chunk__26242_26902 = G__26910;
count__26243_26903 = G__26911;
i__26244_26904 = G__26912;
continue;
} else {
var temp__5825__auto___26913 = cljs.core.seq(seq__26241_26901);
if(temp__5825__auto___26913){
var seq__26241_26914__$1 = temp__5825__auto___26913;
if(cljs.core.chunked_seq_QMARK_(seq__26241_26914__$1)){
var c__5694__auto___26915 = cljs.core.chunk_first(seq__26241_26914__$1);
var G__26916 = cljs.core.chunk_rest(seq__26241_26914__$1);
var G__26917 = c__5694__auto___26915;
var G__26918 = cljs.core.count(c__5694__auto___26915);
var G__26919 = (0);
seq__26241_26901 = G__26916;
chunk__26242_26902 = G__26917;
count__26243_26903 = G__26918;
i__26244_26904 = G__26919;
continue;
} else {
var vec__26254_26920 = cljs.core.first(seq__26241_26914__$1);
var n_26921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26254_26920,(0),null);
var meth_26922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26254_26920,(1),null);
var c_26923 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26922));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26922))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26840,".cljs$core$IFn$_invoke$arity$variadic = ",n_26921,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26840,".cljs$core$IFn$_invoke$arity$",c_26923," = ",n_26921,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26924 = cljs.core.next(seq__26241_26914__$1);
var G__26925 = null;
var G__26926 = (0);
var G__26927 = (0);
seq__26241_26901 = G__26924;
chunk__26242_26902 = G__26925;
count__26243_26903 = G__26926;
i__26244_26904 = G__26927;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26840,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26257){
var map__26258 = p__26257;
var map__26258__$1 = cljs.core.__destructure_map(map__26258);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26258__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26258__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26258__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26259_26928 = cljs.core.seq(statements);
var chunk__26260_26929 = null;
var count__26261_26930 = (0);
var i__26262_26931 = (0);
while(true){
if((i__26262_26931 < count__26261_26930)){
var s_26932 = chunk__26260_26929.cljs$core$IIndexed$_nth$arity$2(null,i__26262_26931);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26932);


var G__26933 = seq__26259_26928;
var G__26934 = chunk__26260_26929;
var G__26935 = count__26261_26930;
var G__26936 = (i__26262_26931 + (1));
seq__26259_26928 = G__26933;
chunk__26260_26929 = G__26934;
count__26261_26930 = G__26935;
i__26262_26931 = G__26936;
continue;
} else {
var temp__5825__auto___26937 = cljs.core.seq(seq__26259_26928);
if(temp__5825__auto___26937){
var seq__26259_26938__$1 = temp__5825__auto___26937;
if(cljs.core.chunked_seq_QMARK_(seq__26259_26938__$1)){
var c__5694__auto___26939 = cljs.core.chunk_first(seq__26259_26938__$1);
var G__26940 = cljs.core.chunk_rest(seq__26259_26938__$1);
var G__26941 = c__5694__auto___26939;
var G__26942 = cljs.core.count(c__5694__auto___26939);
var G__26943 = (0);
seq__26259_26928 = G__26940;
chunk__26260_26929 = G__26941;
count__26261_26930 = G__26942;
i__26262_26931 = G__26943;
continue;
} else {
var s_26944 = cljs.core.first(seq__26259_26938__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26944);


var G__26945 = cljs.core.next(seq__26259_26938__$1);
var G__26946 = null;
var G__26947 = (0);
var G__26948 = (0);
seq__26259_26928 = G__26945;
chunk__26260_26929 = G__26946;
count__26261_26930 = G__26947;
i__26262_26931 = G__26948;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26263){
var map__26264 = p__26263;
var map__26264__$1 = cljs.core.__destructure_map(map__26264);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26264__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26265,is_loop){
var map__26266 = p__26265;
var map__26266__$1 = cljs.core.__destructure_map(map__26266);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26266__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26266__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26266__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26267_26949 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26268_26950 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26268_26950);

try{var seq__26269_26951 = cljs.core.seq(bindings);
var chunk__26270_26952 = null;
var count__26271_26953 = (0);
var i__26272_26954 = (0);
while(true){
if((i__26272_26954 < count__26271_26953)){
var map__26275_26955 = chunk__26270_26952.cljs$core$IIndexed$_nth$arity$2(null,i__26272_26954);
var map__26275_26956__$1 = cljs.core.__destructure_map(map__26275_26955);
var binding_26957 = map__26275_26956__$1;
var init_26958 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26275_26956__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26957);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26958,";");


var G__26959 = seq__26269_26951;
var G__26960 = chunk__26270_26952;
var G__26961 = count__26271_26953;
var G__26962 = (i__26272_26954 + (1));
seq__26269_26951 = G__26959;
chunk__26270_26952 = G__26960;
count__26271_26953 = G__26961;
i__26272_26954 = G__26962;
continue;
} else {
var temp__5825__auto___26963 = cljs.core.seq(seq__26269_26951);
if(temp__5825__auto___26963){
var seq__26269_26964__$1 = temp__5825__auto___26963;
if(cljs.core.chunked_seq_QMARK_(seq__26269_26964__$1)){
var c__5694__auto___26965 = cljs.core.chunk_first(seq__26269_26964__$1);
var G__26966 = cljs.core.chunk_rest(seq__26269_26964__$1);
var G__26967 = c__5694__auto___26965;
var G__26968 = cljs.core.count(c__5694__auto___26965);
var G__26969 = (0);
seq__26269_26951 = G__26966;
chunk__26270_26952 = G__26967;
count__26271_26953 = G__26968;
i__26272_26954 = G__26969;
continue;
} else {
var map__26276_26970 = cljs.core.first(seq__26269_26964__$1);
var map__26276_26971__$1 = cljs.core.__destructure_map(map__26276_26970);
var binding_26972 = map__26276_26971__$1;
var init_26973 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26276_26971__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26972);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26973,";");


var G__26974 = cljs.core.next(seq__26269_26964__$1);
var G__26975 = null;
var G__26976 = (0);
var G__26977 = (0);
seq__26269_26951 = G__26974;
chunk__26270_26952 = G__26975;
count__26271_26953 = G__26976;
i__26272_26954 = G__26977;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26267_26949);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26277){
var map__26278 = p__26277;
var map__26278__$1 = cljs.core.__destructure_map(map__26278);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26981 = cljs.core.count(exprs);
var i_26982 = (0);
while(true){
if((i_26982 < n__5762__auto___26981)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26982) : temps.call(null,i_26982))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26982) : exprs.call(null,i_26982)),";");

var G__26983 = (i_26982 + (1));
i_26982 = G__26983;
continue;
} else {
}
break;
}

var n__5762__auto___26984 = cljs.core.count(exprs);
var i_26985 = (0);
while(true){
if((i_26985 < n__5762__auto___26984)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26985) : params.call(null,i_26985)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26985) : temps.call(null,i_26985)),";");

var G__26986 = (i_26985 + (1));
i_26985 = G__26986;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26279){
var map__26280 = p__26279;
var map__26280__$1 = cljs.core.__destructure_map(map__26280);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26281_26987 = cljs.core.seq(bindings);
var chunk__26282_26988 = null;
var count__26283_26989 = (0);
var i__26284_26990 = (0);
while(true){
if((i__26284_26990 < count__26283_26989)){
var map__26287_26991 = chunk__26282_26988.cljs$core$IIndexed$_nth$arity$2(null,i__26284_26990);
var map__26287_26992__$1 = cljs.core.__destructure_map(map__26287_26991);
var binding_26993 = map__26287_26992__$1;
var init_26994 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26287_26992__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26993)," = ",init_26994,";");


var G__26995 = seq__26281_26987;
var G__26996 = chunk__26282_26988;
var G__26997 = count__26283_26989;
var G__26998 = (i__26284_26990 + (1));
seq__26281_26987 = G__26995;
chunk__26282_26988 = G__26996;
count__26283_26989 = G__26997;
i__26284_26990 = G__26998;
continue;
} else {
var temp__5825__auto___26999 = cljs.core.seq(seq__26281_26987);
if(temp__5825__auto___26999){
var seq__26281_27000__$1 = temp__5825__auto___26999;
if(cljs.core.chunked_seq_QMARK_(seq__26281_27000__$1)){
var c__5694__auto___27001 = cljs.core.chunk_first(seq__26281_27000__$1);
var G__27002 = cljs.core.chunk_rest(seq__26281_27000__$1);
var G__27003 = c__5694__auto___27001;
var G__27004 = cljs.core.count(c__5694__auto___27001);
var G__27005 = (0);
seq__26281_26987 = G__27002;
chunk__26282_26988 = G__27003;
count__26283_26989 = G__27004;
i__26284_26990 = G__27005;
continue;
} else {
var map__26288_27006 = cljs.core.first(seq__26281_27000__$1);
var map__26288_27007__$1 = cljs.core.__destructure_map(map__26288_27006);
var binding_27008 = map__26288_27007__$1;
var init_27009 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26288_27007__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27008)," = ",init_27009,";");


var G__27010 = cljs.core.next(seq__26281_27000__$1);
var G__27011 = null;
var G__27012 = (0);
var G__27013 = (0);
seq__26281_26987 = G__27010;
chunk__26282_26988 = G__27011;
count__26283_26989 = G__27012;
i__26284_26990 = G__27013;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26291){
var map__26292 = p__26291;
var map__26292__$1 = cljs.core.__destructure_map(map__26292);
var expr = map__26292__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26292__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26292__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26292__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26296 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26296.cljs$core$IFn$_invoke$arity$1 ? fexpr__26296.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26296.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26297 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26297.cljs$core$IFn$_invoke$arity$1 ? fexpr__26297.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26297.call(null,first_arg_tag));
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
var vec__26293 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26289_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26289_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26290_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26290_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26293,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26293,(1),null);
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
var pimpl_27017 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27017,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27018 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27018,args)),(((mfa_27018 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27018,args)),"], 0))"], 0));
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
var G__26299 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__26298 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__26298.cljs$core$IFn$_invoke$arity$1 ? fexpr__26298.cljs$core$IFn$_invoke$arity$1(G__26299) : fexpr__26298.call(null,G__26299));
} else {
return and__5160__auto__;
}
})())){
var fprop_27019 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27019," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27019,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27019," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27019,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__26300){
var map__26301 = p__26300;
var map__26301__$1 = cljs.core.__destructure_map(map__26301);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26301__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26301__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26301__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__26302){
var map__26303 = p__26302;
var map__26303__$1 = cljs.core.__destructure_map(map__26303);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__26304){
var map__26305 = p__26304;
var map__26305__$1 = cljs.core.__destructure_map(map__26305);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26306_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__26306_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__26307 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26307,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26307,(1),null);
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
var map__26310 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__26310__$1 = cljs.core.__destructure_map(map__26310);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26310__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26310__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__26311 = options;
var map__26311__$1 = cljs.core.__destructure_map(map__26311);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26311__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26311__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26311__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__26312 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__26318 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__26318__$1 = cljs.core.__destructure_map(map__26318);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26318__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26318__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26312,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26312,(1),null);
var vec__26315 = (function (){var map__26319 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__26319__$1 = cljs.core.__destructure_map(map__26319);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26319__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26319__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26315,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26315,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__26320_27025 = cljs.core.seq(libs_to_load__$1);
var chunk__26321_27026 = null;
var count__26322_27027 = (0);
var i__26323_27028 = (0);
while(true){
if((i__26323_27028 < count__26322_27027)){
var lib_27029 = chunk__26321_27026.cljs$core$IIndexed$_nth$arity$2(null,i__26323_27028);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27029)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27029),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27029),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27029),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27029),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27029,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27029),"');");
}

}
}
}


var G__27032 = seq__26320_27025;
var G__27033 = chunk__26321_27026;
var G__27034 = count__26322_27027;
var G__27035 = (i__26323_27028 + (1));
seq__26320_27025 = G__27032;
chunk__26321_27026 = G__27033;
count__26322_27027 = G__27034;
i__26323_27028 = G__27035;
continue;
} else {
var temp__5825__auto___27036 = cljs.core.seq(seq__26320_27025);
if(temp__5825__auto___27036){
var seq__26320_27037__$1 = temp__5825__auto___27036;
if(cljs.core.chunked_seq_QMARK_(seq__26320_27037__$1)){
var c__5694__auto___27038 = cljs.core.chunk_first(seq__26320_27037__$1);
var G__27039 = cljs.core.chunk_rest(seq__26320_27037__$1);
var G__27040 = c__5694__auto___27038;
var G__27041 = cljs.core.count(c__5694__auto___27038);
var G__27042 = (0);
seq__26320_27025 = G__27039;
chunk__26321_27026 = G__27040;
count__26322_27027 = G__27041;
i__26323_27028 = G__27042;
continue;
} else {
var lib_27043 = cljs.core.first(seq__26320_27037__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27043)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27043),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27043),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27043),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27043),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27043,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27043),"');");
}

}
}
}


var G__27044 = cljs.core.next(seq__26320_27037__$1);
var G__27045 = null;
var G__27046 = (0);
var G__27047 = (0);
seq__26320_27025 = G__27044;
chunk__26321_27026 = G__27045;
count__26322_27027 = G__27046;
i__26323_27028 = G__27047;
continue;
}
} else {
}
}
break;
}

var seq__26324_27048 = cljs.core.seq(node_libs);
var chunk__26325_27049 = null;
var count__26326_27050 = (0);
var i__26327_27051 = (0);
while(true){
if((i__26327_27051 < count__26326_27050)){
var lib_27052 = chunk__26325_27049.cljs$core$IIndexed$_nth$arity$2(null,i__26327_27051);
var vec__26334_27053 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27052);
var lib_SINGLEQUOTE__27054 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26334_27053,(0),null);
var sublib_27055 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26334_27053,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27052)," = require('",lib_SINGLEQUOTE__27054,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27055),";"], 0));


var G__27056 = seq__26324_27048;
var G__27057 = chunk__26325_27049;
var G__27058 = count__26326_27050;
var G__27059 = (i__26327_27051 + (1));
seq__26324_27048 = G__27056;
chunk__26325_27049 = G__27057;
count__26326_27050 = G__27058;
i__26327_27051 = G__27059;
continue;
} else {
var temp__5825__auto___27060 = cljs.core.seq(seq__26324_27048);
if(temp__5825__auto___27060){
var seq__26324_27061__$1 = temp__5825__auto___27060;
if(cljs.core.chunked_seq_QMARK_(seq__26324_27061__$1)){
var c__5694__auto___27066 = cljs.core.chunk_first(seq__26324_27061__$1);
var G__27067 = cljs.core.chunk_rest(seq__26324_27061__$1);
var G__27068 = c__5694__auto___27066;
var G__27069 = cljs.core.count(c__5694__auto___27066);
var G__27070 = (0);
seq__26324_27048 = G__27067;
chunk__26325_27049 = G__27068;
count__26326_27050 = G__27069;
i__26327_27051 = G__27070;
continue;
} else {
var lib_27071 = cljs.core.first(seq__26324_27061__$1);
var vec__26337_27072 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27071);
var lib_SINGLEQUOTE__27073 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26337_27072,(0),null);
var sublib_27074 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26337_27072,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27071)," = require('",lib_SINGLEQUOTE__27073,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27074),";"], 0));


var G__27079 = cljs.core.next(seq__26324_27061__$1);
var G__27080 = null;
var G__27081 = (0);
var G__27082 = (0);
seq__26324_27048 = G__27079;
chunk__26325_27049 = G__27080;
count__26326_27050 = G__27081;
i__26327_27051 = G__27082;
continue;
}
} else {
}
}
break;
}

var seq__26340_27086 = cljs.core.seq(goog_modules);
var chunk__26341_27087 = null;
var count__26342_27088 = (0);
var i__26343_27089 = (0);
while(true){
if((i__26343_27089 < count__26342_27088)){
var lib_27091 = chunk__26341_27087.cljs$core$IIndexed$_nth$arity$2(null,i__26343_27089);
var vec__26350_27092 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27091);
var lib_SINGLEQUOTE__27093 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26350_27092,(0),null);
var sublib_27094 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26350_27092,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27093,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27091)," = goog.module.get('",lib_SINGLEQUOTE__27093,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27094),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27095 = seq__26340_27086;
var G__27096 = chunk__26341_27087;
var G__27097 = count__26342_27088;
var G__27098 = (i__26343_27089 + (1));
seq__26340_27086 = G__27095;
chunk__26341_27087 = G__27096;
count__26342_27088 = G__27097;
i__26343_27089 = G__27098;
continue;
} else {
var temp__5825__auto___27099 = cljs.core.seq(seq__26340_27086);
if(temp__5825__auto___27099){
var seq__26340_27100__$1 = temp__5825__auto___27099;
if(cljs.core.chunked_seq_QMARK_(seq__26340_27100__$1)){
var c__5694__auto___27101 = cljs.core.chunk_first(seq__26340_27100__$1);
var G__27102 = cljs.core.chunk_rest(seq__26340_27100__$1);
var G__27103 = c__5694__auto___27101;
var G__27104 = cljs.core.count(c__5694__auto___27101);
var G__27105 = (0);
seq__26340_27086 = G__27102;
chunk__26341_27087 = G__27103;
count__26342_27088 = G__27104;
i__26343_27089 = G__27105;
continue;
} else {
var lib_27106 = cljs.core.first(seq__26340_27100__$1);
var vec__26353_27107 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27106);
var lib_SINGLEQUOTE__27108 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26353_27107,(0),null);
var sublib_27109 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26353_27107,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27108,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27106)," = goog.module.get('",lib_SINGLEQUOTE__27108,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27109),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27110 = cljs.core.next(seq__26340_27100__$1);
var G__27111 = null;
var G__27112 = (0);
var G__27113 = (0);
seq__26340_27086 = G__27110;
chunk__26341_27087 = G__27111;
count__26342_27088 = G__27112;
i__26343_27089 = G__27113;
continue;
}
} else {
}
}
break;
}

var seq__26356_27114 = cljs.core.seq(global_exports_libs);
var chunk__26357_27115 = null;
var count__26358_27116 = (0);
var i__26359_27117 = (0);
while(true){
if((i__26359_27117 < count__26358_27116)){
var lib_27118 = chunk__26357_27115.cljs$core$IIndexed$_nth$arity$2(null,i__26359_27117);
var map__26362_27119 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27118))));
var map__26362_27120__$1 = cljs.core.__destructure_map(map__26362_27119);
var global_exports_27121 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26362_27120__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27121,lib_27118,options);


var G__27122 = seq__26356_27114;
var G__27123 = chunk__26357_27115;
var G__27124 = count__26358_27116;
var G__27125 = (i__26359_27117 + (1));
seq__26356_27114 = G__27122;
chunk__26357_27115 = G__27123;
count__26358_27116 = G__27124;
i__26359_27117 = G__27125;
continue;
} else {
var temp__5825__auto___27126 = cljs.core.seq(seq__26356_27114);
if(temp__5825__auto___27126){
var seq__26356_27127__$1 = temp__5825__auto___27126;
if(cljs.core.chunked_seq_QMARK_(seq__26356_27127__$1)){
var c__5694__auto___27128 = cljs.core.chunk_first(seq__26356_27127__$1);
var G__27129 = cljs.core.chunk_rest(seq__26356_27127__$1);
var G__27130 = c__5694__auto___27128;
var G__27131 = cljs.core.count(c__5694__auto___27128);
var G__27132 = (0);
seq__26356_27114 = G__27129;
chunk__26357_27115 = G__27130;
count__26358_27116 = G__27131;
i__26359_27117 = G__27132;
continue;
} else {
var lib_27133 = cljs.core.first(seq__26356_27127__$1);
var map__26363_27134 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27133))));
var map__26363_27135__$1 = cljs.core.__destructure_map(map__26363_27134);
var global_exports_27136 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26363_27135__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27136,lib_27133,options);


var G__27137 = cljs.core.next(seq__26356_27127__$1);
var G__27138 = null;
var G__27139 = (0);
var G__27140 = (0);
seq__26356_27114 = G__27137;
chunk__26357_27115 = G__27138;
count__26358_27116 = G__27139;
i__26359_27117 = G__27140;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26364){
var map__26365 = p__26364;
var map__26365__$1 = cljs.core.__destructure_map(map__26365);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26366){
var map__26367 = p__26366;
var map__26367__$1 = cljs.core.__destructure_map(map__26367);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26368){
var map__26369 = p__26368;
var map__26369__$1 = cljs.core.__destructure_map(map__26369);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26370_27141 = cljs.core.seq(protocols);
var chunk__26371_27142 = null;
var count__26372_27143 = (0);
var i__26373_27144 = (0);
while(true){
if((i__26373_27144 < count__26372_27143)){
var protocol_27145 = chunk__26371_27142.cljs$core$IIndexed$_nth$arity$2(null,i__26373_27144);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27145))),"}");


var G__27146 = seq__26370_27141;
var G__27147 = chunk__26371_27142;
var G__27148 = count__26372_27143;
var G__27149 = (i__26373_27144 + (1));
seq__26370_27141 = G__27146;
chunk__26371_27142 = G__27147;
count__26372_27143 = G__27148;
i__26373_27144 = G__27149;
continue;
} else {
var temp__5825__auto___27150 = cljs.core.seq(seq__26370_27141);
if(temp__5825__auto___27150){
var seq__26370_27151__$1 = temp__5825__auto___27150;
if(cljs.core.chunked_seq_QMARK_(seq__26370_27151__$1)){
var c__5694__auto___27152 = cljs.core.chunk_first(seq__26370_27151__$1);
var G__27153 = cljs.core.chunk_rest(seq__26370_27151__$1);
var G__27154 = c__5694__auto___27152;
var G__27155 = cljs.core.count(c__5694__auto___27152);
var G__27156 = (0);
seq__26370_27141 = G__27153;
chunk__26371_27142 = G__27154;
count__26372_27143 = G__27155;
i__26373_27144 = G__27156;
continue;
} else {
var protocol_27157 = cljs.core.first(seq__26370_27151__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27157))),"}");


var G__27158 = cljs.core.next(seq__26370_27151__$1);
var G__27159 = null;
var G__27160 = (0);
var G__27161 = (0);
seq__26370_27141 = G__27158;
chunk__26371_27142 = G__27159;
count__26372_27143 = G__27160;
i__26373_27144 = G__27161;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26374_27162 = cljs.core.seq(fields__$1);
var chunk__26375_27163 = null;
var count__26376_27164 = (0);
var i__26377_27165 = (0);
while(true){
if((i__26377_27165 < count__26376_27164)){
var fld_27166 = chunk__26375_27163.cljs$core$IIndexed$_nth$arity$2(null,i__26377_27165);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27166," = ",fld_27166,";");


var G__27167 = seq__26374_27162;
var G__27168 = chunk__26375_27163;
var G__27169 = count__26376_27164;
var G__27170 = (i__26377_27165 + (1));
seq__26374_27162 = G__27167;
chunk__26375_27163 = G__27168;
count__26376_27164 = G__27169;
i__26377_27165 = G__27170;
continue;
} else {
var temp__5825__auto___27171 = cljs.core.seq(seq__26374_27162);
if(temp__5825__auto___27171){
var seq__26374_27172__$1 = temp__5825__auto___27171;
if(cljs.core.chunked_seq_QMARK_(seq__26374_27172__$1)){
var c__5694__auto___27173 = cljs.core.chunk_first(seq__26374_27172__$1);
var G__27174 = cljs.core.chunk_rest(seq__26374_27172__$1);
var G__27175 = c__5694__auto___27173;
var G__27176 = cljs.core.count(c__5694__auto___27173);
var G__27177 = (0);
seq__26374_27162 = G__27174;
chunk__26375_27163 = G__27175;
count__26376_27164 = G__27176;
i__26377_27165 = G__27177;
continue;
} else {
var fld_27178 = cljs.core.first(seq__26374_27172__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27178," = ",fld_27178,";");


var G__27179 = cljs.core.next(seq__26374_27172__$1);
var G__27180 = null;
var G__27181 = (0);
var G__27182 = (0);
seq__26374_27162 = G__27179;
chunk__26375_27163 = G__27180;
count__26376_27164 = G__27181;
i__26377_27165 = G__27182;
continue;
}
} else {
}
}
break;
}

var seq__26378_27183 = cljs.core.seq(pmasks);
var chunk__26379_27184 = null;
var count__26380_27185 = (0);
var i__26381_27186 = (0);
while(true){
if((i__26381_27186 < count__26380_27185)){
var vec__26388_27187 = chunk__26379_27184.cljs$core$IIndexed$_nth$arity$2(null,i__26381_27186);
var pno_27188 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26388_27187,(0),null);
var pmask_27189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26388_27187,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27188,"$ = ",pmask_27189,";");


var G__27190 = seq__26378_27183;
var G__27191 = chunk__26379_27184;
var G__27192 = count__26380_27185;
var G__27193 = (i__26381_27186 + (1));
seq__26378_27183 = G__27190;
chunk__26379_27184 = G__27191;
count__26380_27185 = G__27192;
i__26381_27186 = G__27193;
continue;
} else {
var temp__5825__auto___27194 = cljs.core.seq(seq__26378_27183);
if(temp__5825__auto___27194){
var seq__26378_27195__$1 = temp__5825__auto___27194;
if(cljs.core.chunked_seq_QMARK_(seq__26378_27195__$1)){
var c__5694__auto___27196 = cljs.core.chunk_first(seq__26378_27195__$1);
var G__27197 = cljs.core.chunk_rest(seq__26378_27195__$1);
var G__27198 = c__5694__auto___27196;
var G__27199 = cljs.core.count(c__5694__auto___27196);
var G__27200 = (0);
seq__26378_27183 = G__27197;
chunk__26379_27184 = G__27198;
count__26380_27185 = G__27199;
i__26381_27186 = G__27200;
continue;
} else {
var vec__26391_27201 = cljs.core.first(seq__26378_27195__$1);
var pno_27202 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26391_27201,(0),null);
var pmask_27203 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26391_27201,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27202,"$ = ",pmask_27203,";");


var G__27205 = cljs.core.next(seq__26378_27195__$1);
var G__27206 = null;
var G__27207 = (0);
var G__27208 = (0);
seq__26378_27183 = G__27205;
chunk__26379_27184 = G__27206;
count__26380_27185 = G__27207;
i__26381_27186 = G__27208;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26394){
var map__26395 = p__26394;
var map__26395__$1 = cljs.core.__destructure_map(map__26395);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26396_27210 = cljs.core.seq(protocols);
var chunk__26397_27211 = null;
var count__26398_27212 = (0);
var i__26399_27213 = (0);
while(true){
if((i__26399_27213 < count__26398_27212)){
var protocol_27214 = chunk__26397_27211.cljs$core$IIndexed$_nth$arity$2(null,i__26399_27213);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27214))),"}");


var G__27215 = seq__26396_27210;
var G__27216 = chunk__26397_27211;
var G__27217 = count__26398_27212;
var G__27218 = (i__26399_27213 + (1));
seq__26396_27210 = G__27215;
chunk__26397_27211 = G__27216;
count__26398_27212 = G__27217;
i__26399_27213 = G__27218;
continue;
} else {
var temp__5825__auto___27219 = cljs.core.seq(seq__26396_27210);
if(temp__5825__auto___27219){
var seq__26396_27220__$1 = temp__5825__auto___27219;
if(cljs.core.chunked_seq_QMARK_(seq__26396_27220__$1)){
var c__5694__auto___27221 = cljs.core.chunk_first(seq__26396_27220__$1);
var G__27222 = cljs.core.chunk_rest(seq__26396_27220__$1);
var G__27223 = c__5694__auto___27221;
var G__27224 = cljs.core.count(c__5694__auto___27221);
var G__27225 = (0);
seq__26396_27210 = G__27222;
chunk__26397_27211 = G__27223;
count__26398_27212 = G__27224;
i__26399_27213 = G__27225;
continue;
} else {
var protocol_27231 = cljs.core.first(seq__26396_27220__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27231))),"}");


var G__27233 = cljs.core.next(seq__26396_27220__$1);
var G__27234 = null;
var G__27235 = (0);
var G__27236 = (0);
seq__26396_27210 = G__27233;
chunk__26397_27211 = G__27234;
count__26398_27212 = G__27235;
i__26399_27213 = G__27236;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26400_27239 = cljs.core.seq(fields__$1);
var chunk__26401_27240 = null;
var count__26402_27241 = (0);
var i__26403_27242 = (0);
while(true){
if((i__26403_27242 < count__26402_27241)){
var fld_27245 = chunk__26401_27240.cljs$core$IIndexed$_nth$arity$2(null,i__26403_27242);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27245," = ",fld_27245,";");


var G__27246 = seq__26400_27239;
var G__27247 = chunk__26401_27240;
var G__27248 = count__26402_27241;
var G__27249 = (i__26403_27242 + (1));
seq__26400_27239 = G__27246;
chunk__26401_27240 = G__27247;
count__26402_27241 = G__27248;
i__26403_27242 = G__27249;
continue;
} else {
var temp__5825__auto___27250 = cljs.core.seq(seq__26400_27239);
if(temp__5825__auto___27250){
var seq__26400_27251__$1 = temp__5825__auto___27250;
if(cljs.core.chunked_seq_QMARK_(seq__26400_27251__$1)){
var c__5694__auto___27252 = cljs.core.chunk_first(seq__26400_27251__$1);
var G__27253 = cljs.core.chunk_rest(seq__26400_27251__$1);
var G__27254 = c__5694__auto___27252;
var G__27255 = cljs.core.count(c__5694__auto___27252);
var G__27256 = (0);
seq__26400_27239 = G__27253;
chunk__26401_27240 = G__27254;
count__26402_27241 = G__27255;
i__26403_27242 = G__27256;
continue;
} else {
var fld_27257 = cljs.core.first(seq__26400_27251__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27257," = ",fld_27257,";");


var G__27258 = cljs.core.next(seq__26400_27251__$1);
var G__27259 = null;
var G__27260 = (0);
var G__27261 = (0);
seq__26400_27239 = G__27258;
chunk__26401_27240 = G__27259;
count__26402_27241 = G__27260;
i__26403_27242 = G__27261;
continue;
}
} else {
}
}
break;
}

var seq__26404_27262 = cljs.core.seq(pmasks);
var chunk__26405_27263 = null;
var count__26406_27264 = (0);
var i__26407_27265 = (0);
while(true){
if((i__26407_27265 < count__26406_27264)){
var vec__26414_27266 = chunk__26405_27263.cljs$core$IIndexed$_nth$arity$2(null,i__26407_27265);
var pno_27267 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26414_27266,(0),null);
var pmask_27268 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26414_27266,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27267,"$ = ",pmask_27268,";");


var G__27269 = seq__26404_27262;
var G__27270 = chunk__26405_27263;
var G__27271 = count__26406_27264;
var G__27272 = (i__26407_27265 + (1));
seq__26404_27262 = G__27269;
chunk__26405_27263 = G__27270;
count__26406_27264 = G__27271;
i__26407_27265 = G__27272;
continue;
} else {
var temp__5825__auto___27273 = cljs.core.seq(seq__26404_27262);
if(temp__5825__auto___27273){
var seq__26404_27274__$1 = temp__5825__auto___27273;
if(cljs.core.chunked_seq_QMARK_(seq__26404_27274__$1)){
var c__5694__auto___27275 = cljs.core.chunk_first(seq__26404_27274__$1);
var G__27276 = cljs.core.chunk_rest(seq__26404_27274__$1);
var G__27277 = c__5694__auto___27275;
var G__27278 = cljs.core.count(c__5694__auto___27275);
var G__27279 = (0);
seq__26404_27262 = G__27276;
chunk__26405_27263 = G__27277;
count__26406_27264 = G__27278;
i__26407_27265 = G__27279;
continue;
} else {
var vec__26417_27280 = cljs.core.first(seq__26404_27274__$1);
var pno_27281 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26417_27280,(0),null);
var pmask_27282 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26417_27280,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27281,"$ = ",pmask_27282,";");


var G__27283 = cljs.core.next(seq__26404_27274__$1);
var G__27284 = null;
var G__27285 = (0);
var G__27286 = (0);
seq__26404_27262 = G__27283;
chunk__26405_27263 = G__27284;
count__26406_27264 = G__27285;
i__26407_27265 = G__27286;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26420){
var map__26421 = p__26420;
var map__26421__$1 = cljs.core.__destructure_map(map__26421);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26422){
var map__26423 = p__26422;
var map__26423__$1 = cljs.core.__destructure_map(map__26423);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26428 = cljs.core.seq(table);
var chunk__26429 = null;
var count__26430 = (0);
var i__26431 = (0);
while(true){
if((i__26431 < count__26430)){
var vec__26438 = chunk__26429.cljs$core$IIndexed$_nth$arity$2(null,i__26431);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26438,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26438,(1),null);
var ns_27292 = cljs.core.namespace(sym);
var name_27293 = cljs.core.name(sym);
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


var G__27294 = seq__26428;
var G__27295 = chunk__26429;
var G__27296 = count__26430;
var G__27297 = (i__26431 + (1));
seq__26428 = G__27294;
chunk__26429 = G__27295;
count__26430 = G__27296;
i__26431 = G__27297;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26428);
if(temp__5825__auto__){
var seq__26428__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26428__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26428__$1);
var G__27298 = cljs.core.chunk_rest(seq__26428__$1);
var G__27299 = c__5694__auto__;
var G__27300 = cljs.core.count(c__5694__auto__);
var G__27301 = (0);
seq__26428 = G__27298;
chunk__26429 = G__27299;
count__26430 = G__27300;
i__26431 = G__27301;
continue;
} else {
var vec__26441 = cljs.core.first(seq__26428__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26441,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26441,(1),null);
var ns_27302 = cljs.core.namespace(sym);
var name_27303 = cljs.core.name(sym);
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


var G__27304 = cljs.core.next(seq__26428__$1);
var G__27305 = null;
var G__27306 = (0);
var G__27307 = (0);
seq__26428 = G__27304;
chunk__26429 = G__27305;
count__26430 = G__27306;
i__26431 = G__27307;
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
var G__26445 = arguments.length;
switch (G__26445) {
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
var k_27309 = cljs.core.first(ks);
var vec__26446_27310 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27309);
var top_27311 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26446_27310,(0),null);
var prefix_SINGLEQUOTE__27312 = vec__26446_27310;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27309)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27312) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27311)) || (cljs.core.contains_QMARK_(known_externs,top_27311)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27312)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27311);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27312)),";");
}
} else {
}

var m_27313 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27309);
if(cljs.core.empty_QMARK_(m_27313)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27312,m_27313,top_level,known_externs);
}

var G__27314 = cljs.core.next(ks);
ks = G__27314;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

