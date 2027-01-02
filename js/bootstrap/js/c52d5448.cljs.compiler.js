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
var map__25176 = s;
var map__25176__$1 = cljs.core.__destructure_map(map__25176);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25176__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25176__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25178 = info;
var map__25179 = G__25178;
var map__25179__$1 = cljs.core.__destructure_map(map__25179);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25179__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25178__$1 = G__25178;
while(true){
var d__$2 = d__$1;
var map__25181 = G__25178__$1;
var map__25181__$1 = cljs.core.__destructure_map(map__25181);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25181__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26126 = (d__$2 + (1));
var G__26127 = shadow__$1;
d__$1 = G__26126;
G__25178__$1 = G__26127;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25182){
var map__25183 = p__25182;
var map__25183__$1 = cljs.core.__destructure_map(map__25183);
var name_var = map__25183__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25183__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25183__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25184 = info;
var map__25184__$1 = cljs.core.__destructure_map(map__25184);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25184__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25184__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25185 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25185) : cljs.compiler.munge.call(null,G__25185));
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
var G__25187 = arguments.length;
switch (G__25187) {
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
var G__25188 = cp;
switch (G__25188) {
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
var seq__25190_26133 = cljs.core.seq(s);
var chunk__25191_26134 = null;
var count__25192_26135 = (0);
var i__25193_26136 = (0);
while(true){
if((i__25193_26136 < count__25192_26135)){
var c_26137 = chunk__25191_26134.cljs$core$IIndexed$_nth$arity$2(null,i__25193_26136);
sb.append(cljs.compiler.escape_char(c_26137));


var G__26138 = seq__25190_26133;
var G__26139 = chunk__25191_26134;
var G__26140 = count__25192_26135;
var G__26141 = (i__25193_26136 + (1));
seq__25190_26133 = G__26138;
chunk__25191_26134 = G__26139;
count__25192_26135 = G__26140;
i__25193_26136 = G__26141;
continue;
} else {
var temp__5825__auto___26142 = cljs.core.seq(seq__25190_26133);
if(temp__5825__auto___26142){
var seq__25190_26143__$1 = temp__5825__auto___26142;
if(cljs.core.chunked_seq_QMARK_(seq__25190_26143__$1)){
var c__5694__auto___26144 = cljs.core.chunk_first(seq__25190_26143__$1);
var G__26145 = cljs.core.chunk_rest(seq__25190_26143__$1);
var G__26146 = c__5694__auto___26144;
var G__26147 = cljs.core.count(c__5694__auto___26144);
var G__26148 = (0);
seq__25190_26133 = G__26145;
chunk__25191_26134 = G__26146;
count__25192_26135 = G__26147;
i__25193_26136 = G__26148;
continue;
} else {
var c_26149 = cljs.core.first(seq__25190_26143__$1);
sb.append(cljs.compiler.escape_char(c_26149));


var G__26150 = cljs.core.next(seq__25190_26143__$1);
var G__26151 = null;
var G__26152 = (0);
var G__26153 = (0);
seq__25190_26133 = G__26150;
chunk__25191_26134 = G__26151;
count__25192_26135 = G__26152;
i__25193_26136 = G__26153;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25198 = cljs.core.get_global_hierarchy;
return (fexpr__25198.cljs$core$IFn$_invoke$arity$0 ? fexpr__25198.cljs$core$IFn$_invoke$arity$0() : fexpr__25198.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25245_26154 = ast;
var map__25245_26155__$1 = cljs.core.__destructure_map(map__25245_26154);
var env_26156 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25245_26155__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26156))){
var map__25246_26157 = env_26156;
var map__25246_26158__$1 = cljs.core.__destructure_map(map__25246_26157);
var line_26159 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25246_26158__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26160 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25246_26158__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25251 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25254 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25253 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25253.cljs$core$IFn$_invoke$arity$1 ? fexpr__25253.cljs$core$IFn$_invoke$arity$1(G__25254) : fexpr__25253.call(null,G__25254));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25251,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25251;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26159 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26160)?(column_26160 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25263 = arguments.length;
switch (G__25263) {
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
var s_26168 = (function (){var G__25265 = a;
if((!(typeof a === 'string'))){
return G__25265.toString();
} else {
return G__25265;
}
})();
var temp__5829__auto___26169 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26169 == null)){
} else {
var sm_data_26170 = temp__5829__auto___26169;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26170,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25255_SHARP_){
return (p1__25255_SHARP_ + s_26168.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26168], 0));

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

var seq__25274 = cljs.core.seq(xs);
var chunk__25275 = null;
var count__25276 = (0);
var i__25277 = (0);
while(true){
if((i__25277 < count__25276)){
var x = chunk__25275.cljs$core$IIndexed$_nth$arity$2(null,i__25277);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26175 = seq__25274;
var G__26176 = chunk__25275;
var G__26177 = count__25276;
var G__26178 = (i__25277 + (1));
seq__25274 = G__26175;
chunk__25275 = G__26176;
count__25276 = G__26177;
i__25277 = G__26178;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25274);
if(temp__5825__auto__){
var seq__25274__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25274__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25274__$1);
var G__26179 = cljs.core.chunk_rest(seq__25274__$1);
var G__26180 = c__5694__auto__;
var G__26181 = cljs.core.count(c__5694__auto__);
var G__26182 = (0);
seq__25274 = G__26179;
chunk__25275 = G__26180;
count__25276 = G__26181;
i__25277 = G__26182;
continue;
} else {
var x = cljs.core.first(seq__25274__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26183 = cljs.core.next(seq__25274__$1);
var G__26184 = null;
var G__26185 = (0);
var G__26186 = (0);
seq__25274 = G__26183;
chunk__25275 = G__26184;
count__25276 = G__26185;
i__25277 = G__26186;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25257){
var G__25258 = cljs.core.first(seq25257);
var seq25257__$1 = cljs.core.next(seq25257);
var G__25259 = cljs.core.first(seq25257__$1);
var seq25257__$2 = cljs.core.next(seq25257__$1);
var G__25260 = cljs.core.first(seq25257__$2);
var seq25257__$3 = cljs.core.next(seq25257__$2);
var G__25261 = cljs.core.first(seq25257__$3);
var seq25257__$4 = cljs.core.next(seq25257__$3);
var G__25262 = cljs.core.first(seq25257__$4);
var seq25257__$5 = cljs.core.next(seq25257__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25258,G__25259,G__25260,G__25261,G__25262,seq25257__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25292){
var map__25293 = p__25292;
var map__25293__$1 = cljs.core.__destructure_map(map__25293);
var m = map__25293__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25293__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25308 = arguments.length;
switch (G__25308) {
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
var len__5897__auto___26188 = arguments.length;
var i__5898__auto___26189 = (0);
while(true){
if((i__5898__auto___26189 < len__5897__auto___26188)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26189]));

var G__26190 = (i__5898__auto___26189 + (1));
i__5898__auto___26189 = G__26190;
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

var seq__25315_26195 = cljs.core.seq(xs);
var chunk__25316_26196 = null;
var count__25317_26197 = (0);
var i__25318_26198 = (0);
while(true){
if((i__25318_26198 < count__25317_26197)){
var x_26199 = chunk__25316_26196.cljs$core$IIndexed$_nth$arity$2(null,i__25318_26198);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26199);


var G__26200 = seq__25315_26195;
var G__26201 = chunk__25316_26196;
var G__26202 = count__25317_26197;
var G__26203 = (i__25318_26198 + (1));
seq__25315_26195 = G__26200;
chunk__25316_26196 = G__26201;
count__25317_26197 = G__26202;
i__25318_26198 = G__26203;
continue;
} else {
var temp__5825__auto___26204 = cljs.core.seq(seq__25315_26195);
if(temp__5825__auto___26204){
var seq__25315_26205__$1 = temp__5825__auto___26204;
if(cljs.core.chunked_seq_QMARK_(seq__25315_26205__$1)){
var c__5694__auto___26206 = cljs.core.chunk_first(seq__25315_26205__$1);
var G__26207 = cljs.core.chunk_rest(seq__25315_26205__$1);
var G__26208 = c__5694__auto___26206;
var G__26209 = cljs.core.count(c__5694__auto___26206);
var G__26210 = (0);
seq__25315_26195 = G__26207;
chunk__25316_26196 = G__26208;
count__25317_26197 = G__26209;
i__25318_26198 = G__26210;
continue;
} else {
var x_26211 = cljs.core.first(seq__25315_26205__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26211);


var G__26212 = cljs.core.next(seq__25315_26205__$1);
var G__26213 = null;
var G__26214 = (0);
var G__26215 = (0);
seq__25315_26195 = G__26212;
chunk__25316_26196 = G__26213;
count__25317_26197 = G__26214;
i__25318_26198 = G__26215;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25301){
var G__25303 = cljs.core.first(seq25301);
var seq25301__$1 = cljs.core.next(seq25301);
var G__25304 = cljs.core.first(seq25301__$1);
var seq25301__$2 = cljs.core.next(seq25301__$1);
var G__25305 = cljs.core.first(seq25301__$2);
var seq25301__$3 = cljs.core.next(seq25301__$2);
var G__25306 = cljs.core.first(seq25301__$3);
var seq25301__$4 = cljs.core.next(seq25301__$3);
var G__25307 = cljs.core.first(seq25301__$4);
var seq25301__$5 = cljs.core.next(seq25301__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25303,G__25304,G__25305,G__25306,G__25307,seq25301__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25334_26216 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25335_26217 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25336_26218 = true;
var _STAR_print_fn_STAR__temp_val__25337_26219 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25336_26218);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25337_26219);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25335_26217);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25334_26216);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25340 = cljs.core.get_global_hierarchy;
return (fexpr__25340.cljs$core$IFn$_invoke$arity$0 ? fexpr__25340.cljs$core$IFn$_invoke$arity$0() : fexpr__25340.call(null));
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
var vec__25345 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25345,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25345,(1),null);
var G__25348 = ns;
var G__25349 = name;
var G__25350 = (function (){
var G__25351 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25351) : cljs.compiler.emit_constant.call(null,G__25351));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25348,G__25349,G__25350) : cljs.compiler.emit_record_value.call(null,G__25348,G__25349,G__25350));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25354 = cljs.core.keys(x);
var G__25355 = cljs.core.vals(x);
var G__25356 = cljs.compiler.emit_constants_comma_sep;
var G__25357 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25354,G__25355,G__25356,G__25357) : cljs.compiler.emit_map.call(null,G__25354,G__25355,G__25356,G__25357));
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
var G__25359 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25360 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25359,G__25360) : cljs.compiler.emit_with_meta.call(null,G__25359,G__25360));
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
var vec__25366 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25366,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25366,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25366,(2),null);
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
var G__25370 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25370) : x.call(null,G__25370));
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
var G__25371 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25371) : x.call(null,G__25371));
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
var G__25386 = items;
var G__25387 = (function (p1__25385_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25385_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25386,G__25387) : cljs.compiler.emit_js_object.call(null,G__25386,G__25387));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25393){
var map__25394 = p__25393;
var map__25394__$1 = cljs.core.__destructure_map(map__25394);
var ast = map__25394__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25394__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25394__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25394__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25395 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25395__$1 = cljs.core.__destructure_map(map__25395);
var cenv = map__25395__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25395__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25396 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25397 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25397) : cljs.compiler.es5_GT__EQ_.call(null,G__25397));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25396,cljs.analyzer.es5_allowed);
} else {
return G__25396;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25403 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25403,reserved);
} else {
return G__25403;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25405_26228 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25405_26229__$1 = (((G__25405_26228 instanceof cljs.core.Keyword))?G__25405_26228.fqn:null);
switch (G__25405_26229__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25411){
var map__25412 = p__25411;
var map__25412__$1 = cljs.core.__destructure_map(map__25412);
var arg = map__25412__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25412__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25412__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25412__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25412__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25413 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25413__$1 = cljs.core.__destructure_map(map__25413);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25413__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25420){
var map__25421 = p__25420;
var map__25421__$1 = cljs.core.__destructure_map(map__25421);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25424_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25424_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25425 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25425) : comma_sep.call(null,G__25425));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25427 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25427) : comma_sep.call(null,G__25427));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25428 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25428) : comma_sep.call(null,G__25428));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25430){
var map__25431 = p__25430;
var map__25431__$1 = cljs.core.__destructure_map(map__25431);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25431__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25431__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25431__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25431__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26237 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25429_SHARP_){
return ((typeof p1__25429_SHARP_ === 'string') || ((p1__25429_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26237)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26237),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25436){
var map__25437 = p__25436;
var map__25437__$1 = cljs.core.__destructure_map(map__25437);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25437__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25437__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25438_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25438_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25440 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25440) : comma_sep.call(null,G__25440));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25441){
var map__25442 = p__25441;
var map__25442__$1 = cljs.core.__destructure_map(map__25442);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25442__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25442__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26238 = cljs.core.seq(items);
if(temp__5825__auto___26238){
var items_26239__$1 = temp__5825__auto___26238;
var vec__25443_26240 = items_26239__$1;
var seq__25444_26241 = cljs.core.seq(vec__25443_26240);
var first__25445_26242 = cljs.core.first(seq__25444_26241);
var seq__25444_26243__$1 = cljs.core.next(seq__25444_26241);
var vec__25446_26244 = first__25445_26242;
var k_26245 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25446_26244,(0),null);
var v_26246 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25446_26244,(1),null);
var r_26247 = seq__25444_26243__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26245),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26246) : emit_js_object_val.call(null,v_26246)));

var seq__25449_26248 = cljs.core.seq(r_26247);
var chunk__25450_26249 = null;
var count__25451_26250 = (0);
var i__25452_26251 = (0);
while(true){
if((i__25452_26251 < count__25451_26250)){
var vec__25462_26252 = chunk__25450_26249.cljs$core$IIndexed$_nth$arity$2(null,i__25452_26251);
var k_26253__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25462_26252,(0),null);
var v_26254__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25462_26252,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26253__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26254__$1) : emit_js_object_val.call(null,v_26254__$1)));


var G__26255 = seq__25449_26248;
var G__26256 = chunk__25450_26249;
var G__26257 = count__25451_26250;
var G__26258 = (i__25452_26251 + (1));
seq__25449_26248 = G__26255;
chunk__25450_26249 = G__26256;
count__25451_26250 = G__26257;
i__25452_26251 = G__26258;
continue;
} else {
var temp__5825__auto___26259__$1 = cljs.core.seq(seq__25449_26248);
if(temp__5825__auto___26259__$1){
var seq__25449_26260__$1 = temp__5825__auto___26259__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25449_26260__$1)){
var c__5694__auto___26261 = cljs.core.chunk_first(seq__25449_26260__$1);
var G__26262 = cljs.core.chunk_rest(seq__25449_26260__$1);
var G__26263 = c__5694__auto___26261;
var G__26264 = cljs.core.count(c__5694__auto___26261);
var G__26265 = (0);
seq__25449_26248 = G__26262;
chunk__25450_26249 = G__26263;
count__25451_26250 = G__26264;
i__25452_26251 = G__26265;
continue;
} else {
var vec__25465_26266 = cljs.core.first(seq__25449_26260__$1);
var k_26267__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26266,(0),null);
var v_26268__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26266,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26267__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26268__$1) : emit_js_object_val.call(null,v_26268__$1)));


var G__26269 = cljs.core.next(seq__25449_26260__$1);
var G__26270 = null;
var G__26271 = (0);
var G__26272 = (0);
seq__25449_26248 = G__26269;
chunk__25450_26249 = G__26270;
count__25451_26250 = G__26271;
i__25452_26251 = G__26272;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25468){
var map__25469 = p__25468;
var map__25469__$1 = cljs.core.__destructure_map(map__25469);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25469__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25469__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25469__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25474){
var map__25475 = p__25474;
var map__25475__$1 = cljs.core.__destructure_map(map__25475);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25475__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25475__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25479){
var map__25480 = p__25479;
var map__25480__$1 = cljs.core.__destructure_map(map__25480);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25480__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25481){
var map__25482 = p__25481;
var map__25482__$1 = cljs.core.__destructure_map(map__25482);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25482__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25482__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25485 = cljs.analyzer.unwrap_quote(expr);
var map__25485__$1 = cljs.core.__destructure_map(map__25485);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25485__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25485__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25485__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25500 = cljs.analyzer.unwrap_quote(expr);
var map__25500__$1 = cljs.core.__destructure_map(map__25500);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25500__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25500__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25500__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25502 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25501 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25501.cljs$core$IFn$_invoke$arity$1 ? fexpr__25501.cljs$core$IFn$_invoke$arity$1(G__25502) : fexpr__25501.call(null,G__25502));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25503){
var map__25504 = p__25503;
var map__25504__$1 = cljs.core.__destructure_map(map__25504);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25504__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25504__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25504__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25504__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25504__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25505){
var map__25506 = p__25505;
var map__25506__$1 = cljs.core.__destructure_map(map__25506);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25506__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25507){
var map__25508 = p__25507;
var map__25508__$1 = cljs.core.__destructure_map(map__25508);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25508__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25509){
var map__25510 = p__25509;
var map__25510__$1 = cljs.core.__destructure_map(map__25510);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25510__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25512_26286 = cljs.core.seq(nodes);
var chunk__25513_26287 = null;
var count__25514_26288 = (0);
var i__25515_26289 = (0);
while(true){
if((i__25515_26289 < count__25514_26288)){
var map__25532_26290 = chunk__25513_26287.cljs$core$IIndexed$_nth$arity$2(null,i__25515_26289);
var map__25532_26291__$1 = cljs.core.__destructure_map(map__25532_26290);
var ts_26292 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25532_26291__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25533_26293 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25532_26291__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25533_26294__$1 = cljs.core.__destructure_map(map__25533_26293);
var then_26295 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25533_26294__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25534_26296 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26292));
var chunk__25535_26297 = null;
var count__25536_26298 = (0);
var i__25537_26299 = (0);
while(true){
if((i__25537_26299 < count__25536_26298)){
var test_26300 = chunk__25535_26297.cljs$core$IIndexed$_nth$arity$2(null,i__25537_26299);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26300,":");


var G__26301 = seq__25534_26296;
var G__26302 = chunk__25535_26297;
var G__26303 = count__25536_26298;
var G__26304 = (i__25537_26299 + (1));
seq__25534_26296 = G__26301;
chunk__25535_26297 = G__26302;
count__25536_26298 = G__26303;
i__25537_26299 = G__26304;
continue;
} else {
var temp__5825__auto___26305 = cljs.core.seq(seq__25534_26296);
if(temp__5825__auto___26305){
var seq__25534_26306__$1 = temp__5825__auto___26305;
if(cljs.core.chunked_seq_QMARK_(seq__25534_26306__$1)){
var c__5694__auto___26307 = cljs.core.chunk_first(seq__25534_26306__$1);
var G__26308 = cljs.core.chunk_rest(seq__25534_26306__$1);
var G__26309 = c__5694__auto___26307;
var G__26310 = cljs.core.count(c__5694__auto___26307);
var G__26311 = (0);
seq__25534_26296 = G__26308;
chunk__25535_26297 = G__26309;
count__25536_26298 = G__26310;
i__25537_26299 = G__26311;
continue;
} else {
var test_26312 = cljs.core.first(seq__25534_26306__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26312,":");


var G__26313 = cljs.core.next(seq__25534_26306__$1);
var G__26314 = null;
var G__26315 = (0);
var G__26316 = (0);
seq__25534_26296 = G__26313;
chunk__25535_26297 = G__26314;
count__25536_26298 = G__26315;
i__25537_26299 = G__26316;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26295);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26295);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26317 = seq__25512_26286;
var G__26318 = chunk__25513_26287;
var G__26319 = count__25514_26288;
var G__26320 = (i__25515_26289 + (1));
seq__25512_26286 = G__26317;
chunk__25513_26287 = G__26318;
count__25514_26288 = G__26319;
i__25515_26289 = G__26320;
continue;
} else {
var temp__5825__auto___26321 = cljs.core.seq(seq__25512_26286);
if(temp__5825__auto___26321){
var seq__25512_26322__$1 = temp__5825__auto___26321;
if(cljs.core.chunked_seq_QMARK_(seq__25512_26322__$1)){
var c__5694__auto___26323 = cljs.core.chunk_first(seq__25512_26322__$1);
var G__26324 = cljs.core.chunk_rest(seq__25512_26322__$1);
var G__26325 = c__5694__auto___26323;
var G__26326 = cljs.core.count(c__5694__auto___26323);
var G__26327 = (0);
seq__25512_26286 = G__26324;
chunk__25513_26287 = G__26325;
count__25514_26288 = G__26326;
i__25515_26289 = G__26327;
continue;
} else {
var map__25538_26328 = cljs.core.first(seq__25512_26322__$1);
var map__25538_26329__$1 = cljs.core.__destructure_map(map__25538_26328);
var ts_26330 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25538_26329__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25539_26331 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25538_26329__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25539_26332__$1 = cljs.core.__destructure_map(map__25539_26331);
var then_26333 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25539_26332__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25540_26334 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26330));
var chunk__25541_26335 = null;
var count__25542_26336 = (0);
var i__25543_26337 = (0);
while(true){
if((i__25543_26337 < count__25542_26336)){
var test_26338 = chunk__25541_26335.cljs$core$IIndexed$_nth$arity$2(null,i__25543_26337);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26338,":");


var G__26339 = seq__25540_26334;
var G__26340 = chunk__25541_26335;
var G__26341 = count__25542_26336;
var G__26342 = (i__25543_26337 + (1));
seq__25540_26334 = G__26339;
chunk__25541_26335 = G__26340;
count__25542_26336 = G__26341;
i__25543_26337 = G__26342;
continue;
} else {
var temp__5825__auto___26343__$1 = cljs.core.seq(seq__25540_26334);
if(temp__5825__auto___26343__$1){
var seq__25540_26344__$1 = temp__5825__auto___26343__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25540_26344__$1)){
var c__5694__auto___26345 = cljs.core.chunk_first(seq__25540_26344__$1);
var G__26346 = cljs.core.chunk_rest(seq__25540_26344__$1);
var G__26347 = c__5694__auto___26345;
var G__26348 = cljs.core.count(c__5694__auto___26345);
var G__26349 = (0);
seq__25540_26334 = G__26346;
chunk__25541_26335 = G__26347;
count__25542_26336 = G__26348;
i__25543_26337 = G__26349;
continue;
} else {
var test_26350 = cljs.core.first(seq__25540_26344__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26350,":");


var G__26351 = cljs.core.next(seq__25540_26344__$1);
var G__26352 = null;
var G__26353 = (0);
var G__26354 = (0);
seq__25540_26334 = G__26351;
chunk__25541_26335 = G__26352;
count__25542_26336 = G__26353;
i__25543_26337 = G__26354;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26333);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26333);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26355 = cljs.core.next(seq__25512_26322__$1);
var G__26356 = null;
var G__26357 = (0);
var G__26358 = (0);
seq__25512_26286 = G__26355;
chunk__25513_26287 = G__26356;
count__25514_26288 = G__26357;
i__25515_26289 = G__26358;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25544){
var map__25545 = p__25544;
var map__25545__$1 = cljs.core.__destructure_map(map__25545);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25547 = env;
var G__25548 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25547,G__25548) : cljs.compiler.resolve_type.call(null,G__25547,G__25548));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25549 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25549,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25549,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25546_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25546_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25546_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25555 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25555)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25555;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25561 = env;
var G__25562 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25561,G__25562) : cljs.compiler.resolve_type.call(null,G__25561,G__25562));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25563_SHARP_){
return cljs.compiler.resolve_type(env,p1__25563_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25564 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25565 = cljs.core.seq(vec__25564);
var first__25566 = cljs.core.first(seq__25565);
var seq__25565__$1 = cljs.core.next(seq__25565);
var p = first__25566;
var first__25566__$1 = cljs.core.first(seq__25565__$1);
var seq__25565__$2 = cljs.core.next(seq__25565__$1);
var ts = first__25566__$1;
var first__25566__$2 = cljs.core.first(seq__25565__$2);
var seq__25565__$3 = cljs.core.next(seq__25565__$2);
var n = first__25566__$2;
var xs = seq__25565__$3;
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
var vec__25567 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25568 = cljs.core.seq(vec__25567);
var first__25569 = cljs.core.first(seq__25568);
var seq__25568__$1 = cljs.core.next(seq__25568);
var p = first__25569;
var first__25569__$1 = cljs.core.first(seq__25568__$1);
var seq__25568__$2 = cljs.core.next(seq__25568__$1);
var ts = first__25569__$1;
var xs = seq__25568__$2;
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
var G__25571 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25570 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25570.cljs$core$IFn$_invoke$arity$1 ? fexpr__25570.cljs$core$IFn$_invoke$arity$1(G__25571) : fexpr__25570.call(null,G__25571));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25574 = arguments.length;
switch (G__25574) {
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
var vec__25588 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25572_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25572_SHARP_);
} else {
return p1__25572_SHARP_;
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


var G__26367 = seq__25591;
var G__26368 = chunk__25592;
var G__26369 = count__25593;
var G__26370 = (i__25594 + (1));
seq__25591 = G__26367;
chunk__25592 = G__26368;
count__25593 = G__26369;
i__25594 = G__26370;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25591);
if(temp__5825__auto__){
var seq__25591__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25591__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25591__$1);
var G__26373 = cljs.core.chunk_rest(seq__25591__$1);
var G__26374 = c__5694__auto__;
var G__26375 = cljs.core.count(c__5694__auto__);
var G__26377 = (0);
seq__25591 = G__26373;
chunk__25592 = G__26374;
count__25593 = G__26375;
i__25594 = G__26377;
continue;
} else {
var next_line = cljs.core.first(seq__25591__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26379 = cljs.core.next(seq__25591__$1);
var G__26380 = null;
var G__26381 = (0);
var G__26382 = (0);
seq__25591 = G__26379;
chunk__25592 = G__26380;
count__25593 = G__26381;
i__25594 = G__26382;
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

var seq__25597_26383 = cljs.core.seq(docs__$2);
var chunk__25598_26384 = null;
var count__25599_26385 = (0);
var i__25600_26386 = (0);
while(true){
if((i__25600_26386 < count__25599_26385)){
var e_26387 = chunk__25598_26384.cljs$core$IIndexed$_nth$arity$2(null,i__25600_26386);
if(cljs.core.truth_(e_26387)){
print_comment_lines(e_26387);
} else {
}


var G__26388 = seq__25597_26383;
var G__26389 = chunk__25598_26384;
var G__26390 = count__25599_26385;
var G__26391 = (i__25600_26386 + (1));
seq__25597_26383 = G__26388;
chunk__25598_26384 = G__26389;
count__25599_26385 = G__26390;
i__25600_26386 = G__26391;
continue;
} else {
var temp__5825__auto___26392 = cljs.core.seq(seq__25597_26383);
if(temp__5825__auto___26392){
var seq__25597_26393__$1 = temp__5825__auto___26392;
if(cljs.core.chunked_seq_QMARK_(seq__25597_26393__$1)){
var c__5694__auto___26394 = cljs.core.chunk_first(seq__25597_26393__$1);
var G__26395 = cljs.core.chunk_rest(seq__25597_26393__$1);
var G__26396 = c__5694__auto___26394;
var G__26397 = cljs.core.count(c__5694__auto___26394);
var G__26398 = (0);
seq__25597_26383 = G__26395;
chunk__25598_26384 = G__26396;
count__25599_26385 = G__26397;
i__25600_26386 = G__26398;
continue;
} else {
var e_26399 = cljs.core.first(seq__25597_26393__$1);
if(cljs.core.truth_(e_26399)){
print_comment_lines(e_26399);
} else {
}


var G__26400 = cljs.core.next(seq__25597_26393__$1);
var G__26401 = null;
var G__26402 = (0);
var G__26403 = (0);
seq__25597_26383 = G__26400;
chunk__25598_26384 = G__26401;
count__25599_26385 = G__26402;
i__25600_26386 = G__26403;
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
var and__5160__auto__ = cljs.core.some((function (p1__25602_SHARP_){
return goog.string.startsWith(p1__25602_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25603){
var map__25604 = p__25603;
var map__25604__$1 = cljs.core.__destructure_map(map__25604);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25604__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25605){
var map__25606 = p__25605;
var map__25606__$1 = cljs.core.__destructure_map(map__25606);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25606__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25606__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25606__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25607_26408 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25608_26409 = null;
var count__25609_26410 = (0);
var i__25610_26411 = (0);
while(true){
if((i__25610_26411 < count__25609_26410)){
var vec__25620_26412 = chunk__25608_26409.cljs$core$IIndexed$_nth$arity$2(null,i__25610_26411);
var i_26413 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25620_26412,(0),null);
var param_26414 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25620_26412,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26414);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26416 = seq__25607_26408;
var G__26417 = chunk__25608_26409;
var G__26418 = count__25609_26410;
var G__26419 = (i__25610_26411 + (1));
seq__25607_26408 = G__26416;
chunk__25608_26409 = G__26417;
count__25609_26410 = G__26418;
i__25610_26411 = G__26419;
continue;
} else {
var temp__5825__auto___26420 = cljs.core.seq(seq__25607_26408);
if(temp__5825__auto___26420){
var seq__25607_26421__$1 = temp__5825__auto___26420;
if(cljs.core.chunked_seq_QMARK_(seq__25607_26421__$1)){
var c__5694__auto___26426 = cljs.core.chunk_first(seq__25607_26421__$1);
var G__26427 = cljs.core.chunk_rest(seq__25607_26421__$1);
var G__26428 = c__5694__auto___26426;
var G__26429 = cljs.core.count(c__5694__auto___26426);
var G__26430 = (0);
seq__25607_26408 = G__26427;
chunk__25608_26409 = G__26428;
count__25609_26410 = G__26429;
i__25610_26411 = G__26430;
continue;
} else {
var vec__25623_26431 = cljs.core.first(seq__25607_26421__$1);
var i_26432 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25623_26431,(0),null);
var param_26433 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25623_26431,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26433);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26434 = cljs.core.next(seq__25607_26421__$1);
var G__26435 = null;
var G__26436 = (0);
var G__26437 = (0);
seq__25607_26408 = G__26434;
chunk__25608_26409 = G__26435;
count__25609_26410 = G__26436;
i__25610_26411 = G__26437;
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

var seq__25626_26438 = cljs.core.seq(params);
var chunk__25627_26439 = null;
var count__25628_26440 = (0);
var i__25629_26441 = (0);
while(true){
if((i__25629_26441 < count__25628_26440)){
var param_26442 = chunk__25627_26439.cljs$core$IIndexed$_nth$arity$2(null,i__25629_26441);
cljs.compiler.emit(param_26442);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26442,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26443 = seq__25626_26438;
var G__26444 = chunk__25627_26439;
var G__26445 = count__25628_26440;
var G__26446 = (i__25629_26441 + (1));
seq__25626_26438 = G__26443;
chunk__25627_26439 = G__26444;
count__25628_26440 = G__26445;
i__25629_26441 = G__26446;
continue;
} else {
var temp__5825__auto___26447 = cljs.core.seq(seq__25626_26438);
if(temp__5825__auto___26447){
var seq__25626_26448__$1 = temp__5825__auto___26447;
if(cljs.core.chunked_seq_QMARK_(seq__25626_26448__$1)){
var c__5694__auto___26449 = cljs.core.chunk_first(seq__25626_26448__$1);
var G__26450 = cljs.core.chunk_rest(seq__25626_26448__$1);
var G__26451 = c__5694__auto___26449;
var G__26452 = cljs.core.count(c__5694__auto___26449);
var G__26453 = (0);
seq__25626_26438 = G__26450;
chunk__25627_26439 = G__26451;
count__25628_26440 = G__26452;
i__25629_26441 = G__26453;
continue;
} else {
var param_26454 = cljs.core.first(seq__25626_26448__$1);
cljs.compiler.emit(param_26454);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26454,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26458 = cljs.core.next(seq__25626_26448__$1);
var G__26459 = null;
var G__26460 = (0);
var G__26461 = (0);
seq__25626_26438 = G__26458;
chunk__25627_26439 = G__26459;
count__25628_26440 = G__26460;
i__25629_26441 = G__26461;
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

var seq__25630_26462 = cljs.core.seq(params);
var chunk__25631_26463 = null;
var count__25632_26464 = (0);
var i__25633_26465 = (0);
while(true){
if((i__25633_26465 < count__25632_26464)){
var param_26466 = chunk__25631_26463.cljs$core$IIndexed$_nth$arity$2(null,i__25633_26465);
cljs.compiler.emit(param_26466);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26466,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26467 = seq__25630_26462;
var G__26468 = chunk__25631_26463;
var G__26469 = count__25632_26464;
var G__26470 = (i__25633_26465 + (1));
seq__25630_26462 = G__26467;
chunk__25631_26463 = G__26468;
count__25632_26464 = G__26469;
i__25633_26465 = G__26470;
continue;
} else {
var temp__5825__auto___26471 = cljs.core.seq(seq__25630_26462);
if(temp__5825__auto___26471){
var seq__25630_26472__$1 = temp__5825__auto___26471;
if(cljs.core.chunked_seq_QMARK_(seq__25630_26472__$1)){
var c__5694__auto___26473 = cljs.core.chunk_first(seq__25630_26472__$1);
var G__26474 = cljs.core.chunk_rest(seq__25630_26472__$1);
var G__26475 = c__5694__auto___26473;
var G__26476 = cljs.core.count(c__5694__auto___26473);
var G__26477 = (0);
seq__25630_26462 = G__26474;
chunk__25631_26463 = G__26475;
count__25632_26464 = G__26476;
i__25633_26465 = G__26477;
continue;
} else {
var param_26478 = cljs.core.first(seq__25630_26472__$1);
cljs.compiler.emit(param_26478);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26478,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26479 = cljs.core.next(seq__25630_26472__$1);
var G__26480 = null;
var G__26481 = (0);
var G__26482 = (0);
seq__25630_26462 = G__26479;
chunk__25631_26463 = G__26480;
count__25632_26464 = G__26481;
i__25633_26465 = G__26482;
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
var seq__25634 = cljs.core.seq(params);
var chunk__25635 = null;
var count__25636 = (0);
var i__25637 = (0);
while(true){
if((i__25637 < count__25636)){
var param = chunk__25635.cljs$core$IIndexed$_nth$arity$2(null,i__25637);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26483 = seq__25634;
var G__26484 = chunk__25635;
var G__26485 = count__25636;
var G__26486 = (i__25637 + (1));
seq__25634 = G__26483;
chunk__25635 = G__26484;
count__25636 = G__26485;
i__25637 = G__26486;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25634);
if(temp__5825__auto__){
var seq__25634__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25634__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25634__$1);
var G__26487 = cljs.core.chunk_rest(seq__25634__$1);
var G__26488 = c__5694__auto__;
var G__26489 = cljs.core.count(c__5694__auto__);
var G__26490 = (0);
seq__25634 = G__26487;
chunk__25635 = G__26488;
count__25636 = G__26489;
i__25637 = G__26490;
continue;
} else {
var param = cljs.core.first(seq__25634__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26491 = cljs.core.next(seq__25634__$1);
var G__26492 = null;
var G__26493 = (0);
var G__26494 = (0);
seq__25634 = G__26491;
chunk__25635 = G__26492;
count__25636 = G__26493;
i__25637 = G__26494;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25641){
var map__25642 = p__25641;
var map__25642__$1 = cljs.core.__destructure_map(map__25642);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25642__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25642__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25642__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25642__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25642__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25642__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25647){
var map__25648 = p__25647;
var map__25648__$1 = cljs.core.__destructure_map(map__25648);
var f = map__25648__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25648__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26500__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26501 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26500__$1);
var delegate_name_26502 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26501)+"__delegate");
var async_26503 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26502," = ",(cljs.core.truth_(async_26503)?"async ":null),"function (");

var seq__25649_26504 = cljs.core.seq(params);
var chunk__25650_26505 = null;
var count__25651_26506 = (0);
var i__25652_26507 = (0);
while(true){
if((i__25652_26507 < count__25651_26506)){
var param_26508 = chunk__25650_26505.cljs$core$IIndexed$_nth$arity$2(null,i__25652_26507);
cljs.compiler.emit(param_26508);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26508,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26509 = seq__25649_26504;
var G__26510 = chunk__25650_26505;
var G__26511 = count__25651_26506;
var G__26512 = (i__25652_26507 + (1));
seq__25649_26504 = G__26509;
chunk__25650_26505 = G__26510;
count__25651_26506 = G__26511;
i__25652_26507 = G__26512;
continue;
} else {
var temp__5825__auto___26513 = cljs.core.seq(seq__25649_26504);
if(temp__5825__auto___26513){
var seq__25649_26514__$1 = temp__5825__auto___26513;
if(cljs.core.chunked_seq_QMARK_(seq__25649_26514__$1)){
var c__5694__auto___26515 = cljs.core.chunk_first(seq__25649_26514__$1);
var G__26516 = cljs.core.chunk_rest(seq__25649_26514__$1);
var G__26517 = c__5694__auto___26515;
var G__26518 = cljs.core.count(c__5694__auto___26515);
var G__26519 = (0);
seq__25649_26504 = G__26516;
chunk__25650_26505 = G__26517;
count__25651_26506 = G__26518;
i__25652_26507 = G__26519;
continue;
} else {
var param_26520 = cljs.core.first(seq__25649_26514__$1);
cljs.compiler.emit(param_26520);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26520,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26521 = cljs.core.next(seq__25649_26514__$1);
var G__26522 = null;
var G__26523 = (0);
var G__26524 = (0);
seq__25649_26504 = G__26521;
chunk__25650_26505 = G__26522;
count__25651_26506 = G__26523;
i__25652_26507 = G__26524;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26501," = ",(cljs.core.truth_(async_26503)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26529 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26529,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26502,".call(this,");

var seq__25653_26530 = cljs.core.seq(params);
var chunk__25654_26531 = null;
var count__25655_26532 = (0);
var i__25656_26533 = (0);
while(true){
if((i__25656_26533 < count__25655_26532)){
var param_26534 = chunk__25654_26531.cljs$core$IIndexed$_nth$arity$2(null,i__25656_26533);
cljs.compiler.emit(param_26534);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26534,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26535 = seq__25653_26530;
var G__26536 = chunk__25654_26531;
var G__26537 = count__25655_26532;
var G__26538 = (i__25656_26533 + (1));
seq__25653_26530 = G__26535;
chunk__25654_26531 = G__26536;
count__25655_26532 = G__26537;
i__25656_26533 = G__26538;
continue;
} else {
var temp__5825__auto___26539 = cljs.core.seq(seq__25653_26530);
if(temp__5825__auto___26539){
var seq__25653_26540__$1 = temp__5825__auto___26539;
if(cljs.core.chunked_seq_QMARK_(seq__25653_26540__$1)){
var c__5694__auto___26541 = cljs.core.chunk_first(seq__25653_26540__$1);
var G__26542 = cljs.core.chunk_rest(seq__25653_26540__$1);
var G__26543 = c__5694__auto___26541;
var G__26544 = cljs.core.count(c__5694__auto___26541);
var G__26545 = (0);
seq__25653_26530 = G__26542;
chunk__25654_26531 = G__26543;
count__25655_26532 = G__26544;
i__25656_26533 = G__26545;
continue;
} else {
var param_26550 = cljs.core.first(seq__25653_26540__$1);
cljs.compiler.emit(param_26550);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26550,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26551 = cljs.core.next(seq__25653_26540__$1);
var G__26552 = null;
var G__26553 = (0);
var G__26554 = (0);
seq__25653_26530 = G__26551;
chunk__25654_26531 = G__26552;
count__25655_26532 = G__26553;
i__25656_26533 = G__26554;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26501,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26501,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26500__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26501,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26502,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26501,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25666){
var map__25667 = p__25666;
var map__25667__$1 = cljs.core.__destructure_map(map__25667);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25667__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25662_SHARP_){
var and__5160__auto__ = p1__25662_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25662_SHARP_));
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
var name_26555__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26556 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26555__$1);
var maxparams_26557 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26558 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26556)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26559 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25663_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25663_SHARP_)));
}),cljs.core.seq(mmap_26558));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26556," = null;");

var seq__25686_26564 = cljs.core.seq(ms_26559);
var chunk__25687_26565 = null;
var count__25688_26566 = (0);
var i__25689_26567 = (0);
while(true){
if((i__25689_26567 < count__25688_26566)){
var vec__25708_26568 = chunk__25687_26565.cljs$core$IIndexed$_nth$arity$2(null,i__25689_26567);
var n_26569 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25708_26568,(0),null);
var meth_26570 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25708_26568,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26569," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26570))){
cljs.compiler.emit_variadic_fn_method(meth_26570);
} else {
cljs.compiler.emit_fn_method(meth_26570);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26571 = seq__25686_26564;
var G__26572 = chunk__25687_26565;
var G__26573 = count__25688_26566;
var G__26574 = (i__25689_26567 + (1));
seq__25686_26564 = G__26571;
chunk__25687_26565 = G__26572;
count__25688_26566 = G__26573;
i__25689_26567 = G__26574;
continue;
} else {
var temp__5825__auto___26575 = cljs.core.seq(seq__25686_26564);
if(temp__5825__auto___26575){
var seq__25686_26577__$1 = temp__5825__auto___26575;
if(cljs.core.chunked_seq_QMARK_(seq__25686_26577__$1)){
var c__5694__auto___26581 = cljs.core.chunk_first(seq__25686_26577__$1);
var G__26582 = cljs.core.chunk_rest(seq__25686_26577__$1);
var G__26583 = c__5694__auto___26581;
var G__26584 = cljs.core.count(c__5694__auto___26581);
var G__26585 = (0);
seq__25686_26564 = G__26582;
chunk__25687_26565 = G__26583;
count__25688_26566 = G__26584;
i__25689_26567 = G__26585;
continue;
} else {
var vec__25719_26586 = cljs.core.first(seq__25686_26577__$1);
var n_26587 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25719_26586,(0),null);
var meth_26588 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25719_26586,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26587," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26588))){
cljs.compiler.emit_variadic_fn_method(meth_26588);
} else {
cljs.compiler.emit_fn_method(meth_26588);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26589 = cljs.core.next(seq__25686_26577__$1);
var G__26590 = null;
var G__26591 = (0);
var G__26592 = (0);
seq__25686_26564 = G__26589;
chunk__25687_26565 = G__26590;
count__25688_26566 = G__26591;
i__25689_26567 = G__26592;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26556," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26557),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26557)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26557));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25740_26593 = cljs.core.seq(ms_26559);
var chunk__25741_26594 = null;
var count__25742_26595 = (0);
var i__25743_26596 = (0);
while(true){
if((i__25743_26596 < count__25742_26595)){
var vec__25750_26597 = chunk__25741_26594.cljs$core$IIndexed$_nth$arity$2(null,i__25743_26596);
var n_26598 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25750_26597,(0),null);
var meth_26599 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25750_26597,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26599))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26600 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26600," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26601 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26600," = new cljs.core.IndexedSeq(",a_26601,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26598,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26557)),(((cljs.core.count(maxparams_26557) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26600,");"], 0));
} else {
var pcnt_26602 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26599));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26602,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26598,".call(this",(((pcnt_26602 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26602,maxparams_26557)),null,(1),null)),(2),null))),");");
}


var G__26603 = seq__25740_26593;
var G__26604 = chunk__25741_26594;
var G__26605 = count__25742_26595;
var G__26606 = (i__25743_26596 + (1));
seq__25740_26593 = G__26603;
chunk__25741_26594 = G__26604;
count__25742_26595 = G__26605;
i__25743_26596 = G__26606;
continue;
} else {
var temp__5825__auto___26607 = cljs.core.seq(seq__25740_26593);
if(temp__5825__auto___26607){
var seq__25740_26608__$1 = temp__5825__auto___26607;
if(cljs.core.chunked_seq_QMARK_(seq__25740_26608__$1)){
var c__5694__auto___26609 = cljs.core.chunk_first(seq__25740_26608__$1);
var G__26610 = cljs.core.chunk_rest(seq__25740_26608__$1);
var G__26611 = c__5694__auto___26609;
var G__26612 = cljs.core.count(c__5694__auto___26609);
var G__26613 = (0);
seq__25740_26593 = G__26610;
chunk__25741_26594 = G__26611;
count__25742_26595 = G__26612;
i__25743_26596 = G__26613;
continue;
} else {
var vec__25759_26614 = cljs.core.first(seq__25740_26608__$1);
var n_26615 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25759_26614,(0),null);
var meth_26616 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25759_26614,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26616))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26617 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26617," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26620 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26617," = new cljs.core.IndexedSeq(",a_26620,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26615,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26557)),(((cljs.core.count(maxparams_26557) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26617,");"], 0));
} else {
var pcnt_26623 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26616));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26623,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26615,".call(this",(((pcnt_26623 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26623,maxparams_26557)),null,(1),null)),(2),null))),");");
}


var G__26624 = cljs.core.next(seq__25740_26608__$1);
var G__26625 = null;
var G__26626 = (0);
var G__26627 = (0);
seq__25740_26593 = G__26624;
chunk__25741_26594 = G__26625;
count__25742_26595 = G__26626;
i__25743_26596 = G__26627;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26632 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26559)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26632,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26556,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26556,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25665_SHARP_){
var vec__25768 = p1__25665_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25768,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25768,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26559),".cljs$lang$applyTo;");
} else {
}

var seq__25771_26633 = cljs.core.seq(ms_26559);
var chunk__25772_26634 = null;
var count__25773_26635 = (0);
var i__25774_26636 = (0);
while(true){
if((i__25774_26636 < count__25773_26635)){
var vec__25793_26637 = chunk__25772_26634.cljs$core$IIndexed$_nth$arity$2(null,i__25774_26636);
var n_26638 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25793_26637,(0),null);
var meth_26639 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25793_26637,(1),null);
var c_26640 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26639));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26639))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26556,".cljs$core$IFn$_invoke$arity$variadic = ",n_26638,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26556,".cljs$core$IFn$_invoke$arity$",c_26640," = ",n_26638,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26641 = seq__25771_26633;
var G__26642 = chunk__25772_26634;
var G__26643 = count__25773_26635;
var G__26644 = (i__25774_26636 + (1));
seq__25771_26633 = G__26641;
chunk__25772_26634 = G__26642;
count__25773_26635 = G__26643;
i__25774_26636 = G__26644;
continue;
} else {
var temp__5825__auto___26645 = cljs.core.seq(seq__25771_26633);
if(temp__5825__auto___26645){
var seq__25771_26646__$1 = temp__5825__auto___26645;
if(cljs.core.chunked_seq_QMARK_(seq__25771_26646__$1)){
var c__5694__auto___26647 = cljs.core.chunk_first(seq__25771_26646__$1);
var G__26648 = cljs.core.chunk_rest(seq__25771_26646__$1);
var G__26649 = c__5694__auto___26647;
var G__26650 = cljs.core.count(c__5694__auto___26647);
var G__26651 = (0);
seq__25771_26633 = G__26648;
chunk__25772_26634 = G__26649;
count__25773_26635 = G__26650;
i__25774_26636 = G__26651;
continue;
} else {
var vec__25796_26652 = cljs.core.first(seq__25771_26646__$1);
var n_26653 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25796_26652,(0),null);
var meth_26654 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25796_26652,(1),null);
var c_26655 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26654));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26654))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26556,".cljs$core$IFn$_invoke$arity$variadic = ",n_26653,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26556,".cljs$core$IFn$_invoke$arity$",c_26655," = ",n_26653,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26656 = cljs.core.next(seq__25771_26646__$1);
var G__26657 = null;
var G__26658 = (0);
var G__26659 = (0);
seq__25771_26633 = G__26656;
chunk__25772_26634 = G__26657;
count__25773_26635 = G__26658;
i__25774_26636 = G__26659;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26556,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25804){
var map__25806 = p__25804;
var map__25806__$1 = cljs.core.__destructure_map(map__25806);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25807_26665 = cljs.core.seq(statements);
var chunk__25808_26666 = null;
var count__25809_26667 = (0);
var i__25810_26668 = (0);
while(true){
if((i__25810_26668 < count__25809_26667)){
var s_26669 = chunk__25808_26666.cljs$core$IIndexed$_nth$arity$2(null,i__25810_26668);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26669);


var G__26670 = seq__25807_26665;
var G__26671 = chunk__25808_26666;
var G__26672 = count__25809_26667;
var G__26673 = (i__25810_26668 + (1));
seq__25807_26665 = G__26670;
chunk__25808_26666 = G__26671;
count__25809_26667 = G__26672;
i__25810_26668 = G__26673;
continue;
} else {
var temp__5825__auto___26674 = cljs.core.seq(seq__25807_26665);
if(temp__5825__auto___26674){
var seq__25807_26675__$1 = temp__5825__auto___26674;
if(cljs.core.chunked_seq_QMARK_(seq__25807_26675__$1)){
var c__5694__auto___26676 = cljs.core.chunk_first(seq__25807_26675__$1);
var G__26677 = cljs.core.chunk_rest(seq__25807_26675__$1);
var G__26678 = c__5694__auto___26676;
var G__26679 = cljs.core.count(c__5694__auto___26676);
var G__26680 = (0);
seq__25807_26665 = G__26677;
chunk__25808_26666 = G__26678;
count__25809_26667 = G__26679;
i__25810_26668 = G__26680;
continue;
} else {
var s_26681 = cljs.core.first(seq__25807_26675__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26681);


var G__26682 = cljs.core.next(seq__25807_26675__$1);
var G__26683 = null;
var G__26684 = (0);
var G__26685 = (0);
seq__25807_26665 = G__26682;
chunk__25808_26666 = G__26683;
count__25809_26667 = G__26684;
i__25810_26668 = G__26685;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25816){
var map__25819 = p__25816;
var map__25819__$1 = cljs.core.__destructure_map(map__25819);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25820,is_loop){
var map__25825 = p__25820;
var map__25825__$1 = cljs.core.__destructure_map(map__25825);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25838_26686 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25841_26687 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25841_26687);

try{var seq__25849_26692 = cljs.core.seq(bindings);
var chunk__25850_26693 = null;
var count__25851_26694 = (0);
var i__25852_26695 = (0);
while(true){
if((i__25852_26695 < count__25851_26694)){
var map__25855_26696 = chunk__25850_26693.cljs$core$IIndexed$_nth$arity$2(null,i__25852_26695);
var map__25855_26697__$1 = cljs.core.__destructure_map(map__25855_26696);
var binding_26698 = map__25855_26697__$1;
var init_26699 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25855_26697__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26698);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26699,";");


var G__26700 = seq__25849_26692;
var G__26701 = chunk__25850_26693;
var G__26702 = count__25851_26694;
var G__26703 = (i__25852_26695 + (1));
seq__25849_26692 = G__26700;
chunk__25850_26693 = G__26701;
count__25851_26694 = G__26702;
i__25852_26695 = G__26703;
continue;
} else {
var temp__5825__auto___26704 = cljs.core.seq(seq__25849_26692);
if(temp__5825__auto___26704){
var seq__25849_26705__$1 = temp__5825__auto___26704;
if(cljs.core.chunked_seq_QMARK_(seq__25849_26705__$1)){
var c__5694__auto___26706 = cljs.core.chunk_first(seq__25849_26705__$1);
var G__26707 = cljs.core.chunk_rest(seq__25849_26705__$1);
var G__26708 = c__5694__auto___26706;
var G__26709 = cljs.core.count(c__5694__auto___26706);
var G__26710 = (0);
seq__25849_26692 = G__26707;
chunk__25850_26693 = G__26708;
count__25851_26694 = G__26709;
i__25852_26695 = G__26710;
continue;
} else {
var map__25856_26711 = cljs.core.first(seq__25849_26705__$1);
var map__25856_26712__$1 = cljs.core.__destructure_map(map__25856_26711);
var binding_26713 = map__25856_26712__$1;
var init_26714 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25856_26712__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26713);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26714,";");


var G__26715 = cljs.core.next(seq__25849_26705__$1);
var G__26716 = null;
var G__26717 = (0);
var G__26718 = (0);
seq__25849_26692 = G__26715;
chunk__25850_26693 = G__26716;
count__25851_26694 = G__26717;
i__25852_26695 = G__26718;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25838_26686);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25859){
var map__25860 = p__25859;
var map__25860__$1 = cljs.core.__destructure_map(map__25860);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26719 = cljs.core.count(exprs);
var i_26720 = (0);
while(true){
if((i_26720 < n__5762__auto___26719)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26720) : temps.call(null,i_26720))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26720) : exprs.call(null,i_26720)),";");

var G__26721 = (i_26720 + (1));
i_26720 = G__26721;
continue;
} else {
}
break;
}

var n__5762__auto___26722 = cljs.core.count(exprs);
var i_26723 = (0);
while(true){
if((i_26723 < n__5762__auto___26722)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26723) : params.call(null,i_26723)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26723) : temps.call(null,i_26723)),";");

var G__26724 = (i_26723 + (1));
i_26723 = G__26724;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25876){
var map__25878 = p__25876;
var map__25878__$1 = cljs.core.__destructure_map(map__25878);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25887_26725 = cljs.core.seq(bindings);
var chunk__25888_26726 = null;
var count__25889_26727 = (0);
var i__25890_26728 = (0);
while(true){
if((i__25890_26728 < count__25889_26727)){
var map__25901_26733 = chunk__25888_26726.cljs$core$IIndexed$_nth$arity$2(null,i__25890_26728);
var map__25901_26734__$1 = cljs.core.__destructure_map(map__25901_26733);
var binding_26735 = map__25901_26734__$1;
var init_26736 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25901_26734__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26735)," = ",init_26736,";");


var G__26737 = seq__25887_26725;
var G__26738 = chunk__25888_26726;
var G__26739 = count__25889_26727;
var G__26740 = (i__25890_26728 + (1));
seq__25887_26725 = G__26737;
chunk__25888_26726 = G__26738;
count__25889_26727 = G__26739;
i__25890_26728 = G__26740;
continue;
} else {
var temp__5825__auto___26741 = cljs.core.seq(seq__25887_26725);
if(temp__5825__auto___26741){
var seq__25887_26742__$1 = temp__5825__auto___26741;
if(cljs.core.chunked_seq_QMARK_(seq__25887_26742__$1)){
var c__5694__auto___26743 = cljs.core.chunk_first(seq__25887_26742__$1);
var G__26744 = cljs.core.chunk_rest(seq__25887_26742__$1);
var G__26745 = c__5694__auto___26743;
var G__26746 = cljs.core.count(c__5694__auto___26743);
var G__26747 = (0);
seq__25887_26725 = G__26744;
chunk__25888_26726 = G__26745;
count__25889_26727 = G__26746;
i__25890_26728 = G__26747;
continue;
} else {
var map__25902_26748 = cljs.core.first(seq__25887_26742__$1);
var map__25902_26749__$1 = cljs.core.__destructure_map(map__25902_26748);
var binding_26750 = map__25902_26749__$1;
var init_26751 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902_26749__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26750)," = ",init_26751,";");


var G__26752 = cljs.core.next(seq__25887_26742__$1);
var G__26753 = null;
var G__26754 = (0);
var G__26755 = (0);
seq__25887_26725 = G__26752;
chunk__25888_26726 = G__26753;
count__25889_26727 = G__26754;
i__25890_26728 = G__26755;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25909){
var map__25910 = p__25909;
var map__25910__$1 = cljs.core.__destructure_map(map__25910);
var expr = map__25910__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25910__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25914 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25914.cljs$core$IFn$_invoke$arity$1 ? fexpr__25914.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25914.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25917 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25917.cljs$core$IFn$_invoke$arity$1 ? fexpr__25917.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25917.call(null,first_arg_tag));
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
var vec__25911 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25905_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25905_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25906_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25906_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25911,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25911,(1),null);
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
var pimpl_26765 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26765,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26766 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26766,args)),(((mfa_26766 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26766,args)),"], 0))"], 0));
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
var G__25921 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25920 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25920.cljs$core$IFn$_invoke$arity$1 ? fexpr__25920.cljs$core$IFn$_invoke$arity$1(G__25921) : fexpr__25920.call(null,G__25921));
} else {
return and__5160__auto__;
}
})())){
var fprop_26772 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26772," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26772,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26772," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26772,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25922){
var map__25923 = p__25922;
var map__25923__$1 = cljs.core.__destructure_map(map__25923);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25923__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25923__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25923__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25924){
var map__25925 = p__25924;
var map__25925__$1 = cljs.core.__destructure_map(map__25925);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25925__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25926){
var map__25927 = p__25926;
var map__25927__$1 = cljs.core.__destructure_map(map__25927);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25927__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25927__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25927__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25928_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25928_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25929 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25929,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25929,(1),null);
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
var map__25932 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25932__$1 = cljs.core.__destructure_map(map__25932);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25932__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25933 = options;
var map__25933__$1 = cljs.core.__destructure_map(map__25933);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25934 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25945 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25945__$1 = cljs.core.__destructure_map(map__25945);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25945__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25945__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25934,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25934,(1),null);
var vec__25937 = (function (){var map__25946 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25946__$1 = cljs.core.__destructure_map(map__25946);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25946__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25937,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25937,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25947_26775 = cljs.core.seq(libs_to_load__$1);
var chunk__25948_26776 = null;
var count__25949_26777 = (0);
var i__25950_26778 = (0);
while(true){
if((i__25950_26778 < count__25949_26777)){
var lib_26779 = chunk__25948_26776.cljs$core$IIndexed$_nth$arity$2(null,i__25950_26778);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26779)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26779),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26779),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26779),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26779),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26779,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26779),"');");
}

}
}
}


var G__26780 = seq__25947_26775;
var G__26781 = chunk__25948_26776;
var G__26782 = count__25949_26777;
var G__26783 = (i__25950_26778 + (1));
seq__25947_26775 = G__26780;
chunk__25948_26776 = G__26781;
count__25949_26777 = G__26782;
i__25950_26778 = G__26783;
continue;
} else {
var temp__5825__auto___26784 = cljs.core.seq(seq__25947_26775);
if(temp__5825__auto___26784){
var seq__25947_26785__$1 = temp__5825__auto___26784;
if(cljs.core.chunked_seq_QMARK_(seq__25947_26785__$1)){
var c__5694__auto___26786 = cljs.core.chunk_first(seq__25947_26785__$1);
var G__26787 = cljs.core.chunk_rest(seq__25947_26785__$1);
var G__26788 = c__5694__auto___26786;
var G__26789 = cljs.core.count(c__5694__auto___26786);
var G__26790 = (0);
seq__25947_26775 = G__26787;
chunk__25948_26776 = G__26788;
count__25949_26777 = G__26789;
i__25950_26778 = G__26790;
continue;
} else {
var lib_26791 = cljs.core.first(seq__25947_26785__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26791)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26791),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26791),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26791),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26791),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26791,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26791),"');");
}

}
}
}


var G__26792 = cljs.core.next(seq__25947_26785__$1);
var G__26793 = null;
var G__26794 = (0);
var G__26795 = (0);
seq__25947_26775 = G__26792;
chunk__25948_26776 = G__26793;
count__25949_26777 = G__26794;
i__25950_26778 = G__26795;
continue;
}
} else {
}
}
break;
}

var seq__25951_26796 = cljs.core.seq(node_libs);
var chunk__25952_26797 = null;
var count__25953_26798 = (0);
var i__25954_26799 = (0);
while(true){
if((i__25954_26799 < count__25953_26798)){
var lib_26800 = chunk__25952_26797.cljs$core$IIndexed$_nth$arity$2(null,i__25954_26799);
var vec__25961_26801 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26800);
var lib_SINGLEQUOTE__26802 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25961_26801,(0),null);
var sublib_26803 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25961_26801,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26800)," = require('",lib_SINGLEQUOTE__26802,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26803),";"], 0));


var G__26804 = seq__25951_26796;
var G__26805 = chunk__25952_26797;
var G__26806 = count__25953_26798;
var G__26807 = (i__25954_26799 + (1));
seq__25951_26796 = G__26804;
chunk__25952_26797 = G__26805;
count__25953_26798 = G__26806;
i__25954_26799 = G__26807;
continue;
} else {
var temp__5825__auto___26808 = cljs.core.seq(seq__25951_26796);
if(temp__5825__auto___26808){
var seq__25951_26809__$1 = temp__5825__auto___26808;
if(cljs.core.chunked_seq_QMARK_(seq__25951_26809__$1)){
var c__5694__auto___26810 = cljs.core.chunk_first(seq__25951_26809__$1);
var G__26811 = cljs.core.chunk_rest(seq__25951_26809__$1);
var G__26812 = c__5694__auto___26810;
var G__26813 = cljs.core.count(c__5694__auto___26810);
var G__26814 = (0);
seq__25951_26796 = G__26811;
chunk__25952_26797 = G__26812;
count__25953_26798 = G__26813;
i__25954_26799 = G__26814;
continue;
} else {
var lib_26815 = cljs.core.first(seq__25951_26809__$1);
var vec__25964_26816 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26815);
var lib_SINGLEQUOTE__26817 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25964_26816,(0),null);
var sublib_26818 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25964_26816,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26815)," = require('",lib_SINGLEQUOTE__26817,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26818),";"], 0));


var G__26819 = cljs.core.next(seq__25951_26809__$1);
var G__26820 = null;
var G__26821 = (0);
var G__26822 = (0);
seq__25951_26796 = G__26819;
chunk__25952_26797 = G__26820;
count__25953_26798 = G__26821;
i__25954_26799 = G__26822;
continue;
}
} else {
}
}
break;
}

var seq__25967_26823 = cljs.core.seq(goog_modules);
var chunk__25968_26824 = null;
var count__25969_26825 = (0);
var i__25970_26826 = (0);
while(true){
if((i__25970_26826 < count__25969_26825)){
var lib_26827 = chunk__25968_26824.cljs$core$IIndexed$_nth$arity$2(null,i__25970_26826);
var vec__25988_26828 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26827);
var lib_SINGLEQUOTE__26829 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25988_26828,(0),null);
var sublib_26830 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25988_26828,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26829,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26827)," = goog.module.get('",lib_SINGLEQUOTE__26829,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26830),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26831 = seq__25967_26823;
var G__26832 = chunk__25968_26824;
var G__26833 = count__25969_26825;
var G__26834 = (i__25970_26826 + (1));
seq__25967_26823 = G__26831;
chunk__25968_26824 = G__26832;
count__25969_26825 = G__26833;
i__25970_26826 = G__26834;
continue;
} else {
var temp__5825__auto___26835 = cljs.core.seq(seq__25967_26823);
if(temp__5825__auto___26835){
var seq__25967_26836__$1 = temp__5825__auto___26835;
if(cljs.core.chunked_seq_QMARK_(seq__25967_26836__$1)){
var c__5694__auto___26837 = cljs.core.chunk_first(seq__25967_26836__$1);
var G__26838 = cljs.core.chunk_rest(seq__25967_26836__$1);
var G__26839 = c__5694__auto___26837;
var G__26840 = cljs.core.count(c__5694__auto___26837);
var G__26841 = (0);
seq__25967_26823 = G__26838;
chunk__25968_26824 = G__26839;
count__25969_26825 = G__26840;
i__25970_26826 = G__26841;
continue;
} else {
var lib_26842 = cljs.core.first(seq__25967_26836__$1);
var vec__25991_26843 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26842);
var lib_SINGLEQUOTE__26844 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25991_26843,(0),null);
var sublib_26845 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25991_26843,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26844,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26842)," = goog.module.get('",lib_SINGLEQUOTE__26844,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26845),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26846 = cljs.core.next(seq__25967_26836__$1);
var G__26847 = null;
var G__26848 = (0);
var G__26849 = (0);
seq__25967_26823 = G__26846;
chunk__25968_26824 = G__26847;
count__25969_26825 = G__26848;
i__25970_26826 = G__26849;
continue;
}
} else {
}
}
break;
}

var seq__25994_26850 = cljs.core.seq(global_exports_libs);
var chunk__25995_26851 = null;
var count__25996_26852 = (0);
var i__25997_26853 = (0);
while(true){
if((i__25997_26853 < count__25996_26852)){
var lib_26854 = chunk__25995_26851.cljs$core$IIndexed$_nth$arity$2(null,i__25997_26853);
var map__26000_26855 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26854))));
var map__26000_26856__$1 = cljs.core.__destructure_map(map__26000_26855);
var global_exports_26857 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26000_26856__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26857,lib_26854,options);


var G__26858 = seq__25994_26850;
var G__26859 = chunk__25995_26851;
var G__26860 = count__25996_26852;
var G__26861 = (i__25997_26853 + (1));
seq__25994_26850 = G__26858;
chunk__25995_26851 = G__26859;
count__25996_26852 = G__26860;
i__25997_26853 = G__26861;
continue;
} else {
var temp__5825__auto___26862 = cljs.core.seq(seq__25994_26850);
if(temp__5825__auto___26862){
var seq__25994_26864__$1 = temp__5825__auto___26862;
if(cljs.core.chunked_seq_QMARK_(seq__25994_26864__$1)){
var c__5694__auto___26865 = cljs.core.chunk_first(seq__25994_26864__$1);
var G__26867 = cljs.core.chunk_rest(seq__25994_26864__$1);
var G__26868 = c__5694__auto___26865;
var G__26869 = cljs.core.count(c__5694__auto___26865);
var G__26870 = (0);
seq__25994_26850 = G__26867;
chunk__25995_26851 = G__26868;
count__25996_26852 = G__26869;
i__25997_26853 = G__26870;
continue;
} else {
var lib_26871 = cljs.core.first(seq__25994_26864__$1);
var map__26001_26874 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26871))));
var map__26001_26875__$1 = cljs.core.__destructure_map(map__26001_26874);
var global_exports_26876 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26001_26875__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26876,lib_26871,options);


var G__26877 = cljs.core.next(seq__25994_26864__$1);
var G__26878 = null;
var G__26879 = (0);
var G__26880 = (0);
seq__25994_26850 = G__26877;
chunk__25995_26851 = G__26878;
count__25996_26852 = G__26879;
i__25997_26853 = G__26880;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26003){
var map__26004 = p__26003;
var map__26004__$1 = cljs.core.__destructure_map(map__26004);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26004__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26005){
var map__26006 = p__26005;
var map__26006__$1 = cljs.core.__destructure_map(map__26006);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26006__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26007){
var map__26008 = p__26007;
var map__26008__$1 = cljs.core.__destructure_map(map__26008);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26008__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26008__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26008__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26008__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26008__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26009_26882 = cljs.core.seq(protocols);
var chunk__26010_26883 = null;
var count__26011_26884 = (0);
var i__26012_26885 = (0);
while(true){
if((i__26012_26885 < count__26011_26884)){
var protocol_26886 = chunk__26010_26883.cljs$core$IIndexed$_nth$arity$2(null,i__26012_26885);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26886))),"}");


var G__26887 = seq__26009_26882;
var G__26888 = chunk__26010_26883;
var G__26889 = count__26011_26884;
var G__26890 = (i__26012_26885 + (1));
seq__26009_26882 = G__26887;
chunk__26010_26883 = G__26888;
count__26011_26884 = G__26889;
i__26012_26885 = G__26890;
continue;
} else {
var temp__5825__auto___26891 = cljs.core.seq(seq__26009_26882);
if(temp__5825__auto___26891){
var seq__26009_26892__$1 = temp__5825__auto___26891;
if(cljs.core.chunked_seq_QMARK_(seq__26009_26892__$1)){
var c__5694__auto___26893 = cljs.core.chunk_first(seq__26009_26892__$1);
var G__26894 = cljs.core.chunk_rest(seq__26009_26892__$1);
var G__26895 = c__5694__auto___26893;
var G__26896 = cljs.core.count(c__5694__auto___26893);
var G__26897 = (0);
seq__26009_26882 = G__26894;
chunk__26010_26883 = G__26895;
count__26011_26884 = G__26896;
i__26012_26885 = G__26897;
continue;
} else {
var protocol_26898 = cljs.core.first(seq__26009_26892__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26898))),"}");


var G__26899 = cljs.core.next(seq__26009_26892__$1);
var G__26900 = null;
var G__26901 = (0);
var G__26902 = (0);
seq__26009_26882 = G__26899;
chunk__26010_26883 = G__26900;
count__26011_26884 = G__26901;
i__26012_26885 = G__26902;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26013_26903 = cljs.core.seq(fields__$1);
var chunk__26014_26904 = null;
var count__26015_26905 = (0);
var i__26016_26906 = (0);
while(true){
if((i__26016_26906 < count__26015_26905)){
var fld_26907 = chunk__26014_26904.cljs$core$IIndexed$_nth$arity$2(null,i__26016_26906);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26907," = ",fld_26907,";");


var G__26908 = seq__26013_26903;
var G__26909 = chunk__26014_26904;
var G__26910 = count__26015_26905;
var G__26911 = (i__26016_26906 + (1));
seq__26013_26903 = G__26908;
chunk__26014_26904 = G__26909;
count__26015_26905 = G__26910;
i__26016_26906 = G__26911;
continue;
} else {
var temp__5825__auto___26912 = cljs.core.seq(seq__26013_26903);
if(temp__5825__auto___26912){
var seq__26013_26913__$1 = temp__5825__auto___26912;
if(cljs.core.chunked_seq_QMARK_(seq__26013_26913__$1)){
var c__5694__auto___26914 = cljs.core.chunk_first(seq__26013_26913__$1);
var G__26915 = cljs.core.chunk_rest(seq__26013_26913__$1);
var G__26916 = c__5694__auto___26914;
var G__26917 = cljs.core.count(c__5694__auto___26914);
var G__26918 = (0);
seq__26013_26903 = G__26915;
chunk__26014_26904 = G__26916;
count__26015_26905 = G__26917;
i__26016_26906 = G__26918;
continue;
} else {
var fld_26919 = cljs.core.first(seq__26013_26913__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26919," = ",fld_26919,";");


var G__26920 = cljs.core.next(seq__26013_26913__$1);
var G__26921 = null;
var G__26922 = (0);
var G__26923 = (0);
seq__26013_26903 = G__26920;
chunk__26014_26904 = G__26921;
count__26015_26905 = G__26922;
i__26016_26906 = G__26923;
continue;
}
} else {
}
}
break;
}

var seq__26017_26924 = cljs.core.seq(pmasks);
var chunk__26018_26925 = null;
var count__26019_26926 = (0);
var i__26020_26927 = (0);
while(true){
if((i__26020_26927 < count__26019_26926)){
var vec__26027_26928 = chunk__26018_26925.cljs$core$IIndexed$_nth$arity$2(null,i__26020_26927);
var pno_26929 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26027_26928,(0),null);
var pmask_26930 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26027_26928,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26929,"$ = ",pmask_26930,";");


var G__26931 = seq__26017_26924;
var G__26932 = chunk__26018_26925;
var G__26933 = count__26019_26926;
var G__26934 = (i__26020_26927 + (1));
seq__26017_26924 = G__26931;
chunk__26018_26925 = G__26932;
count__26019_26926 = G__26933;
i__26020_26927 = G__26934;
continue;
} else {
var temp__5825__auto___26935 = cljs.core.seq(seq__26017_26924);
if(temp__5825__auto___26935){
var seq__26017_26936__$1 = temp__5825__auto___26935;
if(cljs.core.chunked_seq_QMARK_(seq__26017_26936__$1)){
var c__5694__auto___26937 = cljs.core.chunk_first(seq__26017_26936__$1);
var G__26938 = cljs.core.chunk_rest(seq__26017_26936__$1);
var G__26939 = c__5694__auto___26937;
var G__26940 = cljs.core.count(c__5694__auto___26937);
var G__26941 = (0);
seq__26017_26924 = G__26938;
chunk__26018_26925 = G__26939;
count__26019_26926 = G__26940;
i__26020_26927 = G__26941;
continue;
} else {
var vec__26031_26942 = cljs.core.first(seq__26017_26936__$1);
var pno_26943 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26031_26942,(0),null);
var pmask_26944 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26031_26942,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26943,"$ = ",pmask_26944,";");


var G__26945 = cljs.core.next(seq__26017_26936__$1);
var G__26946 = null;
var G__26947 = (0);
var G__26948 = (0);
seq__26017_26924 = G__26945;
chunk__26018_26925 = G__26946;
count__26019_26926 = G__26947;
i__26020_26927 = G__26948;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26034){
var map__26035 = p__26034;
var map__26035__$1 = cljs.core.__destructure_map(map__26035);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26036_26949 = cljs.core.seq(protocols);
var chunk__26037_26950 = null;
var count__26038_26951 = (0);
var i__26039_26952 = (0);
while(true){
if((i__26039_26952 < count__26038_26951)){
var protocol_26953 = chunk__26037_26950.cljs$core$IIndexed$_nth$arity$2(null,i__26039_26952);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26953))),"}");


var G__26954 = seq__26036_26949;
var G__26955 = chunk__26037_26950;
var G__26956 = count__26038_26951;
var G__26957 = (i__26039_26952 + (1));
seq__26036_26949 = G__26954;
chunk__26037_26950 = G__26955;
count__26038_26951 = G__26956;
i__26039_26952 = G__26957;
continue;
} else {
var temp__5825__auto___26958 = cljs.core.seq(seq__26036_26949);
if(temp__5825__auto___26958){
var seq__26036_26959__$1 = temp__5825__auto___26958;
if(cljs.core.chunked_seq_QMARK_(seq__26036_26959__$1)){
var c__5694__auto___26960 = cljs.core.chunk_first(seq__26036_26959__$1);
var G__26961 = cljs.core.chunk_rest(seq__26036_26959__$1);
var G__26962 = c__5694__auto___26960;
var G__26963 = cljs.core.count(c__5694__auto___26960);
var G__26964 = (0);
seq__26036_26949 = G__26961;
chunk__26037_26950 = G__26962;
count__26038_26951 = G__26963;
i__26039_26952 = G__26964;
continue;
} else {
var protocol_26965 = cljs.core.first(seq__26036_26959__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26965))),"}");


var G__26966 = cljs.core.next(seq__26036_26959__$1);
var G__26967 = null;
var G__26968 = (0);
var G__26969 = (0);
seq__26036_26949 = G__26966;
chunk__26037_26950 = G__26967;
count__26038_26951 = G__26968;
i__26039_26952 = G__26969;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26040_26970 = cljs.core.seq(fields__$1);
var chunk__26041_26971 = null;
var count__26042_26972 = (0);
var i__26043_26973 = (0);
while(true){
if((i__26043_26973 < count__26042_26972)){
var fld_26974 = chunk__26041_26971.cljs$core$IIndexed$_nth$arity$2(null,i__26043_26973);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26974," = ",fld_26974,";");


var G__26975 = seq__26040_26970;
var G__26976 = chunk__26041_26971;
var G__26977 = count__26042_26972;
var G__26978 = (i__26043_26973 + (1));
seq__26040_26970 = G__26975;
chunk__26041_26971 = G__26976;
count__26042_26972 = G__26977;
i__26043_26973 = G__26978;
continue;
} else {
var temp__5825__auto___26979 = cljs.core.seq(seq__26040_26970);
if(temp__5825__auto___26979){
var seq__26040_26981__$1 = temp__5825__auto___26979;
if(cljs.core.chunked_seq_QMARK_(seq__26040_26981__$1)){
var c__5694__auto___26982 = cljs.core.chunk_first(seq__26040_26981__$1);
var G__26983 = cljs.core.chunk_rest(seq__26040_26981__$1);
var G__26984 = c__5694__auto___26982;
var G__26985 = cljs.core.count(c__5694__auto___26982);
var G__26986 = (0);
seq__26040_26970 = G__26983;
chunk__26041_26971 = G__26984;
count__26042_26972 = G__26985;
i__26043_26973 = G__26986;
continue;
} else {
var fld_26988 = cljs.core.first(seq__26040_26981__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26988," = ",fld_26988,";");


var G__26989 = cljs.core.next(seq__26040_26981__$1);
var G__26990 = null;
var G__26991 = (0);
var G__26992 = (0);
seq__26040_26970 = G__26989;
chunk__26041_26971 = G__26990;
count__26042_26972 = G__26991;
i__26043_26973 = G__26992;
continue;
}
} else {
}
}
break;
}

var seq__26044_26994 = cljs.core.seq(pmasks);
var chunk__26045_26995 = null;
var count__26046_26996 = (0);
var i__26047_26997 = (0);
while(true){
if((i__26047_26997 < count__26046_26996)){
var vec__26054_26998 = chunk__26045_26995.cljs$core$IIndexed$_nth$arity$2(null,i__26047_26997);
var pno_26999 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26054_26998,(0),null);
var pmask_27000 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26054_26998,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26999,"$ = ",pmask_27000,";");


var G__27001 = seq__26044_26994;
var G__27002 = chunk__26045_26995;
var G__27003 = count__26046_26996;
var G__27004 = (i__26047_26997 + (1));
seq__26044_26994 = G__27001;
chunk__26045_26995 = G__27002;
count__26046_26996 = G__27003;
i__26047_26997 = G__27004;
continue;
} else {
var temp__5825__auto___27005 = cljs.core.seq(seq__26044_26994);
if(temp__5825__auto___27005){
var seq__26044_27006__$1 = temp__5825__auto___27005;
if(cljs.core.chunked_seq_QMARK_(seq__26044_27006__$1)){
var c__5694__auto___27007 = cljs.core.chunk_first(seq__26044_27006__$1);
var G__27008 = cljs.core.chunk_rest(seq__26044_27006__$1);
var G__27009 = c__5694__auto___27007;
var G__27010 = cljs.core.count(c__5694__auto___27007);
var G__27011 = (0);
seq__26044_26994 = G__27008;
chunk__26045_26995 = G__27009;
count__26046_26996 = G__27010;
i__26047_26997 = G__27011;
continue;
} else {
var vec__26057_27012 = cljs.core.first(seq__26044_27006__$1);
var pno_27013 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26057_27012,(0),null);
var pmask_27014 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26057_27012,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27013,"$ = ",pmask_27014,";");


var G__27015 = cljs.core.next(seq__26044_27006__$1);
var G__27016 = null;
var G__27017 = (0);
var G__27018 = (0);
seq__26044_26994 = G__27015;
chunk__26045_26995 = G__27016;
count__26046_26996 = G__27017;
i__26047_26997 = G__27018;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26060){
var map__26061 = p__26060;
var map__26061__$1 = cljs.core.__destructure_map(map__26061);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26063){
var map__26064 = p__26063;
var map__26064__$1 = cljs.core.__destructure_map(map__26064);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26064__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26064__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26064__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26064__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26064__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26069 = cljs.core.seq(table);
var chunk__26070 = null;
var count__26071 = (0);
var i__26072 = (0);
while(true){
if((i__26072 < count__26071)){
var vec__26079 = chunk__26070.cljs$core$IIndexed$_nth$arity$2(null,i__26072);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26079,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26079,(1),null);
var ns_27021 = cljs.core.namespace(sym);
var name_27022 = cljs.core.name(sym);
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


var G__27024 = seq__26069;
var G__27025 = chunk__26070;
var G__27026 = count__26071;
var G__27027 = (i__26072 + (1));
seq__26069 = G__27024;
chunk__26070 = G__27025;
count__26071 = G__27026;
i__26072 = G__27027;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26069);
if(temp__5825__auto__){
var seq__26069__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26069__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26069__$1);
var G__27028 = cljs.core.chunk_rest(seq__26069__$1);
var G__27029 = c__5694__auto__;
var G__27030 = cljs.core.count(c__5694__auto__);
var G__27031 = (0);
seq__26069 = G__27028;
chunk__26070 = G__27029;
count__26071 = G__27030;
i__26072 = G__27031;
continue;
} else {
var vec__26082 = cljs.core.first(seq__26069__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26082,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26082,(1),null);
var ns_27032 = cljs.core.namespace(sym);
var name_27033 = cljs.core.name(sym);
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


var G__27034 = cljs.core.next(seq__26069__$1);
var G__27035 = null;
var G__27036 = (0);
var G__27037 = (0);
seq__26069 = G__27034;
chunk__26070 = G__27035;
count__26071 = G__27036;
i__26072 = G__27037;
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
var G__26086 = arguments.length;
switch (G__26086) {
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
var vec__26087_27040 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27039);
var top_27041 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26087_27040,(0),null);
var prefix_SINGLEQUOTE__27042 = vec__26087_27040;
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

