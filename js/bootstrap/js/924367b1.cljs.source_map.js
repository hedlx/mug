goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22791){
var vec__22792 = p__22791;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22792,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22792,(1),null);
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
var vec__22803 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22803,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22803,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22803,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22803,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22803,(4),null);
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
var vec__22807 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22807,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22807,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22807,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22807,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22807,(4),null);
var vec__22810 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22810,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22810,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22810,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22810,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22810,(4),null);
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
var map__22814 = segmap;
var map__22814__$1 = cljs.core.__destructure_map(map__22814);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22814__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22814__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22814__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22814__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22814__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22831 = arguments.length;
switch (G__22831) {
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
var vec__22835 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23717 = cljs.core.next(segs__$1);
var G__23718 = nrelseg;
var G__23719 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23717;
relseg__$1 = G__23718;
result__$1 = G__23719;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22835,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22835,(1),null);
var G__23720 = (gline + (1));
var G__23721 = cljs.core.next(lines__$1);
var G__23722 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23723 = result__$1;
gline = G__23720;
lines__$1 = G__23721;
relseg = G__23722;
result = G__23723;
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
var map__22845 = segmap;
var map__22845__$1 = cljs.core.__destructure_map(map__22845);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22845__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22845__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22845__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22845__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22845__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22844_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22844_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22847 = arguments.length;
switch (G__22847) {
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
var vec__22867 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23725 = cljs.core.next(segs__$1);
var G__23726 = nrelseg;
var G__23727 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23725;
relseg__$1 = G__23726;
result__$1 = G__23727;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22867,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22867,(1),null);
var G__23728 = (gline + (1));
var G__23729 = cljs.core.next(lines__$1);
var G__23730 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23731 = result__$1;
gline = G__23728;
lines__$1 = G__23729;
relseg = G__23730;
result = G__23731;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22873){
var vec__22874 = p__22873;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22874,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22877){
var vec__22878 = p__22877;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22878,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22878,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22878,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22878,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22878,(4),null);
var seg = vec__22878;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22892){
var vec__22893 = p__22892;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22893,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22893,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22893,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22893,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22893,(4),null);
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
var seq__22899 = cljs.core.seq(infos);
var chunk__22900 = null;
var count__22901 = (0);
var i__22902 = (0);
while(true){
if((i__22902 < count__22901)){
var info = chunk__22900.cljs$core$IIndexed$_nth$arity$2(null,i__22902);
var segv_23734 = info__GT_segv(info,source_idx,line,col);
var gline_23735 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23736 = cljs.core.count(cljs.core.deref(lines));
if((gline_23735 > (lc_23736 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22899,chunk__22900,count__22901,i__22902,segv_23734,gline_23735,lc_23736,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23735 - (lc_23736 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23734], null));
});})(seq__22899,chunk__22900,count__22901,i__22902,segv_23734,gline_23735,lc_23736,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22899,chunk__22900,count__22901,i__22902,segv_23734,gline_23735,lc_23736,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23735], null),cljs.core.conj,segv_23734);
});})(seq__22899,chunk__22900,count__22901,i__22902,segv_23734,gline_23735,lc_23736,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23737 = seq__22899;
var G__23738 = chunk__22900;
var G__23739 = count__22901;
var G__23740 = (i__22902 + (1));
seq__22899 = G__23737;
chunk__22900 = G__23738;
count__22901 = G__23739;
i__22902 = G__23740;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22899);
if(temp__5825__auto__){
var seq__22899__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22899__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22899__$1);
var G__23741 = cljs.core.chunk_rest(seq__22899__$1);
var G__23742 = c__5694__auto__;
var G__23743 = cljs.core.count(c__5694__auto__);
var G__23744 = (0);
seq__22899 = G__23741;
chunk__22900 = G__23742;
count__22901 = G__23743;
i__22902 = G__23744;
continue;
} else {
var info = cljs.core.first(seq__22899__$1);
var segv_23745 = info__GT_segv(info,source_idx,line,col);
var gline_23746 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23747 = cljs.core.count(cljs.core.deref(lines));
if((gline_23746 > (lc_23747 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22899,chunk__22900,count__22901,i__22902,segv_23745,gline_23746,lc_23747,info,seq__22899__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23746 - (lc_23747 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23745], null));
});})(seq__22899,chunk__22900,count__22901,i__22902,segv_23745,gline_23746,lc_23747,info,seq__22899__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22899,chunk__22900,count__22901,i__22902,segv_23745,gline_23746,lc_23747,info,seq__22899__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23746], null),cljs.core.conj,segv_23745);
});})(seq__22899,chunk__22900,count__22901,i__22902,segv_23745,gline_23746,lc_23747,info,seq__22899__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23748 = cljs.core.next(seq__22899__$1);
var G__23749 = null;
var G__23750 = (0);
var G__23751 = (0);
seq__22899 = G__23748;
chunk__22900 = G__23749;
count__22901 = G__23750;
i__22902 = G__23751;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__22911_23756 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__22912_23757 = null;
var count__22913_23758 = (0);
var i__22914_23759 = (0);
while(true){
if((i__22914_23759 < count__22913_23758)){
var vec__23163_23764 = chunk__22912_23757.cljs$core$IIndexed$_nth$arity$2(null,i__22914_23759);
var source_idx_23765 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163_23764,(0),null);
var vec__23166_23766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163_23764,(1),null);
var __23767 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23166_23766,(0),null);
var lines_23768__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23166_23766,(1),null);
var seq__23169_23773 = cljs.core.seq(lines_23768__$1);
var chunk__23170_23774 = null;
var count__23171_23775 = (0);
var i__23172_23776 = (0);
while(true){
if((i__23172_23776 < count__23171_23775)){
var vec__23236_23777 = chunk__23170_23774.cljs$core$IIndexed$_nth$arity$2(null,i__23172_23776);
var line_23778 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23236_23777,(0),null);
var cols_23779 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23236_23777,(1),null);
var seq__23239_23780 = cljs.core.seq(cols_23779);
var chunk__23240_23781 = null;
var count__23241_23782 = (0);
var i__23242_23783 = (0);
while(true){
if((i__23242_23783 < count__23241_23782)){
var vec__23250_23784 = chunk__23240_23781.cljs$core$IIndexed$_nth$arity$2(null,i__23242_23783);
var col_23785 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23250_23784,(0),null);
var infos_23786 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23250_23784,(1),null);
encode_cols(infos_23786,source_idx_23765,line_23778,col_23785);


var G__23787 = seq__23239_23780;
var G__23788 = chunk__23240_23781;
var G__23789 = count__23241_23782;
var G__23790 = (i__23242_23783 + (1));
seq__23239_23780 = G__23787;
chunk__23240_23781 = G__23788;
count__23241_23782 = G__23789;
i__23242_23783 = G__23790;
continue;
} else {
var temp__5825__auto___23791 = cljs.core.seq(seq__23239_23780);
if(temp__5825__auto___23791){
var seq__23239_23792__$1 = temp__5825__auto___23791;
if(cljs.core.chunked_seq_QMARK_(seq__23239_23792__$1)){
var c__5694__auto___23793 = cljs.core.chunk_first(seq__23239_23792__$1);
var G__23794 = cljs.core.chunk_rest(seq__23239_23792__$1);
var G__23795 = c__5694__auto___23793;
var G__23796 = cljs.core.count(c__5694__auto___23793);
var G__23797 = (0);
seq__23239_23780 = G__23794;
chunk__23240_23781 = G__23795;
count__23241_23782 = G__23796;
i__23242_23783 = G__23797;
continue;
} else {
var vec__23253_23798 = cljs.core.first(seq__23239_23792__$1);
var col_23799 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23253_23798,(0),null);
var infos_23800 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23253_23798,(1),null);
encode_cols(infos_23800,source_idx_23765,line_23778,col_23799);


var G__23801 = cljs.core.next(seq__23239_23792__$1);
var G__23802 = null;
var G__23803 = (0);
var G__23804 = (0);
seq__23239_23780 = G__23801;
chunk__23240_23781 = G__23802;
count__23241_23782 = G__23803;
i__23242_23783 = G__23804;
continue;
}
} else {
}
}
break;
}


var G__23805 = seq__23169_23773;
var G__23806 = chunk__23170_23774;
var G__23807 = count__23171_23775;
var G__23808 = (i__23172_23776 + (1));
seq__23169_23773 = G__23805;
chunk__23170_23774 = G__23806;
count__23171_23775 = G__23807;
i__23172_23776 = G__23808;
continue;
} else {
var temp__5825__auto___23809 = cljs.core.seq(seq__23169_23773);
if(temp__5825__auto___23809){
var seq__23169_23810__$1 = temp__5825__auto___23809;
if(cljs.core.chunked_seq_QMARK_(seq__23169_23810__$1)){
var c__5694__auto___23811 = cljs.core.chunk_first(seq__23169_23810__$1);
var G__23812 = cljs.core.chunk_rest(seq__23169_23810__$1);
var G__23813 = c__5694__auto___23811;
var G__23814 = cljs.core.count(c__5694__auto___23811);
var G__23815 = (0);
seq__23169_23773 = G__23812;
chunk__23170_23774 = G__23813;
count__23171_23775 = G__23814;
i__23172_23776 = G__23815;
continue;
} else {
var vec__23256_23816 = cljs.core.first(seq__23169_23810__$1);
var line_23817 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23256_23816,(0),null);
var cols_23818 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23256_23816,(1),null);
var seq__23259_23819 = cljs.core.seq(cols_23818);
var chunk__23260_23820 = null;
var count__23261_23821 = (0);
var i__23262_23822 = (0);
while(true){
if((i__23262_23822 < count__23261_23821)){
var vec__23273_23823 = chunk__23260_23820.cljs$core$IIndexed$_nth$arity$2(null,i__23262_23822);
var col_23824 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23273_23823,(0),null);
var infos_23825 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23273_23823,(1),null);
encode_cols(infos_23825,source_idx_23765,line_23817,col_23824);


var G__23826 = seq__23259_23819;
var G__23827 = chunk__23260_23820;
var G__23828 = count__23261_23821;
var G__23829 = (i__23262_23822 + (1));
seq__23259_23819 = G__23826;
chunk__23260_23820 = G__23827;
count__23261_23821 = G__23828;
i__23262_23822 = G__23829;
continue;
} else {
var temp__5825__auto___23830__$1 = cljs.core.seq(seq__23259_23819);
if(temp__5825__auto___23830__$1){
var seq__23259_23831__$1 = temp__5825__auto___23830__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23259_23831__$1)){
var c__5694__auto___23832 = cljs.core.chunk_first(seq__23259_23831__$1);
var G__23833 = cljs.core.chunk_rest(seq__23259_23831__$1);
var G__23834 = c__5694__auto___23832;
var G__23835 = cljs.core.count(c__5694__auto___23832);
var G__23836 = (0);
seq__23259_23819 = G__23833;
chunk__23260_23820 = G__23834;
count__23261_23821 = G__23835;
i__23262_23822 = G__23836;
continue;
} else {
var vec__23276_23837 = cljs.core.first(seq__23259_23831__$1);
var col_23838 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23276_23837,(0),null);
var infos_23839 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23276_23837,(1),null);
encode_cols(infos_23839,source_idx_23765,line_23817,col_23838);


var G__23840 = cljs.core.next(seq__23259_23831__$1);
var G__23841 = null;
var G__23842 = (0);
var G__23843 = (0);
seq__23259_23819 = G__23840;
chunk__23260_23820 = G__23841;
count__23261_23821 = G__23842;
i__23262_23822 = G__23843;
continue;
}
} else {
}
}
break;
}


var G__23845 = cljs.core.next(seq__23169_23810__$1);
var G__23846 = null;
var G__23847 = (0);
var G__23848 = (0);
seq__23169_23773 = G__23845;
chunk__23170_23774 = G__23846;
count__23171_23775 = G__23847;
i__23172_23776 = G__23848;
continue;
}
} else {
}
}
break;
}


var G__23849 = seq__22911_23756;
var G__23850 = chunk__22912_23757;
var G__23851 = count__22913_23758;
var G__23852 = (i__22914_23759 + (1));
seq__22911_23756 = G__23849;
chunk__22912_23757 = G__23850;
count__22913_23758 = G__23851;
i__22914_23759 = G__23852;
continue;
} else {
var temp__5825__auto___23853 = cljs.core.seq(seq__22911_23756);
if(temp__5825__auto___23853){
var seq__22911_23854__$1 = temp__5825__auto___23853;
if(cljs.core.chunked_seq_QMARK_(seq__22911_23854__$1)){
var c__5694__auto___23855 = cljs.core.chunk_first(seq__22911_23854__$1);
var G__23856 = cljs.core.chunk_rest(seq__22911_23854__$1);
var G__23857 = c__5694__auto___23855;
var G__23858 = cljs.core.count(c__5694__auto___23855);
var G__23859 = (0);
seq__22911_23756 = G__23856;
chunk__22912_23757 = G__23857;
count__22913_23758 = G__23858;
i__22914_23759 = G__23859;
continue;
} else {
var vec__23279_23860 = cljs.core.first(seq__22911_23854__$1);
var source_idx_23861 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23279_23860,(0),null);
var vec__23282_23862 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23279_23860,(1),null);
var __23863 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23282_23862,(0),null);
var lines_23864__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23282_23862,(1),null);
var seq__23285_23865 = cljs.core.seq(lines_23864__$1);
var chunk__23286_23866 = null;
var count__23287_23867 = (0);
var i__23288_23868 = (0);
while(true){
if((i__23288_23868 < count__23287_23867)){
var vec__23340_23869 = chunk__23286_23866.cljs$core$IIndexed$_nth$arity$2(null,i__23288_23868);
var line_23870 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23340_23869,(0),null);
var cols_23871 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23340_23869,(1),null);
var seq__23343_23872 = cljs.core.seq(cols_23871);
var chunk__23344_23873 = null;
var count__23345_23874 = (0);
var i__23346_23875 = (0);
while(true){
if((i__23346_23875 < count__23345_23874)){
var vec__23353_23876 = chunk__23344_23873.cljs$core$IIndexed$_nth$arity$2(null,i__23346_23875);
var col_23877 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23353_23876,(0),null);
var infos_23878 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23353_23876,(1),null);
encode_cols(infos_23878,source_idx_23861,line_23870,col_23877);


var G__23879 = seq__23343_23872;
var G__23880 = chunk__23344_23873;
var G__23881 = count__23345_23874;
var G__23882 = (i__23346_23875 + (1));
seq__23343_23872 = G__23879;
chunk__23344_23873 = G__23880;
count__23345_23874 = G__23881;
i__23346_23875 = G__23882;
continue;
} else {
var temp__5825__auto___23883__$1 = cljs.core.seq(seq__23343_23872);
if(temp__5825__auto___23883__$1){
var seq__23343_23884__$1 = temp__5825__auto___23883__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23343_23884__$1)){
var c__5694__auto___23885 = cljs.core.chunk_first(seq__23343_23884__$1);
var G__23886 = cljs.core.chunk_rest(seq__23343_23884__$1);
var G__23887 = c__5694__auto___23885;
var G__23888 = cljs.core.count(c__5694__auto___23885);
var G__23889 = (0);
seq__23343_23872 = G__23886;
chunk__23344_23873 = G__23887;
count__23345_23874 = G__23888;
i__23346_23875 = G__23889;
continue;
} else {
var vec__23364_23890 = cljs.core.first(seq__23343_23884__$1);
var col_23891 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23364_23890,(0),null);
var infos_23892 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23364_23890,(1),null);
encode_cols(infos_23892,source_idx_23861,line_23870,col_23891);


var G__23893 = cljs.core.next(seq__23343_23884__$1);
var G__23894 = null;
var G__23895 = (0);
var G__23896 = (0);
seq__23343_23872 = G__23893;
chunk__23344_23873 = G__23894;
count__23345_23874 = G__23895;
i__23346_23875 = G__23896;
continue;
}
} else {
}
}
break;
}


var G__23897 = seq__23285_23865;
var G__23898 = chunk__23286_23866;
var G__23899 = count__23287_23867;
var G__23900 = (i__23288_23868 + (1));
seq__23285_23865 = G__23897;
chunk__23286_23866 = G__23898;
count__23287_23867 = G__23899;
i__23288_23868 = G__23900;
continue;
} else {
var temp__5825__auto___23901__$1 = cljs.core.seq(seq__23285_23865);
if(temp__5825__auto___23901__$1){
var seq__23285_23902__$1 = temp__5825__auto___23901__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23285_23902__$1)){
var c__5694__auto___23903 = cljs.core.chunk_first(seq__23285_23902__$1);
var G__23906 = cljs.core.chunk_rest(seq__23285_23902__$1);
var G__23907 = c__5694__auto___23903;
var G__23908 = cljs.core.count(c__5694__auto___23903);
var G__23909 = (0);
seq__23285_23865 = G__23906;
chunk__23286_23866 = G__23907;
count__23287_23867 = G__23908;
i__23288_23868 = G__23909;
continue;
} else {
var vec__23371_23910 = cljs.core.first(seq__23285_23902__$1);
var line_23911 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23371_23910,(0),null);
var cols_23912 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23371_23910,(1),null);
var seq__23374_23915 = cljs.core.seq(cols_23912);
var chunk__23375_23916 = null;
var count__23376_23917 = (0);
var i__23377_23918 = (0);
while(true){
if((i__23377_23918 < count__23376_23917)){
var vec__23384_23919 = chunk__23375_23916.cljs$core$IIndexed$_nth$arity$2(null,i__23377_23918);
var col_23920 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23384_23919,(0),null);
var infos_23921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23384_23919,(1),null);
encode_cols(infos_23921,source_idx_23861,line_23911,col_23920);


var G__23924 = seq__23374_23915;
var G__23925 = chunk__23375_23916;
var G__23926 = count__23376_23917;
var G__23927 = (i__23377_23918 + (1));
seq__23374_23915 = G__23924;
chunk__23375_23916 = G__23925;
count__23376_23917 = G__23926;
i__23377_23918 = G__23927;
continue;
} else {
var temp__5825__auto___23928__$2 = cljs.core.seq(seq__23374_23915);
if(temp__5825__auto___23928__$2){
var seq__23374_23929__$1 = temp__5825__auto___23928__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23374_23929__$1)){
var c__5694__auto___23931 = cljs.core.chunk_first(seq__23374_23929__$1);
var G__23932 = cljs.core.chunk_rest(seq__23374_23929__$1);
var G__23933 = c__5694__auto___23931;
var G__23934 = cljs.core.count(c__5694__auto___23931);
var G__23935 = (0);
seq__23374_23915 = G__23932;
chunk__23375_23916 = G__23933;
count__23376_23917 = G__23934;
i__23377_23918 = G__23935;
continue;
} else {
var vec__23387_23936 = cljs.core.first(seq__23374_23929__$1);
var col_23937 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23387_23936,(0),null);
var infos_23938 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23387_23936,(1),null);
encode_cols(infos_23938,source_idx_23861,line_23911,col_23937);


var G__23945 = cljs.core.next(seq__23374_23929__$1);
var G__23946 = null;
var G__23947 = (0);
var G__23948 = (0);
seq__23374_23915 = G__23945;
chunk__23375_23916 = G__23946;
count__23376_23917 = G__23947;
i__23377_23918 = G__23948;
continue;
}
} else {
}
}
break;
}


var G__23949 = cljs.core.next(seq__23285_23902__$1);
var G__23950 = null;
var G__23951 = (0);
var G__23952 = (0);
seq__23285_23865 = G__23949;
chunk__23286_23866 = G__23950;
count__23287_23867 = G__23951;
i__23288_23868 = G__23952;
continue;
}
} else {
}
}
break;
}


var G__23953 = cljs.core.next(seq__22911_23854__$1);
var G__23954 = null;
var G__23955 = (0);
var G__23956 = (0);
seq__22911_23756 = G__23953;
chunk__22912_23757 = G__23954;
count__22913_23758 = G__23955;
i__22914_23759 = G__23956;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23390 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22896_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22896_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22897_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22897_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22898_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22898_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23391 = G__23390;
cljs.source_map.goog$module$goog$object.set(G__23391,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23391;
} else {
return G__23390;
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
var vec__23395 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23395,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23395,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23401 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23401,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23401,(1),null);
var G__23959 = cljs.core.next(col_map_seq);
var G__23960 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23401,col,infos,vec__23395,line,col_map){
return (function (v,p__23404){
var map__23405 = p__23404;
var map__23405__$1 = cljs.core.__destructure_map(map__23405);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23405__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23405__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23401,col,infos,vec__23395,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__23959;
new_cols = G__23960;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__23961 = cljs.core.next(line_map_seq);
var G__23962 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__23961;
new_lines = G__23962;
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
var seq__23408_23963 = cljs.core.seq(reverse_map);
var chunk__23409_23964 = null;
var count__23410_23965 = (0);
var i__23411_23966 = (0);
while(true){
if((i__23411_23966 < count__23410_23965)){
var vec__23550_23967 = chunk__23409_23964.cljs$core$IIndexed$_nth$arity$2(null,i__23411_23966);
var line_23968 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23550_23967,(0),null);
var columns_23969 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23550_23967,(1),null);
var seq__23553_23970 = cljs.core.seq(columns_23969);
var chunk__23554_23971 = null;
var count__23555_23972 = (0);
var i__23556_23973 = (0);
while(true){
if((i__23556_23973 < count__23555_23972)){
var vec__23583_23974 = chunk__23554_23971.cljs$core$IIndexed$_nth$arity$2(null,i__23556_23973);
var column_23975 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23583_23974,(0),null);
var column_info_23976 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23583_23974,(1),null);
var seq__23586_23977 = cljs.core.seq(column_info_23976);
var chunk__23587_23978 = null;
var count__23588_23979 = (0);
var i__23589_23980 = (0);
while(true){
if((i__23589_23980 < count__23588_23979)){
var map__23604_23981 = chunk__23587_23978.cljs$core$IIndexed$_nth$arity$2(null,i__23589_23980);
var map__23604_23982__$1 = cljs.core.__destructure_map(map__23604_23981);
var gline_23983 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23604_23982__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_23984 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23604_23982__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_23985 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23604_23982__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23983], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23586_23977,chunk__23587_23978,count__23588_23979,i__23589_23980,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23604_23981,map__23604_23982__$1,gline_23983,gcol_23984,name_23985,vec__23583_23974,column_23975,column_info_23976,vec__23550_23967,line_23968,columns_23969,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_23984], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23968,new cljs.core.Keyword(null,"col","col",-1959363084),column_23975,new cljs.core.Keyword(null,"name","name",1843675177),name_23985], null));
});})(seq__23586_23977,chunk__23587_23978,count__23588_23979,i__23589_23980,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23604_23981,map__23604_23982__$1,gline_23983,gcol_23984,name_23985,vec__23583_23974,column_23975,column_info_23976,vec__23550_23967,line_23968,columns_23969,inverted))
,cljs.core.sorted_map()));


var G__23998 = seq__23586_23977;
var G__23999 = chunk__23587_23978;
var G__24000 = count__23588_23979;
var G__24001 = (i__23589_23980 + (1));
seq__23586_23977 = G__23998;
chunk__23587_23978 = G__23999;
count__23588_23979 = G__24000;
i__23589_23980 = G__24001;
continue;
} else {
var temp__5825__auto___24002 = cljs.core.seq(seq__23586_23977);
if(temp__5825__auto___24002){
var seq__23586_24003__$1 = temp__5825__auto___24002;
if(cljs.core.chunked_seq_QMARK_(seq__23586_24003__$1)){
var c__5694__auto___24004 = cljs.core.chunk_first(seq__23586_24003__$1);
var G__24005 = cljs.core.chunk_rest(seq__23586_24003__$1);
var G__24006 = c__5694__auto___24004;
var G__24007 = cljs.core.count(c__5694__auto___24004);
var G__24008 = (0);
seq__23586_23977 = G__24005;
chunk__23587_23978 = G__24006;
count__23588_23979 = G__24007;
i__23589_23980 = G__24008;
continue;
} else {
var map__23607_24009 = cljs.core.first(seq__23586_24003__$1);
var map__23607_24010__$1 = cljs.core.__destructure_map(map__23607_24009);
var gline_24011 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23607_24010__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24012 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23607_24010__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24013 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23607_24010__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24011], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23586_23977,chunk__23587_23978,count__23588_23979,i__23589_23980,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23607_24009,map__23607_24010__$1,gline_24011,gcol_24012,name_24013,seq__23586_24003__$1,temp__5825__auto___24002,vec__23583_23974,column_23975,column_info_23976,vec__23550_23967,line_23968,columns_23969,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24012], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23968,new cljs.core.Keyword(null,"col","col",-1959363084),column_23975,new cljs.core.Keyword(null,"name","name",1843675177),name_24013], null));
});})(seq__23586_23977,chunk__23587_23978,count__23588_23979,i__23589_23980,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23607_24009,map__23607_24010__$1,gline_24011,gcol_24012,name_24013,seq__23586_24003__$1,temp__5825__auto___24002,vec__23583_23974,column_23975,column_info_23976,vec__23550_23967,line_23968,columns_23969,inverted))
,cljs.core.sorted_map()));


var G__24014 = cljs.core.next(seq__23586_24003__$1);
var G__24015 = null;
var G__24016 = (0);
var G__24017 = (0);
seq__23586_23977 = G__24014;
chunk__23587_23978 = G__24015;
count__23588_23979 = G__24016;
i__23589_23980 = G__24017;
continue;
}
} else {
}
}
break;
}


var G__24018 = seq__23553_23970;
var G__24019 = chunk__23554_23971;
var G__24020 = count__23555_23972;
var G__24021 = (i__23556_23973 + (1));
seq__23553_23970 = G__24018;
chunk__23554_23971 = G__24019;
count__23555_23972 = G__24020;
i__23556_23973 = G__24021;
continue;
} else {
var temp__5825__auto___24022 = cljs.core.seq(seq__23553_23970);
if(temp__5825__auto___24022){
var seq__23553_24023__$1 = temp__5825__auto___24022;
if(cljs.core.chunked_seq_QMARK_(seq__23553_24023__$1)){
var c__5694__auto___24024 = cljs.core.chunk_first(seq__23553_24023__$1);
var G__24025 = cljs.core.chunk_rest(seq__23553_24023__$1);
var G__24026 = c__5694__auto___24024;
var G__24027 = cljs.core.count(c__5694__auto___24024);
var G__24028 = (0);
seq__23553_23970 = G__24025;
chunk__23554_23971 = G__24026;
count__23555_23972 = G__24027;
i__23556_23973 = G__24028;
continue;
} else {
var vec__23608_24029 = cljs.core.first(seq__23553_24023__$1);
var column_24030 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23608_24029,(0),null);
var column_info_24031 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23608_24029,(1),null);
var seq__23611_24032 = cljs.core.seq(column_info_24031);
var chunk__23612_24033 = null;
var count__23613_24034 = (0);
var i__23614_24035 = (0);
while(true){
if((i__23614_24035 < count__23613_24034)){
var map__23618_24036 = chunk__23612_24033.cljs$core$IIndexed$_nth$arity$2(null,i__23614_24035);
var map__23618_24037__$1 = cljs.core.__destructure_map(map__23618_24036);
var gline_24038 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23618_24037__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24039 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23618_24037__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24040 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23618_24037__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24038], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23611_24032,chunk__23612_24033,count__23613_24034,i__23614_24035,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23618_24036,map__23618_24037__$1,gline_24038,gcol_24039,name_24040,vec__23608_24029,column_24030,column_info_24031,seq__23553_24023__$1,temp__5825__auto___24022,vec__23550_23967,line_23968,columns_23969,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24039], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23968,new cljs.core.Keyword(null,"col","col",-1959363084),column_24030,new cljs.core.Keyword(null,"name","name",1843675177),name_24040], null));
});})(seq__23611_24032,chunk__23612_24033,count__23613_24034,i__23614_24035,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23618_24036,map__23618_24037__$1,gline_24038,gcol_24039,name_24040,vec__23608_24029,column_24030,column_info_24031,seq__23553_24023__$1,temp__5825__auto___24022,vec__23550_23967,line_23968,columns_23969,inverted))
,cljs.core.sorted_map()));


var G__24044 = seq__23611_24032;
var G__24045 = chunk__23612_24033;
var G__24046 = count__23613_24034;
var G__24047 = (i__23614_24035 + (1));
seq__23611_24032 = G__24044;
chunk__23612_24033 = G__24045;
count__23613_24034 = G__24046;
i__23614_24035 = G__24047;
continue;
} else {
var temp__5825__auto___24048__$1 = cljs.core.seq(seq__23611_24032);
if(temp__5825__auto___24048__$1){
var seq__23611_24049__$1 = temp__5825__auto___24048__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23611_24049__$1)){
var c__5694__auto___24050 = cljs.core.chunk_first(seq__23611_24049__$1);
var G__24051 = cljs.core.chunk_rest(seq__23611_24049__$1);
var G__24052 = c__5694__auto___24050;
var G__24053 = cljs.core.count(c__5694__auto___24050);
var G__24054 = (0);
seq__23611_24032 = G__24051;
chunk__23612_24033 = G__24052;
count__23613_24034 = G__24053;
i__23614_24035 = G__24054;
continue;
} else {
var map__23621_24055 = cljs.core.first(seq__23611_24049__$1);
var map__23621_24056__$1 = cljs.core.__destructure_map(map__23621_24055);
var gline_24057 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23621_24056__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24058 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23621_24056__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24059 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23621_24056__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24057], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23611_24032,chunk__23612_24033,count__23613_24034,i__23614_24035,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23621_24055,map__23621_24056__$1,gline_24057,gcol_24058,name_24059,seq__23611_24049__$1,temp__5825__auto___24048__$1,vec__23608_24029,column_24030,column_info_24031,seq__23553_24023__$1,temp__5825__auto___24022,vec__23550_23967,line_23968,columns_23969,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24058], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_23968,new cljs.core.Keyword(null,"col","col",-1959363084),column_24030,new cljs.core.Keyword(null,"name","name",1843675177),name_24059], null));
});})(seq__23611_24032,chunk__23612_24033,count__23613_24034,i__23614_24035,seq__23553_23970,chunk__23554_23971,count__23555_23972,i__23556_23973,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23621_24055,map__23621_24056__$1,gline_24057,gcol_24058,name_24059,seq__23611_24049__$1,temp__5825__auto___24048__$1,vec__23608_24029,column_24030,column_info_24031,seq__23553_24023__$1,temp__5825__auto___24022,vec__23550_23967,line_23968,columns_23969,inverted))
,cljs.core.sorted_map()));


var G__24060 = cljs.core.next(seq__23611_24049__$1);
var G__24061 = null;
var G__24062 = (0);
var G__24063 = (0);
seq__23611_24032 = G__24060;
chunk__23612_24033 = G__24061;
count__23613_24034 = G__24062;
i__23614_24035 = G__24063;
continue;
}
} else {
}
}
break;
}


var G__24065 = cljs.core.next(seq__23553_24023__$1);
var G__24066 = null;
var G__24067 = (0);
var G__24068 = (0);
seq__23553_23970 = G__24065;
chunk__23554_23971 = G__24066;
count__23555_23972 = G__24067;
i__23556_23973 = G__24068;
continue;
}
} else {
}
}
break;
}


var G__24069 = seq__23408_23963;
var G__24070 = chunk__23409_23964;
var G__24071 = count__23410_23965;
var G__24072 = (i__23411_23966 + (1));
seq__23408_23963 = G__24069;
chunk__23409_23964 = G__24070;
count__23410_23965 = G__24071;
i__23411_23966 = G__24072;
continue;
} else {
var temp__5825__auto___24073 = cljs.core.seq(seq__23408_23963);
if(temp__5825__auto___24073){
var seq__23408_24074__$1 = temp__5825__auto___24073;
if(cljs.core.chunked_seq_QMARK_(seq__23408_24074__$1)){
var c__5694__auto___24075 = cljs.core.chunk_first(seq__23408_24074__$1);
var G__24076 = cljs.core.chunk_rest(seq__23408_24074__$1);
var G__24077 = c__5694__auto___24075;
var G__24078 = cljs.core.count(c__5694__auto___24075);
var G__24079 = (0);
seq__23408_23963 = G__24076;
chunk__23409_23964 = G__24077;
count__23410_23965 = G__24078;
i__23411_23966 = G__24079;
continue;
} else {
var vec__23622_24080 = cljs.core.first(seq__23408_24074__$1);
var line_24081 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23622_24080,(0),null);
var columns_24082 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23622_24080,(1),null);
var seq__23625_24083 = cljs.core.seq(columns_24082);
var chunk__23626_24084 = null;
var count__23627_24085 = (0);
var i__23628_24086 = (0);
while(true){
if((i__23628_24086 < count__23627_24085)){
var vec__23667_24087 = chunk__23626_24084.cljs$core$IIndexed$_nth$arity$2(null,i__23628_24086);
var column_24088 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23667_24087,(0),null);
var column_info_24089 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23667_24087,(1),null);
var seq__23670_24094 = cljs.core.seq(column_info_24089);
var chunk__23671_24095 = null;
var count__23672_24096 = (0);
var i__23673_24097 = (0);
while(true){
if((i__23673_24097 < count__23672_24096)){
var map__23682_24098 = chunk__23671_24095.cljs$core$IIndexed$_nth$arity$2(null,i__23673_24097);
var map__23682_24099__$1 = cljs.core.__destructure_map(map__23682_24098);
var gline_24100 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23682_24099__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24101 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23682_24099__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24102 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23682_24099__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24100], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23670_24094,chunk__23671_24095,count__23672_24096,i__23673_24097,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23682_24098,map__23682_24099__$1,gline_24100,gcol_24101,name_24102,vec__23667_24087,column_24088,column_info_24089,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24101], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24081,new cljs.core.Keyword(null,"col","col",-1959363084),column_24088,new cljs.core.Keyword(null,"name","name",1843675177),name_24102], null));
});})(seq__23670_24094,chunk__23671_24095,count__23672_24096,i__23673_24097,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23682_24098,map__23682_24099__$1,gline_24100,gcol_24101,name_24102,vec__23667_24087,column_24088,column_info_24089,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted))
,cljs.core.sorted_map()));


var G__24103 = seq__23670_24094;
var G__24104 = chunk__23671_24095;
var G__24105 = count__23672_24096;
var G__24106 = (i__23673_24097 + (1));
seq__23670_24094 = G__24103;
chunk__23671_24095 = G__24104;
count__23672_24096 = G__24105;
i__23673_24097 = G__24106;
continue;
} else {
var temp__5825__auto___24109__$1 = cljs.core.seq(seq__23670_24094);
if(temp__5825__auto___24109__$1){
var seq__23670_24110__$1 = temp__5825__auto___24109__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23670_24110__$1)){
var c__5694__auto___24111 = cljs.core.chunk_first(seq__23670_24110__$1);
var G__24112 = cljs.core.chunk_rest(seq__23670_24110__$1);
var G__24113 = c__5694__auto___24111;
var G__24114 = cljs.core.count(c__5694__auto___24111);
var G__24115 = (0);
seq__23670_24094 = G__24112;
chunk__23671_24095 = G__24113;
count__23672_24096 = G__24114;
i__23673_24097 = G__24115;
continue;
} else {
var map__23688_24116 = cljs.core.first(seq__23670_24110__$1);
var map__23688_24117__$1 = cljs.core.__destructure_map(map__23688_24116);
var gline_24118 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23688_24117__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24119 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23688_24117__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24120 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23688_24117__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24118], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23670_24094,chunk__23671_24095,count__23672_24096,i__23673_24097,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23688_24116,map__23688_24117__$1,gline_24118,gcol_24119,name_24120,seq__23670_24110__$1,temp__5825__auto___24109__$1,vec__23667_24087,column_24088,column_info_24089,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24119], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24081,new cljs.core.Keyword(null,"col","col",-1959363084),column_24088,new cljs.core.Keyword(null,"name","name",1843675177),name_24120], null));
});})(seq__23670_24094,chunk__23671_24095,count__23672_24096,i__23673_24097,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23688_24116,map__23688_24117__$1,gline_24118,gcol_24119,name_24120,seq__23670_24110__$1,temp__5825__auto___24109__$1,vec__23667_24087,column_24088,column_info_24089,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted))
,cljs.core.sorted_map()));


var G__24127 = cljs.core.next(seq__23670_24110__$1);
var G__24128 = null;
var G__24129 = (0);
var G__24130 = (0);
seq__23670_24094 = G__24127;
chunk__23671_24095 = G__24128;
count__23672_24096 = G__24129;
i__23673_24097 = G__24130;
continue;
}
} else {
}
}
break;
}


var G__24131 = seq__23625_24083;
var G__24132 = chunk__23626_24084;
var G__24133 = count__23627_24085;
var G__24134 = (i__23628_24086 + (1));
seq__23625_24083 = G__24131;
chunk__23626_24084 = G__24132;
count__23627_24085 = G__24133;
i__23628_24086 = G__24134;
continue;
} else {
var temp__5825__auto___24135__$1 = cljs.core.seq(seq__23625_24083);
if(temp__5825__auto___24135__$1){
var seq__23625_24136__$1 = temp__5825__auto___24135__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23625_24136__$1)){
var c__5694__auto___24138 = cljs.core.chunk_first(seq__23625_24136__$1);
var G__24140 = cljs.core.chunk_rest(seq__23625_24136__$1);
var G__24141 = c__5694__auto___24138;
var G__24142 = cljs.core.count(c__5694__auto___24138);
var G__24143 = (0);
seq__23625_24083 = G__24140;
chunk__23626_24084 = G__24141;
count__23627_24085 = G__24142;
i__23628_24086 = G__24143;
continue;
} else {
var vec__23691_24145 = cljs.core.first(seq__23625_24136__$1);
var column_24146 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23691_24145,(0),null);
var column_info_24147 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23691_24145,(1),null);
var seq__23694_24148 = cljs.core.seq(column_info_24147);
var chunk__23695_24149 = null;
var count__23696_24150 = (0);
var i__23697_24151 = (0);
while(true){
if((i__23697_24151 < count__23696_24150)){
var map__23702_24152 = chunk__23695_24149.cljs$core$IIndexed$_nth$arity$2(null,i__23697_24151);
var map__23702_24153__$1 = cljs.core.__destructure_map(map__23702_24152);
var gline_24154 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23702_24153__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24155 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23702_24153__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24156 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23702_24153__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24154], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23694_24148,chunk__23695_24149,count__23696_24150,i__23697_24151,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23702_24152,map__23702_24153__$1,gline_24154,gcol_24155,name_24156,vec__23691_24145,column_24146,column_info_24147,seq__23625_24136__$1,temp__5825__auto___24135__$1,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24155], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24081,new cljs.core.Keyword(null,"col","col",-1959363084),column_24146,new cljs.core.Keyword(null,"name","name",1843675177),name_24156], null));
});})(seq__23694_24148,chunk__23695_24149,count__23696_24150,i__23697_24151,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23702_24152,map__23702_24153__$1,gline_24154,gcol_24155,name_24156,vec__23691_24145,column_24146,column_info_24147,seq__23625_24136__$1,temp__5825__auto___24135__$1,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted))
,cljs.core.sorted_map()));


var G__24160 = seq__23694_24148;
var G__24161 = chunk__23695_24149;
var G__24162 = count__23696_24150;
var G__24163 = (i__23697_24151 + (1));
seq__23694_24148 = G__24160;
chunk__23695_24149 = G__24161;
count__23696_24150 = G__24162;
i__23697_24151 = G__24163;
continue;
} else {
var temp__5825__auto___24164__$2 = cljs.core.seq(seq__23694_24148);
if(temp__5825__auto___24164__$2){
var seq__23694_24165__$1 = temp__5825__auto___24164__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23694_24165__$1)){
var c__5694__auto___24166 = cljs.core.chunk_first(seq__23694_24165__$1);
var G__24167 = cljs.core.chunk_rest(seq__23694_24165__$1);
var G__24168 = c__5694__auto___24166;
var G__24169 = cljs.core.count(c__5694__auto___24166);
var G__24170 = (0);
seq__23694_24148 = G__24167;
chunk__23695_24149 = G__24168;
count__23696_24150 = G__24169;
i__23697_24151 = G__24170;
continue;
} else {
var map__23704_24171 = cljs.core.first(seq__23694_24165__$1);
var map__23704_24172__$1 = cljs.core.__destructure_map(map__23704_24171);
var gline_24173 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23704_24172__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24174 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23704_24172__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24175 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23704_24172__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24173], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23694_24148,chunk__23695_24149,count__23696_24150,i__23697_24151,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23704_24171,map__23704_24172__$1,gline_24173,gcol_24174,name_24175,seq__23694_24165__$1,temp__5825__auto___24164__$2,vec__23691_24145,column_24146,column_info_24147,seq__23625_24136__$1,temp__5825__auto___24135__$1,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24174], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24081,new cljs.core.Keyword(null,"col","col",-1959363084),column_24146,new cljs.core.Keyword(null,"name","name",1843675177),name_24175], null));
});})(seq__23694_24148,chunk__23695_24149,count__23696_24150,i__23697_24151,seq__23625_24083,chunk__23626_24084,count__23627_24085,i__23628_24086,seq__23408_23963,chunk__23409_23964,count__23410_23965,i__23411_23966,map__23704_24171,map__23704_24172__$1,gline_24173,gcol_24174,name_24175,seq__23694_24165__$1,temp__5825__auto___24164__$2,vec__23691_24145,column_24146,column_info_24147,seq__23625_24136__$1,temp__5825__auto___24135__$1,vec__23622_24080,line_24081,columns_24082,seq__23408_24074__$1,temp__5825__auto___24073,inverted))
,cljs.core.sorted_map()));


var G__24177 = cljs.core.next(seq__23694_24165__$1);
var G__24178 = null;
var G__24179 = (0);
var G__24180 = (0);
seq__23694_24148 = G__24177;
chunk__23695_24149 = G__24178;
count__23696_24150 = G__24179;
i__23697_24151 = G__24180;
continue;
}
} else {
}
}
break;
}


var G__24181 = cljs.core.next(seq__23625_24136__$1);
var G__24182 = null;
var G__24183 = (0);
var G__24184 = (0);
seq__23625_24083 = G__24181;
chunk__23626_24084 = G__24182;
count__23627_24085 = G__24183;
i__23628_24086 = G__24184;
continue;
}
} else {
}
}
break;
}


var G__24185 = cljs.core.next(seq__23408_24074__$1);
var G__24186 = null;
var G__24187 = (0);
var G__24188 = (0);
seq__23408_23963 = G__24185;
chunk__23409_23964 = G__24186;
count__23410_23965 = G__24187;
i__23411_23966 = G__24188;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
