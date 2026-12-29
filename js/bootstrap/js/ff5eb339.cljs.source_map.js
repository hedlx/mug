goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22713){
var vec__22714 = p__22713;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22714,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22714,(1),null);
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
var vec__22721 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22721,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22721,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22721,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22721,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22721,(4),null);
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
var vec__22730 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22730,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22730,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22730,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22730,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22730,(4),null);
var vec__22733 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22733,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22733,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22733,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22733,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22733,(4),null);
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
var map__22740 = segmap;
var map__22740__$1 = cljs.core.__destructure_map(map__22740);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22740__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22740__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22740__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22740__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22740__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22742 = arguments.length;
switch (G__22742) {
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
var vec__22775 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23861 = cljs.core.next(segs__$1);
var G__23862 = nrelseg;
var G__23863 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23861;
relseg__$1 = G__23862;
result__$1 = G__23863;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22775,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22775,(1),null);
var G__23864 = (gline + (1));
var G__23865 = cljs.core.next(lines__$1);
var G__23866 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23867 = result__$1;
gline = G__23864;
lines__$1 = G__23865;
relseg = G__23866;
result = G__23867;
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
var map__22782 = segmap;
var map__22782__$1 = cljs.core.__destructure_map(map__22782);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22782__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22782__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22782__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22782__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22782__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22781_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22781_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22788 = arguments.length;
switch (G__22788) {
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
var vec__22798 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23869 = cljs.core.next(segs__$1);
var G__23870 = nrelseg;
var G__23871 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23869;
relseg__$1 = G__23870;
result__$1 = G__23871;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(1),null);
var G__23872 = (gline + (1));
var G__23873 = cljs.core.next(lines__$1);
var G__23874 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23875 = result__$1;
gline = G__23872;
lines__$1 = G__23873;
relseg = G__23874;
result = G__23875;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22804){
var vec__22805 = p__22804;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22805,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22805,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22805,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22805,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22805,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22808){
var vec__22809 = p__22808;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(4),null);
var seg = vec__22809;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22812){
var vec__22814 = p__22812;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22814,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22814,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22814,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22814,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22814,(4),null);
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
var seq__22850 = cljs.core.seq(infos);
var chunk__22851 = null;
var count__22852 = (0);
var i__22853 = (0);
while(true){
if((i__22853 < count__22852)){
var info = chunk__22851.cljs$core$IIndexed$_nth$arity$2(null,i__22853);
var segv_23879 = info__GT_segv(info,source_idx,line,col);
var gline_23880 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23881 = cljs.core.count(cljs.core.deref(lines));
if((gline_23880 > (lc_23881 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22850,chunk__22851,count__22852,i__22853,segv_23879,gline_23880,lc_23881,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23880 - (lc_23881 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23879], null));
});})(seq__22850,chunk__22851,count__22852,i__22853,segv_23879,gline_23880,lc_23881,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22850,chunk__22851,count__22852,i__22853,segv_23879,gline_23880,lc_23881,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23880], null),cljs.core.conj,segv_23879);
});})(seq__22850,chunk__22851,count__22852,i__22853,segv_23879,gline_23880,lc_23881,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23882 = seq__22850;
var G__23883 = chunk__22851;
var G__23884 = count__22852;
var G__23885 = (i__22853 + (1));
seq__22850 = G__23882;
chunk__22851 = G__23883;
count__22852 = G__23884;
i__22853 = G__23885;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22850);
if(temp__5825__auto__){
var seq__22850__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22850__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22850__$1);
var G__23886 = cljs.core.chunk_rest(seq__22850__$1);
var G__23887 = c__5694__auto__;
var G__23888 = cljs.core.count(c__5694__auto__);
var G__23889 = (0);
seq__22850 = G__23886;
chunk__22851 = G__23887;
count__22852 = G__23888;
i__22853 = G__23889;
continue;
} else {
var info = cljs.core.first(seq__22850__$1);
var segv_23891 = info__GT_segv(info,source_idx,line,col);
var gline_23892 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23893 = cljs.core.count(cljs.core.deref(lines));
if((gline_23892 > (lc_23893 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22850,chunk__22851,count__22852,i__22853,segv_23891,gline_23892,lc_23893,info,seq__22850__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23892 - (lc_23893 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23891], null));
});})(seq__22850,chunk__22851,count__22852,i__22853,segv_23891,gline_23892,lc_23893,info,seq__22850__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22850,chunk__22851,count__22852,i__22853,segv_23891,gline_23892,lc_23893,info,seq__22850__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23892], null),cljs.core.conj,segv_23891);
});})(seq__22850,chunk__22851,count__22852,i__22853,segv_23891,gline_23892,lc_23893,info,seq__22850__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23895 = cljs.core.next(seq__22850__$1);
var G__23896 = null;
var G__23897 = (0);
var G__23898 = (0);
seq__22850 = G__23895;
chunk__22851 = G__23896;
count__22852 = G__23897;
i__22853 = G__23898;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__22871_23899 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__22872_23900 = null;
var count__22873_23901 = (0);
var i__22874_23902 = (0);
while(true){
if((i__22874_23902 < count__22873_23901)){
var vec__23178_23903 = chunk__22872_23900.cljs$core$IIndexed$_nth$arity$2(null,i__22874_23902);
var source_idx_23904 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23178_23903,(0),null);
var vec__23181_23905 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23178_23903,(1),null);
var __23906 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23181_23905,(0),null);
var lines_23907__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23181_23905,(1),null);
var seq__23184_23910 = cljs.core.seq(lines_23907__$1);
var chunk__23185_23911 = null;
var count__23186_23912 = (0);
var i__23187_23913 = (0);
while(true){
if((i__23187_23913 < count__23186_23912)){
var vec__23236_23914 = chunk__23185_23911.cljs$core$IIndexed$_nth$arity$2(null,i__23187_23913);
var line_23915 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23236_23914,(0),null);
var cols_23916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23236_23914,(1),null);
var seq__23239_23917 = cljs.core.seq(cols_23916);
var chunk__23240_23918 = null;
var count__23241_23919 = (0);
var i__23242_23920 = (0);
while(true){
if((i__23242_23920 < count__23241_23919)){
var vec__23251_23921 = chunk__23240_23918.cljs$core$IIndexed$_nth$arity$2(null,i__23242_23920);
var col_23922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23251_23921,(0),null);
var infos_23923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23251_23921,(1),null);
encode_cols(infos_23923,source_idx_23904,line_23915,col_23922);


var G__23925 = seq__23239_23917;
var G__23926 = chunk__23240_23918;
var G__23927 = count__23241_23919;
var G__23928 = (i__23242_23920 + (1));
seq__23239_23917 = G__23925;
chunk__23240_23918 = G__23926;
count__23241_23919 = G__23927;
i__23242_23920 = G__23928;
continue;
} else {
var temp__5825__auto___23929 = cljs.core.seq(seq__23239_23917);
if(temp__5825__auto___23929){
var seq__23239_23930__$1 = temp__5825__auto___23929;
if(cljs.core.chunked_seq_QMARK_(seq__23239_23930__$1)){
var c__5694__auto___23931 = cljs.core.chunk_first(seq__23239_23930__$1);
var G__23932 = cljs.core.chunk_rest(seq__23239_23930__$1);
var G__23933 = c__5694__auto___23931;
var G__23934 = cljs.core.count(c__5694__auto___23931);
var G__23935 = (0);
seq__23239_23917 = G__23932;
chunk__23240_23918 = G__23933;
count__23241_23919 = G__23934;
i__23242_23920 = G__23935;
continue;
} else {
var vec__23254_23936 = cljs.core.first(seq__23239_23930__$1);
var col_23937 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23254_23936,(0),null);
var infos_23938 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23254_23936,(1),null);
encode_cols(infos_23938,source_idx_23904,line_23915,col_23937);


var G__23939 = cljs.core.next(seq__23239_23930__$1);
var G__23940 = null;
var G__23941 = (0);
var G__23942 = (0);
seq__23239_23917 = G__23939;
chunk__23240_23918 = G__23940;
count__23241_23919 = G__23941;
i__23242_23920 = G__23942;
continue;
}
} else {
}
}
break;
}


var G__23943 = seq__23184_23910;
var G__23944 = chunk__23185_23911;
var G__23945 = count__23186_23912;
var G__23946 = (i__23187_23913 + (1));
seq__23184_23910 = G__23943;
chunk__23185_23911 = G__23944;
count__23186_23912 = G__23945;
i__23187_23913 = G__23946;
continue;
} else {
var temp__5825__auto___23947 = cljs.core.seq(seq__23184_23910);
if(temp__5825__auto___23947){
var seq__23184_23948__$1 = temp__5825__auto___23947;
if(cljs.core.chunked_seq_QMARK_(seq__23184_23948__$1)){
var c__5694__auto___23949 = cljs.core.chunk_first(seq__23184_23948__$1);
var G__23950 = cljs.core.chunk_rest(seq__23184_23948__$1);
var G__23951 = c__5694__auto___23949;
var G__23952 = cljs.core.count(c__5694__auto___23949);
var G__23953 = (0);
seq__23184_23910 = G__23950;
chunk__23185_23911 = G__23951;
count__23186_23912 = G__23952;
i__23187_23913 = G__23953;
continue;
} else {
var vec__23259_23954 = cljs.core.first(seq__23184_23948__$1);
var line_23955 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23259_23954,(0),null);
var cols_23956 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23259_23954,(1),null);
var seq__23262_23957 = cljs.core.seq(cols_23956);
var chunk__23263_23958 = null;
var count__23264_23959 = (0);
var i__23265_23960 = (0);
while(true){
if((i__23265_23960 < count__23264_23959)){
var vec__23272_23961 = chunk__23263_23958.cljs$core$IIndexed$_nth$arity$2(null,i__23265_23960);
var col_23962 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23272_23961,(0),null);
var infos_23963 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23272_23961,(1),null);
encode_cols(infos_23963,source_idx_23904,line_23955,col_23962);


var G__23964 = seq__23262_23957;
var G__23965 = chunk__23263_23958;
var G__23966 = count__23264_23959;
var G__23967 = (i__23265_23960 + (1));
seq__23262_23957 = G__23964;
chunk__23263_23958 = G__23965;
count__23264_23959 = G__23966;
i__23265_23960 = G__23967;
continue;
} else {
var temp__5825__auto___23968__$1 = cljs.core.seq(seq__23262_23957);
if(temp__5825__auto___23968__$1){
var seq__23262_23969__$1 = temp__5825__auto___23968__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23262_23969__$1)){
var c__5694__auto___23971 = cljs.core.chunk_first(seq__23262_23969__$1);
var G__23972 = cljs.core.chunk_rest(seq__23262_23969__$1);
var G__23973 = c__5694__auto___23971;
var G__23974 = cljs.core.count(c__5694__auto___23971);
var G__23975 = (0);
seq__23262_23957 = G__23972;
chunk__23263_23958 = G__23973;
count__23264_23959 = G__23974;
i__23265_23960 = G__23975;
continue;
} else {
var vec__23275_23976 = cljs.core.first(seq__23262_23969__$1);
var col_23977 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23275_23976,(0),null);
var infos_23978 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23275_23976,(1),null);
encode_cols(infos_23978,source_idx_23904,line_23955,col_23977);


var G__23979 = cljs.core.next(seq__23262_23969__$1);
var G__23980 = null;
var G__23981 = (0);
var G__23982 = (0);
seq__23262_23957 = G__23979;
chunk__23263_23958 = G__23980;
count__23264_23959 = G__23981;
i__23265_23960 = G__23982;
continue;
}
} else {
}
}
break;
}


var G__23983 = cljs.core.next(seq__23184_23948__$1);
var G__23984 = null;
var G__23985 = (0);
var G__23986 = (0);
seq__23184_23910 = G__23983;
chunk__23185_23911 = G__23984;
count__23186_23912 = G__23985;
i__23187_23913 = G__23986;
continue;
}
} else {
}
}
break;
}


var G__23988 = seq__22871_23899;
var G__23989 = chunk__22872_23900;
var G__23990 = count__22873_23901;
var G__23991 = (i__22874_23902 + (1));
seq__22871_23899 = G__23988;
chunk__22872_23900 = G__23989;
count__22873_23901 = G__23990;
i__22874_23902 = G__23991;
continue;
} else {
var temp__5825__auto___23992 = cljs.core.seq(seq__22871_23899);
if(temp__5825__auto___23992){
var seq__22871_23993__$1 = temp__5825__auto___23992;
if(cljs.core.chunked_seq_QMARK_(seq__22871_23993__$1)){
var c__5694__auto___23994 = cljs.core.chunk_first(seq__22871_23993__$1);
var G__23995 = cljs.core.chunk_rest(seq__22871_23993__$1);
var G__23996 = c__5694__auto___23994;
var G__23997 = cljs.core.count(c__5694__auto___23994);
var G__23998 = (0);
seq__22871_23899 = G__23995;
chunk__22872_23900 = G__23996;
count__22873_23901 = G__23997;
i__22874_23902 = G__23998;
continue;
} else {
var vec__23278_23999 = cljs.core.first(seq__22871_23993__$1);
var source_idx_24000 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23278_23999,(0),null);
var vec__23281_24001 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23278_23999,(1),null);
var __24002 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23281_24001,(0),null);
var lines_24003__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23281_24001,(1),null);
var seq__23285_24004 = cljs.core.seq(lines_24003__$1);
var chunk__23286_24005 = null;
var count__23287_24006 = (0);
var i__23288_24007 = (0);
while(true){
if((i__23288_24007 < count__23287_24006)){
var vec__23341_24008 = chunk__23286_24005.cljs$core$IIndexed$_nth$arity$2(null,i__23288_24007);
var line_24009 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23341_24008,(0),null);
var cols_24010 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23341_24008,(1),null);
var seq__23344_24011 = cljs.core.seq(cols_24010);
var chunk__23345_24012 = null;
var count__23346_24013 = (0);
var i__23347_24014 = (0);
while(true){
if((i__23347_24014 < count__23346_24013)){
var vec__23355_24015 = chunk__23345_24012.cljs$core$IIndexed$_nth$arity$2(null,i__23347_24014);
var col_24016 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23355_24015,(0),null);
var infos_24017 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23355_24015,(1),null);
encode_cols(infos_24017,source_idx_24000,line_24009,col_24016);


var G__24018 = seq__23344_24011;
var G__24019 = chunk__23345_24012;
var G__24020 = count__23346_24013;
var G__24021 = (i__23347_24014 + (1));
seq__23344_24011 = G__24018;
chunk__23345_24012 = G__24019;
count__23346_24013 = G__24020;
i__23347_24014 = G__24021;
continue;
} else {
var temp__5825__auto___24022__$1 = cljs.core.seq(seq__23344_24011);
if(temp__5825__auto___24022__$1){
var seq__23344_24023__$1 = temp__5825__auto___24022__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23344_24023__$1)){
var c__5694__auto___24024 = cljs.core.chunk_first(seq__23344_24023__$1);
var G__24025 = cljs.core.chunk_rest(seq__23344_24023__$1);
var G__24026 = c__5694__auto___24024;
var G__24027 = cljs.core.count(c__5694__auto___24024);
var G__24028 = (0);
seq__23344_24011 = G__24025;
chunk__23345_24012 = G__24026;
count__23346_24013 = G__24027;
i__23347_24014 = G__24028;
continue;
} else {
var vec__23358_24029 = cljs.core.first(seq__23344_24023__$1);
var col_24030 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23358_24029,(0),null);
var infos_24031 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23358_24029,(1),null);
encode_cols(infos_24031,source_idx_24000,line_24009,col_24030);


var G__24032 = cljs.core.next(seq__23344_24023__$1);
var G__24033 = null;
var G__24034 = (0);
var G__24035 = (0);
seq__23344_24011 = G__24032;
chunk__23345_24012 = G__24033;
count__23346_24013 = G__24034;
i__23347_24014 = G__24035;
continue;
}
} else {
}
}
break;
}


var G__24036 = seq__23285_24004;
var G__24037 = chunk__23286_24005;
var G__24038 = count__23287_24006;
var G__24039 = (i__23288_24007 + (1));
seq__23285_24004 = G__24036;
chunk__23286_24005 = G__24037;
count__23287_24006 = G__24038;
i__23288_24007 = G__24039;
continue;
} else {
var temp__5825__auto___24040__$1 = cljs.core.seq(seq__23285_24004);
if(temp__5825__auto___24040__$1){
var seq__23285_24041__$1 = temp__5825__auto___24040__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23285_24041__$1)){
var c__5694__auto___24042 = cljs.core.chunk_first(seq__23285_24041__$1);
var G__24043 = cljs.core.chunk_rest(seq__23285_24041__$1);
var G__24044 = c__5694__auto___24042;
var G__24045 = cljs.core.count(c__5694__auto___24042);
var G__24046 = (0);
seq__23285_24004 = G__24043;
chunk__23286_24005 = G__24044;
count__23287_24006 = G__24045;
i__23288_24007 = G__24046;
continue;
} else {
var vec__23364_24047 = cljs.core.first(seq__23285_24041__$1);
var line_24048 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23364_24047,(0),null);
var cols_24049 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23364_24047,(1),null);
var seq__23370_24050 = cljs.core.seq(cols_24049);
var chunk__23371_24051 = null;
var count__23372_24052 = (0);
var i__23373_24053 = (0);
while(true){
if((i__23373_24053 < count__23372_24052)){
var vec__23380_24054 = chunk__23371_24051.cljs$core$IIndexed$_nth$arity$2(null,i__23373_24053);
var col_24055 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23380_24054,(0),null);
var infos_24056 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23380_24054,(1),null);
encode_cols(infos_24056,source_idx_24000,line_24048,col_24055);


var G__24057 = seq__23370_24050;
var G__24059 = chunk__23371_24051;
var G__24060 = count__23372_24052;
var G__24061 = (i__23373_24053 + (1));
seq__23370_24050 = G__24057;
chunk__23371_24051 = G__24059;
count__23372_24052 = G__24060;
i__23373_24053 = G__24061;
continue;
} else {
var temp__5825__auto___24063__$2 = cljs.core.seq(seq__23370_24050);
if(temp__5825__auto___24063__$2){
var seq__23370_24064__$1 = temp__5825__auto___24063__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23370_24064__$1)){
var c__5694__auto___24065 = cljs.core.chunk_first(seq__23370_24064__$1);
var G__24066 = cljs.core.chunk_rest(seq__23370_24064__$1);
var G__24067 = c__5694__auto___24065;
var G__24068 = cljs.core.count(c__5694__auto___24065);
var G__24069 = (0);
seq__23370_24050 = G__24066;
chunk__23371_24051 = G__24067;
count__23372_24052 = G__24068;
i__23373_24053 = G__24069;
continue;
} else {
var vec__23384_24070 = cljs.core.first(seq__23370_24064__$1);
var col_24071 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23384_24070,(0),null);
var infos_24072 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23384_24070,(1),null);
encode_cols(infos_24072,source_idx_24000,line_24048,col_24071);


var G__24073 = cljs.core.next(seq__23370_24064__$1);
var G__24074 = null;
var G__24075 = (0);
var G__24076 = (0);
seq__23370_24050 = G__24073;
chunk__23371_24051 = G__24074;
count__23372_24052 = G__24075;
i__23373_24053 = G__24076;
continue;
}
} else {
}
}
break;
}


var G__24077 = cljs.core.next(seq__23285_24041__$1);
var G__24078 = null;
var G__24079 = (0);
var G__24080 = (0);
seq__23285_24004 = G__24077;
chunk__23286_24005 = G__24078;
count__23287_24006 = G__24079;
i__23288_24007 = G__24080;
continue;
}
} else {
}
}
break;
}


var G__24081 = cljs.core.next(seq__22871_23993__$1);
var G__24082 = null;
var G__24083 = (0);
var G__24084 = (0);
seq__22871_23899 = G__24081;
chunk__22872_23900 = G__24082;
count__22873_23901 = G__24083;
i__22874_23902 = G__24084;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23391 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22835_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22835_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22836_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22836_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22838_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22838_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23392 = G__23391;
cljs.source_map.goog$module$goog$object.set(G__23392,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23392;
} else {
return G__23391;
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
var vec__23393 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23393,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23393,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23397 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23397,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23397,(1),null);
var G__24086 = cljs.core.next(col_map_seq);
var G__24087 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23397,col,infos,vec__23393,line,col_map){
return (function (v,p__23402){
var map__23403 = p__23402;
var map__23403__$1 = cljs.core.__destructure_map(map__23403);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23403__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23403__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23397,col,infos,vec__23393,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24086;
new_cols = G__24087;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24089 = cljs.core.next(line_map_seq);
var G__24090 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24089;
new_lines = G__24090;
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
var seq__23404_24094 = cljs.core.seq(reverse_map);
var chunk__23405_24095 = null;
var count__23406_24096 = (0);
var i__23407_24097 = (0);
while(true){
if((i__23407_24097 < count__23406_24096)){
var vec__23564_24100 = chunk__23405_24095.cljs$core$IIndexed$_nth$arity$2(null,i__23407_24097);
var line_24101 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23564_24100,(0),null);
var columns_24102 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23564_24100,(1),null);
var seq__23570_24103 = cljs.core.seq(columns_24102);
var chunk__23571_24104 = null;
var count__23572_24105 = (0);
var i__23573_24106 = (0);
while(true){
if((i__23573_24106 < count__23572_24105)){
var vec__23615_24107 = chunk__23571_24104.cljs$core$IIndexed$_nth$arity$2(null,i__23573_24106);
var column_24108 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23615_24107,(0),null);
var column_info_24109 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23615_24107,(1),null);
var seq__23618_24110 = cljs.core.seq(column_info_24109);
var chunk__23619_24111 = null;
var count__23620_24112 = (0);
var i__23621_24113 = (0);
while(true){
if((i__23621_24113 < count__23620_24112)){
var map__23635_24116 = chunk__23619_24111.cljs$core$IIndexed$_nth$arity$2(null,i__23621_24113);
var map__23635_24117__$1 = cljs.core.__destructure_map(map__23635_24116);
var gline_24118 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23635_24117__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24119 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23635_24117__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24120 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23635_24117__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24118], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23618_24110,chunk__23619_24111,count__23620_24112,i__23621_24113,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23635_24116,map__23635_24117__$1,gline_24118,gcol_24119,name_24120,vec__23615_24107,column_24108,column_info_24109,vec__23564_24100,line_24101,columns_24102,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24119], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24101,new cljs.core.Keyword(null,"col","col",-1959363084),column_24108,new cljs.core.Keyword(null,"name","name",1843675177),name_24120], null));
});})(seq__23618_24110,chunk__23619_24111,count__23620_24112,i__23621_24113,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23635_24116,map__23635_24117__$1,gline_24118,gcol_24119,name_24120,vec__23615_24107,column_24108,column_info_24109,vec__23564_24100,line_24101,columns_24102,inverted))
,cljs.core.sorted_map()));


var G__24125 = seq__23618_24110;
var G__24126 = chunk__23619_24111;
var G__24127 = count__23620_24112;
var G__24128 = (i__23621_24113 + (1));
seq__23618_24110 = G__24125;
chunk__23619_24111 = G__24126;
count__23620_24112 = G__24127;
i__23621_24113 = G__24128;
continue;
} else {
var temp__5825__auto___24129 = cljs.core.seq(seq__23618_24110);
if(temp__5825__auto___24129){
var seq__23618_24130__$1 = temp__5825__auto___24129;
if(cljs.core.chunked_seq_QMARK_(seq__23618_24130__$1)){
var c__5694__auto___24131 = cljs.core.chunk_first(seq__23618_24130__$1);
var G__24132 = cljs.core.chunk_rest(seq__23618_24130__$1);
var G__24133 = c__5694__auto___24131;
var G__24134 = cljs.core.count(c__5694__auto___24131);
var G__24135 = (0);
seq__23618_24110 = G__24132;
chunk__23619_24111 = G__24133;
count__23620_24112 = G__24134;
i__23621_24113 = G__24135;
continue;
} else {
var map__23643_24136 = cljs.core.first(seq__23618_24130__$1);
var map__23643_24137__$1 = cljs.core.__destructure_map(map__23643_24136);
var gline_24138 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23643_24137__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24139 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23643_24137__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24140 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23643_24137__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24138], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23618_24110,chunk__23619_24111,count__23620_24112,i__23621_24113,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23643_24136,map__23643_24137__$1,gline_24138,gcol_24139,name_24140,seq__23618_24130__$1,temp__5825__auto___24129,vec__23615_24107,column_24108,column_info_24109,vec__23564_24100,line_24101,columns_24102,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24139], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24101,new cljs.core.Keyword(null,"col","col",-1959363084),column_24108,new cljs.core.Keyword(null,"name","name",1843675177),name_24140], null));
});})(seq__23618_24110,chunk__23619_24111,count__23620_24112,i__23621_24113,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23643_24136,map__23643_24137__$1,gline_24138,gcol_24139,name_24140,seq__23618_24130__$1,temp__5825__auto___24129,vec__23615_24107,column_24108,column_info_24109,vec__23564_24100,line_24101,columns_24102,inverted))
,cljs.core.sorted_map()));


var G__24141 = cljs.core.next(seq__23618_24130__$1);
var G__24142 = null;
var G__24143 = (0);
var G__24144 = (0);
seq__23618_24110 = G__24141;
chunk__23619_24111 = G__24142;
count__23620_24112 = G__24143;
i__23621_24113 = G__24144;
continue;
}
} else {
}
}
break;
}


var G__24145 = seq__23570_24103;
var G__24146 = chunk__23571_24104;
var G__24147 = count__23572_24105;
var G__24148 = (i__23573_24106 + (1));
seq__23570_24103 = G__24145;
chunk__23571_24104 = G__24146;
count__23572_24105 = G__24147;
i__23573_24106 = G__24148;
continue;
} else {
var temp__5825__auto___24149 = cljs.core.seq(seq__23570_24103);
if(temp__5825__auto___24149){
var seq__23570_24152__$1 = temp__5825__auto___24149;
if(cljs.core.chunked_seq_QMARK_(seq__23570_24152__$1)){
var c__5694__auto___24153 = cljs.core.chunk_first(seq__23570_24152__$1);
var G__24154 = cljs.core.chunk_rest(seq__23570_24152__$1);
var G__24155 = c__5694__auto___24153;
var G__24156 = cljs.core.count(c__5694__auto___24153);
var G__24157 = (0);
seq__23570_24103 = G__24154;
chunk__23571_24104 = G__24155;
count__23572_24105 = G__24156;
i__23573_24106 = G__24157;
continue;
} else {
var vec__23655_24158 = cljs.core.first(seq__23570_24152__$1);
var column_24159 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23655_24158,(0),null);
var column_info_24160 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23655_24158,(1),null);
var seq__23658_24161 = cljs.core.seq(column_info_24160);
var chunk__23659_24162 = null;
var count__23660_24163 = (0);
var i__23661_24164 = (0);
while(true){
if((i__23661_24164 < count__23660_24163)){
var map__23666_24167 = chunk__23659_24162.cljs$core$IIndexed$_nth$arity$2(null,i__23661_24164);
var map__23666_24168__$1 = cljs.core.__destructure_map(map__23666_24167);
var gline_24169 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23666_24168__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24170 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23666_24168__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24171 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23666_24168__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24169], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23658_24161,chunk__23659_24162,count__23660_24163,i__23661_24164,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23666_24167,map__23666_24168__$1,gline_24169,gcol_24170,name_24171,vec__23655_24158,column_24159,column_info_24160,seq__23570_24152__$1,temp__5825__auto___24149,vec__23564_24100,line_24101,columns_24102,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24170], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24101,new cljs.core.Keyword(null,"col","col",-1959363084),column_24159,new cljs.core.Keyword(null,"name","name",1843675177),name_24171], null));
});})(seq__23658_24161,chunk__23659_24162,count__23660_24163,i__23661_24164,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23666_24167,map__23666_24168__$1,gline_24169,gcol_24170,name_24171,vec__23655_24158,column_24159,column_info_24160,seq__23570_24152__$1,temp__5825__auto___24149,vec__23564_24100,line_24101,columns_24102,inverted))
,cljs.core.sorted_map()));


var G__24172 = seq__23658_24161;
var G__24173 = chunk__23659_24162;
var G__24174 = count__23660_24163;
var G__24175 = (i__23661_24164 + (1));
seq__23658_24161 = G__24172;
chunk__23659_24162 = G__24173;
count__23660_24163 = G__24174;
i__23661_24164 = G__24175;
continue;
} else {
var temp__5825__auto___24176__$1 = cljs.core.seq(seq__23658_24161);
if(temp__5825__auto___24176__$1){
var seq__23658_24177__$1 = temp__5825__auto___24176__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23658_24177__$1)){
var c__5694__auto___24178 = cljs.core.chunk_first(seq__23658_24177__$1);
var G__24180 = cljs.core.chunk_rest(seq__23658_24177__$1);
var G__24181 = c__5694__auto___24178;
var G__24182 = cljs.core.count(c__5694__auto___24178);
var G__24183 = (0);
seq__23658_24161 = G__24180;
chunk__23659_24162 = G__24181;
count__23660_24163 = G__24182;
i__23661_24164 = G__24183;
continue;
} else {
var map__23669_24184 = cljs.core.first(seq__23658_24177__$1);
var map__23669_24185__$1 = cljs.core.__destructure_map(map__23669_24184);
var gline_24186 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23669_24185__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24187 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23669_24185__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24188 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23669_24185__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24186], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23658_24161,chunk__23659_24162,count__23660_24163,i__23661_24164,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23669_24184,map__23669_24185__$1,gline_24186,gcol_24187,name_24188,seq__23658_24177__$1,temp__5825__auto___24176__$1,vec__23655_24158,column_24159,column_info_24160,seq__23570_24152__$1,temp__5825__auto___24149,vec__23564_24100,line_24101,columns_24102,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24187], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24101,new cljs.core.Keyword(null,"col","col",-1959363084),column_24159,new cljs.core.Keyword(null,"name","name",1843675177),name_24188], null));
});})(seq__23658_24161,chunk__23659_24162,count__23660_24163,i__23661_24164,seq__23570_24103,chunk__23571_24104,count__23572_24105,i__23573_24106,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23669_24184,map__23669_24185__$1,gline_24186,gcol_24187,name_24188,seq__23658_24177__$1,temp__5825__auto___24176__$1,vec__23655_24158,column_24159,column_info_24160,seq__23570_24152__$1,temp__5825__auto___24149,vec__23564_24100,line_24101,columns_24102,inverted))
,cljs.core.sorted_map()));


var G__24190 = cljs.core.next(seq__23658_24177__$1);
var G__24191 = null;
var G__24192 = (0);
var G__24193 = (0);
seq__23658_24161 = G__24190;
chunk__23659_24162 = G__24191;
count__23660_24163 = G__24192;
i__23661_24164 = G__24193;
continue;
}
} else {
}
}
break;
}


var G__24195 = cljs.core.next(seq__23570_24152__$1);
var G__24196 = null;
var G__24197 = (0);
var G__24198 = (0);
seq__23570_24103 = G__24195;
chunk__23571_24104 = G__24196;
count__23572_24105 = G__24197;
i__23573_24106 = G__24198;
continue;
}
} else {
}
}
break;
}


var G__24200 = seq__23404_24094;
var G__24201 = chunk__23405_24095;
var G__24202 = count__23406_24096;
var G__24203 = (i__23407_24097 + (1));
seq__23404_24094 = G__24200;
chunk__23405_24095 = G__24201;
count__23406_24096 = G__24202;
i__23407_24097 = G__24203;
continue;
} else {
var temp__5825__auto___24204 = cljs.core.seq(seq__23404_24094);
if(temp__5825__auto___24204){
var seq__23404_24205__$1 = temp__5825__auto___24204;
if(cljs.core.chunked_seq_QMARK_(seq__23404_24205__$1)){
var c__5694__auto___24206 = cljs.core.chunk_first(seq__23404_24205__$1);
var G__24207 = cljs.core.chunk_rest(seq__23404_24205__$1);
var G__24208 = c__5694__auto___24206;
var G__24209 = cljs.core.count(c__5694__auto___24206);
var G__24210 = (0);
seq__23404_24094 = G__24207;
chunk__23405_24095 = G__24208;
count__23406_24096 = G__24209;
i__23407_24097 = G__24210;
continue;
} else {
var vec__23670_24212 = cljs.core.first(seq__23404_24205__$1);
var line_24213 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23670_24212,(0),null);
var columns_24214 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23670_24212,(1),null);
var seq__23673_24216 = cljs.core.seq(columns_24214);
var chunk__23674_24217 = null;
var count__23675_24218 = (0);
var i__23676_24219 = (0);
while(true){
if((i__23676_24219 < count__23675_24218)){
var vec__23755_24220 = chunk__23674_24217.cljs$core$IIndexed$_nth$arity$2(null,i__23676_24219);
var column_24221 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23755_24220,(0),null);
var column_info_24222 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23755_24220,(1),null);
var seq__23758_24223 = cljs.core.seq(column_info_24222);
var chunk__23759_24224 = null;
var count__23760_24225 = (0);
var i__23761_24226 = (0);
while(true){
if((i__23761_24226 < count__23760_24225)){
var map__23782_24228 = chunk__23759_24224.cljs$core$IIndexed$_nth$arity$2(null,i__23761_24226);
var map__23782_24229__$1 = cljs.core.__destructure_map(map__23782_24228);
var gline_24230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23782_24229__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24231 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23782_24229__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24232 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23782_24229__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24230], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23758_24223,chunk__23759_24224,count__23760_24225,i__23761_24226,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23782_24228,map__23782_24229__$1,gline_24230,gcol_24231,name_24232,vec__23755_24220,column_24221,column_info_24222,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24231], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24213,new cljs.core.Keyword(null,"col","col",-1959363084),column_24221,new cljs.core.Keyword(null,"name","name",1843675177),name_24232], null));
});})(seq__23758_24223,chunk__23759_24224,count__23760_24225,i__23761_24226,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23782_24228,map__23782_24229__$1,gline_24230,gcol_24231,name_24232,vec__23755_24220,column_24221,column_info_24222,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted))
,cljs.core.sorted_map()));


var G__24234 = seq__23758_24223;
var G__24235 = chunk__23759_24224;
var G__24236 = count__23760_24225;
var G__24237 = (i__23761_24226 + (1));
seq__23758_24223 = G__24234;
chunk__23759_24224 = G__24235;
count__23760_24225 = G__24236;
i__23761_24226 = G__24237;
continue;
} else {
var temp__5825__auto___24239__$1 = cljs.core.seq(seq__23758_24223);
if(temp__5825__auto___24239__$1){
var seq__23758_24241__$1 = temp__5825__auto___24239__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23758_24241__$1)){
var c__5694__auto___24242 = cljs.core.chunk_first(seq__23758_24241__$1);
var G__24243 = cljs.core.chunk_rest(seq__23758_24241__$1);
var G__24244 = c__5694__auto___24242;
var G__24245 = cljs.core.count(c__5694__auto___24242);
var G__24246 = (0);
seq__23758_24223 = G__24243;
chunk__23759_24224 = G__24244;
count__23760_24225 = G__24245;
i__23761_24226 = G__24246;
continue;
} else {
var map__23786_24247 = cljs.core.first(seq__23758_24241__$1);
var map__23786_24248__$1 = cljs.core.__destructure_map(map__23786_24247);
var gline_24249 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23786_24248__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24250 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23786_24248__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24251 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23786_24248__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24249], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23758_24223,chunk__23759_24224,count__23760_24225,i__23761_24226,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23786_24247,map__23786_24248__$1,gline_24249,gcol_24250,name_24251,seq__23758_24241__$1,temp__5825__auto___24239__$1,vec__23755_24220,column_24221,column_info_24222,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24250], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24213,new cljs.core.Keyword(null,"col","col",-1959363084),column_24221,new cljs.core.Keyword(null,"name","name",1843675177),name_24251], null));
});})(seq__23758_24223,chunk__23759_24224,count__23760_24225,i__23761_24226,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23786_24247,map__23786_24248__$1,gline_24249,gcol_24250,name_24251,seq__23758_24241__$1,temp__5825__auto___24239__$1,vec__23755_24220,column_24221,column_info_24222,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted))
,cljs.core.sorted_map()));


var G__24255 = cljs.core.next(seq__23758_24241__$1);
var G__24256 = null;
var G__24257 = (0);
var G__24258 = (0);
seq__23758_24223 = G__24255;
chunk__23759_24224 = G__24256;
count__23760_24225 = G__24257;
i__23761_24226 = G__24258;
continue;
}
} else {
}
}
break;
}


var G__24259 = seq__23673_24216;
var G__24260 = chunk__23674_24217;
var G__24261 = count__23675_24218;
var G__24262 = (i__23676_24219 + (1));
seq__23673_24216 = G__24259;
chunk__23674_24217 = G__24260;
count__23675_24218 = G__24261;
i__23676_24219 = G__24262;
continue;
} else {
var temp__5825__auto___24263__$1 = cljs.core.seq(seq__23673_24216);
if(temp__5825__auto___24263__$1){
var seq__23673_24264__$1 = temp__5825__auto___24263__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23673_24264__$1)){
var c__5694__auto___24265 = cljs.core.chunk_first(seq__23673_24264__$1);
var G__24266 = cljs.core.chunk_rest(seq__23673_24264__$1);
var G__24267 = c__5694__auto___24265;
var G__24268 = cljs.core.count(c__5694__auto___24265);
var G__24269 = (0);
seq__23673_24216 = G__24266;
chunk__23674_24217 = G__24267;
count__23675_24218 = G__24268;
i__23676_24219 = G__24269;
continue;
} else {
var vec__23813_24273 = cljs.core.first(seq__23673_24264__$1);
var column_24274 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23813_24273,(0),null);
var column_info_24275 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23813_24273,(1),null);
var seq__23816_24276 = cljs.core.seq(column_info_24275);
var chunk__23817_24277 = null;
var count__23818_24278 = (0);
var i__23819_24279 = (0);
while(true){
if((i__23819_24279 < count__23818_24278)){
var map__23833_24280 = chunk__23817_24277.cljs$core$IIndexed$_nth$arity$2(null,i__23819_24279);
var map__23833_24281__$1 = cljs.core.__destructure_map(map__23833_24280);
var gline_24282 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23833_24281__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24283 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23833_24281__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24284 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23833_24281__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24282], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23816_24276,chunk__23817_24277,count__23818_24278,i__23819_24279,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23833_24280,map__23833_24281__$1,gline_24282,gcol_24283,name_24284,vec__23813_24273,column_24274,column_info_24275,seq__23673_24264__$1,temp__5825__auto___24263__$1,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24283], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24213,new cljs.core.Keyword(null,"col","col",-1959363084),column_24274,new cljs.core.Keyword(null,"name","name",1843675177),name_24284], null));
});})(seq__23816_24276,chunk__23817_24277,count__23818_24278,i__23819_24279,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23833_24280,map__23833_24281__$1,gline_24282,gcol_24283,name_24284,vec__23813_24273,column_24274,column_info_24275,seq__23673_24264__$1,temp__5825__auto___24263__$1,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted))
,cljs.core.sorted_map()));


var G__24287 = seq__23816_24276;
var G__24288 = chunk__23817_24277;
var G__24289 = count__23818_24278;
var G__24290 = (i__23819_24279 + (1));
seq__23816_24276 = G__24287;
chunk__23817_24277 = G__24288;
count__23818_24278 = G__24289;
i__23819_24279 = G__24290;
continue;
} else {
var temp__5825__auto___24294__$2 = cljs.core.seq(seq__23816_24276);
if(temp__5825__auto___24294__$2){
var seq__23816_24295__$1 = temp__5825__auto___24294__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23816_24295__$1)){
var c__5694__auto___24296 = cljs.core.chunk_first(seq__23816_24295__$1);
var G__24297 = cljs.core.chunk_rest(seq__23816_24295__$1);
var G__24298 = c__5694__auto___24296;
var G__24299 = cljs.core.count(c__5694__auto___24296);
var G__24300 = (0);
seq__23816_24276 = G__24297;
chunk__23817_24277 = G__24298;
count__23818_24278 = G__24299;
i__23819_24279 = G__24300;
continue;
} else {
var map__23838_24301 = cljs.core.first(seq__23816_24295__$1);
var map__23838_24302__$1 = cljs.core.__destructure_map(map__23838_24301);
var gline_24303 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23838_24302__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24304 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23838_24302__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24305 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23838_24302__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24303], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23816_24276,chunk__23817_24277,count__23818_24278,i__23819_24279,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23838_24301,map__23838_24302__$1,gline_24303,gcol_24304,name_24305,seq__23816_24295__$1,temp__5825__auto___24294__$2,vec__23813_24273,column_24274,column_info_24275,seq__23673_24264__$1,temp__5825__auto___24263__$1,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24304], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24213,new cljs.core.Keyword(null,"col","col",-1959363084),column_24274,new cljs.core.Keyword(null,"name","name",1843675177),name_24305], null));
});})(seq__23816_24276,chunk__23817_24277,count__23818_24278,i__23819_24279,seq__23673_24216,chunk__23674_24217,count__23675_24218,i__23676_24219,seq__23404_24094,chunk__23405_24095,count__23406_24096,i__23407_24097,map__23838_24301,map__23838_24302__$1,gline_24303,gcol_24304,name_24305,seq__23816_24295__$1,temp__5825__auto___24294__$2,vec__23813_24273,column_24274,column_info_24275,seq__23673_24264__$1,temp__5825__auto___24263__$1,vec__23670_24212,line_24213,columns_24214,seq__23404_24205__$1,temp__5825__auto___24204,inverted))
,cljs.core.sorted_map()));


var G__24307 = cljs.core.next(seq__23816_24295__$1);
var G__24308 = null;
var G__24309 = (0);
var G__24310 = (0);
seq__23816_24276 = G__24307;
chunk__23817_24277 = G__24308;
count__23818_24278 = G__24309;
i__23819_24279 = G__24310;
continue;
}
} else {
}
}
break;
}


var G__24311 = cljs.core.next(seq__23673_24264__$1);
var G__24312 = null;
var G__24313 = (0);
var G__24314 = (0);
seq__23673_24216 = G__24311;
chunk__23674_24217 = G__24312;
count__23675_24218 = G__24313;
i__23676_24219 = G__24314;
continue;
}
} else {
}
}
break;
}


var G__24315 = cljs.core.next(seq__23404_24205__$1);
var G__24316 = null;
var G__24317 = (0);
var G__24318 = (0);
seq__23404_24094 = G__24315;
chunk__23405_24095 = G__24316;
count__23406_24096 = G__24317;
i__23407_24097 = G__24318;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
