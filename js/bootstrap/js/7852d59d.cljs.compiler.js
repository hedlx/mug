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
var map__25590 = s;
var map__25590__$1 = cljs.core.__destructure_map(map__25590);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25590__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25590__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__25593 = info;
var map__25594 = G__25593;
var map__25594__$1 = cljs.core.__destructure_map(map__25594);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25594__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__25593__$1 = G__25593;
while(true){
var d__$2 = d__$1;
var map__25596 = G__25593__$1;
var map__25596__$1 = cljs.core.__destructure_map(map__25596);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25596__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__26465 = (d__$2 + (1));
var G__26466 = shadow__$1;
d__$1 = G__26465;
G__25593__$1 = G__26466;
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
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__25643){
var map__25644 = p__25643;
var map__25644__$1 = cljs.core.__destructure_map(map__25644);
var name_var = map__25644__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25644__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25644__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),"..","_DOT__DOT_");
var map__25645 = info;
var map__25645__$1 = cljs.core.__destructure_map(map__25645);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25645__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25645__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__25646 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),".","$"))+"$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name));
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__25646) : cljs.compiler.munge.call(null,G__25646));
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
var G__25651 = arguments.length;
switch (G__25651) {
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
var G__25652 = cp;
switch (G__25652) {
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
var seq__25653_26469 = cljs.core.seq(s);
var chunk__25654_26470 = null;
var count__25655_26471 = (0);
var i__25656_26472 = (0);
while(true){
if((i__25656_26472 < count__25655_26471)){
var c_26473 = chunk__25654_26470.cljs$core$IIndexed$_nth$arity$2(null,i__25656_26472);
sb.append(cljs.compiler.escape_char(c_26473));


var G__26474 = seq__25653_26469;
var G__26475 = chunk__25654_26470;
var G__26476 = count__25655_26471;
var G__26477 = (i__25656_26472 + (1));
seq__25653_26469 = G__26474;
chunk__25654_26470 = G__26475;
count__25655_26471 = G__26476;
i__25656_26472 = G__26477;
continue;
} else {
var temp__5825__auto___26478 = cljs.core.seq(seq__25653_26469);
if(temp__5825__auto___26478){
var seq__25653_26479__$1 = temp__5825__auto___26478;
if(cljs.core.chunked_seq_QMARK_(seq__25653_26479__$1)){
var c__5694__auto___26480 = cljs.core.chunk_first(seq__25653_26479__$1);
var G__26481 = cljs.core.chunk_rest(seq__25653_26479__$1);
var G__26482 = c__5694__auto___26480;
var G__26483 = cljs.core.count(c__5694__auto___26480);
var G__26484 = (0);
seq__25653_26469 = G__26481;
chunk__25654_26470 = G__26482;
count__25655_26471 = G__26483;
i__25656_26472 = G__26484;
continue;
} else {
var c_26485 = cljs.core.first(seq__25653_26479__$1);
sb.append(cljs.compiler.escape_char(c_26485));


var G__26486 = cljs.core.next(seq__25653_26479__$1);
var G__26487 = null;
var G__26488 = (0);
var G__26489 = (0);
seq__25653_26469 = G__26486;
chunk__25654_26470 = G__26487;
count__25655_26471 = G__26488;
i__25656_26472 = G__26489;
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
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25657 = cljs.core.get_global_hierarchy;
return (fexpr__25657.cljs$core$IFn$_invoke$arity$0 ? fexpr__25657.cljs$core$IFn$_invoke$arity$0() : fexpr__25657.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__25658_26490 = ast;
var map__25658_26491__$1 = cljs.core.__destructure_map(map__25658_26490);
var env_26492 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25658_26491__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_26492))){
var map__25659_26493 = env_26492;
var map__25659_26494__$1 = cljs.core.__destructure_map(map__25659_26493);
var line_26495 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25659_26494__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_26496 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25659_26494__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (m){
var minfo = (function (){var G__25660 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__25662 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__25661 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__25661.cljs$core$IFn$_invoke$arity$1 ? fexpr__25661.cljs$core$IFn$_invoke$arity$1(G__25662) : fexpr__25661.call(null,G__25662));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__25660,new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast)))));
} else {
return G__25660;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_26495 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_26496)?(column_26496 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (column__$1){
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
var G__25674 = arguments.length;
switch (G__25674) {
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
var len__5897__auto___26498 = arguments.length;
var i__5898__auto___26499 = (0);
while(true){
if((i__5898__auto___26499 < len__5897__auto___26498)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26499]));

var G__26500 = (i__5898__auto___26499 + (1));
i__5898__auto___26499 = G__26500;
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
var s_26501 = (function (){var G__25677 = a;
if((!(typeof a === 'string'))){
return G__25677.toString();
} else {
return G__25677;
}
})();
var temp__5829__auto___26502 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5829__auto___26502 == null)){
} else {
var sm_data_26503 = temp__5829__auto___26502;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_26503,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(function (p1__25666_SHARP_){
return (p1__25666_SHARP_ + s_26501.length);
}));
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_26501], 0));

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

var seq__25678 = cljs.core.seq(xs);
var chunk__25679 = null;
var count__25680 = (0);
var i__25681 = (0);
while(true){
if((i__25681 < count__25680)){
var x = chunk__25679.cljs$core$IIndexed$_nth$arity$2(null,i__25681);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26507 = seq__25678;
var G__26508 = chunk__25679;
var G__26509 = count__25680;
var G__26510 = (i__25681 + (1));
seq__25678 = G__26507;
chunk__25679 = G__26508;
count__25680 = G__26509;
i__25681 = G__26510;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25678);
if(temp__5825__auto__){
var seq__25678__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25678__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25678__$1);
var G__26511 = cljs.core.chunk_rest(seq__25678__$1);
var G__26512 = c__5694__auto__;
var G__26513 = cljs.core.count(c__5694__auto__);
var G__26514 = (0);
seq__25678 = G__26511;
chunk__25679 = G__26512;
count__25680 = G__26513;
i__25681 = G__26514;
continue;
} else {
var x = cljs.core.first(seq__25678__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__26515 = cljs.core.next(seq__25678__$1);
var G__26516 = null;
var G__26517 = (0);
var G__26518 = (0);
seq__25678 = G__26515;
chunk__25679 = G__26516;
count__25680 = G__26517;
i__25681 = G__26518;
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
(cljs.compiler.emits.cljs$lang$applyTo = (function (seq25668){
var G__25669 = cljs.core.first(seq25668);
var seq25668__$1 = cljs.core.next(seq25668);
var G__25670 = cljs.core.first(seq25668__$1);
var seq25668__$2 = cljs.core.next(seq25668__$1);
var G__25671 = cljs.core.first(seq25668__$2);
var seq25668__$3 = cljs.core.next(seq25668__$2);
var G__25672 = cljs.core.first(seq25668__$3);
var seq25668__$4 = cljs.core.next(seq25668__$3);
var G__25673 = cljs.core.first(seq25668__$4);
var seq25668__$5 = cljs.core.next(seq25668__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25669,G__25670,G__25671,G__25672,G__25673,seq25668__$5);
}));

(cljs.compiler.emits.cljs$lang$maxFixedArity = (5));

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__25684){
var map__25685 = p__25684;
var map__25685__$1 = cljs.core.__destructure_map(map__25685);
var m = map__25685__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25685__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__25693 = arguments.length;
switch (G__25693) {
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
var len__5897__auto___26520 = arguments.length;
var i__5898__auto___26521 = (0);
while(true){
if((i__5898__auto___26521 < len__5897__auto___26520)){
args_arr__5922__auto__.push((arguments[i__5898__auto___26521]));

var G__26522 = (i__5898__auto___26521 + (1));
i__5898__auto___26521 = G__26522;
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

var seq__25708_26523 = cljs.core.seq(xs);
var chunk__25709_26524 = null;
var count__25710_26525 = (0);
var i__25711_26526 = (0);
while(true){
if((i__25711_26526 < count__25710_26525)){
var x_26527 = chunk__25709_26524.cljs$core$IIndexed$_nth$arity$2(null,i__25711_26526);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26527);


var G__26528 = seq__25708_26523;
var G__26529 = chunk__25709_26524;
var G__26530 = count__25710_26525;
var G__26531 = (i__25711_26526 + (1));
seq__25708_26523 = G__26528;
chunk__25709_26524 = G__26529;
count__25710_26525 = G__26530;
i__25711_26526 = G__26531;
continue;
} else {
var temp__5825__auto___26532 = cljs.core.seq(seq__25708_26523);
if(temp__5825__auto___26532){
var seq__25708_26533__$1 = temp__5825__auto___26532;
if(cljs.core.chunked_seq_QMARK_(seq__25708_26533__$1)){
var c__5694__auto___26534 = cljs.core.chunk_first(seq__25708_26533__$1);
var G__26535 = cljs.core.chunk_rest(seq__25708_26533__$1);
var G__26536 = c__5694__auto___26534;
var G__26537 = cljs.core.count(c__5694__auto___26534);
var G__26538 = (0);
seq__25708_26523 = G__26535;
chunk__25709_26524 = G__26536;
count__25710_26525 = G__26537;
i__25711_26526 = G__26538;
continue;
} else {
var x_26540 = cljs.core.first(seq__25708_26533__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_26540);


var G__26543 = cljs.core.next(seq__25708_26533__$1);
var G__26544 = null;
var G__26545 = (0);
var G__26546 = (0);
seq__25708_26523 = G__26543;
chunk__25709_26524 = G__26544;
count__25710_26525 = G__26545;
i__25711_26526 = G__26546;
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
(cljs.compiler.emitln.cljs$lang$applyTo = (function (seq25687){
var G__25688 = cljs.core.first(seq25687);
var seq25687__$1 = cljs.core.next(seq25687);
var G__25689 = cljs.core.first(seq25687__$1);
var seq25687__$2 = cljs.core.next(seq25687__$1);
var G__25690 = cljs.core.first(seq25687__$2);
var seq25687__$3 = cljs.core.next(seq25687__$2);
var G__25691 = cljs.core.first(seq25687__$3);
var seq25687__$4 = cljs.core.next(seq25687__$3);
var G__25692 = cljs.core.first(seq25687__$4);
var seq25687__$5 = cljs.core.next(seq25687__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25688,G__25689,G__25690,G__25691,G__25692,seq25687__$5);
}));

(cljs.compiler.emitln.cljs$lang$maxFixedArity = (5));

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__25713_26547 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__25714_26548 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__25715_26549 = true;
var _STAR_print_fn_STAR__temp_val__25716_26550 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__25715_26549);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__25716_26550);

try{cljs.compiler.emit(expr);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__25714_26548);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__25713_26547);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__25717 = cljs.core.get_global_hierarchy;
return (fexpr__25717.cljs$core$IFn$_invoke$arity$0 ? fexpr__25717.cljs$core$IFn$_invoke$arity$0() : fexpr__25717.call(null));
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
var vec__25720 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25720,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25720,(1),null);
var G__25723 = ns;
var G__25724 = name;
var G__25725 = (function (){
var G__25726 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__25726) : cljs.compiler.emit_constant.call(null,G__25726));
});
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__25723,G__25724,G__25725) : cljs.compiler.emit_record_value.call(null,G__25723,G__25724,G__25725));
} else {
if(cljs.analyzer.impl.cljs_map_QMARK_(x)){
var G__25727 = cljs.core.keys(x);
var G__25728 = cljs.core.vals(x);
var G__25729 = cljs.compiler.emit_constants_comma_sep;
var G__25730 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__25727,G__25728,G__25729,G__25730) : cljs.compiler.emit_map.call(null,G__25727,G__25728,G__25729,G__25730));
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
var G__25731 = (function (){
return cljs.compiler.emit_constant_no_meta(v);
});
var G__25732 = (function (){
return cljs.compiler.emit_constant_no_meta(m);
});
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__25731,G__25732) : cljs.compiler.emit_with_meta.call(null,G__25731,G__25732));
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
var vec__25738 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25738,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25738,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25738,(2),null);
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
var G__25749 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25749) : x.call(null,G__25749));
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
var G__25750 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__25750) : x.call(null,G__25750));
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
var G__25752 = items;
var G__25753 = (function (p1__25751_SHARP_){
return (function (){
return cljs.compiler.emit_constant(p1__25751_SHARP_);
});
});
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__25752,G__25753) : cljs.compiler.emit_js_object.call(null,G__25752,G__25753));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__25757){
var map__25758 = p__25757;
var map__25758__$1 = cljs.core.__destructure_map(map__25758);
var ast = map__25758__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25758__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25758__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25758__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5823__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5823__auto__)){
var const_expr = temp__5823__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__25759 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__25759__$1 = cljs.core.__destructure_map(map__25759);
var cenv = map__25759__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25759__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
var reserved = (function (){var G__25763 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var G__25764 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__25764) : cljs.compiler.es5_GT__EQ_.call(null,G__25764));
})();
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__5160__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__25763,cljs.analyzer.es5_allowed);
} else {
return G__25763;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__5162__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__25765 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__25765,reserved);
} else {
return G__25765;
}
})();
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__25766_26559 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__25766_26560__$1 = (((G__25766_26559 instanceof cljs.core.Keyword))?G__25766_26559.fqn:null);
switch (G__25766_26560__$1) {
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__25790){
var map__25791 = p__25790;
var map__25791__$1 = cljs.core.__destructure_map(map__25791);
var arg = map__25791__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25791__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25791__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25791__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25791__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));


var map__25792 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__25792__$1 = cljs.core.__destructure_map(map__25792);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25792__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__25793){
var map__25794 = p__25793;
var map__25794__$1 = cljs.core.__destructure_map(map__25794);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25794__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25794__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25794__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25795_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25795_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.ObjMap.fromObject([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(str_keys) : comma_sep.call(null,str_keys)),"], {",(function (){var G__25801 = cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (k,v){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.emit_str(v)));
}),str_keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25801) : comma_sep.call(null,G__25801));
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
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__25802 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25802) : comma_sep.call(null,G__25802));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__25803 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25803) : comma_sep.call(null,G__25803));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__25805){
var map__25806 = p__25805;
var map__25806__$1 = cljs.core.__destructure_map(map__25806);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25806__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(cljs.analyzer.lite_mode_QMARK_())){
var form_keys_26562 = cljs.core.keys(form);
if(cljs.core.every_QMARK_((function (p1__25804_SHARP_){
return ((typeof p1__25804_SHARP_ === 'string') || ((p1__25804_SHARP_ instanceof cljs.core.Keyword)));
}),form_keys_26562)){
cljs.compiler.emit_obj_map(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.obj_map_key,form_keys_26562),vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__25807){
var map__25809 = p__25807;
var map__25809__$1 = cljs.core.__destructure_map(map__25809);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25809__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return ((cljs.core.every_QMARK_((function (p1__25817_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__25817_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
}),items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__25818 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__25818) : comma_sep.call(null,G__25818));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__25819){
var map__25820 = p__25819;
var map__25820__$1 = cljs.core.__destructure_map(map__25820);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25820__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var temp__5825__auto___26567 = cljs.core.seq(items);
if(temp__5825__auto___26567){
var items_26572__$1 = temp__5825__auto___26567;
var vec__25821_26573 = items_26572__$1;
var seq__25822_26574 = cljs.core.seq(vec__25821_26573);
var first__25823_26575 = cljs.core.first(seq__25822_26574);
var seq__25822_26576__$1 = cljs.core.next(seq__25822_26574);
var vec__25824_26577 = first__25823_26575;
var k_26578 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25824_26577,(0),null);
var v_26579 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25824_26577,(1),null);
var r_26580 = seq__25822_26576__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_26578),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26579) : emit_js_object_val.call(null,v_26579)));

var seq__25828_26581 = cljs.core.seq(r_26580);
var chunk__25829_26582 = null;
var count__25830_26583 = (0);
var i__25831_26584 = (0);
while(true){
if((i__25831_26584 < count__25830_26583)){
var vec__25839_26585 = chunk__25829_26582.cljs$core$IIndexed$_nth$arity$2(null,i__25831_26584);
var k_26586__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25839_26585,(0),null);
var v_26587__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25839_26585,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26586__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26587__$1) : emit_js_object_val.call(null,v_26587__$1)));


var G__26588 = seq__25828_26581;
var G__26589 = chunk__25829_26582;
var G__26590 = count__25830_26583;
var G__26591 = (i__25831_26584 + (1));
seq__25828_26581 = G__26588;
chunk__25829_26582 = G__26589;
count__25830_26583 = G__26590;
i__25831_26584 = G__26591;
continue;
} else {
var temp__5825__auto___26592__$1 = cljs.core.seq(seq__25828_26581);
if(temp__5825__auto___26592__$1){
var seq__25828_26593__$1 = temp__5825__auto___26592__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25828_26593__$1)){
var c__5694__auto___26594 = cljs.core.chunk_first(seq__25828_26593__$1);
var G__26595 = cljs.core.chunk_rest(seq__25828_26593__$1);
var G__26596 = c__5694__auto___26594;
var G__26597 = cljs.core.count(c__5694__auto___26594);
var G__26598 = (0);
seq__25828_26581 = G__26595;
chunk__25829_26582 = G__26596;
count__25830_26583 = G__26597;
i__25831_26584 = G__26598;
continue;
} else {
var vec__25842_26599 = cljs.core.first(seq__25828_26593__$1);
var k_26600__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25842_26599,(0),null);
var v_26601__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25842_26599,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_26600__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_26601__$1) : emit_js_object_val.call(null,v_26601__$1)));


var G__26602 = cljs.core.next(seq__25828_26593__$1);
var G__26603 = null;
var G__26604 = (0);
var G__26605 = (0);
seq__25828_26581 = G__26602;
chunk__25829_26582 = G__26603;
count__25830_26583 = G__26604;
i__25831_26584 = G__26605;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__25851){
var map__25852 = p__25851;
var map__25852__$1 = cljs.core.__destructure_map(map__25852);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25852__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25852__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25852__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__25853){
var map__25854 = p__25853;
var map__25854__$1 = cljs.core.__destructure_map(map__25854);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25854__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__25855){
var map__25856 = p__25855;
var map__25856__$1 = cljs.core.__destructure_map(map__25856);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25856__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__25857){
var map__25858 = p__25857;
var map__25858__$1 = cljs.core.__destructure_map(map__25858);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25858__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25858__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var map__25859 = cljs.analyzer.unwrap_quote(expr);
var map__25859__$1 = cljs.core.__destructure_map(map__25859);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25859__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25859__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25859__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var map__25860 = cljs.analyzer.unwrap_quote(expr);
var map__25860__$1 = cljs.core.__destructure_map(map__25860);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25860__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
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
var or__5162__auto__ = (function (){var G__25862 = (cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2 ? cljs.analyzer.js_prim_ctor__GT_tag.cljs$core$IFn$_invoke$arity$2(tag,tag) : cljs.analyzer.js_prim_ctor__GT_tag.call(null,tag,tag));
var fexpr__25861 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null"], null), null);
return (fexpr__25861.cljs$core$IFn$_invoke$arity$1 ? fexpr__25861.cljs$core$IFn$_invoke$arity$1(G__25862) : fexpr__25861.call(null,G__25862));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__25863){
var map__25864 = p__25863;
var map__25864__$1 = cljs.core.__destructure_map(map__25864);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25864__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25864__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25864__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25864__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25864__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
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
cljs.compiler.iife_open = (function cljs$compiler$iife_open(p__25865){
var map__25866 = p__25865;
var map__25866__$1 = cljs.core.__destructure_map(map__25866);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25866__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"(await ":null))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?"async ":null))+"function (){");
});
cljs.compiler.iife_close = (function cljs$compiler$iife_close(p__25867){
var map__25868 = p__25867;
var map__25868__$1 = cljs.core.__destructure_map(map__25868);
var async = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25868__$1,new cljs.core.Keyword(null,"async","async",1050769601));
return (""+"})()"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(async)?")":null)));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__25869){
var map__25870 = p__25869;
var map__25870__$1 = cljs.core.__destructure_map(map__25870);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25870__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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

var seq__25871_26606 = cljs.core.seq(nodes);
var chunk__25872_26607 = null;
var count__25873_26608 = (0);
var i__25874_26609 = (0);
while(true){
if((i__25874_26609 < count__25873_26608)){
var map__25890_26610 = chunk__25872_26607.cljs$core$IIndexed$_nth$arity$2(null,i__25874_26609);
var map__25890_26611__$1 = cljs.core.__destructure_map(map__25890_26610);
var ts_26612 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890_26611__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25891_26613 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25890_26611__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25891_26614__$1 = cljs.core.__destructure_map(map__25891_26613);
var then_26615 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25891_26614__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25892_26616 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26612));
var chunk__25893_26617 = null;
var count__25894_26618 = (0);
var i__25895_26619 = (0);
while(true){
if((i__25895_26619 < count__25894_26618)){
var test_26620 = chunk__25893_26617.cljs$core$IIndexed$_nth$arity$2(null,i__25895_26619);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26620,":");


var G__26621 = seq__25892_26616;
var G__26622 = chunk__25893_26617;
var G__26623 = count__25894_26618;
var G__26624 = (i__25895_26619 + (1));
seq__25892_26616 = G__26621;
chunk__25893_26617 = G__26622;
count__25894_26618 = G__26623;
i__25895_26619 = G__26624;
continue;
} else {
var temp__5825__auto___26625 = cljs.core.seq(seq__25892_26616);
if(temp__5825__auto___26625){
var seq__25892_26626__$1 = temp__5825__auto___26625;
if(cljs.core.chunked_seq_QMARK_(seq__25892_26626__$1)){
var c__5694__auto___26627 = cljs.core.chunk_first(seq__25892_26626__$1);
var G__26628 = cljs.core.chunk_rest(seq__25892_26626__$1);
var G__26629 = c__5694__auto___26627;
var G__26630 = cljs.core.count(c__5694__auto___26627);
var G__26631 = (0);
seq__25892_26616 = G__26628;
chunk__25893_26617 = G__26629;
count__25894_26618 = G__26630;
i__25895_26619 = G__26631;
continue;
} else {
var test_26632 = cljs.core.first(seq__25892_26626__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26632,":");


var G__26633 = cljs.core.next(seq__25892_26626__$1);
var G__26634 = null;
var G__26635 = (0);
var G__26636 = (0);
seq__25892_26616 = G__26633;
chunk__25893_26617 = G__26634;
count__25894_26618 = G__26635;
i__25895_26619 = G__26636;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26615);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26615);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26637 = seq__25871_26606;
var G__26638 = chunk__25872_26607;
var G__26639 = count__25873_26608;
var G__26640 = (i__25874_26609 + (1));
seq__25871_26606 = G__26637;
chunk__25872_26607 = G__26638;
count__25873_26608 = G__26639;
i__25874_26609 = G__26640;
continue;
} else {
var temp__5825__auto___26641 = cljs.core.seq(seq__25871_26606);
if(temp__5825__auto___26641){
var seq__25871_26642__$1 = temp__5825__auto___26641;
if(cljs.core.chunked_seq_QMARK_(seq__25871_26642__$1)){
var c__5694__auto___26643 = cljs.core.chunk_first(seq__25871_26642__$1);
var G__26644 = cljs.core.chunk_rest(seq__25871_26642__$1);
var G__26645 = c__5694__auto___26643;
var G__26646 = cljs.core.count(c__5694__auto___26643);
var G__26647 = (0);
seq__25871_26606 = G__26644;
chunk__25872_26607 = G__26645;
count__25873_26608 = G__26646;
i__25874_26609 = G__26647;
continue;
} else {
var map__25896_26648 = cljs.core.first(seq__25871_26642__$1);
var map__25896_26649__$1 = cljs.core.__destructure_map(map__25896_26648);
var ts_26650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25896_26649__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__25897_26651 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25896_26649__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__25897_26652__$1 = cljs.core.__destructure_map(map__25897_26651);
var then_26653 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25897_26652__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__25898_26654 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_26650));
var chunk__25899_26655 = null;
var count__25900_26656 = (0);
var i__25901_26657 = (0);
while(true){
if((i__25901_26657 < count__25900_26656)){
var test_26658 = chunk__25899_26655.cljs$core$IIndexed$_nth$arity$2(null,i__25901_26657);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26658,":");


var G__26659 = seq__25898_26654;
var G__26660 = chunk__25899_26655;
var G__26661 = count__25900_26656;
var G__26662 = (i__25901_26657 + (1));
seq__25898_26654 = G__26659;
chunk__25899_26655 = G__26660;
count__25900_26656 = G__26661;
i__25901_26657 = G__26662;
continue;
} else {
var temp__5825__auto___26663__$1 = cljs.core.seq(seq__25898_26654);
if(temp__5825__auto___26663__$1){
var seq__25898_26664__$1 = temp__5825__auto___26663__$1;
if(cljs.core.chunked_seq_QMARK_(seq__25898_26664__$1)){
var c__5694__auto___26665 = cljs.core.chunk_first(seq__25898_26664__$1);
var G__26666 = cljs.core.chunk_rest(seq__25898_26664__$1);
var G__26667 = c__5694__auto___26665;
var G__26668 = cljs.core.count(c__5694__auto___26665);
var G__26669 = (0);
seq__25898_26654 = G__26666;
chunk__25899_26655 = G__26667;
count__25900_26656 = G__26668;
i__25901_26657 = G__26669;
continue;
} else {
var test_26670 = cljs.core.first(seq__25898_26664__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_26670,":");


var G__26671 = cljs.core.next(seq__25898_26664__$1);
var G__26672 = null;
var G__26673 = (0);
var G__26674 = (0);
seq__25898_26654 = G__26671;
chunk__25899_26655 = G__26672;
count__25900_26656 = G__26673;
i__25901_26657 = G__26674;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_26653);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_26653);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__26675 = cljs.core.next(seq__25871_26642__$1);
var G__26676 = null;
var G__26677 = (0);
var G__26678 = (0);
seq__25871_26606 = G__26675;
chunk__25872_26607 = G__26676;
count__25873_26608 = G__26677;
i__25874_26609 = G__26678;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__25905){
var map__25906 = p__25905;
var map__25906__$1 = cljs.core.__destructure_map(map__25906);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25906__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25906__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return (""+"!"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25908 = env;
var G__25909 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25908,G__25909) : cljs.compiler.resolve_type.call(null,G__25908,G__25909));
})()));
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__25914 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25914,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25914,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2((function (p1__25907_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__25907_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__25907_SHARP_));
}),clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__25917 = (""+"function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts))+")");
if(cljs.core.truth_(ret_t)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25917)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t));
} else {
return G__25917;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__25918 = env;
var G__25919 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__25918,G__25919) : cljs.compiler.resolve_type.call(null,G__25918,G__25919));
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
return (""+"{"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25920_SHARP_){
return cljs.compiler.resolve_type(env,p1__25920_SHARP_);
}),xs)))+"}");
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__25921 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25922 = cljs.core.seq(vec__25921);
var first__25923 = cljs.core.first(seq__25922);
var seq__25922__$1 = cljs.core.next(seq__25922);
var p = first__25923;
var first__25923__$1 = cljs.core.first(seq__25922__$1);
var seq__25922__$2 = cljs.core.next(seq__25922__$1);
var ts = first__25923__$1;
var first__25923__$2 = cljs.core.first(seq__25922__$2);
var seq__25922__$3 = cljs.core.next(seq__25922__$2);
var n = first__25923__$2;
var xs = seq__25922__$3;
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
var vec__25924 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__25925 = cljs.core.seq(vec__25924);
var first__25926 = cljs.core.first(seq__25925);
var seq__25925__$1 = cljs.core.next(seq__25925);
var p = first__25926;
var first__25926__$1 = cljs.core.first(seq__25925__$1);
var seq__25925__$2 = cljs.core.next(seq__25925__$1);
var ts = first__25926__$1;
var xs = seq__25925__$2;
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
var G__25928 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__25927 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__25927.cljs$core$IFn$_invoke$arity$1 ? fexpr__25927.cljs$core$IFn$_invoke$arity$1(G__25928) : fexpr__25927.call(null,G__25928));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__25931 = arguments.length;
switch (G__25931) {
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
var vec__25944 = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__25929_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__25929_SHARP_);
} else {
return p1__25929_SHARP_;
}
}),clojure.string.split_lines(e));
var seq__25945 = cljs.core.seq(vec__25944);
var first__25946 = cljs.core.first(seq__25945);
var seq__25945__$1 = cljs.core.next(seq__25945);
var x = first__25946;
var ys = seq__25945__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__25948 = cljs.core.seq(ys);
var chunk__25949 = null;
var count__25950 = (0);
var i__25951 = (0);
while(true){
if((i__25951 < count__25950)){
var next_line = chunk__25949.cljs$core$IIndexed$_nth$arity$2(null,i__25951);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26686 = seq__25948;
var G__26687 = chunk__25949;
var G__26688 = count__25950;
var G__26689 = (i__25951 + (1));
seq__25948 = G__26686;
chunk__25949 = G__26687;
count__25950 = G__26688;
i__25951 = G__26689;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__25948);
if(temp__5825__auto__){
var seq__25948__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__25948__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__25948__$1);
var G__26690 = cljs.core.chunk_rest(seq__25948__$1);
var G__26691 = c__5694__auto__;
var G__26692 = cljs.core.count(c__5694__auto__);
var G__26693 = (0);
seq__25948 = G__26690;
chunk__25949 = G__26691;
count__25950 = G__26692;
i__25951 = G__26693;
continue;
} else {
var next_line = cljs.core.first(seq__25948__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__26694 = cljs.core.next(seq__25948__$1);
var G__26695 = null;
var G__26696 = (0);
var G__26697 = (0);
seq__25948 = G__26694;
chunk__25949 = G__26695;
count__25950 = G__26696;
i__25951 = G__26697;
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

var seq__25965_26698 = cljs.core.seq(docs__$2);
var chunk__25966_26699 = null;
var count__25967_26700 = (0);
var i__25968_26701 = (0);
while(true){
if((i__25968_26701 < count__25967_26700)){
var e_26702 = chunk__25966_26699.cljs$core$IIndexed$_nth$arity$2(null,i__25968_26701);
if(cljs.core.truth_(e_26702)){
print_comment_lines(e_26702);
} else {
}


var G__26703 = seq__25965_26698;
var G__26704 = chunk__25966_26699;
var G__26705 = count__25967_26700;
var G__26706 = (i__25968_26701 + (1));
seq__25965_26698 = G__26703;
chunk__25966_26699 = G__26704;
count__25967_26700 = G__26705;
i__25968_26701 = G__26706;
continue;
} else {
var temp__5825__auto___26707 = cljs.core.seq(seq__25965_26698);
if(temp__5825__auto___26707){
var seq__25965_26708__$1 = temp__5825__auto___26707;
if(cljs.core.chunked_seq_QMARK_(seq__25965_26708__$1)){
var c__5694__auto___26709 = cljs.core.chunk_first(seq__25965_26708__$1);
var G__26710 = cljs.core.chunk_rest(seq__25965_26708__$1);
var G__26711 = c__5694__auto___26709;
var G__26712 = cljs.core.count(c__5694__auto___26709);
var G__26713 = (0);
seq__25965_26698 = G__26710;
chunk__25966_26699 = G__26711;
count__25967_26700 = G__26712;
i__25968_26701 = G__26713;
continue;
} else {
var e_26714 = cljs.core.first(seq__25965_26708__$1);
if(cljs.core.truth_(e_26714)){
print_comment_lines(e_26714);
} else {
}


var G__26715 = cljs.core.next(seq__25965_26708__$1);
var G__26716 = null;
var G__26717 = (0);
var G__26718 = (0);
seq__25965_26698 = G__26715;
chunk__25966_26699 = G__26716;
count__25967_26700 = G__26717;
i__25968_26701 = G__26718;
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
var and__5160__auto__ = cljs.core.some((function (p1__25975_SHARP_){
return goog.string.startsWith(p1__25975_SHARP_,"@define");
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__25989){
var map__25990 = p__25989;
var map__25990__$1 = cljs.core.__destructure_map(map__25990);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"test","test",577538877));
var goog_define = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"goog-define","goog-define",-1048305441));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25990__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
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
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__26016){
var map__26017 = p__26016;
var map__26017__$1 = cljs.core.__destructure_map(map__26017);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26017__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26017__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26017__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name))+"__delegate");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__26018_26719 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__26019_26720 = null;
var count__26020_26721 = (0);
var i__26021_26722 = (0);
while(true){
if((i__26021_26722 < count__26020_26721)){
var vec__26028_26723 = chunk__26019_26720.cljs$core$IIndexed$_nth$arity$2(null,i__26021_26722);
var i_26724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26028_26723,(0),null);
var param_26725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26028_26723,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26725);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26726 = seq__26018_26719;
var G__26727 = chunk__26019_26720;
var G__26728 = count__26020_26721;
var G__26729 = (i__26021_26722 + (1));
seq__26018_26719 = G__26726;
chunk__26019_26720 = G__26727;
count__26020_26721 = G__26728;
i__26021_26722 = G__26729;
continue;
} else {
var temp__5825__auto___26734 = cljs.core.seq(seq__26018_26719);
if(temp__5825__auto___26734){
var seq__26018_26735__$1 = temp__5825__auto___26734;
if(cljs.core.chunked_seq_QMARK_(seq__26018_26735__$1)){
var c__5694__auto___26736 = cljs.core.chunk_first(seq__26018_26735__$1);
var G__26737 = cljs.core.chunk_rest(seq__26018_26735__$1);
var G__26738 = c__5694__auto___26736;
var G__26739 = cljs.core.count(c__5694__auto___26736);
var G__26740 = (0);
seq__26018_26719 = G__26737;
chunk__26019_26720 = G__26738;
count__26020_26721 = G__26739;
i__26021_26722 = G__26740;
continue;
} else {
var vec__26031_26741 = cljs.core.first(seq__26018_26735__$1);
var i_26742 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26031_26741,(0),null);
var param_26743 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26031_26741,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_26743);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__26744 = cljs.core.next(seq__26018_26735__$1);
var G__26745 = null;
var G__26746 = (0);
var G__26747 = (0);
seq__26018_26719 = G__26744;
chunk__26019_26720 = G__26745;
count__26020_26721 = G__26746;
i__26021_26722 = G__26747;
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

var seq__26034_26748 = cljs.core.seq(params);
var chunk__26035_26749 = null;
var count__26036_26750 = (0);
var i__26037_26751 = (0);
while(true){
if((i__26037_26751 < count__26036_26750)){
var param_26752 = chunk__26035_26749.cljs$core$IIndexed$_nth$arity$2(null,i__26037_26751);
cljs.compiler.emit(param_26752);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26752,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26753 = seq__26034_26748;
var G__26754 = chunk__26035_26749;
var G__26755 = count__26036_26750;
var G__26756 = (i__26037_26751 + (1));
seq__26034_26748 = G__26753;
chunk__26035_26749 = G__26754;
count__26036_26750 = G__26755;
i__26037_26751 = G__26756;
continue;
} else {
var temp__5825__auto___26757 = cljs.core.seq(seq__26034_26748);
if(temp__5825__auto___26757){
var seq__26034_26758__$1 = temp__5825__auto___26757;
if(cljs.core.chunked_seq_QMARK_(seq__26034_26758__$1)){
var c__5694__auto___26759 = cljs.core.chunk_first(seq__26034_26758__$1);
var G__26760 = cljs.core.chunk_rest(seq__26034_26758__$1);
var G__26761 = c__5694__auto___26759;
var G__26762 = cljs.core.count(c__5694__auto___26759);
var G__26763 = (0);
seq__26034_26748 = G__26760;
chunk__26035_26749 = G__26761;
count__26036_26750 = G__26762;
i__26037_26751 = G__26763;
continue;
} else {
var param_26764 = cljs.core.first(seq__26034_26758__$1);
cljs.compiler.emit(param_26764);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26764,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26765 = cljs.core.next(seq__26034_26758__$1);
var G__26766 = null;
var G__26767 = (0);
var G__26768 = (0);
seq__26034_26748 = G__26765;
chunk__26035_26749 = G__26766;
count__26036_26750 = G__26767;
i__26037_26751 = G__26768;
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

var seq__26050_26769 = cljs.core.seq(params);
var chunk__26051_26770 = null;
var count__26052_26771 = (0);
var i__26053_26772 = (0);
while(true){
if((i__26053_26772 < count__26052_26771)){
var param_26773 = chunk__26051_26770.cljs$core$IIndexed$_nth$arity$2(null,i__26053_26772);
cljs.compiler.emit(param_26773);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26773,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26774 = seq__26050_26769;
var G__26775 = chunk__26051_26770;
var G__26776 = count__26052_26771;
var G__26777 = (i__26053_26772 + (1));
seq__26050_26769 = G__26774;
chunk__26051_26770 = G__26775;
count__26052_26771 = G__26776;
i__26053_26772 = G__26777;
continue;
} else {
var temp__5825__auto___26778 = cljs.core.seq(seq__26050_26769);
if(temp__5825__auto___26778){
var seq__26050_26779__$1 = temp__5825__auto___26778;
if(cljs.core.chunked_seq_QMARK_(seq__26050_26779__$1)){
var c__5694__auto___26780 = cljs.core.chunk_first(seq__26050_26779__$1);
var G__26781 = cljs.core.chunk_rest(seq__26050_26779__$1);
var G__26782 = c__5694__auto___26780;
var G__26783 = cljs.core.count(c__5694__auto___26780);
var G__26784 = (0);
seq__26050_26769 = G__26781;
chunk__26051_26770 = G__26782;
count__26052_26771 = G__26783;
i__26053_26772 = G__26784;
continue;
} else {
var param_26785 = cljs.core.first(seq__26050_26779__$1);
cljs.compiler.emit(param_26785);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26785,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26786 = cljs.core.next(seq__26050_26779__$1);
var G__26787 = null;
var G__26788 = (0);
var G__26789 = (0);
seq__26050_26769 = G__26786;
chunk__26051_26770 = G__26787;
count__26052_26771 = G__26788;
i__26053_26772 = G__26789;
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
var seq__26071 = cljs.core.seq(params);
var chunk__26072 = null;
var count__26073 = (0);
var i__26074 = (0);
while(true){
if((i__26074 < count__26073)){
var param = chunk__26072.cljs$core$IIndexed$_nth$arity$2(null,i__26074);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26790 = seq__26071;
var G__26791 = chunk__26072;
var G__26792 = count__26073;
var G__26793 = (i__26074 + (1));
seq__26071 = G__26790;
chunk__26072 = G__26791;
count__26073 = G__26792;
i__26074 = G__26793;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26071);
if(temp__5825__auto__){
var seq__26071__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26071__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26071__$1);
var G__26794 = cljs.core.chunk_rest(seq__26071__$1);
var G__26795 = c__5694__auto__;
var G__26796 = cljs.core.count(c__5694__auto__);
var G__26797 = (0);
seq__26071 = G__26794;
chunk__26072 = G__26795;
count__26073 = G__26796;
i__26074 = G__26797;
continue;
} else {
var param = cljs.core.first(seq__26071__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26798 = cljs.core.next(seq__26071__$1);
var G__26799 = null;
var G__26800 = (0);
var G__26801 = (0);
seq__26071 = G__26798;
chunk__26072 = G__26799;
count__26073 = G__26800;
i__26074 = G__26801;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__26076){
var map__26077 = p__26076;
var map__26077__$1 = cljs.core.__destructure_map(map__26077);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26077__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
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
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__26085){
var map__26086 = p__26085;
var map__26086__$1 = cljs.core.__destructure_map(map__26086);
var f = map__26086__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26086__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__8507__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_26802__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26803 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26802__$1);
var delegate_name_26804 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26803)+"__delegate");
var async_26805 = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(env);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("var ",delegate_name_26804," = ",(cljs.core.truth_(async_26805)?"async ":null),"function (");

var seq__26112_26806 = cljs.core.seq(params);
var chunk__26113_26807 = null;
var count__26114_26808 = (0);
var i__26115_26809 = (0);
while(true){
if((i__26115_26809 < count__26114_26808)){
var param_26810 = chunk__26113_26807.cljs$core$IIndexed$_nth$arity$2(null,i__26115_26809);
cljs.compiler.emit(param_26810);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26810,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26811 = seq__26112_26806;
var G__26812 = chunk__26113_26807;
var G__26813 = count__26114_26808;
var G__26814 = (i__26115_26809 + (1));
seq__26112_26806 = G__26811;
chunk__26113_26807 = G__26812;
count__26114_26808 = G__26813;
i__26115_26809 = G__26814;
continue;
} else {
var temp__5825__auto___26815 = cljs.core.seq(seq__26112_26806);
if(temp__5825__auto___26815){
var seq__26112_26816__$1 = temp__5825__auto___26815;
if(cljs.core.chunked_seq_QMARK_(seq__26112_26816__$1)){
var c__5694__auto___26817 = cljs.core.chunk_first(seq__26112_26816__$1);
var G__26818 = cljs.core.chunk_rest(seq__26112_26816__$1);
var G__26819 = c__5694__auto___26817;
var G__26820 = cljs.core.count(c__5694__auto___26817);
var G__26821 = (0);
seq__26112_26806 = G__26818;
chunk__26113_26807 = G__26819;
count__26114_26808 = G__26820;
i__26115_26809 = G__26821;
continue;
} else {
var param_26822 = cljs.core.first(seq__26112_26816__$1);
cljs.compiler.emit(param_26822);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26822,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26823 = cljs.core.next(seq__26112_26816__$1);
var G__26824 = null;
var G__26825 = (0);
var G__26826 = (0);
seq__26112_26806 = G__26823;
chunk__26113_26807 = G__26824;
count__26114_26808 = G__26825;
i__26115_26809 = G__26826;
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

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",mname_26803," = ",(cljs.core.truth_(async_26805)?"async ":null),"function (",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){"], 0));

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_26828 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_26828,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_26804,".call(this,");

var seq__26138_26829 = cljs.core.seq(params);
var chunk__26139_26830 = null;
var count__26140_26831 = (0);
var i__26141_26832 = (0);
while(true){
if((i__26141_26832 < count__26140_26831)){
var param_26835 = chunk__26139_26830.cljs$core$IIndexed$_nth$arity$2(null,i__26141_26832);
cljs.compiler.emit(param_26835);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26835,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26841 = seq__26138_26829;
var G__26842 = chunk__26139_26830;
var G__26843 = count__26140_26831;
var G__26844 = (i__26141_26832 + (1));
seq__26138_26829 = G__26841;
chunk__26139_26830 = G__26842;
count__26140_26831 = G__26843;
i__26141_26832 = G__26844;
continue;
} else {
var temp__5825__auto___26845 = cljs.core.seq(seq__26138_26829);
if(temp__5825__auto___26845){
var seq__26138_26847__$1 = temp__5825__auto___26845;
if(cljs.core.chunked_seq_QMARK_(seq__26138_26847__$1)){
var c__5694__auto___26848 = cljs.core.chunk_first(seq__26138_26847__$1);
var G__26849 = cljs.core.chunk_rest(seq__26138_26847__$1);
var G__26850 = c__5694__auto___26848;
var G__26851 = cljs.core.count(c__5694__auto___26848);
var G__26852 = (0);
seq__26138_26829 = G__26849;
chunk__26139_26830 = G__26850;
count__26140_26831 = G__26851;
i__26141_26832 = G__26852;
continue;
} else {
var param_26853 = cljs.core.first(seq__26138_26847__$1);
cljs.compiler.emit(param_26853);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_26853,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__26854 = cljs.core.next(seq__26138_26847__$1);
var G__26855 = null;
var G__26856 = (0);
var G__26857 = (0);
seq__26138_26829 = G__26854;
chunk__26139_26830 = G__26855;
count__26140_26831 = G__26856;
i__26141_26832 = G__26857;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26803,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_26803,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_26802__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26803,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_26804,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26803,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__8507__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__26161){
var map__26162 = p__26161;
var map__26162__$1 = cljs.core.__destructure_map(map__26162);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var in_loop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"in-loop","in-loop",-187298246));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26162__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var recur_params = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__26156_SHARP_){
var and__5160__auto__ = p1__26156_SHARP_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__26156_SHARP_));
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
var name_26858__$1 = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_26859 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_26858__$1);
var maxparams_26860 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_26861 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_26859)+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))))),method], null);
}),methods$));
var ms_26862 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__26157_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__26157_SHARP_)));
}),cljs.core.seq(mmap_26861));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_26859," = null;");

var seq__26167_26863 = cljs.core.seq(ms_26862);
var chunk__26168_26864 = null;
var count__26169_26865 = (0);
var i__26170_26866 = (0);
while(true){
if((i__26170_26866 < count__26169_26865)){
var vec__26177_26867 = chunk__26168_26864.cljs$core$IIndexed$_nth$arity$2(null,i__26170_26866);
var n_26868 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26177_26867,(0),null);
var meth_26869 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26177_26867,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26868," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26869))){
cljs.compiler.emit_variadic_fn_method(meth_26869);
} else {
cljs.compiler.emit_fn_method(meth_26869);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26870 = seq__26167_26863;
var G__26871 = chunk__26168_26864;
var G__26872 = count__26169_26865;
var G__26873 = (i__26170_26866 + (1));
seq__26167_26863 = G__26870;
chunk__26168_26864 = G__26871;
count__26169_26865 = G__26872;
i__26170_26866 = G__26873;
continue;
} else {
var temp__5825__auto___26874 = cljs.core.seq(seq__26167_26863);
if(temp__5825__auto___26874){
var seq__26167_26875__$1 = temp__5825__auto___26874;
if(cljs.core.chunked_seq_QMARK_(seq__26167_26875__$1)){
var c__5694__auto___26876 = cljs.core.chunk_first(seq__26167_26875__$1);
var G__26877 = cljs.core.chunk_rest(seq__26167_26875__$1);
var G__26878 = c__5694__auto___26876;
var G__26879 = cljs.core.count(c__5694__auto___26876);
var G__26880 = (0);
seq__26167_26863 = G__26877;
chunk__26168_26864 = G__26878;
count__26169_26865 = G__26879;
i__26170_26866 = G__26880;
continue;
} else {
var vec__26180_26881 = cljs.core.first(seq__26167_26875__$1);
var n_26882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26180_26881,(0),null);
var meth_26883 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26180_26881,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_26882," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26883))){
cljs.compiler.emit_variadic_fn_method(meth_26883);
} else {
cljs.compiler.emit_fn_method(meth_26883);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__26884 = cljs.core.next(seq__26167_26875__$1);
var G__26885 = null;
var G__26886 = (0);
var G__26887 = (0);
seq__26167_26863 = G__26884;
chunk__26168_26864 = G__26885;
count__26169_26865 = G__26886;
i__26170_26866 = G__26887;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26859," = ",(cljs.core.truth_(async)?"async ":null),"function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_26860),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_26860)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["){"], 0));

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_26860));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__26183_26888 = cljs.core.seq(ms_26862);
var chunk__26184_26889 = null;
var count__26185_26890 = (0);
var i__26186_26891 = (0);
while(true){
if((i__26186_26891 < count__26185_26890)){
var vec__26198_26892 = chunk__26184_26889.cljs$core$IIndexed$_nth$arity$2(null,i__26186_26891);
var n_26893 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26198_26892,(0),null);
var meth_26894 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26198_26892,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26894))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26895 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26895," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26896 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26895," = new cljs.core.IndexedSeq(",a_26896,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26893,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26860)),(((cljs.core.count(maxparams_26860) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26895,");"], 0));
} else {
var pcnt_26897 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26894));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26897,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26893,".call(this",(((pcnt_26897 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26897,maxparams_26860)),null,(1),null)),(2),null))),");");
}


var G__26898 = seq__26183_26888;
var G__26899 = chunk__26184_26889;
var G__26900 = count__26185_26890;
var G__26901 = (i__26186_26891 + (1));
seq__26183_26888 = G__26898;
chunk__26184_26889 = G__26899;
count__26185_26890 = G__26900;
i__26186_26891 = G__26901;
continue;
} else {
var temp__5825__auto___26902 = cljs.core.seq(seq__26183_26888);
if(temp__5825__auto___26902){
var seq__26183_26903__$1 = temp__5825__auto___26902;
if(cljs.core.chunked_seq_QMARK_(seq__26183_26903__$1)){
var c__5694__auto___26904 = cljs.core.chunk_first(seq__26183_26903__$1);
var G__26905 = cljs.core.chunk_rest(seq__26183_26903__$1);
var G__26906 = c__5694__auto___26904;
var G__26907 = cljs.core.count(c__5694__auto___26904);
var G__26908 = (0);
seq__26183_26888 = G__26905;
chunk__26184_26889 = G__26906;
count__26185_26890 = G__26907;
i__26186_26891 = G__26908;
continue;
} else {
var vec__26201_26909 = cljs.core.first(seq__26183_26903__$1);
var n_26910 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26201_26909,(0),null);
var meth_26911 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26201_26909,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26911))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_26912 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_26912," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_26913 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_26912," = new cljs.core.IndexedSeq(",a_26913,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_26910,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_26860)),(((cljs.core.count(maxparams_26860) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_26912,");"], 0));
} else {
var pcnt_26914 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26911));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_26914,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_26910,".call(this",(((pcnt_26914 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_26914,maxparams_26860)),null,(1),null)),(2),null))),");");
}


var G__26915 = cljs.core.next(seq__26183_26903__$1);
var G__26916 = null;
var G__26917 = (0);
var G__26918 = (0);
seq__26183_26888 = G__26915;
chunk__26184_26889 = G__26916;
count__26185_26890 = G__26917;
i__26186_26891 = G__26918;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_26919 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_26862)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_26919,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26859,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26859,".cljs$lang$applyTo = ",cljs.core.some((function (p1__26158_SHARP_){
var vec__26204 = p1__26158_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26204,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26204,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
}),ms_26862),".cljs$lang$applyTo;");
} else {
}

var seq__26207_26920 = cljs.core.seq(ms_26862);
var chunk__26208_26921 = null;
var count__26209_26922 = (0);
var i__26210_26923 = (0);
while(true){
if((i__26210_26923 < count__26209_26922)){
var vec__26217_26924 = chunk__26208_26921.cljs$core$IIndexed$_nth$arity$2(null,i__26210_26923);
var n_26925 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26217_26924,(0),null);
var meth_26926 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26217_26924,(1),null);
var c_26927 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26926));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26926))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26859,".cljs$core$IFn$_invoke$arity$variadic = ",n_26925,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26859,".cljs$core$IFn$_invoke$arity$",c_26927," = ",n_26925,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26928 = seq__26207_26920;
var G__26929 = chunk__26208_26921;
var G__26930 = count__26209_26922;
var G__26931 = (i__26210_26923 + (1));
seq__26207_26920 = G__26928;
chunk__26208_26921 = G__26929;
count__26209_26922 = G__26930;
i__26210_26923 = G__26931;
continue;
} else {
var temp__5825__auto___26932 = cljs.core.seq(seq__26207_26920);
if(temp__5825__auto___26932){
var seq__26207_26933__$1 = temp__5825__auto___26932;
if(cljs.core.chunked_seq_QMARK_(seq__26207_26933__$1)){
var c__5694__auto___26934 = cljs.core.chunk_first(seq__26207_26933__$1);
var G__26935 = cljs.core.chunk_rest(seq__26207_26933__$1);
var G__26936 = c__5694__auto___26934;
var G__26937 = cljs.core.count(c__5694__auto___26934);
var G__26938 = (0);
seq__26207_26920 = G__26935;
chunk__26208_26921 = G__26936;
count__26209_26922 = G__26937;
i__26210_26923 = G__26938;
continue;
} else {
var vec__26220_26939 = cljs.core.first(seq__26207_26933__$1);
var n_26940 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26220_26939,(0),null);
var meth_26941 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26220_26939,(1),null);
var c_26942 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_26941));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_26941))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_26859,".cljs$core$IFn$_invoke$arity$variadic = ",n_26940,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_26859,".cljs$core$IFn$_invoke$arity$",c_26942," = ",n_26940,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__26943 = cljs.core.next(seq__26207_26933__$1);
var G__26944 = null;
var G__26945 = (0);
var G__26946 = (0);
seq__26207_26920 = G__26943;
chunk__26208_26921 = G__26944;
count__26209_26922 = G__26945;
i__26210_26923 = G__26946;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_26859,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__26232){
var map__26233 = p__26232;
var map__26233__$1 = cljs.core.__destructure_map(map__26233);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26233__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26233__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26233__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26234_26947 = cljs.core.seq(statements);
var chunk__26235_26948 = null;
var count__26236_26949 = (0);
var i__26237_26950 = (0);
while(true){
if((i__26237_26950 < count__26236_26949)){
var s_26951 = chunk__26235_26948.cljs$core$IIndexed$_nth$arity$2(null,i__26237_26950);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26951);


var G__26952 = seq__26234_26947;
var G__26953 = chunk__26235_26948;
var G__26954 = count__26236_26949;
var G__26955 = (i__26237_26950 + (1));
seq__26234_26947 = G__26952;
chunk__26235_26948 = G__26953;
count__26236_26949 = G__26954;
i__26237_26950 = G__26955;
continue;
} else {
var temp__5825__auto___26956 = cljs.core.seq(seq__26234_26947);
if(temp__5825__auto___26956){
var seq__26234_26957__$1 = temp__5825__auto___26956;
if(cljs.core.chunked_seq_QMARK_(seq__26234_26957__$1)){
var c__5694__auto___26958 = cljs.core.chunk_first(seq__26234_26957__$1);
var G__26959 = cljs.core.chunk_rest(seq__26234_26957__$1);
var G__26960 = c__5694__auto___26958;
var G__26961 = cljs.core.count(c__5694__auto___26958);
var G__26962 = (0);
seq__26234_26947 = G__26959;
chunk__26235_26948 = G__26960;
count__26236_26949 = G__26961;
i__26237_26950 = G__26962;
continue;
} else {
var s_26963 = cljs.core.first(seq__26234_26957__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_26963);


var G__26964 = cljs.core.next(seq__26234_26957__$1);
var G__26965 = null;
var G__26966 = (0);
var G__26967 = (0);
seq__26234_26947 = G__26964;
chunk__26235_26948 = G__26965;
count__26236_26949 = G__26966;
i__26237_26950 = G__26967;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__26241){
var map__26242 = p__26241;
var map__26242__$1 = cljs.core.__destructure_map(map__26242);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26242__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26242__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26242__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26242__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26242__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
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
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__26243,is_loop){
var map__26244 = p__26243;
var map__26244__$1 = cljs.core.__destructure_map(map__26244);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26244__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var _STAR_lexical_renames_STAR__orig_val__26245_26970 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__26246_26971 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"-"))],null));
}),bindings):null));
(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__26246_26971);

try{var seq__26247_26972 = cljs.core.seq(bindings);
var chunk__26248_26973 = null;
var count__26249_26974 = (0);
var i__26250_26975 = (0);
while(true){
if((i__26250_26975 < count__26249_26974)){
var map__26254_26976 = chunk__26248_26973.cljs$core$IIndexed$_nth$arity$2(null,i__26250_26975);
var map__26254_26977__$1 = cljs.core.__destructure_map(map__26254_26976);
var binding_26978 = map__26254_26977__$1;
var init_26979 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26254_26977__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26978);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26979,";");


var G__26980 = seq__26247_26972;
var G__26981 = chunk__26248_26973;
var G__26982 = count__26249_26974;
var G__26983 = (i__26250_26975 + (1));
seq__26247_26972 = G__26980;
chunk__26248_26973 = G__26981;
count__26249_26974 = G__26982;
i__26250_26975 = G__26983;
continue;
} else {
var temp__5825__auto___26984 = cljs.core.seq(seq__26247_26972);
if(temp__5825__auto___26984){
var seq__26247_26985__$1 = temp__5825__auto___26984;
if(cljs.core.chunked_seq_QMARK_(seq__26247_26985__$1)){
var c__5694__auto___26986 = cljs.core.chunk_first(seq__26247_26985__$1);
var G__26987 = cljs.core.chunk_rest(seq__26247_26985__$1);
var G__26988 = c__5694__auto___26986;
var G__26989 = cljs.core.count(c__5694__auto___26986);
var G__26990 = (0);
seq__26247_26972 = G__26987;
chunk__26248_26973 = G__26988;
count__26249_26974 = G__26989;
i__26250_26975 = G__26990;
continue;
} else {
var map__26255_26991 = cljs.core.first(seq__26247_26985__$1);
var map__26255_26992__$1 = cljs.core.__destructure_map(map__26255_26991);
var binding_26993 = map__26255_26992__$1;
var init_26994 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26255_26992__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_26993);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_26994,";");


var G__26995 = cljs.core.next(seq__26247_26985__$1);
var G__26996 = null;
var G__26997 = (0);
var G__26998 = (0);
seq__26247_26972 = G__26995;
chunk__26248_26973 = G__26996;
count__26249_26974 = G__26997;
i__26250_26975 = G__26998;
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
}finally {(cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__26245_26970);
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__26256){
var map__26257 = p__26256;
var map__26257__$1 = cljs.core.__destructure_map(map__26257);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26257__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26257__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26257__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__5762__auto___27004 = cljs.core.count(exprs);
var i_27005 = (0);
while(true){
if((i_27005 < n__5762__auto___27004)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27005) : temps.call(null,i_27005))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_27005) : exprs.call(null,i_27005)),";");

var G__27006 = (i_27005 + (1));
i_27005 = G__27006;
continue;
} else {
}
break;
}

var n__5762__auto___27007 = cljs.core.count(exprs);
var i_27008 = (0);
while(true){
if((i_27008 < n__5762__auto___27007)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_27008) : params.call(null,i_27008)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_27008) : temps.call(null,i_27008)),";");

var G__27009 = (i_27008 + (1));
i_27008 = G__27009;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__26259){
var map__26260 = p__26259;
var map__26260__$1 = cljs.core.__destructure_map(map__26260);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26260__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26260__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26260__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.iife_open(env));
} else {
}

var seq__26261_27010 = cljs.core.seq(bindings);
var chunk__26262_27011 = null;
var count__26263_27012 = (0);
var i__26264_27013 = (0);
while(true){
if((i__26264_27013 < count__26263_27012)){
var map__26267_27014 = chunk__26262_27011.cljs$core$IIndexed$_nth$arity$2(null,i__26264_27013);
var map__26267_27015__$1 = cljs.core.__destructure_map(map__26267_27014);
var binding_27016 = map__26267_27015__$1;
var init_27017 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26267_27015__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27016)," = ",init_27017,";");


var G__27018 = seq__26261_27010;
var G__27019 = chunk__26262_27011;
var G__27020 = count__26263_27012;
var G__27021 = (i__26264_27013 + (1));
seq__26261_27010 = G__27018;
chunk__26262_27011 = G__27019;
count__26263_27012 = G__27020;
i__26264_27013 = G__27021;
continue;
} else {
var temp__5825__auto___27022 = cljs.core.seq(seq__26261_27010);
if(temp__5825__auto___27022){
var seq__26261_27023__$1 = temp__5825__auto___27022;
if(cljs.core.chunked_seq_QMARK_(seq__26261_27023__$1)){
var c__5694__auto___27024 = cljs.core.chunk_first(seq__26261_27023__$1);
var G__27025 = cljs.core.chunk_rest(seq__26261_27023__$1);
var G__27026 = c__5694__auto___27024;
var G__27027 = cljs.core.count(c__5694__auto___27024);
var G__27028 = (0);
seq__26261_27010 = G__27025;
chunk__26262_27011 = G__27026;
count__26263_27012 = G__27027;
i__26264_27013 = G__27028;
continue;
} else {
var map__26268_27029 = cljs.core.first(seq__26261_27023__$1);
var map__26268_27030__$1 = cljs.core.__destructure_map(map__26268_27029);
var binding_27031 = map__26268_27030__$1;
var init_27032 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26268_27030__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_27031)," = ",init_27032,";");


var G__27033 = cljs.core.next(seq__26261_27023__$1);
var G__27034 = null;
var G__27035 = (0);
var G__27036 = (0);
seq__26261_27010 = G__27033;
chunk__26262_27011 = G__27034;
count__26263_27012 = G__27035;
i__26264_27013 = G__27036;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__26271){
var map__26272 = p__26271;
var map__26272__$1 = cljs.core.__destructure_map(map__26272);
var expr = map__26272__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26272__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26272__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26272__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
var and__5160__auto____$4 = cljs.core.not((function (){var fexpr__26276 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__26276.cljs$core$IFn$_invoke$arity$1 ? fexpr__26276.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__26276.call(null,tag));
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
var opt_count_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","count","cljs.core/count",-921270233,null))) && (cljs.core.boolean$((function (){var fexpr__26285 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null"], null), null);
return (fexpr__26285.cljs$core$IFn$_invoke$arity$1 ? fexpr__26285.cljs$core$IFn$_invoke$arity$1(first_arg_tag) : fexpr__26285.call(null,first_arg_tag));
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
var vec__26273 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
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
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$variadic"))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26269_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26269_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1))+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),(function (p1__26270_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__26270_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
}));
})),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26273,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26273,(1),null);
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
var pimpl_27045 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))))+"$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_27045,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_27046 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_27046,args)),(((mfa_27046 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_27046,args)),"], 0))"], 0));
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
var G__26290 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__26289 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__26289.cljs$core$IFn$_invoke$arity$1 ? fexpr__26289.cljs$core$IFn$_invoke$arity$1(G__26290) : fexpr__26289.call(null,G__26290));
} else {
return and__5160__auto__;
}
})())){
var fprop_27047 = (""+".cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args)));
if(cljs.core.truth_(cljs.analyzer._STAR_fn_invoke_direct_STAR_)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27047," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27047,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_27047," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_27047,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__26294){
var map__26295 = p__26294;
var map__26295__$1 = cljs.core.__destructure_map(map__26295);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26295__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26295__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26295__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"qualified-method","qualified-method",711575717),(function (p__26302){
var map__26303 = p__26302;
var map__26303__$1 = cljs.core.__destructure_map(map__26303);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26303__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__26304){
var map__26305 = p__26304;
var map__26305__$1 = cljs.core.__destructure_map(map__26305);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__26306_SHARP_){
return (""+"['"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__26306_SHARP_)+"']");
}),xs));
} else {
return null;
}
});
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib,opts){
var vec__26307 = cljs.analyzer.lib_AMPERSAND_sublib(lib);
var lib_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26307,(0),null);
var sublib = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26307,(1),null);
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
var map__26310 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__26310__$1 = cljs.core.__destructure_map(map__26310);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26310__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26310__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__26311 = options;
var map__26311__$1 = cljs.core.__destructure_map(map__26311);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26311__$1,new cljs.core.Keyword(null,"target","target",253001721));
var nodejs_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26311__$1,new cljs.core.Keyword(null,"nodejs-rt","nodejs-rt",-512437071));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26311__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__26312 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__26318 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__26318__$1 = cljs.core.__destructure_map(map__26318);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26318__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26318__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26312,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26312,(1),null);
var vec__26315 = (function (){var map__26319 = cljs.core.group_by(cljs.analyzer.goog_module_dep_QMARK_,libs_to_load);
var map__26319__$1 = cljs.core.__destructure_map(map__26319);
var goog_modules = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26319__$1,true);
var libs_to_load__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26319__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [goog_modules,libs_to_load__$1], null);
})();
var goog_modules = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26315,(0),null);
var libs_to_load__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26315,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__26320_27048 = cljs.core.seq(libs_to_load__$1);
var chunk__26321_27049 = null;
var count__26322_27050 = (0);
var i__26323_27051 = (0);
while(true){
if((i__26323_27051 < count__26322_27050)){
var lib_27053 = chunk__26321_27049.cljs$core$IIndexed$_nth$arity$2(null,i__26323_27051);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27053)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27053),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27053),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27053),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27053),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27053,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27053),"');");
}

}
}
}


var G__27058 = seq__26320_27048;
var G__27059 = chunk__26321_27049;
var G__27060 = count__26322_27050;
var G__27061 = (i__26323_27051 + (1));
seq__26320_27048 = G__27058;
chunk__26321_27049 = G__27059;
count__26322_27050 = G__27060;
i__26323_27051 = G__27061;
continue;
} else {
var temp__5825__auto___27062 = cljs.core.seq(seq__26320_27048);
if(temp__5825__auto___27062){
var seq__26320_27063__$1 = temp__5825__auto___27062;
if(cljs.core.chunked_seq_QMARK_(seq__26320_27063__$1)){
var c__5694__auto___27064 = cljs.core.chunk_first(seq__26320_27063__$1);
var G__27065 = cljs.core.chunk_rest(seq__26320_27063__$1);
var G__27066 = c__5694__auto___27064;
var G__27067 = cljs.core.count(c__5694__auto___27064);
var G__27068 = (0);
seq__26320_27048 = G__27065;
chunk__26321_27049 = G__27066;
count__26322_27050 = G__27067;
i__26323_27051 = G__27068;
continue;
} else {
var lib_27069 = cljs.core.first(seq__26320_27063__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_27069)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27069),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27069),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_27069),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27069),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_27069,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_27069),"');");
}

}
}
}


var G__27070 = cljs.core.next(seq__26320_27063__$1);
var G__27071 = null;
var G__27072 = (0);
var G__27073 = (0);
seq__26320_27048 = G__27070;
chunk__26321_27049 = G__27071;
count__26322_27050 = G__27072;
i__26323_27051 = G__27073;
continue;
}
} else {
}
}
break;
}

var seq__26324_27077 = cljs.core.seq(node_libs);
var chunk__26325_27078 = null;
var count__26326_27079 = (0);
var i__26327_27080 = (0);
while(true){
if((i__26327_27080 < count__26326_27079)){
var lib_27081 = chunk__26325_27078.cljs$core$IIndexed$_nth$arity$2(null,i__26327_27080);
var vec__26334_27082 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27081);
var lib_SINGLEQUOTE__27083 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26334_27082,(0),null);
var sublib_27084 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26334_27082,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27081)," = require('",lib_SINGLEQUOTE__27083,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27084),";"], 0));


var G__27085 = seq__26324_27077;
var G__27086 = chunk__26325_27078;
var G__27087 = count__26326_27079;
var G__27088 = (i__26327_27080 + (1));
seq__26324_27077 = G__27085;
chunk__26325_27078 = G__27086;
count__26326_27079 = G__27087;
i__26327_27080 = G__27088;
continue;
} else {
var temp__5825__auto___27089 = cljs.core.seq(seq__26324_27077);
if(temp__5825__auto___27089){
var seq__26324_27090__$1 = temp__5825__auto___27089;
if(cljs.core.chunked_seq_QMARK_(seq__26324_27090__$1)){
var c__5694__auto___27091 = cljs.core.chunk_first(seq__26324_27090__$1);
var G__27092 = cljs.core.chunk_rest(seq__26324_27090__$1);
var G__27093 = c__5694__auto___27091;
var G__27094 = cljs.core.count(c__5694__auto___27091);
var G__27095 = (0);
seq__26324_27077 = G__27092;
chunk__26325_27078 = G__27093;
count__26326_27079 = G__27094;
i__26327_27080 = G__27095;
continue;
} else {
var lib_27096 = cljs.core.first(seq__26324_27090__$1);
var vec__26337_27097 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27096);
var lib_SINGLEQUOTE__27098 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26337_27097,(0),null);
var sublib_27099 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26337_27097,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_27096)," = require('",lib_SINGLEQUOTE__27098,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27099),";"], 0));


var G__27100 = cljs.core.next(seq__26324_27090__$1);
var G__27101 = null;
var G__27102 = (0);
var G__27103 = (0);
seq__26324_27077 = G__27100;
chunk__26325_27078 = G__27101;
count__26326_27079 = G__27102;
i__26327_27080 = G__27103;
continue;
}
} else {
}
}
break;
}

var seq__26340_27104 = cljs.core.seq(goog_modules);
var chunk__26341_27105 = null;
var count__26342_27106 = (0);
var i__26343_27107 = (0);
while(true){
if((i__26343_27107 < count__26342_27106)){
var lib_27108 = chunk__26341_27105.cljs$core$IIndexed$_nth$arity$2(null,i__26343_27107);
var vec__26350_27109 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27108);
var lib_SINGLEQUOTE__27110 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26350_27109,(0),null);
var sublib_27111 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26350_27109,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27110,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27108)," = goog.module.get('",lib_SINGLEQUOTE__27110,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27111),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27112 = seq__26340_27104;
var G__27113 = chunk__26341_27105;
var G__27114 = count__26342_27106;
var G__27115 = (i__26343_27107 + (1));
seq__26340_27104 = G__27112;
chunk__26341_27105 = G__27113;
count__26342_27106 = G__27114;
i__26343_27107 = G__27115;
continue;
} else {
var temp__5825__auto___27116 = cljs.core.seq(seq__26340_27104);
if(temp__5825__auto___27116){
var seq__26340_27117__$1 = temp__5825__auto___27116;
if(cljs.core.chunked_seq_QMARK_(seq__26340_27117__$1)){
var c__5694__auto___27118 = cljs.core.chunk_first(seq__26340_27117__$1);
var G__27119 = cljs.core.chunk_rest(seq__26340_27117__$1);
var G__27120 = c__5694__auto___27118;
var G__27121 = cljs.core.count(c__5694__auto___27118);
var G__27122 = (0);
seq__26340_27104 = G__27119;
chunk__26341_27105 = G__27120;
count__26342_27106 = G__27121;
i__26343_27107 = G__27122;
continue;
} else {
var lib_27123 = cljs.core.first(seq__26340_27117__$1);
var vec__26353_27124 = cljs.analyzer.lib_AMPERSAND_sublib(lib_27123);
var lib_SINGLEQUOTE__27125 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26353_27124,(0),null);
var sublib_27126 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26353_27124,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",lib_SINGLEQUOTE__27125,"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.scope(function(){");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_goog_module_lib.cljs$core$IFn$_invoke$arity$1(lib_27123)," = goog.module.get('",lib_SINGLEQUOTE__27125,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["')",cljs.compiler.sublib_select(sublib_27126),";"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");


var G__27132 = cljs.core.next(seq__26340_27117__$1);
var G__27133 = null;
var G__27134 = (0);
var G__27135 = (0);
seq__26340_27104 = G__27132;
chunk__26341_27105 = G__27133;
count__26342_27106 = G__27134;
i__26343_27107 = G__27135;
continue;
}
} else {
}
}
break;
}

var seq__26356_27136 = cljs.core.seq(global_exports_libs);
var chunk__26357_27137 = null;
var count__26358_27138 = (0);
var i__26359_27139 = (0);
while(true){
if((i__26359_27139 < count__26358_27138)){
var lib_27140 = chunk__26357_27137.cljs$core$IIndexed$_nth$arity$2(null,i__26359_27139);
var map__26362_27141 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27140))));
var map__26362_27142__$1 = cljs.core.__destructure_map(map__26362_27141);
var global_exports_27143 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26362_27142__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27143,lib_27140,options);


var G__27144 = seq__26356_27136;
var G__27145 = chunk__26357_27137;
var G__27146 = count__26358_27138;
var G__27147 = (i__26359_27139 + (1));
seq__26356_27136 = G__27144;
chunk__26357_27137 = G__27145;
count__26358_27138 = G__27146;
i__26359_27139 = G__27147;
continue;
} else {
var temp__5825__auto___27148 = cljs.core.seq(seq__26356_27136);
if(temp__5825__auto___27148){
var seq__26356_27149__$1 = temp__5825__auto___27148;
if(cljs.core.chunked_seq_QMARK_(seq__26356_27149__$1)){
var c__5694__auto___27150 = cljs.core.chunk_first(seq__26356_27149__$1);
var G__27151 = cljs.core.chunk_rest(seq__26356_27149__$1);
var G__27152 = c__5694__auto___27150;
var G__27153 = cljs.core.count(c__5694__auto___27150);
var G__27154 = (0);
seq__26356_27136 = G__27151;
chunk__26357_27137 = G__27152;
count__26358_27138 = G__27153;
i__26359_27139 = G__27154;
continue;
} else {
var lib_27155 = cljs.core.first(seq__26356_27149__$1);
var map__26363_27156 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(cljs.core.first(cljs.analyzer.lib_AMPERSAND_sublib(lib_27155))));
var map__26363_27157__$1 = cljs.core.__destructure_map(map__26363_27156);
var global_exports_27158 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26363_27157__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_27158,lib_27155,options);


var G__27159 = cljs.core.next(seq__26356_27149__$1);
var G__27160 = null;
var G__27161 = (0);
var G__27162 = (0);
seq__26356_27136 = G__27159;
chunk__26357_27137 = G__27160;
count__26358_27138 = G__27161;
i__26359_27139 = G__27162;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__26364){
var map__26365 = p__26364;
var map__26365__$1 = cljs.core.__destructure_map(map__26365);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26365__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__26366){
var map__26367 = p__26366;
var map__26367__$1 = cljs.core.__destructure_map(map__26367);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26367__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__26368){
var map__26369 = p__26368;
var map__26369__$1 = cljs.core.__destructure_map(map__26369);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26369__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26370_27163 = cljs.core.seq(protocols);
var chunk__26371_27164 = null;
var count__26372_27165 = (0);
var i__26373_27166 = (0);
while(true){
if((i__26373_27166 < count__26372_27165)){
var protocol_27167 = chunk__26371_27164.cljs$core$IIndexed$_nth$arity$2(null,i__26373_27166);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27167))),"}");


var G__27168 = seq__26370_27163;
var G__27169 = chunk__26371_27164;
var G__27170 = count__26372_27165;
var G__27171 = (i__26373_27166 + (1));
seq__26370_27163 = G__27168;
chunk__26371_27164 = G__27169;
count__26372_27165 = G__27170;
i__26373_27166 = G__27171;
continue;
} else {
var temp__5825__auto___27172 = cljs.core.seq(seq__26370_27163);
if(temp__5825__auto___27172){
var seq__26370_27173__$1 = temp__5825__auto___27172;
if(cljs.core.chunked_seq_QMARK_(seq__26370_27173__$1)){
var c__5694__auto___27174 = cljs.core.chunk_first(seq__26370_27173__$1);
var G__27175 = cljs.core.chunk_rest(seq__26370_27173__$1);
var G__27176 = c__5694__auto___27174;
var G__27177 = cljs.core.count(c__5694__auto___27174);
var G__27178 = (0);
seq__26370_27163 = G__27175;
chunk__26371_27164 = G__27176;
count__26372_27165 = G__27177;
i__26373_27166 = G__27178;
continue;
} else {
var protocol_27179 = cljs.core.first(seq__26370_27173__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27179))),"}");


var G__27180 = cljs.core.next(seq__26370_27173__$1);
var G__27181 = null;
var G__27182 = (0);
var G__27183 = (0);
seq__26370_27163 = G__27180;
chunk__26371_27164 = G__27181;
count__26372_27165 = G__27182;
i__26373_27166 = G__27183;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26374_27184 = cljs.core.seq(fields__$1);
var chunk__26375_27185 = null;
var count__26376_27186 = (0);
var i__26377_27187 = (0);
while(true){
if((i__26377_27187 < count__26376_27186)){
var fld_27188 = chunk__26375_27185.cljs$core$IIndexed$_nth$arity$2(null,i__26377_27187);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27188," = ",fld_27188,";");


var G__27189 = seq__26374_27184;
var G__27190 = chunk__26375_27185;
var G__27191 = count__26376_27186;
var G__27192 = (i__26377_27187 + (1));
seq__26374_27184 = G__27189;
chunk__26375_27185 = G__27190;
count__26376_27186 = G__27191;
i__26377_27187 = G__27192;
continue;
} else {
var temp__5825__auto___27193 = cljs.core.seq(seq__26374_27184);
if(temp__5825__auto___27193){
var seq__26374_27194__$1 = temp__5825__auto___27193;
if(cljs.core.chunked_seq_QMARK_(seq__26374_27194__$1)){
var c__5694__auto___27195 = cljs.core.chunk_first(seq__26374_27194__$1);
var G__27196 = cljs.core.chunk_rest(seq__26374_27194__$1);
var G__27197 = c__5694__auto___27195;
var G__27198 = cljs.core.count(c__5694__auto___27195);
var G__27199 = (0);
seq__26374_27184 = G__27196;
chunk__26375_27185 = G__27197;
count__26376_27186 = G__27198;
i__26377_27187 = G__27199;
continue;
} else {
var fld_27200 = cljs.core.first(seq__26374_27194__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27200," = ",fld_27200,";");


var G__27201 = cljs.core.next(seq__26374_27194__$1);
var G__27202 = null;
var G__27203 = (0);
var G__27204 = (0);
seq__26374_27184 = G__27201;
chunk__26375_27185 = G__27202;
count__26376_27186 = G__27203;
i__26377_27187 = G__27204;
continue;
}
} else {
}
}
break;
}

var seq__26378_27205 = cljs.core.seq(pmasks);
var chunk__26379_27206 = null;
var count__26380_27207 = (0);
var i__26381_27208 = (0);
while(true){
if((i__26381_27208 < count__26380_27207)){
var vec__26388_27209 = chunk__26379_27206.cljs$core$IIndexed$_nth$arity$2(null,i__26381_27208);
var pno_27210 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26388_27209,(0),null);
var pmask_27211 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26388_27209,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27210,"$ = ",pmask_27211,";");


var G__27212 = seq__26378_27205;
var G__27213 = chunk__26379_27206;
var G__27214 = count__26380_27207;
var G__27215 = (i__26381_27208 + (1));
seq__26378_27205 = G__27212;
chunk__26379_27206 = G__27213;
count__26380_27207 = G__27214;
i__26381_27208 = G__27215;
continue;
} else {
var temp__5825__auto___27216 = cljs.core.seq(seq__26378_27205);
if(temp__5825__auto___27216){
var seq__26378_27217__$1 = temp__5825__auto___27216;
if(cljs.core.chunked_seq_QMARK_(seq__26378_27217__$1)){
var c__5694__auto___27218 = cljs.core.chunk_first(seq__26378_27217__$1);
var G__27219 = cljs.core.chunk_rest(seq__26378_27217__$1);
var G__27220 = c__5694__auto___27218;
var G__27221 = cljs.core.count(c__5694__auto___27218);
var G__27222 = (0);
seq__26378_27205 = G__27219;
chunk__26379_27206 = G__27220;
count__26380_27207 = G__27221;
i__26381_27208 = G__27222;
continue;
} else {
var vec__26391_27223 = cljs.core.first(seq__26378_27217__$1);
var pno_27224 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26391_27223,(0),null);
var pmask_27225 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26391_27223,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27224,"$ = ",pmask_27225,";");


var G__27226 = cljs.core.next(seq__26378_27217__$1);
var G__27227 = null;
var G__27228 = (0);
var G__27229 = (0);
seq__26378_27205 = G__27226;
chunk__26379_27206 = G__27227;
count__26380_27207 = G__27228;
i__26381_27208 = G__27229;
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__26394){
var map__26395 = p__26394;
var map__26395__$1 = cljs.core.__destructure_map(map__26395);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26395__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__26396_27230 = cljs.core.seq(protocols);
var chunk__26397_27231 = null;
var count__26398_27232 = (0);
var i__26399_27233 = (0);
while(true){
if((i__26399_27233 < count__26398_27232)){
var protocol_27234 = chunk__26397_27231.cljs$core$IIndexed$_nth$arity$2(null,i__26399_27233);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27234))),"}");


var G__27235 = seq__26396_27230;
var G__27236 = chunk__26397_27231;
var G__27237 = count__26398_27232;
var G__27238 = (i__26399_27233 + (1));
seq__26396_27230 = G__27235;
chunk__26397_27231 = G__27236;
count__26398_27232 = G__27237;
i__26399_27233 = G__27238;
continue;
} else {
var temp__5825__auto___27239 = cljs.core.seq(seq__26396_27230);
if(temp__5825__auto___27239){
var seq__26396_27240__$1 = temp__5825__auto___27239;
if(cljs.core.chunked_seq_QMARK_(seq__26396_27240__$1)){
var c__5694__auto___27241 = cljs.core.chunk_first(seq__26396_27240__$1);
var G__27242 = cljs.core.chunk_rest(seq__26396_27240__$1);
var G__27243 = c__5694__auto___27241;
var G__27244 = cljs.core.count(c__5694__auto___27241);
var G__27245 = (0);
seq__26396_27230 = G__27242;
chunk__26397_27231 = G__27243;
count__26398_27232 = G__27244;
i__26399_27233 = G__27245;
continue;
} else {
var protocol_27246 = cljs.core.first(seq__26396_27240__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_27246))),"}");


var G__27247 = cljs.core.next(seq__26396_27240__$1);
var G__27248 = null;
var G__27249 = (0);
var G__27250 = (0);
seq__26396_27230 = G__27247;
chunk__26397_27231 = G__27248;
count__26398_27232 = G__27249;
i__26399_27233 = G__27250;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__26400_27251 = cljs.core.seq(fields__$1);
var chunk__26401_27252 = null;
var count__26402_27253 = (0);
var i__26403_27254 = (0);
while(true){
if((i__26403_27254 < count__26402_27253)){
var fld_27255 = chunk__26401_27252.cljs$core$IIndexed$_nth$arity$2(null,i__26403_27254);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27255," = ",fld_27255,";");


var G__27256 = seq__26400_27251;
var G__27257 = chunk__26401_27252;
var G__27258 = count__26402_27253;
var G__27259 = (i__26403_27254 + (1));
seq__26400_27251 = G__27256;
chunk__26401_27252 = G__27257;
count__26402_27253 = G__27258;
i__26403_27254 = G__27259;
continue;
} else {
var temp__5825__auto___27260 = cljs.core.seq(seq__26400_27251);
if(temp__5825__auto___27260){
var seq__26400_27261__$1 = temp__5825__auto___27260;
if(cljs.core.chunked_seq_QMARK_(seq__26400_27261__$1)){
var c__5694__auto___27262 = cljs.core.chunk_first(seq__26400_27261__$1);
var G__27263 = cljs.core.chunk_rest(seq__26400_27261__$1);
var G__27264 = c__5694__auto___27262;
var G__27265 = cljs.core.count(c__5694__auto___27262);
var G__27266 = (0);
seq__26400_27251 = G__27263;
chunk__26401_27252 = G__27264;
count__26402_27253 = G__27265;
i__26403_27254 = G__27266;
continue;
} else {
var fld_27267 = cljs.core.first(seq__26400_27261__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_27267," = ",fld_27267,";");


var G__27268 = cljs.core.next(seq__26400_27261__$1);
var G__27269 = null;
var G__27270 = (0);
var G__27271 = (0);
seq__26400_27251 = G__27268;
chunk__26401_27252 = G__27269;
count__26402_27253 = G__27270;
i__26403_27254 = G__27271;
continue;
}
} else {
}
}
break;
}

var seq__26404_27272 = cljs.core.seq(pmasks);
var chunk__26405_27273 = null;
var count__26406_27274 = (0);
var i__26407_27275 = (0);
while(true){
if((i__26407_27275 < count__26406_27274)){
var vec__26414_27276 = chunk__26405_27273.cljs$core$IIndexed$_nth$arity$2(null,i__26407_27275);
var pno_27277 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26414_27276,(0),null);
var pmask_27278 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26414_27276,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27277,"$ = ",pmask_27278,";");


var G__27280 = seq__26404_27272;
var G__27281 = chunk__26405_27273;
var G__27282 = count__26406_27274;
var G__27283 = (i__26407_27275 + (1));
seq__26404_27272 = G__27280;
chunk__26405_27273 = G__27281;
count__26406_27274 = G__27282;
i__26407_27275 = G__27283;
continue;
} else {
var temp__5825__auto___27288 = cljs.core.seq(seq__26404_27272);
if(temp__5825__auto___27288){
var seq__26404_27289__$1 = temp__5825__auto___27288;
if(cljs.core.chunked_seq_QMARK_(seq__26404_27289__$1)){
var c__5694__auto___27290 = cljs.core.chunk_first(seq__26404_27289__$1);
var G__27291 = cljs.core.chunk_rest(seq__26404_27289__$1);
var G__27292 = c__5694__auto___27290;
var G__27293 = cljs.core.count(c__5694__auto___27290);
var G__27294 = (0);
seq__26404_27272 = G__27291;
chunk__26405_27273 = G__27292;
count__26406_27274 = G__27293;
i__26407_27275 = G__27294;
continue;
} else {
var vec__26417_27295 = cljs.core.first(seq__26404_27289__$1);
var pno_27296 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26417_27295,(0),null);
var pmask_27297 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26417_27295,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_27296,"$ = ",pmask_27297,";");


var G__27298 = cljs.core.next(seq__26404_27289__$1);
var G__27299 = null;
var G__27300 = (0);
var G__27301 = (0);
seq__26404_27272 = G__27298;
chunk__26405_27273 = G__27299;
count__26406_27274 = G__27300;
i__26407_27275 = G__27301;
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
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__26420){
var map__26421 = p__26420;
var map__26421__$1 = cljs.core.__destructure_map(map__26421);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26421__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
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
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__26422){
var map__26423 = p__26422;
var map__26423__$1 = cljs.core.__destructure_map(map__26423);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26423__$1,new cljs.core.Keyword(null,"args","args",1315556576));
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

var seq__26428 = cljs.core.seq(table);
var chunk__26429 = null;
var count__26430 = (0);
var i__26431 = (0);
while(true){
if((i__26431 < count__26430)){
var vec__26438 = chunk__26429.cljs$core$IIndexed$_nth$arity$2(null,i__26431);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26438,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26438,(1),null);
var ns_27311 = cljs.core.namespace(sym);
var name_27312 = cljs.core.name(sym);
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


var G__27319 = seq__26428;
var G__27320 = chunk__26429;
var G__27321 = count__26430;
var G__27322 = (i__26431 + (1));
seq__26428 = G__27319;
chunk__26429 = G__27320;
count__26430 = G__27321;
i__26431 = G__27322;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__26428);
if(temp__5825__auto__){
var seq__26428__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26428__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__26428__$1);
var G__27327 = cljs.core.chunk_rest(seq__26428__$1);
var G__27328 = c__5694__auto__;
var G__27329 = cljs.core.count(c__5694__auto__);
var G__27330 = (0);
seq__26428 = G__27327;
chunk__26429 = G__27328;
count__26430 = G__27329;
i__26431 = G__27330;
continue;
} else {
var vec__26441 = cljs.core.first(seq__26428__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26441,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26441,(1),null);
var ns_27331 = cljs.core.namespace(sym);
var name_27332 = cljs.core.name(sym);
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


var G__27333 = cljs.core.next(seq__26428__$1);
var G__27334 = null;
var G__27335 = (0);
var G__27336 = (0);
seq__26428 = G__27333;
chunk__26429 = G__27334;
count__26430 = G__27335;
i__26431 = G__27336;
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
var G__26445 = arguments.length;
switch (G__26445) {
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
var k_27338 = cljs.core.first(ks);
var vec__26446_27339 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_27338);
var top_27340 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26446_27339,(0),null);
var prefix_SINGLEQUOTE__27341 = vec__26446_27339;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_27338)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__27341) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_27340)) || (cljs.core.contains_QMARK_(known_externs,top_27340)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27341)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_27340);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__27341)),";");
}
} else {
}

var m_27342 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_27338);
if(cljs.core.empty_QMARK_(m_27342)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__27341,m_27342,top_level,known_externs);
}

var G__27343 = cljs.core.next(ks);
ks = G__27343;
continue;
} else {
return null;
}
break;
}
}));

(cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4);

