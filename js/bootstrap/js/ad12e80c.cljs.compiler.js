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
var map__25237 = s;
var map__25237__$1 = cljs.core.__destructure_map(map__25237);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25237__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25237__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25239 = info;
var map__25240 = G__25239;
var map__25240__$1 = cljs.core.__destructure_map(map__25240);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25240__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25239__$1 = G__25239;
while(true){
var d__$2 = d__$1;
var map__25242 = G__25239__$1;
var map__25242__$1 = cljs.core.__destructure_map(map__25242);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25242__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26098 = (d__$2 + (1));
var G__26099 = shadow__$1;
d__$1 = G__26098;
G__25239__$1 = G__26099;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25243){
var map__25244 = p__25243;
var map__25244__$1 = cljs.core.__destructure_map(map__25244);
var name_var = map__25244__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25244__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25244__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25245 = info;
var map__25245__$1 = cljs.core.__destructure_map(map__25245);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25245__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25245__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25246 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25246) : cljs.compiler.munge.call(null,G__25246));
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
var G__25248 = arguments.length;
switch (G__25248) {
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
var G__25249 = cp;
switch (G__25249) {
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
var seq__25252_26103 = cljs.core.seq(s);
var chunk__25253_26104 = null;
var count__25254_26105 = (0);
var i__25255_26106 = (0);
while(true){
if((i__25255_26106 < count__25254_26105)){
var c_26107 = chunk__25253_26104.cljs$core$IIndexed$_nth$arity$2(null,i__25255_26106);
sb.append(cljs.compiler.escape_char(c_26107));


var G__26108 = seq__25252_26103;
var G__26109 = chunk__25253_26104;
var G__26110 = count__25254_26105;
var G__26111 = (i__25255_26106 + (1));
seq__25252_26103 = G__26108;
chunk__25253_26104 = G__26109;
count__25254_26105 = G__26110;
i__25255_26106 = G__26111;
continue;
} else {
var temp__5825__auto___26112 = cljs.core.seq(seq__25252_26103);
if(temp__5825__auto___26112){
var seq__25252_26113__$1 = temp__5825__auto___26112;
if(cljs.core.chunked_seq_QMARK_(seq__25252_26113__$1)){
var c__5694__auto___26114 = cljs.core.chunk_first(seq__25252_26113__$1);
var G__26115 = cljs.core.chunk_rest(seq__25252_26113__$1);
var G__26116 = c__5694__auto___26114;
var G__26117 = cljs.core.count(c__5694__auto___26114);
var G__26118 = (0);
seq__25252_26103 = G__26115;
chunk__25253_26104 = G__26116;
count__25254_26105 = G__26117;
i__25255_26106 = G__26118;
continue;
} else {
var c_26119 = cljs.core.first(seq__25252_26113__$1);
sb.append(cljs.compiler.escape_char(c_26119));


var G__26120 = cljs.core.next(seq__25252_26113__$1);
var G__26121 = null;
var G__26122 = (0);
var G__26123 = (0);
seq__25252_26103 = G__26120;
chunk__25253_26104 = G__26121;
count__25254_26105 = G__26122;
i__25255_26106 = G__26123;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25306 = cljs.core.get_global_hierarchy;
return (fexpr__25306.cljs$core$IFn$_invoke$arity$0 ? fexpr__25306.cljs$core$IFn$_invoke$arity$0() : fexpr__25306.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25307_26124 = ast;
var map__25307_26125__$1 = cljs.core.__destructure_map(map__25307_26124);
var env_26126 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25307_26125__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26126))){
var map__25308_26127 = env_26126;
var map__25308_26128__$1 = cljs.core.__destructure_map(map__25308_26127);
var line_26129 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25308_26128__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26130 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25308_26128__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25309 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25311 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25310 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25310.cljs$core$IFn$_invoke$arity$1 ? fexpr__25310.cljs$core$IFn$_invoke$arity$1(G__25311) : fexpr__25310.call(null,G__25311));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25309,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25309;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26129 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26130)?(column_26130 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25320 = arguments.length;
switch (G__25320) {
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
var s_26149 = (function (){var G__25321 = a;
if((!(typeof a === 'string'))){
return G__25321.toString();
} else {
return G__25321;
}
})();
var temp__5829__auto___26150 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26150 == null)){
} else {
var sm_data_26151 = temp__5829__auto___26150;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26151,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25312_SHARP_){
return (p1__25312_SHARP_ + s_26149.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26149], 0));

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

var seq__25322 = cljs.core.seq(xs);
var chunk__25323 = null;
var count__25324 = (0);
var i__25325 = (0);
while(true){
if((i__25325 < count__25324)){
var x = chunk__25323.cljs$core$IIndexed$_nth$arity$2(null,i__25325);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26152 = seq__25322;
var G__26153 = chunk__25323;
var G__26154 = count__25324;
var G__26155 = (i__25325 + (1));
seq__25322 = G__26152;
chunk__25323 = G__26153;
count__25324 = G__26154;
i__25325 = G__26155;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25322);
if(temp__5825__auto__){
var seq__25322__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25322__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25322__$1);
var G__26156 = cljs.core.chunk_rest(seq__25322__$1);
var G__26157 = c__5694__auto__;
var G__26158 = cljs.core.count(c__5694__auto__);
var G__26159 = (0);
seq__25322 = G__26156;
chunk__25323 = G__26157;
count__25324 = G__26158;
i__25325 = G__26159;
continue;
} else {
var x = cljs.core.first(seq__25322__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26160 = cljs.core.next(seq__25322__$1);
var G__26161 = null;
var G__26162 = (0);
var G__26163 = (0);
seq__25322 = G__26160;
chunk__25323 = G__26161;
count__25324 = G__26162;
i__25325 = G__26163;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25314){
var G__25315 = cljs.core.first(seq25314);
var seq25314__$1 = cljs.core.next(seq25314);
var G__25316 = cljs.core.first(seq25314__$1);
var seq25314__$2 = cljs.core.next(seq25314__$1);
var G__25317 = cljs.core.first(seq25314__$2);
var seq25314__$3 = cljs.core.next(seq25314__$2);
var G__25318 = cljs.core.first(seq25314__$3);
var seq25314__$4 = cljs.core.next(seq25314__$3);
var G__25319 = cljs.core.first(seq25314__$4);
var seq25314__$5 = cljs.core.next(seq25314__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25315,G__25316,G__25317,G__25318,G__25319,seq25314__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25330){
var map__25331 = p__25330;
var map__25331__$1 = cljs.core.__destructure_map(map__25331);
var m = map__25331__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25331__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25340 = arguments.length;
switch (G__25340) {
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
var len__5897__auto___26165 = arguments.length;
var i__5898__auto___26166 = (0);
while(true){
if((i__5898__auto___26166 < len__5897__auto___26165)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26166]));

var G__26167 = (i__5898__auto___26166 + (1));
i__5898__auto___26166 = G__26167;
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

var seq__25343_26172 = cljs.core.seq(xs);
var chunk__25344_26173 = null;
var count__25345_26174 = (0);
var i__25346_26175 = (0);
while(true){
if((i__25346_26175 < count__25345_26174)){
var x_26176 = chunk__25344_26173.cljs$core$IIndexed$_nth$arity$2(null,i__25346_26175);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26176);


var G__26177 = seq__25343_26172;
var G__26178 = chunk__25344_26173;
var G__26179 = count__25345_26174;
var G__26180 = (i__25346_26175 + (1));
seq__25343_26172 = G__26177;
chunk__25344_26173 = G__26178;
count__25345_26174 = G__26179;
i__25346_26175 = G__26180;
continue;
} else {
var temp__5825__auto___26181 = cljs.core.seq(seq__25343_26172);
if(temp__5825__auto___26181){
var seq__25343_26182__$1 = temp__5825__auto___26181;
if(cljs.core.chunked_seq_QMARK_(seq__25343_26182__$1)){
var c__5694__auto___26183 = cljs.core.chunk_first(seq__25343_26182__$1);
var G__26184 = cljs.core.chunk_rest(seq__25343_26182__$1);
var G__26185 = c__5694__auto___26183;
var G__26186 = cljs.core.count(c__5694__auto___26183);
var G__26187 = (0);
seq__25343_26172 = G__26184;
chunk__25344_26173 = G__26185;
count__25345_26174 = G__26186;
i__25346_26175 = G__26187;
continue;
} else {
var x_26188 = cljs.core.first(seq__25343_26182__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26188);


var G__26189 = cljs.core.next(seq__25343_26182__$1);
var G__26190 = null;
var G__26191 = (0);
var G__26192 = (0);
seq__25343_26172 = G__26189;
chunk__25344_26173 = G__26190;
count__25345_26174 = G__26191;
i__25346_26175 = G__26192;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25334){
var G__25335 = cljs.core.first(seq25334);
var seq25334__$1 = cljs.core.next(seq25334);
var G__25336 = cljs.core.first(seq25334__$1);
var seq25334__$2 = cljs.core.next(seq25334__$1);
var G__25337 = cljs.core.first(seq25334__$2);
var seq25334__$3 = cljs.core.next(seq25334__$2);
var G__25338 = cljs.core.first(seq25334__$3);
var seq25334__$4 = cljs.core.next(seq25334__$3);
var G__25339 = cljs.core.first(seq25334__$4);
var seq25334__$5 = cljs.core.next(seq25334__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25335,G__25336,G__25337,G__25338,G__25339,seq25334__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25361_26193 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25362_26194 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25363_26195 = true;
var _STAR_print_fn_STAR__temp_val__25364_26196 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25363_26195);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25364_26196);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25362_26194);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25361_26193);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25368 = cljs.core.get_global_hierarchy;
return (fexpr__25368.cljs$core$IFn$_invoke$arity$0 ? fexpr__25368.cljs$core$IFn$_invoke$arity$0() : fexpr__25368.call(null));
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
var vec__25369 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25369,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25369,(1),null);
var G__25372 = ns;
var G__25373 = name;
var G__25374 = (function (){
var G__25375 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25375) : cljs.compiler.emit_constant.call(null,G__25375));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25372,G__25373,G__25374) : cljs.compiler.emit_record_value.call(null,G__25372,G__25373,G__25374));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25376 = cljs.core.keys(x);
var G__25377 = cljs.core.vals(x);
var G__25378 = cljs.compiler.emit_constants_comma_sep;
var G__25379 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25376,G__25377,G__25378,G__25379) : cljs.compiler.emit_map.call(null,G__25376,G__25377,G__25378,G__25379));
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
var G__25385 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25386 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25385,G__25386) : cljs.compiler.emit_with_meta.call(null,G__25385,G__25386));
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
var vec__25396 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25396,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25396,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25396,(2),null);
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
var G__25400 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25400) : x.call(null,G__25400));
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
var G__25401 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25401) : x.call(null,G__25401));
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
var G__25406 = items;
var G__25407 = (function (p1__25405_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25405_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25406,G__25407) : cljs.compiler.emit_js_object.call(null,G__25406,G__25407));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25416){
var map__25417 = p__25416;
var map__25417__$1 = cljs.core.__destructure_map(map__25417);
var ast = map__25417__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25417__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25417__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25417__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25434 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25434__$1 = cljs.core.__destructure_map(map__25434);
var cenv = map__25434__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25434__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25435 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25436 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25436) : cljs.compiler.es5_GT__EQ_.call(null,G__25436));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25435,cljs.analyzer.es5_allowed);
} else {
return G__25435;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25437 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25437,reserved);
} else {
return G__25437;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25438_26197 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25438_26198__$1 = (((G__25438_26197 instanceof cljs.core.Keyword))?G__25438_26197.fqn:null);
switch (G__25438_26198__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25440){
var map__25441 = p__25440;
var map__25441__$1 = cljs.core.__destructure_map(map__25441);
var arg = map__25441__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25441__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25441__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25441__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25441__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25442 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25442__$1 = cljs.core.__destructure_map(map__25442);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25442__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25447){
var map__25448 = p__25447;
var map__25448__$1 = cljs.core.__destructure_map(map__25448);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25448__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25448__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25448__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25449_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25449_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25450 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25450) : comma_sep.call(null,G__25450));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25451 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25451) : comma_sep.call(null,G__25451));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25452 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25452) : comma_sep.call(null,G__25452));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25454){
var map__25455 = p__25454;
var map__25455__$1 = cljs.core.__destructure_map(map__25455);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25455__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25455__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25455__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25455__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26211 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25453_SHARP_){
return ((typeof p1__25453_SHARP_ === 'string') || ((p1__25453_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26211)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26211),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25456){
var map__25457 = p__25456;
var map__25457__$1 = cljs.core.__destructure_map(map__25457);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25457__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25457__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25458_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25458_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25459 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25459) : comma_sep.call(null,G__25459));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25460){
var map__25461 = p__25460;
var map__25461__$1 = cljs.core.__destructure_map(map__25461);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25461__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25461__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26212 = cljs.core.seq(items);
if(temp__5825__auto___26212){
var items_26213__$1 = temp__5825__auto___26212;
var vec__25462_26214 = items_26213__$1;
var seq__25463_26215 = cljs.core.seq(vec__25462_26214);
var first__25464_26216 = cljs.core.first(seq__25463_26215);
var seq__25463_26217__$1 = cljs.core.next(seq__25463_26215);
var vec__25465_26218 = first__25464_26216;
var k_26219 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26218,(0),null);
var v_26220 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26218,(1),null);
var r_26221 = seq__25463_26217__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26219),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26220) : emit_js_object_val.call(null,v_26220)));

var seq__25468_26222 = cljs.core.seq(r_26221);
var chunk__25469_26223 = null;
var count__25470_26224 = (0);
var i__25471_26225 = (0);
while(true){
if((i__25471_26225 < count__25470_26224)){
var vec__25486_26226 = chunk__25469_26223.cljs$core$IIndexed$_nth$arity$2(null,i__25471_26225);
var k_26227__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25486_26226,(0),null);
var v_26228__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25486_26226,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26227__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26228__$1) : emit_js_object_val.call(null,v_26228__$1)));


var G__26229 = seq__25468_26222;
var G__26230 = chunk__25469_26223;
var G__26231 = count__25470_26224;
var G__26232 = (i__25471_26225 + (1));
seq__25468_26222 = G__26229;
chunk__25469_26223 = G__26230;
count__25470_26224 = G__26231;
i__25471_26225 = G__26232;
continue;
} else {
var temp__5825__auto___26233__$1 = cljs.core.seq(seq__25468_26222);
if(temp__5825__auto___26233__$1){
var seq__25468_26234__$1 = temp__5825__auto___26233__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25468_26234__$1)){
var c__5694__auto___26235 = cljs.core.chunk_first(seq__25468_26234__$1);
var G__26236 = cljs.core.chunk_rest(seq__25468_26234__$1);
var G__26237 = c__5694__auto___26235;
var G__26238 = cljs.core.count(c__5694__auto___26235);
var G__26239 = (0);
seq__25468_26222 = G__26236;
chunk__25469_26223 = G__26237;
count__25470_26224 = G__26238;
i__25471_26225 = G__26239;
continue;
} else {
var vec__25489_26240 = cljs.core.first(seq__25468_26234__$1);
var k_26241__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25489_26240,(0),null);
var v_26242__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25489_26240,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26241__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26242__$1) : emit_js_object_val.call(null,v_26242__$1)));


var G__26243 = cljs.core.next(seq__25468_26234__$1);
var G__26244 = null;
var G__26245 = (0);
var G__26246 = (0);
seq__25468_26222 = G__26243;
chunk__25469_26223 = G__26244;
count__25470_26224 = G__26245;
i__25471_26225 = G__26246;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25492){
var map__25493 = p__25492;
var map__25493__$1 = cljs.core.__destructure_map(map__25493);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25494){
var map__25495 = p__25494;
var map__25495__$1 = cljs.core.__destructure_map(map__25495);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25495__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25495__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25496){
var map__25497 = p__25496;
var map__25497__$1 = cljs.core.__destructure_map(map__25497);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25497__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25498){
var map__25499 = p__25498;
var map__25499__$1 = cljs.core.__destructure_map(map__25499);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25499__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25499__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25500 = cljs.analyzer.unwrap_quote(expr);
var map__25500__$1 = cljs.core.__destructure_map(map__25500);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25500__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25500__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25500__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25502 = cljs.analyzer.unwrap_quote(expr);
var map__25502__$1 = cljs.core.__destructure_map(map__25502);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25502__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25502__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25502__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25505 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25504 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25504.cljs$core$IFn$_invoke$arity$1 ? fexpr__25504.cljs$core$IFn$_invoke$arity$1(G__25505) : fexpr__25504.call(null,G__25505));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25508){
var map__25510 = p__25508;
var map__25510__$1 = cljs.core.__destructure_map(map__25510);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25512){
var map__25513 = p__25512;
var map__25513__$1 = cljs.core.__destructure_map(map__25513);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25513__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25514){
var map__25515 = p__25514;
var map__25515__$1 = cljs.core.__destructure_map(map__25515);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25515__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25516){
var map__25517 = p__25516;
var map__25517__$1 = cljs.core.__destructure_map(map__25517);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25520_26251 = cljs.core.seq(nodes);
var chunk__25521_26252 = null;
var count__25522_26253 = (0);
var i__25523_26254 = (0);
while(true){
if((i__25523_26254 < count__25522_26253)){
var map__25536_26255 = chunk__25521_26252.cljs$core$IIndexed$_nth$arity$2(null,i__25523_26254);
var map__25536_26256__$1 = cljs.core.__destructure_map(map__25536_26255);
var ts_26257 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25536_26256__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25537_26258 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25536_26256__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25537_26259__$1 = cljs.core.__destructure_map(map__25537_26258);
var then_26260 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25537_26259__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25538_26261 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26257));
var chunk__25539_26262 = null;
var count__25540_26263 = (0);
var i__25541_26264 = (0);
while(true){
if((i__25541_26264 < count__25540_26263)){
var test_26265 = chunk__25539_26262.cljs$core$IIndexed$_nth$arity$2(null,i__25541_26264);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26265,":");


var G__26266 = seq__25538_26261;
var G__26267 = chunk__25539_26262;
var G__26268 = count__25540_26263;
var G__26269 = (i__25541_26264 + (1));
seq__25538_26261 = G__26266;
chunk__25539_26262 = G__26267;
count__25540_26263 = G__26268;
i__25541_26264 = G__26269;
continue;
} else {
var temp__5825__auto___26270 = cljs.core.seq(seq__25538_26261);
if(temp__5825__auto___26270){
var seq__25538_26271__$1 = temp__5825__auto___26270;
if(cljs.core.chunked_seq_QMARK_(seq__25538_26271__$1)){
var c__5694__auto___26272 = cljs.core.chunk_first(seq__25538_26271__$1);
var G__26273 = cljs.core.chunk_rest(seq__25538_26271__$1);
var G__26274 = c__5694__auto___26272;
var G__26275 = cljs.core.count(c__5694__auto___26272);
var G__26276 = (0);
seq__25538_26261 = G__26273;
chunk__25539_26262 = G__26274;
count__25540_26263 = G__26275;
i__25541_26264 = G__26276;
continue;
} else {
var test_26281 = cljs.core.first(seq__25538_26271__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26281,":");


var G__26282 = cljs.core.next(seq__25538_26271__$1);
var G__26283 = null;
var G__26284 = (0);
var G__26285 = (0);
seq__25538_26261 = G__26282;
chunk__25539_26262 = G__26283;
count__25540_26263 = G__26284;
i__25541_26264 = G__26285;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26260);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26260);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26286 = seq__25520_26251;
var G__26287 = chunk__25521_26252;
var G__26288 = count__25522_26253;
var G__26289 = (i__25523_26254 + (1));
seq__25520_26251 = G__26286;
chunk__25521_26252 = G__26287;
count__25522_26253 = G__26288;
i__25523_26254 = G__26289;
continue;
} else {
var temp__5825__auto___26290 = cljs.core.seq(seq__25520_26251);
if(temp__5825__auto___26290){
var seq__25520_26291__$1 = temp__5825__auto___26290;
if(cljs.core.chunked_seq_QMARK_(seq__25520_26291__$1)){
var c__5694__auto___26292 = cljs.core.chunk_first(seq__25520_26291__$1);
var G__26293 = cljs.core.chunk_rest(seq__25520_26291__$1);
var G__26294 = c__5694__auto___26292;
var G__26295 = cljs.core.count(c__5694__auto___26292);
var G__26296 = (0);
seq__25520_26251 = G__26293;
chunk__25521_26252 = G__26294;
count__25522_26253 = G__26295;
i__25523_26254 = G__26296;
continue;
} else {
var map__25542_26297 = cljs.core.first(seq__25520_26291__$1);
var map__25542_26298__$1 = cljs.core.__destructure_map(map__25542_26297);
var ts_26299 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25542_26298__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25543_26300 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25542_26298__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25543_26301__$1 = cljs.core.__destructure_map(map__25543_26300);
var then_26302 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25543_26301__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25544_26303 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26299));
var chunk__25545_26304 = null;
var count__25546_26305 = (0);
var i__25547_26306 = (0);
while(true){
if((i__25547_26306 < count__25546_26305)){
var test_26307 = chunk__25545_26304.cljs$core$IIndexed$_nth$arity$2(null,i__25547_26306);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26307,":");


var G__26308 = seq__25544_26303;
var G__26309 = chunk__25545_26304;
var G__26310 = count__25546_26305;
var G__26311 = (i__25547_26306 + (1));
seq__25544_26303 = G__26308;
chunk__25545_26304 = G__26309;
count__25546_26305 = G__26310;
i__25547_26306 = G__26311;
continue;
} else {
var temp__5825__auto___26312__$1 = cljs.core.seq(seq__25544_26303);
if(temp__5825__auto___26312__$1){
var seq__25544_26313__$1 = temp__5825__auto___26312__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25544_26313__$1)){
var c__5694__auto___26314 = cljs.core.chunk_first(seq__25544_26313__$1);
var G__26315 = cljs.core.chunk_rest(seq__25544_26313__$1);
var G__26316 = c__5694__auto___26314;
var G__26317 = cljs.core.count(c__5694__auto___26314);
var G__26318 = (0);
seq__25544_26303 = G__26315;
chunk__25545_26304 = G__26316;
count__25546_26305 = G__26317;
i__25547_26306 = G__26318;
continue;
} else {
var test_26319 = cljs.core.first(seq__25544_26313__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26319,":");


var G__26320 = cljs.core.next(seq__25544_26313__$1);
var G__26321 = null;
var G__26322 = (0);
var G__26323 = (0);
seq__25544_26303 = G__26320;
chunk__25545_26304 = G__26321;
count__25546_26305 = G__26322;
i__25547_26306 = G__26323;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26302);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26302);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26324 = cljs.core.next(seq__25520_26291__$1);
var G__26325 = null;
var G__26326 = (0);
var G__26327 = (0);
seq__25520_26251 = G__26324;
chunk__25521_26252 = G__26325;
count__25522_26253 = G__26326;
i__25523_26254 = G__26327;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25548){
var map__25549 = p__25548;
var map__25549__$1 = cljs.core.__destructure_map(map__25549);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25549__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25549__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25554 = env;
var G__25555 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25554,G__25555) : cljs.compiler.resolve_type.call(null,G__25554,G__25555));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25556 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25556,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25556,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25553_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25553_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25553_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25559 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25559)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25559;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25560 = env;
var G__25561 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25560,G__25561) : cljs.compiler.resolve_type.call(null,G__25560,G__25561));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25562_SHARP_){
return cljs.compiler.resolve_type(env,p1__25562_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25563 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25564 = cljs.core.seq(vec__25563);
var first__25565 = cljs.core.first(seq__25564);
var seq__25564__$1 = cljs.core.next(seq__25564);
var p = first__25565;
var first__25565__$1 = cljs.core.first(seq__25564__$1);
var seq__25564__$2 = cljs.core.next(seq__25564__$1);
var ts = first__25565__$1;
var first__25565__$2 = cljs.core.first(seq__25564__$2);
var seq__25564__$3 = cljs.core.next(seq__25564__$2);
var n = first__25565__$2;
var xs = seq__25564__$3;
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
var vec__25566 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25567 = cljs.core.seq(vec__25566);
var first__25568 = cljs.core.first(seq__25567);
var seq__25567__$1 = cljs.core.next(seq__25567);
var p = first__25568;
var first__25568__$1 = cljs.core.first(seq__25567__$1);
var seq__25567__$2 = cljs.core.next(seq__25567__$1);
var ts = first__25568__$1;
var xs = seq__25567__$2;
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
var G__25573 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25572 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25572.cljs$core$IFn$_invoke$arity$1 ? fexpr__25572.cljs$core$IFn$_invoke$arity$1(G__25573) : fexpr__25572.call(null,G__25573));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25576 = arguments.length;
switch (G__25576) {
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
var vec__25588 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25574_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25574_SHARP_);
} else {
return p1__25574_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25589 = cljs.core.seq(vec__25588);
var first__25590 = cljs.core.first(seq__25589);
var seq__25589__$1 = cljs.core.next(seq__25589);
var x = first__25590;
var ys = seq__25589__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25591 = cljs.core.seq(ys);
var chunk__25592 = null;
var count__25593 = (0);
var i__25594 = (0);
while(true){
if((i__25594 < count__25593)){
var next_line = chunk__25592.cljs$core$IIndexed$_nth$arity$2(null,i__25594);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26335 = seq__25591;
var G__26336 = chunk__25592;
var G__26337 = count__25593;
var G__26338 = (i__25594 + (1));
seq__25591 = G__26335;
chunk__25592 = G__26336;
count__25593 = G__26337;
i__25594 = G__26338;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25591);
if(temp__5825__auto__){
var seq__25591__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25591__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25591__$1);
var G__26339 = cljs.core.chunk_rest(seq__25591__$1);
var G__26340 = c__5694__auto__;
var G__26341 = cljs.core.count(c__5694__auto__);
var G__26342 = (0);
seq__25591 = G__26339;
chunk__25592 = G__26340;
count__25593 = G__26341;
i__25594 = G__26342;
continue;
} else {
var next_line = cljs.core.first(seq__25591__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26343 = cljs.core.next(seq__25591__$1);
var G__26344 = null;
var G__26345 = (0);
var G__26346 = (0);
seq__25591 = G__26343;
chunk__25592 = G__26344;
count__25593 = G__26345;
i__25594 = G__26346;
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

var seq__25595_26347 = cljs.core.seq(docs__$2);
var chunk__25596_26348 = null;
var count__25597_26349 = (0);
var i__25598_26350 = (0);
while(true){
if((i__25598_26350 < count__25597_26349)){
var e_26351 = chunk__25596_26348.cljs$core$IIndexed$_nth$arity$2(null,i__25598_26350);
if(cljs.core.truth_(e_26351)){
print_comment_lines(e_26351);
} else {
}


var G__26352 = seq__25595_26347;
var G__26353 = chunk__25596_26348;
var G__26354 = count__25597_26349;
var G__26355 = (i__25598_26350 + (1));
seq__25595_26347 = G__26352;
chunk__25596_26348 = G__26353;
count__25597_26349 = G__26354;
i__25598_26350 = G__26355;
continue;
} else {
var temp__5825__auto___26356 = cljs.core.seq(seq__25595_26347);
if(temp__5825__auto___26356){
var seq__25595_26357__$1 = temp__5825__auto___26356;
if(cljs.core.chunked_seq_QMARK_(seq__25595_26357__$1)){
var c__5694__auto___26358 = cljs.core.chunk_first(seq__25595_26357__$1);
var G__26359 = cljs.core.chunk_rest(seq__25595_26357__$1);
var G__26360 = c__5694__auto___26358;
var G__26361 = cljs.core.count(c__5694__auto___26358);
var G__26362 = (0);
seq__25595_26347 = G__26359;
chunk__25596_26348 = G__26360;
count__25597_26349 = G__26361;
i__25598_26350 = G__26362;
continue;
} else {
var e_26363 = cljs.core.first(seq__25595_26357__$1);
if(cljs.core.truth_(e_26363)){
print_comment_lines(e_26363);
} else {
}


var G__26364 = cljs.core.next(seq__25595_26357__$1);
var G__26365 = null;
var G__26366 = (0);
var G__26367 = (0);
seq__25595_26347 = G__26364;
chunk__25596_26348 = G__26365;
count__25597_26349 = G__26366;
i__25598_26350 = G__26367;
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
var and__5160__auto__ = cljs.core.some((function (p1__25601_SHARP_){
return goog.string.startsWith(p1__25601_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25606){
var map__25607 = p__25606;
var map__25607__$1 = cljs.core.__destructure_map(map__25607);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25607__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25612){
var map__25613 = p__25612;
var map__25613__$1 = cljs.core.__destructure_map(map__25613);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25613__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25613__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25613__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25622_26372 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25623_26373 = null;
var count__25624_26374 = (0);
var i__25625_26375 = (0);
while(true){
if((i__25625_26375 < count__25624_26374)){
var vec__25639_26376 = chunk__25623_26373.cljs$core$IIndexed$_nth$arity$2(null,i__25625_26375);
var i_26377 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25639_26376,(0),null);
var param_26378 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25639_26376,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26378);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26379 = seq__25622_26372;
var G__26380 = chunk__25623_26373;
var G__26381 = count__25624_26374;
var G__26382 = (i__25625_26375 + (1));
seq__25622_26372 = G__26379;
chunk__25623_26373 = G__26380;
count__25624_26374 = G__26381;
i__25625_26375 = G__26382;
continue;
} else {
var temp__5825__auto___26383 = cljs.core.seq(seq__25622_26372);
if(temp__5825__auto___26383){
var seq__25622_26384__$1 = temp__5825__auto___26383;
if(cljs.core.chunked_seq_QMARK_(seq__25622_26384__$1)){
var c__5694__auto___26385 = cljs.core.chunk_first(seq__25622_26384__$1);
var G__26386 = cljs.core.chunk_rest(seq__25622_26384__$1);
var G__26387 = c__5694__auto___26385;
var G__26388 = cljs.core.count(c__5694__auto___26385);
var G__26389 = (0);
seq__25622_26372 = G__26386;
chunk__25623_26373 = G__26387;
count__25624_26374 = G__26388;
i__25625_26375 = G__26389;
continue;
} else {
var vec__25642_26390 = cljs.core.first(seq__25622_26384__$1);
var i_26391 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25642_26390,(0),null);
var param_26392 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25642_26390,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26392);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26393 = cljs.core.next(seq__25622_26384__$1);
var G__26394 = null;
var G__26395 = (0);
var G__26396 = (0);
seq__25622_26372 = G__26393;
chunk__25623_26373 = G__26394;
count__25624_26374 = G__26395;
i__25625_26375 = G__26396;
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

var seq__25645_26397 = cljs.core.seq(params);
var chunk__25646_26398 = null;
var count__25647_26399 = (0);
var i__25648_26400 = (0);
while(true){
if((i__25648_26400 < count__25647_26399)){
var param_26401 = chunk__25646_26398.cljs$core$IIndexed$_nth$arity$2(null,i__25648_26400);
cljs.compiler.emit(param_26401);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26401,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26402 = seq__25645_26397;
var G__26403 = chunk__25646_26398;
var G__26404 = count__25647_26399;
var G__26405 = (i__25648_26400 + (1));
seq__25645_26397 = G__26402;
chunk__25646_26398 = G__26403;
count__25647_26399 = G__26404;
i__25648_26400 = G__26405;
continue;
} else {
var temp__5825__auto___26406 = cljs.core.seq(seq__25645_26397);
if(temp__5825__auto___26406){
var seq__25645_26407__$1 = temp__5825__auto___26406;
if(cljs.core.chunked_seq_QMARK_(seq__25645_26407__$1)){
var c__5694__auto___26408 = cljs.core.chunk_first(seq__25645_26407__$1);
var G__26409 = cljs.core.chunk_rest(seq__25645_26407__$1);
var G__26410 = c__5694__auto___26408;
var G__26411 = cljs.core.count(c__5694__auto___26408);
var G__26412 = (0);
seq__25645_26397 = G__26409;
chunk__25646_26398 = G__26410;
count__25647_26399 = G__26411;
i__25648_26400 = G__26412;
continue;
} else {
var param_26413 = cljs.core.first(seq__25645_26407__$1);
cljs.compiler.emit(param_26413);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26413,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26414 = cljs.core.next(seq__25645_26407__$1);
var G__26415 = null;
var G__26416 = (0);
var G__26417 = (0);
seq__25645_26397 = G__26414;
chunk__25646_26398 = G__26415;
count__25647_26399 = G__26416;
i__25648_26400 = G__26417;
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

var seq__25678_26418 = cljs.core.seq(params);
var chunk__25681_26419 = null;
var count__25682_26420 = (0);
var i__25683_26421 = (0);
while(true){
if((i__25683_26421 < count__25682_26420)){
var param_26422 = chunk__25681_26419.cljs$core$IIndexed$_nth$arity$2(null,i__25683_26421);
cljs.compiler.emit(param_26422);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26422,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26423 = seq__25678_26418;
var G__26424 = chunk__25681_26419;
var G__26425 = count__25682_26420;
var G__26426 = (i__25683_26421 + (1));
seq__25678_26418 = G__26423;
chunk__25681_26419 = G__26424;
count__25682_26420 = G__26425;
i__25683_26421 = G__26426;
continue;
} else {
var temp__5825__auto___26436 = cljs.core.seq(seq__25678_26418);
if(temp__5825__auto___26436){
var seq__25678_26437__$1 = temp__5825__auto___26436;
if(cljs.core.chunked_seq_QMARK_(seq__25678_26437__$1)){
var c__5694__auto___26438 = cljs.core.chunk_first(seq__25678_26437__$1);
var G__26439 = cljs.core.chunk_rest(seq__25678_26437__$1);
var G__26440 = c__5694__auto___26438;
var G__26441 = cljs.core.count(c__5694__auto___26438);
var G__26442 = (0);
seq__25678_26418 = G__26439;
chunk__25681_26419 = G__26440;
count__25682_26420 = G__26441;
i__25683_26421 = G__26442;
continue;
} else {
var param_26443 = cljs.core.first(seq__25678_26437__$1);
cljs.compiler.emit(param_26443);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26443,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26444 = cljs.core.next(seq__25678_26437__$1);
var G__26445 = null;
var G__26446 = (0);
var G__26447 = (0);
seq__25678_26418 = G__26444;
chunk__25681_26419 = G__26445;
count__25682_26420 = G__26446;
i__25683_26421 = G__26447;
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
var seq__25691 = cljs.core.seq(params);
var chunk__25692 = null;
var count__25693 = (0);
var i__25694 = (0);
while(true){
if((i__25694 < count__25693)){
var param = chunk__25692.cljs$core$IIndexed$_nth$arity$2(null,i__25694);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26448 = seq__25691;
var G__26449 = chunk__25692;
var G__26450 = count__25693;
var G__26451 = (i__25694 + (1));
seq__25691 = G__26448;
chunk__25692 = G__26449;
count__25693 = G__26450;
i__25694 = G__26451;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25691);
if(temp__5825__auto__){
var seq__25691__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25691__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25691__$1);
var G__26452 = cljs.core.chunk_rest(seq__25691__$1);
var G__26453 = c__5694__auto__;
var G__26454 = cljs.core.count(c__5694__auto__);
var G__26455 = (0);
seq__25691 = G__26452;
chunk__25692 = G__26453;
count__25693 = G__26454;
i__25694 = G__26455;
continue;
} else {
var param = cljs.core.first(seq__25691__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26456 = cljs.core.next(seq__25691__$1);
var G__26457 = null;
var G__26458 = (0);
var G__26459 = (0);
seq__25691 = G__26456;
chunk__25692 = G__26457;
count__25693 = G__26458;
i__25694 = G__26459;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25695){
var map__25696 = p__25695;
var map__25696__$1 = cljs.core.__destructure_map(map__25696);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25718){
var map__25719 = p__25718;
var map__25719__$1 = cljs.core.__destructure_map(map__25719);
var f = map__25719__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25719__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26460__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26461 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26460__$1);
var delegate_name_26462 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26461)+"__delegate");
var async_26463 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26462," = ",(cljs.core.truth_(async_26463)?"async ":null),"function (");

var seq__25723_26464 = cljs.core.seq(params);
var chunk__25724_26465 = null;
var count__25725_26466 = (0);
var i__25726_26467 = (0);
while(true){
if((i__25726_26467 < count__25725_26466)){
var param_26468 = chunk__25724_26465.cljs$core$IIndexed$_nth$arity$2(null,i__25726_26467);
cljs.compiler.emit(param_26468);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26468,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26469 = seq__25723_26464;
var G__26470 = chunk__25724_26465;
var G__26471 = count__25725_26466;
var G__26472 = (i__25726_26467 + (1));
seq__25723_26464 = G__26469;
chunk__25724_26465 = G__26470;
count__25725_26466 = G__26471;
i__25726_26467 = G__26472;
continue;
} else {
var temp__5825__auto___26473 = cljs.core.seq(seq__25723_26464);
if(temp__5825__auto___26473){
var seq__25723_26474__$1 = temp__5825__auto___26473;
if(cljs.core.chunked_seq_QMARK_(seq__25723_26474__$1)){
var c__5694__auto___26475 = cljs.core.chunk_first(seq__25723_26474__$1);
var G__26476 = cljs.core.chunk_rest(seq__25723_26474__$1);
var G__26477 = c__5694__auto___26475;
var G__26478 = cljs.core.count(c__5694__auto___26475);
var G__26479 = (0);
seq__25723_26464 = G__26476;
chunk__25724_26465 = G__26477;
count__25725_26466 = G__26478;
i__25726_26467 = G__26479;
continue;
} else {
var param_26480 = cljs.core.first(seq__25723_26474__$1);
cljs.compiler.emit(param_26480);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26480,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26481 = cljs.core.next(seq__25723_26474__$1);
var G__26482 = null;
var G__26483 = (0);
var G__26484 = (0);
seq__25723_26464 = G__26481;
chunk__25724_26465 = G__26482;
count__25725_26466 = G__26483;
i__25726_26467 = G__26484;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26461," = ",(cljs.core.truth_(async_26463)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26485 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26485,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26462,".call(this,");

var seq__25767_26488 = cljs.core.seq(params);
var chunk__25768_26489 = null;
var count__25769_26490 = (0);
var i__25770_26491 = (0);
while(true){
if((i__25770_26491 < count__25769_26490)){
var param_26492 = chunk__25768_26489.cljs$core$IIndexed$_nth$arity$2(null,i__25770_26491);
cljs.compiler.emit(param_26492);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26492,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26493 = seq__25767_26488;
var G__26494 = chunk__25768_26489;
var G__26495 = count__25769_26490;
var G__26496 = (i__25770_26491 + (1));
seq__25767_26488 = G__26493;
chunk__25768_26489 = G__26494;
count__25769_26490 = G__26495;
i__25770_26491 = G__26496;
continue;
} else {
var temp__5825__auto___26497 = cljs.core.seq(seq__25767_26488);
if(temp__5825__auto___26497){
var seq__25767_26498__$1 = temp__5825__auto___26497;
if(cljs.core.chunked_seq_QMARK_(seq__25767_26498__$1)){
var c__5694__auto___26499 = cljs.core.chunk_first(seq__25767_26498__$1);
var G__26500 = cljs.core.chunk_rest(seq__25767_26498__$1);
var G__26501 = c__5694__auto___26499;
var G__26502 = cljs.core.count(c__5694__auto___26499);
var G__26503 = (0);
seq__25767_26488 = G__26500;
chunk__25768_26489 = G__26501;
count__25769_26490 = G__26502;
i__25770_26491 = G__26503;
continue;
} else {
var param_26504 = cljs.core.first(seq__25767_26498__$1);
cljs.compiler.emit(param_26504);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26504,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26505 = cljs.core.next(seq__25767_26498__$1);
var G__26506 = null;
var G__26507 = (0);
var G__26508 = (0);
seq__25767_26488 = G__26505;
chunk__25768_26489 = G__26506;
count__25769_26490 = G__26507;
i__25770_26491 = G__26508;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26461,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26461,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26460__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26461,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26462,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26461,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25801){
var map__25802 = p__25801;
var map__25802__$1 = cljs.core.__destructure_map(map__25802);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25783_SHARP_){
var and__5160__auto__ = p1__25783_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25783_SHARP_));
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
var name_26509__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26510 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26509__$1);
var maxparams_26511 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26512 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26510)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26513 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25787_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25787_SHARP_)));
}),cljs.core.seq(mmap_26512));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26510," = null;");

var seq__25810_26514 = cljs.core.seq(ms_26513);
var chunk__25811_26515 = null;
var count__25812_26516 = (0);
var i__25813_26517 = (0);
while(true){
if((i__25813_26517 < count__25812_26516)){
var vec__25820_26518 = chunk__25811_26515.cljs$core$IIndexed$_nth$arity$2(null,i__25813_26517);
var n_26519 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25820_26518,(0),null);
var meth_26520 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25820_26518,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26519," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26520))){
cljs.compiler.emit_variadic_fn_method(meth_26520);
} else {
cljs.compiler.emit_fn_method(meth_26520);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26521 = seq__25810_26514;
var G__26522 = chunk__25811_26515;
var G__26523 = count__25812_26516;
var G__26524 = (i__25813_26517 + (1));
seq__25810_26514 = G__26521;
chunk__25811_26515 = G__26522;
count__25812_26516 = G__26523;
i__25813_26517 = G__26524;
continue;
} else {
var temp__5825__auto___26525 = cljs.core.seq(seq__25810_26514);
if(temp__5825__auto___26525){
var seq__25810_26526__$1 = temp__5825__auto___26525;
if(cljs.core.chunked_seq_QMARK_(seq__25810_26526__$1)){
var c__5694__auto___26527 = cljs.core.chunk_first(seq__25810_26526__$1);
var G__26528 = cljs.core.chunk_rest(seq__25810_26526__$1);
var G__26529 = c__5694__auto___26527;
var G__26530 = cljs.core.count(c__5694__auto___26527);
var G__26531 = (0);
seq__25810_26514 = G__26528;
chunk__25811_26515 = G__26529;
count__25812_26516 = G__26530;
i__25813_26517 = G__26531;
continue;
} else {
var vec__25823_26532 = cljs.core.first(seq__25810_26526__$1);
var n_26533 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25823_26532,(0),null);
var meth_26534 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25823_26532,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26533," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26534))){
cljs.compiler.emit_variadic_fn_method(meth_26534);
} else {
cljs.compiler.emit_fn_method(meth_26534);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26535 = cljs.core.next(seq__25810_26526__$1);
var G__26536 = null;
var G__26537 = (0);
var G__26538 = (0);
seq__25810_26514 = G__26535;
chunk__25811_26515 = G__26536;
count__25812_26516 = G__26537;
i__25813_26517 = G__26538;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26510," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26511),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26511)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26511));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25826_26539 = cljs.core.seq(ms_26513);
var chunk__25827_26540 = null;
var count__25828_26541 = (0);
var i__25829_26542 = (0);
while(true){
if((i__25829_26542 < count__25828_26541)){
var vec__25838_26543 = chunk__25827_26540.cljs$core$IIndexed$_nth$arity$2(null,i__25829_26542);
var n_26544 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25838_26543,(0),null);
var meth_26545 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25838_26543,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26545))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26546 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26546," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26556 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26546," = new cljs.core.IndexedSeq(",a_26556,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26544,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26511)),(((cljs.core.count(maxparams_26511) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26546,");"], 0));
} else {
var pcnt_26557 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26545));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26557,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26544,".call(this",(((pcnt_26557 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26557,maxparams_26511)),null,(1),null)),(2),null))),");");
}


var G__26558 = seq__25826_26539;
var G__26559 = chunk__25827_26540;
var G__26560 = count__25828_26541;
var G__26561 = (i__25829_26542 + (1));
seq__25826_26539 = G__26558;
chunk__25827_26540 = G__26559;
count__25828_26541 = G__26560;
i__25829_26542 = G__26561;
continue;
} else {
var temp__5825__auto___26562 = cljs.core.seq(seq__25826_26539);
if(temp__5825__auto___26562){
var seq__25826_26563__$1 = temp__5825__auto___26562;
if(cljs.core.chunked_seq_QMARK_(seq__25826_26563__$1)){
var c__5694__auto___26564 = cljs.core.chunk_first(seq__25826_26563__$1);
var G__26565 = cljs.core.chunk_rest(seq__25826_26563__$1);
var G__26566 = c__5694__auto___26564;
var G__26567 = cljs.core.count(c__5694__auto___26564);
var G__26568 = (0);
seq__25826_26539 = G__26565;
chunk__25827_26540 = G__26566;
count__25828_26541 = G__26567;
i__25829_26542 = G__26568;
continue;
} else {
var vec__25841_26569 = cljs.core.first(seq__25826_26563__$1);
var n_26570 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25841_26569,(0),null);
var meth_26571 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25841_26569,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26571))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26572 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26572," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26573 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26572," = new cljs.core.IndexedSeq(",a_26573,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26570,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26511)),(((cljs.core.count(maxparams_26511) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26572,");"], 0));
} else {
var pcnt_26574 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26571));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26574,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26570,".call(this",(((pcnt_26574 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26574,maxparams_26511)),null,(1),null)),(2),null))),");");
}


var G__26575 = cljs.core.next(seq__25826_26563__$1);
var G__26576 = null;
var G__26577 = (0);
var G__26578 = (0);
seq__25826_26539 = G__26575;
chunk__25827_26540 = G__26576;
count__25828_26541 = G__26577;
i__25829_26542 = G__26578;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26579 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26513)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26579,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25793_SHARP_){
var vec__25844 = p1__25793_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25844,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25844,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26513),".cljs$lang$applyTo;");
} else {
}

var seq__25847_26580 = cljs.core.seq(ms_26513);
var chunk__25848_26581 = null;
var count__25849_26582 = (0);
var i__25850_26583 = (0);
while(true){
if((i__25850_26583 < count__25849_26582)){
var vec__25857_26584 = chunk__25848_26581.cljs$core$IIndexed$_nth$arity$2(null,i__25850_26583);
var n_26585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25857_26584,(0),null);
var meth_26586 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25857_26584,(1),null);
var c_26587 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26586));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26586))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$core$IFn$_invoke$arity$variadic = ",n_26585,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26510,".cljs$core$IFn$_invoke$arity$",c_26587," = ",n_26585,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26588 = seq__25847_26580;
var G__26589 = chunk__25848_26581;
var G__26590 = count__25849_26582;
var G__26591 = (i__25850_26583 + (1));
seq__25847_26580 = G__26588;
chunk__25848_26581 = G__26589;
count__25849_26582 = G__26590;
i__25850_26583 = G__26591;
continue;
} else {
var temp__5825__auto___26592 = cljs.core.seq(seq__25847_26580);
if(temp__5825__auto___26592){
var seq__25847_26593__$1 = temp__5825__auto___26592;
if(cljs.core.chunked_seq_QMARK_(seq__25847_26593__$1)){
var c__5694__auto___26594 = cljs.core.chunk_first(seq__25847_26593__$1);
var G__26595 = cljs.core.chunk_rest(seq__25847_26593__$1);
var G__26596 = c__5694__auto___26594;
var G__26597 = cljs.core.count(c__5694__auto___26594);
var G__26598 = (0);
seq__25847_26580 = G__26595;
chunk__25848_26581 = G__26596;
count__25849_26582 = G__26597;
i__25850_26583 = G__26598;
continue;
} else {
var vec__25860_26599 = cljs.core.first(seq__25847_26593__$1);
var n_26600 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25860_26599,(0),null);
var meth_26601 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25860_26599,(1),null);
var c_26602 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26601));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26601))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$core$IFn$_invoke$arity$variadic = ",n_26600,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26510,".cljs$core$IFn$_invoke$arity$",c_26602," = ",n_26600,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26603 = cljs.core.next(seq__25847_26593__$1);
var G__26604 = null;
var G__26605 = (0);
var G__26606 = (0);
seq__25847_26580 = G__26603;
chunk__25848_26581 = G__26604;
count__25849_26582 = G__26605;
i__25850_26583 = G__26606;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26510,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25865){
var map__25866 = p__25865;
var map__25866__$1 = cljs.core.__destructure_map(map__25866);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25867_26607 = cljs.core.seq(statements);
var chunk__25868_26608 = null;
var count__25869_26609 = (0);
var i__25870_26610 = (0);
while(true){
if((i__25870_26610 < count__25869_26609)){
var s_26611 = chunk__25868_26608.cljs$core$IIndexed$_nth$arity$2(null,i__25870_26610);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26611);


var G__26612 = seq__25867_26607;
var G__26613 = chunk__25868_26608;
var G__26614 = count__25869_26609;
var G__26615 = (i__25870_26610 + (1));
seq__25867_26607 = G__26612;
chunk__25868_26608 = G__26613;
count__25869_26609 = G__26614;
i__25870_26610 = G__26615;
continue;
} else {
var temp__5825__auto___26616 = cljs.core.seq(seq__25867_26607);
if(temp__5825__auto___26616){
var seq__25867_26617__$1 = temp__5825__auto___26616;
if(cljs.core.chunked_seq_QMARK_(seq__25867_26617__$1)){
var c__5694__auto___26618 = cljs.core.chunk_first(seq__25867_26617__$1);
var G__26619 = cljs.core.chunk_rest(seq__25867_26617__$1);
var G__26620 = c__5694__auto___26618;
var G__26621 = cljs.core.count(c__5694__auto___26618);
var G__26622 = (0);
seq__25867_26607 = G__26619;
chunk__25868_26608 = G__26620;
count__25869_26609 = G__26621;
i__25870_26610 = G__26622;
continue;
} else {
var s_26627 = cljs.core.first(seq__25867_26617__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26627);


var G__26628 = cljs.core.next(seq__25867_26617__$1);
var G__26629 = null;
var G__26630 = (0);
var G__26631 = (0);
seq__25867_26607 = G__26628;
chunk__25868_26608 = G__26629;
count__25869_26609 = G__26630;
i__25870_26610 = G__26631;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25871){
var map__25872 = p__25871;
var map__25872__$1 = cljs.core.__destructure_map(map__25872);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25872__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25872__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25872__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25872__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25872__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25873,is_loop){
var map__25874 = p__25873;
var map__25874__$1 = cljs.core.__destructure_map(map__25874);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25874__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25874__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25874__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25876_26632 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25877_26633 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25877_26633);

try{var seq__25879_26634 = cljs.core.seq(bindings);
var chunk__25880_26635 = null;
var count__25881_26636 = (0);
var i__25882_26637 = (0);
while(true){
if((i__25882_26637 < count__25881_26636)){
var map__25885_26638 = chunk__25880_26635.cljs$core$IIndexed$_nth$arity$2(null,i__25882_26637);
var map__25885_26639__$1 = cljs.core.__destructure_map(map__25885_26638);
var binding_26640 = map__25885_26639__$1;
var init_26641 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25885_26639__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26640);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26641,";");


var G__26642 = seq__25879_26634;
var G__26643 = chunk__25880_26635;
var G__26644 = count__25881_26636;
var G__26645 = (i__25882_26637 + (1));
seq__25879_26634 = G__26642;
chunk__25880_26635 = G__26643;
count__25881_26636 = G__26644;
i__25882_26637 = G__26645;
continue;
} else {
var temp__5825__auto___26646 = cljs.core.seq(seq__25879_26634);
if(temp__5825__auto___26646){
var seq__25879_26647__$1 = temp__5825__auto___26646;
if(cljs.core.chunked_seq_QMARK_(seq__25879_26647__$1)){
var c__5694__auto___26648 = cljs.core.chunk_first(seq__25879_26647__$1);
var G__26649 = cljs.core.chunk_rest(seq__25879_26647__$1);
var G__26650 = c__5694__auto___26648;
var G__26651 = cljs.core.count(c__5694__auto___26648);
var G__26652 = (0);
seq__25879_26634 = G__26649;
chunk__25880_26635 = G__26650;
count__25881_26636 = G__26651;
i__25882_26637 = G__26652;
continue;
} else {
var map__25886_26653 = cljs.core.first(seq__25879_26647__$1);
var map__25886_26654__$1 = cljs.core.__destructure_map(map__25886_26653);
var binding_26655 = map__25886_26654__$1;
var init_26656 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25886_26654__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26655);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26656,";");


var G__26657 = cljs.core.next(seq__25879_26647__$1);
var G__26658 = null;
var G__26659 = (0);
var G__26660 = (0);
seq__25879_26634 = G__26657;
chunk__25880_26635 = G__26658;
count__25881_26636 = G__26659;
i__25882_26637 = G__26660;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25876_26632);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25887){
var map__25888 = p__25887;
var map__25888__$1 = cljs.core.__destructure_map(map__25888);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26669 = cljs.core.count(exprs);
var i_26670 = (0);
while(true){
if((i_26670 < n__5762__auto___26669)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26670) : temps.call(null,i_26670))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26670) : exprs.call(null,i_26670)),";");

var G__26671 = (i_26670 + (1));
i_26670 = G__26671;
continue;
} else {
}
break;
}

var n__5762__auto___26672 = cljs.core.count(exprs);
var i_26673 = (0);
while(true){
if((i_26673 < n__5762__auto___26672)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26673) : params.call(null,i_26673)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26673) : temps.call(null,i_26673)),";");

var G__26674 = (i_26673 + (1));
i_26673 = G__26674;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25889){
var map__25890 = p__25889;
var map__25890__$1 = cljs.core.__destructure_map(map__25890);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25891_26675 = cljs.core.seq(bindings);
var chunk__25892_26676 = null;
var count__25893_26677 = (0);
var i__25894_26678 = (0);
while(true){
if((i__25894_26678 < count__25893_26677)){
var map__25897_26679 = chunk__25892_26676.cljs$core$IIndexed$_nth$arity$2(null,i__25894_26678);
var map__25897_26680__$1 = cljs.core.__destructure_map(map__25897_26679);
var binding_26681 = map__25897_26680__$1;
var init_26682 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25897_26680__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26681)," = ",init_26682,";");


var G__26683 = seq__25891_26675;
var G__26684 = chunk__25892_26676;
var G__26685 = count__25893_26677;
var G__26686 = (i__25894_26678 + (1));
seq__25891_26675 = G__26683;
chunk__25892_26676 = G__26684;
count__25893_26677 = G__26685;
i__25894_26678 = G__26686;
continue;
} else {
var temp__5825__auto___26687 = cljs.core.seq(seq__25891_26675);
if(temp__5825__auto___26687){
var seq__25891_26688__$1 = temp__5825__auto___26687;
if(cljs.core.chunked_seq_QMARK_(seq__25891_26688__$1)){
var c__5694__auto___26689 = cljs.core.chunk_first(seq__25891_26688__$1);
var G__26690 = cljs.core.chunk_rest(seq__25891_26688__$1);
var G__26691 = c__5694__auto___26689;
var G__26692 = cljs.core.count(c__5694__auto___26689);
var G__26693 = (0);
seq__25891_26675 = G__26690;
chunk__25892_26676 = G__26691;
count__25893_26677 = G__26692;
i__25894_26678 = G__26693;
continue;
} else {
var map__25898_26694 = cljs.core.first(seq__25891_26688__$1);
var map__25898_26695__$1 = cljs.core.__destructure_map(map__25898_26694);
var binding_26696 = map__25898_26695__$1;
var init_26697 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25898_26695__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26696)," = ",init_26697,";");


var G__26698 = cljs.core.next(seq__25891_26688__$1);
var G__26699 = null;
var G__26700 = (0);
var G__26701 = (0);
seq__25891_26675 = G__26698;
chunk__25892_26676 = G__26699;
count__25893_26677 = G__26700;
i__25894_26678 = G__26701;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25901){
var map__25902 = p__25901;
var map__25902__$1 = cljs.core.__destructure_map(map__25902);
var expr = map__25902__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25906 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25906.cljs$core$IFn$_invoke$arity$1 ? fexpr__25906.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25906.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25907 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25907.cljs$core$IFn$_invoke$arity$1 ? fexpr__25907.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25907.call(null,first_arg_tag));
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
var vec__25903 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25899_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25899_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25900_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25900_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25903,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25903,(1),null);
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
var pimpl_26715 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26715,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26716 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26716,args)),(((mfa_26716 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26716,args)),"], 0))"], 0));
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
var G__25914 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25913 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25913.cljs$core$IFn$_invoke$arity$1 ? fexpr__25913.cljs$core$IFn$_invoke$arity$1(G__25914) : fexpr__25913.call(null,G__25914));
} else {
return and__5160__auto__;
}
})())){
var fprop_26717 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26717," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26717,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26717," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26717,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25915){
var map__25916 = p__25915;
var map__25916__$1 = cljs.core.__destructure_map(map__25916);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25917){
var map__25918 = p__25917;
var map__25918__$1 = cljs.core.__destructure_map(map__25918);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25919){
var map__25920 = p__25919;
var map__25920__$1 = cljs.core.__destructure_map(map__25920);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25920__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25920__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25920__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25921_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25921_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25922 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25922,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25922,(1),null);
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
var map__25925 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25925__$1 = cljs.core.__destructure_map(map__25925);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25926 = options;
var map__25926__$1 = cljs.core.__destructure_map(map__25926);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25926__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25926__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25926__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25927 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25933 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25933__$1 = cljs.core.__destructure_map(map__25933);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25927,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25927,(1),null);
var vec__25930 = (function (){var map__25934 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25934__$1 = cljs.core.__destructure_map(map__25934);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25934__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25934__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25930,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25930,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25935_26729 = cljs.core.seq(libs_to_load__$1);
var chunk__25936_26730 = null;
var count__25937_26731 = (0);
var i__25938_26732 = (0);
while(true){
if((i__25938_26732 < count__25937_26731)){
var lib_26733 = chunk__25936_26730.cljs$core$IIndexed$_nth$arity$2(null,i__25938_26732);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26733)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26733),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26733),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26733),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26733),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26733,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26733),"');");
}

}
}
}


var G__26734 = seq__25935_26729;
var G__26735 = chunk__25936_26730;
var G__26736 = count__25937_26731;
var G__26737 = (i__25938_26732 + (1));
seq__25935_26729 = G__26734;
chunk__25936_26730 = G__26735;
count__25937_26731 = G__26736;
i__25938_26732 = G__26737;
continue;
} else {
var temp__5825__auto___26738 = cljs.core.seq(seq__25935_26729);
if(temp__5825__auto___26738){
var seq__25935_26739__$1 = temp__5825__auto___26738;
if(cljs.core.chunked_seq_QMARK_(seq__25935_26739__$1)){
var c__5694__auto___26740 = cljs.core.chunk_first(seq__25935_26739__$1);
var G__26741 = cljs.core.chunk_rest(seq__25935_26739__$1);
var G__26742 = c__5694__auto___26740;
var G__26743 = cljs.core.count(c__5694__auto___26740);
var G__26744 = (0);
seq__25935_26729 = G__26741;
chunk__25936_26730 = G__26742;
count__25937_26731 = G__26743;
i__25938_26732 = G__26744;
continue;
} else {
var lib_26745 = cljs.core.first(seq__25935_26739__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26745)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26745),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26745),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26745),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26745),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26745,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26745),"');");
}

}
}
}


var G__26751 = cljs.core.next(seq__25935_26739__$1);
var G__26752 = null;
var G__26753 = (0);
var G__26754 = (0);
seq__25935_26729 = G__26751;
chunk__25936_26730 = G__26752;
count__25937_26731 = G__26753;
i__25938_26732 = G__26754;
continue;
}
} else {
}
}
break;
}

var seq__25939_26755 = cljs.core.seq(node_libs);
var chunk__25940_26756 = null;
var count__25941_26757 = (0);
var i__25942_26758 = (0);
while(true){
if((i__25942_26758 < count__25941_26757)){
var lib_26759 = chunk__25940_26756.cljs$core$IIndexed$_nth$arity$2(null,i__25942_26758);
var vec__25958_26760 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26759);
var lib_SINGLEQUOTE__26761 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25958_26760,(0),null);
var sublib_26762 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25958_26760,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26759)," = require('",lib_SINGLEQUOTE__26761,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26762),";"], 0));


var G__26763 = seq__25939_26755;
var G__26764 = chunk__25940_26756;
var G__26765 = count__25941_26757;
var G__26766 = (i__25942_26758 + (1));
seq__25939_26755 = G__26763;
chunk__25940_26756 = G__26764;
count__25941_26757 = G__26765;
i__25942_26758 = G__26766;
continue;
} else {
var temp__5825__auto___26767 = cljs.core.seq(seq__25939_26755);
if(temp__5825__auto___26767){
var seq__25939_26768__$1 = temp__5825__auto___26767;
if(cljs.core.chunked_seq_QMARK_(seq__25939_26768__$1)){
var c__5694__auto___26769 = cljs.core.chunk_first(seq__25939_26768__$1);
var G__26770 = cljs.core.chunk_rest(seq__25939_26768__$1);
var G__26771 = c__5694__auto___26769;
var G__26772 = cljs.core.count(c__5694__auto___26769);
var G__26773 = (0);
seq__25939_26755 = G__26770;
chunk__25940_26756 = G__26771;
count__25941_26757 = G__26772;
i__25942_26758 = G__26773;
continue;
} else {
var lib_26774 = cljs.core.first(seq__25939_26768__$1);
var vec__25963_26775 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26774);
var lib_SINGLEQUOTE__26776 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25963_26775,(0),null);
var sublib_26777 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25963_26775,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26774)," = require('",lib_SINGLEQUOTE__26776,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26777),";"], 0));


var G__26778 = cljs.core.next(seq__25939_26768__$1);
var G__26779 = null;
var G__26780 = (0);
var G__26781 = (0);
seq__25939_26755 = G__26778;
chunk__25940_26756 = G__26779;
count__25941_26757 = G__26780;
i__25942_26758 = G__26781;
continue;
}
} else {
}
}
break;
}

var seq__25966_26782 = cljs.core.seq(goog_modules);
var chunk__25967_26783 = null;
var count__25968_26784 = (0);
var i__25969_26785 = (0);
while(true){
if((i__25969_26785 < count__25968_26784)){
var lib_26786 = chunk__25967_26783.cljs$core$IIndexed$_nth$arity$2(null,i__25969_26785);
var vec__25976_26787 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26786);
var lib_SINGLEQUOTE__26788 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25976_26787,(0),null);
var sublib_26789 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25976_26787,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26788,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26786)," = goog.module.get('",lib_SINGLEQUOTE__26788,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26789),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26790 = seq__25966_26782;
var G__26791 = chunk__25967_26783;
var G__26792 = count__25968_26784;
var G__26793 = (i__25969_26785 + (1));
seq__25966_26782 = G__26790;
chunk__25967_26783 = G__26791;
count__25968_26784 = G__26792;
i__25969_26785 = G__26793;
continue;
} else {
var temp__5825__auto___26794 = cljs.core.seq(seq__25966_26782);
if(temp__5825__auto___26794){
var seq__25966_26795__$1 = temp__5825__auto___26794;
if(cljs.core.chunked_seq_QMARK_(seq__25966_26795__$1)){
var c__5694__auto___26796 = cljs.core.chunk_first(seq__25966_26795__$1);
var G__26797 = cljs.core.chunk_rest(seq__25966_26795__$1);
var G__26798 = c__5694__auto___26796;
var G__26799 = cljs.core.count(c__5694__auto___26796);
var G__26800 = (0);
seq__25966_26782 = G__26797;
chunk__25967_26783 = G__26798;
count__25968_26784 = G__26799;
i__25969_26785 = G__26800;
continue;
} else {
var lib_26801 = cljs.core.first(seq__25966_26795__$1);
var vec__25979_26802 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26801);
var lib_SINGLEQUOTE__26803 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25979_26802,(0),null);
var sublib_26804 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25979_26802,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26803,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26801)," = goog.module.get('",lib_SINGLEQUOTE__26803,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26804),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26805 = cljs.core.next(seq__25966_26795__$1);
var G__26806 = null;
var G__26807 = (0);
var G__26808 = (0);
seq__25966_26782 = G__26805;
chunk__25967_26783 = G__26806;
count__25968_26784 = G__26807;
i__25969_26785 = G__26808;
continue;
}
} else {
}
}
break;
}

var seq__25982_26809 = cljs.core.seq(global_exports_libs);
var chunk__25983_26810 = null;
var count__25984_26811 = (0);
var i__25985_26812 = (0);
while(true){
if((i__25985_26812 < count__25984_26811)){
var lib_26813 = chunk__25983_26810.cljs$core$IIndexed$_nth$arity$2(null,i__25985_26812);
var map__25988_26814 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26813))));
var map__25988_26815__$1 = cljs.core.__destructure_map(map__25988_26814);
var global_exports_26816 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25988_26815__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26816,lib_26813,options);


var G__26817 = seq__25982_26809;
var G__26818 = chunk__25983_26810;
var G__26819 = count__25984_26811;
var G__26820 = (i__25985_26812 + (1));
seq__25982_26809 = G__26817;
chunk__25983_26810 = G__26818;
count__25984_26811 = G__26819;
i__25985_26812 = G__26820;
continue;
} else {
var temp__5825__auto___26821 = cljs.core.seq(seq__25982_26809);
if(temp__5825__auto___26821){
var seq__25982_26822__$1 = temp__5825__auto___26821;
if(cljs.core.chunked_seq_QMARK_(seq__25982_26822__$1)){
var c__5694__auto___26823 = cljs.core.chunk_first(seq__25982_26822__$1);
var G__26824 = cljs.core.chunk_rest(seq__25982_26822__$1);
var G__26825 = c__5694__auto___26823;
var G__26826 = cljs.core.count(c__5694__auto___26823);
var G__26827 = (0);
seq__25982_26809 = G__26824;
chunk__25983_26810 = G__26825;
count__25984_26811 = G__26826;
i__25985_26812 = G__26827;
continue;
} else {
var lib_26828 = cljs.core.first(seq__25982_26822__$1);
var map__25990_26829 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26828))));
var map__25990_26830__$1 = cljs.core.__destructure_map(map__25990_26829);
var global_exports_26831 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990_26830__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26831,lib_26828,options);


var G__26832 = cljs.core.next(seq__25982_26822__$1);
var G__26833 = null;
var G__26834 = (0);
var G__26835 = (0);
seq__25982_26809 = G__26832;
chunk__25983_26810 = G__26833;
count__25984_26811 = G__26834;
i__25985_26812 = G__26835;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__25991){
var map__25992 = p__25991;
var map__25992__$1 = cljs.core.__destructure_map(map__25992);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25992__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__25993){
var map__25994 = p__25993;
var map__25994__$1 = cljs.core.__destructure_map(map__25994);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__25995){
var map__25996 = p__25995;
var map__25996__$1 = cljs.core.__destructure_map(map__25996);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25996__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25996__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25996__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25996__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25996__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__25997_26841 = cljs.core.seq(protocols);
var chunk__25998_26842 = null;
var count__25999_26843 = (0);
var i__26000_26844 = (0);
while(true){
if((i__26000_26844 < count__25999_26843)){
var protocol_26845 = chunk__25998_26842.cljs$core$IIndexed$_nth$arity$2(null,i__26000_26844);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26845))),"}");


var G__26846 = seq__25997_26841;
var G__26847 = chunk__25998_26842;
var G__26848 = count__25999_26843;
var G__26849 = (i__26000_26844 + (1));
seq__25997_26841 = G__26846;
chunk__25998_26842 = G__26847;
count__25999_26843 = G__26848;
i__26000_26844 = G__26849;
continue;
} else {
var temp__5825__auto___26850 = cljs.core.seq(seq__25997_26841);
if(temp__5825__auto___26850){
var seq__25997_26851__$1 = temp__5825__auto___26850;
if(cljs.core.chunked_seq_QMARK_(seq__25997_26851__$1)){
var c__5694__auto___26852 = cljs.core.chunk_first(seq__25997_26851__$1);
var G__26853 = cljs.core.chunk_rest(seq__25997_26851__$1);
var G__26854 = c__5694__auto___26852;
var G__26855 = cljs.core.count(c__5694__auto___26852);
var G__26856 = (0);
seq__25997_26841 = G__26853;
chunk__25998_26842 = G__26854;
count__25999_26843 = G__26855;
i__26000_26844 = G__26856;
continue;
} else {
var protocol_26857 = cljs.core.first(seq__25997_26851__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26857))),"}");


var G__26858 = cljs.core.next(seq__25997_26851__$1);
var G__26859 = null;
var G__26860 = (0);
var G__26861 = (0);
seq__25997_26841 = G__26858;
chunk__25998_26842 = G__26859;
count__25999_26843 = G__26860;
i__26000_26844 = G__26861;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26001_26862 = cljs.core.seq(fields__$1);
var chunk__26002_26863 = null;
var count__26003_26864 = (0);
var i__26004_26865 = (0);
while(true){
if((i__26004_26865 < count__26003_26864)){
var fld_26870 = chunk__26002_26863.cljs$core$IIndexed$_nth$arity$2(null,i__26004_26865);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26870," = ",fld_26870,";");


var G__26871 = seq__26001_26862;
var G__26872 = chunk__26002_26863;
var G__26873 = count__26003_26864;
var G__26874 = (i__26004_26865 + (1));
seq__26001_26862 = G__26871;
chunk__26002_26863 = G__26872;
count__26003_26864 = G__26873;
i__26004_26865 = G__26874;
continue;
} else {
var temp__5825__auto___26875 = cljs.core.seq(seq__26001_26862);
if(temp__5825__auto___26875){
var seq__26001_26876__$1 = temp__5825__auto___26875;
if(cljs.core.chunked_seq_QMARK_(seq__26001_26876__$1)){
var c__5694__auto___26877 = cljs.core.chunk_first(seq__26001_26876__$1);
var G__26878 = cljs.core.chunk_rest(seq__26001_26876__$1);
var G__26879 = c__5694__auto___26877;
var G__26880 = cljs.core.count(c__5694__auto___26877);
var G__26881 = (0);
seq__26001_26862 = G__26878;
chunk__26002_26863 = G__26879;
count__26003_26864 = G__26880;
i__26004_26865 = G__26881;
continue;
} else {
var fld_26882 = cljs.core.first(seq__26001_26876__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26882," = ",fld_26882,";");


var G__26883 = cljs.core.next(seq__26001_26876__$1);
var G__26884 = null;
var G__26885 = (0);
var G__26886 = (0);
seq__26001_26862 = G__26883;
chunk__26002_26863 = G__26884;
count__26003_26864 = G__26885;
i__26004_26865 = G__26886;
continue;
}
} else {
}
}
break;
}

var seq__26005_26887 = cljs.core.seq(pmasks);
var chunk__26006_26888 = null;
var count__26007_26889 = (0);
var i__26008_26890 = (0);
while(true){
if((i__26008_26890 < count__26007_26889)){
var vec__26015_26891 = chunk__26006_26888.cljs$core$IIndexed$_nth$arity$2(null,i__26008_26890);
var pno_26892 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26015_26891,(0),null);
var pmask_26893 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26015_26891,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26892,"$ = ",pmask_26893,";");


var G__26894 = seq__26005_26887;
var G__26895 = chunk__26006_26888;
var G__26896 = count__26007_26889;
var G__26897 = (i__26008_26890 + (1));
seq__26005_26887 = G__26894;
chunk__26006_26888 = G__26895;
count__26007_26889 = G__26896;
i__26008_26890 = G__26897;
continue;
} else {
var temp__5825__auto___26898 = cljs.core.seq(seq__26005_26887);
if(temp__5825__auto___26898){
var seq__26005_26899__$1 = temp__5825__auto___26898;
if(cljs.core.chunked_seq_QMARK_(seq__26005_26899__$1)){
var c__5694__auto___26900 = cljs.core.chunk_first(seq__26005_26899__$1);
var G__26901 = cljs.core.chunk_rest(seq__26005_26899__$1);
var G__26902 = c__5694__auto___26900;
var G__26903 = cljs.core.count(c__5694__auto___26900);
var G__26904 = (0);
seq__26005_26887 = G__26901;
chunk__26006_26888 = G__26902;
count__26007_26889 = G__26903;
i__26008_26890 = G__26904;
continue;
} else {
var vec__26018_26905 = cljs.core.first(seq__26005_26899__$1);
var pno_26906 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26018_26905,(0),null);
var pmask_26907 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26018_26905,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26906,"$ = ",pmask_26907,";");


var G__26908 = cljs.core.next(seq__26005_26899__$1);
var G__26909 = null;
var G__26910 = (0);
var G__26911 = (0);
seq__26005_26887 = G__26908;
chunk__26006_26888 = G__26909;
count__26007_26889 = G__26910;
i__26008_26890 = G__26911;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26021){
var map__26022 = p__26021;
var map__26022__$1 = cljs.core.__destructure_map(map__26022);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26022__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26022__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26022__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26022__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26022__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26023_26912 = cljs.core.seq(protocols);
var chunk__26024_26913 = null;
var count__26025_26914 = (0);
var i__26026_26915 = (0);
while(true){
if((i__26026_26915 < count__26025_26914)){
var protocol_26920 = chunk__26024_26913.cljs$core$IIndexed$_nth$arity$2(null,i__26026_26915);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26920))),"}");


var G__26921 = seq__26023_26912;
var G__26922 = chunk__26024_26913;
var G__26923 = count__26025_26914;
var G__26924 = (i__26026_26915 + (1));
seq__26023_26912 = G__26921;
chunk__26024_26913 = G__26922;
count__26025_26914 = G__26923;
i__26026_26915 = G__26924;
continue;
} else {
var temp__5825__auto___26925 = cljs.core.seq(seq__26023_26912);
if(temp__5825__auto___26925){
var seq__26023_26926__$1 = temp__5825__auto___26925;
if(cljs.core.chunked_seq_QMARK_(seq__26023_26926__$1)){
var c__5694__auto___26927 = cljs.core.chunk_first(seq__26023_26926__$1);
var G__26928 = cljs.core.chunk_rest(seq__26023_26926__$1);
var G__26929 = c__5694__auto___26927;
var G__26930 = cljs.core.count(c__5694__auto___26927);
var G__26931 = (0);
seq__26023_26912 = G__26928;
chunk__26024_26913 = G__26929;
count__26025_26914 = G__26930;
i__26026_26915 = G__26931;
continue;
} else {
var protocol_26932 = cljs.core.first(seq__26023_26926__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26932))),"}");


var G__26933 = cljs.core.next(seq__26023_26926__$1);
var G__26934 = null;
var G__26935 = (0);
var G__26936 = (0);
seq__26023_26912 = G__26933;
chunk__26024_26913 = G__26934;
count__26025_26914 = G__26935;
i__26026_26915 = G__26936;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26027_26937 = cljs.core.seq(fields__$1);
var chunk__26028_26938 = null;
var count__26029_26939 = (0);
var i__26030_26940 = (0);
while(true){
if((i__26030_26940 < count__26029_26939)){
var fld_26941 = chunk__26028_26938.cljs$core$IIndexed$_nth$arity$2(null,i__26030_26940);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26941," = ",fld_26941,";");


var G__26942 = seq__26027_26937;
var G__26943 = chunk__26028_26938;
var G__26944 = count__26029_26939;
var G__26945 = (i__26030_26940 + (1));
seq__26027_26937 = G__26942;
chunk__26028_26938 = G__26943;
count__26029_26939 = G__26944;
i__26030_26940 = G__26945;
continue;
} else {
var temp__5825__auto___26946 = cljs.core.seq(seq__26027_26937);
if(temp__5825__auto___26946){
var seq__26027_26947__$1 = temp__5825__auto___26946;
if(cljs.core.chunked_seq_QMARK_(seq__26027_26947__$1)){
var c__5694__auto___26948 = cljs.core.chunk_first(seq__26027_26947__$1);
var G__26949 = cljs.core.chunk_rest(seq__26027_26947__$1);
var G__26950 = c__5694__auto___26948;
var G__26951 = cljs.core.count(c__5694__auto___26948);
var G__26952 = (0);
seq__26027_26937 = G__26949;
chunk__26028_26938 = G__26950;
count__26029_26939 = G__26951;
i__26030_26940 = G__26952;
continue;
} else {
var fld_26953 = cljs.core.first(seq__26027_26947__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26953," = ",fld_26953,";");


var G__26954 = cljs.core.next(seq__26027_26947__$1);
var G__26955 = null;
var G__26956 = (0);
var G__26957 = (0);
seq__26027_26937 = G__26954;
chunk__26028_26938 = G__26955;
count__26029_26939 = G__26956;
i__26030_26940 = G__26957;
continue;
}
} else {
}
}
break;
}

var seq__26031_26958 = cljs.core.seq(pmasks);
var chunk__26032_26959 = null;
var count__26033_26960 = (0);
var i__26034_26961 = (0);
while(true){
if((i__26034_26961 < count__26033_26960)){
var vec__26041_26962 = chunk__26032_26959.cljs$core$IIndexed$_nth$arity$2(null,i__26034_26961);
var pno_26963 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26041_26962,(0),null);
var pmask_26964 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26041_26962,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26963,"$ = ",pmask_26964,";");


var G__26965 = seq__26031_26958;
var G__26966 = chunk__26032_26959;
var G__26967 = count__26033_26960;
var G__26968 = (i__26034_26961 + (1));
seq__26031_26958 = G__26965;
chunk__26032_26959 = G__26966;
count__26033_26960 = G__26967;
i__26034_26961 = G__26968;
continue;
} else {
var temp__5825__auto___26969 = cljs.core.seq(seq__26031_26958);
if(temp__5825__auto___26969){
var seq__26031_26970__$1 = temp__5825__auto___26969;
if(cljs.core.chunked_seq_QMARK_(seq__26031_26970__$1)){
var c__5694__auto___26971 = cljs.core.chunk_first(seq__26031_26970__$1);
var G__26972 = cljs.core.chunk_rest(seq__26031_26970__$1);
var G__26973 = c__5694__auto___26971;
var G__26974 = cljs.core.count(c__5694__auto___26971);
var G__26975 = (0);
seq__26031_26958 = G__26972;
chunk__26032_26959 = G__26973;
count__26033_26960 = G__26974;
i__26034_26961 = G__26975;
continue;
} else {
var vec__26045_26976 = cljs.core.first(seq__26031_26970__$1);
var pno_26977 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26045_26976,(0),null);
var pmask_26978 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26045_26976,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26977,"$ = ",pmask_26978,";");


var G__26979 = cljs.core.next(seq__26031_26970__$1);
var G__26980 = null;
var G__26981 = (0);
var G__26982 = (0);
seq__26031_26958 = G__26979;
chunk__26032_26959 = G__26980;
count__26033_26960 = G__26981;
i__26034_26961 = G__26982;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26048){
var map__26049 = p__26048;
var map__26049__$1 = cljs.core.__destructure_map(map__26049);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__26057 = cljs.core.seq(table);
var chunk__26058 = null;
var count__26059 = (0);
var i__26060 = (0);
while(true){
if((i__26060 < count__26059)){
var vec__26067 = chunk__26058.cljs$core$IIndexed$_nth$arity$2(null,i__26060);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26067,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26067,(1),null);
var ns_26983 = cljs.core.namespace(sym);
var name_26984 = cljs.core.name(sym);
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


var G__26985 = seq__26057;
var G__26986 = chunk__26058;
var G__26987 = count__26059;
var G__26988 = (i__26060 + (1));
seq__26057 = G__26985;
chunk__26058 = G__26986;
count__26059 = G__26987;
i__26060 = G__26988;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26057);
if(temp__5825__auto__){
var seq__26057__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26057__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26057__$1);
var G__26989 = cljs.core.chunk_rest(seq__26057__$1);
var G__26990 = c__5694__auto__;
var G__26991 = cljs.core.count(c__5694__auto__);
var G__26992 = (0);
seq__26057 = G__26989;
chunk__26058 = G__26990;
count__26059 = G__26991;
i__26060 = G__26992;
continue;
} else {
var vec__26078 = cljs.core.first(seq__26057__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26078,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26078,(1),null);
var ns_26993 = cljs.core.namespace(sym);
var name_26994 = cljs.core.name(sym);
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


var G__26995 = cljs.core.next(seq__26057__$1);
var G__26996 = null;
var G__26997 = (0);
var G__26998 = (0);
seq__26057 = G__26995;
chunk__26058 = G__26996;
count__26059 = G__26997;
i__26060 = G__26998;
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
var G__26082 = arguments.length;
switch (G__26082) {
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
var k_27000 = cljs.core.first(ks);
var vec__26084_27001 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27000);
var top_27002 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26084_27001,(0),null);
var prefix_SINGLEQUOTE__27003 = vec__26084_27001;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27000)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27003) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27002)) || (cljs.core.contains_QMARK_(known_externs,top_27002)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27003)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27002);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27003)),";");
}
} else {
}

var m_27004 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27000);
if(cljs.core.empty_QMARK_(m_27004)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27003,m_27004,top_level,known_externs);
}

var G__27005 = cljs.core.next(ks);
ks = G__27005;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

