goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23131){
var vec__23132 = p__23131;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23132,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23132,(1),null);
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
var vec__23143 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143,(4),null);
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
var vec__23157 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23157,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23157,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23157,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23157,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23157,(4),null);
var vec__23160 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23160,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23160,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23160,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23160,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23160,(4),null);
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
var map__23163 = segmap;
var map__23163__$1 = cljs.core.__destructure_map(map__23163);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23163__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23163__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23163__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23163__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23163__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__23170 = arguments.length;
switch (G__23170) {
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
var vec__23174 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24112 = cljs.core.next(segs__$1);
var G__24113 = nrelseg;
var G__24114 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24112;
relseg__$1 = G__24113;
result__$1 = G__24114;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23174,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23174,(1),null);
var G__24115 = (gline + (1));
var G__24116 = cljs.core.next(lines__$1);
var G__24117 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24118 = result__$1;
gline = G__24115;
lines__$1 = G__24116;
relseg = G__24117;
result = G__24118;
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
var map__23179 = segmap;
var map__23179__$1 = cljs.core.__destructure_map(map__23179);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23179__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23179__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23179__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23179__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23179__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23178_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23178_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23182 = arguments.length;
switch (G__23182) {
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
var vec__23187 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24133 = cljs.core.next(segs__$1);
var G__24134 = nrelseg;
var G__24135 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24133;
relseg__$1 = G__24134;
result__$1 = G__24135;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23187,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23187,(1),null);
var G__24136 = (gline + (1));
var G__24137 = cljs.core.next(lines__$1);
var G__24138 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24139 = result__$1;
gline = G__24136;
lines__$1 = G__24137;
relseg = G__24138;
result = G__24139;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23190){
var vec__23191 = p__23190;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23194){
var vec__23195 = p__23194;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23195,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23195,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23195,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23195,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23195,(4),null);
var seg = vec__23195;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23198){
var vec__23199 = p__23198;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23199,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23199,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23199,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23199,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23199,(4),null);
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
var seq__23206 = cljs.core.seq(infos);
var chunk__23207 = null;
var count__23208 = (0);
var i__23209 = (0);
while(true){
if((i__23209 < count__23208)){
var info = chunk__23207.cljs$core$IIndexed$_nth$arity$2(null,i__23209);
var segv_24141 = info__GT_segv(info,source_idx,line,col);
var gline_24142 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24143 = cljs.core.count(cljs.core.deref(lines));
if((gline_24142 > (lc_24143 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23206,chunk__23207,count__23208,i__23209,segv_24141,gline_24142,lc_24143,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24142 - (lc_24143 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24141], null));
});})(seq__23206,chunk__23207,count__23208,i__23209,segv_24141,gline_24142,lc_24143,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23206,chunk__23207,count__23208,i__23209,segv_24141,gline_24142,lc_24143,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24142], null),cljs.core.conj,segv_24141);
});})(seq__23206,chunk__23207,count__23208,i__23209,segv_24141,gline_24142,lc_24143,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24144 = seq__23206;
var G__24145 = chunk__23207;
var G__24146 = count__23208;
var G__24147 = (i__23209 + (1));
seq__23206 = G__24144;
chunk__23207 = G__24145;
count__23208 = G__24146;
i__23209 = G__24147;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23206);
if(temp__5825__auto__){
var seq__23206__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23206__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23206__$1);
var G__24149 = cljs.core.chunk_rest(seq__23206__$1);
var G__24150 = c__5694__auto__;
var G__24151 = cljs.core.count(c__5694__auto__);
var G__24152 = (0);
seq__23206 = G__24149;
chunk__23207 = G__24150;
count__23208 = G__24151;
i__23209 = G__24152;
continue;
} else {
var info = cljs.core.first(seq__23206__$1);
var segv_24154 = info__GT_segv(info,source_idx,line,col);
var gline_24155 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24156 = cljs.core.count(cljs.core.deref(lines));
if((gline_24155 > (lc_24156 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23206,chunk__23207,count__23208,i__23209,segv_24154,gline_24155,lc_24156,info,seq__23206__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24155 - (lc_24156 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24154], null));
});})(seq__23206,chunk__23207,count__23208,i__23209,segv_24154,gline_24155,lc_24156,info,seq__23206__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23206,chunk__23207,count__23208,i__23209,segv_24154,gline_24155,lc_24156,info,seq__23206__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24155], null),cljs.core.conj,segv_24154);
});})(seq__23206,chunk__23207,count__23208,i__23209,segv_24154,gline_24155,lc_24156,info,seq__23206__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24157 = cljs.core.next(seq__23206__$1);
var G__24158 = null;
var G__24159 = (0);
var G__24160 = (0);
seq__23206 = G__24157;
chunk__23207 = G__24158;
count__23208 = G__24159;
i__23209 = G__24160;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23214_24161 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23215_24162 = null;
var count__23216_24163 = (0);
var i__23217_24164 = (0);
while(true){
if((i__23217_24164 < count__23216_24163)){
var vec__23480_24166 = chunk__23215_24162.cljs$core$IIndexed$_nth$arity$2(null,i__23217_24164);
var source_idx_24167 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23480_24166,(0),null);
var vec__23483_24168 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23480_24166,(1),null);
var __24169 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23483_24168,(0),null);
var lines_24170__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23483_24168,(1),null);
var seq__23486_24171 = cljs.core.seq(lines_24170__$1);
var chunk__23487_24172 = null;
var count__23488_24173 = (0);
var i__23489_24174 = (0);
while(true){
if((i__23489_24174 < count__23488_24173)){
var vec__23537_24175 = chunk__23487_24172.cljs$core$IIndexed$_nth$arity$2(null,i__23489_24174);
var line_24176 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23537_24175,(0),null);
var cols_24177 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23537_24175,(1),null);
var seq__23540_24178 = cljs.core.seq(cols_24177);
var chunk__23541_24179 = null;
var count__23542_24180 = (0);
var i__23543_24181 = (0);
while(true){
if((i__23543_24181 < count__23542_24180)){
var vec__23552_24182 = chunk__23541_24179.cljs$core$IIndexed$_nth$arity$2(null,i__23543_24181);
var col_24183 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23552_24182,(0),null);
var infos_24184 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23552_24182,(1),null);
encode_cols(infos_24184,source_idx_24167,line_24176,col_24183);


var G__24185 = seq__23540_24178;
var G__24186 = chunk__23541_24179;
var G__24187 = count__23542_24180;
var G__24188 = (i__23543_24181 + (1));
seq__23540_24178 = G__24185;
chunk__23541_24179 = G__24186;
count__23542_24180 = G__24187;
i__23543_24181 = G__24188;
continue;
} else {
var temp__5825__auto___24189 = cljs.core.seq(seq__23540_24178);
if(temp__5825__auto___24189){
var seq__23540_24190__$1 = temp__5825__auto___24189;
if(cljs.core.chunked_seq_QMARK_(seq__23540_24190__$1)){
var c__5694__auto___24191 = cljs.core.chunk_first(seq__23540_24190__$1);
var G__24192 = cljs.core.chunk_rest(seq__23540_24190__$1);
var G__24193 = c__5694__auto___24191;
var G__24194 = cljs.core.count(c__5694__auto___24191);
var G__24195 = (0);
seq__23540_24178 = G__24192;
chunk__23541_24179 = G__24193;
count__23542_24180 = G__24194;
i__23543_24181 = G__24195;
continue;
} else {
var vec__23555_24196 = cljs.core.first(seq__23540_24190__$1);
var col_24197 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23555_24196,(0),null);
var infos_24198 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23555_24196,(1),null);
encode_cols(infos_24198,source_idx_24167,line_24176,col_24197);


var G__24199 = cljs.core.next(seq__23540_24190__$1);
var G__24200 = null;
var G__24201 = (0);
var G__24202 = (0);
seq__23540_24178 = G__24199;
chunk__23541_24179 = G__24200;
count__23542_24180 = G__24201;
i__23543_24181 = G__24202;
continue;
}
} else {
}
}
break;
}


var G__24203 = seq__23486_24171;
var G__24204 = chunk__23487_24172;
var G__24205 = count__23488_24173;
var G__24206 = (i__23489_24174 + (1));
seq__23486_24171 = G__24203;
chunk__23487_24172 = G__24204;
count__23488_24173 = G__24205;
i__23489_24174 = G__24206;
continue;
} else {
var temp__5825__auto___24207 = cljs.core.seq(seq__23486_24171);
if(temp__5825__auto___24207){
var seq__23486_24208__$1 = temp__5825__auto___24207;
if(cljs.core.chunked_seq_QMARK_(seq__23486_24208__$1)){
var c__5694__auto___24209 = cljs.core.chunk_first(seq__23486_24208__$1);
var G__24210 = cljs.core.chunk_rest(seq__23486_24208__$1);
var G__24211 = c__5694__auto___24209;
var G__24212 = cljs.core.count(c__5694__auto___24209);
var G__24213 = (0);
seq__23486_24171 = G__24210;
chunk__23487_24172 = G__24211;
count__23488_24173 = G__24212;
i__23489_24174 = G__24213;
continue;
} else {
var vec__23558_24216 = cljs.core.first(seq__23486_24208__$1);
var line_24217 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23558_24216,(0),null);
var cols_24218 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23558_24216,(1),null);
var seq__23561_24219 = cljs.core.seq(cols_24218);
var chunk__23562_24220 = null;
var count__23563_24221 = (0);
var i__23564_24222 = (0);
while(true){
if((i__23564_24222 < count__23563_24221)){
var vec__23571_24223 = chunk__23562_24220.cljs$core$IIndexed$_nth$arity$2(null,i__23564_24222);
var col_24224 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23571_24223,(0),null);
var infos_24225 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23571_24223,(1),null);
encode_cols(infos_24225,source_idx_24167,line_24217,col_24224);


var G__24226 = seq__23561_24219;
var G__24227 = chunk__23562_24220;
var G__24228 = count__23563_24221;
var G__24229 = (i__23564_24222 + (1));
seq__23561_24219 = G__24226;
chunk__23562_24220 = G__24227;
count__23563_24221 = G__24228;
i__23564_24222 = G__24229;
continue;
} else {
var temp__5825__auto___24232__$1 = cljs.core.seq(seq__23561_24219);
if(temp__5825__auto___24232__$1){
var seq__23561_24233__$1 = temp__5825__auto___24232__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23561_24233__$1)){
var c__5694__auto___24234 = cljs.core.chunk_first(seq__23561_24233__$1);
var G__24235 = cljs.core.chunk_rest(seq__23561_24233__$1);
var G__24236 = c__5694__auto___24234;
var G__24237 = cljs.core.count(c__5694__auto___24234);
var G__24238 = (0);
seq__23561_24219 = G__24235;
chunk__23562_24220 = G__24236;
count__23563_24221 = G__24237;
i__23564_24222 = G__24238;
continue;
} else {
var vec__23576_24239 = cljs.core.first(seq__23561_24233__$1);
var col_24240 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23576_24239,(0),null);
var infos_24241 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23576_24239,(1),null);
encode_cols(infos_24241,source_idx_24167,line_24217,col_24240);


var G__24242 = cljs.core.next(seq__23561_24233__$1);
var G__24243 = null;
var G__24244 = (0);
var G__24245 = (0);
seq__23561_24219 = G__24242;
chunk__23562_24220 = G__24243;
count__23563_24221 = G__24244;
i__23564_24222 = G__24245;
continue;
}
} else {
}
}
break;
}


var G__24246 = cljs.core.next(seq__23486_24208__$1);
var G__24247 = null;
var G__24248 = (0);
var G__24249 = (0);
seq__23486_24171 = G__24246;
chunk__23487_24172 = G__24247;
count__23488_24173 = G__24248;
i__23489_24174 = G__24249;
continue;
}
} else {
}
}
break;
}


var G__24250 = seq__23214_24161;
var G__24251 = chunk__23215_24162;
var G__24252 = count__23216_24163;
var G__24253 = (i__23217_24164 + (1));
seq__23214_24161 = G__24250;
chunk__23215_24162 = G__24251;
count__23216_24163 = G__24252;
i__23217_24164 = G__24253;
continue;
} else {
var temp__5825__auto___24255 = cljs.core.seq(seq__23214_24161);
if(temp__5825__auto___24255){
var seq__23214_24258__$1 = temp__5825__auto___24255;
if(cljs.core.chunked_seq_QMARK_(seq__23214_24258__$1)){
var c__5694__auto___24259 = cljs.core.chunk_first(seq__23214_24258__$1);
var G__24261 = cljs.core.chunk_rest(seq__23214_24258__$1);
var G__24262 = c__5694__auto___24259;
var G__24263 = cljs.core.count(c__5694__auto___24259);
var G__24264 = (0);
seq__23214_24161 = G__24261;
chunk__23215_24162 = G__24262;
count__23216_24163 = G__24263;
i__23217_24164 = G__24264;
continue;
} else {
var vec__23579_24265 = cljs.core.first(seq__23214_24258__$1);
var source_idx_24266 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23579_24265,(0),null);
var vec__23582_24267 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23579_24265,(1),null);
var __24268 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23582_24267,(0),null);
var lines_24269__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23582_24267,(1),null);
var seq__23588_24270 = cljs.core.seq(lines_24269__$1);
var chunk__23589_24271 = null;
var count__23590_24272 = (0);
var i__23591_24273 = (0);
while(true){
if((i__23591_24273 < count__23590_24272)){
var vec__23643_24274 = chunk__23589_24271.cljs$core$IIndexed$_nth$arity$2(null,i__23591_24273);
var line_24275 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23643_24274,(0),null);
var cols_24276 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23643_24274,(1),null);
var seq__23646_24279 = cljs.core.seq(cols_24276);
var chunk__23647_24280 = null;
var count__23648_24281 = (0);
var i__23649_24282 = (0);
while(true){
if((i__23649_24282 < count__23648_24281)){
var vec__23665_24284 = chunk__23647_24280.cljs$core$IIndexed$_nth$arity$2(null,i__23649_24282);
var col_24285 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23665_24284,(0),null);
var infos_24286 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23665_24284,(1),null);
encode_cols(infos_24286,source_idx_24266,line_24275,col_24285);


var G__24287 = seq__23646_24279;
var G__24288 = chunk__23647_24280;
var G__24289 = count__23648_24281;
var G__24290 = (i__23649_24282 + (1));
seq__23646_24279 = G__24287;
chunk__23647_24280 = G__24288;
count__23648_24281 = G__24289;
i__23649_24282 = G__24290;
continue;
} else {
var temp__5825__auto___24291__$1 = cljs.core.seq(seq__23646_24279);
if(temp__5825__auto___24291__$1){
var seq__23646_24292__$1 = temp__5825__auto___24291__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23646_24292__$1)){
var c__5694__auto___24293 = cljs.core.chunk_first(seq__23646_24292__$1);
var G__24294 = cljs.core.chunk_rest(seq__23646_24292__$1);
var G__24295 = c__5694__auto___24293;
var G__24296 = cljs.core.count(c__5694__auto___24293);
var G__24297 = (0);
seq__23646_24279 = G__24294;
chunk__23647_24280 = G__24295;
count__23648_24281 = G__24296;
i__23649_24282 = G__24297;
continue;
} else {
var vec__23668_24300 = cljs.core.first(seq__23646_24292__$1);
var col_24301 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23668_24300,(0),null);
var infos_24302 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23668_24300,(1),null);
encode_cols(infos_24302,source_idx_24266,line_24275,col_24301);


var G__24304 = cljs.core.next(seq__23646_24292__$1);
var G__24305 = null;
var G__24306 = (0);
var G__24307 = (0);
seq__23646_24279 = G__24304;
chunk__23647_24280 = G__24305;
count__23648_24281 = G__24306;
i__23649_24282 = G__24307;
continue;
}
} else {
}
}
break;
}


var G__24308 = seq__23588_24270;
var G__24309 = chunk__23589_24271;
var G__24310 = count__23590_24272;
var G__24311 = (i__23591_24273 + (1));
seq__23588_24270 = G__24308;
chunk__23589_24271 = G__24309;
count__23590_24272 = G__24310;
i__23591_24273 = G__24311;
continue;
} else {
var temp__5825__auto___24312__$1 = cljs.core.seq(seq__23588_24270);
if(temp__5825__auto___24312__$1){
var seq__23588_24313__$1 = temp__5825__auto___24312__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23588_24313__$1)){
var c__5694__auto___24314 = cljs.core.chunk_first(seq__23588_24313__$1);
var G__24315 = cljs.core.chunk_rest(seq__23588_24313__$1);
var G__24316 = c__5694__auto___24314;
var G__24317 = cljs.core.count(c__5694__auto___24314);
var G__24318 = (0);
seq__23588_24270 = G__24315;
chunk__23589_24271 = G__24316;
count__23590_24272 = G__24317;
i__23591_24273 = G__24318;
continue;
} else {
var vec__23671_24319 = cljs.core.first(seq__23588_24313__$1);
var line_24320 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23671_24319,(0),null);
var cols_24321 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23671_24319,(1),null);
var seq__23674_24322 = cljs.core.seq(cols_24321);
var chunk__23675_24324 = null;
var count__23676_24325 = (0);
var i__23677_24326 = (0);
while(true){
if((i__23677_24326 < count__23676_24325)){
var vec__23684_24327 = chunk__23675_24324.cljs$core$IIndexed$_nth$arity$2(null,i__23677_24326);
var col_24328 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23684_24327,(0),null);
var infos_24329 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23684_24327,(1),null);
encode_cols(infos_24329,source_idx_24266,line_24320,col_24328);


var G__24330 = seq__23674_24322;
var G__24331 = chunk__23675_24324;
var G__24332 = count__23676_24325;
var G__24333 = (i__23677_24326 + (1));
seq__23674_24322 = G__24330;
chunk__23675_24324 = G__24331;
count__23676_24325 = G__24332;
i__23677_24326 = G__24333;
continue;
} else {
var temp__5825__auto___24334__$2 = cljs.core.seq(seq__23674_24322);
if(temp__5825__auto___24334__$2){
var seq__23674_24335__$1 = temp__5825__auto___24334__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23674_24335__$1)){
var c__5694__auto___24336 = cljs.core.chunk_first(seq__23674_24335__$1);
var G__24337 = cljs.core.chunk_rest(seq__23674_24335__$1);
var G__24338 = c__5694__auto___24336;
var G__24339 = cljs.core.count(c__5694__auto___24336);
var G__24340 = (0);
seq__23674_24322 = G__24337;
chunk__23675_24324 = G__24338;
count__23676_24325 = G__24339;
i__23677_24326 = G__24340;
continue;
} else {
var vec__23693_24341 = cljs.core.first(seq__23674_24335__$1);
var col_24342 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23693_24341,(0),null);
var infos_24343 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23693_24341,(1),null);
encode_cols(infos_24343,source_idx_24266,line_24320,col_24342);


var G__24344 = cljs.core.next(seq__23674_24335__$1);
var G__24345 = null;
var G__24346 = (0);
var G__24347 = (0);
seq__23674_24322 = G__24344;
chunk__23675_24324 = G__24345;
count__23676_24325 = G__24346;
i__23677_24326 = G__24347;
continue;
}
} else {
}
}
break;
}


var G__24348 = cljs.core.next(seq__23588_24313__$1);
var G__24349 = null;
var G__24350 = (0);
var G__24351 = (0);
seq__23588_24270 = G__24348;
chunk__23589_24271 = G__24349;
count__23590_24272 = G__24350;
i__23591_24273 = G__24351;
continue;
}
} else {
}
}
break;
}


var G__24352 = cljs.core.next(seq__23214_24258__$1);
var G__24353 = null;
var G__24354 = (0);
var G__24355 = (0);
seq__23214_24161 = G__24352;
chunk__23215_24162 = G__24353;
count__23216_24163 = G__24354;
i__23217_24164 = G__24355;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23696 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23202_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23202_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23203_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23203_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23204_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23204_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23697 = G__23696;
cljs.source_map.goog$module$goog$object.set(G__23697,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23697;
} else {
return G__23696;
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
var vec__23699 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23699,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23699,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23702 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23702,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23702,(1),null);
var G__24357 = cljs.core.next(col_map_seq);
var G__24358 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23702,col,infos,vec__23699,line,col_map){
return (function (v,p__23705){
var map__23706 = p__23705;
var map__23706__$1 = cljs.core.__destructure_map(map__23706);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23706__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23706__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23702,col,infos,vec__23699,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24357;
new_cols = G__24358;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24360 = cljs.core.next(line_map_seq);
var G__24361 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24360;
new_lines = G__24361;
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
var seq__23707_24363 = cljs.core.seq(reverse_map);
var chunk__23708_24364 = null;
var count__23709_24365 = (0);
var i__23710_24366 = (0);
while(true){
if((i__23710_24366 < count__23709_24365)){
var vec__23884_24367 = chunk__23708_24364.cljs$core$IIndexed$_nth$arity$2(null,i__23710_24366);
var line_24368 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23884_24367,(0),null);
var columns_24369 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23884_24367,(1),null);
var seq__23887_24370 = cljs.core.seq(columns_24369);
var chunk__23888_24371 = null;
var count__23889_24372 = (0);
var i__23890_24373 = (0);
while(true){
if((i__23890_24373 < count__23889_24372)){
var vec__23929_24374 = chunk__23888_24371.cljs$core$IIndexed$_nth$arity$2(null,i__23890_24373);
var column_24375 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23929_24374,(0),null);
var column_info_24376 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23929_24374,(1),null);
var seq__23932_24379 = cljs.core.seq(column_info_24376);
var chunk__23933_24380 = null;
var count__23934_24381 = (0);
var i__23935_24382 = (0);
while(true){
if((i__23935_24382 < count__23934_24381)){
var map__23940_24383 = chunk__23933_24380.cljs$core$IIndexed$_nth$arity$2(null,i__23935_24382);
var map__23940_24384__$1 = cljs.core.__destructure_map(map__23940_24383);
var gline_24385 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23940_24384__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24386 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23940_24384__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24387 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23940_24384__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24385], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23932_24379,chunk__23933_24380,count__23934_24381,i__23935_24382,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23940_24383,map__23940_24384__$1,gline_24385,gcol_24386,name_24387,vec__23929_24374,column_24375,column_info_24376,vec__23884_24367,line_24368,columns_24369,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24386], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24368,new cljs.core.Keyword(null,"col","col",-1959363084),column_24375,new cljs.core.Keyword(null,"name","name",1843675177),name_24387], null));
});})(seq__23932_24379,chunk__23933_24380,count__23934_24381,i__23935_24382,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23940_24383,map__23940_24384__$1,gline_24385,gcol_24386,name_24387,vec__23929_24374,column_24375,column_info_24376,vec__23884_24367,line_24368,columns_24369,inverted))
,cljs.core.sorted_map()));


var G__24394 = seq__23932_24379;
var G__24395 = chunk__23933_24380;
var G__24396 = count__23934_24381;
var G__24397 = (i__23935_24382 + (1));
seq__23932_24379 = G__24394;
chunk__23933_24380 = G__24395;
count__23934_24381 = G__24396;
i__23935_24382 = G__24397;
continue;
} else {
var temp__5825__auto___24400 = cljs.core.seq(seq__23932_24379);
if(temp__5825__auto___24400){
var seq__23932_24401__$1 = temp__5825__auto___24400;
if(cljs.core.chunked_seq_QMARK_(seq__23932_24401__$1)){
var c__5694__auto___24403 = cljs.core.chunk_first(seq__23932_24401__$1);
var G__24404 = cljs.core.chunk_rest(seq__23932_24401__$1);
var G__24405 = c__5694__auto___24403;
var G__24406 = cljs.core.count(c__5694__auto___24403);
var G__24407 = (0);
seq__23932_24379 = G__24404;
chunk__23933_24380 = G__24405;
count__23934_24381 = G__24406;
i__23935_24382 = G__24407;
continue;
} else {
var map__23953_24408 = cljs.core.first(seq__23932_24401__$1);
var map__23953_24409__$1 = cljs.core.__destructure_map(map__23953_24408);
var gline_24410 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23953_24409__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24411 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23953_24409__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24412 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23953_24409__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24410], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23932_24379,chunk__23933_24380,count__23934_24381,i__23935_24382,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23953_24408,map__23953_24409__$1,gline_24410,gcol_24411,name_24412,seq__23932_24401__$1,temp__5825__auto___24400,vec__23929_24374,column_24375,column_info_24376,vec__23884_24367,line_24368,columns_24369,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24411], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24368,new cljs.core.Keyword(null,"col","col",-1959363084),column_24375,new cljs.core.Keyword(null,"name","name",1843675177),name_24412], null));
});})(seq__23932_24379,chunk__23933_24380,count__23934_24381,i__23935_24382,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23953_24408,map__23953_24409__$1,gline_24410,gcol_24411,name_24412,seq__23932_24401__$1,temp__5825__auto___24400,vec__23929_24374,column_24375,column_info_24376,vec__23884_24367,line_24368,columns_24369,inverted))
,cljs.core.sorted_map()));


var G__24413 = cljs.core.next(seq__23932_24401__$1);
var G__24414 = null;
var G__24415 = (0);
var G__24416 = (0);
seq__23932_24379 = G__24413;
chunk__23933_24380 = G__24414;
count__23934_24381 = G__24415;
i__23935_24382 = G__24416;
continue;
}
} else {
}
}
break;
}


var G__24417 = seq__23887_24370;
var G__24418 = chunk__23888_24371;
var G__24419 = count__23889_24372;
var G__24420 = (i__23890_24373 + (1));
seq__23887_24370 = G__24417;
chunk__23888_24371 = G__24418;
count__23889_24372 = G__24419;
i__23890_24373 = G__24420;
continue;
} else {
var temp__5825__auto___24422 = cljs.core.seq(seq__23887_24370);
if(temp__5825__auto___24422){
var seq__23887_24423__$1 = temp__5825__auto___24422;
if(cljs.core.chunked_seq_QMARK_(seq__23887_24423__$1)){
var c__5694__auto___24424 = cljs.core.chunk_first(seq__23887_24423__$1);
var G__24425 = cljs.core.chunk_rest(seq__23887_24423__$1);
var G__24426 = c__5694__auto___24424;
var G__24427 = cljs.core.count(c__5694__auto___24424);
var G__24428 = (0);
seq__23887_24370 = G__24425;
chunk__23888_24371 = G__24426;
count__23889_24372 = G__24427;
i__23890_24373 = G__24428;
continue;
} else {
var vec__23955_24429 = cljs.core.first(seq__23887_24423__$1);
var column_24430 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23955_24429,(0),null);
var column_info_24431 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23955_24429,(1),null);
var seq__23959_24432 = cljs.core.seq(column_info_24431);
var chunk__23960_24433 = null;
var count__23961_24434 = (0);
var i__23962_24435 = (0);
while(true){
if((i__23962_24435 < count__23961_24434)){
var map__23969_24437 = chunk__23960_24433.cljs$core$IIndexed$_nth$arity$2(null,i__23962_24435);
var map__23969_24438__$1 = cljs.core.__destructure_map(map__23969_24437);
var gline_24439 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23969_24438__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24440 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23969_24438__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24441 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23969_24438__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24439], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23959_24432,chunk__23960_24433,count__23961_24434,i__23962_24435,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23969_24437,map__23969_24438__$1,gline_24439,gcol_24440,name_24441,vec__23955_24429,column_24430,column_info_24431,seq__23887_24423__$1,temp__5825__auto___24422,vec__23884_24367,line_24368,columns_24369,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24440], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24368,new cljs.core.Keyword(null,"col","col",-1959363084),column_24430,new cljs.core.Keyword(null,"name","name",1843675177),name_24441], null));
});})(seq__23959_24432,chunk__23960_24433,count__23961_24434,i__23962_24435,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23969_24437,map__23969_24438__$1,gline_24439,gcol_24440,name_24441,vec__23955_24429,column_24430,column_info_24431,seq__23887_24423__$1,temp__5825__auto___24422,vec__23884_24367,line_24368,columns_24369,inverted))
,cljs.core.sorted_map()));


var G__24445 = seq__23959_24432;
var G__24446 = chunk__23960_24433;
var G__24447 = count__23961_24434;
var G__24448 = (i__23962_24435 + (1));
seq__23959_24432 = G__24445;
chunk__23960_24433 = G__24446;
count__23961_24434 = G__24447;
i__23962_24435 = G__24448;
continue;
} else {
var temp__5825__auto___24449__$1 = cljs.core.seq(seq__23959_24432);
if(temp__5825__auto___24449__$1){
var seq__23959_24450__$1 = temp__5825__auto___24449__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23959_24450__$1)){
var c__5694__auto___24451 = cljs.core.chunk_first(seq__23959_24450__$1);
var G__24452 = cljs.core.chunk_rest(seq__23959_24450__$1);
var G__24453 = c__5694__auto___24451;
var G__24454 = cljs.core.count(c__5694__auto___24451);
var G__24455 = (0);
seq__23959_24432 = G__24452;
chunk__23960_24433 = G__24453;
count__23961_24434 = G__24454;
i__23962_24435 = G__24455;
continue;
} else {
var map__23971_24456 = cljs.core.first(seq__23959_24450__$1);
var map__23971_24457__$1 = cljs.core.__destructure_map(map__23971_24456);
var gline_24458 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23971_24457__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24459 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23971_24457__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24460 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23971_24457__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24458], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23959_24432,chunk__23960_24433,count__23961_24434,i__23962_24435,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23971_24456,map__23971_24457__$1,gline_24458,gcol_24459,name_24460,seq__23959_24450__$1,temp__5825__auto___24449__$1,vec__23955_24429,column_24430,column_info_24431,seq__23887_24423__$1,temp__5825__auto___24422,vec__23884_24367,line_24368,columns_24369,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24459], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24368,new cljs.core.Keyword(null,"col","col",-1959363084),column_24430,new cljs.core.Keyword(null,"name","name",1843675177),name_24460], null));
});})(seq__23959_24432,chunk__23960_24433,count__23961_24434,i__23962_24435,seq__23887_24370,chunk__23888_24371,count__23889_24372,i__23890_24373,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__23971_24456,map__23971_24457__$1,gline_24458,gcol_24459,name_24460,seq__23959_24450__$1,temp__5825__auto___24449__$1,vec__23955_24429,column_24430,column_info_24431,seq__23887_24423__$1,temp__5825__auto___24422,vec__23884_24367,line_24368,columns_24369,inverted))
,cljs.core.sorted_map()));


var G__24464 = cljs.core.next(seq__23959_24450__$1);
var G__24465 = null;
var G__24466 = (0);
var G__24467 = (0);
seq__23959_24432 = G__24464;
chunk__23960_24433 = G__24465;
count__23961_24434 = G__24466;
i__23962_24435 = G__24467;
continue;
}
} else {
}
}
break;
}


var G__24468 = cljs.core.next(seq__23887_24423__$1);
var G__24469 = null;
var G__24470 = (0);
var G__24471 = (0);
seq__23887_24370 = G__24468;
chunk__23888_24371 = G__24469;
count__23889_24372 = G__24470;
i__23890_24373 = G__24471;
continue;
}
} else {
}
}
break;
}


var G__24472 = seq__23707_24363;
var G__24473 = chunk__23708_24364;
var G__24474 = count__23709_24365;
var G__24475 = (i__23710_24366 + (1));
seq__23707_24363 = G__24472;
chunk__23708_24364 = G__24473;
count__23709_24365 = G__24474;
i__23710_24366 = G__24475;
continue;
} else {
var temp__5825__auto___24477 = cljs.core.seq(seq__23707_24363);
if(temp__5825__auto___24477){
var seq__23707_24478__$1 = temp__5825__auto___24477;
if(cljs.core.chunked_seq_QMARK_(seq__23707_24478__$1)){
var c__5694__auto___24479 = cljs.core.chunk_first(seq__23707_24478__$1);
var G__24480 = cljs.core.chunk_rest(seq__23707_24478__$1);
var G__24481 = c__5694__auto___24479;
var G__24482 = cljs.core.count(c__5694__auto___24479);
var G__24483 = (0);
seq__23707_24363 = G__24480;
chunk__23708_24364 = G__24481;
count__23709_24365 = G__24482;
i__23710_24366 = G__24483;
continue;
} else {
var vec__23975_24484 = cljs.core.first(seq__23707_24478__$1);
var line_24485 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23975_24484,(0),null);
var columns_24486 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23975_24484,(1),null);
var seq__23978_24487 = cljs.core.seq(columns_24486);
var chunk__23979_24488 = null;
var count__23980_24489 = (0);
var i__23981_24490 = (0);
while(true){
if((i__23981_24490 < count__23980_24489)){
var vec__24040_24491 = chunk__23979_24488.cljs$core$IIndexed$_nth$arity$2(null,i__23981_24490);
var column_24492 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24040_24491,(0),null);
var column_info_24493 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24040_24491,(1),null);
var seq__24043_24494 = cljs.core.seq(column_info_24493);
var chunk__24044_24495 = null;
var count__24045_24496 = (0);
var i__24046_24497 = (0);
while(true){
if((i__24046_24497 < count__24045_24496)){
var map__24052_24498 = chunk__24044_24495.cljs$core$IIndexed$_nth$arity$2(null,i__24046_24497);
var map__24052_24499__$1 = cljs.core.__destructure_map(map__24052_24498);
var gline_24500 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24052_24499__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24501 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24052_24499__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24502 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24052_24499__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24500], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24043_24494,chunk__24044_24495,count__24045_24496,i__24046_24497,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24052_24498,map__24052_24499__$1,gline_24500,gcol_24501,name_24502,vec__24040_24491,column_24492,column_info_24493,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24501], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24485,new cljs.core.Keyword(null,"col","col",-1959363084),column_24492,new cljs.core.Keyword(null,"name","name",1843675177),name_24502], null));
});})(seq__24043_24494,chunk__24044_24495,count__24045_24496,i__24046_24497,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24052_24498,map__24052_24499__$1,gline_24500,gcol_24501,name_24502,vec__24040_24491,column_24492,column_info_24493,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted))
,cljs.core.sorted_map()));


var G__24503 = seq__24043_24494;
var G__24504 = chunk__24044_24495;
var G__24505 = count__24045_24496;
var G__24506 = (i__24046_24497 + (1));
seq__24043_24494 = G__24503;
chunk__24044_24495 = G__24504;
count__24045_24496 = G__24505;
i__24046_24497 = G__24506;
continue;
} else {
var temp__5825__auto___24507__$1 = cljs.core.seq(seq__24043_24494);
if(temp__5825__auto___24507__$1){
var seq__24043_24508__$1 = temp__5825__auto___24507__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24043_24508__$1)){
var c__5694__auto___24509 = cljs.core.chunk_first(seq__24043_24508__$1);
var G__24510 = cljs.core.chunk_rest(seq__24043_24508__$1);
var G__24511 = c__5694__auto___24509;
var G__24512 = cljs.core.count(c__5694__auto___24509);
var G__24513 = (0);
seq__24043_24494 = G__24510;
chunk__24044_24495 = G__24511;
count__24045_24496 = G__24512;
i__24046_24497 = G__24513;
continue;
} else {
var map__24054_24514 = cljs.core.first(seq__24043_24508__$1);
var map__24054_24515__$1 = cljs.core.__destructure_map(map__24054_24514);
var gline_24516 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24054_24515__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24517 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24054_24515__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24518 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24054_24515__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24516], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24043_24494,chunk__24044_24495,count__24045_24496,i__24046_24497,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24054_24514,map__24054_24515__$1,gline_24516,gcol_24517,name_24518,seq__24043_24508__$1,temp__5825__auto___24507__$1,vec__24040_24491,column_24492,column_info_24493,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24517], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24485,new cljs.core.Keyword(null,"col","col",-1959363084),column_24492,new cljs.core.Keyword(null,"name","name",1843675177),name_24518], null));
});})(seq__24043_24494,chunk__24044_24495,count__24045_24496,i__24046_24497,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24054_24514,map__24054_24515__$1,gline_24516,gcol_24517,name_24518,seq__24043_24508__$1,temp__5825__auto___24507__$1,vec__24040_24491,column_24492,column_info_24493,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted))
,cljs.core.sorted_map()));


var G__24519 = cljs.core.next(seq__24043_24508__$1);
var G__24520 = null;
var G__24521 = (0);
var G__24522 = (0);
seq__24043_24494 = G__24519;
chunk__24044_24495 = G__24520;
count__24045_24496 = G__24521;
i__24046_24497 = G__24522;
continue;
}
} else {
}
}
break;
}


var G__24523 = seq__23978_24487;
var G__24524 = chunk__23979_24488;
var G__24525 = count__23980_24489;
var G__24526 = (i__23981_24490 + (1));
seq__23978_24487 = G__24523;
chunk__23979_24488 = G__24524;
count__23980_24489 = G__24525;
i__23981_24490 = G__24526;
continue;
} else {
var temp__5825__auto___24527__$1 = cljs.core.seq(seq__23978_24487);
if(temp__5825__auto___24527__$1){
var seq__23978_24528__$1 = temp__5825__auto___24527__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23978_24528__$1)){
var c__5694__auto___24529 = cljs.core.chunk_first(seq__23978_24528__$1);
var G__24530 = cljs.core.chunk_rest(seq__23978_24528__$1);
var G__24531 = c__5694__auto___24529;
var G__24532 = cljs.core.count(c__5694__auto___24529);
var G__24533 = (0);
seq__23978_24487 = G__24530;
chunk__23979_24488 = G__24531;
count__23980_24489 = G__24532;
i__23981_24490 = G__24533;
continue;
} else {
var vec__24065_24534 = cljs.core.first(seq__23978_24528__$1);
var column_24535 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24065_24534,(0),null);
var column_info_24536 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24065_24534,(1),null);
var seq__24068_24537 = cljs.core.seq(column_info_24536);
var chunk__24069_24538 = null;
var count__24070_24539 = (0);
var i__24071_24540 = (0);
while(true){
if((i__24071_24540 < count__24070_24539)){
var map__24076_24541 = chunk__24069_24538.cljs$core$IIndexed$_nth$arity$2(null,i__24071_24540);
var map__24076_24542__$1 = cljs.core.__destructure_map(map__24076_24541);
var gline_24543 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24076_24542__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24544 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24076_24542__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24545 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24076_24542__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24543], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24068_24537,chunk__24069_24538,count__24070_24539,i__24071_24540,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24076_24541,map__24076_24542__$1,gline_24543,gcol_24544,name_24545,vec__24065_24534,column_24535,column_info_24536,seq__23978_24528__$1,temp__5825__auto___24527__$1,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24544], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24485,new cljs.core.Keyword(null,"col","col",-1959363084),column_24535,new cljs.core.Keyword(null,"name","name",1843675177),name_24545], null));
});})(seq__24068_24537,chunk__24069_24538,count__24070_24539,i__24071_24540,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24076_24541,map__24076_24542__$1,gline_24543,gcol_24544,name_24545,vec__24065_24534,column_24535,column_info_24536,seq__23978_24528__$1,temp__5825__auto___24527__$1,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted))
,cljs.core.sorted_map()));


var G__24547 = seq__24068_24537;
var G__24548 = chunk__24069_24538;
var G__24549 = count__24070_24539;
var G__24550 = (i__24071_24540 + (1));
seq__24068_24537 = G__24547;
chunk__24069_24538 = G__24548;
count__24070_24539 = G__24549;
i__24071_24540 = G__24550;
continue;
} else {
var temp__5825__auto___24551__$2 = cljs.core.seq(seq__24068_24537);
if(temp__5825__auto___24551__$2){
var seq__24068_24552__$1 = temp__5825__auto___24551__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24068_24552__$1)){
var c__5694__auto___24553 = cljs.core.chunk_first(seq__24068_24552__$1);
var G__24554 = cljs.core.chunk_rest(seq__24068_24552__$1);
var G__24555 = c__5694__auto___24553;
var G__24556 = cljs.core.count(c__5694__auto___24553);
var G__24557 = (0);
seq__24068_24537 = G__24554;
chunk__24069_24538 = G__24555;
count__24070_24539 = G__24556;
i__24071_24540 = G__24557;
continue;
} else {
var map__24079_24558 = cljs.core.first(seq__24068_24552__$1);
var map__24079_24559__$1 = cljs.core.__destructure_map(map__24079_24558);
var gline_24560 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24079_24559__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24561 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24079_24559__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24562 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24079_24559__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24560], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24068_24537,chunk__24069_24538,count__24070_24539,i__24071_24540,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24079_24558,map__24079_24559__$1,gline_24560,gcol_24561,name_24562,seq__24068_24552__$1,temp__5825__auto___24551__$2,vec__24065_24534,column_24535,column_info_24536,seq__23978_24528__$1,temp__5825__auto___24527__$1,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24561], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24485,new cljs.core.Keyword(null,"col","col",-1959363084),column_24535,new cljs.core.Keyword(null,"name","name",1843675177),name_24562], null));
});})(seq__24068_24537,chunk__24069_24538,count__24070_24539,i__24071_24540,seq__23978_24487,chunk__23979_24488,count__23980_24489,i__23981_24490,seq__23707_24363,chunk__23708_24364,count__23709_24365,i__23710_24366,map__24079_24558,map__24079_24559__$1,gline_24560,gcol_24561,name_24562,seq__24068_24552__$1,temp__5825__auto___24551__$2,vec__24065_24534,column_24535,column_info_24536,seq__23978_24528__$1,temp__5825__auto___24527__$1,vec__23975_24484,line_24485,columns_24486,seq__23707_24478__$1,temp__5825__auto___24477,inverted))
,cljs.core.sorted_map()));


var G__24567 = cljs.core.next(seq__24068_24552__$1);
var G__24568 = null;
var G__24569 = (0);
var G__24570 = (0);
seq__24068_24537 = G__24567;
chunk__24069_24538 = G__24568;
count__24070_24539 = G__24569;
i__24071_24540 = G__24570;
continue;
}
} else {
}
}
break;
}


var G__24571 = cljs.core.next(seq__23978_24528__$1);
var G__24572 = null;
var G__24573 = (0);
var G__24574 = (0);
seq__23978_24487 = G__24571;
chunk__23979_24488 = G__24572;
count__23980_24489 = G__24573;
i__23981_24490 = G__24574;
continue;
}
} else {
}
}
break;
}


var G__24575 = cljs.core.next(seq__23707_24478__$1);
var G__24576 = null;
var G__24577 = (0);
var G__24578 = (0);
seq__23707_24363 = G__24575;
chunk__23708_24364 = G__24576;
count__23709_24365 = G__24577;
i__23710_24366 = G__24578;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
