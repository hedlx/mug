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
var map__25289 = s;
var map__25289__$1 = cljs.core.__destructure_map(map__25289);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25289__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25289__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25291 = info;
var map__25292 = G__25291;
var map__25292__$1 = cljs.core.__destructure_map(map__25292);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25292__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25291__$1 = G__25291;
while(true){
var d__$2 = d__$1;
var map__25294 = G__25291__$1;
var map__25294__$1 = cljs.core.__destructure_map(map__25294);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25294__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26103 = (d__$2 + (1));
var G__26104 = shadow__$1;
d__$1 = G__26103;
G__25291__$1 = G__26104;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25300){
var map__25302 = p__25300;
var map__25302__$1 = cljs.core.__destructure_map(map__25302);
var name_var = map__25302__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25302__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25302__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25303 = info;
var map__25303__$1 = cljs.core.__destructure_map(map__25303);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25303__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25303__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25304 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25304) : cljs.compiler.munge.call(null,G__25304));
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
var G__25306 = arguments.length;
switch (G__25306) {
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
var G__25325 = cp;
switch (G__25325) {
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
var seq__25330_26111 = cljs.core.seq(s);
var chunk__25331_26112 = null;
var count__25332_26113 = (0);
var i__25333_26114 = (0);
while(true){
if((i__25333_26114 < count__25332_26113)){
var c_26115 = chunk__25331_26112.cljs$core$IIndexed$_nth$arity$2(null,i__25333_26114);
sb.append(cljs.compiler.escape_char(c_26115));


var G__26116 = seq__25330_26111;
var G__26117 = chunk__25331_26112;
var G__26118 = count__25332_26113;
var G__26119 = (i__25333_26114 + (1));
seq__25330_26111 = G__26116;
chunk__25331_26112 = G__26117;
count__25332_26113 = G__26118;
i__25333_26114 = G__26119;
continue;
} else {
var temp__5825__auto___26120 = cljs.core.seq(seq__25330_26111);
if(temp__5825__auto___26120){
var seq__25330_26121__$1 = temp__5825__auto___26120;
if(cljs.core.chunked_seq_QMARK_(seq__25330_26121__$1)){
var c__5694__auto___26122 = cljs.core.chunk_first(seq__25330_26121__$1);
var G__26123 = cljs.core.chunk_rest(seq__25330_26121__$1);
var G__26124 = c__5694__auto___26122;
var G__26125 = cljs.core.count(c__5694__auto___26122);
var G__26126 = (0);
seq__25330_26111 = G__26123;
chunk__25331_26112 = G__26124;
count__25332_26113 = G__26125;
i__25333_26114 = G__26126;
continue;
} else {
var c_26127 = cljs.core.first(seq__25330_26121__$1);
sb.append(cljs.compiler.escape_char(c_26127));


var G__26128 = cljs.core.next(seq__25330_26121__$1);
var G__26129 = null;
var G__26130 = (0);
var G__26131 = (0);
seq__25330_26111 = G__26128;
chunk__25331_26112 = G__26129;
count__25332_26113 = G__26130;
i__25333_26114 = G__26131;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25342 = cljs.core.get_global_hierarchy;
return (fexpr__25342.cljs$core$IFn$_invoke$arity$0 ? fexpr__25342.cljs$core$IFn$_invoke$arity$0() : fexpr__25342.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25344_26132 = ast;
var map__25344_26133__$1 = cljs.core.__destructure_map(map__25344_26132);
var env_26134 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25344_26133__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26134))){
var map__25346_26135 = env_26134;
var map__25346_26136__$1 = cljs.core.__destructure_map(map__25346_26135);
var line_26137 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25346_26136__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26138 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25346_26136__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25348 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25350 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25349 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25349.cljs$core$IFn$_invoke$arity$1 ? fexpr__25349.cljs$core$IFn$_invoke$arity$1(G__25350) : fexpr__25349.call(null,G__25350));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25348,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25348;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26137 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26138)?(column_26138 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25359 = arguments.length;
switch (G__25359) {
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
var len__5897__auto___26140 = arguments.length;
var i__5898__auto___26141 = (0);
while(true){
if((i__5898__auto___26141 < len__5897__auto___26140)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26141]));

var G__26142 = (i__5898__auto___26141 + (1));
i__5898__auto___26141 = G__26142;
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
var s_26150 = (function (){var G__25386 = a;
if((!(typeof a === 'string'))){
return G__25386.toString();
} else {
return G__25386;
}
})();
var temp__5829__auto___26151 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26151 == null)){
} else {
var sm_data_26152 = temp__5829__auto___26151;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26152,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25351_SHARP_){
return (p1__25351_SHARP_ + s_26150.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26150], 0));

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

var seq__25387 = cljs.core.seq(xs);
var chunk__25388 = null;
var count__25389 = (0);
var i__25390 = (0);
while(true){
if((i__25390 < count__25389)){
var x = chunk__25388.cljs$core$IIndexed$_nth$arity$2(null,i__25390);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26153 = seq__25387;
var G__26154 = chunk__25388;
var G__26155 = count__25389;
var G__26156 = (i__25390 + (1));
seq__25387 = G__26153;
chunk__25388 = G__26154;
count__25389 = G__26155;
i__25390 = G__26156;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25387);
if(temp__5825__auto__){
var seq__25387__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25387__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25387__$1);
var G__26157 = cljs.core.chunk_rest(seq__25387__$1);
var G__26158 = c__5694__auto__;
var G__26159 = cljs.core.count(c__5694__auto__);
var G__26160 = (0);
seq__25387 = G__26157;
chunk__25388 = G__26158;
count__25389 = G__26159;
i__25390 = G__26160;
continue;
} else {
var x = cljs.core.first(seq__25387__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26161 = cljs.core.next(seq__25387__$1);
var G__26162 = null;
var G__26163 = (0);
var G__26164 = (0);
seq__25387 = G__26161;
chunk__25388 = G__26162;
count__25389 = G__26163;
i__25390 = G__26164;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25353){
var G__25354 = cljs.core.first(seq25353);
var seq25353__$1 = cljs.core.next(seq25353);
var G__25355 = cljs.core.first(seq25353__$1);
var seq25353__$2 = cljs.core.next(seq25353__$1);
var G__25356 = cljs.core.first(seq25353__$2);
var seq25353__$3 = cljs.core.next(seq25353__$2);
var G__25357 = cljs.core.first(seq25353__$3);
var seq25353__$4 = cljs.core.next(seq25353__$3);
var G__25358 = cljs.core.first(seq25353__$4);
var seq25353__$5 = cljs.core.next(seq25353__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25354,G__25355,G__25356,G__25357,G__25358,seq25353__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25396){
var map__25397 = p__25396;
var map__25397__$1 = cljs.core.__destructure_map(map__25397);
var m = map__25397__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25397__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25405 = arguments.length;
switch (G__25405) {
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
var len__5897__auto___26166 = arguments.length;
var i__5898__auto___26167 = (0);
while(true){
if((i__5898__auto___26167 < len__5897__auto___26166)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26167]));

var G__26168 = (i__5898__auto___26167 + (1));
i__5898__auto___26167 = G__26168;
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

var seq__25406_26169 = cljs.core.seq(xs);
var chunk__25407_26170 = null;
var count__25408_26171 = (0);
var i__25409_26172 = (0);
while(true){
if((i__25409_26172 < count__25408_26171)){
var x_26176 = chunk__25407_26170.cljs$core$IIndexed$_nth$arity$2(null,i__25409_26172);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26176);


var G__26177 = seq__25406_26169;
var G__26178 = chunk__25407_26170;
var G__26179 = count__25408_26171;
var G__26180 = (i__25409_26172 + (1));
seq__25406_26169 = G__26177;
chunk__25407_26170 = G__26178;
count__25408_26171 = G__26179;
i__25409_26172 = G__26180;
continue;
} else {
var temp__5825__auto___26181 = cljs.core.seq(seq__25406_26169);
if(temp__5825__auto___26181){
var seq__25406_26182__$1 = temp__5825__auto___26181;
if(cljs.core.chunked_seq_QMARK_(seq__25406_26182__$1)){
var c__5694__auto___26183 = cljs.core.chunk_first(seq__25406_26182__$1);
var G__26184 = cljs.core.chunk_rest(seq__25406_26182__$1);
var G__26185 = c__5694__auto___26183;
var G__26186 = cljs.core.count(c__5694__auto___26183);
var G__26187 = (0);
seq__25406_26169 = G__26184;
chunk__25407_26170 = G__26185;
count__25408_26171 = G__26186;
i__25409_26172 = G__26187;
continue;
} else {
var x_26188 = cljs.core.first(seq__25406_26182__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26188);


var G__26189 = cljs.core.next(seq__25406_26182__$1);
var G__26190 = null;
var G__26191 = (0);
var G__26192 = (0);
seq__25406_26169 = G__26189;
chunk__25407_26170 = G__26190;
count__25408_26171 = G__26191;
i__25409_26172 = G__26192;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25399){
var G__25400 = cljs.core.first(seq25399);
var seq25399__$1 = cljs.core.next(seq25399);
var G__25401 = cljs.core.first(seq25399__$1);
var seq25399__$2 = cljs.core.next(seq25399__$1);
var G__25402 = cljs.core.first(seq25399__$2);
var seq25399__$3 = cljs.core.next(seq25399__$2);
var G__25403 = cljs.core.first(seq25399__$3);
var seq25399__$4 = cljs.core.next(seq25399__$3);
var G__25404 = cljs.core.first(seq25399__$4);
var seq25399__$5 = cljs.core.next(seq25399__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25400,G__25401,G__25402,G__25403,G__25404,seq25399__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25418_26193 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25419_26194 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25420_26195 = true;
var _STAR_print_fn_STAR__temp_val__25421_26196 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25420_26195);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25421_26196);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25419_26194);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25418_26193);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25422 = cljs.core.get_global_hierarchy;
return (fexpr__25422.cljs$core$IFn$_invoke$arity$0 ? fexpr__25422.cljs$core$IFn$_invoke$arity$0() : fexpr__25422.call(null));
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
var vec__25429 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25429,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25429,(1),null);
var G__25432 = ns;
var G__25433 = name;
var G__25434 = (function (){
var G__25435 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25435) : cljs.compiler.emit_constant.call(null,G__25435));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25432,G__25433,G__25434) : cljs.compiler.emit_record_value.call(null,G__25432,G__25433,G__25434));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25436 = cljs.core.keys(x);
var G__25437 = cljs.core.vals(x);
var G__25438 = cljs.compiler.emit_constants_comma_sep;
var G__25439 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25436,G__25437,G__25438,G__25439) : cljs.compiler.emit_map.call(null,G__25436,G__25437,G__25438,G__25439));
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
var G__25442 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25443 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25442,G__25443) : cljs.compiler.emit_with_meta.call(null,G__25442,G__25443));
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
var vec__25444 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25444,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25444,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25444,(2),null);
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
var G__25450 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25450) : x.call(null,G__25450));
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
var G__25451 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25451) : x.call(null,G__25451));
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
var G__25453 = items;
var G__25454 = (function (p1__25452_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25452_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25453,G__25454) : cljs.compiler.emit_js_object.call(null,G__25453,G__25454));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25463){
var map__25464 = p__25463;
var map__25464__$1 = cljs.core.__destructure_map(map__25464);
var ast = map__25464__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25465 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25465__$1 = cljs.core.__destructure_map(map__25465);
var cenv = map__25465__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25465__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25466 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25467 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25467) : cljs.compiler.es5_GT__EQ_.call(null,G__25467));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25466,cljs.analyzer.es5_allowed);
} else {
return G__25466;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25468 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25468,reserved);
} else {
return G__25468;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25469_26200 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25469_26201__$1 = (((G__25469_26200 instanceof cljs.core.Keyword))?G__25469_26200.fqn:null);
switch (G__25469_26201__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25475){
var map__25476 = p__25475;
var map__25476__$1 = cljs.core.__destructure_map(map__25476);
var arg = map__25476__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25477 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25477__$1 = cljs.core.__destructure_map(map__25477);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25477__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25478){
var map__25479 = p__25478;
var map__25479__$1 = cljs.core.__destructure_map(map__25479);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25479__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25479__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25479__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25499_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25499_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25513 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25513) : comma_sep.call(null,G__25513));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25539 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25539) : comma_sep.call(null,G__25539));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25540 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25540) : comma_sep.call(null,G__25540));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25548){
var map__25552 = p__25548;
var map__25552__$1 = cljs.core.__destructure_map(map__25552);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26211 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25541_SHARP_){
return ((typeof p1__25541_SHARP_ === 'string') || ((p1__25541_SHARP_ instanceof cljs.core.Keyword)));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25579){
var map__25580 = p__25579;
var map__25580__$1 = cljs.core.__destructure_map(map__25580);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25580__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25580__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25583_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25583_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25609 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25609) : comma_sep.call(null,G__25609));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25612){
var map__25613 = p__25612;
var map__25613__$1 = cljs.core.__destructure_map(map__25613);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25613__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25613__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var vec__25614_26214 = items_26213__$1;
var seq__25615_26215 = cljs.core.seq(vec__25614_26214);
var first__25616_26216 = cljs.core.first(seq__25615_26215);
var seq__25615_26217__$1 = cljs.core.next(seq__25615_26215);
var vec__25617_26218 = first__25616_26216;
var k_26219 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25617_26218,(0),null);
var v_26220 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25617_26218,(1),null);
var r_26221 = seq__25615_26217__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26219),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26220) : emit_js_object_val.call(null,v_26220)));

var seq__25620_26222 = cljs.core.seq(r_26221);
var chunk__25621_26223 = null;
var count__25622_26224 = (0);
var i__25623_26225 = (0);
while(true){
if((i__25623_26225 < count__25622_26224)){
var vec__25663_26226 = chunk__25621_26223.cljs$core$IIndexed$_nth$arity$2(null,i__25623_26225);
var k_26227__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25663_26226,(0),null);
var v_26228__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25663_26226,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26227__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26228__$1) : emit_js_object_val.call(null,v_26228__$1)));


var G__26229 = seq__25620_26222;
var G__26230 = chunk__25621_26223;
var G__26231 = count__25622_26224;
var G__26232 = (i__25623_26225 + (1));
seq__25620_26222 = G__26229;
chunk__25621_26223 = G__26230;
count__25622_26224 = G__26231;
i__25623_26225 = G__26232;
continue;
} else {
var temp__5825__auto___26233__$1 = cljs.core.seq(seq__25620_26222);
if(temp__5825__auto___26233__$1){
var seq__25620_26234__$1 = temp__5825__auto___26233__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25620_26234__$1)){
var c__5694__auto___26235 = cljs.core.chunk_first(seq__25620_26234__$1);
var G__26236 = cljs.core.chunk_rest(seq__25620_26234__$1);
var G__26237 = c__5694__auto___26235;
var G__26238 = cljs.core.count(c__5694__auto___26235);
var G__26239 = (0);
seq__25620_26222 = G__26236;
chunk__25621_26223 = G__26237;
count__25622_26224 = G__26238;
i__25623_26225 = G__26239;
continue;
} else {
var vec__25667_26240 = cljs.core.first(seq__25620_26234__$1);
var k_26241__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25667_26240,(0),null);
var v_26242__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25667_26240,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26241__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26242__$1) : emit_js_object_val.call(null,v_26242__$1)));


var G__26243 = cljs.core.next(seq__25620_26234__$1);
var G__26244 = null;
var G__26245 = (0);
var G__26246 = (0);
seq__25620_26222 = G__26243;
chunk__25621_26223 = G__26244;
count__25622_26224 = G__26245;
i__25623_26225 = G__26246;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25670){
var map__25671 = p__25670;
var map__25671__$1 = cljs.core.__destructure_map(map__25671);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25671__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25671__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25671__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25672){
var map__25673 = p__25672;
var map__25673__$1 = cljs.core.__destructure_map(map__25673);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25673__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25673__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25676){
var map__25677 = p__25676;
var map__25677__$1 = cljs.core.__destructure_map(map__25677);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25677__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25679){
var map__25680 = p__25679;
var map__25680__$1 = cljs.core.__destructure_map(map__25680);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25680__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25680__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25682 = cljs.analyzer.unwrap_quote(expr);
var map__25682__$1 = cljs.core.__destructure_map(map__25682);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25683 = cljs.analyzer.unwrap_quote(expr);
var map__25683__$1 = cljs.core.__destructure_map(map__25683);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25687 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25686 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25686.cljs$core$IFn$_invoke$arity$1 ? fexpr__25686.cljs$core$IFn$_invoke$arity$1(G__25687) : fexpr__25686.call(null,G__25687));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25688){
var map__25689 = p__25688;
var map__25689__$1 = cljs.core.__destructure_map(map__25689);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25690){
var map__25691 = p__25690;
var map__25691__$1 = cljs.core.__destructure_map(map__25691);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25691__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25692){
var map__25693 = p__25692;
var map__25693__$1 = cljs.core.__destructure_map(map__25693);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25693__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25694){
var map__25695 = p__25694;
var map__25695__$1 = cljs.core.__destructure_map(map__25695);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25695__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25695__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25695__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25695__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25696_26255 = cljs.core.seq(nodes);
var chunk__25697_26256 = null;
var count__25698_26257 = (0);
var i__25699_26258 = (0);
while(true){
if((i__25699_26258 < count__25698_26257)){
var map__25717_26259 = chunk__25697_26256.cljs$core$IIndexed$_nth$arity$2(null,i__25699_26258);
var map__25717_26260__$1 = cljs.core.__destructure_map(map__25717_26259);
var ts_26261 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25717_26260__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25718_26262 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25717_26260__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25718_26263__$1 = cljs.core.__destructure_map(map__25718_26262);
var then_26264 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25718_26263__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25719_26265 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26261));
var chunk__25720_26266 = null;
var count__25721_26267 = (0);
var i__25722_26268 = (0);
while(true){
if((i__25722_26268 < count__25721_26267)){
var test_26269 = chunk__25720_26266.cljs$core$IIndexed$_nth$arity$2(null,i__25722_26268);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26269,":");


var G__26270 = seq__25719_26265;
var G__26271 = chunk__25720_26266;
var G__26272 = count__25721_26267;
var G__26273 = (i__25722_26268 + (1));
seq__25719_26265 = G__26270;
chunk__25720_26266 = G__26271;
count__25721_26267 = G__26272;
i__25722_26268 = G__26273;
continue;
} else {
var temp__5825__auto___26274 = cljs.core.seq(seq__25719_26265);
if(temp__5825__auto___26274){
var seq__25719_26275__$1 = temp__5825__auto___26274;
if(cljs.core.chunked_seq_QMARK_(seq__25719_26275__$1)){
var c__5694__auto___26276 = cljs.core.chunk_first(seq__25719_26275__$1);
var G__26277 = cljs.core.chunk_rest(seq__25719_26275__$1);
var G__26278 = c__5694__auto___26276;
var G__26279 = cljs.core.count(c__5694__auto___26276);
var G__26280 = (0);
seq__25719_26265 = G__26277;
chunk__25720_26266 = G__26278;
count__25721_26267 = G__26279;
i__25722_26268 = G__26280;
continue;
} else {
var test_26281 = cljs.core.first(seq__25719_26275__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26281,":");


var G__26282 = cljs.core.next(seq__25719_26275__$1);
var G__26283 = null;
var G__26284 = (0);
var G__26285 = (0);
seq__25719_26265 = G__26282;
chunk__25720_26266 = G__26283;
count__25721_26267 = G__26284;
i__25722_26268 = G__26285;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26264);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26264);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26286 = seq__25696_26255;
var G__26287 = chunk__25697_26256;
var G__26288 = count__25698_26257;
var G__26289 = (i__25699_26258 + (1));
seq__25696_26255 = G__26286;
chunk__25697_26256 = G__26287;
count__25698_26257 = G__26288;
i__25699_26258 = G__26289;
continue;
} else {
var temp__5825__auto___26290 = cljs.core.seq(seq__25696_26255);
if(temp__5825__auto___26290){
var seq__25696_26291__$1 = temp__5825__auto___26290;
if(cljs.core.chunked_seq_QMARK_(seq__25696_26291__$1)){
var c__5694__auto___26292 = cljs.core.chunk_first(seq__25696_26291__$1);
var G__26293 = cljs.core.chunk_rest(seq__25696_26291__$1);
var G__26294 = c__5694__auto___26292;
var G__26295 = cljs.core.count(c__5694__auto___26292);
var G__26296 = (0);
seq__25696_26255 = G__26293;
chunk__25697_26256 = G__26294;
count__25698_26257 = G__26295;
i__25699_26258 = G__26296;
continue;
} else {
var map__25723_26297 = cljs.core.first(seq__25696_26291__$1);
var map__25723_26298__$1 = cljs.core.__destructure_map(map__25723_26297);
var ts_26299 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25723_26298__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25724_26300 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25723_26298__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25724_26301__$1 = cljs.core.__destructure_map(map__25724_26300);
var then_26302 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25724_26301__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25725_26303 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26299));
var chunk__25726_26304 = null;
var count__25727_26305 = (0);
var i__25728_26306 = (0);
while(true){
if((i__25728_26306 < count__25727_26305)){
var test_26307 = chunk__25726_26304.cljs$core$IIndexed$_nth$arity$2(null,i__25728_26306);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26307,":");


var G__26308 = seq__25725_26303;
var G__26309 = chunk__25726_26304;
var G__26310 = count__25727_26305;
var G__26311 = (i__25728_26306 + (1));
seq__25725_26303 = G__26308;
chunk__25726_26304 = G__26309;
count__25727_26305 = G__26310;
i__25728_26306 = G__26311;
continue;
} else {
var temp__5825__auto___26312__$1 = cljs.core.seq(seq__25725_26303);
if(temp__5825__auto___26312__$1){
var seq__25725_26313__$1 = temp__5825__auto___26312__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25725_26313__$1)){
var c__5694__auto___26314 = cljs.core.chunk_first(seq__25725_26313__$1);
var G__26315 = cljs.core.chunk_rest(seq__25725_26313__$1);
var G__26316 = c__5694__auto___26314;
var G__26317 = cljs.core.count(c__5694__auto___26314);
var G__26318 = (0);
seq__25725_26303 = G__26315;
chunk__25726_26304 = G__26316;
count__25727_26305 = G__26317;
i__25728_26306 = G__26318;
continue;
} else {
var test_26319 = cljs.core.first(seq__25725_26313__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26319,":");


var G__26320 = cljs.core.next(seq__25725_26313__$1);
var G__26321 = null;
var G__26322 = (0);
var G__26323 = (0);
seq__25725_26303 = G__26320;
chunk__25726_26304 = G__26321;
count__25727_26305 = G__26322;
i__25728_26306 = G__26323;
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


var G__26324 = cljs.core.next(seq__25696_26291__$1);
var G__26325 = null;
var G__26326 = (0);
var G__26327 = (0);
seq__25696_26255 = G__26324;
chunk__25697_26256 = G__26325;
count__25698_26257 = G__26326;
i__25699_26258 = G__26327;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25738){
var map__25739 = p__25738;
var map__25739__$1 = cljs.core.__destructure_map(map__25739);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25739__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25739__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25741 = env;
var G__25742 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25741,G__25742) : cljs.compiler.resolve_type.call(null,G__25741,G__25742));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25743 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25743,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25743,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25740_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25740_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25740_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25746 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25746)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25746;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25747 = env;
var G__25748 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25747,G__25748) : cljs.compiler.resolve_type.call(null,G__25747,G__25748));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25749_SHARP_){
return cljs.compiler.resolve_type(env,p1__25749_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25752 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25753 = cljs.core.seq(vec__25752);
var first__25754 = cljs.core.first(seq__25753);
var seq__25753__$1 = cljs.core.next(seq__25753);
var p = first__25754;
var first__25754__$1 = cljs.core.first(seq__25753__$1);
var seq__25753__$2 = cljs.core.next(seq__25753__$1);
var ts = first__25754__$1;
var first__25754__$2 = cljs.core.first(seq__25753__$2);
var seq__25753__$3 = cljs.core.next(seq__25753__$2);
var n = first__25754__$2;
var xs = seq__25753__$3;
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
var vec__25755 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25756 = cljs.core.seq(vec__25755);
var first__25757 = cljs.core.first(seq__25756);
var seq__25756__$1 = cljs.core.next(seq__25756);
var p = first__25757;
var first__25757__$1 = cljs.core.first(seq__25756__$1);
var seq__25756__$2 = cljs.core.next(seq__25756__$1);
var ts = first__25757__$1;
var xs = seq__25756__$2;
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
var G__25759 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25758 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25758.cljs$core$IFn$_invoke$arity$1 ? fexpr__25758.cljs$core$IFn$_invoke$arity$1(G__25759) : fexpr__25758.call(null,G__25759));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25762 = arguments.length;
switch (G__25762) {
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
var vec__25771 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25760_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25760_SHARP_);
} else {
return p1__25760_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25772 = cljs.core.seq(vec__25771);
var first__25773 = cljs.core.first(seq__25772);
var seq__25772__$1 = cljs.core.next(seq__25772);
var x = first__25773;
var ys = seq__25772__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25774 = cljs.core.seq(ys);
var chunk__25775 = null;
var count__25776 = (0);
var i__25777 = (0);
while(true){
if((i__25777 < count__25776)){
var next_line = chunk__25775.cljs$core$IIndexed$_nth$arity$2(null,i__25777);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26339 = seq__25774;
var G__26340 = chunk__25775;
var G__26341 = count__25776;
var G__26342 = (i__25777 + (1));
seq__25774 = G__26339;
chunk__25775 = G__26340;
count__25776 = G__26341;
i__25777 = G__26342;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25774);
if(temp__5825__auto__){
var seq__25774__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25774__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25774__$1);
var G__26343 = cljs.core.chunk_rest(seq__25774__$1);
var G__26344 = c__5694__auto__;
var G__26345 = cljs.core.count(c__5694__auto__);
var G__26346 = (0);
seq__25774 = G__26343;
chunk__25775 = G__26344;
count__25776 = G__26345;
i__25777 = G__26346;
continue;
} else {
var next_line = cljs.core.first(seq__25774__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26347 = cljs.core.next(seq__25774__$1);
var G__26348 = null;
var G__26349 = (0);
var G__26350 = (0);
seq__25774 = G__26347;
chunk__25775 = G__26348;
count__25776 = G__26349;
i__25777 = G__26350;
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

var seq__25778_26351 = cljs.core.seq(docs__$2);
var chunk__25779_26352 = null;
var count__25780_26353 = (0);
var i__25781_26354 = (0);
while(true){
if((i__25781_26354 < count__25780_26353)){
var e_26355 = chunk__25779_26352.cljs$core$IIndexed$_nth$arity$2(null,i__25781_26354);
if(cljs.core.truth_(e_26355)){
print_comment_lines(e_26355);
} else {
}


var G__26356 = seq__25778_26351;
var G__26357 = chunk__25779_26352;
var G__26358 = count__25780_26353;
var G__26359 = (i__25781_26354 + (1));
seq__25778_26351 = G__26356;
chunk__25779_26352 = G__26357;
count__25780_26353 = G__26358;
i__25781_26354 = G__26359;
continue;
} else {
var temp__5825__auto___26360 = cljs.core.seq(seq__25778_26351);
if(temp__5825__auto___26360){
var seq__25778_26361__$1 = temp__5825__auto___26360;
if(cljs.core.chunked_seq_QMARK_(seq__25778_26361__$1)){
var c__5694__auto___26362 = cljs.core.chunk_first(seq__25778_26361__$1);
var G__26363 = cljs.core.chunk_rest(seq__25778_26361__$1);
var G__26364 = c__5694__auto___26362;
var G__26365 = cljs.core.count(c__5694__auto___26362);
var G__26366 = (0);
seq__25778_26351 = G__26363;
chunk__25779_26352 = G__26364;
count__25780_26353 = G__26365;
i__25781_26354 = G__26366;
continue;
} else {
var e_26367 = cljs.core.first(seq__25778_26361__$1);
if(cljs.core.truth_(e_26367)){
print_comment_lines(e_26367);
} else {
}


var G__26368 = cljs.core.next(seq__25778_26361__$1);
var G__26369 = null;
var G__26370 = (0);
var G__26371 = (0);
seq__25778_26351 = G__26368;
chunk__25779_26352 = G__26369;
count__25780_26353 = G__26370;
i__25781_26354 = G__26371;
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
var and__5160__auto__ = cljs.core.some((function (p1__25783_SHARP_){
return goog.string.startsWith(p1__25783_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25784){
var map__25785 = p__25784;
var map__25785__$1 = cljs.core.__destructure_map(map__25785);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25785__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25786){
var map__25787 = p__25786;
var map__25787__$1 = cljs.core.__destructure_map(map__25787);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25787__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25787__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25787__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25788_26383 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25789_26384 = null;
var count__25790_26385 = (0);
var i__25791_26386 = (0);
while(true){
if((i__25791_26386 < count__25790_26385)){
var vec__25798_26388 = chunk__25789_26384.cljs$core$IIndexed$_nth$arity$2(null,i__25791_26386);
var i_26389 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25798_26388,(0),null);
var param_26390 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25798_26388,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26390);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26395 = seq__25788_26383;
var G__26396 = chunk__25789_26384;
var G__26397 = count__25790_26385;
var G__26398 = (i__25791_26386 + (1));
seq__25788_26383 = G__26395;
chunk__25789_26384 = G__26396;
count__25790_26385 = G__26397;
i__25791_26386 = G__26398;
continue;
} else {
var temp__5825__auto___26399 = cljs.core.seq(seq__25788_26383);
if(temp__5825__auto___26399){
var seq__25788_26400__$1 = temp__5825__auto___26399;
if(cljs.core.chunked_seq_QMARK_(seq__25788_26400__$1)){
var c__5694__auto___26401 = cljs.core.chunk_first(seq__25788_26400__$1);
var G__26402 = cljs.core.chunk_rest(seq__25788_26400__$1);
var G__26403 = c__5694__auto___26401;
var G__26404 = cljs.core.count(c__5694__auto___26401);
var G__26405 = (0);
seq__25788_26383 = G__26402;
chunk__25789_26384 = G__26403;
count__25790_26385 = G__26404;
i__25791_26386 = G__26405;
continue;
} else {
var vec__25801_26406 = cljs.core.first(seq__25788_26400__$1);
var i_26407 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25801_26406,(0),null);
var param_26408 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25801_26406,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26408);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26409 = cljs.core.next(seq__25788_26400__$1);
var G__26410 = null;
var G__26411 = (0);
var G__26412 = (0);
seq__25788_26383 = G__26409;
chunk__25789_26384 = G__26410;
count__25790_26385 = G__26411;
i__25791_26386 = G__26412;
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

var seq__25804_26413 = cljs.core.seq(params);
var chunk__25805_26414 = null;
var count__25806_26415 = (0);
var i__25807_26416 = (0);
while(true){
if((i__25807_26416 < count__25806_26415)){
var param_26417 = chunk__25805_26414.cljs$core$IIndexed$_nth$arity$2(null,i__25807_26416);
cljs.compiler.emit(param_26417);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26417,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26418 = seq__25804_26413;
var G__26419 = chunk__25805_26414;
var G__26420 = count__25806_26415;
var G__26421 = (i__25807_26416 + (1));
seq__25804_26413 = G__26418;
chunk__25805_26414 = G__26419;
count__25806_26415 = G__26420;
i__25807_26416 = G__26421;
continue;
} else {
var temp__5825__auto___26422 = cljs.core.seq(seq__25804_26413);
if(temp__5825__auto___26422){
var seq__25804_26423__$1 = temp__5825__auto___26422;
if(cljs.core.chunked_seq_QMARK_(seq__25804_26423__$1)){
var c__5694__auto___26424 = cljs.core.chunk_first(seq__25804_26423__$1);
var G__26425 = cljs.core.chunk_rest(seq__25804_26423__$1);
var G__26426 = c__5694__auto___26424;
var G__26427 = cljs.core.count(c__5694__auto___26424);
var G__26428 = (0);
seq__25804_26413 = G__26425;
chunk__25805_26414 = G__26426;
count__25806_26415 = G__26427;
i__25807_26416 = G__26428;
continue;
} else {
var param_26429 = cljs.core.first(seq__25804_26423__$1);
cljs.compiler.emit(param_26429);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26429,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26438 = cljs.core.next(seq__25804_26423__$1);
var G__26439 = null;
var G__26440 = (0);
var G__26441 = (0);
seq__25804_26413 = G__26438;
chunk__25805_26414 = G__26439;
count__25806_26415 = G__26440;
i__25807_26416 = G__26441;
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

var seq__25808_26442 = cljs.core.seq(params);
var chunk__25809_26443 = null;
var count__25810_26444 = (0);
var i__25811_26445 = (0);
while(true){
if((i__25811_26445 < count__25810_26444)){
var param_26446 = chunk__25809_26443.cljs$core$IIndexed$_nth$arity$2(null,i__25811_26445);
cljs.compiler.emit(param_26446);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26446,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26447 = seq__25808_26442;
var G__26448 = chunk__25809_26443;
var G__26449 = count__25810_26444;
var G__26450 = (i__25811_26445 + (1));
seq__25808_26442 = G__26447;
chunk__25809_26443 = G__26448;
count__25810_26444 = G__26449;
i__25811_26445 = G__26450;
continue;
} else {
var temp__5825__auto___26451 = cljs.core.seq(seq__25808_26442);
if(temp__5825__auto___26451){
var seq__25808_26452__$1 = temp__5825__auto___26451;
if(cljs.core.chunked_seq_QMARK_(seq__25808_26452__$1)){
var c__5694__auto___26453 = cljs.core.chunk_first(seq__25808_26452__$1);
var G__26454 = cljs.core.chunk_rest(seq__25808_26452__$1);
var G__26455 = c__5694__auto___26453;
var G__26456 = cljs.core.count(c__5694__auto___26453);
var G__26457 = (0);
seq__25808_26442 = G__26454;
chunk__25809_26443 = G__26455;
count__25810_26444 = G__26456;
i__25811_26445 = G__26457;
continue;
} else {
var param_26458 = cljs.core.first(seq__25808_26452__$1);
cljs.compiler.emit(param_26458);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26458,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26459 = cljs.core.next(seq__25808_26452__$1);
var G__26460 = null;
var G__26461 = (0);
var G__26462 = (0);
seq__25808_26442 = G__26459;
chunk__25809_26443 = G__26460;
count__25810_26444 = G__26461;
i__25811_26445 = G__26462;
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
var seq__25813 = cljs.core.seq(params);
var chunk__25814 = null;
var count__25815 = (0);
var i__25816 = (0);
while(true){
if((i__25816 < count__25815)){
var param = chunk__25814.cljs$core$IIndexed$_nth$arity$2(null,i__25816);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26463 = seq__25813;
var G__26464 = chunk__25814;
var G__26465 = count__25815;
var G__26466 = (i__25816 + (1));
seq__25813 = G__26463;
chunk__25814 = G__26464;
count__25815 = G__26465;
i__25816 = G__26466;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25813);
if(temp__5825__auto__){
var seq__25813__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25813__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25813__$1);
var G__26467 = cljs.core.chunk_rest(seq__25813__$1);
var G__26469 = c__5694__auto__;
var G__26470 = cljs.core.count(c__5694__auto__);
var G__26471 = (0);
seq__25813 = G__26467;
chunk__25814 = G__26469;
count__25815 = G__26470;
i__25816 = G__26471;
continue;
} else {
var param = cljs.core.first(seq__25813__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26472 = cljs.core.next(seq__25813__$1);
var G__26473 = null;
var G__26474 = (0);
var G__26475 = (0);
seq__25813 = G__26472;
chunk__25814 = G__26473;
count__25815 = G__26474;
i__25816 = G__26475;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25817){
var map__25818 = p__25817;
var map__25818__$1 = cljs.core.__destructure_map(map__25818);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25819){
var map__25820 = p__25819;
var map__25820__$1 = cljs.core.__destructure_map(map__25820);
var f = map__25820__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26483__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26484 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26483__$1);
var delegate_name_26485 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26484)+"__delegate");
var async_26486 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26485," = ",(cljs.core.truth_(async_26486)?"async ":null),"function (");

var seq__25821_26487 = cljs.core.seq(params);
var chunk__25822_26488 = null;
var count__25823_26489 = (0);
var i__25824_26490 = (0);
while(true){
if((i__25824_26490 < count__25823_26489)){
var param_26491 = chunk__25822_26488.cljs$core$IIndexed$_nth$arity$2(null,i__25824_26490);
cljs.compiler.emit(param_26491);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26491,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26492 = seq__25821_26487;
var G__26493 = chunk__25822_26488;
var G__26494 = count__25823_26489;
var G__26495 = (i__25824_26490 + (1));
seq__25821_26487 = G__26492;
chunk__25822_26488 = G__26493;
count__25823_26489 = G__26494;
i__25824_26490 = G__26495;
continue;
} else {
var temp__5825__auto___26496 = cljs.core.seq(seq__25821_26487);
if(temp__5825__auto___26496){
var seq__25821_26497__$1 = temp__5825__auto___26496;
if(cljs.core.chunked_seq_QMARK_(seq__25821_26497__$1)){
var c__5694__auto___26503 = cljs.core.chunk_first(seq__25821_26497__$1);
var G__26504 = cljs.core.chunk_rest(seq__25821_26497__$1);
var G__26505 = c__5694__auto___26503;
var G__26506 = cljs.core.count(c__5694__auto___26503);
var G__26507 = (0);
seq__25821_26487 = G__26504;
chunk__25822_26488 = G__26505;
count__25823_26489 = G__26506;
i__25824_26490 = G__26507;
continue;
} else {
var param_26508 = cljs.core.first(seq__25821_26497__$1);
cljs.compiler.emit(param_26508);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26508,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26513 = cljs.core.next(seq__25821_26497__$1);
var G__26514 = null;
var G__26515 = (0);
var G__26516 = (0);
seq__25821_26487 = G__26513;
chunk__25822_26488 = G__26514;
count__25823_26489 = G__26515;
i__25824_26490 = G__26516;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26484," = ",(cljs.core.truth_(async_26486)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26517 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26517,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26485,".call(this,");

var seq__25826_26518 = cljs.core.seq(params);
var chunk__25827_26519 = null;
var count__25828_26520 = (0);
var i__25829_26521 = (0);
while(true){
if((i__25829_26521 < count__25828_26520)){
var param_26522 = chunk__25827_26519.cljs$core$IIndexed$_nth$arity$2(null,i__25829_26521);
cljs.compiler.emit(param_26522);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26522,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26523 = seq__25826_26518;
var G__26524 = chunk__25827_26519;
var G__26525 = count__25828_26520;
var G__26526 = (i__25829_26521 + (1));
seq__25826_26518 = G__26523;
chunk__25827_26519 = G__26524;
count__25828_26520 = G__26525;
i__25829_26521 = G__26526;
continue;
} else {
var temp__5825__auto___26527 = cljs.core.seq(seq__25826_26518);
if(temp__5825__auto___26527){
var seq__25826_26528__$1 = temp__5825__auto___26527;
if(cljs.core.chunked_seq_QMARK_(seq__25826_26528__$1)){
var c__5694__auto___26529 = cljs.core.chunk_first(seq__25826_26528__$1);
var G__26530 = cljs.core.chunk_rest(seq__25826_26528__$1);
var G__26531 = c__5694__auto___26529;
var G__26532 = cljs.core.count(c__5694__auto___26529);
var G__26533 = (0);
seq__25826_26518 = G__26530;
chunk__25827_26519 = G__26531;
count__25828_26520 = G__26532;
i__25829_26521 = G__26533;
continue;
} else {
var param_26534 = cljs.core.first(seq__25826_26528__$1);
cljs.compiler.emit(param_26534);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26534,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26535 = cljs.core.next(seq__25826_26528__$1);
var G__26536 = null;
var G__26537 = (0);
var G__26538 = (0);
seq__25826_26518 = G__26535;
chunk__25827_26519 = G__26536;
count__25828_26520 = G__26537;
i__25829_26521 = G__26538;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26484,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26484,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26483__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26484,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26485,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26484,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25833){
var map__25834 = p__25833;
var map__25834__$1 = cljs.core.__destructure_map(map__25834);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25834__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25830_SHARP_){
var and__5160__auto__ = p1__25830_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25830_SHARP_));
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
var name_26543__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26544 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26543__$1);
var maxparams_26545 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26546 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26544)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26547 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25831_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25831_SHARP_)));
}),cljs.core.seq(mmap_26546));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26544," = null;");

var seq__25835_26556 = cljs.core.seq(ms_26547);
var chunk__25836_26557 = null;
var count__25837_26558 = (0);
var i__25838_26559 = (0);
while(true){
if((i__25838_26559 < count__25837_26558)){
var vec__25845_26564 = chunk__25836_26557.cljs$core$IIndexed$_nth$arity$2(null,i__25838_26559);
var n_26565 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25845_26564,(0),null);
var meth_26566 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25845_26564,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26565," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26566))){
cljs.compiler.emit_variadic_fn_method(meth_26566);
} else {
cljs.compiler.emit_fn_method(meth_26566);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26567 = seq__25835_26556;
var G__26568 = chunk__25836_26557;
var G__26569 = count__25837_26558;
var G__26570 = (i__25838_26559 + (1));
seq__25835_26556 = G__26567;
chunk__25836_26557 = G__26568;
count__25837_26558 = G__26569;
i__25838_26559 = G__26570;
continue;
} else {
var temp__5825__auto___26571 = cljs.core.seq(seq__25835_26556);
if(temp__5825__auto___26571){
var seq__25835_26572__$1 = temp__5825__auto___26571;
if(cljs.core.chunked_seq_QMARK_(seq__25835_26572__$1)){
var c__5694__auto___26573 = cljs.core.chunk_first(seq__25835_26572__$1);
var G__26574 = cljs.core.chunk_rest(seq__25835_26572__$1);
var G__26575 = c__5694__auto___26573;
var G__26576 = cljs.core.count(c__5694__auto___26573);
var G__26577 = (0);
seq__25835_26556 = G__26574;
chunk__25836_26557 = G__26575;
count__25837_26558 = G__26576;
i__25838_26559 = G__26577;
continue;
} else {
var vec__25848_26578 = cljs.core.first(seq__25835_26572__$1);
var n_26579 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25848_26578,(0),null);
var meth_26580 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25848_26578,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26579," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26580))){
cljs.compiler.emit_variadic_fn_method(meth_26580);
} else {
cljs.compiler.emit_fn_method(meth_26580);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26581 = cljs.core.next(seq__25835_26572__$1);
var G__26582 = null;
var G__26583 = (0);
var G__26584 = (0);
seq__25835_26556 = G__26581;
chunk__25836_26557 = G__26582;
count__25837_26558 = G__26583;
i__25838_26559 = G__26584;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26544," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26545),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26545)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26545));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25851_26585 = cljs.core.seq(ms_26547);
var chunk__25852_26586 = null;
var count__25853_26587 = (0);
var i__25854_26588 = (0);
while(true){
if((i__25854_26588 < count__25853_26587)){
var vec__25861_26593 = chunk__25852_26586.cljs$core$IIndexed$_nth$arity$2(null,i__25854_26588);
var n_26594 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25861_26593,(0),null);
var meth_26595 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25861_26593,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26595))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26596 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26596," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26597 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26596," = new cljs.core.IndexedSeq(",a_26597,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26594,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26545)),(((cljs.core.count(maxparams_26545) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26596,");"], 0));
} else {
var pcnt_26598 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26595));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26598,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26594,".call(this",(((pcnt_26598 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26598,maxparams_26545)),null,(1),null)),(2),null))),");");
}


var G__26599 = seq__25851_26585;
var G__26600 = chunk__25852_26586;
var G__26601 = count__25853_26587;
var G__26602 = (i__25854_26588 + (1));
seq__25851_26585 = G__26599;
chunk__25852_26586 = G__26600;
count__25853_26587 = G__26601;
i__25854_26588 = G__26602;
continue;
} else {
var temp__5825__auto___26603 = cljs.core.seq(seq__25851_26585);
if(temp__5825__auto___26603){
var seq__25851_26604__$1 = temp__5825__auto___26603;
if(cljs.core.chunked_seq_QMARK_(seq__25851_26604__$1)){
var c__5694__auto___26605 = cljs.core.chunk_first(seq__25851_26604__$1);
var G__26606 = cljs.core.chunk_rest(seq__25851_26604__$1);
var G__26607 = c__5694__auto___26605;
var G__26608 = cljs.core.count(c__5694__auto___26605);
var G__26609 = (0);
seq__25851_26585 = G__26606;
chunk__25852_26586 = G__26607;
count__25853_26587 = G__26608;
i__25854_26588 = G__26609;
continue;
} else {
var vec__25864_26610 = cljs.core.first(seq__25851_26604__$1);
var n_26611 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26610,(0),null);
var meth_26612 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864_26610,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26612))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26613 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26613," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26614 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26613," = new cljs.core.IndexedSeq(",a_26614,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26611,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26545)),(((cljs.core.count(maxparams_26545) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26613,");"], 0));
} else {
var pcnt_26615 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26612));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26615,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26611,".call(this",(((pcnt_26615 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26615,maxparams_26545)),null,(1),null)),(2),null))),");");
}


var G__26616 = cljs.core.next(seq__25851_26604__$1);
var G__26617 = null;
var G__26618 = (0);
var G__26619 = (0);
seq__25851_26585 = G__26616;
chunk__25852_26586 = G__26617;
count__25853_26587 = G__26618;
i__25854_26588 = G__26619;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26620 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26547)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26620,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26544,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26544,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25832_SHARP_){
var vec__25875 = p1__25832_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25875,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25875,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26547),".cljs$lang$applyTo;");
} else {
}

var seq__25878_26635 = cljs.core.seq(ms_26547);
var chunk__25879_26636 = null;
var count__25880_26637 = (0);
var i__25881_26638 = (0);
while(true){
if((i__25881_26638 < count__25880_26637)){
var vec__25888_26639 = chunk__25879_26636.cljs$core$IIndexed$_nth$arity$2(null,i__25881_26638);
var n_26640 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25888_26639,(0),null);
var meth_26641 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25888_26639,(1),null);
var c_26642 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26641));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26641))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26544,".cljs$core$IFn$_invoke$arity$variadic = ",n_26640,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26544,".cljs$core$IFn$_invoke$arity$",c_26642," = ",n_26640,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26643 = seq__25878_26635;
var G__26644 = chunk__25879_26636;
var G__26645 = count__25880_26637;
var G__26646 = (i__25881_26638 + (1));
seq__25878_26635 = G__26643;
chunk__25879_26636 = G__26644;
count__25880_26637 = G__26645;
i__25881_26638 = G__26646;
continue;
} else {
var temp__5825__auto___26647 = cljs.core.seq(seq__25878_26635);
if(temp__5825__auto___26647){
var seq__25878_26648__$1 = temp__5825__auto___26647;
if(cljs.core.chunked_seq_QMARK_(seq__25878_26648__$1)){
var c__5694__auto___26649 = cljs.core.chunk_first(seq__25878_26648__$1);
var G__26650 = cljs.core.chunk_rest(seq__25878_26648__$1);
var G__26651 = c__5694__auto___26649;
var G__26652 = cljs.core.count(c__5694__auto___26649);
var G__26653 = (0);
seq__25878_26635 = G__26650;
chunk__25879_26636 = G__26651;
count__25880_26637 = G__26652;
i__25881_26638 = G__26653;
continue;
} else {
var vec__25891_26654 = cljs.core.first(seq__25878_26648__$1);
var n_26655 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25891_26654,(0),null);
var meth_26656 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25891_26654,(1),null);
var c_26657 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26656));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26656))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26544,".cljs$core$IFn$_invoke$arity$variadic = ",n_26655,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26544,".cljs$core$IFn$_invoke$arity$",c_26657," = ",n_26655,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26658 = cljs.core.next(seq__25878_26648__$1);
var G__26659 = null;
var G__26660 = (0);
var G__26661 = (0);
seq__25878_26635 = G__26658;
chunk__25879_26636 = G__26659;
count__25880_26637 = G__26660;
i__25881_26638 = G__26661;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26544,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25894){
var map__25895 = p__25894;
var map__25895__$1 = cljs.core.__destructure_map(map__25895);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25895__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25895__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25895__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25896_26662 = cljs.core.seq(statements);
var chunk__25897_26663 = null;
var count__25898_26664 = (0);
var i__25899_26665 = (0);
while(true){
if((i__25899_26665 < count__25898_26664)){
var s_26666 = chunk__25897_26663.cljs$core$IIndexed$_nth$arity$2(null,i__25899_26665);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26666);


var G__26667 = seq__25896_26662;
var G__26668 = chunk__25897_26663;
var G__26669 = count__25898_26664;
var G__26670 = (i__25899_26665 + (1));
seq__25896_26662 = G__26667;
chunk__25897_26663 = G__26668;
count__25898_26664 = G__26669;
i__25899_26665 = G__26670;
continue;
} else {
var temp__5825__auto___26671 = cljs.core.seq(seq__25896_26662);
if(temp__5825__auto___26671){
var seq__25896_26672__$1 = temp__5825__auto___26671;
if(cljs.core.chunked_seq_QMARK_(seq__25896_26672__$1)){
var c__5694__auto___26673 = cljs.core.chunk_first(seq__25896_26672__$1);
var G__26674 = cljs.core.chunk_rest(seq__25896_26672__$1);
var G__26675 = c__5694__auto___26673;
var G__26676 = cljs.core.count(c__5694__auto___26673);
var G__26677 = (0);
seq__25896_26662 = G__26674;
chunk__25897_26663 = G__26675;
count__25898_26664 = G__26676;
i__25899_26665 = G__26677;
continue;
} else {
var s_26678 = cljs.core.first(seq__25896_26672__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26678);


var G__26679 = cljs.core.next(seq__25896_26672__$1);
var G__26680 = null;
var G__26681 = (0);
var G__26682 = (0);
seq__25896_26662 = G__26679;
chunk__25897_26663 = G__26680;
count__25898_26664 = G__26681;
i__25899_26665 = G__26682;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25900){
var map__25901 = p__25900;
var map__25901__$1 = cljs.core.__destructure_map(map__25901);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25903,is_loop){
var map__25906 = p__25903;
var map__25906__$1 = cljs.core.__destructure_map(map__25906);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25906__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25906__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25906__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25907_26687 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25908_26688 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25908_26688);

try{var seq__25909_26705 = cljs.core.seq(bindings);
var chunk__25910_26706 = null;
var count__25911_26707 = (0);
var i__25912_26708 = (0);
while(true){
if((i__25912_26708 < count__25911_26707)){
var map__25915_26709 = chunk__25910_26706.cljs$core$IIndexed$_nth$arity$2(null,i__25912_26708);
var map__25915_26710__$1 = cljs.core.__destructure_map(map__25915_26709);
var binding_26711 = map__25915_26710__$1;
var init_26712 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25915_26710__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26711);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26712,";");


var G__26713 = seq__25909_26705;
var G__26714 = chunk__25910_26706;
var G__26715 = count__25911_26707;
var G__26716 = (i__25912_26708 + (1));
seq__25909_26705 = G__26713;
chunk__25910_26706 = G__26714;
count__25911_26707 = G__26715;
i__25912_26708 = G__26716;
continue;
} else {
var temp__5825__auto___26717 = cljs.core.seq(seq__25909_26705);
if(temp__5825__auto___26717){
var seq__25909_26718__$1 = temp__5825__auto___26717;
if(cljs.core.chunked_seq_QMARK_(seq__25909_26718__$1)){
var c__5694__auto___26719 = cljs.core.chunk_first(seq__25909_26718__$1);
var G__26720 = cljs.core.chunk_rest(seq__25909_26718__$1);
var G__26721 = c__5694__auto___26719;
var G__26722 = cljs.core.count(c__5694__auto___26719);
var G__26723 = (0);
seq__25909_26705 = G__26720;
chunk__25910_26706 = G__26721;
count__25911_26707 = G__26722;
i__25912_26708 = G__26723;
continue;
} else {
var map__25916_26724 = cljs.core.first(seq__25909_26718__$1);
var map__25916_26725__$1 = cljs.core.__destructure_map(map__25916_26724);
var binding_26726 = map__25916_26725__$1;
var init_26727 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916_26725__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26726);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26727,";");


var G__26728 = cljs.core.next(seq__25909_26718__$1);
var G__26729 = null;
var G__26730 = (0);
var G__26731 = (0);
seq__25909_26705 = G__26728;
chunk__25910_26706 = G__26729;
count__25911_26707 = G__26730;
i__25912_26708 = G__26731;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25907_26687);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25917){
var map__25918 = p__25917;
var map__25918__$1 = cljs.core.__destructure_map(map__25918);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25918__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26732 = cljs.core.count(exprs);
var i_26733 = (0);
while(true){
if((i_26733 < n__5762__auto___26732)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26733) : temps.call(null,i_26733))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26733) : exprs.call(null,i_26733)),";");

var G__26734 = (i_26733 + (1));
i_26733 = G__26734;
continue;
} else {
}
break;
}

var n__5762__auto___26735 = cljs.core.count(exprs);
var i_26736 = (0);
while(true){
if((i_26736 < n__5762__auto___26735)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26736) : params.call(null,i_26736)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26736) : temps.call(null,i_26736)),";");

var G__26737 = (i_26736 + (1));
i_26736 = G__26737;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25921){
var map__25922 = p__25921;
var map__25922__$1 = cljs.core.__destructure_map(map__25922);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25922__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25922__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25922__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25924_26738 = cljs.core.seq(bindings);
var chunk__25925_26739 = null;
var count__25926_26740 = (0);
var i__25927_26741 = (0);
while(true){
if((i__25927_26741 < count__25926_26740)){
var map__25936_26742 = chunk__25925_26739.cljs$core$IIndexed$_nth$arity$2(null,i__25927_26741);
var map__25936_26743__$1 = cljs.core.__destructure_map(map__25936_26742);
var binding_26744 = map__25936_26743__$1;
var init_26745 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936_26743__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26744)," = ",init_26745,";");


var G__26747 = seq__25924_26738;
var G__26748 = chunk__25925_26739;
var G__26749 = count__25926_26740;
var G__26750 = (i__25927_26741 + (1));
seq__25924_26738 = G__26747;
chunk__25925_26739 = G__26748;
count__25926_26740 = G__26749;
i__25927_26741 = G__26750;
continue;
} else {
var temp__5825__auto___26751 = cljs.core.seq(seq__25924_26738);
if(temp__5825__auto___26751){
var seq__25924_26752__$1 = temp__5825__auto___26751;
if(cljs.core.chunked_seq_QMARK_(seq__25924_26752__$1)){
var c__5694__auto___26754 = cljs.core.chunk_first(seq__25924_26752__$1);
var G__26756 = cljs.core.chunk_rest(seq__25924_26752__$1);
var G__26757 = c__5694__auto___26754;
var G__26758 = cljs.core.count(c__5694__auto___26754);
var G__26759 = (0);
seq__25924_26738 = G__26756;
chunk__25925_26739 = G__26757;
count__25926_26740 = G__26758;
i__25927_26741 = G__26759;
continue;
} else {
var map__25937_26762 = cljs.core.first(seq__25924_26752__$1);
var map__25937_26763__$1 = cljs.core.__destructure_map(map__25937_26762);
var binding_26764 = map__25937_26763__$1;
var init_26765 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937_26763__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26764)," = ",init_26765,";");


var G__26766 = cljs.core.next(seq__25924_26752__$1);
var G__26767 = null;
var G__26768 = (0);
var G__26769 = (0);
seq__25924_26738 = G__26766;
chunk__25925_26739 = G__26767;
count__25926_26740 = G__26768;
i__25927_26741 = G__26769;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25940){
var map__25941 = p__25940;
var map__25941__$1 = cljs.core.__destructure_map(map__25941);
var expr = map__25941__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25941__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25941__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25941__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25945 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25945.cljs$core$IFn$_invoke$arity$1 ? fexpr__25945.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25945.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25946 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25946.cljs$core$IFn$_invoke$arity$1 ? fexpr__25946.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25946.call(null,first_arg_tag));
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
var vec__25942 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25938_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25938_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25939_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25939_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25942,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25942,(1),null);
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
var pimpl_26777 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26777,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26778 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26778,args)),(((mfa_26778 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26778,args)),"], 0))"], 0));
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
var G__25948 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25947 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25947.cljs$core$IFn$_invoke$arity$1 ? fexpr__25947.cljs$core$IFn$_invoke$arity$1(G__25948) : fexpr__25947.call(null,G__25948));
} else {
return and__5160__auto__;
}
})())){
var fprop_26779 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26779," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26779,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26779," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26779,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25949){
var map__25950 = p__25949;
var map__25950__$1 = cljs.core.__destructure_map(map__25950);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25950__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25950__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25950__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25951){
var map__25952 = p__25951;
var map__25952__$1 = cljs.core.__destructure_map(map__25952);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25952__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25952__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25952__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25952__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25952__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25953){
var map__25954 = p__25953;
var map__25954__$1 = cljs.core.__destructure_map(map__25954);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25954__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25954__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25954__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25955_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25955_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25956 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25956,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25956,(1),null);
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
var map__25959 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25959__$1 = cljs.core.__destructure_map(map__25959);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25959__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25959__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25960 = options;
var map__25960__$1 = cljs.core.__destructure_map(map__25960);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25960__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25960__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25960__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25961 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25967 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25967__$1 = cljs.core.__destructure_map(map__25967);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25967__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25967__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25961,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25961,(1),null);
var vec__25964 = (function (){var map__25968 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25968__$1 = cljs.core.__destructure_map(map__25968);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25968__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25968__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25964,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25964,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25969_26783 = cljs.core.seq(libs_to_load__$1);
var chunk__25970_26784 = null;
var count__25971_26785 = (0);
var i__25972_26786 = (0);
while(true){
if((i__25972_26786 < count__25971_26785)){
var lib_26787 = chunk__25970_26784.cljs$core$IIndexed$_nth$arity$2(null,i__25972_26786);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26787)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26787),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26787),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26787),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26787),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26787,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26787),"');");
}

}
}
}


var G__26788 = seq__25969_26783;
var G__26789 = chunk__25970_26784;
var G__26790 = count__25971_26785;
var G__26791 = (i__25972_26786 + (1));
seq__25969_26783 = G__26788;
chunk__25970_26784 = G__26789;
count__25971_26785 = G__26790;
i__25972_26786 = G__26791;
continue;
} else {
var temp__5825__auto___26792 = cljs.core.seq(seq__25969_26783);
if(temp__5825__auto___26792){
var seq__25969_26793__$1 = temp__5825__auto___26792;
if(cljs.core.chunked_seq_QMARK_(seq__25969_26793__$1)){
var c__5694__auto___26794 = cljs.core.chunk_first(seq__25969_26793__$1);
var G__26795 = cljs.core.chunk_rest(seq__25969_26793__$1);
var G__26796 = c__5694__auto___26794;
var G__26797 = cljs.core.count(c__5694__auto___26794);
var G__26798 = (0);
seq__25969_26783 = G__26795;
chunk__25970_26784 = G__26796;
count__25971_26785 = G__26797;
i__25972_26786 = G__26798;
continue;
} else {
var lib_26799 = cljs.core.first(seq__25969_26793__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26799)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26799),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26799),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26799),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26799),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26799,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26799),"');");
}

}
}
}


var G__26802 = cljs.core.next(seq__25969_26793__$1);
var G__26803 = null;
var G__26804 = (0);
var G__26805 = (0);
seq__25969_26783 = G__26802;
chunk__25970_26784 = G__26803;
count__25971_26785 = G__26804;
i__25972_26786 = G__26805;
continue;
}
} else {
}
}
break;
}

var seq__25973_26806 = cljs.core.seq(node_libs);
var chunk__25974_26807 = null;
var count__25975_26808 = (0);
var i__25976_26809 = (0);
while(true){
if((i__25976_26809 < count__25975_26808)){
var lib_26810 = chunk__25974_26807.cljs$core$IIndexed$_nth$arity$2(null,i__25976_26809);
var vec__25983_26811 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26810);
var lib_SINGLEQUOTE__26812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25983_26811,(0),null);
var sublib_26813 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25983_26811,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26810)," = require('",lib_SINGLEQUOTE__26812,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26813),";"], 0));


var G__26815 = seq__25973_26806;
var G__26816 = chunk__25974_26807;
var G__26817 = count__25975_26808;
var G__26818 = (i__25976_26809 + (1));
seq__25973_26806 = G__26815;
chunk__25974_26807 = G__26816;
count__25975_26808 = G__26817;
i__25976_26809 = G__26818;
continue;
} else {
var temp__5825__auto___26819 = cljs.core.seq(seq__25973_26806);
if(temp__5825__auto___26819){
var seq__25973_26820__$1 = temp__5825__auto___26819;
if(cljs.core.chunked_seq_QMARK_(seq__25973_26820__$1)){
var c__5694__auto___26821 = cljs.core.chunk_first(seq__25973_26820__$1);
var G__26822 = cljs.core.chunk_rest(seq__25973_26820__$1);
var G__26823 = c__5694__auto___26821;
var G__26824 = cljs.core.count(c__5694__auto___26821);
var G__26825 = (0);
seq__25973_26806 = G__26822;
chunk__25974_26807 = G__26823;
count__25975_26808 = G__26824;
i__25976_26809 = G__26825;
continue;
} else {
var lib_26826 = cljs.core.first(seq__25973_26820__$1);
var vec__25986_26827 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26826);
var lib_SINGLEQUOTE__26828 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25986_26827,(0),null);
var sublib_26829 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25986_26827,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26826)," = require('",lib_SINGLEQUOTE__26828,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26829),";"], 0));


var G__26830 = cljs.core.next(seq__25973_26820__$1);
var G__26831 = null;
var G__26832 = (0);
var G__26833 = (0);
seq__25973_26806 = G__26830;
chunk__25974_26807 = G__26831;
count__25975_26808 = G__26832;
i__25976_26809 = G__26833;
continue;
}
} else {
}
}
break;
}

var seq__25989_26834 = cljs.core.seq(goog_modules);
var chunk__25990_26835 = null;
var count__25991_26836 = (0);
var i__25992_26837 = (0);
while(true){
if((i__25992_26837 < count__25991_26836)){
var lib_26838 = chunk__25990_26835.cljs$core$IIndexed$_nth$arity$2(null,i__25992_26837);
var vec__25999_26839 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26838);
var lib_SINGLEQUOTE__26840 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25999_26839,(0),null);
var sublib_26841 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25999_26839,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26840,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26838)," = goog.module.get('",lib_SINGLEQUOTE__26840,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26841),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26842 = seq__25989_26834;
var G__26843 = chunk__25990_26835;
var G__26844 = count__25991_26836;
var G__26845 = (i__25992_26837 + (1));
seq__25989_26834 = G__26842;
chunk__25990_26835 = G__26843;
count__25991_26836 = G__26844;
i__25992_26837 = G__26845;
continue;
} else {
var temp__5825__auto___26846 = cljs.core.seq(seq__25989_26834);
if(temp__5825__auto___26846){
var seq__25989_26847__$1 = temp__5825__auto___26846;
if(cljs.core.chunked_seq_QMARK_(seq__25989_26847__$1)){
var c__5694__auto___26848 = cljs.core.chunk_first(seq__25989_26847__$1);
var G__26849 = cljs.core.chunk_rest(seq__25989_26847__$1);
var G__26850 = c__5694__auto___26848;
var G__26851 = cljs.core.count(c__5694__auto___26848);
var G__26852 = (0);
seq__25989_26834 = G__26849;
chunk__25990_26835 = G__26850;
count__25991_26836 = G__26851;
i__25992_26837 = G__26852;
continue;
} else {
var lib_26853 = cljs.core.first(seq__25989_26847__$1);
var vec__26002_26854 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26853);
var lib_SINGLEQUOTE__26855 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26002_26854,(0),null);
var sublib_26856 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26002_26854,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26855,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26853)," = goog.module.get('",lib_SINGLEQUOTE__26855,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26856),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26857 = cljs.core.next(seq__25989_26847__$1);
var G__26858 = null;
var G__26859 = (0);
var G__26860 = (0);
seq__25989_26834 = G__26857;
chunk__25990_26835 = G__26858;
count__25991_26836 = G__26859;
i__25992_26837 = G__26860;
continue;
}
} else {
}
}
break;
}

var seq__26005_26861 = cljs.core.seq(global_exports_libs);
var chunk__26006_26862 = null;
var count__26007_26863 = (0);
var i__26008_26864 = (0);
while(true){
if((i__26008_26864 < count__26007_26863)){
var lib_26865 = chunk__26006_26862.cljs$core$IIndexed$_nth$arity$2(null,i__26008_26864);
var map__26011_26866 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26865))));
var map__26011_26867__$1 = cljs.core.__destructure_map(map__26011_26866);
var global_exports_26868 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26011_26867__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26868,lib_26865,options);


var G__26869 = seq__26005_26861;
var G__26870 = chunk__26006_26862;
var G__26871 = count__26007_26863;
var G__26872 = (i__26008_26864 + (1));
seq__26005_26861 = G__26869;
chunk__26006_26862 = G__26870;
count__26007_26863 = G__26871;
i__26008_26864 = G__26872;
continue;
} else {
var temp__5825__auto___26873 = cljs.core.seq(seq__26005_26861);
if(temp__5825__auto___26873){
var seq__26005_26874__$1 = temp__5825__auto___26873;
if(cljs.core.chunked_seq_QMARK_(seq__26005_26874__$1)){
var c__5694__auto___26875 = cljs.core.chunk_first(seq__26005_26874__$1);
var G__26876 = cljs.core.chunk_rest(seq__26005_26874__$1);
var G__26877 = c__5694__auto___26875;
var G__26878 = cljs.core.count(c__5694__auto___26875);
var G__26879 = (0);
seq__26005_26861 = G__26876;
chunk__26006_26862 = G__26877;
count__26007_26863 = G__26878;
i__26008_26864 = G__26879;
continue;
} else {
var lib_26880 = cljs.core.first(seq__26005_26874__$1);
var map__26012_26881 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26880))));
var map__26012_26882__$1 = cljs.core.__destructure_map(map__26012_26881);
var global_exports_26883 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26012_26882__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26883,lib_26880,options);


var G__26884 = cljs.core.next(seq__26005_26874__$1);
var G__26885 = null;
var G__26886 = (0);
var G__26887 = (0);
seq__26005_26861 = G__26884;
chunk__26006_26862 = G__26885;
count__26007_26863 = G__26886;
i__26008_26864 = G__26887;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26013){
var map__26014 = p__26013;
var map__26014__$1 = cljs.core.__destructure_map(map__26014);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26014__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26015){
var map__26016 = p__26015;
var map__26016__$1 = cljs.core.__destructure_map(map__26016);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26016__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26017){
var map__26018 = p__26017;
var map__26018__$1 = cljs.core.__destructure_map(map__26018);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26018__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26018__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26018__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26018__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26018__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26019_26892 = cljs.core.seq(protocols);
var chunk__26020_26893 = null;
var count__26021_26894 = (0);
var i__26022_26895 = (0);
while(true){
if((i__26022_26895 < count__26021_26894)){
var protocol_26896 = chunk__26020_26893.cljs$core$IIndexed$_nth$arity$2(null,i__26022_26895);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26896))),"}");


var G__26897 = seq__26019_26892;
var G__26898 = chunk__26020_26893;
var G__26899 = count__26021_26894;
var G__26900 = (i__26022_26895 + (1));
seq__26019_26892 = G__26897;
chunk__26020_26893 = G__26898;
count__26021_26894 = G__26899;
i__26022_26895 = G__26900;
continue;
} else {
var temp__5825__auto___26901 = cljs.core.seq(seq__26019_26892);
if(temp__5825__auto___26901){
var seq__26019_26902__$1 = temp__5825__auto___26901;
if(cljs.core.chunked_seq_QMARK_(seq__26019_26902__$1)){
var c__5694__auto___26903 = cljs.core.chunk_first(seq__26019_26902__$1);
var G__26904 = cljs.core.chunk_rest(seq__26019_26902__$1);
var G__26905 = c__5694__auto___26903;
var G__26906 = cljs.core.count(c__5694__auto___26903);
var G__26907 = (0);
seq__26019_26892 = G__26904;
chunk__26020_26893 = G__26905;
count__26021_26894 = G__26906;
i__26022_26895 = G__26907;
continue;
} else {
var protocol_26908 = cljs.core.first(seq__26019_26902__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26908))),"}");


var G__26909 = cljs.core.next(seq__26019_26902__$1);
var G__26910 = null;
var G__26911 = (0);
var G__26912 = (0);
seq__26019_26892 = G__26909;
chunk__26020_26893 = G__26910;
count__26021_26894 = G__26911;
i__26022_26895 = G__26912;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26023_26913 = cljs.core.seq(fields__$1);
var chunk__26024_26914 = null;
var count__26025_26915 = (0);
var i__26026_26916 = (0);
while(true){
if((i__26026_26916 < count__26025_26915)){
var fld_26917 = chunk__26024_26914.cljs$core$IIndexed$_nth$arity$2(null,i__26026_26916);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26917," = ",fld_26917,";");


var G__26918 = seq__26023_26913;
var G__26919 = chunk__26024_26914;
var G__26920 = count__26025_26915;
var G__26921 = (i__26026_26916 + (1));
seq__26023_26913 = G__26918;
chunk__26024_26914 = G__26919;
count__26025_26915 = G__26920;
i__26026_26916 = G__26921;
continue;
} else {
var temp__5825__auto___26922 = cljs.core.seq(seq__26023_26913);
if(temp__5825__auto___26922){
var seq__26023_26923__$1 = temp__5825__auto___26922;
if(cljs.core.chunked_seq_QMARK_(seq__26023_26923__$1)){
var c__5694__auto___26924 = cljs.core.chunk_first(seq__26023_26923__$1);
var G__26925 = cljs.core.chunk_rest(seq__26023_26923__$1);
var G__26926 = c__5694__auto___26924;
var G__26927 = cljs.core.count(c__5694__auto___26924);
var G__26928 = (0);
seq__26023_26913 = G__26925;
chunk__26024_26914 = G__26926;
count__26025_26915 = G__26927;
i__26026_26916 = G__26928;
continue;
} else {
var fld_26929 = cljs.core.first(seq__26023_26923__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26929," = ",fld_26929,";");


var G__26930 = cljs.core.next(seq__26023_26923__$1);
var G__26931 = null;
var G__26932 = (0);
var G__26933 = (0);
seq__26023_26913 = G__26930;
chunk__26024_26914 = G__26931;
count__26025_26915 = G__26932;
i__26026_26916 = G__26933;
continue;
}
} else {
}
}
break;
}

var seq__26027_26934 = cljs.core.seq(pmasks);
var chunk__26028_26935 = null;
var count__26029_26936 = (0);
var i__26030_26937 = (0);
while(true){
if((i__26030_26937 < count__26029_26936)){
var vec__26037_26938 = chunk__26028_26935.cljs$core$IIndexed$_nth$arity$2(null,i__26030_26937);
var pno_26939 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26938,(0),null);
var pmask_26940 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26938,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26939,"$ = ",pmask_26940,";");


var G__26941 = seq__26027_26934;
var G__26942 = chunk__26028_26935;
var G__26943 = count__26029_26936;
var G__26944 = (i__26030_26937 + (1));
seq__26027_26934 = G__26941;
chunk__26028_26935 = G__26942;
count__26029_26936 = G__26943;
i__26030_26937 = G__26944;
continue;
} else {
var temp__5825__auto___26945 = cljs.core.seq(seq__26027_26934);
if(temp__5825__auto___26945){
var seq__26027_26946__$1 = temp__5825__auto___26945;
if(cljs.core.chunked_seq_QMARK_(seq__26027_26946__$1)){
var c__5694__auto___26947 = cljs.core.chunk_first(seq__26027_26946__$1);
var G__26948 = cljs.core.chunk_rest(seq__26027_26946__$1);
var G__26949 = c__5694__auto___26947;
var G__26950 = cljs.core.count(c__5694__auto___26947);
var G__26951 = (0);
seq__26027_26934 = G__26948;
chunk__26028_26935 = G__26949;
count__26029_26936 = G__26950;
i__26030_26937 = G__26951;
continue;
} else {
var vec__26040_26952 = cljs.core.first(seq__26027_26946__$1);
var pno_26953 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26952,(0),null);
var pmask_26954 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26952,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26953,"$ = ",pmask_26954,";");


var G__26955 = cljs.core.next(seq__26027_26946__$1);
var G__26956 = null;
var G__26957 = (0);
var G__26958 = (0);
seq__26027_26934 = G__26955;
chunk__26028_26935 = G__26956;
count__26029_26936 = G__26957;
i__26030_26937 = G__26958;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26043){
var map__26044 = p__26043;
var map__26044__$1 = cljs.core.__destructure_map(map__26044);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26044__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26044__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26044__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26044__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26044__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26045_26959 = cljs.core.seq(protocols);
var chunk__26046_26960 = null;
var count__26047_26961 = (0);
var i__26048_26962 = (0);
while(true){
if((i__26048_26962 < count__26047_26961)){
var protocol_26963 = chunk__26046_26960.cljs$core$IIndexed$_nth$arity$2(null,i__26048_26962);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26963))),"}");


var G__26964 = seq__26045_26959;
var G__26965 = chunk__26046_26960;
var G__26966 = count__26047_26961;
var G__26967 = (i__26048_26962 + (1));
seq__26045_26959 = G__26964;
chunk__26046_26960 = G__26965;
count__26047_26961 = G__26966;
i__26048_26962 = G__26967;
continue;
} else {
var temp__5825__auto___26968 = cljs.core.seq(seq__26045_26959);
if(temp__5825__auto___26968){
var seq__26045_26969__$1 = temp__5825__auto___26968;
if(cljs.core.chunked_seq_QMARK_(seq__26045_26969__$1)){
var c__5694__auto___26970 = cljs.core.chunk_first(seq__26045_26969__$1);
var G__26971 = cljs.core.chunk_rest(seq__26045_26969__$1);
var G__26972 = c__5694__auto___26970;
var G__26973 = cljs.core.count(c__5694__auto___26970);
var G__26974 = (0);
seq__26045_26959 = G__26971;
chunk__26046_26960 = G__26972;
count__26047_26961 = G__26973;
i__26048_26962 = G__26974;
continue;
} else {
var protocol_26975 = cljs.core.first(seq__26045_26969__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26975))),"}");


var G__26976 = cljs.core.next(seq__26045_26969__$1);
var G__26977 = null;
var G__26978 = (0);
var G__26979 = (0);
seq__26045_26959 = G__26976;
chunk__26046_26960 = G__26977;
count__26047_26961 = G__26978;
i__26048_26962 = G__26979;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26049_26980 = cljs.core.seq(fields__$1);
var chunk__26050_26981 = null;
var count__26051_26982 = (0);
var i__26052_26983 = (0);
while(true){
if((i__26052_26983 < count__26051_26982)){
var fld_26984 = chunk__26050_26981.cljs$core$IIndexed$_nth$arity$2(null,i__26052_26983);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26984," = ",fld_26984,";");


var G__26985 = seq__26049_26980;
var G__26986 = chunk__26050_26981;
var G__26987 = count__26051_26982;
var G__26988 = (i__26052_26983 + (1));
seq__26049_26980 = G__26985;
chunk__26050_26981 = G__26986;
count__26051_26982 = G__26987;
i__26052_26983 = G__26988;
continue;
} else {
var temp__5825__auto___26989 = cljs.core.seq(seq__26049_26980);
if(temp__5825__auto___26989){
var seq__26049_26990__$1 = temp__5825__auto___26989;
if(cljs.core.chunked_seq_QMARK_(seq__26049_26990__$1)){
var c__5694__auto___26991 = cljs.core.chunk_first(seq__26049_26990__$1);
var G__26992 = cljs.core.chunk_rest(seq__26049_26990__$1);
var G__26993 = c__5694__auto___26991;
var G__26994 = cljs.core.count(c__5694__auto___26991);
var G__26995 = (0);
seq__26049_26980 = G__26992;
chunk__26050_26981 = G__26993;
count__26051_26982 = G__26994;
i__26052_26983 = G__26995;
continue;
} else {
var fld_26996 = cljs.core.first(seq__26049_26990__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26996," = ",fld_26996,";");


var G__26997 = cljs.core.next(seq__26049_26990__$1);
var G__26998 = null;
var G__26999 = (0);
var G__27000 = (0);
seq__26049_26980 = G__26997;
chunk__26050_26981 = G__26998;
count__26051_26982 = G__26999;
i__26052_26983 = G__27000;
continue;
}
} else {
}
}
break;
}

var seq__26053_27001 = cljs.core.seq(pmasks);
var chunk__26054_27002 = null;
var count__26055_27003 = (0);
var i__26056_27004 = (0);
while(true){
if((i__26056_27004 < count__26055_27003)){
var vec__26063_27005 = chunk__26054_27002.cljs$core$IIndexed$_nth$arity$2(null,i__26056_27004);
var pno_27006 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_27005,(0),null);
var pmask_27007 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_27005,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27006,"$ = ",pmask_27007,";");


var G__27008 = seq__26053_27001;
var G__27009 = chunk__26054_27002;
var G__27010 = count__26055_27003;
var G__27011 = (i__26056_27004 + (1));
seq__26053_27001 = G__27008;
chunk__26054_27002 = G__27009;
count__26055_27003 = G__27010;
i__26056_27004 = G__27011;
continue;
} else {
var temp__5825__auto___27012 = cljs.core.seq(seq__26053_27001);
if(temp__5825__auto___27012){
var seq__26053_27013__$1 = temp__5825__auto___27012;
if(cljs.core.chunked_seq_QMARK_(seq__26053_27013__$1)){
var c__5694__auto___27014 = cljs.core.chunk_first(seq__26053_27013__$1);
var G__27015 = cljs.core.chunk_rest(seq__26053_27013__$1);
var G__27016 = c__5694__auto___27014;
var G__27017 = cljs.core.count(c__5694__auto___27014);
var G__27018 = (0);
seq__26053_27001 = G__27015;
chunk__26054_27002 = G__27016;
count__26055_27003 = G__27017;
i__26056_27004 = G__27018;
continue;
} else {
var vec__26066_27019 = cljs.core.first(seq__26053_27013__$1);
var pno_27020 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_27019,(0),null);
var pmask_27021 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_27019,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27020,"$ = ",pmask_27021,";");


var G__27022 = cljs.core.next(seq__26053_27013__$1);
var G__27023 = null;
var G__27024 = (0);
var G__27025 = (0);
seq__26053_27001 = G__27022;
chunk__26054_27002 = G__27023;
count__26055_27003 = G__27024;
i__26056_27004 = G__27025;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26069){
var map__26070 = p__26069;
var map__26070__$1 = cljs.core.__destructure_map(map__26070);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26071){
var map__26072 = p__26071;
var map__26072__$1 = cljs.core.__destructure_map(map__26072);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26077 = cljs.core.seq(table);
var chunk__26078 = null;
var count__26079 = (0);
var i__26080 = (0);
while(true){
if((i__26080 < count__26079)){
var vec__26087 = chunk__26078.cljs$core$IIndexed$_nth$arity$2(null,i__26080);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26087,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26087,(1),null);
var ns_27031 = cljs.core.namespace(sym);
var name_27032 = cljs.core.name(sym);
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


var G__27033 = seq__26077;
var G__27034 = chunk__26078;
var G__27035 = count__26079;
var G__27036 = (i__26080 + (1));
seq__26077 = G__27033;
chunk__26078 = G__27034;
count__26079 = G__27035;
i__26080 = G__27036;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26077);
if(temp__5825__auto__){
var seq__26077__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26077__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26077__$1);
var G__27037 = cljs.core.chunk_rest(seq__26077__$1);
var G__27038 = c__5694__auto__;
var G__27039 = cljs.core.count(c__5694__auto__);
var G__27040 = (0);
seq__26077 = G__27037;
chunk__26078 = G__27038;
count__26079 = G__27039;
i__26080 = G__27040;
continue;
} else {
var vec__26090 = cljs.core.first(seq__26077__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(1),null);
var ns_27041 = cljs.core.namespace(sym);
var name_27042 = cljs.core.name(sym);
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


var G__27043 = cljs.core.next(seq__26077__$1);
var G__27044 = null;
var G__27045 = (0);
var G__27046 = (0);
seq__26077 = G__27043;
chunk__26078 = G__27044;
count__26079 = G__27045;
i__26080 = G__27046;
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
var G__26094 = arguments.length;
switch (G__26094) {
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
var k_27048 = cljs.core.first(ks);
var vec__26095_27049 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27048);
var top_27050 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26095_27049,(0),null);
var prefix_SINGLEQUOTE__27051 = vec__26095_27049;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27048)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27051) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27050)) || (cljs.core.contains_QMARK_(known_externs,top_27050)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27051)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27050);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27051)),";");
}
} else {
}

var m_27052 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27048);
if(cljs.core.empty_QMARK_(m_27052)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27051,m_27052,top_level,known_externs);
}

var G__27053 = cljs.core.next(ks);
ks = G__27053;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

