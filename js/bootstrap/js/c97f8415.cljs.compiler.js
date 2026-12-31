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
var map__25592 = s;
var map__25592__$1 = cljs.core.__destructure_map(map__25592);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25592__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25592__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25594 = info;
var map__25595 = G__25594;
var map__25595__$1 = cljs.core.__destructure_map(map__25595);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25594__$1 = G__25594;
while(true){
var d__$2 = d__$1;
var map__25597 = G__25594__$1;
var map__25597__$1 = cljs.core.__destructure_map(map__25597);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25597__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26322 = (d__$2 + (1));
var G__26323 = shadow__$1;
d__$1 = G__26322;
G__25594__$1 = G__26323;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25598){
var map__25599 = p__25598;
var map__25599__$1 = cljs.core.__destructure_map(map__25599);
var name_var = map__25599__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25599__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25599__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25600 = info;
var map__25600__$1 = cljs.core.__destructure_map(map__25600);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25600__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25600__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25601 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25601) : cljs.compiler.munge.call(null,G__25601));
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
var G__25603 = arguments.length;
switch (G__25603) {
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
var G__25604 = cp;
switch (G__25604) {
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
var seq__25608_26327 = cljs.core.seq(s);
var chunk__25609_26328 = null;
var count__25610_26329 = (0);
var i__25611_26330 = (0);
while(true){
if((i__25611_26330 < count__25610_26329)){
var c_26331 = chunk__25609_26328.cljs$core$IIndexed$_nth$arity$2(null,i__25611_26330);
sb.append(cljs.compiler.escape_char(c_26331));


var G__26332 = seq__25608_26327;
var G__26333 = chunk__25609_26328;
var G__26334 = count__25610_26329;
var G__26335 = (i__25611_26330 + (1));
seq__25608_26327 = G__26332;
chunk__25609_26328 = G__26333;
count__25610_26329 = G__26334;
i__25611_26330 = G__26335;
continue;
} else {
var temp__5825__auto___26336 = cljs.core.seq(seq__25608_26327);
if(temp__5825__auto___26336){
var seq__25608_26337__$1 = temp__5825__auto___26336;
if(cljs.core.chunked_seq_QMARK_(seq__25608_26337__$1)){
var c__5694__auto___26338 = cljs.core.chunk_first(seq__25608_26337__$1);
var G__26339 = cljs.core.chunk_rest(seq__25608_26337__$1);
var G__26340 = c__5694__auto___26338;
var G__26341 = cljs.core.count(c__5694__auto___26338);
var G__26342 = (0);
seq__25608_26327 = G__26339;
chunk__25609_26328 = G__26340;
count__25610_26329 = G__26341;
i__25611_26330 = G__26342;
continue;
} else {
var c_26343 = cljs.core.first(seq__25608_26337__$1);
sb.append(cljs.compiler.escape_char(c_26343));


var G__26344 = cljs.core.next(seq__25608_26337__$1);
var G__26345 = null;
var G__26346 = (0);
var G__26347 = (0);
seq__25608_26327 = G__26344;
chunk__25609_26328 = G__26345;
count__25610_26329 = G__26346;
i__25611_26330 = G__26347;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25612 = cljs.core.get_global_hierarchy;
return (fexpr__25612.cljs$core$IFn$_invoke$arity$0 ? fexpr__25612.cljs$core$IFn$_invoke$arity$0() : fexpr__25612.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25613_26348 = ast;
var map__25613_26349__$1 = cljs.core.__destructure_map(map__25613_26348);
var env_26350 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25613_26349__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26350))){
var map__25614_26351 = env_26350;
var map__25614_26352__$1 = cljs.core.__destructure_map(map__25614_26351);
var line_26353 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25614_26352__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26354 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25614_26352__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25664 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25666 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25665 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25665.cljs$core$IFn$_invoke$arity$1 ? fexpr__25665.cljs$core$IFn$_invoke$arity$1(G__25666) : fexpr__25665.call(null,G__25666));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25664,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25664;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26353 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26354)?(column_26354 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25675 = arguments.length;
switch (G__25675) {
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
var len__5897__auto___26365 = arguments.length;
var i__5898__auto___26366 = (0);
while(true){
if((i__5898__auto___26366 < len__5897__auto___26365)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26366]));

var G__26367 = (i__5898__auto___26366 + (1));
i__5898__auto___26366 = G__26367;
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
var s_26371 = (function (){var G__25676 = a;
if((!(typeof a === 'string'))){
return G__25676.toString();
} else {
return G__25676;
}
})();
var temp__5829__auto___26372 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26372 == null)){
} else {
var sm_data_26373 = temp__5829__auto___26372;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26373,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25667_SHARP_){
return (p1__25667_SHARP_ + s_26371.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26371], 0));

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

var seq__25677 = cljs.core.seq(xs);
var chunk__25678 = null;
var count__25679 = (0);
var i__25680 = (0);
while(true){
if((i__25680 < count__25679)){
var x = chunk__25678.cljs$core$IIndexed$_nth$arity$2(null,i__25680);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26374 = seq__25677;
var G__26375 = chunk__25678;
var G__26376 = count__25679;
var G__26377 = (i__25680 + (1));
seq__25677 = G__26374;
chunk__25678 = G__26375;
count__25679 = G__26376;
i__25680 = G__26377;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25677);
if(temp__5825__auto__){
var seq__25677__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25677__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25677__$1);
var G__26378 = cljs.core.chunk_rest(seq__25677__$1);
var G__26379 = c__5694__auto__;
var G__26380 = cljs.core.count(c__5694__auto__);
var G__26381 = (0);
seq__25677 = G__26378;
chunk__25678 = G__26379;
count__25679 = G__26380;
i__25680 = G__26381;
continue;
} else {
var x = cljs.core.first(seq__25677__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26382 = cljs.core.next(seq__25677__$1);
var G__26383 = null;
var G__26384 = (0);
var G__26385 = (0);
seq__25677 = G__26382;
chunk__25678 = G__26383;
count__25679 = G__26384;
i__25680 = G__26385;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25669){
var G__25670 = cljs.core.first(seq25669);
var seq25669__$1 = cljs.core.next(seq25669);
var G__25671 = cljs.core.first(seq25669__$1);
var seq25669__$2 = cljs.core.next(seq25669__$1);
var G__25672 = cljs.core.first(seq25669__$2);
var seq25669__$3 = cljs.core.next(seq25669__$2);
var G__25673 = cljs.core.first(seq25669__$3);
var seq25669__$4 = cljs.core.next(seq25669__$3);
var G__25674 = cljs.core.first(seq25669__$4);
var seq25669__$5 = cljs.core.next(seq25669__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25670,G__25671,G__25672,G__25673,G__25674,seq25669__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25681){
var map__25682 = p__25681;
var map__25682__$1 = cljs.core.__destructure_map(map__25682);
var m = map__25682__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25682__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25691 = arguments.length;
switch (G__25691) {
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
var len__5897__auto___26397 = arguments.length;
var i__5898__auto___26398 = (0);
while(true){
if((i__5898__auto___26398 < len__5897__auto___26397)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26398]));

var G__26399 = (i__5898__auto___26398 + (1));
i__5898__auto___26398 = G__26399;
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

var seq__25692_26400 = cljs.core.seq(xs);
var chunk__25693_26401 = null;
var count__25694_26402 = (0);
var i__25695_26403 = (0);
while(true){
if((i__25695_26403 < count__25694_26402)){
var x_26404 = chunk__25693_26401.cljs$core$IIndexed$_nth$arity$2(null,i__25695_26403);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26404);


var G__26405 = seq__25692_26400;
var G__26406 = chunk__25693_26401;
var G__26407 = count__25694_26402;
var G__26408 = (i__25695_26403 + (1));
seq__25692_26400 = G__26405;
chunk__25693_26401 = G__26406;
count__25694_26402 = G__26407;
i__25695_26403 = G__26408;
continue;
} else {
var temp__5825__auto___26409 = cljs.core.seq(seq__25692_26400);
if(temp__5825__auto___26409){
var seq__25692_26410__$1 = temp__5825__auto___26409;
if(cljs.core.chunked_seq_QMARK_(seq__25692_26410__$1)){
var c__5694__auto___26411 = cljs.core.chunk_first(seq__25692_26410__$1);
var G__26412 = cljs.core.chunk_rest(seq__25692_26410__$1);
var G__26413 = c__5694__auto___26411;
var G__26414 = cljs.core.count(c__5694__auto___26411);
var G__26415 = (0);
seq__25692_26400 = G__26412;
chunk__25693_26401 = G__26413;
count__25694_26402 = G__26414;
i__25695_26403 = G__26415;
continue;
} else {
var x_26416 = cljs.core.first(seq__25692_26410__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26416);


var G__26417 = cljs.core.next(seq__25692_26410__$1);
var G__26418 = null;
var G__26419 = (0);
var G__26420 = (0);
seq__25692_26400 = G__26417;
chunk__25693_26401 = G__26418;
count__25694_26402 = G__26419;
i__25695_26403 = G__26420;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25685){
var G__25686 = cljs.core.first(seq25685);
var seq25685__$1 = cljs.core.next(seq25685);
var G__25687 = cljs.core.first(seq25685__$1);
var seq25685__$2 = cljs.core.next(seq25685__$1);
var G__25688 = cljs.core.first(seq25685__$2);
var seq25685__$3 = cljs.core.next(seq25685__$2);
var G__25689 = cljs.core.first(seq25685__$3);
var seq25685__$4 = cljs.core.next(seq25685__$3);
var G__25690 = cljs.core.first(seq25685__$4);
var seq25685__$5 = cljs.core.next(seq25685__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25686,G__25687,G__25688,G__25689,G__25690,seq25685__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25699_26421 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25700_26422 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25701_26423 = true;
var _STAR_print_fn_STAR__temp_val__25702_26424 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25701_26423);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25702_26424);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25700_26422);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25699_26421);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25703 = cljs.core.get_global_hierarchy;
return (fexpr__25703.cljs$core$IFn$_invoke$arity$0 ? fexpr__25703.cljs$core$IFn$_invoke$arity$0() : fexpr__25703.call(null));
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
var vec__25705 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25705,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25705,(1),null);
var G__25708 = ns;
var G__25709 = name;
var G__25710 = (function (){
var G__25711 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25711) : cljs.compiler.emit_constant.call(null,G__25711));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25708,G__25709,G__25710) : cljs.compiler.emit_record_value.call(null,G__25708,G__25709,G__25710));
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
var vec__25724 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25724,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25724,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25724,(2),null);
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
return cljs.compiler.emits_keyword(x);
}
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.Symbol,(function (x){
var temp__5823__auto__ = (function (){var and__5160__auto__ = new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
if(cljs.core.truth_(and__5160__auto__)){
var G__25738 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25738) : x.call(null,G__25738));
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
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25744){
var map__25745 = p__25744;
var map__25745__$1 = cljs.core.__destructure_map(map__25745);
var ast = map__25745__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25745__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25745__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25745__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25746 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25746__$1 = cljs.core.__destructure_map(map__25746);
var cenv = map__25746__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25746__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25749 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25750 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25750) : cljs.compiler.es5_GT__EQ_.call(null,G__25750));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25749,cljs.analyzer.es5_allowed);
} else {
return G__25749;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25751 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25751,reserved);
} else {
return G__25751;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25752_26528 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25752_26529__$1 = (((G__25752_26528 instanceof cljs.core.Keyword))?G__25752_26528.fqn:null);
switch (G__25752_26529__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25754){
var map__25756 = p__25754;
var map__25756__$1 = cljs.core.__destructure_map(map__25756);
var arg = map__25756__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25756__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25756__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25756__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25756__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25759 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25759__$1 = cljs.core.__destructure_map(map__25759);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25759__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25761){
var map__25762 = p__25761;
var map__25762__$1 = cljs.core.__destructure_map(map__25762);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25762__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25763_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25763_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25765 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25765) : comma_sep.call(null,G__25765));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25771 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25771) : comma_sep.call(null,G__25771));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25772 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25772) : comma_sep.call(null,G__25772));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25774){
var map__25775 = p__25774;
var map__25775__$1 = cljs.core.__destructure_map(map__25775);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25775__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25775__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25775__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25775__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26531 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25773_SHARP_){
return ((typeof p1__25773_SHARP_ === 'string') || ((p1__25773_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26531)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26531),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25777){
var map__25778 = p__25777;
var map__25778__$1 = cljs.core.__destructure_map(map__25778);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25778__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25778__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25780_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25780_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25781 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25781) : comma_sep.call(null,G__25781));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25782){
var map__25783 = p__25782;
var map__25783__$1 = cljs.core.__destructure_map(map__25783);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25783__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25783__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26538 = cljs.core.seq(items);
if(temp__5825__auto___26538){
var items_26539__$1 = temp__5825__auto___26538;
var vec__25785_26540 = items_26539__$1;
var seq__25786_26541 = cljs.core.seq(vec__25785_26540);
var first__25787_26542 = cljs.core.first(seq__25786_26541);
var seq__25786_26543__$1 = cljs.core.next(seq__25786_26541);
var vec__25788_26544 = first__25787_26542;
var k_26545 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25788_26544,(0),null);
var v_26546 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25788_26544,(1),null);
var r_26547 = seq__25786_26543__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26545),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26546) : emit_js_object_val.call(null,v_26546)));

var seq__25791_26548 = cljs.core.seq(r_26547);
var chunk__25792_26549 = null;
var count__25793_26550 = (0);
var i__25794_26551 = (0);
while(true){
if((i__25794_26551 < count__25793_26550)){
var vec__25802_26552 = chunk__25792_26549.cljs$core$IIndexed$_nth$arity$2(null,i__25794_26551);
var k_26553__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25802_26552,(0),null);
var v_26554__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25802_26552,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26553__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26554__$1) : emit_js_object_val.call(null,v_26554__$1)));


var G__26555 = seq__25791_26548;
var G__26556 = chunk__25792_26549;
var G__26557 = count__25793_26550;
var G__26558 = (i__25794_26551 + (1));
seq__25791_26548 = G__26555;
chunk__25792_26549 = G__26556;
count__25793_26550 = G__26557;
i__25794_26551 = G__26558;
continue;
} else {
var temp__5825__auto___26559__$1 = cljs.core.seq(seq__25791_26548);
if(temp__5825__auto___26559__$1){
var seq__25791_26560__$1 = temp__5825__auto___26559__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25791_26560__$1)){
var c__5694__auto___26561 = cljs.core.chunk_first(seq__25791_26560__$1);
var G__26562 = cljs.core.chunk_rest(seq__25791_26560__$1);
var G__26563 = c__5694__auto___26561;
var G__26564 = cljs.core.count(c__5694__auto___26561);
var G__26565 = (0);
seq__25791_26548 = G__26562;
chunk__25792_26549 = G__26563;
count__25793_26550 = G__26564;
i__25794_26551 = G__26565;
continue;
} else {
var vec__25805_26566 = cljs.core.first(seq__25791_26560__$1);
var k_26567__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25805_26566,(0),null);
var v_26568__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25805_26566,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26567__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26568__$1) : emit_js_object_val.call(null,v_26568__$1)));


var G__26569 = cljs.core.next(seq__25791_26560__$1);
var G__26570 = null;
var G__26571 = (0);
var G__26572 = (0);
seq__25791_26548 = G__26569;
chunk__25792_26549 = G__26570;
count__25793_26550 = G__26571;
i__25794_26551 = G__26572;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25808){
var map__25809 = p__25808;
var map__25809__$1 = cljs.core.__destructure_map(map__25809);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25810){
var map__25811 = p__25810;
var map__25811__$1 = cljs.core.__destructure_map(map__25811);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25811__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25811__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25815){
var map__25816 = p__25815;
var map__25816__$1 = cljs.core.__destructure_map(map__25816);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25817){
var map__25818 = p__25817;
var map__25818__$1 = cljs.core.__destructure_map(map__25818);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25819 = cljs.analyzer.unwrap_quote(expr);
var map__25819__$1 = cljs.core.__destructure_map(map__25819);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25819__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25824 = cljs.analyzer.unwrap_quote(expr);
var map__25824__$1 = cljs.core.__destructure_map(map__25824);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25824__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25824__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25824__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25829 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25828 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25828.cljs$core$IFn$_invoke$arity$1 ? fexpr__25828.cljs$core$IFn$_invoke$arity$1(G__25829) : fexpr__25828.call(null,G__25829));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25832){
var map__25833 = p__25832;
var map__25833__$1 = cljs.core.__destructure_map(map__25833);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25833__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25833__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25833__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25833__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25833__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25844){
var map__25849 = p__25844;
var map__25849__$1 = cljs.core.__destructure_map(map__25849);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25849__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25850){
var map__25851 = p__25850;
var map__25851__$1 = cljs.core.__destructure_map(map__25851);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25851__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25852){
var map__25853 = p__25852;
var map__25853__$1 = cljs.core.__destructure_map(map__25853);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25853__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25853__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25853__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25853__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25854_26588 = cljs.core.seq(nodes);
var chunk__25855_26589 = null;
var count__25856_26590 = (0);
var i__25857_26591 = (0);
while(true){
if((i__25857_26591 < count__25856_26590)){
var map__25870_26592 = chunk__25855_26589.cljs$core$IIndexed$_nth$arity$2(null,i__25857_26591);
var map__25870_26593__$1 = cljs.core.__destructure_map(map__25870_26592);
var ts_26594 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870_26593__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25871_26595 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870_26593__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25871_26596__$1 = cljs.core.__destructure_map(map__25871_26595);
var then_26597 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25871_26596__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25872_26598 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26594));
var chunk__25873_26599 = null;
var count__25874_26600 = (0);
var i__25875_26601 = (0);
while(true){
if((i__25875_26601 < count__25874_26600)){
var test_26602 = chunk__25873_26599.cljs$core$IIndexed$_nth$arity$2(null,i__25875_26601);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26602,":");


var G__26603 = seq__25872_26598;
var G__26604 = chunk__25873_26599;
var G__26605 = count__25874_26600;
var G__26606 = (i__25875_26601 + (1));
seq__25872_26598 = G__26603;
chunk__25873_26599 = G__26604;
count__25874_26600 = G__26605;
i__25875_26601 = G__26606;
continue;
} else {
var temp__5825__auto___26607 = cljs.core.seq(seq__25872_26598);
if(temp__5825__auto___26607){
var seq__25872_26608__$1 = temp__5825__auto___26607;
if(cljs.core.chunked_seq_QMARK_(seq__25872_26608__$1)){
var c__5694__auto___26609 = cljs.core.chunk_first(seq__25872_26608__$1);
var G__26610 = cljs.core.chunk_rest(seq__25872_26608__$1);
var G__26611 = c__5694__auto___26609;
var G__26612 = cljs.core.count(c__5694__auto___26609);
var G__26613 = (0);
seq__25872_26598 = G__26610;
chunk__25873_26599 = G__26611;
count__25874_26600 = G__26612;
i__25875_26601 = G__26613;
continue;
} else {
var test_26614 = cljs.core.first(seq__25872_26608__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26614,":");


var G__26615 = cljs.core.next(seq__25872_26608__$1);
var G__26616 = null;
var G__26617 = (0);
var G__26618 = (0);
seq__25872_26598 = G__26615;
chunk__25873_26599 = G__26616;
count__25874_26600 = G__26617;
i__25875_26601 = G__26618;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26597);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26597);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26619 = seq__25854_26588;
var G__26620 = chunk__25855_26589;
var G__26621 = count__25856_26590;
var G__26622 = (i__25857_26591 + (1));
seq__25854_26588 = G__26619;
chunk__25855_26589 = G__26620;
count__25856_26590 = G__26621;
i__25857_26591 = G__26622;
continue;
} else {
var temp__5825__auto___26623 = cljs.core.seq(seq__25854_26588);
if(temp__5825__auto___26623){
var seq__25854_26624__$1 = temp__5825__auto___26623;
if(cljs.core.chunked_seq_QMARK_(seq__25854_26624__$1)){
var c__5694__auto___26625 = cljs.core.chunk_first(seq__25854_26624__$1);
var G__26626 = cljs.core.chunk_rest(seq__25854_26624__$1);
var G__26627 = c__5694__auto___26625;
var G__26628 = cljs.core.count(c__5694__auto___26625);
var G__26629 = (0);
seq__25854_26588 = G__26626;
chunk__25855_26589 = G__26627;
count__25856_26590 = G__26628;
i__25857_26591 = G__26629;
continue;
} else {
var map__25877_26630 = cljs.core.first(seq__25854_26624__$1);
var map__25877_26631__$1 = cljs.core.__destructure_map(map__25877_26630);
var ts_26632 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25877_26631__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25878_26633 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25877_26631__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25878_26634__$1 = cljs.core.__destructure_map(map__25878_26633);
var then_26635 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25878_26634__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25879_26636 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26632));
var chunk__25881_26637 = null;
var count__25882_26638 = (0);
var i__25883_26639 = (0);
while(true){
if((i__25883_26639 < count__25882_26638)){
var test_26640 = chunk__25881_26637.cljs$core$IIndexed$_nth$arity$2(null,i__25883_26639);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26640,":");


var G__26641 = seq__25879_26636;
var G__26642 = chunk__25881_26637;
var G__26643 = count__25882_26638;
var G__26644 = (i__25883_26639 + (1));
seq__25879_26636 = G__26641;
chunk__25881_26637 = G__26642;
count__25882_26638 = G__26643;
i__25883_26639 = G__26644;
continue;
} else {
var temp__5825__auto___26645__$1 = cljs.core.seq(seq__25879_26636);
if(temp__5825__auto___26645__$1){
var seq__25879_26646__$1 = temp__5825__auto___26645__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25879_26646__$1)){
var c__5694__auto___26647 = cljs.core.chunk_first(seq__25879_26646__$1);
var G__26648 = cljs.core.chunk_rest(seq__25879_26646__$1);
var G__26649 = c__5694__auto___26647;
var G__26650 = cljs.core.count(c__5694__auto___26647);
var G__26651 = (0);
seq__25879_26636 = G__26648;
chunk__25881_26637 = G__26649;
count__25882_26638 = G__26650;
i__25883_26639 = G__26651;
continue;
} else {
var test_26652 = cljs.core.first(seq__25879_26646__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26652,":");


var G__26653 = cljs.core.next(seq__25879_26646__$1);
var G__26654 = null;
var G__26655 = (0);
var G__26656 = (0);
seq__25879_26636 = G__26653;
chunk__25881_26637 = G__26654;
count__25882_26638 = G__26655;
i__25883_26639 = G__26656;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26635);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26635);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26657 = cljs.core.next(seq__25854_26624__$1);
var G__26658 = null;
var G__26659 = (0);
var G__26660 = (0);
seq__25854_26588 = G__26657;
chunk__25855_26589 = G__26658;
count__25856_26590 = G__26659;
i__25857_26591 = G__26660;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25887){
var map__25888 = p__25887;
var map__25888__$1 = cljs.core.__destructure_map(map__25888);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25888__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25890 = env;
var G__25891 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25890,G__25891) : cljs.compiler.resolve_type.call(null,G__25890,G__25891));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25892 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25892,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25892,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25889_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25889_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25889_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25895 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25895)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25895;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25896 = env;
var G__25897 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25896,G__25897) : cljs.compiler.resolve_type.call(null,G__25896,G__25897));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25898_SHARP_){
return cljs.compiler.resolve_type(env,p1__25898_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25899 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25900 = cljs.core.seq(vec__25899);
var first__25901 = cljs.core.first(seq__25900);
var seq__25900__$1 = cljs.core.next(seq__25900);
var p = first__25901;
var first__25901__$1 = cljs.core.first(seq__25900__$1);
var seq__25900__$2 = cljs.core.next(seq__25900__$1);
var ts = first__25901__$1;
var first__25901__$2 = cljs.core.first(seq__25900__$2);
var seq__25900__$3 = cljs.core.next(seq__25900__$2);
var n = first__25901__$2;
var xs = seq__25900__$3;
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
var vec__25902 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25903 = cljs.core.seq(vec__25902);
var first__25904 = cljs.core.first(seq__25903);
var seq__25903__$1 = cljs.core.next(seq__25903);
var p = first__25904;
var first__25904__$1 = cljs.core.first(seq__25903__$1);
var seq__25903__$2 = cljs.core.next(seq__25903__$1);
var ts = first__25904__$1;
var xs = seq__25903__$2;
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
var G__25906 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25905 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25905.cljs$core$IFn$_invoke$arity$1 ? fexpr__25905.cljs$core$IFn$_invoke$arity$1(G__25906) : fexpr__25905.call(null,G__25906));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25909 = arguments.length;
switch (G__25909) {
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
var vec__25917 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25907_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25907_SHARP_);
} else {
return p1__25907_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25918 = cljs.core.seq(vec__25917);
var first__25919 = cljs.core.first(seq__25918);
var seq__25918__$1 = cljs.core.next(seq__25918);
var x = first__25919;
var ys = seq__25918__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25920 = cljs.core.seq(ys);
var chunk__25921 = null;
var count__25922 = (0);
var i__25923 = (0);
while(true){
if((i__25923 < count__25922)){
var next_line = chunk__25921.cljs$core$IIndexed$_nth$arity$2(null,i__25923);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26664 = seq__25920;
var G__26665 = chunk__25921;
var G__26666 = count__25922;
var G__26667 = (i__25923 + (1));
seq__25920 = G__26664;
chunk__25921 = G__26665;
count__25922 = G__26666;
i__25923 = G__26667;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25920);
if(temp__5825__auto__){
var seq__25920__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25920__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25920__$1);
var G__26668 = cljs.core.chunk_rest(seq__25920__$1);
var G__26669 = c__5694__auto__;
var G__26670 = cljs.core.count(c__5694__auto__);
var G__26671 = (0);
seq__25920 = G__26668;
chunk__25921 = G__26669;
count__25922 = G__26670;
i__25923 = G__26671;
continue;
} else {
var next_line = cljs.core.first(seq__25920__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26672 = cljs.core.next(seq__25920__$1);
var G__26673 = null;
var G__26674 = (0);
var G__26675 = (0);
seq__25920 = G__26672;
chunk__25921 = G__26673;
count__25922 = G__26674;
i__25923 = G__26675;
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

var seq__25924_26676 = cljs.core.seq(docs__$2);
var chunk__25925_26677 = null;
var count__25926_26678 = (0);
var i__25927_26679 = (0);
while(true){
if((i__25927_26679 < count__25926_26678)){
var e_26680 = chunk__25925_26677.cljs$core$IIndexed$_nth$arity$2(null,i__25927_26679);
if(cljs.core.truth_(e_26680)){
print_comment_lines(e_26680);
} else {
}


var G__26681 = seq__25924_26676;
var G__26682 = chunk__25925_26677;
var G__26683 = count__25926_26678;
var G__26684 = (i__25927_26679 + (1));
seq__25924_26676 = G__26681;
chunk__25925_26677 = G__26682;
count__25926_26678 = G__26683;
i__25927_26679 = G__26684;
continue;
} else {
var temp__5825__auto___26685 = cljs.core.seq(seq__25924_26676);
if(temp__5825__auto___26685){
var seq__25924_26686__$1 = temp__5825__auto___26685;
if(cljs.core.chunked_seq_QMARK_(seq__25924_26686__$1)){
var c__5694__auto___26687 = cljs.core.chunk_first(seq__25924_26686__$1);
var G__26688 = cljs.core.chunk_rest(seq__25924_26686__$1);
var G__26689 = c__5694__auto___26687;
var G__26690 = cljs.core.count(c__5694__auto___26687);
var G__26691 = (0);
seq__25924_26676 = G__26688;
chunk__25925_26677 = G__26689;
count__25926_26678 = G__26690;
i__25927_26679 = G__26691;
continue;
} else {
var e_26692 = cljs.core.first(seq__25924_26686__$1);
if(cljs.core.truth_(e_26692)){
print_comment_lines(e_26692);
} else {
}


var G__26693 = cljs.core.next(seq__25924_26686__$1);
var G__26694 = null;
var G__26695 = (0);
var G__26696 = (0);
seq__25924_26676 = G__26693;
chunk__25925_26677 = G__26694;
count__25926_26678 = G__26695;
i__25927_26679 = G__26696;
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
var and__5160__auto__ = cljs.core.some((function (p1__25937_SHARP_){
return goog.string.startsWith(p1__25937_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25938){
var map__25939 = p__25938;
var map__25939__$1 = cljs.core.__destructure_map(map__25939);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25939__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25940){
var map__25941 = p__25940;
var map__25941__$1 = cljs.core.__destructure_map(map__25941);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25941__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25941__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25941__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25942_26699 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25943_26700 = null;
var count__25944_26701 = (0);
var i__25945_26702 = (0);
while(true){
if((i__25945_26702 < count__25944_26701)){
var vec__25952_26703 = chunk__25943_26700.cljs$core$IIndexed$_nth$arity$2(null,i__25945_26702);
var i_26704 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25952_26703,(0),null);
var param_26705 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25952_26703,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26705);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26706 = seq__25942_26699;
var G__26707 = chunk__25943_26700;
var G__26708 = count__25944_26701;
var G__26709 = (i__25945_26702 + (1));
seq__25942_26699 = G__26706;
chunk__25943_26700 = G__26707;
count__25944_26701 = G__26708;
i__25945_26702 = G__26709;
continue;
} else {
var temp__5825__auto___26710 = cljs.core.seq(seq__25942_26699);
if(temp__5825__auto___26710){
var seq__25942_26711__$1 = temp__5825__auto___26710;
if(cljs.core.chunked_seq_QMARK_(seq__25942_26711__$1)){
var c__5694__auto___26712 = cljs.core.chunk_first(seq__25942_26711__$1);
var G__26713 = cljs.core.chunk_rest(seq__25942_26711__$1);
var G__26714 = c__5694__auto___26712;
var G__26715 = cljs.core.count(c__5694__auto___26712);
var G__26716 = (0);
seq__25942_26699 = G__26713;
chunk__25943_26700 = G__26714;
count__25944_26701 = G__26715;
i__25945_26702 = G__26716;
continue;
} else {
var vec__25955_26717 = cljs.core.first(seq__25942_26711__$1);
var i_26718 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25955_26717,(0),null);
var param_26719 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25955_26717,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26719);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26720 = cljs.core.next(seq__25942_26711__$1);
var G__26721 = null;
var G__26722 = (0);
var G__26723 = (0);
seq__25942_26699 = G__26720;
chunk__25943_26700 = G__26721;
count__25944_26701 = G__26722;
i__25945_26702 = G__26723;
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

var seq__25958_26724 = cljs.core.seq(params);
var chunk__25959_26725 = null;
var count__25960_26726 = (0);
var i__25961_26727 = (0);
while(true){
if((i__25961_26727 < count__25960_26726)){
var param_26728 = chunk__25959_26725.cljs$core$IIndexed$_nth$arity$2(null,i__25961_26727);
cljs.compiler.emit(param_26728);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26728,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26729 = seq__25958_26724;
var G__26730 = chunk__25959_26725;
var G__26731 = count__25960_26726;
var G__26732 = (i__25961_26727 + (1));
seq__25958_26724 = G__26729;
chunk__25959_26725 = G__26730;
count__25960_26726 = G__26731;
i__25961_26727 = G__26732;
continue;
} else {
var temp__5825__auto___26733 = cljs.core.seq(seq__25958_26724);
if(temp__5825__auto___26733){
var seq__25958_26734__$1 = temp__5825__auto___26733;
if(cljs.core.chunked_seq_QMARK_(seq__25958_26734__$1)){
var c__5694__auto___26735 = cljs.core.chunk_first(seq__25958_26734__$1);
var G__26736 = cljs.core.chunk_rest(seq__25958_26734__$1);
var G__26737 = c__5694__auto___26735;
var G__26738 = cljs.core.count(c__5694__auto___26735);
var G__26739 = (0);
seq__25958_26724 = G__26736;
chunk__25959_26725 = G__26737;
count__25960_26726 = G__26738;
i__25961_26727 = G__26739;
continue;
} else {
var param_26740 = cljs.core.first(seq__25958_26734__$1);
cljs.compiler.emit(param_26740);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26740,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26741 = cljs.core.next(seq__25958_26734__$1);
var G__26742 = null;
var G__26743 = (0);
var G__26744 = (0);
seq__25958_26724 = G__26741;
chunk__25959_26725 = G__26742;
count__25960_26726 = G__26743;
i__25961_26727 = G__26744;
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

var seq__25963_26745 = cljs.core.seq(params);
var chunk__25964_26746 = null;
var count__25965_26747 = (0);
var i__25966_26748 = (0);
while(true){
if((i__25966_26748 < count__25965_26747)){
var param_26749 = chunk__25964_26746.cljs$core$IIndexed$_nth$arity$2(null,i__25966_26748);
cljs.compiler.emit(param_26749);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26749,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26750 = seq__25963_26745;
var G__26751 = chunk__25964_26746;
var G__26752 = count__25965_26747;
var G__26753 = (i__25966_26748 + (1));
seq__25963_26745 = G__26750;
chunk__25964_26746 = G__26751;
count__25965_26747 = G__26752;
i__25966_26748 = G__26753;
continue;
} else {
var temp__5825__auto___26754 = cljs.core.seq(seq__25963_26745);
if(temp__5825__auto___26754){
var seq__25963_26755__$1 = temp__5825__auto___26754;
if(cljs.core.chunked_seq_QMARK_(seq__25963_26755__$1)){
var c__5694__auto___26756 = cljs.core.chunk_first(seq__25963_26755__$1);
var G__26757 = cljs.core.chunk_rest(seq__25963_26755__$1);
var G__26758 = c__5694__auto___26756;
var G__26759 = cljs.core.count(c__5694__auto___26756);
var G__26760 = (0);
seq__25963_26745 = G__26757;
chunk__25964_26746 = G__26758;
count__25965_26747 = G__26759;
i__25966_26748 = G__26760;
continue;
} else {
var param_26761 = cljs.core.first(seq__25963_26755__$1);
cljs.compiler.emit(param_26761);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26761,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26762 = cljs.core.next(seq__25963_26755__$1);
var G__26763 = null;
var G__26764 = (0);
var G__26765 = (0);
seq__25963_26745 = G__26762;
chunk__25964_26746 = G__26763;
count__25965_26747 = G__26764;
i__25966_26748 = G__26765;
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
var seq__25968 = cljs.core.seq(params);
var chunk__25969 = null;
var count__25970 = (0);
var i__25971 = (0);
while(true){
if((i__25971 < count__25970)){
var param = chunk__25969.cljs$core$IIndexed$_nth$arity$2(null,i__25971);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26766 = seq__25968;
var G__26767 = chunk__25969;
var G__26768 = count__25970;
var G__26769 = (i__25971 + (1));
seq__25968 = G__26766;
chunk__25969 = G__26767;
count__25970 = G__26768;
i__25971 = G__26769;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25968);
if(temp__5825__auto__){
var seq__25968__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25968__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25968__$1);
var G__26770 = cljs.core.chunk_rest(seq__25968__$1);
var G__26771 = c__5694__auto__;
var G__26772 = cljs.core.count(c__5694__auto__);
var G__26773 = (0);
seq__25968 = G__26770;
chunk__25969 = G__26771;
count__25970 = G__26772;
i__25971 = G__26773;
continue;
} else {
var param = cljs.core.first(seq__25968__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26774 = cljs.core.next(seq__25968__$1);
var G__26775 = null;
var G__26776 = (0);
var G__26777 = (0);
seq__25968 = G__26774;
chunk__25969 = G__26775;
count__25970 = G__26776;
i__25971 = G__26777;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25976){
var map__25977 = p__25976;
var map__25977__$1 = cljs.core.__destructure_map(map__25977);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25977__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25977__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25977__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25977__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25977__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25977__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25980){
var map__25981 = p__25980;
var map__25981__$1 = cljs.core.__destructure_map(map__25981);
var f = map__25981__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25981__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26778__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26779 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26778__$1);
var delegate_name_26780 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26779)+"__delegate");
var async_26781 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26780," = ",(cljs.core.truth_(async_26781)?"async ":null),"function (");

var seq__25982_26782 = cljs.core.seq(params);
var chunk__25983_26783 = null;
var count__25984_26784 = (0);
var i__25985_26785 = (0);
while(true){
if((i__25985_26785 < count__25984_26784)){
var param_26786 = chunk__25983_26783.cljs$core$IIndexed$_nth$arity$2(null,i__25985_26785);
cljs.compiler.emit(param_26786);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26786,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26787 = seq__25982_26782;
var G__26788 = chunk__25983_26783;
var G__26789 = count__25984_26784;
var G__26790 = (i__25985_26785 + (1));
seq__25982_26782 = G__26787;
chunk__25983_26783 = G__26788;
count__25984_26784 = G__26789;
i__25985_26785 = G__26790;
continue;
} else {
var temp__5825__auto___26791 = cljs.core.seq(seq__25982_26782);
if(temp__5825__auto___26791){
var seq__25982_26792__$1 = temp__5825__auto___26791;
if(cljs.core.chunked_seq_QMARK_(seq__25982_26792__$1)){
var c__5694__auto___26793 = cljs.core.chunk_first(seq__25982_26792__$1);
var G__26794 = cljs.core.chunk_rest(seq__25982_26792__$1);
var G__26795 = c__5694__auto___26793;
var G__26796 = cljs.core.count(c__5694__auto___26793);
var G__26797 = (0);
seq__25982_26782 = G__26794;
chunk__25983_26783 = G__26795;
count__25984_26784 = G__26796;
i__25985_26785 = G__26797;
continue;
} else {
var param_26798 = cljs.core.first(seq__25982_26792__$1);
cljs.compiler.emit(param_26798);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26798,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26799 = cljs.core.next(seq__25982_26792__$1);
var G__26800 = null;
var G__26801 = (0);
var G__26802 = (0);
seq__25982_26782 = G__26799;
chunk__25983_26783 = G__26800;
count__25984_26784 = G__26801;
i__25985_26785 = G__26802;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26779," = ",(cljs.core.truth_(async_26781)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26803 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26803,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26780,".call(this,");

var seq__25986_26804 = cljs.core.seq(params);
var chunk__25987_26805 = null;
var count__25988_26806 = (0);
var i__25989_26807 = (0);
while(true){
if((i__25989_26807 < count__25988_26806)){
var param_26808 = chunk__25987_26805.cljs$core$IIndexed$_nth$arity$2(null,i__25989_26807);
cljs.compiler.emit(param_26808);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26808,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26809 = seq__25986_26804;
var G__26810 = chunk__25987_26805;
var G__26811 = count__25988_26806;
var G__26812 = (i__25989_26807 + (1));
seq__25986_26804 = G__26809;
chunk__25987_26805 = G__26810;
count__25988_26806 = G__26811;
i__25989_26807 = G__26812;
continue;
} else {
var temp__5825__auto___26813 = cljs.core.seq(seq__25986_26804);
if(temp__5825__auto___26813){
var seq__25986_26814__$1 = temp__5825__auto___26813;
if(cljs.core.chunked_seq_QMARK_(seq__25986_26814__$1)){
var c__5694__auto___26815 = cljs.core.chunk_first(seq__25986_26814__$1);
var G__26816 = cljs.core.chunk_rest(seq__25986_26814__$1);
var G__26817 = c__5694__auto___26815;
var G__26818 = cljs.core.count(c__5694__auto___26815);
var G__26819 = (0);
seq__25986_26804 = G__26816;
chunk__25987_26805 = G__26817;
count__25988_26806 = G__26818;
i__25989_26807 = G__26819;
continue;
} else {
var param_26820 = cljs.core.first(seq__25986_26814__$1);
cljs.compiler.emit(param_26820);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26820,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26821 = cljs.core.next(seq__25986_26814__$1);
var G__26822 = null;
var G__26823 = (0);
var G__26824 = (0);
seq__25986_26804 = G__26821;
chunk__25987_26805 = G__26822;
count__25988_26806 = G__26823;
i__25989_26807 = G__26824;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26779,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26779,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26778__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26779,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26780,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26779,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25993){
var map__25994 = p__25993;
var map__25994__$1 = cljs.core.__destructure_map(map__25994);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25994__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25990_SHARP_){
var and__5160__auto__ = p1__25990_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25990_SHARP_));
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
var name_26830__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26831 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26830__$1);
var maxparams_26832 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26833 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26831)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26834 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25991_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25991_SHARP_)));
}),cljs.core.seq(mmap_26833));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26831," = null;");

var seq__25995_26835 = cljs.core.seq(ms_26834);
var chunk__25996_26836 = null;
var count__25997_26837 = (0);
var i__25998_26838 = (0);
while(true){
if((i__25998_26838 < count__25997_26837)){
var vec__26005_26839 = chunk__25996_26836.cljs$core$IIndexed$_nth$arity$2(null,i__25998_26838);
var n_26840 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26005_26839,(0),null);
var meth_26841 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26005_26839,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26840," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26841))){
cljs.compiler.emit_variadic_fn_method(meth_26841);
} else {
cljs.compiler.emit_fn_method(meth_26841);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26842 = seq__25995_26835;
var G__26843 = chunk__25996_26836;
var G__26844 = count__25997_26837;
var G__26845 = (i__25998_26838 + (1));
seq__25995_26835 = G__26842;
chunk__25996_26836 = G__26843;
count__25997_26837 = G__26844;
i__25998_26838 = G__26845;
continue;
} else {
var temp__5825__auto___26846 = cljs.core.seq(seq__25995_26835);
if(temp__5825__auto___26846){
var seq__25995_26847__$1 = temp__5825__auto___26846;
if(cljs.core.chunked_seq_QMARK_(seq__25995_26847__$1)){
var c__5694__auto___26848 = cljs.core.chunk_first(seq__25995_26847__$1);
var G__26849 = cljs.core.chunk_rest(seq__25995_26847__$1);
var G__26850 = c__5694__auto___26848;
var G__26851 = cljs.core.count(c__5694__auto___26848);
var G__26852 = (0);
seq__25995_26835 = G__26849;
chunk__25996_26836 = G__26850;
count__25997_26837 = G__26851;
i__25998_26838 = G__26852;
continue;
} else {
var vec__26008_26853 = cljs.core.first(seq__25995_26847__$1);
var n_26854 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26008_26853,(0),null);
var meth_26855 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26008_26853,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26854," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26855))){
cljs.compiler.emit_variadic_fn_method(meth_26855);
} else {
cljs.compiler.emit_fn_method(meth_26855);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26856 = cljs.core.next(seq__25995_26847__$1);
var G__26857 = null;
var G__26858 = (0);
var G__26859 = (0);
seq__25995_26835 = G__26856;
chunk__25996_26836 = G__26857;
count__25997_26837 = G__26858;
i__25998_26838 = G__26859;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26831," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26832),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26832)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26832));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__26011_26860 = cljs.core.seq(ms_26834);
var chunk__26012_26861 = null;
var count__26013_26862 = (0);
var i__26014_26863 = (0);
while(true){
if((i__26014_26863 < count__26013_26862)){
var vec__26021_26864 = chunk__26012_26861.cljs$core$IIndexed$_nth$arity$2(null,i__26014_26863);
var n_26865 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26021_26864,(0),null);
var meth_26866 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26021_26864,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26866))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26867 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26867," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26868 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26867," = new cljs.core.IndexedSeq(",a_26868,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26865,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26832)),(((cljs.core.count(maxparams_26832) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26867,");"], 0));
} else {
var pcnt_26869 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26866));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26869,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26865,".call(this",(((pcnt_26869 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26869,maxparams_26832)),null,(1),null)),(2),null))),");");
}


var G__26870 = seq__26011_26860;
var G__26871 = chunk__26012_26861;
var G__26872 = count__26013_26862;
var G__26873 = (i__26014_26863 + (1));
seq__26011_26860 = G__26870;
chunk__26012_26861 = G__26871;
count__26013_26862 = G__26872;
i__26014_26863 = G__26873;
continue;
} else {
var temp__5825__auto___26874 = cljs.core.seq(seq__26011_26860);
if(temp__5825__auto___26874){
var seq__26011_26875__$1 = temp__5825__auto___26874;
if(cljs.core.chunked_seq_QMARK_(seq__26011_26875__$1)){
var c__5694__auto___26876 = cljs.core.chunk_first(seq__26011_26875__$1);
var G__26877 = cljs.core.chunk_rest(seq__26011_26875__$1);
var G__26878 = c__5694__auto___26876;
var G__26879 = cljs.core.count(c__5694__auto___26876);
var G__26880 = (0);
seq__26011_26860 = G__26877;
chunk__26012_26861 = G__26878;
count__26013_26862 = G__26879;
i__26014_26863 = G__26880;
continue;
} else {
var vec__26024_26881 = cljs.core.first(seq__26011_26875__$1);
var n_26882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26024_26881,(0),null);
var meth_26883 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26024_26881,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26883))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26884 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26884," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26885 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26884," = new cljs.core.IndexedSeq(",a_26885,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26882,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26832)),(((cljs.core.count(maxparams_26832) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26884,");"], 0));
} else {
var pcnt_26890 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26883));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26890,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26882,".call(this",(((pcnt_26890 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26890,maxparams_26832)),null,(1),null)),(2),null))),");");
}


var G__26891 = cljs.core.next(seq__26011_26875__$1);
var G__26892 = null;
var G__26893 = (0);
var G__26894 = (0);
seq__26011_26860 = G__26891;
chunk__26012_26861 = G__26892;
count__26013_26862 = G__26893;
i__26014_26863 = G__26894;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26895 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26834)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26895,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26831,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26831,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25992_SHARP_){
var vec__26027 = p1__25992_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26027,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26027,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26834),".cljs$lang$applyTo;");
} else {
}

var seq__26030_26896 = cljs.core.seq(ms_26834);
var chunk__26031_26897 = null;
var count__26032_26898 = (0);
var i__26033_26899 = (0);
while(true){
if((i__26033_26899 < count__26032_26898)){
var vec__26040_26900 = chunk__26031_26897.cljs$core$IIndexed$_nth$arity$2(null,i__26033_26899);
var n_26901 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26900,(0),null);
var meth_26902 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26040_26900,(1),null);
var c_26903 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26902));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26902))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26831,".cljs$core$IFn$_invoke$arity$variadic = ",n_26901,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26831,".cljs$core$IFn$_invoke$arity$",c_26903," = ",n_26901,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26904 = seq__26030_26896;
var G__26905 = chunk__26031_26897;
var G__26906 = count__26032_26898;
var G__26907 = (i__26033_26899 + (1));
seq__26030_26896 = G__26904;
chunk__26031_26897 = G__26905;
count__26032_26898 = G__26906;
i__26033_26899 = G__26907;
continue;
} else {
var temp__5825__auto___26908 = cljs.core.seq(seq__26030_26896);
if(temp__5825__auto___26908){
var seq__26030_26909__$1 = temp__5825__auto___26908;
if(cljs.core.chunked_seq_QMARK_(seq__26030_26909__$1)){
var c__5694__auto___26910 = cljs.core.chunk_first(seq__26030_26909__$1);
var G__26911 = cljs.core.chunk_rest(seq__26030_26909__$1);
var G__26912 = c__5694__auto___26910;
var G__26913 = cljs.core.count(c__5694__auto___26910);
var G__26914 = (0);
seq__26030_26896 = G__26911;
chunk__26031_26897 = G__26912;
count__26032_26898 = G__26913;
i__26033_26899 = G__26914;
continue;
} else {
var vec__26043_26915 = cljs.core.first(seq__26030_26909__$1);
var n_26916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26043_26915,(0),null);
var meth_26917 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26043_26915,(1),null);
var c_26918 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26917));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26917))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26831,".cljs$core$IFn$_invoke$arity$variadic = ",n_26916,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26831,".cljs$core$IFn$_invoke$arity$",c_26918," = ",n_26916,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26919 = cljs.core.next(seq__26030_26909__$1);
var G__26920 = null;
var G__26921 = (0);
var G__26922 = (0);
seq__26030_26896 = G__26919;
chunk__26031_26897 = G__26920;
count__26032_26898 = G__26921;
i__26033_26899 = G__26922;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26831,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26046){
var map__26047 = p__26046;
var map__26047__$1 = cljs.core.__destructure_map(map__26047);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26048_26927 = cljs.core.seq(statements);
var chunk__26049_26928 = null;
var count__26050_26929 = (0);
var i__26051_26930 = (0);
while(true){
if((i__26051_26930 < count__26050_26929)){
var s_26931 = chunk__26049_26928.cljs$core$IIndexed$_nth$arity$2(null,i__26051_26930);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26931);


var G__26932 = seq__26048_26927;
var G__26933 = chunk__26049_26928;
var G__26934 = count__26050_26929;
var G__26935 = (i__26051_26930 + (1));
seq__26048_26927 = G__26932;
chunk__26049_26928 = G__26933;
count__26050_26929 = G__26934;
i__26051_26930 = G__26935;
continue;
} else {
var temp__5825__auto___26936 = cljs.core.seq(seq__26048_26927);
if(temp__5825__auto___26936){
var seq__26048_26937__$1 = temp__5825__auto___26936;
if(cljs.core.chunked_seq_QMARK_(seq__26048_26937__$1)){
var c__5694__auto___26938 = cljs.core.chunk_first(seq__26048_26937__$1);
var G__26939 = cljs.core.chunk_rest(seq__26048_26937__$1);
var G__26940 = c__5694__auto___26938;
var G__26941 = cljs.core.count(c__5694__auto___26938);
var G__26942 = (0);
seq__26048_26927 = G__26939;
chunk__26049_26928 = G__26940;
count__26050_26929 = G__26941;
i__26051_26930 = G__26942;
continue;
} else {
var s_26943 = cljs.core.first(seq__26048_26937__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26943);


var G__26944 = cljs.core.next(seq__26048_26937__$1);
var G__26945 = null;
var G__26946 = (0);
var G__26947 = (0);
seq__26048_26927 = G__26944;
chunk__26049_26928 = G__26945;
count__26050_26929 = G__26946;
i__26051_26930 = G__26947;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26052){
var map__26053 = p__26052;
var map__26053__$1 = cljs.core.__destructure_map(map__26053);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26053__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26057,is_loop){
var map__26058 = p__26057;
var map__26058__$1 = cljs.core.__destructure_map(map__26058);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26058__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26058__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26058__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26059_26948 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26060_26949 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26060_26949);

try{var seq__26061_26950 = cljs.core.seq(bindings);
var chunk__26062_26951 = null;
var count__26063_26952 = (0);
var i__26064_26953 = (0);
while(true){
if((i__26064_26953 < count__26063_26952)){
var map__26067_26954 = chunk__26062_26951.cljs$core$IIndexed$_nth$arity$2(null,i__26064_26953);
var map__26067_26955__$1 = cljs.core.__destructure_map(map__26067_26954);
var binding_26956 = map__26067_26955__$1;
var init_26957 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26067_26955__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26956);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26957,";");


var G__26959 = seq__26061_26950;
var G__26960 = chunk__26062_26951;
var G__26961 = count__26063_26952;
var G__26962 = (i__26064_26953 + (1));
seq__26061_26950 = G__26959;
chunk__26062_26951 = G__26960;
count__26063_26952 = G__26961;
i__26064_26953 = G__26962;
continue;
} else {
var temp__5825__auto___26963 = cljs.core.seq(seq__26061_26950);
if(temp__5825__auto___26963){
var seq__26061_26964__$1 = temp__5825__auto___26963;
if(cljs.core.chunked_seq_QMARK_(seq__26061_26964__$1)){
var c__5694__auto___26965 = cljs.core.chunk_first(seq__26061_26964__$1);
var G__26966 = cljs.core.chunk_rest(seq__26061_26964__$1);
var G__26967 = c__5694__auto___26965;
var G__26968 = cljs.core.count(c__5694__auto___26965);
var G__26969 = (0);
seq__26061_26950 = G__26966;
chunk__26062_26951 = G__26967;
count__26063_26952 = G__26968;
i__26064_26953 = G__26969;
continue;
} else {
var map__26068_26970 = cljs.core.first(seq__26061_26964__$1);
var map__26068_26971__$1 = cljs.core.__destructure_map(map__26068_26970);
var binding_26972 = map__26068_26971__$1;
var init_26973 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26068_26971__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26972);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26973,";");


var G__26974 = cljs.core.next(seq__26061_26964__$1);
var G__26975 = null;
var G__26976 = (0);
var G__26977 = (0);
seq__26061_26950 = G__26974;
chunk__26062_26951 = G__26975;
count__26063_26952 = G__26976;
i__26064_26953 = G__26977;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26059_26948);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26069){
var map__26070 = p__26069;
var map__26070__$1 = cljs.core.__destructure_map(map__26070);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26070__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___26978 = cljs.core.count(exprs);
var i_26979 = (0);
while(true){
if((i_26979 < n__5762__auto___26978)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26979) : temps.call(null,i_26979))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_26979) : exprs.call(null,i_26979)),";");

var G__26983 = (i_26979 + (1));
i_26979 = G__26983;
continue;
} else {
}
break;
}

var n__5762__auto___26984 = cljs.core.count(exprs);
var i_26985 = (0);
while(true){
if((i_26985 < n__5762__auto___26984)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_26985) : params.call(null,i_26985)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_26985) : temps.call(null,i_26985)),";");

var G__26986 = (i_26985 + (1));
i_26985 = G__26986;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26071){
var map__26072 = p__26071;
var map__26072__$1 = cljs.core.__destructure_map(map__26072);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26072__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26073_26987 = cljs.core.seq(bindings);
var chunk__26074_26988 = null;
var count__26075_26989 = (0);
var i__26076_26990 = (0);
while(true){
if((i__26076_26990 < count__26075_26989)){
var map__26079_26992 = chunk__26074_26988.cljs$core$IIndexed$_nth$arity$2(null,i__26076_26990);
var map__26079_26993__$1 = cljs.core.__destructure_map(map__26079_26992);
var binding_26994 = map__26079_26993__$1;
var init_26995 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26079_26993__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_26994)," = ",init_26995,";");


var G__26996 = seq__26073_26987;
var G__26997 = chunk__26074_26988;
var G__26998 = count__26075_26989;
var G__26999 = (i__26076_26990 + (1));
seq__26073_26987 = G__26996;
chunk__26074_26988 = G__26997;
count__26075_26989 = G__26998;
i__26076_26990 = G__26999;
continue;
} else {
var temp__5825__auto___27001 = cljs.core.seq(seq__26073_26987);
if(temp__5825__auto___27001){
var seq__26073_27002__$1 = temp__5825__auto___27001;
if(cljs.core.chunked_seq_QMARK_(seq__26073_27002__$1)){
var c__5694__auto___27003 = cljs.core.chunk_first(seq__26073_27002__$1);
var G__27004 = cljs.core.chunk_rest(seq__26073_27002__$1);
var G__27005 = c__5694__auto___27003;
var G__27006 = cljs.core.count(c__5694__auto___27003);
var G__27007 = (0);
seq__26073_26987 = G__27004;
chunk__26074_26988 = G__27005;
count__26075_26989 = G__27006;
i__26076_26990 = G__27007;
continue;
} else {
var map__26080_27008 = cljs.core.first(seq__26073_27002__$1);
var map__26080_27009__$1 = cljs.core.__destructure_map(map__26080_27008);
var binding_27010 = map__26080_27009__$1;
var init_27011 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26080_27009__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27010)," = ",init_27011,";");


var G__27012 = cljs.core.next(seq__26073_27002__$1);
var G__27013 = null;
var G__27014 = (0);
var G__27015 = (0);
seq__26073_26987 = G__27012;
chunk__26074_26988 = G__27013;
count__26075_26989 = G__27014;
i__26076_26990 = G__27015;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26083){
var map__26084 = p__26083;
var map__26084__$1 = cljs.core.__destructure_map(map__26084);
var expr = map__26084__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26084__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26084__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26084__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26088 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26088.cljs$core$IFn$_invoke$arity$1 ? fexpr__26088.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26088.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26089 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26089.cljs$core$IFn$_invoke$arity$1 ? fexpr__26089.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26089.call(null,first_arg_tag));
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
var vec__26085 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26081_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26081_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26082_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26082_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26085,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26085,(1),null);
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
var pimpl_27023 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27023,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27024 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27024,args)),(((mfa_27024 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27024,args)),"], 0))"], 0));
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
var fprop_27025 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27025," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27025,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27025," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27025,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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

var seq__26115_27031 = cljs.core.seq(libs_to_load__$1);
var chunk__26116_27032 = null;
var count__26117_27033 = (0);
var i__26118_27034 = (0);
while(true){
if((i__26118_27034 < count__26117_27033)){
var lib_27035 = chunk__26116_27032.cljs$core$IIndexed$_nth$arity$2(null,i__26118_27034);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27035)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27035),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27035),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27035),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27035),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27035,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27035),"');");
}

}
}
}


var G__27036 = seq__26115_27031;
var G__27037 = chunk__26116_27032;
var G__27038 = count__26117_27033;
var G__27039 = (i__26118_27034 + (1));
seq__26115_27031 = G__27036;
chunk__26116_27032 = G__27037;
count__26117_27033 = G__27038;
i__26118_27034 = G__27039;
continue;
} else {
var temp__5825__auto___27040 = cljs.core.seq(seq__26115_27031);
if(temp__5825__auto___27040){
var seq__26115_27041__$1 = temp__5825__auto___27040;
if(cljs.core.chunked_seq_QMARK_(seq__26115_27041__$1)){
var c__5694__auto___27042 = cljs.core.chunk_first(seq__26115_27041__$1);
var G__27043 = cljs.core.chunk_rest(seq__26115_27041__$1);
var G__27044 = c__5694__auto___27042;
var G__27045 = cljs.core.count(c__5694__auto___27042);
var G__27046 = (0);
seq__26115_27031 = G__27043;
chunk__26116_27032 = G__27044;
count__26117_27033 = G__27045;
i__26118_27034 = G__27046;
continue;
} else {
var lib_27047 = cljs.core.first(seq__26115_27041__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27047)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27047),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27047),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27047),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27047),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27047,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27047),"');");
}

}
}
}


var G__27048 = cljs.core.next(seq__26115_27041__$1);
var G__27049 = null;
var G__27050 = (0);
var G__27051 = (0);
seq__26115_27031 = G__27048;
chunk__26116_27032 = G__27049;
count__26117_27033 = G__27050;
i__26118_27034 = G__27051;
continue;
}
} else {
}
}
break;
}

var seq__26123_27052 = cljs.core.seq(node_libs);
var chunk__26124_27053 = null;
var count__26125_27054 = (0);
var i__26126_27055 = (0);
while(true){
if((i__26126_27055 < count__26125_27054)){
var lib_27056 = chunk__26124_27053.cljs$core$IIndexed$_nth$arity$2(null,i__26126_27055);
var vec__26133_27057 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27056);
var lib_SINGLEQUOTE__27058 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26133_27057,(0),null);
var sublib_27059 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26133_27057,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27056)," = require('",lib_SINGLEQUOTE__27058,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27059),";"], 0));


var G__27064 = seq__26123_27052;
var G__27065 = chunk__26124_27053;
var G__27066 = count__26125_27054;
var G__27067 = (i__26126_27055 + (1));
seq__26123_27052 = G__27064;
chunk__26124_27053 = G__27065;
count__26125_27054 = G__27066;
i__26126_27055 = G__27067;
continue;
} else {
var temp__5825__auto___27079 = cljs.core.seq(seq__26123_27052);
if(temp__5825__auto___27079){
var seq__26123_27080__$1 = temp__5825__auto___27079;
if(cljs.core.chunked_seq_QMARK_(seq__26123_27080__$1)){
var c__5694__auto___27081 = cljs.core.chunk_first(seq__26123_27080__$1);
var G__27082 = cljs.core.chunk_rest(seq__26123_27080__$1);
var G__27083 = c__5694__auto___27081;
var G__27084 = cljs.core.count(c__5694__auto___27081);
var G__27085 = (0);
seq__26123_27052 = G__27082;
chunk__26124_27053 = G__27083;
count__26125_27054 = G__27084;
i__26126_27055 = G__27085;
continue;
} else {
var lib_27086 = cljs.core.first(seq__26123_27080__$1);
var vec__26136_27087 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27086);
var lib_SINGLEQUOTE__27088 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26136_27087,(0),null);
var sublib_27089 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26136_27087,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27086)," = require('",lib_SINGLEQUOTE__27088,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27089),";"], 0));


var G__27090 = cljs.core.next(seq__26123_27080__$1);
var G__27091 = null;
var G__27092 = (0);
var G__27093 = (0);
seq__26123_27052 = G__27090;
chunk__26124_27053 = G__27091;
count__26125_27054 = G__27092;
i__26126_27055 = G__27093;
continue;
}
} else {
}
}
break;
}

var seq__26139_27094 = cljs.core.seq(goog_modules);
var chunk__26140_27095 = null;
var count__26141_27096 = (0);
var i__26142_27097 = (0);
while(true){
if((i__26142_27097 < count__26141_27096)){
var lib_27098 = chunk__26140_27095.cljs$core$IIndexed$_nth$arity$2(null,i__26142_27097);
var vec__26149_27099 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27098);
var lib_SINGLEQUOTE__27100 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26149_27099,(0),null);
var sublib_27101 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26149_27099,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27100,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27098)," = goog.module.get('",lib_SINGLEQUOTE__27100,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27101),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27102 = seq__26139_27094;
var G__27103 = chunk__26140_27095;
var G__27104 = count__26141_27096;
var G__27105 = (i__26142_27097 + (1));
seq__26139_27094 = G__27102;
chunk__26140_27095 = G__27103;
count__26141_27096 = G__27104;
i__26142_27097 = G__27105;
continue;
} else {
var temp__5825__auto___27106 = cljs.core.seq(seq__26139_27094);
if(temp__5825__auto___27106){
var seq__26139_27107__$1 = temp__5825__auto___27106;
if(cljs.core.chunked_seq_QMARK_(seq__26139_27107__$1)){
var c__5694__auto___27108 = cljs.core.chunk_first(seq__26139_27107__$1);
var G__27109 = cljs.core.chunk_rest(seq__26139_27107__$1);
var G__27110 = c__5694__auto___27108;
var G__27111 = cljs.core.count(c__5694__auto___27108);
var G__27112 = (0);
seq__26139_27094 = G__27109;
chunk__26140_27095 = G__27110;
count__26141_27096 = G__27111;
i__26142_27097 = G__27112;
continue;
} else {
var lib_27114 = cljs.core.first(seq__26139_27107__$1);
var vec__26152_27116 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27114);
var lib_SINGLEQUOTE__27117 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26152_27116,(0),null);
var sublib_27118 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26152_27116,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27117,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27114)," = goog.module.get('",lib_SINGLEQUOTE__27117,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27118),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27121 = cljs.core.next(seq__26139_27107__$1);
var G__27122 = null;
var G__27123 = (0);
var G__27124 = (0);
seq__26139_27094 = G__27121;
chunk__26140_27095 = G__27122;
count__26141_27096 = G__27123;
i__26142_27097 = G__27124;
continue;
}
} else {
}
}
break;
}

var seq__26155_27125 = cljs.core.seq(global_exports_libs);
var chunk__26156_27126 = null;
var count__26157_27127 = (0);
var i__26158_27128 = (0);
while(true){
if((i__26158_27128 < count__26157_27127)){
var lib_27129 = chunk__26156_27126.cljs$core$IIndexed$_nth$arity$2(null,i__26158_27128);
var map__26161_27130 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27129))));
var map__26161_27131__$1 = cljs.core.__destructure_map(map__26161_27130);
var global_exports_27132 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26161_27131__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27132,lib_27129,options);


var G__27133 = seq__26155_27125;
var G__27134 = chunk__26156_27126;
var G__27135 = count__26157_27127;
var G__27136 = (i__26158_27128 + (1));
seq__26155_27125 = G__27133;
chunk__26156_27126 = G__27134;
count__26157_27127 = G__27135;
i__26158_27128 = G__27136;
continue;
} else {
var temp__5825__auto___27137 = cljs.core.seq(seq__26155_27125);
if(temp__5825__auto___27137){
var seq__26155_27138__$1 = temp__5825__auto___27137;
if(cljs.core.chunked_seq_QMARK_(seq__26155_27138__$1)){
var c__5694__auto___27139 = cljs.core.chunk_first(seq__26155_27138__$1);
var G__27140 = cljs.core.chunk_rest(seq__26155_27138__$1);
var G__27141 = c__5694__auto___27139;
var G__27142 = cljs.core.count(c__5694__auto___27139);
var G__27143 = (0);
seq__26155_27125 = G__27140;
chunk__26156_27126 = G__27141;
count__26157_27127 = G__27142;
i__26158_27128 = G__27143;
continue;
} else {
var lib_27144 = cljs.core.first(seq__26155_27138__$1);
var map__26162_27145 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27144))));
var map__26162_27146__$1 = cljs.core.__destructure_map(map__26162_27145);
var global_exports_27147 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162_27146__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27147,lib_27144,options);


var G__27148 = cljs.core.next(seq__26155_27138__$1);
var G__27149 = null;
var G__27150 = (0);
var G__27151 = (0);
seq__26155_27125 = G__27148;
chunk__26156_27126 = G__27149;
count__26157_27127 = G__27150;
i__26158_27128 = G__27151;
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

var seq__26169_27152 = cljs.core.seq(protocols);
var chunk__26170_27153 = null;
var count__26171_27154 = (0);
var i__26172_27155 = (0);
while(true){
if((i__26172_27155 < count__26171_27154)){
var protocol_27160 = chunk__26170_27153.cljs$core$IIndexed$_nth$arity$2(null,i__26172_27155);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27160))),"}");


var G__27161 = seq__26169_27152;
var G__27162 = chunk__26170_27153;
var G__27163 = count__26171_27154;
var G__27164 = (i__26172_27155 + (1));
seq__26169_27152 = G__27161;
chunk__26170_27153 = G__27162;
count__26171_27154 = G__27163;
i__26172_27155 = G__27164;
continue;
} else {
var temp__5825__auto___27165 = cljs.core.seq(seq__26169_27152);
if(temp__5825__auto___27165){
var seq__26169_27166__$1 = temp__5825__auto___27165;
if(cljs.core.chunked_seq_QMARK_(seq__26169_27166__$1)){
var c__5694__auto___27167 = cljs.core.chunk_first(seq__26169_27166__$1);
var G__27168 = cljs.core.chunk_rest(seq__26169_27166__$1);
var G__27169 = c__5694__auto___27167;
var G__27170 = cljs.core.count(c__5694__auto___27167);
var G__27171 = (0);
seq__26169_27152 = G__27168;
chunk__26170_27153 = G__27169;
count__26171_27154 = G__27170;
i__26172_27155 = G__27171;
continue;
} else {
var protocol_27172 = cljs.core.first(seq__26169_27166__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27172))),"}");


var G__27173 = cljs.core.next(seq__26169_27166__$1);
var G__27174 = null;
var G__27175 = (0);
var G__27176 = (0);
seq__26169_27152 = G__27173;
chunk__26170_27153 = G__27174;
count__26171_27154 = G__27175;
i__26172_27155 = G__27176;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26173_27177 = cljs.core.seq(fields__$1);
var chunk__26174_27178 = null;
var count__26175_27179 = (0);
var i__26176_27180 = (0);
while(true){
if((i__26176_27180 < count__26175_27179)){
var fld_27181 = chunk__26174_27178.cljs$core$IIndexed$_nth$arity$2(null,i__26176_27180);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27181," = ",fld_27181,";");


var G__27182 = seq__26173_27177;
var G__27183 = chunk__26174_27178;
var G__27184 = count__26175_27179;
var G__27185 = (i__26176_27180 + (1));
seq__26173_27177 = G__27182;
chunk__26174_27178 = G__27183;
count__26175_27179 = G__27184;
i__26176_27180 = G__27185;
continue;
} else {
var temp__5825__auto___27186 = cljs.core.seq(seq__26173_27177);
if(temp__5825__auto___27186){
var seq__26173_27187__$1 = temp__5825__auto___27186;
if(cljs.core.chunked_seq_QMARK_(seq__26173_27187__$1)){
var c__5694__auto___27188 = cljs.core.chunk_first(seq__26173_27187__$1);
var G__27189 = cljs.core.chunk_rest(seq__26173_27187__$1);
var G__27190 = c__5694__auto___27188;
var G__27191 = cljs.core.count(c__5694__auto___27188);
var G__27192 = (0);
seq__26173_27177 = G__27189;
chunk__26174_27178 = G__27190;
count__26175_27179 = G__27191;
i__26176_27180 = G__27192;
continue;
} else {
var fld_27193 = cljs.core.first(seq__26173_27187__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27193," = ",fld_27193,";");


var G__27194 = cljs.core.next(seq__26173_27187__$1);
var G__27195 = null;
var G__27196 = (0);
var G__27197 = (0);
seq__26173_27177 = G__27194;
chunk__26174_27178 = G__27195;
count__26175_27179 = G__27196;
i__26176_27180 = G__27197;
continue;
}
} else {
}
}
break;
}

var seq__26177_27198 = cljs.core.seq(pmasks);
var chunk__26178_27199 = null;
var count__26179_27200 = (0);
var i__26180_27201 = (0);
while(true){
if((i__26180_27201 < count__26179_27200)){
var vec__26187_27202 = chunk__26178_27199.cljs$core$IIndexed$_nth$arity$2(null,i__26180_27201);
var pno_27203 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_27202,(0),null);
var pmask_27204 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187_27202,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27203,"$ = ",pmask_27204,";");


var G__27205 = seq__26177_27198;
var G__27206 = chunk__26178_27199;
var G__27207 = count__26179_27200;
var G__27208 = (i__26180_27201 + (1));
seq__26177_27198 = G__27205;
chunk__26178_27199 = G__27206;
count__26179_27200 = G__27207;
i__26180_27201 = G__27208;
continue;
} else {
var temp__5825__auto___27209 = cljs.core.seq(seq__26177_27198);
if(temp__5825__auto___27209){
var seq__26177_27210__$1 = temp__5825__auto___27209;
if(cljs.core.chunked_seq_QMARK_(seq__26177_27210__$1)){
var c__5694__auto___27211 = cljs.core.chunk_first(seq__26177_27210__$1);
var G__27212 = cljs.core.chunk_rest(seq__26177_27210__$1);
var G__27213 = c__5694__auto___27211;
var G__27214 = cljs.core.count(c__5694__auto___27211);
var G__27215 = (0);
seq__26177_27198 = G__27212;
chunk__26178_27199 = G__27213;
count__26179_27200 = G__27214;
i__26180_27201 = G__27215;
continue;
} else {
var vec__26190_27216 = cljs.core.first(seq__26177_27210__$1);
var pno_27217 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26190_27216,(0),null);
var pmask_27218 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26190_27216,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27217,"$ = ",pmask_27218,";");


var G__27219 = cljs.core.next(seq__26177_27210__$1);
var G__27220 = null;
var G__27221 = (0);
var G__27222 = (0);
seq__26177_27198 = G__27219;
chunk__26178_27199 = G__27220;
count__26179_27200 = G__27221;
i__26180_27201 = G__27222;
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
var map__26195 = p__26193;
var map__26195__$1 = cljs.core.__destructure_map(map__26195);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26195__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26195__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26195__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26195__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26195__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26196_27223 = cljs.core.seq(protocols);
var chunk__26197_27224 = null;
var count__26198_27225 = (0);
var i__26199_27226 = (0);
while(true){
if((i__26199_27226 < count__26198_27225)){
var protocol_27227 = chunk__26197_27224.cljs$core$IIndexed$_nth$arity$2(null,i__26199_27226);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27227))),"}");


var G__27228 = seq__26196_27223;
var G__27229 = chunk__26197_27224;
var G__27230 = count__26198_27225;
var G__27231 = (i__26199_27226 + (1));
seq__26196_27223 = G__27228;
chunk__26197_27224 = G__27229;
count__26198_27225 = G__27230;
i__26199_27226 = G__27231;
continue;
} else {
var temp__5825__auto___27232 = cljs.core.seq(seq__26196_27223);
if(temp__5825__auto___27232){
var seq__26196_27233__$1 = temp__5825__auto___27232;
if(cljs.core.chunked_seq_QMARK_(seq__26196_27233__$1)){
var c__5694__auto___27234 = cljs.core.chunk_first(seq__26196_27233__$1);
var G__27235 = cljs.core.chunk_rest(seq__26196_27233__$1);
var G__27236 = c__5694__auto___27234;
var G__27237 = cljs.core.count(c__5694__auto___27234);
var G__27238 = (0);
seq__26196_27223 = G__27235;
chunk__26197_27224 = G__27236;
count__26198_27225 = G__27237;
i__26199_27226 = G__27238;
continue;
} else {
var protocol_27239 = cljs.core.first(seq__26196_27233__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27239))),"}");


var G__27240 = cljs.core.next(seq__26196_27233__$1);
var G__27241 = null;
var G__27242 = (0);
var G__27243 = (0);
seq__26196_27223 = G__27240;
chunk__26197_27224 = G__27241;
count__26198_27225 = G__27242;
i__26199_27226 = G__27243;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26204_27244 = cljs.core.seq(fields__$1);
var chunk__26205_27245 = null;
var count__26206_27246 = (0);
var i__26207_27247 = (0);
while(true){
if((i__26207_27247 < count__26206_27246)){
var fld_27249 = chunk__26205_27245.cljs$core$IIndexed$_nth$arity$2(null,i__26207_27247);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27249," = ",fld_27249,";");


var G__27250 = seq__26204_27244;
var G__27251 = chunk__26205_27245;
var G__27252 = count__26206_27246;
var G__27253 = (i__26207_27247 + (1));
seq__26204_27244 = G__27250;
chunk__26205_27245 = G__27251;
count__26206_27246 = G__27252;
i__26207_27247 = G__27253;
continue;
} else {
var temp__5825__auto___27254 = cljs.core.seq(seq__26204_27244);
if(temp__5825__auto___27254){
var seq__26204_27255__$1 = temp__5825__auto___27254;
if(cljs.core.chunked_seq_QMARK_(seq__26204_27255__$1)){
var c__5694__auto___27256 = cljs.core.chunk_first(seq__26204_27255__$1);
var G__27257 = cljs.core.chunk_rest(seq__26204_27255__$1);
var G__27258 = c__5694__auto___27256;
var G__27259 = cljs.core.count(c__5694__auto___27256);
var G__27260 = (0);
seq__26204_27244 = G__27257;
chunk__26205_27245 = G__27258;
count__26206_27246 = G__27259;
i__26207_27247 = G__27260;
continue;
} else {
var fld_27261 = cljs.core.first(seq__26204_27255__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27261," = ",fld_27261,";");


var G__27262 = cljs.core.next(seq__26204_27255__$1);
var G__27263 = null;
var G__27264 = (0);
var G__27265 = (0);
seq__26204_27244 = G__27262;
chunk__26205_27245 = G__27263;
count__26206_27246 = G__27264;
i__26207_27247 = G__27265;
continue;
}
} else {
}
}
break;
}

var seq__26209_27266 = cljs.core.seq(pmasks);
var chunk__26210_27267 = null;
var count__26211_27268 = (0);
var i__26212_27269 = (0);
while(true){
if((i__26212_27269 < count__26211_27268)){
var vec__26219_27270 = chunk__26210_27267.cljs$core$IIndexed$_nth$arity$2(null,i__26212_27269);
var pno_27271 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26219_27270,(0),null);
var pmask_27272 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26219_27270,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27271,"$ = ",pmask_27272,";");


var G__27273 = seq__26209_27266;
var G__27274 = chunk__26210_27267;
var G__27275 = count__26211_27268;
var G__27276 = (i__26212_27269 + (1));
seq__26209_27266 = G__27273;
chunk__26210_27267 = G__27274;
count__26211_27268 = G__27275;
i__26212_27269 = G__27276;
continue;
} else {
var temp__5825__auto___27277 = cljs.core.seq(seq__26209_27266);
if(temp__5825__auto___27277){
var seq__26209_27278__$1 = temp__5825__auto___27277;
if(cljs.core.chunked_seq_QMARK_(seq__26209_27278__$1)){
var c__5694__auto___27279 = cljs.core.chunk_first(seq__26209_27278__$1);
var G__27280 = cljs.core.chunk_rest(seq__26209_27278__$1);
var G__27281 = c__5694__auto___27279;
var G__27282 = cljs.core.count(c__5694__auto___27279);
var G__27283 = (0);
seq__26209_27266 = G__27280;
chunk__26210_27267 = G__27281;
count__26211_27268 = G__27282;
i__26212_27269 = G__27283;
continue;
} else {
var vec__26222_27284 = cljs.core.first(seq__26209_27278__$1);
var pno_27285 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26222_27284,(0),null);
var pmask_27286 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26222_27284,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27285,"$ = ",pmask_27286,";");


var G__27287 = cljs.core.next(seq__26209_27278__$1);
var G__27288 = null;
var G__27289 = (0);
var G__27290 = (0);
seq__26209_27266 = G__27287;
chunk__26210_27267 = G__27288;
count__26211_27268 = G__27289;
i__26212_27269 = G__27290;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26225){
var map__26226 = p__26225;
var map__26226__$1 = cljs.core.__destructure_map(map__26226);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26226__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26226__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26226__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26226__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26226__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26227){
var map__26228 = p__26227;
var map__26228__$1 = cljs.core.__destructure_map(map__26228);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26228__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26228__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26228__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26228__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26228__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26251 = cljs.core.seq(table);
var chunk__26252 = null;
var count__26253 = (0);
var i__26254 = (0);
while(true){
if((i__26254 < count__26253)){
var vec__26261 = chunk__26252.cljs$core$IIndexed$_nth$arity$2(null,i__26254);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26261,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26261,(1),null);
var ns_27292 = cljs.core.namespace(sym);
var name_27293 = cljs.core.name(sym);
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


var G__27297 = seq__26251;
var G__27298 = chunk__26252;
var G__27299 = count__26253;
var G__27300 = (i__26254 + (1));
seq__26251 = G__27297;
chunk__26252 = G__27298;
count__26253 = G__27299;
i__26254 = G__27300;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26251);
if(temp__5825__auto__){
var seq__26251__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26251__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26251__$1);
var G__27301 = cljs.core.chunk_rest(seq__26251__$1);
var G__27302 = c__5694__auto__;
var G__27303 = cljs.core.count(c__5694__auto__);
var G__27304 = (0);
seq__26251 = G__27301;
chunk__26252 = G__27302;
count__26253 = G__27303;
i__26254 = G__27304;
continue;
} else {
var vec__26264 = cljs.core.first(seq__26251__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26264,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26264,(1),null);
var ns_27305 = cljs.core.namespace(sym);
var name_27306 = cljs.core.name(sym);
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


var G__27307 = cljs.core.next(seq__26251__$1);
var G__27308 = null;
var G__27309 = (0);
var G__27310 = (0);
seq__26251 = G__27307;
chunk__26252 = G__27308;
count__26253 = G__27309;
i__26254 = G__27310;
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
var G__26268 = arguments.length;
switch (G__26268) {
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
var k_27312 = cljs.core.first(ks);
var vec__26281_27313 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27312);
var top_27314 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26281_27313,(0),null);
var prefix_SINGLEQUOTE__27315 = vec__26281_27313;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27312)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27315) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27314)) || (cljs.core.contains_QMARK_(known_externs,top_27314)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27315)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27314);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27315)),";");
}
} else {
}

var m_27320 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27312);
if(cljs.core.empty_QMARK_(m_27320)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27315,m_27320,top_level,known_externs);
}

var G__27321 = cljs.core.next(ks);
ks = G__27321;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

