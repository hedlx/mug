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
var map__25222 = s;
var map__25222__$1 = cljs.core.__destructure_map(map__25222);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25222__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25222__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25224 = info;
var map__25229 = G__25224;
var map__25229__$1 = cljs.core.__destructure_map(map__25229);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25229__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25224__$1 = G__25224;
while(true){
var d__$2 = d__$1;
var map__25232 = G__25224__$1;
var map__25232__$1 = cljs.core.__destructure_map(map__25232);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25232__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26101 = (d__$2 + (1));
var G__26102 = shadow__$1;
d__$1 = G__26101;
G__25224__$1 = G__26102;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25240){
var map__25241 = p__25240;
var map__25241__$1 = cljs.core.__destructure_map(map__25241);
var name_var = map__25241__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25241__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25241__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25242 = info;
var map__25242__$1 = cljs.core.__destructure_map(map__25242);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25242__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25242__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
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
var G__25301 = cp;
switch (G__25301) {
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
var seq__25302_26118 = cljs.core.seq(s);
var chunk__25303_26119 = null;
var count__25304_26120 = (0);
var i__25305_26121 = (0);
while(true){
if((i__25305_26121 < count__25304_26120)){
var c_26122 = chunk__25303_26119.cljs$core$IIndexed$_nth$arity$2(null,i__25305_26121);
sb.append(cljs.compiler.escape_char(c_26122));


var G__26123 = seq__25302_26118;
var G__26124 = chunk__25303_26119;
var G__26125 = count__25304_26120;
var G__26126 = (i__25305_26121 + (1));
seq__25302_26118 = G__26123;
chunk__25303_26119 = G__26124;
count__25304_26120 = G__26125;
i__25305_26121 = G__26126;
continue;
} else {
var temp__5825__auto___26127 = cljs.core.seq(seq__25302_26118);
if(temp__5825__auto___26127){
var seq__25302_26128__$1 = temp__5825__auto___26127;
if(cljs.core.chunked_seq_QMARK_(seq__25302_26128__$1)){
var c__5694__auto___26129 = cljs.core.chunk_first(seq__25302_26128__$1);
var G__26130 = cljs.core.chunk_rest(seq__25302_26128__$1);
var G__26131 = c__5694__auto___26129;
var G__26132 = cljs.core.count(c__5694__auto___26129);
var G__26133 = (0);
seq__25302_26118 = G__26130;
chunk__25303_26119 = G__26131;
count__25304_26120 = G__26132;
i__25305_26121 = G__26133;
continue;
} else {
var c_26134 = cljs.core.first(seq__25302_26128__$1);
sb.append(cljs.compiler.escape_char(c_26134));


var G__26135 = cljs.core.next(seq__25302_26128__$1);
var G__26136 = null;
var G__26137 = (0);
var G__26138 = (0);
seq__25302_26118 = G__26135;
chunk__25303_26119 = G__26136;
count__25304_26120 = G__26137;
i__25305_26121 = G__26138;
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
var map__25307_26139 = ast;
var map__25307_26140__$1 = cljs.core.__destructure_map(map__25307_26139);
var env_26141 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25307_26140__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26141))){
var map__25308_26142 = env_26141;
var map__25308_26143__$1 = cljs.core.__destructure_map(map__25308_26142);
var line_26144 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25308_26143__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26145 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25308_26143__$1,new cljs.core.Keyword(null,"column","column",2078222095));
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
var s_26150 = (function (){var G__25321 = a;
if((!(typeof a === 'string'))){
return G__25321.toString();
} else {
return G__25321;
}
})();
var temp__5829__auto___26151 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26151 == null)){
} else {
var sm_data_26152 = temp__5829__auto___26151;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26152,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25312_SHARP_){
return (p1__25312_SHARP_ + s_26150.length);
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

var seq__25323 = cljs.core.seq(xs);
var chunk__25324 = null;
var count__25325 = (0);
var i__25326 = (0);
while(true){
if((i__25326 < count__25325)){
var x = chunk__25324.cljs$core$IIndexed$_nth$arity$2(null,i__25326);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26153 = seq__25323;
var G__26154 = chunk__25324;
var G__26155 = count__25325;
var G__26156 = (i__25326 + (1));
seq__25323 = G__26153;
chunk__25324 = G__26154;
count__25325 = G__26155;
i__25326 = G__26156;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25323);
if(temp__5825__auto__){
var seq__25323__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25323__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25323__$1);
var G__26157 = cljs.core.chunk_rest(seq__25323__$1);
var G__26158 = c__5694__auto__;
var G__26159 = cljs.core.count(c__5694__auto__);
var G__26160 = (0);
seq__25323 = G__26157;
chunk__25324 = G__26158;
count__25325 = G__26159;
i__25326 = G__26160;
continue;
} else {
var x = cljs.core.first(seq__25323__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26164 = cljs.core.next(seq__25323__$1);
var G__26165 = null;
var G__26166 = (0);
var G__26167 = (0);
seq__25323 = G__26164;
chunk__25324 = G__26165;
count__25325 = G__26166;
i__25326 = G__26167;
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
var G__25339 = arguments.length;
switch (G__25339) {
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

var seq__25347_26175 = cljs.core.seq(xs);
var chunk__25348_26176 = null;
var count__25349_26177 = (0);
var i__25350_26178 = (0);
while(true){
if((i__25350_26178 < count__25349_26177)){
var x_26179 = chunk__25348_26176.cljs$core$IIndexed$_nth$arity$2(null,i__25350_26178);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26179);


var G__26180 = seq__25347_26175;
var G__26181 = chunk__25348_26176;
var G__26182 = count__25349_26177;
var G__26183 = (i__25350_26178 + (1));
seq__25347_26175 = G__26180;
chunk__25348_26176 = G__26181;
count__25349_26177 = G__26182;
i__25350_26178 = G__26183;
continue;
} else {
var temp__5825__auto___26184 = cljs.core.seq(seq__25347_26175);
if(temp__5825__auto___26184){
var seq__25347_26185__$1 = temp__5825__auto___26184;
if(cljs.core.chunked_seq_QMARK_(seq__25347_26185__$1)){
var c__5694__auto___26186 = cljs.core.chunk_first(seq__25347_26185__$1);
var G__26187 = cljs.core.chunk_rest(seq__25347_26185__$1);
var G__26188 = c__5694__auto___26186;
var G__26189 = cljs.core.count(c__5694__auto___26186);
var G__26190 = (0);
seq__25347_26175 = G__26187;
chunk__25348_26176 = G__26188;
count__25349_26177 = G__26189;
i__25350_26178 = G__26190;
continue;
} else {
var x_26191 = cljs.core.first(seq__25347_26185__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26191);


var G__26192 = cljs.core.next(seq__25347_26185__$1);
var G__26193 = null;
var G__26194 = (0);
var G__26195 = (0);
seq__25347_26175 = G__26192;
chunk__25348_26176 = G__26193;
count__25349_26177 = G__26194;
i__25350_26178 = G__26195;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25333){
var G__25334 = cljs.core.first(seq25333);
var seq25333__$1 = cljs.core.next(seq25333);
var G__25335 = cljs.core.first(seq25333__$1);
var seq25333__$2 = cljs.core.next(seq25333__$1);
var G__25336 = cljs.core.first(seq25333__$2);
var seq25333__$3 = cljs.core.next(seq25333__$2);
var G__25337 = cljs.core.first(seq25333__$3);
var seq25333__$4 = cljs.core.next(seq25333__$3);
var G__25338 = cljs.core.first(seq25333__$4);
var seq25333__$5 = cljs.core.next(seq25333__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25334,G__25335,G__25336,G__25337,G__25338,seq25333__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25361_26196 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25362_26197 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25363_26198 = true;
var _STAR_print_fn_STAR__temp_val__25364_26199 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25363_26198);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25364_26199);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25362_26197);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25361_26196);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25365 = cljs.core.get_global_hierarchy;
return (fexpr__25365.cljs$core$IFn$_invoke$arity$0 ? fexpr__25365.cljs$core$IFn$_invoke$arity$0() : fexpr__25365.call(null));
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
var vec__25367 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25367,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25367,(1),null);
var G__25370 = ns;
var G__25371 = name;
var G__25372 = (function (){
var G__25373 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25373) : cljs.compiler.emit_constant.call(null,G__25373));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25370,G__25371,G__25372) : cljs.compiler.emit_record_value.call(null,G__25370,G__25371,G__25372));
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
var G__25401 = (function (p1__25398_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25398_SHARP_);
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
var map__25404 = p__25403;
var map__25404__$1 = cljs.core.__destructure_map(map__25404);
var ast = map__25404__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25404__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25404__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25404__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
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
var info__$2 = (function (){var G__25411 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25411,reserved);
} else {
return G__25411;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25412_26204 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25412_26205__$1 = (((G__25412_26204 instanceof cljs.core.Keyword))?G__25412_26204.fqn:null);
switch (G__25412_26205__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25420){
var map__25421 = p__25420;
var map__25421__$1 = cljs.core.__destructure_map(map__25421);
var arg = map__25421__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25422 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25422__$1 = cljs.core.__destructure_map(map__25422);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25422__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25442){
var map__25443 = p__25442;
var map__25443__$1 = cljs.core.__destructure_map(map__25443);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25443__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25443__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25443__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25444_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25444_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25445 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25445) : comma_sep.call(null,G__25445));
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
var vec__25470_26214 = items_26213__$1;
var seq__25471_26215 = cljs.core.seq(vec__25470_26214);
var first__25472_26216 = cljs.core.first(seq__25471_26215);
var seq__25471_26217__$1 = cljs.core.next(seq__25471_26215);
var vec__25473_26218 = first__25472_26216;
var k_26219 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25473_26218,(0),null);
var v_26220 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25473_26218,(1),null);
var r_26221 = seq__25471_26217__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26219),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26220) : emit_js_object_val.call(null,v_26220)));

var seq__25476_26222 = cljs.core.seq(r_26221);
var chunk__25477_26223 = null;
var count__25478_26224 = (0);
var i__25479_26225 = (0);
while(true){
if((i__25479_26225 < count__25478_26224)){
var vec__25486_26226 = chunk__25477_26223.cljs$core$IIndexed$_nth$arity$2(null,i__25479_26225);
var k_26227__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25486_26226,(0),null);
var v_26228__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25486_26226,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26227__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26228__$1) : emit_js_object_val.call(null,v_26228__$1)));


var G__26229 = seq__25476_26222;
var G__26230 = chunk__25477_26223;
var G__26231 = count__25478_26224;
var G__26232 = (i__25479_26225 + (1));
seq__25476_26222 = G__26229;
chunk__25477_26223 = G__26230;
count__25478_26224 = G__26231;
i__25479_26225 = G__26232;
continue;
} else {
var temp__5825__auto___26233__$1 = cljs.core.seq(seq__25476_26222);
if(temp__5825__auto___26233__$1){
var seq__25476_26234__$1 = temp__5825__auto___26233__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25476_26234__$1)){
var c__5694__auto___26235 = cljs.core.chunk_first(seq__25476_26234__$1);
var G__26236 = cljs.core.chunk_rest(seq__25476_26234__$1);
var G__26237 = c__5694__auto___26235;
var G__26238 = cljs.core.count(c__5694__auto___26235);
var G__26239 = (0);
seq__25476_26222 = G__26236;
chunk__25477_26223 = G__26237;
count__25478_26224 = G__26238;
i__25479_26225 = G__26239;
continue;
} else {
var vec__25489_26240 = cljs.core.first(seq__25476_26234__$1);
var k_26241__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25489_26240,(0),null);
var v_26242__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25489_26240,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26241__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26242__$1) : emit_js_object_val.call(null,v_26242__$1)));


var G__26243 = cljs.core.next(seq__25476_26234__$1);
var G__26244 = null;
var G__26245 = (0);
var G__26246 = (0);
seq__25476_26222 = G__26243;
chunk__25477_26223 = G__26244;
count__25478_26224 = G__26245;
i__25479_26225 = G__26246;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25493){
var map__25494 = p__25493;
var map__25494__$1 = cljs.core.__destructure_map(map__25494);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25494__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25494__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25494__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25495){
var map__25496 = p__25495;
var map__25496__$1 = cljs.core.__destructure_map(map__25496);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25496__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25496__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25502){
var map__25503 = p__25502;
var map__25503__$1 = cljs.core.__destructure_map(map__25503);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25503__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25504){
var map__25505 = p__25504;
var map__25505__$1 = cljs.core.__destructure_map(map__25505);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25505__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25505__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25508 = cljs.analyzer.unwrap_quote(expr);
var map__25508__$1 = cljs.core.__destructure_map(map__25508);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25508__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25508__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25508__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25509 = cljs.analyzer.unwrap_quote(expr);
var map__25509__$1 = cljs.core.__destructure_map(map__25509);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25509__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25509__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25509__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25511 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25510 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25510.cljs$core$IFn$_invoke$arity$1 ? fexpr__25510.cljs$core$IFn$_invoke$arity$1(G__25511) : fexpr__25510.call(null,G__25511));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25512){
var map__25513 = p__25512;
var map__25513__$1 = cljs.core.__destructure_map(map__25513);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25513__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25513__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25513__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25513__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25513__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25514){
var map__25515 = p__25514;
var map__25515__$1 = cljs.core.__destructure_map(map__25515);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25515__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25516){
var map__25517 = p__25516;
var map__25517__$1 = cljs.core.__destructure_map(map__25517);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25517__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25518){
var map__25519 = p__25518;
var map__25519__$1 = cljs.core.__destructure_map(map__25519);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25519__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25519__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25519__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25519__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25536_26256 = chunk__25521_26252.cljs$core$IIndexed$_nth$arity$2(null,i__25523_26254);
var map__25536_26257__$1 = cljs.core.__destructure_map(map__25536_26256);
var ts_26258 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25536_26257__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25537_26259 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25536_26257__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25537_26260__$1 = cljs.core.__destructure_map(map__25537_26259);
var then_26261 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25537_26260__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25538_26265 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26258));
var chunk__25539_26266 = null;
var count__25540_26267 = (0);
var i__25541_26268 = (0);
while(true){
if((i__25541_26268 < count__25540_26267)){
var test_26269 = chunk__25539_26266.cljs$core$IIndexed$_nth$arity$2(null,i__25541_26268);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26269,":");


var G__26270 = seq__25538_26265;
var G__26271 = chunk__25539_26266;
var G__26272 = count__25540_26267;
var G__26273 = (i__25541_26268 + (1));
seq__25538_26265 = G__26270;
chunk__25539_26266 = G__26271;
count__25540_26267 = G__26272;
i__25541_26268 = G__26273;
continue;
} else {
var temp__5825__auto___26274 = cljs.core.seq(seq__25538_26265);
if(temp__5825__auto___26274){
var seq__25538_26275__$1 = temp__5825__auto___26274;
if(cljs.core.chunked_seq_QMARK_(seq__25538_26275__$1)){
var c__5694__auto___26276 = cljs.core.chunk_first(seq__25538_26275__$1);
var G__26277 = cljs.core.chunk_rest(seq__25538_26275__$1);
var G__26278 = c__5694__auto___26276;
var G__26279 = cljs.core.count(c__5694__auto___26276);
var G__26280 = (0);
seq__25538_26265 = G__26277;
chunk__25539_26266 = G__26278;
count__25540_26267 = G__26279;
i__25541_26268 = G__26280;
continue;
} else {
var test_26281 = cljs.core.first(seq__25538_26275__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26281,":");


var G__26282 = cljs.core.next(seq__25538_26275__$1);
var G__26283 = null;
var G__26284 = (0);
var G__26285 = (0);
seq__25538_26265 = G__26282;
chunk__25539_26266 = G__26283;
count__25540_26267 = G__26284;
i__25541_26268 = G__26285;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26261);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26261);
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
var map__25545_26297 = cljs.core.first(seq__25520_26291__$1);
var map__25545_26298__$1 = cljs.core.__destructure_map(map__25545_26297);
var ts_26299 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545_26298__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25546_26300 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25545_26298__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25546_26301__$1 = cljs.core.__destructure_map(map__25546_26300);
var then_26302 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25546_26301__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25547_26303 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26299));
var chunk__25548_26304 = null;
var count__25549_26305 = (0);
var i__25550_26306 = (0);
while(true){
if((i__25550_26306 < count__25549_26305)){
var test_26307 = chunk__25548_26304.cljs$core$IIndexed$_nth$arity$2(null,i__25550_26306);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26307,":");


var G__26308 = seq__25547_26303;
var G__26309 = chunk__25548_26304;
var G__26310 = count__25549_26305;
var G__26311 = (i__25550_26306 + (1));
seq__25547_26303 = G__26308;
chunk__25548_26304 = G__26309;
count__25549_26305 = G__26310;
i__25550_26306 = G__26311;
continue;
} else {
var temp__5825__auto___26312__$1 = cljs.core.seq(seq__25547_26303);
if(temp__5825__auto___26312__$1){
var seq__25547_26313__$1 = temp__5825__auto___26312__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25547_26313__$1)){
var c__5694__auto___26314 = cljs.core.chunk_first(seq__25547_26313__$1);
var G__26315 = cljs.core.chunk_rest(seq__25547_26313__$1);
var G__26316 = c__5694__auto___26314;
var G__26317 = cljs.core.count(c__5694__auto___26314);
var G__26318 = (0);
seq__25547_26303 = G__26315;
chunk__25548_26304 = G__26316;
count__25549_26305 = G__26317;
i__25550_26306 = G__26318;
continue;
} else {
var test_26319 = cljs.core.first(seq__25547_26313__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26319,":");


var G__26320 = cljs.core.next(seq__25547_26313__$1);
var G__26321 = null;
var G__26322 = (0);
var G__26323 = (0);
seq__25547_26303 = G__26320;
chunk__25548_26304 = G__26321;
count__25549_26305 = G__26322;
i__25550_26306 = G__26323;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25551){
var map__25552 = p__25551;
var map__25552__$1 = cljs.core.__destructure_map(map__25552);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25552__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var G__25570 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25569 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25569.cljs$core$IFn$_invoke$arity$1 ? fexpr__25569.cljs$core$IFn$_invoke$arity$1(G__25570) : fexpr__25569.call(null,G__25570));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25573 = arguments.length;
switch (G__25573) {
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
var vec__25584 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25571_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25571_SHARP_);
} else {
return p1__25571_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25585 = cljs.core.seq(vec__25584);
var first__25586 = cljs.core.first(seq__25585);
var seq__25585__$1 = cljs.core.next(seq__25585);
var x = first__25586;
var ys = seq__25585__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25587 = cljs.core.seq(ys);
var chunk__25588 = null;
var count__25589 = (0);
var i__25590 = (0);
while(true){
if((i__25590 < count__25589)){
var next_line = chunk__25588.cljs$core$IIndexed$_nth$arity$2(null,i__25590);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26329 = seq__25587;
var G__26330 = chunk__25588;
var G__26331 = count__25589;
var G__26332 = (i__25590 + (1));
seq__25587 = G__26329;
chunk__25588 = G__26330;
count__25589 = G__26331;
i__25590 = G__26332;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25587);
if(temp__5825__auto__){
var seq__25587__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25587__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25587__$1);
var G__26333 = cljs.core.chunk_rest(seq__25587__$1);
var G__26334 = c__5694__auto__;
var G__26335 = cljs.core.count(c__5694__auto__);
var G__26336 = (0);
seq__25587 = G__26333;
chunk__25588 = G__26334;
count__25589 = G__26335;
i__25590 = G__26336;
continue;
} else {
var next_line = cljs.core.first(seq__25587__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26337 = cljs.core.next(seq__25587__$1);
var G__26338 = null;
var G__26339 = (0);
var G__26340 = (0);
seq__25587 = G__26337;
chunk__25588 = G__26338;
count__25589 = G__26339;
i__25590 = G__26340;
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

var seq__25595_26341 = cljs.core.seq(docs__$2);
var chunk__25596_26342 = null;
var count__25597_26343 = (0);
var i__25598_26344 = (0);
while(true){
if((i__25598_26344 < count__25597_26343)){
var e_26345 = chunk__25596_26342.cljs$core$IIndexed$_nth$arity$2(null,i__25598_26344);
if(cljs.core.truth_(e_26345)){
print_comment_lines(e_26345);
} else {
}


var G__26346 = seq__25595_26341;
var G__26347 = chunk__25596_26342;
var G__26348 = count__25597_26343;
var G__26349 = (i__25598_26344 + (1));
seq__25595_26341 = G__26346;
chunk__25596_26342 = G__26347;
count__25597_26343 = G__26348;
i__25598_26344 = G__26349;
continue;
} else {
var temp__5825__auto___26350 = cljs.core.seq(seq__25595_26341);
if(temp__5825__auto___26350){
var seq__25595_26351__$1 = temp__5825__auto___26350;
if(cljs.core.chunked_seq_QMARK_(seq__25595_26351__$1)){
var c__5694__auto___26352 = cljs.core.chunk_first(seq__25595_26351__$1);
var G__26353 = cljs.core.chunk_rest(seq__25595_26351__$1);
var G__26354 = c__5694__auto___26352;
var G__26355 = cljs.core.count(c__5694__auto___26352);
var G__26356 = (0);
seq__25595_26341 = G__26353;
chunk__25596_26342 = G__26354;
count__25597_26343 = G__26355;
i__25598_26344 = G__26356;
continue;
} else {
var e_26357 = cljs.core.first(seq__25595_26351__$1);
if(cljs.core.truth_(e_26357)){
print_comment_lines(e_26357);
} else {
}


var G__26358 = cljs.core.next(seq__25595_26351__$1);
var G__26359 = null;
var G__26360 = (0);
var G__26361 = (0);
seq__25595_26341 = G__26358;
chunk__25596_26342 = G__26359;
count__25597_26343 = G__26360;
i__25598_26344 = G__26361;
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
var and__5160__auto__ = cljs.core.some((function (p1__25600_SHARP_){
return goog.string.startsWith(p1__25600_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25601){
var map__25602 = p__25601;
var map__25602__$1 = cljs.core.__destructure_map(map__25602);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25602__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25604){
var map__25605 = p__25604;
var map__25605__$1 = cljs.core.__destructure_map(map__25605);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25605__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25605__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25605__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25609_26362 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25610_26363 = null;
var count__25611_26364 = (0);
var i__25612_26365 = (0);
while(true){
if((i__25612_26365 < count__25611_26364)){
var vec__25620_26366 = chunk__25610_26363.cljs$core$IIndexed$_nth$arity$2(null,i__25612_26365);
var i_26367 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25620_26366,(0),null);
var param_26368 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25620_26366,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26368);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26369 = seq__25609_26362;
var G__26370 = chunk__25610_26363;
var G__26371 = count__25611_26364;
var G__26372 = (i__25612_26365 + (1));
seq__25609_26362 = G__26369;
chunk__25610_26363 = G__26370;
count__25611_26364 = G__26371;
i__25612_26365 = G__26372;
continue;
} else {
var temp__5825__auto___26373 = cljs.core.seq(seq__25609_26362);
if(temp__5825__auto___26373){
var seq__25609_26374__$1 = temp__5825__auto___26373;
if(cljs.core.chunked_seq_QMARK_(seq__25609_26374__$1)){
var c__5694__auto___26375 = cljs.core.chunk_first(seq__25609_26374__$1);
var G__26376 = cljs.core.chunk_rest(seq__25609_26374__$1);
var G__26377 = c__5694__auto___26375;
var G__26378 = cljs.core.count(c__5694__auto___26375);
var G__26379 = (0);
seq__25609_26362 = G__26376;
chunk__25610_26363 = G__26377;
count__25611_26364 = G__26378;
i__25612_26365 = G__26379;
continue;
} else {
var vec__25623_26380 = cljs.core.first(seq__25609_26374__$1);
var i_26381 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25623_26380,(0),null);
var param_26382 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25623_26380,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26382);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26383 = cljs.core.next(seq__25609_26374__$1);
var G__26384 = null;
var G__26385 = (0);
var G__26386 = (0);
seq__25609_26362 = G__26383;
chunk__25610_26363 = G__26384;
count__25611_26364 = G__26385;
i__25612_26365 = G__26386;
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

var seq__25627_26387 = cljs.core.seq(params);
var chunk__25628_26388 = null;
var count__25629_26389 = (0);
var i__25630_26390 = (0);
while(true){
if((i__25630_26390 < count__25629_26389)){
var param_26391 = chunk__25628_26388.cljs$core$IIndexed$_nth$arity$2(null,i__25630_26390);
cljs.compiler.emit(param_26391);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26391,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26392 = seq__25627_26387;
var G__26393 = chunk__25628_26388;
var G__26394 = count__25629_26389;
var G__26395 = (i__25630_26390 + (1));
seq__25627_26387 = G__26392;
chunk__25628_26388 = G__26393;
count__25629_26389 = G__26394;
i__25630_26390 = G__26395;
continue;
} else {
var temp__5825__auto___26396 = cljs.core.seq(seq__25627_26387);
if(temp__5825__auto___26396){
var seq__25627_26397__$1 = temp__5825__auto___26396;
if(cljs.core.chunked_seq_QMARK_(seq__25627_26397__$1)){
var c__5694__auto___26398 = cljs.core.chunk_first(seq__25627_26397__$1);
var G__26399 = cljs.core.chunk_rest(seq__25627_26397__$1);
var G__26400 = c__5694__auto___26398;
var G__26401 = cljs.core.count(c__5694__auto___26398);
var G__26402 = (0);
seq__25627_26387 = G__26399;
chunk__25628_26388 = G__26400;
count__25629_26389 = G__26401;
i__25630_26390 = G__26402;
continue;
} else {
var param_26403 = cljs.core.first(seq__25627_26397__$1);
cljs.compiler.emit(param_26403);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26403,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26404 = cljs.core.next(seq__25627_26397__$1);
var G__26405 = null;
var G__26406 = (0);
var G__26407 = (0);
seq__25627_26387 = G__26404;
chunk__25628_26388 = G__26405;
count__25629_26389 = G__26406;
i__25630_26390 = G__26407;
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

var seq__25645_26411 = cljs.core.seq(params);
var chunk__25646_26412 = null;
var count__25647_26413 = (0);
var i__25648_26414 = (0);
while(true){
if((i__25648_26414 < count__25647_26413)){
var param_26415 = chunk__25646_26412.cljs$core$IIndexed$_nth$arity$2(null,i__25648_26414);
cljs.compiler.emit(param_26415);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26415,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26416 = seq__25645_26411;
var G__26417 = chunk__25646_26412;
var G__26418 = count__25647_26413;
var G__26419 = (i__25648_26414 + (1));
seq__25645_26411 = G__26416;
chunk__25646_26412 = G__26417;
count__25647_26413 = G__26418;
i__25648_26414 = G__26419;
continue;
} else {
var temp__5825__auto___26420 = cljs.core.seq(seq__25645_26411);
if(temp__5825__auto___26420){
var seq__25645_26421__$1 = temp__5825__auto___26420;
if(cljs.core.chunked_seq_QMARK_(seq__25645_26421__$1)){
var c__5694__auto___26422 = cljs.core.chunk_first(seq__25645_26421__$1);
var G__26423 = cljs.core.chunk_rest(seq__25645_26421__$1);
var G__26424 = c__5694__auto___26422;
var G__26425 = cljs.core.count(c__5694__auto___26422);
var G__26426 = (0);
seq__25645_26411 = G__26423;
chunk__25646_26412 = G__26424;
count__25647_26413 = G__26425;
i__25648_26414 = G__26426;
continue;
} else {
var param_26427 = cljs.core.first(seq__25645_26421__$1);
cljs.compiler.emit(param_26427);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26427,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26428 = cljs.core.next(seq__25645_26421__$1);
var G__26429 = null;
var G__26430 = (0);
var G__26431 = (0);
seq__25645_26411 = G__26428;
chunk__25646_26412 = G__26429;
count__25647_26413 = G__26430;
i__25648_26414 = G__26431;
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
var seq__25653 = cljs.core.seq(params);
var chunk__25654 = null;
var count__25655 = (0);
var i__25656 = (0);
while(true){
if((i__25656 < count__25655)){
var param = chunk__25654.cljs$core$IIndexed$_nth$arity$2(null,i__25656);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26432 = seq__25653;
var G__26433 = chunk__25654;
var G__26434 = count__25655;
var G__26435 = (i__25656 + (1));
seq__25653 = G__26432;
chunk__25654 = G__26433;
count__25655 = G__26434;
i__25656 = G__26435;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25653);
if(temp__5825__auto__){
var seq__25653__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25653__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25653__$1);
var G__26436 = cljs.core.chunk_rest(seq__25653__$1);
var G__26437 = c__5694__auto__;
var G__26438 = cljs.core.count(c__5694__auto__);
var G__26439 = (0);
seq__25653 = G__26436;
chunk__25654 = G__26437;
count__25655 = G__26438;
i__25656 = G__26439;
continue;
} else {
var param = cljs.core.first(seq__25653__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26440 = cljs.core.next(seq__25653__$1);
var G__26441 = null;
var G__26442 = (0);
var G__26443 = (0);
seq__25653 = G__26440;
chunk__25654 = G__26441;
count__25655 = G__26442;
i__25656 = G__26443;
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
var map__25683 = p__25681;
var map__25683__$1 = cljs.core.__destructure_map(map__25683);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25683__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25697){
var map__25698 = p__25697;
var map__25698__$1 = cljs.core.__destructure_map(map__25698);
var f = map__25698__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26444__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26445 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26444__$1);
var delegate_name_26446 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26445)+"__delegate");
var async_26447 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26446," = ",(cljs.core.truth_(async_26447)?"async ":null),"function (");

var seq__25699_26448 = cljs.core.seq(params);
var chunk__25700_26449 = null;
var count__25701_26450 = (0);
var i__25702_26451 = (0);
while(true){
if((i__25702_26451 < count__25701_26450)){
var param_26452 = chunk__25700_26449.cljs$core$IIndexed$_nth$arity$2(null,i__25702_26451);
cljs.compiler.emit(param_26452);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26452,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26453 = seq__25699_26448;
var G__26454 = chunk__25700_26449;
var G__26455 = count__25701_26450;
var G__26456 = (i__25702_26451 + (1));
seq__25699_26448 = G__26453;
chunk__25700_26449 = G__26454;
count__25701_26450 = G__26455;
i__25702_26451 = G__26456;
continue;
} else {
var temp__5825__auto___26457 = cljs.core.seq(seq__25699_26448);
if(temp__5825__auto___26457){
var seq__25699_26458__$1 = temp__5825__auto___26457;
if(cljs.core.chunked_seq_QMARK_(seq__25699_26458__$1)){
var c__5694__auto___26459 = cljs.core.chunk_first(seq__25699_26458__$1);
var G__26460 = cljs.core.chunk_rest(seq__25699_26458__$1);
var G__26461 = c__5694__auto___26459;
var G__26462 = cljs.core.count(c__5694__auto___26459);
var G__26463 = (0);
seq__25699_26448 = G__26460;
chunk__25700_26449 = G__26461;
count__25701_26450 = G__26462;
i__25702_26451 = G__26463;
continue;
} else {
var param_26464 = cljs.core.first(seq__25699_26458__$1);
cljs.compiler.emit(param_26464);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26464,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26465 = cljs.core.next(seq__25699_26458__$1);
var G__26466 = null;
var G__26467 = (0);
var G__26468 = (0);
seq__25699_26448 = G__26465;
chunk__25700_26449 = G__26466;
count__25701_26450 = G__26467;
i__25702_26451 = G__26468;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26445," = ",(cljs.core.truth_(async_26447)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26472 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26472,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26446,".call(this,");

var seq__25727_26473 = cljs.core.seq(params);
var chunk__25728_26474 = null;
var count__25729_26475 = (0);
var i__25730_26476 = (0);
while(true){
if((i__25730_26476 < count__25729_26475)){
var param_26477 = chunk__25728_26474.cljs$core$IIndexed$_nth$arity$2(null,i__25730_26476);
cljs.compiler.emit(param_26477);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26477,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26478 = seq__25727_26473;
var G__26479 = chunk__25728_26474;
var G__26480 = count__25729_26475;
var G__26481 = (i__25730_26476 + (1));
seq__25727_26473 = G__26478;
chunk__25728_26474 = G__26479;
count__25729_26475 = G__26480;
i__25730_26476 = G__26481;
continue;
} else {
var temp__5825__auto___26482 = cljs.core.seq(seq__25727_26473);
if(temp__5825__auto___26482){
var seq__25727_26483__$1 = temp__5825__auto___26482;
if(cljs.core.chunked_seq_QMARK_(seq__25727_26483__$1)){
var c__5694__auto___26484 = cljs.core.chunk_first(seq__25727_26483__$1);
var G__26485 = cljs.core.chunk_rest(seq__25727_26483__$1);
var G__26486 = c__5694__auto___26484;
var G__26487 = cljs.core.count(c__5694__auto___26484);
var G__26488 = (0);
seq__25727_26473 = G__26485;
chunk__25728_26474 = G__26486;
count__25729_26475 = G__26487;
i__25730_26476 = G__26488;
continue;
} else {
var param_26489 = cljs.core.first(seq__25727_26483__$1);
cljs.compiler.emit(param_26489);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26489,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26490 = cljs.core.next(seq__25727_26483__$1);
var G__26491 = null;
var G__26492 = (0);
var G__26493 = (0);
seq__25727_26473 = G__26490;
chunk__25728_26474 = G__26491;
count__25729_26475 = G__26492;
i__25730_26476 = G__26493;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26445,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26445,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26444__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26445,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26446,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26445,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25740){
var map__25741 = p__25740;
var map__25741__$1 = cljs.core.__destructure_map(map__25741);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25741__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25736_SHARP_){
var and__5160__auto__ = p1__25736_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25736_SHARP_));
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
var name_26494__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26495 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26494__$1);
var maxparams_26496 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26497 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26495)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26498 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25737_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25737_SHARP_)));
}),cljs.core.seq(mmap_26497));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26495," = null;");

var seq__25742_26499 = cljs.core.seq(ms_26498);
var chunk__25743_26500 = null;
var count__25744_26501 = (0);
var i__25745_26502 = (0);
while(true){
if((i__25745_26502 < count__25744_26501)){
var vec__25752_26503 = chunk__25743_26500.cljs$core$IIndexed$_nth$arity$2(null,i__25745_26502);
var n_26504 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25752_26503,(0),null);
var meth_26505 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25752_26503,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26504," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26505))){
cljs.compiler.emit_variadic_fn_method(meth_26505);
} else {
cljs.compiler.emit_fn_method(meth_26505);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26506 = seq__25742_26499;
var G__26507 = chunk__25743_26500;
var G__26508 = count__25744_26501;
var G__26509 = (i__25745_26502 + (1));
seq__25742_26499 = G__26506;
chunk__25743_26500 = G__26507;
count__25744_26501 = G__26508;
i__25745_26502 = G__26509;
continue;
} else {
var temp__5825__auto___26510 = cljs.core.seq(seq__25742_26499);
if(temp__5825__auto___26510){
var seq__25742_26511__$1 = temp__5825__auto___26510;
if(cljs.core.chunked_seq_QMARK_(seq__25742_26511__$1)){
var c__5694__auto___26512 = cljs.core.chunk_first(seq__25742_26511__$1);
var G__26513 = cljs.core.chunk_rest(seq__25742_26511__$1);
var G__26514 = c__5694__auto___26512;
var G__26515 = cljs.core.count(c__5694__auto___26512);
var G__26516 = (0);
seq__25742_26499 = G__26513;
chunk__25743_26500 = G__26514;
count__25744_26501 = G__26515;
i__25745_26502 = G__26516;
continue;
} else {
var vec__25760_26517 = cljs.core.first(seq__25742_26511__$1);
var n_26518 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25760_26517,(0),null);
var meth_26519 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25760_26517,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26518," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26519))){
cljs.compiler.emit_variadic_fn_method(meth_26519);
} else {
cljs.compiler.emit_fn_method(meth_26519);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26520 = cljs.core.next(seq__25742_26511__$1);
var G__26521 = null;
var G__26522 = (0);
var G__26523 = (0);
seq__25742_26499 = G__26520;
chunk__25743_26500 = G__26521;
count__25744_26501 = G__26522;
i__25745_26502 = G__26523;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26495," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26496),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26496)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26496));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25763_26524 = cljs.core.seq(ms_26498);
var chunk__25766_26525 = null;
var count__25767_26526 = (0);
var i__25768_26527 = (0);
while(true){
if((i__25768_26527 < count__25767_26526)){
var vec__25800_26528 = chunk__25766_26525.cljs$core$IIndexed$_nth$arity$2(null,i__25768_26527);
var n_26529 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25800_26528,(0),null);
var meth_26530 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25800_26528,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26530))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26531 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26531," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26532 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26531," = new cljs.core.IndexedSeq(",a_26532,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26529,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26496)),(((cljs.core.count(maxparams_26496) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26531,");"], 0));
} else {
var pcnt_26533 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26530));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26533,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26529,".call(this",(((pcnt_26533 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26533,maxparams_26496)),null,(1),null)),(2),null))),");");
}


var G__26534 = seq__25763_26524;
var G__26535 = chunk__25766_26525;
var G__26536 = count__25767_26526;
var G__26537 = (i__25768_26527 + (1));
seq__25763_26524 = G__26534;
chunk__25766_26525 = G__26535;
count__25767_26526 = G__26536;
i__25768_26527 = G__26537;
continue;
} else {
var temp__5825__auto___26538 = cljs.core.seq(seq__25763_26524);
if(temp__5825__auto___26538){
var seq__25763_26539__$1 = temp__5825__auto___26538;
if(cljs.core.chunked_seq_QMARK_(seq__25763_26539__$1)){
var c__5694__auto___26540 = cljs.core.chunk_first(seq__25763_26539__$1);
var G__26541 = cljs.core.chunk_rest(seq__25763_26539__$1);
var G__26542 = c__5694__auto___26540;
var G__26543 = cljs.core.count(c__5694__auto___26540);
var G__26544 = (0);
seq__25763_26524 = G__26541;
chunk__25766_26525 = G__26542;
count__25767_26526 = G__26543;
i__25768_26527 = G__26544;
continue;
} else {
var vec__25803_26545 = cljs.core.first(seq__25763_26539__$1);
var n_26546 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25803_26545,(0),null);
var meth_26547 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25803_26545,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26547))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26548 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26548," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26549 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26548," = new cljs.core.IndexedSeq(",a_26549,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26546,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26496)),(((cljs.core.count(maxparams_26496) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26548,");"], 0));
} else {
var pcnt_26550 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26547));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26550,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26546,".call(this",(((pcnt_26550 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26550,maxparams_26496)),null,(1),null)),(2),null))),");");
}


var G__26551 = cljs.core.next(seq__25763_26539__$1);
var G__26552 = null;
var G__26553 = (0);
var G__26554 = (0);
seq__25763_26524 = G__26551;
chunk__25766_26525 = G__26552;
count__25767_26526 = G__26553;
i__25768_26527 = G__26554;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26555 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26498)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26555,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26495,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26495,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25739_SHARP_){
var vec__25808 = p1__25739_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25808,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25808,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26498),".cljs$lang$applyTo;");
} else {
}

var seq__25811_26556 = cljs.core.seq(ms_26498);
var chunk__25812_26557 = null;
var count__25813_26558 = (0);
var i__25814_26559 = (0);
while(true){
if((i__25814_26559 < count__25813_26558)){
var vec__25829_26560 = chunk__25812_26557.cljs$core$IIndexed$_nth$arity$2(null,i__25814_26559);
var n_26561 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25829_26560,(0),null);
var meth_26562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25829_26560,(1),null);
var c_26563 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26562));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26562))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26495,".cljs$core$IFn$_invoke$arity$variadic = ",n_26561,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26495,".cljs$core$IFn$_invoke$arity$",c_26563," = ",n_26561,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26564 = seq__25811_26556;
var G__26565 = chunk__25812_26557;
var G__26566 = count__25813_26558;
var G__26567 = (i__25814_26559 + (1));
seq__25811_26556 = G__26564;
chunk__25812_26557 = G__26565;
count__25813_26558 = G__26566;
i__25814_26559 = G__26567;
continue;
} else {
var temp__5825__auto___26568 = cljs.core.seq(seq__25811_26556);
if(temp__5825__auto___26568){
var seq__25811_26569__$1 = temp__5825__auto___26568;
if(cljs.core.chunked_seq_QMARK_(seq__25811_26569__$1)){
var c__5694__auto___26570 = cljs.core.chunk_first(seq__25811_26569__$1);
var G__26571 = cljs.core.chunk_rest(seq__25811_26569__$1);
var G__26572 = c__5694__auto___26570;
var G__26573 = cljs.core.count(c__5694__auto___26570);
var G__26574 = (0);
seq__25811_26556 = G__26571;
chunk__25812_26557 = G__26572;
count__25813_26558 = G__26573;
i__25814_26559 = G__26574;
continue;
} else {
var vec__25851_26575 = cljs.core.first(seq__25811_26569__$1);
var n_26576 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25851_26575,(0),null);
var meth_26577 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25851_26575,(1),null);
var c_26578 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26577));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26577))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26495,".cljs$core$IFn$_invoke$arity$variadic = ",n_26576,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26495,".cljs$core$IFn$_invoke$arity$",c_26578," = ",n_26576,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26579 = cljs.core.next(seq__25811_26569__$1);
var G__26580 = null;
var G__26581 = (0);
var G__26582 = (0);
seq__25811_26556 = G__26579;
chunk__25812_26557 = G__26580;
count__25813_26558 = G__26581;
i__25814_26559 = G__26582;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26495,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__25859){
var map__25860 = p__25859;
var map__25860__$1 = cljs.core.__destructure_map(map__25860);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__25863_26583 = cljs.core.seq(statements);
var chunk__25864_26584 = null;
var count__25865_26585 = (0);
var i__25866_26586 = (0);
while(true){
if((i__25866_26586 < count__25865_26585)){
var s_26587 = chunk__25864_26584.cljs$core$IIndexed$_nth$arity$2(null,i__25866_26586);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26587);


var G__26588 = seq__25863_26583;
var G__26589 = chunk__25864_26584;
var G__26590 = count__25865_26585;
var G__26591 = (i__25866_26586 + (1));
seq__25863_26583 = G__26588;
chunk__25864_26584 = G__26589;
count__25865_26585 = G__26590;
i__25866_26586 = G__26591;
continue;
} else {
var temp__5825__auto___26592 = cljs.core.seq(seq__25863_26583);
if(temp__5825__auto___26592){
var seq__25863_26593__$1 = temp__5825__auto___26592;
if(cljs.core.chunked_seq_QMARK_(seq__25863_26593__$1)){
var c__5694__auto___26594 = cljs.core.chunk_first(seq__25863_26593__$1);
var G__26595 = cljs.core.chunk_rest(seq__25863_26593__$1);
var G__26596 = c__5694__auto___26594;
var G__26597 = cljs.core.count(c__5694__auto___26594);
var G__26598 = (0);
seq__25863_26583 = G__26595;
chunk__25864_26584 = G__26596;
count__25865_26585 = G__26597;
i__25866_26586 = G__26598;
continue;
} else {
var s_26599 = cljs.core.first(seq__25863_26593__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26599);


var G__26600 = cljs.core.next(seq__25863_26593__$1);
var G__26601 = null;
var G__26602 = (0);
var G__26603 = (0);
seq__25863_26583 = G__26600;
chunk__25864_26584 = G__26601;
count__25865_26585 = G__26602;
i__25866_26586 = G__26603;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__25869){
var map__25870 = p__25869;
var map__25870__$1 = cljs.core.__destructure_map(map__25870);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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

var _STAR_lexical_renames_STAR__orig_val__25875_26604 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__25876_26605 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__25876_26605);

try{var seq__25877_26606 = cljs.core.seq(bindings);
var chunk__25878_26607 = null;
var count__25879_26608 = (0);
var i__25880_26609 = (0);
while(true){
if((i__25880_26609 < count__25879_26608)){
var map__25885_26610 = chunk__25878_26607.cljs$core$IIndexed$_nth$arity$2(null,i__25880_26609);
var map__25885_26611__$1 = cljs.core.__destructure_map(map__25885_26610);
var binding_26612 = map__25885_26611__$1;
var init_26613 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25885_26611__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26612);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26613,";");


var G__26614 = seq__25877_26606;
var G__26615 = chunk__25878_26607;
var G__26616 = count__25879_26608;
var G__26617 = (i__25880_26609 + (1));
seq__25877_26606 = G__26614;
chunk__25878_26607 = G__26615;
count__25879_26608 = G__26616;
i__25880_26609 = G__26617;
continue;
} else {
var temp__5825__auto___26618 = cljs.core.seq(seq__25877_26606);
if(temp__5825__auto___26618){
var seq__25877_26619__$1 = temp__5825__auto___26618;
if(cljs.core.chunked_seq_QMARK_(seq__25877_26619__$1)){
var c__5694__auto___26621 = cljs.core.chunk_first(seq__25877_26619__$1);
var G__26625 = cljs.core.chunk_rest(seq__25877_26619__$1);
var G__26626 = c__5694__auto___26621;
var G__26627 = cljs.core.count(c__5694__auto___26621);
var G__26628 = (0);
seq__25877_26606 = G__26625;
chunk__25878_26607 = G__26626;
count__25879_26608 = G__26627;
i__25880_26609 = G__26628;
continue;
} else {
var map__25886_26629 = cljs.core.first(seq__25877_26619__$1);
var map__25886_26630__$1 = cljs.core.__destructure_map(map__25886_26629);
var binding_26631 = map__25886_26630__$1;
var init_26632 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25886_26630__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26631);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26632,";");


var G__26633 = cljs.core.next(seq__25877_26619__$1);
var G__26634 = null;
var G__26635 = (0);
var G__26636 = (0);
seq__25877_26606 = G__26633;
chunk__25878_26607 = G__26634;
count__25879_26608 = G__26635;
i__25880_26609 = G__26636;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__25875_26604);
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
var n__5762__auto___26637 = cljs.core.count(exprs);
var i_26638 = (0);
while(true){
if((i_26638 < n__5762__auto___26637)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26638) : temps.call(null,i_26638))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26638) : exprs.call(null,i_26638)),";");

var G__26639 = (i_26638 + (1));
i_26638 = G__26639;
continue;
} else {
}
break;
}

var n__5762__auto___26640 = cljs.core.count(exprs);
var i_26641 = (0);
while(true){
if((i_26641 < n__5762__auto___26640)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26641) : params.call(null,i_26641)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26641) : temps.call(null,i_26641)),";");

var G__26642 = (i_26641 + (1));
i_26641 = G__26642;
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

var seq__25891_26643 = cljs.core.seq(bindings);
var chunk__25892_26644 = null;
var count__25893_26645 = (0);
var i__25894_26646 = (0);
while(true){
if((i__25894_26646 < count__25893_26645)){
var map__25902_26647 = chunk__25892_26644.cljs$core$IIndexed$_nth$arity$2(null,i__25894_26646);
var map__25902_26648__$1 = cljs.core.__destructure_map(map__25902_26647);
var binding_26649 = map__25902_26648__$1;
var init_26650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25902_26648__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26649)," = ",init_26650,";");


var G__26651 = seq__25891_26643;
var G__26652 = chunk__25892_26644;
var G__26653 = count__25893_26645;
var G__26654 = (i__25894_26646 + (1));
seq__25891_26643 = G__26651;
chunk__25892_26644 = G__26652;
count__25893_26645 = G__26653;
i__25894_26646 = G__26654;
continue;
} else {
var temp__5825__auto___26655 = cljs.core.seq(seq__25891_26643);
if(temp__5825__auto___26655){
var seq__25891_26656__$1 = temp__5825__auto___26655;
if(cljs.core.chunked_seq_QMARK_(seq__25891_26656__$1)){
var c__5694__auto___26657 = cljs.core.chunk_first(seq__25891_26656__$1);
var G__26658 = cljs.core.chunk_rest(seq__25891_26656__$1);
var G__26659 = c__5694__auto___26657;
var G__26660 = cljs.core.count(c__5694__auto___26657);
var G__26661 = (0);
seq__25891_26643 = G__26658;
chunk__25892_26644 = G__26659;
count__25893_26645 = G__26660;
i__25894_26646 = G__26661;
continue;
} else {
var map__25903_26662 = cljs.core.first(seq__25891_26656__$1);
var map__25903_26663__$1 = cljs.core.__destructure_map(map__25903_26662);
var binding_26664 = map__25903_26663__$1;
var init_26665 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25903_26663__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26664)," = ",init_26665,";");


var G__26666 = cljs.core.next(seq__25891_26656__$1);
var G__26667 = null;
var G__26668 = (0);
var G__26669 = (0);
seq__25891_26643 = G__26666;
chunk__25892_26644 = G__26667;
count__25893_26645 = G__26668;
i__25894_26646 = G__26669;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__25906){
var map__25907 = p__25906;
var map__25907__$1 = cljs.core.__destructure_map(map__25907);
var expr = map__25907__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__25922 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__25922.cljs$core$IFn$_invoke$arity$1 ? fexpr__25922.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__25922.call(null,tag));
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
var vec__25908 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25904_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25904_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__25905_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__25905_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25908,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25908,(1),null);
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
var pimpl_26679 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_26679,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_26680 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_26680,args)),(((mfa_26680 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_26680,args)),"], 0))"], 0));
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
var G__25927 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__25926 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25926.cljs$core$IFn$_invoke$arity$1 ? fexpr__25926.cljs$core$IFn$_invoke$arity$1(G__25927) : fexpr__25926.call(null,G__25927));
} else {
return and__5160__auto__;
}
})())){
var fprop_26681 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26681," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26681,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_26681," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_26681,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__25928){
var map__25930 = p__25928;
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

var seq__25949_26682 = cljs.core.seq(libs_to_load__$1);
var chunk__25950_26683 = null;
var count__25951_26684 = (0);
var i__25952_26685 = (0);
while(true){
if((i__25952_26685 < count__25951_26684)){
var lib_26686 = chunk__25950_26683.cljs$core$IIndexed$_nth$arity$2(null,i__25952_26685);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26686)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26686),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26686),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26686),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26686),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26686,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26686),"');");
}

}
}
}


var G__26687 = seq__25949_26682;
var G__26688 = chunk__25950_26683;
var G__26689 = count__25951_26684;
var G__26690 = (i__25952_26685 + (1));
seq__25949_26682 = G__26687;
chunk__25950_26683 = G__26688;
count__25951_26684 = G__26689;
i__25952_26685 = G__26690;
continue;
} else {
var temp__5825__auto___26691 = cljs.core.seq(seq__25949_26682);
if(temp__5825__auto___26691){
var seq__25949_26692__$1 = temp__5825__auto___26691;
if(cljs.core.chunked_seq_QMARK_(seq__25949_26692__$1)){
var c__5694__auto___26693 = cljs.core.chunk_first(seq__25949_26692__$1);
var G__26694 = cljs.core.chunk_rest(seq__25949_26692__$1);
var G__26695 = c__5694__auto___26693;
var G__26696 = cljs.core.count(c__5694__auto___26693);
var G__26697 = (0);
seq__25949_26682 = G__26694;
chunk__25950_26683 = G__26695;
count__25951_26684 = G__26696;
i__25952_26685 = G__26697;
continue;
} else {
var lib_26698 = cljs.core.first(seq__25949_26692__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_26698)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26698),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26698),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_26698),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26698),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_26698,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_26698),"');");
}

}
}
}


var G__26699 = cljs.core.next(seq__25949_26692__$1);
var G__26700 = null;
var G__26701 = (0);
var G__26702 = (0);
seq__25949_26682 = G__26699;
chunk__25950_26683 = G__26700;
count__25951_26684 = G__26701;
i__25952_26685 = G__26702;
continue;
}
} else {
}
}
break;
}

var seq__25961_26703 = cljs.core.seq(node_libs);
var chunk__25962_26704 = null;
var count__25963_26705 = (0);
var i__25964_26706 = (0);
while(true){
if((i__25964_26706 < count__25963_26705)){
var lib_26707 = chunk__25962_26704.cljs$core$IIndexed$_nth$arity$2(null,i__25964_26706);
var vec__25972_26708 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26707);
var lib_SINGLEQUOTE__26709 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25972_26708,(0),null);
var sublib_26710 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25972_26708,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26707)," = require('",lib_SINGLEQUOTE__26709,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26710),";"], 0));


var G__26711 = seq__25961_26703;
var G__26712 = chunk__25962_26704;
var G__26713 = count__25963_26705;
var G__26714 = (i__25964_26706 + (1));
seq__25961_26703 = G__26711;
chunk__25962_26704 = G__26712;
count__25963_26705 = G__26713;
i__25964_26706 = G__26714;
continue;
} else {
var temp__5825__auto___26715 = cljs.core.seq(seq__25961_26703);
if(temp__5825__auto___26715){
var seq__25961_26716__$1 = temp__5825__auto___26715;
if(cljs.core.chunked_seq_QMARK_(seq__25961_26716__$1)){
var c__5694__auto___26717 = cljs.core.chunk_first(seq__25961_26716__$1);
var G__26718 = cljs.core.chunk_rest(seq__25961_26716__$1);
var G__26719 = c__5694__auto___26717;
var G__26720 = cljs.core.count(c__5694__auto___26717);
var G__26721 = (0);
seq__25961_26703 = G__26718;
chunk__25962_26704 = G__26719;
count__25963_26705 = G__26720;
i__25964_26706 = G__26721;
continue;
} else {
var lib_26722 = cljs.core.first(seq__25961_26716__$1);
var vec__25975_26723 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26722);
var lib_SINGLEQUOTE__26724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25975_26723,(0),null);
var sublib_26725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25975_26723,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_26722)," = require('",lib_SINGLEQUOTE__26724,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26725),";"], 0));


var G__26726 = cljs.core.next(seq__25961_26716__$1);
var G__26727 = null;
var G__26728 = (0);
var G__26729 = (0);
seq__25961_26703 = G__26726;
chunk__25962_26704 = G__26727;
count__25963_26705 = G__26728;
i__25964_26706 = G__26729;
continue;
}
} else {
}
}
break;
}

var seq__25980_26730 = cljs.core.seq(goog_modules);
var chunk__25981_26731 = null;
var count__25982_26732 = (0);
var i__25983_26733 = (0);
while(true){
if((i__25983_26733 < count__25982_26732)){
var lib_26734 = chunk__25981_26731.cljs$core$IIndexed$_nth$arity$2(null,i__25983_26733);
var vec__25992_26735 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26734);
var lib_SINGLEQUOTE__26736 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25992_26735,(0),null);
var sublib_26737 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25992_26735,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26736,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26734)," = goog.module.get('",lib_SINGLEQUOTE__26736,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26737),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26738 = seq__25980_26730;
var G__26739 = chunk__25981_26731;
var G__26740 = count__25982_26732;
var G__26741 = (i__25983_26733 + (1));
seq__25980_26730 = G__26738;
chunk__25981_26731 = G__26739;
count__25982_26732 = G__26740;
i__25983_26733 = G__26741;
continue;
} else {
var temp__5825__auto___26742 = cljs.core.seq(seq__25980_26730);
if(temp__5825__auto___26742){
var seq__25980_26743__$1 = temp__5825__auto___26742;
if(cljs.core.chunked_seq_QMARK_(seq__25980_26743__$1)){
var c__5694__auto___26745 = cljs.core.chunk_first(seq__25980_26743__$1);
var G__26746 = cljs.core.chunk_rest(seq__25980_26743__$1);
var G__26747 = c__5694__auto___26745;
var G__26748 = cljs.core.count(c__5694__auto___26745);
var G__26749 = (0);
seq__25980_26730 = G__26746;
chunk__25981_26731 = G__26747;
count__25982_26732 = G__26748;
i__25983_26733 = G__26749;
continue;
} else {
var lib_26750 = cljs.core.first(seq__25980_26743__$1);
var vec__25996_26751 = cljs.analyzer.lib_AMPERSAND_sublib(lib_26750);
var lib_SINGLEQUOTE__26752 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25996_26751,(0),null);
var sublib_26754 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25996_26751,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__26752,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_26750)," = goog.module.get('",lib_SINGLEQUOTE__26752,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_26754),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__26755 = cljs.core.next(seq__25980_26743__$1);
var G__26756 = null;
var G__26757 = (0);
var G__26758 = (0);
seq__25980_26730 = G__26755;
chunk__25981_26731 = G__26756;
count__25982_26732 = G__26757;
i__25983_26733 = G__26758;
continue;
}
} else {
}
}
break;
}

var seq__26005_26759 = cljs.core.seq(global_exports_libs);
var chunk__26006_26760 = null;
var count__26007_26761 = (0);
var i__26008_26762 = (0);
while(true){
if((i__26008_26762 < count__26007_26761)){
var lib_26763 = chunk__26006_26760.cljs$core$IIndexed$_nth$arity$2(null,i__26008_26762);
var map__26011_26764 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26763))));
var map__26011_26765__$1 = cljs.core.__destructure_map(map__26011_26764);
var global_exports_26766 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26011_26765__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26766,lib_26763,options);


var G__26767 = seq__26005_26759;
var G__26768 = chunk__26006_26760;
var G__26769 = count__26007_26761;
var G__26770 = (i__26008_26762 + (1));
seq__26005_26759 = G__26767;
chunk__26006_26760 = G__26768;
count__26007_26761 = G__26769;
i__26008_26762 = G__26770;
continue;
} else {
var temp__5825__auto___26771 = cljs.core.seq(seq__26005_26759);
if(temp__5825__auto___26771){
var seq__26005_26772__$1 = temp__5825__auto___26771;
if(cljs.core.chunked_seq_QMARK_(seq__26005_26772__$1)){
var c__5694__auto___26773 = cljs.core.chunk_first(seq__26005_26772__$1);
var G__26774 = cljs.core.chunk_rest(seq__26005_26772__$1);
var G__26775 = c__5694__auto___26773;
var G__26776 = cljs.core.count(c__5694__auto___26773);
var G__26777 = (0);
seq__26005_26759 = G__26774;
chunk__26006_26760 = G__26775;
count__26007_26761 = G__26776;
i__26008_26762 = G__26777;
continue;
} else {
var lib_26778 = cljs.core.first(seq__26005_26772__$1);
var map__26012_26779 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_26778))));
var map__26012_26780__$1 = cljs.core.__destructure_map(map__26012_26779);
var global_exports_26781 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26012_26780__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_26781,lib_26778,options);


var G__26782 = cljs.core.next(seq__26005_26772__$1);
var G__26783 = null;
var G__26784 = (0);
var G__26785 = (0);
seq__26005_26759 = G__26782;
chunk__26006_26760 = G__26783;
count__26007_26761 = G__26784;
i__26008_26762 = G__26785;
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

var seq__26019_26786 = cljs.core.seq(protocols);
var chunk__26020_26787 = null;
var count__26021_26788 = (0);
var i__26022_26789 = (0);
while(true){
if((i__26022_26789 < count__26021_26788)){
var protocol_26790 = chunk__26020_26787.cljs$core$IIndexed$_nth$arity$2(null,i__26022_26789);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26790))),"}");


var G__26791 = seq__26019_26786;
var G__26792 = chunk__26020_26787;
var G__26793 = count__26021_26788;
var G__26794 = (i__26022_26789 + (1));
seq__26019_26786 = G__26791;
chunk__26020_26787 = G__26792;
count__26021_26788 = G__26793;
i__26022_26789 = G__26794;
continue;
} else {
var temp__5825__auto___26795 = cljs.core.seq(seq__26019_26786);
if(temp__5825__auto___26795){
var seq__26019_26796__$1 = temp__5825__auto___26795;
if(cljs.core.chunked_seq_QMARK_(seq__26019_26796__$1)){
var c__5694__auto___26797 = cljs.core.chunk_first(seq__26019_26796__$1);
var G__26798 = cljs.core.chunk_rest(seq__26019_26796__$1);
var G__26799 = c__5694__auto___26797;
var G__26800 = cljs.core.count(c__5694__auto___26797);
var G__26801 = (0);
seq__26019_26786 = G__26798;
chunk__26020_26787 = G__26799;
count__26021_26788 = G__26800;
i__26022_26789 = G__26801;
continue;
} else {
var protocol_26802 = cljs.core.first(seq__26019_26796__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26802))),"}");


var G__26803 = cljs.core.next(seq__26019_26796__$1);
var G__26804 = null;
var G__26805 = (0);
var G__26806 = (0);
seq__26019_26786 = G__26803;
chunk__26020_26787 = G__26804;
count__26021_26788 = G__26805;
i__26022_26789 = G__26806;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26023_26807 = cljs.core.seq(fields__$1);
var chunk__26024_26808 = null;
var count__26025_26809 = (0);
var i__26026_26810 = (0);
while(true){
if((i__26026_26810 < count__26025_26809)){
var fld_26811 = chunk__26024_26808.cljs$core$IIndexed$_nth$arity$2(null,i__26026_26810);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26811," = ",fld_26811,";");


var G__26812 = seq__26023_26807;
var G__26813 = chunk__26024_26808;
var G__26814 = count__26025_26809;
var G__26815 = (i__26026_26810 + (1));
seq__26023_26807 = G__26812;
chunk__26024_26808 = G__26813;
count__26025_26809 = G__26814;
i__26026_26810 = G__26815;
continue;
} else {
var temp__5825__auto___26816 = cljs.core.seq(seq__26023_26807);
if(temp__5825__auto___26816){
var seq__26023_26817__$1 = temp__5825__auto___26816;
if(cljs.core.chunked_seq_QMARK_(seq__26023_26817__$1)){
var c__5694__auto___26818 = cljs.core.chunk_first(seq__26023_26817__$1);
var G__26819 = cljs.core.chunk_rest(seq__26023_26817__$1);
var G__26820 = c__5694__auto___26818;
var G__26821 = cljs.core.count(c__5694__auto___26818);
var G__26822 = (0);
seq__26023_26807 = G__26819;
chunk__26024_26808 = G__26820;
count__26025_26809 = G__26821;
i__26026_26810 = G__26822;
continue;
} else {
var fld_26823 = cljs.core.first(seq__26023_26817__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26823," = ",fld_26823,";");


var G__26824 = cljs.core.next(seq__26023_26817__$1);
var G__26825 = null;
var G__26826 = (0);
var G__26827 = (0);
seq__26023_26807 = G__26824;
chunk__26024_26808 = G__26825;
count__26025_26809 = G__26826;
i__26026_26810 = G__26827;
continue;
}
} else {
}
}
break;
}

var seq__26027_26829 = cljs.core.seq(pmasks);
var chunk__26028_26830 = null;
var count__26029_26831 = (0);
var i__26030_26832 = (0);
while(true){
if((i__26030_26832 < count__26029_26831)){
var vec__26037_26833 = chunk__26028_26830.cljs$core$IIndexed$_nth$arity$2(null,i__26030_26832);
var pno_26834 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26833,(0),null);
var pmask_26835 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26037_26833,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26834,"$ = ",pmask_26835,";");


var G__26840 = seq__26027_26829;
var G__26841 = chunk__26028_26830;
var G__26842 = count__26029_26831;
var G__26843 = (i__26030_26832 + (1));
seq__26027_26829 = G__26840;
chunk__26028_26830 = G__26841;
count__26029_26831 = G__26842;
i__26030_26832 = G__26843;
continue;
} else {
var temp__5825__auto___26844 = cljs.core.seq(seq__26027_26829);
if(temp__5825__auto___26844){
var seq__26027_26845__$1 = temp__5825__auto___26844;
if(cljs.core.chunked_seq_QMARK_(seq__26027_26845__$1)){
var c__5694__auto___26846 = cljs.core.chunk_first(seq__26027_26845__$1);
var G__26847 = cljs.core.chunk_rest(seq__26027_26845__$1);
var G__26848 = c__5694__auto___26846;
var G__26849 = cljs.core.count(c__5694__auto___26846);
var G__26850 = (0);
seq__26027_26829 = G__26847;
chunk__26028_26830 = G__26848;
count__26029_26831 = G__26849;
i__26030_26832 = G__26850;
continue;
} else {
var vec__26040_26851 = cljs.core.first(seq__26027_26845__$1);
var pno_26852 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26851,(0),null);
var pmask_26853 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26851,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26852,"$ = ",pmask_26853,";");


var G__26854 = cljs.core.next(seq__26027_26845__$1);
var G__26855 = null;
var G__26856 = (0);
var G__26857 = (0);
seq__26027_26829 = G__26854;
chunk__26028_26830 = G__26855;
count__26029_26831 = G__26856;
i__26030_26832 = G__26857;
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

var seq__26045_26858 = cljs.core.seq(protocols);
var chunk__26046_26859 = null;
var count__26047_26860 = (0);
var i__26048_26861 = (0);
while(true){
if((i__26048_26861 < count__26047_26860)){
var protocol_26862 = chunk__26046_26859.cljs$core$IIndexed$_nth$arity$2(null,i__26048_26861);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26862))),"}");


var G__26863 = seq__26045_26858;
var G__26864 = chunk__26046_26859;
var G__26865 = count__26047_26860;
var G__26866 = (i__26048_26861 + (1));
seq__26045_26858 = G__26863;
chunk__26046_26859 = G__26864;
count__26047_26860 = G__26865;
i__26048_26861 = G__26866;
continue;
} else {
var temp__5825__auto___26867 = cljs.core.seq(seq__26045_26858);
if(temp__5825__auto___26867){
var seq__26045_26868__$1 = temp__5825__auto___26867;
if(cljs.core.chunked_seq_QMARK_(seq__26045_26868__$1)){
var c__5694__auto___26869 = cljs.core.chunk_first(seq__26045_26868__$1);
var G__26870 = cljs.core.chunk_rest(seq__26045_26868__$1);
var G__26871 = c__5694__auto___26869;
var G__26872 = cljs.core.count(c__5694__auto___26869);
var G__26873 = (0);
seq__26045_26858 = G__26870;
chunk__26046_26859 = G__26871;
count__26047_26860 = G__26872;
i__26048_26861 = G__26873;
continue;
} else {
var protocol_26874 = cljs.core.first(seq__26045_26868__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_26874))),"}");


var G__26875 = cljs.core.next(seq__26045_26868__$1);
var G__26876 = null;
var G__26877 = (0);
var G__26878 = (0);
seq__26045_26858 = G__26875;
chunk__26046_26859 = G__26876;
count__26047_26860 = G__26877;
i__26048_26861 = G__26878;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26049_26879 = cljs.core.seq(fields__$1);
var chunk__26050_26880 = null;
var count__26051_26881 = (0);
var i__26052_26882 = (0);
while(true){
if((i__26052_26882 < count__26051_26881)){
var fld_26883 = chunk__26050_26880.cljs$core$IIndexed$_nth$arity$2(null,i__26052_26882);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26883," = ",fld_26883,";");


var G__26884 = seq__26049_26879;
var G__26885 = chunk__26050_26880;
var G__26886 = count__26051_26881;
var G__26887 = (i__26052_26882 + (1));
seq__26049_26879 = G__26884;
chunk__26050_26880 = G__26885;
count__26051_26881 = G__26886;
i__26052_26882 = G__26887;
continue;
} else {
var temp__5825__auto___26888 = cljs.core.seq(seq__26049_26879);
if(temp__5825__auto___26888){
var seq__26049_26889__$1 = temp__5825__auto___26888;
if(cljs.core.chunked_seq_QMARK_(seq__26049_26889__$1)){
var c__5694__auto___26890 = cljs.core.chunk_first(seq__26049_26889__$1);
var G__26891 = cljs.core.chunk_rest(seq__26049_26889__$1);
var G__26892 = c__5694__auto___26890;
var G__26893 = cljs.core.count(c__5694__auto___26890);
var G__26894 = (0);
seq__26049_26879 = G__26891;
chunk__26050_26880 = G__26892;
count__26051_26881 = G__26893;
i__26052_26882 = G__26894;
continue;
} else {
var fld_26895 = cljs.core.first(seq__26049_26889__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_26895," = ",fld_26895,";");


var G__26896 = cljs.core.next(seq__26049_26889__$1);
var G__26897 = null;
var G__26898 = (0);
var G__26899 = (0);
seq__26049_26879 = G__26896;
chunk__26050_26880 = G__26897;
count__26051_26881 = G__26898;
i__26052_26882 = G__26899;
continue;
}
} else {
}
}
break;
}

var seq__26053_26900 = cljs.core.seq(pmasks);
var chunk__26054_26901 = null;
var count__26055_26902 = (0);
var i__26056_26903 = (0);
while(true){
if((i__26056_26903 < count__26055_26902)){
var vec__26063_26904 = chunk__26054_26901.cljs$core$IIndexed$_nth$arity$2(null,i__26056_26903);
var pno_26905 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_26904,(0),null);
var pmask_26906 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26063_26904,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26905,"$ = ",pmask_26906,";");


var G__26907 = seq__26053_26900;
var G__26908 = chunk__26054_26901;
var G__26909 = count__26055_26902;
var G__26910 = (i__26056_26903 + (1));
seq__26053_26900 = G__26907;
chunk__26054_26901 = G__26908;
count__26055_26902 = G__26909;
i__26056_26903 = G__26910;
continue;
} else {
var temp__5825__auto___26911 = cljs.core.seq(seq__26053_26900);
if(temp__5825__auto___26911){
var seq__26053_26912__$1 = temp__5825__auto___26911;
if(cljs.core.chunked_seq_QMARK_(seq__26053_26912__$1)){
var c__5694__auto___26913 = cljs.core.chunk_first(seq__26053_26912__$1);
var G__26914 = cljs.core.chunk_rest(seq__26053_26912__$1);
var G__26915 = c__5694__auto___26913;
var G__26916 = cljs.core.count(c__5694__auto___26913);
var G__26917 = (0);
seq__26053_26900 = G__26914;
chunk__26054_26901 = G__26915;
count__26055_26902 = G__26916;
i__26056_26903 = G__26917;
continue;
} else {
var vec__26066_26918 = cljs.core.first(seq__26053_26912__$1);
var pno_26919 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_26918,(0),null);
var pmask_26920 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26066_26918,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_26919,"$ = ",pmask_26920,";");


var G__26921 = cljs.core.next(seq__26053_26912__$1);
var G__26922 = null;
var G__26923 = (0);
var G__26924 = (0);
seq__26053_26900 = G__26921;
chunk__26054_26901 = G__26922;
count__26055_26902 = G__26923;
i__26056_26903 = G__26924;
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
var ns_26925 = cljs.core.namespace(sym);
var name_26926 = cljs.core.name(sym);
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


var G__26927 = seq__26077;
var G__26928 = chunk__26078;
var G__26929 = count__26079;
var G__26930 = (i__26080 + (1));
seq__26077 = G__26927;
chunk__26078 = G__26928;
count__26079 = G__26929;
i__26080 = G__26930;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26077);
if(temp__5825__auto__){
var seq__26077__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26077__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26077__$1);
var G__26931 = cljs.core.chunk_rest(seq__26077__$1);
var G__26932 = c__5694__auto__;
var G__26933 = cljs.core.count(c__5694__auto__);
var G__26934 = (0);
seq__26077 = G__26931;
chunk__26078 = G__26932;
count__26079 = G__26933;
i__26080 = G__26934;
continue;
} else {
var vec__26090 = cljs.core.first(seq__26077__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26090,(1),null);
var ns_26935 = cljs.core.namespace(sym);
var name_26936 = cljs.core.name(sym);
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


var G__26937 = cljs.core.next(seq__26077__$1);
var G__26938 = null;
var G__26939 = (0);
var G__26940 = (0);
seq__26077 = G__26937;
chunk__26078 = G__26938;
count__26079 = G__26939;
i__26080 = G__26940;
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
var k_26942 = cljs.core.first(ks);
var vec__26095_26943 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_26942);
var top_26944 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26095_26943,(0),null);
var prefix_SINGLEQUOTE__26945 = vec__26095_26943;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_26942)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__26945) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_26944)) || (cljs.core.contains_QMARK_(known_externs,top_26944)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__26945)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_26944);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__26945)),";");
}
} else {
}

var m_26950 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_26942);
if(cljs.core.empty_QMARK_(m_26950)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__26945,m_26950,top_level,known_externs);
}

var G__26951 = cljs.core.next(ks);
ks = G__26951;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

