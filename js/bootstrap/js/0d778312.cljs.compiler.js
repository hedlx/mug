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
var G__26053 = (d__$2 + (1));
var G__26054 = shadow__$1;
d__$1 = G__26053;
G__25239__$1 = G__26054;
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
var G__25298 = cp;
switch (G__25298) {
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
var seq__25299_26065 = cljs.core.seq(s);
var chunk__25300_26066 = null;
var count__25301_26067 = (0);
var i__25302_26068 = (0);
while(true){
if((i__25302_26068 < count__25301_26067)){
var c_26072 = chunk__25300_26066.cljs$core$IIndexed$_nth$arity$2(null,i__25302_26068);
sb.append(cljs.compiler.escape_char(c_26072));


var G__26073 = seq__25299_26065;
var G__26074 = chunk__25300_26066;
var G__26075 = count__25301_26067;
var G__26076 = (i__25302_26068 + (1));
seq__25299_26065 = G__26073;
chunk__25300_26066 = G__26074;
count__25301_26067 = G__26075;
i__25302_26068 = G__26076;
continue;
} else {
var temp__5825__auto___26077 = cljs.core.seq(seq__25299_26065);
if(temp__5825__auto___26077){
var seq__25299_26078__$1 = temp__5825__auto___26077;
if(cljs.core.chunked_seq_QMARK_(seq__25299_26078__$1)){
var c__5694__auto___26079 = cljs.core.chunk_first(seq__25299_26078__$1);
var G__26080 = cljs.core.chunk_rest(seq__25299_26078__$1);
var G__26081 = c__5694__auto___26079;
var G__26082 = cljs.core.count(c__5694__auto___26079);
var G__26083 = (0);
seq__25299_26065 = G__26080;
chunk__25300_26066 = G__26081;
count__25301_26067 = G__26082;
i__25302_26068 = G__26083;
continue;
} else {
var c_26084 = cljs.core.first(seq__25299_26078__$1);
sb.append(cljs.compiler.escape_char(c_26084));


var G__26085 = cljs.core.next(seq__25299_26078__$1);
var G__26086 = null;
var G__26087 = (0);
var G__26088 = (0);
seq__25299_26065 = G__26085;
chunk__25300_26066 = G__26086;
count__25301_26067 = G__26087;
i__25302_26068 = G__26088;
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
var map__25307_26096 = ast;
var map__25307_26097__$1 = cljs.core.__destructure_map(map__25307_26096);
var env_26098 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25307_26097__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26098))){
var map__25308_26099 = env_26098;
var map__25308_26100__$1 = cljs.core.__destructure_map(map__25308_26099);
var line_26101 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25308_26100__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26102 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25308_26100__$1,new cljs.core.Keyword(null,"column","column",2078222095));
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26101 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26102)?(column_26102 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var len__5897__auto___26104 = arguments.length;
var i__5898__auto___26105 = (0);
while(true){
if((i__5898__auto___26105 < len__5897__auto___26104)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26105]));

var G__26106 = (i__5898__auto___26105 + (1));
i__5898__auto___26105 = G__26106;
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
var s_26107 = (function (){var G__25322 = a;
if((!(typeof a === 'string'))){
return G__25322.toString();
} else {
return G__25322;
}
})();
var temp__5829__auto___26108 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26108 == null)){
} else {
var sm_data_26109 = temp__5829__auto___26108;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26109,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25312_SHARP_){
return (p1__25312_SHARP_ + s_26107.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26107], 0));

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

var seq__25326 = cljs.core.seq(xs);
var chunk__25327 = null;
var count__25328 = (0);
var i__25329 = (0);
while(true){
if((i__25329 < count__25328)){
var x = chunk__25327.cljs$core$IIndexed$_nth$arity$2(null,i__25329);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26113 = seq__25326;
var G__26114 = chunk__25327;
var G__26115 = count__25328;
var G__26116 = (i__25329 + (1));
seq__25326 = G__26113;
chunk__25327 = G__26114;
count__25328 = G__26115;
i__25329 = G__26116;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25326);
if(temp__5825__auto__){
var seq__25326__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25326__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25326__$1);
var G__26117 = cljs.core.chunk_rest(seq__25326__$1);
var G__26118 = c__5694__auto__;
var G__26119 = cljs.core.count(c__5694__auto__);
var G__26120 = (0);
seq__25326 = G__26117;
chunk__25327 = G__26118;
count__25328 = G__26119;
i__25329 = G__26120;
continue;
} else {
var x = cljs.core.first(seq__25326__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26121 = cljs.core.next(seq__25326__$1);
var G__26122 = null;
var G__26123 = (0);
var G__26124 = (0);
seq__25326 = G__26121;
chunk__25327 = G__26122;
count__25328 = G__26123;
i__25329 = G__26124;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25332){
var map__25333 = p__25332;
var map__25333__$1 = cljs.core.__destructure_map(map__25333);
var m = map__25333__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25333__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25341 = arguments.length;
switch (G__25341) {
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
var len__5897__auto___26139 = arguments.length;
var i__5898__auto___26140 = (0);
while(true){
if((i__5898__auto___26140 < len__5897__auto___26139)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26140]));

var G__26141 = (i__5898__auto___26140 + (1));
i__5898__auto___26140 = G__26141;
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

var seq__25357_26142 = cljs.core.seq(xs);
var chunk__25358_26143 = null;
var count__25359_26144 = (0);
var i__25360_26145 = (0);
while(true){
if((i__25360_26145 < count__25359_26144)){
var x_26146 = chunk__25358_26143.cljs$core$IIndexed$_nth$arity$2(null,i__25360_26145);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26146);


var G__26147 = seq__25357_26142;
var G__26148 = chunk__25358_26143;
var G__26149 = count__25359_26144;
var G__26150 = (i__25360_26145 + (1));
seq__25357_26142 = G__26147;
chunk__25358_26143 = G__26148;
count__25359_26144 = G__26149;
i__25360_26145 = G__26150;
continue;
} else {
var temp__5825__auto___26151 = cljs.core.seq(seq__25357_26142);
if(temp__5825__auto___26151){
var seq__25357_26152__$1 = temp__5825__auto___26151;
if(cljs.core.chunked_seq_QMARK_(seq__25357_26152__$1)){
var c__5694__auto___26153 = cljs.core.chunk_first(seq__25357_26152__$1);
var G__26154 = cljs.core.chunk_rest(seq__25357_26152__$1);
var G__26155 = c__5694__auto___26153;
var G__26156 = cljs.core.count(c__5694__auto___26153);
var G__26157 = (0);
seq__25357_26142 = G__26154;
chunk__25358_26143 = G__26155;
count__25359_26144 = G__26156;
i__25360_26145 = G__26157;
continue;
} else {
var x_26158 = cljs.core.first(seq__25357_26152__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26158);


var G__26159 = cljs.core.next(seq__25357_26152__$1);
var G__26160 = null;
var G__26161 = (0);
var G__26162 = (0);
seq__25357_26142 = G__26159;
chunk__25358_26143 = G__26160;
count__25359_26144 = G__26161;
i__25360_26145 = G__26162;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25335){
var G__25336 = cljs.core.first(seq25335);
var seq25335__$1 = cljs.core.next(seq25335);
var G__25337 = cljs.core.first(seq25335__$1);
var seq25335__$2 = cljs.core.next(seq25335__$1);
var G__25338 = cljs.core.first(seq25335__$2);
var seq25335__$3 = cljs.core.next(seq25335__$2);
var G__25339 = cljs.core.first(seq25335__$3);
var seq25335__$4 = cljs.core.next(seq25335__$3);
var G__25340 = cljs.core.first(seq25335__$4);
var seq25335__$5 = cljs.core.next(seq25335__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25336,G__25337,G__25338,G__25339,G__25340,seq25335__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25361_26163 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25362_26164 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25363_26165 = true;
var _STAR_print_fn_STAR__temp_val__25364_26166 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25363_26165);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25364_26166);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25362_26164);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25361_26163);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25366 = cljs.core.get_global_hierarchy;
return (fexpr__25366.cljs$core$IFn$_invoke$arity$0 ? fexpr__25366.cljs$core$IFn$_invoke$arity$0() : fexpr__25366.call(null));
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
var vec__25368 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25368,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25368,(1),null);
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
var G__25380 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25381 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25380,G__25381) : cljs.compiler.emit_with_meta.call(null,G__25380,G__25381));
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
var vec__25382 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25382,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25382,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25382,(2),null);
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
var G__25390 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25390) : x.call(null,G__25390));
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
var G__25391 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25391) : x.call(null,G__25391));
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
var G__25400 = items;
var G__25401 = (function (p1__25396_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25396_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25400,G__25401) : cljs.compiler.emit_js_object.call(null,G__25400,G__25401));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25403){
var map__25405 = p__25403;
var map__25405__$1 = cljs.core.__destructure_map(map__25405);
var ast = map__25405__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25405__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25405__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25405__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25406 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25406__$1 = cljs.core.__destructure_map(map__25406);
var cenv = map__25406__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25406__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25407 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25408 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25408) : cljs.compiler.es5_GT__EQ_.call(null,G__25408));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25407,cljs.analyzer.es5_allowed);
} else {
return G__25407;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25409 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25409,reserved);
} else {
return G__25409;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25410_26196 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25410_26197__$1 = (((G__25410_26196 instanceof cljs.core.Keyword))?G__25410_26196.fqn:null);
switch (G__25410_26197__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25413){
var map__25414 = p__25413;
var map__25414__$1 = cljs.core.__destructure_map(map__25414);
var arg = map__25414__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25414__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25414__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25414__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25414__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25415 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25415__$1 = cljs.core.__destructure_map(map__25415);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25415__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25416){
var map__25417 = p__25416;
var map__25417__$1 = cljs.core.__destructure_map(map__25417);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25417__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25417__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25417__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25428_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25428_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25429 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25429) : comma_sep.call(null,G__25429));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25430 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25430) : comma_sep.call(null,G__25430));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25431 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25431) : comma_sep.call(null,G__25431));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25449){
var map__25450 = p__25449;
var map__25450__$1 = cljs.core.__destructure_map(map__25450);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25450__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25450__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25450__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25450__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26210 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25448_SHARP_){
return ((typeof p1__25448_SHARP_ === 'string') || ((p1__25448_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26210)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26210),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25451){
var map__25452 = p__25451;
var map__25452__$1 = cljs.core.__destructure_map(map__25452);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25452__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25452__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25453_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25453_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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

var temp__5825__auto___26233 = cljs.core.seq(items);
if(temp__5825__auto___26233){
var items_26234__$1 = temp__5825__auto___26233;
var vec__25462_26235 = items_26234__$1;
var seq__25463_26236 = cljs.core.seq(vec__25462_26235);
var first__25464_26237 = cljs.core.first(seq__25463_26236);
var seq__25463_26238__$1 = cljs.core.next(seq__25463_26236);
var vec__25465_26239 = first__25464_26237;
var k_26240 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26239,(0),null);
var v_26241 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26239,(1),null);
var r_26242 = seq__25463_26238__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26240),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26241) : emit_js_object_val.call(null,v_26241)));

var seq__25468_26243 = cljs.core.seq(r_26242);
var chunk__25469_26244 = null;
var count__25470_26245 = (0);
var i__25471_26246 = (0);
while(true){
if((i__25471_26246 < count__25470_26245)){
var vec__25478_26247 = chunk__25469_26244.cljs$core$IIndexed$_nth$arity$2(null,i__25471_26246);
var k_26248__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25478_26247,(0),null);
var v_26249__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25478_26247,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26248__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26249__$1) : emit_js_object_val.call(null,v_26249__$1)));


var G__26250 = seq__25468_26243;
var G__26251 = chunk__25469_26244;
var G__26252 = count__25470_26245;
var G__26253 = (i__25471_26246 + (1));
seq__25468_26243 = G__26250;
chunk__25469_26244 = G__26251;
count__25470_26245 = G__26252;
i__25471_26246 = G__26253;
continue;
} else {
var temp__5825__auto___26254__$1 = cljs.core.seq(seq__25468_26243);
if(temp__5825__auto___26254__$1){
var seq__25468_26255__$1 = temp__5825__auto___26254__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25468_26255__$1)){
var c__5694__auto___26256 = cljs.core.chunk_first(seq__25468_26255__$1);
var G__26257 = cljs.core.chunk_rest(seq__25468_26255__$1);
var G__26258 = c__5694__auto___26256;
var G__26259 = cljs.core.count(c__5694__auto___26256);
var G__26260 = (0);
seq__25468_26243 = G__26257;
chunk__25469_26244 = G__26258;
count__25470_26245 = G__26259;
i__25471_26246 = G__26260;
continue;
} else {
var vec__25481_26261 = cljs.core.first(seq__25468_26255__$1);
var k_26262__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25481_26261,(0),null);
var v_26263__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25481_26261,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26262__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26263__$1) : emit_js_object_val.call(null,v_26263__$1)));


var G__26264 = cljs.core.next(seq__25468_26255__$1);
var G__26265 = null;
var G__26266 = (0);
var G__26267 = (0);
seq__25468_26243 = G__26264;
chunk__25469_26244 = G__26265;
count__25470_26245 = G__26266;
i__25471_26246 = G__26267;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25484){
var map__25485 = p__25484;
var map__25485__$1 = cljs.core.__destructure_map(map__25485);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25485__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25485__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25485__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25486){
var map__25487 = p__25486;
var map__25487__$1 = cljs.core.__destructure_map(map__25487);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25487__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25487__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25488){
var map__25489 = p__25488;
var map__25489__$1 = cljs.core.__destructure_map(map__25489);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25489__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25490){
var map__25491 = p__25490;
var map__25491__$1 = cljs.core.__destructure_map(map__25491);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25491__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25491__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25492 = cljs.analyzer.unwrap_quote(expr);
var map__25492__$1 = cljs.core.__destructure_map(map__25492);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25492__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25492__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25492__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25493 = cljs.analyzer.unwrap_quote(expr);
var map__25493__$1 = cljs.core.__destructure_map(map__25493);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25495 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25494 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25494.cljs$core$IFn$_invoke$arity$1 ? fexpr__25494.cljs$core$IFn$_invoke$arity$1(G__25495) : fexpr__25494.call(null,G__25495));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25496){
var map__25497 = p__25496;
var map__25497__$1 = cljs.core.__destructure_map(map__25497);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25497__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25497__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25497__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25497__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25497__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25498){
var map__25499 = p__25498;
var map__25499__$1 = cljs.core.__destructure_map(map__25499);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25499__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25500){
var map__25501 = p__25500;
var map__25501__$1 = cljs.core.__destructure_map(map__25501);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25501__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25502){
var map__25503 = p__25502;
var map__25503__$1 = cljs.core.__destructure_map(map__25503);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25503__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25503__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25503__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25503__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25504_26284 = cljs.core.seq(nodes);
var chunk__25505_26285 = null;
var count__25506_26286 = (0);
var i__25507_26287 = (0);
while(true){
if((i__25507_26287 < count__25506_26286)){
var map__25528_26288 = chunk__25505_26285.cljs$core$IIndexed$_nth$arity$2(null,i__25507_26287);
var map__25528_26289__$1 = cljs.core.__destructure_map(map__25528_26288);
var ts_26290 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25528_26289__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25529_26291 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25528_26289__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25529_26292__$1 = cljs.core.__destructure_map(map__25529_26291);
var then_26293 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25529_26292__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25530_26294 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26290));
var chunk__25531_26295 = null;
var count__25532_26296 = (0);
var i__25533_26297 = (0);
while(true){
if((i__25533_26297 < count__25532_26296)){
var test_26298 = chunk__25531_26295.cljs$core$IIndexed$_nth$arity$2(null,i__25533_26297);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26298,":");


var G__26299 = seq__25530_26294;
var G__26300 = chunk__25531_26295;
var G__26301 = count__25532_26296;
var G__26302 = (i__25533_26297 + (1));
seq__25530_26294 = G__26299;
chunk__25531_26295 = G__26300;
count__25532_26296 = G__26301;
i__25533_26297 = G__26302;
continue;
} else {
var temp__5825__auto___26303 = cljs.core.seq(seq__25530_26294);
if(temp__5825__auto___26303){
var seq__25530_26304__$1 = temp__5825__auto___26303;
if(cljs.core.chunked_seq_QMARK_(seq__25530_26304__$1)){
var c__5694__auto___26305 = cljs.core.chunk_first(seq__25530_26304__$1);
var G__26306 = cljs.core.chunk_rest(seq__25530_26304__$1);
var G__26307 = c__5694__auto___26305;
var G__26308 = cljs.core.count(c__5694__auto___26305);
var G__26309 = (0);
seq__25530_26294 = G__26306;
chunk__25531_26295 = G__26307;
count__25532_26296 = G__26308;
i__25533_26297 = G__26309;
continue;
} else {
var test_26310 = cljs.core.first(seq__25530_26304__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26310,":");


var G__26311 = cljs.core.next(seq__25530_26304__$1);
var G__26312 = null;
var G__26313 = (0);
var G__26314 = (0);
seq__25530_26294 = G__26311;
chunk__25531_26295 = G__26312;
count__25532_26296 = G__26313;
i__25533_26297 = G__26314;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26293);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26293);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26318 = seq__25504_26284;
var G__26319 = chunk__25505_26285;
var G__26320 = count__25506_26286;
var G__26321 = (i__25507_26287 + (1));
seq__25504_26284 = G__26318;
chunk__25505_26285 = G__26319;
count__25506_26286 = G__26320;
i__25507_26287 = G__26321;
continue;
} else {
var temp__5825__auto___26322 = cljs.core.seq(seq__25504_26284);
if(temp__5825__auto___26322){
var seq__25504_26323__$1 = temp__5825__auto___26322;
if(cljs.core.chunked_seq_QMARK_(seq__25504_26323__$1)){
var c__5694__auto___26324 = cljs.core.chunk_first(seq__25504_26323__$1);
var G__26325 = cljs.core.chunk_rest(seq__25504_26323__$1);
var G__26326 = c__5694__auto___26324;
var G__26327 = cljs.core.count(c__5694__auto___26324);
var G__26328 = (0);
seq__25504_26284 = G__26325;
chunk__25505_26285 = G__26326;
count__25506_26286 = G__26327;
i__25507_26287 = G__26328;
continue;
} else {
var map__25534_26329 = cljs.core.first(seq__25504_26323__$1);
var map__25534_26330__$1 = cljs.core.__destructure_map(map__25534_26329);
var ts_26331 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25534_26330__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25535_26332 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25534_26330__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25535_26333__$1 = cljs.core.__destructure_map(map__25535_26332);
var then_26334 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25535_26333__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25536_26335 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26331));
var chunk__25537_26336 = null;
var count__25538_26337 = (0);
var i__25539_26338 = (0);
while(true){
if((i__25539_26338 < count__25538_26337)){
var test_26339 = chunk__25537_26336.cljs$core$IIndexed$_nth$arity$2(null,i__25539_26338);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26339,":");


var G__26340 = seq__25536_26335;
var G__26341 = chunk__25537_26336;
var G__26342 = count__25538_26337;
var G__26343 = (i__25539_26338 + (1));
seq__25536_26335 = G__26340;
chunk__25537_26336 = G__26341;
count__25538_26337 = G__26342;
i__25539_26338 = G__26343;
continue;
} else {
var temp__5825__auto___26344__$1 = cljs.core.seq(seq__25536_26335);
if(temp__5825__auto___26344__$1){
var seq__25536_26345__$1 = temp__5825__auto___26344__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25536_26345__$1)){
var c__5694__auto___26346 = cljs.core.chunk_first(seq__25536_26345__$1);
var G__26347 = cljs.core.chunk_rest(seq__25536_26345__$1);
var G__26348 = c__5694__auto___26346;
var G__26349 = cljs.core.count(c__5694__auto___26346);
var G__26350 = (0);
seq__25536_26335 = G__26347;
chunk__25537_26336 = G__26348;
count__25538_26337 = G__26349;
i__25539_26338 = G__26350;
continue;
} else {
var test_26351 = cljs.core.first(seq__25536_26345__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26351,":");


var G__26352 = cljs.core.next(seq__25536_26345__$1);
var G__26353 = null;
var G__26354 = (0);
var G__26355 = (0);
seq__25536_26335 = G__26352;
chunk__25537_26336 = G__26353;
count__25538_26337 = G__26354;
i__25539_26338 = G__26355;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26334);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26334);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26357 = cljs.core.next(seq__25504_26323__$1);
var G__26358 = null;
var G__26359 = (0);
var G__26360 = (0);
seq__25504_26284 = G__26357;
chunk__25505_26285 = G__26358;
count__25506_26286 = G__26359;
i__25507_26287 = G__26360;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25542){
var map__25543 = p__25542;
var map__25543__$1 = cljs.core.__destructure_map(map__25543);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25543__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25543__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25545 = env;
var G__25546 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25545,G__25546) : cljs.compiler.resolve_type.call(null,G__25545,G__25546));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25547 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25547,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25547,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25544_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25544_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25544_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25554 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25554)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25554;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25555 = env;
var G__25556 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25555,G__25556) : cljs.compiler.resolve_type.call(null,G__25555,G__25556));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25557_SHARP_){
return cljs.compiler.resolve_type(env,p1__25557_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25558 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25559 = cljs.core.seq(vec__25558);
var first__25560 = cljs.core.first(seq__25559);
var seq__25559__$1 = cljs.core.next(seq__25559);
var p = first__25560;
var first__25560__$1 = cljs.core.first(seq__25559__$1);
var seq__25559__$2 = cljs.core.next(seq__25559__$1);
var ts = first__25560__$1;
var first__25560__$2 = cljs.core.first(seq__25559__$2);
var seq__25559__$3 = cljs.core.next(seq__25559__$2);
var n = first__25560__$2;
var xs = seq__25559__$3;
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
var vec__25563 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25564 = cljs.core.seq(vec__25563);
var first__25565 = cljs.core.first(seq__25564);
var seq__25564__$1 = cljs.core.next(seq__25564);
var p = first__25565;
var first__25565__$1 = cljs.core.first(seq__25564__$1);
var seq__25564__$2 = cljs.core.next(seq__25564__$1);
var ts = first__25565__$1;
var xs = seq__25564__$2;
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
var G__25567 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25566 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25566.cljs$core$IFn$_invoke$arity$1 ? fexpr__25566.cljs$core$IFn$_invoke$arity$1(G__25567) : fexpr__25566.call(null,G__25567));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25570 = arguments.length;
switch (G__25570) {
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
var vec__25578 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25568_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25568_SHARP_);
} else {
return p1__25568_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25579 = cljs.core.seq(vec__25578);
var first__25580 = cljs.core.first(seq__25579);
var seq__25579__$1 = cljs.core.next(seq__25579);
var x = first__25580;
var ys = seq__25579__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25581 = cljs.core.seq(ys);
var chunk__25582 = null;
var count__25583 = (0);
var i__25584 = (0);
while(true){
if((i__25584 < count__25583)){
var next_line = chunk__25582.cljs$core$IIndexed$_nth$arity$2(null,i__25584);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26390 = seq__25581;
var G__26391 = chunk__25582;
var G__26392 = count__25583;
var G__26393 = (i__25584 + (1));
seq__25581 = G__26390;
chunk__25582 = G__26391;
count__25583 = G__26392;
i__25584 = G__26393;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25581);
if(temp__5825__auto__){
var seq__25581__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25581__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25581__$1);
var G__26394 = cljs.core.chunk_rest(seq__25581__$1);
var G__26395 = c__5694__auto__;
var G__26396 = cljs.core.count(c__5694__auto__);
var G__26397 = (0);
seq__25581 = G__26394;
chunk__25582 = G__26395;
count__25583 = G__26396;
i__25584 = G__26397;
continue;
} else {
var next_line = cljs.core.first(seq__25581__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26398 = cljs.core.next(seq__25581__$1);
var G__26399 = null;
var G__26400 = (0);
var G__26401 = (0);
seq__25581 = G__26398;
chunk__25582 = G__26399;
count__25583 = G__26400;
i__25584 = G__26401;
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

var seq__25585_26402 = cljs.core.seq(docs__$2);
var chunk__25586_26403 = null;
var count__25587_26404 = (0);
var i__25588_26405 = (0);
while(true){
if((i__25588_26405 < count__25587_26404)){
var e_26406 = chunk__25586_26403.cljs$core$IIndexed$_nth$arity$2(null,i__25588_26405);
if(cljs.core.truth_(e_26406)){
print_comment_lines(e_26406);
} else {
}


var G__26407 = seq__25585_26402;
var G__26408 = chunk__25586_26403;
var G__26409 = count__25587_26404;
var G__26410 = (i__25588_26405 + (1));
seq__25585_26402 = G__26407;
chunk__25586_26403 = G__26408;
count__25587_26404 = G__26409;
i__25588_26405 = G__26410;
continue;
} else {
var temp__5825__auto___26411 = cljs.core.seq(seq__25585_26402);
if(temp__5825__auto___26411){
var seq__25585_26412__$1 = temp__5825__auto___26411;
if(cljs.core.chunked_seq_QMARK_(seq__25585_26412__$1)){
var c__5694__auto___26413 = cljs.core.chunk_first(seq__25585_26412__$1);
var G__26414 = cljs.core.chunk_rest(seq__25585_26412__$1);
var G__26415 = c__5694__auto___26413;
var G__26416 = cljs.core.count(c__5694__auto___26413);
var G__26417 = (0);
seq__25585_26402 = G__26414;
chunk__25586_26403 = G__26415;
count__25587_26404 = G__26416;
i__25588_26405 = G__26417;
continue;
} else {
var e_26418 = cljs.core.first(seq__25585_26412__$1);
if(cljs.core.truth_(e_26418)){
print_comment_lines(e_26418);
} else {
}


var G__26419 = cljs.core.next(seq__25585_26412__$1);
var G__26420 = null;
var G__26421 = (0);
var G__26422 = (0);
seq__25585_26402 = G__26419;
chunk__25586_26403 = G__26420;
count__25587_26404 = G__26421;
i__25588_26405 = G__26422;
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
var and__5160__auto__ = cljs.core.some((function (p1__25590_SHARP_){
return goog.string.startsWith(p1__25590_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25594){
var map__25595 = p__25594;
var map__25595__$1 = cljs.core.__destructure_map(map__25595);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25596){
var map__25597 = p__25596;
var map__25597__$1 = cljs.core.__destructure_map(map__25597);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25597__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25597__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25597__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25598_26424 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25599_26425 = null;
var count__25600_26426 = (0);
var i__25601_26427 = (0);
while(true){
if((i__25601_26427 < count__25600_26426)){
var vec__25608_26437 = chunk__25599_26425.cljs$core$IIndexed$_nth$arity$2(null,i__25601_26427);
var i_26438 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25608_26437,(0),null);
var param_26439 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25608_26437,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26439);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26440 = seq__25598_26424;
var G__26441 = chunk__25599_26425;
var G__26442 = count__25600_26426;
var G__26443 = (i__25601_26427 + (1));
seq__25598_26424 = G__26440;
chunk__25599_26425 = G__26441;
count__25600_26426 = G__26442;
i__25601_26427 = G__26443;
continue;
} else {
var temp__5825__auto___26444 = cljs.core.seq(seq__25598_26424);
if(temp__5825__auto___26444){
var seq__25598_26445__$1 = temp__5825__auto___26444;
if(cljs.core.chunked_seq_QMARK_(seq__25598_26445__$1)){
var c__5694__auto___26446 = cljs.core.chunk_first(seq__25598_26445__$1);
var G__26447 = cljs.core.chunk_rest(seq__25598_26445__$1);
var G__26448 = c__5694__auto___26446;
var G__26449 = cljs.core.count(c__5694__auto___26446);
var G__26450 = (0);
seq__25598_26424 = G__26447;
chunk__25599_26425 = G__26448;
count__25600_26426 = G__26449;
i__25601_26427 = G__26450;
continue;
} else {
var vec__25611_26451 = cljs.core.first(seq__25598_26445__$1);
var i_26452 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25611_26451,(0),null);
var param_26453 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25611_26451,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26453);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26454 = cljs.core.next(seq__25598_26445__$1);
var G__26455 = null;
var G__26456 = (0);
var G__26457 = (0);
seq__25598_26424 = G__26454;
chunk__25599_26425 = G__26455;
count__25600_26426 = G__26456;
i__25601_26427 = G__26457;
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

var seq__25614_26458 = cljs.core.seq(params);
var chunk__25615_26459 = null;
var count__25616_26460 = (0);
var i__25617_26461 = (0);
while(true){
if((i__25617_26461 < count__25616_26460)){
var param_26462 = chunk__25615_26459.cljs$core$IIndexed$_nth$arity$2(null,i__25617_26461);
cljs.compiler.emit(param_26462);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26462,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26463 = seq__25614_26458;
var G__26464 = chunk__25615_26459;
var G__26465 = count__25616_26460;
var G__26466 = (i__25617_26461 + (1));
seq__25614_26458 = G__26463;
chunk__25615_26459 = G__26464;
count__25616_26460 = G__26465;
i__25617_26461 = G__26466;
continue;
} else {
var temp__5825__auto___26467 = cljs.core.seq(seq__25614_26458);
if(temp__5825__auto___26467){
var seq__25614_26468__$1 = temp__5825__auto___26467;
if(cljs.core.chunked_seq_QMARK_(seq__25614_26468__$1)){
var c__5694__auto___26469 = cljs.core.chunk_first(seq__25614_26468__$1);
var G__26470 = cljs.core.chunk_rest(seq__25614_26468__$1);
var G__26471 = c__5694__auto___26469;
var G__26472 = cljs.core.count(c__5694__auto___26469);
var G__26473 = (0);
seq__25614_26458 = G__26470;
chunk__25615_26459 = G__26471;
count__25616_26460 = G__26472;
i__25617_26461 = G__26473;
continue;
} else {
var param_26474 = cljs.core.first(seq__25614_26468__$1);
cljs.compiler.emit(param_26474);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26474,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26475 = cljs.core.next(seq__25614_26468__$1);
var G__26476 = null;
var G__26477 = (0);
var G__26478 = (0);
seq__25614_26458 = G__26475;
chunk__25615_26459 = G__26476;
count__25616_26460 = G__26477;
i__25617_26461 = G__26478;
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

var seq__25618_26479 = cljs.core.seq(params);
var chunk__25619_26480 = null;
var count__25620_26481 = (0);
var i__25621_26482 = (0);
while(true){
if((i__25621_26482 < count__25620_26481)){
var param_26483 = chunk__25619_26480.cljs$core$IIndexed$_nth$arity$2(null,i__25621_26482);
cljs.compiler.emit(param_26483);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26483,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26484 = seq__25618_26479;
var G__26485 = chunk__25619_26480;
var G__26486 = count__25620_26481;
var G__26487 = (i__25621_26482 + (1));
seq__25618_26479 = G__26484;
chunk__25619_26480 = G__26485;
count__25620_26481 = G__26486;
i__25621_26482 = G__26487;
continue;
} else {
var temp__5825__auto___26488 = cljs.core.seq(seq__25618_26479);
if(temp__5825__auto___26488){
var seq__25618_26489__$1 = temp__5825__auto___26488;
if(cljs.core.chunked_seq_QMARK_(seq__25618_26489__$1)){
var c__5694__auto___26490 = cljs.core.chunk_first(seq__25618_26489__$1);
var G__26491 = cljs.core.chunk_rest(seq__25618_26489__$1);
var G__26492 = c__5694__auto___26490;
var G__26493 = cljs.core.count(c__5694__auto___26490);
var G__26494 = (0);
seq__25618_26479 = G__26491;
chunk__25619_26480 = G__26492;
count__25620_26481 = G__26493;
i__25621_26482 = G__26494;
continue;
} else {
var param_26496 = cljs.core.first(seq__25618_26489__$1);
cljs.compiler.emit(param_26496);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26496,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26497 = cljs.core.next(seq__25618_26489__$1);
var G__26498 = null;
var G__26499 = (0);
var G__26500 = (0);
seq__25618_26479 = G__26497;
chunk__25619_26480 = G__26498;
count__25620_26481 = G__26499;
i__25621_26482 = G__26500;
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
var seq__25625 = cljs.core.seq(params);
var chunk__25626 = null;
var count__25627 = (0);
var i__25628 = (0);
while(true){
if((i__25628 < count__25627)){
var param = chunk__25626.cljs$core$IIndexed$_nth$arity$2(null,i__25628);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26505 = seq__25625;
var G__26506 = chunk__25626;
var G__26507 = count__25627;
var G__26508 = (i__25628 + (1));
seq__25625 = G__26505;
chunk__25626 = G__26506;
count__25627 = G__26507;
i__25628 = G__26508;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25625);
if(temp__5825__auto__){
var seq__25625__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25625__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25625__$1);
var G__26509 = cljs.core.chunk_rest(seq__25625__$1);
var G__26510 = c__5694__auto__;
var G__26511 = cljs.core.count(c__5694__auto__);
var G__26512 = (0);
seq__25625 = G__26509;
chunk__25626 = G__26510;
count__25627 = G__26511;
i__25628 = G__26512;
continue;
} else {
var param = cljs.core.first(seq__25625__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26513 = cljs.core.next(seq__25625__$1);
var G__26514 = null;
var G__26515 = (0);
var G__26516 = (0);
seq__25625 = G__26513;
chunk__25626 = G__26514;
count__25627 = G__26515;
i__25628 = G__26516;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25633){
var map__25634 = p__25633;
var map__25634__$1 = cljs.core.__destructure_map(map__25634);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25634__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25634__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25634__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25634__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25634__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25634__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25635){
var map__25636 = p__25635;
var map__25636__$1 = cljs.core.__destructure_map(map__25636);
var f = map__25636__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25636__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26517__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26518 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26517__$1);
var delegate_name_26519 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26518)+"__delegate");
var async_26520 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26519," = ",(cljs.core.truth_(async_26520)?"async ":null),"function (");

var seq__25637_26521 = cljs.core.seq(params);
var chunk__25638_26522 = null;
var count__25639_26523 = (0);
var i__25640_26524 = (0);
while(true){
if((i__25640_26524 < count__25639_26523)){
var param_26525 = chunk__25638_26522.cljs$core$IIndexed$_nth$arity$2(null,i__25640_26524);
cljs.compiler.emit(param_26525);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26525,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26526 = seq__25637_26521;
var G__26527 = chunk__25638_26522;
var G__26528 = count__25639_26523;
var G__26529 = (i__25640_26524 + (1));
seq__25637_26521 = G__26526;
chunk__25638_26522 = G__26527;
count__25639_26523 = G__26528;
i__25640_26524 = G__26529;
continue;
} else {
var temp__5825__auto___26530 = cljs.core.seq(seq__25637_26521);
if(temp__5825__auto___26530){
var seq__25637_26531__$1 = temp__5825__auto___26530;
if(cljs.core.chunked_seq_QMARK_(seq__25637_26531__$1)){
var c__5694__auto___26532 = cljs.core.chunk_first(seq__25637_26531__$1);
var G__26533 = cljs.core.chunk_rest(seq__25637_26531__$1);
var G__26534 = c__5694__auto___26532;
var G__26535 = cljs.core.count(c__5694__auto___26532);
var G__26536 = (0);
seq__25637_26521 = G__26533;
chunk__25638_26522 = G__26534;
count__25639_26523 = G__26535;
i__25640_26524 = G__26536;
continue;
} else {
var param_26537 = cljs.core.first(seq__25637_26531__$1);
cljs.compiler.emit(param_26537);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26537,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26538 = cljs.core.next(seq__25637_26531__$1);
var G__26539 = null;
var G__26540 = (0);
var G__26541 = (0);
seq__25637_26521 = G__26538;
chunk__25638_26522 = G__26539;
count__25639_26523 = G__26540;
i__25640_26524 = G__26541;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26518," = ",(cljs.core.truth_(async_26520)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26544 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26544,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26519,".call(this,");

var seq__25641_26545 = cljs.core.seq(params);
var chunk__25642_26546 = null;
var count__25643_26547 = (0);
var i__25644_26548 = (0);
while(true){
if((i__25644_26548 < count__25643_26547)){
var param_26549 = chunk__25642_26546.cljs$core$IIndexed$_nth$arity$2(null,i__25644_26548);
cljs.compiler.emit(param_26549);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26549,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26550 = seq__25641_26545;
var G__26551 = chunk__25642_26546;
var G__26552 = count__25643_26547;
var G__26553 = (i__25644_26548 + (1));
seq__25641_26545 = G__26550;
chunk__25642_26546 = G__26551;
count__25643_26547 = G__26552;
i__25644_26548 = G__26553;
continue;
} else {
var temp__5825__auto___26554 = cljs.core.seq(seq__25641_26545);
if(temp__5825__auto___26554){
var seq__25641_26555__$1 = temp__5825__auto___26554;
if(cljs.core.chunked_seq_QMARK_(seq__25641_26555__$1)){
var c__5694__auto___26556 = cljs.core.chunk_first(seq__25641_26555__$1);
var G__26557 = cljs.core.chunk_rest(seq__25641_26555__$1);
var G__26558 = c__5694__auto___26556;
var G__26559 = cljs.core.count(c__5694__auto___26556);
var G__26560 = (0);
seq__25641_26545 = G__26557;
chunk__25642_26546 = G__26558;
count__25643_26547 = G__26559;
i__25644_26548 = G__26560;
continue;
} else {
var param_26561 = cljs.core.first(seq__25641_26555__$1);
cljs.compiler.emit(param_26561);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26561,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26563 = cljs.core.next(seq__25641_26555__$1);
var G__26564 = null;
var G__26565 = (0);
var G__26566 = (0);
seq__25641_26545 = G__26563;
chunk__25642_26546 = G__26564;
count__25643_26547 = G__26565;
i__25644_26548 = G__26566;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26518,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26518,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26517__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26518,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26519,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26518,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25648){
var map__25649 = p__25648;
var map__25649__$1 = cljs.core.__destructure_map(map__25649);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25649__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25645_SHARP_){
var and__5160__auto__ = p1__25645_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25645_SHARP_));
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
var name_26567__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26568 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26567__$1);
var maxparams_26569 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26570 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26568)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26571 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25646_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25646_SHARP_)));
}),cljs.core.seq(mmap_26570));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26568," = null;");

var seq__25650_26572 = cljs.core.seq(ms_26571);
var chunk__25651_26573 = null;
var count__25652_26574 = (0);
var i__25653_26575 = (0);
while(true){
if((i__25653_26575 < count__25652_26574)){
var vec__25660_26576 = chunk__25651_26573.cljs$core$IIndexed$_nth$arity$2(null,i__25653_26575);
var n_26577 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25660_26576,(0),null);
var meth_26578 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25660_26576,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26577," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26578))){
cljs.compiler.emit_variadic_fn_method(meth_26578);
} else {
cljs.compiler.emit_fn_method(meth_26578);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26579 = seq__25650_26572;
var G__26580 = chunk__25651_26573;
var G__26581 = count__25652_26574;
var G__26582 = (i__25653_26575 + (1));
seq__25650_26572 = G__26579;
chunk__25651_26573 = G__26580;
count__25652_26574 = G__26581;
i__25653_26575 = G__26582;
continue;
} else {
var temp__5825__auto___26583 = cljs.core.seq(seq__25650_26572);
if(temp__5825__auto___26583){
var seq__25650_26584__$1 = temp__5825__auto___26583;
if(cljs.core.chunked_seq_QMARK_(seq__25650_26584__$1)){
var c__5694__auto___26585 = cljs.core.chunk_first(seq__25650_26584__$1);
var G__26586 = cljs.core.chunk_rest(seq__25650_26584__$1);
var G__26587 = c__5694__auto___26585;
var G__26588 = cljs.core.count(c__5694__auto___26585);
var G__26589 = (0);
seq__25650_26572 = G__26586;
chunk__25651_26573 = G__26587;
count__25652_26574 = G__26588;
i__25653_26575 = G__26589;
continue;
} else {
var vec__25663_26590 = cljs.core.first(seq__25650_26584__$1);
var n_26591 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25663_26590,(0),null);
var meth_26592 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25663_26590,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26591," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26592))){
cljs.compiler.emit_variadic_fn_method(meth_26592);
} else {
cljs.compiler.emit_fn_method(meth_26592);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26593 = cljs.core.next(seq__25650_26584__$1);
var G__26594 = null;
var G__26595 = (0);
var G__26596 = (0);
seq__25650_26572 = G__26593;
chunk__25651_26573 = G__26594;
count__25652_26574 = G__26595;
i__25653_26575 = G__26596;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26568," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26569),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26569)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26569));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25667_26597 = cljs.core.seq(ms_26571);
var chunk__25668_26598 = null;
var count__25669_26599 = (0);
var i__25670_26600 = (0);
while(true){
if((i__25670_26600 < count__25669_26599)){
var vec__25681_26601 = chunk__25668_26598.cljs$core$IIndexed$_nth$arity$2(null,i__25670_26600);
var n_26602 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25681_26601,(0),null);
var meth_26603 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25681_26601,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26603))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26604 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26604," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26605 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26604," = new cljs.core.IndexedSeq(",a_26605,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26602,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26569)),(((cljs.core.count(maxparams_26569) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26604,");"], 0));
} else {
var pcnt_26606 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26603));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26606,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26602,".call(this",(((pcnt_26606 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26606,maxparams_26569)),null,(1),null)),(2),null))),");");
}


var G__26607 = seq__25667_26597;
var G__26608 = chunk__25668_26598;
var G__26609 = count__25669_26599;
var G__26610 = (i__25670_26600 + (1));
seq__25667_26597 = G__26607;
chunk__25668_26598 = G__26608;
count__25669_26599 = G__26609;
i__25670_26600 = G__26610;
continue;
} else {
var temp__5825__auto___26611 = cljs.core.seq(seq__25667_26597);
if(temp__5825__auto___26611){
var seq__25667_26612__$1 = temp__5825__auto___26611;
if(cljs.core.chunked_seq_QMARK_(seq__25667_26612__$1)){
var c__5694__auto___26613 = cljs.core.chunk_first(seq__25667_26612__$1);
var G__26614 = cljs.core.chunk_rest(seq__25667_26612__$1);
var G__26615 = c__5694__auto___26613;
var G__26616 = cljs.core.count(c__5694__auto___26613);
var G__26617 = (0);
seq__25667_26597 = G__26614;
chunk__25668_26598 = G__26615;
count__25669_26599 = G__26616;
i__25670_26600 = G__26617;
continue;
} else {
var vec__25684_26618 = cljs.core.first(seq__25667_26612__$1);
var n_26619 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25684_26618,(0),null);
var meth_26620 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25684_26618,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26620))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26621 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26621," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26622 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26621," = new cljs.core.IndexedSeq(",a_26622,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26619,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26569)),(((cljs.core.count(maxparams_26569) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26621,");"], 0));
} else {
var pcnt_26623 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26620));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26623,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26619,".call(this",(((pcnt_26623 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26623,maxparams_26569)),null,(1),null)),(2),null))),");");
}


var G__26626 = cljs.core.next(seq__25667_26612__$1);
var G__26627 = null;
var G__26628 = (0);
var G__26629 = (0);
seq__25667_26597 = G__26626;
chunk__25668_26598 = G__26627;
count__25669_26599 = G__26628;
i__25670_26600 = G__26629;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26630 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26571)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26630,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26568,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26568,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25647_SHARP_){
var vec__25687 = p1__25647_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25687,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25687,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26571),".cljs$lang$applyTo;");
} else {
}

var seq__25690_26633 = cljs.core.seq(ms_26571);
var chunk__25691_26634 = null;
var count__25692_26635 = (0);
var i__25693_26636 = (0);
while(true){
if((i__25693_26636 < count__25692_26635)){
var vec__25700_26638 = chunk__25691_26634.cljs$core$IIndexed$_nth$arity$2(null,i__25693_26636);
var n_26639 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25700_26638,(0),null);
var meth_26640 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25700_26638,(1),null);
var c_26641 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26640));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26640))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26568,".cljs$core$IFn$_invoke$arity$variadic = ",n_26639,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26568,".cljs$core$IFn$_invoke$arity$",c_26641," = ",n_26639,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26642 = seq__25690_26633;
var G__26643 = chunk__25691_26634;
var G__26644 = count__25692_26635;
var G__26645 = (i__25693_26636 + (1));
seq__25690_26633 = G__26642;
chunk__25691_26634 = G__26643;
count__25692_26635 = G__26644;
i__25693_26636 = G__26645;
continue;
} else {
var temp__5825__auto___26646 = cljs.core.seq(seq__25690_26633);
if(temp__5825__auto___26646){
var seq__25690_26647__$1 = temp__5825__auto___26646;
if(cljs.core.chunked_seq_QMARK_(seq__25690_26647__$1)){
var c__5694__auto___26648 = cljs.core.chunk_first(seq__25690_26647__$1);
var G__26649 = cljs.core.chunk_rest(seq__25690_26647__$1);
var G__26650 = c__5694__auto___26648;
var G__26651 = cljs.core.count(c__5694__auto___26648);
var G__26652 = (0);
seq__25690_26633 = G__26649;
chunk__25691_26634 = G__26650;
count__25692_26635 = G__26651;
i__25693_26636 = G__26652;
continue;
} else {
var vec__25703_26653 = cljs.core.first(seq__25690_26647__$1);
var n_26654 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25703_26653,(0),null);
var meth_26655 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25703_26653,(1),null);
var c_26656 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26655));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26655))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26568,".cljs$core$IFn$_invoke$arity$variadic = ",n_26654,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26568,".cljs$core$IFn$_invoke$arity$",c_26656," = ",n_26654,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26657 = cljs.core.next(seq__25690_26647__$1);
var G__26658 = null;
var G__26659 = (0);
var G__26660 = (0);
seq__25690_26633 = G__26657;
chunk__25691_26634 = G__26658;
count__25692_26635 = G__26659;
i__25693_26636 = G__26660;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26568,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25706){
var map__25707 = p__25706;
var map__25707__$1 = cljs.core.__destructure_map(map__25707);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25707__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25707__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25707__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25708_26661 = cljs.core.seq(statements);
var chunk__25709_26662 = null;
var count__25710_26663 = (0);
var i__25711_26664 = (0);
while(true){
if((i__25711_26664 < count__25710_26663)){
var s_26665 = chunk__25709_26662.cljs$core$IIndexed$_nth$arity$2(null,i__25711_26664);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26665);


var G__26666 = seq__25708_26661;
var G__26667 = chunk__25709_26662;
var G__26668 = count__25710_26663;
var G__26669 = (i__25711_26664 + (1));
seq__25708_26661 = G__26666;
chunk__25709_26662 = G__26667;
count__25710_26663 = G__26668;
i__25711_26664 = G__26669;
continue;
} else {
var temp__5825__auto___26670 = cljs.core.seq(seq__25708_26661);
if(temp__5825__auto___26670){
var seq__25708_26671__$1 = temp__5825__auto___26670;
if(cljs.core.chunked_seq_QMARK_(seq__25708_26671__$1)){
var c__5694__auto___26672 = cljs.core.chunk_first(seq__25708_26671__$1);
var G__26673 = cljs.core.chunk_rest(seq__25708_26671__$1);
var G__26674 = c__5694__auto___26672;
var G__26675 = cljs.core.count(c__5694__auto___26672);
var G__26676 = (0);
seq__25708_26661 = G__26673;
chunk__25709_26662 = G__26674;
count__25710_26663 = G__26675;
i__25711_26664 = G__26676;
continue;
} else {
var s_26677 = cljs.core.first(seq__25708_26671__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26677);


var G__26678 = cljs.core.next(seq__25708_26671__$1);
var G__26679 = null;
var G__26680 = (0);
var G__26681 = (0);
seq__25708_26661 = G__26678;
chunk__25709_26662 = G__26679;
count__25710_26663 = G__26680;
i__25711_26664 = G__26681;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25713){
var map__25714 = p__25713;
var map__25714__$1 = cljs.core.__destructure_map(map__25714);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25715,is_loop){
var map__25716 = p__25715;
var map__25716__$1 = cljs.core.__destructure_map(map__25716);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25716__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25716__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25716__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25717_26682 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25718_26683 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25718_26683);

try{var seq__25719_26684 = cljs.core.seq(bindings);
var chunk__25720_26685 = null;
var count__25721_26686 = (0);
var i__25722_26687 = (0);
while(true){
if((i__25722_26687 < count__25721_26686)){
var map__25736_26688 = chunk__25720_26685.cljs$core$IIndexed$_nth$arity$2(null,i__25722_26687);
var map__25736_26689__$1 = cljs.core.__destructure_map(map__25736_26688);
var binding_26690 = map__25736_26689__$1;
var init_26691 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25736_26689__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26690);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26691,";");


var G__26692 = seq__25719_26684;
var G__26693 = chunk__25720_26685;
var G__26694 = count__25721_26686;
var G__26695 = (i__25722_26687 + (1));
seq__25719_26684 = G__26692;
chunk__25720_26685 = G__26693;
count__25721_26686 = G__26694;
i__25722_26687 = G__26695;
continue;
} else {
var temp__5825__auto___26696 = cljs.core.seq(seq__25719_26684);
if(temp__5825__auto___26696){
var seq__25719_26697__$1 = temp__5825__auto___26696;
if(cljs.core.chunked_seq_QMARK_(seq__25719_26697__$1)){
var c__5694__auto___26698 = cljs.core.chunk_first(seq__25719_26697__$1);
var G__26699 = cljs.core.chunk_rest(seq__25719_26697__$1);
var G__26700 = c__5694__auto___26698;
var G__26701 = cljs.core.count(c__5694__auto___26698);
var G__26702 = (0);
seq__25719_26684 = G__26699;
chunk__25720_26685 = G__26700;
count__25721_26686 = G__26701;
i__25722_26687 = G__26702;
continue;
} else {
var map__25740_26703 = cljs.core.first(seq__25719_26697__$1);
var map__25740_26704__$1 = cljs.core.__destructure_map(map__25740_26703);
var binding_26705 = map__25740_26704__$1;
var init_26706 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25740_26704__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26705);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26706,";");


var G__26707 = cljs.core.next(seq__25719_26697__$1);
var G__26708 = null;
var G__26709 = (0);
var G__26710 = (0);
seq__25719_26684 = G__26707;
chunk__25720_26685 = G__26708;
count__25721_26686 = G__26709;
i__25722_26687 = G__26710;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25717_26682);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25745){
var map__25746 = p__25745;
var map__25746__$1 = cljs.core.__destructure_map(map__25746);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25746__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25746__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25746__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26711 = cljs.core.count(exprs);
var i_26712 = (0);
while(true){
if((i_26712 < n__5762__auto___26711)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26712) : temps.call(null,i_26712))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26712) : exprs.call(null,i_26712)),";");

var G__26713 = (i_26712 + (1));
i_26712 = G__26713;
continue;
} else {
}
break;
}

var n__5762__auto___26714 = cljs.core.count(exprs);
var i_26715 = (0);
while(true){
if((i_26715 < n__5762__auto___26714)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26715) : params.call(null,i_26715)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26715) : temps.call(null,i_26715)),";");

var G__26716 = (i_26715 + (1));
i_26715 = G__26716;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25747){
var map__25748 = p__25747;
var map__25748__$1 = cljs.core.__destructure_map(map__25748);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25748__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25748__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25748__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25749_26717 = cljs.core.seq(bindings);
var chunk__25750_26718 = null;
var count__25751_26719 = (0);
var i__25752_26720 = (0);
while(true){
if((i__25752_26720 < count__25751_26719)){
var map__25767_26721 = chunk__25750_26718.cljs$core$IIndexed$_nth$arity$2(null,i__25752_26720);
var map__25767_26722__$1 = cljs.core.__destructure_map(map__25767_26721);
var binding_26723 = map__25767_26722__$1;
var init_26724 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25767_26722__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26723)," = ",init_26724,";");


var G__26725 = seq__25749_26717;
var G__26726 = chunk__25750_26718;
var G__26727 = count__25751_26719;
var G__26728 = (i__25752_26720 + (1));
seq__25749_26717 = G__26725;
chunk__25750_26718 = G__26726;
count__25751_26719 = G__26727;
i__25752_26720 = G__26728;
continue;
} else {
var temp__5825__auto___26729 = cljs.core.seq(seq__25749_26717);
if(temp__5825__auto___26729){
var seq__25749_26730__$1 = temp__5825__auto___26729;
if(cljs.core.chunked_seq_QMARK_(seq__25749_26730__$1)){
var c__5694__auto___26731 = cljs.core.chunk_first(seq__25749_26730__$1);
var G__26732 = cljs.core.chunk_rest(seq__25749_26730__$1);
var G__26733 = c__5694__auto___26731;
var G__26734 = cljs.core.count(c__5694__auto___26731);
var G__26735 = (0);
seq__25749_26717 = G__26732;
chunk__25750_26718 = G__26733;
count__25751_26719 = G__26734;
i__25752_26720 = G__26735;
continue;
} else {
var map__25768_26736 = cljs.core.first(seq__25749_26730__$1);
var map__25768_26737__$1 = cljs.core.__destructure_map(map__25768_26736);
var binding_26738 = map__25768_26737__$1;
var init_26739 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25768_26737__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26738)," = ",init_26739,";");


var G__26740 = cljs.core.next(seq__25749_26730__$1);
var G__26741 = null;
var G__26742 = (0);
var G__26743 = (0);
seq__25749_26717 = G__26740;
chunk__25750_26718 = G__26741;
count__25751_26719 = G__26742;
i__25752_26720 = G__26743;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25771){
var map__25772 = p__25771;
var map__25772__$1 = cljs.core.__destructure_map(map__25772);
var expr = map__25772__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25789 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25789.cljs$core$IFn$_invoke$arity$1 ? fexpr__25789.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25789.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25803 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25803.cljs$core$IFn$_invoke$arity$1 ? fexpr__25803.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25803.call(null,first_arg_tag));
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
var vec__25773 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25769_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25769_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25770_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25770_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25773,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25773,(1),null);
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
var pimpl_26751 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26751,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26752 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26752,args)),(((mfa_26752 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26752,args)),"], 0))"], 0));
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
var G__25805 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25804 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25804.cljs$core$IFn$_invoke$arity$1 ? fexpr__25804.cljs$core$IFn$_invoke$arity$1(G__25805) : fexpr__25804.call(null,G__25805));
} else {
return and__5160__auto__;
}
})())){
var fprop_26753 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26753," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26753,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26753," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26753,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25806){
var map__25807 = p__25806;
var map__25807__$1 = cljs.core.__destructure_map(map__25807);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25807__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25807__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25807__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25808){
var map__25809 = p__25808;
var map__25809__$1 = cljs.core.__destructure_map(map__25809);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25810){
var map__25811 = p__25810;
var map__25811__$1 = cljs.core.__destructure_map(map__25811);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25811__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25811__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25811__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25812_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25812_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25813 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25813,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25813,(1),null);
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
var map__25816 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25816__$1 = cljs.core.__destructure_map(map__25816);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25817 = options;
var map__25817__$1 = cljs.core.__destructure_map(map__25817);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25817__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25817__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25817__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25818 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25824 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25824__$1 = cljs.core.__destructure_map(map__25824);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25824__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25824__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25818,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25818,(1),null);
var vec__25821 = (function (){var map__25825 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25825__$1 = cljs.core.__destructure_map(map__25825);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25821,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25821,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25835_26758 = cljs.core.seq(libs_to_load__$1);
var chunk__25836_26759 = null;
var count__25837_26760 = (0);
var i__25838_26761 = (0);
while(true){
if((i__25838_26761 < count__25837_26760)){
var lib_26762 = chunk__25836_26759.cljs$core$IIndexed$_nth$arity$2(null,i__25838_26761);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26762)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26762),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26762),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26762),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26762),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26762,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26762),"');");
}

}
}
}


var G__26763 = seq__25835_26758;
var G__26764 = chunk__25836_26759;
var G__26765 = count__25837_26760;
var G__26766 = (i__25838_26761 + (1));
seq__25835_26758 = G__26763;
chunk__25836_26759 = G__26764;
count__25837_26760 = G__26765;
i__25838_26761 = G__26766;
continue;
} else {
var temp__5825__auto___26767 = cljs.core.seq(seq__25835_26758);
if(temp__5825__auto___26767){
var seq__25835_26768__$1 = temp__5825__auto___26767;
if(cljs.core.chunked_seq_QMARK_(seq__25835_26768__$1)){
var c__5694__auto___26769 = cljs.core.chunk_first(seq__25835_26768__$1);
var G__26770 = cljs.core.chunk_rest(seq__25835_26768__$1);
var G__26771 = c__5694__auto___26769;
var G__26772 = cljs.core.count(c__5694__auto___26769);
var G__26773 = (0);
seq__25835_26758 = G__26770;
chunk__25836_26759 = G__26771;
count__25837_26760 = G__26772;
i__25838_26761 = G__26773;
continue;
} else {
var lib_26774 = cljs.core.first(seq__25835_26768__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26774)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26774),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26774),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26774),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26774),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26774,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26774),"');");
}

}
}
}


var G__26775 = cljs.core.next(seq__25835_26768__$1);
var G__26776 = null;
var G__26777 = (0);
var G__26778 = (0);
seq__25835_26758 = G__26775;
chunk__25836_26759 = G__26776;
count__25837_26760 = G__26777;
i__25838_26761 = G__26778;
continue;
}
} else {
}
}
break;
}

var seq__25842_26779 = cljs.core.seq(node_libs);
var chunk__25843_26780 = null;
var count__25844_26781 = (0);
var i__25845_26782 = (0);
while(true){
if((i__25845_26782 < count__25844_26781)){
var lib_26783 = chunk__25843_26780.cljs$core$IIndexed$_nth$arity$2(null,i__25845_26782);
var vec__25864_26784 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26783);
var lib_SINGLEQUOTE__26785 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26784,(0),null);
var sublib_26786 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26784,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26783)," = require('",lib_SINGLEQUOTE__26785,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26786),";"], 0));


var G__26787 = seq__25842_26779;
var G__26788 = chunk__25843_26780;
var G__26789 = count__25844_26781;
var G__26790 = (i__25845_26782 + (1));
seq__25842_26779 = G__26787;
chunk__25843_26780 = G__26788;
count__25844_26781 = G__26789;
i__25845_26782 = G__26790;
continue;
} else {
var temp__5825__auto___26791 = cljs.core.seq(seq__25842_26779);
if(temp__5825__auto___26791){
var seq__25842_26792__$1 = temp__5825__auto___26791;
if(cljs.core.chunked_seq_QMARK_(seq__25842_26792__$1)){
var c__5694__auto___26793 = cljs.core.chunk_first(seq__25842_26792__$1);
var G__26794 = cljs.core.chunk_rest(seq__25842_26792__$1);
var G__26795 = c__5694__auto___26793;
var G__26796 = cljs.core.count(c__5694__auto___26793);
var G__26797 = (0);
seq__25842_26779 = G__26794;
chunk__25843_26780 = G__26795;
count__25844_26781 = G__26796;
i__25845_26782 = G__26797;
continue;
} else {
var lib_26798 = cljs.core.first(seq__25842_26792__$1);
var vec__25867_26799 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26798);
var lib_SINGLEQUOTE__26800 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25867_26799,(0),null);
var sublib_26801 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25867_26799,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26798)," = require('",lib_SINGLEQUOTE__26800,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26801),";"], 0));


var G__26802 = cljs.core.next(seq__25842_26792__$1);
var G__26803 = null;
var G__26804 = (0);
var G__26805 = (0);
seq__25842_26779 = G__26802;
chunk__25843_26780 = G__26803;
count__25844_26781 = G__26804;
i__25845_26782 = G__26805;
continue;
}
} else {
}
}
break;
}

var seq__25870_26806 = cljs.core.seq(goog_modules);
var chunk__25871_26807 = null;
var count__25872_26808 = (0);
var i__25873_26809 = (0);
while(true){
if((i__25873_26809 < count__25872_26808)){
var lib_26810 = chunk__25871_26807.cljs$core$IIndexed$_nth$arity$2(null,i__25873_26809);
var vec__25885_26812 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26810);
var lib_SINGLEQUOTE__26813 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25885_26812,(0),null);
var sublib_26814 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25885_26812,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26813,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26810)," = goog.module.get('",lib_SINGLEQUOTE__26813,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26814),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26815 = seq__25870_26806;
var G__26816 = chunk__25871_26807;
var G__26817 = count__25872_26808;
var G__26818 = (i__25873_26809 + (1));
seq__25870_26806 = G__26815;
chunk__25871_26807 = G__26816;
count__25872_26808 = G__26817;
i__25873_26809 = G__26818;
continue;
} else {
var temp__5825__auto___26819 = cljs.core.seq(seq__25870_26806);
if(temp__5825__auto___26819){
var seq__25870_26820__$1 = temp__5825__auto___26819;
if(cljs.core.chunked_seq_QMARK_(seq__25870_26820__$1)){
var c__5694__auto___26821 = cljs.core.chunk_first(seq__25870_26820__$1);
var G__26822 = cljs.core.chunk_rest(seq__25870_26820__$1);
var G__26823 = c__5694__auto___26821;
var G__26824 = cljs.core.count(c__5694__auto___26821);
var G__26825 = (0);
seq__25870_26806 = G__26822;
chunk__25871_26807 = G__26823;
count__25872_26808 = G__26824;
i__25873_26809 = G__26825;
continue;
} else {
var lib_26826 = cljs.core.first(seq__25870_26820__$1);
var vec__25888_26827 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26826);
var lib_SINGLEQUOTE__26828 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25888_26827,(0),null);
var sublib_26829 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25888_26827,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26828,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26826)," = goog.module.get('",lib_SINGLEQUOTE__26828,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26829),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26830 = cljs.core.next(seq__25870_26820__$1);
var G__26831 = null;
var G__26832 = (0);
var G__26833 = (0);
seq__25870_26806 = G__26830;
chunk__25871_26807 = G__26831;
count__25872_26808 = G__26832;
i__25873_26809 = G__26833;
continue;
}
} else {
}
}
break;
}

var seq__25891_26834 = cljs.core.seq(global_exports_libs);
var chunk__25892_26835 = null;
var count__25893_26836 = (0);
var i__25894_26837 = (0);
while(true){
if((i__25894_26837 < count__25893_26836)){
var lib_26838 = chunk__25892_26835.cljs$core$IIndexed$_nth$arity$2(null,i__25894_26837);
var map__25897_26839 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26838))));
var map__25897_26840__$1 = cljs.core.__destructure_map(map__25897_26839);
var global_exports_26841 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25897_26840__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26841,lib_26838,options);


var G__26842 = seq__25891_26834;
var G__26843 = chunk__25892_26835;
var G__26844 = count__25893_26836;
var G__26845 = (i__25894_26837 + (1));
seq__25891_26834 = G__26842;
chunk__25892_26835 = G__26843;
count__25893_26836 = G__26844;
i__25894_26837 = G__26845;
continue;
} else {
var temp__5825__auto___26846 = cljs.core.seq(seq__25891_26834);
if(temp__5825__auto___26846){
var seq__25891_26848__$1 = temp__5825__auto___26846;
if(cljs.core.chunked_seq_QMARK_(seq__25891_26848__$1)){
var c__5694__auto___26852 = cljs.core.chunk_first(seq__25891_26848__$1);
var G__26853 = cljs.core.chunk_rest(seq__25891_26848__$1);
var G__26854 = c__5694__auto___26852;
var G__26855 = cljs.core.count(c__5694__auto___26852);
var G__26856 = (0);
seq__25891_26834 = G__26853;
chunk__25892_26835 = G__26854;
count__25893_26836 = G__26855;
i__25894_26837 = G__26856;
continue;
} else {
var lib_26857 = cljs.core.first(seq__25891_26848__$1);
var map__25898_26858 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26857))));
var map__25898_26859__$1 = cljs.core.__destructure_map(map__25898_26858);
var global_exports_26860 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25898_26859__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26860,lib_26857,options);


var G__26861 = cljs.core.next(seq__25891_26848__$1);
var G__26862 = null;
var G__26863 = (0);
var G__26864 = (0);
seq__25891_26834 = G__26861;
chunk__25892_26835 = G__26862;
count__25893_26836 = G__26863;
i__25894_26837 = G__26864;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__25899){
var map__25901 = p__25899;
var map__25901__$1 = cljs.core.__destructure_map(map__25901);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__25902){
var map__25903 = p__25902;
var map__25903__$1 = cljs.core.__destructure_map(map__25903);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__25904){
var map__25905 = p__25904;
var map__25905__$1 = cljs.core.__destructure_map(map__25905);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__25906_26865 = cljs.core.seq(protocols);
var chunk__25907_26866 = null;
var count__25908_26867 = (0);
var i__25909_26868 = (0);
while(true){
if((i__25909_26868 < count__25908_26867)){
var protocol_26869 = chunk__25907_26866.cljs$core$IIndexed$_nth$arity$2(null,i__25909_26868);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26869))),"}");


var G__26870 = seq__25906_26865;
var G__26871 = chunk__25907_26866;
var G__26872 = count__25908_26867;
var G__26873 = (i__25909_26868 + (1));
seq__25906_26865 = G__26870;
chunk__25907_26866 = G__26871;
count__25908_26867 = G__26872;
i__25909_26868 = G__26873;
continue;
} else {
var temp__5825__auto___26874 = cljs.core.seq(seq__25906_26865);
if(temp__5825__auto___26874){
var seq__25906_26875__$1 = temp__5825__auto___26874;
if(cljs.core.chunked_seq_QMARK_(seq__25906_26875__$1)){
var c__5694__auto___26876 = cljs.core.chunk_first(seq__25906_26875__$1);
var G__26877 = cljs.core.chunk_rest(seq__25906_26875__$1);
var G__26878 = c__5694__auto___26876;
var G__26879 = cljs.core.count(c__5694__auto___26876);
var G__26880 = (0);
seq__25906_26865 = G__26877;
chunk__25907_26866 = G__26878;
count__25908_26867 = G__26879;
i__25909_26868 = G__26880;
continue;
} else {
var protocol_26881 = cljs.core.first(seq__25906_26875__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26881))),"}");


var G__26882 = cljs.core.next(seq__25906_26875__$1);
var G__26883 = null;
var G__26884 = (0);
var G__26885 = (0);
seq__25906_26865 = G__26882;
chunk__25907_26866 = G__26883;
count__25908_26867 = G__26884;
i__25909_26868 = G__26885;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__25910_26890 = cljs.core.seq(fields__$1);
var chunk__25911_26891 = null;
var count__25912_26892 = (0);
var i__25913_26893 = (0);
while(true){
if((i__25913_26893 < count__25912_26892)){
var fld_26894 = chunk__25911_26891.cljs$core$IIndexed$_nth$arity$2(null,i__25913_26893);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26894," = ",fld_26894,";");


var G__26895 = seq__25910_26890;
var G__26896 = chunk__25911_26891;
var G__26897 = count__25912_26892;
var G__26898 = (i__25913_26893 + (1));
seq__25910_26890 = G__26895;
chunk__25911_26891 = G__26896;
count__25912_26892 = G__26897;
i__25913_26893 = G__26898;
continue;
} else {
var temp__5825__auto___26899 = cljs.core.seq(seq__25910_26890);
if(temp__5825__auto___26899){
var seq__25910_26900__$1 = temp__5825__auto___26899;
if(cljs.core.chunked_seq_QMARK_(seq__25910_26900__$1)){
var c__5694__auto___26901 = cljs.core.chunk_first(seq__25910_26900__$1);
var G__26902 = cljs.core.chunk_rest(seq__25910_26900__$1);
var G__26903 = c__5694__auto___26901;
var G__26904 = cljs.core.count(c__5694__auto___26901);
var G__26905 = (0);
seq__25910_26890 = G__26902;
chunk__25911_26891 = G__26903;
count__25912_26892 = G__26904;
i__25913_26893 = G__26905;
continue;
} else {
var fld_26906 = cljs.core.first(seq__25910_26900__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26906," = ",fld_26906,";");


var G__26907 = cljs.core.next(seq__25910_26900__$1);
var G__26908 = null;
var G__26909 = (0);
var G__26910 = (0);
seq__25910_26890 = G__26907;
chunk__25911_26891 = G__26908;
count__25912_26892 = G__26909;
i__25913_26893 = G__26910;
continue;
}
} else {
}
}
break;
}

var seq__25914_26911 = cljs.core.seq(pmasks);
var chunk__25915_26912 = null;
var count__25916_26913 = (0);
var i__25917_26914 = (0);
while(true){
if((i__25917_26914 < count__25916_26913)){
var vec__25924_26915 = chunk__25915_26912.cljs$core$IIndexed$_nth$arity$2(null,i__25917_26914);
var pno_26916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25924_26915,(0),null);
var pmask_26917 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25924_26915,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26916,"$ = ",pmask_26917,";");


var G__26918 = seq__25914_26911;
var G__26919 = chunk__25915_26912;
var G__26920 = count__25916_26913;
var G__26921 = (i__25917_26914 + (1));
seq__25914_26911 = G__26918;
chunk__25915_26912 = G__26919;
count__25916_26913 = G__26920;
i__25917_26914 = G__26921;
continue;
} else {
var temp__5825__auto___26922 = cljs.core.seq(seq__25914_26911);
if(temp__5825__auto___26922){
var seq__25914_26923__$1 = temp__5825__auto___26922;
if(cljs.core.chunked_seq_QMARK_(seq__25914_26923__$1)){
var c__5694__auto___26924 = cljs.core.chunk_first(seq__25914_26923__$1);
var G__26925 = cljs.core.chunk_rest(seq__25914_26923__$1);
var G__26926 = c__5694__auto___26924;
var G__26927 = cljs.core.count(c__5694__auto___26924);
var G__26928 = (0);
seq__25914_26911 = G__26925;
chunk__25915_26912 = G__26926;
count__25916_26913 = G__26927;
i__25917_26914 = G__26928;
continue;
} else {
var vec__25932_26929 = cljs.core.first(seq__25914_26923__$1);
var pno_26930 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25932_26929,(0),null);
var pmask_26931 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25932_26929,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26930,"$ = ",pmask_26931,";");


var G__26932 = cljs.core.next(seq__25914_26923__$1);
var G__26933 = null;
var G__26934 = (0);
var G__26935 = (0);
seq__25914_26911 = G__26932;
chunk__25915_26912 = G__26933;
count__25916_26913 = G__26934;
i__25917_26914 = G__26935;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__25935){
var map__25936 = p__25935;
var map__25936__$1 = cljs.core.__destructure_map(map__25936);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__25939_26936 = cljs.core.seq(protocols);
var chunk__25940_26937 = null;
var count__25941_26938 = (0);
var i__25942_26939 = (0);
while(true){
if((i__25942_26939 < count__25941_26938)){
var protocol_26940 = chunk__25940_26937.cljs$core$IIndexed$_nth$arity$2(null,i__25942_26939);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26940))),"}");


var G__26941 = seq__25939_26936;
var G__26942 = chunk__25940_26937;
var G__26943 = count__25941_26938;
var G__26944 = (i__25942_26939 + (1));
seq__25939_26936 = G__26941;
chunk__25940_26937 = G__26942;
count__25941_26938 = G__26943;
i__25942_26939 = G__26944;
continue;
} else {
var temp__5825__auto___26945 = cljs.core.seq(seq__25939_26936);
if(temp__5825__auto___26945){
var seq__25939_26946__$1 = temp__5825__auto___26945;
if(cljs.core.chunked_seq_QMARK_(seq__25939_26946__$1)){
var c__5694__auto___26947 = cljs.core.chunk_first(seq__25939_26946__$1);
var G__26948 = cljs.core.chunk_rest(seq__25939_26946__$1);
var G__26949 = c__5694__auto___26947;
var G__26950 = cljs.core.count(c__5694__auto___26947);
var G__26951 = (0);
seq__25939_26936 = G__26948;
chunk__25940_26937 = G__26949;
count__25941_26938 = G__26950;
i__25942_26939 = G__26951;
continue;
} else {
var protocol_26952 = cljs.core.first(seq__25939_26946__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26952))),"}");


var G__26953 = cljs.core.next(seq__25939_26946__$1);
var G__26954 = null;
var G__26955 = (0);
var G__26956 = (0);
seq__25939_26936 = G__26953;
chunk__25940_26937 = G__26954;
count__25941_26938 = G__26955;
i__25942_26939 = G__26956;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__25943_26957 = cljs.core.seq(fields__$1);
var chunk__25944_26958 = null;
var count__25945_26959 = (0);
var i__25946_26960 = (0);
while(true){
if((i__25946_26960 < count__25945_26959)){
var fld_26961 = chunk__25944_26958.cljs$core$IIndexed$_nth$arity$2(null,i__25946_26960);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26961," = ",fld_26961,";");


var G__26962 = seq__25943_26957;
var G__26963 = chunk__25944_26958;
var G__26964 = count__25945_26959;
var G__26965 = (i__25946_26960 + (1));
seq__25943_26957 = G__26962;
chunk__25944_26958 = G__26963;
count__25945_26959 = G__26964;
i__25946_26960 = G__26965;
continue;
} else {
var temp__5825__auto___26966 = cljs.core.seq(seq__25943_26957);
if(temp__5825__auto___26966){
var seq__25943_26968__$1 = temp__5825__auto___26966;
if(cljs.core.chunked_seq_QMARK_(seq__25943_26968__$1)){
var c__5694__auto___26972 = cljs.core.chunk_first(seq__25943_26968__$1);
var G__26973 = cljs.core.chunk_rest(seq__25943_26968__$1);
var G__26974 = c__5694__auto___26972;
var G__26975 = cljs.core.count(c__5694__auto___26972);
var G__26976 = (0);
seq__25943_26957 = G__26973;
chunk__25944_26958 = G__26974;
count__25945_26959 = G__26975;
i__25946_26960 = G__26976;
continue;
} else {
var fld_26977 = cljs.core.first(seq__25943_26968__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26977," = ",fld_26977,";");


var G__26978 = cljs.core.next(seq__25943_26968__$1);
var G__26979 = null;
var G__26980 = (0);
var G__26981 = (0);
seq__25943_26957 = G__26978;
chunk__25944_26958 = G__26979;
count__25945_26959 = G__26980;
i__25946_26960 = G__26981;
continue;
}
} else {
}
}
break;
}

var seq__25947_26982 = cljs.core.seq(pmasks);
var chunk__25948_26983 = null;
var count__25949_26984 = (0);
var i__25950_26985 = (0);
while(true){
if((i__25950_26985 < count__25949_26984)){
var vec__25957_26986 = chunk__25948_26983.cljs$core$IIndexed$_nth$arity$2(null,i__25950_26985);
var pno_26987 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25957_26986,(0),null);
var pmask_26988 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25957_26986,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26987,"$ = ",pmask_26988,";");


var G__26989 = seq__25947_26982;
var G__26990 = chunk__25948_26983;
var G__26991 = count__25949_26984;
var G__26992 = (i__25950_26985 + (1));
seq__25947_26982 = G__26989;
chunk__25948_26983 = G__26990;
count__25949_26984 = G__26991;
i__25950_26985 = G__26992;
continue;
} else {
var temp__5825__auto___26993 = cljs.core.seq(seq__25947_26982);
if(temp__5825__auto___26993){
var seq__25947_26994__$1 = temp__5825__auto___26993;
if(cljs.core.chunked_seq_QMARK_(seq__25947_26994__$1)){
var c__5694__auto___26995 = cljs.core.chunk_first(seq__25947_26994__$1);
var G__26996 = cljs.core.chunk_rest(seq__25947_26994__$1);
var G__26997 = c__5694__auto___26995;
var G__26998 = cljs.core.count(c__5694__auto___26995);
var G__26999 = (0);
seq__25947_26982 = G__26996;
chunk__25948_26983 = G__26997;
count__25949_26984 = G__26998;
i__25950_26985 = G__26999;
continue;
} else {
var vec__25960_27000 = cljs.core.first(seq__25947_26994__$1);
var pno_27001 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25960_27000,(0),null);
var pmask_27002 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25960_27000,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27001,"$ = ",pmask_27002,";");


var G__27003 = cljs.core.next(seq__25947_26994__$1);
var G__27004 = null;
var G__27005 = (0);
var G__27006 = (0);
seq__25947_26982 = G__27003;
chunk__25948_26983 = G__27004;
count__25949_26984 = G__27005;
i__25950_26985 = G__27006;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__25963){
var map__25964 = p__25963;
var map__25964__$1 = cljs.core.__destructure_map(map__25964);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__25969){
var map__25973 = p__25969;
var map__25973__$1 = cljs.core.__destructure_map(map__25973);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25973__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25973__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25973__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25973__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25973__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__25996 = cljs.core.seq(table);
var chunk__25997 = null;
var count__25998 = (0);
var i__25999 = (0);
while(true){
if((i__25999 < count__25998)){
var vec__26008 = chunk__25997.cljs$core$IIndexed$_nth$arity$2(null,i__25999);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26008,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26008,(1),null);
var ns_27008 = cljs.core.namespace(sym);
var name_27009 = cljs.core.name(sym);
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


var G__27014 = seq__25996;
var G__27015 = chunk__25997;
var G__27016 = count__25998;
var G__27017 = (i__25999 + (1));
seq__25996 = G__27014;
chunk__25997 = G__27015;
count__25998 = G__27016;
i__25999 = G__27017;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25996);
if(temp__5825__auto__){
var seq__25996__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25996__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25996__$1);
var G__27018 = cljs.core.chunk_rest(seq__25996__$1);
var G__27019 = c__5694__auto__;
var G__27020 = cljs.core.count(c__5694__auto__);
var G__27021 = (0);
seq__25996 = G__27018;
chunk__25997 = G__27019;
count__25998 = G__27020;
i__25999 = G__27021;
continue;
} else {
var vec__26011 = cljs.core.first(seq__25996__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26011,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26011,(1),null);
var ns_27022 = cljs.core.namespace(sym);
var name_27023 = cljs.core.name(sym);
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


var G__27032 = cljs.core.next(seq__25996__$1);
var G__27033 = null;
var G__27034 = (0);
var G__27035 = (0);
seq__25996 = G__27032;
chunk__25997 = G__27033;
count__25998 = G__27034;
i__25999 = G__27035;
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
var G__26023 = arguments.length;
switch (G__26023) {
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
var k_27039 = cljs.core.first(ks);
var vec__26024_27040 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27039);
var top_27041 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26024_27040,(0),null);
var prefix_SINGLEQUOTE__27042 = vec__26024_27040;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27039)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27042) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27041)) || (cljs.core.contains_QMARK_(known_externs,top_27041)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27042)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27041);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27042)),";");
}
} else {
}

var m_27043 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27039);
if(cljs.core.empty_QMARK_(m_27043)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27042,m_27043,top_level,known_externs);
}

var G__27044 = cljs.core.next(ks);
ks = G__27044;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

