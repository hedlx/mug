goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22866){
var vec__22867 = p__22866;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22867,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22867,(1),null);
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
var vec__22874 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(4),null);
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
var vec__22885 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22885,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22885,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22885,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22885,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22885,(4),null);
var vec__22888 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22888,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22888,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22888,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22888,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22888,(4),null);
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
var map__22891 = segmap;
var map__22891__$1 = cljs.core.__destructure_map(map__22891);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22891__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22891__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22891__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22891__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22891__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22900 = arguments.length;
switch (G__22900) {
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
var vec__22910 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24342 = cljs.core.next(segs__$1);
var G__24343 = nrelseg;
var G__24344 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24342;
relseg__$1 = G__24343;
result__$1 = G__24344;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22910,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22910,(1),null);
var G__24345 = (gline + (1));
var G__24346 = cljs.core.next(lines__$1);
var G__24347 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24348 = result__$1;
gline = G__24345;
lines__$1 = G__24346;
relseg = G__24347;
result = G__24348;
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
var map__22916 = segmap;
var map__22916__$1 = cljs.core.__destructure_map(map__22916);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22916__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22916__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22916__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22916__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22916__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22915_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22915_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22930 = arguments.length;
switch (G__22930) {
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
var vec__22948 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24351 = cljs.core.next(segs__$1);
var G__24352 = nrelseg;
var G__24354 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24351;
relseg__$1 = G__24352;
result__$1 = G__24354;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22948,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22948,(1),null);
var G__24355 = (gline + (1));
var G__24356 = cljs.core.next(lines__$1);
var G__24357 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24358 = result__$1;
gline = G__24355;
lines__$1 = G__24356;
relseg = G__24357;
result = G__24358;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22959){
var vec__22960 = p__22959;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22960,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22960,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22960,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22960,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22960,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22963){
var vec__22964 = p__22963;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22964,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22964,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22964,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22964,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22964,(4),null);
var seg = vec__22964;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22967){
var vec__22968 = p__22967;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22968,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22968,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22968,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22968,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22968,(4),null);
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
var seq__22989 = cljs.core.seq(infos);
var chunk__22990 = null;
var count__22991 = (0);
var i__22992 = (0);
while(true){
if((i__22992 < count__22991)){
var info = chunk__22990.cljs$core$IIndexed$_nth$arity$2(null,i__22992);
var segv_24374 = info__GT_segv(info,source_idx,line,col);
var gline_24375 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24376 = cljs.core.count(cljs.core.deref(lines));
if((gline_24375 > (lc_24376 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22989,chunk__22990,count__22991,i__22992,segv_24374,gline_24375,lc_24376,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24375 - (lc_24376 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24374], null));
});})(seq__22989,chunk__22990,count__22991,i__22992,segv_24374,gline_24375,lc_24376,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22989,chunk__22990,count__22991,i__22992,segv_24374,gline_24375,lc_24376,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24375], null),cljs.core.conj,segv_24374);
});})(seq__22989,chunk__22990,count__22991,i__22992,segv_24374,gline_24375,lc_24376,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24377 = seq__22989;
var G__24378 = chunk__22990;
var G__24379 = count__22991;
var G__24380 = (i__22992 + (1));
seq__22989 = G__24377;
chunk__22990 = G__24378;
count__22991 = G__24379;
i__22992 = G__24380;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22989);
if(temp__5825__auto__){
var seq__22989__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22989__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22989__$1);
var G__24381 = cljs.core.chunk_rest(seq__22989__$1);
var G__24382 = c__5694__auto__;
var G__24383 = cljs.core.count(c__5694__auto__);
var G__24384 = (0);
seq__22989 = G__24381;
chunk__22990 = G__24382;
count__22991 = G__24383;
i__22992 = G__24384;
continue;
} else {
var info = cljs.core.first(seq__22989__$1);
var segv_24385 = info__GT_segv(info,source_idx,line,col);
var gline_24386 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24387 = cljs.core.count(cljs.core.deref(lines));
if((gline_24386 > (lc_24387 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22989,chunk__22990,count__22991,i__22992,segv_24385,gline_24386,lc_24387,info,seq__22989__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24386 - (lc_24387 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24385], null));
});})(seq__22989,chunk__22990,count__22991,i__22992,segv_24385,gline_24386,lc_24387,info,seq__22989__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22989,chunk__22990,count__22991,i__22992,segv_24385,gline_24386,lc_24387,info,seq__22989__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24386], null),cljs.core.conj,segv_24385);
});})(seq__22989,chunk__22990,count__22991,i__22992,segv_24385,gline_24386,lc_24387,info,seq__22989__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24389 = cljs.core.next(seq__22989__$1);
var G__24390 = null;
var G__24391 = (0);
var G__24392 = (0);
seq__22989 = G__24389;
chunk__22990 = G__24390;
count__22991 = G__24391;
i__22992 = G__24392;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23007_24393 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23008_24394 = null;
var count__23009_24395 = (0);
var i__23010_24396 = (0);
while(true){
if((i__23010_24396 < count__23009_24395)){
var vec__23342_24397 = chunk__23008_24394.cljs$core$IIndexed$_nth$arity$2(null,i__23010_24396);
var source_idx_24398 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23342_24397,(0),null);
var vec__23345_24399 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23342_24397,(1),null);
var __24400 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23345_24399,(0),null);
var lines_24401__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23345_24399,(1),null);
var seq__23348_24404 = cljs.core.seq(lines_24401__$1);
var chunk__23349_24405 = null;
var count__23350_24406 = (0);
var i__23351_24407 = (0);
while(true){
if((i__23351_24407 < count__23350_24406)){
var vec__23396_24408 = chunk__23349_24405.cljs$core$IIndexed$_nth$arity$2(null,i__23351_24407);
var line_24409 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23396_24408,(0),null);
var cols_24410 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23396_24408,(1),null);
var seq__23399_24411 = cljs.core.seq(cols_24410);
var chunk__23400_24412 = null;
var count__23401_24413 = (0);
var i__23402_24414 = (0);
while(true){
if((i__23402_24414 < count__23401_24413)){
var vec__23413_24415 = chunk__23400_24412.cljs$core$IIndexed$_nth$arity$2(null,i__23402_24414);
var col_24416 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23413_24415,(0),null);
var infos_24417 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23413_24415,(1),null);
encode_cols(infos_24417,source_idx_24398,line_24409,col_24416);


var G__24419 = seq__23399_24411;
var G__24420 = chunk__23400_24412;
var G__24421 = count__23401_24413;
var G__24422 = (i__23402_24414 + (1));
seq__23399_24411 = G__24419;
chunk__23400_24412 = G__24420;
count__23401_24413 = G__24421;
i__23402_24414 = G__24422;
continue;
} else {
var temp__5825__auto___24423 = cljs.core.seq(seq__23399_24411);
if(temp__5825__auto___24423){
var seq__23399_24424__$1 = temp__5825__auto___24423;
if(cljs.core.chunked_seq_QMARK_(seq__23399_24424__$1)){
var c__5694__auto___24425 = cljs.core.chunk_first(seq__23399_24424__$1);
var G__24426 = cljs.core.chunk_rest(seq__23399_24424__$1);
var G__24427 = c__5694__auto___24425;
var G__24428 = cljs.core.count(c__5694__auto___24425);
var G__24429 = (0);
seq__23399_24411 = G__24426;
chunk__23400_24412 = G__24427;
count__23401_24413 = G__24428;
i__23402_24414 = G__24429;
continue;
} else {
var vec__23416_24430 = cljs.core.first(seq__23399_24424__$1);
var col_24431 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23416_24430,(0),null);
var infos_24432 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23416_24430,(1),null);
encode_cols(infos_24432,source_idx_24398,line_24409,col_24431);


var G__24433 = cljs.core.next(seq__23399_24424__$1);
var G__24434 = null;
var G__24435 = (0);
var G__24436 = (0);
seq__23399_24411 = G__24433;
chunk__23400_24412 = G__24434;
count__23401_24413 = G__24435;
i__23402_24414 = G__24436;
continue;
}
} else {
}
}
break;
}


var G__24437 = seq__23348_24404;
var G__24438 = chunk__23349_24405;
var G__24439 = count__23350_24406;
var G__24440 = (i__23351_24407 + (1));
seq__23348_24404 = G__24437;
chunk__23349_24405 = G__24438;
count__23350_24406 = G__24439;
i__23351_24407 = G__24440;
continue;
} else {
var temp__5825__auto___24441 = cljs.core.seq(seq__23348_24404);
if(temp__5825__auto___24441){
var seq__23348_24442__$1 = temp__5825__auto___24441;
if(cljs.core.chunked_seq_QMARK_(seq__23348_24442__$1)){
var c__5694__auto___24443 = cljs.core.chunk_first(seq__23348_24442__$1);
var G__24444 = cljs.core.chunk_rest(seq__23348_24442__$1);
var G__24445 = c__5694__auto___24443;
var G__24446 = cljs.core.count(c__5694__auto___24443);
var G__24447 = (0);
seq__23348_24404 = G__24444;
chunk__23349_24405 = G__24445;
count__23350_24406 = G__24446;
i__23351_24407 = G__24447;
continue;
} else {
var vec__23420_24448 = cljs.core.first(seq__23348_24442__$1);
var line_24449 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23420_24448,(0),null);
var cols_24450 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23420_24448,(1),null);
var seq__23423_24451 = cljs.core.seq(cols_24450);
var chunk__23425_24452 = null;
var count__23426_24453 = (0);
var i__23427_24454 = (0);
while(true){
if((i__23427_24454 < count__23426_24453)){
var vec__23434_24455 = chunk__23425_24452.cljs$core$IIndexed$_nth$arity$2(null,i__23427_24454);
var col_24456 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23434_24455,(0),null);
var infos_24457 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23434_24455,(1),null);
encode_cols(infos_24457,source_idx_24398,line_24449,col_24456);


var G__24458 = seq__23423_24451;
var G__24459 = chunk__23425_24452;
var G__24460 = count__23426_24453;
var G__24461 = (i__23427_24454 + (1));
seq__23423_24451 = G__24458;
chunk__23425_24452 = G__24459;
count__23426_24453 = G__24460;
i__23427_24454 = G__24461;
continue;
} else {
var temp__5825__auto___24463__$1 = cljs.core.seq(seq__23423_24451);
if(temp__5825__auto___24463__$1){
var seq__23423_24464__$1 = temp__5825__auto___24463__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23423_24464__$1)){
var c__5694__auto___24465 = cljs.core.chunk_first(seq__23423_24464__$1);
var G__24466 = cljs.core.chunk_rest(seq__23423_24464__$1);
var G__24467 = c__5694__auto___24465;
var G__24468 = cljs.core.count(c__5694__auto___24465);
var G__24469 = (0);
seq__23423_24451 = G__24466;
chunk__23425_24452 = G__24467;
count__23426_24453 = G__24468;
i__23427_24454 = G__24469;
continue;
} else {
var vec__23444_24470 = cljs.core.first(seq__23423_24464__$1);
var col_24471 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23444_24470,(0),null);
var infos_24472 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23444_24470,(1),null);
encode_cols(infos_24472,source_idx_24398,line_24449,col_24471);


var G__24473 = cljs.core.next(seq__23423_24464__$1);
var G__24474 = null;
var G__24475 = (0);
var G__24476 = (0);
seq__23423_24451 = G__24473;
chunk__23425_24452 = G__24474;
count__23426_24453 = G__24475;
i__23427_24454 = G__24476;
continue;
}
} else {
}
}
break;
}


var G__24477 = cljs.core.next(seq__23348_24442__$1);
var G__24478 = null;
var G__24479 = (0);
var G__24480 = (0);
seq__23348_24404 = G__24477;
chunk__23349_24405 = G__24478;
count__23350_24406 = G__24479;
i__23351_24407 = G__24480;
continue;
}
} else {
}
}
break;
}


var G__24481 = seq__23007_24393;
var G__24482 = chunk__23008_24394;
var G__24483 = count__23009_24395;
var G__24484 = (i__23010_24396 + (1));
seq__23007_24393 = G__24481;
chunk__23008_24394 = G__24482;
count__23009_24395 = G__24483;
i__23010_24396 = G__24484;
continue;
} else {
var temp__5825__auto___24485 = cljs.core.seq(seq__23007_24393);
if(temp__5825__auto___24485){
var seq__23007_24486__$1 = temp__5825__auto___24485;
if(cljs.core.chunked_seq_QMARK_(seq__23007_24486__$1)){
var c__5694__auto___24487 = cljs.core.chunk_first(seq__23007_24486__$1);
var G__24488 = cljs.core.chunk_rest(seq__23007_24486__$1);
var G__24489 = c__5694__auto___24487;
var G__24490 = cljs.core.count(c__5694__auto___24487);
var G__24491 = (0);
seq__23007_24393 = G__24488;
chunk__23008_24394 = G__24489;
count__23009_24395 = G__24490;
i__23010_24396 = G__24491;
continue;
} else {
var vec__23455_24492 = cljs.core.first(seq__23007_24486__$1);
var source_idx_24493 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23455_24492,(0),null);
var vec__23458_24494 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23455_24492,(1),null);
var __24495 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23458_24494,(0),null);
var lines_24496__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23458_24494,(1),null);
var seq__23462_24497 = cljs.core.seq(lines_24496__$1);
var chunk__23463_24498 = null;
var count__23464_24499 = (0);
var i__23465_24500 = (0);
while(true){
if((i__23465_24500 < count__23464_24499)){
var vec__23529_24501 = chunk__23463_24498.cljs$core$IIndexed$_nth$arity$2(null,i__23465_24500);
var line_24502 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23529_24501,(0),null);
var cols_24503 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23529_24501,(1),null);
var seq__23532_24504 = cljs.core.seq(cols_24503);
var chunk__23533_24505 = null;
var count__23534_24506 = (0);
var i__23535_24507 = (0);
while(true){
if((i__23535_24507 < count__23534_24506)){
var vec__23542_24508 = chunk__23533_24505.cljs$core$IIndexed$_nth$arity$2(null,i__23535_24507);
var col_24509 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23542_24508,(0),null);
var infos_24510 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23542_24508,(1),null);
encode_cols(infos_24510,source_idx_24493,line_24502,col_24509);


var G__24511 = seq__23532_24504;
var G__24512 = chunk__23533_24505;
var G__24513 = count__23534_24506;
var G__24514 = (i__23535_24507 + (1));
seq__23532_24504 = G__24511;
chunk__23533_24505 = G__24512;
count__23534_24506 = G__24513;
i__23535_24507 = G__24514;
continue;
} else {
var temp__5825__auto___24515__$1 = cljs.core.seq(seq__23532_24504);
if(temp__5825__auto___24515__$1){
var seq__23532_24516__$1 = temp__5825__auto___24515__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23532_24516__$1)){
var c__5694__auto___24517 = cljs.core.chunk_first(seq__23532_24516__$1);
var G__24518 = cljs.core.chunk_rest(seq__23532_24516__$1);
var G__24519 = c__5694__auto___24517;
var G__24520 = cljs.core.count(c__5694__auto___24517);
var G__24521 = (0);
seq__23532_24504 = G__24518;
chunk__23533_24505 = G__24519;
count__23534_24506 = G__24520;
i__23535_24507 = G__24521;
continue;
} else {
var vec__23545_24526 = cljs.core.first(seq__23532_24516__$1);
var col_24527 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23545_24526,(0),null);
var infos_24528 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23545_24526,(1),null);
encode_cols(infos_24528,source_idx_24493,line_24502,col_24527);


var G__24529 = cljs.core.next(seq__23532_24516__$1);
var G__24530 = null;
var G__24531 = (0);
var G__24532 = (0);
seq__23532_24504 = G__24529;
chunk__23533_24505 = G__24530;
count__23534_24506 = G__24531;
i__23535_24507 = G__24532;
continue;
}
} else {
}
}
break;
}


var G__24533 = seq__23462_24497;
var G__24534 = chunk__23463_24498;
var G__24535 = count__23464_24499;
var G__24536 = (i__23465_24500 + (1));
seq__23462_24497 = G__24533;
chunk__23463_24498 = G__24534;
count__23464_24499 = G__24535;
i__23465_24500 = G__24536;
continue;
} else {
var temp__5825__auto___24537__$1 = cljs.core.seq(seq__23462_24497);
if(temp__5825__auto___24537__$1){
var seq__23462_24538__$1 = temp__5825__auto___24537__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23462_24538__$1)){
var c__5694__auto___24539 = cljs.core.chunk_first(seq__23462_24538__$1);
var G__24540 = cljs.core.chunk_rest(seq__23462_24538__$1);
var G__24541 = c__5694__auto___24539;
var G__24542 = cljs.core.count(c__5694__auto___24539);
var G__24543 = (0);
seq__23462_24497 = G__24540;
chunk__23463_24498 = G__24541;
count__23464_24499 = G__24542;
i__23465_24500 = G__24543;
continue;
} else {
var vec__23563_24544 = cljs.core.first(seq__23462_24538__$1);
var line_24545 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23563_24544,(0),null);
var cols_24546 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23563_24544,(1),null);
var seq__23567_24549 = cljs.core.seq(cols_24546);
var chunk__23568_24550 = null;
var count__23569_24551 = (0);
var i__23570_24552 = (0);
while(true){
if((i__23570_24552 < count__23569_24551)){
var vec__23581_24553 = chunk__23568_24550.cljs$core$IIndexed$_nth$arity$2(null,i__23570_24552);
var col_24554 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23581_24553,(0),null);
var infos_24555 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23581_24553,(1),null);
encode_cols(infos_24555,source_idx_24493,line_24545,col_24554);


var G__24556 = seq__23567_24549;
var G__24557 = chunk__23568_24550;
var G__24558 = count__23569_24551;
var G__24559 = (i__23570_24552 + (1));
seq__23567_24549 = G__24556;
chunk__23568_24550 = G__24557;
count__23569_24551 = G__24558;
i__23570_24552 = G__24559;
continue;
} else {
var temp__5825__auto___24560__$2 = cljs.core.seq(seq__23567_24549);
if(temp__5825__auto___24560__$2){
var seq__23567_24561__$1 = temp__5825__auto___24560__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23567_24561__$1)){
var c__5694__auto___24562 = cljs.core.chunk_first(seq__23567_24561__$1);
var G__24566 = cljs.core.chunk_rest(seq__23567_24561__$1);
var G__24567 = c__5694__auto___24562;
var G__24568 = cljs.core.count(c__5694__auto___24562);
var G__24569 = (0);
seq__23567_24549 = G__24566;
chunk__23568_24550 = G__24567;
count__23569_24551 = G__24568;
i__23570_24552 = G__24569;
continue;
} else {
var vec__23584_24571 = cljs.core.first(seq__23567_24561__$1);
var col_24572 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23584_24571,(0),null);
var infos_24573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23584_24571,(1),null);
encode_cols(infos_24573,source_idx_24493,line_24545,col_24572);


var G__24574 = cljs.core.next(seq__23567_24561__$1);
var G__24575 = null;
var G__24576 = (0);
var G__24577 = (0);
seq__23567_24549 = G__24574;
chunk__23568_24550 = G__24575;
count__23569_24551 = G__24576;
i__23570_24552 = G__24577;
continue;
}
} else {
}
}
break;
}


var G__24578 = cljs.core.next(seq__23462_24538__$1);
var G__24579 = null;
var G__24580 = (0);
var G__24581 = (0);
seq__23462_24497 = G__24578;
chunk__23463_24498 = G__24579;
count__23464_24499 = G__24580;
i__23465_24500 = G__24581;
continue;
}
} else {
}
}
break;
}


var G__24582 = cljs.core.next(seq__23007_24486__$1);
var G__24583 = null;
var G__24584 = (0);
var G__24585 = (0);
seq__23007_24393 = G__24582;
chunk__23008_24394 = G__24583;
count__23009_24395 = G__24584;
i__23010_24396 = G__24585;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23587 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22971_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22971_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22972_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22972_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22973_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22973_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23605 = G__23587;
cljs.source_map.goog$module$goog$object.set(G__23605,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23605;
} else {
return G__23587;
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
var vec__23606 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23606,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23606,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23609 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23609,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23609,(1),null);
var G__24589 = cljs.core.next(col_map_seq);
var G__24590 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23609,col,infos,vec__23606,line,col_map){
return (function (v,p__23613){
var map__23615 = p__23613;
var map__23615__$1 = cljs.core.__destructure_map(map__23615);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23615__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23615__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23609,col,infos,vec__23606,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24589;
new_cols = G__24590;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24591 = cljs.core.next(line_map_seq);
var G__24592 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24591;
new_lines = G__24592;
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
var seq__23625_24593 = cljs.core.seq(reverse_map);
var chunk__23626_24594 = null;
var count__23627_24595 = (0);
var i__23628_24596 = (0);
while(true){
if((i__23628_24596 < count__23627_24595)){
var vec__23899_24597 = chunk__23626_24594.cljs$core$IIndexed$_nth$arity$2(null,i__23628_24596);
var line_24598 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23899_24597,(0),null);
var columns_24599 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23899_24597,(1),null);
var seq__23904_24602 = cljs.core.seq(columns_24599);
var chunk__23905_24603 = null;
var count__23906_24604 = (0);
var i__23907_24605 = (0);
while(true){
if((i__23907_24605 < count__23906_24604)){
var vec__24069_24606 = chunk__23905_24603.cljs$core$IIndexed$_nth$arity$2(null,i__23907_24605);
var column_24607 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24069_24606,(0),null);
var column_info_24608 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24069_24606,(1),null);
var seq__24072_24609 = cljs.core.seq(column_info_24608);
var chunk__24073_24610 = null;
var count__24074_24611 = (0);
var i__24075_24612 = (0);
while(true){
if((i__24075_24612 < count__24074_24611)){
var map__24089_24617 = chunk__24073_24610.cljs$core$IIndexed$_nth$arity$2(null,i__24075_24612);
var map__24089_24618__$1 = cljs.core.__destructure_map(map__24089_24617);
var gline_24619 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24089_24618__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24620 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24089_24618__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24621 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24089_24618__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24619], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24072_24609,chunk__24073_24610,count__24074_24611,i__24075_24612,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24089_24617,map__24089_24618__$1,gline_24619,gcol_24620,name_24621,vec__24069_24606,column_24607,column_info_24608,vec__23899_24597,line_24598,columns_24599,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24620], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24598,new cljs.core.Keyword(null,"col","col",-1959363084),column_24607,new cljs.core.Keyword(null,"name","name",1843675177),name_24621], null));
});})(seq__24072_24609,chunk__24073_24610,count__24074_24611,i__24075_24612,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24089_24617,map__24089_24618__$1,gline_24619,gcol_24620,name_24621,vec__24069_24606,column_24607,column_info_24608,vec__23899_24597,line_24598,columns_24599,inverted))
,cljs.core.sorted_map()));


var G__24622 = seq__24072_24609;
var G__24623 = chunk__24073_24610;
var G__24624 = count__24074_24611;
var G__24625 = (i__24075_24612 + (1));
seq__24072_24609 = G__24622;
chunk__24073_24610 = G__24623;
count__24074_24611 = G__24624;
i__24075_24612 = G__24625;
continue;
} else {
var temp__5825__auto___24626 = cljs.core.seq(seq__24072_24609);
if(temp__5825__auto___24626){
var seq__24072_24627__$1 = temp__5825__auto___24626;
if(cljs.core.chunked_seq_QMARK_(seq__24072_24627__$1)){
var c__5694__auto___24628 = cljs.core.chunk_first(seq__24072_24627__$1);
var G__24629 = cljs.core.chunk_rest(seq__24072_24627__$1);
var G__24630 = c__5694__auto___24628;
var G__24631 = cljs.core.count(c__5694__auto___24628);
var G__24632 = (0);
seq__24072_24609 = G__24629;
chunk__24073_24610 = G__24630;
count__24074_24611 = G__24631;
i__24075_24612 = G__24632;
continue;
} else {
var map__24091_24633 = cljs.core.first(seq__24072_24627__$1);
var map__24091_24634__$1 = cljs.core.__destructure_map(map__24091_24633);
var gline_24635 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24091_24634__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24636 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24091_24634__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24637 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24091_24634__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24635], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24072_24609,chunk__24073_24610,count__24074_24611,i__24075_24612,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24091_24633,map__24091_24634__$1,gline_24635,gcol_24636,name_24637,seq__24072_24627__$1,temp__5825__auto___24626,vec__24069_24606,column_24607,column_info_24608,vec__23899_24597,line_24598,columns_24599,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24636], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24598,new cljs.core.Keyword(null,"col","col",-1959363084),column_24607,new cljs.core.Keyword(null,"name","name",1843675177),name_24637], null));
});})(seq__24072_24609,chunk__24073_24610,count__24074_24611,i__24075_24612,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24091_24633,map__24091_24634__$1,gline_24635,gcol_24636,name_24637,seq__24072_24627__$1,temp__5825__auto___24626,vec__24069_24606,column_24607,column_info_24608,vec__23899_24597,line_24598,columns_24599,inverted))
,cljs.core.sorted_map()));


var G__24638 = cljs.core.next(seq__24072_24627__$1);
var G__24639 = null;
var G__24640 = (0);
var G__24641 = (0);
seq__24072_24609 = G__24638;
chunk__24073_24610 = G__24639;
count__24074_24611 = G__24640;
i__24075_24612 = G__24641;
continue;
}
} else {
}
}
break;
}


var G__24642 = seq__23904_24602;
var G__24643 = chunk__23905_24603;
var G__24644 = count__23906_24604;
var G__24645 = (i__23907_24605 + (1));
seq__23904_24602 = G__24642;
chunk__23905_24603 = G__24643;
count__23906_24604 = G__24644;
i__23907_24605 = G__24645;
continue;
} else {
var temp__5825__auto___24646 = cljs.core.seq(seq__23904_24602);
if(temp__5825__auto___24646){
var seq__23904_24647__$1 = temp__5825__auto___24646;
if(cljs.core.chunked_seq_QMARK_(seq__23904_24647__$1)){
var c__5694__auto___24648 = cljs.core.chunk_first(seq__23904_24647__$1);
var G__24649 = cljs.core.chunk_rest(seq__23904_24647__$1);
var G__24650 = c__5694__auto___24648;
var G__24651 = cljs.core.count(c__5694__auto___24648);
var G__24652 = (0);
seq__23904_24602 = G__24649;
chunk__23905_24603 = G__24650;
count__23906_24604 = G__24651;
i__23907_24605 = G__24652;
continue;
} else {
var vec__24094_24653 = cljs.core.first(seq__23904_24647__$1);
var column_24654 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24094_24653,(0),null);
var column_info_24655 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24094_24653,(1),null);
var seq__24097_24656 = cljs.core.seq(column_info_24655);
var chunk__24098_24657 = null;
var count__24099_24658 = (0);
var i__24100_24659 = (0);
while(true){
if((i__24100_24659 < count__24099_24658)){
var map__24113_24660 = chunk__24098_24657.cljs$core$IIndexed$_nth$arity$2(null,i__24100_24659);
var map__24113_24661__$1 = cljs.core.__destructure_map(map__24113_24660);
var gline_24662 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24113_24661__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24663 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24113_24661__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24664 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24113_24661__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24662], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24097_24656,chunk__24098_24657,count__24099_24658,i__24100_24659,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24113_24660,map__24113_24661__$1,gline_24662,gcol_24663,name_24664,vec__24094_24653,column_24654,column_info_24655,seq__23904_24647__$1,temp__5825__auto___24646,vec__23899_24597,line_24598,columns_24599,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24663], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24598,new cljs.core.Keyword(null,"col","col",-1959363084),column_24654,new cljs.core.Keyword(null,"name","name",1843675177),name_24664], null));
});})(seq__24097_24656,chunk__24098_24657,count__24099_24658,i__24100_24659,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24113_24660,map__24113_24661__$1,gline_24662,gcol_24663,name_24664,vec__24094_24653,column_24654,column_info_24655,seq__23904_24647__$1,temp__5825__auto___24646,vec__23899_24597,line_24598,columns_24599,inverted))
,cljs.core.sorted_map()));


var G__24665 = seq__24097_24656;
var G__24666 = chunk__24098_24657;
var G__24667 = count__24099_24658;
var G__24668 = (i__24100_24659 + (1));
seq__24097_24656 = G__24665;
chunk__24098_24657 = G__24666;
count__24099_24658 = G__24667;
i__24100_24659 = G__24668;
continue;
} else {
var temp__5825__auto___24669__$1 = cljs.core.seq(seq__24097_24656);
if(temp__5825__auto___24669__$1){
var seq__24097_24670__$1 = temp__5825__auto___24669__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24097_24670__$1)){
var c__5694__auto___24671 = cljs.core.chunk_first(seq__24097_24670__$1);
var G__24672 = cljs.core.chunk_rest(seq__24097_24670__$1);
var G__24673 = c__5694__auto___24671;
var G__24674 = cljs.core.count(c__5694__auto___24671);
var G__24675 = (0);
seq__24097_24656 = G__24672;
chunk__24098_24657 = G__24673;
count__24099_24658 = G__24674;
i__24100_24659 = G__24675;
continue;
} else {
var map__24122_24676 = cljs.core.first(seq__24097_24670__$1);
var map__24122_24677__$1 = cljs.core.__destructure_map(map__24122_24676);
var gline_24678 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24122_24677__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24679 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24122_24677__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24680 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24122_24677__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24678], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24097_24656,chunk__24098_24657,count__24099_24658,i__24100_24659,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24122_24676,map__24122_24677__$1,gline_24678,gcol_24679,name_24680,seq__24097_24670__$1,temp__5825__auto___24669__$1,vec__24094_24653,column_24654,column_info_24655,seq__23904_24647__$1,temp__5825__auto___24646,vec__23899_24597,line_24598,columns_24599,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24679], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24598,new cljs.core.Keyword(null,"col","col",-1959363084),column_24654,new cljs.core.Keyword(null,"name","name",1843675177),name_24680], null));
});})(seq__24097_24656,chunk__24098_24657,count__24099_24658,i__24100_24659,seq__23904_24602,chunk__23905_24603,count__23906_24604,i__23907_24605,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24122_24676,map__24122_24677__$1,gline_24678,gcol_24679,name_24680,seq__24097_24670__$1,temp__5825__auto___24669__$1,vec__24094_24653,column_24654,column_info_24655,seq__23904_24647__$1,temp__5825__auto___24646,vec__23899_24597,line_24598,columns_24599,inverted))
,cljs.core.sorted_map()));


var G__24682 = cljs.core.next(seq__24097_24670__$1);
var G__24683 = null;
var G__24684 = (0);
var G__24685 = (0);
seq__24097_24656 = G__24682;
chunk__24098_24657 = G__24683;
count__24099_24658 = G__24684;
i__24100_24659 = G__24685;
continue;
}
} else {
}
}
break;
}


var G__24686 = cljs.core.next(seq__23904_24647__$1);
var G__24687 = null;
var G__24688 = (0);
var G__24689 = (0);
seq__23904_24602 = G__24686;
chunk__23905_24603 = G__24687;
count__23906_24604 = G__24688;
i__23907_24605 = G__24689;
continue;
}
} else {
}
}
break;
}


var G__24690 = seq__23625_24593;
var G__24691 = chunk__23626_24594;
var G__24692 = count__23627_24595;
var G__24693 = (i__23628_24596 + (1));
seq__23625_24593 = G__24690;
chunk__23626_24594 = G__24691;
count__23627_24595 = G__24692;
i__23628_24596 = G__24693;
continue;
} else {
var temp__5825__auto___24694 = cljs.core.seq(seq__23625_24593);
if(temp__5825__auto___24694){
var seq__23625_24695__$1 = temp__5825__auto___24694;
if(cljs.core.chunked_seq_QMARK_(seq__23625_24695__$1)){
var c__5694__auto___24696 = cljs.core.chunk_first(seq__23625_24695__$1);
var G__24697 = cljs.core.chunk_rest(seq__23625_24695__$1);
var G__24698 = c__5694__auto___24696;
var G__24699 = cljs.core.count(c__5694__auto___24696);
var G__24700 = (0);
seq__23625_24593 = G__24697;
chunk__23626_24594 = G__24698;
count__23627_24595 = G__24699;
i__23628_24596 = G__24700;
continue;
} else {
var vec__24125_24701 = cljs.core.first(seq__23625_24695__$1);
var line_24702 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24125_24701,(0),null);
var columns_24703 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24125_24701,(1),null);
var seq__24128_24704 = cljs.core.seq(columns_24703);
var chunk__24129_24705 = null;
var count__24130_24706 = (0);
var i__24131_24707 = (0);
while(true){
if((i__24131_24707 < count__24130_24706)){
var vec__24192_24710 = chunk__24129_24705.cljs$core$IIndexed$_nth$arity$2(null,i__24131_24707);
var column_24711 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24192_24710,(0),null);
var column_info_24712 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24192_24710,(1),null);
var seq__24195_24714 = cljs.core.seq(column_info_24712);
var chunk__24196_24715 = null;
var count__24197_24716 = (0);
var i__24198_24717 = (0);
while(true){
if((i__24198_24717 < count__24197_24716)){
var map__24229_24718 = chunk__24196_24715.cljs$core$IIndexed$_nth$arity$2(null,i__24198_24717);
var map__24229_24719__$1 = cljs.core.__destructure_map(map__24229_24718);
var gline_24720 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24229_24719__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24721 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24229_24719__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24722 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24229_24719__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24720], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24195_24714,chunk__24196_24715,count__24197_24716,i__24198_24717,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24229_24718,map__24229_24719__$1,gline_24720,gcol_24721,name_24722,vec__24192_24710,column_24711,column_info_24712,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24721], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24702,new cljs.core.Keyword(null,"col","col",-1959363084),column_24711,new cljs.core.Keyword(null,"name","name",1843675177),name_24722], null));
});})(seq__24195_24714,chunk__24196_24715,count__24197_24716,i__24198_24717,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24229_24718,map__24229_24719__$1,gline_24720,gcol_24721,name_24722,vec__24192_24710,column_24711,column_info_24712,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted))
,cljs.core.sorted_map()));


var G__24727 = seq__24195_24714;
var G__24728 = chunk__24196_24715;
var G__24729 = count__24197_24716;
var G__24730 = (i__24198_24717 + (1));
seq__24195_24714 = G__24727;
chunk__24196_24715 = G__24728;
count__24197_24716 = G__24729;
i__24198_24717 = G__24730;
continue;
} else {
var temp__5825__auto___24731__$1 = cljs.core.seq(seq__24195_24714);
if(temp__5825__auto___24731__$1){
var seq__24195_24732__$1 = temp__5825__auto___24731__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24195_24732__$1)){
var c__5694__auto___24733 = cljs.core.chunk_first(seq__24195_24732__$1);
var G__24734 = cljs.core.chunk_rest(seq__24195_24732__$1);
var G__24735 = c__5694__auto___24733;
var G__24736 = cljs.core.count(c__5694__auto___24733);
var G__24737 = (0);
seq__24195_24714 = G__24734;
chunk__24196_24715 = G__24735;
count__24197_24716 = G__24736;
i__24198_24717 = G__24737;
continue;
} else {
var map__24236_24738 = cljs.core.first(seq__24195_24732__$1);
var map__24236_24739__$1 = cljs.core.__destructure_map(map__24236_24738);
var gline_24740 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24236_24739__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24741 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24236_24739__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24742 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24236_24739__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24740], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24195_24714,chunk__24196_24715,count__24197_24716,i__24198_24717,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24236_24738,map__24236_24739__$1,gline_24740,gcol_24741,name_24742,seq__24195_24732__$1,temp__5825__auto___24731__$1,vec__24192_24710,column_24711,column_info_24712,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24741], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24702,new cljs.core.Keyword(null,"col","col",-1959363084),column_24711,new cljs.core.Keyword(null,"name","name",1843675177),name_24742], null));
});})(seq__24195_24714,chunk__24196_24715,count__24197_24716,i__24198_24717,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24236_24738,map__24236_24739__$1,gline_24740,gcol_24741,name_24742,seq__24195_24732__$1,temp__5825__auto___24731__$1,vec__24192_24710,column_24711,column_info_24712,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted))
,cljs.core.sorted_map()));


var G__24743 = cljs.core.next(seq__24195_24732__$1);
var G__24744 = null;
var G__24745 = (0);
var G__24746 = (0);
seq__24195_24714 = G__24743;
chunk__24196_24715 = G__24744;
count__24197_24716 = G__24745;
i__24198_24717 = G__24746;
continue;
}
} else {
}
}
break;
}


var G__24747 = seq__24128_24704;
var G__24748 = chunk__24129_24705;
var G__24749 = count__24130_24706;
var G__24750 = (i__24131_24707 + (1));
seq__24128_24704 = G__24747;
chunk__24129_24705 = G__24748;
count__24130_24706 = G__24749;
i__24131_24707 = G__24750;
continue;
} else {
var temp__5825__auto___24751__$1 = cljs.core.seq(seq__24128_24704);
if(temp__5825__auto___24751__$1){
var seq__24128_24752__$1 = temp__5825__auto___24751__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24128_24752__$1)){
var c__5694__auto___24753 = cljs.core.chunk_first(seq__24128_24752__$1);
var G__24754 = cljs.core.chunk_rest(seq__24128_24752__$1);
var G__24755 = c__5694__auto___24753;
var G__24756 = cljs.core.count(c__5694__auto___24753);
var G__24757 = (0);
seq__24128_24704 = G__24754;
chunk__24129_24705 = G__24755;
count__24130_24706 = G__24756;
i__24131_24707 = G__24757;
continue;
} else {
var vec__24242_24758 = cljs.core.first(seq__24128_24752__$1);
var column_24759 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24242_24758,(0),null);
var column_info_24760 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24242_24758,(1),null);
var seq__24245_24761 = cljs.core.seq(column_info_24760);
var chunk__24246_24762 = null;
var count__24247_24763 = (0);
var i__24248_24764 = (0);
while(true){
if((i__24248_24764 < count__24247_24763)){
var map__24280_24765 = chunk__24246_24762.cljs$core$IIndexed$_nth$arity$2(null,i__24248_24764);
var map__24280_24766__$1 = cljs.core.__destructure_map(map__24280_24765);
var gline_24767 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24280_24766__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24768 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24280_24766__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24769 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24280_24766__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24767], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24245_24761,chunk__24246_24762,count__24247_24763,i__24248_24764,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24280_24765,map__24280_24766__$1,gline_24767,gcol_24768,name_24769,vec__24242_24758,column_24759,column_info_24760,seq__24128_24752__$1,temp__5825__auto___24751__$1,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24768], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24702,new cljs.core.Keyword(null,"col","col",-1959363084),column_24759,new cljs.core.Keyword(null,"name","name",1843675177),name_24769], null));
});})(seq__24245_24761,chunk__24246_24762,count__24247_24763,i__24248_24764,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24280_24765,map__24280_24766__$1,gline_24767,gcol_24768,name_24769,vec__24242_24758,column_24759,column_info_24760,seq__24128_24752__$1,temp__5825__auto___24751__$1,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted))
,cljs.core.sorted_map()));


var G__24770 = seq__24245_24761;
var G__24771 = chunk__24246_24762;
var G__24772 = count__24247_24763;
var G__24773 = (i__24248_24764 + (1));
seq__24245_24761 = G__24770;
chunk__24246_24762 = G__24771;
count__24247_24763 = G__24772;
i__24248_24764 = G__24773;
continue;
} else {
var temp__5825__auto___24774__$2 = cljs.core.seq(seq__24245_24761);
if(temp__5825__auto___24774__$2){
var seq__24245_24775__$1 = temp__5825__auto___24774__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24245_24775__$1)){
var c__5694__auto___24776 = cljs.core.chunk_first(seq__24245_24775__$1);
var G__24777 = cljs.core.chunk_rest(seq__24245_24775__$1);
var G__24778 = c__5694__auto___24776;
var G__24779 = cljs.core.count(c__5694__auto___24776);
var G__24780 = (0);
seq__24245_24761 = G__24777;
chunk__24246_24762 = G__24778;
count__24247_24763 = G__24779;
i__24248_24764 = G__24780;
continue;
} else {
var map__24283_24781 = cljs.core.first(seq__24245_24775__$1);
var map__24283_24782__$1 = cljs.core.__destructure_map(map__24283_24781);
var gline_24783 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24283_24782__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24784 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24283_24782__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24785 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24283_24782__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24783], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24245_24761,chunk__24246_24762,count__24247_24763,i__24248_24764,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24283_24781,map__24283_24782__$1,gline_24783,gcol_24784,name_24785,seq__24245_24775__$1,temp__5825__auto___24774__$2,vec__24242_24758,column_24759,column_info_24760,seq__24128_24752__$1,temp__5825__auto___24751__$1,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24784], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24702,new cljs.core.Keyword(null,"col","col",-1959363084),column_24759,new cljs.core.Keyword(null,"name","name",1843675177),name_24785], null));
});})(seq__24245_24761,chunk__24246_24762,count__24247_24763,i__24248_24764,seq__24128_24704,chunk__24129_24705,count__24130_24706,i__24131_24707,seq__23625_24593,chunk__23626_24594,count__23627_24595,i__23628_24596,map__24283_24781,map__24283_24782__$1,gline_24783,gcol_24784,name_24785,seq__24245_24775__$1,temp__5825__auto___24774__$2,vec__24242_24758,column_24759,column_info_24760,seq__24128_24752__$1,temp__5825__auto___24751__$1,vec__24125_24701,line_24702,columns_24703,seq__23625_24695__$1,temp__5825__auto___24694,inverted))
,cljs.core.sorted_map()));


var G__24786 = cljs.core.next(seq__24245_24775__$1);
var G__24787 = null;
var G__24788 = (0);
var G__24789 = (0);
seq__24245_24761 = G__24786;
chunk__24246_24762 = G__24787;
count__24247_24763 = G__24788;
i__24248_24764 = G__24789;
continue;
}
} else {
}
}
break;
}


var G__24790 = cljs.core.next(seq__24128_24752__$1);
var G__24791 = null;
var G__24792 = (0);
var G__24793 = (0);
seq__24128_24704 = G__24790;
chunk__24129_24705 = G__24791;
count__24130_24706 = G__24792;
i__24131_24707 = G__24793;
continue;
}
} else {
}
}
break;
}


var G__24798 = cljs.core.next(seq__23625_24695__$1);
var G__24799 = null;
var G__24800 = (0);
var G__24801 = (0);
seq__23625_24593 = G__24798;
chunk__23626_24594 = G__24799;
count__23627_24595 = G__24800;
i__23628_24596 = G__24801;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
