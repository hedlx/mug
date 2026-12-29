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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25295){
var map__25296 = p__25295;
var map__25296__$1 = cljs.core.__destructure_map(map__25296);
var name_var = map__25296__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25296__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25296__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25300 = info;
var map__25300__$1 = cljs.core.__destructure_map(map__25300);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25300__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25300__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25302 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25302) : cljs.compiler.munge.call(null,G__25302));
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
var G__25304 = arguments.length;
switch (G__25304) {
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
var G__25320 = cp;
switch (G__25320) {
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
var seq__25323_26118 = cljs.core.seq(s);
var chunk__25324_26119 = null;
var count__25325_26120 = (0);
var i__25326_26121 = (0);
while(true){
if((i__25326_26121 < count__25325_26120)){
var c_26122 = chunk__25324_26119.cljs$core$IIndexed$_nth$arity$2(null,i__25326_26121);
sb.append(cljs.compiler.escape_char(c_26122));


var G__26123 = seq__25323_26118;
var G__26124 = chunk__25324_26119;
var G__26125 = count__25325_26120;
var G__26126 = (i__25326_26121 + (1));
seq__25323_26118 = G__26123;
chunk__25324_26119 = G__26124;
count__25325_26120 = G__26125;
i__25326_26121 = G__26126;
continue;
} else {
var temp__5825__auto___26127 = cljs.core.seq(seq__25323_26118);
if(temp__5825__auto___26127){
var seq__25323_26128__$1 = temp__5825__auto___26127;
if(cljs.core.chunked_seq_QMARK_(seq__25323_26128__$1)){
var c__5694__auto___26129 = cljs.core.chunk_first(seq__25323_26128__$1);
var G__26130 = cljs.core.chunk_rest(seq__25323_26128__$1);
var G__26131 = c__5694__auto___26129;
var G__26132 = cljs.core.count(c__5694__auto___26129);
var G__26133 = (0);
seq__25323_26118 = G__26130;
chunk__25324_26119 = G__26131;
count__25325_26120 = G__26132;
i__25326_26121 = G__26133;
continue;
} else {
var c_26134 = cljs.core.first(seq__25323_26128__$1);
sb.append(cljs.compiler.escape_char(c_26134));


var G__26135 = cljs.core.next(seq__25323_26128__$1);
var G__26136 = null;
var G__26137 = (0);
var G__26138 = (0);
seq__25323_26118 = G__26135;
chunk__25324_26119 = G__26136;
count__25325_26120 = G__26137;
i__25326_26121 = G__26138;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25330 = cljs.core.get_global_hierarchy;
return (fexpr__25330.cljs$core$IFn$_invoke$arity$0 ? fexpr__25330.cljs$core$IFn$_invoke$arity$0() : fexpr__25330.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25335_26139 = ast;
var map__25335_26140__$1 = cljs.core.__destructure_map(map__25335_26139);
var env_26141 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25335_26140__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26141))){
var map__25336_26142 = env_26141;
var map__25336_26143__$1 = cljs.core.__destructure_map(map__25336_26142);
var line_26144 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25336_26143__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26145 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25336_26143__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25337 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25339 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25338 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25338.cljs$core$IFn$_invoke$arity$1 ? fexpr__25338.cljs$core$IFn$_invoke$arity$1(G__25339) : fexpr__25338.call(null,G__25339));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25337,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25337;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26144 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26145)?(column_26145 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25356 = arguments.length;
switch (G__25356) {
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
var len__5897__auto___26150 = arguments.length;
var i__5898__auto___26151 = (0);
while(true){
if((i__5898__auto___26151 < len__5897__auto___26150)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26151]));

var G__26152 = (i__5898__auto___26151 + (1));
i__5898__auto___26151 = G__26152;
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
var s_26153 = (function (){var G__25358 = a;
if((!(typeof a === 'string'))){
return G__25358.toString();
} else {
return G__25358;
}
})();
var temp__5829__auto___26154 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26154 == null)){
} else {
var sm_data_26155 = temp__5829__auto___26154;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26155,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25348_SHARP_){
return (p1__25348_SHARP_ + s_26153.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26153], 0));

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

var seq__25361 = cljs.core.seq(xs);
var chunk__25362 = null;
var count__25363 = (0);
var i__25364 = (0);
while(true){
if((i__25364 < count__25363)){
var x = chunk__25362.cljs$core$IIndexed$_nth$arity$2(null,i__25364);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26156 = seq__25361;
var G__26157 = chunk__25362;
var G__26158 = count__25363;
var G__26159 = (i__25364 + (1));
seq__25361 = G__26156;
chunk__25362 = G__26157;
count__25363 = G__26158;
i__25364 = G__26159;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25361);
if(temp__5825__auto__){
var seq__25361__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25361__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25361__$1);
var G__26160 = cljs.core.chunk_rest(seq__25361__$1);
var G__26161 = c__5694__auto__;
var G__26162 = cljs.core.count(c__5694__auto__);
var G__26163 = (0);
seq__25361 = G__26160;
chunk__25362 = G__26161;
count__25363 = G__26162;
i__25364 = G__26163;
continue;
} else {
var x = cljs.core.first(seq__25361__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26164 = cljs.core.next(seq__25361__$1);
var G__26165 = null;
var G__26166 = (0);
var G__26167 = (0);
seq__25361 = G__26164;
chunk__25362 = G__26165;
count__25363 = G__26166;
i__25364 = G__26167;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25350){
var G__25351 = cljs.core.first(seq25350);
var seq25350__$1 = cljs.core.next(seq25350);
var G__25352 = cljs.core.first(seq25350__$1);
var seq25350__$2 = cljs.core.next(seq25350__$1);
var G__25353 = cljs.core.first(seq25350__$2);
var seq25350__$3 = cljs.core.next(seq25350__$2);
var G__25354 = cljs.core.first(seq25350__$3);
var seq25350__$4 = cljs.core.next(seq25350__$3);
var G__25355 = cljs.core.first(seq25350__$4);
var seq25350__$5 = cljs.core.next(seq25350__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25351,G__25352,G__25353,G__25354,G__25355,seq25350__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25375){
var map__25376 = p__25375;
var map__25376__$1 = cljs.core.__destructure_map(map__25376);
var m = map__25376__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25376__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25400 = arguments.length;
switch (G__25400) {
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
var len__5897__auto___26169 = arguments.length;
var i__5898__auto___26170 = (0);
while(true){
if((i__5898__auto___26170 < len__5897__auto___26169)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26170]));

var G__26171 = (i__5898__auto___26170 + (1));
i__5898__auto___26170 = G__26171;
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

var seq__25402_26175 = cljs.core.seq(xs);
var chunk__25403_26176 = null;
var count__25404_26177 = (0);
var i__25405_26178 = (0);
while(true){
if((i__25405_26178 < count__25404_26177)){
var x_26179 = chunk__25403_26176.cljs$core$IIndexed$_nth$arity$2(null,i__25405_26178);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26179);


var G__26180 = seq__25402_26175;
var G__26181 = chunk__25403_26176;
var G__26182 = count__25404_26177;
var G__26183 = (i__25405_26178 + (1));
seq__25402_26175 = G__26180;
chunk__25403_26176 = G__26181;
count__25404_26177 = G__26182;
i__25405_26178 = G__26183;
continue;
} else {
var temp__5825__auto___26184 = cljs.core.seq(seq__25402_26175);
if(temp__5825__auto___26184){
var seq__25402_26186__$1 = temp__5825__auto___26184;
if(cljs.core.chunked_seq_QMARK_(seq__25402_26186__$1)){
var c__5694__auto___26187 = cljs.core.chunk_first(seq__25402_26186__$1);
var G__26188 = cljs.core.chunk_rest(seq__25402_26186__$1);
var G__26189 = c__5694__auto___26187;
var G__26190 = cljs.core.count(c__5694__auto___26187);
var G__26191 = (0);
seq__25402_26175 = G__26188;
chunk__25403_26176 = G__26189;
count__25404_26177 = G__26190;
i__25405_26178 = G__26191;
continue;
} else {
var x_26192 = cljs.core.first(seq__25402_26186__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26192);


var G__26195 = cljs.core.next(seq__25402_26186__$1);
var G__26196 = null;
var G__26197 = (0);
var G__26198 = (0);
seq__25402_26175 = G__26195;
chunk__25403_26176 = G__26196;
count__25404_26177 = G__26197;
i__25405_26178 = G__26198;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25378){
var G__25379 = cljs.core.first(seq25378);
var seq25378__$1 = cljs.core.next(seq25378);
var G__25380 = cljs.core.first(seq25378__$1);
var seq25378__$2 = cljs.core.next(seq25378__$1);
var G__25381 = cljs.core.first(seq25378__$2);
var seq25378__$3 = cljs.core.next(seq25378__$2);
var G__25382 = cljs.core.first(seq25378__$3);
var seq25378__$4 = cljs.core.next(seq25378__$3);
var G__25383 = cljs.core.first(seq25378__$4);
var seq25378__$5 = cljs.core.next(seq25378__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25379,G__25380,G__25381,G__25382,G__25383,seq25378__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25410_26200 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25411_26201 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25412_26202 = true;
var _STAR_print_fn_STAR__temp_val__25413_26203 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25412_26202);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25413_26203);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25411_26201);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25410_26200);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25414 = cljs.core.get_global_hierarchy;
return (fexpr__25414.cljs$core$IFn$_invoke$arity$0 ? fexpr__25414.cljs$core$IFn$_invoke$arity$0() : fexpr__25414.call(null));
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
var vec__25415 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25415,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25415,(1),null);
var G__25418 = ns;
var G__25419 = name;
var G__25420 = (function (){
var G__25421 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25421) : cljs.compiler.emit_constant.call(null,G__25421));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25418,G__25419,G__25420) : cljs.compiler.emit_record_value.call(null,G__25418,G__25419,G__25420));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25422 = cljs.core.keys(x);
var G__25423 = cljs.core.vals(x);
var G__25424 = cljs.compiler.emit_constants_comma_sep;
var G__25425 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25422,G__25423,G__25424,G__25425) : cljs.compiler.emit_map.call(null,G__25422,G__25423,G__25424,G__25425));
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
var G__25426 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25427 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25426,G__25427) : cljs.compiler.emit_with_meta.call(null,G__25426,G__25427));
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
var vec__25436 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25436,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25436,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25436,(2),null);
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
var G__25445 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25445) : x.call(null,G__25445));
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
var G__25446 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25446) : x.call(null,G__25446));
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
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25453){
var map__25454 = p__25453;
var map__25454__$1 = cljs.core.__destructure_map(map__25454);
var ast = map__25454__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25454__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25454__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25454__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25455 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25455__$1 = cljs.core.__destructure_map(map__25455);
var cenv = map__25455__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25455__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25456 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25457 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25457) : cljs.compiler.es5_GT__EQ_.call(null,G__25457));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25456,cljs.analyzer.es5_allowed);
} else {
return G__25456;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25458 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25458,reserved);
} else {
return G__25458;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25459_26208 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25459_26209__$1 = (((G__25459_26208 instanceof cljs.core.Keyword))?G__25459_26208.fqn:null);
switch (G__25459_26209__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25463){
var map__25464 = p__25463;
var map__25464__$1 = cljs.core.__destructure_map(map__25464);
var arg = map__25464__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25465 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25465__$1 = cljs.core.__destructure_map(map__25465);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25465__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25466){
var map__25467 = p__25466;
var map__25467__$1 = cljs.core.__destructure_map(map__25467);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25467__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25467__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25467__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25468_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25468_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25469 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25469) : comma_sep.call(null,G__25469));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25473 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25473) : comma_sep.call(null,G__25473));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25478 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25478) : comma_sep.call(null,G__25478));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25480){
var map__25481 = p__25480;
var map__25481__$1 = cljs.core.__destructure_map(map__25481);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25481__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25481__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25481__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25481__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26219 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25479_SHARP_){
return ((typeof p1__25479_SHARP_ === 'string') || ((p1__25479_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26219)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26219),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25482){
var map__25483 = p__25482;
var map__25483__$1 = cljs.core.__destructure_map(map__25483);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25483__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25483__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25489_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25489_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25490 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25490) : comma_sep.call(null,G__25490));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25492){
var map__25493 = p__25492;
var map__25493__$1 = cljs.core.__destructure_map(map__25493);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25493__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26220 = cljs.core.seq(items);
if(temp__5825__auto___26220){
var items_26221__$1 = temp__5825__auto___26220;
var vec__25494_26222 = items_26221__$1;
var seq__25495_26223 = cljs.core.seq(vec__25494_26222);
var first__25496_26224 = cljs.core.first(seq__25495_26223);
var seq__25495_26225__$1 = cljs.core.next(seq__25495_26223);
var vec__25497_26226 = first__25496_26224;
var k_26227 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25497_26226,(0),null);
var v_26228 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25497_26226,(1),null);
var r_26229 = seq__25495_26225__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26227),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26228) : emit_js_object_val.call(null,v_26228)));

var seq__25500_26230 = cljs.core.seq(r_26229);
var chunk__25501_26231 = null;
var count__25502_26232 = (0);
var i__25503_26233 = (0);
while(true){
if((i__25503_26233 < count__25502_26232)){
var vec__25510_26234 = chunk__25501_26231.cljs$core$IIndexed$_nth$arity$2(null,i__25503_26233);
var k_26235__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25510_26234,(0),null);
var v_26236__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25510_26234,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26235__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26236__$1) : emit_js_object_val.call(null,v_26236__$1)));


var G__26237 = seq__25500_26230;
var G__26238 = chunk__25501_26231;
var G__26239 = count__25502_26232;
var G__26240 = (i__25503_26233 + (1));
seq__25500_26230 = G__26237;
chunk__25501_26231 = G__26238;
count__25502_26232 = G__26239;
i__25503_26233 = G__26240;
continue;
} else {
var temp__5825__auto___26241__$1 = cljs.core.seq(seq__25500_26230);
if(temp__5825__auto___26241__$1){
var seq__25500_26242__$1 = temp__5825__auto___26241__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25500_26242__$1)){
var c__5694__auto___26243 = cljs.core.chunk_first(seq__25500_26242__$1);
var G__26244 = cljs.core.chunk_rest(seq__25500_26242__$1);
var G__26245 = c__5694__auto___26243;
var G__26246 = cljs.core.count(c__5694__auto___26243);
var G__26247 = (0);
seq__25500_26230 = G__26244;
chunk__25501_26231 = G__26245;
count__25502_26232 = G__26246;
i__25503_26233 = G__26247;
continue;
} else {
var vec__25531_26248 = cljs.core.first(seq__25500_26242__$1);
var k_26249__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25531_26248,(0),null);
var v_26250__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25531_26248,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26249__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26250__$1) : emit_js_object_val.call(null,v_26250__$1)));


var G__26251 = cljs.core.next(seq__25500_26242__$1);
var G__26252 = null;
var G__26253 = (0);
var G__26254 = (0);
seq__25500_26230 = G__26251;
chunk__25501_26231 = G__26252;
count__25502_26232 = G__26253;
i__25503_26233 = G__26254;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25534){
var map__25535 = p__25534;
var map__25535__$1 = cljs.core.__destructure_map(map__25535);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25535__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25535__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25535__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25536){
var map__25537 = p__25536;
var map__25537__$1 = cljs.core.__destructure_map(map__25537);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25537__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25537__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25558){
var map__25559 = p__25558;
var map__25559__$1 = cljs.core.__destructure_map(map__25559);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25559__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25560){
var map__25561 = p__25560;
var map__25561__$1 = cljs.core.__destructure_map(map__25561);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25561__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25561__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25562 = cljs.analyzer.unwrap_quote(expr);
var map__25562__$1 = cljs.core.__destructure_map(map__25562);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25562__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25562__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25562__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25581 = cljs.analyzer.unwrap_quote(expr);
var map__25581__$1 = cljs.core.__destructure_map(map__25581);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25581__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25581__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25581__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25583 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25582 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25582.cljs$core$IFn$_invoke$arity$1 ? fexpr__25582.cljs$core$IFn$_invoke$arity$1(G__25583) : fexpr__25582.call(null,G__25583));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25584){
var map__25585 = p__25584;
var map__25585__$1 = cljs.core.__destructure_map(map__25585);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25585__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25585__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25585__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25585__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25585__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25586){
var map__25587 = p__25586;
var map__25587__$1 = cljs.core.__destructure_map(map__25587);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25587__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25588){
var map__25589 = p__25588;
var map__25589__$1 = cljs.core.__destructure_map(map__25589);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25589__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25590){
var map__25591 = p__25590;
var map__25591__$1 = cljs.core.__destructure_map(map__25591);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25591__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25591__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25591__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25591__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25592_26255 = cljs.core.seq(nodes);
var chunk__25593_26256 = null;
var count__25594_26257 = (0);
var i__25595_26258 = (0);
while(true){
if((i__25595_26258 < count__25594_26257)){
var map__25645_26259 = chunk__25593_26256.cljs$core$IIndexed$_nth$arity$2(null,i__25595_26258);
var map__25645_26260__$1 = cljs.core.__destructure_map(map__25645_26259);
var ts_26261 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25645_26260__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25646_26262 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25645_26260__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25646_26263__$1 = cljs.core.__destructure_map(map__25646_26262);
var then_26264 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25646_26263__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25647_26265 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26261));
var chunk__25648_26266 = null;
var count__25649_26267 = (0);
var i__25650_26268 = (0);
while(true){
if((i__25650_26268 < count__25649_26267)){
var test_26269 = chunk__25648_26266.cljs$core$IIndexed$_nth$arity$2(null,i__25650_26268);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26269,":");


var G__26270 = seq__25647_26265;
var G__26271 = chunk__25648_26266;
var G__26272 = count__25649_26267;
var G__26273 = (i__25650_26268 + (1));
seq__25647_26265 = G__26270;
chunk__25648_26266 = G__26271;
count__25649_26267 = G__26272;
i__25650_26268 = G__26273;
continue;
} else {
var temp__5825__auto___26274 = cljs.core.seq(seq__25647_26265);
if(temp__5825__auto___26274){
var seq__25647_26275__$1 = temp__5825__auto___26274;
if(cljs.core.chunked_seq_QMARK_(seq__25647_26275__$1)){
var c__5694__auto___26276 = cljs.core.chunk_first(seq__25647_26275__$1);
var G__26277 = cljs.core.chunk_rest(seq__25647_26275__$1);
var G__26278 = c__5694__auto___26276;
var G__26279 = cljs.core.count(c__5694__auto___26276);
var G__26280 = (0);
seq__25647_26265 = G__26277;
chunk__25648_26266 = G__26278;
count__25649_26267 = G__26279;
i__25650_26268 = G__26280;
continue;
} else {
var test_26281 = cljs.core.first(seq__25647_26275__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26281,":");


var G__26282 = cljs.core.next(seq__25647_26275__$1);
var G__26283 = null;
var G__26284 = (0);
var G__26285 = (0);
seq__25647_26265 = G__26282;
chunk__25648_26266 = G__26283;
count__25649_26267 = G__26284;
i__25650_26268 = G__26285;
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


var G__26286 = seq__25592_26255;
var G__26287 = chunk__25593_26256;
var G__26288 = count__25594_26257;
var G__26289 = (i__25595_26258 + (1));
seq__25592_26255 = G__26286;
chunk__25593_26256 = G__26287;
count__25594_26257 = G__26288;
i__25595_26258 = G__26289;
continue;
} else {
var temp__5825__auto___26290 = cljs.core.seq(seq__25592_26255);
if(temp__5825__auto___26290){
var seq__25592_26291__$1 = temp__5825__auto___26290;
if(cljs.core.chunked_seq_QMARK_(seq__25592_26291__$1)){
var c__5694__auto___26292 = cljs.core.chunk_first(seq__25592_26291__$1);
var G__26293 = cljs.core.chunk_rest(seq__25592_26291__$1);
var G__26294 = c__5694__auto___26292;
var G__26295 = cljs.core.count(c__5694__auto___26292);
var G__26296 = (0);
seq__25592_26255 = G__26293;
chunk__25593_26256 = G__26294;
count__25594_26257 = G__26295;
i__25595_26258 = G__26296;
continue;
} else {
var map__25651_26297 = cljs.core.first(seq__25592_26291__$1);
var map__25651_26298__$1 = cljs.core.__destructure_map(map__25651_26297);
var ts_26299 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25651_26298__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25652_26300 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25651_26298__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25652_26301__$1 = cljs.core.__destructure_map(map__25652_26300);
var then_26302 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25652_26301__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25653_26303 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26299));
var chunk__25654_26304 = null;
var count__25655_26305 = (0);
var i__25656_26306 = (0);
while(true){
if((i__25656_26306 < count__25655_26305)){
var test_26307 = chunk__25654_26304.cljs$core$IIndexed$_nth$arity$2(null,i__25656_26306);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26307,":");


var G__26308 = seq__25653_26303;
var G__26309 = chunk__25654_26304;
var G__26310 = count__25655_26305;
var G__26311 = (i__25656_26306 + (1));
seq__25653_26303 = G__26308;
chunk__25654_26304 = G__26309;
count__25655_26305 = G__26310;
i__25656_26306 = G__26311;
continue;
} else {
var temp__5825__auto___26312__$1 = cljs.core.seq(seq__25653_26303);
if(temp__5825__auto___26312__$1){
var seq__25653_26313__$1 = temp__5825__auto___26312__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25653_26313__$1)){
var c__5694__auto___26314 = cljs.core.chunk_first(seq__25653_26313__$1);
var G__26315 = cljs.core.chunk_rest(seq__25653_26313__$1);
var G__26316 = c__5694__auto___26314;
var G__26317 = cljs.core.count(c__5694__auto___26314);
var G__26318 = (0);
seq__25653_26303 = G__26315;
chunk__25654_26304 = G__26316;
count__25655_26305 = G__26317;
i__25656_26306 = G__26318;
continue;
} else {
var test_26319 = cljs.core.first(seq__25653_26313__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26319,":");


var G__26320 = cljs.core.next(seq__25653_26313__$1);
var G__26321 = null;
var G__26322 = (0);
var G__26323 = (0);
seq__25653_26303 = G__26320;
chunk__25654_26304 = G__26321;
count__25655_26305 = G__26322;
i__25656_26306 = G__26323;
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


var G__26324 = cljs.core.next(seq__25592_26291__$1);
var G__26325 = null;
var G__26326 = (0);
var G__26327 = (0);
seq__25592_26255 = G__26324;
chunk__25593_26256 = G__26325;
count__25594_26257 = G__26326;
i__25595_26258 = G__26327;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25657){
var map__25658 = p__25657;
var map__25658__$1 = cljs.core.__destructure_map(map__25658);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25658__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25658__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25687 = env;
var G__25688 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25687,G__25688) : cljs.compiler.resolve_type.call(null,G__25687,G__25688));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25689 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25689,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25689,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25686_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25686_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25686_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25692 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25692)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25692;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25693 = env;
var G__25694 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25693,G__25694) : cljs.compiler.resolve_type.call(null,G__25693,G__25694));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25703_SHARP_){
return cljs.compiler.resolve_type(env,p1__25703_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25704 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25705 = cljs.core.seq(vec__25704);
var first__25706 = cljs.core.first(seq__25705);
var seq__25705__$1 = cljs.core.next(seq__25705);
var p = first__25706;
var first__25706__$1 = cljs.core.first(seq__25705__$1);
var seq__25705__$2 = cljs.core.next(seq__25705__$1);
var ts = first__25706__$1;
var first__25706__$2 = cljs.core.first(seq__25705__$2);
var seq__25705__$3 = cljs.core.next(seq__25705__$2);
var n = first__25706__$2;
var xs = seq__25705__$3;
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
var vec__25707 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25708 = cljs.core.seq(vec__25707);
var first__25709 = cljs.core.first(seq__25708);
var seq__25708__$1 = cljs.core.next(seq__25708);
var p = first__25709;
var first__25709__$1 = cljs.core.first(seq__25708__$1);
var seq__25708__$2 = cljs.core.next(seq__25708__$1);
var ts = first__25709__$1;
var xs = seq__25708__$2;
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
var G__25737 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25736 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25736.cljs$core$IFn$_invoke$arity$1 ? fexpr__25736.cljs$core$IFn$_invoke$arity$1(G__25737) : fexpr__25736.call(null,G__25737));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25740 = arguments.length;
switch (G__25740) {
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
var vec__25750 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25738_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25738_SHARP_);
} else {
return p1__25738_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25751 = cljs.core.seq(vec__25750);
var first__25752 = cljs.core.first(seq__25751);
var seq__25751__$1 = cljs.core.next(seq__25751);
var x = first__25752;
var ys = seq__25751__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25753 = cljs.core.seq(ys);
var chunk__25754 = null;
var count__25755 = (0);
var i__25756 = (0);
while(true){
if((i__25756 < count__25755)){
var next_line = chunk__25754.cljs$core$IIndexed$_nth$arity$2(null,i__25756);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26335 = seq__25753;
var G__26336 = chunk__25754;
var G__26337 = count__25755;
var G__26338 = (i__25756 + (1));
seq__25753 = G__26335;
chunk__25754 = G__26336;
count__25755 = G__26337;
i__25756 = G__26338;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25753);
if(temp__5825__auto__){
var seq__25753__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25753__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25753__$1);
var G__26339 = cljs.core.chunk_rest(seq__25753__$1);
var G__26340 = c__5694__auto__;
var G__26341 = cljs.core.count(c__5694__auto__);
var G__26342 = (0);
seq__25753 = G__26339;
chunk__25754 = G__26340;
count__25755 = G__26341;
i__25756 = G__26342;
continue;
} else {
var next_line = cljs.core.first(seq__25753__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26343 = cljs.core.next(seq__25753__$1);
var G__26344 = null;
var G__26345 = (0);
var G__26346 = (0);
seq__25753 = G__26343;
chunk__25754 = G__26344;
count__25755 = G__26345;
i__25756 = G__26346;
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

var seq__25757_26347 = cljs.core.seq(docs__$2);
var chunk__25758_26348 = null;
var count__25759_26349 = (0);
var i__25760_26350 = (0);
while(true){
if((i__25760_26350 < count__25759_26349)){
var e_26351 = chunk__25758_26348.cljs$core$IIndexed$_nth$arity$2(null,i__25760_26350);
if(cljs.core.truth_(e_26351)){
print_comment_lines(e_26351);
} else {
}


var G__26352 = seq__25757_26347;
var G__26353 = chunk__25758_26348;
var G__26354 = count__25759_26349;
var G__26355 = (i__25760_26350 + (1));
seq__25757_26347 = G__26352;
chunk__25758_26348 = G__26353;
count__25759_26349 = G__26354;
i__25760_26350 = G__26355;
continue;
} else {
var temp__5825__auto___26356 = cljs.core.seq(seq__25757_26347);
if(temp__5825__auto___26356){
var seq__25757_26357__$1 = temp__5825__auto___26356;
if(cljs.core.chunked_seq_QMARK_(seq__25757_26357__$1)){
var c__5694__auto___26358 = cljs.core.chunk_first(seq__25757_26357__$1);
var G__26359 = cljs.core.chunk_rest(seq__25757_26357__$1);
var G__26360 = c__5694__auto___26358;
var G__26361 = cljs.core.count(c__5694__auto___26358);
var G__26362 = (0);
seq__25757_26347 = G__26359;
chunk__25758_26348 = G__26360;
count__25759_26349 = G__26361;
i__25760_26350 = G__26362;
continue;
} else {
var e_26363 = cljs.core.first(seq__25757_26357__$1);
if(cljs.core.truth_(e_26363)){
print_comment_lines(e_26363);
} else {
}


var G__26364 = cljs.core.next(seq__25757_26357__$1);
var G__26365 = null;
var G__26366 = (0);
var G__26367 = (0);
seq__25757_26347 = G__26364;
chunk__25758_26348 = G__26365;
count__25759_26349 = G__26366;
i__25760_26350 = G__26367;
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
var and__5160__auto__ = cljs.core.some((function (p1__25764_SHARP_){
return goog.string.startsWith(p1__25764_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25765){
var map__25766 = p__25765;
var map__25766__$1 = cljs.core.__destructure_map(map__25766);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25767){
var map__25768 = p__25767;
var map__25768__$1 = cljs.core.__destructure_map(map__25768);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25768__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25768__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25768__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25769_26368 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25770_26369 = null;
var count__25771_26370 = (0);
var i__25772_26371 = (0);
while(true){
if((i__25772_26371 < count__25771_26370)){
var vec__25781_26372 = chunk__25770_26369.cljs$core$IIndexed$_nth$arity$2(null,i__25772_26371);
var i_26373 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25781_26372,(0),null);
var param_26374 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25781_26372,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26374);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26375 = seq__25769_26368;
var G__26376 = chunk__25770_26369;
var G__26377 = count__25771_26370;
var G__26378 = (i__25772_26371 + (1));
seq__25769_26368 = G__26375;
chunk__25770_26369 = G__26376;
count__25771_26370 = G__26377;
i__25772_26371 = G__26378;
continue;
} else {
var temp__5825__auto___26379 = cljs.core.seq(seq__25769_26368);
if(temp__5825__auto___26379){
var seq__25769_26380__$1 = temp__5825__auto___26379;
if(cljs.core.chunked_seq_QMARK_(seq__25769_26380__$1)){
var c__5694__auto___26381 = cljs.core.chunk_first(seq__25769_26380__$1);
var G__26382 = cljs.core.chunk_rest(seq__25769_26380__$1);
var G__26383 = c__5694__auto___26381;
var G__26384 = cljs.core.count(c__5694__auto___26381);
var G__26385 = (0);
seq__25769_26368 = G__26382;
chunk__25770_26369 = G__26383;
count__25771_26370 = G__26384;
i__25772_26371 = G__26385;
continue;
} else {
var vec__25784_26386 = cljs.core.first(seq__25769_26380__$1);
var i_26387 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25784_26386,(0),null);
var param_26388 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25784_26386,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26388);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26389 = cljs.core.next(seq__25769_26380__$1);
var G__26390 = null;
var G__26391 = (0);
var G__26392 = (0);
seq__25769_26368 = G__26389;
chunk__25770_26369 = G__26390;
count__25771_26370 = G__26391;
i__25772_26371 = G__26392;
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

var seq__25787_26397 = cljs.core.seq(params);
var chunk__25788_26398 = null;
var count__25789_26399 = (0);
var i__25790_26400 = (0);
while(true){
if((i__25790_26400 < count__25789_26399)){
var param_26401 = chunk__25788_26398.cljs$core$IIndexed$_nth$arity$2(null,i__25790_26400);
cljs.compiler.emit(param_26401);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26401,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26402 = seq__25787_26397;
var G__26403 = chunk__25788_26398;
var G__26404 = count__25789_26399;
var G__26405 = (i__25790_26400 + (1));
seq__25787_26397 = G__26402;
chunk__25788_26398 = G__26403;
count__25789_26399 = G__26404;
i__25790_26400 = G__26405;
continue;
} else {
var temp__5825__auto___26406 = cljs.core.seq(seq__25787_26397);
if(temp__5825__auto___26406){
var seq__25787_26407__$1 = temp__5825__auto___26406;
if(cljs.core.chunked_seq_QMARK_(seq__25787_26407__$1)){
var c__5694__auto___26408 = cljs.core.chunk_first(seq__25787_26407__$1);
var G__26409 = cljs.core.chunk_rest(seq__25787_26407__$1);
var G__26410 = c__5694__auto___26408;
var G__26411 = cljs.core.count(c__5694__auto___26408);
var G__26412 = (0);
seq__25787_26397 = G__26409;
chunk__25788_26398 = G__26410;
count__25789_26399 = G__26411;
i__25790_26400 = G__26412;
continue;
} else {
var param_26413 = cljs.core.first(seq__25787_26407__$1);
cljs.compiler.emit(param_26413);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26413,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26414 = cljs.core.next(seq__25787_26407__$1);
var G__26415 = null;
var G__26416 = (0);
var G__26417 = (0);
seq__25787_26397 = G__26414;
chunk__25788_26398 = G__26415;
count__25789_26399 = G__26416;
i__25790_26400 = G__26417;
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

var seq__25791_26418 = cljs.core.seq(params);
var chunk__25792_26419 = null;
var count__25793_26420 = (0);
var i__25794_26421 = (0);
while(true){
if((i__25794_26421 < count__25793_26420)){
var param_26422 = chunk__25792_26419.cljs$core$IIndexed$_nth$arity$2(null,i__25794_26421);
cljs.compiler.emit(param_26422);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26422,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26423 = seq__25791_26418;
var G__26424 = chunk__25792_26419;
var G__26425 = count__25793_26420;
var G__26426 = (i__25794_26421 + (1));
seq__25791_26418 = G__26423;
chunk__25792_26419 = G__26424;
count__25793_26420 = G__26425;
i__25794_26421 = G__26426;
continue;
} else {
var temp__5825__auto___26427 = cljs.core.seq(seq__25791_26418);
if(temp__5825__auto___26427){
var seq__25791_26428__$1 = temp__5825__auto___26427;
if(cljs.core.chunked_seq_QMARK_(seq__25791_26428__$1)){
var c__5694__auto___26429 = cljs.core.chunk_first(seq__25791_26428__$1);
var G__26430 = cljs.core.chunk_rest(seq__25791_26428__$1);
var G__26431 = c__5694__auto___26429;
var G__26432 = cljs.core.count(c__5694__auto___26429);
var G__26433 = (0);
seq__25791_26418 = G__26430;
chunk__25792_26419 = G__26431;
count__25793_26420 = G__26432;
i__25794_26421 = G__26433;
continue;
} else {
var param_26434 = cljs.core.first(seq__25791_26428__$1);
cljs.compiler.emit(param_26434);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26434,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26435 = cljs.core.next(seq__25791_26428__$1);
var G__26436 = null;
var G__26437 = (0);
var G__26438 = (0);
seq__25791_26418 = G__26435;
chunk__25792_26419 = G__26436;
count__25793_26420 = G__26437;
i__25794_26421 = G__26438;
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
var seq__25795 = cljs.core.seq(params);
var chunk__25796 = null;
var count__25797 = (0);
var i__25798 = (0);
while(true){
if((i__25798 < count__25797)){
var param = chunk__25796.cljs$core$IIndexed$_nth$arity$2(null,i__25798);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26439 = seq__25795;
var G__26440 = chunk__25796;
var G__26441 = count__25797;
var G__26442 = (i__25798 + (1));
seq__25795 = G__26439;
chunk__25796 = G__26440;
count__25797 = G__26441;
i__25798 = G__26442;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25795);
if(temp__5825__auto__){
var seq__25795__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25795__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25795__$1);
var G__26443 = cljs.core.chunk_rest(seq__25795__$1);
var G__26444 = c__5694__auto__;
var G__26445 = cljs.core.count(c__5694__auto__);
var G__26446 = (0);
seq__25795 = G__26443;
chunk__25796 = G__26444;
count__25797 = G__26445;
i__25798 = G__26446;
continue;
} else {
var param = cljs.core.first(seq__25795__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26447 = cljs.core.next(seq__25795__$1);
var G__26448 = null;
var G__26449 = (0);
var G__26450 = (0);
seq__25795 = G__26447;
chunk__25796 = G__26448;
count__25797 = G__26449;
i__25798 = G__26450;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25799){
var map__25800 = p__25799;
var map__25800__$1 = cljs.core.__destructure_map(map__25800);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25801){
var map__25802 = p__25801;
var map__25802__$1 = cljs.core.__destructure_map(map__25802);
var f = map__25802__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26451__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26452 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26451__$1);
var delegate_name_26453 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26452)+"__delegate");
var async_26454 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26453," = ",(cljs.core.truth_(async_26454)?"async ":null),"function (");

var seq__25803_26455 = cljs.core.seq(params);
var chunk__25804_26456 = null;
var count__25805_26457 = (0);
var i__25806_26458 = (0);
while(true){
if((i__25806_26458 < count__25805_26457)){
var param_26459 = chunk__25804_26456.cljs$core$IIndexed$_nth$arity$2(null,i__25806_26458);
cljs.compiler.emit(param_26459);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26459,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26460 = seq__25803_26455;
var G__26461 = chunk__25804_26456;
var G__26462 = count__25805_26457;
var G__26463 = (i__25806_26458 + (1));
seq__25803_26455 = G__26460;
chunk__25804_26456 = G__26461;
count__25805_26457 = G__26462;
i__25806_26458 = G__26463;
continue;
} else {
var temp__5825__auto___26464 = cljs.core.seq(seq__25803_26455);
if(temp__5825__auto___26464){
var seq__25803_26465__$1 = temp__5825__auto___26464;
if(cljs.core.chunked_seq_QMARK_(seq__25803_26465__$1)){
var c__5694__auto___26466 = cljs.core.chunk_first(seq__25803_26465__$1);
var G__26467 = cljs.core.chunk_rest(seq__25803_26465__$1);
var G__26468 = c__5694__auto___26466;
var G__26469 = cljs.core.count(c__5694__auto___26466);
var G__26470 = (0);
seq__25803_26455 = G__26467;
chunk__25804_26456 = G__26468;
count__25805_26457 = G__26469;
i__25806_26458 = G__26470;
continue;
} else {
var param_26471 = cljs.core.first(seq__25803_26465__$1);
cljs.compiler.emit(param_26471);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26471,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26472 = cljs.core.next(seq__25803_26465__$1);
var G__26473 = null;
var G__26474 = (0);
var G__26475 = (0);
seq__25803_26455 = G__26472;
chunk__25804_26456 = G__26473;
count__25805_26457 = G__26474;
i__25806_26458 = G__26475;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26452," = ",(cljs.core.truth_(async_26454)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26477 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26477,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26453,".call(this,");

var seq__25812_26485 = cljs.core.seq(params);
var chunk__25813_26486 = null;
var count__25814_26487 = (0);
var i__25815_26488 = (0);
while(true){
if((i__25815_26488 < count__25814_26487)){
var param_26489 = chunk__25813_26486.cljs$core$IIndexed$_nth$arity$2(null,i__25815_26488);
cljs.compiler.emit(param_26489);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26489,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26491 = seq__25812_26485;
var G__26492 = chunk__25813_26486;
var G__26493 = count__25814_26487;
var G__26494 = (i__25815_26488 + (1));
seq__25812_26485 = G__26491;
chunk__25813_26486 = G__26492;
count__25814_26487 = G__26493;
i__25815_26488 = G__26494;
continue;
} else {
var temp__5825__auto___26495 = cljs.core.seq(seq__25812_26485);
if(temp__5825__auto___26495){
var seq__25812_26496__$1 = temp__5825__auto___26495;
if(cljs.core.chunked_seq_QMARK_(seq__25812_26496__$1)){
var c__5694__auto___26497 = cljs.core.chunk_first(seq__25812_26496__$1);
var G__26498 = cljs.core.chunk_rest(seq__25812_26496__$1);
var G__26499 = c__5694__auto___26497;
var G__26500 = cljs.core.count(c__5694__auto___26497);
var G__26501 = (0);
seq__25812_26485 = G__26498;
chunk__25813_26486 = G__26499;
count__25814_26487 = G__26500;
i__25815_26488 = G__26501;
continue;
} else {
var param_26502 = cljs.core.first(seq__25812_26496__$1);
cljs.compiler.emit(param_26502);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26502,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26503 = cljs.core.next(seq__25812_26496__$1);
var G__26504 = null;
var G__26505 = (0);
var G__26506 = (0);
seq__25812_26485 = G__26503;
chunk__25813_26486 = G__26504;
count__25814_26487 = G__26505;
i__25815_26488 = G__26506;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26452,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26452,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26451__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26452,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26453,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26452,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25819){
var map__25820 = p__25819;
var map__25820__$1 = cljs.core.__destructure_map(map__25820);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25816_SHARP_){
var and__5160__auto__ = p1__25816_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25816_SHARP_));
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
var ms_26513 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25817_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25817_SHARP_)));
}),cljs.core.seq(mmap_26512));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26510," = null;");

var seq__25821_26515 = cljs.core.seq(ms_26513);
var chunk__25822_26516 = null;
var count__25823_26517 = (0);
var i__25824_26518 = (0);
while(true){
if((i__25824_26518 < count__25823_26517)){
var vec__25840_26519 = chunk__25822_26516.cljs$core$IIndexed$_nth$arity$2(null,i__25824_26518);
var n_26520 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25840_26519,(0),null);
var meth_26521 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25840_26519,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26520," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26521))){
cljs.compiler.emit_variadic_fn_method(meth_26521);
} else {
cljs.compiler.emit_fn_method(meth_26521);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26526 = seq__25821_26515;
var G__26527 = chunk__25822_26516;
var G__26528 = count__25823_26517;
var G__26529 = (i__25824_26518 + (1));
seq__25821_26515 = G__26526;
chunk__25822_26516 = G__26527;
count__25823_26517 = G__26528;
i__25824_26518 = G__26529;
continue;
} else {
var temp__5825__auto___26530 = cljs.core.seq(seq__25821_26515);
if(temp__5825__auto___26530){
var seq__25821_26531__$1 = temp__5825__auto___26530;
if(cljs.core.chunked_seq_QMARK_(seq__25821_26531__$1)){
var c__5694__auto___26532 = cljs.core.chunk_first(seq__25821_26531__$1);
var G__26533 = cljs.core.chunk_rest(seq__25821_26531__$1);
var G__26534 = c__5694__auto___26532;
var G__26535 = cljs.core.count(c__5694__auto___26532);
var G__26536 = (0);
seq__25821_26515 = G__26533;
chunk__25822_26516 = G__26534;
count__25823_26517 = G__26535;
i__25824_26518 = G__26536;
continue;
} else {
var vec__25843_26537 = cljs.core.first(seq__25821_26531__$1);
var n_26538 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25843_26537,(0),null);
var meth_26539 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25843_26537,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26538," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26539))){
cljs.compiler.emit_variadic_fn_method(meth_26539);
} else {
cljs.compiler.emit_fn_method(meth_26539);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26540 = cljs.core.next(seq__25821_26531__$1);
var G__26541 = null;
var G__26542 = (0);
var G__26543 = (0);
seq__25821_26515 = G__26540;
chunk__25822_26516 = G__26541;
count__25823_26517 = G__26542;
i__25824_26518 = G__26543;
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

var seq__25846_26544 = cljs.core.seq(ms_26513);
var chunk__25847_26545 = null;
var count__25848_26546 = (0);
var i__25849_26547 = (0);
while(true){
if((i__25849_26547 < count__25848_26546)){
var vec__25858_26548 = chunk__25847_26545.cljs$core$IIndexed$_nth$arity$2(null,i__25849_26547);
var n_26549 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25858_26548,(0),null);
var meth_26550 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25858_26548,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26550))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26551 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26551," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26552 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26551," = new cljs.core.IndexedSeq(",a_26552,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26549,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26511)),(((cljs.core.count(maxparams_26511) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26551,");"], 0));
} else {
var pcnt_26553 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26550));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26553,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26549,".call(this",(((pcnt_26553 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26553,maxparams_26511)),null,(1),null)),(2),null))),");");
}


var G__26554 = seq__25846_26544;
var G__26555 = chunk__25847_26545;
var G__26556 = count__25848_26546;
var G__26557 = (i__25849_26547 + (1));
seq__25846_26544 = G__26554;
chunk__25847_26545 = G__26555;
count__25848_26546 = G__26556;
i__25849_26547 = G__26557;
continue;
} else {
var temp__5825__auto___26558 = cljs.core.seq(seq__25846_26544);
if(temp__5825__auto___26558){
var seq__25846_26559__$1 = temp__5825__auto___26558;
if(cljs.core.chunked_seq_QMARK_(seq__25846_26559__$1)){
var c__5694__auto___26560 = cljs.core.chunk_first(seq__25846_26559__$1);
var G__26561 = cljs.core.chunk_rest(seq__25846_26559__$1);
var G__26562 = c__5694__auto___26560;
var G__26563 = cljs.core.count(c__5694__auto___26560);
var G__26564 = (0);
seq__25846_26544 = G__26561;
chunk__25847_26545 = G__26562;
count__25848_26546 = G__26563;
i__25849_26547 = G__26564;
continue;
} else {
var vec__25861_26565 = cljs.core.first(seq__25846_26559__$1);
var n_26566 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25861_26565,(0),null);
var meth_26567 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25861_26565,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26567))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26568 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26568," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26569 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26568," = new cljs.core.IndexedSeq(",a_26569,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26566,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26511)),(((cljs.core.count(maxparams_26511) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26568,");"], 0));
} else {
var pcnt_26570 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26567));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26570,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26566,".call(this",(((pcnt_26570 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26570,maxparams_26511)),null,(1),null)),(2),null))),");");
}


var G__26571 = cljs.core.next(seq__25846_26559__$1);
var G__26572 = null;
var G__26573 = (0);
var G__26574 = (0);
seq__25846_26544 = G__26571;
chunk__25847_26545 = G__26572;
count__25848_26546 = G__26573;
i__25849_26547 = G__26574;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26575 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26513)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26575,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25818_SHARP_){
var vec__25864 = p1__25818_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26513),".cljs$lang$applyTo;");
} else {
}

var seq__25867_26580 = cljs.core.seq(ms_26513);
var chunk__25868_26581 = null;
var count__25869_26582 = (0);
var i__25870_26583 = (0);
while(true){
if((i__25870_26583 < count__25869_26582)){
var vec__25878_26584 = chunk__25868_26581.cljs$core$IIndexed$_nth$arity$2(null,i__25870_26583);
var n_26585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25878_26584,(0),null);
var meth_26586 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25878_26584,(1),null);
var c_26587 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26586));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26586))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$core$IFn$_invoke$arity$variadic = ",n_26585,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26510,".cljs$core$IFn$_invoke$arity$",c_26587," = ",n_26585,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26592 = seq__25867_26580;
var G__26593 = chunk__25868_26581;
var G__26594 = count__25869_26582;
var G__26595 = (i__25870_26583 + (1));
seq__25867_26580 = G__26592;
chunk__25868_26581 = G__26593;
count__25869_26582 = G__26594;
i__25870_26583 = G__26595;
continue;
} else {
var temp__5825__auto___26597 = cljs.core.seq(seq__25867_26580);
if(temp__5825__auto___26597){
var seq__25867_26598__$1 = temp__5825__auto___26597;
if(cljs.core.chunked_seq_QMARK_(seq__25867_26598__$1)){
var c__5694__auto___26599 = cljs.core.chunk_first(seq__25867_26598__$1);
var G__26600 = cljs.core.chunk_rest(seq__25867_26598__$1);
var G__26601 = c__5694__auto___26599;
var G__26602 = cljs.core.count(c__5694__auto___26599);
var G__26603 = (0);
seq__25867_26580 = G__26600;
chunk__25868_26581 = G__26601;
count__25869_26582 = G__26602;
i__25870_26583 = G__26603;
continue;
} else {
var vec__25881_26606 = cljs.core.first(seq__25867_26598__$1);
var n_26607 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25881_26606,(0),null);
var meth_26608 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25881_26606,(1),null);
var c_26611 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26608));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26608))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26510,".cljs$core$IFn$_invoke$arity$variadic = ",n_26607,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26510,".cljs$core$IFn$_invoke$arity$",c_26611," = ",n_26607,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26612 = cljs.core.next(seq__25867_26598__$1);
var G__26613 = null;
var G__26614 = (0);
var G__26615 = (0);
seq__25867_26580 = G__26612;
chunk__25868_26581 = G__26613;
count__25869_26582 = G__26614;
i__25870_26583 = G__26615;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25884){
var map__25885 = p__25884;
var map__25885__$1 = cljs.core.__destructure_map(map__25885);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25885__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25885__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25885__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25886_26616 = cljs.core.seq(statements);
var chunk__25887_26617 = null;
var count__25888_26618 = (0);
var i__25889_26619 = (0);
while(true){
if((i__25889_26619 < count__25888_26618)){
var s_26620 = chunk__25887_26617.cljs$core$IIndexed$_nth$arity$2(null,i__25889_26619);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26620);


var G__26621 = seq__25886_26616;
var G__26622 = chunk__25887_26617;
var G__26623 = count__25888_26618;
var G__26624 = (i__25889_26619 + (1));
seq__25886_26616 = G__26621;
chunk__25887_26617 = G__26622;
count__25888_26618 = G__26623;
i__25889_26619 = G__26624;
continue;
} else {
var temp__5825__auto___26625 = cljs.core.seq(seq__25886_26616);
if(temp__5825__auto___26625){
var seq__25886_26626__$1 = temp__5825__auto___26625;
if(cljs.core.chunked_seq_QMARK_(seq__25886_26626__$1)){
var c__5694__auto___26627 = cljs.core.chunk_first(seq__25886_26626__$1);
var G__26628 = cljs.core.chunk_rest(seq__25886_26626__$1);
var G__26629 = c__5694__auto___26627;
var G__26630 = cljs.core.count(c__5694__auto___26627);
var G__26631 = (0);
seq__25886_26616 = G__26628;
chunk__25887_26617 = G__26629;
count__25888_26618 = G__26630;
i__25889_26619 = G__26631;
continue;
} else {
var s_26632 = cljs.core.first(seq__25886_26626__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26632);


var G__26633 = cljs.core.next(seq__25886_26626__$1);
var G__26634 = null;
var G__26635 = (0);
var G__26636 = (0);
seq__25886_26616 = G__26633;
chunk__25887_26617 = G__26634;
count__25888_26618 = G__26635;
i__25889_26619 = G__26636;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25890){
var map__25891 = p__25890;
var map__25891__$1 = cljs.core.__destructure_map(map__25891);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25891__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25891__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25891__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25891__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25891__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25892,is_loop){
var map__25893 = p__25892;
var map__25893__$1 = cljs.core.__destructure_map(map__25893);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25893__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25893__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25893__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25894_26640 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25895_26641 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25895_26641);

try{var seq__25896_26642 = cljs.core.seq(bindings);
var chunk__25897_26643 = null;
var count__25898_26644 = (0);
var i__25899_26645 = (0);
while(true){
if((i__25899_26645 < count__25898_26644)){
var map__25902_26646 = chunk__25897_26643.cljs$core$IIndexed$_nth$arity$2(null,i__25899_26645);
var map__25902_26647__$1 = cljs.core.__destructure_map(map__25902_26646);
var binding_26648 = map__25902_26647__$1;
var init_26649 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902_26647__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26648);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26649,";");


var G__26650 = seq__25896_26642;
var G__26651 = chunk__25897_26643;
var G__26652 = count__25898_26644;
var G__26653 = (i__25899_26645 + (1));
seq__25896_26642 = G__26650;
chunk__25897_26643 = G__26651;
count__25898_26644 = G__26652;
i__25899_26645 = G__26653;
continue;
} else {
var temp__5825__auto___26654 = cljs.core.seq(seq__25896_26642);
if(temp__5825__auto___26654){
var seq__25896_26655__$1 = temp__5825__auto___26654;
if(cljs.core.chunked_seq_QMARK_(seq__25896_26655__$1)){
var c__5694__auto___26656 = cljs.core.chunk_first(seq__25896_26655__$1);
var G__26657 = cljs.core.chunk_rest(seq__25896_26655__$1);
var G__26658 = c__5694__auto___26656;
var G__26659 = cljs.core.count(c__5694__auto___26656);
var G__26660 = (0);
seq__25896_26642 = G__26657;
chunk__25897_26643 = G__26658;
count__25898_26644 = G__26659;
i__25899_26645 = G__26660;
continue;
} else {
var map__25903_26661 = cljs.core.first(seq__25896_26655__$1);
var map__25903_26662__$1 = cljs.core.__destructure_map(map__25903_26661);
var binding_26663 = map__25903_26662__$1;
var init_26664 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903_26662__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26663);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26664,";");


var G__26665 = cljs.core.next(seq__25896_26655__$1);
var G__26666 = null;
var G__26667 = (0);
var G__26668 = (0);
seq__25896_26642 = G__26665;
chunk__25897_26643 = G__26666;
count__25898_26644 = G__26667;
i__25899_26645 = G__26668;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25894_26640);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25904){
var map__25905 = p__25904;
var map__25905__$1 = cljs.core.__destructure_map(map__25905);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25905__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26678 = cljs.core.count(exprs);
var i_26679 = (0);
while(true){
if((i_26679 < n__5762__auto___26678)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26679) : temps.call(null,i_26679))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26679) : exprs.call(null,i_26679)),";");

var G__26680 = (i_26679 + (1));
i_26679 = G__26680;
continue;
} else {
}
break;
}

var n__5762__auto___26681 = cljs.core.count(exprs);
var i_26682 = (0);
while(true){
if((i_26682 < n__5762__auto___26681)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26682) : params.call(null,i_26682)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26682) : temps.call(null,i_26682)),";");

var G__26683 = (i_26682 + (1));
i_26682 = G__26683;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25906){
var map__25908 = p__25906;
var map__25908__$1 = cljs.core.__destructure_map(map__25908);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25908__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25908__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25908__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25909_26684 = cljs.core.seq(bindings);
var chunk__25910_26685 = null;
var count__25911_26686 = (0);
var i__25912_26687 = (0);
while(true){
if((i__25912_26687 < count__25911_26686)){
var map__25915_26688 = chunk__25910_26685.cljs$core$IIndexed$_nth$arity$2(null,i__25912_26687);
var map__25915_26689__$1 = cljs.core.__destructure_map(map__25915_26688);
var binding_26690 = map__25915_26689__$1;
var init_26691 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25915_26689__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26690)," = ",init_26691,";");


var G__26692 = seq__25909_26684;
var G__26693 = chunk__25910_26685;
var G__26694 = count__25911_26686;
var G__26695 = (i__25912_26687 + (1));
seq__25909_26684 = G__26692;
chunk__25910_26685 = G__26693;
count__25911_26686 = G__26694;
i__25912_26687 = G__26695;
continue;
} else {
var temp__5825__auto___26696 = cljs.core.seq(seq__25909_26684);
if(temp__5825__auto___26696){
var seq__25909_26697__$1 = temp__5825__auto___26696;
if(cljs.core.chunked_seq_QMARK_(seq__25909_26697__$1)){
var c__5694__auto___26698 = cljs.core.chunk_first(seq__25909_26697__$1);
var G__26700 = cljs.core.chunk_rest(seq__25909_26697__$1);
var G__26701 = c__5694__auto___26698;
var G__26702 = cljs.core.count(c__5694__auto___26698);
var G__26703 = (0);
seq__25909_26684 = G__26700;
chunk__25910_26685 = G__26701;
count__25911_26686 = G__26702;
i__25912_26687 = G__26703;
continue;
} else {
var map__25916_26707 = cljs.core.first(seq__25909_26697__$1);
var map__25916_26708__$1 = cljs.core.__destructure_map(map__25916_26707);
var binding_26709 = map__25916_26708__$1;
var init_26710 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916_26708__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26709)," = ",init_26710,";");


var G__26711 = cljs.core.next(seq__25909_26697__$1);
var G__26712 = null;
var G__26713 = (0);
var G__26714 = (0);
seq__25909_26684 = G__26711;
chunk__25910_26685 = G__26712;
count__25911_26686 = G__26713;
i__25912_26687 = G__26714;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25919){
var map__25920 = p__25919;
var map__25920__$1 = cljs.core.__destructure_map(map__25920);
var expr = map__25920__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25920__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25920__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25920__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25924 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25924.cljs$core$IFn$_invoke$arity$1 ? fexpr__25924.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25924.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25925 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25925.cljs$core$IFn$_invoke$arity$1 ? fexpr__25925.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25925.call(null,first_arg_tag));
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
var vec__25921 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25917_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25917_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25918_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25918_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25921,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25921,(1),null);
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
var pimpl_26731 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26731,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26732 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26732,args)),(((mfa_26732 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26732,args)),"], 0))"], 0));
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
var G__25928 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25927 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25927.cljs$core$IFn$_invoke$arity$1 ? fexpr__25927.cljs$core$IFn$_invoke$arity$1(G__25928) : fexpr__25927.call(null,G__25928));
} else {
return and__5160__auto__;
}
})())){
var fprop_26742 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26742," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26742,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26742," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26742,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25929){
var map__25930 = p__25929;
var map__25930__$1 = cljs.core.__destructure_map(map__25930);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25930__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25930__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25930__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25931){
var map__25932 = p__25931;
var map__25932__$1 = cljs.core.__destructure_map(map__25932);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25933){
var map__25934 = p__25933;
var map__25934__$1 = cljs.core.__destructure_map(map__25934);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25934__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25934__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25934__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25935_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25935_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25936 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25936,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25936,(1),null);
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
var map__25939 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25939__$1 = cljs.core.__destructure_map(map__25939);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25940 = options;
var map__25940__$1 = cljs.core.__destructure_map(map__25940);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25940__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25940__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25940__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25941 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25947 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25947__$1 = cljs.core.__destructure_map(map__25947);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25947__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25947__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25941,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25941,(1),null);
var vec__25944 = (function (){var map__25948 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25948__$1 = cljs.core.__destructure_map(map__25948);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25948__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25948__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25944,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25944,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25949_26762 = cljs.core.seq(libs_to_load__$1);
var chunk__25950_26764 = null;
var count__25951_26765 = (0);
var i__25952_26766 = (0);
while(true){
if((i__25952_26766 < count__25951_26765)){
var lib_26769 = chunk__25950_26764.cljs$core$IIndexed$_nth$arity$2(null,i__25952_26766);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26769)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26769),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26769),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26769),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26769),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26769,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26769),"');");
}

}
}
}


var G__26773 = seq__25949_26762;
var G__26774 = chunk__25950_26764;
var G__26775 = count__25951_26765;
var G__26776 = (i__25952_26766 + (1));
seq__25949_26762 = G__26773;
chunk__25950_26764 = G__26774;
count__25951_26765 = G__26775;
i__25952_26766 = G__26776;
continue;
} else {
var temp__5825__auto___26777 = cljs.core.seq(seq__25949_26762);
if(temp__5825__auto___26777){
var seq__25949_26778__$1 = temp__5825__auto___26777;
if(cljs.core.chunked_seq_QMARK_(seq__25949_26778__$1)){
var c__5694__auto___26779 = cljs.core.chunk_first(seq__25949_26778__$1);
var G__26780 = cljs.core.chunk_rest(seq__25949_26778__$1);
var G__26781 = c__5694__auto___26779;
var G__26782 = cljs.core.count(c__5694__auto___26779);
var G__26783 = (0);
seq__25949_26762 = G__26780;
chunk__25950_26764 = G__26781;
count__25951_26765 = G__26782;
i__25952_26766 = G__26783;
continue;
} else {
var lib_26784 = cljs.core.first(seq__25949_26778__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26784)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26784),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26784),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26784),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26784),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26784,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26784),"');");
}

}
}
}


var G__26785 = cljs.core.next(seq__25949_26778__$1);
var G__26786 = null;
var G__26787 = (0);
var G__26788 = (0);
seq__25949_26762 = G__26785;
chunk__25950_26764 = G__26786;
count__25951_26765 = G__26787;
i__25952_26766 = G__26788;
continue;
}
} else {
}
}
break;
}

var seq__25962_26789 = cljs.core.seq(node_libs);
var chunk__25963_26790 = null;
var count__25964_26791 = (0);
var i__25965_26792 = (0);
while(true){
if((i__25965_26792 < count__25964_26791)){
var lib_26793 = chunk__25963_26790.cljs$core$IIndexed$_nth$arity$2(null,i__25965_26792);
var vec__25972_26794 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26793);
var lib_SINGLEQUOTE__26795 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25972_26794,(0),null);
var sublib_26796 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25972_26794,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26793)," = require('",lib_SINGLEQUOTE__26795,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26796),";"], 0));


var G__26797 = seq__25962_26789;
var G__26798 = chunk__25963_26790;
var G__26799 = count__25964_26791;
var G__26800 = (i__25965_26792 + (1));
seq__25962_26789 = G__26797;
chunk__25963_26790 = G__26798;
count__25964_26791 = G__26799;
i__25965_26792 = G__26800;
continue;
} else {
var temp__5825__auto___26801 = cljs.core.seq(seq__25962_26789);
if(temp__5825__auto___26801){
var seq__25962_26802__$1 = temp__5825__auto___26801;
if(cljs.core.chunked_seq_QMARK_(seq__25962_26802__$1)){
var c__5694__auto___26803 = cljs.core.chunk_first(seq__25962_26802__$1);
var G__26804 = cljs.core.chunk_rest(seq__25962_26802__$1);
var G__26805 = c__5694__auto___26803;
var G__26806 = cljs.core.count(c__5694__auto___26803);
var G__26807 = (0);
seq__25962_26789 = G__26804;
chunk__25963_26790 = G__26805;
count__25964_26791 = G__26806;
i__25965_26792 = G__26807;
continue;
} else {
var lib_26808 = cljs.core.first(seq__25962_26802__$1);
var vec__25975_26809 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26808);
var lib_SINGLEQUOTE__26810 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25975_26809,(0),null);
var sublib_26811 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25975_26809,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26808)," = require('",lib_SINGLEQUOTE__26810,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26811),";"], 0));


var G__26812 = cljs.core.next(seq__25962_26802__$1);
var G__26813 = null;
var G__26814 = (0);
var G__26815 = (0);
seq__25962_26789 = G__26812;
chunk__25963_26790 = G__26813;
count__25964_26791 = G__26814;
i__25965_26792 = G__26815;
continue;
}
} else {
}
}
break;
}

var seq__25978_26816 = cljs.core.seq(goog_modules);
var chunk__25979_26817 = null;
var count__25980_26818 = (0);
var i__25981_26819 = (0);
while(true){
if((i__25981_26819 < count__25980_26818)){
var lib_26820 = chunk__25979_26817.cljs$core$IIndexed$_nth$arity$2(null,i__25981_26819);
var vec__25988_26821 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26820);
var lib_SINGLEQUOTE__26822 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25988_26821,(0),null);
var sublib_26823 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25988_26821,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26822,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26820)," = goog.module.get('",lib_SINGLEQUOTE__26822,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26823),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26824 = seq__25978_26816;
var G__26825 = chunk__25979_26817;
var G__26826 = count__25980_26818;
var G__26827 = (i__25981_26819 + (1));
seq__25978_26816 = G__26824;
chunk__25979_26817 = G__26825;
count__25980_26818 = G__26826;
i__25981_26819 = G__26827;
continue;
} else {
var temp__5825__auto___26828 = cljs.core.seq(seq__25978_26816);
if(temp__5825__auto___26828){
var seq__25978_26829__$1 = temp__5825__auto___26828;
if(cljs.core.chunked_seq_QMARK_(seq__25978_26829__$1)){
var c__5694__auto___26830 = cljs.core.chunk_first(seq__25978_26829__$1);
var G__26831 = cljs.core.chunk_rest(seq__25978_26829__$1);
var G__26832 = c__5694__auto___26830;
var G__26833 = cljs.core.count(c__5694__auto___26830);
var G__26834 = (0);
seq__25978_26816 = G__26831;
chunk__25979_26817 = G__26832;
count__25980_26818 = G__26833;
i__25981_26819 = G__26834;
continue;
} else {
var lib_26835 = cljs.core.first(seq__25978_26829__$1);
var vec__25991_26836 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26835);
var lib_SINGLEQUOTE__26837 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25991_26836,(0),null);
var sublib_26838 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25991_26836,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26837,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26835)," = goog.module.get('",lib_SINGLEQUOTE__26837,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26838),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26839 = cljs.core.next(seq__25978_26829__$1);
var G__26840 = null;
var G__26841 = (0);
var G__26842 = (0);
seq__25978_26816 = G__26839;
chunk__25979_26817 = G__26840;
count__25980_26818 = G__26841;
i__25981_26819 = G__26842;
continue;
}
} else {
}
}
break;
}

var seq__25996_26843 = cljs.core.seq(global_exports_libs);
var chunk__25997_26844 = null;
var count__25998_26845 = (0);
var i__25999_26846 = (0);
while(true){
if((i__25999_26846 < count__25998_26845)){
var lib_26847 = chunk__25997_26844.cljs$core$IIndexed$_nth$arity$2(null,i__25999_26846);
var map__26005_26848 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26847))));
var map__26005_26849__$1 = cljs.core.__destructure_map(map__26005_26848);
var global_exports_26850 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26005_26849__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26850,lib_26847,options);


var G__26852 = seq__25996_26843;
var G__26853 = chunk__25997_26844;
var G__26854 = count__25998_26845;
var G__26855 = (i__25999_26846 + (1));
seq__25996_26843 = G__26852;
chunk__25997_26844 = G__26853;
count__25998_26845 = G__26854;
i__25999_26846 = G__26855;
continue;
} else {
var temp__5825__auto___26857 = cljs.core.seq(seq__25996_26843);
if(temp__5825__auto___26857){
var seq__25996_26861__$1 = temp__5825__auto___26857;
if(cljs.core.chunked_seq_QMARK_(seq__25996_26861__$1)){
var c__5694__auto___26862 = cljs.core.chunk_first(seq__25996_26861__$1);
var G__26863 = cljs.core.chunk_rest(seq__25996_26861__$1);
var G__26864 = c__5694__auto___26862;
var G__26865 = cljs.core.count(c__5694__auto___26862);
var G__26866 = (0);
seq__25996_26843 = G__26863;
chunk__25997_26844 = G__26864;
count__25998_26845 = G__26865;
i__25999_26846 = G__26866;
continue;
} else {
var lib_26867 = cljs.core.first(seq__25996_26861__$1);
var map__26006_26870 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26867))));
var map__26006_26871__$1 = cljs.core.__destructure_map(map__26006_26870);
var global_exports_26872 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006_26871__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26872,lib_26867,options);


var G__26873 = cljs.core.next(seq__25996_26861__$1);
var G__26874 = null;
var G__26875 = (0);
var G__26876 = (0);
seq__25996_26843 = G__26873;
chunk__25997_26844 = G__26874;
count__25998_26845 = G__26875;
i__25999_26846 = G__26876;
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

var seq__26019_26877 = cljs.core.seq(protocols);
var chunk__26020_26878 = null;
var count__26021_26879 = (0);
var i__26022_26880 = (0);
while(true){
if((i__26022_26880 < count__26021_26879)){
var protocol_26881 = chunk__26020_26878.cljs$core$IIndexed$_nth$arity$2(null,i__26022_26880);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26881))),"}");


var G__26882 = seq__26019_26877;
var G__26883 = chunk__26020_26878;
var G__26884 = count__26021_26879;
var G__26885 = (i__26022_26880 + (1));
seq__26019_26877 = G__26882;
chunk__26020_26878 = G__26883;
count__26021_26879 = G__26884;
i__26022_26880 = G__26885;
continue;
} else {
var temp__5825__auto___26886 = cljs.core.seq(seq__26019_26877);
if(temp__5825__auto___26886){
var seq__26019_26887__$1 = temp__5825__auto___26886;
if(cljs.core.chunked_seq_QMARK_(seq__26019_26887__$1)){
var c__5694__auto___26888 = cljs.core.chunk_first(seq__26019_26887__$1);
var G__26889 = cljs.core.chunk_rest(seq__26019_26887__$1);
var G__26890 = c__5694__auto___26888;
var G__26891 = cljs.core.count(c__5694__auto___26888);
var G__26892 = (0);
seq__26019_26877 = G__26889;
chunk__26020_26878 = G__26890;
count__26021_26879 = G__26891;
i__26022_26880 = G__26892;
continue;
} else {
var protocol_26893 = cljs.core.first(seq__26019_26887__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26893))),"}");


var G__26894 = cljs.core.next(seq__26019_26887__$1);
var G__26895 = null;
var G__26896 = (0);
var G__26897 = (0);
seq__26019_26877 = G__26894;
chunk__26020_26878 = G__26895;
count__26021_26879 = G__26896;
i__26022_26880 = G__26897;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26023_26898 = cljs.core.seq(fields__$1);
var chunk__26024_26899 = null;
var count__26025_26900 = (0);
var i__26026_26901 = (0);
while(true){
if((i__26026_26901 < count__26025_26900)){
var fld_26902 = chunk__26024_26899.cljs$core$IIndexed$_nth$arity$2(null,i__26026_26901);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26902," = ",fld_26902,";");


var G__26903 = seq__26023_26898;
var G__26904 = chunk__26024_26899;
var G__26905 = count__26025_26900;
var G__26906 = (i__26026_26901 + (1));
seq__26023_26898 = G__26903;
chunk__26024_26899 = G__26904;
count__26025_26900 = G__26905;
i__26026_26901 = G__26906;
continue;
} else {
var temp__5825__auto___26907 = cljs.core.seq(seq__26023_26898);
if(temp__5825__auto___26907){
var seq__26023_26908__$1 = temp__5825__auto___26907;
if(cljs.core.chunked_seq_QMARK_(seq__26023_26908__$1)){
var c__5694__auto___26909 = cljs.core.chunk_first(seq__26023_26908__$1);
var G__26910 = cljs.core.chunk_rest(seq__26023_26908__$1);
var G__26911 = c__5694__auto___26909;
var G__26912 = cljs.core.count(c__5694__auto___26909);
var G__26913 = (0);
seq__26023_26898 = G__26910;
chunk__26024_26899 = G__26911;
count__26025_26900 = G__26912;
i__26026_26901 = G__26913;
continue;
} else {
var fld_26914 = cljs.core.first(seq__26023_26908__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26914," = ",fld_26914,";");


var G__26915 = cljs.core.next(seq__26023_26908__$1);
var G__26916 = null;
var G__26917 = (0);
var G__26918 = (0);
seq__26023_26898 = G__26915;
chunk__26024_26899 = G__26916;
count__26025_26900 = G__26917;
i__26026_26901 = G__26918;
continue;
}
} else {
}
}
break;
}

var seq__26027_26919 = cljs.core.seq(pmasks);
var chunk__26028_26920 = null;
var count__26029_26921 = (0);
var i__26030_26922 = (0);
while(true){
if((i__26030_26922 < count__26029_26921)){
var vec__26037_26923 = chunk__26028_26920.cljs$core$IIndexed$_nth$arity$2(null,i__26030_26922);
var pno_26924 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26923,(0),null);
var pmask_26925 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26923,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26924,"$ = ",pmask_26925,";");


var G__26926 = seq__26027_26919;
var G__26927 = chunk__26028_26920;
var G__26928 = count__26029_26921;
var G__26929 = (i__26030_26922 + (1));
seq__26027_26919 = G__26926;
chunk__26028_26920 = G__26927;
count__26029_26921 = G__26928;
i__26030_26922 = G__26929;
continue;
} else {
var temp__5825__auto___26930 = cljs.core.seq(seq__26027_26919);
if(temp__5825__auto___26930){
var seq__26027_26931__$1 = temp__5825__auto___26930;
if(cljs.core.chunked_seq_QMARK_(seq__26027_26931__$1)){
var c__5694__auto___26932 = cljs.core.chunk_first(seq__26027_26931__$1);
var G__26933 = cljs.core.chunk_rest(seq__26027_26931__$1);
var G__26934 = c__5694__auto___26932;
var G__26935 = cljs.core.count(c__5694__auto___26932);
var G__26936 = (0);
seq__26027_26919 = G__26933;
chunk__26028_26920 = G__26934;
count__26029_26921 = G__26935;
i__26030_26922 = G__26936;
continue;
} else {
var vec__26040_26937 = cljs.core.first(seq__26027_26931__$1);
var pno_26938 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26937,(0),null);
var pmask_26939 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26937,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26938,"$ = ",pmask_26939,";");


var G__26940 = cljs.core.next(seq__26027_26931__$1);
var G__26941 = null;
var G__26942 = (0);
var G__26943 = (0);
seq__26027_26919 = G__26940;
chunk__26028_26920 = G__26941;
count__26029_26921 = G__26942;
i__26030_26922 = G__26943;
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

var seq__26045_26944 = cljs.core.seq(protocols);
var chunk__26046_26945 = null;
var count__26047_26946 = (0);
var i__26048_26947 = (0);
while(true){
if((i__26048_26947 < count__26047_26946)){
var protocol_26948 = chunk__26046_26945.cljs$core$IIndexed$_nth$arity$2(null,i__26048_26947);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26948))),"}");


var G__26949 = seq__26045_26944;
var G__26950 = chunk__26046_26945;
var G__26951 = count__26047_26946;
var G__26952 = (i__26048_26947 + (1));
seq__26045_26944 = G__26949;
chunk__26046_26945 = G__26950;
count__26047_26946 = G__26951;
i__26048_26947 = G__26952;
continue;
} else {
var temp__5825__auto___26953 = cljs.core.seq(seq__26045_26944);
if(temp__5825__auto___26953){
var seq__26045_26954__$1 = temp__5825__auto___26953;
if(cljs.core.chunked_seq_QMARK_(seq__26045_26954__$1)){
var c__5694__auto___26955 = cljs.core.chunk_first(seq__26045_26954__$1);
var G__26956 = cljs.core.chunk_rest(seq__26045_26954__$1);
var G__26957 = c__5694__auto___26955;
var G__26958 = cljs.core.count(c__5694__auto___26955);
var G__26959 = (0);
seq__26045_26944 = G__26956;
chunk__26046_26945 = G__26957;
count__26047_26946 = G__26958;
i__26048_26947 = G__26959;
continue;
} else {
var protocol_26961 = cljs.core.first(seq__26045_26954__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26961))),"}");


var G__26963 = cljs.core.next(seq__26045_26954__$1);
var G__26964 = null;
var G__26965 = (0);
var G__26966 = (0);
seq__26045_26944 = G__26963;
chunk__26046_26945 = G__26964;
count__26047_26946 = G__26965;
i__26048_26947 = G__26966;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26049_26969 = cljs.core.seq(fields__$1);
var chunk__26050_26970 = null;
var count__26051_26971 = (0);
var i__26052_26972 = (0);
while(true){
if((i__26052_26972 < count__26051_26971)){
var fld_26973 = chunk__26050_26970.cljs$core$IIndexed$_nth$arity$2(null,i__26052_26972);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26973," = ",fld_26973,";");


var G__26974 = seq__26049_26969;
var G__26975 = chunk__26050_26970;
var G__26976 = count__26051_26971;
var G__26977 = (i__26052_26972 + (1));
seq__26049_26969 = G__26974;
chunk__26050_26970 = G__26975;
count__26051_26971 = G__26976;
i__26052_26972 = G__26977;
continue;
} else {
var temp__5825__auto___26978 = cljs.core.seq(seq__26049_26969);
if(temp__5825__auto___26978){
var seq__26049_26979__$1 = temp__5825__auto___26978;
if(cljs.core.chunked_seq_QMARK_(seq__26049_26979__$1)){
var c__5694__auto___26980 = cljs.core.chunk_first(seq__26049_26979__$1);
var G__26981 = cljs.core.chunk_rest(seq__26049_26979__$1);
var G__26982 = c__5694__auto___26980;
var G__26983 = cljs.core.count(c__5694__auto___26980);
var G__26984 = (0);
seq__26049_26969 = G__26981;
chunk__26050_26970 = G__26982;
count__26051_26971 = G__26983;
i__26052_26972 = G__26984;
continue;
} else {
var fld_26985 = cljs.core.first(seq__26049_26979__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26985," = ",fld_26985,";");


var G__26987 = cljs.core.next(seq__26049_26979__$1);
var G__26988 = null;
var G__26989 = (0);
var G__26990 = (0);
seq__26049_26969 = G__26987;
chunk__26050_26970 = G__26988;
count__26051_26971 = G__26989;
i__26052_26972 = G__26990;
continue;
}
} else {
}
}
break;
}

var seq__26053_26991 = cljs.core.seq(pmasks);
var chunk__26054_26992 = null;
var count__26055_26993 = (0);
var i__26056_26994 = (0);
while(true){
if((i__26056_26994 < count__26055_26993)){
var vec__26063_26995 = chunk__26054_26992.cljs$core$IIndexed$_nth$arity$2(null,i__26056_26994);
var pno_26996 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_26995,(0),null);
var pmask_26997 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_26995,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26996,"$ = ",pmask_26997,";");


var G__26998 = seq__26053_26991;
var G__26999 = chunk__26054_26992;
var G__27000 = count__26055_26993;
var G__27001 = (i__26056_26994 + (1));
seq__26053_26991 = G__26998;
chunk__26054_26992 = G__26999;
count__26055_26993 = G__27000;
i__26056_26994 = G__27001;
continue;
} else {
var temp__5825__auto___27002 = cljs.core.seq(seq__26053_26991);
if(temp__5825__auto___27002){
var seq__26053_27003__$1 = temp__5825__auto___27002;
if(cljs.core.chunked_seq_QMARK_(seq__26053_27003__$1)){
var c__5694__auto___27004 = cljs.core.chunk_first(seq__26053_27003__$1);
var G__27005 = cljs.core.chunk_rest(seq__26053_27003__$1);
var G__27006 = c__5694__auto___27004;
var G__27007 = cljs.core.count(c__5694__auto___27004);
var G__27008 = (0);
seq__26053_26991 = G__27005;
chunk__26054_26992 = G__27006;
count__26055_26993 = G__27007;
i__26056_26994 = G__27008;
continue;
} else {
var vec__26066_27009 = cljs.core.first(seq__26053_27003__$1);
var pno_27010 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_27009,(0),null);
var pmask_27011 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_27009,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27010,"$ = ",pmask_27011,";");


var G__27012 = cljs.core.next(seq__26053_27003__$1);
var G__27013 = null;
var G__27014 = (0);
var G__27015 = (0);
seq__26053_26991 = G__27012;
chunk__26054_26992 = G__27013;
count__26055_26993 = G__27014;
i__26056_26994 = G__27015;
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
var ns_27016 = cljs.core.namespace(sym);
var name_27017 = cljs.core.name(sym);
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


var G__27018 = seq__26077;
var G__27019 = chunk__26078;
var G__27020 = count__26079;
var G__27021 = (i__26080 + (1));
seq__26077 = G__27018;
chunk__26078 = G__27019;
count__26079 = G__27020;
i__26080 = G__27021;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26077);
if(temp__5825__auto__){
var seq__26077__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26077__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26077__$1);
var G__27022 = cljs.core.chunk_rest(seq__26077__$1);
var G__27023 = c__5694__auto__;
var G__27024 = cljs.core.count(c__5694__auto__);
var G__27025 = (0);
seq__26077 = G__27022;
chunk__26078 = G__27023;
count__26079 = G__27024;
i__26080 = G__27025;
continue;
} else {
var vec__26090 = cljs.core.first(seq__26077__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(1),null);
var ns_27026 = cljs.core.namespace(sym);
var name_27027 = cljs.core.name(sym);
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


var G__27028 = cljs.core.next(seq__26077__$1);
var G__27029 = null;
var G__27030 = (0);
var G__27031 = (0);
seq__26077 = G__27028;
chunk__26078 = G__27029;
count__26079 = G__27030;
i__26080 = G__27031;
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
var k_27033 = cljs.core.first(ks);
var vec__26095_27034 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27033);
var top_27035 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26095_27034,(0),null);
var prefix_SINGLEQUOTE__27036 = vec__26095_27034;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27033)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27036) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27035)) || (cljs.core.contains_QMARK_(known_externs,top_27035)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27036)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27035);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27036)),";");
}
} else {
}

var m_27037 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27033);
if(cljs.core.empty_QMARK_(m_27037)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27036,m_27037,top_level,known_externs);
}

var G__27038 = cljs.core.next(ks);
ks = G__27038;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

