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
var map__25314 = s;
var map__25314__$1 = cljs.core.__destructure_map(map__25314);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25314__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25314__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25316 = info;
var map__25317 = G__25316;
var map__25317__$1 = cljs.core.__destructure_map(map__25317);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25317__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25316__$1 = G__25316;
while(true){
var d__$2 = d__$1;
var map__25319 = G__25316__$1;
var map__25319__$1 = cljs.core.__destructure_map(map__25319);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25319__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26084 = (d__$2 + (1));
var G__26085 = shadow__$1;
d__$1 = G__26084;
G__25316__$1 = G__26085;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25320){
var map__25321 = p__25320;
var map__25321__$1 = cljs.core.__destructure_map(map__25321);
var name_var = map__25321__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25321__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25321__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25322 = info;
var map__25322__$1 = cljs.core.__destructure_map(map__25322);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25322__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25322__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25323 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25323) : cljs.compiler.munge.call(null,G__25323));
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
var G__25328 = arguments.length;
switch (G__25328) {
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
var G__25333 = cp;
switch (G__25333) {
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
var seq__25334_26098 = cljs.core.seq(s);
var chunk__25335_26099 = null;
var count__25336_26100 = (0);
var i__25337_26101 = (0);
while(true){
if((i__25337_26101 < count__25336_26100)){
var c_26102 = chunk__25335_26099.cljs$core$IIndexed$_nth$arity$2(null,i__25337_26101);
sb.append(cljs.compiler.escape_char(c_26102));


var G__26103 = seq__25334_26098;
var G__26104 = chunk__25335_26099;
var G__26105 = count__25336_26100;
var G__26106 = (i__25337_26101 + (1));
seq__25334_26098 = G__26103;
chunk__25335_26099 = G__26104;
count__25336_26100 = G__26105;
i__25337_26101 = G__26106;
continue;
} else {
var temp__5825__auto___26107 = cljs.core.seq(seq__25334_26098);
if(temp__5825__auto___26107){
var seq__25334_26108__$1 = temp__5825__auto___26107;
if(cljs.core.chunked_seq_QMARK_(seq__25334_26108__$1)){
var c__5694__auto___26109 = cljs.core.chunk_first(seq__25334_26108__$1);
var G__26110 = cljs.core.chunk_rest(seq__25334_26108__$1);
var G__26111 = c__5694__auto___26109;
var G__26112 = cljs.core.count(c__5694__auto___26109);
var G__26113 = (0);
seq__25334_26098 = G__26110;
chunk__25335_26099 = G__26111;
count__25336_26100 = G__26112;
i__25337_26101 = G__26113;
continue;
} else {
var c_26114 = cljs.core.first(seq__25334_26108__$1);
sb.append(cljs.compiler.escape_char(c_26114));


var G__26115 = cljs.core.next(seq__25334_26108__$1);
var G__26116 = null;
var G__26117 = (0);
var G__26118 = (0);
seq__25334_26098 = G__26115;
chunk__25335_26099 = G__26116;
count__25336_26100 = G__26117;
i__25337_26101 = G__26118;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25352 = cljs.core.get_global_hierarchy;
return (fexpr__25352.cljs$core$IFn$_invoke$arity$0 ? fexpr__25352.cljs$core$IFn$_invoke$arity$0() : fexpr__25352.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25354_26119 = ast;
var map__25354_26120__$1 = cljs.core.__destructure_map(map__25354_26119);
var env_26121 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25354_26120__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26121))){
var map__25355_26122 = env_26121;
var map__25355_26123__$1 = cljs.core.__destructure_map(map__25355_26122);
var line_26124 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25355_26123__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26125 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25355_26123__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25358 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25360 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25359 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25359.cljs$core$IFn$_invoke$arity$1 ? fexpr__25359.cljs$core$IFn$_invoke$arity$1(G__25360) : fexpr__25359.call(null,G__25360));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25358,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25358;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26124 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26125)?(column_26125 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25369 = arguments.length;
switch (G__25369) {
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
var len__5897__auto___26127 = arguments.length;
var i__5898__auto___26128 = (0);
while(true){
if((i__5898__auto___26128 < len__5897__auto___26127)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26128]));

var G__26129 = (i__5898__auto___26128 + (1));
i__5898__auto___26128 = G__26129;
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
var s_26130 = (function (){var G__25380 = a;
if((!(typeof a === 'string'))){
return G__25380.toString();
} else {
return G__25380;
}
})();
var temp__5829__auto___26131 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26131 == null)){
} else {
var sm_data_26132 = temp__5829__auto___26131;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26132,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25361_SHARP_){
return (p1__25361_SHARP_ + s_26130.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26130], 0));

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

var seq__25383 = cljs.core.seq(xs);
var chunk__25384 = null;
var count__25385 = (0);
var i__25386 = (0);
while(true){
if((i__25386 < count__25385)){
var x = chunk__25384.cljs$core$IIndexed$_nth$arity$2(null,i__25386);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26133 = seq__25383;
var G__26134 = chunk__25384;
var G__26135 = count__25385;
var G__26136 = (i__25386 + (1));
seq__25383 = G__26133;
chunk__25384 = G__26134;
count__25385 = G__26135;
i__25386 = G__26136;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25383);
if(temp__5825__auto__){
var seq__25383__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25383__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25383__$1);
var G__26137 = cljs.core.chunk_rest(seq__25383__$1);
var G__26138 = c__5694__auto__;
var G__26139 = cljs.core.count(c__5694__auto__);
var G__26140 = (0);
seq__25383 = G__26137;
chunk__25384 = G__26138;
count__25385 = G__26139;
i__25386 = G__26140;
continue;
} else {
var x = cljs.core.first(seq__25383__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26141 = cljs.core.next(seq__25383__$1);
var G__26142 = null;
var G__26143 = (0);
var G__26144 = (0);
seq__25383 = G__26141;
chunk__25384 = G__26142;
count__25385 = G__26143;
i__25386 = G__26144;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25363){
var G__25364 = cljs.core.first(seq25363);
var seq25363__$1 = cljs.core.next(seq25363);
var G__25365 = cljs.core.first(seq25363__$1);
var seq25363__$2 = cljs.core.next(seq25363__$1);
var G__25366 = cljs.core.first(seq25363__$2);
var seq25363__$3 = cljs.core.next(seq25363__$2);
var G__25367 = cljs.core.first(seq25363__$3);
var seq25363__$4 = cljs.core.next(seq25363__$3);
var G__25368 = cljs.core.first(seq25363__$4);
var seq25363__$5 = cljs.core.next(seq25363__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25364,G__25365,G__25366,G__25367,G__25368,seq25363__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25388){
var map__25389 = p__25388;
var map__25389__$1 = cljs.core.__destructure_map(map__25389);
var m = map__25389__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25389__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25397 = arguments.length;
switch (G__25397) {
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
var len__5897__auto___26146 = arguments.length;
var i__5898__auto___26147 = (0);
while(true){
if((i__5898__auto___26147 < len__5897__auto___26146)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26147]));

var G__26148 = (i__5898__auto___26147 + (1));
i__5898__auto___26147 = G__26148;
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

var seq__25400_26153 = cljs.core.seq(xs);
var chunk__25401_26154 = null;
var count__25402_26155 = (0);
var i__25403_26156 = (0);
while(true){
if((i__25403_26156 < count__25402_26155)){
var x_26157 = chunk__25401_26154.cljs$core$IIndexed$_nth$arity$2(null,i__25403_26156);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26157);


var G__26158 = seq__25400_26153;
var G__26159 = chunk__25401_26154;
var G__26160 = count__25402_26155;
var G__26161 = (i__25403_26156 + (1));
seq__25400_26153 = G__26158;
chunk__25401_26154 = G__26159;
count__25402_26155 = G__26160;
i__25403_26156 = G__26161;
continue;
} else {
var temp__5825__auto___26162 = cljs.core.seq(seq__25400_26153);
if(temp__5825__auto___26162){
var seq__25400_26163__$1 = temp__5825__auto___26162;
if(cljs.core.chunked_seq_QMARK_(seq__25400_26163__$1)){
var c__5694__auto___26164 = cljs.core.chunk_first(seq__25400_26163__$1);
var G__26165 = cljs.core.chunk_rest(seq__25400_26163__$1);
var G__26166 = c__5694__auto___26164;
var G__26167 = cljs.core.count(c__5694__auto___26164);
var G__26168 = (0);
seq__25400_26153 = G__26165;
chunk__25401_26154 = G__26166;
count__25402_26155 = G__26167;
i__25403_26156 = G__26168;
continue;
} else {
var x_26169 = cljs.core.first(seq__25400_26163__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26169);


var G__26170 = cljs.core.next(seq__25400_26163__$1);
var G__26171 = null;
var G__26172 = (0);
var G__26173 = (0);
seq__25400_26153 = G__26170;
chunk__25401_26154 = G__26171;
count__25402_26155 = G__26172;
i__25403_26156 = G__26173;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25391){
var G__25392 = cljs.core.first(seq25391);
var seq25391__$1 = cljs.core.next(seq25391);
var G__25393 = cljs.core.first(seq25391__$1);
var seq25391__$2 = cljs.core.next(seq25391__$1);
var G__25394 = cljs.core.first(seq25391__$2);
var seq25391__$3 = cljs.core.next(seq25391__$2);
var G__25395 = cljs.core.first(seq25391__$3);
var seq25391__$4 = cljs.core.next(seq25391__$3);
var G__25396 = cljs.core.first(seq25391__$4);
var seq25391__$5 = cljs.core.next(seq25391__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25392,G__25393,G__25394,G__25395,G__25396,seq25391__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25404_26174 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25405_26175 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25406_26176 = true;
var _STAR_print_fn_STAR__temp_val__25407_26177 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25406_26176);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25407_26177);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25405_26175);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25404_26174);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25408 = cljs.core.get_global_hierarchy;
return (fexpr__25408.cljs$core$IFn$_invoke$arity$0 ? fexpr__25408.cljs$core$IFn$_invoke$arity$0() : fexpr__25408.call(null));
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
var vec__25409 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25409,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25409,(1),null);
var G__25412 = ns;
var G__25413 = name;
var G__25414 = (function (){
var G__25415 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25415) : cljs.compiler.emit_constant.call(null,G__25415));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25412,G__25413,G__25414) : cljs.compiler.emit_record_value.call(null,G__25412,G__25413,G__25414));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25416 = cljs.core.keys(x);
var G__25417 = cljs.core.vals(x);
var G__25418 = cljs.compiler.emit_constants_comma_sep;
var G__25419 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25416,G__25417,G__25418,G__25419) : cljs.compiler.emit_map.call(null,G__25416,G__25417,G__25418,G__25419));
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
var G__25420 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25421 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25420,G__25421) : cljs.compiler.emit_with_meta.call(null,G__25420,G__25421));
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
var vec__25429 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25429,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25429,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25429,(2),null);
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
var G__25437 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25437) : x.call(null,G__25437));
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
var G__25438 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25438) : x.call(null,G__25438));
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
var G__25450 = items;
var G__25451 = (function (p1__25449_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25449_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25450,G__25451) : cljs.compiler.emit_js_object.call(null,G__25450,G__25451));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25457){
var map__25458 = p__25457;
var map__25458__$1 = cljs.core.__destructure_map(map__25458);
var ast = map__25458__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25458__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25458__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25458__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25459 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25459__$1 = cljs.core.__destructure_map(map__25459);
var cenv = map__25459__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25459__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25460 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25461 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25461) : cljs.compiler.es5_GT__EQ_.call(null,G__25461));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25460,cljs.analyzer.es5_allowed);
} else {
return G__25460;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25462 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25462,reserved);
} else {
return G__25462;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25463_26185 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25463_26186__$1 = (((G__25463_26185 instanceof cljs.core.Keyword))?G__25463_26185.fqn:null);
switch (G__25463_26186__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25464){
var map__25465 = p__25464;
var map__25465__$1 = cljs.core.__destructure_map(map__25465);
var arg = map__25465__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25465__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25465__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25465__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25465__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25466 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25466__$1 = cljs.core.__destructure_map(map__25466);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25466__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25467){
var map__25468 = p__25467;
var map__25468__$1 = cljs.core.__destructure_map(map__25468);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25468__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25468__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25468__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25469_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25469_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25470 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25470) : comma_sep.call(null,G__25470));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25471 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25471) : comma_sep.call(null,G__25471));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25472 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25472) : comma_sep.call(null,G__25472));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25474){
var map__25475 = p__25474;
var map__25475__$1 = cljs.core.__destructure_map(map__25475);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25475__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25475__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25475__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25475__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26191 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25473_SHARP_){
return ((typeof p1__25473_SHARP_ === 'string') || ((p1__25473_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26191)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26191),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25477){
var map__25478 = p__25477;
var map__25478__$1 = cljs.core.__destructure_map(map__25478);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25478__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25478__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25479_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25479_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25480 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25480) : comma_sep.call(null,G__25480));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25481){
var map__25482 = p__25481;
var map__25482__$1 = cljs.core.__destructure_map(map__25482);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25482__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25482__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26204 = cljs.core.seq(items);
if(temp__5825__auto___26204){
var items_26205__$1 = temp__5825__auto___26204;
var vec__25487_26206 = items_26205__$1;
var seq__25488_26207 = cljs.core.seq(vec__25487_26206);
var first__25489_26208 = cljs.core.first(seq__25488_26207);
var seq__25488_26209__$1 = cljs.core.next(seq__25488_26207);
var vec__25490_26210 = first__25489_26208;
var k_26211 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25490_26210,(0),null);
var v_26212 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25490_26210,(1),null);
var r_26213 = seq__25488_26209__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26211),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26212) : emit_js_object_val.call(null,v_26212)));

var seq__25493_26214 = cljs.core.seq(r_26213);
var chunk__25494_26215 = null;
var count__25495_26216 = (0);
var i__25496_26217 = (0);
while(true){
if((i__25496_26217 < count__25495_26216)){
var vec__25503_26218 = chunk__25494_26215.cljs$core$IIndexed$_nth$arity$2(null,i__25496_26217);
var k_26219__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25503_26218,(0),null);
var v_26220__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25503_26218,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26219__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26220__$1) : emit_js_object_val.call(null,v_26220__$1)));


var G__26221 = seq__25493_26214;
var G__26222 = chunk__25494_26215;
var G__26223 = count__25495_26216;
var G__26224 = (i__25496_26217 + (1));
seq__25493_26214 = G__26221;
chunk__25494_26215 = G__26222;
count__25495_26216 = G__26223;
i__25496_26217 = G__26224;
continue;
} else {
var temp__5825__auto___26225__$1 = cljs.core.seq(seq__25493_26214);
if(temp__5825__auto___26225__$1){
var seq__25493_26226__$1 = temp__5825__auto___26225__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25493_26226__$1)){
var c__5694__auto___26227 = cljs.core.chunk_first(seq__25493_26226__$1);
var G__26228 = cljs.core.chunk_rest(seq__25493_26226__$1);
var G__26229 = c__5694__auto___26227;
var G__26230 = cljs.core.count(c__5694__auto___26227);
var G__26231 = (0);
seq__25493_26214 = G__26228;
chunk__25494_26215 = G__26229;
count__25495_26216 = G__26230;
i__25496_26217 = G__26231;
continue;
} else {
var vec__25506_26232 = cljs.core.first(seq__25493_26226__$1);
var k_26233__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25506_26232,(0),null);
var v_26234__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25506_26232,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26233__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26234__$1) : emit_js_object_val.call(null,v_26234__$1)));


var G__26235 = cljs.core.next(seq__25493_26226__$1);
var G__26236 = null;
var G__26237 = (0);
var G__26238 = (0);
seq__25493_26214 = G__26235;
chunk__25494_26215 = G__26236;
count__25495_26216 = G__26237;
i__25496_26217 = G__26238;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25509){
var map__25510 = p__25509;
var map__25510__$1 = cljs.core.__destructure_map(map__25510);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25511){
var map__25512 = p__25511;
var map__25512__$1 = cljs.core.__destructure_map(map__25512);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25512__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25512__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25513){
var map__25514 = p__25513;
var map__25514__$1 = cljs.core.__destructure_map(map__25514);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25514__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25515){
var map__25516 = p__25515;
var map__25516__$1 = cljs.core.__destructure_map(map__25516);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25516__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25516__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25517 = cljs.analyzer.unwrap_quote(expr);
var map__25517__$1 = cljs.core.__destructure_map(map__25517);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25518 = cljs.analyzer.unwrap_quote(expr);
var map__25518__$1 = cljs.core.__destructure_map(map__25518);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25518__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25518__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25518__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25520 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25519 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25519.cljs$core$IFn$_invoke$arity$1 ? fexpr__25519.cljs$core$IFn$_invoke$arity$1(G__25520) : fexpr__25519.call(null,G__25520));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25521){
var map__25522 = p__25521;
var map__25522__$1 = cljs.core.__destructure_map(map__25522);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25522__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25522__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25522__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25522__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25522__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25523){
var map__25524 = p__25523;
var map__25524__$1 = cljs.core.__destructure_map(map__25524);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25524__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25525){
var map__25526 = p__25525;
var map__25526__$1 = cljs.core.__destructure_map(map__25526);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25526__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25527){
var map__25528 = p__25527;
var map__25528__$1 = cljs.core.__destructure_map(map__25528);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25528__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25528__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25528__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25528__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25529_26245 = cljs.core.seq(nodes);
var chunk__25530_26246 = null;
var count__25531_26247 = (0);
var i__25532_26248 = (0);
while(true){
if((i__25532_26248 < count__25531_26247)){
var map__25545_26249 = chunk__25530_26246.cljs$core$IIndexed$_nth$arity$2(null,i__25532_26248);
var map__25545_26250__$1 = cljs.core.__destructure_map(map__25545_26249);
var ts_26251 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545_26250__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25546_26252 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545_26250__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25546_26253__$1 = cljs.core.__destructure_map(map__25546_26252);
var then_26254 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25546_26253__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25547_26255 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26251));
var chunk__25548_26256 = null;
var count__25549_26257 = (0);
var i__25550_26258 = (0);
while(true){
if((i__25550_26258 < count__25549_26257)){
var test_26259 = chunk__25548_26256.cljs$core$IIndexed$_nth$arity$2(null,i__25550_26258);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26259,":");


var G__26260 = seq__25547_26255;
var G__26261 = chunk__25548_26256;
var G__26262 = count__25549_26257;
var G__26263 = (i__25550_26258 + (1));
seq__25547_26255 = G__26260;
chunk__25548_26256 = G__26261;
count__25549_26257 = G__26262;
i__25550_26258 = G__26263;
continue;
} else {
var temp__5825__auto___26264 = cljs.core.seq(seq__25547_26255);
if(temp__5825__auto___26264){
var seq__25547_26265__$1 = temp__5825__auto___26264;
if(cljs.core.chunked_seq_QMARK_(seq__25547_26265__$1)){
var c__5694__auto___26266 = cljs.core.chunk_first(seq__25547_26265__$1);
var G__26267 = cljs.core.chunk_rest(seq__25547_26265__$1);
var G__26268 = c__5694__auto___26266;
var G__26269 = cljs.core.count(c__5694__auto___26266);
var G__26270 = (0);
seq__25547_26255 = G__26267;
chunk__25548_26256 = G__26268;
count__25549_26257 = G__26269;
i__25550_26258 = G__26270;
continue;
} else {
var test_26271 = cljs.core.first(seq__25547_26265__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26271,":");


var G__26272 = cljs.core.next(seq__25547_26265__$1);
var G__26273 = null;
var G__26274 = (0);
var G__26275 = (0);
seq__25547_26255 = G__26272;
chunk__25548_26256 = G__26273;
count__25549_26257 = G__26274;
i__25550_26258 = G__26275;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26254);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26254);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26276 = seq__25529_26245;
var G__26277 = chunk__25530_26246;
var G__26278 = count__25531_26247;
var G__26279 = (i__25532_26248 + (1));
seq__25529_26245 = G__26276;
chunk__25530_26246 = G__26277;
count__25531_26247 = G__26278;
i__25532_26248 = G__26279;
continue;
} else {
var temp__5825__auto___26280 = cljs.core.seq(seq__25529_26245);
if(temp__5825__auto___26280){
var seq__25529_26281__$1 = temp__5825__auto___26280;
if(cljs.core.chunked_seq_QMARK_(seq__25529_26281__$1)){
var c__5694__auto___26282 = cljs.core.chunk_first(seq__25529_26281__$1);
var G__26283 = cljs.core.chunk_rest(seq__25529_26281__$1);
var G__26284 = c__5694__auto___26282;
var G__26285 = cljs.core.count(c__5694__auto___26282);
var G__26286 = (0);
seq__25529_26245 = G__26283;
chunk__25530_26246 = G__26284;
count__25531_26247 = G__26285;
i__25532_26248 = G__26286;
continue;
} else {
var map__25551_26287 = cljs.core.first(seq__25529_26281__$1);
var map__25551_26288__$1 = cljs.core.__destructure_map(map__25551_26287);
var ts_26289 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25551_26288__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25552_26290 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25551_26288__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25552_26291__$1 = cljs.core.__destructure_map(map__25552_26290);
var then_26292 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552_26291__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25553_26293 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26289));
var chunk__25554_26294 = null;
var count__25555_26295 = (0);
var i__25556_26296 = (0);
while(true){
if((i__25556_26296 < count__25555_26295)){
var test_26297 = chunk__25554_26294.cljs$core$IIndexed$_nth$arity$2(null,i__25556_26296);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26297,":");


var G__26298 = seq__25553_26293;
var G__26299 = chunk__25554_26294;
var G__26300 = count__25555_26295;
var G__26301 = (i__25556_26296 + (1));
seq__25553_26293 = G__26298;
chunk__25554_26294 = G__26299;
count__25555_26295 = G__26300;
i__25556_26296 = G__26301;
continue;
} else {
var temp__5825__auto___26302__$1 = cljs.core.seq(seq__25553_26293);
if(temp__5825__auto___26302__$1){
var seq__25553_26303__$1 = temp__5825__auto___26302__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25553_26303__$1)){
var c__5694__auto___26304 = cljs.core.chunk_first(seq__25553_26303__$1);
var G__26305 = cljs.core.chunk_rest(seq__25553_26303__$1);
var G__26306 = c__5694__auto___26304;
var G__26307 = cljs.core.count(c__5694__auto___26304);
var G__26308 = (0);
seq__25553_26293 = G__26305;
chunk__25554_26294 = G__26306;
count__25555_26295 = G__26307;
i__25556_26296 = G__26308;
continue;
} else {
var test_26309 = cljs.core.first(seq__25553_26303__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26309,":");


var G__26310 = cljs.core.next(seq__25553_26303__$1);
var G__26311 = null;
var G__26312 = (0);
var G__26313 = (0);
seq__25553_26293 = G__26310;
chunk__25554_26294 = G__26311;
count__25555_26295 = G__26312;
i__25556_26296 = G__26313;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26292);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26292);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26314 = cljs.core.next(seq__25529_26281__$1);
var G__26315 = null;
var G__26316 = (0);
var G__26317 = (0);
seq__25529_26245 = G__26314;
chunk__25530_26246 = G__26315;
count__25531_26247 = G__26316;
i__25532_26248 = G__26317;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25557){
var map__25558 = p__25557;
var map__25558__$1 = cljs.core.__destructure_map(map__25558);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25558__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25558__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25560 = env;
var G__25561 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25560,G__25561) : cljs.compiler.resolve_type.call(null,G__25560,G__25561));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25562 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25562,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25562,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25559_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25559_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25559_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25565 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25565)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25565;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25566 = env;
var G__25567 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25566,G__25567) : cljs.compiler.resolve_type.call(null,G__25566,G__25567));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25568_SHARP_){
return cljs.compiler.resolve_type(env,p1__25568_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25569 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25570 = cljs.core.seq(vec__25569);
var first__25571 = cljs.core.first(seq__25570);
var seq__25570__$1 = cljs.core.next(seq__25570);
var p = first__25571;
var first__25571__$1 = cljs.core.first(seq__25570__$1);
var seq__25570__$2 = cljs.core.next(seq__25570__$1);
var ts = first__25571__$1;
var first__25571__$2 = cljs.core.first(seq__25570__$2);
var seq__25570__$3 = cljs.core.next(seq__25570__$2);
var n = first__25571__$2;
var xs = seq__25570__$3;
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
var vec__25572 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25573 = cljs.core.seq(vec__25572);
var first__25574 = cljs.core.first(seq__25573);
var seq__25573__$1 = cljs.core.next(seq__25573);
var p = first__25574;
var first__25574__$1 = cljs.core.first(seq__25573__$1);
var seq__25573__$2 = cljs.core.next(seq__25573__$1);
var ts = first__25574__$1;
var xs = seq__25573__$2;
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
var G__25576 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25575 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25575.cljs$core$IFn$_invoke$arity$1 ? fexpr__25575.cljs$core$IFn$_invoke$arity$1(G__25576) : fexpr__25575.call(null,G__25576));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25579 = arguments.length;
switch (G__25579) {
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
var vec__25595 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25577_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25577_SHARP_);
} else {
return p1__25577_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25596 = cljs.core.seq(vec__25595);
var first__25597 = cljs.core.first(seq__25596);
var seq__25596__$1 = cljs.core.next(seq__25596);
var x = first__25597;
var ys = seq__25596__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25598 = cljs.core.seq(ys);
var chunk__25599 = null;
var count__25600 = (0);
var i__25601 = (0);
while(true){
if((i__25601 < count__25600)){
var next_line = chunk__25599.cljs$core$IIndexed$_nth$arity$2(null,i__25601);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26324 = seq__25598;
var G__26325 = chunk__25599;
var G__26326 = count__25600;
var G__26327 = (i__25601 + (1));
seq__25598 = G__26324;
chunk__25599 = G__26325;
count__25600 = G__26326;
i__25601 = G__26327;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25598);
if(temp__5825__auto__){
var seq__25598__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25598__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25598__$1);
var G__26328 = cljs.core.chunk_rest(seq__25598__$1);
var G__26329 = c__5694__auto__;
var G__26330 = cljs.core.count(c__5694__auto__);
var G__26331 = (0);
seq__25598 = G__26328;
chunk__25599 = G__26329;
count__25600 = G__26330;
i__25601 = G__26331;
continue;
} else {
var next_line = cljs.core.first(seq__25598__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26332 = cljs.core.next(seq__25598__$1);
var G__26333 = null;
var G__26334 = (0);
var G__26335 = (0);
seq__25598 = G__26332;
chunk__25599 = G__26333;
count__25600 = G__26334;
i__25601 = G__26335;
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

var seq__25602_26336 = cljs.core.seq(docs__$2);
var chunk__25603_26337 = null;
var count__25604_26338 = (0);
var i__25605_26339 = (0);
while(true){
if((i__25605_26339 < count__25604_26338)){
var e_26340 = chunk__25603_26337.cljs$core$IIndexed$_nth$arity$2(null,i__25605_26339);
if(cljs.core.truth_(e_26340)){
print_comment_lines(e_26340);
} else {
}


var G__26341 = seq__25602_26336;
var G__26342 = chunk__25603_26337;
var G__26343 = count__25604_26338;
var G__26344 = (i__25605_26339 + (1));
seq__25602_26336 = G__26341;
chunk__25603_26337 = G__26342;
count__25604_26338 = G__26343;
i__25605_26339 = G__26344;
continue;
} else {
var temp__5825__auto___26345 = cljs.core.seq(seq__25602_26336);
if(temp__5825__auto___26345){
var seq__25602_26346__$1 = temp__5825__auto___26345;
if(cljs.core.chunked_seq_QMARK_(seq__25602_26346__$1)){
var c__5694__auto___26347 = cljs.core.chunk_first(seq__25602_26346__$1);
var G__26348 = cljs.core.chunk_rest(seq__25602_26346__$1);
var G__26349 = c__5694__auto___26347;
var G__26350 = cljs.core.count(c__5694__auto___26347);
var G__26351 = (0);
seq__25602_26336 = G__26348;
chunk__25603_26337 = G__26349;
count__25604_26338 = G__26350;
i__25605_26339 = G__26351;
continue;
} else {
var e_26352 = cljs.core.first(seq__25602_26346__$1);
if(cljs.core.truth_(e_26352)){
print_comment_lines(e_26352);
} else {
}


var G__26353 = cljs.core.next(seq__25602_26346__$1);
var G__26354 = null;
var G__26355 = (0);
var G__26356 = (0);
seq__25602_26336 = G__26353;
chunk__25603_26337 = G__26354;
count__25604_26338 = G__26355;
i__25605_26339 = G__26356;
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
var and__5160__auto__ = cljs.core.some((function (p1__25607_SHARP_){
return goog.string.startsWith(p1__25607_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25608){
var map__25609 = p__25608;
var map__25609__$1 = cljs.core.__destructure_map(map__25609);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25610){
var map__25611 = p__25610;
var map__25611__$1 = cljs.core.__destructure_map(map__25611);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25611__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25611__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25611__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25612_26357 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25613_26358 = null;
var count__25614_26359 = (0);
var i__25615_26360 = (0);
while(true){
if((i__25615_26360 < count__25614_26359)){
var vec__25623_26361 = chunk__25613_26358.cljs$core$IIndexed$_nth$arity$2(null,i__25615_26360);
var i_26362 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25623_26361,(0),null);
var param_26363 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25623_26361,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26363);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26364 = seq__25612_26357;
var G__26365 = chunk__25613_26358;
var G__26366 = count__25614_26359;
var G__26367 = (i__25615_26360 + (1));
seq__25612_26357 = G__26364;
chunk__25613_26358 = G__26365;
count__25614_26359 = G__26366;
i__25615_26360 = G__26367;
continue;
} else {
var temp__5825__auto___26368 = cljs.core.seq(seq__25612_26357);
if(temp__5825__auto___26368){
var seq__25612_26369__$1 = temp__5825__auto___26368;
if(cljs.core.chunked_seq_QMARK_(seq__25612_26369__$1)){
var c__5694__auto___26370 = cljs.core.chunk_first(seq__25612_26369__$1);
var G__26371 = cljs.core.chunk_rest(seq__25612_26369__$1);
var G__26372 = c__5694__auto___26370;
var G__26373 = cljs.core.count(c__5694__auto___26370);
var G__26374 = (0);
seq__25612_26357 = G__26371;
chunk__25613_26358 = G__26372;
count__25614_26359 = G__26373;
i__25615_26360 = G__26374;
continue;
} else {
var vec__25626_26375 = cljs.core.first(seq__25612_26369__$1);
var i_26376 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25626_26375,(0),null);
var param_26377 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25626_26375,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26377);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26378 = cljs.core.next(seq__25612_26369__$1);
var G__26379 = null;
var G__26380 = (0);
var G__26381 = (0);
seq__25612_26357 = G__26378;
chunk__25613_26358 = G__26379;
count__25614_26359 = G__26380;
i__25615_26360 = G__26381;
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

var seq__25629_26382 = cljs.core.seq(params);
var chunk__25630_26383 = null;
var count__25631_26384 = (0);
var i__25632_26385 = (0);
while(true){
if((i__25632_26385 < count__25631_26384)){
var param_26386 = chunk__25630_26383.cljs$core$IIndexed$_nth$arity$2(null,i__25632_26385);
cljs.compiler.emit(param_26386);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26386,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26387 = seq__25629_26382;
var G__26388 = chunk__25630_26383;
var G__26389 = count__25631_26384;
var G__26390 = (i__25632_26385 + (1));
seq__25629_26382 = G__26387;
chunk__25630_26383 = G__26388;
count__25631_26384 = G__26389;
i__25632_26385 = G__26390;
continue;
} else {
var temp__5825__auto___26391 = cljs.core.seq(seq__25629_26382);
if(temp__5825__auto___26391){
var seq__25629_26392__$1 = temp__5825__auto___26391;
if(cljs.core.chunked_seq_QMARK_(seq__25629_26392__$1)){
var c__5694__auto___26393 = cljs.core.chunk_first(seq__25629_26392__$1);
var G__26394 = cljs.core.chunk_rest(seq__25629_26392__$1);
var G__26395 = c__5694__auto___26393;
var G__26396 = cljs.core.count(c__5694__auto___26393);
var G__26397 = (0);
seq__25629_26382 = G__26394;
chunk__25630_26383 = G__26395;
count__25631_26384 = G__26396;
i__25632_26385 = G__26397;
continue;
} else {
var param_26398 = cljs.core.first(seq__25629_26392__$1);
cljs.compiler.emit(param_26398);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26398,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26399 = cljs.core.next(seq__25629_26392__$1);
var G__26400 = null;
var G__26401 = (0);
var G__26402 = (0);
seq__25629_26382 = G__26399;
chunk__25630_26383 = G__26400;
count__25631_26384 = G__26401;
i__25632_26385 = G__26402;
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

var seq__25634_26403 = cljs.core.seq(params);
var chunk__25635_26404 = null;
var count__25636_26405 = (0);
var i__25637_26406 = (0);
while(true){
if((i__25637_26406 < count__25636_26405)){
var param_26407 = chunk__25635_26404.cljs$core$IIndexed$_nth$arity$2(null,i__25637_26406);
cljs.compiler.emit(param_26407);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26407,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26408 = seq__25634_26403;
var G__26409 = chunk__25635_26404;
var G__26410 = count__25636_26405;
var G__26411 = (i__25637_26406 + (1));
seq__25634_26403 = G__26408;
chunk__25635_26404 = G__26409;
count__25636_26405 = G__26410;
i__25637_26406 = G__26411;
continue;
} else {
var temp__5825__auto___26412 = cljs.core.seq(seq__25634_26403);
if(temp__5825__auto___26412){
var seq__25634_26413__$1 = temp__5825__auto___26412;
if(cljs.core.chunked_seq_QMARK_(seq__25634_26413__$1)){
var c__5694__auto___26414 = cljs.core.chunk_first(seq__25634_26413__$1);
var G__26415 = cljs.core.chunk_rest(seq__25634_26413__$1);
var G__26416 = c__5694__auto___26414;
var G__26417 = cljs.core.count(c__5694__auto___26414);
var G__26418 = (0);
seq__25634_26403 = G__26415;
chunk__25635_26404 = G__26416;
count__25636_26405 = G__26417;
i__25637_26406 = G__26418;
continue;
} else {
var param_26419 = cljs.core.first(seq__25634_26413__$1);
cljs.compiler.emit(param_26419);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26419,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26420 = cljs.core.next(seq__25634_26413__$1);
var G__26421 = null;
var G__26422 = (0);
var G__26423 = (0);
seq__25634_26403 = G__26420;
chunk__25635_26404 = G__26421;
count__25636_26405 = G__26422;
i__25637_26406 = G__26423;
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
var seq__25638 = cljs.core.seq(params);
var chunk__25639 = null;
var count__25640 = (0);
var i__25641 = (0);
while(true){
if((i__25641 < count__25640)){
var param = chunk__25639.cljs$core$IIndexed$_nth$arity$2(null,i__25641);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26424 = seq__25638;
var G__26425 = chunk__25639;
var G__26426 = count__25640;
var G__26427 = (i__25641 + (1));
seq__25638 = G__26424;
chunk__25639 = G__26425;
count__25640 = G__26426;
i__25641 = G__26427;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25638);
if(temp__5825__auto__){
var seq__25638__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25638__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25638__$1);
var G__26428 = cljs.core.chunk_rest(seq__25638__$1);
var G__26429 = c__5694__auto__;
var G__26430 = cljs.core.count(c__5694__auto__);
var G__26431 = (0);
seq__25638 = G__26428;
chunk__25639 = G__26429;
count__25640 = G__26430;
i__25641 = G__26431;
continue;
} else {
var param = cljs.core.first(seq__25638__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26432 = cljs.core.next(seq__25638__$1);
var G__26433 = null;
var G__26434 = (0);
var G__26435 = (0);
seq__25638 = G__26432;
chunk__25639 = G__26433;
count__25640 = G__26434;
i__25641 = G__26435;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25646){
var map__25647 = p__25646;
var map__25647__$1 = cljs.core.__destructure_map(map__25647);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25647__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25648){
var map__25649 = p__25648;
var map__25649__$1 = cljs.core.__destructure_map(map__25649);
var f = map__25649__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26440__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26441 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26440__$1);
var delegate_name_26442 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26441)+"__delegate");
var async_26443 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26442," = ",(cljs.core.truth_(async_26443)?"async ":null),"function (");

var seq__25650_26444 = cljs.core.seq(params);
var chunk__25651_26445 = null;
var count__25652_26446 = (0);
var i__25653_26447 = (0);
while(true){
if((i__25653_26447 < count__25652_26446)){
var param_26448 = chunk__25651_26445.cljs$core$IIndexed$_nth$arity$2(null,i__25653_26447);
cljs.compiler.emit(param_26448);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26448,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26453 = seq__25650_26444;
var G__26454 = chunk__25651_26445;
var G__26455 = count__25652_26446;
var G__26456 = (i__25653_26447 + (1));
seq__25650_26444 = G__26453;
chunk__25651_26445 = G__26454;
count__25652_26446 = G__26455;
i__25653_26447 = G__26456;
continue;
} else {
var temp__5825__auto___26457 = cljs.core.seq(seq__25650_26444);
if(temp__5825__auto___26457){
var seq__25650_26458__$1 = temp__5825__auto___26457;
if(cljs.core.chunked_seq_QMARK_(seq__25650_26458__$1)){
var c__5694__auto___26459 = cljs.core.chunk_first(seq__25650_26458__$1);
var G__26461 = cljs.core.chunk_rest(seq__25650_26458__$1);
var G__26462 = c__5694__auto___26459;
var G__26463 = cljs.core.count(c__5694__auto___26459);
var G__26464 = (0);
seq__25650_26444 = G__26461;
chunk__25651_26445 = G__26462;
count__25652_26446 = G__26463;
i__25653_26447 = G__26464;
continue;
} else {
var param_26465 = cljs.core.first(seq__25650_26458__$1);
cljs.compiler.emit(param_26465);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26465,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26466 = cljs.core.next(seq__25650_26458__$1);
var G__26467 = null;
var G__26468 = (0);
var G__26469 = (0);
seq__25650_26444 = G__26466;
chunk__25651_26445 = G__26467;
count__25652_26446 = G__26468;
i__25653_26447 = G__26469;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26441," = ",(cljs.core.truth_(async_26443)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26470 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26470,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26442,".call(this,");

var seq__25656_26471 = cljs.core.seq(params);
var chunk__25657_26472 = null;
var count__25658_26473 = (0);
var i__25659_26474 = (0);
while(true){
if((i__25659_26474 < count__25658_26473)){
var param_26475 = chunk__25657_26472.cljs$core$IIndexed$_nth$arity$2(null,i__25659_26474);
cljs.compiler.emit(param_26475);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26475,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26476 = seq__25656_26471;
var G__26477 = chunk__25657_26472;
var G__26478 = count__25658_26473;
var G__26479 = (i__25659_26474 + (1));
seq__25656_26471 = G__26476;
chunk__25657_26472 = G__26477;
count__25658_26473 = G__26478;
i__25659_26474 = G__26479;
continue;
} else {
var temp__5825__auto___26480 = cljs.core.seq(seq__25656_26471);
if(temp__5825__auto___26480){
var seq__25656_26481__$1 = temp__5825__auto___26480;
if(cljs.core.chunked_seq_QMARK_(seq__25656_26481__$1)){
var c__5694__auto___26482 = cljs.core.chunk_first(seq__25656_26481__$1);
var G__26483 = cljs.core.chunk_rest(seq__25656_26481__$1);
var G__26484 = c__5694__auto___26482;
var G__26485 = cljs.core.count(c__5694__auto___26482);
var G__26486 = (0);
seq__25656_26471 = G__26483;
chunk__25657_26472 = G__26484;
count__25658_26473 = G__26485;
i__25659_26474 = G__26486;
continue;
} else {
var param_26487 = cljs.core.first(seq__25656_26481__$1);
cljs.compiler.emit(param_26487);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26487,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26488 = cljs.core.next(seq__25656_26481__$1);
var G__26489 = null;
var G__26490 = (0);
var G__26491 = (0);
seq__25656_26471 = G__26488;
chunk__25657_26472 = G__26489;
count__25658_26473 = G__26490;
i__25659_26474 = G__26491;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26441,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26441,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26440__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26441,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26442,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26441,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25663){
var map__25664 = p__25663;
var map__25664__$1 = cljs.core.__destructure_map(map__25664);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25664__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25660_SHARP_){
var and__5160__auto__ = p1__25660_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25660_SHARP_));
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
var name_26492__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26493 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26492__$1);
var maxparams_26494 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26495 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26493)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26496 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25661_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25661_SHARP_)));
}),cljs.core.seq(mmap_26495));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26493," = null;");

var seq__25665_26497 = cljs.core.seq(ms_26496);
var chunk__25666_26498 = null;
var count__25667_26499 = (0);
var i__25668_26500 = (0);
while(true){
if((i__25668_26500 < count__25667_26499)){
var vec__25675_26501 = chunk__25666_26498.cljs$core$IIndexed$_nth$arity$2(null,i__25668_26500);
var n_26502 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25675_26501,(0),null);
var meth_26503 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25675_26501,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26502," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26503))){
cljs.compiler.emit_variadic_fn_method(meth_26503);
} else {
cljs.compiler.emit_fn_method(meth_26503);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26504 = seq__25665_26497;
var G__26505 = chunk__25666_26498;
var G__26506 = count__25667_26499;
var G__26507 = (i__25668_26500 + (1));
seq__25665_26497 = G__26504;
chunk__25666_26498 = G__26505;
count__25667_26499 = G__26506;
i__25668_26500 = G__26507;
continue;
} else {
var temp__5825__auto___26508 = cljs.core.seq(seq__25665_26497);
if(temp__5825__auto___26508){
var seq__25665_26509__$1 = temp__5825__auto___26508;
if(cljs.core.chunked_seq_QMARK_(seq__25665_26509__$1)){
var c__5694__auto___26510 = cljs.core.chunk_first(seq__25665_26509__$1);
var G__26511 = cljs.core.chunk_rest(seq__25665_26509__$1);
var G__26512 = c__5694__auto___26510;
var G__26513 = cljs.core.count(c__5694__auto___26510);
var G__26514 = (0);
seq__25665_26497 = G__26511;
chunk__25666_26498 = G__26512;
count__25667_26499 = G__26513;
i__25668_26500 = G__26514;
continue;
} else {
var vec__25678_26515 = cljs.core.first(seq__25665_26509__$1);
var n_26516 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25678_26515,(0),null);
var meth_26517 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25678_26515,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26516," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26517))){
cljs.compiler.emit_variadic_fn_method(meth_26517);
} else {
cljs.compiler.emit_fn_method(meth_26517);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26518 = cljs.core.next(seq__25665_26509__$1);
var G__26519 = null;
var G__26520 = (0);
var G__26521 = (0);
seq__25665_26497 = G__26518;
chunk__25666_26498 = G__26519;
count__25667_26499 = G__26520;
i__25668_26500 = G__26521;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26493," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26494),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26494)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26494));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25681_26522 = cljs.core.seq(ms_26496);
var chunk__25682_26523 = null;
var count__25683_26524 = (0);
var i__25684_26525 = (0);
while(true){
if((i__25684_26525 < count__25683_26524)){
var vec__25691_26526 = chunk__25682_26523.cljs$core$IIndexed$_nth$arity$2(null,i__25684_26525);
var n_26527 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25691_26526,(0),null);
var meth_26528 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25691_26526,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26528))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26529 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26529," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26530 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26529," = new cljs.core.IndexedSeq(",a_26530,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26527,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26494)),(((cljs.core.count(maxparams_26494) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26529,");"], 0));
} else {
var pcnt_26531 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26528));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26531,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26527,".call(this",(((pcnt_26531 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26531,maxparams_26494)),null,(1),null)),(2),null))),");");
}


var G__26532 = seq__25681_26522;
var G__26533 = chunk__25682_26523;
var G__26534 = count__25683_26524;
var G__26535 = (i__25684_26525 + (1));
seq__25681_26522 = G__26532;
chunk__25682_26523 = G__26533;
count__25683_26524 = G__26534;
i__25684_26525 = G__26535;
continue;
} else {
var temp__5825__auto___26536 = cljs.core.seq(seq__25681_26522);
if(temp__5825__auto___26536){
var seq__25681_26537__$1 = temp__5825__auto___26536;
if(cljs.core.chunked_seq_QMARK_(seq__25681_26537__$1)){
var c__5694__auto___26538 = cljs.core.chunk_first(seq__25681_26537__$1);
var G__26539 = cljs.core.chunk_rest(seq__25681_26537__$1);
var G__26540 = c__5694__auto___26538;
var G__26541 = cljs.core.count(c__5694__auto___26538);
var G__26542 = (0);
seq__25681_26522 = G__26539;
chunk__25682_26523 = G__26540;
count__25683_26524 = G__26541;
i__25684_26525 = G__26542;
continue;
} else {
var vec__25694_26543 = cljs.core.first(seq__25681_26537__$1);
var n_26544 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25694_26543,(0),null);
var meth_26545 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25694_26543,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26545))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26546 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26546," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26547 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26546," = new cljs.core.IndexedSeq(",a_26547,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26544,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26494)),(((cljs.core.count(maxparams_26494) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26546,");"], 0));
} else {
var pcnt_26548 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26545));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26548,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26544,".call(this",(((pcnt_26548 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26548,maxparams_26494)),null,(1),null)),(2),null))),");");
}


var G__26549 = cljs.core.next(seq__25681_26537__$1);
var G__26550 = null;
var G__26551 = (0);
var G__26552 = (0);
seq__25681_26522 = G__26549;
chunk__25682_26523 = G__26550;
count__25683_26524 = G__26551;
i__25684_26525 = G__26552;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26553 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26496)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26553,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26493,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26493,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25662_SHARP_){
var vec__25697 = p1__25662_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25697,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25697,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26496),".cljs$lang$applyTo;");
} else {
}

var seq__25700_26554 = cljs.core.seq(ms_26496);
var chunk__25701_26555 = null;
var count__25702_26556 = (0);
var i__25703_26557 = (0);
while(true){
if((i__25703_26557 < count__25702_26556)){
var vec__25710_26558 = chunk__25701_26555.cljs$core$IIndexed$_nth$arity$2(null,i__25703_26557);
var n_26559 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25710_26558,(0),null);
var meth_26560 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25710_26558,(1),null);
var c_26561 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26560));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26560))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26493,".cljs$core$IFn$_invoke$arity$variadic = ",n_26559,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26493,".cljs$core$IFn$_invoke$arity$",c_26561," = ",n_26559,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26562 = seq__25700_26554;
var G__26563 = chunk__25701_26555;
var G__26564 = count__25702_26556;
var G__26565 = (i__25703_26557 + (1));
seq__25700_26554 = G__26562;
chunk__25701_26555 = G__26563;
count__25702_26556 = G__26564;
i__25703_26557 = G__26565;
continue;
} else {
var temp__5825__auto___26566 = cljs.core.seq(seq__25700_26554);
if(temp__5825__auto___26566){
var seq__25700_26567__$1 = temp__5825__auto___26566;
if(cljs.core.chunked_seq_QMARK_(seq__25700_26567__$1)){
var c__5694__auto___26568 = cljs.core.chunk_first(seq__25700_26567__$1);
var G__26569 = cljs.core.chunk_rest(seq__25700_26567__$1);
var G__26570 = c__5694__auto___26568;
var G__26571 = cljs.core.count(c__5694__auto___26568);
var G__26572 = (0);
seq__25700_26554 = G__26569;
chunk__25701_26555 = G__26570;
count__25702_26556 = G__26571;
i__25703_26557 = G__26572;
continue;
} else {
var vec__25713_26573 = cljs.core.first(seq__25700_26567__$1);
var n_26574 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25713_26573,(0),null);
var meth_26575 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25713_26573,(1),null);
var c_26576 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26575));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26575))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26493,".cljs$core$IFn$_invoke$arity$variadic = ",n_26574,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26493,".cljs$core$IFn$_invoke$arity$",c_26576," = ",n_26574,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26577 = cljs.core.next(seq__25700_26567__$1);
var G__26578 = null;
var G__26579 = (0);
var G__26580 = (0);
seq__25700_26554 = G__26577;
chunk__25701_26555 = G__26578;
count__25702_26556 = G__26579;
i__25703_26557 = G__26580;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26493,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25716){
var map__25717 = p__25716;
var map__25717__$1 = cljs.core.__destructure_map(map__25717);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25717__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25717__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25717__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25718_26581 = cljs.core.seq(statements);
var chunk__25719_26582 = null;
var count__25720_26583 = (0);
var i__25721_26584 = (0);
while(true){
if((i__25721_26584 < count__25720_26583)){
var s_26588 = chunk__25719_26582.cljs$core$IIndexed$_nth$arity$2(null,i__25721_26584);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26588);


var G__26589 = seq__25718_26581;
var G__26590 = chunk__25719_26582;
var G__26591 = count__25720_26583;
var G__26592 = (i__25721_26584 + (1));
seq__25718_26581 = G__26589;
chunk__25719_26582 = G__26590;
count__25720_26583 = G__26591;
i__25721_26584 = G__26592;
continue;
} else {
var temp__5825__auto___26593 = cljs.core.seq(seq__25718_26581);
if(temp__5825__auto___26593){
var seq__25718_26594__$1 = temp__5825__auto___26593;
if(cljs.core.chunked_seq_QMARK_(seq__25718_26594__$1)){
var c__5694__auto___26595 = cljs.core.chunk_first(seq__25718_26594__$1);
var G__26596 = cljs.core.chunk_rest(seq__25718_26594__$1);
var G__26597 = c__5694__auto___26595;
var G__26598 = cljs.core.count(c__5694__auto___26595);
var G__26599 = (0);
seq__25718_26581 = G__26596;
chunk__25719_26582 = G__26597;
count__25720_26583 = G__26598;
i__25721_26584 = G__26599;
continue;
} else {
var s_26600 = cljs.core.first(seq__25718_26594__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26600);


var G__26601 = cljs.core.next(seq__25718_26594__$1);
var G__26602 = null;
var G__26603 = (0);
var G__26604 = (0);
seq__25718_26581 = G__26601;
chunk__25719_26582 = G__26602;
count__25720_26583 = G__26603;
i__25721_26584 = G__26604;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25725){
var map__25726 = p__25725;
var map__25726__$1 = cljs.core.__destructure_map(map__25726);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25726__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25726__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25726__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25726__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25726__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25727,is_loop){
var map__25728 = p__25727;
var map__25728__$1 = cljs.core.__destructure_map(map__25728);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25728__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25728__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25728__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25729_26606 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25730_26607 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25730_26607);

try{var seq__25731_26608 = cljs.core.seq(bindings);
var chunk__25732_26609 = null;
var count__25733_26610 = (0);
var i__25734_26611 = (0);
while(true){
if((i__25734_26611 < count__25733_26610)){
var map__25737_26612 = chunk__25732_26609.cljs$core$IIndexed$_nth$arity$2(null,i__25734_26611);
var map__25737_26613__$1 = cljs.core.__destructure_map(map__25737_26612);
var binding_26614 = map__25737_26613__$1;
var init_26615 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25737_26613__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26614);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26615,";");


var G__26616 = seq__25731_26608;
var G__26617 = chunk__25732_26609;
var G__26618 = count__25733_26610;
var G__26619 = (i__25734_26611 + (1));
seq__25731_26608 = G__26616;
chunk__25732_26609 = G__26617;
count__25733_26610 = G__26618;
i__25734_26611 = G__26619;
continue;
} else {
var temp__5825__auto___26620 = cljs.core.seq(seq__25731_26608);
if(temp__5825__auto___26620){
var seq__25731_26621__$1 = temp__5825__auto___26620;
if(cljs.core.chunked_seq_QMARK_(seq__25731_26621__$1)){
var c__5694__auto___26622 = cljs.core.chunk_first(seq__25731_26621__$1);
var G__26623 = cljs.core.chunk_rest(seq__25731_26621__$1);
var G__26624 = c__5694__auto___26622;
var G__26625 = cljs.core.count(c__5694__auto___26622);
var G__26626 = (0);
seq__25731_26608 = G__26623;
chunk__25732_26609 = G__26624;
count__25733_26610 = G__26625;
i__25734_26611 = G__26626;
continue;
} else {
var map__25741_26630 = cljs.core.first(seq__25731_26621__$1);
var map__25741_26631__$1 = cljs.core.__destructure_map(map__25741_26630);
var binding_26632 = map__25741_26631__$1;
var init_26633 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741_26631__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26632);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26633,";");


var G__26634 = cljs.core.next(seq__25731_26621__$1);
var G__26635 = null;
var G__26636 = (0);
var G__26637 = (0);
seq__25731_26608 = G__26634;
chunk__25732_26609 = G__26635;
count__25733_26610 = G__26636;
i__25734_26611 = G__26637;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25729_26606);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25742){
var map__25743 = p__25742;
var map__25743__$1 = cljs.core.__destructure_map(map__25743);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25743__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25743__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25743__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26638 = cljs.core.count(exprs);
var i_26639 = (0);
while(true){
if((i_26639 < n__5762__auto___26638)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26639) : temps.call(null,i_26639))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26639) : exprs.call(null,i_26639)),";");

var G__26640 = (i_26639 + (1));
i_26639 = G__26640;
continue;
} else {
}
break;
}

var n__5762__auto___26641 = cljs.core.count(exprs);
var i_26642 = (0);
while(true){
if((i_26642 < n__5762__auto___26641)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26642) : params.call(null,i_26642)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26642) : temps.call(null,i_26642)),";");

var G__26643 = (i_26642 + (1));
i_26642 = G__26643;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25748){
var map__25749 = p__25748;
var map__25749__$1 = cljs.core.__destructure_map(map__25749);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25749__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25749__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25749__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25750_26644 = cljs.core.seq(bindings);
var chunk__25751_26645 = null;
var count__25752_26646 = (0);
var i__25753_26647 = (0);
while(true){
if((i__25753_26647 < count__25752_26646)){
var map__25757_26648 = chunk__25751_26645.cljs$core$IIndexed$_nth$arity$2(null,i__25753_26647);
var map__25757_26649__$1 = cljs.core.__destructure_map(map__25757_26648);
var binding_26650 = map__25757_26649__$1;
var init_26651 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25757_26649__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26650)," = ",init_26651,";");


var G__26652 = seq__25750_26644;
var G__26653 = chunk__25751_26645;
var G__26654 = count__25752_26646;
var G__26655 = (i__25753_26647 + (1));
seq__25750_26644 = G__26652;
chunk__25751_26645 = G__26653;
count__25752_26646 = G__26654;
i__25753_26647 = G__26655;
continue;
} else {
var temp__5825__auto___26656 = cljs.core.seq(seq__25750_26644);
if(temp__5825__auto___26656){
var seq__25750_26657__$1 = temp__5825__auto___26656;
if(cljs.core.chunked_seq_QMARK_(seq__25750_26657__$1)){
var c__5694__auto___26658 = cljs.core.chunk_first(seq__25750_26657__$1);
var G__26659 = cljs.core.chunk_rest(seq__25750_26657__$1);
var G__26660 = c__5694__auto___26658;
var G__26661 = cljs.core.count(c__5694__auto___26658);
var G__26662 = (0);
seq__25750_26644 = G__26659;
chunk__25751_26645 = G__26660;
count__25752_26646 = G__26661;
i__25753_26647 = G__26662;
continue;
} else {
var map__25762_26663 = cljs.core.first(seq__25750_26657__$1);
var map__25762_26664__$1 = cljs.core.__destructure_map(map__25762_26663);
var binding_26665 = map__25762_26664__$1;
var init_26666 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762_26664__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26665)," = ",init_26666,";");


var G__26667 = cljs.core.next(seq__25750_26657__$1);
var G__26668 = null;
var G__26669 = (0);
var G__26670 = (0);
seq__25750_26644 = G__26667;
chunk__25751_26645 = G__26668;
count__25752_26646 = G__26669;
i__25753_26647 = G__26670;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25784){
var map__25785 = p__25784;
var map__25785__$1 = cljs.core.__destructure_map(map__25785);
var expr = map__25785__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25797 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25797.cljs$core$IFn$_invoke$arity$1 ? fexpr__25797.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25797.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25828 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25828.cljs$core$IFn$_invoke$arity$1 ? fexpr__25828.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25828.call(null,first_arg_tag));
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
var vec__25786 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25782_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25782_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25783_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25783_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25786,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25786,(1),null);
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
var pimpl_26675 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26675,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26692 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26692,args)),(((mfa_26692 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26692,args)),"], 0))"], 0));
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
var G__25842 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25841 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25841.cljs$core$IFn$_invoke$arity$1 ? fexpr__25841.cljs$core$IFn$_invoke$arity$1(G__25842) : fexpr__25841.call(null,G__25842));
} else {
return and__5160__auto__;
}
})())){
var fprop_26694 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26694," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26694,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26694," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26694,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25843){
var map__25844 = p__25843;
var map__25844__$1 = cljs.core.__destructure_map(map__25844);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25844__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25844__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25844__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25845){
var map__25846 = p__25845;
var map__25846__$1 = cljs.core.__destructure_map(map__25846);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25846__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25846__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25846__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25846__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25846__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25856){
var map__25857 = p__25856;
var map__25857__$1 = cljs.core.__destructure_map(map__25857);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25861_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25861_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25862 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25862,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25862,(1),null);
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
var map__25865 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25865__$1 = cljs.core.__destructure_map(map__25865);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25865__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25865__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25866 = options;
var map__25866__$1 = cljs.core.__destructure_map(map__25866);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25867 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25878 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25878__$1 = cljs.core.__destructure_map(map__25878);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25867,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25867,(1),null);
var vec__25870 = (function (){var map__25879 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25879__$1 = cljs.core.__destructure_map(map__25879);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25870,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25870,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25880_26696 = cljs.core.seq(libs_to_load__$1);
var chunk__25881_26697 = null;
var count__25882_26698 = (0);
var i__25883_26699 = (0);
while(true){
if((i__25883_26699 < count__25882_26698)){
var lib_26700 = chunk__25881_26697.cljs$core$IIndexed$_nth$arity$2(null,i__25883_26699);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26700)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26700),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26700),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26700),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26700),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26700,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26700),"');");
}

}
}
}


var G__26701 = seq__25880_26696;
var G__26702 = chunk__25881_26697;
var G__26703 = count__25882_26698;
var G__26704 = (i__25883_26699 + (1));
seq__25880_26696 = G__26701;
chunk__25881_26697 = G__26702;
count__25882_26698 = G__26703;
i__25883_26699 = G__26704;
continue;
} else {
var temp__5825__auto___26705 = cljs.core.seq(seq__25880_26696);
if(temp__5825__auto___26705){
var seq__25880_26706__$1 = temp__5825__auto___26705;
if(cljs.core.chunked_seq_QMARK_(seq__25880_26706__$1)){
var c__5694__auto___26707 = cljs.core.chunk_first(seq__25880_26706__$1);
var G__26708 = cljs.core.chunk_rest(seq__25880_26706__$1);
var G__26709 = c__5694__auto___26707;
var G__26710 = cljs.core.count(c__5694__auto___26707);
var G__26711 = (0);
seq__25880_26696 = G__26708;
chunk__25881_26697 = G__26709;
count__25882_26698 = G__26710;
i__25883_26699 = G__26711;
continue;
} else {
var lib_26712 = cljs.core.first(seq__25880_26706__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26712)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26712),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26712),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26712),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26712),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26712,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26712),"');");
}

}
}
}


var G__26713 = cljs.core.next(seq__25880_26706__$1);
var G__26714 = null;
var G__26715 = (0);
var G__26716 = (0);
seq__25880_26696 = G__26713;
chunk__25881_26697 = G__26714;
count__25882_26698 = G__26715;
i__25883_26699 = G__26716;
continue;
}
} else {
}
}
break;
}

var seq__25885_26717 = cljs.core.seq(node_libs);
var chunk__25886_26718 = null;
var count__25887_26719 = (0);
var i__25888_26720 = (0);
while(true){
if((i__25888_26720 < count__25887_26719)){
var lib_26728 = chunk__25886_26718.cljs$core$IIndexed$_nth$arity$2(null,i__25888_26720);
var vec__25895_26729 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26728);
var lib_SINGLEQUOTE__26730 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25895_26729,(0),null);
var sublib_26731 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25895_26729,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26728)," = require('",lib_SINGLEQUOTE__26730,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26731),";"], 0));


var G__26732 = seq__25885_26717;
var G__26733 = chunk__25886_26718;
var G__26734 = count__25887_26719;
var G__26735 = (i__25888_26720 + (1));
seq__25885_26717 = G__26732;
chunk__25886_26718 = G__26733;
count__25887_26719 = G__26734;
i__25888_26720 = G__26735;
continue;
} else {
var temp__5825__auto___26736 = cljs.core.seq(seq__25885_26717);
if(temp__5825__auto___26736){
var seq__25885_26737__$1 = temp__5825__auto___26736;
if(cljs.core.chunked_seq_QMARK_(seq__25885_26737__$1)){
var c__5694__auto___26738 = cljs.core.chunk_first(seq__25885_26737__$1);
var G__26739 = cljs.core.chunk_rest(seq__25885_26737__$1);
var G__26740 = c__5694__auto___26738;
var G__26741 = cljs.core.count(c__5694__auto___26738);
var G__26742 = (0);
seq__25885_26717 = G__26739;
chunk__25886_26718 = G__26740;
count__25887_26719 = G__26741;
i__25888_26720 = G__26742;
continue;
} else {
var lib_26743 = cljs.core.first(seq__25885_26737__$1);
var vec__25903_26744 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26743);
var lib_SINGLEQUOTE__26745 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25903_26744,(0),null);
var sublib_26746 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25903_26744,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26743)," = require('",lib_SINGLEQUOTE__26745,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26746),";"], 0));


var G__26748 = cljs.core.next(seq__25885_26737__$1);
var G__26749 = null;
var G__26750 = (0);
var G__26751 = (0);
seq__25885_26717 = G__26748;
chunk__25886_26718 = G__26749;
count__25887_26719 = G__26750;
i__25888_26720 = G__26751;
continue;
}
} else {
}
}
break;
}

var seq__25906_26752 = cljs.core.seq(goog_modules);
var chunk__25907_26753 = null;
var count__25908_26754 = (0);
var i__25909_26755 = (0);
while(true){
if((i__25909_26755 < count__25908_26754)){
var lib_26756 = chunk__25907_26753.cljs$core$IIndexed$_nth$arity$2(null,i__25909_26755);
var vec__25918_26758 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26756);
var lib_SINGLEQUOTE__26759 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25918_26758,(0),null);
var sublib_26760 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25918_26758,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26759,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26756)," = goog.module.get('",lib_SINGLEQUOTE__26759,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26760),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26764 = seq__25906_26752;
var G__26765 = chunk__25907_26753;
var G__26766 = count__25908_26754;
var G__26767 = (i__25909_26755 + (1));
seq__25906_26752 = G__26764;
chunk__25907_26753 = G__26765;
count__25908_26754 = G__26766;
i__25909_26755 = G__26767;
continue;
} else {
var temp__5825__auto___26768 = cljs.core.seq(seq__25906_26752);
if(temp__5825__auto___26768){
var seq__25906_26769__$1 = temp__5825__auto___26768;
if(cljs.core.chunked_seq_QMARK_(seq__25906_26769__$1)){
var c__5694__auto___26770 = cljs.core.chunk_first(seq__25906_26769__$1);
var G__26771 = cljs.core.chunk_rest(seq__25906_26769__$1);
var G__26772 = c__5694__auto___26770;
var G__26773 = cljs.core.count(c__5694__auto___26770);
var G__26774 = (0);
seq__25906_26752 = G__26771;
chunk__25907_26753 = G__26772;
count__25908_26754 = G__26773;
i__25909_26755 = G__26774;
continue;
} else {
var lib_26775 = cljs.core.first(seq__25906_26769__$1);
var vec__25921_26776 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26775);
var lib_SINGLEQUOTE__26777 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25921_26776,(0),null);
var sublib_26778 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25921_26776,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26777,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26775)," = goog.module.get('",lib_SINGLEQUOTE__26777,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26778),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26779 = cljs.core.next(seq__25906_26769__$1);
var G__26780 = null;
var G__26781 = (0);
var G__26782 = (0);
seq__25906_26752 = G__26779;
chunk__25907_26753 = G__26780;
count__25908_26754 = G__26781;
i__25909_26755 = G__26782;
continue;
}
} else {
}
}
break;
}

var seq__25924_26783 = cljs.core.seq(global_exports_libs);
var chunk__25925_26784 = null;
var count__25926_26785 = (0);
var i__25927_26786 = (0);
while(true){
if((i__25927_26786 < count__25926_26785)){
var lib_26787 = chunk__25925_26784.cljs$core$IIndexed$_nth$arity$2(null,i__25927_26786);
var map__25930_26788 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26787))));
var map__25930_26789__$1 = cljs.core.__destructure_map(map__25930_26788);
var global_exports_26790 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25930_26789__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26790,lib_26787,options);


var G__26791 = seq__25924_26783;
var G__26792 = chunk__25925_26784;
var G__26793 = count__25926_26785;
var G__26794 = (i__25927_26786 + (1));
seq__25924_26783 = G__26791;
chunk__25925_26784 = G__26792;
count__25926_26785 = G__26793;
i__25927_26786 = G__26794;
continue;
} else {
var temp__5825__auto___26795 = cljs.core.seq(seq__25924_26783);
if(temp__5825__auto___26795){
var seq__25924_26796__$1 = temp__5825__auto___26795;
if(cljs.core.chunked_seq_QMARK_(seq__25924_26796__$1)){
var c__5694__auto___26797 = cljs.core.chunk_first(seq__25924_26796__$1);
var G__26798 = cljs.core.chunk_rest(seq__25924_26796__$1);
var G__26799 = c__5694__auto___26797;
var G__26800 = cljs.core.count(c__5694__auto___26797);
var G__26801 = (0);
seq__25924_26783 = G__26798;
chunk__25925_26784 = G__26799;
count__25926_26785 = G__26800;
i__25927_26786 = G__26801;
continue;
} else {
var lib_26802 = cljs.core.first(seq__25924_26796__$1);
var map__25931_26803 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26802))));
var map__25931_26804__$1 = cljs.core.__destructure_map(map__25931_26803);
var global_exports_26805 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931_26804__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26805,lib_26802,options);


var G__26806 = cljs.core.next(seq__25924_26796__$1);
var G__26807 = null;
var G__26808 = (0);
var G__26809 = (0);
seq__25924_26783 = G__26806;
chunk__25925_26784 = G__26807;
count__25926_26785 = G__26808;
i__25927_26786 = G__26809;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__25932){
var map__25933 = p__25932;
var map__25933__$1 = cljs.core.__destructure_map(map__25933);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__25934){
var map__25935 = p__25934;
var map__25935__$1 = cljs.core.__destructure_map(map__25935);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25935__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__25936){
var map__25937 = p__25936;
var map__25937__$1 = cljs.core.__destructure_map(map__25937);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__25938_26816 = cljs.core.seq(protocols);
var chunk__25939_26817 = null;
var count__25940_26818 = (0);
var i__25941_26819 = (0);
while(true){
if((i__25941_26819 < count__25940_26818)){
var protocol_26820 = chunk__25939_26817.cljs$core$IIndexed$_nth$arity$2(null,i__25941_26819);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26820))),"}");


var G__26822 = seq__25938_26816;
var G__26823 = chunk__25939_26817;
var G__26824 = count__25940_26818;
var G__26825 = (i__25941_26819 + (1));
seq__25938_26816 = G__26822;
chunk__25939_26817 = G__26823;
count__25940_26818 = G__26824;
i__25941_26819 = G__26825;
continue;
} else {
var temp__5825__auto___26829 = cljs.core.seq(seq__25938_26816);
if(temp__5825__auto___26829){
var seq__25938_26830__$1 = temp__5825__auto___26829;
if(cljs.core.chunked_seq_QMARK_(seq__25938_26830__$1)){
var c__5694__auto___26831 = cljs.core.chunk_first(seq__25938_26830__$1);
var G__26832 = cljs.core.chunk_rest(seq__25938_26830__$1);
var G__26833 = c__5694__auto___26831;
var G__26834 = cljs.core.count(c__5694__auto___26831);
var G__26835 = (0);
seq__25938_26816 = G__26832;
chunk__25939_26817 = G__26833;
count__25940_26818 = G__26834;
i__25941_26819 = G__26835;
continue;
} else {
var protocol_26836 = cljs.core.first(seq__25938_26830__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26836))),"}");


var G__26837 = cljs.core.next(seq__25938_26830__$1);
var G__26838 = null;
var G__26839 = (0);
var G__26840 = (0);
seq__25938_26816 = G__26837;
chunk__25939_26817 = G__26838;
count__25940_26818 = G__26839;
i__25941_26819 = G__26840;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__25955_26841 = cljs.core.seq(fields__$1);
var chunk__25956_26842 = null;
var count__25957_26843 = (0);
var i__25958_26844 = (0);
while(true){
if((i__25958_26844 < count__25957_26843)){
var fld_26845 = chunk__25956_26842.cljs$core$IIndexed$_nth$arity$2(null,i__25958_26844);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26845," = ",fld_26845,";");


var G__26846 = seq__25955_26841;
var G__26847 = chunk__25956_26842;
var G__26848 = count__25957_26843;
var G__26849 = (i__25958_26844 + (1));
seq__25955_26841 = G__26846;
chunk__25956_26842 = G__26847;
count__25957_26843 = G__26848;
i__25958_26844 = G__26849;
continue;
} else {
var temp__5825__auto___26850 = cljs.core.seq(seq__25955_26841);
if(temp__5825__auto___26850){
var seq__25955_26851__$1 = temp__5825__auto___26850;
if(cljs.core.chunked_seq_QMARK_(seq__25955_26851__$1)){
var c__5694__auto___26852 = cljs.core.chunk_first(seq__25955_26851__$1);
var G__26853 = cljs.core.chunk_rest(seq__25955_26851__$1);
var G__26854 = c__5694__auto___26852;
var G__26855 = cljs.core.count(c__5694__auto___26852);
var G__26856 = (0);
seq__25955_26841 = G__26853;
chunk__25956_26842 = G__26854;
count__25957_26843 = G__26855;
i__25958_26844 = G__26856;
continue;
} else {
var fld_26857 = cljs.core.first(seq__25955_26851__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26857," = ",fld_26857,";");


var G__26858 = cljs.core.next(seq__25955_26851__$1);
var G__26859 = null;
var G__26860 = (0);
var G__26861 = (0);
seq__25955_26841 = G__26858;
chunk__25956_26842 = G__26859;
count__25957_26843 = G__26860;
i__25958_26844 = G__26861;
continue;
}
} else {
}
}
break;
}

var seq__25971_26862 = cljs.core.seq(pmasks);
var chunk__25972_26863 = null;
var count__25973_26864 = (0);
var i__25974_26865 = (0);
while(true){
if((i__25974_26865 < count__25973_26864)){
var vec__25981_26866 = chunk__25972_26863.cljs$core$IIndexed$_nth$arity$2(null,i__25974_26865);
var pno_26867 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25981_26866,(0),null);
var pmask_26868 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25981_26866,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26867,"$ = ",pmask_26868,";");


var G__26869 = seq__25971_26862;
var G__26870 = chunk__25972_26863;
var G__26871 = count__25973_26864;
var G__26872 = (i__25974_26865 + (1));
seq__25971_26862 = G__26869;
chunk__25972_26863 = G__26870;
count__25973_26864 = G__26871;
i__25974_26865 = G__26872;
continue;
} else {
var temp__5825__auto___26873 = cljs.core.seq(seq__25971_26862);
if(temp__5825__auto___26873){
var seq__25971_26874__$1 = temp__5825__auto___26873;
if(cljs.core.chunked_seq_QMARK_(seq__25971_26874__$1)){
var c__5694__auto___26875 = cljs.core.chunk_first(seq__25971_26874__$1);
var G__26876 = cljs.core.chunk_rest(seq__25971_26874__$1);
var G__26877 = c__5694__auto___26875;
var G__26878 = cljs.core.count(c__5694__auto___26875);
var G__26879 = (0);
seq__25971_26862 = G__26876;
chunk__25972_26863 = G__26877;
count__25973_26864 = G__26878;
i__25974_26865 = G__26879;
continue;
} else {
var vec__25984_26880 = cljs.core.first(seq__25971_26874__$1);
var pno_26881 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25984_26880,(0),null);
var pmask_26882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25984_26880,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26881,"$ = ",pmask_26882,";");


var G__26883 = cljs.core.next(seq__25971_26874__$1);
var G__26884 = null;
var G__26885 = (0);
var G__26886 = (0);
seq__25971_26862 = G__26883;
chunk__25972_26863 = G__26884;
count__25973_26864 = G__26885;
i__25974_26865 = G__26886;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__25987){
var map__25988 = p__25987;
var map__25988__$1 = cljs.core.__destructure_map(map__25988);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25988__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25988__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25988__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25988__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25988__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__25989_26887 = cljs.core.seq(protocols);
var chunk__25990_26888 = null;
var count__25991_26889 = (0);
var i__25992_26890 = (0);
while(true){
if((i__25992_26890 < count__25991_26889)){
var protocol_26891 = chunk__25990_26888.cljs$core$IIndexed$_nth$arity$2(null,i__25992_26890);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26891))),"}");


var G__26892 = seq__25989_26887;
var G__26893 = chunk__25990_26888;
var G__26894 = count__25991_26889;
var G__26895 = (i__25992_26890 + (1));
seq__25989_26887 = G__26892;
chunk__25990_26888 = G__26893;
count__25991_26889 = G__26894;
i__25992_26890 = G__26895;
continue;
} else {
var temp__5825__auto___26896 = cljs.core.seq(seq__25989_26887);
if(temp__5825__auto___26896){
var seq__25989_26897__$1 = temp__5825__auto___26896;
if(cljs.core.chunked_seq_QMARK_(seq__25989_26897__$1)){
var c__5694__auto___26898 = cljs.core.chunk_first(seq__25989_26897__$1);
var G__26899 = cljs.core.chunk_rest(seq__25989_26897__$1);
var G__26900 = c__5694__auto___26898;
var G__26901 = cljs.core.count(c__5694__auto___26898);
var G__26902 = (0);
seq__25989_26887 = G__26899;
chunk__25990_26888 = G__26900;
count__25991_26889 = G__26901;
i__25992_26890 = G__26902;
continue;
} else {
var protocol_26903 = cljs.core.first(seq__25989_26897__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26903))),"}");


var G__26904 = cljs.core.next(seq__25989_26897__$1);
var G__26905 = null;
var G__26906 = (0);
var G__26907 = (0);
seq__25989_26887 = G__26904;
chunk__25990_26888 = G__26905;
count__25991_26889 = G__26906;
i__25992_26890 = G__26907;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__25995_26908 = cljs.core.seq(fields__$1);
var chunk__25996_26909 = null;
var count__25997_26910 = (0);
var i__25998_26911 = (0);
while(true){
if((i__25998_26911 < count__25997_26910)){
var fld_26912 = chunk__25996_26909.cljs$core$IIndexed$_nth$arity$2(null,i__25998_26911);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26912," = ",fld_26912,";");


var G__26913 = seq__25995_26908;
var G__26914 = chunk__25996_26909;
var G__26915 = count__25997_26910;
var G__26916 = (i__25998_26911 + (1));
seq__25995_26908 = G__26913;
chunk__25996_26909 = G__26914;
count__25997_26910 = G__26915;
i__25998_26911 = G__26916;
continue;
} else {
var temp__5825__auto___26917 = cljs.core.seq(seq__25995_26908);
if(temp__5825__auto___26917){
var seq__25995_26918__$1 = temp__5825__auto___26917;
if(cljs.core.chunked_seq_QMARK_(seq__25995_26918__$1)){
var c__5694__auto___26919 = cljs.core.chunk_first(seq__25995_26918__$1);
var G__26920 = cljs.core.chunk_rest(seq__25995_26918__$1);
var G__26921 = c__5694__auto___26919;
var G__26922 = cljs.core.count(c__5694__auto___26919);
var G__26923 = (0);
seq__25995_26908 = G__26920;
chunk__25996_26909 = G__26921;
count__25997_26910 = G__26922;
i__25998_26911 = G__26923;
continue;
} else {
var fld_26924 = cljs.core.first(seq__25995_26918__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26924," = ",fld_26924,";");


var G__26925 = cljs.core.next(seq__25995_26918__$1);
var G__26926 = null;
var G__26927 = (0);
var G__26928 = (0);
seq__25995_26908 = G__26925;
chunk__25996_26909 = G__26926;
count__25997_26910 = G__26927;
i__25998_26911 = G__26928;
continue;
}
} else {
}
}
break;
}

var seq__25999_26929 = cljs.core.seq(pmasks);
var chunk__26000_26930 = null;
var count__26001_26931 = (0);
var i__26002_26932 = (0);
while(true){
if((i__26002_26932 < count__26001_26931)){
var vec__26009_26933 = chunk__26000_26930.cljs$core$IIndexed$_nth$arity$2(null,i__26002_26932);
var pno_26934 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26009_26933,(0),null);
var pmask_26935 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26009_26933,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26934,"$ = ",pmask_26935,";");


var G__26940 = seq__25999_26929;
var G__26941 = chunk__26000_26930;
var G__26942 = count__26001_26931;
var G__26943 = (i__26002_26932 + (1));
seq__25999_26929 = G__26940;
chunk__26000_26930 = G__26941;
count__26001_26931 = G__26942;
i__26002_26932 = G__26943;
continue;
} else {
var temp__5825__auto___26944 = cljs.core.seq(seq__25999_26929);
if(temp__5825__auto___26944){
var seq__25999_26945__$1 = temp__5825__auto___26944;
if(cljs.core.chunked_seq_QMARK_(seq__25999_26945__$1)){
var c__5694__auto___26946 = cljs.core.chunk_first(seq__25999_26945__$1);
var G__26947 = cljs.core.chunk_rest(seq__25999_26945__$1);
var G__26948 = c__5694__auto___26946;
var G__26949 = cljs.core.count(c__5694__auto___26946);
var G__26950 = (0);
seq__25999_26929 = G__26947;
chunk__26000_26930 = G__26948;
count__26001_26931 = G__26949;
i__26002_26932 = G__26950;
continue;
} else {
var vec__26012_26951 = cljs.core.first(seq__25999_26945__$1);
var pno_26952 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26012_26951,(0),null);
var pmask_26953 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26012_26951,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26952,"$ = ",pmask_26953,";");


var G__26954 = cljs.core.next(seq__25999_26945__$1);
var G__26955 = null;
var G__26956 = (0);
var G__26957 = (0);
seq__25999_26929 = G__26954;
chunk__26000_26930 = G__26955;
count__26001_26931 = G__26956;
i__26002_26932 = G__26957;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26015){
var map__26016 = p__26015;
var map__26016__$1 = cljs.core.__destructure_map(map__26016);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26050){
var map__26051 = p__26050;
var map__26051__$1 = cljs.core.__destructure_map(map__26051);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26061 = cljs.core.seq(table);
var chunk__26062 = null;
var count__26063 = (0);
var i__26064 = (0);
while(true){
if((i__26064 < count__26063)){
var vec__26071 = chunk__26062.cljs$core$IIndexed$_nth$arity$2(null,i__26064);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26071,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26071,(1),null);
var ns_26958 = cljs.core.namespace(sym);
var name_26959 = cljs.core.name(sym);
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


var G__26965 = seq__26061;
var G__26966 = chunk__26062;
var G__26967 = count__26063;
var G__26968 = (i__26064 + (1));
seq__26061 = G__26965;
chunk__26062 = G__26966;
count__26063 = G__26967;
i__26064 = G__26968;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26061);
if(temp__5825__auto__){
var seq__26061__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26061__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26061__$1);
var G__26969 = cljs.core.chunk_rest(seq__26061__$1);
var G__26970 = c__5694__auto__;
var G__26971 = cljs.core.count(c__5694__auto__);
var G__26972 = (0);
seq__26061 = G__26969;
chunk__26062 = G__26970;
count__26063 = G__26971;
i__26064 = G__26972;
continue;
} else {
var vec__26076 = cljs.core.first(seq__26061__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26076,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26076,(1),null);
var ns_26973 = cljs.core.namespace(sym);
var name_26974 = cljs.core.name(sym);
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


var G__26975 = cljs.core.next(seq__26061__$1);
var G__26976 = null;
var G__26977 = (0);
var G__26978 = (0);
seq__26061 = G__26975;
chunk__26062 = G__26976;
count__26063 = G__26977;
i__26064 = G__26978;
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
var G__26080 = arguments.length;
switch (G__26080) {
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
var k_26980 = cljs.core.first(ks);
var vec__26081_26981 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_26980);
var top_26982 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26081_26981,(0),null);
var prefix_SINGLEQUOTE__26983 = vec__26081_26981;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_26980)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__26983) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_26982)) || (cljs.core.contains_QMARK_(known_externs,top_26982)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__26983)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_26982);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__26983)),";");
}
} else {
}

var m_26992 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_26980);
if(cljs.core.empty_QMARK_(m_26992)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__26983,m_26992,top_level,known_externs);
}

var G__26993 = cljs.core.next(ks);
ks = G__26993;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

