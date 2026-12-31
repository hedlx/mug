goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23236){
var vec__23237 = p__23236;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23237,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23237,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,v,i);
}),cljs.core.PersistentArrayMap.EMPTY,cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (a,b){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a,b], null);
}),sources));
});
/**
 * Take a seq of source file names and return a comparator
 * that can be used to construct a sorted map. For reverse
 * source maps.
 */
cljs.source_map.source_compare = (function cljs$source_map$source_compare(sources){
var sources__$1 = cljs.source_map.indexed_sources(sources);
return (function (a,b){
return cljs.core.compare((sources__$1.cljs$core$IFn$_invoke$arity$1 ? sources__$1.cljs$core$IFn$_invoke$arity$1(a) : sources__$1.call(null,a)),(sources__$1.cljs$core$IFn$_invoke$arity$1 ? sources__$1.cljs$core$IFn$_invoke$arity$1(b) : sources__$1.call(null,b)));
});
});
/**
 * Take a source map segment represented as a vector
 * and return a map.
 */
cljs.source_map.seg__GT_map = (function cljs$source_map$seg__GT_map(seg,source_map){
var vec__23240 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(4),null);
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"gcol","gcol",309250807),gcol,new cljs.core.Keyword(null,"source","source",-433931539),(cljs.source_map.goog$module$goog$object.get(source_map,"sources")[source]),new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"name","name",1843675177),(function (){var temp__5825__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(seg));
if(cljs.core.truth_(temp__5825__auto__)){
var name__$1 = temp__5825__auto__;
return (cljs.source_map.goog$module$goog$object.get(source_map,"names")[name__$1]);
} else {
return null;
}
})()], null);
});
/**
 * Combine a source map segment vector and a relative
 * source map segment vector and combine them to get
 * an absolute segment posititon information as a vector.
 */
cljs.source_map.seg_combine = (function cljs$source_map$seg_combine(seg,relseg){
var vec__23244 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244,(4),null);
var vec__23247 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247,(4),null);
var nseg = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(gcol + rgcol),((function (){var or__5162__auto__ = source;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})() + rsource),((function (){var or__5162__auto__ = line;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})() + rline),((function (){var or__5162__auto__ = col;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})() + rcol),((function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})() + rname)], null);
if(cljs.core.truth_(name)){
return cljs.core.with_meta(nseg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),(name + rname)], null));
} else {
return nseg;
}
});
/**
 * Helper for decode-reverse. Take a reverse source map and
 *   update it with a segment map.
 */
cljs.source_map.update_reverse_result = (function cljs$source_map$update_reverse_result(result,segmap,gline){
var map__23254 = segmap;
var map__23254__$1 = cljs.core.__destructure_map(map__23254);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23254__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23254__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23254__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23254__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23254__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gline","gline",-1086242431),gline,new cljs.core.Keyword(null,"gcol","gcol",309250807),gcol], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [source], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [line], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [col], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (v){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(v,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a reverse source map
 *   mapping original ClojureScript source locations to the generated
 *   JavaScript.
 */
cljs.source_map.decode_reverse = (function cljs$source_map$decode_reverse(var_args){
var G__23256 = arguments.length;
switch (G__23256) {
case 1:
return cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$1 = (function (source_map){
return cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$2(cljs.source_map.goog$module$goog$object.get(source_map,"mappings"),source_map);
}));

(cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$2 = (function (mappings,source_map){
var sources = cljs.source_map.goog$module$goog$object.get(source_map,"sources");
var relseg_init = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0),(0),(0),(0)], null);
var lines = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(mappings,/;/));
var gline = (0);
var lines__$1 = lines;
var relseg = relseg_init;
var result = cljs.core.sorted_map_by(cljs.source_map.source_compare(sources));
while(true){
if(lines__$1){
var line = cljs.core.first(lines__$1);
var vec__23264 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24297 = cljs.core.next(segs__$1);
var G__24298 = nrelseg;
var G__24299 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24297;
relseg__$1 = G__24298;
result__$1 = G__24299;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23264,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23264,(1),null);
var G__24300 = (gline + (1));
var G__24301 = cljs.core.next(lines__$1);
var G__24302 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24303 = result__$1;
gline = G__24300;
lines__$1 = G__24301;
relseg = G__24302;
result = G__24303;
continue;
} else {
return result;
}
break;
}
}));

(cljs.source_map.decode_reverse.cljs$lang$maxFixedArity = 2);

/**
 * Helper for decode. Take a source map and update it based on a
 *   segment map.
 */
cljs.source_map.update_result = (function cljs$source_map$update_result(result,segmap,gline){
var map__23270 = segmap;
var map__23270__$1 = cljs.core.__destructure_map(map__23270);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23270__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23270__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23270__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23270__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23270__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23269_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23269_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23276 = arguments.length;
switch (G__23276) {
case 1:
return cljs.source_map.decode.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.source_map.decode.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.source_map.decode.cljs$core$IFn$_invoke$arity$1 = (function (source_map){
return cljs.source_map.decode.cljs$core$IFn$_invoke$arity$2(cljs.source_map.goog$module$goog$object.get(source_map,"mappings"),source_map);
}));

(cljs.source_map.decode.cljs$core$IFn$_invoke$arity$2 = (function (mappings,source_map){
var sources = cljs.source_map.goog$module$goog$object.get(source_map,"sources");
var relseg_init = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0),(0),(0),(0)], null);
var lines = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(mappings,/;/));
var gline = (0);
var lines__$1 = lines;
var relseg = relseg_init;
var result = cljs.core.PersistentArrayMap.EMPTY;
while(true){
if(lines__$1){
var line = cljs.core.first(lines__$1);
var vec__23288 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24305 = cljs.core.next(segs__$1);
var G__24306 = nrelseg;
var G__24307 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24305;
relseg__$1 = G__24306;
result__$1 = G__24307;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23288,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23288,(1),null);
var G__24308 = (gline + (1));
var G__24309 = cljs.core.next(lines__$1);
var G__24310 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24311 = result__$1;
gline = G__24308;
lines__$1 = G__24309;
relseg = G__24310;
result = G__24311;
continue;
} else {
return result;
}
break;
}
}));

(cljs.source_map.decode.cljs$lang$maxFixedArity = 2);

/**
 * Take a nested sorted map encoding line and column information
 * for a file and return a vector of vectors of encoded segments.
 * Each vector represents a line, and the internal vectors are segments
 * representing the contents of the line.
 */
cljs.source_map.lines__GT_segs = (function cljs$source_map$lines__GT_segs(lines){
var relseg = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0),(0),(0),(0)], null));
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (segs,cols){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23296){
var vec__23297 = p__23296;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23302){
var vec__23303 = p__23302;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(4),null);
var seg = vec__23303;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23308){
var vec__23309 = p__23308;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol,sidx,line,col,(function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return lname;
}
})()], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cols__$1,cljs.source_map.base64_vlq.encode(offset));
}),cljs.core.PersistentVector.EMPTY,cols));
}),cljs.core.PersistentVector.EMPTY,lines);
});
/**
 * Take an internal source map representation represented as nested
 * sorted maps of file, line, column and return a source map v3 JSON
 * string.
 */
cljs.source_map.encode = (function cljs$source_map$encode(m,opts){
var lines = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentVector.EMPTY], null));
var names__GT_idx = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var name_idx = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var preamble_lines = cljs.core.take.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"preamble-line-count","preamble-line-count",-659949744).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),cljs.core.repeat.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY));
var info__GT_segv = (function (info,source_idx,line,col){
var segv = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"gcol","gcol",309250807).cljs$core$IFn$_invoke$arity$1(info),source_idx,line,col], null);
var temp__5823__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info);
if(cljs.core.truth_(temp__5823__auto__)){
var name = temp__5823__auto__;
var idx = (function (){var temp__5823__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(names__GT_idx),name);
if(cljs.core.truth_(temp__5823__auto____$1)){
var idx = temp__5823__auto____$1;
return idx;
} else {
var cidx = cljs.core.deref(name_idx);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(names__GT_idx,cljs.core.assoc,name,cidx);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(name_idx,cljs.core.inc);

return cidx;
}
})();
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segv,idx);
} else {
return segv;
}
});
var encode_cols = (function (infos,source_idx,line,col){
var seq__23319 = cljs.core.seq(infos);
var chunk__23320 = null;
var count__23321 = (0);
var i__23322 = (0);
while(true){
if((i__23322 < count__23321)){
var info = chunk__23320.cljs$core$IIndexed$_nth$arity$2(null,i__23322);
var segv_24318 = info__GT_segv(info,source_idx,line,col);
var gline_24319 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24320 = cljs.core.count(cljs.core.deref(lines));
if((gline_24319 > (lc_24320 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23319,chunk__23320,count__23321,i__23322,segv_24318,gline_24319,lc_24320,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24319 - (lc_24320 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24318], null));
});})(seq__23319,chunk__23320,count__23321,i__23322,segv_24318,gline_24319,lc_24320,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23319,chunk__23320,count__23321,i__23322,segv_24318,gline_24319,lc_24320,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24319], null),cljs.core.conj,segv_24318);
});})(seq__23319,chunk__23320,count__23321,i__23322,segv_24318,gline_24319,lc_24320,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24321 = seq__23319;
var G__24322 = chunk__23320;
var G__24323 = count__23321;
var G__24324 = (i__23322 + (1));
seq__23319 = G__24321;
chunk__23320 = G__24322;
count__23321 = G__24323;
i__23322 = G__24324;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23319);
if(temp__5825__auto__){
var seq__23319__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23319__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23319__$1);
var G__24325 = cljs.core.chunk_rest(seq__23319__$1);
var G__24326 = c__5694__auto__;
var G__24327 = cljs.core.count(c__5694__auto__);
var G__24328 = (0);
seq__23319 = G__24325;
chunk__23320 = G__24326;
count__23321 = G__24327;
i__23322 = G__24328;
continue;
} else {
var info = cljs.core.first(seq__23319__$1);
var segv_24329 = info__GT_segv(info,source_idx,line,col);
var gline_24330 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24331 = cljs.core.count(cljs.core.deref(lines));
if((gline_24330 > (lc_24331 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23319,chunk__23320,count__23321,i__23322,segv_24329,gline_24330,lc_24331,info,seq__23319__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24330 - (lc_24331 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24329], null));
});})(seq__23319,chunk__23320,count__23321,i__23322,segv_24329,gline_24330,lc_24331,info,seq__23319__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23319,chunk__23320,count__23321,i__23322,segv_24329,gline_24330,lc_24331,info,seq__23319__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24330], null),cljs.core.conj,segv_24329);
});})(seq__23319,chunk__23320,count__23321,i__23322,segv_24329,gline_24330,lc_24331,info,seq__23319__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24332 = cljs.core.next(seq__23319__$1);
var G__24333 = null;
var G__24334 = (0);
var G__24335 = (0);
seq__23319 = G__24332;
chunk__23320 = G__24333;
count__23321 = G__24334;
i__23322 = G__24335;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23333_24338 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23334_24339 = null;
var count__23335_24340 = (0);
var i__23336_24341 = (0);
while(true){
if((i__23336_24341 < count__23335_24340)){
var vec__23543_24342 = chunk__23334_24339.cljs$core$IIndexed$_nth$arity$2(null,i__23336_24341);
var source_idx_24343 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23543_24342,(0),null);
var vec__23547_24344 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23543_24342,(1),null);
var __24345 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23547_24344,(0),null);
var lines_24346__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23547_24344,(1),null);
var seq__23550_24349 = cljs.core.seq(lines_24346__$1);
var chunk__23551_24350 = null;
var count__23552_24351 = (0);
var i__23553_24352 = (0);
while(true){
if((i__23553_24352 < count__23552_24351)){
var vec__23604_24353 = chunk__23551_24350.cljs$core$IIndexed$_nth$arity$2(null,i__23553_24352);
var line_24354 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23604_24353,(0),null);
var cols_24355 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23604_24353,(1),null);
var seq__23607_24357 = cljs.core.seq(cols_24355);
var chunk__23608_24358 = null;
var count__23609_24359 = (0);
var i__23610_24360 = (0);
while(true){
if((i__23610_24360 < count__23609_24359)){
var vec__23632_24361 = chunk__23608_24358.cljs$core$IIndexed$_nth$arity$2(null,i__23610_24360);
var col_24362 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23632_24361,(0),null);
var infos_24363 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23632_24361,(1),null);
encode_cols(infos_24363,source_idx_24343,line_24354,col_24362);


var G__24364 = seq__23607_24357;
var G__24365 = chunk__23608_24358;
var G__24366 = count__23609_24359;
var G__24367 = (i__23610_24360 + (1));
seq__23607_24357 = G__24364;
chunk__23608_24358 = G__24365;
count__23609_24359 = G__24366;
i__23610_24360 = G__24367;
continue;
} else {
var temp__5825__auto___24368 = cljs.core.seq(seq__23607_24357);
if(temp__5825__auto___24368){
var seq__23607_24369__$1 = temp__5825__auto___24368;
if(cljs.core.chunked_seq_QMARK_(seq__23607_24369__$1)){
var c__5694__auto___24370 = cljs.core.chunk_first(seq__23607_24369__$1);
var G__24371 = cljs.core.chunk_rest(seq__23607_24369__$1);
var G__24372 = c__5694__auto___24370;
var G__24373 = cljs.core.count(c__5694__auto___24370);
var G__24374 = (0);
seq__23607_24357 = G__24371;
chunk__23608_24358 = G__24372;
count__23609_24359 = G__24373;
i__23610_24360 = G__24374;
continue;
} else {
var vec__23635_24375 = cljs.core.first(seq__23607_24369__$1);
var col_24376 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23635_24375,(0),null);
var infos_24377 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23635_24375,(1),null);
encode_cols(infos_24377,source_idx_24343,line_24354,col_24376);


var G__24378 = cljs.core.next(seq__23607_24369__$1);
var G__24379 = null;
var G__24380 = (0);
var G__24381 = (0);
seq__23607_24357 = G__24378;
chunk__23608_24358 = G__24379;
count__23609_24359 = G__24380;
i__23610_24360 = G__24381;
continue;
}
} else {
}
}
break;
}


var G__24382 = seq__23550_24349;
var G__24383 = chunk__23551_24350;
var G__24384 = count__23552_24351;
var G__24385 = (i__23553_24352 + (1));
seq__23550_24349 = G__24382;
chunk__23551_24350 = G__24383;
count__23552_24351 = G__24384;
i__23553_24352 = G__24385;
continue;
} else {
var temp__5825__auto___24390 = cljs.core.seq(seq__23550_24349);
if(temp__5825__auto___24390){
var seq__23550_24391__$1 = temp__5825__auto___24390;
if(cljs.core.chunked_seq_QMARK_(seq__23550_24391__$1)){
var c__5694__auto___24392 = cljs.core.chunk_first(seq__23550_24391__$1);
var G__24393 = cljs.core.chunk_rest(seq__23550_24391__$1);
var G__24394 = c__5694__auto___24392;
var G__24395 = cljs.core.count(c__5694__auto___24392);
var G__24396 = (0);
seq__23550_24349 = G__24393;
chunk__23551_24350 = G__24394;
count__23552_24351 = G__24395;
i__23553_24352 = G__24396;
continue;
} else {
var vec__23638_24397 = cljs.core.first(seq__23550_24391__$1);
var line_24398 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638_24397,(0),null);
var cols_24399 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638_24397,(1),null);
var seq__23643_24400 = cljs.core.seq(cols_24399);
var chunk__23644_24401 = null;
var count__23645_24402 = (0);
var i__23646_24403 = (0);
while(true){
if((i__23646_24403 < count__23645_24402)){
var vec__23653_24404 = chunk__23644_24401.cljs$core$IIndexed$_nth$arity$2(null,i__23646_24403);
var col_24405 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23653_24404,(0),null);
var infos_24406 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23653_24404,(1),null);
encode_cols(infos_24406,source_idx_24343,line_24398,col_24405);


var G__24407 = seq__23643_24400;
var G__24408 = chunk__23644_24401;
var G__24409 = count__23645_24402;
var G__24410 = (i__23646_24403 + (1));
seq__23643_24400 = G__24407;
chunk__23644_24401 = G__24408;
count__23645_24402 = G__24409;
i__23646_24403 = G__24410;
continue;
} else {
var temp__5825__auto___24411__$1 = cljs.core.seq(seq__23643_24400);
if(temp__5825__auto___24411__$1){
var seq__23643_24412__$1 = temp__5825__auto___24411__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23643_24412__$1)){
var c__5694__auto___24413 = cljs.core.chunk_first(seq__23643_24412__$1);
var G__24414 = cljs.core.chunk_rest(seq__23643_24412__$1);
var G__24415 = c__5694__auto___24413;
var G__24416 = cljs.core.count(c__5694__auto___24413);
var G__24417 = (0);
seq__23643_24400 = G__24414;
chunk__23644_24401 = G__24415;
count__23645_24402 = G__24416;
i__23646_24403 = G__24417;
continue;
} else {
var vec__23656_24418 = cljs.core.first(seq__23643_24412__$1);
var col_24419 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23656_24418,(0),null);
var infos_24420 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23656_24418,(1),null);
encode_cols(infos_24420,source_idx_24343,line_24398,col_24419);


var G__24421 = cljs.core.next(seq__23643_24412__$1);
var G__24422 = null;
var G__24423 = (0);
var G__24424 = (0);
seq__23643_24400 = G__24421;
chunk__23644_24401 = G__24422;
count__23645_24402 = G__24423;
i__23646_24403 = G__24424;
continue;
}
} else {
}
}
break;
}


var G__24425 = cljs.core.next(seq__23550_24391__$1);
var G__24426 = null;
var G__24427 = (0);
var G__24428 = (0);
seq__23550_24349 = G__24425;
chunk__23551_24350 = G__24426;
count__23552_24351 = G__24427;
i__23553_24352 = G__24428;
continue;
}
} else {
}
}
break;
}


var G__24429 = seq__23333_24338;
var G__24430 = chunk__23334_24339;
var G__24431 = count__23335_24340;
var G__24432 = (i__23336_24341 + (1));
seq__23333_24338 = G__24429;
chunk__23334_24339 = G__24430;
count__23335_24340 = G__24431;
i__23336_24341 = G__24432;
continue;
} else {
var temp__5825__auto___24433 = cljs.core.seq(seq__23333_24338);
if(temp__5825__auto___24433){
var seq__23333_24434__$1 = temp__5825__auto___24433;
if(cljs.core.chunked_seq_QMARK_(seq__23333_24434__$1)){
var c__5694__auto___24435 = cljs.core.chunk_first(seq__23333_24434__$1);
var G__24436 = cljs.core.chunk_rest(seq__23333_24434__$1);
var G__24437 = c__5694__auto___24435;
var G__24438 = cljs.core.count(c__5694__auto___24435);
var G__24439 = (0);
seq__23333_24338 = G__24436;
chunk__23334_24339 = G__24437;
count__23335_24340 = G__24438;
i__23336_24341 = G__24439;
continue;
} else {
var vec__23669_24440 = cljs.core.first(seq__23333_24434__$1);
var source_idx_24441 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23669_24440,(0),null);
var vec__23672_24442 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23669_24440,(1),null);
var __24443 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23672_24442,(0),null);
var lines_24444__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23672_24442,(1),null);
var seq__23675_24445 = cljs.core.seq(lines_24444__$1);
var chunk__23676_24446 = null;
var count__23677_24447 = (0);
var i__23678_24448 = (0);
while(true){
if((i__23678_24448 < count__23677_24447)){
var vec__23750_24449 = chunk__23676_24446.cljs$core$IIndexed$_nth$arity$2(null,i__23678_24448);
var line_24450 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23750_24449,(0),null);
var cols_24451 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23750_24449,(1),null);
var seq__23753_24452 = cljs.core.seq(cols_24451);
var chunk__23754_24453 = null;
var count__23755_24454 = (0);
var i__23756_24455 = (0);
while(true){
if((i__23756_24455 < count__23755_24454)){
var vec__23763_24456 = chunk__23754_24453.cljs$core$IIndexed$_nth$arity$2(null,i__23756_24455);
var col_24457 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23763_24456,(0),null);
var infos_24458 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23763_24456,(1),null);
encode_cols(infos_24458,source_idx_24441,line_24450,col_24457);


var G__24459 = seq__23753_24452;
var G__24460 = chunk__23754_24453;
var G__24461 = count__23755_24454;
var G__24462 = (i__23756_24455 + (1));
seq__23753_24452 = G__24459;
chunk__23754_24453 = G__24460;
count__23755_24454 = G__24461;
i__23756_24455 = G__24462;
continue;
} else {
var temp__5825__auto___24463__$1 = cljs.core.seq(seq__23753_24452);
if(temp__5825__auto___24463__$1){
var seq__23753_24464__$1 = temp__5825__auto___24463__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23753_24464__$1)){
var c__5694__auto___24465 = cljs.core.chunk_first(seq__23753_24464__$1);
var G__24466 = cljs.core.chunk_rest(seq__23753_24464__$1);
var G__24467 = c__5694__auto___24465;
var G__24468 = cljs.core.count(c__5694__auto___24465);
var G__24469 = (0);
seq__23753_24452 = G__24466;
chunk__23754_24453 = G__24467;
count__23755_24454 = G__24468;
i__23756_24455 = G__24469;
continue;
} else {
var vec__23766_24470 = cljs.core.first(seq__23753_24464__$1);
var col_24471 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23766_24470,(0),null);
var infos_24472 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23766_24470,(1),null);
encode_cols(infos_24472,source_idx_24441,line_24450,col_24471);


var G__24473 = cljs.core.next(seq__23753_24464__$1);
var G__24474 = null;
var G__24475 = (0);
var G__24476 = (0);
seq__23753_24452 = G__24473;
chunk__23754_24453 = G__24474;
count__23755_24454 = G__24475;
i__23756_24455 = G__24476;
continue;
}
} else {
}
}
break;
}


var G__24477 = seq__23675_24445;
var G__24478 = chunk__23676_24446;
var G__24479 = count__23677_24447;
var G__24480 = (i__23678_24448 + (1));
seq__23675_24445 = G__24477;
chunk__23676_24446 = G__24478;
count__23677_24447 = G__24479;
i__23678_24448 = G__24480;
continue;
} else {
var temp__5825__auto___24481__$1 = cljs.core.seq(seq__23675_24445);
if(temp__5825__auto___24481__$1){
var seq__23675_24482__$1 = temp__5825__auto___24481__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23675_24482__$1)){
var c__5694__auto___24483 = cljs.core.chunk_first(seq__23675_24482__$1);
var G__24484 = cljs.core.chunk_rest(seq__23675_24482__$1);
var G__24485 = c__5694__auto___24483;
var G__24486 = cljs.core.count(c__5694__auto___24483);
var G__24487 = (0);
seq__23675_24445 = G__24484;
chunk__23676_24446 = G__24485;
count__23677_24447 = G__24486;
i__23678_24448 = G__24487;
continue;
} else {
var vec__23769_24488 = cljs.core.first(seq__23675_24482__$1);
var line_24489 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23769_24488,(0),null);
var cols_24490 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23769_24488,(1),null);
var seq__23772_24491 = cljs.core.seq(cols_24490);
var chunk__23773_24492 = null;
var count__23774_24493 = (0);
var i__23775_24494 = (0);
while(true){
if((i__23775_24494 < count__23774_24493)){
var vec__23790_24495 = chunk__23773_24492.cljs$core$IIndexed$_nth$arity$2(null,i__23775_24494);
var col_24496 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23790_24495,(0),null);
var infos_24497 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23790_24495,(1),null);
encode_cols(infos_24497,source_idx_24441,line_24489,col_24496);


var G__24498 = seq__23772_24491;
var G__24499 = chunk__23773_24492;
var G__24500 = count__23774_24493;
var G__24501 = (i__23775_24494 + (1));
seq__23772_24491 = G__24498;
chunk__23773_24492 = G__24499;
count__23774_24493 = G__24500;
i__23775_24494 = G__24501;
continue;
} else {
var temp__5825__auto___24502__$2 = cljs.core.seq(seq__23772_24491);
if(temp__5825__auto___24502__$2){
var seq__23772_24503__$1 = temp__5825__auto___24502__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23772_24503__$1)){
var c__5694__auto___24504 = cljs.core.chunk_first(seq__23772_24503__$1);
var G__24505 = cljs.core.chunk_rest(seq__23772_24503__$1);
var G__24506 = c__5694__auto___24504;
var G__24507 = cljs.core.count(c__5694__auto___24504);
var G__24508 = (0);
seq__23772_24491 = G__24505;
chunk__23773_24492 = G__24506;
count__23774_24493 = G__24507;
i__23775_24494 = G__24508;
continue;
} else {
var vec__23796_24509 = cljs.core.first(seq__23772_24503__$1);
var col_24510 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23796_24509,(0),null);
var infos_24511 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23796_24509,(1),null);
encode_cols(infos_24511,source_idx_24441,line_24489,col_24510);


var G__24512 = cljs.core.next(seq__23772_24503__$1);
var G__24513 = null;
var G__24514 = (0);
var G__24515 = (0);
seq__23772_24491 = G__24512;
chunk__23773_24492 = G__24513;
count__23774_24493 = G__24514;
i__23775_24494 = G__24515;
continue;
}
} else {
}
}
break;
}


var G__24516 = cljs.core.next(seq__23675_24482__$1);
var G__24517 = null;
var G__24518 = (0);
var G__24519 = (0);
seq__23675_24445 = G__24516;
chunk__23676_24446 = G__24517;
count__23677_24447 = G__24518;
i__23678_24448 = G__24519;
continue;
}
} else {
}
}
break;
}


var G__24520 = cljs.core.next(seq__23333_24434__$1);
var G__24521 = null;
var G__24522 = (0);
var G__24523 = (0);
seq__23333_24338 = G__24520;
chunk__23334_24339 = G__24521;
count__23335_24340 = G__24522;
i__23336_24341 = G__24523;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23799 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23316_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23316_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23317_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23317_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23318_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23318_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23802 = G__23799;
cljs.source_map.goog$module$goog$object.set(G__23802,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23802;
} else {
return G__23799;
}
})();
return JSON.stringify(source_map_file_contents);
});
/**
 * Merge an internal source map representation of a single
 * ClojureScript file mapping original to generated with a
 * second source map mapping original JS to generated JS.
 * The is to support source maps that work through multiple
 * compilation steps like Google Closure optimization passes.
 */
cljs.source_map.merge_source_maps = (function cljs$source_map$merge_source_maps(cljs_map,js_map){
var line_map_seq = cljs.core.seq(cljs_map);
var new_lines = cljs.core.sorted_map();
while(true){
if(line_map_seq){
var vec__23803 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23803,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23803,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23806 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23806,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23806,(1),null);
var G__24540 = cljs.core.next(col_map_seq);
var G__24541 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23806,col,infos,vec__23803,line,col_map){
return (function (v,p__23809){
var map__23810 = p__23809;
var map__23810__$1 = cljs.core.__destructure_map(map__23810);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23810__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23810__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23806,col,infos,vec__23803,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24540;
new_cols = G__24541;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24548 = cljs.core.next(line_map_seq);
var G__24549 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24548;
new_lines = G__24549;
continue;
} else {
return new_lines;
}
break;
}
});
/**
 * Given a ClojureScript to JavaScript source map, invert it. Useful when
 * mapping JavaScript stack traces when environment support is unavailable.
 */
cljs.source_map.invert_reverse_map = (function cljs$source_map$invert_reverse_map(reverse_map){
var inverted = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.sorted_map());
var seq__23843_24550 = cljs.core.seq(reverse_map);
var chunk__23844_24551 = null;
var count__23845_24552 = (0);
var i__23846_24553 = (0);
while(true){
if((i__23846_24553 < count__23845_24552)){
var vec__24060_24554 = chunk__23844_24551.cljs$core$IIndexed$_nth$arity$2(null,i__23846_24553);
var line_24555 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24060_24554,(0),null);
var columns_24556 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24060_24554,(1),null);
var seq__24063_24557 = cljs.core.seq(columns_24556);
var chunk__24064_24558 = null;
var count__24065_24559 = (0);
var i__24066_24560 = (0);
while(true){
if((i__24066_24560 < count__24065_24559)){
var vec__24123_24561 = chunk__24064_24558.cljs$core$IIndexed$_nth$arity$2(null,i__24066_24560);
var column_24562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24123_24561,(0),null);
var column_info_24563 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24123_24561,(1),null);
var seq__24126_24564 = cljs.core.seq(column_info_24563);
var chunk__24127_24565 = null;
var count__24128_24566 = (0);
var i__24129_24567 = (0);
while(true){
if((i__24129_24567 < count__24128_24566)){
var map__24142_24568 = chunk__24127_24565.cljs$core$IIndexed$_nth$arity$2(null,i__24129_24567);
var map__24142_24569__$1 = cljs.core.__destructure_map(map__24142_24568);
var gline_24570 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24142_24569__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24571 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24142_24569__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24572 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24142_24569__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24570], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24126_24564,chunk__24127_24565,count__24128_24566,i__24129_24567,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24142_24568,map__24142_24569__$1,gline_24570,gcol_24571,name_24572,vec__24123_24561,column_24562,column_info_24563,vec__24060_24554,line_24555,columns_24556,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24571], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24555,new cljs.core.Keyword(null,"col","col",-1959363084),column_24562,new cljs.core.Keyword(null,"name","name",1843675177),name_24572], null));
});})(seq__24126_24564,chunk__24127_24565,count__24128_24566,i__24129_24567,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24142_24568,map__24142_24569__$1,gline_24570,gcol_24571,name_24572,vec__24123_24561,column_24562,column_info_24563,vec__24060_24554,line_24555,columns_24556,inverted))
,cljs.core.sorted_map()));


var G__24577 = seq__24126_24564;
var G__24578 = chunk__24127_24565;
var G__24579 = count__24128_24566;
var G__24580 = (i__24129_24567 + (1));
seq__24126_24564 = G__24577;
chunk__24127_24565 = G__24578;
count__24128_24566 = G__24579;
i__24129_24567 = G__24580;
continue;
} else {
var temp__5825__auto___24581 = cljs.core.seq(seq__24126_24564);
if(temp__5825__auto___24581){
var seq__24126_24582__$1 = temp__5825__auto___24581;
if(cljs.core.chunked_seq_QMARK_(seq__24126_24582__$1)){
var c__5694__auto___24583 = cljs.core.chunk_first(seq__24126_24582__$1);
var G__24584 = cljs.core.chunk_rest(seq__24126_24582__$1);
var G__24585 = c__5694__auto___24583;
var G__24586 = cljs.core.count(c__5694__auto___24583);
var G__24587 = (0);
seq__24126_24564 = G__24584;
chunk__24127_24565 = G__24585;
count__24128_24566 = G__24586;
i__24129_24567 = G__24587;
continue;
} else {
var map__24143_24589 = cljs.core.first(seq__24126_24582__$1);
var map__24143_24590__$1 = cljs.core.__destructure_map(map__24143_24589);
var gline_24591 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24143_24590__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24592 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24143_24590__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24593 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24143_24590__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24591], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24126_24564,chunk__24127_24565,count__24128_24566,i__24129_24567,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24143_24589,map__24143_24590__$1,gline_24591,gcol_24592,name_24593,seq__24126_24582__$1,temp__5825__auto___24581,vec__24123_24561,column_24562,column_info_24563,vec__24060_24554,line_24555,columns_24556,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24592], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24555,new cljs.core.Keyword(null,"col","col",-1959363084),column_24562,new cljs.core.Keyword(null,"name","name",1843675177),name_24593], null));
});})(seq__24126_24564,chunk__24127_24565,count__24128_24566,i__24129_24567,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24143_24589,map__24143_24590__$1,gline_24591,gcol_24592,name_24593,seq__24126_24582__$1,temp__5825__auto___24581,vec__24123_24561,column_24562,column_info_24563,vec__24060_24554,line_24555,columns_24556,inverted))
,cljs.core.sorted_map()));


var G__24597 = cljs.core.next(seq__24126_24582__$1);
var G__24598 = null;
var G__24599 = (0);
var G__24600 = (0);
seq__24126_24564 = G__24597;
chunk__24127_24565 = G__24598;
count__24128_24566 = G__24599;
i__24129_24567 = G__24600;
continue;
}
} else {
}
}
break;
}


var G__24601 = seq__24063_24557;
var G__24602 = chunk__24064_24558;
var G__24603 = count__24065_24559;
var G__24604 = (i__24066_24560 + (1));
seq__24063_24557 = G__24601;
chunk__24064_24558 = G__24602;
count__24065_24559 = G__24603;
i__24066_24560 = G__24604;
continue;
} else {
var temp__5825__auto___24605 = cljs.core.seq(seq__24063_24557);
if(temp__5825__auto___24605){
var seq__24063_24606__$1 = temp__5825__auto___24605;
if(cljs.core.chunked_seq_QMARK_(seq__24063_24606__$1)){
var c__5694__auto___24607 = cljs.core.chunk_first(seq__24063_24606__$1);
var G__24608 = cljs.core.chunk_rest(seq__24063_24606__$1);
var G__24609 = c__5694__auto___24607;
var G__24610 = cljs.core.count(c__5694__auto___24607);
var G__24611 = (0);
seq__24063_24557 = G__24608;
chunk__24064_24558 = G__24609;
count__24065_24559 = G__24610;
i__24066_24560 = G__24611;
continue;
} else {
var vec__24144_24612 = cljs.core.first(seq__24063_24606__$1);
var column_24613 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24144_24612,(0),null);
var column_info_24614 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24144_24612,(1),null);
var seq__24147_24615 = cljs.core.seq(column_info_24614);
var chunk__24148_24616 = null;
var count__24149_24617 = (0);
var i__24150_24618 = (0);
while(true){
if((i__24150_24618 < count__24149_24617)){
var map__24170_24619 = chunk__24148_24616.cljs$core$IIndexed$_nth$arity$2(null,i__24150_24618);
var map__24170_24620__$1 = cljs.core.__destructure_map(map__24170_24619);
var gline_24621 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24170_24620__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24622 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24170_24620__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24623 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24170_24620__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24621], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24147_24615,chunk__24148_24616,count__24149_24617,i__24150_24618,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24170_24619,map__24170_24620__$1,gline_24621,gcol_24622,name_24623,vec__24144_24612,column_24613,column_info_24614,seq__24063_24606__$1,temp__5825__auto___24605,vec__24060_24554,line_24555,columns_24556,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24622], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24555,new cljs.core.Keyword(null,"col","col",-1959363084),column_24613,new cljs.core.Keyword(null,"name","name",1843675177),name_24623], null));
});})(seq__24147_24615,chunk__24148_24616,count__24149_24617,i__24150_24618,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24170_24619,map__24170_24620__$1,gline_24621,gcol_24622,name_24623,vec__24144_24612,column_24613,column_info_24614,seq__24063_24606__$1,temp__5825__auto___24605,vec__24060_24554,line_24555,columns_24556,inverted))
,cljs.core.sorted_map()));


var G__24639 = seq__24147_24615;
var G__24640 = chunk__24148_24616;
var G__24641 = count__24149_24617;
var G__24642 = (i__24150_24618 + (1));
seq__24147_24615 = G__24639;
chunk__24148_24616 = G__24640;
count__24149_24617 = G__24641;
i__24150_24618 = G__24642;
continue;
} else {
var temp__5825__auto___24643__$1 = cljs.core.seq(seq__24147_24615);
if(temp__5825__auto___24643__$1){
var seq__24147_24644__$1 = temp__5825__auto___24643__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24147_24644__$1)){
var c__5694__auto___24645 = cljs.core.chunk_first(seq__24147_24644__$1);
var G__24646 = cljs.core.chunk_rest(seq__24147_24644__$1);
var G__24647 = c__5694__auto___24645;
var G__24648 = cljs.core.count(c__5694__auto___24645);
var G__24649 = (0);
seq__24147_24615 = G__24646;
chunk__24148_24616 = G__24647;
count__24149_24617 = G__24648;
i__24150_24618 = G__24649;
continue;
} else {
var map__24171_24652 = cljs.core.first(seq__24147_24644__$1);
var map__24171_24653__$1 = cljs.core.__destructure_map(map__24171_24652);
var gline_24654 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24171_24653__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24655 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24171_24653__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24656 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24171_24653__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24654], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24147_24615,chunk__24148_24616,count__24149_24617,i__24150_24618,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24171_24652,map__24171_24653__$1,gline_24654,gcol_24655,name_24656,seq__24147_24644__$1,temp__5825__auto___24643__$1,vec__24144_24612,column_24613,column_info_24614,seq__24063_24606__$1,temp__5825__auto___24605,vec__24060_24554,line_24555,columns_24556,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24655], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24555,new cljs.core.Keyword(null,"col","col",-1959363084),column_24613,new cljs.core.Keyword(null,"name","name",1843675177),name_24656], null));
});})(seq__24147_24615,chunk__24148_24616,count__24149_24617,i__24150_24618,seq__24063_24557,chunk__24064_24558,count__24065_24559,i__24066_24560,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24171_24652,map__24171_24653__$1,gline_24654,gcol_24655,name_24656,seq__24147_24644__$1,temp__5825__auto___24643__$1,vec__24144_24612,column_24613,column_info_24614,seq__24063_24606__$1,temp__5825__auto___24605,vec__24060_24554,line_24555,columns_24556,inverted))
,cljs.core.sorted_map()));


var G__24661 = cljs.core.next(seq__24147_24644__$1);
var G__24662 = null;
var G__24663 = (0);
var G__24664 = (0);
seq__24147_24615 = G__24661;
chunk__24148_24616 = G__24662;
count__24149_24617 = G__24663;
i__24150_24618 = G__24664;
continue;
}
} else {
}
}
break;
}


var G__24665 = cljs.core.next(seq__24063_24606__$1);
var G__24666 = null;
var G__24667 = (0);
var G__24668 = (0);
seq__24063_24557 = G__24665;
chunk__24064_24558 = G__24666;
count__24065_24559 = G__24667;
i__24066_24560 = G__24668;
continue;
}
} else {
}
}
break;
}


var G__24669 = seq__23843_24550;
var G__24670 = chunk__23844_24551;
var G__24671 = count__23845_24552;
var G__24672 = (i__23846_24553 + (1));
seq__23843_24550 = G__24669;
chunk__23844_24551 = G__24670;
count__23845_24552 = G__24671;
i__23846_24553 = G__24672;
continue;
} else {
var temp__5825__auto___24674 = cljs.core.seq(seq__23843_24550);
if(temp__5825__auto___24674){
var seq__23843_24676__$1 = temp__5825__auto___24674;
if(cljs.core.chunked_seq_QMARK_(seq__23843_24676__$1)){
var c__5694__auto___24677 = cljs.core.chunk_first(seq__23843_24676__$1);
var G__24678 = cljs.core.chunk_rest(seq__23843_24676__$1);
var G__24679 = c__5694__auto___24677;
var G__24680 = cljs.core.count(c__5694__auto___24677);
var G__24681 = (0);
seq__23843_24550 = G__24678;
chunk__23844_24551 = G__24679;
count__23845_24552 = G__24680;
i__23846_24553 = G__24681;
continue;
} else {
var vec__24172_24682 = cljs.core.first(seq__23843_24676__$1);
var line_24683 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24172_24682,(0),null);
var columns_24684 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24172_24682,(1),null);
var seq__24175_24685 = cljs.core.seq(columns_24684);
var chunk__24176_24686 = null;
var count__24177_24687 = (0);
var i__24178_24688 = (0);
while(true){
if((i__24178_24688 < count__24177_24687)){
var vec__24234_24689 = chunk__24176_24686.cljs$core$IIndexed$_nth$arity$2(null,i__24178_24688);
var column_24690 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24234_24689,(0),null);
var column_info_24691 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24234_24689,(1),null);
var seq__24237_24693 = cljs.core.seq(column_info_24691);
var chunk__24238_24694 = null;
var count__24239_24695 = (0);
var i__24240_24696 = (0);
while(true){
if((i__24240_24696 < count__24239_24695)){
var map__24247_24700 = chunk__24238_24694.cljs$core$IIndexed$_nth$arity$2(null,i__24240_24696);
var map__24247_24701__$1 = cljs.core.__destructure_map(map__24247_24700);
var gline_24702 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24247_24701__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24703 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24247_24701__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24704 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24247_24701__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24702], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24237_24693,chunk__24238_24694,count__24239_24695,i__24240_24696,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24247_24700,map__24247_24701__$1,gline_24702,gcol_24703,name_24704,vec__24234_24689,column_24690,column_info_24691,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24703], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24683,new cljs.core.Keyword(null,"col","col",-1959363084),column_24690,new cljs.core.Keyword(null,"name","name",1843675177),name_24704], null));
});})(seq__24237_24693,chunk__24238_24694,count__24239_24695,i__24240_24696,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24247_24700,map__24247_24701__$1,gline_24702,gcol_24703,name_24704,vec__24234_24689,column_24690,column_info_24691,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted))
,cljs.core.sorted_map()));


var G__24707 = seq__24237_24693;
var G__24708 = chunk__24238_24694;
var G__24709 = count__24239_24695;
var G__24710 = (i__24240_24696 + (1));
seq__24237_24693 = G__24707;
chunk__24238_24694 = G__24708;
count__24239_24695 = G__24709;
i__24240_24696 = G__24710;
continue;
} else {
var temp__5825__auto___24711__$1 = cljs.core.seq(seq__24237_24693);
if(temp__5825__auto___24711__$1){
var seq__24237_24712__$1 = temp__5825__auto___24711__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24237_24712__$1)){
var c__5694__auto___24713 = cljs.core.chunk_first(seq__24237_24712__$1);
var G__24714 = cljs.core.chunk_rest(seq__24237_24712__$1);
var G__24715 = c__5694__auto___24713;
var G__24716 = cljs.core.count(c__5694__auto___24713);
var G__24717 = (0);
seq__24237_24693 = G__24714;
chunk__24238_24694 = G__24715;
count__24239_24695 = G__24716;
i__24240_24696 = G__24717;
continue;
} else {
var map__24248_24718 = cljs.core.first(seq__24237_24712__$1);
var map__24248_24719__$1 = cljs.core.__destructure_map(map__24248_24718);
var gline_24720 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24248_24719__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24721 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24248_24719__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24722 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24248_24719__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24720], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24237_24693,chunk__24238_24694,count__24239_24695,i__24240_24696,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24248_24718,map__24248_24719__$1,gline_24720,gcol_24721,name_24722,seq__24237_24712__$1,temp__5825__auto___24711__$1,vec__24234_24689,column_24690,column_info_24691,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24721], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24683,new cljs.core.Keyword(null,"col","col",-1959363084),column_24690,new cljs.core.Keyword(null,"name","name",1843675177),name_24722], null));
});})(seq__24237_24693,chunk__24238_24694,count__24239_24695,i__24240_24696,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24248_24718,map__24248_24719__$1,gline_24720,gcol_24721,name_24722,seq__24237_24712__$1,temp__5825__auto___24711__$1,vec__24234_24689,column_24690,column_info_24691,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted))
,cljs.core.sorted_map()));


var G__24792 = cljs.core.next(seq__24237_24712__$1);
var G__24793 = null;
var G__24794 = (0);
var G__24795 = (0);
seq__24237_24693 = G__24792;
chunk__24238_24694 = G__24793;
count__24239_24695 = G__24794;
i__24240_24696 = G__24795;
continue;
}
} else {
}
}
break;
}


var G__24796 = seq__24175_24685;
var G__24797 = chunk__24176_24686;
var G__24798 = count__24177_24687;
var G__24799 = (i__24178_24688 + (1));
seq__24175_24685 = G__24796;
chunk__24176_24686 = G__24797;
count__24177_24687 = G__24798;
i__24178_24688 = G__24799;
continue;
} else {
var temp__5825__auto___24800__$1 = cljs.core.seq(seq__24175_24685);
if(temp__5825__auto___24800__$1){
var seq__24175_24801__$1 = temp__5825__auto___24800__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24175_24801__$1)){
var c__5694__auto___24802 = cljs.core.chunk_first(seq__24175_24801__$1);
var G__24803 = cljs.core.chunk_rest(seq__24175_24801__$1);
var G__24804 = c__5694__auto___24802;
var G__24805 = cljs.core.count(c__5694__auto___24802);
var G__24806 = (0);
seq__24175_24685 = G__24803;
chunk__24176_24686 = G__24804;
count__24177_24687 = G__24805;
i__24178_24688 = G__24806;
continue;
} else {
var vec__24260_24807 = cljs.core.first(seq__24175_24801__$1);
var column_24808 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24260_24807,(0),null);
var column_info_24809 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24260_24807,(1),null);
var seq__24263_24810 = cljs.core.seq(column_info_24809);
var chunk__24264_24811 = null;
var count__24265_24812 = (0);
var i__24266_24813 = (0);
while(true){
if((i__24266_24813 < count__24265_24812)){
var map__24269_24814 = chunk__24264_24811.cljs$core$IIndexed$_nth$arity$2(null,i__24266_24813);
var map__24269_24815__$1 = cljs.core.__destructure_map(map__24269_24814);
var gline_24816 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24269_24815__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24817 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24269_24815__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24818 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24269_24815__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24816], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24263_24810,chunk__24264_24811,count__24265_24812,i__24266_24813,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24269_24814,map__24269_24815__$1,gline_24816,gcol_24817,name_24818,vec__24260_24807,column_24808,column_info_24809,seq__24175_24801__$1,temp__5825__auto___24800__$1,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24817], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24683,new cljs.core.Keyword(null,"col","col",-1959363084),column_24808,new cljs.core.Keyword(null,"name","name",1843675177),name_24818], null));
});})(seq__24263_24810,chunk__24264_24811,count__24265_24812,i__24266_24813,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24269_24814,map__24269_24815__$1,gline_24816,gcol_24817,name_24818,vec__24260_24807,column_24808,column_info_24809,seq__24175_24801__$1,temp__5825__auto___24800__$1,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted))
,cljs.core.sorted_map()));


var G__24819 = seq__24263_24810;
var G__24820 = chunk__24264_24811;
var G__24821 = count__24265_24812;
var G__24822 = (i__24266_24813 + (1));
seq__24263_24810 = G__24819;
chunk__24264_24811 = G__24820;
count__24265_24812 = G__24821;
i__24266_24813 = G__24822;
continue;
} else {
var temp__5825__auto___24823__$2 = cljs.core.seq(seq__24263_24810);
if(temp__5825__auto___24823__$2){
var seq__24263_24824__$1 = temp__5825__auto___24823__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24263_24824__$1)){
var c__5694__auto___24825 = cljs.core.chunk_first(seq__24263_24824__$1);
var G__24826 = cljs.core.chunk_rest(seq__24263_24824__$1);
var G__24827 = c__5694__auto___24825;
var G__24828 = cljs.core.count(c__5694__auto___24825);
var G__24829 = (0);
seq__24263_24810 = G__24826;
chunk__24264_24811 = G__24827;
count__24265_24812 = G__24828;
i__24266_24813 = G__24829;
continue;
} else {
var map__24270_24830 = cljs.core.first(seq__24263_24824__$1);
var map__24270_24831__$1 = cljs.core.__destructure_map(map__24270_24830);
var gline_24832 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24270_24831__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24833 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24270_24831__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24834 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24270_24831__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24832], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24263_24810,chunk__24264_24811,count__24265_24812,i__24266_24813,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24270_24830,map__24270_24831__$1,gline_24832,gcol_24833,name_24834,seq__24263_24824__$1,temp__5825__auto___24823__$2,vec__24260_24807,column_24808,column_info_24809,seq__24175_24801__$1,temp__5825__auto___24800__$1,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24833], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24683,new cljs.core.Keyword(null,"col","col",-1959363084),column_24808,new cljs.core.Keyword(null,"name","name",1843675177),name_24834], null));
});})(seq__24263_24810,chunk__24264_24811,count__24265_24812,i__24266_24813,seq__24175_24685,chunk__24176_24686,count__24177_24687,i__24178_24688,seq__23843_24550,chunk__23844_24551,count__23845_24552,i__23846_24553,map__24270_24830,map__24270_24831__$1,gline_24832,gcol_24833,name_24834,seq__24263_24824__$1,temp__5825__auto___24823__$2,vec__24260_24807,column_24808,column_info_24809,seq__24175_24801__$1,temp__5825__auto___24800__$1,vec__24172_24682,line_24683,columns_24684,seq__23843_24676__$1,temp__5825__auto___24674,inverted))
,cljs.core.sorted_map()));


var G__24835 = cljs.core.next(seq__24263_24824__$1);
var G__24836 = null;
var G__24837 = (0);
var G__24838 = (0);
seq__24263_24810 = G__24835;
chunk__24264_24811 = G__24836;
count__24265_24812 = G__24837;
i__24266_24813 = G__24838;
continue;
}
} else {
}
}
break;
}


var G__24839 = cljs.core.next(seq__24175_24801__$1);
var G__24840 = null;
var G__24841 = (0);
var G__24842 = (0);
seq__24175_24685 = G__24839;
chunk__24176_24686 = G__24840;
count__24177_24687 = G__24841;
i__24178_24688 = G__24842;
continue;
}
} else {
}
}
break;
}


var G__24843 = cljs.core.next(seq__23843_24676__$1);
var G__24844 = null;
var G__24845 = (0);
var G__24846 = (0);
seq__23843_24550 = G__24843;
chunk__23844_24551 = G__24844;
count__23845_24552 = G__24845;
i__23846_24553 = G__24846;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
