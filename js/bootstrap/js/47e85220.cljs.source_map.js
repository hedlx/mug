goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23431){
var vec__23432 = p__23431;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23432,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23432,(1),null);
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
var vec__23473 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23473,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23473,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23473,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23473,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23473,(4),null);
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
var vec__23478 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23478,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23478,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23478,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23478,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23478,(4),null);
var vec__23481 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23481,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23481,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23481,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23481,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23481,(4),null);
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
var map__23487 = segmap;
var map__23487__$1 = cljs.core.__destructure_map(map__23487);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__23502 = arguments.length;
switch (G__23502) {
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
var vec__23519 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24509 = cljs.core.next(segs__$1);
var G__24510 = nrelseg;
var G__24511 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24509;
relseg__$1 = G__24510;
result__$1 = G__24511;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23519,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23519,(1),null);
var G__24512 = (gline + (1));
var G__24513 = cljs.core.next(lines__$1);
var G__24514 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24515 = result__$1;
gline = G__24512;
lines__$1 = G__24513;
relseg = G__24514;
result = G__24515;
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
var map__23536 = segmap;
var map__23536__$1 = cljs.core.__destructure_map(map__23536);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23536__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23536__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23536__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23536__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23536__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23535_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23535_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23538 = arguments.length;
switch (G__23538) {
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
var vec__23545 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24524 = cljs.core.next(segs__$1);
var G__24525 = nrelseg;
var G__24526 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24524;
relseg__$1 = G__24525;
result__$1 = G__24526;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23545,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23545,(1),null);
var G__24529 = (gline + (1));
var G__24530 = cljs.core.next(lines__$1);
var G__24531 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24532 = result__$1;
gline = G__24529;
lines__$1 = G__24530;
relseg = G__24531;
result = G__24532;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23548){
var vec__23549 = p__23548;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23549,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23549,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23549,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23549,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23549,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23552){
var vec__23553 = p__23552;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23553,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23553,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23553,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23553,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23553,(4),null);
var seg = vec__23553;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23556){
var vec__23557 = p__23556;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23557,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23557,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23557,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23557,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23557,(4),null);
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
var seq__23583 = cljs.core.seq(infos);
var chunk__23584 = null;
var count__23585 = (0);
var i__23586 = (0);
while(true){
if((i__23586 < count__23585)){
var info = chunk__23584.cljs$core$IIndexed$_nth$arity$2(null,i__23586);
var segv_24559 = info__GT_segv(info,source_idx,line,col);
var gline_24560 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24561 = cljs.core.count(cljs.core.deref(lines));
if((gline_24560 > (lc_24561 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23583,chunk__23584,count__23585,i__23586,segv_24559,gline_24560,lc_24561,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24560 - (lc_24561 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24559], null));
});})(seq__23583,chunk__23584,count__23585,i__23586,segv_24559,gline_24560,lc_24561,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23583,chunk__23584,count__23585,i__23586,segv_24559,gline_24560,lc_24561,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24560], null),cljs.core.conj,segv_24559);
});})(seq__23583,chunk__23584,count__23585,i__23586,segv_24559,gline_24560,lc_24561,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24562 = seq__23583;
var G__24563 = chunk__23584;
var G__24564 = count__23585;
var G__24565 = (i__23586 + (1));
seq__23583 = G__24562;
chunk__23584 = G__24563;
count__23585 = G__24564;
i__23586 = G__24565;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23583);
if(temp__5825__auto__){
var seq__23583__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23583__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23583__$1);
var G__24566 = cljs.core.chunk_rest(seq__23583__$1);
var G__24567 = c__5694__auto__;
var G__24568 = cljs.core.count(c__5694__auto__);
var G__24569 = (0);
seq__23583 = G__24566;
chunk__23584 = G__24567;
count__23585 = G__24568;
i__23586 = G__24569;
continue;
} else {
var info = cljs.core.first(seq__23583__$1);
var segv_24570 = info__GT_segv(info,source_idx,line,col);
var gline_24571 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24572 = cljs.core.count(cljs.core.deref(lines));
if((gline_24571 > (lc_24572 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23583,chunk__23584,count__23585,i__23586,segv_24570,gline_24571,lc_24572,info,seq__23583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24571 - (lc_24572 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24570], null));
});})(seq__23583,chunk__23584,count__23585,i__23586,segv_24570,gline_24571,lc_24572,info,seq__23583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23583,chunk__23584,count__23585,i__23586,segv_24570,gline_24571,lc_24572,info,seq__23583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24571], null),cljs.core.conj,segv_24570);
});})(seq__23583,chunk__23584,count__23585,i__23586,segv_24570,gline_24571,lc_24572,info,seq__23583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24573 = cljs.core.next(seq__23583__$1);
var G__24574 = null;
var G__24575 = (0);
var G__24576 = (0);
seq__23583 = G__24573;
chunk__23584 = G__24574;
count__23585 = G__24575;
i__23586 = G__24576;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23603_24577 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23605_24578 = null;
var count__23606_24579 = (0);
var i__23607_24580 = (0);
while(true){
if((i__23607_24580 < count__23606_24579)){
var vec__23887_24581 = chunk__23605_24578.cljs$core$IIndexed$_nth$arity$2(null,i__23607_24580);
var source_idx_24582 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23887_24581,(0),null);
var vec__23890_24583 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23887_24581,(1),null);
var __24584 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23890_24583,(0),null);
var lines_24585__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23890_24583,(1),null);
var seq__23893_24586 = cljs.core.seq(lines_24585__$1);
var chunk__23894_24587 = null;
var count__23895_24588 = (0);
var i__23896_24589 = (0);
while(true){
if((i__23896_24589 < count__23895_24588)){
var vec__23949_24590 = chunk__23894_24587.cljs$core$IIndexed$_nth$arity$2(null,i__23896_24589);
var line_24591 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23949_24590,(0),null);
var cols_24592 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23949_24590,(1),null);
var seq__23952_24593 = cljs.core.seq(cols_24592);
var chunk__23953_24594 = null;
var count__23954_24595 = (0);
var i__23955_24596 = (0);
while(true){
if((i__23955_24596 < count__23954_24595)){
var vec__23962_24610 = chunk__23953_24594.cljs$core$IIndexed$_nth$arity$2(null,i__23955_24596);
var col_24611 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23962_24610,(0),null);
var infos_24612 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23962_24610,(1),null);
encode_cols(infos_24612,source_idx_24582,line_24591,col_24611);


var G__24613 = seq__23952_24593;
var G__24614 = chunk__23953_24594;
var G__24615 = count__23954_24595;
var G__24616 = (i__23955_24596 + (1));
seq__23952_24593 = G__24613;
chunk__23953_24594 = G__24614;
count__23954_24595 = G__24615;
i__23955_24596 = G__24616;
continue;
} else {
var temp__5825__auto___24617 = cljs.core.seq(seq__23952_24593);
if(temp__5825__auto___24617){
var seq__23952_24618__$1 = temp__5825__auto___24617;
if(cljs.core.chunked_seq_QMARK_(seq__23952_24618__$1)){
var c__5694__auto___24619 = cljs.core.chunk_first(seq__23952_24618__$1);
var G__24620 = cljs.core.chunk_rest(seq__23952_24618__$1);
var G__24621 = c__5694__auto___24619;
var G__24622 = cljs.core.count(c__5694__auto___24619);
var G__24623 = (0);
seq__23952_24593 = G__24620;
chunk__23953_24594 = G__24621;
count__23954_24595 = G__24622;
i__23955_24596 = G__24623;
continue;
} else {
var vec__23965_24624 = cljs.core.first(seq__23952_24618__$1);
var col_24625 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23965_24624,(0),null);
var infos_24626 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23965_24624,(1),null);
encode_cols(infos_24626,source_idx_24582,line_24591,col_24625);


var G__24627 = cljs.core.next(seq__23952_24618__$1);
var G__24628 = null;
var G__24629 = (0);
var G__24630 = (0);
seq__23952_24593 = G__24627;
chunk__23953_24594 = G__24628;
count__23954_24595 = G__24629;
i__23955_24596 = G__24630;
continue;
}
} else {
}
}
break;
}


var G__24631 = seq__23893_24586;
var G__24632 = chunk__23894_24587;
var G__24633 = count__23895_24588;
var G__24634 = (i__23896_24589 + (1));
seq__23893_24586 = G__24631;
chunk__23894_24587 = G__24632;
count__23895_24588 = G__24633;
i__23896_24589 = G__24634;
continue;
} else {
var temp__5825__auto___24635 = cljs.core.seq(seq__23893_24586);
if(temp__5825__auto___24635){
var seq__23893_24636__$1 = temp__5825__auto___24635;
if(cljs.core.chunked_seq_QMARK_(seq__23893_24636__$1)){
var c__5694__auto___24637 = cljs.core.chunk_first(seq__23893_24636__$1);
var G__24638 = cljs.core.chunk_rest(seq__23893_24636__$1);
var G__24639 = c__5694__auto___24637;
var G__24640 = cljs.core.count(c__5694__auto___24637);
var G__24641 = (0);
seq__23893_24586 = G__24638;
chunk__23894_24587 = G__24639;
count__23895_24588 = G__24640;
i__23896_24589 = G__24641;
continue;
} else {
var vec__23968_24642 = cljs.core.first(seq__23893_24636__$1);
var line_24643 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23968_24642,(0),null);
var cols_24644 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23968_24642,(1),null);
var seq__23971_24645 = cljs.core.seq(cols_24644);
var chunk__23972_24646 = null;
var count__23973_24647 = (0);
var i__23974_24648 = (0);
while(true){
if((i__23974_24648 < count__23973_24647)){
var vec__23990_24651 = chunk__23972_24646.cljs$core$IIndexed$_nth$arity$2(null,i__23974_24648);
var col_24652 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23990_24651,(0),null);
var infos_24653 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23990_24651,(1),null);
encode_cols(infos_24653,source_idx_24582,line_24643,col_24652);


var G__24654 = seq__23971_24645;
var G__24655 = chunk__23972_24646;
var G__24656 = count__23973_24647;
var G__24657 = (i__23974_24648 + (1));
seq__23971_24645 = G__24654;
chunk__23972_24646 = G__24655;
count__23973_24647 = G__24656;
i__23974_24648 = G__24657;
continue;
} else {
var temp__5825__auto___24658__$1 = cljs.core.seq(seq__23971_24645);
if(temp__5825__auto___24658__$1){
var seq__23971_24661__$1 = temp__5825__auto___24658__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23971_24661__$1)){
var c__5694__auto___24662 = cljs.core.chunk_first(seq__23971_24661__$1);
var G__24663 = cljs.core.chunk_rest(seq__23971_24661__$1);
var G__24664 = c__5694__auto___24662;
var G__24665 = cljs.core.count(c__5694__auto___24662);
var G__24666 = (0);
seq__23971_24645 = G__24663;
chunk__23972_24646 = G__24664;
count__23973_24647 = G__24665;
i__23974_24648 = G__24666;
continue;
} else {
var vec__23993_24667 = cljs.core.first(seq__23971_24661__$1);
var col_24668 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23993_24667,(0),null);
var infos_24669 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23993_24667,(1),null);
encode_cols(infos_24669,source_idx_24582,line_24643,col_24668);


var G__24670 = cljs.core.next(seq__23971_24661__$1);
var G__24671 = null;
var G__24672 = (0);
var G__24673 = (0);
seq__23971_24645 = G__24670;
chunk__23972_24646 = G__24671;
count__23973_24647 = G__24672;
i__23974_24648 = G__24673;
continue;
}
} else {
}
}
break;
}


var G__24674 = cljs.core.next(seq__23893_24636__$1);
var G__24675 = null;
var G__24676 = (0);
var G__24677 = (0);
seq__23893_24586 = G__24674;
chunk__23894_24587 = G__24675;
count__23895_24588 = G__24676;
i__23896_24589 = G__24677;
continue;
}
} else {
}
}
break;
}


var G__24678 = seq__23603_24577;
var G__24679 = chunk__23605_24578;
var G__24680 = count__23606_24579;
var G__24681 = (i__23607_24580 + (1));
seq__23603_24577 = G__24678;
chunk__23605_24578 = G__24679;
count__23606_24579 = G__24680;
i__23607_24580 = G__24681;
continue;
} else {
var temp__5825__auto___24682 = cljs.core.seq(seq__23603_24577);
if(temp__5825__auto___24682){
var seq__23603_24683__$1 = temp__5825__auto___24682;
if(cljs.core.chunked_seq_QMARK_(seq__23603_24683__$1)){
var c__5694__auto___24684 = cljs.core.chunk_first(seq__23603_24683__$1);
var G__24685 = cljs.core.chunk_rest(seq__23603_24683__$1);
var G__24686 = c__5694__auto___24684;
var G__24687 = cljs.core.count(c__5694__auto___24684);
var G__24688 = (0);
seq__23603_24577 = G__24685;
chunk__23605_24578 = G__24686;
count__23606_24579 = G__24687;
i__23607_24580 = G__24688;
continue;
} else {
var vec__23996_24689 = cljs.core.first(seq__23603_24683__$1);
var source_idx_24690 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23996_24689,(0),null);
var vec__23999_24691 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23996_24689,(1),null);
var __24692 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23999_24691,(0),null);
var lines_24693__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23999_24691,(1),null);
var seq__24002_24697 = cljs.core.seq(lines_24693__$1);
var chunk__24003_24698 = null;
var count__24004_24699 = (0);
var i__24005_24700 = (0);
while(true){
if((i__24005_24700 < count__24004_24699)){
var vec__24048_24701 = chunk__24003_24698.cljs$core$IIndexed$_nth$arity$2(null,i__24005_24700);
var line_24702 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24048_24701,(0),null);
var cols_24703 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24048_24701,(1),null);
var seq__24051_24704 = cljs.core.seq(cols_24703);
var chunk__24052_24705 = null;
var count__24053_24706 = (0);
var i__24054_24707 = (0);
while(true){
if((i__24054_24707 < count__24053_24706)){
var vec__24061_24708 = chunk__24052_24705.cljs$core$IIndexed$_nth$arity$2(null,i__24054_24707);
var col_24709 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24061_24708,(0),null);
var infos_24710 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24061_24708,(1),null);
encode_cols(infos_24710,source_idx_24690,line_24702,col_24709);


var G__24711 = seq__24051_24704;
var G__24712 = chunk__24052_24705;
var G__24713 = count__24053_24706;
var G__24714 = (i__24054_24707 + (1));
seq__24051_24704 = G__24711;
chunk__24052_24705 = G__24712;
count__24053_24706 = G__24713;
i__24054_24707 = G__24714;
continue;
} else {
var temp__5825__auto___24715__$1 = cljs.core.seq(seq__24051_24704);
if(temp__5825__auto___24715__$1){
var seq__24051_24716__$1 = temp__5825__auto___24715__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24051_24716__$1)){
var c__5694__auto___24717 = cljs.core.chunk_first(seq__24051_24716__$1);
var G__24718 = cljs.core.chunk_rest(seq__24051_24716__$1);
var G__24719 = c__5694__auto___24717;
var G__24720 = cljs.core.count(c__5694__auto___24717);
var G__24721 = (0);
seq__24051_24704 = G__24718;
chunk__24052_24705 = G__24719;
count__24053_24706 = G__24720;
i__24054_24707 = G__24721;
continue;
} else {
var vec__24069_24722 = cljs.core.first(seq__24051_24716__$1);
var col_24723 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24069_24722,(0),null);
var infos_24724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24069_24722,(1),null);
encode_cols(infos_24724,source_idx_24690,line_24702,col_24723);


var G__24725 = cljs.core.next(seq__24051_24716__$1);
var G__24726 = null;
var G__24727 = (0);
var G__24728 = (0);
seq__24051_24704 = G__24725;
chunk__24052_24705 = G__24726;
count__24053_24706 = G__24727;
i__24054_24707 = G__24728;
continue;
}
} else {
}
}
break;
}


var G__24730 = seq__24002_24697;
var G__24731 = chunk__24003_24698;
var G__24732 = count__24004_24699;
var G__24733 = (i__24005_24700 + (1));
seq__24002_24697 = G__24730;
chunk__24003_24698 = G__24731;
count__24004_24699 = G__24732;
i__24005_24700 = G__24733;
continue;
} else {
var temp__5825__auto___24737__$1 = cljs.core.seq(seq__24002_24697);
if(temp__5825__auto___24737__$1){
var seq__24002_24738__$1 = temp__5825__auto___24737__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24002_24738__$1)){
var c__5694__auto___24739 = cljs.core.chunk_first(seq__24002_24738__$1);
var G__24740 = cljs.core.chunk_rest(seq__24002_24738__$1);
var G__24741 = c__5694__auto___24739;
var G__24742 = cljs.core.count(c__5694__auto___24739);
var G__24743 = (0);
seq__24002_24697 = G__24740;
chunk__24003_24698 = G__24741;
count__24004_24699 = G__24742;
i__24005_24700 = G__24743;
continue;
} else {
var vec__24072_24744 = cljs.core.first(seq__24002_24738__$1);
var line_24745 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24072_24744,(0),null);
var cols_24746 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24072_24744,(1),null);
var seq__24075_24747 = cljs.core.seq(cols_24746);
var chunk__24077_24748 = null;
var count__24078_24749 = (0);
var i__24079_24750 = (0);
while(true){
if((i__24079_24750 < count__24078_24749)){
var vec__24093_24751 = chunk__24077_24748.cljs$core$IIndexed$_nth$arity$2(null,i__24079_24750);
var col_24752 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24093_24751,(0),null);
var infos_24753 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24093_24751,(1),null);
encode_cols(infos_24753,source_idx_24690,line_24745,col_24752);


var G__24754 = seq__24075_24747;
var G__24755 = chunk__24077_24748;
var G__24756 = count__24078_24749;
var G__24757 = (i__24079_24750 + (1));
seq__24075_24747 = G__24754;
chunk__24077_24748 = G__24755;
count__24078_24749 = G__24756;
i__24079_24750 = G__24757;
continue;
} else {
var temp__5825__auto___24758__$2 = cljs.core.seq(seq__24075_24747);
if(temp__5825__auto___24758__$2){
var seq__24075_24759__$1 = temp__5825__auto___24758__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24075_24759__$1)){
var c__5694__auto___24760 = cljs.core.chunk_first(seq__24075_24759__$1);
var G__24761 = cljs.core.chunk_rest(seq__24075_24759__$1);
var G__24762 = c__5694__auto___24760;
var G__24763 = cljs.core.count(c__5694__auto___24760);
var G__24764 = (0);
seq__24075_24747 = G__24761;
chunk__24077_24748 = G__24762;
count__24078_24749 = G__24763;
i__24079_24750 = G__24764;
continue;
} else {
var vec__24096_24765 = cljs.core.first(seq__24075_24759__$1);
var col_24766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24096_24765,(0),null);
var infos_24767 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24096_24765,(1),null);
encode_cols(infos_24767,source_idx_24690,line_24745,col_24766);


var G__24777 = cljs.core.next(seq__24075_24759__$1);
var G__24778 = null;
var G__24779 = (0);
var G__24780 = (0);
seq__24075_24747 = G__24777;
chunk__24077_24748 = G__24778;
count__24078_24749 = G__24779;
i__24079_24750 = G__24780;
continue;
}
} else {
}
}
break;
}


var G__24782 = cljs.core.next(seq__24002_24738__$1);
var G__24783 = null;
var G__24784 = (0);
var G__24785 = (0);
seq__24002_24697 = G__24782;
chunk__24003_24698 = G__24783;
count__24004_24699 = G__24784;
i__24005_24700 = G__24785;
continue;
}
} else {
}
}
break;
}


var G__24786 = cljs.core.next(seq__23603_24683__$1);
var G__24787 = null;
var G__24788 = (0);
var G__24789 = (0);
seq__23603_24577 = G__24786;
chunk__23605_24578 = G__24787;
count__23606_24579 = G__24788;
i__23607_24580 = G__24789;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__24106 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23560_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23560_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23561_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23561_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23582_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23582_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__24109 = G__24106;
cljs.source_map.goog$module$goog$object.set(G__24109,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__24109;
} else {
return G__24106;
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
var vec__24110 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24110,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24110,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__24113 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24113,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24113,(1),null);
var G__24795 = cljs.core.next(col_map_seq);
var G__24796 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__24113,col,infos,vec__24110,line,col_map){
return (function (v,p__24118){
var map__24119 = p__24118;
var map__24119__$1 = cljs.core.__destructure_map(map__24119);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24119__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24119__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__24113,col,infos,vec__24110,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24795;
new_cols = G__24796;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24797 = cljs.core.next(line_map_seq);
var G__24798 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24797;
new_lines = G__24798;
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
var seq__24126_24799 = cljs.core.seq(reverse_map);
var chunk__24127_24800 = null;
var count__24128_24801 = (0);
var i__24129_24802 = (0);
while(true){
if((i__24129_24802 < count__24128_24801)){
var vec__24288_24803 = chunk__24127_24800.cljs$core$IIndexed$_nth$arity$2(null,i__24129_24802);
var line_24804 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24288_24803,(0),null);
var columns_24805 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24288_24803,(1),null);
var seq__24291_24806 = cljs.core.seq(columns_24805);
var chunk__24292_24807 = null;
var count__24293_24808 = (0);
var i__24294_24809 = (0);
while(true){
if((i__24294_24809 < count__24293_24808)){
var vec__24333_24810 = chunk__24292_24807.cljs$core$IIndexed$_nth$arity$2(null,i__24294_24809);
var column_24811 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24333_24810,(0),null);
var column_info_24812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24333_24810,(1),null);
var seq__24336_24813 = cljs.core.seq(column_info_24812);
var chunk__24337_24814 = null;
var count__24338_24815 = (0);
var i__24339_24816 = (0);
while(true){
if((i__24339_24816 < count__24338_24815)){
var map__24347_24817 = chunk__24337_24814.cljs$core$IIndexed$_nth$arity$2(null,i__24339_24816);
var map__24347_24818__$1 = cljs.core.__destructure_map(map__24347_24817);
var gline_24819 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24347_24818__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24820 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24347_24818__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24821 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24347_24818__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24819], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24336_24813,chunk__24337_24814,count__24338_24815,i__24339_24816,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24347_24817,map__24347_24818__$1,gline_24819,gcol_24820,name_24821,vec__24333_24810,column_24811,column_info_24812,vec__24288_24803,line_24804,columns_24805,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24820], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24804,new cljs.core.Keyword(null,"col","col",-1959363084),column_24811,new cljs.core.Keyword(null,"name","name",1843675177),name_24821], null));
});})(seq__24336_24813,chunk__24337_24814,count__24338_24815,i__24339_24816,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24347_24817,map__24347_24818__$1,gline_24819,gcol_24820,name_24821,vec__24333_24810,column_24811,column_info_24812,vec__24288_24803,line_24804,columns_24805,inverted))
,cljs.core.sorted_map()));


var G__24823 = seq__24336_24813;
var G__24824 = chunk__24337_24814;
var G__24825 = count__24338_24815;
var G__24826 = (i__24339_24816 + (1));
seq__24336_24813 = G__24823;
chunk__24337_24814 = G__24824;
count__24338_24815 = G__24825;
i__24339_24816 = G__24826;
continue;
} else {
var temp__5825__auto___24827 = cljs.core.seq(seq__24336_24813);
if(temp__5825__auto___24827){
var seq__24336_24828__$1 = temp__5825__auto___24827;
if(cljs.core.chunked_seq_QMARK_(seq__24336_24828__$1)){
var c__5694__auto___24829 = cljs.core.chunk_first(seq__24336_24828__$1);
var G__24830 = cljs.core.chunk_rest(seq__24336_24828__$1);
var G__24831 = c__5694__auto___24829;
var G__24832 = cljs.core.count(c__5694__auto___24829);
var G__24833 = (0);
seq__24336_24813 = G__24830;
chunk__24337_24814 = G__24831;
count__24338_24815 = G__24832;
i__24339_24816 = G__24833;
continue;
} else {
var map__24348_24834 = cljs.core.first(seq__24336_24828__$1);
var map__24348_24835__$1 = cljs.core.__destructure_map(map__24348_24834);
var gline_24836 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24348_24835__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24838 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24348_24835__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24839 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24348_24835__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24836], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24336_24813,chunk__24337_24814,count__24338_24815,i__24339_24816,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24348_24834,map__24348_24835__$1,gline_24836,gcol_24838,name_24839,seq__24336_24828__$1,temp__5825__auto___24827,vec__24333_24810,column_24811,column_info_24812,vec__24288_24803,line_24804,columns_24805,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24838], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24804,new cljs.core.Keyword(null,"col","col",-1959363084),column_24811,new cljs.core.Keyword(null,"name","name",1843675177),name_24839], null));
});})(seq__24336_24813,chunk__24337_24814,count__24338_24815,i__24339_24816,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24348_24834,map__24348_24835__$1,gline_24836,gcol_24838,name_24839,seq__24336_24828__$1,temp__5825__auto___24827,vec__24333_24810,column_24811,column_info_24812,vec__24288_24803,line_24804,columns_24805,inverted))
,cljs.core.sorted_map()));


var G__24840 = cljs.core.next(seq__24336_24828__$1);
var G__24841 = null;
var G__24842 = (0);
var G__24843 = (0);
seq__24336_24813 = G__24840;
chunk__24337_24814 = G__24841;
count__24338_24815 = G__24842;
i__24339_24816 = G__24843;
continue;
}
} else {
}
}
break;
}


var G__24844 = seq__24291_24806;
var G__24845 = chunk__24292_24807;
var G__24846 = count__24293_24808;
var G__24847 = (i__24294_24809 + (1));
seq__24291_24806 = G__24844;
chunk__24292_24807 = G__24845;
count__24293_24808 = G__24846;
i__24294_24809 = G__24847;
continue;
} else {
var temp__5825__auto___24848 = cljs.core.seq(seq__24291_24806);
if(temp__5825__auto___24848){
var seq__24291_24849__$1 = temp__5825__auto___24848;
if(cljs.core.chunked_seq_QMARK_(seq__24291_24849__$1)){
var c__5694__auto___24850 = cljs.core.chunk_first(seq__24291_24849__$1);
var G__24851 = cljs.core.chunk_rest(seq__24291_24849__$1);
var G__24852 = c__5694__auto___24850;
var G__24853 = cljs.core.count(c__5694__auto___24850);
var G__24854 = (0);
seq__24291_24806 = G__24851;
chunk__24292_24807 = G__24852;
count__24293_24808 = G__24853;
i__24294_24809 = G__24854;
continue;
} else {
var vec__24354_24855 = cljs.core.first(seq__24291_24849__$1);
var column_24856 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24354_24855,(0),null);
var column_info_24857 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24354_24855,(1),null);
var seq__24357_24858 = cljs.core.seq(column_info_24857);
var chunk__24358_24859 = null;
var count__24359_24860 = (0);
var i__24360_24861 = (0);
while(true){
if((i__24360_24861 < count__24359_24860)){
var map__24363_24862 = chunk__24358_24859.cljs$core$IIndexed$_nth$arity$2(null,i__24360_24861);
var map__24363_24863__$1 = cljs.core.__destructure_map(map__24363_24862);
var gline_24864 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24363_24863__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24865 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24363_24863__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24866 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24363_24863__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24864], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24357_24858,chunk__24358_24859,count__24359_24860,i__24360_24861,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24363_24862,map__24363_24863__$1,gline_24864,gcol_24865,name_24866,vec__24354_24855,column_24856,column_info_24857,seq__24291_24849__$1,temp__5825__auto___24848,vec__24288_24803,line_24804,columns_24805,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24865], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24804,new cljs.core.Keyword(null,"col","col",-1959363084),column_24856,new cljs.core.Keyword(null,"name","name",1843675177),name_24866], null));
});})(seq__24357_24858,chunk__24358_24859,count__24359_24860,i__24360_24861,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24363_24862,map__24363_24863__$1,gline_24864,gcol_24865,name_24866,vec__24354_24855,column_24856,column_info_24857,seq__24291_24849__$1,temp__5825__auto___24848,vec__24288_24803,line_24804,columns_24805,inverted))
,cljs.core.sorted_map()));


var G__24867 = seq__24357_24858;
var G__24868 = chunk__24358_24859;
var G__24869 = count__24359_24860;
var G__24870 = (i__24360_24861 + (1));
seq__24357_24858 = G__24867;
chunk__24358_24859 = G__24868;
count__24359_24860 = G__24869;
i__24360_24861 = G__24870;
continue;
} else {
var temp__5825__auto___24871__$1 = cljs.core.seq(seq__24357_24858);
if(temp__5825__auto___24871__$1){
var seq__24357_24872__$1 = temp__5825__auto___24871__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24357_24872__$1)){
var c__5694__auto___24873 = cljs.core.chunk_first(seq__24357_24872__$1);
var G__24874 = cljs.core.chunk_rest(seq__24357_24872__$1);
var G__24875 = c__5694__auto___24873;
var G__24876 = cljs.core.count(c__5694__auto___24873);
var G__24877 = (0);
seq__24357_24858 = G__24874;
chunk__24358_24859 = G__24875;
count__24359_24860 = G__24876;
i__24360_24861 = G__24877;
continue;
} else {
var map__24364_24878 = cljs.core.first(seq__24357_24872__$1);
var map__24364_24879__$1 = cljs.core.__destructure_map(map__24364_24878);
var gline_24880 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24364_24879__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24881 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24364_24879__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24882 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24364_24879__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24880], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24357_24858,chunk__24358_24859,count__24359_24860,i__24360_24861,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24364_24878,map__24364_24879__$1,gline_24880,gcol_24881,name_24882,seq__24357_24872__$1,temp__5825__auto___24871__$1,vec__24354_24855,column_24856,column_info_24857,seq__24291_24849__$1,temp__5825__auto___24848,vec__24288_24803,line_24804,columns_24805,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24881], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24804,new cljs.core.Keyword(null,"col","col",-1959363084),column_24856,new cljs.core.Keyword(null,"name","name",1843675177),name_24882], null));
});})(seq__24357_24858,chunk__24358_24859,count__24359_24860,i__24360_24861,seq__24291_24806,chunk__24292_24807,count__24293_24808,i__24294_24809,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24364_24878,map__24364_24879__$1,gline_24880,gcol_24881,name_24882,seq__24357_24872__$1,temp__5825__auto___24871__$1,vec__24354_24855,column_24856,column_info_24857,seq__24291_24849__$1,temp__5825__auto___24848,vec__24288_24803,line_24804,columns_24805,inverted))
,cljs.core.sorted_map()));


var G__24883 = cljs.core.next(seq__24357_24872__$1);
var G__24884 = null;
var G__24885 = (0);
var G__24886 = (0);
seq__24357_24858 = G__24883;
chunk__24358_24859 = G__24884;
count__24359_24860 = G__24885;
i__24360_24861 = G__24886;
continue;
}
} else {
}
}
break;
}


var G__24887 = cljs.core.next(seq__24291_24849__$1);
var G__24888 = null;
var G__24889 = (0);
var G__24890 = (0);
seq__24291_24806 = G__24887;
chunk__24292_24807 = G__24888;
count__24293_24808 = G__24889;
i__24294_24809 = G__24890;
continue;
}
} else {
}
}
break;
}


var G__24891 = seq__24126_24799;
var G__24892 = chunk__24127_24800;
var G__24893 = count__24128_24801;
var G__24894 = (i__24129_24802 + (1));
seq__24126_24799 = G__24891;
chunk__24127_24800 = G__24892;
count__24128_24801 = G__24893;
i__24129_24802 = G__24894;
continue;
} else {
var temp__5825__auto___24895 = cljs.core.seq(seq__24126_24799);
if(temp__5825__auto___24895){
var seq__24126_24896__$1 = temp__5825__auto___24895;
if(cljs.core.chunked_seq_QMARK_(seq__24126_24896__$1)){
var c__5694__auto___24897 = cljs.core.chunk_first(seq__24126_24896__$1);
var G__24898 = cljs.core.chunk_rest(seq__24126_24896__$1);
var G__24899 = c__5694__auto___24897;
var G__24900 = cljs.core.count(c__5694__auto___24897);
var G__24901 = (0);
seq__24126_24799 = G__24898;
chunk__24127_24800 = G__24899;
count__24128_24801 = G__24900;
i__24129_24802 = G__24901;
continue;
} else {
var vec__24365_24902 = cljs.core.first(seq__24126_24896__$1);
var line_24903 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24365_24902,(0),null);
var columns_24904 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24365_24902,(1),null);
var seq__24368_24905 = cljs.core.seq(columns_24904);
var chunk__24369_24906 = null;
var count__24370_24907 = (0);
var i__24371_24908 = (0);
while(true){
if((i__24371_24908 < count__24370_24907)){
var vec__24420_24909 = chunk__24369_24906.cljs$core$IIndexed$_nth$arity$2(null,i__24371_24908);
var column_24910 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24420_24909,(0),null);
var column_info_24911 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24420_24909,(1),null);
var seq__24424_24912 = cljs.core.seq(column_info_24911);
var chunk__24426_24913 = null;
var count__24427_24914 = (0);
var i__24428_24915 = (0);
while(true){
if((i__24428_24915 < count__24427_24914)){
var map__24440_24916 = chunk__24426_24913.cljs$core$IIndexed$_nth$arity$2(null,i__24428_24915);
var map__24440_24917__$1 = cljs.core.__destructure_map(map__24440_24916);
var gline_24918 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24440_24917__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24919 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24440_24917__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24920 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24440_24917__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24918], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24424_24912,chunk__24426_24913,count__24427_24914,i__24428_24915,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24440_24916,map__24440_24917__$1,gline_24918,gcol_24919,name_24920,vec__24420_24909,column_24910,column_info_24911,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24919], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24903,new cljs.core.Keyword(null,"col","col",-1959363084),column_24910,new cljs.core.Keyword(null,"name","name",1843675177),name_24920], null));
});})(seq__24424_24912,chunk__24426_24913,count__24427_24914,i__24428_24915,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24440_24916,map__24440_24917__$1,gline_24918,gcol_24919,name_24920,vec__24420_24909,column_24910,column_info_24911,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted))
,cljs.core.sorted_map()));


var G__24933 = seq__24424_24912;
var G__24934 = chunk__24426_24913;
var G__24935 = count__24427_24914;
var G__24936 = (i__24428_24915 + (1));
seq__24424_24912 = G__24933;
chunk__24426_24913 = G__24934;
count__24427_24914 = G__24935;
i__24428_24915 = G__24936;
continue;
} else {
var temp__5825__auto___24937__$1 = cljs.core.seq(seq__24424_24912);
if(temp__5825__auto___24937__$1){
var seq__24424_24938__$1 = temp__5825__auto___24937__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24424_24938__$1)){
var c__5694__auto___24939 = cljs.core.chunk_first(seq__24424_24938__$1);
var G__24940 = cljs.core.chunk_rest(seq__24424_24938__$1);
var G__24941 = c__5694__auto___24939;
var G__24942 = cljs.core.count(c__5694__auto___24939);
var G__24943 = (0);
seq__24424_24912 = G__24940;
chunk__24426_24913 = G__24941;
count__24427_24914 = G__24942;
i__24428_24915 = G__24943;
continue;
} else {
var map__24453_24944 = cljs.core.first(seq__24424_24938__$1);
var map__24453_24945__$1 = cljs.core.__destructure_map(map__24453_24944);
var gline_24946 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24453_24945__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24947 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24453_24945__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24948 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24453_24945__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24946], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24424_24912,chunk__24426_24913,count__24427_24914,i__24428_24915,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24453_24944,map__24453_24945__$1,gline_24946,gcol_24947,name_24948,seq__24424_24938__$1,temp__5825__auto___24937__$1,vec__24420_24909,column_24910,column_info_24911,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24947], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24903,new cljs.core.Keyword(null,"col","col",-1959363084),column_24910,new cljs.core.Keyword(null,"name","name",1843675177),name_24948], null));
});})(seq__24424_24912,chunk__24426_24913,count__24427_24914,i__24428_24915,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24453_24944,map__24453_24945__$1,gline_24946,gcol_24947,name_24948,seq__24424_24938__$1,temp__5825__auto___24937__$1,vec__24420_24909,column_24910,column_info_24911,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted))
,cljs.core.sorted_map()));


var G__24949 = cljs.core.next(seq__24424_24938__$1);
var G__24950 = null;
var G__24951 = (0);
var G__24952 = (0);
seq__24424_24912 = G__24949;
chunk__24426_24913 = G__24950;
count__24427_24914 = G__24951;
i__24428_24915 = G__24952;
continue;
}
} else {
}
}
break;
}


var G__24953 = seq__24368_24905;
var G__24954 = chunk__24369_24906;
var G__24955 = count__24370_24907;
var G__24956 = (i__24371_24908 + (1));
seq__24368_24905 = G__24953;
chunk__24369_24906 = G__24954;
count__24370_24907 = G__24955;
i__24371_24908 = G__24956;
continue;
} else {
var temp__5825__auto___24957__$1 = cljs.core.seq(seq__24368_24905);
if(temp__5825__auto___24957__$1){
var seq__24368_24958__$1 = temp__5825__auto___24957__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24368_24958__$1)){
var c__5694__auto___24959 = cljs.core.chunk_first(seq__24368_24958__$1);
var G__24960 = cljs.core.chunk_rest(seq__24368_24958__$1);
var G__24961 = c__5694__auto___24959;
var G__24962 = cljs.core.count(c__5694__auto___24959);
var G__24963 = (0);
seq__24368_24905 = G__24960;
chunk__24369_24906 = G__24961;
count__24370_24907 = G__24962;
i__24371_24908 = G__24963;
continue;
} else {
var vec__24459_24964 = cljs.core.first(seq__24368_24958__$1);
var column_24965 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24459_24964,(0),null);
var column_info_24966 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24459_24964,(1),null);
var seq__24462_24967 = cljs.core.seq(column_info_24966);
var chunk__24463_24968 = null;
var count__24464_24969 = (0);
var i__24465_24970 = (0);
while(true){
if((i__24465_24970 < count__24464_24969)){
var map__24473_24971 = chunk__24463_24968.cljs$core$IIndexed$_nth$arity$2(null,i__24465_24970);
var map__24473_24972__$1 = cljs.core.__destructure_map(map__24473_24971);
var gline_24973 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24473_24972__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24974 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24473_24972__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24975 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24473_24972__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24973], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24462_24967,chunk__24463_24968,count__24464_24969,i__24465_24970,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24473_24971,map__24473_24972__$1,gline_24973,gcol_24974,name_24975,vec__24459_24964,column_24965,column_info_24966,seq__24368_24958__$1,temp__5825__auto___24957__$1,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24974], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24903,new cljs.core.Keyword(null,"col","col",-1959363084),column_24965,new cljs.core.Keyword(null,"name","name",1843675177),name_24975], null));
});})(seq__24462_24967,chunk__24463_24968,count__24464_24969,i__24465_24970,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24473_24971,map__24473_24972__$1,gline_24973,gcol_24974,name_24975,vec__24459_24964,column_24965,column_info_24966,seq__24368_24958__$1,temp__5825__auto___24957__$1,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted))
,cljs.core.sorted_map()));


var G__24978 = seq__24462_24967;
var G__24979 = chunk__24463_24968;
var G__24980 = count__24464_24969;
var G__24981 = (i__24465_24970 + (1));
seq__24462_24967 = G__24978;
chunk__24463_24968 = G__24979;
count__24464_24969 = G__24980;
i__24465_24970 = G__24981;
continue;
} else {
var temp__5825__auto___24982__$2 = cljs.core.seq(seq__24462_24967);
if(temp__5825__auto___24982__$2){
var seq__24462_24983__$1 = temp__5825__auto___24982__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24462_24983__$1)){
var c__5694__auto___24984 = cljs.core.chunk_first(seq__24462_24983__$1);
var G__24985 = cljs.core.chunk_rest(seq__24462_24983__$1);
var G__24986 = c__5694__auto___24984;
var G__24987 = cljs.core.count(c__5694__auto___24984);
var G__24988 = (0);
seq__24462_24967 = G__24985;
chunk__24463_24968 = G__24986;
count__24464_24969 = G__24987;
i__24465_24970 = G__24988;
continue;
} else {
var map__24475_24989 = cljs.core.first(seq__24462_24983__$1);
var map__24475_24990__$1 = cljs.core.__destructure_map(map__24475_24989);
var gline_24991 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24475_24990__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24992 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24475_24990__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24993 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24475_24990__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24991], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24462_24967,chunk__24463_24968,count__24464_24969,i__24465_24970,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24475_24989,map__24475_24990__$1,gline_24991,gcol_24992,name_24993,seq__24462_24983__$1,temp__5825__auto___24982__$2,vec__24459_24964,column_24965,column_info_24966,seq__24368_24958__$1,temp__5825__auto___24957__$1,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24992], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24903,new cljs.core.Keyword(null,"col","col",-1959363084),column_24965,new cljs.core.Keyword(null,"name","name",1843675177),name_24993], null));
});})(seq__24462_24967,chunk__24463_24968,count__24464_24969,i__24465_24970,seq__24368_24905,chunk__24369_24906,count__24370_24907,i__24371_24908,seq__24126_24799,chunk__24127_24800,count__24128_24801,i__24129_24802,map__24475_24989,map__24475_24990__$1,gline_24991,gcol_24992,name_24993,seq__24462_24983__$1,temp__5825__auto___24982__$2,vec__24459_24964,column_24965,column_info_24966,seq__24368_24958__$1,temp__5825__auto___24957__$1,vec__24365_24902,line_24903,columns_24904,seq__24126_24896__$1,temp__5825__auto___24895,inverted))
,cljs.core.sorted_map()));


var G__24996 = cljs.core.next(seq__24462_24983__$1);
var G__24997 = null;
var G__24998 = (0);
var G__24999 = (0);
seq__24462_24967 = G__24996;
chunk__24463_24968 = G__24997;
count__24464_24969 = G__24998;
i__24465_24970 = G__24999;
continue;
}
} else {
}
}
break;
}


var G__25000 = cljs.core.next(seq__24368_24958__$1);
var G__25001 = null;
var G__25002 = (0);
var G__25003 = (0);
seq__24368_24905 = G__25000;
chunk__24369_24906 = G__25001;
count__24370_24907 = G__25002;
i__24371_24908 = G__25003;
continue;
}
} else {
}
}
break;
}


var G__25017 = cljs.core.next(seq__24126_24896__$1);
var G__25018 = null;
var G__25019 = (0);
var G__25020 = (0);
seq__24126_24799 = G__25017;
chunk__24127_24800 = G__25018;
count__24128_24801 = G__25019;
i__24129_24802 = G__25020;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
