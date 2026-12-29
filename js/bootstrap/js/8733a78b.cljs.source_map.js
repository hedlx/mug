goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22562){
var vec__22563 = p__22562;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22563,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22563,(1),null);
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
var vec__22585 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22585,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22585,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22585,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22585,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22585,(4),null);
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
var vec__22591 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22591,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22591,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22591,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22591,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22591,(4),null);
var vec__22594 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22594,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22594,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22594,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22594,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22594,(4),null);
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
var map__22603 = segmap;
var map__22603__$1 = cljs.core.__destructure_map(map__22603);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22603__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22603__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22603__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22603__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22603__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22608 = arguments.length;
switch (G__22608) {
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
var vec__22629 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23659 = cljs.core.next(segs__$1);
var G__23660 = nrelseg;
var G__23661 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23659;
relseg__$1 = G__23660;
result__$1 = G__23661;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22629,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22629,(1),null);
var G__23662 = (gline + (1));
var G__23663 = cljs.core.next(lines__$1);
var G__23664 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23665 = result__$1;
gline = G__23662;
lines__$1 = G__23663;
relseg = G__23664;
result = G__23665;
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
var map__22636 = segmap;
var map__22636__$1 = cljs.core.__destructure_map(map__22636);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22636__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22636__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22636__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22636__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22636__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22635_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22635_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22643 = arguments.length;
switch (G__22643) {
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
var vec__22670 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23688 = cljs.core.next(segs__$1);
var G__23689 = nrelseg;
var G__23690 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23688;
relseg__$1 = G__23689;
result__$1 = G__23690;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22670,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22670,(1),null);
var G__23691 = (gline + (1));
var G__23692 = cljs.core.next(lines__$1);
var G__23693 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23694 = result__$1;
gline = G__23691;
lines__$1 = G__23692;
relseg = G__23693;
result = G__23694;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22693){
var vec__22694 = p__22693;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22694,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22694,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22694,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22694,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22694,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22700){
var vec__22702 = p__22700;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22702,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22702,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22702,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22702,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22702,(4),null);
var seg = vec__22702;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22707){
var vec__22708 = p__22707;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22708,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22708,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22708,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22708,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22708,(4),null);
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
var seq__22735 = cljs.core.seq(infos);
var chunk__22736 = null;
var count__22737 = (0);
var i__22738 = (0);
while(true){
if((i__22738 < count__22737)){
var info = chunk__22736.cljs$core$IIndexed$_nth$arity$2(null,i__22738);
var segv_23709 = info__GT_segv(info,source_idx,line,col);
var gline_23710 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23711 = cljs.core.count(cljs.core.deref(lines));
if((gline_23710 > (lc_23711 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22735,chunk__22736,count__22737,i__22738,segv_23709,gline_23710,lc_23711,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23710 - (lc_23711 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23709], null));
});})(seq__22735,chunk__22736,count__22737,i__22738,segv_23709,gline_23710,lc_23711,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22735,chunk__22736,count__22737,i__22738,segv_23709,gline_23710,lc_23711,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23710], null),cljs.core.conj,segv_23709);
});})(seq__22735,chunk__22736,count__22737,i__22738,segv_23709,gline_23710,lc_23711,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23724 = seq__22735;
var G__23725 = chunk__22736;
var G__23726 = count__22737;
var G__23727 = (i__22738 + (1));
seq__22735 = G__23724;
chunk__22736 = G__23725;
count__22737 = G__23726;
i__22738 = G__23727;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22735);
if(temp__5825__auto__){
var seq__22735__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22735__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22735__$1);
var G__23731 = cljs.core.chunk_rest(seq__22735__$1);
var G__23732 = c__5694__auto__;
var G__23733 = cljs.core.count(c__5694__auto__);
var G__23734 = (0);
seq__22735 = G__23731;
chunk__22736 = G__23732;
count__22737 = G__23733;
i__22738 = G__23734;
continue;
} else {
var info = cljs.core.first(seq__22735__$1);
var segv_23736 = info__GT_segv(info,source_idx,line,col);
var gline_23737 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23738 = cljs.core.count(cljs.core.deref(lines));
if((gline_23737 > (lc_23738 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22735,chunk__22736,count__22737,i__22738,segv_23736,gline_23737,lc_23738,info,seq__22735__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23737 - (lc_23738 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23736], null));
});})(seq__22735,chunk__22736,count__22737,i__22738,segv_23736,gline_23737,lc_23738,info,seq__22735__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22735,chunk__22736,count__22737,i__22738,segv_23736,gline_23737,lc_23738,info,seq__22735__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23737], null),cljs.core.conj,segv_23736);
});})(seq__22735,chunk__22736,count__22737,i__22738,segv_23736,gline_23737,lc_23738,info,seq__22735__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23745 = cljs.core.next(seq__22735__$1);
var G__23746 = null;
var G__23747 = (0);
var G__23748 = (0);
seq__22735 = G__23745;
chunk__22736 = G__23746;
count__22737 = G__23747;
i__22738 = G__23748;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__22765_23751 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__22766_23752 = null;
var count__22767_23753 = (0);
var i__22768_23754 = (0);
while(true){
if((i__22768_23754 < count__22767_23753)){
var vec__23036_23755 = chunk__22766_23752.cljs$core$IIndexed$_nth$arity$2(null,i__22768_23754);
var source_idx_23756 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23036_23755,(0),null);
var vec__23039_23757 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23036_23755,(1),null);
var __23758 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23039_23757,(0),null);
var lines_23759__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23039_23757,(1),null);
var seq__23043_23760 = cljs.core.seq(lines_23759__$1);
var chunk__23044_23761 = null;
var count__23045_23762 = (0);
var i__23046_23763 = (0);
while(true){
if((i__23046_23763 < count__23045_23762)){
var vec__23095_23764 = chunk__23044_23761.cljs$core$IIndexed$_nth$arity$2(null,i__23046_23763);
var line_23765 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23095_23764,(0),null);
var cols_23766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23095_23764,(1),null);
var seq__23098_23767 = cljs.core.seq(cols_23766);
var chunk__23099_23768 = null;
var count__23100_23769 = (0);
var i__23101_23770 = (0);
while(true){
if((i__23101_23770 < count__23100_23769)){
var vec__23113_23773 = chunk__23099_23768.cljs$core$IIndexed$_nth$arity$2(null,i__23101_23770);
var col_23774 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23113_23773,(0),null);
var infos_23775 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23113_23773,(1),null);
encode_cols(infos_23775,source_idx_23756,line_23765,col_23774);


var G__23777 = seq__23098_23767;
var G__23778 = chunk__23099_23768;
var G__23779 = count__23100_23769;
var G__23780 = (i__23101_23770 + (1));
seq__23098_23767 = G__23777;
chunk__23099_23768 = G__23778;
count__23100_23769 = G__23779;
i__23101_23770 = G__23780;
continue;
} else {
var temp__5825__auto___23781 = cljs.core.seq(seq__23098_23767);
if(temp__5825__auto___23781){
var seq__23098_23783__$1 = temp__5825__auto___23781;
if(cljs.core.chunked_seq_QMARK_(seq__23098_23783__$1)){
var c__5694__auto___23784 = cljs.core.chunk_first(seq__23098_23783__$1);
var G__23786 = cljs.core.chunk_rest(seq__23098_23783__$1);
var G__23787 = c__5694__auto___23784;
var G__23788 = cljs.core.count(c__5694__auto___23784);
var G__23789 = (0);
seq__23098_23767 = G__23786;
chunk__23099_23768 = G__23787;
count__23100_23769 = G__23788;
i__23101_23770 = G__23789;
continue;
} else {
var vec__23119_23790 = cljs.core.first(seq__23098_23783__$1);
var col_23791 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119_23790,(0),null);
var infos_23792 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119_23790,(1),null);
encode_cols(infos_23792,source_idx_23756,line_23765,col_23791);


var G__23793 = cljs.core.next(seq__23098_23783__$1);
var G__23794 = null;
var G__23795 = (0);
var G__23796 = (0);
seq__23098_23767 = G__23793;
chunk__23099_23768 = G__23794;
count__23100_23769 = G__23795;
i__23101_23770 = G__23796;
continue;
}
} else {
}
}
break;
}


var G__23797 = seq__23043_23760;
var G__23798 = chunk__23044_23761;
var G__23799 = count__23045_23762;
var G__23800 = (i__23046_23763 + (1));
seq__23043_23760 = G__23797;
chunk__23044_23761 = G__23798;
count__23045_23762 = G__23799;
i__23046_23763 = G__23800;
continue;
} else {
var temp__5825__auto___23801 = cljs.core.seq(seq__23043_23760);
if(temp__5825__auto___23801){
var seq__23043_23802__$1 = temp__5825__auto___23801;
if(cljs.core.chunked_seq_QMARK_(seq__23043_23802__$1)){
var c__5694__auto___23803 = cljs.core.chunk_first(seq__23043_23802__$1);
var G__23804 = cljs.core.chunk_rest(seq__23043_23802__$1);
var G__23805 = c__5694__auto___23803;
var G__23806 = cljs.core.count(c__5694__auto___23803);
var G__23807 = (0);
seq__23043_23760 = G__23804;
chunk__23044_23761 = G__23805;
count__23045_23762 = G__23806;
i__23046_23763 = G__23807;
continue;
} else {
var vec__23124_23808 = cljs.core.first(seq__23043_23802__$1);
var line_23809 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23124_23808,(0),null);
var cols_23810 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23124_23808,(1),null);
var seq__23127_23811 = cljs.core.seq(cols_23810);
var chunk__23128_23812 = null;
var count__23129_23813 = (0);
var i__23130_23814 = (0);
while(true){
if((i__23130_23814 < count__23129_23813)){
var vec__23141_23817 = chunk__23128_23812.cljs$core$IIndexed$_nth$arity$2(null,i__23130_23814);
var col_23818 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23141_23817,(0),null);
var infos_23819 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23141_23817,(1),null);
encode_cols(infos_23819,source_idx_23756,line_23809,col_23818);


var G__23820 = seq__23127_23811;
var G__23821 = chunk__23128_23812;
var G__23822 = count__23129_23813;
var G__23823 = (i__23130_23814 + (1));
seq__23127_23811 = G__23820;
chunk__23128_23812 = G__23821;
count__23129_23813 = G__23822;
i__23130_23814 = G__23823;
continue;
} else {
var temp__5825__auto___23825__$1 = cljs.core.seq(seq__23127_23811);
if(temp__5825__auto___23825__$1){
var seq__23127_23826__$1 = temp__5825__auto___23825__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23127_23826__$1)){
var c__5694__auto___23828 = cljs.core.chunk_first(seq__23127_23826__$1);
var G__23829 = cljs.core.chunk_rest(seq__23127_23826__$1);
var G__23830 = c__5694__auto___23828;
var G__23831 = cljs.core.count(c__5694__auto___23828);
var G__23832 = (0);
seq__23127_23811 = G__23829;
chunk__23128_23812 = G__23830;
count__23129_23813 = G__23831;
i__23130_23814 = G__23832;
continue;
} else {
var vec__23144_23833 = cljs.core.first(seq__23127_23826__$1);
var col_23834 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23144_23833,(0),null);
var infos_23835 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23144_23833,(1),null);
encode_cols(infos_23835,source_idx_23756,line_23809,col_23834);


var G__23836 = cljs.core.next(seq__23127_23826__$1);
var G__23837 = null;
var G__23838 = (0);
var G__23839 = (0);
seq__23127_23811 = G__23836;
chunk__23128_23812 = G__23837;
count__23129_23813 = G__23838;
i__23130_23814 = G__23839;
continue;
}
} else {
}
}
break;
}


var G__23840 = cljs.core.next(seq__23043_23802__$1);
var G__23841 = null;
var G__23842 = (0);
var G__23843 = (0);
seq__23043_23760 = G__23840;
chunk__23044_23761 = G__23841;
count__23045_23762 = G__23842;
i__23046_23763 = G__23843;
continue;
}
} else {
}
}
break;
}


var G__23845 = seq__22765_23751;
var G__23846 = chunk__22766_23752;
var G__23847 = count__22767_23753;
var G__23848 = (i__22768_23754 + (1));
seq__22765_23751 = G__23845;
chunk__22766_23752 = G__23846;
count__22767_23753 = G__23847;
i__22768_23754 = G__23848;
continue;
} else {
var temp__5825__auto___23850 = cljs.core.seq(seq__22765_23751);
if(temp__5825__auto___23850){
var seq__22765_23851__$1 = temp__5825__auto___23850;
if(cljs.core.chunked_seq_QMARK_(seq__22765_23851__$1)){
var c__5694__auto___23852 = cljs.core.chunk_first(seq__22765_23851__$1);
var G__23854 = cljs.core.chunk_rest(seq__22765_23851__$1);
var G__23855 = c__5694__auto___23852;
var G__23856 = cljs.core.count(c__5694__auto___23852);
var G__23857 = (0);
seq__22765_23751 = G__23854;
chunk__22766_23752 = G__23855;
count__22767_23753 = G__23856;
i__22768_23754 = G__23857;
continue;
} else {
var vec__23148_23858 = cljs.core.first(seq__22765_23851__$1);
var source_idx_23859 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23148_23858,(0),null);
var vec__23151_23860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23148_23858,(1),null);
var __23861 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23151_23860,(0),null);
var lines_23862__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23151_23860,(1),null);
var seq__23154_23865 = cljs.core.seq(lines_23862__$1);
var chunk__23155_23866 = null;
var count__23156_23867 = (0);
var i__23157_23868 = (0);
while(true){
if((i__23157_23868 < count__23156_23867)){
var vec__23204_23871 = chunk__23155_23866.cljs$core$IIndexed$_nth$arity$2(null,i__23157_23868);
var line_23872 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23204_23871,(0),null);
var cols_23873 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23204_23871,(1),null);
var seq__23207_23876 = cljs.core.seq(cols_23873);
var chunk__23208_23877 = null;
var count__23209_23878 = (0);
var i__23210_23879 = (0);
while(true){
if((i__23210_23879 < count__23209_23878)){
var vec__23217_23880 = chunk__23208_23877.cljs$core$IIndexed$_nth$arity$2(null,i__23210_23879);
var col_23881 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23217_23880,(0),null);
var infos_23882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23217_23880,(1),null);
encode_cols(infos_23882,source_idx_23859,line_23872,col_23881);


var G__23883 = seq__23207_23876;
var G__23884 = chunk__23208_23877;
var G__23885 = count__23209_23878;
var G__23886 = (i__23210_23879 + (1));
seq__23207_23876 = G__23883;
chunk__23208_23877 = G__23884;
count__23209_23878 = G__23885;
i__23210_23879 = G__23886;
continue;
} else {
var temp__5825__auto___23887__$1 = cljs.core.seq(seq__23207_23876);
if(temp__5825__auto___23887__$1){
var seq__23207_23888__$1 = temp__5825__auto___23887__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23207_23888__$1)){
var c__5694__auto___23889 = cljs.core.chunk_first(seq__23207_23888__$1);
var G__23890 = cljs.core.chunk_rest(seq__23207_23888__$1);
var G__23891 = c__5694__auto___23889;
var G__23892 = cljs.core.count(c__5694__auto___23889);
var G__23893 = (0);
seq__23207_23876 = G__23890;
chunk__23208_23877 = G__23891;
count__23209_23878 = G__23892;
i__23210_23879 = G__23893;
continue;
} else {
var vec__23222_23894 = cljs.core.first(seq__23207_23888__$1);
var col_23895 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23222_23894,(0),null);
var infos_23896 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23222_23894,(1),null);
encode_cols(infos_23896,source_idx_23859,line_23872,col_23895);


var G__23897 = cljs.core.next(seq__23207_23888__$1);
var G__23898 = null;
var G__23899 = (0);
var G__23900 = (0);
seq__23207_23876 = G__23897;
chunk__23208_23877 = G__23898;
count__23209_23878 = G__23899;
i__23210_23879 = G__23900;
continue;
}
} else {
}
}
break;
}


var G__23901 = seq__23154_23865;
var G__23902 = chunk__23155_23866;
var G__23903 = count__23156_23867;
var G__23904 = (i__23157_23868 + (1));
seq__23154_23865 = G__23901;
chunk__23155_23866 = G__23902;
count__23156_23867 = G__23903;
i__23157_23868 = G__23904;
continue;
} else {
var temp__5825__auto___23905__$1 = cljs.core.seq(seq__23154_23865);
if(temp__5825__auto___23905__$1){
var seq__23154_23906__$1 = temp__5825__auto___23905__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23154_23906__$1)){
var c__5694__auto___23907 = cljs.core.chunk_first(seq__23154_23906__$1);
var G__23908 = cljs.core.chunk_rest(seq__23154_23906__$1);
var G__23909 = c__5694__auto___23907;
var G__23910 = cljs.core.count(c__5694__auto___23907);
var G__23911 = (0);
seq__23154_23865 = G__23908;
chunk__23155_23866 = G__23909;
count__23156_23867 = G__23910;
i__23157_23868 = G__23911;
continue;
} else {
var vec__23227_23912 = cljs.core.first(seq__23154_23906__$1);
var line_23913 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23227_23912,(0),null);
var cols_23914 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23227_23912,(1),null);
var seq__23230_23916 = cljs.core.seq(cols_23914);
var chunk__23231_23917 = null;
var count__23232_23918 = (0);
var i__23233_23919 = (0);
while(true){
if((i__23233_23919 < count__23232_23918)){
var vec__23242_23920 = chunk__23231_23917.cljs$core$IIndexed$_nth$arity$2(null,i__23233_23919);
var col_23921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23242_23920,(0),null);
var infos_23922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23242_23920,(1),null);
encode_cols(infos_23922,source_idx_23859,line_23913,col_23921);


var G__23923 = seq__23230_23916;
var G__23924 = chunk__23231_23917;
var G__23925 = count__23232_23918;
var G__23926 = (i__23233_23919 + (1));
seq__23230_23916 = G__23923;
chunk__23231_23917 = G__23924;
count__23232_23918 = G__23925;
i__23233_23919 = G__23926;
continue;
} else {
var temp__5825__auto___23927__$2 = cljs.core.seq(seq__23230_23916);
if(temp__5825__auto___23927__$2){
var seq__23230_23928__$1 = temp__5825__auto___23927__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23230_23928__$1)){
var c__5694__auto___23929 = cljs.core.chunk_first(seq__23230_23928__$1);
var G__23930 = cljs.core.chunk_rest(seq__23230_23928__$1);
var G__23931 = c__5694__auto___23929;
var G__23932 = cljs.core.count(c__5694__auto___23929);
var G__23933 = (0);
seq__23230_23916 = G__23930;
chunk__23231_23917 = G__23931;
count__23232_23918 = G__23932;
i__23233_23919 = G__23933;
continue;
} else {
var vec__23247_23934 = cljs.core.first(seq__23230_23928__$1);
var col_23935 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247_23934,(0),null);
var infos_23936 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23247_23934,(1),null);
encode_cols(infos_23936,source_idx_23859,line_23913,col_23935);


var G__23937 = cljs.core.next(seq__23230_23928__$1);
var G__23938 = null;
var G__23939 = (0);
var G__23940 = (0);
seq__23230_23916 = G__23937;
chunk__23231_23917 = G__23938;
count__23232_23918 = G__23939;
i__23233_23919 = G__23940;
continue;
}
} else {
}
}
break;
}


var G__23941 = cljs.core.next(seq__23154_23906__$1);
var G__23942 = null;
var G__23943 = (0);
var G__23944 = (0);
seq__23154_23865 = G__23941;
chunk__23155_23866 = G__23942;
count__23156_23867 = G__23943;
i__23157_23868 = G__23944;
continue;
}
} else {
}
}
break;
}


var G__23945 = cljs.core.next(seq__22765_23851__$1);
var G__23946 = null;
var G__23947 = (0);
var G__23948 = (0);
seq__22765_23751 = G__23945;
chunk__22766_23752 = G__23946;
count__22767_23753 = G__23947;
i__22768_23754 = G__23948;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23250 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22717_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22717_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22719_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22719_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22720_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22720_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23251 = G__23250;
cljs.source_map.goog$module$goog$object.set(G__23251,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23251;
} else {
return G__23250;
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
var vec__23252 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23252,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23252,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23255 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23255,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23255,(1),null);
var G__23951 = cljs.core.next(col_map_seq);
var G__23952 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23255,col,infos,vec__23252,line,col_map){
return (function (v,p__23258){
var map__23259 = p__23258;
var map__23259__$1 = cljs.core.__destructure_map(map__23259);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23259__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23259__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23255,col,infos,vec__23252,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__23951;
new_cols = G__23952;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__23953 = cljs.core.next(line_map_seq);
var G__23954 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__23953;
new_lines = G__23954;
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
var seq__23261_23955 = cljs.core.seq(reverse_map);
var chunk__23262_23956 = null;
var count__23263_23957 = (0);
var i__23264_23958 = (0);
while(true){
if((i__23264_23958 < count__23263_23957)){
var vec__23417_23959 = chunk__23262_23956.cljs$core$IIndexed$_nth$arity$2(null,i__23264_23958);
var line_23960 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417_23959,(0),null);
var columns_23961 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417_23959,(1),null);
var seq__23420_23962 = cljs.core.seq(columns_23961);
var chunk__23421_23963 = null;
var count__23422_23964 = (0);
var i__23423_23965 = (0);
while(true){
if((i__23423_23965 < count__23422_23964)){
var vec__23477_23966 = chunk__23421_23963.cljs$core$IIndexed$_nth$arity$2(null,i__23423_23965);
var column_23967 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23477_23966,(0),null);
var column_info_23968 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23477_23966,(1),null);
var seq__23480_23969 = cljs.core.seq(column_info_23968);
var chunk__23481_23970 = null;
var count__23482_23971 = (0);
var i__23483_23972 = (0);
while(true){
if((i__23483_23972 < count__23482_23971)){
var map__23486_23973 = chunk__23481_23970.cljs$core$IIndexed$_nth$arity$2(null,i__23483_23972);
var map__23486_23974__$1 = cljs.core.__destructure_map(map__23486_23973);
var gline_23975 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23974__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_23976 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23974__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_23977 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23974__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23975], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23480_23969,chunk__23481_23970,count__23482_23971,i__23483_23972,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23486_23973,map__23486_23974__$1,gline_23975,gcol_23976,name_23977,vec__23477_23966,column_23967,column_info_23968,vec__23417_23959,line_23960,columns_23961,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_23976], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23960,new cljs.core.Keyword(null,"col","col",-1959363084),column_23967,new cljs.core.Keyword(null,"name","name",1843675177),name_23977], null));
});})(seq__23480_23969,chunk__23481_23970,count__23482_23971,i__23483_23972,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23486_23973,map__23486_23974__$1,gline_23975,gcol_23976,name_23977,vec__23477_23966,column_23967,column_info_23968,vec__23417_23959,line_23960,columns_23961,inverted))
,cljs.core.sorted_map()));


var G__23978 = seq__23480_23969;
var G__23979 = chunk__23481_23970;
var G__23980 = count__23482_23971;
var G__23981 = (i__23483_23972 + (1));
seq__23480_23969 = G__23978;
chunk__23481_23970 = G__23979;
count__23482_23971 = G__23980;
i__23483_23972 = G__23981;
continue;
} else {
var temp__5825__auto___23982 = cljs.core.seq(seq__23480_23969);
if(temp__5825__auto___23982){
var seq__23480_23983__$1 = temp__5825__auto___23982;
if(cljs.core.chunked_seq_QMARK_(seq__23480_23983__$1)){
var c__5694__auto___23984 = cljs.core.chunk_first(seq__23480_23983__$1);
var G__23985 = cljs.core.chunk_rest(seq__23480_23983__$1);
var G__23986 = c__5694__auto___23984;
var G__23987 = cljs.core.count(c__5694__auto___23984);
var G__23988 = (0);
seq__23480_23969 = G__23985;
chunk__23481_23970 = G__23986;
count__23482_23971 = G__23987;
i__23483_23972 = G__23988;
continue;
} else {
var map__23487_24000 = cljs.core.first(seq__23480_23983__$1);
var map__23487_24001__$1 = cljs.core.__destructure_map(map__23487_24000);
var gline_24002 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_24001__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24003 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_24001__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24004 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_24001__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24002], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23480_23969,chunk__23481_23970,count__23482_23971,i__23483_23972,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23487_24000,map__23487_24001__$1,gline_24002,gcol_24003,name_24004,seq__23480_23983__$1,temp__5825__auto___23982,vec__23477_23966,column_23967,column_info_23968,vec__23417_23959,line_23960,columns_23961,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24003], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23960,new cljs.core.Keyword(null,"col","col",-1959363084),column_23967,new cljs.core.Keyword(null,"name","name",1843675177),name_24004], null));
});})(seq__23480_23969,chunk__23481_23970,count__23482_23971,i__23483_23972,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23487_24000,map__23487_24001__$1,gline_24002,gcol_24003,name_24004,seq__23480_23983__$1,temp__5825__auto___23982,vec__23477_23966,column_23967,column_info_23968,vec__23417_23959,line_23960,columns_23961,inverted))
,cljs.core.sorted_map()));


var G__24005 = cljs.core.next(seq__23480_23983__$1);
var G__24006 = null;
var G__24007 = (0);
var G__24008 = (0);
seq__23480_23969 = G__24005;
chunk__23481_23970 = G__24006;
count__23482_23971 = G__24007;
i__23483_23972 = G__24008;
continue;
}
} else {
}
}
break;
}


var G__24009 = seq__23420_23962;
var G__24010 = chunk__23421_23963;
var G__24011 = count__23422_23964;
var G__24012 = (i__23423_23965 + (1));
seq__23420_23962 = G__24009;
chunk__23421_23963 = G__24010;
count__23422_23964 = G__24011;
i__23423_23965 = G__24012;
continue;
} else {
var temp__5825__auto___24013 = cljs.core.seq(seq__23420_23962);
if(temp__5825__auto___24013){
var seq__23420_24014__$1 = temp__5825__auto___24013;
if(cljs.core.chunked_seq_QMARK_(seq__23420_24014__$1)){
var c__5694__auto___24015 = cljs.core.chunk_first(seq__23420_24014__$1);
var G__24016 = cljs.core.chunk_rest(seq__23420_24014__$1);
var G__24017 = c__5694__auto___24015;
var G__24018 = cljs.core.count(c__5694__auto___24015);
var G__24019 = (0);
seq__23420_23962 = G__24016;
chunk__23421_23963 = G__24017;
count__23422_23964 = G__24018;
i__23423_23965 = G__24019;
continue;
} else {
var vec__23491_24020 = cljs.core.first(seq__23420_24014__$1);
var column_24021 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23491_24020,(0),null);
var column_info_24022 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23491_24020,(1),null);
var seq__23494_24023 = cljs.core.seq(column_info_24022);
var chunk__23495_24024 = null;
var count__23496_24025 = (0);
var i__23497_24026 = (0);
while(true){
if((i__23497_24026 < count__23496_24025)){
var map__23512_24033 = chunk__23495_24024.cljs$core$IIndexed$_nth$arity$2(null,i__23497_24026);
var map__23512_24034__$1 = cljs.core.__destructure_map(map__23512_24033);
var gline_24035 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23512_24034__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24036 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23512_24034__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24037 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23512_24034__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24035], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23494_24023,chunk__23495_24024,count__23496_24025,i__23497_24026,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23512_24033,map__23512_24034__$1,gline_24035,gcol_24036,name_24037,vec__23491_24020,column_24021,column_info_24022,seq__23420_24014__$1,temp__5825__auto___24013,vec__23417_23959,line_23960,columns_23961,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24036], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23960,new cljs.core.Keyword(null,"col","col",-1959363084),column_24021,new cljs.core.Keyword(null,"name","name",1843675177),name_24037], null));
});})(seq__23494_24023,chunk__23495_24024,count__23496_24025,i__23497_24026,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23512_24033,map__23512_24034__$1,gline_24035,gcol_24036,name_24037,vec__23491_24020,column_24021,column_info_24022,seq__23420_24014__$1,temp__5825__auto___24013,vec__23417_23959,line_23960,columns_23961,inverted))
,cljs.core.sorted_map()));


var G__24038 = seq__23494_24023;
var G__24039 = chunk__23495_24024;
var G__24040 = count__23496_24025;
var G__24041 = (i__23497_24026 + (1));
seq__23494_24023 = G__24038;
chunk__23495_24024 = G__24039;
count__23496_24025 = G__24040;
i__23497_24026 = G__24041;
continue;
} else {
var temp__5825__auto___24042__$1 = cljs.core.seq(seq__23494_24023);
if(temp__5825__auto___24042__$1){
var seq__23494_24043__$1 = temp__5825__auto___24042__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23494_24043__$1)){
var c__5694__auto___24044 = cljs.core.chunk_first(seq__23494_24043__$1);
var G__24045 = cljs.core.chunk_rest(seq__23494_24043__$1);
var G__24046 = c__5694__auto___24044;
var G__24047 = cljs.core.count(c__5694__auto___24044);
var G__24048 = (0);
seq__23494_24023 = G__24045;
chunk__23495_24024 = G__24046;
count__23496_24025 = G__24047;
i__23497_24026 = G__24048;
continue;
} else {
var map__23513_24049 = cljs.core.first(seq__23494_24043__$1);
var map__23513_24050__$1 = cljs.core.__destructure_map(map__23513_24049);
var gline_24051 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23513_24050__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24052 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23513_24050__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24053 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23513_24050__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24051], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23494_24023,chunk__23495_24024,count__23496_24025,i__23497_24026,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23513_24049,map__23513_24050__$1,gline_24051,gcol_24052,name_24053,seq__23494_24043__$1,temp__5825__auto___24042__$1,vec__23491_24020,column_24021,column_info_24022,seq__23420_24014__$1,temp__5825__auto___24013,vec__23417_23959,line_23960,columns_23961,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24052], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23960,new cljs.core.Keyword(null,"col","col",-1959363084),column_24021,new cljs.core.Keyword(null,"name","name",1843675177),name_24053], null));
});})(seq__23494_24023,chunk__23495_24024,count__23496_24025,i__23497_24026,seq__23420_23962,chunk__23421_23963,count__23422_23964,i__23423_23965,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23513_24049,map__23513_24050__$1,gline_24051,gcol_24052,name_24053,seq__23494_24043__$1,temp__5825__auto___24042__$1,vec__23491_24020,column_24021,column_info_24022,seq__23420_24014__$1,temp__5825__auto___24013,vec__23417_23959,line_23960,columns_23961,inverted))
,cljs.core.sorted_map()));


var G__24059 = cljs.core.next(seq__23494_24043__$1);
var G__24060 = null;
var G__24061 = (0);
var G__24062 = (0);
seq__23494_24023 = G__24059;
chunk__23495_24024 = G__24060;
count__23496_24025 = G__24061;
i__23497_24026 = G__24062;
continue;
}
} else {
}
}
break;
}


var G__24063 = cljs.core.next(seq__23420_24014__$1);
var G__24064 = null;
var G__24065 = (0);
var G__24066 = (0);
seq__23420_23962 = G__24063;
chunk__23421_23963 = G__24064;
count__23422_23964 = G__24065;
i__23423_23965 = G__24066;
continue;
}
} else {
}
}
break;
}


var G__24067 = seq__23261_23955;
var G__24068 = chunk__23262_23956;
var G__24069 = count__23263_23957;
var G__24070 = (i__23264_23958 + (1));
seq__23261_23955 = G__24067;
chunk__23262_23956 = G__24068;
count__23263_23957 = G__24069;
i__23264_23958 = G__24070;
continue;
} else {
var temp__5825__auto___24071 = cljs.core.seq(seq__23261_23955);
if(temp__5825__auto___24071){
var seq__23261_24072__$1 = temp__5825__auto___24071;
if(cljs.core.chunked_seq_QMARK_(seq__23261_24072__$1)){
var c__5694__auto___24073 = cljs.core.chunk_first(seq__23261_24072__$1);
var G__24074 = cljs.core.chunk_rest(seq__23261_24072__$1);
var G__24075 = c__5694__auto___24073;
var G__24076 = cljs.core.count(c__5694__auto___24073);
var G__24077 = (0);
seq__23261_23955 = G__24074;
chunk__23262_23956 = G__24075;
count__23263_23957 = G__24076;
i__23264_23958 = G__24077;
continue;
} else {
var vec__23514_24078 = cljs.core.first(seq__23261_24072__$1);
var line_24079 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23514_24078,(0),null);
var columns_24080 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23514_24078,(1),null);
var seq__23517_24081 = cljs.core.seq(columns_24080);
var chunk__23518_24082 = null;
var count__23519_24083 = (0);
var i__23520_24084 = (0);
while(true){
if((i__23520_24084 < count__23519_24083)){
var vec__23564_24085 = chunk__23518_24082.cljs$core$IIndexed$_nth$arity$2(null,i__23520_24084);
var column_24086 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23564_24085,(0),null);
var column_info_24087 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23564_24085,(1),null);
var seq__23568_24088 = cljs.core.seq(column_info_24087);
var chunk__23569_24089 = null;
var count__23570_24090 = (0);
var i__23571_24091 = (0);
while(true){
if((i__23571_24091 < count__23570_24090)){
var map__23578_24092 = chunk__23569_24089.cljs$core$IIndexed$_nth$arity$2(null,i__23571_24091);
var map__23578_24093__$1 = cljs.core.__destructure_map(map__23578_24092);
var gline_24094 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23578_24093__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24095 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23578_24093__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24096 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23578_24093__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24094], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23568_24088,chunk__23569_24089,count__23570_24090,i__23571_24091,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23578_24092,map__23578_24093__$1,gline_24094,gcol_24095,name_24096,vec__23564_24085,column_24086,column_info_24087,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24095], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24079,new cljs.core.Keyword(null,"col","col",-1959363084),column_24086,new cljs.core.Keyword(null,"name","name",1843675177),name_24096], null));
});})(seq__23568_24088,chunk__23569_24089,count__23570_24090,i__23571_24091,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23578_24092,map__23578_24093__$1,gline_24094,gcol_24095,name_24096,vec__23564_24085,column_24086,column_info_24087,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted))
,cljs.core.sorted_map()));


var G__24109 = seq__23568_24088;
var G__24110 = chunk__23569_24089;
var G__24111 = count__23570_24090;
var G__24112 = (i__23571_24091 + (1));
seq__23568_24088 = G__24109;
chunk__23569_24089 = G__24110;
count__23570_24090 = G__24111;
i__23571_24091 = G__24112;
continue;
} else {
var temp__5825__auto___24116__$1 = cljs.core.seq(seq__23568_24088);
if(temp__5825__auto___24116__$1){
var seq__23568_24117__$1 = temp__5825__auto___24116__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23568_24117__$1)){
var c__5694__auto___24118 = cljs.core.chunk_first(seq__23568_24117__$1);
var G__24119 = cljs.core.chunk_rest(seq__23568_24117__$1);
var G__24120 = c__5694__auto___24118;
var G__24121 = cljs.core.count(c__5694__auto___24118);
var G__24122 = (0);
seq__23568_24088 = G__24119;
chunk__23569_24089 = G__24120;
count__23570_24090 = G__24121;
i__23571_24091 = G__24122;
continue;
} else {
var map__23583_24123 = cljs.core.first(seq__23568_24117__$1);
var map__23583_24124__$1 = cljs.core.__destructure_map(map__23583_24123);
var gline_24125 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23583_24124__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24126 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23583_24124__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24127 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23583_24124__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24125], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23568_24088,chunk__23569_24089,count__23570_24090,i__23571_24091,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23583_24123,map__23583_24124__$1,gline_24125,gcol_24126,name_24127,seq__23568_24117__$1,temp__5825__auto___24116__$1,vec__23564_24085,column_24086,column_info_24087,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24126], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24079,new cljs.core.Keyword(null,"col","col",-1959363084),column_24086,new cljs.core.Keyword(null,"name","name",1843675177),name_24127], null));
});})(seq__23568_24088,chunk__23569_24089,count__23570_24090,i__23571_24091,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23583_24123,map__23583_24124__$1,gline_24125,gcol_24126,name_24127,seq__23568_24117__$1,temp__5825__auto___24116__$1,vec__23564_24085,column_24086,column_info_24087,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted))
,cljs.core.sorted_map()));


var G__24128 = cljs.core.next(seq__23568_24117__$1);
var G__24129 = null;
var G__24130 = (0);
var G__24131 = (0);
seq__23568_24088 = G__24128;
chunk__23569_24089 = G__24129;
count__23570_24090 = G__24130;
i__23571_24091 = G__24131;
continue;
}
} else {
}
}
break;
}


var G__24132 = seq__23517_24081;
var G__24133 = chunk__23518_24082;
var G__24134 = count__23519_24083;
var G__24135 = (i__23520_24084 + (1));
seq__23517_24081 = G__24132;
chunk__23518_24082 = G__24133;
count__23519_24083 = G__24134;
i__23520_24084 = G__24135;
continue;
} else {
var temp__5825__auto___24136__$1 = cljs.core.seq(seq__23517_24081);
if(temp__5825__auto___24136__$1){
var seq__23517_24137__$1 = temp__5825__auto___24136__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23517_24137__$1)){
var c__5694__auto___24138 = cljs.core.chunk_first(seq__23517_24137__$1);
var G__24139 = cljs.core.chunk_rest(seq__23517_24137__$1);
var G__24140 = c__5694__auto___24138;
var G__24141 = cljs.core.count(c__5694__auto___24138);
var G__24142 = (0);
seq__23517_24081 = G__24139;
chunk__23518_24082 = G__24140;
count__23519_24083 = G__24141;
i__23520_24084 = G__24142;
continue;
} else {
var vec__23592_24143 = cljs.core.first(seq__23517_24137__$1);
var column_24144 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23592_24143,(0),null);
var column_info_24145 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23592_24143,(1),null);
var seq__23595_24146 = cljs.core.seq(column_info_24145);
var chunk__23596_24147 = null;
var count__23597_24148 = (0);
var i__23598_24149 = (0);
while(true){
if((i__23598_24149 < count__23597_24148)){
var map__23607_24151 = chunk__23596_24147.cljs$core$IIndexed$_nth$arity$2(null,i__23598_24149);
var map__23607_24152__$1 = cljs.core.__destructure_map(map__23607_24151);
var gline_24153 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23607_24152__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24154 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23607_24152__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24155 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23607_24152__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24153], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23595_24146,chunk__23596_24147,count__23597_24148,i__23598_24149,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23607_24151,map__23607_24152__$1,gline_24153,gcol_24154,name_24155,vec__23592_24143,column_24144,column_info_24145,seq__23517_24137__$1,temp__5825__auto___24136__$1,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24154], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24079,new cljs.core.Keyword(null,"col","col",-1959363084),column_24144,new cljs.core.Keyword(null,"name","name",1843675177),name_24155], null));
});})(seq__23595_24146,chunk__23596_24147,count__23597_24148,i__23598_24149,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23607_24151,map__23607_24152__$1,gline_24153,gcol_24154,name_24155,vec__23592_24143,column_24144,column_info_24145,seq__23517_24137__$1,temp__5825__auto___24136__$1,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted))
,cljs.core.sorted_map()));


var G__24156 = seq__23595_24146;
var G__24157 = chunk__23596_24147;
var G__24158 = count__23597_24148;
var G__24159 = (i__23598_24149 + (1));
seq__23595_24146 = G__24156;
chunk__23596_24147 = G__24157;
count__23597_24148 = G__24158;
i__23598_24149 = G__24159;
continue;
} else {
var temp__5825__auto___24162__$2 = cljs.core.seq(seq__23595_24146);
if(temp__5825__auto___24162__$2){
var seq__23595_24166__$1 = temp__5825__auto___24162__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23595_24166__$1)){
var c__5694__auto___24167 = cljs.core.chunk_first(seq__23595_24166__$1);
var G__24168 = cljs.core.chunk_rest(seq__23595_24166__$1);
var G__24169 = c__5694__auto___24167;
var G__24170 = cljs.core.count(c__5694__auto___24167);
var G__24171 = (0);
seq__23595_24146 = G__24168;
chunk__23596_24147 = G__24169;
count__23597_24148 = G__24170;
i__23598_24149 = G__24171;
continue;
} else {
var map__23616_24172 = cljs.core.first(seq__23595_24166__$1);
var map__23616_24173__$1 = cljs.core.__destructure_map(map__23616_24172);
var gline_24175 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23616_24173__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24178 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23616_24173__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24179 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23616_24173__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24175], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23595_24146,chunk__23596_24147,count__23597_24148,i__23598_24149,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23616_24172,map__23616_24173__$1,gline_24175,gcol_24178,name_24179,seq__23595_24166__$1,temp__5825__auto___24162__$2,vec__23592_24143,column_24144,column_info_24145,seq__23517_24137__$1,temp__5825__auto___24136__$1,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24178], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24079,new cljs.core.Keyword(null,"col","col",-1959363084),column_24144,new cljs.core.Keyword(null,"name","name",1843675177),name_24179], null));
});})(seq__23595_24146,chunk__23596_24147,count__23597_24148,i__23598_24149,seq__23517_24081,chunk__23518_24082,count__23519_24083,i__23520_24084,seq__23261_23955,chunk__23262_23956,count__23263_23957,i__23264_23958,map__23616_24172,map__23616_24173__$1,gline_24175,gcol_24178,name_24179,seq__23595_24166__$1,temp__5825__auto___24162__$2,vec__23592_24143,column_24144,column_info_24145,seq__23517_24137__$1,temp__5825__auto___24136__$1,vec__23514_24078,line_24079,columns_24080,seq__23261_24072__$1,temp__5825__auto___24071,inverted))
,cljs.core.sorted_map()));


var G__24180 = cljs.core.next(seq__23595_24166__$1);
var G__24181 = null;
var G__24182 = (0);
var G__24183 = (0);
seq__23595_24146 = G__24180;
chunk__23596_24147 = G__24181;
count__23597_24148 = G__24182;
i__23598_24149 = G__24183;
continue;
}
} else {
}
}
break;
}


var G__24184 = cljs.core.next(seq__23517_24137__$1);
var G__24185 = null;
var G__24186 = (0);
var G__24187 = (0);
seq__23517_24081 = G__24184;
chunk__23518_24082 = G__24185;
count__23519_24083 = G__24186;
i__23520_24084 = G__24187;
continue;
}
} else {
}
}
break;
}


var G__24188 = cljs.core.next(seq__23261_24072__$1);
var G__24189 = null;
var G__24190 = (0);
var G__24191 = (0);
seq__23261_23955 = G__24188;
chunk__23262_23956 = G__24189;
count__23263_23957 = G__24190;
i__23264_23958 = G__24191;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
