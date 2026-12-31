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
var map__25588 = s;
var map__25588__$1 = cljs.core.__destructure_map(map__25588);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25588__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25588__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25590 = info;
var map__25591 = G__25590;
var map__25591__$1 = cljs.core.__destructure_map(map__25591);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25591__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25590__$1 = G__25590;
while(true){
var d__$2 = d__$1;
var map__25593 = G__25590__$1;
var map__25593__$1 = cljs.core.__destructure_map(map__25593);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25593__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26370 = (d__$2 + (1));
var G__26371 = shadow__$1;
d__$1 = G__26370;
G__25590__$1 = G__26371;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25594){
var map__25595 = p__25594;
var map__25595__$1 = cljs.core.__destructure_map(map__25595);
var name_var = map__25595__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25595__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25596 = info;
var map__25596__$1 = cljs.core.__destructure_map(map__25596);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25596__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25596__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25597 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25597) : cljs.compiler.munge.call(null,G__25597));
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
var G__25599 = arguments.length;
switch (G__25599) {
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
var G__25600 = cp;
switch (G__25600) {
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
var seq__25601_26376 = cljs.core.seq(s);
var chunk__25602_26379 = null;
var count__25603_26381 = (0);
var i__25604_26382 = (0);
while(true){
if((i__25604_26382 < count__25603_26381)){
var c_26383 = chunk__25602_26379.cljs$core$IIndexed$_nth$arity$2(null,i__25604_26382);
sb.append(cljs.compiler.escape_char(c_26383));


var G__26385 = seq__25601_26376;
var G__26387 = chunk__25602_26379;
var G__26389 = count__25603_26381;
var G__26391 = (i__25604_26382 + (1));
seq__25601_26376 = G__26385;
chunk__25602_26379 = G__26387;
count__25603_26381 = G__26389;
i__25604_26382 = G__26391;
continue;
} else {
var temp__5825__auto___26392 = cljs.core.seq(seq__25601_26376);
if(temp__5825__auto___26392){
var seq__25601_26393__$1 = temp__5825__auto___26392;
if(cljs.core.chunked_seq_QMARK_(seq__25601_26393__$1)){
var c__5694__auto___26394 = cljs.core.chunk_first(seq__25601_26393__$1);
var G__26395 = cljs.core.chunk_rest(seq__25601_26393__$1);
var G__26396 = c__5694__auto___26394;
var G__26397 = cljs.core.count(c__5694__auto___26394);
var G__26398 = (0);
seq__25601_26376 = G__26395;
chunk__25602_26379 = G__26396;
count__25603_26381 = G__26397;
i__25604_26382 = G__26398;
continue;
} else {
var c_26399 = cljs.core.first(seq__25601_26393__$1);
sb.append(cljs.compiler.escape_char(c_26399));


var G__26400 = cljs.core.next(seq__25601_26393__$1);
var G__26401 = null;
var G__26402 = (0);
var G__26403 = (0);
seq__25601_26376 = G__26400;
chunk__25602_26379 = G__26401;
count__25603_26381 = G__26402;
i__25604_26382 = G__26403;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25606 = cljs.core.get_global_hierarchy;
return (fexpr__25606.cljs$core$IFn$_invoke$arity$0 ? fexpr__25606.cljs$core$IFn$_invoke$arity$0() : fexpr__25606.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25608_26408 = ast;
var map__25608_26409__$1 = cljs.core.__destructure_map(map__25608_26408);
var env_26410 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25608_26409__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26410))){
var map__25609_26414 = env_26410;
var map__25609_26415__$1 = cljs.core.__destructure_map(map__25609_26414);
var line_26416 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609_26415__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26417 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25609_26415__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25610 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25612 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25611 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25611.cljs$core$IFn$_invoke$arity$1 ? fexpr__25611.cljs$core$IFn$_invoke$arity$1(G__25612) : fexpr__25611.call(null,G__25612));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25610,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25610;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26416 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26417)?(column_26417 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25621 = arguments.length;
switch (G__25621) {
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
var len__5897__auto___26419 = arguments.length;
var i__5898__auto___26420 = (0);
while(true){
if((i__5898__auto___26420 < len__5897__auto___26419)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26420]));

var G__26421 = (i__5898__auto___26420 + (1));
i__5898__auto___26420 = G__26421;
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
var s_26422 = (function (){var G__25655 = a;
if((!(typeof a === 'string'))){
return G__25655.toString();
} else {
return G__25655;
}
})();
var temp__5829__auto___26423 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26423 == null)){
} else {
var sm_data_26424 = temp__5829__auto___26423;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26424,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25613_SHARP_){
return (p1__25613_SHARP_ + s_26422.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26422], 0));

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

var seq__25670 = cljs.core.seq(xs);
var chunk__25671 = null;
var count__25672 = (0);
var i__25673 = (0);
while(true){
if((i__25673 < count__25672)){
var x = chunk__25671.cljs$core$IIndexed$_nth$arity$2(null,i__25673);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26429 = seq__25670;
var G__26430 = chunk__25671;
var G__26431 = count__25672;
var G__26432 = (i__25673 + (1));
seq__25670 = G__26429;
chunk__25671 = G__26430;
count__25672 = G__26431;
i__25673 = G__26432;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25670);
if(temp__5825__auto__){
var seq__25670__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25670__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25670__$1);
var G__26433 = cljs.core.chunk_rest(seq__25670__$1);
var G__26434 = c__5694__auto__;
var G__26435 = cljs.core.count(c__5694__auto__);
var G__26436 = (0);
seq__25670 = G__26433;
chunk__25671 = G__26434;
count__25672 = G__26435;
i__25673 = G__26436;
continue;
} else {
var x = cljs.core.first(seq__25670__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26437 = cljs.core.next(seq__25670__$1);
var G__26438 = null;
var G__26439 = (0);
var G__26440 = (0);
seq__25670 = G__26437;
chunk__25671 = G__26438;
count__25672 = G__26439;
i__25673 = G__26440;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25615){
var G__25616 = cljs.core.first(seq25615);
var seq25615__$1 = cljs.core.next(seq25615);
var G__25617 = cljs.core.first(seq25615__$1);
var seq25615__$2 = cljs.core.next(seq25615__$1);
var G__25618 = cljs.core.first(seq25615__$2);
var seq25615__$3 = cljs.core.next(seq25615__$2);
var G__25619 = cljs.core.first(seq25615__$3);
var seq25615__$4 = cljs.core.next(seq25615__$3);
var G__25620 = cljs.core.first(seq25615__$4);
var seq25615__$5 = cljs.core.next(seq25615__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25616,G__25617,G__25618,G__25619,G__25620,seq25615__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25677){
var map__25678 = p__25677;
var map__25678__$1 = cljs.core.__destructure_map(map__25678);
var m = map__25678__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25678__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25686 = arguments.length;
switch (G__25686) {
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
var len__5897__auto___26443 = arguments.length;
var i__5898__auto___26444 = (0);
while(true){
if((i__5898__auto___26444 < len__5897__auto___26443)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26444]));

var G__26449 = (i__5898__auto___26444 + (1));
i__5898__auto___26444 = G__26449;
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

var seq__25687_26462 = cljs.core.seq(xs);
var chunk__25688_26463 = null;
var count__25689_26464 = (0);
var i__25690_26465 = (0);
while(true){
if((i__25690_26465 < count__25689_26464)){
var x_26466 = chunk__25688_26463.cljs$core$IIndexed$_nth$arity$2(null,i__25690_26465);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26466);


var G__26467 = seq__25687_26462;
var G__26468 = chunk__25688_26463;
var G__26469 = count__25689_26464;
var G__26470 = (i__25690_26465 + (1));
seq__25687_26462 = G__26467;
chunk__25688_26463 = G__26468;
count__25689_26464 = G__26469;
i__25690_26465 = G__26470;
continue;
} else {
var temp__5825__auto___26471 = cljs.core.seq(seq__25687_26462);
if(temp__5825__auto___26471){
var seq__25687_26472__$1 = temp__5825__auto___26471;
if(cljs.core.chunked_seq_QMARK_(seq__25687_26472__$1)){
var c__5694__auto___26473 = cljs.core.chunk_first(seq__25687_26472__$1);
var G__26474 = cljs.core.chunk_rest(seq__25687_26472__$1);
var G__26475 = c__5694__auto___26473;
var G__26476 = cljs.core.count(c__5694__auto___26473);
var G__26477 = (0);
seq__25687_26462 = G__26474;
chunk__25688_26463 = G__26475;
count__25689_26464 = G__26476;
i__25690_26465 = G__26477;
continue;
} else {
var x_26478 = cljs.core.first(seq__25687_26472__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26478);


var G__26479 = cljs.core.next(seq__25687_26472__$1);
var G__26480 = null;
var G__26481 = (0);
var G__26482 = (0);
seq__25687_26462 = G__26479;
chunk__25688_26463 = G__26480;
count__25689_26464 = G__26481;
i__25690_26465 = G__26482;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25680){
var G__25681 = cljs.core.first(seq25680);
var seq25680__$1 = cljs.core.next(seq25680);
var G__25682 = cljs.core.first(seq25680__$1);
var seq25680__$2 = cljs.core.next(seq25680__$1);
var G__25683 = cljs.core.first(seq25680__$2);
var seq25680__$3 = cljs.core.next(seq25680__$2);
var G__25684 = cljs.core.first(seq25680__$3);
var seq25680__$4 = cljs.core.next(seq25680__$3);
var G__25685 = cljs.core.first(seq25680__$4);
var seq25680__$5 = cljs.core.next(seq25680__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25681,G__25682,G__25683,G__25684,G__25685,seq25680__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25691_26483 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25692_26484 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25693_26485 = true;
var _STAR_print_fn_STAR__temp_val__25694_26486 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25693_26485);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25694_26486);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25692_26484);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25691_26483);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25695 = cljs.core.get_global_hierarchy;
return (fexpr__25695.cljs$core$IFn$_invoke$arity$0 ? fexpr__25695.cljs$core$IFn$_invoke$arity$0() : fexpr__25695.call(null));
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
var vec__25696 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25696,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25696,(1),null);
var G__25699 = ns;
var G__25700 = name;
var G__25701 = (function (){
var G__25702 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25702) : cljs.compiler.emit_constant.call(null,G__25702));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25699,G__25700,G__25701) : cljs.compiler.emit_record_value.call(null,G__25699,G__25700,G__25701));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25703 = cljs.core.keys(x);
var G__25704 = cljs.core.vals(x);
var G__25705 = cljs.compiler.emit_constants_comma_sep;
var G__25706 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25703,G__25704,G__25705,G__25706) : cljs.compiler.emit_map.call(null,G__25703,G__25704,G__25705,G__25706));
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
var G__25707 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25708 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25707,G__25708) : cljs.compiler.emit_with_meta.call(null,G__25707,G__25708));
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
var vec__25709 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25709,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25709,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25709,(2),null);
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
var G__25712 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25712) : x.call(null,G__25712));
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
var G__25713 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25713) : x.call(null,G__25713));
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
var G__25716 = items;
var G__25717 = (function (p1__25715_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25715_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25716,G__25717) : cljs.compiler.emit_js_object.call(null,G__25716,G__25717));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25719){
var map__25720 = p__25719;
var map__25720__$1 = cljs.core.__destructure_map(map__25720);
var ast = map__25720__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25720__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25720__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25720__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25721 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25721__$1 = cljs.core.__destructure_map(map__25721);
var cenv = map__25721__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25721__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25724 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25725 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25725) : cljs.compiler.es5_GT__EQ_.call(null,G__25725));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25724,cljs.analyzer.es5_allowed);
} else {
return G__25724;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25727 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25727,reserved);
} else {
return G__25727;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25728_26509 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25728_26510__$1 = (((G__25728_26509 instanceof cljs.core.Keyword))?G__25728_26509.fqn:null);
switch (G__25728_26510__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25729){
var map__25730 = p__25729;
var map__25730__$1 = cljs.core.__destructure_map(map__25730);
var arg = map__25730__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25730__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25730__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25730__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25730__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25731 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25731__$1 = cljs.core.__destructure_map(map__25731);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25731__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25732){
var map__25733 = p__25732;
var map__25733__$1 = cljs.core.__destructure_map(map__25733);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25733__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25733__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25733__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25735_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25735_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25737 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25737) : comma_sep.call(null,G__25737));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25738 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25738) : comma_sep.call(null,G__25738));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25739 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25739) : comma_sep.call(null,G__25739));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25741){
var map__25742 = p__25741;
var map__25742__$1 = cljs.core.__destructure_map(map__25742);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25742__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25742__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25742__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25742__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26519 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25740_SHARP_){
return ((typeof p1__25740_SHARP_ === 'string') || ((p1__25740_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26519)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26519),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25744){
var map__25745 = p__25744;
var map__25745__$1 = cljs.core.__destructure_map(map__25745);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25745__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25745__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25746_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25746_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25747 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25747) : comma_sep.call(null,G__25747));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25752){
var map__25753 = p__25752;
var map__25753__$1 = cljs.core.__destructure_map(map__25753);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25753__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25753__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26529 = cljs.core.seq(items);
if(temp__5825__auto___26529){
var items_26530__$1 = temp__5825__auto___26529;
var vec__25763_26531 = items_26530__$1;
var seq__25764_26532 = cljs.core.seq(vec__25763_26531);
var first__25765_26533 = cljs.core.first(seq__25764_26532);
var seq__25764_26534__$1 = cljs.core.next(seq__25764_26532);
var vec__25766_26535 = first__25765_26533;
var k_26536 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25766_26535,(0),null);
var v_26537 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25766_26535,(1),null);
var r_26538 = seq__25764_26534__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26536),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26537) : emit_js_object_val.call(null,v_26537)));

var seq__25769_26539 = cljs.core.seq(r_26538);
var chunk__25770_26540 = null;
var count__25771_26541 = (0);
var i__25772_26542 = (0);
while(true){
if((i__25772_26542 < count__25771_26541)){
var vec__25779_26543 = chunk__25770_26540.cljs$core$IIndexed$_nth$arity$2(null,i__25772_26542);
var k_26544__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25779_26543,(0),null);
var v_26545__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25779_26543,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26544__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26545__$1) : emit_js_object_val.call(null,v_26545__$1)));


var G__26546 = seq__25769_26539;
var G__26547 = chunk__25770_26540;
var G__26548 = count__25771_26541;
var G__26549 = (i__25772_26542 + (1));
seq__25769_26539 = G__26546;
chunk__25770_26540 = G__26547;
count__25771_26541 = G__26548;
i__25772_26542 = G__26549;
continue;
} else {
var temp__5825__auto___26550__$1 = cljs.core.seq(seq__25769_26539);
if(temp__5825__auto___26550__$1){
var seq__25769_26551__$1 = temp__5825__auto___26550__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25769_26551__$1)){
var c__5694__auto___26552 = cljs.core.chunk_first(seq__25769_26551__$1);
var G__26553 = cljs.core.chunk_rest(seq__25769_26551__$1);
var G__26554 = c__5694__auto___26552;
var G__26555 = cljs.core.count(c__5694__auto___26552);
var G__26556 = (0);
seq__25769_26539 = G__26553;
chunk__25770_26540 = G__26554;
count__25771_26541 = G__26555;
i__25772_26542 = G__26556;
continue;
} else {
var vec__25782_26557 = cljs.core.first(seq__25769_26551__$1);
var k_26558__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25782_26557,(0),null);
var v_26559__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25782_26557,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26558__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26559__$1) : emit_js_object_val.call(null,v_26559__$1)));


var G__26560 = cljs.core.next(seq__25769_26551__$1);
var G__26561 = null;
var G__26562 = (0);
var G__26563 = (0);
seq__25769_26539 = G__26560;
chunk__25770_26540 = G__26561;
count__25771_26541 = G__26562;
i__25772_26542 = G__26563;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25785){
var map__25786 = p__25785;
var map__25786__$1 = cljs.core.__destructure_map(map__25786);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25786__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25788){
var map__25789 = p__25788;
var map__25789__$1 = cljs.core.__destructure_map(map__25789);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25789__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25789__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25790){
var map__25791 = p__25790;
var map__25791__$1 = cljs.core.__destructure_map(map__25791);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25791__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25792){
var map__25793 = p__25792;
var map__25793__$1 = cljs.core.__destructure_map(map__25793);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25793__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25793__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25794 = cljs.analyzer.unwrap_quote(expr);
var map__25794__$1 = cljs.core.__destructure_map(map__25794);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25794__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25794__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25794__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25795 = cljs.analyzer.unwrap_quote(expr);
var map__25795__$1 = cljs.core.__destructure_map(map__25795);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25795__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25795__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25795__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25797 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25796 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25796.cljs$core$IFn$_invoke$arity$1 ? fexpr__25796.cljs$core$IFn$_invoke$arity$1(G__25797) : fexpr__25796.call(null,G__25797));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25798){
var map__25799 = p__25798;
var map__25799__$1 = cljs.core.__destructure_map(map__25799);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25801){
var map__25802 = p__25801;
var map__25802__$1 = cljs.core.__destructure_map(map__25802);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25802__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25803){
var map__25804 = p__25803;
var map__25804__$1 = cljs.core.__destructure_map(map__25804);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25804__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25805){
var map__25806 = p__25805;
var map__25806__$1 = cljs.core.__destructure_map(map__25806);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25807_26588 = cljs.core.seq(nodes);
var chunk__25808_26589 = null;
var count__25809_26590 = (0);
var i__25810_26591 = (0);
while(true){
if((i__25810_26591 < count__25809_26590)){
var map__25825_26592 = chunk__25808_26589.cljs$core$IIndexed$_nth$arity$2(null,i__25810_26591);
var map__25825_26593__$1 = cljs.core.__destructure_map(map__25825_26592);
var ts_26594 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825_26593__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25826_26595 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25825_26593__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25826_26596__$1 = cljs.core.__destructure_map(map__25826_26595);
var then_26597 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25826_26596__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25827_26598 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26594));
var chunk__25828_26599 = null;
var count__25829_26600 = (0);
var i__25830_26601 = (0);
while(true){
if((i__25830_26601 < count__25829_26600)){
var test_26602 = chunk__25828_26599.cljs$core$IIndexed$_nth$arity$2(null,i__25830_26601);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26602,":");


var G__26603 = seq__25827_26598;
var G__26604 = chunk__25828_26599;
var G__26605 = count__25829_26600;
var G__26606 = (i__25830_26601 + (1));
seq__25827_26598 = G__26603;
chunk__25828_26599 = G__26604;
count__25829_26600 = G__26605;
i__25830_26601 = G__26606;
continue;
} else {
var temp__5825__auto___26607 = cljs.core.seq(seq__25827_26598);
if(temp__5825__auto___26607){
var seq__25827_26608__$1 = temp__5825__auto___26607;
if(cljs.core.chunked_seq_QMARK_(seq__25827_26608__$1)){
var c__5694__auto___26609 = cljs.core.chunk_first(seq__25827_26608__$1);
var G__26610 = cljs.core.chunk_rest(seq__25827_26608__$1);
var G__26611 = c__5694__auto___26609;
var G__26612 = cljs.core.count(c__5694__auto___26609);
var G__26613 = (0);
seq__25827_26598 = G__26610;
chunk__25828_26599 = G__26611;
count__25829_26600 = G__26612;
i__25830_26601 = G__26613;
continue;
} else {
var test_26614 = cljs.core.first(seq__25827_26608__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26614,":");


var G__26615 = cljs.core.next(seq__25827_26608__$1);
var G__26616 = null;
var G__26617 = (0);
var G__26618 = (0);
seq__25827_26598 = G__26615;
chunk__25828_26599 = G__26616;
count__25829_26600 = G__26617;
i__25830_26601 = G__26618;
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


var G__26619 = seq__25807_26588;
var G__26620 = chunk__25808_26589;
var G__26621 = count__25809_26590;
var G__26622 = (i__25810_26591 + (1));
seq__25807_26588 = G__26619;
chunk__25808_26589 = G__26620;
count__25809_26590 = G__26621;
i__25810_26591 = G__26622;
continue;
} else {
var temp__5825__auto___26623 = cljs.core.seq(seq__25807_26588);
if(temp__5825__auto___26623){
var seq__25807_26624__$1 = temp__5825__auto___26623;
if(cljs.core.chunked_seq_QMARK_(seq__25807_26624__$1)){
var c__5694__auto___26625 = cljs.core.chunk_first(seq__25807_26624__$1);
var G__26626 = cljs.core.chunk_rest(seq__25807_26624__$1);
var G__26627 = c__5694__auto___26625;
var G__26628 = cljs.core.count(c__5694__auto___26625);
var G__26629 = (0);
seq__25807_26588 = G__26626;
chunk__25808_26589 = G__26627;
count__25809_26590 = G__26628;
i__25810_26591 = G__26629;
continue;
} else {
var map__25831_26630 = cljs.core.first(seq__25807_26624__$1);
var map__25831_26631__$1 = cljs.core.__destructure_map(map__25831_26630);
var ts_26632 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25831_26631__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25832_26633 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25831_26631__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25832_26634__$1 = cljs.core.__destructure_map(map__25832_26633);
var then_26635 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25832_26634__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25833_26636 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26632));
var chunk__25834_26637 = null;
var count__25835_26638 = (0);
var i__25836_26639 = (0);
while(true){
if((i__25836_26639 < count__25835_26638)){
var test_26640 = chunk__25834_26637.cljs$core$IIndexed$_nth$arity$2(null,i__25836_26639);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26640,":");


var G__26641 = seq__25833_26636;
var G__26642 = chunk__25834_26637;
var G__26643 = count__25835_26638;
var G__26644 = (i__25836_26639 + (1));
seq__25833_26636 = G__26641;
chunk__25834_26637 = G__26642;
count__25835_26638 = G__26643;
i__25836_26639 = G__26644;
continue;
} else {
var temp__5825__auto___26645__$1 = cljs.core.seq(seq__25833_26636);
if(temp__5825__auto___26645__$1){
var seq__25833_26646__$1 = temp__5825__auto___26645__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25833_26646__$1)){
var c__5694__auto___26647 = cljs.core.chunk_first(seq__25833_26646__$1);
var G__26648 = cljs.core.chunk_rest(seq__25833_26646__$1);
var G__26649 = c__5694__auto___26647;
var G__26650 = cljs.core.count(c__5694__auto___26647);
var G__26651 = (0);
seq__25833_26636 = G__26648;
chunk__25834_26637 = G__26649;
count__25835_26638 = G__26650;
i__25836_26639 = G__26651;
continue;
} else {
var test_26652 = cljs.core.first(seq__25833_26646__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26652,":");


var G__26662 = cljs.core.next(seq__25833_26646__$1);
var G__26663 = null;
var G__26664 = (0);
var G__26665 = (0);
seq__25833_26636 = G__26662;
chunk__25834_26637 = G__26663;
count__25835_26638 = G__26664;
i__25836_26639 = G__26665;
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


var G__26666 = cljs.core.next(seq__25807_26624__$1);
var G__26667 = null;
var G__26668 = (0);
var G__26669 = (0);
seq__25807_26588 = G__26666;
chunk__25808_26589 = G__26667;
count__25809_26590 = G__26668;
i__25810_26591 = G__26669;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25841){
var map__25842 = p__25841;
var map__25842__$1 = cljs.core.__destructure_map(map__25842);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25842__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25842__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25845 = env;
var G__25846 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25845,G__25846) : cljs.compiler.resolve_type.call(null,G__25845,G__25846));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25847 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25847,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25847,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25844_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25844_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25844_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25850 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25850)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25850;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25851 = env;
var G__25852 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25851,G__25852) : cljs.compiler.resolve_type.call(null,G__25851,G__25852));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25853_SHARP_){
return cljs.compiler.resolve_type(env,p1__25853_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25858 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25859 = cljs.core.seq(vec__25858);
var first__25860 = cljs.core.first(seq__25859);
var seq__25859__$1 = cljs.core.next(seq__25859);
var p = first__25860;
var first__25860__$1 = cljs.core.first(seq__25859__$1);
var seq__25859__$2 = cljs.core.next(seq__25859__$1);
var ts = first__25860__$1;
var first__25860__$2 = cljs.core.first(seq__25859__$2);
var seq__25859__$3 = cljs.core.next(seq__25859__$2);
var n = first__25860__$2;
var xs = seq__25859__$3;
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
var vec__25862 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25863 = cljs.core.seq(vec__25862);
var first__25864 = cljs.core.first(seq__25863);
var seq__25863__$1 = cljs.core.next(seq__25863);
var p = first__25864;
var first__25864__$1 = cljs.core.first(seq__25863__$1);
var seq__25863__$2 = cljs.core.next(seq__25863__$1);
var ts = first__25864__$1;
var xs = seq__25863__$2;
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
var G__25866 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25865 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25865.cljs$core$IFn$_invoke$arity$1 ? fexpr__25865.cljs$core$IFn$_invoke$arity$1(G__25866) : fexpr__25865.call(null,G__25866));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25869 = arguments.length;
switch (G__25869) {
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
var vec__25879 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25867_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25867_SHARP_);
} else {
return p1__25867_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25880 = cljs.core.seq(vec__25879);
var first__25881 = cljs.core.first(seq__25880);
var seq__25880__$1 = cljs.core.next(seq__25880);
var x = first__25881;
var ys = seq__25880__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25882 = cljs.core.seq(ys);
var chunk__25883 = null;
var count__25884 = (0);
var i__25885 = (0);
while(true){
if((i__25885 < count__25884)){
var next_line = chunk__25883.cljs$core$IIndexed$_nth$arity$2(null,i__25885);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26692 = seq__25882;
var G__26693 = chunk__25883;
var G__26694 = count__25884;
var G__26695 = (i__25885 + (1));
seq__25882 = G__26692;
chunk__25883 = G__26693;
count__25884 = G__26694;
i__25885 = G__26695;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25882);
if(temp__5825__auto__){
var seq__25882__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25882__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25882__$1);
var G__26696 = cljs.core.chunk_rest(seq__25882__$1);
var G__26697 = c__5694__auto__;
var G__26698 = cljs.core.count(c__5694__auto__);
var G__26699 = (0);
seq__25882 = G__26696;
chunk__25883 = G__26697;
count__25884 = G__26698;
i__25885 = G__26699;
continue;
} else {
var next_line = cljs.core.first(seq__25882__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26700 = cljs.core.next(seq__25882__$1);
var G__26701 = null;
var G__26702 = (0);
var G__26703 = (0);
seq__25882 = G__26700;
chunk__25883 = G__26701;
count__25884 = G__26702;
i__25885 = G__26703;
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

var seq__25886_26704 = cljs.core.seq(docs__$2);
var chunk__25887_26705 = null;
var count__25888_26706 = (0);
var i__25889_26707 = (0);
while(true){
if((i__25889_26707 < count__25888_26706)){
var e_26708 = chunk__25887_26705.cljs$core$IIndexed$_nth$arity$2(null,i__25889_26707);
if(cljs.core.truth_(e_26708)){
print_comment_lines(e_26708);
} else {
}


var G__26709 = seq__25886_26704;
var G__26710 = chunk__25887_26705;
var G__26711 = count__25888_26706;
var G__26712 = (i__25889_26707 + (1));
seq__25886_26704 = G__26709;
chunk__25887_26705 = G__26710;
count__25888_26706 = G__26711;
i__25889_26707 = G__26712;
continue;
} else {
var temp__5825__auto___26713 = cljs.core.seq(seq__25886_26704);
if(temp__5825__auto___26713){
var seq__25886_26714__$1 = temp__5825__auto___26713;
if(cljs.core.chunked_seq_QMARK_(seq__25886_26714__$1)){
var c__5694__auto___26715 = cljs.core.chunk_first(seq__25886_26714__$1);
var G__26716 = cljs.core.chunk_rest(seq__25886_26714__$1);
var G__26717 = c__5694__auto___26715;
var G__26718 = cljs.core.count(c__5694__auto___26715);
var G__26719 = (0);
seq__25886_26704 = G__26716;
chunk__25887_26705 = G__26717;
count__25888_26706 = G__26718;
i__25889_26707 = G__26719;
continue;
} else {
var e_26720 = cljs.core.first(seq__25886_26714__$1);
if(cljs.core.truth_(e_26720)){
print_comment_lines(e_26720);
} else {
}


var G__26721 = cljs.core.next(seq__25886_26714__$1);
var G__26722 = null;
var G__26723 = (0);
var G__26724 = (0);
seq__25886_26704 = G__26721;
chunk__25887_26705 = G__26722;
count__25888_26706 = G__26723;
i__25889_26707 = G__26724;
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
var and__5160__auto__ = cljs.core.some((function (p1__25892_SHARP_){
return goog.string.startsWith(p1__25892_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25893){
var map__25894 = p__25893;
var map__25894__$1 = cljs.core.__destructure_map(map__25894);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25894__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__25896){
var map__25897 = p__25896;
var map__25897__$1 = cljs.core.__destructure_map(map__25897);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25897__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25897__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25897__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__25898_26738 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__25899_26739 = null;
var count__25900_26740 = (0);
var i__25901_26741 = (0);
while(true){
if((i__25901_26741 < count__25900_26740)){
var vec__25908_26746 = chunk__25899_26739.cljs$core$IIndexed$_nth$arity$2(null,i__25901_26741);
var i_26747 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25908_26746,(0),null);
var param_26748 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25908_26746,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26748);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26749 = seq__25898_26738;
var G__26750 = chunk__25899_26739;
var G__26751 = count__25900_26740;
var G__26752 = (i__25901_26741 + (1));
seq__25898_26738 = G__26749;
chunk__25899_26739 = G__26750;
count__25900_26740 = G__26751;
i__25901_26741 = G__26752;
continue;
} else {
var temp__5825__auto___26753 = cljs.core.seq(seq__25898_26738);
if(temp__5825__auto___26753){
var seq__25898_26754__$1 = temp__5825__auto___26753;
if(cljs.core.chunked_seq_QMARK_(seq__25898_26754__$1)){
var c__5694__auto___26755 = cljs.core.chunk_first(seq__25898_26754__$1);
var G__26756 = cljs.core.chunk_rest(seq__25898_26754__$1);
var G__26757 = c__5694__auto___26755;
var G__26758 = cljs.core.count(c__5694__auto___26755);
var G__26759 = (0);
seq__25898_26738 = G__26756;
chunk__25899_26739 = G__26757;
count__25900_26740 = G__26758;
i__25901_26741 = G__26759;
continue;
} else {
var vec__25911_26760 = cljs.core.first(seq__25898_26754__$1);
var i_26761 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25911_26760,(0),null);
var param_26762 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25911_26760,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26762);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26763 = cljs.core.next(seq__25898_26754__$1);
var G__26764 = null;
var G__26765 = (0);
var G__26766 = (0);
seq__25898_26738 = G__26763;
chunk__25899_26739 = G__26764;
count__25900_26740 = G__26765;
i__25901_26741 = G__26766;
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

var seq__25914_26767 = cljs.core.seq(params);
var chunk__25915_26768 = null;
var count__25916_26769 = (0);
var i__25917_26770 = (0);
while(true){
if((i__25917_26770 < count__25916_26769)){
var param_26771 = chunk__25915_26768.cljs$core$IIndexed$_nth$arity$2(null,i__25917_26770);
cljs.compiler.emit(param_26771);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26771,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26772 = seq__25914_26767;
var G__26773 = chunk__25915_26768;
var G__26774 = count__25916_26769;
var G__26775 = (i__25917_26770 + (1));
seq__25914_26767 = G__26772;
chunk__25915_26768 = G__26773;
count__25916_26769 = G__26774;
i__25917_26770 = G__26775;
continue;
} else {
var temp__5825__auto___26777 = cljs.core.seq(seq__25914_26767);
if(temp__5825__auto___26777){
var seq__25914_26778__$1 = temp__5825__auto___26777;
if(cljs.core.chunked_seq_QMARK_(seq__25914_26778__$1)){
var c__5694__auto___26779 = cljs.core.chunk_first(seq__25914_26778__$1);
var G__26780 = cljs.core.chunk_rest(seq__25914_26778__$1);
var G__26781 = c__5694__auto___26779;
var G__26782 = cljs.core.count(c__5694__auto___26779);
var G__26783 = (0);
seq__25914_26767 = G__26780;
chunk__25915_26768 = G__26781;
count__25916_26769 = G__26782;
i__25917_26770 = G__26783;
continue;
} else {
var param_26784 = cljs.core.first(seq__25914_26778__$1);
cljs.compiler.emit(param_26784);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26784,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26785 = cljs.core.next(seq__25914_26778__$1);
var G__26786 = null;
var G__26787 = (0);
var G__26788 = (0);
seq__25914_26767 = G__26785;
chunk__25915_26768 = G__26786;
count__25916_26769 = G__26787;
i__25917_26770 = G__26788;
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

var seq__25919_26789 = cljs.core.seq(params);
var chunk__25920_26790 = null;
var count__25921_26791 = (0);
var i__25922_26792 = (0);
while(true){
if((i__25922_26792 < count__25921_26791)){
var param_26793 = chunk__25920_26790.cljs$core$IIndexed$_nth$arity$2(null,i__25922_26792);
cljs.compiler.emit(param_26793);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26793,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26794 = seq__25919_26789;
var G__26795 = chunk__25920_26790;
var G__26796 = count__25921_26791;
var G__26797 = (i__25922_26792 + (1));
seq__25919_26789 = G__26794;
chunk__25920_26790 = G__26795;
count__25921_26791 = G__26796;
i__25922_26792 = G__26797;
continue;
} else {
var temp__5825__auto___26798 = cljs.core.seq(seq__25919_26789);
if(temp__5825__auto___26798){
var seq__25919_26799__$1 = temp__5825__auto___26798;
if(cljs.core.chunked_seq_QMARK_(seq__25919_26799__$1)){
var c__5694__auto___26800 = cljs.core.chunk_first(seq__25919_26799__$1);
var G__26801 = cljs.core.chunk_rest(seq__25919_26799__$1);
var G__26802 = c__5694__auto___26800;
var G__26803 = cljs.core.count(c__5694__auto___26800);
var G__26804 = (0);
seq__25919_26789 = G__26801;
chunk__25920_26790 = G__26802;
count__25921_26791 = G__26803;
i__25922_26792 = G__26804;
continue;
} else {
var param_26805 = cljs.core.first(seq__25919_26799__$1);
cljs.compiler.emit(param_26805);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26805,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26806 = cljs.core.next(seq__25919_26799__$1);
var G__26807 = null;
var G__26808 = (0);
var G__26809 = (0);
seq__25919_26789 = G__26806;
chunk__25920_26790 = G__26807;
count__25921_26791 = G__26808;
i__25922_26792 = G__26809;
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
var seq__25923 = cljs.core.seq(params);
var chunk__25924 = null;
var count__25925 = (0);
var i__25926 = (0);
while(true){
if((i__25926 < count__25925)){
var param = chunk__25924.cljs$core$IIndexed$_nth$arity$2(null,i__25926);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26819 = seq__25923;
var G__26820 = chunk__25924;
var G__26821 = count__25925;
var G__26822 = (i__25926 + (1));
seq__25923 = G__26819;
chunk__25924 = G__26820;
count__25925 = G__26821;
i__25926 = G__26822;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25923);
if(temp__5825__auto__){
var seq__25923__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25923__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25923__$1);
var G__26823 = cljs.core.chunk_rest(seq__25923__$1);
var G__26824 = c__5694__auto__;
var G__26825 = cljs.core.count(c__5694__auto__);
var G__26826 = (0);
seq__25923 = G__26823;
chunk__25924 = G__26824;
count__25925 = G__26825;
i__25926 = G__26826;
continue;
} else {
var param = cljs.core.first(seq__25923__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26827 = cljs.core.next(seq__25923__$1);
var G__26828 = null;
var G__26829 = (0);
var G__26830 = (0);
seq__25923 = G__26827;
chunk__25924 = G__26828;
count__25925 = G__26829;
i__25926 = G__26830;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__25930){
var map__25931 = p__25930;
var map__25931__$1 = cljs.core.__destructure_map(map__25931);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25931__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__25932){
var map__25933 = p__25932;
var map__25933__$1 = cljs.core.__destructure_map(map__25933);
var f = map__25933__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25933__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26831__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26832 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26831__$1);
var delegate_name_26833 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26832)+"__delegate");
var async_26834 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26833," = ",(cljs.core.truth_(async_26834)?"async ":null),"function (");

var seq__25941_26835 = cljs.core.seq(params);
var chunk__25942_26836 = null;
var count__25943_26837 = (0);
var i__25944_26838 = (0);
while(true){
if((i__25944_26838 < count__25943_26837)){
var param_26839 = chunk__25942_26836.cljs$core$IIndexed$_nth$arity$2(null,i__25944_26838);
cljs.compiler.emit(param_26839);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26839,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26840 = seq__25941_26835;
var G__26841 = chunk__25942_26836;
var G__26842 = count__25943_26837;
var G__26843 = (i__25944_26838 + (1));
seq__25941_26835 = G__26840;
chunk__25942_26836 = G__26841;
count__25943_26837 = G__26842;
i__25944_26838 = G__26843;
continue;
} else {
var temp__5825__auto___26844 = cljs.core.seq(seq__25941_26835);
if(temp__5825__auto___26844){
var seq__25941_26845__$1 = temp__5825__auto___26844;
if(cljs.core.chunked_seq_QMARK_(seq__25941_26845__$1)){
var c__5694__auto___26846 = cljs.core.chunk_first(seq__25941_26845__$1);
var G__26848 = cljs.core.chunk_rest(seq__25941_26845__$1);
var G__26849 = c__5694__auto___26846;
var G__26850 = cljs.core.count(c__5694__auto___26846);
var G__26851 = (0);
seq__25941_26835 = G__26848;
chunk__25942_26836 = G__26849;
count__25943_26837 = G__26850;
i__25944_26838 = G__26851;
continue;
} else {
var param_26852 = cljs.core.first(seq__25941_26845__$1);
cljs.compiler.emit(param_26852);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26852,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26853 = cljs.core.next(seq__25941_26845__$1);
var G__26854 = null;
var G__26855 = (0);
var G__26856 = (0);
seq__25941_26835 = G__26853;
chunk__25942_26836 = G__26854;
count__25943_26837 = G__26855;
i__25944_26838 = G__26856;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26832," = ",(cljs.core.truth_(async_26834)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26857 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26857,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26833,".call(this,");

var seq__25961_26858 = cljs.core.seq(params);
var chunk__25962_26859 = null;
var count__25963_26860 = (0);
var i__25964_26861 = (0);
while(true){
if((i__25964_26861 < count__25963_26860)){
var param_26862 = chunk__25962_26859.cljs$core$IIndexed$_nth$arity$2(null,i__25964_26861);
cljs.compiler.emit(param_26862);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26862,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26863 = seq__25961_26858;
var G__26864 = chunk__25962_26859;
var G__26865 = count__25963_26860;
var G__26866 = (i__25964_26861 + (1));
seq__25961_26858 = G__26863;
chunk__25962_26859 = G__26864;
count__25963_26860 = G__26865;
i__25964_26861 = G__26866;
continue;
} else {
var temp__5825__auto___26867 = cljs.core.seq(seq__25961_26858);
if(temp__5825__auto___26867){
var seq__25961_26868__$1 = temp__5825__auto___26867;
if(cljs.core.chunked_seq_QMARK_(seq__25961_26868__$1)){
var c__5694__auto___26869 = cljs.core.chunk_first(seq__25961_26868__$1);
var G__26870 = cljs.core.chunk_rest(seq__25961_26868__$1);
var G__26871 = c__5694__auto___26869;
var G__26872 = cljs.core.count(c__5694__auto___26869);
var G__26873 = (0);
seq__25961_26858 = G__26870;
chunk__25962_26859 = G__26871;
count__25963_26860 = G__26872;
i__25964_26861 = G__26873;
continue;
} else {
var param_26874 = cljs.core.first(seq__25961_26868__$1);
cljs.compiler.emit(param_26874);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26874,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26875 = cljs.core.next(seq__25961_26868__$1);
var G__26876 = null;
var G__26877 = (0);
var G__26878 = (0);
seq__25961_26858 = G__26875;
chunk__25962_26859 = G__26876;
count__25963_26860 = G__26877;
i__25964_26861 = G__26878;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26832,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26832,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26831__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26832,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26833,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26832,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__25968){
var map__25969 = p__25968;
var map__25969__$1 = cljs.core.__destructure_map(map__25969);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25969__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__25965_SHARP_){
var and__5160__auto__ = p1__25965_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__25965_SHARP_));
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
var name_26881__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26882 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26881__$1);
var maxparams_26883 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26884 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26882)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26885 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__25966_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__25966_SHARP_)));
}),cljs.core.seq(mmap_26884));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26882," = null;");

var seq__25970_26886 = cljs.core.seq(ms_26885);
var chunk__25971_26887 = null;
var count__25972_26888 = (0);
var i__25973_26889 = (0);
while(true){
if((i__25973_26889 < count__25972_26888)){
var vec__25981_26890 = chunk__25971_26887.cljs$core$IIndexed$_nth$arity$2(null,i__25973_26889);
var n_26891 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25981_26890,(0),null);
var meth_26892 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25981_26890,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26891," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26892))){
cljs.compiler.emit_variadic_fn_method(meth_26892);
} else {
cljs.compiler.emit_fn_method(meth_26892);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26893 = seq__25970_26886;
var G__26894 = chunk__25971_26887;
var G__26895 = count__25972_26888;
var G__26896 = (i__25973_26889 + (1));
seq__25970_26886 = G__26893;
chunk__25971_26887 = G__26894;
count__25972_26888 = G__26895;
i__25973_26889 = G__26896;
continue;
} else {
var temp__5825__auto___26897 = cljs.core.seq(seq__25970_26886);
if(temp__5825__auto___26897){
var seq__25970_26911__$1 = temp__5825__auto___26897;
if(cljs.core.chunked_seq_QMARK_(seq__25970_26911__$1)){
var c__5694__auto___26912 = cljs.core.chunk_first(seq__25970_26911__$1);
var G__26913 = cljs.core.chunk_rest(seq__25970_26911__$1);
var G__26914 = c__5694__auto___26912;
var G__26915 = cljs.core.count(c__5694__auto___26912);
var G__26916 = (0);
seq__25970_26886 = G__26913;
chunk__25971_26887 = G__26914;
count__25972_26888 = G__26915;
i__25973_26889 = G__26916;
continue;
} else {
var vec__25984_26917 = cljs.core.first(seq__25970_26911__$1);
var n_26918 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25984_26917,(0),null);
var meth_26919 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25984_26917,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26918," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26919))){
cljs.compiler.emit_variadic_fn_method(meth_26919);
} else {
cljs.compiler.emit_fn_method(meth_26919);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26920 = cljs.core.next(seq__25970_26911__$1);
var G__26921 = null;
var G__26922 = (0);
var G__26923 = (0);
seq__25970_26886 = G__26920;
chunk__25971_26887 = G__26921;
count__25972_26888 = G__26922;
i__25973_26889 = G__26923;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26882," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26883),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26883)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26883));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__25987_26924 = cljs.core.seq(ms_26885);
var chunk__25988_26925 = null;
var count__25989_26926 = (0);
var i__25990_26927 = (0);
while(true){
if((i__25990_26927 < count__25989_26926)){
var vec__26001_26928 = chunk__25988_26925.cljs$core$IIndexed$_nth$arity$2(null,i__25990_26927);
var n_26929 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26001_26928,(0),null);
var meth_26930 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26001_26928,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26930))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26931 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26931," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26932 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26931," = new cljs.core.IndexedSeq(",a_26932,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26929,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26883)),(((cljs.core.count(maxparams_26883) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26931,");"], 0));
} else {
var pcnt_26933 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26930));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26933,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26929,".call(this",(((pcnt_26933 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26933,maxparams_26883)),null,(1),null)),(2),null))),");");
}


var G__26934 = seq__25987_26924;
var G__26935 = chunk__25988_26925;
var G__26936 = count__25989_26926;
var G__26937 = (i__25990_26927 + (1));
seq__25987_26924 = G__26934;
chunk__25988_26925 = G__26935;
count__25989_26926 = G__26936;
i__25990_26927 = G__26937;
continue;
} else {
var temp__5825__auto___26938 = cljs.core.seq(seq__25987_26924);
if(temp__5825__auto___26938){
var seq__25987_26940__$1 = temp__5825__auto___26938;
if(cljs.core.chunked_seq_QMARK_(seq__25987_26940__$1)){
var c__5694__auto___26941 = cljs.core.chunk_first(seq__25987_26940__$1);
var G__26942 = cljs.core.chunk_rest(seq__25987_26940__$1);
var G__26943 = c__5694__auto___26941;
var G__26944 = cljs.core.count(c__5694__auto___26941);
var G__26945 = (0);
seq__25987_26924 = G__26942;
chunk__25988_26925 = G__26943;
count__25989_26926 = G__26944;
i__25990_26927 = G__26945;
continue;
} else {
var vec__26004_26946 = cljs.core.first(seq__25987_26940__$1);
var n_26947 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26004_26946,(0),null);
var meth_26948 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26004_26946,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26948))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26949 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26949," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26950 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26949," = new cljs.core.IndexedSeq(",a_26950,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26947,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26883)),(((cljs.core.count(maxparams_26883) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26949,");"], 0));
} else {
var pcnt_26957 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26948));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26957,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26947,".call(this",(((pcnt_26957 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26957,maxparams_26883)),null,(1),null)),(2),null))),");");
}


var G__26958 = cljs.core.next(seq__25987_26940__$1);
var G__26959 = null;
var G__26960 = (0);
var G__26961 = (0);
seq__25987_26924 = G__26958;
chunk__25988_26925 = G__26959;
count__25989_26926 = G__26960;
i__25990_26927 = G__26961;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26962 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26885)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26962,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26882,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26882,".cljs$lang$applyTo = ",cljs.core.some((function (p1__25967_SHARP_){
var vec__26007 = p1__25967_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26007,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26007,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26885),".cljs$lang$applyTo;");
} else {
}

var seq__26010_26963 = cljs.core.seq(ms_26885);
var chunk__26011_26964 = null;
var count__26012_26965 = (0);
var i__26013_26966 = (0);
while(true){
if((i__26013_26966 < count__26012_26965)){
var vec__26020_26969 = chunk__26011_26964.cljs$core$IIndexed$_nth$arity$2(null,i__26013_26966);
var n_26970 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26020_26969,(0),null);
var meth_26971 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26020_26969,(1),null);
var c_26972 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26971));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26971))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26882,".cljs$core$IFn$_invoke$arity$variadic = ",n_26970,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26882,".cljs$core$IFn$_invoke$arity$",c_26972," = ",n_26970,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26973 = seq__26010_26963;
var G__26974 = chunk__26011_26964;
var G__26975 = count__26012_26965;
var G__26976 = (i__26013_26966 + (1));
seq__26010_26963 = G__26973;
chunk__26011_26964 = G__26974;
count__26012_26965 = G__26975;
i__26013_26966 = G__26976;
continue;
} else {
var temp__5825__auto___26978 = cljs.core.seq(seq__26010_26963);
if(temp__5825__auto___26978){
var seq__26010_26979__$1 = temp__5825__auto___26978;
if(cljs.core.chunked_seq_QMARK_(seq__26010_26979__$1)){
var c__5694__auto___26980 = cljs.core.chunk_first(seq__26010_26979__$1);
var G__26981 = cljs.core.chunk_rest(seq__26010_26979__$1);
var G__26982 = c__5694__auto___26980;
var G__26983 = cljs.core.count(c__5694__auto___26980);
var G__26984 = (0);
seq__26010_26963 = G__26981;
chunk__26011_26964 = G__26982;
count__26012_26965 = G__26983;
i__26013_26966 = G__26984;
continue;
} else {
var vec__26023_26985 = cljs.core.first(seq__26010_26979__$1);
var n_26986 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26023_26985,(0),null);
var meth_26987 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26023_26985,(1),null);
var c_26988 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26987));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26987))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26882,".cljs$core$IFn$_invoke$arity$variadic = ",n_26986,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26882,".cljs$core$IFn$_invoke$arity$",c_26988," = ",n_26986,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26989 = cljs.core.next(seq__26010_26979__$1);
var G__26990 = null;
var G__26991 = (0);
var G__26992 = (0);
seq__26010_26963 = G__26989;
chunk__26011_26964 = G__26990;
count__26012_26965 = G__26991;
i__26013_26966 = G__26992;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26882,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26026){
var map__26027 = p__26026;
var map__26027__$1 = cljs.core.__destructure_map(map__26027);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26027__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26027__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26027__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26028_26999 = cljs.core.seq(statements);
var chunk__26029_27000 = null;
var count__26030_27001 = (0);
var i__26031_27002 = (0);
while(true){
if((i__26031_27002 < count__26030_27001)){
var s_27003 = chunk__26029_27000.cljs$core$IIndexed$_nth$arity$2(null,i__26031_27002);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_27003);


var G__27004 = seq__26028_26999;
var G__27005 = chunk__26029_27000;
var G__27006 = count__26030_27001;
var G__27007 = (i__26031_27002 + (1));
seq__26028_26999 = G__27004;
chunk__26029_27000 = G__27005;
count__26030_27001 = G__27006;
i__26031_27002 = G__27007;
continue;
} else {
var temp__5825__auto___27008 = cljs.core.seq(seq__26028_26999);
if(temp__5825__auto___27008){
var seq__26028_27009__$1 = temp__5825__auto___27008;
if(cljs.core.chunked_seq_QMARK_(seq__26028_27009__$1)){
var c__5694__auto___27010 = cljs.core.chunk_first(seq__26028_27009__$1);
var G__27011 = cljs.core.chunk_rest(seq__26028_27009__$1);
var G__27012 = c__5694__auto___27010;
var G__27013 = cljs.core.count(c__5694__auto___27010);
var G__27014 = (0);
seq__26028_26999 = G__27011;
chunk__26029_27000 = G__27012;
count__26030_27001 = G__27013;
i__26031_27002 = G__27014;
continue;
} else {
var s_27015 = cljs.core.first(seq__26028_27009__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_27015);


var G__27016 = cljs.core.next(seq__26028_27009__$1);
var G__27017 = null;
var G__27018 = (0);
var G__27019 = (0);
seq__26028_26999 = G__27016;
chunk__26029_27000 = G__27017;
count__26030_27001 = G__27018;
i__26031_27002 = G__27019;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26032){
var map__26033 = p__26032;
var map__26033__$1 = cljs.core.__destructure_map(map__26033);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26033__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26034,is_loop){
var map__26035 = p__26034;
var map__26035__$1 = cljs.core.__destructure_map(map__26035);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26035__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26036_27020 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26037_27021 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26037_27021);

try{var seq__26038_27026 = cljs.core.seq(bindings);
var chunk__26039_27027 = null;
var count__26040_27028 = (0);
var i__26041_27029 = (0);
while(true){
if((i__26041_27029 < count__26040_27028)){
var map__26044_27030 = chunk__26039_27027.cljs$core$IIndexed$_nth$arity$2(null,i__26041_27029);
var map__26044_27031__$1 = cljs.core.__destructure_map(map__26044_27030);
var binding_27032 = map__26044_27031__$1;
var init_27033 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26044_27031__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_27032);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_27033,";");


var G__27034 = seq__26038_27026;
var G__27035 = chunk__26039_27027;
var G__27036 = count__26040_27028;
var G__27037 = (i__26041_27029 + (1));
seq__26038_27026 = G__27034;
chunk__26039_27027 = G__27035;
count__26040_27028 = G__27036;
i__26041_27029 = G__27037;
continue;
} else {
var temp__5825__auto___27038 = cljs.core.seq(seq__26038_27026);
if(temp__5825__auto___27038){
var seq__26038_27039__$1 = temp__5825__auto___27038;
if(cljs.core.chunked_seq_QMARK_(seq__26038_27039__$1)){
var c__5694__auto___27040 = cljs.core.chunk_first(seq__26038_27039__$1);
var G__27041 = cljs.core.chunk_rest(seq__26038_27039__$1);
var G__27042 = c__5694__auto___27040;
var G__27043 = cljs.core.count(c__5694__auto___27040);
var G__27044 = (0);
seq__26038_27026 = G__27041;
chunk__26039_27027 = G__27042;
count__26040_27028 = G__27043;
i__26041_27029 = G__27044;
continue;
} else {
var map__26045_27045 = cljs.core.first(seq__26038_27039__$1);
var map__26045_27046__$1 = cljs.core.__destructure_map(map__26045_27045);
var binding_27047 = map__26045_27046__$1;
var init_27048 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26045_27046__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_27047);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_27048,";");


var G__27049 = cljs.core.next(seq__26038_27039__$1);
var G__27050 = null;
var G__27051 = (0);
var G__27052 = (0);
seq__26038_27026 = G__27049;
chunk__26039_27027 = G__27050;
count__26040_27028 = G__27051;
i__26041_27029 = G__27052;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26036_27020);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26046){
var map__26047 = p__26046;
var map__26047__$1 = cljs.core.__destructure_map(map__26047);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26047__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___27053 = cljs.core.count(exprs);
var i_27054 = (0);
while(true){
if((i_27054 < n__5762__auto___27053)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27054) : temps.call(null,i_27054))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_27054) : exprs.call(null,i_27054)),";");

var G__27055 = (i_27054 + (1));
i_27054 = G__27055;
continue;
} else {
}
break;
}

var n__5762__auto___27056 = cljs.core.count(exprs);
var i_27057 = (0);
while(true){
if((i_27057 < n__5762__auto___27056)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_27057) : params.call(null,i_27057)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27057) : temps.call(null,i_27057)),";");

var G__27058 = (i_27057 + (1));
i_27057 = G__27058;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26048){
var map__26049 = p__26048;
var map__26049__$1 = cljs.core.__destructure_map(map__26049);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26049__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26050_27059 = cljs.core.seq(bindings);
var chunk__26051_27060 = null;
var count__26052_27061 = (0);
var i__26053_27062 = (0);
while(true){
if((i__26053_27062 < count__26052_27061)){
var map__26056_27063 = chunk__26051_27060.cljs$core$IIndexed$_nth$arity$2(null,i__26053_27062);
var map__26056_27064__$1 = cljs.core.__destructure_map(map__26056_27063);
var binding_27065 = map__26056_27064__$1;
var init_27066 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26056_27064__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27065)," = ",init_27066,";");


var G__27067 = seq__26050_27059;
var G__27068 = chunk__26051_27060;
var G__27069 = count__26052_27061;
var G__27070 = (i__26053_27062 + (1));
seq__26050_27059 = G__27067;
chunk__26051_27060 = G__27068;
count__26052_27061 = G__27069;
i__26053_27062 = G__27070;
continue;
} else {
var temp__5825__auto___27071 = cljs.core.seq(seq__26050_27059);
if(temp__5825__auto___27071){
var seq__26050_27072__$1 = temp__5825__auto___27071;
if(cljs.core.chunked_seq_QMARK_(seq__26050_27072__$1)){
var c__5694__auto___27073 = cljs.core.chunk_first(seq__26050_27072__$1);
var G__27074 = cljs.core.chunk_rest(seq__26050_27072__$1);
var G__27075 = c__5694__auto___27073;
var G__27076 = cljs.core.count(c__5694__auto___27073);
var G__27077 = (0);
seq__26050_27059 = G__27074;
chunk__26051_27060 = G__27075;
count__26052_27061 = G__27076;
i__26053_27062 = G__27077;
continue;
} else {
var map__26057_27078 = cljs.core.first(seq__26050_27072__$1);
var map__26057_27079__$1 = cljs.core.__destructure_map(map__26057_27078);
var binding_27080 = map__26057_27079__$1;
var init_27081 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26057_27079__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27080)," = ",init_27081,";");


var G__27090 = cljs.core.next(seq__26050_27072__$1);
var G__27091 = null;
var G__27092 = (0);
var G__27093 = (0);
seq__26050_27059 = G__27090;
chunk__26051_27060 = G__27091;
count__26052_27061 = G__27092;
i__26053_27062 = G__27093;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26060){
var map__26061 = p__26060;
var map__26061__$1 = cljs.core.__destructure_map(map__26061);
var expr = map__26061__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26061__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26073 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26073.cljs$core$IFn$_invoke$arity$1 ? fexpr__26073.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26073.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26074 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26074.cljs$core$IFn$_invoke$arity$1 ? fexpr__26074.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26074.call(null,first_arg_tag));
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
var vec__26064 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26058_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26058_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26059_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26059_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26064,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26064,(1),null);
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
var pimpl_27103 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27103,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27104 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27104,args)),(((mfa_27104 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27104,args)),"], 0))"], 0));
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
var G__26077 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__26076 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__26076.cljs$core$IFn$_invoke$arity$1 ? fexpr__26076.cljs$core$IFn$_invoke$arity$1(G__26077) : fexpr__26076.call(null,G__26077));
} else {
return and__5160__auto__;
}
})())){
var fprop_27105 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27105," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27105,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27105," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27105,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__26079){
var map__26080 = p__26079;
var map__26080__$1 = cljs.core.__destructure_map(map__26080);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26080__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26080__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26080__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__26085){
var map__26086 = p__26085;
var map__26086__$1 = cljs.core.__destructure_map(map__26086);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__26087){
var map__26088 = p__26087;
var map__26088__$1 = cljs.core.__destructure_map(map__26088);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26088__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26088__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26088__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26089_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__26089_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__26092 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26092,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26092,(1),null);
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
var map__26095 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__26095__$1 = cljs.core.__destructure_map(map__26095);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26095__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__26096 = options;
var map__26096__$1 = cljs.core.__destructure_map(map__26096);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26096__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26096__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26096__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__26097 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__26103 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__26103__$1 = cljs.core.__destructure_map(map__26103);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26103__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26103__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26097,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26097,(1),null);
var vec__26100 = (function (){var map__26104 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__26104__$1 = cljs.core.__destructure_map(map__26104);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26104__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26104__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26100,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26100,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__26105_27110 = cljs.core.seq(libs_to_load__$1);
var chunk__26106_27111 = null;
var count__26107_27112 = (0);
var i__26108_27113 = (0);
while(true){
if((i__26108_27113 < count__26107_27112)){
var lib_27114 = chunk__26106_27111.cljs$core$IIndexed$_nth$arity$2(null,i__26108_27113);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27114)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27114),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27114),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27114),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27114),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27114,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27114),"');");
}

}
}
}


var G__27123 = seq__26105_27110;
var G__27124 = chunk__26106_27111;
var G__27125 = count__26107_27112;
var G__27126 = (i__26108_27113 + (1));
seq__26105_27110 = G__27123;
chunk__26106_27111 = G__27124;
count__26107_27112 = G__27125;
i__26108_27113 = G__27126;
continue;
} else {
var temp__5825__auto___27127 = cljs.core.seq(seq__26105_27110);
if(temp__5825__auto___27127){
var seq__26105_27128__$1 = temp__5825__auto___27127;
if(cljs.core.chunked_seq_QMARK_(seq__26105_27128__$1)){
var c__5694__auto___27129 = cljs.core.chunk_first(seq__26105_27128__$1);
var G__27130 = cljs.core.chunk_rest(seq__26105_27128__$1);
var G__27131 = c__5694__auto___27129;
var G__27132 = cljs.core.count(c__5694__auto___27129);
var G__27133 = (0);
seq__26105_27110 = G__27130;
chunk__26106_27111 = G__27131;
count__26107_27112 = G__27132;
i__26108_27113 = G__27133;
continue;
} else {
var lib_27134 = cljs.core.first(seq__26105_27128__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27134)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27134),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27134),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27134),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27134),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27134,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27134),"');");
}

}
}
}


var G__27139 = cljs.core.next(seq__26105_27128__$1);
var G__27140 = null;
var G__27141 = (0);
var G__27142 = (0);
seq__26105_27110 = G__27139;
chunk__26106_27111 = G__27140;
count__26107_27112 = G__27141;
i__26108_27113 = G__27142;
continue;
}
} else {
}
}
break;
}

var seq__26109_27143 = cljs.core.seq(node_libs);
var chunk__26110_27144 = null;
var count__26111_27145 = (0);
var i__26112_27146 = (0);
while(true){
if((i__26112_27146 < count__26111_27145)){
var lib_27147 = chunk__26110_27144.cljs$core$IIndexed$_nth$arity$2(null,i__26112_27146);
var vec__26119_27148 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27147);
var lib_SINGLEQUOTE__27149 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26119_27148,(0),null);
var sublib_27150 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26119_27148,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27147)," = require('",lib_SINGLEQUOTE__27149,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27150),";"], 0));


var G__27151 = seq__26109_27143;
var G__27152 = chunk__26110_27144;
var G__27153 = count__26111_27145;
var G__27154 = (i__26112_27146 + (1));
seq__26109_27143 = G__27151;
chunk__26110_27144 = G__27152;
count__26111_27145 = G__27153;
i__26112_27146 = G__27154;
continue;
} else {
var temp__5825__auto___27155 = cljs.core.seq(seq__26109_27143);
if(temp__5825__auto___27155){
var seq__26109_27156__$1 = temp__5825__auto___27155;
if(cljs.core.chunked_seq_QMARK_(seq__26109_27156__$1)){
var c__5694__auto___27157 = cljs.core.chunk_first(seq__26109_27156__$1);
var G__27158 = cljs.core.chunk_rest(seq__26109_27156__$1);
var G__27159 = c__5694__auto___27157;
var G__27160 = cljs.core.count(c__5694__auto___27157);
var G__27161 = (0);
seq__26109_27143 = G__27158;
chunk__26110_27144 = G__27159;
count__26111_27145 = G__27160;
i__26112_27146 = G__27161;
continue;
} else {
var lib_27162 = cljs.core.first(seq__26109_27156__$1);
var vec__26125_27163 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27162);
var lib_SINGLEQUOTE__27164 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26125_27163,(0),null);
var sublib_27165 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26125_27163,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27162)," = require('",lib_SINGLEQUOTE__27164,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27165),";"], 0));


var G__27166 = cljs.core.next(seq__26109_27156__$1);
var G__27167 = null;
var G__27168 = (0);
var G__27169 = (0);
seq__26109_27143 = G__27166;
chunk__26110_27144 = G__27167;
count__26111_27145 = G__27168;
i__26112_27146 = G__27169;
continue;
}
} else {
}
}
break;
}

var seq__26128_27170 = cljs.core.seq(goog_modules);
var chunk__26129_27171 = null;
var count__26130_27172 = (0);
var i__26131_27173 = (0);
while(true){
if((i__26131_27173 < count__26130_27172)){
var lib_27174 = chunk__26129_27171.cljs$core$IIndexed$_nth$arity$2(null,i__26131_27173);
var vec__26138_27175 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27174);
var lib_SINGLEQUOTE__27176 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26138_27175,(0),null);
var sublib_27177 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26138_27175,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27176,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27174)," = goog.module.get('",lib_SINGLEQUOTE__27176,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27177),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27178 = seq__26128_27170;
var G__27179 = chunk__26129_27171;
var G__27180 = count__26130_27172;
var G__27181 = (i__26131_27173 + (1));
seq__26128_27170 = G__27178;
chunk__26129_27171 = G__27179;
count__26130_27172 = G__27180;
i__26131_27173 = G__27181;
continue;
} else {
var temp__5825__auto___27182 = cljs.core.seq(seq__26128_27170);
if(temp__5825__auto___27182){
var seq__26128_27183__$1 = temp__5825__auto___27182;
if(cljs.core.chunked_seq_QMARK_(seq__26128_27183__$1)){
var c__5694__auto___27184 = cljs.core.chunk_first(seq__26128_27183__$1);
var G__27189 = cljs.core.chunk_rest(seq__26128_27183__$1);
var G__27190 = c__5694__auto___27184;
var G__27191 = cljs.core.count(c__5694__auto___27184);
var G__27192 = (0);
seq__26128_27170 = G__27189;
chunk__26129_27171 = G__27190;
count__26130_27172 = G__27191;
i__26131_27173 = G__27192;
continue;
} else {
var lib_27193 = cljs.core.first(seq__26128_27183__$1);
var vec__26141_27194 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27193);
var lib_SINGLEQUOTE__27195 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26141_27194,(0),null);
var sublib_27196 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26141_27194,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27195,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27193)," = goog.module.get('",lib_SINGLEQUOTE__27195,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27196),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27197 = cljs.core.next(seq__26128_27183__$1);
var G__27198 = null;
var G__27199 = (0);
var G__27200 = (0);
seq__26128_27170 = G__27197;
chunk__26129_27171 = G__27198;
count__26130_27172 = G__27199;
i__26131_27173 = G__27200;
continue;
}
} else {
}
}
break;
}

var seq__26144_27201 = cljs.core.seq(global_exports_libs);
var chunk__26145_27202 = null;
var count__26146_27203 = (0);
var i__26147_27204 = (0);
while(true){
if((i__26147_27204 < count__26146_27203)){
var lib_27205 = chunk__26145_27202.cljs$core$IIndexed$_nth$arity$2(null,i__26147_27204);
var map__26150_27206 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27205))));
var map__26150_27207__$1 = cljs.core.__destructure_map(map__26150_27206);
var global_exports_27208 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26150_27207__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27208,lib_27205,options);


var G__27209 = seq__26144_27201;
var G__27210 = chunk__26145_27202;
var G__27211 = count__26146_27203;
var G__27212 = (i__26147_27204 + (1));
seq__26144_27201 = G__27209;
chunk__26145_27202 = G__27210;
count__26146_27203 = G__27211;
i__26147_27204 = G__27212;
continue;
} else {
var temp__5825__auto___27213 = cljs.core.seq(seq__26144_27201);
if(temp__5825__auto___27213){
var seq__26144_27214__$1 = temp__5825__auto___27213;
if(cljs.core.chunked_seq_QMARK_(seq__26144_27214__$1)){
var c__5694__auto___27215 = cljs.core.chunk_first(seq__26144_27214__$1);
var G__27216 = cljs.core.chunk_rest(seq__26144_27214__$1);
var G__27217 = c__5694__auto___27215;
var G__27218 = cljs.core.count(c__5694__auto___27215);
var G__27219 = (0);
seq__26144_27201 = G__27216;
chunk__26145_27202 = G__27217;
count__26146_27203 = G__27218;
i__26147_27204 = G__27219;
continue;
} else {
var lib_27220 = cljs.core.first(seq__26144_27214__$1);
var map__26151_27221 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27220))));
var map__26151_27222__$1 = cljs.core.__destructure_map(map__26151_27221);
var global_exports_27223 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26151_27222__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27223,lib_27220,options);


var G__27224 = cljs.core.next(seq__26144_27214__$1);
var G__27225 = null;
var G__27226 = (0);
var G__27227 = (0);
seq__26144_27201 = G__27224;
chunk__26145_27202 = G__27225;
count__26146_27203 = G__27226;
i__26147_27204 = G__27227;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26152){
var map__26153 = p__26152;
var map__26153__$1 = cljs.core.__destructure_map(map__26153);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26153__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26154){
var map__26155 = p__26154;
var map__26155__$1 = cljs.core.__destructure_map(map__26155);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26155__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26156){
var map__26157 = p__26156;
var map__26157__$1 = cljs.core.__destructure_map(map__26157);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26157__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26157__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26157__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26157__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26157__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26161_27233 = cljs.core.seq(protocols);
var chunk__26162_27234 = null;
var count__26163_27235 = (0);
var i__26164_27236 = (0);
while(true){
if((i__26164_27236 < count__26163_27235)){
var protocol_27237 = chunk__26162_27234.cljs$core$IIndexed$_nth$arity$2(null,i__26164_27236);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27237))),"}");


var G__27238 = seq__26161_27233;
var G__27239 = chunk__26162_27234;
var G__27240 = count__26163_27235;
var G__27241 = (i__26164_27236 + (1));
seq__26161_27233 = G__27238;
chunk__26162_27234 = G__27239;
count__26163_27235 = G__27240;
i__26164_27236 = G__27241;
continue;
} else {
var temp__5825__auto___27242 = cljs.core.seq(seq__26161_27233);
if(temp__5825__auto___27242){
var seq__26161_27243__$1 = temp__5825__auto___27242;
if(cljs.core.chunked_seq_QMARK_(seq__26161_27243__$1)){
var c__5694__auto___27244 = cljs.core.chunk_first(seq__26161_27243__$1);
var G__27245 = cljs.core.chunk_rest(seq__26161_27243__$1);
var G__27246 = c__5694__auto___27244;
var G__27247 = cljs.core.count(c__5694__auto___27244);
var G__27248 = (0);
seq__26161_27233 = G__27245;
chunk__26162_27234 = G__27246;
count__26163_27235 = G__27247;
i__26164_27236 = G__27248;
continue;
} else {
var protocol_27249 = cljs.core.first(seq__26161_27243__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27249))),"}");


var G__27250 = cljs.core.next(seq__26161_27243__$1);
var G__27251 = null;
var G__27252 = (0);
var G__27253 = (0);
seq__26161_27233 = G__27250;
chunk__26162_27234 = G__27251;
count__26163_27235 = G__27252;
i__26164_27236 = G__27253;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26165_27254 = cljs.core.seq(fields__$1);
var chunk__26166_27255 = null;
var count__26167_27256 = (0);
var i__26168_27257 = (0);
while(true){
if((i__26168_27257 < count__26167_27256)){
var fld_27258 = chunk__26166_27255.cljs$core$IIndexed$_nth$arity$2(null,i__26168_27257);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27258," = ",fld_27258,";");


var G__27259 = seq__26165_27254;
var G__27260 = chunk__26166_27255;
var G__27261 = count__26167_27256;
var G__27262 = (i__26168_27257 + (1));
seq__26165_27254 = G__27259;
chunk__26166_27255 = G__27260;
count__26167_27256 = G__27261;
i__26168_27257 = G__27262;
continue;
} else {
var temp__5825__auto___27263 = cljs.core.seq(seq__26165_27254);
if(temp__5825__auto___27263){
var seq__26165_27264__$1 = temp__5825__auto___27263;
if(cljs.core.chunked_seq_QMARK_(seq__26165_27264__$1)){
var c__5694__auto___27265 = cljs.core.chunk_first(seq__26165_27264__$1);
var G__27266 = cljs.core.chunk_rest(seq__26165_27264__$1);
var G__27267 = c__5694__auto___27265;
var G__27268 = cljs.core.count(c__5694__auto___27265);
var G__27269 = (0);
seq__26165_27254 = G__27266;
chunk__26166_27255 = G__27267;
count__26167_27256 = G__27268;
i__26168_27257 = G__27269;
continue;
} else {
var fld_27270 = cljs.core.first(seq__26165_27264__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27270," = ",fld_27270,";");


var G__27271 = cljs.core.next(seq__26165_27264__$1);
var G__27272 = null;
var G__27273 = (0);
var G__27274 = (0);
seq__26165_27254 = G__27271;
chunk__26166_27255 = G__27272;
count__26167_27256 = G__27273;
i__26168_27257 = G__27274;
continue;
}
} else {
}
}
break;
}

var seq__26173_27275 = cljs.core.seq(pmasks);
var chunk__26174_27276 = null;
var count__26175_27277 = (0);
var i__26176_27278 = (0);
while(true){
if((i__26176_27278 < count__26175_27277)){
var vec__26183_27279 = chunk__26174_27276.cljs$core$IIndexed$_nth$arity$2(null,i__26176_27278);
var pno_27280 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26183_27279,(0),null);
var pmask_27281 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26183_27279,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27280,"$ = ",pmask_27281,";");


var G__27282 = seq__26173_27275;
var G__27283 = chunk__26174_27276;
var G__27284 = count__26175_27277;
var G__27285 = (i__26176_27278 + (1));
seq__26173_27275 = G__27282;
chunk__26174_27276 = G__27283;
count__26175_27277 = G__27284;
i__26176_27278 = G__27285;
continue;
} else {
var temp__5825__auto___27287 = cljs.core.seq(seq__26173_27275);
if(temp__5825__auto___27287){
var seq__26173_27288__$1 = temp__5825__auto___27287;
if(cljs.core.chunked_seq_QMARK_(seq__26173_27288__$1)){
var c__5694__auto___27289 = cljs.core.chunk_first(seq__26173_27288__$1);
var G__27290 = cljs.core.chunk_rest(seq__26173_27288__$1);
var G__27291 = c__5694__auto___27289;
var G__27292 = cljs.core.count(c__5694__auto___27289);
var G__27293 = (0);
seq__26173_27275 = G__27290;
chunk__26174_27276 = G__27291;
count__26175_27277 = G__27292;
i__26176_27278 = G__27293;
continue;
} else {
var vec__26186_27294 = cljs.core.first(seq__26173_27288__$1);
var pno_27295 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26186_27294,(0),null);
var pmask_27296 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26186_27294,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27295,"$ = ",pmask_27296,";");


var G__27297 = cljs.core.next(seq__26173_27288__$1);
var G__27298 = null;
var G__27299 = (0);
var G__27300 = (0);
seq__26173_27275 = G__27297;
chunk__26174_27276 = G__27298;
count__26175_27277 = G__27299;
i__26176_27278 = G__27300;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26189){
var map__26190 = p__26189;
var map__26190__$1 = cljs.core.__destructure_map(map__26190);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26190__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26190__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26190__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26190__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26190__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26191_27301 = cljs.core.seq(protocols);
var chunk__26192_27302 = null;
var count__26193_27303 = (0);
var i__26194_27304 = (0);
while(true){
if((i__26194_27304 < count__26193_27303)){
var protocol_27305 = chunk__26192_27302.cljs$core$IIndexed$_nth$arity$2(null,i__26194_27304);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27305))),"}");


var G__27306 = seq__26191_27301;
var G__27307 = chunk__26192_27302;
var G__27308 = count__26193_27303;
var G__27309 = (i__26194_27304 + (1));
seq__26191_27301 = G__27306;
chunk__26192_27302 = G__27307;
count__26193_27303 = G__27308;
i__26194_27304 = G__27309;
continue;
} else {
var temp__5825__auto___27310 = cljs.core.seq(seq__26191_27301);
if(temp__5825__auto___27310){
var seq__26191_27311__$1 = temp__5825__auto___27310;
if(cljs.core.chunked_seq_QMARK_(seq__26191_27311__$1)){
var c__5694__auto___27312 = cljs.core.chunk_first(seq__26191_27311__$1);
var G__27313 = cljs.core.chunk_rest(seq__26191_27311__$1);
var G__27314 = c__5694__auto___27312;
var G__27315 = cljs.core.count(c__5694__auto___27312);
var G__27316 = (0);
seq__26191_27301 = G__27313;
chunk__26192_27302 = G__27314;
count__26193_27303 = G__27315;
i__26194_27304 = G__27316;
continue;
} else {
var protocol_27317 = cljs.core.first(seq__26191_27311__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27317))),"}");


var G__27318 = cljs.core.next(seq__26191_27311__$1);
var G__27319 = null;
var G__27320 = (0);
var G__27321 = (0);
seq__26191_27301 = G__27318;
chunk__26192_27302 = G__27319;
count__26193_27303 = G__27320;
i__26194_27304 = G__27321;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26201_27322 = cljs.core.seq(fields__$1);
var chunk__26202_27323 = null;
var count__26203_27324 = (0);
var i__26204_27325 = (0);
while(true){
if((i__26204_27325 < count__26203_27324)){
var fld_27326 = chunk__26202_27323.cljs$core$IIndexed$_nth$arity$2(null,i__26204_27325);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27326," = ",fld_27326,";");


var G__27327 = seq__26201_27322;
var G__27328 = chunk__26202_27323;
var G__27329 = count__26203_27324;
var G__27330 = (i__26204_27325 + (1));
seq__26201_27322 = G__27327;
chunk__26202_27323 = G__27328;
count__26203_27324 = G__27329;
i__26204_27325 = G__27330;
continue;
} else {
var temp__5825__auto___27331 = cljs.core.seq(seq__26201_27322);
if(temp__5825__auto___27331){
var seq__26201_27332__$1 = temp__5825__auto___27331;
if(cljs.core.chunked_seq_QMARK_(seq__26201_27332__$1)){
var c__5694__auto___27333 = cljs.core.chunk_first(seq__26201_27332__$1);
var G__27334 = cljs.core.chunk_rest(seq__26201_27332__$1);
var G__27335 = c__5694__auto___27333;
var G__27336 = cljs.core.count(c__5694__auto___27333);
var G__27337 = (0);
seq__26201_27322 = G__27334;
chunk__26202_27323 = G__27335;
count__26203_27324 = G__27336;
i__26204_27325 = G__27337;
continue;
} else {
var fld_27338 = cljs.core.first(seq__26201_27332__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27338," = ",fld_27338,";");


var G__27339 = cljs.core.next(seq__26201_27332__$1);
var G__27340 = null;
var G__27341 = (0);
var G__27342 = (0);
seq__26201_27322 = G__27339;
chunk__26202_27323 = G__27340;
count__26203_27324 = G__27341;
i__26204_27325 = G__27342;
continue;
}
} else {
}
}
break;
}

var seq__26223_27343 = cljs.core.seq(pmasks);
var chunk__26224_27344 = null;
var count__26225_27345 = (0);
var i__26226_27346 = (0);
while(true){
if((i__26226_27346 < count__26225_27345)){
var vec__26246_27347 = chunk__26224_27344.cljs$core$IIndexed$_nth$arity$2(null,i__26226_27346);
var pno_27348 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26246_27347,(0),null);
var pmask_27349 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26246_27347,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27348,"$ = ",pmask_27349,";");


var G__27353 = seq__26223_27343;
var G__27354 = chunk__26224_27344;
var G__27355 = count__26225_27345;
var G__27356 = (i__26226_27346 + (1));
seq__26223_27343 = G__27353;
chunk__26224_27344 = G__27354;
count__26225_27345 = G__27355;
i__26226_27346 = G__27356;
continue;
} else {
var temp__5825__auto___27357 = cljs.core.seq(seq__26223_27343);
if(temp__5825__auto___27357){
var seq__26223_27358__$1 = temp__5825__auto___27357;
if(cljs.core.chunked_seq_QMARK_(seq__26223_27358__$1)){
var c__5694__auto___27359 = cljs.core.chunk_first(seq__26223_27358__$1);
var G__27360 = cljs.core.chunk_rest(seq__26223_27358__$1);
var G__27361 = c__5694__auto___27359;
var G__27362 = cljs.core.count(c__5694__auto___27359);
var G__27363 = (0);
seq__26223_27343 = G__27360;
chunk__26224_27344 = G__27361;
count__26225_27345 = G__27362;
i__26226_27346 = G__27363;
continue;
} else {
var vec__26256_27364 = cljs.core.first(seq__26223_27358__$1);
var pno_27365 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26256_27364,(0),null);
var pmask_27366 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26256_27364,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27365,"$ = ",pmask_27366,";");


var G__27367 = cljs.core.next(seq__26223_27358__$1);
var G__27368 = null;
var G__27369 = (0);
var G__27370 = (0);
seq__26223_27343 = G__27367;
chunk__26224_27344 = G__27368;
count__26225_27345 = G__27369;
i__26226_27346 = G__27370;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26277){
var map__26278 = p__26277;
var map__26278__$1 = cljs.core.__destructure_map(map__26278);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26278__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26279){
var map__26280 = p__26279;
var map__26280__$1 = cljs.core.__destructure_map(map__26280);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26280__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26315 = cljs.core.seq(table);
var chunk__26316 = null;
var count__26317 = (0);
var i__26318 = (0);
while(true){
if((i__26318 < count__26317)){
var vec__26332 = chunk__26316.cljs$core$IIndexed$_nth$arity$2(null,i__26318);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26332,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26332,(1),null);
var ns_27375 = cljs.core.namespace(sym);
var name_27376 = cljs.core.name(sym);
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


var G__27377 = seq__26315;
var G__27378 = chunk__26316;
var G__27379 = count__26317;
var G__27380 = (i__26318 + (1));
seq__26315 = G__27377;
chunk__26316 = G__27378;
count__26317 = G__27379;
i__26318 = G__27380;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26315);
if(temp__5825__auto__){
var seq__26315__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26315__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26315__$1);
var G__27381 = cljs.core.chunk_rest(seq__26315__$1);
var G__27382 = c__5694__auto__;
var G__27383 = cljs.core.count(c__5694__auto__);
var G__27384 = (0);
seq__26315 = G__27381;
chunk__26316 = G__27382;
count__26317 = G__27383;
i__26318 = G__27384;
continue;
} else {
var vec__26335 = cljs.core.first(seq__26315__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26335,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26335,(1),null);
var ns_27385 = cljs.core.namespace(sym);
var name_27386 = cljs.core.name(sym);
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


var G__27387 = cljs.core.next(seq__26315__$1);
var G__27388 = null;
var G__27389 = (0);
var G__27390 = (0);
seq__26315 = G__27387;
chunk__26316 = G__27388;
count__26317 = G__27389;
i__26318 = G__27390;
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
var G__26339 = arguments.length;
switch (G__26339) {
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
var k_27392 = cljs.core.first(ks);
var vec__26340_27393 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27392);
var top_27394 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26340_27393,(0),null);
var prefix_SINGLEQUOTE__27395 = vec__26340_27393;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27392)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27395) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27394)) || (cljs.core.contains_QMARK_(known_externs,top_27394)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27395)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27394);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27395)),";");
}
} else {
}

var m_27397 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27392);
if(cljs.core.empty_QMARK_(m_27397)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27395,m_27397,top_level,known_externs);
}

var G__27398 = cljs.core.next(ks);
ks = G__27398;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

