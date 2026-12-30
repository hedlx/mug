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
var map__25112 = s;
var map__25112__$1 = cljs.core.__destructure_map(map__25112);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25112__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25112__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25115 = info;
var map__25120 = G__25115;
var map__25120__$1 = cljs.core.__destructure_map(map__25120);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25120__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25115__$1 = G__25115;
while(true){
var d__$2 = d__$1;
var map__25145 = G__25115__$1;
var map__25145__$1 = cljs.core.__destructure_map(map__25145);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25145__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26133 = (d__$2 + (1));
var G__26134 = shadow__$1;
d__$1 = G__26133;
G__25115__$1 = G__26134;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25167){
var map__25168 = p__25167;
var map__25168__$1 = cljs.core.__destructure_map(map__25168);
var name_var = map__25168__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25168__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25168__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25169 = info;
var map__25169__$1 = cljs.core.__destructure_map(map__25169);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25169__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25169__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25170 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25170) : cljs.compiler.munge.call(null,G__25170));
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
var G__25175 = arguments.length;
switch (G__25175) {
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
var G__25180 = cp;
switch (G__25180) {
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
var seq__25184_26138 = cljs.core.seq(s);
var chunk__25185_26139 = null;
var count__25186_26140 = (0);
var i__25187_26141 = (0);
while(true){
if((i__25187_26141 < count__25186_26140)){
var c_26142 = chunk__25185_26139.cljs$core$IIndexed$_nth$arity$2(null,i__25187_26141);
sb.append(cljs.compiler.escape_char(c_26142));


var G__26143 = seq__25184_26138;
var G__26144 = chunk__25185_26139;
var G__26145 = count__25186_26140;
var G__26146 = (i__25187_26141 + (1));
seq__25184_26138 = G__26143;
chunk__25185_26139 = G__26144;
count__25186_26140 = G__26145;
i__25187_26141 = G__26146;
continue;
} else {
var temp__5825__auto___26147 = cljs.core.seq(seq__25184_26138);
if(temp__5825__auto___26147){
var seq__25184_26148__$1 = temp__5825__auto___26147;
if(cljs.core.chunked_seq_QMARK_(seq__25184_26148__$1)){
var c__5694__auto___26149 = cljs.core.chunk_first(seq__25184_26148__$1);
var G__26150 = cljs.core.chunk_rest(seq__25184_26148__$1);
var G__26151 = c__5694__auto___26149;
var G__26152 = cljs.core.count(c__5694__auto___26149);
var G__26153 = (0);
seq__25184_26138 = G__26150;
chunk__25185_26139 = G__26151;
count__25186_26140 = G__26152;
i__25187_26141 = G__26153;
continue;
} else {
var c_26154 = cljs.core.first(seq__25184_26148__$1);
sb.append(cljs.compiler.escape_char(c_26154));


var G__26155 = cljs.core.next(seq__25184_26148__$1);
var G__26156 = null;
var G__26157 = (0);
var G__26158 = (0);
seq__25184_26138 = G__26155;
chunk__25185_26139 = G__26156;
count__25186_26140 = G__26157;
i__25187_26141 = G__26158;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25194 = cljs.core.get_global_hierarchy;
return (fexpr__25194.cljs$core$IFn$_invoke$arity$0 ? fexpr__25194.cljs$core$IFn$_invoke$arity$0() : fexpr__25194.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25198_26159 = ast;
var map__25198_26160__$1 = cljs.core.__destructure_map(map__25198_26159);
var env_26161 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25198_26160__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26161))){
var map__25199_26162 = env_26161;
var map__25199_26163__$1 = cljs.core.__destructure_map(map__25199_26162);
var line_26164 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25199_26163__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26165 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25199_26163__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25200 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25203 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25202 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25202.cljs$core$IFn$_invoke$arity$1 ? fexpr__25202.cljs$core$IFn$_invoke$arity$1(G__25203) : fexpr__25202.call(null,G__25203));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25200,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25200;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26164 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26165)?(column_26165 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25218 = arguments.length;
switch (G__25218) {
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
var len__5897__auto___26167 = arguments.length;
var i__5898__auto___26168 = (0);
while(true){
if((i__5898__auto___26168 < len__5897__auto___26167)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26168]));

var G__26169 = (i__5898__auto___26168 + (1));
i__5898__auto___26168 = G__26169;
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
var s_26171 = (function (){var G__25223 = a;
if((!(typeof a === 'string'))){
return G__25223.toString();
} else {
return G__25223;
}
})();
var temp__5829__auto___26172 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26172 == null)){
} else {
var sm_data_26173 = temp__5829__auto___26172;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26173,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25207_SHARP_){
return (p1__25207_SHARP_ + s_26171.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26171], 0));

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

var seq__25239 = cljs.core.seq(xs);
var chunk__25240 = null;
var count__25241 = (0);
var i__25242 = (0);
while(true){
if((i__25242 < count__25241)){
var x = chunk__25240.cljs$core$IIndexed$_nth$arity$2(null,i__25242);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26178 = seq__25239;
var G__26179 = chunk__25240;
var G__26180 = count__25241;
var G__26181 = (i__25242 + (1));
seq__25239 = G__26178;
chunk__25240 = G__26179;
count__25241 = G__26180;
i__25242 = G__26181;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25239);
if(temp__5825__auto__){
var seq__25239__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25239__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25239__$1);
var G__26182 = cljs.core.chunk_rest(seq__25239__$1);
var G__26183 = c__5694__auto__;
var G__26184 = cljs.core.count(c__5694__auto__);
var G__26185 = (0);
seq__25239 = G__26182;
chunk__25240 = G__26183;
count__25241 = G__26184;
i__25242 = G__26185;
continue;
} else {
var x = cljs.core.first(seq__25239__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26186 = cljs.core.next(seq__25239__$1);
var G__26187 = null;
var G__26188 = (0);
var G__26189 = (0);
seq__25239 = G__26186;
chunk__25240 = G__26187;
count__25241 = G__26188;
i__25242 = G__26189;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25211){
var G__25213 = cljs.core.first(seq25211);
var seq25211__$1 = cljs.core.next(seq25211);
var G__25214 = cljs.core.first(seq25211__$1);
var seq25211__$2 = cljs.core.next(seq25211__$1);
var G__25215 = cljs.core.first(seq25211__$2);
var seq25211__$3 = cljs.core.next(seq25211__$2);
var G__25216 = cljs.core.first(seq25211__$3);
var seq25211__$4 = cljs.core.next(seq25211__$3);
var G__25217 = cljs.core.first(seq25211__$4);
var seq25211__$5 = cljs.core.next(seq25211__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25213,G__25214,G__25215,G__25216,G__25217,seq25211__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25296){
var map__25297 = p__25296;
var map__25297__$1 = cljs.core.__destructure_map(map__25297);
var m = map__25297__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25297__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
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
var len__5897__auto___26191 = arguments.length;
var i__5898__auto___26192 = (0);
while(true){
if((i__5898__auto___26192 < len__5897__auto___26191)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26192]));

var G__26193 = (i__5898__auto___26192 + (1));
i__5898__auto___26192 = G__26193;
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

var seq__25318_26206 = cljs.core.seq(xs);
var chunk__25319_26207 = null;
var count__25320_26208 = (0);
var i__25321_26209 = (0);
while(true){
if((i__25321_26209 < count__25320_26208)){
var x_26210 = chunk__25319_26207.cljs$core$IIndexed$_nth$arity$2(null,i__25321_26209);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26210);


var G__26211 = seq__25318_26206;
var G__26212 = chunk__25319_26207;
var G__26213 = count__25320_26208;
var G__26214 = (i__25321_26209 + (1));
seq__25318_26206 = G__26211;
chunk__25319_26207 = G__26212;
count__25320_26208 = G__26213;
i__25321_26209 = G__26214;
continue;
} else {
var temp__5825__auto___26215 = cljs.core.seq(seq__25318_26206);
if(temp__5825__auto___26215){
var seq__25318_26216__$1 = temp__5825__auto___26215;
if(cljs.core.chunked_seq_QMARK_(seq__25318_26216__$1)){
var c__5694__auto___26217 = cljs.core.chunk_first(seq__25318_26216__$1);
var G__26218 = cljs.core.chunk_rest(seq__25318_26216__$1);
var G__26219 = c__5694__auto___26217;
var G__26220 = cljs.core.count(c__5694__auto___26217);
var G__26221 = (0);
seq__25318_26206 = G__26218;
chunk__25319_26207 = G__26219;
count__25320_26208 = G__26220;
i__25321_26209 = G__26221;
continue;
} else {
var x_26222 = cljs.core.first(seq__25318_26216__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26222);


var G__26223 = cljs.core.next(seq__25318_26216__$1);
var G__26224 = null;
var G__26225 = (0);
var G__26226 = (0);
seq__25318_26206 = G__26223;
chunk__25319_26207 = G__26224;
count__25320_26208 = G__26225;
i__25321_26209 = G__26226;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25300){
var G__25302 = cljs.core.first(seq25300);
var seq25300__$1 = cljs.core.next(seq25300);
var G__25303 = cljs.core.first(seq25300__$1);
var seq25300__$2 = cljs.core.next(seq25300__$1);
var G__25304 = cljs.core.first(seq25300__$2);
var seq25300__$3 = cljs.core.next(seq25300__$2);
var G__25305 = cljs.core.first(seq25300__$3);
var seq25300__$4 = cljs.core.next(seq25300__$3);
var G__25306 = cljs.core.first(seq25300__$4);
var seq25300__$5 = cljs.core.next(seq25300__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25302,G__25303,G__25304,G__25305,G__25306,seq25300__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25328_26227 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25329_26228 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25330_26229 = true;
var _STAR_print_fn_STAR__temp_val__25331_26230 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25330_26229);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25331_26230);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25329_26228);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25328_26227);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25333 = cljs.core.get_global_hierarchy;
return (fexpr__25333.cljs$core$IFn$_invoke$arity$0 ? fexpr__25333.cljs$core$IFn$_invoke$arity$0() : fexpr__25333.call(null));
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
var vec__25341 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25341,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25341,(1),null);
var G__25345 = ns;
var G__25346 = name;
var G__25347 = (function (){
var G__25348 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25348) : cljs.compiler.emit_constant.call(null,G__25348));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25345,G__25346,G__25347) : cljs.compiler.emit_record_value.call(null,G__25345,G__25346,G__25347));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25349 = cljs.core.keys(x);
var G__25350 = cljs.core.vals(x);
var G__25351 = cljs.compiler.emit_constants_comma_sep;
var G__25352 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25349,G__25350,G__25351,G__25352) : cljs.compiler.emit_map.call(null,G__25349,G__25350,G__25351,G__25352));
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
var G__25354 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25355 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25354,G__25355) : cljs.compiler.emit_with_meta.call(null,G__25354,G__25355));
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
var vec__25365 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25365,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25365,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25365,(2),null);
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
var G__25372 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25372) : x.call(null,G__25372));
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
var G__25374 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25374) : x.call(null,G__25374));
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
var G__25382 = items;
var G__25383 = (function (p1__25380_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25380_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25382,G__25383) : cljs.compiler.emit_js_object.call(null,G__25382,G__25383));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25389){
var map__25390 = p__25389;
var map__25390__$1 = cljs.core.__destructure_map(map__25390);
var ast = map__25390__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25390__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25390__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25390__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25391 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25391__$1 = cljs.core.__destructure_map(map__25391);
var cenv = map__25391__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25391__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25392 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25393 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25393) : cljs.compiler.es5_GT__EQ_.call(null,G__25393));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25392,cljs.analyzer.es5_allowed);
} else {
return G__25392;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25397 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25397,reserved);
} else {
return G__25397;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25398_26250 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25398_26251__$1 = (((G__25398_26250 instanceof cljs.core.Keyword))?G__25398_26250.fqn:null);
switch (G__25398_26251__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25406){
var map__25407 = p__25406;
var map__25407__$1 = cljs.core.__destructure_map(map__25407);
var arg = map__25407__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25407__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25407__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25407__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25407__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25408 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25408__$1 = cljs.core.__destructure_map(map__25408);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25408__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25421){
var map__25422 = p__25421;
var map__25422__$1 = cljs.core.__destructure_map(map__25422);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25422__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25422__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25422__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25427_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25427_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25428 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25428) : comma_sep.call(null,G__25428));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25429 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25429) : comma_sep.call(null,G__25429));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25430 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25430) : comma_sep.call(null,G__25430));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25432){
var map__25433 = p__25432;
var map__25433__$1 = cljs.core.__destructure_map(map__25433);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25433__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25433__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25433__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25433__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26267 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25431_SHARP_){
return ((typeof p1__25431_SHARP_ === 'string') || ((p1__25431_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26267)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26267),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25435){
var map__25436 = p__25435;
var map__25436__$1 = cljs.core.__destructure_map(map__25436);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25436__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25436__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25437_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25437_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25442 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25442) : comma_sep.call(null,G__25442));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25443){
var map__25444 = p__25443;
var map__25444__$1 = cljs.core.__destructure_map(map__25444);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25444__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25444__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26276 = cljs.core.seq(items);
if(temp__5825__auto___26276){
var items_26277__$1 = temp__5825__auto___26276;
var vec__25445_26278 = items_26277__$1;
var seq__25446_26279 = cljs.core.seq(vec__25445_26278);
var first__25447_26280 = cljs.core.first(seq__25446_26279);
var seq__25446_26281__$1 = cljs.core.next(seq__25446_26279);
var vec__25448_26282 = first__25447_26280;
var k_26283 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25448_26282,(0),null);
var v_26284 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25448_26282,(1),null);
var r_26285 = seq__25446_26281__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26283),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26284) : emit_js_object_val.call(null,v_26284)));

var seq__25451_26286 = cljs.core.seq(r_26285);
var chunk__25452_26287 = null;
var count__25453_26288 = (0);
var i__25454_26289 = (0);
while(true){
if((i__25454_26289 < count__25453_26288)){
var vec__25461_26290 = chunk__25452_26287.cljs$core$IIndexed$_nth$arity$2(null,i__25454_26289);
var k_26291__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25461_26290,(0),null);
var v_26292__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25461_26290,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26291__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26292__$1) : emit_js_object_val.call(null,v_26292__$1)));


var G__26293 = seq__25451_26286;
var G__26294 = chunk__25452_26287;
var G__26295 = count__25453_26288;
var G__26296 = (i__25454_26289 + (1));
seq__25451_26286 = G__26293;
chunk__25452_26287 = G__26294;
count__25453_26288 = G__26295;
i__25454_26289 = G__26296;
continue;
} else {
var temp__5825__auto___26297__$1 = cljs.core.seq(seq__25451_26286);
if(temp__5825__auto___26297__$1){
var seq__25451_26298__$1 = temp__5825__auto___26297__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25451_26298__$1)){
var c__5694__auto___26299 = cljs.core.chunk_first(seq__25451_26298__$1);
var G__26300 = cljs.core.chunk_rest(seq__25451_26298__$1);
var G__26301 = c__5694__auto___26299;
var G__26302 = cljs.core.count(c__5694__auto___26299);
var G__26303 = (0);
seq__25451_26286 = G__26300;
chunk__25452_26287 = G__26301;
count__25453_26288 = G__26302;
i__25454_26289 = G__26303;
continue;
} else {
var vec__25465_26304 = cljs.core.first(seq__25451_26298__$1);
var k_26305__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26304,(0),null);
var v_26306__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25465_26304,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26305__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26306__$1) : emit_js_object_val.call(null,v_26306__$1)));


var G__26307 = cljs.core.next(seq__25451_26298__$1);
var G__26308 = null;
var G__26309 = (0);
var G__26310 = (0);
seq__25451_26286 = G__26307;
chunk__25452_26287 = G__26308;
count__25453_26288 = G__26309;
i__25454_26289 = G__26310;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25469){
var map__25470 = p__25469;
var map__25470__$1 = cljs.core.__destructure_map(map__25470);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25470__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25470__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25470__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25471){
var map__25472 = p__25471;
var map__25472__$1 = cljs.core.__destructure_map(map__25472);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25472__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25472__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25475){
var map__25476 = p__25475;
var map__25476__$1 = cljs.core.__destructure_map(map__25476);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25476__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25477){
var map__25478 = p__25477;
var map__25478__$1 = cljs.core.__destructure_map(map__25478);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25478__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25478__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25479 = cljs.analyzer.unwrap_quote(expr);
var map__25479__$1 = cljs.core.__destructure_map(map__25479);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25479__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25479__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25479__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25491 = cljs.analyzer.unwrap_quote(expr);
var map__25491__$1 = cljs.core.__destructure_map(map__25491);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25491__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25491__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25491__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25499 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25498 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25498.cljs$core$IFn$_invoke$arity$1 ? fexpr__25498.cljs$core$IFn$_invoke$arity$1(G__25499) : fexpr__25498.call(null,G__25499));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25500){
var map__25501 = p__25500;
var map__25501__$1 = cljs.core.__destructure_map(map__25501);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25501__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25501__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25501__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25501__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25501__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25516){
var map__25517 = p__25516;
var map__25517__$1 = cljs.core.__destructure_map(map__25517);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25518){
var map__25519 = p__25518;
var map__25519__$1 = cljs.core.__destructure_map(map__25519);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25519__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25520){
var map__25521 = p__25520;
var map__25521__$1 = cljs.core.__destructure_map(map__25521);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25521__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25521__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25521__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25521__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25522_26314 = cljs.core.seq(nodes);
var chunk__25523_26315 = null;
var count__25524_26316 = (0);
var i__25525_26317 = (0);
while(true){
if((i__25525_26317 < count__25524_26316)){
var map__25544_26321 = chunk__25523_26315.cljs$core$IIndexed$_nth$arity$2(null,i__25525_26317);
var map__25544_26322__$1 = cljs.core.__destructure_map(map__25544_26321);
var ts_26323 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25544_26322__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25545_26324 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25544_26322__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25545_26325__$1 = cljs.core.__destructure_map(map__25545_26324);
var then_26326 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545_26325__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25546_26327 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26323));
var chunk__25547_26328 = null;
var count__25548_26329 = (0);
var i__25549_26330 = (0);
while(true){
if((i__25549_26330 < count__25548_26329)){
var test_26331 = chunk__25547_26328.cljs$core$IIndexed$_nth$arity$2(null,i__25549_26330);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26331,":");


var G__26332 = seq__25546_26327;
var G__26333 = chunk__25547_26328;
var G__26334 = count__25548_26329;
var G__26335 = (i__25549_26330 + (1));
seq__25546_26327 = G__26332;
chunk__25547_26328 = G__26333;
count__25548_26329 = G__26334;
i__25549_26330 = G__26335;
continue;
} else {
var temp__5825__auto___26336 = cljs.core.seq(seq__25546_26327);
if(temp__5825__auto___26336){
var seq__25546_26337__$1 = temp__5825__auto___26336;
if(cljs.core.chunked_seq_QMARK_(seq__25546_26337__$1)){
var c__5694__auto___26338 = cljs.core.chunk_first(seq__25546_26337__$1);
var G__26339 = cljs.core.chunk_rest(seq__25546_26337__$1);
var G__26340 = c__5694__auto___26338;
var G__26341 = cljs.core.count(c__5694__auto___26338);
var G__26342 = (0);
seq__25546_26327 = G__26339;
chunk__25547_26328 = G__26340;
count__25548_26329 = G__26341;
i__25549_26330 = G__26342;
continue;
} else {
var test_26343 = cljs.core.first(seq__25546_26337__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26343,":");


var G__26344 = cljs.core.next(seq__25546_26337__$1);
var G__26345 = null;
var G__26346 = (0);
var G__26347 = (0);
seq__25546_26327 = G__26344;
chunk__25547_26328 = G__26345;
count__25548_26329 = G__26346;
i__25549_26330 = G__26347;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26326);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26326);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26348 = seq__25522_26314;
var G__26349 = chunk__25523_26315;
var G__26350 = count__25524_26316;
var G__26351 = (i__25525_26317 + (1));
seq__25522_26314 = G__26348;
chunk__25523_26315 = G__26349;
count__25524_26316 = G__26350;
i__25525_26317 = G__26351;
continue;
} else {
var temp__5825__auto___26352 = cljs.core.seq(seq__25522_26314);
if(temp__5825__auto___26352){
var seq__25522_26353__$1 = temp__5825__auto___26352;
if(cljs.core.chunked_seq_QMARK_(seq__25522_26353__$1)){
var c__5694__auto___26354 = cljs.core.chunk_first(seq__25522_26353__$1);
var G__26355 = cljs.core.chunk_rest(seq__25522_26353__$1);
var G__26356 = c__5694__auto___26354;
var G__26357 = cljs.core.count(c__5694__auto___26354);
var G__26358 = (0);
seq__25522_26314 = G__26355;
chunk__25523_26315 = G__26356;
count__25524_26316 = G__26357;
i__25525_26317 = G__26358;
continue;
} else {
var map__25554_26359 = cljs.core.first(seq__25522_26353__$1);
var map__25554_26360__$1 = cljs.core.__destructure_map(map__25554_26359);
var ts_26361 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25554_26360__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25555_26362 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25554_26360__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25555_26363__$1 = cljs.core.__destructure_map(map__25555_26362);
var then_26364 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25555_26363__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25556_26365 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26361));
var chunk__25557_26366 = null;
var count__25558_26367 = (0);
var i__25559_26368 = (0);
while(true){
if((i__25559_26368 < count__25558_26367)){
var test_26369 = chunk__25557_26366.cljs$core$IIndexed$_nth$arity$2(null,i__25559_26368);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26369,":");


var G__26370 = seq__25556_26365;
var G__26371 = chunk__25557_26366;
var G__26372 = count__25558_26367;
var G__26373 = (i__25559_26368 + (1));
seq__25556_26365 = G__26370;
chunk__25557_26366 = G__26371;
count__25558_26367 = G__26372;
i__25559_26368 = G__26373;
continue;
} else {
var temp__5825__auto___26374__$1 = cljs.core.seq(seq__25556_26365);
if(temp__5825__auto___26374__$1){
var seq__25556_26375__$1 = temp__5825__auto___26374__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25556_26375__$1)){
var c__5694__auto___26376 = cljs.core.chunk_first(seq__25556_26375__$1);
var G__26377 = cljs.core.chunk_rest(seq__25556_26375__$1);
var G__26378 = c__5694__auto___26376;
var G__26379 = cljs.core.count(c__5694__auto___26376);
var G__26380 = (0);
seq__25556_26365 = G__26377;
chunk__25557_26366 = G__26378;
count__25558_26367 = G__26379;
i__25559_26368 = G__26380;
continue;
} else {
var test_26381 = cljs.core.first(seq__25556_26375__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26381,":");


var G__26382 = cljs.core.next(seq__25556_26375__$1);
var G__26383 = null;
var G__26384 = (0);
var G__26385 = (0);
seq__25556_26365 = G__26382;
chunk__25557_26366 = G__26383;
count__25558_26367 = G__26384;
i__25559_26368 = G__26385;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26364);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26364);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26386 = cljs.core.next(seq__25522_26353__$1);
var G__26387 = null;
var G__26388 = (0);
var G__26389 = (0);
seq__25522_26314 = G__26386;
chunk__25523_26315 = G__26387;
count__25524_26316 = G__26388;
i__25525_26317 = G__26389;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25561){
var map__25562 = p__25561;
var map__25562__$1 = cljs.core.__destructure_map(map__25562);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25562__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25562__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25567 = env;
var G__25568 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25567,G__25568) : cljs.compiler.resolve_type.call(null,G__25567,G__25568));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25570 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25570,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25570,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25565_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25565_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25565_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25575 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25575)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25575;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25576 = env;
var G__25577 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25576,G__25577) : cljs.compiler.resolve_type.call(null,G__25576,G__25577));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25578_SHARP_){
return cljs.compiler.resolve_type(env,p1__25578_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25579 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25580 = cljs.core.seq(vec__25579);
var first__25581 = cljs.core.first(seq__25580);
var seq__25580__$1 = cljs.core.next(seq__25580);
var p = first__25581;
var first__25581__$1 = cljs.core.first(seq__25580__$1);
var seq__25580__$2 = cljs.core.next(seq__25580__$1);
var ts = first__25581__$1;
var first__25581__$2 = cljs.core.first(seq__25580__$2);
var seq__25580__$3 = cljs.core.next(seq__25580__$2);
var n = first__25581__$2;
var xs = seq__25580__$3;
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
var vec__25582 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25583 = cljs.core.seq(vec__25582);
var first__25584 = cljs.core.first(seq__25583);
var seq__25583__$1 = cljs.core.next(seq__25583);
var p = first__25584;
var first__25584__$1 = cljs.core.first(seq__25583__$1);
var seq__25583__$2 = cljs.core.next(seq__25583__$1);
var ts = first__25584__$1;
var xs = seq__25583__$2;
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
var G__25587 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25586 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25586.cljs$core$IFn$_invoke$arity$1 ? fexpr__25586.cljs$core$IFn$_invoke$arity$1(G__25587) : fexpr__25586.call(null,G__25587));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25593 = arguments.length;
switch (G__25593) {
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
var vec__25605 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25588_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25588_SHARP_);
} else {
return p1__25588_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25606 = cljs.core.seq(vec__25605);
var first__25607 = cljs.core.first(seq__25606);
var seq__25606__$1 = cljs.core.next(seq__25606);
var x = first__25607;
var ys = seq__25606__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25608 = cljs.core.seq(ys);
var chunk__25609 = null;
var count__25610 = (0);
var i__25611 = (0);
while(true){
if((i__25611 < count__25610)){
var next_line = chunk__25609.cljs$core$IIndexed$_nth$arity$2(null,i__25611);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26404 = seq__25608;
var G__26405 = chunk__25609;
var G__26406 = count__25610;
var G__26407 = (i__25611 + (1));
seq__25608 = G__26404;
chunk__25609 = G__26405;
count__25610 = G__26406;
i__25611 = G__26407;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25608);
if(temp__5825__auto__){
var seq__25608__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25608__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25608__$1);
var G__26408 = cljs.core.chunk_rest(seq__25608__$1);
var G__26409 = c__5694__auto__;
var G__26410 = cljs.core.count(c__5694__auto__);
var G__26411 = (0);
seq__25608 = G__26408;
chunk__25609 = G__26409;
count__25610 = G__26410;
i__25611 = G__26411;
continue;
} else {
var next_line = cljs.core.first(seq__25608__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26412 = cljs.core.next(seq__25608__$1);
var G__26413 = null;
var G__26414 = (0);
var G__26415 = (0);
seq__25608 = G__26412;
chunk__25609 = G__26413;
count__25610 = G__26414;
i__25611 = G__26415;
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

var seq__25617_26416 = cljs.core.seq(docs__$2);
var chunk__25618_26417 = null;
var count__25619_26418 = (0);
var i__25620_26419 = (0);
while(true){
if((i__25620_26419 < count__25619_26418)){
var e_26421 = chunk__25618_26417.cljs$core$IIndexed$_nth$arity$2(null,i__25620_26419);
if(cljs.core.truth_(e_26421)){
print_comment_lines(e_26421);
} else {
}


var G__26423 = seq__25617_26416;
var G__26424 = chunk__25618_26417;
var G__26425 = count__25619_26418;
var G__26426 = (i__25620_26419 + (1));
seq__25617_26416 = G__26423;
chunk__25618_26417 = G__26424;
count__25619_26418 = G__26425;
i__25620_26419 = G__26426;
continue;
} else {
var temp__5825__auto___26427 = cljs.core.seq(seq__25617_26416);
if(temp__5825__auto___26427){
var seq__25617_26428__$1 = temp__5825__auto___26427;
if(cljs.core.chunked_seq_QMARK_(seq__25617_26428__$1)){
var c__5694__auto___26429 = cljs.core.chunk_first(seq__25617_26428__$1);
var G__26430 = cljs.core.chunk_rest(seq__25617_26428__$1);
var G__26431 = c__5694__auto___26429;
var G__26432 = cljs.core.count(c__5694__auto___26429);
var G__26433 = (0);
seq__25617_26416 = G__26430;
chunk__25618_26417 = G__26431;
count__25619_26418 = G__26432;
i__25620_26419 = G__26433;
continue;
} else {
var e_26434 = cljs.core.first(seq__25617_26428__$1);
if(cljs.core.truth_(e_26434)){
print_comment_lines(e_26434);
} else {
}


var G__26435 = cljs.core.next(seq__25617_26428__$1);
var G__26436 = null;
var G__26437 = (0);
var G__26438 = (0);
seq__25617_26416 = G__26435;
chunk__25618_26417 = G__26436;
count__25619_26418 = G__26437;
i__25620_26419 = G__26438;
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
var and__5160__auto__ = cljs.core.some((function (p1__25622_SHARP_){
return goog.string.startsWith(p1__25622_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25624){
var map__25625 = p__25624;
var map__25625__$1 = cljs.core.__destructure_map(map__25625);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25625__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25632){
var map__25633 = p__25632;
var map__25633__$1 = cljs.core.__destructure_map(map__25633);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25633__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25633__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25633__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25635_26444 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25636_26445 = null;
var count__25637_26446 = (0);
var i__25638_26447 = (0);
while(true){
if((i__25638_26447 < count__25637_26446)){
var vec__25648_26448 = chunk__25636_26445.cljs$core$IIndexed$_nth$arity$2(null,i__25638_26447);
var i_26449 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25648_26448,(0),null);
var param_26450 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25648_26448,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26450);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26455 = seq__25635_26444;
var G__26456 = chunk__25636_26445;
var G__26457 = count__25637_26446;
var G__26458 = (i__25638_26447 + (1));
seq__25635_26444 = G__26455;
chunk__25636_26445 = G__26456;
count__25637_26446 = G__26457;
i__25638_26447 = G__26458;
continue;
} else {
var temp__5825__auto___26459 = cljs.core.seq(seq__25635_26444);
if(temp__5825__auto___26459){
var seq__25635_26460__$1 = temp__5825__auto___26459;
if(cljs.core.chunked_seq_QMARK_(seq__25635_26460__$1)){
var c__5694__auto___26461 = cljs.core.chunk_first(seq__25635_26460__$1);
var G__26462 = cljs.core.chunk_rest(seq__25635_26460__$1);
var G__26463 = c__5694__auto___26461;
var G__26464 = cljs.core.count(c__5694__auto___26461);
var G__26465 = (0);
seq__25635_26444 = G__26462;
chunk__25636_26445 = G__26463;
count__25637_26446 = G__26464;
i__25638_26447 = G__26465;
continue;
} else {
var vec__25651_26466 = cljs.core.first(seq__25635_26460__$1);
var i_26467 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25651_26466,(0),null);
var param_26468 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25651_26466,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26468);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26469 = cljs.core.next(seq__25635_26460__$1);
var G__26470 = null;
var G__26471 = (0);
var G__26472 = (0);
seq__25635_26444 = G__26469;
chunk__25636_26445 = G__26470;
count__25637_26446 = G__26471;
i__25638_26447 = G__26472;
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

var seq__25654_26473 = cljs.core.seq(params);
var chunk__25655_26474 = null;
var count__25656_26475 = (0);
var i__25657_26476 = (0);
while(true){
if((i__25657_26476 < count__25656_26475)){
var param_26477 = chunk__25655_26474.cljs$core$IIndexed$_nth$arity$2(null,i__25657_26476);
cljs.compiler.emit(param_26477);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26477,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26478 = seq__25654_26473;
var G__26479 = chunk__25655_26474;
var G__26480 = count__25656_26475;
var G__26481 = (i__25657_26476 + (1));
seq__25654_26473 = G__26478;
chunk__25655_26474 = G__26479;
count__25656_26475 = G__26480;
i__25657_26476 = G__26481;
continue;
} else {
var temp__5825__auto___26482 = cljs.core.seq(seq__25654_26473);
if(temp__5825__auto___26482){
var seq__25654_26483__$1 = temp__5825__auto___26482;
if(cljs.core.chunked_seq_QMARK_(seq__25654_26483__$1)){
var c__5694__auto___26484 = cljs.core.chunk_first(seq__25654_26483__$1);
var G__26485 = cljs.core.chunk_rest(seq__25654_26483__$1);
var G__26486 = c__5694__auto___26484;
var G__26487 = cljs.core.count(c__5694__auto___26484);
var G__26488 = (0);
seq__25654_26473 = G__26485;
chunk__25655_26474 = G__26486;
count__25656_26475 = G__26487;
i__25657_26476 = G__26488;
continue;
} else {
var param_26489 = cljs.core.first(seq__25654_26483__$1);
cljs.compiler.emit(param_26489);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26489,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26490 = cljs.core.next(seq__25654_26483__$1);
var G__26491 = null;
var G__26492 = (0);
var G__26493 = (0);
seq__25654_26473 = G__26490;
chunk__25655_26474 = G__26491;
count__25656_26475 = G__26492;
i__25657_26476 = G__26493;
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

var seq__25662_26494 = cljs.core.seq(params);
var chunk__25663_26495 = null;
var count__25664_26496 = (0);
var i__25665_26497 = (0);
while(true){
if((i__25665_26497 < count__25664_26496)){
var param_26498 = chunk__25663_26495.cljs$core$IIndexed$_nth$arity$2(null,i__25665_26497);
cljs.compiler.emit(param_26498);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26498,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26503 = seq__25662_26494;
var G__26504 = chunk__25663_26495;
var G__26505 = count__25664_26496;
var G__26506 = (i__25665_26497 + (1));
seq__25662_26494 = G__26503;
chunk__25663_26495 = G__26504;
count__25664_26496 = G__26505;
i__25665_26497 = G__26506;
continue;
} else {
var temp__5825__auto___26507 = cljs.core.seq(seq__25662_26494);
if(temp__5825__auto___26507){
var seq__25662_26508__$1 = temp__5825__auto___26507;
if(cljs.core.chunked_seq_QMARK_(seq__25662_26508__$1)){
var c__5694__auto___26509 = cljs.core.chunk_first(seq__25662_26508__$1);
var G__26510 = cljs.core.chunk_rest(seq__25662_26508__$1);
var G__26511 = c__5694__auto___26509;
var G__26512 = cljs.core.count(c__5694__auto___26509);
var G__26513 = (0);
seq__25662_26494 = G__26510;
chunk__25663_26495 = G__26511;
count__25664_26496 = G__26512;
i__25665_26497 = G__26513;
continue;
} else {
var param_26514 = cljs.core.first(seq__25662_26508__$1);
cljs.compiler.emit(param_26514);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26514,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26515 = cljs.core.next(seq__25662_26508__$1);
var G__26516 = null;
var G__26517 = (0);
var G__26518 = (0);
seq__25662_26494 = G__26515;
chunk__25663_26495 = G__26516;
count__25664_26496 = G__26517;
i__25665_26497 = G__26518;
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
var seq__25672 = cljs.core.seq(params);
var chunk__25673 = null;
var count__25674 = (0);
var i__25675 = (0);
while(true){
if((i__25675 < count__25674)){
var param = chunk__25673.cljs$core$IIndexed$_nth$arity$2(null,i__25675);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26519 = seq__25672;
var G__26520 = chunk__25673;
var G__26521 = count__25674;
var G__26522 = (i__25675 + (1));
seq__25672 = G__26519;
chunk__25673 = G__26520;
count__25674 = G__26521;
i__25675 = G__26522;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25672);
if(temp__5825__auto__){
var seq__25672__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25672__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25672__$1);
var G__26523 = cljs.core.chunk_rest(seq__25672__$1);
var G__26524 = c__5694__auto__;
var G__26525 = cljs.core.count(c__5694__auto__);
var G__26526 = (0);
seq__25672 = G__26523;
chunk__25673 = G__26524;
count__25674 = G__26525;
i__25675 = G__26526;
continue;
} else {
var param = cljs.core.first(seq__25672__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26527 = cljs.core.next(seq__25672__$1);
var G__26528 = null;
var G__26529 = (0);
var G__26530 = (0);
seq__25672 = G__26527;
chunk__25673 = G__26528;
count__25674 = G__26529;
i__25675 = G__26530;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25681){
var map__25682 = p__25681;
var map__25682__$1 = cljs.core.__destructure_map(map__25682);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25688){
var map__25689 = p__25688;
var map__25689__$1 = cljs.core.__destructure_map(map__25689);
var f = map__25689__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25689__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26539__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26540 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26539__$1);
var delegate_name_26541 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26540)+"__delegate");
var async_26542 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26541," = ",(cljs.core.truth_(async_26542)?"async ":null),"function (");

var seq__25690_26543 = cljs.core.seq(params);
var chunk__25691_26544 = null;
var count__25692_26545 = (0);
var i__25693_26546 = (0);
while(true){
if((i__25693_26546 < count__25692_26545)){
var param_26547 = chunk__25691_26544.cljs$core$IIndexed$_nth$arity$2(null,i__25693_26546);
cljs.compiler.emit(param_26547);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26547,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26548 = seq__25690_26543;
var G__26549 = chunk__25691_26544;
var G__26550 = count__25692_26545;
var G__26551 = (i__25693_26546 + (1));
seq__25690_26543 = G__26548;
chunk__25691_26544 = G__26549;
count__25692_26545 = G__26550;
i__25693_26546 = G__26551;
continue;
} else {
var temp__5825__auto___26552 = cljs.core.seq(seq__25690_26543);
if(temp__5825__auto___26552){
var seq__25690_26553__$1 = temp__5825__auto___26552;
if(cljs.core.chunked_seq_QMARK_(seq__25690_26553__$1)){
var c__5694__auto___26554 = cljs.core.chunk_first(seq__25690_26553__$1);
var G__26555 = cljs.core.chunk_rest(seq__25690_26553__$1);
var G__26556 = c__5694__auto___26554;
var G__26557 = cljs.core.count(c__5694__auto___26554);
var G__26558 = (0);
seq__25690_26543 = G__26555;
chunk__25691_26544 = G__26556;
count__25692_26545 = G__26557;
i__25693_26546 = G__26558;
continue;
} else {
var param_26559 = cljs.core.first(seq__25690_26553__$1);
cljs.compiler.emit(param_26559);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26559,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26560 = cljs.core.next(seq__25690_26553__$1);
var G__26561 = null;
var G__26562 = (0);
var G__26563 = (0);
seq__25690_26543 = G__26560;
chunk__25691_26544 = G__26561;
count__25692_26545 = G__26562;
i__25693_26546 = G__26563;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26540," = ",(cljs.core.truth_(async_26542)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26569 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26569,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26541,".call(this,");

var seq__25698_26570 = cljs.core.seq(params);
var chunk__25699_26571 = null;
var count__25700_26572 = (0);
var i__25701_26573 = (0);
while(true){
if((i__25701_26573 < count__25700_26572)){
var param_26574 = chunk__25699_26571.cljs$core$IIndexed$_nth$arity$2(null,i__25701_26573);
cljs.compiler.emit(param_26574);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26574,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26575 = seq__25698_26570;
var G__26576 = chunk__25699_26571;
var G__26577 = count__25700_26572;
var G__26578 = (i__25701_26573 + (1));
seq__25698_26570 = G__26575;
chunk__25699_26571 = G__26576;
count__25700_26572 = G__26577;
i__25701_26573 = G__26578;
continue;
} else {
var temp__5825__auto___26579 = cljs.core.seq(seq__25698_26570);
if(temp__5825__auto___26579){
var seq__25698_26580__$1 = temp__5825__auto___26579;
if(cljs.core.chunked_seq_QMARK_(seq__25698_26580__$1)){
var c__5694__auto___26581 = cljs.core.chunk_first(seq__25698_26580__$1);
var G__26582 = cljs.core.chunk_rest(seq__25698_26580__$1);
var G__26583 = c__5694__auto___26581;
var G__26584 = cljs.core.count(c__5694__auto___26581);
var G__26585 = (0);
seq__25698_26570 = G__26582;
chunk__25699_26571 = G__26583;
count__25700_26572 = G__26584;
i__25701_26573 = G__26585;
continue;
} else {
var param_26586 = cljs.core.first(seq__25698_26580__$1);
cljs.compiler.emit(param_26586);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26586,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26587 = cljs.core.next(seq__25698_26580__$1);
var G__26588 = null;
var G__26589 = (0);
var G__26590 = (0);
seq__25698_26570 = G__26587;
chunk__25699_26571 = G__26588;
count__25700_26572 = G__26589;
i__25701_26573 = G__26590;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26540,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26540,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26539__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26540,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26541,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26540,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25710){
var map__25711 = p__25710;
var map__25711__$1 = cljs.core.__destructure_map(map__25711);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25711__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25706_SHARP_){
var and__5160__auto__ = p1__25706_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25706_SHARP_));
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
var name_26599__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26600 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26599__$1);
var maxparams_26601 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26602 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26600)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26603 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25707_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25707_SHARP_)));
}),cljs.core.seq(mmap_26602));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26600," = null;");

var seq__25730_26604 = cljs.core.seq(ms_26603);
var chunk__25731_26605 = null;
var count__25732_26606 = (0);
var i__25733_26607 = (0);
while(true){
if((i__25733_26607 < count__25732_26606)){
var vec__25740_26608 = chunk__25731_26605.cljs$core$IIndexed$_nth$arity$2(null,i__25733_26607);
var n_26609 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25740_26608,(0),null);
var meth_26610 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25740_26608,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26609," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26610))){
cljs.compiler.emit_variadic_fn_method(meth_26610);
} else {
cljs.compiler.emit_fn_method(meth_26610);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26613 = seq__25730_26604;
var G__26614 = chunk__25731_26605;
var G__26615 = count__25732_26606;
var G__26616 = (i__25733_26607 + (1));
seq__25730_26604 = G__26613;
chunk__25731_26605 = G__26614;
count__25732_26606 = G__26615;
i__25733_26607 = G__26616;
continue;
} else {
var temp__5825__auto___26619 = cljs.core.seq(seq__25730_26604);
if(temp__5825__auto___26619){
var seq__25730_26620__$1 = temp__5825__auto___26619;
if(cljs.core.chunked_seq_QMARK_(seq__25730_26620__$1)){
var c__5694__auto___26621 = cljs.core.chunk_first(seq__25730_26620__$1);
var G__26622 = cljs.core.chunk_rest(seq__25730_26620__$1);
var G__26623 = c__5694__auto___26621;
var G__26624 = cljs.core.count(c__5694__auto___26621);
var G__26625 = (0);
seq__25730_26604 = G__26622;
chunk__25731_26605 = G__26623;
count__25732_26606 = G__26624;
i__25733_26607 = G__26625;
continue;
} else {
var vec__25743_26626 = cljs.core.first(seq__25730_26620__$1);
var n_26627 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25743_26626,(0),null);
var meth_26628 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25743_26626,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26627," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26628))){
cljs.compiler.emit_variadic_fn_method(meth_26628);
} else {
cljs.compiler.emit_fn_method(meth_26628);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26629 = cljs.core.next(seq__25730_26620__$1);
var G__26630 = null;
var G__26631 = (0);
var G__26632 = (0);
seq__25730_26604 = G__26629;
chunk__25731_26605 = G__26630;
count__25732_26606 = G__26631;
i__25733_26607 = G__26632;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26600," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26601),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26601)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26601));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25746_26637 = cljs.core.seq(ms_26603);
var chunk__25747_26638 = null;
var count__25748_26639 = (0);
var i__25749_26640 = (0);
while(true){
if((i__25749_26640 < count__25748_26639)){
var vec__25790_26641 = chunk__25747_26638.cljs$core$IIndexed$_nth$arity$2(null,i__25749_26640);
var n_26642 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25790_26641,(0),null);
var meth_26643 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25790_26641,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26643))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26644 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26644," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26645 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26644," = new cljs.core.IndexedSeq(",a_26645,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26642,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26601)),(((cljs.core.count(maxparams_26601) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26644,");"], 0));
} else {
var pcnt_26646 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26643));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26646,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26642,".call(this",(((pcnt_26646 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26646,maxparams_26601)),null,(1),null)),(2),null))),");");
}


var G__26647 = seq__25746_26637;
var G__26648 = chunk__25747_26638;
var G__26649 = count__25748_26639;
var G__26650 = (i__25749_26640 + (1));
seq__25746_26637 = G__26647;
chunk__25747_26638 = G__26648;
count__25748_26639 = G__26649;
i__25749_26640 = G__26650;
continue;
} else {
var temp__5825__auto___26651 = cljs.core.seq(seq__25746_26637);
if(temp__5825__auto___26651){
var seq__25746_26652__$1 = temp__5825__auto___26651;
if(cljs.core.chunked_seq_QMARK_(seq__25746_26652__$1)){
var c__5694__auto___26653 = cljs.core.chunk_first(seq__25746_26652__$1);
var G__26654 = cljs.core.chunk_rest(seq__25746_26652__$1);
var G__26655 = c__5694__auto___26653;
var G__26656 = cljs.core.count(c__5694__auto___26653);
var G__26657 = (0);
seq__25746_26637 = G__26654;
chunk__25747_26638 = G__26655;
count__25748_26639 = G__26656;
i__25749_26640 = G__26657;
continue;
} else {
var vec__25797_26658 = cljs.core.first(seq__25746_26652__$1);
var n_26659 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25797_26658,(0),null);
var meth_26660 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25797_26658,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26660))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26661 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26661," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26662 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26661," = new cljs.core.IndexedSeq(",a_26662,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26659,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26601)),(((cljs.core.count(maxparams_26601) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26661,");"], 0));
} else {
var pcnt_26663 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26660));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26663,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26659,".call(this",(((pcnt_26663 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26663,maxparams_26601)),null,(1),null)),(2),null))),");");
}


var G__26668 = cljs.core.next(seq__25746_26652__$1);
var G__26669 = null;
var G__26670 = (0);
var G__26671 = (0);
seq__25746_26637 = G__26668;
chunk__25747_26638 = G__26669;
count__25748_26639 = G__26670;
i__25749_26640 = G__26671;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26672 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26603)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26672,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26600,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26600,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25708_SHARP_){
var vec__25800 = p1__25708_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25800,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25800,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26603),".cljs$lang$applyTo;");
} else {
}

var seq__25803_26673 = cljs.core.seq(ms_26603);
var chunk__25804_26674 = null;
var count__25805_26675 = (0);
var i__25806_26676 = (0);
while(true){
if((i__25806_26676 < count__25805_26675)){
var vec__25813_26677 = chunk__25804_26674.cljs$core$IIndexed$_nth$arity$2(null,i__25806_26676);
var n_26678 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25813_26677,(0),null);
var meth_26679 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25813_26677,(1),null);
var c_26684 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26679));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26679))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26600,".cljs$core$IFn$_invoke$arity$variadic = ",n_26678,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26600,".cljs$core$IFn$_invoke$arity$",c_26684," = ",n_26678,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26685 = seq__25803_26673;
var G__26686 = chunk__25804_26674;
var G__26687 = count__25805_26675;
var G__26688 = (i__25806_26676 + (1));
seq__25803_26673 = G__26685;
chunk__25804_26674 = G__26686;
count__25805_26675 = G__26687;
i__25806_26676 = G__26688;
continue;
} else {
var temp__5825__auto___26689 = cljs.core.seq(seq__25803_26673);
if(temp__5825__auto___26689){
var seq__25803_26690__$1 = temp__5825__auto___26689;
if(cljs.core.chunked_seq_QMARK_(seq__25803_26690__$1)){
var c__5694__auto___26691 = cljs.core.chunk_first(seq__25803_26690__$1);
var G__26692 = cljs.core.chunk_rest(seq__25803_26690__$1);
var G__26693 = c__5694__auto___26691;
var G__26694 = cljs.core.count(c__5694__auto___26691);
var G__26695 = (0);
seq__25803_26673 = G__26692;
chunk__25804_26674 = G__26693;
count__25805_26675 = G__26694;
i__25806_26676 = G__26695;
continue;
} else {
var vec__25816_26696 = cljs.core.first(seq__25803_26690__$1);
var n_26697 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25816_26696,(0),null);
var meth_26698 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25816_26696,(1),null);
var c_26699 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26698));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26698))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26600,".cljs$core$IFn$_invoke$arity$variadic = ",n_26697,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26600,".cljs$core$IFn$_invoke$arity$",c_26699," = ",n_26697,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26700 = cljs.core.next(seq__25803_26690__$1);
var G__26701 = null;
var G__26702 = (0);
var G__26703 = (0);
seq__25803_26673 = G__26700;
chunk__25804_26674 = G__26701;
count__25805_26675 = G__26702;
i__25806_26676 = G__26703;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26600,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25828){
var map__25829 = p__25828;
var map__25829__$1 = cljs.core.__destructure_map(map__25829);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25829__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25829__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25829__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25833_26704 = cljs.core.seq(statements);
var chunk__25834_26705 = null;
var count__25835_26706 = (0);
var i__25836_26707 = (0);
while(true){
if((i__25836_26707 < count__25835_26706)){
var s_26708 = chunk__25834_26705.cljs$core$IIndexed$_nth$arity$2(null,i__25836_26707);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26708);


var G__26709 = seq__25833_26704;
var G__26710 = chunk__25834_26705;
var G__26711 = count__25835_26706;
var G__26712 = (i__25836_26707 + (1));
seq__25833_26704 = G__26709;
chunk__25834_26705 = G__26710;
count__25835_26706 = G__26711;
i__25836_26707 = G__26712;
continue;
} else {
var temp__5825__auto___26713 = cljs.core.seq(seq__25833_26704);
if(temp__5825__auto___26713){
var seq__25833_26714__$1 = temp__5825__auto___26713;
if(cljs.core.chunked_seq_QMARK_(seq__25833_26714__$1)){
var c__5694__auto___26715 = cljs.core.chunk_first(seq__25833_26714__$1);
var G__26716 = cljs.core.chunk_rest(seq__25833_26714__$1);
var G__26717 = c__5694__auto___26715;
var G__26718 = cljs.core.count(c__5694__auto___26715);
var G__26719 = (0);
seq__25833_26704 = G__26716;
chunk__25834_26705 = G__26717;
count__25835_26706 = G__26718;
i__25836_26707 = G__26719;
continue;
} else {
var s_26720 = cljs.core.first(seq__25833_26714__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26720);


var G__26721 = cljs.core.next(seq__25833_26714__$1);
var G__26722 = null;
var G__26723 = (0);
var G__26724 = (0);
seq__25833_26704 = G__26721;
chunk__25834_26705 = G__26722;
count__25835_26706 = G__26723;
i__25836_26707 = G__26724;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25849){
var map__25850 = p__25849;
var map__25850__$1 = cljs.core.__destructure_map(map__25850);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25850__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__25851,is_loop){
var map__25852 = p__25851;
var map__25852__$1 = cljs.core.__destructure_map(map__25852);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25852__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25852__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25852__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__25858_26725 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25859_26726 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25859_26726);

try{var seq__25861_26727 = cljs.core.seq(bindings);
var chunk__25862_26728 = null;
var count__25863_26729 = (0);
var i__25864_26730 = (0);
while(true){
if((i__25864_26730 < count__25863_26729)){
var map__25867_26731 = chunk__25862_26728.cljs$core$IIndexed$_nth$arity$2(null,i__25864_26730);
var map__25867_26732__$1 = cljs.core.__destructure_map(map__25867_26731);
var binding_26733 = map__25867_26732__$1;
var init_26734 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25867_26732__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26733);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26734,";");


var G__26735 = seq__25861_26727;
var G__26736 = chunk__25862_26728;
var G__26737 = count__25863_26729;
var G__26738 = (i__25864_26730 + (1));
seq__25861_26727 = G__26735;
chunk__25862_26728 = G__26736;
count__25863_26729 = G__26737;
i__25864_26730 = G__26738;
continue;
} else {
var temp__5825__auto___26739 = cljs.core.seq(seq__25861_26727);
if(temp__5825__auto___26739){
var seq__25861_26740__$1 = temp__5825__auto___26739;
if(cljs.core.chunked_seq_QMARK_(seq__25861_26740__$1)){
var c__5694__auto___26741 = cljs.core.chunk_first(seq__25861_26740__$1);
var G__26742 = cljs.core.chunk_rest(seq__25861_26740__$1);
var G__26743 = c__5694__auto___26741;
var G__26744 = cljs.core.count(c__5694__auto___26741);
var G__26745 = (0);
seq__25861_26727 = G__26742;
chunk__25862_26728 = G__26743;
count__25863_26729 = G__26744;
i__25864_26730 = G__26745;
continue;
} else {
var map__25868_26746 = cljs.core.first(seq__25861_26740__$1);
var map__25868_26747__$1 = cljs.core.__destructure_map(map__25868_26746);
var binding_26748 = map__25868_26747__$1;
var init_26749 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25868_26747__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26748);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26749,";");


var G__26750 = cljs.core.next(seq__25861_26740__$1);
var G__26751 = null;
var G__26752 = (0);
var G__26753 = (0);
seq__25861_26727 = G__26750;
chunk__25862_26728 = G__26751;
count__25863_26729 = G__26752;
i__25864_26730 = G__26753;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25858_26725);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__25874){
var map__25875 = p__25874;
var map__25875__$1 = cljs.core.__destructure_map(map__25875);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25875__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25875__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25875__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26759 = cljs.core.count(exprs);
var i_26760 = (0);
while(true){
if((i_26760 < n__5762__auto___26759)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26760) : temps.call(null,i_26760))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26760) : exprs.call(null,i_26760)),";");

var G__26761 = (i_26760 + (1));
i_26760 = G__26761;
continue;
} else {
}
break;
}

var n__5762__auto___26762 = cljs.core.count(exprs);
var i_26763 = (0);
while(true){
if((i_26763 < n__5762__auto___26762)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26763) : params.call(null,i_26763)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26763) : temps.call(null,i_26763)),";");

var G__26764 = (i_26763 + (1));
i_26763 = G__26764;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__25878){
var map__25879 = p__25878;
var map__25879__$1 = cljs.core.__destructure_map(map__25879);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25880_26765 = cljs.core.seq(bindings);
var chunk__25881_26766 = null;
var count__25882_26767 = (0);
var i__25883_26768 = (0);
while(true){
if((i__25883_26768 < count__25882_26767)){
var map__25886_26769 = chunk__25881_26766.cljs$core$IIndexed$_nth$arity$2(null,i__25883_26768);
var map__25886_26770__$1 = cljs.core.__destructure_map(map__25886_26769);
var binding_26771 = map__25886_26770__$1;
var init_26772 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25886_26770__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26771)," = ",init_26772,";");


var G__26773 = seq__25880_26765;
var G__26774 = chunk__25881_26766;
var G__26775 = count__25882_26767;
var G__26776 = (i__25883_26768 + (1));
seq__25880_26765 = G__26773;
chunk__25881_26766 = G__26774;
count__25882_26767 = G__26775;
i__25883_26768 = G__26776;
continue;
} else {
var temp__5825__auto___26777 = cljs.core.seq(seq__25880_26765);
if(temp__5825__auto___26777){
var seq__25880_26778__$1 = temp__5825__auto___26777;
if(cljs.core.chunked_seq_QMARK_(seq__25880_26778__$1)){
var c__5694__auto___26779 = cljs.core.chunk_first(seq__25880_26778__$1);
var G__26780 = cljs.core.chunk_rest(seq__25880_26778__$1);
var G__26781 = c__5694__auto___26779;
var G__26782 = cljs.core.count(c__5694__auto___26779);
var G__26783 = (0);
seq__25880_26765 = G__26780;
chunk__25881_26766 = G__26781;
count__25882_26767 = G__26782;
i__25883_26768 = G__26783;
continue;
} else {
var map__25887_26784 = cljs.core.first(seq__25880_26778__$1);
var map__25887_26785__$1 = cljs.core.__destructure_map(map__25887_26784);
var binding_26786 = map__25887_26785__$1;
var init_26787 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25887_26785__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26786)," = ",init_26787,";");


var G__26788 = cljs.core.next(seq__25880_26778__$1);
var G__26789 = null;
var G__26790 = (0);
var G__26791 = (0);
seq__25880_26765 = G__26788;
chunk__25881_26766 = G__26789;
count__25882_26767 = G__26790;
i__25883_26768 = G__26791;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25915){
var map__25916 = p__25915;
var map__25916__$1 = cljs.core.__destructure_map(map__25916);
var expr = map__25916__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25916__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25920 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25920.cljs$core$IFn$_invoke$arity$1 ? fexpr__25920.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25920.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__25923 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__25923.cljs$core$IFn$_invoke$arity$1 ? fexpr__25923.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__25923.call(null,first_arg_tag));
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
var vec__25917 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25913_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25913_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25914_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25914_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25917,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25917,(1),null);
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
var pimpl_26796 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26796,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26797 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26797,args)),(((mfa_26797 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26797,args)),"], 0))"], 0));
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
var G__25941 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25940 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25940.cljs$core$IFn$_invoke$arity$1 ? fexpr__25940.cljs$core$IFn$_invoke$arity$1(G__25941) : fexpr__25940.call(null,G__25941));
} else {
return and__5160__auto__;
}
})())){
var fprop_26802 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26802," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26802,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26802," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26802,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25953){
var map__25954 = p__25953;
var map__25954__$1 = cljs.core.__destructure_map(map__25954);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25954__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25954__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25954__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__25960){
var map__25961 = p__25960;
var map__25961__$1 = cljs.core.__destructure_map(map__25961);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__25963){
var map__25964 = p__25963;
var map__25964__$1 = cljs.core.__destructure_map(map__25964);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25964__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25966_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__25966_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__25967 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25967,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25967,(1),null);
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
var map__25970 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25970__$1 = cljs.core.__destructure_map(map__25970);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25970__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25970__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__25971 = options;
var map__25971__$1 = cljs.core.__destructure_map(map__25971);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25971__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25971__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25971__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__25972 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__25978 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__25978__$1 = cljs.core.__destructure_map(map__25978);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25972,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25972,(1),null);
var vec__25975 = (function (){var map__25979 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__25979__$1 = cljs.core.__destructure_map(map__25979);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25979__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25979__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25975,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25975,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__25980_26812 = cljs.core.seq(libs_to_load__$1);
var chunk__25981_26813 = null;
var count__25982_26814 = (0);
var i__25983_26815 = (0);
while(true){
if((i__25983_26815 < count__25982_26814)){
var lib_26816 = chunk__25981_26813.cljs$core$IIndexed$_nth$arity$2(null,i__25983_26815);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26816)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26816),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26816),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26816),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26816),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26816,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26816),"');");
}

}
}
}


var G__26817 = seq__25980_26812;
var G__26818 = chunk__25981_26813;
var G__26819 = count__25982_26814;
var G__26820 = (i__25983_26815 + (1));
seq__25980_26812 = G__26817;
chunk__25981_26813 = G__26818;
count__25982_26814 = G__26819;
i__25983_26815 = G__26820;
continue;
} else {
var temp__5825__auto___26821 = cljs.core.seq(seq__25980_26812);
if(temp__5825__auto___26821){
var seq__25980_26822__$1 = temp__5825__auto___26821;
if(cljs.core.chunked_seq_QMARK_(seq__25980_26822__$1)){
var c__5694__auto___26823 = cljs.core.chunk_first(seq__25980_26822__$1);
var G__26824 = cljs.core.chunk_rest(seq__25980_26822__$1);
var G__26825 = c__5694__auto___26823;
var G__26826 = cljs.core.count(c__5694__auto___26823);
var G__26827 = (0);
seq__25980_26812 = G__26824;
chunk__25981_26813 = G__26825;
count__25982_26814 = G__26826;
i__25983_26815 = G__26827;
continue;
} else {
var lib_26828 = cljs.core.first(seq__25980_26822__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26828)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26828),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26828),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26828),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26828),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26828,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26828),"');");
}

}
}
}


var G__26829 = cljs.core.next(seq__25980_26822__$1);
var G__26830 = null;
var G__26831 = (0);
var G__26832 = (0);
seq__25980_26812 = G__26829;
chunk__25981_26813 = G__26830;
count__25982_26814 = G__26831;
i__25983_26815 = G__26832;
continue;
}
} else {
}
}
break;
}

var seq__25986_26833 = cljs.core.seq(node_libs);
var chunk__25987_26834 = null;
var count__25988_26835 = (0);
var i__25989_26836 = (0);
while(true){
if((i__25989_26836 < count__25988_26835)){
var lib_26837 = chunk__25987_26834.cljs$core$IIndexed$_nth$arity$2(null,i__25989_26836);
var vec__25998_26838 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26837);
var lib_SINGLEQUOTE__26839 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25998_26838,(0),null);
var sublib_26840 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25998_26838,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26837)," = require('",lib_SINGLEQUOTE__26839,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26840),";"], 0));


var G__26841 = seq__25986_26833;
var G__26842 = chunk__25987_26834;
var G__26843 = count__25988_26835;
var G__26844 = (i__25989_26836 + (1));
seq__25986_26833 = G__26841;
chunk__25987_26834 = G__26842;
count__25988_26835 = G__26843;
i__25989_26836 = G__26844;
continue;
} else {
var temp__5825__auto___26845 = cljs.core.seq(seq__25986_26833);
if(temp__5825__auto___26845){
var seq__25986_26846__$1 = temp__5825__auto___26845;
if(cljs.core.chunked_seq_QMARK_(seq__25986_26846__$1)){
var c__5694__auto___26847 = cljs.core.chunk_first(seq__25986_26846__$1);
var G__26848 = cljs.core.chunk_rest(seq__25986_26846__$1);
var G__26849 = c__5694__auto___26847;
var G__26850 = cljs.core.count(c__5694__auto___26847);
var G__26851 = (0);
seq__25986_26833 = G__26848;
chunk__25987_26834 = G__26849;
count__25988_26835 = G__26850;
i__25989_26836 = G__26851;
continue;
} else {
var lib_26852 = cljs.core.first(seq__25986_26846__$1);
var vec__26001_26853 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26852);
var lib_SINGLEQUOTE__26854 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26001_26853,(0),null);
var sublib_26855 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26001_26853,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26852)," = require('",lib_SINGLEQUOTE__26854,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26855),";"], 0));


var G__26856 = cljs.core.next(seq__25986_26846__$1);
var G__26857 = null;
var G__26858 = (0);
var G__26859 = (0);
seq__25986_26833 = G__26856;
chunk__25987_26834 = G__26857;
count__25988_26835 = G__26858;
i__25989_26836 = G__26859;
continue;
}
} else {
}
}
break;
}

var seq__26004_26860 = cljs.core.seq(goog_modules);
var chunk__26005_26861 = null;
var count__26006_26862 = (0);
var i__26007_26863 = (0);
while(true){
if((i__26007_26863 < count__26006_26862)){
var lib_26864 = chunk__26005_26861.cljs$core$IIndexed$_nth$arity$2(null,i__26007_26863);
var vec__26014_26865 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26864);
var lib_SINGLEQUOTE__26866 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26014_26865,(0),null);
var sublib_26867 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26014_26865,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26866,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26864)," = goog.module.get('",lib_SINGLEQUOTE__26866,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26867),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26868 = seq__26004_26860;
var G__26869 = chunk__26005_26861;
var G__26870 = count__26006_26862;
var G__26871 = (i__26007_26863 + (1));
seq__26004_26860 = G__26868;
chunk__26005_26861 = G__26869;
count__26006_26862 = G__26870;
i__26007_26863 = G__26871;
continue;
} else {
var temp__5825__auto___26872 = cljs.core.seq(seq__26004_26860);
if(temp__5825__auto___26872){
var seq__26004_26873__$1 = temp__5825__auto___26872;
if(cljs.core.chunked_seq_QMARK_(seq__26004_26873__$1)){
var c__5694__auto___26874 = cljs.core.chunk_first(seq__26004_26873__$1);
var G__26875 = cljs.core.chunk_rest(seq__26004_26873__$1);
var G__26876 = c__5694__auto___26874;
var G__26877 = cljs.core.count(c__5694__auto___26874);
var G__26878 = (0);
seq__26004_26860 = G__26875;
chunk__26005_26861 = G__26876;
count__26006_26862 = G__26877;
i__26007_26863 = G__26878;
continue;
} else {
var lib_26879 = cljs.core.first(seq__26004_26873__$1);
var vec__26017_26880 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26879);
var lib_SINGLEQUOTE__26881 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26017_26880,(0),null);
var sublib_26882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26017_26880,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26881,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26879)," = goog.module.get('",lib_SINGLEQUOTE__26881,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26882),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26883 = cljs.core.next(seq__26004_26873__$1);
var G__26884 = null;
var G__26885 = (0);
var G__26886 = (0);
seq__26004_26860 = G__26883;
chunk__26005_26861 = G__26884;
count__26006_26862 = G__26885;
i__26007_26863 = G__26886;
continue;
}
} else {
}
}
break;
}

var seq__26020_26887 = cljs.core.seq(global_exports_libs);
var chunk__26021_26888 = null;
var count__26022_26889 = (0);
var i__26023_26890 = (0);
while(true){
if((i__26023_26890 < count__26022_26889)){
var lib_26891 = chunk__26021_26888.cljs$core$IIndexed$_nth$arity$2(null,i__26023_26890);
var map__26028_26892 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26891))));
var map__26028_26893__$1 = cljs.core.__destructure_map(map__26028_26892);
var global_exports_26894 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26028_26893__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26894,lib_26891,options);


var G__26895 = seq__26020_26887;
var G__26896 = chunk__26021_26888;
var G__26897 = count__26022_26889;
var G__26898 = (i__26023_26890 + (1));
seq__26020_26887 = G__26895;
chunk__26021_26888 = G__26896;
count__26022_26889 = G__26897;
i__26023_26890 = G__26898;
continue;
} else {
var temp__5825__auto___26899 = cljs.core.seq(seq__26020_26887);
if(temp__5825__auto___26899){
var seq__26020_26900__$1 = temp__5825__auto___26899;
if(cljs.core.chunked_seq_QMARK_(seq__26020_26900__$1)){
var c__5694__auto___26901 = cljs.core.chunk_first(seq__26020_26900__$1);
var G__26902 = cljs.core.chunk_rest(seq__26020_26900__$1);
var G__26903 = c__5694__auto___26901;
var G__26904 = cljs.core.count(c__5694__auto___26901);
var G__26905 = (0);
seq__26020_26887 = G__26902;
chunk__26021_26888 = G__26903;
count__26022_26889 = G__26904;
i__26023_26890 = G__26905;
continue;
} else {
var lib_26906 = cljs.core.first(seq__26020_26900__$1);
var map__26029_26907 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26906))));
var map__26029_26908__$1 = cljs.core.__destructure_map(map__26029_26907);
var global_exports_26909 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26029_26908__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26909,lib_26906,options);


var G__26910 = cljs.core.next(seq__26020_26900__$1);
var G__26911 = null;
var G__26912 = (0);
var G__26913 = (0);
seq__26020_26887 = G__26910;
chunk__26021_26888 = G__26911;
count__26022_26889 = G__26912;
i__26023_26890 = G__26913;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26030){
var map__26031 = p__26030;
var map__26031__$1 = cljs.core.__destructure_map(map__26031);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26031__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26032){
var map__26033 = p__26032;
var map__26033__$1 = cljs.core.__destructure_map(map__26033);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26034){
var map__26035 = p__26034;
var map__26035__$1 = cljs.core.__destructure_map(map__26035);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26036_26914 = cljs.core.seq(protocols);
var chunk__26037_26915 = null;
var count__26038_26916 = (0);
var i__26039_26917 = (0);
while(true){
if((i__26039_26917 < count__26038_26916)){
var protocol_26918 = chunk__26037_26915.cljs$core$IIndexed$_nth$arity$2(null,i__26039_26917);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26918))),"}");


var G__26919 = seq__26036_26914;
var G__26920 = chunk__26037_26915;
var G__26921 = count__26038_26916;
var G__26922 = (i__26039_26917 + (1));
seq__26036_26914 = G__26919;
chunk__26037_26915 = G__26920;
count__26038_26916 = G__26921;
i__26039_26917 = G__26922;
continue;
} else {
var temp__5825__auto___26923 = cljs.core.seq(seq__26036_26914);
if(temp__5825__auto___26923){
var seq__26036_26924__$1 = temp__5825__auto___26923;
if(cljs.core.chunked_seq_QMARK_(seq__26036_26924__$1)){
var c__5694__auto___26925 = cljs.core.chunk_first(seq__26036_26924__$1);
var G__26926 = cljs.core.chunk_rest(seq__26036_26924__$1);
var G__26927 = c__5694__auto___26925;
var G__26928 = cljs.core.count(c__5694__auto___26925);
var G__26929 = (0);
seq__26036_26914 = G__26926;
chunk__26037_26915 = G__26927;
count__26038_26916 = G__26928;
i__26039_26917 = G__26929;
continue;
} else {
var protocol_26930 = cljs.core.first(seq__26036_26924__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26930))),"}");


var G__26931 = cljs.core.next(seq__26036_26924__$1);
var G__26932 = null;
var G__26933 = (0);
var G__26934 = (0);
seq__26036_26914 = G__26931;
chunk__26037_26915 = G__26932;
count__26038_26916 = G__26933;
i__26039_26917 = G__26934;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26040_26935 = cljs.core.seq(fields__$1);
var chunk__26041_26936 = null;
var count__26042_26937 = (0);
var i__26043_26938 = (0);
while(true){
if((i__26043_26938 < count__26042_26937)){
var fld_26939 = chunk__26041_26936.cljs$core$IIndexed$_nth$arity$2(null,i__26043_26938);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26939," = ",fld_26939,";");


var G__26940 = seq__26040_26935;
var G__26941 = chunk__26041_26936;
var G__26942 = count__26042_26937;
var G__26943 = (i__26043_26938 + (1));
seq__26040_26935 = G__26940;
chunk__26041_26936 = G__26941;
count__26042_26937 = G__26942;
i__26043_26938 = G__26943;
continue;
} else {
var temp__5825__auto___26944 = cljs.core.seq(seq__26040_26935);
if(temp__5825__auto___26944){
var seq__26040_26945__$1 = temp__5825__auto___26944;
if(cljs.core.chunked_seq_QMARK_(seq__26040_26945__$1)){
var c__5694__auto___26946 = cljs.core.chunk_first(seq__26040_26945__$1);
var G__26947 = cljs.core.chunk_rest(seq__26040_26945__$1);
var G__26948 = c__5694__auto___26946;
var G__26949 = cljs.core.count(c__5694__auto___26946);
var G__26950 = (0);
seq__26040_26935 = G__26947;
chunk__26041_26936 = G__26948;
count__26042_26937 = G__26949;
i__26043_26938 = G__26950;
continue;
} else {
var fld_26951 = cljs.core.first(seq__26040_26945__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26951," = ",fld_26951,";");


var G__26952 = cljs.core.next(seq__26040_26945__$1);
var G__26953 = null;
var G__26954 = (0);
var G__26955 = (0);
seq__26040_26935 = G__26952;
chunk__26041_26936 = G__26953;
count__26042_26937 = G__26954;
i__26043_26938 = G__26955;
continue;
}
} else {
}
}
break;
}

var seq__26044_26956 = cljs.core.seq(pmasks);
var chunk__26045_26957 = null;
var count__26046_26958 = (0);
var i__26047_26959 = (0);
while(true){
if((i__26047_26959 < count__26046_26958)){
var vec__26054_26960 = chunk__26045_26957.cljs$core$IIndexed$_nth$arity$2(null,i__26047_26959);
var pno_26961 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26054_26960,(0),null);
var pmask_26962 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26054_26960,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26961,"$ = ",pmask_26962,";");


var G__26963 = seq__26044_26956;
var G__26964 = chunk__26045_26957;
var G__26965 = count__26046_26958;
var G__26966 = (i__26047_26959 + (1));
seq__26044_26956 = G__26963;
chunk__26045_26957 = G__26964;
count__26046_26958 = G__26965;
i__26047_26959 = G__26966;
continue;
} else {
var temp__5825__auto___26967 = cljs.core.seq(seq__26044_26956);
if(temp__5825__auto___26967){
var seq__26044_26968__$1 = temp__5825__auto___26967;
if(cljs.core.chunked_seq_QMARK_(seq__26044_26968__$1)){
var c__5694__auto___26969 = cljs.core.chunk_first(seq__26044_26968__$1);
var G__26970 = cljs.core.chunk_rest(seq__26044_26968__$1);
var G__26971 = c__5694__auto___26969;
var G__26972 = cljs.core.count(c__5694__auto___26969);
var G__26973 = (0);
seq__26044_26956 = G__26970;
chunk__26045_26957 = G__26971;
count__26046_26958 = G__26972;
i__26047_26959 = G__26973;
continue;
} else {
var vec__26057_26974 = cljs.core.first(seq__26044_26968__$1);
var pno_26975 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26057_26974,(0),null);
var pmask_26976 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26057_26974,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26975,"$ = ",pmask_26976,";");


var G__26978 = cljs.core.next(seq__26044_26968__$1);
var G__26979 = null;
var G__26980 = (0);
var G__26981 = (0);
seq__26044_26956 = G__26978;
chunk__26045_26957 = G__26979;
count__26046_26958 = G__26980;
i__26047_26959 = G__26981;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26060){
var map__26061 = p__26060;
var map__26061__$1 = cljs.core.__destructure_map(map__26061);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26062_26984 = cljs.core.seq(protocols);
var chunk__26063_26985 = null;
var count__26064_26986 = (0);
var i__26065_26988 = (0);
while(true){
if((i__26065_26988 < count__26064_26986)){
var protocol_26990 = chunk__26063_26985.cljs$core$IIndexed$_nth$arity$2(null,i__26065_26988);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26990))),"}");


var G__26991 = seq__26062_26984;
var G__26992 = chunk__26063_26985;
var G__26993 = count__26064_26986;
var G__26994 = (i__26065_26988 + (1));
seq__26062_26984 = G__26991;
chunk__26063_26985 = G__26992;
count__26064_26986 = G__26993;
i__26065_26988 = G__26994;
continue;
} else {
var temp__5825__auto___26995 = cljs.core.seq(seq__26062_26984);
if(temp__5825__auto___26995){
var seq__26062_26996__$1 = temp__5825__auto___26995;
if(cljs.core.chunked_seq_QMARK_(seq__26062_26996__$1)){
var c__5694__auto___26997 = cljs.core.chunk_first(seq__26062_26996__$1);
var G__26998 = cljs.core.chunk_rest(seq__26062_26996__$1);
var G__26999 = c__5694__auto___26997;
var G__27000 = cljs.core.count(c__5694__auto___26997);
var G__27001 = (0);
seq__26062_26984 = G__26998;
chunk__26063_26985 = G__26999;
count__26064_26986 = G__27000;
i__26065_26988 = G__27001;
continue;
} else {
var protocol_27002 = cljs.core.first(seq__26062_26996__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27002))),"}");


var G__27003 = cljs.core.next(seq__26062_26996__$1);
var G__27004 = null;
var G__27005 = (0);
var G__27006 = (0);
seq__26062_26984 = G__27003;
chunk__26063_26985 = G__27004;
count__26064_26986 = G__27005;
i__26065_26988 = G__27006;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26066_27007 = cljs.core.seq(fields__$1);
var chunk__26067_27008 = null;
var count__26068_27009 = (0);
var i__26069_27010 = (0);
while(true){
if((i__26069_27010 < count__26068_27009)){
var fld_27011 = chunk__26067_27008.cljs$core$IIndexed$_nth$arity$2(null,i__26069_27010);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27011," = ",fld_27011,";");


var G__27012 = seq__26066_27007;
var G__27013 = chunk__26067_27008;
var G__27014 = count__26068_27009;
var G__27015 = (i__26069_27010 + (1));
seq__26066_27007 = G__27012;
chunk__26067_27008 = G__27013;
count__26068_27009 = G__27014;
i__26069_27010 = G__27015;
continue;
} else {
var temp__5825__auto___27016 = cljs.core.seq(seq__26066_27007);
if(temp__5825__auto___27016){
var seq__26066_27017__$1 = temp__5825__auto___27016;
if(cljs.core.chunked_seq_QMARK_(seq__26066_27017__$1)){
var c__5694__auto___27018 = cljs.core.chunk_first(seq__26066_27017__$1);
var G__27019 = cljs.core.chunk_rest(seq__26066_27017__$1);
var G__27020 = c__5694__auto___27018;
var G__27021 = cljs.core.count(c__5694__auto___27018);
var G__27022 = (0);
seq__26066_27007 = G__27019;
chunk__26067_27008 = G__27020;
count__26068_27009 = G__27021;
i__26069_27010 = G__27022;
continue;
} else {
var fld_27023 = cljs.core.first(seq__26066_27017__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27023," = ",fld_27023,";");


var G__27024 = cljs.core.next(seq__26066_27017__$1);
var G__27025 = null;
var G__27026 = (0);
var G__27027 = (0);
seq__26066_27007 = G__27024;
chunk__26067_27008 = G__27025;
count__26068_27009 = G__27026;
i__26069_27010 = G__27027;
continue;
}
} else {
}
}
break;
}

var seq__26070_27028 = cljs.core.seq(pmasks);
var chunk__26071_27029 = null;
var count__26072_27030 = (0);
var i__26073_27031 = (0);
while(true){
if((i__26073_27031 < count__26072_27030)){
var vec__26080_27032 = chunk__26071_27029.cljs$core$IIndexed$_nth$arity$2(null,i__26073_27031);
var pno_27033 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26080_27032,(0),null);
var pmask_27034 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26080_27032,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27033,"$ = ",pmask_27034,";");


var G__27035 = seq__26070_27028;
var G__27036 = chunk__26071_27029;
var G__27037 = count__26072_27030;
var G__27038 = (i__26073_27031 + (1));
seq__26070_27028 = G__27035;
chunk__26071_27029 = G__27036;
count__26072_27030 = G__27037;
i__26073_27031 = G__27038;
continue;
} else {
var temp__5825__auto___27039 = cljs.core.seq(seq__26070_27028);
if(temp__5825__auto___27039){
var seq__26070_27040__$1 = temp__5825__auto___27039;
if(cljs.core.chunked_seq_QMARK_(seq__26070_27040__$1)){
var c__5694__auto___27041 = cljs.core.chunk_first(seq__26070_27040__$1);
var G__27042 = cljs.core.chunk_rest(seq__26070_27040__$1);
var G__27043 = c__5694__auto___27041;
var G__27044 = cljs.core.count(c__5694__auto___27041);
var G__27045 = (0);
seq__26070_27028 = G__27042;
chunk__26071_27029 = G__27043;
count__26072_27030 = G__27044;
i__26073_27031 = G__27045;
continue;
} else {
var vec__26086_27046 = cljs.core.first(seq__26070_27040__$1);
var pno_27047 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26086_27046,(0),null);
var pmask_27048 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26086_27046,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27047,"$ = ",pmask_27048,";");


var G__27049 = cljs.core.next(seq__26070_27040__$1);
var G__27050 = null;
var G__27051 = (0);
var G__27052 = (0);
seq__26070_27028 = G__27049;
chunk__26071_27029 = G__27050;
count__26072_27030 = G__27051;
i__26073_27031 = G__27052;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26090){
var map__26091 = p__26090;
var map__26091__$1 = cljs.core.__destructure_map(map__26091);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26091__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26091__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26091__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26091__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26091__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26093){
var map__26094 = p__26093;
var map__26094__$1 = cljs.core.__destructure_map(map__26094);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26094__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26094__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26094__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26094__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26094__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26099 = cljs.core.seq(table);
var chunk__26100 = null;
var count__26101 = (0);
var i__26102 = (0);
while(true){
if((i__26102 < count__26101)){
var vec__26118 = chunk__26100.cljs$core$IIndexed$_nth$arity$2(null,i__26102);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26118,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26118,(1),null);
var ns_27054 = cljs.core.namespace(sym);
var name_27055 = cljs.core.name(sym);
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


var G__27057 = seq__26099;
var G__27058 = chunk__26100;
var G__27059 = count__26101;
var G__27060 = (i__26102 + (1));
seq__26099 = G__27057;
chunk__26100 = G__27058;
count__26101 = G__27059;
i__26102 = G__27060;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26099);
if(temp__5825__auto__){
var seq__26099__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26099__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26099__$1);
var G__27061 = cljs.core.chunk_rest(seq__26099__$1);
var G__27062 = c__5694__auto__;
var G__27063 = cljs.core.count(c__5694__auto__);
var G__27064 = (0);
seq__26099 = G__27061;
chunk__26100 = G__27062;
count__26101 = G__27063;
i__26102 = G__27064;
continue;
} else {
var vec__26121 = cljs.core.first(seq__26099__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26121,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26121,(1),null);
var ns_27065 = cljs.core.namespace(sym);
var name_27066 = cljs.core.name(sym);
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


var G__27067 = cljs.core.next(seq__26099__$1);
var G__27068 = null;
var G__27069 = (0);
var G__27070 = (0);
seq__26099 = G__27067;
chunk__26100 = G__27068;
count__26101 = G__27069;
i__26102 = G__27070;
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
var G__26127 = arguments.length;
switch (G__26127) {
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
var k_27072 = cljs.core.first(ks);
var vec__26128_27073 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27072);
var top_27074 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26128_27073,(0),null);
var prefix_SINGLEQUOTE__27075 = vec__26128_27073;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27072)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27075) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27074)) || (cljs.core.contains_QMARK_(known_externs,top_27074)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27075)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27074);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27075)),";");
}
} else {
}

var m_27076 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27072);
if(cljs.core.empty_QMARK_(m_27076)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27075,m_27076,top_level,known_externs);
}

var G__27077 = cljs.core.next(ks);
ks = G__27077;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

