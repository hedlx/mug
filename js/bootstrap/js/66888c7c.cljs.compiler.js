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
var G__26107 = (d__$2 + (1));
var G__26108 = shadow__$1;
d__$1 = G__26107;
G__25291__$1 = G__26108;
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
var map__25297 = info;
var map__25297__$1 = cljs.core.__destructure_map(map__25297);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25297__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25297__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25298 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25298) : cljs.compiler.munge.call(null,G__25298));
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
var G__25301 = arguments.length;
switch (G__25301) {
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
var G__25307 = cp;
switch (G__25307) {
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
var seq__25308_26111 = cljs.core.seq(s);
var chunk__25309_26112 = null;
var count__25310_26113 = (0);
var i__25311_26114 = (0);
while(true){
if((i__25311_26114 < count__25310_26113)){
var c_26115 = chunk__25309_26112.cljs$core$IIndexed$_nth$arity$2(null,i__25311_26114);
sb.append(cljs.compiler.escape_char(c_26115));


var G__26116 = seq__25308_26111;
var G__26117 = chunk__25309_26112;
var G__26118 = count__25310_26113;
var G__26119 = (i__25311_26114 + (1));
seq__25308_26111 = G__26116;
chunk__25309_26112 = G__26117;
count__25310_26113 = G__26118;
i__25311_26114 = G__26119;
continue;
} else {
var temp__5825__auto___26120 = cljs.core.seq(seq__25308_26111);
if(temp__5825__auto___26120){
var seq__25308_26121__$1 = temp__5825__auto___26120;
if(cljs.core.chunked_seq_QMARK_(seq__25308_26121__$1)){
var c__5694__auto___26122 = cljs.core.chunk_first(seq__25308_26121__$1);
var G__26123 = cljs.core.chunk_rest(seq__25308_26121__$1);
var G__26124 = c__5694__auto___26122;
var G__26125 = cljs.core.count(c__5694__auto___26122);
var G__26126 = (0);
seq__25308_26111 = G__26123;
chunk__25309_26112 = G__26124;
count__25310_26113 = G__26125;
i__25311_26114 = G__26126;
continue;
} else {
var c_26127 = cljs.core.first(seq__25308_26121__$1);
sb.append(cljs.compiler.escape_char(c_26127));


var G__26128 = cljs.core.next(seq__25308_26121__$1);
var G__26129 = null;
var G__26130 = (0);
var G__26131 = (0);
seq__25308_26111 = G__26128;
chunk__25309_26112 = G__26129;
count__25310_26113 = G__26130;
i__25311_26114 = G__26131;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25327 = cljs.core.get_global_hierarchy;
return (fexpr__25327.cljs$core$IFn$_invoke$arity$0 ? fexpr__25327.cljs$core$IFn$_invoke$arity$0() : fexpr__25327.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25328_26132 = ast;
var map__25328_26133__$1 = cljs.core.__destructure_map(map__25328_26132);
var env_26134 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25328_26133__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26134))){
var map__25329_26135 = env_26134;
var map__25329_26136__$1 = cljs.core.__destructure_map(map__25329_26135);
var line_26137 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25329_26136__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26138 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25329_26136__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25330 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25332 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25331 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25331.cljs$core$IFn$_invoke$arity$1 ? fexpr__25331.cljs$core$IFn$_invoke$arity$1(G__25332) : fexpr__25331.call(null,G__25332));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25330,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25330;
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
var G__25343 = arguments.length;
switch (G__25343) {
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
var len__5897__auto___26147 = arguments.length;
var i__5898__auto___26148 = (0);
while(true){
if((i__5898__auto___26148 < len__5897__auto___26147)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26148]));

var G__26149 = (i__5898__auto___26148 + (1));
i__5898__auto___26148 = G__26149;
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
var s_26150 = (function (){var G__25349 = a;
if((!(typeof a === 'string'))){
return G__25349.toString();
} else {
return G__25349;
}
})();
var temp__5829__auto___26151 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26151 == null)){
} else {
var sm_data_26152 = temp__5829__auto___26151;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26152,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25335_SHARP_){
return (p1__25335_SHARP_ + s_26150.length);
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

var seq__25351 = cljs.core.seq(xs);
var chunk__25352 = null;
var count__25353 = (0);
var i__25354 = (0);
while(true){
if((i__25354 < count__25353)){
var x = chunk__25352.cljs$core$IIndexed$_nth$arity$2(null,i__25354);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26156 = seq__25351;
var G__26157 = chunk__25352;
var G__26158 = count__25353;
var G__26159 = (i__25354 + (1));
seq__25351 = G__26156;
chunk__25352 = G__26157;
count__25353 = G__26158;
i__25354 = G__26159;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25351);
if(temp__5825__auto__){
var seq__25351__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25351__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25351__$1);
var G__26160 = cljs.core.chunk_rest(seq__25351__$1);
var G__26161 = c__5694__auto__;
var G__26162 = cljs.core.count(c__5694__auto__);
var G__26163 = (0);
seq__25351 = G__26160;
chunk__25352 = G__26161;
count__25353 = G__26162;
i__25354 = G__26163;
continue;
} else {
var x = cljs.core.first(seq__25351__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26164 = cljs.core.next(seq__25351__$1);
var G__26165 = null;
var G__26166 = (0);
var G__26167 = (0);
seq__25351 = G__26164;
chunk__25352 = G__26165;
count__25353 = G__26166;
i__25354 = G__26167;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25337){
var G__25338 = cljs.core.first(seq25337);
var seq25337__$1 = cljs.core.next(seq25337);
var G__25339 = cljs.core.first(seq25337__$1);
var seq25337__$2 = cljs.core.next(seq25337__$1);
var G__25340 = cljs.core.first(seq25337__$2);
var seq25337__$3 = cljs.core.next(seq25337__$2);
var G__25341 = cljs.core.first(seq25337__$3);
var seq25337__$4 = cljs.core.next(seq25337__$3);
var G__25342 = cljs.core.first(seq25337__$4);
var seq25337__$5 = cljs.core.next(seq25337__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25338,G__25339,G__25340,G__25341,G__25342,seq25337__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25363){
var map__25364 = p__25363;
var map__25364__$1 = cljs.core.__destructure_map(map__25364);
var m = map__25364__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25364__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25372 = arguments.length;
switch (G__25372) {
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

var seq__25375_26172 = cljs.core.seq(xs);
var chunk__25376_26173 = null;
var count__25377_26174 = (0);
var i__25378_26175 = (0);
while(true){
if((i__25378_26175 < count__25377_26174)){
var x_26176 = chunk__25376_26173.cljs$core$IIndexed$_nth$arity$2(null,i__25378_26175);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26176);


var G__26177 = seq__25375_26172;
var G__26178 = chunk__25376_26173;
var G__26179 = count__25377_26174;
var G__26180 = (i__25378_26175 + (1));
seq__25375_26172 = G__26177;
chunk__25376_26173 = G__26178;
count__25377_26174 = G__26179;
i__25378_26175 = G__26180;
continue;
} else {
var temp__5825__auto___26181 = cljs.core.seq(seq__25375_26172);
if(temp__5825__auto___26181){
var seq__25375_26182__$1 = temp__5825__auto___26181;
if(cljs.core.chunked_seq_QMARK_(seq__25375_26182__$1)){
var c__5694__auto___26183 = cljs.core.chunk_first(seq__25375_26182__$1);
var G__26184 = cljs.core.chunk_rest(seq__25375_26182__$1);
var G__26185 = c__5694__auto___26183;
var G__26186 = cljs.core.count(c__5694__auto___26183);
var G__26187 = (0);
seq__25375_26172 = G__26184;
chunk__25376_26173 = G__26185;
count__25377_26174 = G__26186;
i__25378_26175 = G__26187;
continue;
} else {
var x_26188 = cljs.core.first(seq__25375_26182__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26188);


var G__26196 = cljs.core.next(seq__25375_26182__$1);
var G__26197 = null;
var G__26198 = (0);
var G__26199 = (0);
seq__25375_26172 = G__26196;
chunk__25376_26173 = G__26197;
count__25377_26174 = G__26198;
i__25378_26175 = G__26199;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25366){
var G__25367 = cljs.core.first(seq25366);
var seq25366__$1 = cljs.core.next(seq25366);
var G__25368 = cljs.core.first(seq25366__$1);
var seq25366__$2 = cljs.core.next(seq25366__$1);
var G__25369 = cljs.core.first(seq25366__$2);
var seq25366__$3 = cljs.core.next(seq25366__$2);
var G__25370 = cljs.core.first(seq25366__$3);
var seq25366__$4 = cljs.core.next(seq25366__$3);
var G__25371 = cljs.core.first(seq25366__$4);
var seq25366__$5 = cljs.core.next(seq25366__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25367,G__25368,G__25369,G__25370,G__25371,seq25366__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25405_26200 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25406_26201 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25407_26202 = true;
var _STAR_print_fn_STAR__temp_val__25408_26203 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25407_26202);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25408_26203);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25406_26201);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25405_26200);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25409 = cljs.core.get_global_hierarchy;
return (fexpr__25409.cljs$core$IFn$_invoke$arity$0 ? fexpr__25409.cljs$core$IFn$_invoke$arity$0() : fexpr__25409.call(null));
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
var vec__25411 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25411,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25411,(1),null);
var G__25414 = ns;
var G__25415 = name;
var G__25416 = (function (){
var G__25417 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25417) : cljs.compiler.emit_constant.call(null,G__25417));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25414,G__25415,G__25416) : cljs.compiler.emit_record_value.call(null,G__25414,G__25415,G__25416));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25418 = cljs.core.keys(x);
var G__25419 = cljs.core.vals(x);
var G__25420 = cljs.compiler.emit_constants_comma_sep;
var G__25421 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25418,G__25419,G__25420,G__25421) : cljs.compiler.emit_map.call(null,G__25418,G__25419,G__25420,G__25421));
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
var vec__25428 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25428,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25428,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25428,(2),null);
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
var G__25431 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25431) : x.call(null,G__25431));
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
var G__25432 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25432) : x.call(null,G__25432));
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
var G__25442 = items;
var G__25443 = (function (p1__25441_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25441_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25442,G__25443) : cljs.compiler.emit_js_object.call(null,G__25442,G__25443));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25446){
var map__25447 = p__25446;
var map__25447__$1 = cljs.core.__destructure_map(map__25447);
var ast = map__25447__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25447__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25447__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25447__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25448 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25448__$1 = cljs.core.__destructure_map(map__25448);
var cenv = map__25448__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25448__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25450 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25451 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25451) : cljs.compiler.es5_GT__EQ_.call(null,G__25451));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25450,cljs.analyzer.es5_allowed);
} else {
return G__25450;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25456 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25456,reserved);
} else {
return G__25456;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25457_26208 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25457_26209__$1 = (((G__25457_26208 instanceof cljs.core.Keyword))?G__25457_26208.fqn:null);
switch (G__25457_26209__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25460){
var map__25461 = p__25460;
var map__25461__$1 = cljs.core.__destructure_map(map__25461);
var arg = map__25461__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25461__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25461__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25461__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25461__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25462 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25462__$1 = cljs.core.__destructure_map(map__25462);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25462__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25463){
var map__25464 = p__25463;
var map__25464__$1 = cljs.core.__destructure_map(map__25464);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25464__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25465_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25465_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25466 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25466) : comma_sep.call(null,G__25466));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25470 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25470) : comma_sep.call(null,G__25470));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25471 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25471) : comma_sep.call(null,G__25471));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25473){
var map__25474 = p__25473;
var map__25474__$1 = cljs.core.__destructure_map(map__25474);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25474__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25474__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25474__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25474__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26219 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25472_SHARP_){
return ((typeof p1__25472_SHARP_ === 'string') || ((p1__25472_SHARP_ instanceof cljs.core.Keyword)));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25475){
var map__25476 = p__25475;
var map__25476__$1 = cljs.core.__destructure_map(map__25476);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25480_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25480_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25481 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25481) : comma_sep.call(null,G__25481));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25486){
var map__25487 = p__25486;
var map__25487__$1 = cljs.core.__destructure_map(map__25487);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25487__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25487__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var vec__25488_26222 = items_26221__$1;
var seq__25489_26223 = cljs.core.seq(vec__25488_26222);
var first__25490_26224 = cljs.core.first(seq__25489_26223);
var seq__25489_26225__$1 = cljs.core.next(seq__25489_26223);
var vec__25491_26226 = first__25490_26224;
var k_26227 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25491_26226,(0),null);
var v_26228 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25491_26226,(1),null);
var r_26229 = seq__25489_26225__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26227),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26228) : emit_js_object_val.call(null,v_26228)));

var seq__25494_26230 = cljs.core.seq(r_26229);
var chunk__25495_26231 = null;
var count__25496_26232 = (0);
var i__25497_26233 = (0);
while(true){
if((i__25497_26233 < count__25496_26232)){
var vec__25508_26234 = chunk__25495_26231.cljs$core$IIndexed$_nth$arity$2(null,i__25497_26233);
var k_26235__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25508_26234,(0),null);
var v_26236__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25508_26234,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26235__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26236__$1) : emit_js_object_val.call(null,v_26236__$1)));


var G__26237 = seq__25494_26230;
var G__26238 = chunk__25495_26231;
var G__26239 = count__25496_26232;
var G__26240 = (i__25497_26233 + (1));
seq__25494_26230 = G__26237;
chunk__25495_26231 = G__26238;
count__25496_26232 = G__26239;
i__25497_26233 = G__26240;
continue;
} else {
var temp__5825__auto___26241__$1 = cljs.core.seq(seq__25494_26230);
if(temp__5825__auto___26241__$1){
var seq__25494_26242__$1 = temp__5825__auto___26241__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25494_26242__$1)){
var c__5694__auto___26243 = cljs.core.chunk_first(seq__25494_26242__$1);
var G__26244 = cljs.core.chunk_rest(seq__25494_26242__$1);
var G__26245 = c__5694__auto___26243;
var G__26246 = cljs.core.count(c__5694__auto___26243);
var G__26247 = (0);
seq__25494_26230 = G__26244;
chunk__25495_26231 = G__26245;
count__25496_26232 = G__26246;
i__25497_26233 = G__26247;
continue;
} else {
var vec__25512_26248 = cljs.core.first(seq__25494_26242__$1);
var k_26249__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25512_26248,(0),null);
var v_26250__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25512_26248,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26249__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26250__$1) : emit_js_object_val.call(null,v_26250__$1)));


var G__26251 = cljs.core.next(seq__25494_26242__$1);
var G__26252 = null;
var G__26253 = (0);
var G__26254 = (0);
seq__25494_26230 = G__26251;
chunk__25495_26231 = G__26252;
count__25496_26232 = G__26253;
i__25497_26233 = G__26254;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25519){
var map__25520 = p__25519;
var map__25520__$1 = cljs.core.__destructure_map(map__25520);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25520__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25520__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25520__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25531){
var map__25532 = p__25531;
var map__25532__$1 = cljs.core.__destructure_map(map__25532);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25532__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25532__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25538){
var map__25539 = p__25538;
var map__25539__$1 = cljs.core.__destructure_map(map__25539);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25539__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25548){
var map__25549 = p__25548;
var map__25549__$1 = cljs.core.__destructure_map(map__25549);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25549__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25549__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25608){
var map__25609 = p__25608;
var map__25609__$1 = cljs.core.__destructure_map(map__25609);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25615){
var map__25616 = p__25615;
var map__25616__$1 = cljs.core.__destructure_map(map__25616);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25616__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25618){
var map__25624 = p__25618;
var map__25624__$1 = cljs.core.__destructure_map(map__25624);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25624__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25625){
var map__25626 = p__25625;
var map__25626__$1 = cljs.core.__destructure_map(map__25626);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25626__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25626__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25626__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25626__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25629_26261 = cljs.core.seq(nodes);
var chunk__25630_26262 = null;
var count__25631_26263 = (0);
var i__25632_26264 = (0);
while(true){
if((i__25632_26264 < count__25631_26263)){
var map__25704_26265 = chunk__25630_26262.cljs$core$IIndexed$_nth$arity$2(null,i__25632_26264);
var map__25704_26266__$1 = cljs.core.__destructure_map(map__25704_26265);
var ts_26267 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25704_26266__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25705_26268 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25704_26266__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25705_26269__$1 = cljs.core.__destructure_map(map__25705_26268);
var then_26270 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25705_26269__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25708_26271 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26267));
var chunk__25709_26272 = null;
var count__25710_26273 = (0);
var i__25711_26274 = (0);
while(true){
if((i__25711_26274 < count__25710_26273)){
var test_26275 = chunk__25709_26272.cljs$core$IIndexed$_nth$arity$2(null,i__25711_26274);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26275,":");


var G__26276 = seq__25708_26271;
var G__26277 = chunk__25709_26272;
var G__26278 = count__25710_26273;
var G__26279 = (i__25711_26274 + (1));
seq__25708_26271 = G__26276;
chunk__25709_26272 = G__26277;
count__25710_26273 = G__26278;
i__25711_26274 = G__26279;
continue;
} else {
var temp__5825__auto___26280 = cljs.core.seq(seq__25708_26271);
if(temp__5825__auto___26280){
var seq__25708_26281__$1 = temp__5825__auto___26280;
if(cljs.core.chunked_seq_QMARK_(seq__25708_26281__$1)){
var c__5694__auto___26282 = cljs.core.chunk_first(seq__25708_26281__$1);
var G__26283 = cljs.core.chunk_rest(seq__25708_26281__$1);
var G__26284 = c__5694__auto___26282;
var G__26285 = cljs.core.count(c__5694__auto___26282);
var G__26286 = (0);
seq__25708_26271 = G__26283;
chunk__25709_26272 = G__26284;
count__25710_26273 = G__26285;
i__25711_26274 = G__26286;
continue;
} else {
var test_26287 = cljs.core.first(seq__25708_26281__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26287,":");


var G__26288 = cljs.core.next(seq__25708_26281__$1);
var G__26289 = null;
var G__26290 = (0);
var G__26291 = (0);
seq__25708_26271 = G__26288;
chunk__25709_26272 = G__26289;
count__25710_26273 = G__26290;
i__25711_26274 = G__26291;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26270);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26270);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26292 = seq__25629_26261;
var G__26293 = chunk__25630_26262;
var G__26294 = count__25631_26263;
var G__26295 = (i__25632_26264 + (1));
seq__25629_26261 = G__26292;
chunk__25630_26262 = G__26293;
count__25631_26263 = G__26294;
i__25632_26264 = G__26295;
continue;
} else {
var temp__5825__auto___26296 = cljs.core.seq(seq__25629_26261);
if(temp__5825__auto___26296){
var seq__25629_26297__$1 = temp__5825__auto___26296;
if(cljs.core.chunked_seq_QMARK_(seq__25629_26297__$1)){
var c__5694__auto___26298 = cljs.core.chunk_first(seq__25629_26297__$1);
var G__26299 = cljs.core.chunk_rest(seq__25629_26297__$1);
var G__26300 = c__5694__auto___26298;
var G__26301 = cljs.core.count(c__5694__auto___26298);
var G__26302 = (0);
seq__25629_26261 = G__26299;
chunk__25630_26262 = G__26300;
count__25631_26263 = G__26301;
i__25632_26264 = G__26302;
continue;
} else {
var map__25714_26303 = cljs.core.first(seq__25629_26297__$1);
var map__25714_26304__$1 = cljs.core.__destructure_map(map__25714_26303);
var ts_26305 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714_26304__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25715_26306 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25714_26304__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25715_26307__$1 = cljs.core.__destructure_map(map__25715_26306);
var then_26308 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25715_26307__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25716_26309 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26305));
var chunk__25717_26310 = null;
var count__25718_26311 = (0);
var i__25719_26312 = (0);
while(true){
if((i__25719_26312 < count__25718_26311)){
var test_26313 = chunk__25717_26310.cljs$core$IIndexed$_nth$arity$2(null,i__25719_26312);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26313,":");


var G__26314 = seq__25716_26309;
var G__26315 = chunk__25717_26310;
var G__26316 = count__25718_26311;
var G__26317 = (i__25719_26312 + (1));
seq__25716_26309 = G__26314;
chunk__25717_26310 = G__26315;
count__25718_26311 = G__26316;
i__25719_26312 = G__26317;
continue;
} else {
var temp__5825__auto___26318__$1 = cljs.core.seq(seq__25716_26309);
if(temp__5825__auto___26318__$1){
var seq__25716_26319__$1 = temp__5825__auto___26318__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25716_26319__$1)){
var c__5694__auto___26320 = cljs.core.chunk_first(seq__25716_26319__$1);
var G__26321 = cljs.core.chunk_rest(seq__25716_26319__$1);
var G__26322 = c__5694__auto___26320;
var G__26323 = cljs.core.count(c__5694__auto___26320);
var G__26324 = (0);
seq__25716_26309 = G__26321;
chunk__25717_26310 = G__26322;
count__25718_26311 = G__26323;
i__25719_26312 = G__26324;
continue;
} else {
var test_26325 = cljs.core.first(seq__25716_26319__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26325,":");


var G__26326 = cljs.core.next(seq__25716_26319__$1);
var G__26327 = null;
var G__26328 = (0);
var G__26329 = (0);
seq__25716_26309 = G__26326;
chunk__25717_26310 = G__26327;
count__25718_26311 = G__26328;
i__25719_26312 = G__26329;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26308);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26308);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26330 = cljs.core.next(seq__25629_26297__$1);
var G__26331 = null;
var G__26332 = (0);
var G__26333 = (0);
seq__25629_26261 = G__26330;
chunk__25630_26262 = G__26331;
count__25631_26263 = G__26332;
i__25632_26264 = G__26333;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25722){
var map__25723 = p__25722;
var map__25723__$1 = cljs.core.__destructure_map(map__25723);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25723__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25723__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25727 = env;
var G__25728 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25727,G__25728) : cljs.compiler.resolve_type.call(null,G__25727,G__25728));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25729 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25729,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25729,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25725_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25725_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25725_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25732 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25732)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25732;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25733 = env;
var G__25734 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25733,G__25734) : cljs.compiler.resolve_type.call(null,G__25733,G__25734));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25735_SHARP_){
return cljs.compiler.resolve_type(env,p1__25735_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25736 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25737 = cljs.core.seq(vec__25736);
var first__25738 = cljs.core.first(seq__25737);
var seq__25737__$1 = cljs.core.next(seq__25737);
var p = first__25738;
var first__25738__$1 = cljs.core.first(seq__25737__$1);
var seq__25737__$2 = cljs.core.next(seq__25737__$1);
var ts = first__25738__$1;
var first__25738__$2 = cljs.core.first(seq__25737__$2);
var seq__25737__$3 = cljs.core.next(seq__25737__$2);
var n = first__25738__$2;
var xs = seq__25737__$3;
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
var vec__25739 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25740 = cljs.core.seq(vec__25739);
var first__25741 = cljs.core.first(seq__25740);
var seq__25740__$1 = cljs.core.next(seq__25740);
var p = first__25741;
var first__25741__$1 = cljs.core.first(seq__25740__$1);
var seq__25740__$2 = cljs.core.next(seq__25740__$1);
var ts = first__25741__$1;
var xs = seq__25740__$2;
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
var G__25748 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25747 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25747.cljs$core$IFn$_invoke$arity$1 ? fexpr__25747.cljs$core$IFn$_invoke$arity$1(G__25748) : fexpr__25747.call(null,G__25748));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25751 = arguments.length;
switch (G__25751) {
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
var vec__25768 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25749_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25749_SHARP_);
} else {
return p1__25749_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25769 = cljs.core.seq(vec__25768);
var first__25770 = cljs.core.first(seq__25769);
var seq__25769__$1 = cljs.core.next(seq__25769);
var x = first__25770;
var ys = seq__25769__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25773 = cljs.core.seq(ys);
var chunk__25774 = null;
var count__25775 = (0);
var i__25776 = (0);
while(true){
if((i__25776 < count__25775)){
var next_line = chunk__25774.cljs$core$IIndexed$_nth$arity$2(null,i__25776);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26348 = seq__25773;
var G__26349 = chunk__25774;
var G__26350 = count__25775;
var G__26351 = (i__25776 + (1));
seq__25773 = G__26348;
chunk__25774 = G__26349;
count__25775 = G__26350;
i__25776 = G__26351;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25773);
if(temp__5825__auto__){
var seq__25773__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25773__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25773__$1);
var G__26352 = cljs.core.chunk_rest(seq__25773__$1);
var G__26353 = c__5694__auto__;
var G__26354 = cljs.core.count(c__5694__auto__);
var G__26355 = (0);
seq__25773 = G__26352;
chunk__25774 = G__26353;
count__25775 = G__26354;
i__25776 = G__26355;
continue;
} else {
var next_line = cljs.core.first(seq__25773__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26356 = cljs.core.next(seq__25773__$1);
var G__26357 = null;
var G__26358 = (0);
var G__26359 = (0);
seq__25773 = G__26356;
chunk__25774 = G__26357;
count__25775 = G__26358;
i__25776 = G__26359;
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

var seq__25778_26360 = cljs.core.seq(docs__$2);
var chunk__25779_26361 = null;
var count__25780_26362 = (0);
var i__25781_26363 = (0);
while(true){
if((i__25781_26363 < count__25780_26362)){
var e_26364 = chunk__25779_26361.cljs$core$IIndexed$_nth$arity$2(null,i__25781_26363);
if(cljs.core.truth_(e_26364)){
print_comment_lines(e_26364);
} else {
}


var G__26365 = seq__25778_26360;
var G__26366 = chunk__25779_26361;
var G__26367 = count__25780_26362;
var G__26368 = (i__25781_26363 + (1));
seq__25778_26360 = G__26365;
chunk__25779_26361 = G__26366;
count__25780_26362 = G__26367;
i__25781_26363 = G__26368;
continue;
} else {
var temp__5825__auto___26369 = cljs.core.seq(seq__25778_26360);
if(temp__5825__auto___26369){
var seq__25778_26370__$1 = temp__5825__auto___26369;
if(cljs.core.chunked_seq_QMARK_(seq__25778_26370__$1)){
var c__5694__auto___26371 = cljs.core.chunk_first(seq__25778_26370__$1);
var G__26372 = cljs.core.chunk_rest(seq__25778_26370__$1);
var G__26373 = c__5694__auto___26371;
var G__26374 = cljs.core.count(c__5694__auto___26371);
var G__26375 = (0);
seq__25778_26360 = G__26372;
chunk__25779_26361 = G__26373;
count__25780_26362 = G__26374;
i__25781_26363 = G__26375;
continue;
} else {
var e_26376 = cljs.core.first(seq__25778_26370__$1);
if(cljs.core.truth_(e_26376)){
print_comment_lines(e_26376);
} else {
}


var G__26377 = cljs.core.next(seq__25778_26370__$1);
var G__26378 = null;
var G__26379 = (0);
var G__26380 = (0);
seq__25778_26360 = G__26377;
chunk__25779_26361 = G__26378;
count__25780_26362 = G__26379;
i__25781_26363 = G__26380;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25785){
var map__25786 = p__25785;
var map__25786__$1 = cljs.core.__destructure_map(map__25786);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25808){
var map__25809 = p__25808;
var map__25809__$1 = cljs.core.__destructure_map(map__25809);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25810_26383 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25811_26384 = null;
var count__25812_26385 = (0);
var i__25813_26386 = (0);
while(true){
if((i__25813_26386 < count__25812_26385)){
var vec__25820_26387 = chunk__25811_26384.cljs$core$IIndexed$_nth$arity$2(null,i__25813_26386);
var i_26388 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25820_26387,(0),null);
var param_26389 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25820_26387,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26389);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26390 = seq__25810_26383;
var G__26391 = chunk__25811_26384;
var G__26392 = count__25812_26385;
var G__26393 = (i__25813_26386 + (1));
seq__25810_26383 = G__26390;
chunk__25811_26384 = G__26391;
count__25812_26385 = G__26392;
i__25813_26386 = G__26393;
continue;
} else {
var temp__5825__auto___26394 = cljs.core.seq(seq__25810_26383);
if(temp__5825__auto___26394){
var seq__25810_26395__$1 = temp__5825__auto___26394;
if(cljs.core.chunked_seq_QMARK_(seq__25810_26395__$1)){
var c__5694__auto___26396 = cljs.core.chunk_first(seq__25810_26395__$1);
var G__26397 = cljs.core.chunk_rest(seq__25810_26395__$1);
var G__26398 = c__5694__auto___26396;
var G__26399 = cljs.core.count(c__5694__auto___26396);
var G__26400 = (0);
seq__25810_26383 = G__26397;
chunk__25811_26384 = G__26398;
count__25812_26385 = G__26399;
i__25813_26386 = G__26400;
continue;
} else {
var vec__25823_26401 = cljs.core.first(seq__25810_26395__$1);
var i_26402 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25823_26401,(0),null);
var param_26403 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25823_26401,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26403);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26404 = cljs.core.next(seq__25810_26395__$1);
var G__26405 = null;
var G__26406 = (0);
var G__26407 = (0);
seq__25810_26383 = G__26404;
chunk__25811_26384 = G__26405;
count__25812_26385 = G__26406;
i__25813_26386 = G__26407;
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

var seq__25826_26408 = cljs.core.seq(params);
var chunk__25827_26409 = null;
var count__25828_26410 = (0);
var i__25829_26411 = (0);
while(true){
if((i__25829_26411 < count__25828_26410)){
var param_26412 = chunk__25827_26409.cljs$core$IIndexed$_nth$arity$2(null,i__25829_26411);
cljs.compiler.emit(param_26412);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26412,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26413 = seq__25826_26408;
var G__26414 = chunk__25827_26409;
var G__26415 = count__25828_26410;
var G__26416 = (i__25829_26411 + (1));
seq__25826_26408 = G__26413;
chunk__25827_26409 = G__26414;
count__25828_26410 = G__26415;
i__25829_26411 = G__26416;
continue;
} else {
var temp__5825__auto___26417 = cljs.core.seq(seq__25826_26408);
if(temp__5825__auto___26417){
var seq__25826_26418__$1 = temp__5825__auto___26417;
if(cljs.core.chunked_seq_QMARK_(seq__25826_26418__$1)){
var c__5694__auto___26419 = cljs.core.chunk_first(seq__25826_26418__$1);
var G__26420 = cljs.core.chunk_rest(seq__25826_26418__$1);
var G__26421 = c__5694__auto___26419;
var G__26422 = cljs.core.count(c__5694__auto___26419);
var G__26423 = (0);
seq__25826_26408 = G__26420;
chunk__25827_26409 = G__26421;
count__25828_26410 = G__26422;
i__25829_26411 = G__26423;
continue;
} else {
var param_26424 = cljs.core.first(seq__25826_26418__$1);
cljs.compiler.emit(param_26424);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26424,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26425 = cljs.core.next(seq__25826_26418__$1);
var G__26426 = null;
var G__26427 = (0);
var G__26428 = (0);
seq__25826_26408 = G__26425;
chunk__25827_26409 = G__26426;
count__25828_26410 = G__26427;
i__25829_26411 = G__26428;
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

var seq__25830_26434 = cljs.core.seq(params);
var chunk__25831_26435 = null;
var count__25832_26436 = (0);
var i__25833_26437 = (0);
while(true){
if((i__25833_26437 < count__25832_26436)){
var param_26438 = chunk__25831_26435.cljs$core$IIndexed$_nth$arity$2(null,i__25833_26437);
cljs.compiler.emit(param_26438);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26438,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26439 = seq__25830_26434;
var G__26440 = chunk__25831_26435;
var G__26441 = count__25832_26436;
var G__26442 = (i__25833_26437 + (1));
seq__25830_26434 = G__26439;
chunk__25831_26435 = G__26440;
count__25832_26436 = G__26441;
i__25833_26437 = G__26442;
continue;
} else {
var temp__5825__auto___26443 = cljs.core.seq(seq__25830_26434);
if(temp__5825__auto___26443){
var seq__25830_26444__$1 = temp__5825__auto___26443;
if(cljs.core.chunked_seq_QMARK_(seq__25830_26444__$1)){
var c__5694__auto___26445 = cljs.core.chunk_first(seq__25830_26444__$1);
var G__26446 = cljs.core.chunk_rest(seq__25830_26444__$1);
var G__26447 = c__5694__auto___26445;
var G__26448 = cljs.core.count(c__5694__auto___26445);
var G__26449 = (0);
seq__25830_26434 = G__26446;
chunk__25831_26435 = G__26447;
count__25832_26436 = G__26448;
i__25833_26437 = G__26449;
continue;
} else {
var param_26450 = cljs.core.first(seq__25830_26444__$1);
cljs.compiler.emit(param_26450);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26450,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26451 = cljs.core.next(seq__25830_26444__$1);
var G__26452 = null;
var G__26453 = (0);
var G__26454 = (0);
seq__25830_26434 = G__26451;
chunk__25831_26435 = G__26452;
count__25832_26436 = G__26453;
i__25833_26437 = G__26454;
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
var seq__25834 = cljs.core.seq(params);
var chunk__25835 = null;
var count__25836 = (0);
var i__25837 = (0);
while(true){
if((i__25837 < count__25836)){
var param = chunk__25835.cljs$core$IIndexed$_nth$arity$2(null,i__25837);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26455 = seq__25834;
var G__26456 = chunk__25835;
var G__26457 = count__25836;
var G__26458 = (i__25837 + (1));
seq__25834 = G__26455;
chunk__25835 = G__26456;
count__25836 = G__26457;
i__25837 = G__26458;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25834);
if(temp__5825__auto__){
var seq__25834__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25834__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25834__$1);
var G__26459 = cljs.core.chunk_rest(seq__25834__$1);
var G__26460 = c__5694__auto__;
var G__26461 = cljs.core.count(c__5694__auto__);
var G__26462 = (0);
seq__25834 = G__26459;
chunk__25835 = G__26460;
count__25836 = G__26461;
i__25837 = G__26462;
continue;
} else {
var param = cljs.core.first(seq__25834__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26463 = cljs.core.next(seq__25834__$1);
var G__26464 = null;
var G__26465 = (0);
var G__26466 = (0);
seq__25834 = G__26463;
chunk__25835 = G__26464;
count__25836 = G__26465;
i__25837 = G__26466;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25838){
var map__25839 = p__25838;
var map__25839__$1 = cljs.core.__destructure_map(map__25839);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25839__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25840){
var map__25841 = p__25840;
var map__25841__$1 = cljs.core.__destructure_map(map__25841);
var f = map__25841__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26471__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26472 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26471__$1);
var delegate_name_26473 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26472)+"__delegate");
var async_26474 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26473," = ",(cljs.core.truth_(async_26474)?"async ":null),"function (");

var seq__25842_26475 = cljs.core.seq(params);
var chunk__25843_26476 = null;
var count__25844_26477 = (0);
var i__25845_26478 = (0);
while(true){
if((i__25845_26478 < count__25844_26477)){
var param_26479 = chunk__25843_26476.cljs$core$IIndexed$_nth$arity$2(null,i__25845_26478);
cljs.compiler.emit(param_26479);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26479,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26480 = seq__25842_26475;
var G__26481 = chunk__25843_26476;
var G__26482 = count__25844_26477;
var G__26483 = (i__25845_26478 + (1));
seq__25842_26475 = G__26480;
chunk__25843_26476 = G__26481;
count__25844_26477 = G__26482;
i__25845_26478 = G__26483;
continue;
} else {
var temp__5825__auto___26484 = cljs.core.seq(seq__25842_26475);
if(temp__5825__auto___26484){
var seq__25842_26485__$1 = temp__5825__auto___26484;
if(cljs.core.chunked_seq_QMARK_(seq__25842_26485__$1)){
var c__5694__auto___26486 = cljs.core.chunk_first(seq__25842_26485__$1);
var G__26487 = cljs.core.chunk_rest(seq__25842_26485__$1);
var G__26488 = c__5694__auto___26486;
var G__26489 = cljs.core.count(c__5694__auto___26486);
var G__26490 = (0);
seq__25842_26475 = G__26487;
chunk__25843_26476 = G__26488;
count__25844_26477 = G__26489;
i__25845_26478 = G__26490;
continue;
} else {
var param_26491 = cljs.core.first(seq__25842_26485__$1);
cljs.compiler.emit(param_26491);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26491,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26492 = cljs.core.next(seq__25842_26485__$1);
var G__26493 = null;
var G__26494 = (0);
var G__26495 = (0);
seq__25842_26475 = G__26492;
chunk__25843_26476 = G__26493;
count__25844_26477 = G__26494;
i__25845_26478 = G__26495;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26472," = ",(cljs.core.truth_(async_26474)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26500 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26500,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26473,".call(this,");

var seq__25846_26501 = cljs.core.seq(params);
var chunk__25847_26502 = null;
var count__25848_26503 = (0);
var i__25849_26504 = (0);
while(true){
if((i__25849_26504 < count__25848_26503)){
var param_26505 = chunk__25847_26502.cljs$core$IIndexed$_nth$arity$2(null,i__25849_26504);
cljs.compiler.emit(param_26505);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26505,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26506 = seq__25846_26501;
var G__26507 = chunk__25847_26502;
var G__26508 = count__25848_26503;
var G__26509 = (i__25849_26504 + (1));
seq__25846_26501 = G__26506;
chunk__25847_26502 = G__26507;
count__25848_26503 = G__26508;
i__25849_26504 = G__26509;
continue;
} else {
var temp__5825__auto___26510 = cljs.core.seq(seq__25846_26501);
if(temp__5825__auto___26510){
var seq__25846_26511__$1 = temp__5825__auto___26510;
if(cljs.core.chunked_seq_QMARK_(seq__25846_26511__$1)){
var c__5694__auto___26512 = cljs.core.chunk_first(seq__25846_26511__$1);
var G__26513 = cljs.core.chunk_rest(seq__25846_26511__$1);
var G__26514 = c__5694__auto___26512;
var G__26515 = cljs.core.count(c__5694__auto___26512);
var G__26516 = (0);
seq__25846_26501 = G__26513;
chunk__25847_26502 = G__26514;
count__25848_26503 = G__26515;
i__25849_26504 = G__26516;
continue;
} else {
var param_26517 = cljs.core.first(seq__25846_26511__$1);
cljs.compiler.emit(param_26517);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26517,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26518 = cljs.core.next(seq__25846_26511__$1);
var G__26519 = null;
var G__26520 = (0);
var G__26521 = (0);
seq__25846_26501 = G__26518;
chunk__25847_26502 = G__26519;
count__25848_26503 = G__26520;
i__25849_26504 = G__26521;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26472,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26472,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26471__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26472,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26473,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26472,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25853){
var map__25854 = p__25853;
var map__25854__$1 = cljs.core.__destructure_map(map__25854);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25850_SHARP_){
var and__5160__auto__ = p1__25850_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25850_SHARP_));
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
var name_26523__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26524 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26523__$1);
var maxparams_26525 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26526 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26524)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26527 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25851_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25851_SHARP_)));
}),cljs.core.seq(mmap_26526));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26524," = null;");

var seq__25855_26528 = cljs.core.seq(ms_26527);
var chunk__25856_26529 = null;
var count__25857_26530 = (0);
var i__25858_26531 = (0);
while(true){
if((i__25858_26531 < count__25857_26530)){
var vec__25865_26532 = chunk__25856_26529.cljs$core$IIndexed$_nth$arity$2(null,i__25858_26531);
var n_26533 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25865_26532,(0),null);
var meth_26534 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25865_26532,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26533," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26534))){
cljs.compiler.emit_variadic_fn_method(meth_26534);
} else {
cljs.compiler.emit_fn_method(meth_26534);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26542 = seq__25855_26528;
var G__26543 = chunk__25856_26529;
var G__26544 = count__25857_26530;
var G__26545 = (i__25858_26531 + (1));
seq__25855_26528 = G__26542;
chunk__25856_26529 = G__26543;
count__25857_26530 = G__26544;
i__25858_26531 = G__26545;
continue;
} else {
var temp__5825__auto___26546 = cljs.core.seq(seq__25855_26528);
if(temp__5825__auto___26546){
var seq__25855_26547__$1 = temp__5825__auto___26546;
if(cljs.core.chunked_seq_QMARK_(seq__25855_26547__$1)){
var c__5694__auto___26548 = cljs.core.chunk_first(seq__25855_26547__$1);
var G__26549 = cljs.core.chunk_rest(seq__25855_26547__$1);
var G__26550 = c__5694__auto___26548;
var G__26551 = cljs.core.count(c__5694__auto___26548);
var G__26552 = (0);
seq__25855_26528 = G__26549;
chunk__25856_26529 = G__26550;
count__25857_26530 = G__26551;
i__25858_26531 = G__26552;
continue;
} else {
var vec__25868_26553 = cljs.core.first(seq__25855_26547__$1);
var n_26554 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25868_26553,(0),null);
var meth_26555 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25868_26553,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26554," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26555))){
cljs.compiler.emit_variadic_fn_method(meth_26555);
} else {
cljs.compiler.emit_fn_method(meth_26555);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26556 = cljs.core.next(seq__25855_26547__$1);
var G__26557 = null;
var G__26558 = (0);
var G__26559 = (0);
seq__25855_26528 = G__26556;
chunk__25856_26529 = G__26557;
count__25857_26530 = G__26558;
i__25858_26531 = G__26559;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26524," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26525),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26525)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26525));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25871_26560 = cljs.core.seq(ms_26527);
var chunk__25872_26561 = null;
var count__25873_26562 = (0);
var i__25874_26563 = (0);
while(true){
if((i__25874_26563 < count__25873_26562)){
var vec__25881_26564 = chunk__25872_26561.cljs$core$IIndexed$_nth$arity$2(null,i__25874_26563);
var n_26565 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25881_26564,(0),null);
var meth_26566 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25881_26564,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26566))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26567 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26567," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26568 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26567," = new cljs.core.IndexedSeq(",a_26568,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26565,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26525)),(((cljs.core.count(maxparams_26525) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26567,");"], 0));
} else {
var pcnt_26569 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26566));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26569,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26565,".call(this",(((pcnt_26569 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26569,maxparams_26525)),null,(1),null)),(2),null))),");");
}


var G__26570 = seq__25871_26560;
var G__26571 = chunk__25872_26561;
var G__26572 = count__25873_26562;
var G__26573 = (i__25874_26563 + (1));
seq__25871_26560 = G__26570;
chunk__25872_26561 = G__26571;
count__25873_26562 = G__26572;
i__25874_26563 = G__26573;
continue;
} else {
var temp__5825__auto___26574 = cljs.core.seq(seq__25871_26560);
if(temp__5825__auto___26574){
var seq__25871_26575__$1 = temp__5825__auto___26574;
if(cljs.core.chunked_seq_QMARK_(seq__25871_26575__$1)){
var c__5694__auto___26576 = cljs.core.chunk_first(seq__25871_26575__$1);
var G__26577 = cljs.core.chunk_rest(seq__25871_26575__$1);
var G__26578 = c__5694__auto___26576;
var G__26579 = cljs.core.count(c__5694__auto___26576);
var G__26580 = (0);
seq__25871_26560 = G__26577;
chunk__25872_26561 = G__26578;
count__25873_26562 = G__26579;
i__25874_26563 = G__26580;
continue;
} else {
var vec__25884_26581 = cljs.core.first(seq__25871_26575__$1);
var n_26582 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25884_26581,(0),null);
var meth_26583 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25884_26581,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26583))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26584 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26584," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26585 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26584," = new cljs.core.IndexedSeq(",a_26585,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26582,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26525)),(((cljs.core.count(maxparams_26525) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26584,");"], 0));
} else {
var pcnt_26591 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26583));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26591,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26582,".call(this",(((pcnt_26591 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26591,maxparams_26525)),null,(1),null)),(2),null))),");");
}


var G__26592 = cljs.core.next(seq__25871_26575__$1);
var G__26593 = null;
var G__26594 = (0);
var G__26595 = (0);
seq__25871_26560 = G__26592;
chunk__25872_26561 = G__26593;
count__25873_26562 = G__26594;
i__25874_26563 = G__26595;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26596 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26527)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26596,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26524,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26524,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25852_SHARP_){
var vec__25887 = p1__25852_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25887,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25887,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26527),".cljs$lang$applyTo;");
} else {
}

var seq__25890_26597 = cljs.core.seq(ms_26527);
var chunk__25891_26598 = null;
var count__25892_26599 = (0);
var i__25893_26600 = (0);
while(true){
if((i__25893_26600 < count__25892_26599)){
var vec__25900_26601 = chunk__25891_26598.cljs$core$IIndexed$_nth$arity$2(null,i__25893_26600);
var n_26602 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25900_26601,(0),null);
var meth_26603 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25900_26601,(1),null);
var c_26604 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26603));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26603))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26524,".cljs$core$IFn$_invoke$arity$variadic = ",n_26602,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26524,".cljs$core$IFn$_invoke$arity$",c_26604," = ",n_26602,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26605 = seq__25890_26597;
var G__26606 = chunk__25891_26598;
var G__26607 = count__25892_26599;
var G__26608 = (i__25893_26600 + (1));
seq__25890_26597 = G__26605;
chunk__25891_26598 = G__26606;
count__25892_26599 = G__26607;
i__25893_26600 = G__26608;
continue;
} else {
var temp__5825__auto___26609 = cljs.core.seq(seq__25890_26597);
if(temp__5825__auto___26609){
var seq__25890_26610__$1 = temp__5825__auto___26609;
if(cljs.core.chunked_seq_QMARK_(seq__25890_26610__$1)){
var c__5694__auto___26611 = cljs.core.chunk_first(seq__25890_26610__$1);
var G__26612 = cljs.core.chunk_rest(seq__25890_26610__$1);
var G__26613 = c__5694__auto___26611;
var G__26614 = cljs.core.count(c__5694__auto___26611);
var G__26615 = (0);
seq__25890_26597 = G__26612;
chunk__25891_26598 = G__26613;
count__25892_26599 = G__26614;
i__25893_26600 = G__26615;
continue;
} else {
var vec__25903_26616 = cljs.core.first(seq__25890_26610__$1);
var n_26617 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25903_26616,(0),null);
var meth_26618 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25903_26616,(1),null);
var c_26619 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26618));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26618))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26524,".cljs$core$IFn$_invoke$arity$variadic = ",n_26617,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26524,".cljs$core$IFn$_invoke$arity$",c_26619," = ",n_26617,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26620 = cljs.core.next(seq__25890_26610__$1);
var G__26621 = null;
var G__26622 = (0);
var G__26623 = (0);
seq__25890_26597 = G__26620;
chunk__25891_26598 = G__26621;
count__25892_26599 = G__26622;
i__25893_26600 = G__26623;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26524,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25906){
var map__25907 = p__25906;
var map__25907__$1 = cljs.core.__destructure_map(map__25907);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25908_26624 = cljs.core.seq(statements);
var chunk__25909_26625 = null;
var count__25910_26626 = (0);
var i__25911_26627 = (0);
while(true){
if((i__25911_26627 < count__25910_26626)){
var s_26628 = chunk__25909_26625.cljs$core$IIndexed$_nth$arity$2(null,i__25911_26627);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26628);


var G__26629 = seq__25908_26624;
var G__26630 = chunk__25909_26625;
var G__26631 = count__25910_26626;
var G__26632 = (i__25911_26627 + (1));
seq__25908_26624 = G__26629;
chunk__25909_26625 = G__26630;
count__25910_26626 = G__26631;
i__25911_26627 = G__26632;
continue;
} else {
var temp__5825__auto___26633 = cljs.core.seq(seq__25908_26624);
if(temp__5825__auto___26633){
var seq__25908_26634__$1 = temp__5825__auto___26633;
if(cljs.core.chunked_seq_QMARK_(seq__25908_26634__$1)){
var c__5694__auto___26635 = cljs.core.chunk_first(seq__25908_26634__$1);
var G__26636 = cljs.core.chunk_rest(seq__25908_26634__$1);
var G__26637 = c__5694__auto___26635;
var G__26638 = cljs.core.count(c__5694__auto___26635);
var G__26639 = (0);
seq__25908_26624 = G__26636;
chunk__25909_26625 = G__26637;
count__25910_26626 = G__26638;
i__25911_26627 = G__26639;
continue;
} else {
var s_26640 = cljs.core.first(seq__25908_26634__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26640);


var G__26641 = cljs.core.next(seq__25908_26634__$1);
var G__26642 = null;
var G__26643 = (0);
var G__26644 = (0);
seq__25908_26624 = G__26641;
chunk__25909_26625 = G__26642;
count__25910_26626 = G__26643;
i__25911_26627 = G__26644;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25912){
var map__25913 = p__25912;
var map__25913__$1 = cljs.core.__destructure_map(map__25913);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25913__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25913__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25913__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25913__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25913__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25914,is_loop){
var map__25915 = p__25914;
var map__25915__$1 = cljs.core.__destructure_map(map__25915);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25915__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25915__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25915__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25916_26649 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25917_26650 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25917_26650);

try{var seq__25918_26651 = cljs.core.seq(bindings);
var chunk__25919_26652 = null;
var count__25920_26653 = (0);
var i__25921_26654 = (0);
while(true){
if((i__25921_26654 < count__25920_26653)){
var map__25924_26655 = chunk__25919_26652.cljs$core$IIndexed$_nth$arity$2(null,i__25921_26654);
var map__25924_26656__$1 = cljs.core.__destructure_map(map__25924_26655);
var binding_26657 = map__25924_26656__$1;
var init_26658 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25924_26656__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26657);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26658,";");


var G__26659 = seq__25918_26651;
var G__26660 = chunk__25919_26652;
var G__26661 = count__25920_26653;
var G__26662 = (i__25921_26654 + (1));
seq__25918_26651 = G__26659;
chunk__25919_26652 = G__26660;
count__25920_26653 = G__26661;
i__25921_26654 = G__26662;
continue;
} else {
var temp__5825__auto___26663 = cljs.core.seq(seq__25918_26651);
if(temp__5825__auto___26663){
var seq__25918_26664__$1 = temp__5825__auto___26663;
if(cljs.core.chunked_seq_QMARK_(seq__25918_26664__$1)){
var c__5694__auto___26665 = cljs.core.chunk_first(seq__25918_26664__$1);
var G__26666 = cljs.core.chunk_rest(seq__25918_26664__$1);
var G__26667 = c__5694__auto___26665;
var G__26668 = cljs.core.count(c__5694__auto___26665);
var G__26669 = (0);
seq__25918_26651 = G__26666;
chunk__25919_26652 = G__26667;
count__25920_26653 = G__26668;
i__25921_26654 = G__26669;
continue;
} else {
var map__25925_26670 = cljs.core.first(seq__25918_26664__$1);
var map__25925_26671__$1 = cljs.core.__destructure_map(map__25925_26670);
var binding_26672 = map__25925_26671__$1;
var init_26673 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925_26671__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26672);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26673,";");


var G__26674 = cljs.core.next(seq__25918_26664__$1);
var G__26675 = null;
var G__26676 = (0);
var G__26677 = (0);
seq__25918_26651 = G__26674;
chunk__25919_26652 = G__26675;
count__25920_26653 = G__26676;
i__25921_26654 = G__26677;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25916_26649);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25926){
var map__25927 = p__25926;
var map__25927__$1 = cljs.core.__destructure_map(map__25927);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25927__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25927__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25927__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25928){
var map__25929 = p__25928;
var map__25929__$1 = cljs.core.__destructure_map(map__25929);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25929__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25929__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25929__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25930_26684 = cljs.core.seq(bindings);
var chunk__25931_26685 = null;
var count__25932_26686 = (0);
var i__25933_26687 = (0);
while(true){
if((i__25933_26687 < count__25932_26686)){
var map__25936_26688 = chunk__25931_26685.cljs$core$IIndexed$_nth$arity$2(null,i__25933_26687);
var map__25936_26689__$1 = cljs.core.__destructure_map(map__25936_26688);
var binding_26690 = map__25936_26689__$1;
var init_26691 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25936_26689__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26690)," = ",init_26691,";");


var G__26692 = seq__25930_26684;
var G__26693 = chunk__25931_26685;
var G__26694 = count__25932_26686;
var G__26695 = (i__25933_26687 + (1));
seq__25930_26684 = G__26692;
chunk__25931_26685 = G__26693;
count__25932_26686 = G__26694;
i__25933_26687 = G__26695;
continue;
} else {
var temp__5825__auto___26696 = cljs.core.seq(seq__25930_26684);
if(temp__5825__auto___26696){
var seq__25930_26697__$1 = temp__5825__auto___26696;
if(cljs.core.chunked_seq_QMARK_(seq__25930_26697__$1)){
var c__5694__auto___26698 = cljs.core.chunk_first(seq__25930_26697__$1);
var G__26699 = cljs.core.chunk_rest(seq__25930_26697__$1);
var G__26700 = c__5694__auto___26698;
var G__26701 = cljs.core.count(c__5694__auto___26698);
var G__26702 = (0);
seq__25930_26684 = G__26699;
chunk__25931_26685 = G__26700;
count__25932_26686 = G__26701;
i__25933_26687 = G__26702;
continue;
} else {
var map__25937_26703 = cljs.core.first(seq__25930_26697__$1);
var map__25937_26704__$1 = cljs.core.__destructure_map(map__25937_26703);
var binding_26705 = map__25937_26704__$1;
var init_26706 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25937_26704__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26705)," = ",init_26706,";");


var G__26711 = cljs.core.next(seq__25930_26697__$1);
var G__26712 = null;
var G__26713 = (0);
var G__26714 = (0);
seq__25930_26684 = G__26711;
chunk__25931_26685 = G__26712;
count__25932_26686 = G__26713;
i__25933_26687 = G__26714;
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
var pimpl_26723 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26723,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26724 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26724,args)),(((mfa_26724 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26724,args)),"], 0))"], 0));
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
var fprop_26725 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26725," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26725,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26725," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26725,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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

var seq__25969_26734 = cljs.core.seq(libs_to_load__$1);
var chunk__25970_26735 = null;
var count__25971_26736 = (0);
var i__25972_26737 = (0);
while(true){
if((i__25972_26737 < count__25971_26736)){
var lib_26738 = chunk__25970_26735.cljs$core$IIndexed$_nth$arity$2(null,i__25972_26737);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26738)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26738),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26738),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26738),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26738),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26738,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26738),"');");
}

}
}
}


var G__26744 = seq__25969_26734;
var G__26745 = chunk__25970_26735;
var G__26746 = count__25971_26736;
var G__26747 = (i__25972_26737 + (1));
seq__25969_26734 = G__26744;
chunk__25970_26735 = G__26745;
count__25971_26736 = G__26746;
i__25972_26737 = G__26747;
continue;
} else {
var temp__5825__auto___26748 = cljs.core.seq(seq__25969_26734);
if(temp__5825__auto___26748){
var seq__25969_26749__$1 = temp__5825__auto___26748;
if(cljs.core.chunked_seq_QMARK_(seq__25969_26749__$1)){
var c__5694__auto___26750 = cljs.core.chunk_first(seq__25969_26749__$1);
var G__26751 = cljs.core.chunk_rest(seq__25969_26749__$1);
var G__26752 = c__5694__auto___26750;
var G__26753 = cljs.core.count(c__5694__auto___26750);
var G__26754 = (0);
seq__25969_26734 = G__26751;
chunk__25970_26735 = G__26752;
count__25971_26736 = G__26753;
i__25972_26737 = G__26754;
continue;
} else {
var lib_26755 = cljs.core.first(seq__25969_26749__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26755)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26755),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26755),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26755),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26755),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26755,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26755),"');");
}

}
}
}


var G__26756 = cljs.core.next(seq__25969_26749__$1);
var G__26757 = null;
var G__26758 = (0);
var G__26759 = (0);
seq__25969_26734 = G__26756;
chunk__25970_26735 = G__26757;
count__25971_26736 = G__26758;
i__25972_26737 = G__26759;
continue;
}
} else {
}
}
break;
}

var seq__25973_26760 = cljs.core.seq(node_libs);
var chunk__25974_26761 = null;
var count__25975_26762 = (0);
var i__25976_26763 = (0);
while(true){
if((i__25976_26763 < count__25975_26762)){
var lib_26764 = chunk__25974_26761.cljs$core$IIndexed$_nth$arity$2(null,i__25976_26763);
var vec__25983_26765 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26764);
var lib_SINGLEQUOTE__26766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25983_26765,(0),null);
var sublib_26767 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25983_26765,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26764)," = require('",lib_SINGLEQUOTE__26766,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26767),";"], 0));


var G__26768 = seq__25973_26760;
var G__26769 = chunk__25974_26761;
var G__26770 = count__25975_26762;
var G__26771 = (i__25976_26763 + (1));
seq__25973_26760 = G__26768;
chunk__25974_26761 = G__26769;
count__25975_26762 = G__26770;
i__25976_26763 = G__26771;
continue;
} else {
var temp__5825__auto___26772 = cljs.core.seq(seq__25973_26760);
if(temp__5825__auto___26772){
var seq__25973_26773__$1 = temp__5825__auto___26772;
if(cljs.core.chunked_seq_QMARK_(seq__25973_26773__$1)){
var c__5694__auto___26774 = cljs.core.chunk_first(seq__25973_26773__$1);
var G__26775 = cljs.core.chunk_rest(seq__25973_26773__$1);
var G__26776 = c__5694__auto___26774;
var G__26777 = cljs.core.count(c__5694__auto___26774);
var G__26778 = (0);
seq__25973_26760 = G__26775;
chunk__25974_26761 = G__26776;
count__25975_26762 = G__26777;
i__25976_26763 = G__26778;
continue;
} else {
var lib_26779 = cljs.core.first(seq__25973_26773__$1);
var vec__25986_26780 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26779);
var lib_SINGLEQUOTE__26781 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25986_26780,(0),null);
var sublib_26782 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25986_26780,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26779)," = require('",lib_SINGLEQUOTE__26781,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26782),";"], 0));


var G__26787 = cljs.core.next(seq__25973_26773__$1);
var G__26788 = null;
var G__26789 = (0);
var G__26790 = (0);
seq__25973_26760 = G__26787;
chunk__25974_26761 = G__26788;
count__25975_26762 = G__26789;
i__25976_26763 = G__26790;
continue;
}
} else {
}
}
break;
}

var seq__25989_26791 = cljs.core.seq(goog_modules);
var chunk__25990_26792 = null;
var count__25991_26793 = (0);
var i__25992_26794 = (0);
while(true){
if((i__25992_26794 < count__25991_26793)){
var lib_26795 = chunk__25990_26792.cljs$core$IIndexed$_nth$arity$2(null,i__25992_26794);
var vec__25999_26796 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26795);
var lib_SINGLEQUOTE__26797 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25999_26796,(0),null);
var sublib_26798 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25999_26796,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26797,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26795)," = goog.module.get('",lib_SINGLEQUOTE__26797,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26798),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26799 = seq__25989_26791;
var G__26800 = chunk__25990_26792;
var G__26801 = count__25991_26793;
var G__26802 = (i__25992_26794 + (1));
seq__25989_26791 = G__26799;
chunk__25990_26792 = G__26800;
count__25991_26793 = G__26801;
i__25992_26794 = G__26802;
continue;
} else {
var temp__5825__auto___26803 = cljs.core.seq(seq__25989_26791);
if(temp__5825__auto___26803){
var seq__25989_26804__$1 = temp__5825__auto___26803;
if(cljs.core.chunked_seq_QMARK_(seq__25989_26804__$1)){
var c__5694__auto___26805 = cljs.core.chunk_first(seq__25989_26804__$1);
var G__26806 = cljs.core.chunk_rest(seq__25989_26804__$1);
var G__26807 = c__5694__auto___26805;
var G__26808 = cljs.core.count(c__5694__auto___26805);
var G__26809 = (0);
seq__25989_26791 = G__26806;
chunk__25990_26792 = G__26807;
count__25991_26793 = G__26808;
i__25992_26794 = G__26809;
continue;
} else {
var lib_26810 = cljs.core.first(seq__25989_26804__$1);
var vec__26002_26811 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26810);
var lib_SINGLEQUOTE__26812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26002_26811,(0),null);
var sublib_26813 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26002_26811,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26812,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26810)," = goog.module.get('",lib_SINGLEQUOTE__26812,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26813),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26814 = cljs.core.next(seq__25989_26804__$1);
var G__26815 = null;
var G__26816 = (0);
var G__26817 = (0);
seq__25989_26791 = G__26814;
chunk__25990_26792 = G__26815;
count__25991_26793 = G__26816;
i__25992_26794 = G__26817;
continue;
}
} else {
}
}
break;
}

var seq__26005_26818 = cljs.core.seq(global_exports_libs);
var chunk__26006_26819 = null;
var count__26007_26820 = (0);
var i__26008_26821 = (0);
while(true){
if((i__26008_26821 < count__26007_26820)){
var lib_26822 = chunk__26006_26819.cljs$core$IIndexed$_nth$arity$2(null,i__26008_26821);
var map__26011_26823 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26822))));
var map__26011_26824__$1 = cljs.core.__destructure_map(map__26011_26823);
var global_exports_26825 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26011_26824__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26825,lib_26822,options);


var G__26826 = seq__26005_26818;
var G__26827 = chunk__26006_26819;
var G__26828 = count__26007_26820;
var G__26829 = (i__26008_26821 + (1));
seq__26005_26818 = G__26826;
chunk__26006_26819 = G__26827;
count__26007_26820 = G__26828;
i__26008_26821 = G__26829;
continue;
} else {
var temp__5825__auto___26830 = cljs.core.seq(seq__26005_26818);
if(temp__5825__auto___26830){
var seq__26005_26831__$1 = temp__5825__auto___26830;
if(cljs.core.chunked_seq_QMARK_(seq__26005_26831__$1)){
var c__5694__auto___26832 = cljs.core.chunk_first(seq__26005_26831__$1);
var G__26833 = cljs.core.chunk_rest(seq__26005_26831__$1);
var G__26834 = c__5694__auto___26832;
var G__26835 = cljs.core.count(c__5694__auto___26832);
var G__26836 = (0);
seq__26005_26818 = G__26833;
chunk__26006_26819 = G__26834;
count__26007_26820 = G__26835;
i__26008_26821 = G__26836;
continue;
} else {
var lib_26837 = cljs.core.first(seq__26005_26831__$1);
var map__26012_26838 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26837))));
var map__26012_26839__$1 = cljs.core.__destructure_map(map__26012_26838);
var global_exports_26840 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26012_26839__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26840,lib_26837,options);


var G__26841 = cljs.core.next(seq__26005_26831__$1);
var G__26842 = null;
var G__26843 = (0);
var G__26844 = (0);
seq__26005_26818 = G__26841;
chunk__26006_26819 = G__26842;
count__26007_26820 = G__26843;
i__26008_26821 = G__26844;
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

var seq__26019_26851 = cljs.core.seq(protocols);
var chunk__26020_26852 = null;
var count__26021_26853 = (0);
var i__26022_26854 = (0);
while(true){
if((i__26022_26854 < count__26021_26853)){
var protocol_26855 = chunk__26020_26852.cljs$core$IIndexed$_nth$arity$2(null,i__26022_26854);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26855))),"}");


var G__26858 = seq__26019_26851;
var G__26859 = chunk__26020_26852;
var G__26860 = count__26021_26853;
var G__26861 = (i__26022_26854 + (1));
seq__26019_26851 = G__26858;
chunk__26020_26852 = G__26859;
count__26021_26853 = G__26860;
i__26022_26854 = G__26861;
continue;
} else {
var temp__5825__auto___26863 = cljs.core.seq(seq__26019_26851);
if(temp__5825__auto___26863){
var seq__26019_26871__$1 = temp__5825__auto___26863;
if(cljs.core.chunked_seq_QMARK_(seq__26019_26871__$1)){
var c__5694__auto___26872 = cljs.core.chunk_first(seq__26019_26871__$1);
var G__26873 = cljs.core.chunk_rest(seq__26019_26871__$1);
var G__26874 = c__5694__auto___26872;
var G__26875 = cljs.core.count(c__5694__auto___26872);
var G__26876 = (0);
seq__26019_26851 = G__26873;
chunk__26020_26852 = G__26874;
count__26021_26853 = G__26875;
i__26022_26854 = G__26876;
continue;
} else {
var protocol_26877 = cljs.core.first(seq__26019_26871__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26877))),"}");


var G__26878 = cljs.core.next(seq__26019_26871__$1);
var G__26879 = null;
var G__26880 = (0);
var G__26881 = (0);
seq__26019_26851 = G__26878;
chunk__26020_26852 = G__26879;
count__26021_26853 = G__26880;
i__26022_26854 = G__26881;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26023_26882 = cljs.core.seq(fields__$1);
var chunk__26024_26883 = null;
var count__26025_26884 = (0);
var i__26026_26885 = (0);
while(true){
if((i__26026_26885 < count__26025_26884)){
var fld_26886 = chunk__26024_26883.cljs$core$IIndexed$_nth$arity$2(null,i__26026_26885);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26886," = ",fld_26886,";");


var G__26887 = seq__26023_26882;
var G__26888 = chunk__26024_26883;
var G__26889 = count__26025_26884;
var G__26890 = (i__26026_26885 + (1));
seq__26023_26882 = G__26887;
chunk__26024_26883 = G__26888;
count__26025_26884 = G__26889;
i__26026_26885 = G__26890;
continue;
} else {
var temp__5825__auto___26891 = cljs.core.seq(seq__26023_26882);
if(temp__5825__auto___26891){
var seq__26023_26892__$1 = temp__5825__auto___26891;
if(cljs.core.chunked_seq_QMARK_(seq__26023_26892__$1)){
var c__5694__auto___26893 = cljs.core.chunk_first(seq__26023_26892__$1);
var G__26894 = cljs.core.chunk_rest(seq__26023_26892__$1);
var G__26895 = c__5694__auto___26893;
var G__26896 = cljs.core.count(c__5694__auto___26893);
var G__26897 = (0);
seq__26023_26882 = G__26894;
chunk__26024_26883 = G__26895;
count__26025_26884 = G__26896;
i__26026_26885 = G__26897;
continue;
} else {
var fld_26898 = cljs.core.first(seq__26023_26892__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26898," = ",fld_26898,";");


var G__26899 = cljs.core.next(seq__26023_26892__$1);
var G__26900 = null;
var G__26901 = (0);
var G__26902 = (0);
seq__26023_26882 = G__26899;
chunk__26024_26883 = G__26900;
count__26025_26884 = G__26901;
i__26026_26885 = G__26902;
continue;
}
} else {
}
}
break;
}

var seq__26027_26903 = cljs.core.seq(pmasks);
var chunk__26028_26904 = null;
var count__26029_26905 = (0);
var i__26030_26906 = (0);
while(true){
if((i__26030_26906 < count__26029_26905)){
var vec__26037_26907 = chunk__26028_26904.cljs$core$IIndexed$_nth$arity$2(null,i__26030_26906);
var pno_26908 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26907,(0),null);
var pmask_26909 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26907,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26908,"$ = ",pmask_26909,";");


var G__26910 = seq__26027_26903;
var G__26911 = chunk__26028_26904;
var G__26912 = count__26029_26905;
var G__26913 = (i__26030_26906 + (1));
seq__26027_26903 = G__26910;
chunk__26028_26904 = G__26911;
count__26029_26905 = G__26912;
i__26030_26906 = G__26913;
continue;
} else {
var temp__5825__auto___26914 = cljs.core.seq(seq__26027_26903);
if(temp__5825__auto___26914){
var seq__26027_26915__$1 = temp__5825__auto___26914;
if(cljs.core.chunked_seq_QMARK_(seq__26027_26915__$1)){
var c__5694__auto___26916 = cljs.core.chunk_first(seq__26027_26915__$1);
var G__26917 = cljs.core.chunk_rest(seq__26027_26915__$1);
var G__26918 = c__5694__auto___26916;
var G__26919 = cljs.core.count(c__5694__auto___26916);
var G__26920 = (0);
seq__26027_26903 = G__26917;
chunk__26028_26904 = G__26918;
count__26029_26905 = G__26919;
i__26030_26906 = G__26920;
continue;
} else {
var vec__26040_26930 = cljs.core.first(seq__26027_26915__$1);
var pno_26931 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26930,(0),null);
var pmask_26932 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26930,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26931,"$ = ",pmask_26932,";");


var G__26933 = cljs.core.next(seq__26027_26915__$1);
var G__26934 = null;
var G__26935 = (0);
var G__26936 = (0);
seq__26027_26903 = G__26933;
chunk__26028_26904 = G__26934;
count__26029_26905 = G__26935;
i__26030_26906 = G__26936;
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

var seq__26045_26937 = cljs.core.seq(protocols);
var chunk__26046_26938 = null;
var count__26047_26939 = (0);
var i__26048_26940 = (0);
while(true){
if((i__26048_26940 < count__26047_26939)){
var protocol_26941 = chunk__26046_26938.cljs$core$IIndexed$_nth$arity$2(null,i__26048_26940);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26941))),"}");


var G__26942 = seq__26045_26937;
var G__26943 = chunk__26046_26938;
var G__26944 = count__26047_26939;
var G__26945 = (i__26048_26940 + (1));
seq__26045_26937 = G__26942;
chunk__26046_26938 = G__26943;
count__26047_26939 = G__26944;
i__26048_26940 = G__26945;
continue;
} else {
var temp__5825__auto___26946 = cljs.core.seq(seq__26045_26937);
if(temp__5825__auto___26946){
var seq__26045_26947__$1 = temp__5825__auto___26946;
if(cljs.core.chunked_seq_QMARK_(seq__26045_26947__$1)){
var c__5694__auto___26948 = cljs.core.chunk_first(seq__26045_26947__$1);
var G__26949 = cljs.core.chunk_rest(seq__26045_26947__$1);
var G__26950 = c__5694__auto___26948;
var G__26951 = cljs.core.count(c__5694__auto___26948);
var G__26952 = (0);
seq__26045_26937 = G__26949;
chunk__26046_26938 = G__26950;
count__26047_26939 = G__26951;
i__26048_26940 = G__26952;
continue;
} else {
var protocol_26953 = cljs.core.first(seq__26045_26947__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26953))),"}");


var G__26954 = cljs.core.next(seq__26045_26947__$1);
var G__26955 = null;
var G__26956 = (0);
var G__26957 = (0);
seq__26045_26937 = G__26954;
chunk__26046_26938 = G__26955;
count__26047_26939 = G__26956;
i__26048_26940 = G__26957;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26049_26958 = cljs.core.seq(fields__$1);
var chunk__26050_26959 = null;
var count__26051_26960 = (0);
var i__26052_26961 = (0);
while(true){
if((i__26052_26961 < count__26051_26960)){
var fld_26962 = chunk__26050_26959.cljs$core$IIndexed$_nth$arity$2(null,i__26052_26961);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26962," = ",fld_26962,";");


var G__26963 = seq__26049_26958;
var G__26964 = chunk__26050_26959;
var G__26965 = count__26051_26960;
var G__26966 = (i__26052_26961 + (1));
seq__26049_26958 = G__26963;
chunk__26050_26959 = G__26964;
count__26051_26960 = G__26965;
i__26052_26961 = G__26966;
continue;
} else {
var temp__5825__auto___26967 = cljs.core.seq(seq__26049_26958);
if(temp__5825__auto___26967){
var seq__26049_26968__$1 = temp__5825__auto___26967;
if(cljs.core.chunked_seq_QMARK_(seq__26049_26968__$1)){
var c__5694__auto___26969 = cljs.core.chunk_first(seq__26049_26968__$1);
var G__26970 = cljs.core.chunk_rest(seq__26049_26968__$1);
var G__26971 = c__5694__auto___26969;
var G__26972 = cljs.core.count(c__5694__auto___26969);
var G__26973 = (0);
seq__26049_26958 = G__26970;
chunk__26050_26959 = G__26971;
count__26051_26960 = G__26972;
i__26052_26961 = G__26973;
continue;
} else {
var fld_26974 = cljs.core.first(seq__26049_26968__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26974," = ",fld_26974,";");


var G__26975 = cljs.core.next(seq__26049_26968__$1);
var G__26976 = null;
var G__26977 = (0);
var G__26978 = (0);
seq__26049_26958 = G__26975;
chunk__26050_26959 = G__26976;
count__26051_26960 = G__26977;
i__26052_26961 = G__26978;
continue;
}
} else {
}
}
break;
}

var seq__26053_26979 = cljs.core.seq(pmasks);
var chunk__26054_26980 = null;
var count__26055_26981 = (0);
var i__26056_26982 = (0);
while(true){
if((i__26056_26982 < count__26055_26981)){
var vec__26063_26983 = chunk__26054_26980.cljs$core$IIndexed$_nth$arity$2(null,i__26056_26982);
var pno_26984 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_26983,(0),null);
var pmask_26985 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_26983,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26984,"$ = ",pmask_26985,";");


var G__26986 = seq__26053_26979;
var G__26987 = chunk__26054_26980;
var G__26988 = count__26055_26981;
var G__26989 = (i__26056_26982 + (1));
seq__26053_26979 = G__26986;
chunk__26054_26980 = G__26987;
count__26055_26981 = G__26988;
i__26056_26982 = G__26989;
continue;
} else {
var temp__5825__auto___26990 = cljs.core.seq(seq__26053_26979);
if(temp__5825__auto___26990){
var seq__26053_26991__$1 = temp__5825__auto___26990;
if(cljs.core.chunked_seq_QMARK_(seq__26053_26991__$1)){
var c__5694__auto___26992 = cljs.core.chunk_first(seq__26053_26991__$1);
var G__26993 = cljs.core.chunk_rest(seq__26053_26991__$1);
var G__26994 = c__5694__auto___26992;
var G__26995 = cljs.core.count(c__5694__auto___26992);
var G__26996 = (0);
seq__26053_26979 = G__26993;
chunk__26054_26980 = G__26994;
count__26055_26981 = G__26995;
i__26056_26982 = G__26996;
continue;
} else {
var vec__26066_26997 = cljs.core.first(seq__26053_26991__$1);
var pno_26998 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_26997,(0),null);
var pmask_26999 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_26997,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26998,"$ = ",pmask_26999,";");


var G__27000 = cljs.core.next(seq__26053_26991__$1);
var G__27001 = null;
var G__27002 = (0);
var G__27003 = (0);
seq__26053_26979 = G__27000;
chunk__26054_26980 = G__27001;
count__26055_26981 = G__27002;
i__26056_26982 = G__27003;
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
var ns_27004 = cljs.core.namespace(sym);
var name_27005 = cljs.core.name(sym);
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


var G__27006 = seq__26077;
var G__27007 = chunk__26078;
var G__27008 = count__26079;
var G__27009 = (i__26080 + (1));
seq__26077 = G__27006;
chunk__26078 = G__27007;
count__26079 = G__27008;
i__26080 = G__27009;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26077);
if(temp__5825__auto__){
var seq__26077__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26077__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26077__$1);
var G__27010 = cljs.core.chunk_rest(seq__26077__$1);
var G__27011 = c__5694__auto__;
var G__27012 = cljs.core.count(c__5694__auto__);
var G__27013 = (0);
seq__26077 = G__27010;
chunk__26078 = G__27011;
count__26079 = G__27012;
i__26080 = G__27013;
continue;
} else {
var vec__26090 = cljs.core.first(seq__26077__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(1),null);
var ns_27014 = cljs.core.namespace(sym);
var name_27015 = cljs.core.name(sym);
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


var G__27021 = cljs.core.next(seq__26077__$1);
var G__27022 = null;
var G__27023 = (0);
var G__27024 = (0);
seq__26077 = G__27021;
chunk__26078 = G__27022;
count__26079 = G__27023;
i__26080 = G__27024;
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
var k_27026 = cljs.core.first(ks);
var vec__26095_27027 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27026);
var top_27028 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26095_27027,(0),null);
var prefix_SINGLEQUOTE__27029 = vec__26095_27027;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27026)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27029) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27028)) || (cljs.core.contains_QMARK_(known_externs,top_27028)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27029)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27028);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27029)),";");
}
} else {
}

var m_27030 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27026);
if(cljs.core.empty_QMARK_(m_27030)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27029,m_27030,top_level,known_externs);
}

var G__27031 = cljs.core.next(ks);
ks = G__27031;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

