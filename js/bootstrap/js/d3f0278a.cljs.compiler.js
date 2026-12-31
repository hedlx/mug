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
var map__25524 = s;
var map__25524__$1 = cljs.core.__destructure_map(map__25524);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25524__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25524__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25526 = info;
var map__25527 = G__25526;
var map__25527__$1 = cljs.core.__destructure_map(map__25527);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25527__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25526__$1 = G__25526;
while(true){
var d__$2 = d__$1;
var map__25535 = G__25526__$1;
var map__25535__$1 = cljs.core.__destructure_map(map__25535);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25535__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26323 = (d__$2 + (1));
var G__26324 = shadow__$1;
d__$1 = G__26323;
G__25526__$1 = G__26324;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25536){
var map__25539 = p__25536;
var map__25539__$1 = cljs.core.__destructure_map(map__25539);
var name_var = map__25539__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25539__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25539__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25540 = info;
var map__25540__$1 = cljs.core.__destructure_map(map__25540);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25540__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25540__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25558 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25558) : cljs.compiler.munge.call(null,G__25558));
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
var G__25560 = arguments.length;
switch (G__25560) {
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
var G__25616 = cp;
switch (G__25616) {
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
var seq__25620_26343 = cljs.core.seq(s);
var chunk__25621_26344 = null;
var count__25622_26345 = (0);
var i__25623_26346 = (0);
while(true){
if((i__25623_26346 < count__25622_26345)){
var c_26347 = chunk__25621_26344.cljs$core$IIndexed$_nth$arity$2(null,i__25623_26346);
sb.append(cljs.compiler.escape_char(c_26347));


var G__26348 = seq__25620_26343;
var G__26349 = chunk__25621_26344;
var G__26350 = count__25622_26345;
var G__26351 = (i__25623_26346 + (1));
seq__25620_26343 = G__26348;
chunk__25621_26344 = G__26349;
count__25622_26345 = G__26350;
i__25623_26346 = G__26351;
continue;
} else {
var temp__5825__auto___26352 = cljs.core.seq(seq__25620_26343);
if(temp__5825__auto___26352){
var seq__25620_26353__$1 = temp__5825__auto___26352;
if(cljs.core.chunked_seq_QMARK_(seq__25620_26353__$1)){
var c__5694__auto___26354 = cljs.core.chunk_first(seq__25620_26353__$1);
var G__26355 = cljs.core.chunk_rest(seq__25620_26353__$1);
var G__26356 = c__5694__auto___26354;
var G__26357 = cljs.core.count(c__5694__auto___26354);
var G__26358 = (0);
seq__25620_26343 = G__26355;
chunk__25621_26344 = G__26356;
count__25622_26345 = G__26357;
i__25623_26346 = G__26358;
continue;
} else {
var c_26359 = cljs.core.first(seq__25620_26353__$1);
sb.append(cljs.compiler.escape_char(c_26359));


var G__26360 = cljs.core.next(seq__25620_26353__$1);
var G__26361 = null;
var G__26362 = (0);
var G__26363 = (0);
seq__25620_26343 = G__26360;
chunk__25621_26344 = G__26361;
count__25622_26345 = G__26362;
i__25623_26346 = G__26363;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25625 = cljs.core.get_global_hierarchy;
return (fexpr__25625.cljs$core$IFn$_invoke$arity$0 ? fexpr__25625.cljs$core$IFn$_invoke$arity$0() : fexpr__25625.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25629_26364 = ast;
var map__25629_26365__$1 = cljs.core.__destructure_map(map__25629_26364);
var env_26366 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25629_26365__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26366))){
var map__25630_26367 = env_26366;
var map__25630_26368__$1 = cljs.core.__destructure_map(map__25630_26367);
var line_26369 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25630_26368__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26370 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25630_26368__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25631 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25637 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25636 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25636.cljs$core$IFn$_invoke$arity$1 ? fexpr__25636.cljs$core$IFn$_invoke$arity$1(G__25637) : fexpr__25636.call(null,G__25637));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25631,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25631;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26369 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26370)?(column_26370 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25646 = arguments.length;
switch (G__25646) {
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
var len__5897__auto___26372 = arguments.length;
var i__5898__auto___26373 = (0);
while(true){
if((i__5898__auto___26373 < len__5897__auto___26372)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26373]));

var G__26374 = (i__5898__auto___26373 + (1));
i__5898__auto___26373 = G__26374;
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
var s_26375 = (function (){var G__25650 = a;
if((!(typeof a === 'string'))){
return G__25650.toString();
} else {
return G__25650;
}
})();
var temp__5829__auto___26376 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26376 == null)){
} else {
var sm_data_26377 = temp__5829__auto___26376;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26377,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25638_SHARP_){
return (p1__25638_SHARP_ + s_26375.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26375], 0));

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

var seq__25659 = cljs.core.seq(xs);
var chunk__25660 = null;
var count__25661 = (0);
var i__25662 = (0);
while(true){
if((i__25662 < count__25661)){
var x = chunk__25660.cljs$core$IIndexed$_nth$arity$2(null,i__25662);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26383 = seq__25659;
var G__26384 = chunk__25660;
var G__26385 = count__25661;
var G__26386 = (i__25662 + (1));
seq__25659 = G__26383;
chunk__25660 = G__26384;
count__25661 = G__26385;
i__25662 = G__26386;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25659);
if(temp__5825__auto__){
var seq__25659__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25659__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25659__$1);
var G__26387 = cljs.core.chunk_rest(seq__25659__$1);
var G__26388 = c__5694__auto__;
var G__26389 = cljs.core.count(c__5694__auto__);
var G__26390 = (0);
seq__25659 = G__26387;
chunk__25660 = G__26388;
count__25661 = G__26389;
i__25662 = G__26390;
continue;
} else {
var x = cljs.core.first(seq__25659__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26392 = cljs.core.next(seq__25659__$1);
var G__26393 = null;
var G__26394 = (0);
var G__26395 = (0);
seq__25659 = G__26392;
chunk__25660 = G__26393;
count__25661 = G__26394;
i__25662 = G__26395;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25640){
var G__25641 = cljs.core.first(seq25640);
var seq25640__$1 = cljs.core.next(seq25640);
var G__25642 = cljs.core.first(seq25640__$1);
var seq25640__$2 = cljs.core.next(seq25640__$1);
var G__25643 = cljs.core.first(seq25640__$2);
var seq25640__$3 = cljs.core.next(seq25640__$2);
var G__25644 = cljs.core.first(seq25640__$3);
var seq25640__$4 = cljs.core.next(seq25640__$3);
var G__25645 = cljs.core.first(seq25640__$4);
var seq25640__$5 = cljs.core.next(seq25640__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25641,G__25642,G__25643,G__25644,G__25645,seq25640__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25670){
var map__25671 = p__25670;
var map__25671__$1 = cljs.core.__destructure_map(map__25671);
var m = map__25671__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25671__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25680 = arguments.length;
switch (G__25680) {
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
var len__5897__auto___26401 = arguments.length;
var i__5898__auto___26402 = (0);
while(true){
if((i__5898__auto___26402 < len__5897__auto___26401)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26402]));

var G__26403 = (i__5898__auto___26402 + (1));
i__5898__auto___26402 = G__26403;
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

var seq__25692_26404 = cljs.core.seq(xs);
var chunk__25693_26405 = null;
var count__25694_26406 = (0);
var i__25695_26407 = (0);
while(true){
if((i__25695_26407 < count__25694_26406)){
var x_26408 = chunk__25693_26405.cljs$core$IIndexed$_nth$arity$2(null,i__25695_26407);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26408);


var G__26409 = seq__25692_26404;
var G__26410 = chunk__25693_26405;
var G__26411 = count__25694_26406;
var G__26412 = (i__25695_26407 + (1));
seq__25692_26404 = G__26409;
chunk__25693_26405 = G__26410;
count__25694_26406 = G__26411;
i__25695_26407 = G__26412;
continue;
} else {
var temp__5825__auto___26413 = cljs.core.seq(seq__25692_26404);
if(temp__5825__auto___26413){
var seq__25692_26414__$1 = temp__5825__auto___26413;
if(cljs.core.chunked_seq_QMARK_(seq__25692_26414__$1)){
var c__5694__auto___26415 = cljs.core.chunk_first(seq__25692_26414__$1);
var G__26416 = cljs.core.chunk_rest(seq__25692_26414__$1);
var G__26417 = c__5694__auto___26415;
var G__26418 = cljs.core.count(c__5694__auto___26415);
var G__26419 = (0);
seq__25692_26404 = G__26416;
chunk__25693_26405 = G__26417;
count__25694_26406 = G__26418;
i__25695_26407 = G__26419;
continue;
} else {
var x_26420 = cljs.core.first(seq__25692_26414__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26420);


var G__26421 = cljs.core.next(seq__25692_26414__$1);
var G__26422 = null;
var G__26423 = (0);
var G__26424 = (0);
seq__25692_26404 = G__26421;
chunk__25693_26405 = G__26422;
count__25694_26406 = G__26423;
i__25695_26407 = G__26424;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25674){
var G__25675 = cljs.core.first(seq25674);
var seq25674__$1 = cljs.core.next(seq25674);
var G__25676 = cljs.core.first(seq25674__$1);
var seq25674__$2 = cljs.core.next(seq25674__$1);
var G__25677 = cljs.core.first(seq25674__$2);
var seq25674__$3 = cljs.core.next(seq25674__$2);
var G__25678 = cljs.core.first(seq25674__$3);
var seq25674__$4 = cljs.core.next(seq25674__$3);
var G__25679 = cljs.core.first(seq25674__$4);
var seq25674__$5 = cljs.core.next(seq25674__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25675,G__25676,G__25677,G__25678,G__25679,seq25674__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25697_26425 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25698_26426 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25700_26427 = true;
var _STAR_print_fn_STAR__temp_val__25701_26428 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25700_26427);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25701_26428);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25698_26426);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25697_26425);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25702 = cljs.core.get_global_hierarchy;
return (fexpr__25702.cljs$core$IFn$_invoke$arity$0 ? fexpr__25702.cljs$core$IFn$_invoke$arity$0() : fexpr__25702.call(null));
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
var vec__25706 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25706,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25706,(1),null);
var G__25709 = ns;
var G__25710 = name;
var G__25711 = (function (){
var G__25712 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25712) : cljs.compiler.emit_constant.call(null,G__25712));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25709,G__25710,G__25711) : cljs.compiler.emit_record_value.call(null,G__25709,G__25710,G__25711));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25713 = cljs.core.keys(x);
var G__25714 = cljs.core.vals(x);
var G__25715 = cljs.compiler.emit_constants_comma_sep;
var G__25716 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25713,G__25714,G__25715,G__25716) : cljs.compiler.emit_map.call(null,G__25713,G__25714,G__25715,G__25716));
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
var G__25717 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25718 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25717,G__25718) : cljs.compiler.emit_with_meta.call(null,G__25717,G__25718));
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
var vec__25720 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25720,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25720,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25720,(2),null);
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
var G__25736 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25736) : x.call(null,G__25736));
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
var G__25737 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25737) : x.call(null,G__25737));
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
var G__25740 = items;
var G__25741 = (function (p1__25739_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25739_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25740,G__25741) : cljs.compiler.emit_js_object.call(null,G__25740,G__25741));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25743){
var map__25744 = p__25743;
var map__25744__$1 = cljs.core.__destructure_map(map__25744);
var ast = map__25744__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25744__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25744__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25744__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25745 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25745__$1 = cljs.core.__destructure_map(map__25745);
var cenv = map__25745__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25745__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25746 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25747 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25747) : cljs.compiler.es5_GT__EQ_.call(null,G__25747));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25746,cljs.analyzer.es5_allowed);
} else {
return G__25746;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25748 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25748,reserved);
} else {
return G__25748;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25749_26443 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25749_26444__$1 = (((G__25749_26443 instanceof cljs.core.Keyword))?G__25749_26443.fqn:null);
switch (G__25749_26444__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25751){
var map__25752 = p__25751;
var map__25752__$1 = cljs.core.__destructure_map(map__25752);
var arg = map__25752__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25752__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25752__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25752__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25752__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25753 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25753__$1 = cljs.core.__destructure_map(map__25753);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25753__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25754){
var map__25755 = p__25754;
var map__25755__$1 = cljs.core.__destructure_map(map__25755);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25755__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25755__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25755__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25756_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25756_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25758 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25758) : comma_sep.call(null,G__25758));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25760 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25760) : comma_sep.call(null,G__25760));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25761 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25761) : comma_sep.call(null,G__25761));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25763){
var map__25764 = p__25763;
var map__25764__$1 = cljs.core.__destructure_map(map__25764);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25764__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25764__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25764__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25764__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26465 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25762_SHARP_){
return ((typeof p1__25762_SHARP_ === 'string') || ((p1__25762_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26465)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26465),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25765){
var map__25766 = p__25765;
var map__25766__$1 = cljs.core.__destructure_map(map__25766);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25766__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25767_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25767_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25768 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25768) : comma_sep.call(null,G__25768));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25769){
var map__25770 = p__25769;
var map__25770__$1 = cljs.core.__destructure_map(map__25770);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25770__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25770__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26482 = cljs.core.seq(items);
if(temp__5825__auto___26482){
var items_26483__$1 = temp__5825__auto___26482;
var vec__25775_26484 = items_26483__$1;
var seq__25776_26485 = cljs.core.seq(vec__25775_26484);
var first__25777_26486 = cljs.core.first(seq__25776_26485);
var seq__25776_26487__$1 = cljs.core.next(seq__25776_26485);
var vec__25778_26488 = first__25777_26486;
var k_26489 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25778_26488,(0),null);
var v_26490 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25778_26488,(1),null);
var r_26491 = seq__25776_26487__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26489),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26490) : emit_js_object_val.call(null,v_26490)));

var seq__25781_26492 = cljs.core.seq(r_26491);
var chunk__25782_26493 = null;
var count__25783_26494 = (0);
var i__25784_26495 = (0);
while(true){
if((i__25784_26495 < count__25783_26494)){
var vec__25791_26496 = chunk__25782_26493.cljs$core$IIndexed$_nth$arity$2(null,i__25784_26495);
var k_26497__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25791_26496,(0),null);
var v_26498__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25791_26496,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26497__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26498__$1) : emit_js_object_val.call(null,v_26498__$1)));


var G__26499 = seq__25781_26492;
var G__26500 = chunk__25782_26493;
var G__26501 = count__25783_26494;
var G__26502 = (i__25784_26495 + (1));
seq__25781_26492 = G__26499;
chunk__25782_26493 = G__26500;
count__25783_26494 = G__26501;
i__25784_26495 = G__26502;
continue;
} else {
var temp__5825__auto___26503__$1 = cljs.core.seq(seq__25781_26492);
if(temp__5825__auto___26503__$1){
var seq__25781_26504__$1 = temp__5825__auto___26503__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25781_26504__$1)){
var c__5694__auto___26505 = cljs.core.chunk_first(seq__25781_26504__$1);
var G__26506 = cljs.core.chunk_rest(seq__25781_26504__$1);
var G__26507 = c__5694__auto___26505;
var G__26508 = cljs.core.count(c__5694__auto___26505);
var G__26509 = (0);
seq__25781_26492 = G__26506;
chunk__25782_26493 = G__26507;
count__25783_26494 = G__26508;
i__25784_26495 = G__26509;
continue;
} else {
var vec__25794_26510 = cljs.core.first(seq__25781_26504__$1);
var k_26511__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25794_26510,(0),null);
var v_26512__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25794_26510,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26511__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26512__$1) : emit_js_object_val.call(null,v_26512__$1)));


var G__26513 = cljs.core.next(seq__25781_26504__$1);
var G__26514 = null;
var G__26515 = (0);
var G__26516 = (0);
seq__25781_26492 = G__26513;
chunk__25782_26493 = G__26514;
count__25783_26494 = G__26515;
i__25784_26495 = G__26516;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25797){
var map__25798 = p__25797;
var map__25798__$1 = cljs.core.__destructure_map(map__25798);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25798__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25798__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25798__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25800){
var map__25801 = p__25800;
var map__25801__$1 = cljs.core.__destructure_map(map__25801);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25801__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25801__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25802){
var map__25803 = p__25802;
var map__25803__$1 = cljs.core.__destructure_map(map__25803);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25803__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25804){
var map__25805 = p__25804;
var map__25805__$1 = cljs.core.__destructure_map(map__25805);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25805__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25805__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25806 = cljs.analyzer.unwrap_quote(expr);
var map__25806__$1 = cljs.core.__destructure_map(map__25806);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25807 = cljs.analyzer.unwrap_quote(expr);
var map__25807__$1 = cljs.core.__destructure_map(map__25807);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25807__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25807__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25807__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25814 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25813 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25813.cljs$core$IFn$_invoke$arity$1 ? fexpr__25813.cljs$core$IFn$_invoke$arity$1(G__25814) : fexpr__25813.call(null,G__25814));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25815){
var map__25816 = p__25815;
var map__25816__$1 = cljs.core.__destructure_map(map__25816);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25817){
var map__25818 = p__25817;
var map__25818__$1 = cljs.core.__destructure_map(map__25818);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25819){
var map__25821 = p__25819;
var map__25821__$1 = cljs.core.__destructure_map(map__25821);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25821__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25822){
var map__25823 = p__25822;
var map__25823__$1 = cljs.core.__destructure_map(map__25823);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25823__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25823__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25823__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25823__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25824_26523 = cljs.core.seq(nodes);
var chunk__25825_26524 = null;
var count__25826_26525 = (0);
var i__25827_26526 = (0);
while(true){
if((i__25827_26526 < count__25826_26525)){
var map__25841_26527 = chunk__25825_26524.cljs$core$IIndexed$_nth$arity$2(null,i__25827_26526);
var map__25841_26528__$1 = cljs.core.__destructure_map(map__25841_26527);
var ts_26529 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841_26528__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25842_26530 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25841_26528__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25842_26531__$1 = cljs.core.__destructure_map(map__25842_26530);
var then_26532 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25842_26531__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25843_26533 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26529));
var chunk__25844_26534 = null;
var count__25845_26535 = (0);
var i__25846_26536 = (0);
while(true){
if((i__25846_26536 < count__25845_26535)){
var test_26537 = chunk__25844_26534.cljs$core$IIndexed$_nth$arity$2(null,i__25846_26536);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26537,":");


var G__26538 = seq__25843_26533;
var G__26539 = chunk__25844_26534;
var G__26540 = count__25845_26535;
var G__26541 = (i__25846_26536 + (1));
seq__25843_26533 = G__26538;
chunk__25844_26534 = G__26539;
count__25845_26535 = G__26540;
i__25846_26536 = G__26541;
continue;
} else {
var temp__5825__auto___26542 = cljs.core.seq(seq__25843_26533);
if(temp__5825__auto___26542){
var seq__25843_26543__$1 = temp__5825__auto___26542;
if(cljs.core.chunked_seq_QMARK_(seq__25843_26543__$1)){
var c__5694__auto___26544 = cljs.core.chunk_first(seq__25843_26543__$1);
var G__26545 = cljs.core.chunk_rest(seq__25843_26543__$1);
var G__26546 = c__5694__auto___26544;
var G__26547 = cljs.core.count(c__5694__auto___26544);
var G__26548 = (0);
seq__25843_26533 = G__26545;
chunk__25844_26534 = G__26546;
count__25845_26535 = G__26547;
i__25846_26536 = G__26548;
continue;
} else {
var test_26549 = cljs.core.first(seq__25843_26543__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26549,":");


var G__26550 = cljs.core.next(seq__25843_26543__$1);
var G__26551 = null;
var G__26552 = (0);
var G__26553 = (0);
seq__25843_26533 = G__26550;
chunk__25844_26534 = G__26551;
count__25845_26535 = G__26552;
i__25846_26536 = G__26553;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26532);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26532);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26554 = seq__25824_26523;
var G__26555 = chunk__25825_26524;
var G__26556 = count__25826_26525;
var G__26557 = (i__25827_26526 + (1));
seq__25824_26523 = G__26554;
chunk__25825_26524 = G__26555;
count__25826_26525 = G__26556;
i__25827_26526 = G__26557;
continue;
} else {
var temp__5825__auto___26558 = cljs.core.seq(seq__25824_26523);
if(temp__5825__auto___26558){
var seq__25824_26559__$1 = temp__5825__auto___26558;
if(cljs.core.chunked_seq_QMARK_(seq__25824_26559__$1)){
var c__5694__auto___26560 = cljs.core.chunk_first(seq__25824_26559__$1);
var G__26561 = cljs.core.chunk_rest(seq__25824_26559__$1);
var G__26562 = c__5694__auto___26560;
var G__26563 = cljs.core.count(c__5694__auto___26560);
var G__26564 = (0);
seq__25824_26523 = G__26561;
chunk__25825_26524 = G__26562;
count__25826_26525 = G__26563;
i__25827_26526 = G__26564;
continue;
} else {
var map__25848_26565 = cljs.core.first(seq__25824_26559__$1);
var map__25848_26566__$1 = cljs.core.__destructure_map(map__25848_26565);
var ts_26567 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25848_26566__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25849_26568 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25848_26566__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25849_26569__$1 = cljs.core.__destructure_map(map__25849_26568);
var then_26570 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25849_26569__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25850_26571 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26567));
var chunk__25851_26572 = null;
var count__25852_26573 = (0);
var i__25853_26574 = (0);
while(true){
if((i__25853_26574 < count__25852_26573)){
var test_26575 = chunk__25851_26572.cljs$core$IIndexed$_nth$arity$2(null,i__25853_26574);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26575,":");


var G__26576 = seq__25850_26571;
var G__26577 = chunk__25851_26572;
var G__26578 = count__25852_26573;
var G__26579 = (i__25853_26574 + (1));
seq__25850_26571 = G__26576;
chunk__25851_26572 = G__26577;
count__25852_26573 = G__26578;
i__25853_26574 = G__26579;
continue;
} else {
var temp__5825__auto___26580__$1 = cljs.core.seq(seq__25850_26571);
if(temp__5825__auto___26580__$1){
var seq__25850_26581__$1 = temp__5825__auto___26580__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25850_26581__$1)){
var c__5694__auto___26582 = cljs.core.chunk_first(seq__25850_26581__$1);
var G__26583 = cljs.core.chunk_rest(seq__25850_26581__$1);
var G__26584 = c__5694__auto___26582;
var G__26585 = cljs.core.count(c__5694__auto___26582);
var G__26586 = (0);
seq__25850_26571 = G__26583;
chunk__25851_26572 = G__26584;
count__25852_26573 = G__26585;
i__25853_26574 = G__26586;
continue;
} else {
var test_26587 = cljs.core.first(seq__25850_26581__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26587,":");


var G__26588 = cljs.core.next(seq__25850_26581__$1);
var G__26589 = null;
var G__26590 = (0);
var G__26591 = (0);
seq__25850_26571 = G__26588;
chunk__25851_26572 = G__26589;
count__25852_26573 = G__26590;
i__25853_26574 = G__26591;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26570);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26570);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26592 = cljs.core.next(seq__25824_26559__$1);
var G__26593 = null;
var G__26594 = (0);
var G__26595 = (0);
seq__25824_26523 = G__26592;
chunk__25825_26524 = G__26593;
count__25826_26525 = G__26594;
i__25827_26526 = G__26595;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25854){
var map__25855 = p__25854;
var map__25855__$1 = cljs.core.__destructure_map(map__25855);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25855__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25855__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25857 = env;
var G__25858 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25857,G__25858) : cljs.compiler.resolve_type.call(null,G__25857,G__25858));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25859 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25859,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25859,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25856_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25856_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25856_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25862 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25862)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25862;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25863 = env;
var G__25864 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25863,G__25864) : cljs.compiler.resolve_type.call(null,G__25863,G__25864));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25865_SHARP_){
return cljs.compiler.resolve_type(env,p1__25865_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25867 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25868 = cljs.core.seq(vec__25867);
var first__25869 = cljs.core.first(seq__25868);
var seq__25868__$1 = cljs.core.next(seq__25868);
var p = first__25869;
var first__25869__$1 = cljs.core.first(seq__25868__$1);
var seq__25868__$2 = cljs.core.next(seq__25868__$1);
var ts = first__25869__$1;
var first__25869__$2 = cljs.core.first(seq__25868__$2);
var seq__25868__$3 = cljs.core.next(seq__25868__$2);
var n = first__25869__$2;
var xs = seq__25868__$3;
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
var vec__25871 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25872 = cljs.core.seq(vec__25871);
var first__25873 = cljs.core.first(seq__25872);
var seq__25872__$1 = cljs.core.next(seq__25872);
var p = first__25873;
var first__25873__$1 = cljs.core.first(seq__25872__$1);
var seq__25872__$2 = cljs.core.next(seq__25872__$1);
var ts = first__25873__$1;
var xs = seq__25872__$2;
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
var G__25875 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25874 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25874.cljs$core$IFn$_invoke$arity$1 ? fexpr__25874.cljs$core$IFn$_invoke$arity$1(G__25875) : fexpr__25874.call(null,G__25875));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25878 = arguments.length;
switch (G__25878) {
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
var vec__25886 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25876_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25876_SHARP_);
} else {
return p1__25876_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25887 = cljs.core.seq(vec__25886);
var first__25888 = cljs.core.first(seq__25887);
var seq__25887__$1 = cljs.core.next(seq__25887);
var x = first__25888;
var ys = seq__25887__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25889 = cljs.core.seq(ys);
var chunk__25890 = null;
var count__25891 = (0);
var i__25892 = (0);
while(true){
if((i__25892 < count__25891)){
var next_line = chunk__25890.cljs$core$IIndexed$_nth$arity$2(null,i__25892);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26630 = seq__25889;
var G__26631 = chunk__25890;
var G__26632 = count__25891;
var G__26633 = (i__25892 + (1));
seq__25889 = G__26630;
chunk__25890 = G__26631;
count__25891 = G__26632;
i__25892 = G__26633;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25889);
if(temp__5825__auto__){
var seq__25889__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25889__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25889__$1);
var G__26634 = cljs.core.chunk_rest(seq__25889__$1);
var G__26635 = c__5694__auto__;
var G__26636 = cljs.core.count(c__5694__auto__);
var G__26637 = (0);
seq__25889 = G__26634;
chunk__25890 = G__26635;
count__25891 = G__26636;
i__25892 = G__26637;
continue;
} else {
var next_line = cljs.core.first(seq__25889__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26638 = cljs.core.next(seq__25889__$1);
var G__26639 = null;
var G__26640 = (0);
var G__26641 = (0);
seq__25889 = G__26638;
chunk__25890 = G__26639;
count__25891 = G__26640;
i__25892 = G__26641;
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

var seq__25896_26642 = cljs.core.seq(docs__$2);
var chunk__25897_26643 = null;
var count__25898_26644 = (0);
var i__25899_26645 = (0);
while(true){
if((i__25899_26645 < count__25898_26644)){
var e_26646 = chunk__25897_26643.cljs$core$IIndexed$_nth$arity$2(null,i__25899_26645);
if(cljs.core.truth_(e_26646)){
print_comment_lines(e_26646);
} else {
}


var G__26647 = seq__25896_26642;
var G__26648 = chunk__25897_26643;
var G__26649 = count__25898_26644;
var G__26650 = (i__25899_26645 + (1));
seq__25896_26642 = G__26647;
chunk__25897_26643 = G__26648;
count__25898_26644 = G__26649;
i__25899_26645 = G__26650;
continue;
} else {
var temp__5825__auto___26659 = cljs.core.seq(seq__25896_26642);
if(temp__5825__auto___26659){
var seq__25896_26660__$1 = temp__5825__auto___26659;
if(cljs.core.chunked_seq_QMARK_(seq__25896_26660__$1)){
var c__5694__auto___26661 = cljs.core.chunk_first(seq__25896_26660__$1);
var G__26662 = cljs.core.chunk_rest(seq__25896_26660__$1);
var G__26663 = c__5694__auto___26661;
var G__26664 = cljs.core.count(c__5694__auto___26661);
var G__26665 = (0);
seq__25896_26642 = G__26662;
chunk__25897_26643 = G__26663;
count__25898_26644 = G__26664;
i__25899_26645 = G__26665;
continue;
} else {
var e_26666 = cljs.core.first(seq__25896_26660__$1);
if(cljs.core.truth_(e_26666)){
print_comment_lines(e_26666);
} else {
}


var G__26667 = cljs.core.next(seq__25896_26660__$1);
var G__26668 = null;
var G__26669 = (0);
var G__26670 = (0);
seq__25896_26642 = G__26667;
chunk__25897_26643 = G__26668;
count__25898_26644 = G__26669;
i__25899_26645 = G__26670;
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
var and__5160__auto__ = cljs.core.some((function (p1__25905_SHARP_){
return goog.string.startsWith(p1__25905_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25906){
var map__25907 = p__25906;
var map__25907__$1 = cljs.core.__destructure_map(map__25907);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25907__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25913){
var map__25914 = p__25913;
var map__25914__$1 = cljs.core.__destructure_map(map__25914);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25914__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25914__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25914__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25915_26672 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25916_26673 = null;
var count__25917_26674 = (0);
var i__25918_26675 = (0);
while(true){
if((i__25918_26675 < count__25917_26674)){
var vec__25939_26676 = chunk__25916_26673.cljs$core$IIndexed$_nth$arity$2(null,i__25918_26675);
var i_26677 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25939_26676,(0),null);
var param_26678 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25939_26676,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26678);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26679 = seq__25915_26672;
var G__26680 = chunk__25916_26673;
var G__26681 = count__25917_26674;
var G__26682 = (i__25918_26675 + (1));
seq__25915_26672 = G__26679;
chunk__25916_26673 = G__26680;
count__25917_26674 = G__26681;
i__25918_26675 = G__26682;
continue;
} else {
var temp__5825__auto___26683 = cljs.core.seq(seq__25915_26672);
if(temp__5825__auto___26683){
var seq__25915_26684__$1 = temp__5825__auto___26683;
if(cljs.core.chunked_seq_QMARK_(seq__25915_26684__$1)){
var c__5694__auto___26685 = cljs.core.chunk_first(seq__25915_26684__$1);
var G__26686 = cljs.core.chunk_rest(seq__25915_26684__$1);
var G__26687 = c__5694__auto___26685;
var G__26688 = cljs.core.count(c__5694__auto___26685);
var G__26689 = (0);
seq__25915_26672 = G__26686;
chunk__25916_26673 = G__26687;
count__25917_26674 = G__26688;
i__25918_26675 = G__26689;
continue;
} else {
var vec__25942_26690 = cljs.core.first(seq__25915_26684__$1);
var i_26691 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25942_26690,(0),null);
var param_26692 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25942_26690,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26692);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26693 = cljs.core.next(seq__25915_26684__$1);
var G__26694 = null;
var G__26695 = (0);
var G__26696 = (0);
seq__25915_26672 = G__26693;
chunk__25916_26673 = G__26694;
count__25917_26674 = G__26695;
i__25918_26675 = G__26696;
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

var seq__25945_26697 = cljs.core.seq(params);
var chunk__25946_26698 = null;
var count__25947_26699 = (0);
var i__25948_26700 = (0);
while(true){
if((i__25948_26700 < count__25947_26699)){
var param_26701 = chunk__25946_26698.cljs$core$IIndexed$_nth$arity$2(null,i__25948_26700);
cljs.compiler.emit(param_26701);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26701,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26702 = seq__25945_26697;
var G__26703 = chunk__25946_26698;
var G__26704 = count__25947_26699;
var G__26705 = (i__25948_26700 + (1));
seq__25945_26697 = G__26702;
chunk__25946_26698 = G__26703;
count__25947_26699 = G__26704;
i__25948_26700 = G__26705;
continue;
} else {
var temp__5825__auto___26706 = cljs.core.seq(seq__25945_26697);
if(temp__5825__auto___26706){
var seq__25945_26707__$1 = temp__5825__auto___26706;
if(cljs.core.chunked_seq_QMARK_(seq__25945_26707__$1)){
var c__5694__auto___26708 = cljs.core.chunk_first(seq__25945_26707__$1);
var G__26709 = cljs.core.chunk_rest(seq__25945_26707__$1);
var G__26710 = c__5694__auto___26708;
var G__26711 = cljs.core.count(c__5694__auto___26708);
var G__26712 = (0);
seq__25945_26697 = G__26709;
chunk__25946_26698 = G__26710;
count__25947_26699 = G__26711;
i__25948_26700 = G__26712;
continue;
} else {
var param_26713 = cljs.core.first(seq__25945_26707__$1);
cljs.compiler.emit(param_26713);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26713,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26714 = cljs.core.next(seq__25945_26707__$1);
var G__26715 = null;
var G__26716 = (0);
var G__26717 = (0);
seq__25945_26697 = G__26714;
chunk__25946_26698 = G__26715;
count__25947_26699 = G__26716;
i__25948_26700 = G__26717;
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

var seq__25949_26718 = cljs.core.seq(params);
var chunk__25950_26719 = null;
var count__25951_26720 = (0);
var i__25952_26721 = (0);
while(true){
if((i__25952_26721 < count__25951_26720)){
var param_26722 = chunk__25950_26719.cljs$core$IIndexed$_nth$arity$2(null,i__25952_26721);
cljs.compiler.emit(param_26722);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26722,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26723 = seq__25949_26718;
var G__26724 = chunk__25950_26719;
var G__26725 = count__25951_26720;
var G__26726 = (i__25952_26721 + (1));
seq__25949_26718 = G__26723;
chunk__25950_26719 = G__26724;
count__25951_26720 = G__26725;
i__25952_26721 = G__26726;
continue;
} else {
var temp__5825__auto___26727 = cljs.core.seq(seq__25949_26718);
if(temp__5825__auto___26727){
var seq__25949_26728__$1 = temp__5825__auto___26727;
if(cljs.core.chunked_seq_QMARK_(seq__25949_26728__$1)){
var c__5694__auto___26729 = cljs.core.chunk_first(seq__25949_26728__$1);
var G__26730 = cljs.core.chunk_rest(seq__25949_26728__$1);
var G__26731 = c__5694__auto___26729;
var G__26732 = cljs.core.count(c__5694__auto___26729);
var G__26733 = (0);
seq__25949_26718 = G__26730;
chunk__25950_26719 = G__26731;
count__25951_26720 = G__26732;
i__25952_26721 = G__26733;
continue;
} else {
var param_26734 = cljs.core.first(seq__25949_26728__$1);
cljs.compiler.emit(param_26734);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26734,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26735 = cljs.core.next(seq__25949_26728__$1);
var G__26736 = null;
var G__26737 = (0);
var G__26738 = (0);
seq__25949_26718 = G__26735;
chunk__25950_26719 = G__26736;
count__25951_26720 = G__26737;
i__25952_26721 = G__26738;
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
var seq__25953 = cljs.core.seq(params);
var chunk__25954 = null;
var count__25955 = (0);
var i__25956 = (0);
while(true){
if((i__25956 < count__25955)){
var param = chunk__25954.cljs$core$IIndexed$_nth$arity$2(null,i__25956);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26739 = seq__25953;
var G__26740 = chunk__25954;
var G__26741 = count__25955;
var G__26742 = (i__25956 + (1));
seq__25953 = G__26739;
chunk__25954 = G__26740;
count__25955 = G__26741;
i__25956 = G__26742;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25953);
if(temp__5825__auto__){
var seq__25953__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25953__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25953__$1);
var G__26743 = cljs.core.chunk_rest(seq__25953__$1);
var G__26744 = c__5694__auto__;
var G__26745 = cljs.core.count(c__5694__auto__);
var G__26746 = (0);
seq__25953 = G__26743;
chunk__25954 = G__26744;
count__25955 = G__26745;
i__25956 = G__26746;
continue;
} else {
var param = cljs.core.first(seq__25953__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26748 = cljs.core.next(seq__25953__$1);
var G__26749 = null;
var G__26750 = (0);
var G__26751 = (0);
seq__25953 = G__26748;
chunk__25954 = G__26749;
count__25955 = G__26750;
i__25956 = G__26751;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25957){
var map__25958 = p__25957;
var map__25958__$1 = cljs.core.__destructure_map(map__25958);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25958__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25958__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25958__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25958__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25958__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25958__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25960){
var map__25961 = p__25960;
var map__25961__$1 = cljs.core.__destructure_map(map__25961);
var f = map__25961__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25961__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26756__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26757 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26756__$1);
var delegate_name_26758 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26757)+"__delegate");
var async_26759 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26758," = ",(cljs.core.truth_(async_26759)?"async ":null),"function (");

var seq__25962_26760 = cljs.core.seq(params);
var chunk__25963_26761 = null;
var count__25964_26762 = (0);
var i__25965_26763 = (0);
while(true){
if((i__25965_26763 < count__25964_26762)){
var param_26764 = chunk__25963_26761.cljs$core$IIndexed$_nth$arity$2(null,i__25965_26763);
cljs.compiler.emit(param_26764);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26764,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26765 = seq__25962_26760;
var G__26766 = chunk__25963_26761;
var G__26767 = count__25964_26762;
var G__26768 = (i__25965_26763 + (1));
seq__25962_26760 = G__26765;
chunk__25963_26761 = G__26766;
count__25964_26762 = G__26767;
i__25965_26763 = G__26768;
continue;
} else {
var temp__5825__auto___26769 = cljs.core.seq(seq__25962_26760);
if(temp__5825__auto___26769){
var seq__25962_26770__$1 = temp__5825__auto___26769;
if(cljs.core.chunked_seq_QMARK_(seq__25962_26770__$1)){
var c__5694__auto___26771 = cljs.core.chunk_first(seq__25962_26770__$1);
var G__26772 = cljs.core.chunk_rest(seq__25962_26770__$1);
var G__26773 = c__5694__auto___26771;
var G__26774 = cljs.core.count(c__5694__auto___26771);
var G__26775 = (0);
seq__25962_26760 = G__26772;
chunk__25963_26761 = G__26773;
count__25964_26762 = G__26774;
i__25965_26763 = G__26775;
continue;
} else {
var param_26776 = cljs.core.first(seq__25962_26770__$1);
cljs.compiler.emit(param_26776);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26776,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26777 = cljs.core.next(seq__25962_26770__$1);
var G__26778 = null;
var G__26779 = (0);
var G__26780 = (0);
seq__25962_26760 = G__26777;
chunk__25963_26761 = G__26778;
count__25964_26762 = G__26779;
i__25965_26763 = G__26780;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26757," = ",(cljs.core.truth_(async_26759)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26784 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26784,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26758,".call(this,");

var seq__25970_26785 = cljs.core.seq(params);
var chunk__25971_26786 = null;
var count__25972_26787 = (0);
var i__25973_26788 = (0);
while(true){
if((i__25973_26788 < count__25972_26787)){
var param_26789 = chunk__25971_26786.cljs$core$IIndexed$_nth$arity$2(null,i__25973_26788);
cljs.compiler.emit(param_26789);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26789,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26790 = seq__25970_26785;
var G__26791 = chunk__25971_26786;
var G__26792 = count__25972_26787;
var G__26793 = (i__25973_26788 + (1));
seq__25970_26785 = G__26790;
chunk__25971_26786 = G__26791;
count__25972_26787 = G__26792;
i__25973_26788 = G__26793;
continue;
} else {
var temp__5825__auto___26794 = cljs.core.seq(seq__25970_26785);
if(temp__5825__auto___26794){
var seq__25970_26795__$1 = temp__5825__auto___26794;
if(cljs.core.chunked_seq_QMARK_(seq__25970_26795__$1)){
var c__5694__auto___26796 = cljs.core.chunk_first(seq__25970_26795__$1);
var G__26797 = cljs.core.chunk_rest(seq__25970_26795__$1);
var G__26798 = c__5694__auto___26796;
var G__26799 = cljs.core.count(c__5694__auto___26796);
var G__26800 = (0);
seq__25970_26785 = G__26797;
chunk__25971_26786 = G__26798;
count__25972_26787 = G__26799;
i__25973_26788 = G__26800;
continue;
} else {
var param_26801 = cljs.core.first(seq__25970_26795__$1);
cljs.compiler.emit(param_26801);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26801,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26802 = cljs.core.next(seq__25970_26795__$1);
var G__26803 = null;
var G__26804 = (0);
var G__26805 = (0);
seq__25970_26785 = G__26802;
chunk__25971_26786 = G__26803;
count__25972_26787 = G__26804;
i__25973_26788 = G__26805;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26757,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26757,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26756__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26757,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26758,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26757,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25977){
var map__25978 = p__25977;
var map__25978__$1 = cljs.core.__destructure_map(map__25978);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25978__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25974_SHARP_){
var and__5160__auto__ = p1__25974_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25974_SHARP_));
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
var name_26806__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26807 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26806__$1);
var maxparams_26808 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26809 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26807)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26810 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25975_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25975_SHARP_)));
}),cljs.core.seq(mmap_26809));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26807," = null;");

var seq__25979_26811 = cljs.core.seq(ms_26810);
var chunk__25980_26812 = null;
var count__25981_26813 = (0);
var i__25982_26814 = (0);
while(true){
if((i__25982_26814 < count__25981_26813)){
var vec__25989_26815 = chunk__25980_26812.cljs$core$IIndexed$_nth$arity$2(null,i__25982_26814);
var n_26816 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25989_26815,(0),null);
var meth_26817 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25989_26815,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26816," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26817))){
cljs.compiler.emit_variadic_fn_method(meth_26817);
} else {
cljs.compiler.emit_fn_method(meth_26817);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26821 = seq__25979_26811;
var G__26822 = chunk__25980_26812;
var G__26824 = count__25981_26813;
var G__26825 = (i__25982_26814 + (1));
seq__25979_26811 = G__26821;
chunk__25980_26812 = G__26822;
count__25981_26813 = G__26824;
i__25982_26814 = G__26825;
continue;
} else {
var temp__5825__auto___26826 = cljs.core.seq(seq__25979_26811);
if(temp__5825__auto___26826){
var seq__25979_26827__$1 = temp__5825__auto___26826;
if(cljs.core.chunked_seq_QMARK_(seq__25979_26827__$1)){
var c__5694__auto___26828 = cljs.core.chunk_first(seq__25979_26827__$1);
var G__26829 = cljs.core.chunk_rest(seq__25979_26827__$1);
var G__26830 = c__5694__auto___26828;
var G__26831 = cljs.core.count(c__5694__auto___26828);
var G__26832 = (0);
seq__25979_26811 = G__26829;
chunk__25980_26812 = G__26830;
count__25981_26813 = G__26831;
i__25982_26814 = G__26832;
continue;
} else {
var vec__25992_26833 = cljs.core.first(seq__25979_26827__$1);
var n_26834 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25992_26833,(0),null);
var meth_26835 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25992_26833,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26834," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26835))){
cljs.compiler.emit_variadic_fn_method(meth_26835);
} else {
cljs.compiler.emit_fn_method(meth_26835);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26836 = cljs.core.next(seq__25979_26827__$1);
var G__26837 = null;
var G__26838 = (0);
var G__26839 = (0);
seq__25979_26811 = G__26836;
chunk__25980_26812 = G__26837;
count__25981_26813 = G__26838;
i__25982_26814 = G__26839;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26807," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26808),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26808)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26808));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25995_26840 = cljs.core.seq(ms_26810);
var chunk__25996_26841 = null;
var count__25997_26842 = (0);
var i__25998_26843 = (0);
while(true){
if((i__25998_26843 < count__25997_26842)){
var vec__26013_26844 = chunk__25996_26841.cljs$core$IIndexed$_nth$arity$2(null,i__25998_26843);
var n_26845 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26013_26844,(0),null);
var meth_26846 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26013_26844,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26846))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26848 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26848," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26850 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26848," = new cljs.core.IndexedSeq(",a_26850,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26845,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26808)),(((cljs.core.count(maxparams_26808) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26848,");"], 0));
} else {
var pcnt_26851 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26846));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26851,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26845,".call(this",(((pcnt_26851 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26851,maxparams_26808)),null,(1),null)),(2),null))),");");
}


var G__26853 = seq__25995_26840;
var G__26854 = chunk__25996_26841;
var G__26855 = count__25997_26842;
var G__26856 = (i__25998_26843 + (1));
seq__25995_26840 = G__26853;
chunk__25996_26841 = G__26854;
count__25997_26842 = G__26855;
i__25998_26843 = G__26856;
continue;
} else {
var temp__5825__auto___26857 = cljs.core.seq(seq__25995_26840);
if(temp__5825__auto___26857){
var seq__25995_26858__$1 = temp__5825__auto___26857;
if(cljs.core.chunked_seq_QMARK_(seq__25995_26858__$1)){
var c__5694__auto___26859 = cljs.core.chunk_first(seq__25995_26858__$1);
var G__26861 = cljs.core.chunk_rest(seq__25995_26858__$1);
var G__26862 = c__5694__auto___26859;
var G__26863 = cljs.core.count(c__5694__auto___26859);
var G__26864 = (0);
seq__25995_26840 = G__26861;
chunk__25996_26841 = G__26862;
count__25997_26842 = G__26863;
i__25998_26843 = G__26864;
continue;
} else {
var vec__26016_26869 = cljs.core.first(seq__25995_26858__$1);
var n_26870 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26016_26869,(0),null);
var meth_26871 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26016_26869,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26871))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26875 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26875," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26876 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26875," = new cljs.core.IndexedSeq(",a_26876,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26870,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26808)),(((cljs.core.count(maxparams_26808) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26875,");"], 0));
} else {
var pcnt_26877 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26871));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26877,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26870,".call(this",(((pcnt_26877 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26877,maxparams_26808)),null,(1),null)),(2),null))),");");
}


var G__26878 = cljs.core.next(seq__25995_26858__$1);
var G__26879 = null;
var G__26880 = (0);
var G__26881 = (0);
seq__25995_26840 = G__26878;
chunk__25996_26841 = G__26879;
count__25997_26842 = G__26880;
i__25998_26843 = G__26881;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26882 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26810)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26882,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26807,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26807,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25976_SHARP_){
var vec__26019 = p1__25976_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26019,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26019,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26810),".cljs$lang$applyTo;");
} else {
}

var seq__26022_26883 = cljs.core.seq(ms_26810);
var chunk__26023_26884 = null;
var count__26024_26885 = (0);
var i__26025_26886 = (0);
while(true){
if((i__26025_26886 < count__26024_26885)){
var vec__26032_26887 = chunk__26023_26884.cljs$core$IIndexed$_nth$arity$2(null,i__26025_26886);
var n_26888 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26032_26887,(0),null);
var meth_26889 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26032_26887,(1),null);
var c_26890 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26889));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26889))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26807,".cljs$core$IFn$_invoke$arity$variadic = ",n_26888,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26807,".cljs$core$IFn$_invoke$arity$",c_26890," = ",n_26888,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26891 = seq__26022_26883;
var G__26892 = chunk__26023_26884;
var G__26893 = count__26024_26885;
var G__26894 = (i__26025_26886 + (1));
seq__26022_26883 = G__26891;
chunk__26023_26884 = G__26892;
count__26024_26885 = G__26893;
i__26025_26886 = G__26894;
continue;
} else {
var temp__5825__auto___26895 = cljs.core.seq(seq__26022_26883);
if(temp__5825__auto___26895){
var seq__26022_26896__$1 = temp__5825__auto___26895;
if(cljs.core.chunked_seq_QMARK_(seq__26022_26896__$1)){
var c__5694__auto___26897 = cljs.core.chunk_first(seq__26022_26896__$1);
var G__26898 = cljs.core.chunk_rest(seq__26022_26896__$1);
var G__26899 = c__5694__auto___26897;
var G__26900 = cljs.core.count(c__5694__auto___26897);
var G__26901 = (0);
seq__26022_26883 = G__26898;
chunk__26023_26884 = G__26899;
count__26024_26885 = G__26900;
i__26025_26886 = G__26901;
continue;
} else {
var vec__26036_26902 = cljs.core.first(seq__26022_26896__$1);
var n_26903 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26036_26902,(0),null);
var meth_26904 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26036_26902,(1),null);
var c_26905 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26904));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26904))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26807,".cljs$core$IFn$_invoke$arity$variadic = ",n_26903,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26807,".cljs$core$IFn$_invoke$arity$",c_26905," = ",n_26903,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26906 = cljs.core.next(seq__26022_26896__$1);
var G__26907 = null;
var G__26908 = (0);
var G__26909 = (0);
seq__26022_26883 = G__26906;
chunk__26023_26884 = G__26907;
count__26024_26885 = G__26908;
i__26025_26886 = G__26909;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26807,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26040){
var map__26041 = p__26040;
var map__26041__$1 = cljs.core.__destructure_map(map__26041);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26041__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26042_26910 = cljs.core.seq(statements);
var chunk__26043_26911 = null;
var count__26044_26912 = (0);
var i__26045_26913 = (0);
while(true){
if((i__26045_26913 < count__26044_26912)){
var s_26914 = chunk__26043_26911.cljs$core$IIndexed$_nth$arity$2(null,i__26045_26913);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26914);


var G__26915 = seq__26042_26910;
var G__26916 = chunk__26043_26911;
var G__26917 = count__26044_26912;
var G__26918 = (i__26045_26913 + (1));
seq__26042_26910 = G__26915;
chunk__26043_26911 = G__26916;
count__26044_26912 = G__26917;
i__26045_26913 = G__26918;
continue;
} else {
var temp__5825__auto___26919 = cljs.core.seq(seq__26042_26910);
if(temp__5825__auto___26919){
var seq__26042_26920__$1 = temp__5825__auto___26919;
if(cljs.core.chunked_seq_QMARK_(seq__26042_26920__$1)){
var c__5694__auto___26921 = cljs.core.chunk_first(seq__26042_26920__$1);
var G__26922 = cljs.core.chunk_rest(seq__26042_26920__$1);
var G__26923 = c__5694__auto___26921;
var G__26924 = cljs.core.count(c__5694__auto___26921);
var G__26925 = (0);
seq__26042_26910 = G__26922;
chunk__26043_26911 = G__26923;
count__26044_26912 = G__26924;
i__26045_26913 = G__26925;
continue;
} else {
var s_26926 = cljs.core.first(seq__26042_26920__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26926);


var G__26927 = cljs.core.next(seq__26042_26920__$1);
var G__26928 = null;
var G__26929 = (0);
var G__26930 = (0);
seq__26042_26910 = G__26927;
chunk__26043_26911 = G__26928;
count__26044_26912 = G__26929;
i__26045_26913 = G__26930;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26050){
var map__26051 = p__26050;
var map__26051__$1 = cljs.core.__destructure_map(map__26051);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26051__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26052,is_loop){
var map__26053 = p__26052;
var map__26053__$1 = cljs.core.__destructure_map(map__26053);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26054_26935 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26055_26936 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26055_26936);

try{var seq__26057_26937 = cljs.core.seq(bindings);
var chunk__26058_26938 = null;
var count__26059_26939 = (0);
var i__26060_26940 = (0);
while(true){
if((i__26060_26940 < count__26059_26939)){
var map__26064_26941 = chunk__26058_26938.cljs$core$IIndexed$_nth$arity$2(null,i__26060_26940);
var map__26064_26942__$1 = cljs.core.__destructure_map(map__26064_26941);
var binding_26943 = map__26064_26942__$1;
var init_26944 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26064_26942__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26943);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26944,";");


var G__26945 = seq__26057_26937;
var G__26946 = chunk__26058_26938;
var G__26947 = count__26059_26939;
var G__26948 = (i__26060_26940 + (1));
seq__26057_26937 = G__26945;
chunk__26058_26938 = G__26946;
count__26059_26939 = G__26947;
i__26060_26940 = G__26948;
continue;
} else {
var temp__5825__auto___26949 = cljs.core.seq(seq__26057_26937);
if(temp__5825__auto___26949){
var seq__26057_26950__$1 = temp__5825__auto___26949;
if(cljs.core.chunked_seq_QMARK_(seq__26057_26950__$1)){
var c__5694__auto___26951 = cljs.core.chunk_first(seq__26057_26950__$1);
var G__26952 = cljs.core.chunk_rest(seq__26057_26950__$1);
var G__26953 = c__5694__auto___26951;
var G__26954 = cljs.core.count(c__5694__auto___26951);
var G__26955 = (0);
seq__26057_26937 = G__26952;
chunk__26058_26938 = G__26953;
count__26059_26939 = G__26954;
i__26060_26940 = G__26955;
continue;
} else {
var map__26065_26956 = cljs.core.first(seq__26057_26950__$1);
var map__26065_26957__$1 = cljs.core.__destructure_map(map__26065_26956);
var binding_26958 = map__26065_26957__$1;
var init_26959 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26065_26957__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26958);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26959,";");


var G__26965 = cljs.core.next(seq__26057_26950__$1);
var G__26966 = null;
var G__26967 = (0);
var G__26968 = (0);
seq__26057_26937 = G__26965;
chunk__26058_26938 = G__26966;
count__26059_26939 = G__26967;
i__26060_26940 = G__26968;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26054_26935);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26066){
var map__26067 = p__26066;
var map__26067__$1 = cljs.core.__destructure_map(map__26067);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26067__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26067__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26067__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26969 = cljs.core.count(exprs);
var i_26970 = (0);
while(true){
if((i_26970 < n__5762__auto___26969)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26970) : temps.call(null,i_26970))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26970) : exprs.call(null,i_26970)),";");

var G__26971 = (i_26970 + (1));
i_26970 = G__26971;
continue;
} else {
}
break;
}

var n__5762__auto___26972 = cljs.core.count(exprs);
var i_26973 = (0);
while(true){
if((i_26973 < n__5762__auto___26972)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26973) : params.call(null,i_26973)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26973) : temps.call(null,i_26973)),";");

var G__26974 = (i_26973 + (1));
i_26973 = G__26974;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26068){
var map__26069 = p__26068;
var map__26069__$1 = cljs.core.__destructure_map(map__26069);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26069__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26069__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26069__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26070_26975 = cljs.core.seq(bindings);
var chunk__26071_26976 = null;
var count__26072_26977 = (0);
var i__26073_26978 = (0);
while(true){
if((i__26073_26978 < count__26072_26977)){
var map__26076_26979 = chunk__26071_26976.cljs$core$IIndexed$_nth$arity$2(null,i__26073_26978);
var map__26076_26980__$1 = cljs.core.__destructure_map(map__26076_26979);
var binding_26981 = map__26076_26980__$1;
var init_26982 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26076_26980__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26981)," = ",init_26982,";");


var G__26984 = seq__26070_26975;
var G__26985 = chunk__26071_26976;
var G__26986 = count__26072_26977;
var G__26987 = (i__26073_26978 + (1));
seq__26070_26975 = G__26984;
chunk__26071_26976 = G__26985;
count__26072_26977 = G__26986;
i__26073_26978 = G__26987;
continue;
} else {
var temp__5825__auto___26991 = cljs.core.seq(seq__26070_26975);
if(temp__5825__auto___26991){
var seq__26070_26992__$1 = temp__5825__auto___26991;
if(cljs.core.chunked_seq_QMARK_(seq__26070_26992__$1)){
var c__5694__auto___26993 = cljs.core.chunk_first(seq__26070_26992__$1);
var G__26994 = cljs.core.chunk_rest(seq__26070_26992__$1);
var G__26995 = c__5694__auto___26993;
var G__26996 = cljs.core.count(c__5694__auto___26993);
var G__26997 = (0);
seq__26070_26975 = G__26994;
chunk__26071_26976 = G__26995;
count__26072_26977 = G__26996;
i__26073_26978 = G__26997;
continue;
} else {
var map__26077_26998 = cljs.core.first(seq__26070_26992__$1);
var map__26077_26999__$1 = cljs.core.__destructure_map(map__26077_26998);
var binding_27000 = map__26077_26999__$1;
var init_27001 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077_26999__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27000)," = ",init_27001,";");


var G__27002 = cljs.core.next(seq__26070_26992__$1);
var G__27003 = null;
var G__27004 = (0);
var G__27005 = (0);
seq__26070_26975 = G__27002;
chunk__26071_26976 = G__27003;
count__26072_26977 = G__27004;
i__26073_26978 = G__27005;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26080){
var map__26081 = p__26080;
var map__26081__$1 = cljs.core.__destructure_map(map__26081);
var expr = map__26081__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26081__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26081__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26081__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26085 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26085.cljs$core$IFn$_invoke$arity$1 ? fexpr__26085.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26085.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26086 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26086.cljs$core$IFn$_invoke$arity$1 ? fexpr__26086.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26086.call(null,first_arg_tag));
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
var vec__26082 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26078_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26078_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26079_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26079_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26082,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26082,(1),null);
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
var pimpl_27018 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27018,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27019 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27019,args)),(((mfa_27019 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27019,args)),"], 0))"], 0));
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
var G__26091 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__26090 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__26090.cljs$core$IFn$_invoke$arity$1 ? fexpr__26090.cljs$core$IFn$_invoke$arity$1(G__26091) : fexpr__26090.call(null,G__26091));
} else {
return and__5160__auto__;
}
})())){
var fprop_27020 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27020," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27020,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27020," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27020,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__26092){
var map__26093 = p__26092;
var map__26093__$1 = cljs.core.__destructure_map(map__26093);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26093__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26093__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26093__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__26094){
var map__26095 = p__26094;
var map__26095__$1 = cljs.core.__destructure_map(map__26095);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__26096){
var map__26097 = p__26096;
var map__26097__$1 = cljs.core.__destructure_map(map__26097);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26097__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26098_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__26098_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__26099 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26099,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26099,(1),null);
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
var map__26105 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__26105__$1 = cljs.core.__destructure_map(map__26105);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26105__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__26106 = options;
var map__26106__$1 = cljs.core.__destructure_map(map__26106);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26106__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26106__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26106__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__26107 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__26113 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__26113__$1 = cljs.core.__destructure_map(map__26113);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26113__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26113__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26107,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26107,(1),null);
var vec__26110 = (function (){var map__26114 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__26114__$1 = cljs.core.__destructure_map(map__26114);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26114__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26114__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26110,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26110,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__26115_27039 = cljs.core.seq(libs_to_load__$1);
var chunk__26116_27040 = null;
var count__26117_27041 = (0);
var i__26118_27042 = (0);
while(true){
if((i__26118_27042 < count__26117_27041)){
var lib_27043 = chunk__26116_27040.cljs$core$IIndexed$_nth$arity$2(null,i__26118_27042);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27043)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27043),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27043),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27043),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27043),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27043,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27043),"');");
}

}
}
}


var G__27047 = seq__26115_27039;
var G__27048 = chunk__26116_27040;
var G__27049 = count__26117_27041;
var G__27050 = (i__26118_27042 + (1));
seq__26115_27039 = G__27047;
chunk__26116_27040 = G__27048;
count__26117_27041 = G__27049;
i__26118_27042 = G__27050;
continue;
} else {
var temp__5825__auto___27051 = cljs.core.seq(seq__26115_27039);
if(temp__5825__auto___27051){
var seq__26115_27052__$1 = temp__5825__auto___27051;
if(cljs.core.chunked_seq_QMARK_(seq__26115_27052__$1)){
var c__5694__auto___27053 = cljs.core.chunk_first(seq__26115_27052__$1);
var G__27054 = cljs.core.chunk_rest(seq__26115_27052__$1);
var G__27055 = c__5694__auto___27053;
var G__27056 = cljs.core.count(c__5694__auto___27053);
var G__27057 = (0);
seq__26115_27039 = G__27054;
chunk__26116_27040 = G__27055;
count__26117_27041 = G__27056;
i__26118_27042 = G__27057;
continue;
} else {
var lib_27058 = cljs.core.first(seq__26115_27052__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27058)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27058),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27058),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27058),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27058),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27058,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27058),"');");
}

}
}
}


var G__27064 = cljs.core.next(seq__26115_27052__$1);
var G__27065 = null;
var G__27066 = (0);
var G__27067 = (0);
seq__26115_27039 = G__27064;
chunk__26116_27040 = G__27065;
count__26117_27041 = G__27066;
i__26118_27042 = G__27067;
continue;
}
} else {
}
}
break;
}

var seq__26119_27068 = cljs.core.seq(node_libs);
var chunk__26120_27069 = null;
var count__26121_27070 = (0);
var i__26122_27071 = (0);
while(true){
if((i__26122_27071 < count__26121_27070)){
var lib_27072 = chunk__26120_27069.cljs$core$IIndexed$_nth$arity$2(null,i__26122_27071);
var vec__26129_27073 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27072);
var lib_SINGLEQUOTE__27074 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26129_27073,(0),null);
var sublib_27075 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26129_27073,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27072)," = require('",lib_SINGLEQUOTE__27074,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27075),";"], 0));


var G__27076 = seq__26119_27068;
var G__27077 = chunk__26120_27069;
var G__27078 = count__26121_27070;
var G__27079 = (i__26122_27071 + (1));
seq__26119_27068 = G__27076;
chunk__26120_27069 = G__27077;
count__26121_27070 = G__27078;
i__26122_27071 = G__27079;
continue;
} else {
var temp__5825__auto___27080 = cljs.core.seq(seq__26119_27068);
if(temp__5825__auto___27080){
var seq__26119_27081__$1 = temp__5825__auto___27080;
if(cljs.core.chunked_seq_QMARK_(seq__26119_27081__$1)){
var c__5694__auto___27082 = cljs.core.chunk_first(seq__26119_27081__$1);
var G__27083 = cljs.core.chunk_rest(seq__26119_27081__$1);
var G__27084 = c__5694__auto___27082;
var G__27085 = cljs.core.count(c__5694__auto___27082);
var G__27086 = (0);
seq__26119_27068 = G__27083;
chunk__26120_27069 = G__27084;
count__26121_27070 = G__27085;
i__26122_27071 = G__27086;
continue;
} else {
var lib_27091 = cljs.core.first(seq__26119_27081__$1);
var vec__26136_27092 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27091);
var lib_SINGLEQUOTE__27093 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26136_27092,(0),null);
var sublib_27094 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26136_27092,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27091)," = require('",lib_SINGLEQUOTE__27093,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27094),";"], 0));


var G__27095 = cljs.core.next(seq__26119_27081__$1);
var G__27096 = null;
var G__27097 = (0);
var G__27098 = (0);
seq__26119_27068 = G__27095;
chunk__26120_27069 = G__27096;
count__26121_27070 = G__27097;
i__26122_27071 = G__27098;
continue;
}
} else {
}
}
break;
}

var seq__26139_27099 = cljs.core.seq(goog_modules);
var chunk__26140_27100 = null;
var count__26141_27101 = (0);
var i__26142_27102 = (0);
while(true){
if((i__26142_27102 < count__26141_27101)){
var lib_27103 = chunk__26140_27100.cljs$core$IIndexed$_nth$arity$2(null,i__26142_27102);
var vec__26149_27104 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27103);
var lib_SINGLEQUOTE__27105 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26149_27104,(0),null);
var sublib_27106 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26149_27104,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27105,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27103)," = goog.module.get('",lib_SINGLEQUOTE__27105,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27106),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27107 = seq__26139_27099;
var G__27108 = chunk__26140_27100;
var G__27109 = count__26141_27101;
var G__27110 = (i__26142_27102 + (1));
seq__26139_27099 = G__27107;
chunk__26140_27100 = G__27108;
count__26141_27101 = G__27109;
i__26142_27102 = G__27110;
continue;
} else {
var temp__5825__auto___27111 = cljs.core.seq(seq__26139_27099);
if(temp__5825__auto___27111){
var seq__26139_27113__$1 = temp__5825__auto___27111;
if(cljs.core.chunked_seq_QMARK_(seq__26139_27113__$1)){
var c__5694__auto___27117 = cljs.core.chunk_first(seq__26139_27113__$1);
var G__27118 = cljs.core.chunk_rest(seq__26139_27113__$1);
var G__27119 = c__5694__auto___27117;
var G__27120 = cljs.core.count(c__5694__auto___27117);
var G__27121 = (0);
seq__26139_27099 = G__27118;
chunk__26140_27100 = G__27119;
count__26141_27101 = G__27120;
i__26142_27102 = G__27121;
continue;
} else {
var lib_27122 = cljs.core.first(seq__26139_27113__$1);
var vec__26152_27123 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27122);
var lib_SINGLEQUOTE__27124 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26152_27123,(0),null);
var sublib_27125 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26152_27123,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27124,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27122)," = goog.module.get('",lib_SINGLEQUOTE__27124,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27125),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27140 = cljs.core.next(seq__26139_27113__$1);
var G__27141 = null;
var G__27142 = (0);
var G__27143 = (0);
seq__26139_27099 = G__27140;
chunk__26140_27100 = G__27141;
count__26141_27101 = G__27142;
i__26142_27102 = G__27143;
continue;
}
} else {
}
}
break;
}

var seq__26155_27144 = cljs.core.seq(global_exports_libs);
var chunk__26156_27145 = null;
var count__26157_27146 = (0);
var i__26158_27147 = (0);
while(true){
if((i__26158_27147 < count__26157_27146)){
var lib_27148 = chunk__26156_27145.cljs$core$IIndexed$_nth$arity$2(null,i__26158_27147);
var map__26161_27149 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27148))));
var map__26161_27150__$1 = cljs.core.__destructure_map(map__26161_27149);
var global_exports_27151 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26161_27150__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27151,lib_27148,options);


var G__27152 = seq__26155_27144;
var G__27153 = chunk__26156_27145;
var G__27154 = count__26157_27146;
var G__27155 = (i__26158_27147 + (1));
seq__26155_27144 = G__27152;
chunk__26156_27145 = G__27153;
count__26157_27146 = G__27154;
i__26158_27147 = G__27155;
continue;
} else {
var temp__5825__auto___27156 = cljs.core.seq(seq__26155_27144);
if(temp__5825__auto___27156){
var seq__26155_27157__$1 = temp__5825__auto___27156;
if(cljs.core.chunked_seq_QMARK_(seq__26155_27157__$1)){
var c__5694__auto___27158 = cljs.core.chunk_first(seq__26155_27157__$1);
var G__27159 = cljs.core.chunk_rest(seq__26155_27157__$1);
var G__27160 = c__5694__auto___27158;
var G__27161 = cljs.core.count(c__5694__auto___27158);
var G__27162 = (0);
seq__26155_27144 = G__27159;
chunk__26156_27145 = G__27160;
count__26157_27146 = G__27161;
i__26158_27147 = G__27162;
continue;
} else {
var lib_27163 = cljs.core.first(seq__26155_27157__$1);
var map__26162_27164 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27163))));
var map__26162_27165__$1 = cljs.core.__destructure_map(map__26162_27164);
var global_exports_27166 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162_27165__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27166,lib_27163,options);


var G__27167 = cljs.core.next(seq__26155_27157__$1);
var G__27168 = null;
var G__27169 = (0);
var G__27170 = (0);
seq__26155_27144 = G__27167;
chunk__26156_27145 = G__27168;
count__26157_27146 = G__27169;
i__26158_27147 = G__27170;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26163){
var map__26164 = p__26163;
var map__26164__$1 = cljs.core.__destructure_map(map__26164);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26164__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26165){
var map__26166 = p__26165;
var map__26166__$1 = cljs.core.__destructure_map(map__26166);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26166__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26167){
var map__26168 = p__26167;
var map__26168__$1 = cljs.core.__destructure_map(map__26168);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26168__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26168__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26168__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26168__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26168__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26169_27178 = cljs.core.seq(protocols);
var chunk__26170_27179 = null;
var count__26171_27180 = (0);
var i__26172_27181 = (0);
while(true){
if((i__26172_27181 < count__26171_27180)){
var protocol_27183 = chunk__26170_27179.cljs$core$IIndexed$_nth$arity$2(null,i__26172_27181);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27183))),"}");


var G__27187 = seq__26169_27178;
var G__27188 = chunk__26170_27179;
var G__27189 = count__26171_27180;
var G__27190 = (i__26172_27181 + (1));
seq__26169_27178 = G__27187;
chunk__26170_27179 = G__27188;
count__26171_27180 = G__27189;
i__26172_27181 = G__27190;
continue;
} else {
var temp__5825__auto___27191 = cljs.core.seq(seq__26169_27178);
if(temp__5825__auto___27191){
var seq__26169_27192__$1 = temp__5825__auto___27191;
if(cljs.core.chunked_seq_QMARK_(seq__26169_27192__$1)){
var c__5694__auto___27193 = cljs.core.chunk_first(seq__26169_27192__$1);
var G__27194 = cljs.core.chunk_rest(seq__26169_27192__$1);
var G__27195 = c__5694__auto___27193;
var G__27196 = cljs.core.count(c__5694__auto___27193);
var G__27197 = (0);
seq__26169_27178 = G__27194;
chunk__26170_27179 = G__27195;
count__26171_27180 = G__27196;
i__26172_27181 = G__27197;
continue;
} else {
var protocol_27198 = cljs.core.first(seq__26169_27192__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27198))),"}");


var G__27199 = cljs.core.next(seq__26169_27192__$1);
var G__27200 = null;
var G__27201 = (0);
var G__27202 = (0);
seq__26169_27178 = G__27199;
chunk__26170_27179 = G__27200;
count__26171_27180 = G__27201;
i__26172_27181 = G__27202;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26173_27203 = cljs.core.seq(fields__$1);
var chunk__26174_27204 = null;
var count__26175_27205 = (0);
var i__26176_27206 = (0);
while(true){
if((i__26176_27206 < count__26175_27205)){
var fld_27207 = chunk__26174_27204.cljs$core$IIndexed$_nth$arity$2(null,i__26176_27206);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27207," = ",fld_27207,";");


var G__27208 = seq__26173_27203;
var G__27209 = chunk__26174_27204;
var G__27210 = count__26175_27205;
var G__27211 = (i__26176_27206 + (1));
seq__26173_27203 = G__27208;
chunk__26174_27204 = G__27209;
count__26175_27205 = G__27210;
i__26176_27206 = G__27211;
continue;
} else {
var temp__5825__auto___27212 = cljs.core.seq(seq__26173_27203);
if(temp__5825__auto___27212){
var seq__26173_27213__$1 = temp__5825__auto___27212;
if(cljs.core.chunked_seq_QMARK_(seq__26173_27213__$1)){
var c__5694__auto___27214 = cljs.core.chunk_first(seq__26173_27213__$1);
var G__27215 = cljs.core.chunk_rest(seq__26173_27213__$1);
var G__27216 = c__5694__auto___27214;
var G__27217 = cljs.core.count(c__5694__auto___27214);
var G__27218 = (0);
seq__26173_27203 = G__27215;
chunk__26174_27204 = G__27216;
count__26175_27205 = G__27217;
i__26176_27206 = G__27218;
continue;
} else {
var fld_27219 = cljs.core.first(seq__26173_27213__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27219," = ",fld_27219,";");


var G__27220 = cljs.core.next(seq__26173_27213__$1);
var G__27221 = null;
var G__27222 = (0);
var G__27223 = (0);
seq__26173_27203 = G__27220;
chunk__26174_27204 = G__27221;
count__26175_27205 = G__27222;
i__26176_27206 = G__27223;
continue;
}
} else {
}
}
break;
}

var seq__26177_27224 = cljs.core.seq(pmasks);
var chunk__26178_27225 = null;
var count__26179_27226 = (0);
var i__26180_27227 = (0);
while(true){
if((i__26180_27227 < count__26179_27226)){
var vec__26187_27228 = chunk__26178_27225.cljs$core$IIndexed$_nth$arity$2(null,i__26180_27227);
var pno_27229 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_27228,(0),null);
var pmask_27230 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_27228,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27229,"$ = ",pmask_27230,";");


var G__27240 = seq__26177_27224;
var G__27241 = chunk__26178_27225;
var G__27242 = count__26179_27226;
var G__27243 = (i__26180_27227 + (1));
seq__26177_27224 = G__27240;
chunk__26178_27225 = G__27241;
count__26179_27226 = G__27242;
i__26180_27227 = G__27243;
continue;
} else {
var temp__5825__auto___27244 = cljs.core.seq(seq__26177_27224);
if(temp__5825__auto___27244){
var seq__26177_27245__$1 = temp__5825__auto___27244;
if(cljs.core.chunked_seq_QMARK_(seq__26177_27245__$1)){
var c__5694__auto___27246 = cljs.core.chunk_first(seq__26177_27245__$1);
var G__27247 = cljs.core.chunk_rest(seq__26177_27245__$1);
var G__27248 = c__5694__auto___27246;
var G__27249 = cljs.core.count(c__5694__auto___27246);
var G__27250 = (0);
seq__26177_27224 = G__27247;
chunk__26178_27225 = G__27248;
count__26179_27226 = G__27249;
i__26180_27227 = G__27250;
continue;
} else {
var vec__26190_27251 = cljs.core.first(seq__26177_27245__$1);
var pno_27252 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26190_27251,(0),null);
var pmask_27253 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26190_27251,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27252,"$ = ",pmask_27253,";");


var G__27256 = cljs.core.next(seq__26177_27245__$1);
var G__27257 = null;
var G__27258 = (0);
var G__27259 = (0);
seq__26177_27224 = G__27256;
chunk__26178_27225 = G__27257;
count__26179_27226 = G__27258;
i__26180_27227 = G__27259;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26193){
var map__26194 = p__26193;
var map__26194__$1 = cljs.core.__destructure_map(map__26194);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26194__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26194__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26194__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26194__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26194__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26195_27264 = cljs.core.seq(protocols);
var chunk__26196_27265 = null;
var count__26197_27266 = (0);
var i__26198_27267 = (0);
while(true){
if((i__26198_27267 < count__26197_27266)){
var protocol_27268 = chunk__26196_27265.cljs$core$IIndexed$_nth$arity$2(null,i__26198_27267);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27268))),"}");


var G__27269 = seq__26195_27264;
var G__27270 = chunk__26196_27265;
var G__27271 = count__26197_27266;
var G__27272 = (i__26198_27267 + (1));
seq__26195_27264 = G__27269;
chunk__26196_27265 = G__27270;
count__26197_27266 = G__27271;
i__26198_27267 = G__27272;
continue;
} else {
var temp__5825__auto___27273 = cljs.core.seq(seq__26195_27264);
if(temp__5825__auto___27273){
var seq__26195_27274__$1 = temp__5825__auto___27273;
if(cljs.core.chunked_seq_QMARK_(seq__26195_27274__$1)){
var c__5694__auto___27275 = cljs.core.chunk_first(seq__26195_27274__$1);
var G__27276 = cljs.core.chunk_rest(seq__26195_27274__$1);
var G__27277 = c__5694__auto___27275;
var G__27278 = cljs.core.count(c__5694__auto___27275);
var G__27279 = (0);
seq__26195_27264 = G__27276;
chunk__26196_27265 = G__27277;
count__26197_27266 = G__27278;
i__26198_27267 = G__27279;
continue;
} else {
var protocol_27280 = cljs.core.first(seq__26195_27274__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27280))),"}");


var G__27281 = cljs.core.next(seq__26195_27274__$1);
var G__27282 = null;
var G__27283 = (0);
var G__27284 = (0);
seq__26195_27264 = G__27281;
chunk__26196_27265 = G__27282;
count__26197_27266 = G__27283;
i__26198_27267 = G__27284;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26204_27285 = cljs.core.seq(fields__$1);
var chunk__26205_27286 = null;
var count__26206_27287 = (0);
var i__26207_27288 = (0);
while(true){
if((i__26207_27288 < count__26206_27287)){
var fld_27289 = chunk__26205_27286.cljs$core$IIndexed$_nth$arity$2(null,i__26207_27288);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27289," = ",fld_27289,";");


var G__27290 = seq__26204_27285;
var G__27291 = chunk__26205_27286;
var G__27292 = count__26206_27287;
var G__27293 = (i__26207_27288 + (1));
seq__26204_27285 = G__27290;
chunk__26205_27286 = G__27291;
count__26206_27287 = G__27292;
i__26207_27288 = G__27293;
continue;
} else {
var temp__5825__auto___27294 = cljs.core.seq(seq__26204_27285);
if(temp__5825__auto___27294){
var seq__26204_27295__$1 = temp__5825__auto___27294;
if(cljs.core.chunked_seq_QMARK_(seq__26204_27295__$1)){
var c__5694__auto___27296 = cljs.core.chunk_first(seq__26204_27295__$1);
var G__27297 = cljs.core.chunk_rest(seq__26204_27295__$1);
var G__27298 = c__5694__auto___27296;
var G__27299 = cljs.core.count(c__5694__auto___27296);
var G__27300 = (0);
seq__26204_27285 = G__27297;
chunk__26205_27286 = G__27298;
count__26206_27287 = G__27299;
i__26207_27288 = G__27300;
continue;
} else {
var fld_27301 = cljs.core.first(seq__26204_27295__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27301," = ",fld_27301,";");


var G__27302 = cljs.core.next(seq__26204_27295__$1);
var G__27303 = null;
var G__27304 = (0);
var G__27305 = (0);
seq__26204_27285 = G__27302;
chunk__26205_27286 = G__27303;
count__26206_27287 = G__27304;
i__26207_27288 = G__27305;
continue;
}
} else {
}
}
break;
}

var seq__26209_27306 = cljs.core.seq(pmasks);
var chunk__26210_27307 = null;
var count__26211_27308 = (0);
var i__26212_27309 = (0);
while(true){
if((i__26212_27309 < count__26211_27308)){
var vec__26219_27310 = chunk__26210_27307.cljs$core$IIndexed$_nth$arity$2(null,i__26212_27309);
var pno_27311 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26219_27310,(0),null);
var pmask_27312 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26219_27310,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27311,"$ = ",pmask_27312,";");


var G__27314 = seq__26209_27306;
var G__27315 = chunk__26210_27307;
var G__27316 = count__26211_27308;
var G__27317 = (i__26212_27309 + (1));
seq__26209_27306 = G__27314;
chunk__26210_27307 = G__27315;
count__26211_27308 = G__27316;
i__26212_27309 = G__27317;
continue;
} else {
var temp__5825__auto___27318 = cljs.core.seq(seq__26209_27306);
if(temp__5825__auto___27318){
var seq__26209_27320__$1 = temp__5825__auto___27318;
if(cljs.core.chunked_seq_QMARK_(seq__26209_27320__$1)){
var c__5694__auto___27321 = cljs.core.chunk_first(seq__26209_27320__$1);
var G__27322 = cljs.core.chunk_rest(seq__26209_27320__$1);
var G__27323 = c__5694__auto___27321;
var G__27324 = cljs.core.count(c__5694__auto___27321);
var G__27325 = (0);
seq__26209_27306 = G__27322;
chunk__26210_27307 = G__27323;
count__26211_27308 = G__27324;
i__26212_27309 = G__27325;
continue;
} else {
var vec__26240_27326 = cljs.core.first(seq__26209_27320__$1);
var pno_27327 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26240_27326,(0),null);
var pmask_27328 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26240_27326,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27327,"$ = ",pmask_27328,";");


var G__27330 = cljs.core.next(seq__26209_27320__$1);
var G__27331 = null;
var G__27332 = (0);
var G__27333 = (0);
seq__26209_27306 = G__27330;
chunk__26210_27307 = G__27331;
count__26211_27308 = G__27332;
i__26212_27309 = G__27333;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26243){
var map__26244 = p__26243;
var map__26244__$1 = cljs.core.__destructure_map(map__26244);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26245){
var map__26246 = p__26245;
var map__26246__$1 = cljs.core.__destructure_map(map__26246);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26246__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26246__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26246__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26246__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26246__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26289 = cljs.core.seq(table);
var chunk__26290 = null;
var count__26291 = (0);
var i__26292 = (0);
while(true){
if((i__26292 < count__26291)){
var vec__26299 = chunk__26290.cljs$core$IIndexed$_nth$arity$2(null,i__26292);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26299,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26299,(1),null);
var ns_27334 = cljs.core.namespace(sym);
var name_27335 = cljs.core.name(sym);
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


var G__27336 = seq__26289;
var G__27337 = chunk__26290;
var G__27338 = count__26291;
var G__27339 = (i__26292 + (1));
seq__26289 = G__27336;
chunk__26290 = G__27337;
count__26291 = G__27338;
i__26292 = G__27339;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26289);
if(temp__5825__auto__){
var seq__26289__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26289__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26289__$1);
var G__27345 = cljs.core.chunk_rest(seq__26289__$1);
var G__27346 = c__5694__auto__;
var G__27347 = cljs.core.count(c__5694__auto__);
var G__27348 = (0);
seq__26289 = G__27345;
chunk__26290 = G__27346;
count__26291 = G__27347;
i__26292 = G__27348;
continue;
} else {
var vec__26302 = cljs.core.first(seq__26289__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26302,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26302,(1),null);
var ns_27349 = cljs.core.namespace(sym);
var name_27350 = cljs.core.name(sym);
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


var G__27351 = cljs.core.next(seq__26289__$1);
var G__27352 = null;
var G__27353 = (0);
var G__27354 = (0);
seq__26289 = G__27351;
chunk__26290 = G__27352;
count__26291 = G__27353;
i__26292 = G__27354;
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
var G__26306 = arguments.length;
switch (G__26306) {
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
var k_27356 = cljs.core.first(ks);
var vec__26307_27357 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27356);
var top_27358 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26307_27357,(0),null);
var prefix_SINGLEQUOTE__27359 = vec__26307_27357;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27356)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27359) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27358)) || (cljs.core.contains_QMARK_(known_externs,top_27358)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27359)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27358);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27359)),";");
}
} else {
}

var m_27360 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27356);
if(cljs.core.empty_QMARK_(m_27360)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27359,m_27360,top_level,known_externs);
}

var G__27361 = cljs.core.next(ks);
ks = G__27361;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

