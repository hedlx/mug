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
var map__25666 = s;
var map__25666__$1 = cljs.core.__destructure_map(map__25666);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25666__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25666__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25668 = info;
var map__25669 = G__25668;
var map__25669__$1 = cljs.core.__destructure_map(map__25669);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25669__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25668__$1 = G__25668;
while(true){
var d__$2 = d__$1;
var map__25671 = G__25668__$1;
var map__25671__$1 = cljs.core.__destructure_map(map__25671);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25671__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26458 = (d__$2 + (1));
var G__26459 = shadow__$1;
d__$1 = G__26458;
G__25668__$1 = G__26459;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25676){
var map__25677 = p__25676;
var map__25677__$1 = cljs.core.__destructure_map(map__25677);
var name_var = map__25677__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25677__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25677__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25679 = info;
var map__25679__$1 = cljs.core.__destructure_map(map__25679);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25679__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25679__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25680 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25680) : cljs.compiler.munge.call(null,G__25680));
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
var G__25683 = arguments.length;
switch (G__25683) {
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
var G__25699 = cp;
switch (G__25699) {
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
var seq__25703_26463 = cljs.core.seq(s);
var chunk__25704_26464 = null;
var count__25705_26465 = (0);
var i__25706_26466 = (0);
while(true){
if((i__25706_26466 < count__25705_26465)){
var c_26467 = chunk__25704_26464.cljs$core$IIndexed$_nth$arity$2(null,i__25706_26466);
sb.append(cljs.compiler.escape_char(c_26467));


var G__26468 = seq__25703_26463;
var G__26469 = chunk__25704_26464;
var G__26470 = count__25705_26465;
var G__26471 = (i__25706_26466 + (1));
seq__25703_26463 = G__26468;
chunk__25704_26464 = G__26469;
count__25705_26465 = G__26470;
i__25706_26466 = G__26471;
continue;
} else {
var temp__5825__auto___26472 = cljs.core.seq(seq__25703_26463);
if(temp__5825__auto___26472){
var seq__25703_26473__$1 = temp__5825__auto___26472;
if(cljs.core.chunked_seq_QMARK_(seq__25703_26473__$1)){
var c__5694__auto___26474 = cljs.core.chunk_first(seq__25703_26473__$1);
var G__26475 = cljs.core.chunk_rest(seq__25703_26473__$1);
var G__26476 = c__5694__auto___26474;
var G__26477 = cljs.core.count(c__5694__auto___26474);
var G__26478 = (0);
seq__25703_26463 = G__26475;
chunk__25704_26464 = G__26476;
count__25705_26465 = G__26477;
i__25706_26466 = G__26478;
continue;
} else {
var c_26479 = cljs.core.first(seq__25703_26473__$1);
sb.append(cljs.compiler.escape_char(c_26479));


var G__26480 = cljs.core.next(seq__25703_26473__$1);
var G__26481 = null;
var G__26482 = (0);
var G__26483 = (0);
seq__25703_26463 = G__26480;
chunk__25704_26464 = G__26481;
count__25705_26465 = G__26482;
i__25706_26466 = G__26483;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25711 = cljs.core.get_global_hierarchy;
return (fexpr__25711.cljs$core$IFn$_invoke$arity$0 ? fexpr__25711.cljs$core$IFn$_invoke$arity$0() : fexpr__25711.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25713_26484 = ast;
var map__25713_26485__$1 = cljs.core.__destructure_map(map__25713_26484);
var env_26486 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25713_26485__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26486))){
var map__25721_26487 = env_26486;
var map__25721_26488__$1 = cljs.core.__destructure_map(map__25721_26487);
var line_26489 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25721_26488__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26490 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25721_26488__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25722 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25724 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25723 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25723.cljs$core$IFn$_invoke$arity$1 ? fexpr__25723.cljs$core$IFn$_invoke$arity$1(G__25724) : fexpr__25723.call(null,G__25724));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25722,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25722;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26489 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26490)?(column_26490 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25734 = arguments.length;
switch (G__25734) {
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
var len__5897__auto___26492 = arguments.length;
var i__5898__auto___26493 = (0);
while(true){
if((i__5898__auto___26493 < len__5897__auto___26492)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26493]));

var G__26494 = (i__5898__auto___26493 + (1));
i__5898__auto___26493 = G__26494;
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
var s_26495 = (function (){var G__25737 = a;
if((!(typeof a === 'string'))){
return G__25737.toString();
} else {
return G__25737;
}
})();
var temp__5829__auto___26496 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26496 == null)){
} else {
var sm_data_26497 = temp__5829__auto___26496;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26497,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25725_SHARP_){
return (p1__25725_SHARP_ + s_26495.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26495], 0));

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

var seq__25738 = cljs.core.seq(xs);
var chunk__25739 = null;
var count__25740 = (0);
var i__25741 = (0);
while(true){
if((i__25741 < count__25740)){
var x = chunk__25739.cljs$core$IIndexed$_nth$arity$2(null,i__25741);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26502 = seq__25738;
var G__26503 = chunk__25739;
var G__26504 = count__25740;
var G__26505 = (i__25741 + (1));
seq__25738 = G__26502;
chunk__25739 = G__26503;
count__25740 = G__26504;
i__25741 = G__26505;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25738);
if(temp__5825__auto__){
var seq__25738__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25738__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25738__$1);
var G__26506 = cljs.core.chunk_rest(seq__25738__$1);
var G__26507 = c__5694__auto__;
var G__26508 = cljs.core.count(c__5694__auto__);
var G__26509 = (0);
seq__25738 = G__26506;
chunk__25739 = G__26507;
count__25740 = G__26508;
i__25741 = G__26509;
continue;
} else {
var x = cljs.core.first(seq__25738__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26510 = cljs.core.next(seq__25738__$1);
var G__26511 = null;
var G__26512 = (0);
var G__26513 = (0);
seq__25738 = G__26510;
chunk__25739 = G__26511;
count__25740 = G__26512;
i__25741 = G__26513;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25728){
var G__25729 = cljs.core.first(seq25728);
var seq25728__$1 = cljs.core.next(seq25728);
var G__25730 = cljs.core.first(seq25728__$1);
var seq25728__$2 = cljs.core.next(seq25728__$1);
var G__25731 = cljs.core.first(seq25728__$2);
var seq25728__$3 = cljs.core.next(seq25728__$2);
var G__25732 = cljs.core.first(seq25728__$3);
var seq25728__$4 = cljs.core.next(seq25728__$3);
var G__25733 = cljs.core.first(seq25728__$4);
var seq25728__$5 = cljs.core.next(seq25728__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25729,G__25730,G__25731,G__25732,G__25733,seq25728__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25768){
var map__25769 = p__25768;
var map__25769__$1 = cljs.core.__destructure_map(map__25769);
var m = map__25769__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25769__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25777 = arguments.length;
switch (G__25777) {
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
var len__5897__auto___26515 = arguments.length;
var i__5898__auto___26516 = (0);
while(true){
if((i__5898__auto___26516 < len__5897__auto___26515)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26516]));

var G__26517 = (i__5898__auto___26516 + (1));
i__5898__auto___26516 = G__26517;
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

var seq__25783_26518 = cljs.core.seq(xs);
var chunk__25784_26519 = null;
var count__25785_26520 = (0);
var i__25786_26521 = (0);
while(true){
if((i__25786_26521 < count__25785_26520)){
var x_26522 = chunk__25784_26519.cljs$core$IIndexed$_nth$arity$2(null,i__25786_26521);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26522);


var G__26523 = seq__25783_26518;
var G__26524 = chunk__25784_26519;
var G__26525 = count__25785_26520;
var G__26526 = (i__25786_26521 + (1));
seq__25783_26518 = G__26523;
chunk__25784_26519 = G__26524;
count__25785_26520 = G__26525;
i__25786_26521 = G__26526;
continue;
} else {
var temp__5825__auto___26528 = cljs.core.seq(seq__25783_26518);
if(temp__5825__auto___26528){
var seq__25783_26530__$1 = temp__5825__auto___26528;
if(cljs.core.chunked_seq_QMARK_(seq__25783_26530__$1)){
var c__5694__auto___26535 = cljs.core.chunk_first(seq__25783_26530__$1);
var G__26536 = cljs.core.chunk_rest(seq__25783_26530__$1);
var G__26537 = c__5694__auto___26535;
var G__26538 = cljs.core.count(c__5694__auto___26535);
var G__26539 = (0);
seq__25783_26518 = G__26536;
chunk__25784_26519 = G__26537;
count__25785_26520 = G__26538;
i__25786_26521 = G__26539;
continue;
} else {
var x_26540 = cljs.core.first(seq__25783_26530__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26540);


var G__26541 = cljs.core.next(seq__25783_26530__$1);
var G__26542 = null;
var G__26543 = (0);
var G__26544 = (0);
seq__25783_26518 = G__26541;
chunk__25784_26519 = G__26542;
count__25785_26520 = G__26543;
i__25786_26521 = G__26544;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25771){
var G__25772 = cljs.core.first(seq25771);
var seq25771__$1 = cljs.core.next(seq25771);
var G__25773 = cljs.core.first(seq25771__$1);
var seq25771__$2 = cljs.core.next(seq25771__$1);
var G__25774 = cljs.core.first(seq25771__$2);
var seq25771__$3 = cljs.core.next(seq25771__$2);
var G__25775 = cljs.core.first(seq25771__$3);
var seq25771__$4 = cljs.core.next(seq25771__$3);
var G__25776 = cljs.core.first(seq25771__$4);
var seq25771__$5 = cljs.core.next(seq25771__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25772,G__25773,G__25774,G__25775,G__25776,seq25771__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25787_26546 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25788_26547 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25789_26548 = true;
var _STAR_print_fn_STAR__temp_val__25790_26549 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25789_26548);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25790_26549);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25788_26547);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25787_26546);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25791 = cljs.core.get_global_hierarchy;
return (fexpr__25791.cljs$core$IFn$_invoke$arity$0 ? fexpr__25791.cljs$core$IFn$_invoke$arity$0() : fexpr__25791.call(null));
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
var vec__25792 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25792,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25792,(1),null);
var G__25795 = ns;
var G__25796 = name;
var G__25797 = (function (){
var G__25798 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25798) : cljs.compiler.emit_constant.call(null,G__25798));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25795,G__25796,G__25797) : cljs.compiler.emit_record_value.call(null,G__25795,G__25796,G__25797));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25799 = cljs.core.keys(x);
var G__25800 = cljs.core.vals(x);
var G__25801 = cljs.compiler.emit_constants_comma_sep;
var G__25802 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25799,G__25800,G__25801,G__25802) : cljs.compiler.emit_map.call(null,G__25799,G__25800,G__25801,G__25802));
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
var G__25811 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25812 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25811,G__25812) : cljs.compiler.emit_with_meta.call(null,G__25811,G__25812));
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
var vec__25814 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25814,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25814,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25814,(2),null);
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
var G__25822 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25822) : x.call(null,G__25822));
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
var G__25823 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25823) : x.call(null,G__25823));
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
var G__25827 = items;
var G__25828 = (function (p1__25826_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25826_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25827,G__25828) : cljs.compiler.emit_js_object.call(null,G__25827,G__25828));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25830){
var map__25831 = p__25830;
var map__25831__$1 = cljs.core.__destructure_map(map__25831);
var ast = map__25831__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25831__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25831__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25831__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25832 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25832__$1 = cljs.core.__destructure_map(map__25832);
var cenv = map__25832__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25832__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25833 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25834 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25834) : cljs.compiler.es5_GT__EQ_.call(null,G__25834));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25833,cljs.analyzer.es5_allowed);
} else {
return G__25833;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25835 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25835,reserved);
} else {
return G__25835;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25836_26550 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25836_26551__$1 = (((G__25836_26550 instanceof cljs.core.Keyword))?G__25836_26550.fqn:null);
switch (G__25836_26551__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25837){
var map__25838 = p__25837;
var map__25838__$1 = cljs.core.__destructure_map(map__25838);
var arg = map__25838__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25839 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25839__$1 = cljs.core.__destructure_map(map__25839);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25840){
var map__25841 = p__25840;
var map__25841__$1 = cljs.core.__destructure_map(map__25841);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25842_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25842_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25843 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25843) : comma_sep.call(null,G__25843));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25847 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25847) : comma_sep.call(null,G__25847));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25848 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25848) : comma_sep.call(null,G__25848));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25850){
var map__25851 = p__25850;
var map__25851__$1 = cljs.core.__destructure_map(map__25851);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25851__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25851__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25851__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25851__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26557 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25849_SHARP_){
return ((typeof p1__25849_SHARP_ === 'string') || ((p1__25849_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26557)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26557),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25852){
var map__25853 = p__25852;
var map__25853__$1 = cljs.core.__destructure_map(map__25853);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25853__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25853__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25854_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25854_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25855 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25855) : comma_sep.call(null,G__25855));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25856){
var map__25857 = p__25856;
var map__25857__$1 = cljs.core.__destructure_map(map__25857);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26558 = cljs.core.seq(items);
if(temp__5825__auto___26558){
var items_26559__$1 = temp__5825__auto___26558;
var vec__25861_26560 = items_26559__$1;
var seq__25862_26561 = cljs.core.seq(vec__25861_26560);
var first__25863_26562 = cljs.core.first(seq__25862_26561);
var seq__25862_26563__$1 = cljs.core.next(seq__25862_26561);
var vec__25864_26564 = first__25863_26562;
var k_26565 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26564,(0),null);
var v_26566 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26564,(1),null);
var r_26567 = seq__25862_26563__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26565),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26566) : emit_js_object_val.call(null,v_26566)));

var seq__25867_26568 = cljs.core.seq(r_26567);
var chunk__25868_26569 = null;
var count__25869_26570 = (0);
var i__25870_26571 = (0);
while(true){
if((i__25870_26571 < count__25869_26570)){
var vec__25877_26572 = chunk__25868_26569.cljs$core$IIndexed$_nth$arity$2(null,i__25870_26571);
var k_26573__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25877_26572,(0),null);
var v_26574__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25877_26572,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26573__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26574__$1) : emit_js_object_val.call(null,v_26574__$1)));


var G__26575 = seq__25867_26568;
var G__26576 = chunk__25868_26569;
var G__26577 = count__25869_26570;
var G__26578 = (i__25870_26571 + (1));
seq__25867_26568 = G__26575;
chunk__25868_26569 = G__26576;
count__25869_26570 = G__26577;
i__25870_26571 = G__26578;
continue;
} else {
var temp__5825__auto___26579__$1 = cljs.core.seq(seq__25867_26568);
if(temp__5825__auto___26579__$1){
var seq__25867_26580__$1 = temp__5825__auto___26579__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25867_26580__$1)){
var c__5694__auto___26581 = cljs.core.chunk_first(seq__25867_26580__$1);
var G__26582 = cljs.core.chunk_rest(seq__25867_26580__$1);
var G__26583 = c__5694__auto___26581;
var G__26584 = cljs.core.count(c__5694__auto___26581);
var G__26585 = (0);
seq__25867_26568 = G__26582;
chunk__25868_26569 = G__26583;
count__25869_26570 = G__26584;
i__25870_26571 = G__26585;
continue;
} else {
var vec__25880_26586 = cljs.core.first(seq__25867_26580__$1);
var k_26587__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25880_26586,(0),null);
var v_26588__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25880_26586,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26587__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26588__$1) : emit_js_object_val.call(null,v_26588__$1)));


var G__26589 = cljs.core.next(seq__25867_26580__$1);
var G__26590 = null;
var G__26591 = (0);
var G__26592 = (0);
seq__25867_26568 = G__26589;
chunk__25868_26569 = G__26590;
count__25869_26570 = G__26591;
i__25870_26571 = G__26592;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25883){
var map__25888 = p__25883;
var map__25888__$1 = cljs.core.__destructure_map(map__25888);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25889){
var map__25890 = p__25889;
var map__25890__$1 = cljs.core.__destructure_map(map__25890);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25891){
var map__25892 = p__25891;
var map__25892__$1 = cljs.core.__destructure_map(map__25892);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25892__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25893){
var map__25894 = p__25893;
var map__25894__$1 = cljs.core.__destructure_map(map__25894);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25895 = cljs.analyzer.unwrap_quote(expr);
var map__25895__$1 = cljs.core.__destructure_map(map__25895);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25895__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25895__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25895__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25896 = cljs.analyzer.unwrap_quote(expr);
var map__25896__$1 = cljs.core.__destructure_map(map__25896);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25896__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25896__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25896__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25898 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25897 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25897.cljs$core$IFn$_invoke$arity$1 ? fexpr__25897.cljs$core$IFn$_invoke$arity$1(G__25898) : fexpr__25897.call(null,G__25898));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25899){
var map__25900 = p__25899;
var map__25900__$1 = cljs.core.__destructure_map(map__25900);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25900__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25900__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25900__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25900__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25900__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25901){
var map__25902 = p__25901;
var map__25902__$1 = cljs.core.__destructure_map(map__25902);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25904){
var map__25905 = p__25904;
var map__25905__$1 = cljs.core.__destructure_map(map__25905);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25908){
var map__25910 = p__25908;
var map__25910__$1 = cljs.core.__destructure_map(map__25910);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25912_26596 = cljs.core.seq(nodes);
var chunk__25913_26597 = null;
var count__25914_26598 = (0);
var i__25915_26599 = (0);
while(true){
if((i__25915_26599 < count__25914_26598)){
var map__25928_26600 = chunk__25913_26597.cljs$core$IIndexed$_nth$arity$2(null,i__25915_26599);
var map__25928_26601__$1 = cljs.core.__destructure_map(map__25928_26600);
var ts_26602 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25928_26601__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25929_26603 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25928_26601__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25929_26604__$1 = cljs.core.__destructure_map(map__25929_26603);
var then_26605 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25929_26604__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25930_26606 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26602));
var chunk__25931_26607 = null;
var count__25932_26608 = (0);
var i__25933_26609 = (0);
while(true){
if((i__25933_26609 < count__25932_26608)){
var test_26610 = chunk__25931_26607.cljs$core$IIndexed$_nth$arity$2(null,i__25933_26609);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26610,":");


var G__26611 = seq__25930_26606;
var G__26612 = chunk__25931_26607;
var G__26613 = count__25932_26608;
var G__26614 = (i__25933_26609 + (1));
seq__25930_26606 = G__26611;
chunk__25931_26607 = G__26612;
count__25932_26608 = G__26613;
i__25933_26609 = G__26614;
continue;
} else {
var temp__5825__auto___26615 = cljs.core.seq(seq__25930_26606);
if(temp__5825__auto___26615){
var seq__25930_26616__$1 = temp__5825__auto___26615;
if(cljs.core.chunked_seq_QMARK_(seq__25930_26616__$1)){
var c__5694__auto___26617 = cljs.core.chunk_first(seq__25930_26616__$1);
var G__26618 = cljs.core.chunk_rest(seq__25930_26616__$1);
var G__26619 = c__5694__auto___26617;
var G__26620 = cljs.core.count(c__5694__auto___26617);
var G__26621 = (0);
seq__25930_26606 = G__26618;
chunk__25931_26607 = G__26619;
count__25932_26608 = G__26620;
i__25933_26609 = G__26621;
continue;
} else {
var test_26622 = cljs.core.first(seq__25930_26616__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26622,":");


var G__26623 = cljs.core.next(seq__25930_26616__$1);
var G__26624 = null;
var G__26625 = (0);
var G__26626 = (0);
seq__25930_26606 = G__26623;
chunk__25931_26607 = G__26624;
count__25932_26608 = G__26625;
i__25933_26609 = G__26626;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26605);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26605);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26627 = seq__25912_26596;
var G__26628 = chunk__25913_26597;
var G__26629 = count__25914_26598;
var G__26630 = (i__25915_26599 + (1));
seq__25912_26596 = G__26627;
chunk__25913_26597 = G__26628;
count__25914_26598 = G__26629;
i__25915_26599 = G__26630;
continue;
} else {
var temp__5825__auto___26631 = cljs.core.seq(seq__25912_26596);
if(temp__5825__auto___26631){
var seq__25912_26632__$1 = temp__5825__auto___26631;
if(cljs.core.chunked_seq_QMARK_(seq__25912_26632__$1)){
var c__5694__auto___26633 = cljs.core.chunk_first(seq__25912_26632__$1);
var G__26634 = cljs.core.chunk_rest(seq__25912_26632__$1);
var G__26635 = c__5694__auto___26633;
var G__26636 = cljs.core.count(c__5694__auto___26633);
var G__26637 = (0);
seq__25912_26596 = G__26634;
chunk__25913_26597 = G__26635;
count__25914_26598 = G__26636;
i__25915_26599 = G__26637;
continue;
} else {
var map__25935_26638 = cljs.core.first(seq__25912_26632__$1);
var map__25935_26639__$1 = cljs.core.__destructure_map(map__25935_26638);
var ts_26640 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935_26639__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25936_26641 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935_26639__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25936_26642__$1 = cljs.core.__destructure_map(map__25936_26641);
var then_26643 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936_26642__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25937_26644 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26640));
var chunk__25938_26645 = null;
var count__25939_26646 = (0);
var i__25940_26647 = (0);
while(true){
if((i__25940_26647 < count__25939_26646)){
var test_26648 = chunk__25938_26645.cljs$core$IIndexed$_nth$arity$2(null,i__25940_26647);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26648,":");


var G__26649 = seq__25937_26644;
var G__26650 = chunk__25938_26645;
var G__26651 = count__25939_26646;
var G__26652 = (i__25940_26647 + (1));
seq__25937_26644 = G__26649;
chunk__25938_26645 = G__26650;
count__25939_26646 = G__26651;
i__25940_26647 = G__26652;
continue;
} else {
var temp__5825__auto___26653__$1 = cljs.core.seq(seq__25937_26644);
if(temp__5825__auto___26653__$1){
var seq__25937_26654__$1 = temp__5825__auto___26653__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25937_26654__$1)){
var c__5694__auto___26655 = cljs.core.chunk_first(seq__25937_26654__$1);
var G__26656 = cljs.core.chunk_rest(seq__25937_26654__$1);
var G__26657 = c__5694__auto___26655;
var G__26658 = cljs.core.count(c__5694__auto___26655);
var G__26659 = (0);
seq__25937_26644 = G__26656;
chunk__25938_26645 = G__26657;
count__25939_26646 = G__26658;
i__25940_26647 = G__26659;
continue;
} else {
var test_26660 = cljs.core.first(seq__25937_26654__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26660,":");


var G__26661 = cljs.core.next(seq__25937_26654__$1);
var G__26662 = null;
var G__26663 = (0);
var G__26664 = (0);
seq__25937_26644 = G__26661;
chunk__25938_26645 = G__26662;
count__25939_26646 = G__26663;
i__25940_26647 = G__26664;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26643);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26643);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26665 = cljs.core.next(seq__25912_26632__$1);
var G__26666 = null;
var G__26667 = (0);
var G__26668 = (0);
seq__25912_26596 = G__26665;
chunk__25913_26597 = G__26666;
count__25914_26598 = G__26667;
i__25915_26599 = G__26668;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25959){
var map__25960 = p__25959;
var map__25960__$1 = cljs.core.__destructure_map(map__25960);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25960__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25960__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25962 = env;
var G__25963 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25962,G__25963) : cljs.compiler.resolve_type.call(null,G__25962,G__25963));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25964 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25964,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25964,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25961_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25961_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25961_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25967 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25967)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25967;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25968 = env;
var G__25969 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25968,G__25969) : cljs.compiler.resolve_type.call(null,G__25968,G__25969));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25970_SHARP_){
return cljs.compiler.resolve_type(env,p1__25970_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25979 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25980 = cljs.core.seq(vec__25979);
var first__25981 = cljs.core.first(seq__25980);
var seq__25980__$1 = cljs.core.next(seq__25980);
var p = first__25981;
var first__25981__$1 = cljs.core.first(seq__25980__$1);
var seq__25980__$2 = cljs.core.next(seq__25980__$1);
var ts = first__25981__$1;
var first__25981__$2 = cljs.core.first(seq__25980__$2);
var seq__25980__$3 = cljs.core.next(seq__25980__$2);
var n = first__25981__$2;
var xs = seq__25980__$3;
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
var vec__25982 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25983 = cljs.core.seq(vec__25982);
var first__25984 = cljs.core.first(seq__25983);
var seq__25983__$1 = cljs.core.next(seq__25983);
var p = first__25984;
var first__25984__$1 = cljs.core.first(seq__25983__$1);
var seq__25983__$2 = cljs.core.next(seq__25983__$1);
var ts = first__25984__$1;
var xs = seq__25983__$2;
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
var G__25986 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25985 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25985.cljs$core$IFn$_invoke$arity$1 ? fexpr__25985.cljs$core$IFn$_invoke$arity$1(G__25986) : fexpr__25985.call(null,G__25986));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25989 = arguments.length;
switch (G__25989) {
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
var vec__26027 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25987_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25987_SHARP_);
} else {
return p1__25987_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__26028 = cljs.core.seq(vec__26027);
var first__26029 = cljs.core.first(seq__26028);
var seq__26028__$1 = cljs.core.next(seq__26028);
var x = first__26029;
var ys = seq__26028__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__26030 = cljs.core.seq(ys);
var chunk__26031 = null;
var count__26032 = (0);
var i__26033 = (0);
while(true){
if((i__26033 < count__26032)){
var next_line = chunk__26031.cljs$core$IIndexed$_nth$arity$2(null,i__26033);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26678 = seq__26030;
var G__26679 = chunk__26031;
var G__26680 = count__26032;
var G__26681 = (i__26033 + (1));
seq__26030 = G__26678;
chunk__26031 = G__26679;
count__26032 = G__26680;
i__26033 = G__26681;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26030);
if(temp__5825__auto__){
var seq__26030__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26030__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26030__$1);
var G__26682 = cljs.core.chunk_rest(seq__26030__$1);
var G__26683 = c__5694__auto__;
var G__26684 = cljs.core.count(c__5694__auto__);
var G__26685 = (0);
seq__26030 = G__26682;
chunk__26031 = G__26683;
count__26032 = G__26684;
i__26033 = G__26685;
continue;
} else {
var next_line = cljs.core.first(seq__26030__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26686 = cljs.core.next(seq__26030__$1);
var G__26687 = null;
var G__26688 = (0);
var G__26689 = (0);
seq__26030 = G__26686;
chunk__26031 = G__26687;
count__26032 = G__26688;
i__26033 = G__26689;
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

var seq__26034_26690 = cljs.core.seq(docs__$2);
var chunk__26035_26691 = null;
var count__26036_26692 = (0);
var i__26037_26693 = (0);
while(true){
if((i__26037_26693 < count__26036_26692)){
var e_26694 = chunk__26035_26691.cljs$core$IIndexed$_nth$arity$2(null,i__26037_26693);
if(cljs.core.truth_(e_26694)){
print_comment_lines(e_26694);
} else {
}


var G__26695 = seq__26034_26690;
var G__26696 = chunk__26035_26691;
var G__26697 = count__26036_26692;
var G__26698 = (i__26037_26693 + (1));
seq__26034_26690 = G__26695;
chunk__26035_26691 = G__26696;
count__26036_26692 = G__26697;
i__26037_26693 = G__26698;
continue;
} else {
var temp__5825__auto___26699 = cljs.core.seq(seq__26034_26690);
if(temp__5825__auto___26699){
var seq__26034_26700__$1 = temp__5825__auto___26699;
if(cljs.core.chunked_seq_QMARK_(seq__26034_26700__$1)){
var c__5694__auto___26701 = cljs.core.chunk_first(seq__26034_26700__$1);
var G__26702 = cljs.core.chunk_rest(seq__26034_26700__$1);
var G__26703 = c__5694__auto___26701;
var G__26704 = cljs.core.count(c__5694__auto___26701);
var G__26705 = (0);
seq__26034_26690 = G__26702;
chunk__26035_26691 = G__26703;
count__26036_26692 = G__26704;
i__26037_26693 = G__26705;
continue;
} else {
var e_26706 = cljs.core.first(seq__26034_26700__$1);
if(cljs.core.truth_(e_26706)){
print_comment_lines(e_26706);
} else {
}


var G__26707 = cljs.core.next(seq__26034_26700__$1);
var G__26708 = null;
var G__26709 = (0);
var G__26710 = (0);
seq__26034_26690 = G__26707;
chunk__26035_26691 = G__26708;
count__26036_26692 = G__26709;
i__26037_26693 = G__26710;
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
var and__5160__auto__ = cljs.core.some((function (p1__26039_SHARP_){
return goog.string.startsWith(p1__26039_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__26040){
var map__26041 = p__26040;
var map__26041__$1 = cljs.core.__destructure_map(map__26041);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__26046){
var map__26047 = p__26046;
var map__26047__$1 = cljs.core.__destructure_map(map__26047);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__26048_26711 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__26049_26712 = null;
var count__26050_26713 = (0);
var i__26051_26714 = (0);
while(true){
if((i__26051_26714 < count__26050_26713)){
var vec__26058_26715 = chunk__26049_26712.cljs$core$IIndexed$_nth$arity$2(null,i__26051_26714);
var i_26716 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26058_26715,(0),null);
var param_26717 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26058_26715,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26717);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26718 = seq__26048_26711;
var G__26719 = chunk__26049_26712;
var G__26720 = count__26050_26713;
var G__26721 = (i__26051_26714 + (1));
seq__26048_26711 = G__26718;
chunk__26049_26712 = G__26719;
count__26050_26713 = G__26720;
i__26051_26714 = G__26721;
continue;
} else {
var temp__5825__auto___26722 = cljs.core.seq(seq__26048_26711);
if(temp__5825__auto___26722){
var seq__26048_26723__$1 = temp__5825__auto___26722;
if(cljs.core.chunked_seq_QMARK_(seq__26048_26723__$1)){
var c__5694__auto___26724 = cljs.core.chunk_first(seq__26048_26723__$1);
var G__26725 = cljs.core.chunk_rest(seq__26048_26723__$1);
var G__26726 = c__5694__auto___26724;
var G__26727 = cljs.core.count(c__5694__auto___26724);
var G__26728 = (0);
seq__26048_26711 = G__26725;
chunk__26049_26712 = G__26726;
count__26050_26713 = G__26727;
i__26051_26714 = G__26728;
continue;
} else {
var vec__26069_26729 = cljs.core.first(seq__26048_26723__$1);
var i_26730 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26069_26729,(0),null);
var param_26731 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26069_26729,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26731);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26732 = cljs.core.next(seq__26048_26723__$1);
var G__26733 = null;
var G__26734 = (0);
var G__26735 = (0);
seq__26048_26711 = G__26732;
chunk__26049_26712 = G__26733;
count__26050_26713 = G__26734;
i__26051_26714 = G__26735;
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

var seq__26072_26736 = cljs.core.seq(params);
var chunk__26073_26737 = null;
var count__26074_26738 = (0);
var i__26075_26739 = (0);
while(true){
if((i__26075_26739 < count__26074_26738)){
var param_26740 = chunk__26073_26737.cljs$core$IIndexed$_nth$arity$2(null,i__26075_26739);
cljs.compiler.emit(param_26740);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26740,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26741 = seq__26072_26736;
var G__26742 = chunk__26073_26737;
var G__26743 = count__26074_26738;
var G__26744 = (i__26075_26739 + (1));
seq__26072_26736 = G__26741;
chunk__26073_26737 = G__26742;
count__26074_26738 = G__26743;
i__26075_26739 = G__26744;
continue;
} else {
var temp__5825__auto___26745 = cljs.core.seq(seq__26072_26736);
if(temp__5825__auto___26745){
var seq__26072_26746__$1 = temp__5825__auto___26745;
if(cljs.core.chunked_seq_QMARK_(seq__26072_26746__$1)){
var c__5694__auto___26747 = cljs.core.chunk_first(seq__26072_26746__$1);
var G__26748 = cljs.core.chunk_rest(seq__26072_26746__$1);
var G__26749 = c__5694__auto___26747;
var G__26750 = cljs.core.count(c__5694__auto___26747);
var G__26751 = (0);
seq__26072_26736 = G__26748;
chunk__26073_26737 = G__26749;
count__26074_26738 = G__26750;
i__26075_26739 = G__26751;
continue;
} else {
var param_26752 = cljs.core.first(seq__26072_26746__$1);
cljs.compiler.emit(param_26752);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26752,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26753 = cljs.core.next(seq__26072_26746__$1);
var G__26754 = null;
var G__26755 = (0);
var G__26756 = (0);
seq__26072_26736 = G__26753;
chunk__26073_26737 = G__26754;
count__26074_26738 = G__26755;
i__26075_26739 = G__26756;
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

var seq__26088_26757 = cljs.core.seq(params);
var chunk__26089_26758 = null;
var count__26090_26759 = (0);
var i__26091_26760 = (0);
while(true){
if((i__26091_26760 < count__26090_26759)){
var param_26761 = chunk__26089_26758.cljs$core$IIndexed$_nth$arity$2(null,i__26091_26760);
cljs.compiler.emit(param_26761);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26761,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26762 = seq__26088_26757;
var G__26763 = chunk__26089_26758;
var G__26764 = count__26090_26759;
var G__26765 = (i__26091_26760 + (1));
seq__26088_26757 = G__26762;
chunk__26089_26758 = G__26763;
count__26090_26759 = G__26764;
i__26091_26760 = G__26765;
continue;
} else {
var temp__5825__auto___26766 = cljs.core.seq(seq__26088_26757);
if(temp__5825__auto___26766){
var seq__26088_26767__$1 = temp__5825__auto___26766;
if(cljs.core.chunked_seq_QMARK_(seq__26088_26767__$1)){
var c__5694__auto___26768 = cljs.core.chunk_first(seq__26088_26767__$1);
var G__26769 = cljs.core.chunk_rest(seq__26088_26767__$1);
var G__26770 = c__5694__auto___26768;
var G__26771 = cljs.core.count(c__5694__auto___26768);
var G__26772 = (0);
seq__26088_26757 = G__26769;
chunk__26089_26758 = G__26770;
count__26090_26759 = G__26771;
i__26091_26760 = G__26772;
continue;
} else {
var param_26773 = cljs.core.first(seq__26088_26767__$1);
cljs.compiler.emit(param_26773);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26773,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26775 = cljs.core.next(seq__26088_26767__$1);
var G__26776 = null;
var G__26777 = (0);
var G__26778 = (0);
seq__26088_26757 = G__26775;
chunk__26089_26758 = G__26776;
count__26090_26759 = G__26777;
i__26091_26760 = G__26778;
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
var seq__26092 = cljs.core.seq(params);
var chunk__26093 = null;
var count__26094 = (0);
var i__26095 = (0);
while(true){
if((i__26095 < count__26094)){
var param = chunk__26093.cljs$core$IIndexed$_nth$arity$2(null,i__26095);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26790 = seq__26092;
var G__26791 = chunk__26093;
var G__26792 = count__26094;
var G__26793 = (i__26095 + (1));
seq__26092 = G__26790;
chunk__26093 = G__26791;
count__26094 = G__26792;
i__26095 = G__26793;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26092);
if(temp__5825__auto__){
var seq__26092__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26092__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26092__$1);
var G__26794 = cljs.core.chunk_rest(seq__26092__$1);
var G__26795 = c__5694__auto__;
var G__26796 = cljs.core.count(c__5694__auto__);
var G__26797 = (0);
seq__26092 = G__26794;
chunk__26093 = G__26795;
count__26094 = G__26796;
i__26095 = G__26797;
continue;
} else {
var param = cljs.core.first(seq__26092__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26798 = cljs.core.next(seq__26092__$1);
var G__26799 = null;
var G__26800 = (0);
var G__26801 = (0);
seq__26092 = G__26798;
chunk__26093 = G__26799;
count__26094 = G__26800;
i__26095 = G__26801;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__26096){
var map__26097 = p__26096;
var map__26097__$1 = cljs.core.__destructure_map(map__26097);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__26104){
var map__26105 = p__26104;
var map__26105__$1 = cljs.core.__destructure_map(map__26105);
var f = map__26105__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26802__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26803 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26802__$1);
var delegate_name_26804 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26803)+"__delegate");
var async_26805 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26804," = ",(cljs.core.truth_(async_26805)?"async ":null),"function (");

var seq__26106_26806 = cljs.core.seq(params);
var chunk__26107_26807 = null;
var count__26108_26808 = (0);
var i__26109_26809 = (0);
while(true){
if((i__26109_26809 < count__26108_26808)){
var param_26810 = chunk__26107_26807.cljs$core$IIndexed$_nth$arity$2(null,i__26109_26809);
cljs.compiler.emit(param_26810);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26810,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26811 = seq__26106_26806;
var G__26812 = chunk__26107_26807;
var G__26813 = count__26108_26808;
var G__26814 = (i__26109_26809 + (1));
seq__26106_26806 = G__26811;
chunk__26107_26807 = G__26812;
count__26108_26808 = G__26813;
i__26109_26809 = G__26814;
continue;
} else {
var temp__5825__auto___26815 = cljs.core.seq(seq__26106_26806);
if(temp__5825__auto___26815){
var seq__26106_26816__$1 = temp__5825__auto___26815;
if(cljs.core.chunked_seq_QMARK_(seq__26106_26816__$1)){
var c__5694__auto___26817 = cljs.core.chunk_first(seq__26106_26816__$1);
var G__26818 = cljs.core.chunk_rest(seq__26106_26816__$1);
var G__26819 = c__5694__auto___26817;
var G__26820 = cljs.core.count(c__5694__auto___26817);
var G__26821 = (0);
seq__26106_26806 = G__26818;
chunk__26107_26807 = G__26819;
count__26108_26808 = G__26820;
i__26109_26809 = G__26821;
continue;
} else {
var param_26822 = cljs.core.first(seq__26106_26816__$1);
cljs.compiler.emit(param_26822);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26822,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26823 = cljs.core.next(seq__26106_26816__$1);
var G__26824 = null;
var G__26825 = (0);
var G__26826 = (0);
seq__26106_26806 = G__26823;
chunk__26107_26807 = G__26824;
count__26108_26808 = G__26825;
i__26109_26809 = G__26826;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26803," = ",(cljs.core.truth_(async_26805)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26831 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26831,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26804,".call(this,");

var seq__26117_26832 = cljs.core.seq(params);
var chunk__26118_26833 = null;
var count__26119_26834 = (0);
var i__26120_26835 = (0);
while(true){
if((i__26120_26835 < count__26119_26834)){
var param_26836 = chunk__26118_26833.cljs$core$IIndexed$_nth$arity$2(null,i__26120_26835);
cljs.compiler.emit(param_26836);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26836,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26837 = seq__26117_26832;
var G__26838 = chunk__26118_26833;
var G__26839 = count__26119_26834;
var G__26840 = (i__26120_26835 + (1));
seq__26117_26832 = G__26837;
chunk__26118_26833 = G__26838;
count__26119_26834 = G__26839;
i__26120_26835 = G__26840;
continue;
} else {
var temp__5825__auto___26841 = cljs.core.seq(seq__26117_26832);
if(temp__5825__auto___26841){
var seq__26117_26842__$1 = temp__5825__auto___26841;
if(cljs.core.chunked_seq_QMARK_(seq__26117_26842__$1)){
var c__5694__auto___26843 = cljs.core.chunk_first(seq__26117_26842__$1);
var G__26844 = cljs.core.chunk_rest(seq__26117_26842__$1);
var G__26845 = c__5694__auto___26843;
var G__26846 = cljs.core.count(c__5694__auto___26843);
var G__26847 = (0);
seq__26117_26832 = G__26844;
chunk__26118_26833 = G__26845;
count__26119_26834 = G__26846;
i__26120_26835 = G__26847;
continue;
} else {
var param_26848 = cljs.core.first(seq__26117_26842__$1);
cljs.compiler.emit(param_26848);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26848,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26849 = cljs.core.next(seq__26117_26842__$1);
var G__26850 = null;
var G__26851 = (0);
var G__26852 = (0);
seq__26117_26832 = G__26849;
chunk__26118_26833 = G__26850;
count__26119_26834 = G__26851;
i__26120_26835 = G__26852;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26803,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26803,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26802__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26803,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26804,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26803,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__26149){
var map__26150 = p__26149;
var map__26150__$1 = cljs.core.__destructure_map(map__26150);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__26121_SHARP_){
var and__5160__auto__ = p1__26121_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__26121_SHARP_));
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
var name_26853__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26854 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26853__$1);
var maxparams_26855 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26856 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26854)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26857 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__26147_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__26147_SHARP_)));
}),cljs.core.seq(mmap_26856));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26854," = null;");

var seq__26153_26859 = cljs.core.seq(ms_26857);
var chunk__26154_26860 = null;
var count__26155_26861 = (0);
var i__26156_26862 = (0);
while(true){
if((i__26156_26862 < count__26155_26861)){
var vec__26163_26863 = chunk__26154_26860.cljs$core$IIndexed$_nth$arity$2(null,i__26156_26862);
var n_26864 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26163_26863,(0),null);
var meth_26865 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26163_26863,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26864," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26865))){
cljs.compiler.emit_variadic_fn_method(meth_26865);
} else {
cljs.compiler.emit_fn_method(meth_26865);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26866 = seq__26153_26859;
var G__26867 = chunk__26154_26860;
var G__26868 = count__26155_26861;
var G__26869 = (i__26156_26862 + (1));
seq__26153_26859 = G__26866;
chunk__26154_26860 = G__26867;
count__26155_26861 = G__26868;
i__26156_26862 = G__26869;
continue;
} else {
var temp__5825__auto___26870 = cljs.core.seq(seq__26153_26859);
if(temp__5825__auto___26870){
var seq__26153_26871__$1 = temp__5825__auto___26870;
if(cljs.core.chunked_seq_QMARK_(seq__26153_26871__$1)){
var c__5694__auto___26872 = cljs.core.chunk_first(seq__26153_26871__$1);
var G__26873 = cljs.core.chunk_rest(seq__26153_26871__$1);
var G__26874 = c__5694__auto___26872;
var G__26875 = cljs.core.count(c__5694__auto___26872);
var G__26876 = (0);
seq__26153_26859 = G__26873;
chunk__26154_26860 = G__26874;
count__26155_26861 = G__26875;
i__26156_26862 = G__26876;
continue;
} else {
var vec__26166_26877 = cljs.core.first(seq__26153_26871__$1);
var n_26878 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26166_26877,(0),null);
var meth_26879 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26166_26877,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26878," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26879))){
cljs.compiler.emit_variadic_fn_method(meth_26879);
} else {
cljs.compiler.emit_fn_method(meth_26879);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26880 = cljs.core.next(seq__26153_26871__$1);
var G__26881 = null;
var G__26882 = (0);
var G__26883 = (0);
seq__26153_26859 = G__26880;
chunk__26154_26860 = G__26881;
count__26155_26861 = G__26882;
i__26156_26862 = G__26883;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26854," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26855),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26855)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26855));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__26173_26884 = cljs.core.seq(ms_26857);
var chunk__26174_26885 = null;
var count__26175_26886 = (0);
var i__26176_26887 = (0);
while(true){
if((i__26176_26887 < count__26175_26886)){
var vec__26187_26888 = chunk__26174_26885.cljs$core$IIndexed$_nth$arity$2(null,i__26176_26887);
var n_26889 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_26888,(0),null);
var meth_26890 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_26888,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26890))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26893 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26893," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26894 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26893," = new cljs.core.IndexedSeq(",a_26894,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26889,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26855)),(((cljs.core.count(maxparams_26855) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26893,");"], 0));
} else {
var pcnt_26895 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26890));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26895,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26889,".call(this",(((pcnt_26895 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26895,maxparams_26855)),null,(1),null)),(2),null))),");");
}


var G__26896 = seq__26173_26884;
var G__26897 = chunk__26174_26885;
var G__26898 = count__26175_26886;
var G__26899 = (i__26176_26887 + (1));
seq__26173_26884 = G__26896;
chunk__26174_26885 = G__26897;
count__26175_26886 = G__26898;
i__26176_26887 = G__26899;
continue;
} else {
var temp__5825__auto___26900 = cljs.core.seq(seq__26173_26884);
if(temp__5825__auto___26900){
var seq__26173_26901__$1 = temp__5825__auto___26900;
if(cljs.core.chunked_seq_QMARK_(seq__26173_26901__$1)){
var c__5694__auto___26902 = cljs.core.chunk_first(seq__26173_26901__$1);
var G__26903 = cljs.core.chunk_rest(seq__26173_26901__$1);
var G__26904 = c__5694__auto___26902;
var G__26905 = cljs.core.count(c__5694__auto___26902);
var G__26906 = (0);
seq__26173_26884 = G__26903;
chunk__26174_26885 = G__26904;
count__26175_26886 = G__26905;
i__26176_26887 = G__26906;
continue;
} else {
var vec__26197_26907 = cljs.core.first(seq__26173_26901__$1);
var n_26908 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26197_26907,(0),null);
var meth_26909 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26197_26907,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26909))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26910 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26910," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26911 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26910," = new cljs.core.IndexedSeq(",a_26911,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26908,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26855)),(((cljs.core.count(maxparams_26855) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26910,");"], 0));
} else {
var pcnt_26912 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26909));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26912,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26908,".call(this",(((pcnt_26912 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26912,maxparams_26855)),null,(1),null)),(2),null))),");");
}


var G__26913 = cljs.core.next(seq__26173_26901__$1);
var G__26914 = null;
var G__26915 = (0);
var G__26916 = (0);
seq__26173_26884 = G__26913;
chunk__26174_26885 = G__26914;
count__26175_26886 = G__26915;
i__26176_26887 = G__26916;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26917 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26857)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26917,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26854,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26854,".cljs$lang$applyTo = ",cljs.core.some((function (p1__26148_SHARP_){
var vec__26217 = p1__26148_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26217,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26217,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26857),".cljs$lang$applyTo;");
} else {
}

var seq__26220_26918 = cljs.core.seq(ms_26857);
var chunk__26221_26919 = null;
var count__26222_26920 = (0);
var i__26223_26921 = (0);
while(true){
if((i__26223_26921 < count__26222_26920)){
var vec__26230_26922 = chunk__26221_26919.cljs$core$IIndexed$_nth$arity$2(null,i__26223_26921);
var n_26923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26230_26922,(0),null);
var meth_26924 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26230_26922,(1),null);
var c_26925 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26924));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26924))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26854,".cljs$core$IFn$_invoke$arity$variadic = ",n_26923,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26854,".cljs$core$IFn$_invoke$arity$",c_26925," = ",n_26923,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26926 = seq__26220_26918;
var G__26927 = chunk__26221_26919;
var G__26928 = count__26222_26920;
var G__26929 = (i__26223_26921 + (1));
seq__26220_26918 = G__26926;
chunk__26221_26919 = G__26927;
count__26222_26920 = G__26928;
i__26223_26921 = G__26929;
continue;
} else {
var temp__5825__auto___26930 = cljs.core.seq(seq__26220_26918);
if(temp__5825__auto___26930){
var seq__26220_26931__$1 = temp__5825__auto___26930;
if(cljs.core.chunked_seq_QMARK_(seq__26220_26931__$1)){
var c__5694__auto___26932 = cljs.core.chunk_first(seq__26220_26931__$1);
var G__26933 = cljs.core.chunk_rest(seq__26220_26931__$1);
var G__26934 = c__5694__auto___26932;
var G__26935 = cljs.core.count(c__5694__auto___26932);
var G__26936 = (0);
seq__26220_26918 = G__26933;
chunk__26221_26919 = G__26934;
count__26222_26920 = G__26935;
i__26223_26921 = G__26936;
continue;
} else {
var vec__26233_26937 = cljs.core.first(seq__26220_26931__$1);
var n_26938 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26233_26937,(0),null);
var meth_26939 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26233_26937,(1),null);
var c_26940 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26939));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26939))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26854,".cljs$core$IFn$_invoke$arity$variadic = ",n_26938,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26854,".cljs$core$IFn$_invoke$arity$",c_26940," = ",n_26938,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26941 = cljs.core.next(seq__26220_26931__$1);
var G__26942 = null;
var G__26943 = (0);
var G__26944 = (0);
seq__26220_26918 = G__26941;
chunk__26221_26919 = G__26942;
count__26222_26920 = G__26943;
i__26223_26921 = G__26944;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26854,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26238){
var map__26239 = p__26238;
var map__26239__$1 = cljs.core.__destructure_map(map__26239);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26239__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26239__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26239__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26240_26948 = cljs.core.seq(statements);
var chunk__26241_26949 = null;
var count__26242_26950 = (0);
var i__26243_26951 = (0);
while(true){
if((i__26243_26951 < count__26242_26950)){
var s_26952 = chunk__26241_26949.cljs$core$IIndexed$_nth$arity$2(null,i__26243_26951);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26952);


var G__26953 = seq__26240_26948;
var G__26954 = chunk__26241_26949;
var G__26955 = count__26242_26950;
var G__26956 = (i__26243_26951 + (1));
seq__26240_26948 = G__26953;
chunk__26241_26949 = G__26954;
count__26242_26950 = G__26955;
i__26243_26951 = G__26956;
continue;
} else {
var temp__5825__auto___26957 = cljs.core.seq(seq__26240_26948);
if(temp__5825__auto___26957){
var seq__26240_26958__$1 = temp__5825__auto___26957;
if(cljs.core.chunked_seq_QMARK_(seq__26240_26958__$1)){
var c__5694__auto___26959 = cljs.core.chunk_first(seq__26240_26958__$1);
var G__26960 = cljs.core.chunk_rest(seq__26240_26958__$1);
var G__26961 = c__5694__auto___26959;
var G__26962 = cljs.core.count(c__5694__auto___26959);
var G__26963 = (0);
seq__26240_26948 = G__26960;
chunk__26241_26949 = G__26961;
count__26242_26950 = G__26962;
i__26243_26951 = G__26963;
continue;
} else {
var s_26964 = cljs.core.first(seq__26240_26958__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26964);


var G__26965 = cljs.core.next(seq__26240_26958__$1);
var G__26966 = null;
var G__26967 = (0);
var G__26968 = (0);
seq__26240_26948 = G__26965;
chunk__26241_26949 = G__26966;
count__26242_26950 = G__26967;
i__26243_26951 = G__26968;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26244){
var map__26245 = p__26244;
var map__26245__$1 = cljs.core.__destructure_map(map__26245);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26245__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26245__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26245__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26245__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26245__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26246,is_loop){
var map__26247 = p__26246;
var map__26247__$1 = cljs.core.__destructure_map(map__26247);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26247__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26247__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26247__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26248_26971 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26249_26972 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26249_26972);

try{var seq__26250_26974 = cljs.core.seq(bindings);
var chunk__26251_26975 = null;
var count__26252_26976 = (0);
var i__26253_26977 = (0);
while(true){
if((i__26253_26977 < count__26252_26976)){
var map__26256_26978 = chunk__26251_26975.cljs$core$IIndexed$_nth$arity$2(null,i__26253_26977);
var map__26256_26979__$1 = cljs.core.__destructure_map(map__26256_26978);
var binding_26980 = map__26256_26979__$1;
var init_26981 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26256_26979__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26980);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26981,";");


var G__26982 = seq__26250_26974;
var G__26983 = chunk__26251_26975;
var G__26984 = count__26252_26976;
var G__26985 = (i__26253_26977 + (1));
seq__26250_26974 = G__26982;
chunk__26251_26975 = G__26983;
count__26252_26976 = G__26984;
i__26253_26977 = G__26985;
continue;
} else {
var temp__5825__auto___26986 = cljs.core.seq(seq__26250_26974);
if(temp__5825__auto___26986){
var seq__26250_26987__$1 = temp__5825__auto___26986;
if(cljs.core.chunked_seq_QMARK_(seq__26250_26987__$1)){
var c__5694__auto___26988 = cljs.core.chunk_first(seq__26250_26987__$1);
var G__26989 = cljs.core.chunk_rest(seq__26250_26987__$1);
var G__26990 = c__5694__auto___26988;
var G__26991 = cljs.core.count(c__5694__auto___26988);
var G__26992 = (0);
seq__26250_26974 = G__26989;
chunk__26251_26975 = G__26990;
count__26252_26976 = G__26991;
i__26253_26977 = G__26992;
continue;
} else {
var map__26257_26993 = cljs.core.first(seq__26250_26987__$1);
var map__26257_26994__$1 = cljs.core.__destructure_map(map__26257_26993);
var binding_26995 = map__26257_26994__$1;
var init_26996 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26257_26994__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26995);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26996,";");


var G__26997 = cljs.core.next(seq__26250_26987__$1);
var G__26998 = null;
var G__26999 = (0);
var G__27000 = (0);
seq__26250_26974 = G__26997;
chunk__26251_26975 = G__26998;
count__26252_26976 = G__26999;
i__26253_26977 = G__27000;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26248_26971);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26260){
var map__26261 = p__26260;
var map__26261__$1 = cljs.core.__destructure_map(map__26261);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26261__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26261__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26261__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___27007 = cljs.core.count(exprs);
var i_27008 = (0);
while(true){
if((i_27008 < n__5762__auto___27007)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27008) : temps.call(null,i_27008))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_27008) : exprs.call(null,i_27008)),";");

var G__27009 = (i_27008 + (1));
i_27008 = G__27009;
continue;
} else {
}
break;
}

var n__5762__auto___27010 = cljs.core.count(exprs);
var i_27011 = (0);
while(true){
if((i_27011 < n__5762__auto___27010)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_27011) : params.call(null,i_27011)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27011) : temps.call(null,i_27011)),";");

var G__27012 = (i_27011 + (1));
i_27011 = G__27012;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26262){
var map__26263 = p__26262;
var map__26263__$1 = cljs.core.__destructure_map(map__26263);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26263__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26263__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26263__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26264_27013 = cljs.core.seq(bindings);
var chunk__26265_27014 = null;
var count__26266_27015 = (0);
var i__26267_27016 = (0);
while(true){
if((i__26267_27016 < count__26266_27015)){
var map__26270_27017 = chunk__26265_27014.cljs$core$IIndexed$_nth$arity$2(null,i__26267_27016);
var map__26270_27018__$1 = cljs.core.__destructure_map(map__26270_27017);
var binding_27019 = map__26270_27018__$1;
var init_27020 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26270_27018__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27019)," = ",init_27020,";");


var G__27021 = seq__26264_27013;
var G__27022 = chunk__26265_27014;
var G__27023 = count__26266_27015;
var G__27024 = (i__26267_27016 + (1));
seq__26264_27013 = G__27021;
chunk__26265_27014 = G__27022;
count__26266_27015 = G__27023;
i__26267_27016 = G__27024;
continue;
} else {
var temp__5825__auto___27025 = cljs.core.seq(seq__26264_27013);
if(temp__5825__auto___27025){
var seq__26264_27026__$1 = temp__5825__auto___27025;
if(cljs.core.chunked_seq_QMARK_(seq__26264_27026__$1)){
var c__5694__auto___27027 = cljs.core.chunk_first(seq__26264_27026__$1);
var G__27028 = cljs.core.chunk_rest(seq__26264_27026__$1);
var G__27029 = c__5694__auto___27027;
var G__27030 = cljs.core.count(c__5694__auto___27027);
var G__27031 = (0);
seq__26264_27013 = G__27028;
chunk__26265_27014 = G__27029;
count__26266_27015 = G__27030;
i__26267_27016 = G__27031;
continue;
} else {
var map__26271_27032 = cljs.core.first(seq__26264_27026__$1);
var map__26271_27033__$1 = cljs.core.__destructure_map(map__26271_27032);
var binding_27034 = map__26271_27033__$1;
var init_27035 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26271_27033__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27034)," = ",init_27035,";");


var G__27036 = cljs.core.next(seq__26264_27026__$1);
var G__27037 = null;
var G__27038 = (0);
var G__27039 = (0);
seq__26264_27013 = G__27036;
chunk__26265_27014 = G__27037;
count__26266_27015 = G__27038;
i__26267_27016 = G__27039;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26274){
var map__26275 = p__26274;
var map__26275__$1 = cljs.core.__destructure_map(map__26275);
var expr = map__26275__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26275__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26275__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26275__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26281 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26281.cljs$core$IFn$_invoke$arity$1 ? fexpr__26281.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26281.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26282 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26282.cljs$core$IFn$_invoke$arity$1 ? fexpr__26282.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26282.call(null,first_arg_tag));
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
var vec__26276 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26272_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26272_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26273_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26273_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26276,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26276,(1),null);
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
var pimpl_27043 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27043,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27044 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27044,args)),(((mfa_27044 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27044,args)),"], 0))"], 0));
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
var G__26284 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__26283 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__26283.cljs$core$IFn$_invoke$arity$1 ? fexpr__26283.cljs$core$IFn$_invoke$arity$1(G__26284) : fexpr__26283.call(null,G__26284));
} else {
return and__5160__auto__;
}
})())){
var fprop_27045 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27045," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27045,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27045," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27045,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__26285){
var map__26286 = p__26285;
var map__26286__$1 = cljs.core.__destructure_map(map__26286);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26286__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26286__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26286__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__26289){
var map__26290 = p__26289;
var map__26290__$1 = cljs.core.__destructure_map(map__26290);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26290__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26290__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26290__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26290__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26290__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__26291){
var map__26292 = p__26291;
var map__26292__$1 = cljs.core.__destructure_map(map__26292);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26292__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26292__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26292__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26293_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__26293_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__26294 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26294,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26294,(1),null);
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
var map__26297 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__26297__$1 = cljs.core.__destructure_map(map__26297);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26297__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26297__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__26298 = options;
var map__26298__$1 = cljs.core.__destructure_map(map__26298);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26298__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26298__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26298__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__26299 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__26305 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__26305__$1 = cljs.core.__destructure_map(map__26305);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26299,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26299,(1),null);
var vec__26302 = (function (){var map__26306 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__26306__$1 = cljs.core.__destructure_map(map__26306);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26306__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26306__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26302,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26302,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__26307_27059 = cljs.core.seq(libs_to_load__$1);
var chunk__26308_27060 = null;
var count__26309_27061 = (0);
var i__26310_27062 = (0);
while(true){
if((i__26310_27062 < count__26309_27061)){
var lib_27063 = chunk__26308_27060.cljs$core$IIndexed$_nth$arity$2(null,i__26310_27062);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27063)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27063),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27063),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27063),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27063),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27063,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27063),"');");
}

}
}
}


var G__27064 = seq__26307_27059;
var G__27065 = chunk__26308_27060;
var G__27066 = count__26309_27061;
var G__27067 = (i__26310_27062 + (1));
seq__26307_27059 = G__27064;
chunk__26308_27060 = G__27065;
count__26309_27061 = G__27066;
i__26310_27062 = G__27067;
continue;
} else {
var temp__5825__auto___27068 = cljs.core.seq(seq__26307_27059);
if(temp__5825__auto___27068){
var seq__26307_27069__$1 = temp__5825__auto___27068;
if(cljs.core.chunked_seq_QMARK_(seq__26307_27069__$1)){
var c__5694__auto___27070 = cljs.core.chunk_first(seq__26307_27069__$1);
var G__27071 = cljs.core.chunk_rest(seq__26307_27069__$1);
var G__27072 = c__5694__auto___27070;
var G__27073 = cljs.core.count(c__5694__auto___27070);
var G__27074 = (0);
seq__26307_27059 = G__27071;
chunk__26308_27060 = G__27072;
count__26309_27061 = G__27073;
i__26310_27062 = G__27074;
continue;
} else {
var lib_27075 = cljs.core.first(seq__26307_27069__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27075)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27075),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27075),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27075),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27075),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27075,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27075),"');");
}

}
}
}


var G__27076 = cljs.core.next(seq__26307_27069__$1);
var G__27077 = null;
var G__27078 = (0);
var G__27079 = (0);
seq__26307_27059 = G__27076;
chunk__26308_27060 = G__27077;
count__26309_27061 = G__27078;
i__26310_27062 = G__27079;
continue;
}
} else {
}
}
break;
}

var seq__26311_27080 = cljs.core.seq(node_libs);
var chunk__26312_27081 = null;
var count__26313_27082 = (0);
var i__26314_27083 = (0);
while(true){
if((i__26314_27083 < count__26313_27082)){
var lib_27084 = chunk__26312_27081.cljs$core$IIndexed$_nth$arity$2(null,i__26314_27083);
var vec__26321_27085 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27084);
var lib_SINGLEQUOTE__27086 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26321_27085,(0),null);
var sublib_27087 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26321_27085,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27084)," = require('",lib_SINGLEQUOTE__27086,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27087),";"], 0));


var G__27088 = seq__26311_27080;
var G__27089 = chunk__26312_27081;
var G__27090 = count__26313_27082;
var G__27091 = (i__26314_27083 + (1));
seq__26311_27080 = G__27088;
chunk__26312_27081 = G__27089;
count__26313_27082 = G__27090;
i__26314_27083 = G__27091;
continue;
} else {
var temp__5825__auto___27092 = cljs.core.seq(seq__26311_27080);
if(temp__5825__auto___27092){
var seq__26311_27093__$1 = temp__5825__auto___27092;
if(cljs.core.chunked_seq_QMARK_(seq__26311_27093__$1)){
var c__5694__auto___27094 = cljs.core.chunk_first(seq__26311_27093__$1);
var G__27095 = cljs.core.chunk_rest(seq__26311_27093__$1);
var G__27096 = c__5694__auto___27094;
var G__27097 = cljs.core.count(c__5694__auto___27094);
var G__27098 = (0);
seq__26311_27080 = G__27095;
chunk__26312_27081 = G__27096;
count__26313_27082 = G__27097;
i__26314_27083 = G__27098;
continue;
} else {
var lib_27099 = cljs.core.first(seq__26311_27093__$1);
var vec__26324_27100 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27099);
var lib_SINGLEQUOTE__27101 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26324_27100,(0),null);
var sublib_27102 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26324_27100,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27099)," = require('",lib_SINGLEQUOTE__27101,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27102),";"], 0));


var G__27103 = cljs.core.next(seq__26311_27093__$1);
var G__27104 = null;
var G__27105 = (0);
var G__27106 = (0);
seq__26311_27080 = G__27103;
chunk__26312_27081 = G__27104;
count__26313_27082 = G__27105;
i__26314_27083 = G__27106;
continue;
}
} else {
}
}
break;
}

var seq__26327_27107 = cljs.core.seq(goog_modules);
var chunk__26328_27108 = null;
var count__26329_27109 = (0);
var i__26330_27110 = (0);
while(true){
if((i__26330_27110 < count__26329_27109)){
var lib_27111 = chunk__26328_27108.cljs$core$IIndexed$_nth$arity$2(null,i__26330_27110);
var vec__26337_27112 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27111);
var lib_SINGLEQUOTE__27113 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26337_27112,(0),null);
var sublib_27114 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26337_27112,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27113,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27111)," = goog.module.get('",lib_SINGLEQUOTE__27113,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27114),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27115 = seq__26327_27107;
var G__27116 = chunk__26328_27108;
var G__27117 = count__26329_27109;
var G__27118 = (i__26330_27110 + (1));
seq__26327_27107 = G__27115;
chunk__26328_27108 = G__27116;
count__26329_27109 = G__27117;
i__26330_27110 = G__27118;
continue;
} else {
var temp__5825__auto___27121 = cljs.core.seq(seq__26327_27107);
if(temp__5825__auto___27121){
var seq__26327_27122__$1 = temp__5825__auto___27121;
if(cljs.core.chunked_seq_QMARK_(seq__26327_27122__$1)){
var c__5694__auto___27123 = cljs.core.chunk_first(seq__26327_27122__$1);
var G__27124 = cljs.core.chunk_rest(seq__26327_27122__$1);
var G__27125 = c__5694__auto___27123;
var G__27126 = cljs.core.count(c__5694__auto___27123);
var G__27127 = (0);
seq__26327_27107 = G__27124;
chunk__26328_27108 = G__27125;
count__26329_27109 = G__27126;
i__26330_27110 = G__27127;
continue;
} else {
var lib_27128 = cljs.core.first(seq__26327_27122__$1);
var vec__26340_27129 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27128);
var lib_SINGLEQUOTE__27130 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26340_27129,(0),null);
var sublib_27131 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26340_27129,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27130,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27128)," = goog.module.get('",lib_SINGLEQUOTE__27130,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27131),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27132 = cljs.core.next(seq__26327_27122__$1);
var G__27133 = null;
var G__27134 = (0);
var G__27135 = (0);
seq__26327_27107 = G__27132;
chunk__26328_27108 = G__27133;
count__26329_27109 = G__27134;
i__26330_27110 = G__27135;
continue;
}
} else {
}
}
break;
}

var seq__26343_27137 = cljs.core.seq(global_exports_libs);
var chunk__26344_27138 = null;
var count__26345_27139 = (0);
var i__26346_27140 = (0);
while(true){
if((i__26346_27140 < count__26345_27139)){
var lib_27141 = chunk__26344_27138.cljs$core$IIndexed$_nth$arity$2(null,i__26346_27140);
var map__26349_27142 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27141))));
var map__26349_27143__$1 = cljs.core.__destructure_map(map__26349_27142);
var global_exports_27144 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26349_27143__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27144,lib_27141,options);


var G__27149 = seq__26343_27137;
var G__27150 = chunk__26344_27138;
var G__27151 = count__26345_27139;
var G__27152 = (i__26346_27140 + (1));
seq__26343_27137 = G__27149;
chunk__26344_27138 = G__27150;
count__26345_27139 = G__27151;
i__26346_27140 = G__27152;
continue;
} else {
var temp__5825__auto___27153 = cljs.core.seq(seq__26343_27137);
if(temp__5825__auto___27153){
var seq__26343_27154__$1 = temp__5825__auto___27153;
if(cljs.core.chunked_seq_QMARK_(seq__26343_27154__$1)){
var c__5694__auto___27155 = cljs.core.chunk_first(seq__26343_27154__$1);
var G__27156 = cljs.core.chunk_rest(seq__26343_27154__$1);
var G__27157 = c__5694__auto___27155;
var G__27158 = cljs.core.count(c__5694__auto___27155);
var G__27159 = (0);
seq__26343_27137 = G__27156;
chunk__26344_27138 = G__27157;
count__26345_27139 = G__27158;
i__26346_27140 = G__27159;
continue;
} else {
var lib_27160 = cljs.core.first(seq__26343_27154__$1);
var map__26350_27161 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27160))));
var map__26350_27162__$1 = cljs.core.__destructure_map(map__26350_27161);
var global_exports_27163 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26350_27162__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27163,lib_27160,options);


var G__27164 = cljs.core.next(seq__26343_27154__$1);
var G__27165 = null;
var G__27166 = (0);
var G__27167 = (0);
seq__26343_27137 = G__27164;
chunk__26344_27138 = G__27165;
count__26345_27139 = G__27166;
i__26346_27140 = G__27167;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26351){
var map__26352 = p__26351;
var map__26352__$1 = cljs.core.__destructure_map(map__26352);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26352__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26353){
var map__26357 = p__26353;
var map__26357__$1 = cljs.core.__destructure_map(map__26357);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26357__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26360){
var map__26361 = p__26360;
var map__26361__$1 = cljs.core.__destructure_map(map__26361);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26361__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26361__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26361__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26361__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26361__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26362_27168 = cljs.core.seq(protocols);
var chunk__26363_27169 = null;
var count__26364_27170 = (0);
var i__26365_27171 = (0);
while(true){
if((i__26365_27171 < count__26364_27170)){
var protocol_27176 = chunk__26363_27169.cljs$core$IIndexed$_nth$arity$2(null,i__26365_27171);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27176))),"}");


var G__27177 = seq__26362_27168;
var G__27178 = chunk__26363_27169;
var G__27179 = count__26364_27170;
var G__27180 = (i__26365_27171 + (1));
seq__26362_27168 = G__27177;
chunk__26363_27169 = G__27178;
count__26364_27170 = G__27179;
i__26365_27171 = G__27180;
continue;
} else {
var temp__5825__auto___27181 = cljs.core.seq(seq__26362_27168);
if(temp__5825__auto___27181){
var seq__26362_27182__$1 = temp__5825__auto___27181;
if(cljs.core.chunked_seq_QMARK_(seq__26362_27182__$1)){
var c__5694__auto___27183 = cljs.core.chunk_first(seq__26362_27182__$1);
var G__27184 = cljs.core.chunk_rest(seq__26362_27182__$1);
var G__27185 = c__5694__auto___27183;
var G__27186 = cljs.core.count(c__5694__auto___27183);
var G__27187 = (0);
seq__26362_27168 = G__27184;
chunk__26363_27169 = G__27185;
count__26364_27170 = G__27186;
i__26365_27171 = G__27187;
continue;
} else {
var protocol_27188 = cljs.core.first(seq__26362_27182__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27188))),"}");


var G__27189 = cljs.core.next(seq__26362_27182__$1);
var G__27190 = null;
var G__27191 = (0);
var G__27192 = (0);
seq__26362_27168 = G__27189;
chunk__26363_27169 = G__27190;
count__26364_27170 = G__27191;
i__26365_27171 = G__27192;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26366_27193 = cljs.core.seq(fields__$1);
var chunk__26367_27194 = null;
var count__26368_27195 = (0);
var i__26369_27196 = (0);
while(true){
if((i__26369_27196 < count__26368_27195)){
var fld_27197 = chunk__26367_27194.cljs$core$IIndexed$_nth$arity$2(null,i__26369_27196);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27197," = ",fld_27197,";");


var G__27198 = seq__26366_27193;
var G__27199 = chunk__26367_27194;
var G__27200 = count__26368_27195;
var G__27201 = (i__26369_27196 + (1));
seq__26366_27193 = G__27198;
chunk__26367_27194 = G__27199;
count__26368_27195 = G__27200;
i__26369_27196 = G__27201;
continue;
} else {
var temp__5825__auto___27202 = cljs.core.seq(seq__26366_27193);
if(temp__5825__auto___27202){
var seq__26366_27203__$1 = temp__5825__auto___27202;
if(cljs.core.chunked_seq_QMARK_(seq__26366_27203__$1)){
var c__5694__auto___27204 = cljs.core.chunk_first(seq__26366_27203__$1);
var G__27205 = cljs.core.chunk_rest(seq__26366_27203__$1);
var G__27206 = c__5694__auto___27204;
var G__27207 = cljs.core.count(c__5694__auto___27204);
var G__27208 = (0);
seq__26366_27193 = G__27205;
chunk__26367_27194 = G__27206;
count__26368_27195 = G__27207;
i__26369_27196 = G__27208;
continue;
} else {
var fld_27209 = cljs.core.first(seq__26366_27203__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27209," = ",fld_27209,";");


var G__27210 = cljs.core.next(seq__26366_27203__$1);
var G__27211 = null;
var G__27212 = (0);
var G__27213 = (0);
seq__26366_27193 = G__27210;
chunk__26367_27194 = G__27211;
count__26368_27195 = G__27212;
i__26369_27196 = G__27213;
continue;
}
} else {
}
}
break;
}

var seq__26370_27214 = cljs.core.seq(pmasks);
var chunk__26371_27215 = null;
var count__26372_27216 = (0);
var i__26373_27217 = (0);
while(true){
if((i__26373_27217 < count__26372_27216)){
var vec__26380_27218 = chunk__26371_27215.cljs$core$IIndexed$_nth$arity$2(null,i__26373_27217);
var pno_27219 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26380_27218,(0),null);
var pmask_27220 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26380_27218,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27219,"$ = ",pmask_27220,";");


var G__27221 = seq__26370_27214;
var G__27222 = chunk__26371_27215;
var G__27223 = count__26372_27216;
var G__27224 = (i__26373_27217 + (1));
seq__26370_27214 = G__27221;
chunk__26371_27215 = G__27222;
count__26372_27216 = G__27223;
i__26373_27217 = G__27224;
continue;
} else {
var temp__5825__auto___27225 = cljs.core.seq(seq__26370_27214);
if(temp__5825__auto___27225){
var seq__26370_27226__$1 = temp__5825__auto___27225;
if(cljs.core.chunked_seq_QMARK_(seq__26370_27226__$1)){
var c__5694__auto___27227 = cljs.core.chunk_first(seq__26370_27226__$1);
var G__27228 = cljs.core.chunk_rest(seq__26370_27226__$1);
var G__27229 = c__5694__auto___27227;
var G__27230 = cljs.core.count(c__5694__auto___27227);
var G__27231 = (0);
seq__26370_27214 = G__27228;
chunk__26371_27215 = G__27229;
count__26372_27216 = G__27230;
i__26373_27217 = G__27231;
continue;
} else {
var vec__26383_27232 = cljs.core.first(seq__26370_27226__$1);
var pno_27233 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26383_27232,(0),null);
var pmask_27234 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26383_27232,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27233,"$ = ",pmask_27234,";");


var G__27235 = cljs.core.next(seq__26370_27226__$1);
var G__27236 = null;
var G__27237 = (0);
var G__27238 = (0);
seq__26370_27214 = G__27235;
chunk__26371_27215 = G__27236;
count__26372_27216 = G__27237;
i__26373_27217 = G__27238;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26386){
var map__26387 = p__26386;
var map__26387__$1 = cljs.core.__destructure_map(map__26387);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26387__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26387__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26387__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26387__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26387__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26388_27239 = cljs.core.seq(protocols);
var chunk__26389_27240 = null;
var count__26390_27241 = (0);
var i__26391_27242 = (0);
while(true){
if((i__26391_27242 < count__26390_27241)){
var protocol_27243 = chunk__26389_27240.cljs$core$IIndexed$_nth$arity$2(null,i__26391_27242);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27243))),"}");


var G__27244 = seq__26388_27239;
var G__27245 = chunk__26389_27240;
var G__27246 = count__26390_27241;
var G__27247 = (i__26391_27242 + (1));
seq__26388_27239 = G__27244;
chunk__26389_27240 = G__27245;
count__26390_27241 = G__27246;
i__26391_27242 = G__27247;
continue;
} else {
var temp__5825__auto___27248 = cljs.core.seq(seq__26388_27239);
if(temp__5825__auto___27248){
var seq__26388_27249__$1 = temp__5825__auto___27248;
if(cljs.core.chunked_seq_QMARK_(seq__26388_27249__$1)){
var c__5694__auto___27250 = cljs.core.chunk_first(seq__26388_27249__$1);
var G__27251 = cljs.core.chunk_rest(seq__26388_27249__$1);
var G__27252 = c__5694__auto___27250;
var G__27253 = cljs.core.count(c__5694__auto___27250);
var G__27254 = (0);
seq__26388_27239 = G__27251;
chunk__26389_27240 = G__27252;
count__26390_27241 = G__27253;
i__26391_27242 = G__27254;
continue;
} else {
var protocol_27255 = cljs.core.first(seq__26388_27249__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27255))),"}");


var G__27256 = cljs.core.next(seq__26388_27249__$1);
var G__27257 = null;
var G__27258 = (0);
var G__27259 = (0);
seq__26388_27239 = G__27256;
chunk__26389_27240 = G__27257;
count__26390_27241 = G__27258;
i__26391_27242 = G__27259;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26392_27264 = cljs.core.seq(fields__$1);
var chunk__26393_27265 = null;
var count__26394_27266 = (0);
var i__26395_27267 = (0);
while(true){
if((i__26395_27267 < count__26394_27266)){
var fld_27268 = chunk__26393_27265.cljs$core$IIndexed$_nth$arity$2(null,i__26395_27267);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27268," = ",fld_27268,";");


var G__27269 = seq__26392_27264;
var G__27270 = chunk__26393_27265;
var G__27271 = count__26394_27266;
var G__27272 = (i__26395_27267 + (1));
seq__26392_27264 = G__27269;
chunk__26393_27265 = G__27270;
count__26394_27266 = G__27271;
i__26395_27267 = G__27272;
continue;
} else {
var temp__5825__auto___27273 = cljs.core.seq(seq__26392_27264);
if(temp__5825__auto___27273){
var seq__26392_27274__$1 = temp__5825__auto___27273;
if(cljs.core.chunked_seq_QMARK_(seq__26392_27274__$1)){
var c__5694__auto___27275 = cljs.core.chunk_first(seq__26392_27274__$1);
var G__27276 = cljs.core.chunk_rest(seq__26392_27274__$1);
var G__27277 = c__5694__auto___27275;
var G__27278 = cljs.core.count(c__5694__auto___27275);
var G__27279 = (0);
seq__26392_27264 = G__27276;
chunk__26393_27265 = G__27277;
count__26394_27266 = G__27278;
i__26395_27267 = G__27279;
continue;
} else {
var fld_27280 = cljs.core.first(seq__26392_27274__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27280," = ",fld_27280,";");


var G__27281 = cljs.core.next(seq__26392_27274__$1);
var G__27282 = null;
var G__27283 = (0);
var G__27284 = (0);
seq__26392_27264 = G__27281;
chunk__26393_27265 = G__27282;
count__26394_27266 = G__27283;
i__26395_27267 = G__27284;
continue;
}
} else {
}
}
break;
}

var seq__26396_27285 = cljs.core.seq(pmasks);
var chunk__26397_27286 = null;
var count__26398_27287 = (0);
var i__26399_27288 = (0);
while(true){
if((i__26399_27288 < count__26398_27287)){
var vec__26406_27289 = chunk__26397_27286.cljs$core$IIndexed$_nth$arity$2(null,i__26399_27288);
var pno_27290 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26406_27289,(0),null);
var pmask_27291 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26406_27289,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27290,"$ = ",pmask_27291,";");


var G__27292 = seq__26396_27285;
var G__27293 = chunk__26397_27286;
var G__27294 = count__26398_27287;
var G__27295 = (i__26399_27288 + (1));
seq__26396_27285 = G__27292;
chunk__26397_27286 = G__27293;
count__26398_27287 = G__27294;
i__26399_27288 = G__27295;
continue;
} else {
var temp__5825__auto___27296 = cljs.core.seq(seq__26396_27285);
if(temp__5825__auto___27296){
var seq__26396_27297__$1 = temp__5825__auto___27296;
if(cljs.core.chunked_seq_QMARK_(seq__26396_27297__$1)){
var c__5694__auto___27298 = cljs.core.chunk_first(seq__26396_27297__$1);
var G__27299 = cljs.core.chunk_rest(seq__26396_27297__$1);
var G__27300 = c__5694__auto___27298;
var G__27301 = cljs.core.count(c__5694__auto___27298);
var G__27302 = (0);
seq__26396_27285 = G__27299;
chunk__26397_27286 = G__27300;
count__26398_27287 = G__27301;
i__26399_27288 = G__27302;
continue;
} else {
var vec__26409_27303 = cljs.core.first(seq__26396_27297__$1);
var pno_27304 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26409_27303,(0),null);
var pmask_27305 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26409_27303,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27304,"$ = ",pmask_27305,";");


var G__27306 = cljs.core.next(seq__26396_27297__$1);
var G__27307 = null;
var G__27308 = (0);
var G__27309 = (0);
seq__26396_27285 = G__27306;
chunk__26397_27286 = G__27307;
count__26398_27287 = G__27308;
i__26399_27288 = G__27309;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26412){
var map__26413 = p__26412;
var map__26413__$1 = cljs.core.__destructure_map(map__26413);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26413__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26413__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26413__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26413__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26413__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26414){
var map__26415 = p__26414;
var map__26415__$1 = cljs.core.__destructure_map(map__26415);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26415__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26415__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26415__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26415__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26415__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26420 = cljs.core.seq(table);
var chunk__26421 = null;
var count__26422 = (0);
var i__26423 = (0);
while(true){
if((i__26423 < count__26422)){
var vec__26441 = chunk__26421.cljs$core$IIndexed$_nth$arity$2(null,i__26423);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26441,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26441,(1),null);
var ns_27310 = cljs.core.namespace(sym);
var name_27311 = cljs.core.name(sym);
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


var G__27317 = seq__26420;
var G__27318 = chunk__26421;
var G__27319 = count__26422;
var G__27320 = (i__26423 + (1));
seq__26420 = G__27317;
chunk__26421 = G__27318;
count__26422 = G__27319;
i__26423 = G__27320;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26420);
if(temp__5825__auto__){
var seq__26420__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26420__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26420__$1);
var G__27321 = cljs.core.chunk_rest(seq__26420__$1);
var G__27322 = c__5694__auto__;
var G__27323 = cljs.core.count(c__5694__auto__);
var G__27324 = (0);
seq__26420 = G__27321;
chunk__26421 = G__27322;
count__26422 = G__27323;
i__26423 = G__27324;
continue;
} else {
var vec__26444 = cljs.core.first(seq__26420__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26444,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26444,(1),null);
var ns_27325 = cljs.core.namespace(sym);
var name_27326 = cljs.core.name(sym);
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


var G__27327 = cljs.core.next(seq__26420__$1);
var G__27328 = null;
var G__27329 = (0);
var G__27330 = (0);
seq__26420 = G__27327;
chunk__26421 = G__27328;
count__26422 = G__27329;
i__26423 = G__27330;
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
var G__26448 = arguments.length;
switch (G__26448) {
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
var k_27332 = cljs.core.first(ks);
var vec__26449_27333 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27332);
var top_27334 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26449_27333,(0),null);
var prefix_SINGLEQUOTE__27335 = vec__26449_27333;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27332)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27335) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27334)) || (cljs.core.contains_QMARK_(known_externs,top_27334)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27335)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27334);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27335)),";");
}
} else {
}

var m_27336 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27332);
if(cljs.core.empty_QMARK_(m_27336)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27335,m_27336,top_level,known_externs);
}

var G__27337 = cljs.core.next(ks);
ks = G__27337;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

