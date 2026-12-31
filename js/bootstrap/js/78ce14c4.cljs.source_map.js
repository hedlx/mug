goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23391){
var vec__23392 = p__23391;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23392,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23392,(1),null);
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
var vec__23400 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23400,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23400,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23400,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23400,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23400,(4),null);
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
var vec__23403 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403,(4),null);
var vec__23406 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23406,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23406,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23406,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23406,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23406,(4),null);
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
var map__23417 = segmap;
var map__23417__$1 = cljs.core.__destructure_map(map__23417);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23417__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23417__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23417__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23417__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23417__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__23431 = arguments.length;
switch (G__23431) {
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
var vec__23452 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24623 = cljs.core.next(segs__$1);
var G__24624 = nrelseg;
var G__24625 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24623;
relseg__$1 = G__24624;
result__$1 = G__24625;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23452,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23452,(1),null);
var G__24626 = (gline + (1));
var G__24627 = cljs.core.next(lines__$1);
var G__24628 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24629 = result__$1;
gline = G__24626;
lines__$1 = G__24627;
relseg = G__24628;
result = G__24629;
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
var map__23470 = segmap;
var map__23470__$1 = cljs.core.__destructure_map(map__23470);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23470__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23470__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23470__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23470__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23470__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23469_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23469_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23491 = arguments.length;
switch (G__23491) {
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
var vec__23519 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24636 = cljs.core.next(segs__$1);
var G__24637 = nrelseg;
var G__24638 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24636;
relseg__$1 = G__24637;
result__$1 = G__24638;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23519,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23519,(1),null);
var G__24643 = (gline + (1));
var G__24644 = cljs.core.next(lines__$1);
var G__24645 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24646 = result__$1;
gline = G__24643;
lines__$1 = G__24644;
relseg = G__24645;
result = G__24646;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23559){
var vec__23560 = p__23559;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23560,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23560,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23560,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23560,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23560,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23565){
var vec__23566 = p__23565;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566,(4),null);
var seg = vec__23566;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23571){
var vec__23572 = p__23571;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23572,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23572,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23572,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23572,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23572,(4),null);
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
var seq__23588 = cljs.core.seq(infos);
var chunk__23589 = null;
var count__23590 = (0);
var i__23591 = (0);
while(true){
if((i__23591 < count__23590)){
var info = chunk__23589.cljs$core$IIndexed$_nth$arity$2(null,i__23591);
var segv_24663 = info__GT_segv(info,source_idx,line,col);
var gline_24664 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24665 = cljs.core.count(cljs.core.deref(lines));
if((gline_24664 > (lc_24665 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23588,chunk__23589,count__23590,i__23591,segv_24663,gline_24664,lc_24665,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24664 - (lc_24665 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24663], null));
});})(seq__23588,chunk__23589,count__23590,i__23591,segv_24663,gline_24664,lc_24665,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23588,chunk__23589,count__23590,i__23591,segv_24663,gline_24664,lc_24665,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24664], null),cljs.core.conj,segv_24663);
});})(seq__23588,chunk__23589,count__23590,i__23591,segv_24663,gline_24664,lc_24665,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24672 = seq__23588;
var G__24673 = chunk__23589;
var G__24674 = count__23590;
var G__24675 = (i__23591 + (1));
seq__23588 = G__24672;
chunk__23589 = G__24673;
count__23590 = G__24674;
i__23591 = G__24675;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23588);
if(temp__5825__auto__){
var seq__23588__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23588__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23588__$1);
var G__24678 = cljs.core.chunk_rest(seq__23588__$1);
var G__24679 = c__5694__auto__;
var G__24680 = cljs.core.count(c__5694__auto__);
var G__24681 = (0);
seq__23588 = G__24678;
chunk__23589 = G__24679;
count__23590 = G__24680;
i__23591 = G__24681;
continue;
} else {
var info = cljs.core.first(seq__23588__$1);
var segv_24682 = info__GT_segv(info,source_idx,line,col);
var gline_24683 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24684 = cljs.core.count(cljs.core.deref(lines));
if((gline_24683 > (lc_24684 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23588,chunk__23589,count__23590,i__23591,segv_24682,gline_24683,lc_24684,info,seq__23588__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24683 - (lc_24684 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24682], null));
});})(seq__23588,chunk__23589,count__23590,i__23591,segv_24682,gline_24683,lc_24684,info,seq__23588__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23588,chunk__23589,count__23590,i__23591,segv_24682,gline_24683,lc_24684,info,seq__23588__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24683], null),cljs.core.conj,segv_24682);
});})(seq__23588,chunk__23589,count__23590,i__23591,segv_24682,gline_24683,lc_24684,info,seq__23588__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24696 = cljs.core.next(seq__23588__$1);
var G__24697 = null;
var G__24698 = (0);
var G__24699 = (0);
seq__23588 = G__24696;
chunk__23589 = G__24697;
count__23590 = G__24698;
i__23591 = G__24699;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23621_24700 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23622_24701 = null;
var count__23623_24702 = (0);
var i__23624_24703 = (0);
while(true){
if((i__23624_24703 < count__23623_24702)){
var vec__23945_24706 = chunk__23622_24701.cljs$core$IIndexed$_nth$arity$2(null,i__23624_24703);
var source_idx_24707 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23945_24706,(0),null);
var vec__23948_24708 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23945_24706,(1),null);
var __24709 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23948_24708,(0),null);
var lines_24710__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23948_24708,(1),null);
var seq__23951_24711 = cljs.core.seq(lines_24710__$1);
var chunk__23952_24712 = null;
var count__23953_24713 = (0);
var i__23954_24714 = (0);
while(true){
if((i__23954_24714 < count__23953_24713)){
var vec__24005_24715 = chunk__23952_24712.cljs$core$IIndexed$_nth$arity$2(null,i__23954_24714);
var line_24716 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24005_24715,(0),null);
var cols_24717 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24005_24715,(1),null);
var seq__24008_24720 = cljs.core.seq(cols_24717);
var chunk__24009_24721 = null;
var count__24010_24722 = (0);
var i__24011_24723 = (0);
while(true){
if((i__24011_24723 < count__24010_24722)){
var vec__24019_24724 = chunk__24009_24721.cljs$core$IIndexed$_nth$arity$2(null,i__24011_24723);
var col_24725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24019_24724,(0),null);
var infos_24726 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24019_24724,(1),null);
encode_cols(infos_24726,source_idx_24707,line_24716,col_24725);


var G__24727 = seq__24008_24720;
var G__24728 = chunk__24009_24721;
var G__24729 = count__24010_24722;
var G__24730 = (i__24011_24723 + (1));
seq__24008_24720 = G__24727;
chunk__24009_24721 = G__24728;
count__24010_24722 = G__24729;
i__24011_24723 = G__24730;
continue;
} else {
var temp__5825__auto___24731 = cljs.core.seq(seq__24008_24720);
if(temp__5825__auto___24731){
var seq__24008_24732__$1 = temp__5825__auto___24731;
if(cljs.core.chunked_seq_QMARK_(seq__24008_24732__$1)){
var c__5694__auto___24733 = cljs.core.chunk_first(seq__24008_24732__$1);
var G__24734 = cljs.core.chunk_rest(seq__24008_24732__$1);
var G__24735 = c__5694__auto___24733;
var G__24736 = cljs.core.count(c__5694__auto___24733);
var G__24737 = (0);
seq__24008_24720 = G__24734;
chunk__24009_24721 = G__24735;
count__24010_24722 = G__24736;
i__24011_24723 = G__24737;
continue;
} else {
var vec__24024_24738 = cljs.core.first(seq__24008_24732__$1);
var col_24739 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24024_24738,(0),null);
var infos_24740 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24024_24738,(1),null);
encode_cols(infos_24740,source_idx_24707,line_24716,col_24739);


var G__24743 = cljs.core.next(seq__24008_24732__$1);
var G__24744 = null;
var G__24745 = (0);
var G__24746 = (0);
seq__24008_24720 = G__24743;
chunk__24009_24721 = G__24744;
count__24010_24722 = G__24745;
i__24011_24723 = G__24746;
continue;
}
} else {
}
}
break;
}


var G__24747 = seq__23951_24711;
var G__24748 = chunk__23952_24712;
var G__24749 = count__23953_24713;
var G__24750 = (i__23954_24714 + (1));
seq__23951_24711 = G__24747;
chunk__23952_24712 = G__24748;
count__23953_24713 = G__24749;
i__23954_24714 = G__24750;
continue;
} else {
var temp__5825__auto___24751 = cljs.core.seq(seq__23951_24711);
if(temp__5825__auto___24751){
var seq__23951_24752__$1 = temp__5825__auto___24751;
if(cljs.core.chunked_seq_QMARK_(seq__23951_24752__$1)){
var c__5694__auto___24753 = cljs.core.chunk_first(seq__23951_24752__$1);
var G__24754 = cljs.core.chunk_rest(seq__23951_24752__$1);
var G__24755 = c__5694__auto___24753;
var G__24756 = cljs.core.count(c__5694__auto___24753);
var G__24757 = (0);
seq__23951_24711 = G__24754;
chunk__23952_24712 = G__24755;
count__23953_24713 = G__24756;
i__23954_24714 = G__24757;
continue;
} else {
var vec__24028_24758 = cljs.core.first(seq__23951_24752__$1);
var line_24759 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24028_24758,(0),null);
var cols_24760 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24028_24758,(1),null);
var seq__24031_24761 = cljs.core.seq(cols_24760);
var chunk__24032_24762 = null;
var count__24033_24763 = (0);
var i__24034_24764 = (0);
while(true){
if((i__24034_24764 < count__24033_24763)){
var vec__24042_24765 = chunk__24032_24762.cljs$core$IIndexed$_nth$arity$2(null,i__24034_24764);
var col_24766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24042_24765,(0),null);
var infos_24767 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24042_24765,(1),null);
encode_cols(infos_24767,source_idx_24707,line_24759,col_24766);


var G__24768 = seq__24031_24761;
var G__24769 = chunk__24032_24762;
var G__24770 = count__24033_24763;
var G__24771 = (i__24034_24764 + (1));
seq__24031_24761 = G__24768;
chunk__24032_24762 = G__24769;
count__24033_24763 = G__24770;
i__24034_24764 = G__24771;
continue;
} else {
var temp__5825__auto___24772__$1 = cljs.core.seq(seq__24031_24761);
if(temp__5825__auto___24772__$1){
var seq__24031_24773__$1 = temp__5825__auto___24772__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24031_24773__$1)){
var c__5694__auto___24774 = cljs.core.chunk_first(seq__24031_24773__$1);
var G__24775 = cljs.core.chunk_rest(seq__24031_24773__$1);
var G__24776 = c__5694__auto___24774;
var G__24777 = cljs.core.count(c__5694__auto___24774);
var G__24778 = (0);
seq__24031_24761 = G__24775;
chunk__24032_24762 = G__24776;
count__24033_24763 = G__24777;
i__24034_24764 = G__24778;
continue;
} else {
var vec__24047_24779 = cljs.core.first(seq__24031_24773__$1);
var col_24780 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24047_24779,(0),null);
var infos_24781 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24047_24779,(1),null);
encode_cols(infos_24781,source_idx_24707,line_24759,col_24780);


var G__24782 = cljs.core.next(seq__24031_24773__$1);
var G__24783 = null;
var G__24784 = (0);
var G__24785 = (0);
seq__24031_24761 = G__24782;
chunk__24032_24762 = G__24783;
count__24033_24763 = G__24784;
i__24034_24764 = G__24785;
continue;
}
} else {
}
}
break;
}


var G__24793 = cljs.core.next(seq__23951_24752__$1);
var G__24794 = null;
var G__24795 = (0);
var G__24796 = (0);
seq__23951_24711 = G__24793;
chunk__23952_24712 = G__24794;
count__23953_24713 = G__24795;
i__23954_24714 = G__24796;
continue;
}
} else {
}
}
break;
}


var G__24797 = seq__23621_24700;
var G__24798 = chunk__23622_24701;
var G__24799 = count__23623_24702;
var G__24800 = (i__23624_24703 + (1));
seq__23621_24700 = G__24797;
chunk__23622_24701 = G__24798;
count__23623_24702 = G__24799;
i__23624_24703 = G__24800;
continue;
} else {
var temp__5825__auto___24801 = cljs.core.seq(seq__23621_24700);
if(temp__5825__auto___24801){
var seq__23621_24802__$1 = temp__5825__auto___24801;
if(cljs.core.chunked_seq_QMARK_(seq__23621_24802__$1)){
var c__5694__auto___24803 = cljs.core.chunk_first(seq__23621_24802__$1);
var G__24804 = cljs.core.chunk_rest(seq__23621_24802__$1);
var G__24805 = c__5694__auto___24803;
var G__24806 = cljs.core.count(c__5694__auto___24803);
var G__24807 = (0);
seq__23621_24700 = G__24804;
chunk__23622_24701 = G__24805;
count__23623_24702 = G__24806;
i__23624_24703 = G__24807;
continue;
} else {
var vec__24050_24808 = cljs.core.first(seq__23621_24802__$1);
var source_idx_24809 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24050_24808,(0),null);
var vec__24053_24810 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24050_24808,(1),null);
var __24811 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24053_24810,(0),null);
var lines_24812__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24053_24810,(1),null);
var seq__24056_24813 = cljs.core.seq(lines_24812__$1);
var chunk__24057_24814 = null;
var count__24058_24815 = (0);
var i__24059_24816 = (0);
while(true){
if((i__24059_24816 < count__24058_24815)){
var vec__24103_24817 = chunk__24057_24814.cljs$core$IIndexed$_nth$arity$2(null,i__24059_24816);
var line_24818 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24103_24817,(0),null);
var cols_24819 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24103_24817,(1),null);
var seq__24106_24820 = cljs.core.seq(cols_24819);
var chunk__24107_24821 = null;
var count__24108_24822 = (0);
var i__24109_24823 = (0);
while(true){
if((i__24109_24823 < count__24108_24822)){
var vec__24125_24824 = chunk__24107_24821.cljs$core$IIndexed$_nth$arity$2(null,i__24109_24823);
var col_24825 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24125_24824,(0),null);
var infos_24826 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24125_24824,(1),null);
encode_cols(infos_24826,source_idx_24809,line_24818,col_24825);


var G__24827 = seq__24106_24820;
var G__24828 = chunk__24107_24821;
var G__24829 = count__24108_24822;
var G__24830 = (i__24109_24823 + (1));
seq__24106_24820 = G__24827;
chunk__24107_24821 = G__24828;
count__24108_24822 = G__24829;
i__24109_24823 = G__24830;
continue;
} else {
var temp__5825__auto___24831__$1 = cljs.core.seq(seq__24106_24820);
if(temp__5825__auto___24831__$1){
var seq__24106_24832__$1 = temp__5825__auto___24831__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24106_24832__$1)){
var c__5694__auto___24833 = cljs.core.chunk_first(seq__24106_24832__$1);
var G__24834 = cljs.core.chunk_rest(seq__24106_24832__$1);
var G__24835 = c__5694__auto___24833;
var G__24836 = cljs.core.count(c__5694__auto___24833);
var G__24837 = (0);
seq__24106_24820 = G__24834;
chunk__24107_24821 = G__24835;
count__24108_24822 = G__24836;
i__24109_24823 = G__24837;
continue;
} else {
var vec__24128_24838 = cljs.core.first(seq__24106_24832__$1);
var col_24839 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24128_24838,(0),null);
var infos_24840 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24128_24838,(1),null);
encode_cols(infos_24840,source_idx_24809,line_24818,col_24839);


var G__24843 = cljs.core.next(seq__24106_24832__$1);
var G__24844 = null;
var G__24845 = (0);
var G__24846 = (0);
seq__24106_24820 = G__24843;
chunk__24107_24821 = G__24844;
count__24108_24822 = G__24845;
i__24109_24823 = G__24846;
continue;
}
} else {
}
}
break;
}


var G__24847 = seq__24056_24813;
var G__24848 = chunk__24057_24814;
var G__24849 = count__24058_24815;
var G__24850 = (i__24059_24816 + (1));
seq__24056_24813 = G__24847;
chunk__24057_24814 = G__24848;
count__24058_24815 = G__24849;
i__24059_24816 = G__24850;
continue;
} else {
var temp__5825__auto___24851__$1 = cljs.core.seq(seq__24056_24813);
if(temp__5825__auto___24851__$1){
var seq__24056_24852__$1 = temp__5825__auto___24851__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24056_24852__$1)){
var c__5694__auto___24853 = cljs.core.chunk_first(seq__24056_24852__$1);
var G__24854 = cljs.core.chunk_rest(seq__24056_24852__$1);
var G__24855 = c__5694__auto___24853;
var G__24856 = cljs.core.count(c__5694__auto___24853);
var G__24857 = (0);
seq__24056_24813 = G__24854;
chunk__24057_24814 = G__24855;
count__24058_24815 = G__24856;
i__24059_24816 = G__24857;
continue;
} else {
var vec__24131_24858 = cljs.core.first(seq__24056_24852__$1);
var line_24859 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24131_24858,(0),null);
var cols_24860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24131_24858,(1),null);
var seq__24134_24861 = cljs.core.seq(cols_24860);
var chunk__24135_24862 = null;
var count__24136_24863 = (0);
var i__24137_24864 = (0);
while(true){
if((i__24137_24864 < count__24136_24863)){
var vec__24147_24865 = chunk__24135_24862.cljs$core$IIndexed$_nth$arity$2(null,i__24137_24864);
var col_24866 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24147_24865,(0),null);
var infos_24867 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24147_24865,(1),null);
encode_cols(infos_24867,source_idx_24809,line_24859,col_24866);


var G__24870 = seq__24134_24861;
var G__24871 = chunk__24135_24862;
var G__24872 = count__24136_24863;
var G__24873 = (i__24137_24864 + (1));
seq__24134_24861 = G__24870;
chunk__24135_24862 = G__24871;
count__24136_24863 = G__24872;
i__24137_24864 = G__24873;
continue;
} else {
var temp__5825__auto___24874__$2 = cljs.core.seq(seq__24134_24861);
if(temp__5825__auto___24874__$2){
var seq__24134_24875__$1 = temp__5825__auto___24874__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24134_24875__$1)){
var c__5694__auto___24876 = cljs.core.chunk_first(seq__24134_24875__$1);
var G__24888 = cljs.core.chunk_rest(seq__24134_24875__$1);
var G__24889 = c__5694__auto___24876;
var G__24890 = cljs.core.count(c__5694__auto___24876);
var G__24891 = (0);
seq__24134_24861 = G__24888;
chunk__24135_24862 = G__24889;
count__24136_24863 = G__24890;
i__24137_24864 = G__24891;
continue;
} else {
var vec__24150_24892 = cljs.core.first(seq__24134_24875__$1);
var col_24893 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24150_24892,(0),null);
var infos_24894 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24150_24892,(1),null);
encode_cols(infos_24894,source_idx_24809,line_24859,col_24893);


var G__24899 = cljs.core.next(seq__24134_24875__$1);
var G__24900 = null;
var G__24901 = (0);
var G__24902 = (0);
seq__24134_24861 = G__24899;
chunk__24135_24862 = G__24900;
count__24136_24863 = G__24901;
i__24137_24864 = G__24902;
continue;
}
} else {
}
}
break;
}


var G__24903 = cljs.core.next(seq__24056_24852__$1);
var G__24904 = null;
var G__24905 = (0);
var G__24906 = (0);
seq__24056_24813 = G__24903;
chunk__24057_24814 = G__24904;
count__24058_24815 = G__24905;
i__24059_24816 = G__24906;
continue;
}
} else {
}
}
break;
}


var G__24907 = cljs.core.next(seq__23621_24802__$1);
var G__24908 = null;
var G__24909 = (0);
var G__24910 = (0);
seq__23621_24700 = G__24907;
chunk__23622_24701 = G__24908;
count__23623_24702 = G__24909;
i__23624_24703 = G__24910;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__24153 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23584_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23584_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23585_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23585_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23586_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23586_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__24168 = G__24153;
cljs.source_map.goog$module$goog$object.set(G__24168,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__24168;
} else {
return G__24153;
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
var vec__24173 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24173,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24173,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__24180 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24180,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24180,(1),null);
var G__24912 = cljs.core.next(col_map_seq);
var G__24913 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__24180,col,infos,vec__24173,line,col_map){
return (function (v,p__24186){
var map__24187 = p__24186;
var map__24187__$1 = cljs.core.__destructure_map(map__24187);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24187__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24187__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__24180,col,infos,vec__24173,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24912;
new_cols = G__24913;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24916 = cljs.core.next(line_map_seq);
var G__24917 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24916;
new_lines = G__24917;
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
var seq__24188_24918 = cljs.core.seq(reverse_map);
var chunk__24189_24919 = null;
var count__24190_24920 = (0);
var i__24191_24921 = (0);
while(true){
if((i__24191_24921 < count__24190_24920)){
var vec__24473_24922 = chunk__24189_24919.cljs$core$IIndexed$_nth$arity$2(null,i__24191_24921);
var line_24923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24473_24922,(0),null);
var columns_24924 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24473_24922,(1),null);
var seq__24476_24925 = cljs.core.seq(columns_24924);
var chunk__24477_24926 = null;
var count__24478_24927 = (0);
var i__24479_24928 = (0);
while(true){
if((i__24479_24928 < count__24478_24927)){
var vec__24510_24929 = chunk__24477_24926.cljs$core$IIndexed$_nth$arity$2(null,i__24479_24928);
var column_24930 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24510_24929,(0),null);
var column_info_24931 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24510_24929,(1),null);
var seq__24514_24932 = cljs.core.seq(column_info_24931);
var chunk__24515_24933 = null;
var count__24516_24934 = (0);
var i__24517_24935 = (0);
while(true){
if((i__24517_24935 < count__24516_24934)){
var map__24520_24936 = chunk__24515_24933.cljs$core$IIndexed$_nth$arity$2(null,i__24517_24935);
var map__24520_24937__$1 = cljs.core.__destructure_map(map__24520_24936);
var gline_24938 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24520_24937__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24939 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24520_24937__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24940 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24520_24937__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24938], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24514_24932,chunk__24515_24933,count__24516_24934,i__24517_24935,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24520_24936,map__24520_24937__$1,gline_24938,gcol_24939,name_24940,vec__24510_24929,column_24930,column_info_24931,vec__24473_24922,line_24923,columns_24924,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24939], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24923,new cljs.core.Keyword(null,"col","col",-1959363084),column_24930,new cljs.core.Keyword(null,"name","name",1843675177),name_24940], null));
});})(seq__24514_24932,chunk__24515_24933,count__24516_24934,i__24517_24935,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24520_24936,map__24520_24937__$1,gline_24938,gcol_24939,name_24940,vec__24510_24929,column_24930,column_info_24931,vec__24473_24922,line_24923,columns_24924,inverted))
,cljs.core.sorted_map()));


var G__24941 = seq__24514_24932;
var G__24942 = chunk__24515_24933;
var G__24943 = count__24516_24934;
var G__24944 = (i__24517_24935 + (1));
seq__24514_24932 = G__24941;
chunk__24515_24933 = G__24942;
count__24516_24934 = G__24943;
i__24517_24935 = G__24944;
continue;
} else {
var temp__5825__auto___24945 = cljs.core.seq(seq__24514_24932);
if(temp__5825__auto___24945){
var seq__24514_24946__$1 = temp__5825__auto___24945;
if(cljs.core.chunked_seq_QMARK_(seq__24514_24946__$1)){
var c__5694__auto___24947 = cljs.core.chunk_first(seq__24514_24946__$1);
var G__24948 = cljs.core.chunk_rest(seq__24514_24946__$1);
var G__24949 = c__5694__auto___24947;
var G__24950 = cljs.core.count(c__5694__auto___24947);
var G__24951 = (0);
seq__24514_24932 = G__24948;
chunk__24515_24933 = G__24949;
count__24516_24934 = G__24950;
i__24517_24935 = G__24951;
continue;
} else {
var map__24521_24952 = cljs.core.first(seq__24514_24946__$1);
var map__24521_24953__$1 = cljs.core.__destructure_map(map__24521_24952);
var gline_24954 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24521_24953__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24955 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24521_24953__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24956 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24521_24953__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24954], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24514_24932,chunk__24515_24933,count__24516_24934,i__24517_24935,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24521_24952,map__24521_24953__$1,gline_24954,gcol_24955,name_24956,seq__24514_24946__$1,temp__5825__auto___24945,vec__24510_24929,column_24930,column_info_24931,vec__24473_24922,line_24923,columns_24924,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24955], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24923,new cljs.core.Keyword(null,"col","col",-1959363084),column_24930,new cljs.core.Keyword(null,"name","name",1843675177),name_24956], null));
});})(seq__24514_24932,chunk__24515_24933,count__24516_24934,i__24517_24935,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24521_24952,map__24521_24953__$1,gline_24954,gcol_24955,name_24956,seq__24514_24946__$1,temp__5825__auto___24945,vec__24510_24929,column_24930,column_info_24931,vec__24473_24922,line_24923,columns_24924,inverted))
,cljs.core.sorted_map()));


var G__24967 = cljs.core.next(seq__24514_24946__$1);
var G__24968 = null;
var G__24969 = (0);
var G__24970 = (0);
seq__24514_24932 = G__24967;
chunk__24515_24933 = G__24968;
count__24516_24934 = G__24969;
i__24517_24935 = G__24970;
continue;
}
} else {
}
}
break;
}


var G__24971 = seq__24476_24925;
var G__24972 = chunk__24477_24926;
var G__24973 = count__24478_24927;
var G__24974 = (i__24479_24928 + (1));
seq__24476_24925 = G__24971;
chunk__24477_24926 = G__24972;
count__24478_24927 = G__24973;
i__24479_24928 = G__24974;
continue;
} else {
var temp__5825__auto___24975 = cljs.core.seq(seq__24476_24925);
if(temp__5825__auto___24975){
var seq__24476_24977__$1 = temp__5825__auto___24975;
if(cljs.core.chunked_seq_QMARK_(seq__24476_24977__$1)){
var c__5694__auto___24980 = cljs.core.chunk_first(seq__24476_24977__$1);
var G__24981 = cljs.core.chunk_rest(seq__24476_24977__$1);
var G__24982 = c__5694__auto___24980;
var G__24983 = cljs.core.count(c__5694__auto___24980);
var G__24984 = (0);
seq__24476_24925 = G__24981;
chunk__24477_24926 = G__24982;
count__24478_24927 = G__24983;
i__24479_24928 = G__24984;
continue;
} else {
var vec__24522_24985 = cljs.core.first(seq__24476_24977__$1);
var column_24986 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24522_24985,(0),null);
var column_info_24987 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24522_24985,(1),null);
var seq__24525_24988 = cljs.core.seq(column_info_24987);
var chunk__24526_24989 = null;
var count__24527_24990 = (0);
var i__24528_24991 = (0);
while(true){
if((i__24528_24991 < count__24527_24990)){
var map__24531_24992 = chunk__24526_24989.cljs$core$IIndexed$_nth$arity$2(null,i__24528_24991);
var map__24531_24993__$1 = cljs.core.__destructure_map(map__24531_24992);
var gline_24994 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24531_24993__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24995 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24531_24993__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24996 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24531_24993__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24994], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24525_24988,chunk__24526_24989,count__24527_24990,i__24528_24991,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24531_24992,map__24531_24993__$1,gline_24994,gcol_24995,name_24996,vec__24522_24985,column_24986,column_info_24987,seq__24476_24977__$1,temp__5825__auto___24975,vec__24473_24922,line_24923,columns_24924,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24995], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24923,new cljs.core.Keyword(null,"col","col",-1959363084),column_24986,new cljs.core.Keyword(null,"name","name",1843675177),name_24996], null));
});})(seq__24525_24988,chunk__24526_24989,count__24527_24990,i__24528_24991,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24531_24992,map__24531_24993__$1,gline_24994,gcol_24995,name_24996,vec__24522_24985,column_24986,column_info_24987,seq__24476_24977__$1,temp__5825__auto___24975,vec__24473_24922,line_24923,columns_24924,inverted))
,cljs.core.sorted_map()));


var G__25001 = seq__24525_24988;
var G__25002 = chunk__24526_24989;
var G__25003 = count__24527_24990;
var G__25004 = (i__24528_24991 + (1));
seq__24525_24988 = G__25001;
chunk__24526_24989 = G__25002;
count__24527_24990 = G__25003;
i__24528_24991 = G__25004;
continue;
} else {
var temp__5825__auto___25005__$1 = cljs.core.seq(seq__24525_24988);
if(temp__5825__auto___25005__$1){
var seq__24525_25006__$1 = temp__5825__auto___25005__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24525_25006__$1)){
var c__5694__auto___25007 = cljs.core.chunk_first(seq__24525_25006__$1);
var G__25008 = cljs.core.chunk_rest(seq__24525_25006__$1);
var G__25009 = c__5694__auto___25007;
var G__25010 = cljs.core.count(c__5694__auto___25007);
var G__25011 = (0);
seq__24525_24988 = G__25008;
chunk__24526_24989 = G__25009;
count__24527_24990 = G__25010;
i__24528_24991 = G__25011;
continue;
} else {
var map__24532_25012 = cljs.core.first(seq__24525_25006__$1);
var map__24532_25013__$1 = cljs.core.__destructure_map(map__24532_25012);
var gline_25014 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24532_25013__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25015 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24532_25013__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25016 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24532_25013__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25014], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24525_24988,chunk__24526_24989,count__24527_24990,i__24528_24991,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24532_25012,map__24532_25013__$1,gline_25014,gcol_25015,name_25016,seq__24525_25006__$1,temp__5825__auto___25005__$1,vec__24522_24985,column_24986,column_info_24987,seq__24476_24977__$1,temp__5825__auto___24975,vec__24473_24922,line_24923,columns_24924,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25015], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24923,new cljs.core.Keyword(null,"col","col",-1959363084),column_24986,new cljs.core.Keyword(null,"name","name",1843675177),name_25016], null));
});})(seq__24525_24988,chunk__24526_24989,count__24527_24990,i__24528_24991,seq__24476_24925,chunk__24477_24926,count__24478_24927,i__24479_24928,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24532_25012,map__24532_25013__$1,gline_25014,gcol_25015,name_25016,seq__24525_25006__$1,temp__5825__auto___25005__$1,vec__24522_24985,column_24986,column_info_24987,seq__24476_24977__$1,temp__5825__auto___24975,vec__24473_24922,line_24923,columns_24924,inverted))
,cljs.core.sorted_map()));


var G__25026 = cljs.core.next(seq__24525_25006__$1);
var G__25027 = null;
var G__25028 = (0);
var G__25029 = (0);
seq__24525_24988 = G__25026;
chunk__24526_24989 = G__25027;
count__24527_24990 = G__25028;
i__24528_24991 = G__25029;
continue;
}
} else {
}
}
break;
}


var G__25030 = cljs.core.next(seq__24476_24977__$1);
var G__25031 = null;
var G__25032 = (0);
var G__25033 = (0);
seq__24476_24925 = G__25030;
chunk__24477_24926 = G__25031;
count__24478_24927 = G__25032;
i__24479_24928 = G__25033;
continue;
}
} else {
}
}
break;
}


var G__25034 = seq__24188_24918;
var G__25035 = chunk__24189_24919;
var G__25036 = count__24190_24920;
var G__25037 = (i__24191_24921 + (1));
seq__24188_24918 = G__25034;
chunk__24189_24919 = G__25035;
count__24190_24920 = G__25036;
i__24191_24921 = G__25037;
continue;
} else {
var temp__5825__auto___25038 = cljs.core.seq(seq__24188_24918);
if(temp__5825__auto___25038){
var seq__24188_25039__$1 = temp__5825__auto___25038;
if(cljs.core.chunked_seq_QMARK_(seq__24188_25039__$1)){
var c__5694__auto___25040 = cljs.core.chunk_first(seq__24188_25039__$1);
var G__25041 = cljs.core.chunk_rest(seq__24188_25039__$1);
var G__25042 = c__5694__auto___25040;
var G__25043 = cljs.core.count(c__5694__auto___25040);
var G__25044 = (0);
seq__24188_24918 = G__25041;
chunk__24189_24919 = G__25042;
count__24190_24920 = G__25043;
i__24191_24921 = G__25044;
continue;
} else {
var vec__24535_25045 = cljs.core.first(seq__24188_25039__$1);
var line_25046 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24535_25045,(0),null);
var columns_25047 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24535_25045,(1),null);
var seq__24540_25048 = cljs.core.seq(columns_25047);
var chunk__24541_25049 = null;
var count__24542_25050 = (0);
var i__24543_25051 = (0);
while(true){
if((i__24543_25051 < count__24542_25050)){
var vec__24574_25052 = chunk__24541_25049.cljs$core$IIndexed$_nth$arity$2(null,i__24543_25051);
var column_25053 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24574_25052,(0),null);
var column_info_25054 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24574_25052,(1),null);
var seq__24577_25055 = cljs.core.seq(column_info_25054);
var chunk__24578_25056 = null;
var count__24579_25057 = (0);
var i__24580_25058 = (0);
while(true){
if((i__24580_25058 < count__24579_25057)){
var map__24585_25059 = chunk__24578_25056.cljs$core$IIndexed$_nth$arity$2(null,i__24580_25058);
var map__24585_25060__$1 = cljs.core.__destructure_map(map__24585_25059);
var gline_25061 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24585_25060__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25062 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24585_25060__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25063 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24585_25060__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25061], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24577_25055,chunk__24578_25056,count__24579_25057,i__24580_25058,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24585_25059,map__24585_25060__$1,gline_25061,gcol_25062,name_25063,vec__24574_25052,column_25053,column_info_25054,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25062], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_25046,new cljs.core.Keyword(null,"col","col",-1959363084),column_25053,new cljs.core.Keyword(null,"name","name",1843675177),name_25063], null));
});})(seq__24577_25055,chunk__24578_25056,count__24579_25057,i__24580_25058,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24585_25059,map__24585_25060__$1,gline_25061,gcol_25062,name_25063,vec__24574_25052,column_25053,column_info_25054,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted))
,cljs.core.sorted_map()));


var G__25065 = seq__24577_25055;
var G__25066 = chunk__24578_25056;
var G__25067 = count__24579_25057;
var G__25068 = (i__24580_25058 + (1));
seq__24577_25055 = G__25065;
chunk__24578_25056 = G__25066;
count__24579_25057 = G__25067;
i__24580_25058 = G__25068;
continue;
} else {
var temp__5825__auto___25072__$1 = cljs.core.seq(seq__24577_25055);
if(temp__5825__auto___25072__$1){
var seq__24577_25073__$1 = temp__5825__auto___25072__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24577_25073__$1)){
var c__5694__auto___25074 = cljs.core.chunk_first(seq__24577_25073__$1);
var G__25075 = cljs.core.chunk_rest(seq__24577_25073__$1);
var G__25076 = c__5694__auto___25074;
var G__25077 = cljs.core.count(c__5694__auto___25074);
var G__25078 = (0);
seq__24577_25055 = G__25075;
chunk__24578_25056 = G__25076;
count__24579_25057 = G__25077;
i__24580_25058 = G__25078;
continue;
} else {
var map__24586_25086 = cljs.core.first(seq__24577_25073__$1);
var map__24586_25087__$1 = cljs.core.__destructure_map(map__24586_25086);
var gline_25088 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24586_25087__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25089 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24586_25087__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25090 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24586_25087__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25088], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24577_25055,chunk__24578_25056,count__24579_25057,i__24580_25058,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24586_25086,map__24586_25087__$1,gline_25088,gcol_25089,name_25090,seq__24577_25073__$1,temp__5825__auto___25072__$1,vec__24574_25052,column_25053,column_info_25054,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25089], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_25046,new cljs.core.Keyword(null,"col","col",-1959363084),column_25053,new cljs.core.Keyword(null,"name","name",1843675177),name_25090], null));
});})(seq__24577_25055,chunk__24578_25056,count__24579_25057,i__24580_25058,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24586_25086,map__24586_25087__$1,gline_25088,gcol_25089,name_25090,seq__24577_25073__$1,temp__5825__auto___25072__$1,vec__24574_25052,column_25053,column_info_25054,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted))
,cljs.core.sorted_map()));


var G__25092 = cljs.core.next(seq__24577_25073__$1);
var G__25093 = null;
var G__25094 = (0);
var G__25095 = (0);
seq__24577_25055 = G__25092;
chunk__24578_25056 = G__25093;
count__24579_25057 = G__25094;
i__24580_25058 = G__25095;
continue;
}
} else {
}
}
break;
}


var G__25096 = seq__24540_25048;
var G__25097 = chunk__24541_25049;
var G__25098 = count__24542_25050;
var G__25099 = (i__24543_25051 + (1));
seq__24540_25048 = G__25096;
chunk__24541_25049 = G__25097;
count__24542_25050 = G__25098;
i__24543_25051 = G__25099;
continue;
} else {
var temp__5825__auto___25100__$1 = cljs.core.seq(seq__24540_25048);
if(temp__5825__auto___25100__$1){
var seq__24540_25101__$1 = temp__5825__auto___25100__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24540_25101__$1)){
var c__5694__auto___25102 = cljs.core.chunk_first(seq__24540_25101__$1);
var G__25103 = cljs.core.chunk_rest(seq__24540_25101__$1);
var G__25104 = c__5694__auto___25102;
var G__25105 = cljs.core.count(c__5694__auto___25102);
var G__25106 = (0);
seq__24540_25048 = G__25103;
chunk__24541_25049 = G__25104;
count__24542_25050 = G__25105;
i__24543_25051 = G__25106;
continue;
} else {
var vec__24587_25107 = cljs.core.first(seq__24540_25101__$1);
var column_25108 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24587_25107,(0),null);
var column_info_25109 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24587_25107,(1),null);
var seq__24592_25110 = cljs.core.seq(column_info_25109);
var chunk__24593_25111 = null;
var count__24594_25112 = (0);
var i__24595_25113 = (0);
while(true){
if((i__24595_25113 < count__24594_25112)){
var map__24606_25114 = chunk__24593_25111.cljs$core$IIndexed$_nth$arity$2(null,i__24595_25113);
var map__24606_25115__$1 = cljs.core.__destructure_map(map__24606_25114);
var gline_25116 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24606_25115__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25117 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24606_25115__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25118 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24606_25115__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25116], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24592_25110,chunk__24593_25111,count__24594_25112,i__24595_25113,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24606_25114,map__24606_25115__$1,gline_25116,gcol_25117,name_25118,vec__24587_25107,column_25108,column_info_25109,seq__24540_25101__$1,temp__5825__auto___25100__$1,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25117], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_25046,new cljs.core.Keyword(null,"col","col",-1959363084),column_25108,new cljs.core.Keyword(null,"name","name",1843675177),name_25118], null));
});})(seq__24592_25110,chunk__24593_25111,count__24594_25112,i__24595_25113,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24606_25114,map__24606_25115__$1,gline_25116,gcol_25117,name_25118,vec__24587_25107,column_25108,column_info_25109,seq__24540_25101__$1,temp__5825__auto___25100__$1,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted))
,cljs.core.sorted_map()));


var G__25127 = seq__24592_25110;
var G__25128 = chunk__24593_25111;
var G__25129 = count__24594_25112;
var G__25130 = (i__24595_25113 + (1));
seq__24592_25110 = G__25127;
chunk__24593_25111 = G__25128;
count__24594_25112 = G__25129;
i__24595_25113 = G__25130;
continue;
} else {
var temp__5825__auto___25131__$2 = cljs.core.seq(seq__24592_25110);
if(temp__5825__auto___25131__$2){
var seq__24592_25132__$1 = temp__5825__auto___25131__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24592_25132__$1)){
var c__5694__auto___25133 = cljs.core.chunk_first(seq__24592_25132__$1);
var G__25134 = cljs.core.chunk_rest(seq__24592_25132__$1);
var G__25135 = c__5694__auto___25133;
var G__25136 = cljs.core.count(c__5694__auto___25133);
var G__25137 = (0);
seq__24592_25110 = G__25134;
chunk__24593_25111 = G__25135;
count__24594_25112 = G__25136;
i__24595_25113 = G__25137;
continue;
} else {
var map__24607_25138 = cljs.core.first(seq__24592_25132__$1);
var map__24607_25139__$1 = cljs.core.__destructure_map(map__24607_25138);
var gline_25140 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24607_25139__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25141 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24607_25139__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25142 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24607_25139__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25140], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24592_25110,chunk__24593_25111,count__24594_25112,i__24595_25113,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24607_25138,map__24607_25139__$1,gline_25140,gcol_25141,name_25142,seq__24592_25132__$1,temp__5825__auto___25131__$2,vec__24587_25107,column_25108,column_info_25109,seq__24540_25101__$1,temp__5825__auto___25100__$1,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25141], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_25046,new cljs.core.Keyword(null,"col","col",-1959363084),column_25108,new cljs.core.Keyword(null,"name","name",1843675177),name_25142], null));
});})(seq__24592_25110,chunk__24593_25111,count__24594_25112,i__24595_25113,seq__24540_25048,chunk__24541_25049,count__24542_25050,i__24543_25051,seq__24188_24918,chunk__24189_24919,count__24190_24920,i__24191_24921,map__24607_25138,map__24607_25139__$1,gline_25140,gcol_25141,name_25142,seq__24592_25132__$1,temp__5825__auto___25131__$2,vec__24587_25107,column_25108,column_info_25109,seq__24540_25101__$1,temp__5825__auto___25100__$1,vec__24535_25045,line_25046,columns_25047,seq__24188_25039__$1,temp__5825__auto___25038,inverted))
,cljs.core.sorted_map()));


var G__25147 = cljs.core.next(seq__24592_25132__$1);
var G__25148 = null;
var G__25149 = (0);
var G__25150 = (0);
seq__24592_25110 = G__25147;
chunk__24593_25111 = G__25148;
count__24594_25112 = G__25149;
i__24595_25113 = G__25150;
continue;
}
} else {
}
}
break;
}


var G__25151 = cljs.core.next(seq__24540_25101__$1);
var G__25152 = null;
var G__25153 = (0);
var G__25154 = (0);
seq__24540_25048 = G__25151;
chunk__24541_25049 = G__25152;
count__24542_25050 = G__25153;
i__24543_25051 = G__25154;
continue;
}
} else {
}
}
break;
}


var G__25155 = cljs.core.next(seq__24188_25039__$1);
var G__25156 = null;
var G__25157 = (0);
var G__25158 = (0);
seq__24188_24918 = G__25155;
chunk__24189_24919 = G__25156;
count__24190_24920 = G__25157;
i__24191_24921 = G__25158;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
