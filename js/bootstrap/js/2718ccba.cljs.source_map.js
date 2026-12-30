goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22922){
var vec__22923 = p__22922;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22923,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22923,(1),null);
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
var vec__22929 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22929,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22929,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22929,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22929,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22929,(4),null);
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
var vec__22936 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22936,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22936,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22936,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22936,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22936,(4),null);
var vec__22939 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22939,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22939,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22939,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22939,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22939,(4),null);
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
var map__22942 = segmap;
var map__22942__$1 = cljs.core.__destructure_map(map__22942);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22942__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22942__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22942__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22942__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22942__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22950 = arguments.length;
switch (G__22950) {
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
var vec__22958 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24146 = cljs.core.next(segs__$1);
var G__24147 = nrelseg;
var G__24148 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24146;
relseg__$1 = G__24147;
result__$1 = G__24148;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22958,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22958,(1),null);
var G__24149 = (gline + (1));
var G__24150 = cljs.core.next(lines__$1);
var G__24151 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24152 = result__$1;
gline = G__24149;
lines__$1 = G__24150;
relseg = G__24151;
result = G__24152;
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
var map__22964 = segmap;
var map__22964__$1 = cljs.core.__destructure_map(map__22964);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22964__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22964__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22964__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22964__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22964__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22963_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22963_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22966 = arguments.length;
switch (G__22966) {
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
var vec__22970 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24187 = cljs.core.next(segs__$1);
var G__24188 = nrelseg;
var G__24189 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24187;
relseg__$1 = G__24188;
result__$1 = G__24189;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22970,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22970,(1),null);
var G__24193 = (gline + (1));
var G__24194 = cljs.core.next(lines__$1);
var G__24195 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24196 = result__$1;
gline = G__24193;
lines__$1 = G__24194;
relseg = G__24195;
result = G__24196;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22974){
var vec__22975 = p__22974;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22975,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22975,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22975,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22975,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22975,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22978){
var vec__22979 = p__22978;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22979,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22979,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22979,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22979,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22979,(4),null);
var seg = vec__22979;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22982){
var vec__22983 = p__22982;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22983,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22983,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22983,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22983,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22983,(4),null);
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
var seq__22993 = cljs.core.seq(infos);
var chunk__22994 = null;
var count__22995 = (0);
var i__22996 = (0);
while(true){
if((i__22996 < count__22995)){
var info = chunk__22994.cljs$core$IIndexed$_nth$arity$2(null,i__22996);
var segv_24207 = info__GT_segv(info,source_idx,line,col);
var gline_24208 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24209 = cljs.core.count(cljs.core.deref(lines));
if((gline_24208 > (lc_24209 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22993,chunk__22994,count__22995,i__22996,segv_24207,gline_24208,lc_24209,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24208 - (lc_24209 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24207], null));
});})(seq__22993,chunk__22994,count__22995,i__22996,segv_24207,gline_24208,lc_24209,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22993,chunk__22994,count__22995,i__22996,segv_24207,gline_24208,lc_24209,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24208], null),cljs.core.conj,segv_24207);
});})(seq__22993,chunk__22994,count__22995,i__22996,segv_24207,gline_24208,lc_24209,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24210 = seq__22993;
var G__24211 = chunk__22994;
var G__24212 = count__22995;
var G__24213 = (i__22996 + (1));
seq__22993 = G__24210;
chunk__22994 = G__24211;
count__22995 = G__24212;
i__22996 = G__24213;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22993);
if(temp__5825__auto__){
var seq__22993__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22993__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22993__$1);
var G__24214 = cljs.core.chunk_rest(seq__22993__$1);
var G__24215 = c__5694__auto__;
var G__24216 = cljs.core.count(c__5694__auto__);
var G__24217 = (0);
seq__22993 = G__24214;
chunk__22994 = G__24215;
count__22995 = G__24216;
i__22996 = G__24217;
continue;
} else {
var info = cljs.core.first(seq__22993__$1);
var segv_24218 = info__GT_segv(info,source_idx,line,col);
var gline_24219 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24220 = cljs.core.count(cljs.core.deref(lines));
if((gline_24219 > (lc_24220 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22993,chunk__22994,count__22995,i__22996,segv_24218,gline_24219,lc_24220,info,seq__22993__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24219 - (lc_24220 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24218], null));
});})(seq__22993,chunk__22994,count__22995,i__22996,segv_24218,gline_24219,lc_24220,info,seq__22993__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22993,chunk__22994,count__22995,i__22996,segv_24218,gline_24219,lc_24220,info,seq__22993__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24219], null),cljs.core.conj,segv_24218);
});})(seq__22993,chunk__22994,count__22995,i__22996,segv_24218,gline_24219,lc_24220,info,seq__22993__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24221 = cljs.core.next(seq__22993__$1);
var G__24222 = null;
var G__24223 = (0);
var G__24224 = (0);
seq__22993 = G__24221;
chunk__22994 = G__24222;
count__22995 = G__24223;
i__22996 = G__24224;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23011_24225 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23012_24226 = null;
var count__23013_24227 = (0);
var i__23014_24228 = (0);
while(true){
if((i__23014_24228 < count__23013_24227)){
var vec__23241_24229 = chunk__23012_24226.cljs$core$IIndexed$_nth$arity$2(null,i__23014_24228);
var source_idx_24230 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23241_24229,(0),null);
var vec__23244_24231 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23241_24229,(1),null);
var __24232 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244_24231,(0),null);
var lines_24233__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23244_24231,(1),null);
var seq__23248_24234 = cljs.core.seq(lines_24233__$1);
var chunk__23249_24235 = null;
var count__23250_24236 = (0);
var i__23251_24237 = (0);
while(true){
if((i__23251_24237 < count__23250_24236)){
var vec__23309_24238 = chunk__23249_24235.cljs$core$IIndexed$_nth$arity$2(null,i__23251_24237);
var line_24239 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309_24238,(0),null);
var cols_24240 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23309_24238,(1),null);
var seq__23312_24241 = cljs.core.seq(cols_24240);
var chunk__23313_24242 = null;
var count__23314_24243 = (0);
var i__23315_24244 = (0);
while(true){
if((i__23315_24244 < count__23314_24243)){
var vec__23323_24245 = chunk__23313_24242.cljs$core$IIndexed$_nth$arity$2(null,i__23315_24244);
var col_24246 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23323_24245,(0),null);
var infos_24247 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23323_24245,(1),null);
encode_cols(infos_24247,source_idx_24230,line_24239,col_24246);


var G__24258 = seq__23312_24241;
var G__24259 = chunk__23313_24242;
var G__24260 = count__23314_24243;
var G__24261 = (i__23315_24244 + (1));
seq__23312_24241 = G__24258;
chunk__23313_24242 = G__24259;
count__23314_24243 = G__24260;
i__23315_24244 = G__24261;
continue;
} else {
var temp__5825__auto___24262 = cljs.core.seq(seq__23312_24241);
if(temp__5825__auto___24262){
var seq__23312_24263__$1 = temp__5825__auto___24262;
if(cljs.core.chunked_seq_QMARK_(seq__23312_24263__$1)){
var c__5694__auto___24264 = cljs.core.chunk_first(seq__23312_24263__$1);
var G__24265 = cljs.core.chunk_rest(seq__23312_24263__$1);
var G__24266 = c__5694__auto___24264;
var G__24267 = cljs.core.count(c__5694__auto___24264);
var G__24268 = (0);
seq__23312_24241 = G__24265;
chunk__23313_24242 = G__24266;
count__23314_24243 = G__24267;
i__23315_24244 = G__24268;
continue;
} else {
var vec__23327_24269 = cljs.core.first(seq__23312_24263__$1);
var col_24270 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23327_24269,(0),null);
var infos_24271 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23327_24269,(1),null);
encode_cols(infos_24271,source_idx_24230,line_24239,col_24270);


var G__24272 = cljs.core.next(seq__23312_24263__$1);
var G__24273 = null;
var G__24274 = (0);
var G__24275 = (0);
seq__23312_24241 = G__24272;
chunk__23313_24242 = G__24273;
count__23314_24243 = G__24274;
i__23315_24244 = G__24275;
continue;
}
} else {
}
}
break;
}


var G__24276 = seq__23248_24234;
var G__24277 = chunk__23249_24235;
var G__24278 = count__23250_24236;
var G__24279 = (i__23251_24237 + (1));
seq__23248_24234 = G__24276;
chunk__23249_24235 = G__24277;
count__23250_24236 = G__24278;
i__23251_24237 = G__24279;
continue;
} else {
var temp__5825__auto___24280 = cljs.core.seq(seq__23248_24234);
if(temp__5825__auto___24280){
var seq__23248_24281__$1 = temp__5825__auto___24280;
if(cljs.core.chunked_seq_QMARK_(seq__23248_24281__$1)){
var c__5694__auto___24282 = cljs.core.chunk_first(seq__23248_24281__$1);
var G__24283 = cljs.core.chunk_rest(seq__23248_24281__$1);
var G__24284 = c__5694__auto___24282;
var G__24285 = cljs.core.count(c__5694__auto___24282);
var G__24286 = (0);
seq__23248_24234 = G__24283;
chunk__23249_24235 = G__24284;
count__23250_24236 = G__24285;
i__23251_24237 = G__24286;
continue;
} else {
var vec__23331_24287 = cljs.core.first(seq__23248_24281__$1);
var line_24288 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331_24287,(0),null);
var cols_24289 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331_24287,(1),null);
var seq__23334_24297 = cljs.core.seq(cols_24289);
var chunk__23335_24298 = null;
var count__23336_24299 = (0);
var i__23337_24300 = (0);
while(true){
if((i__23337_24300 < count__23336_24299)){
var vec__23346_24301 = chunk__23335_24298.cljs$core$IIndexed$_nth$arity$2(null,i__23337_24300);
var col_24302 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23346_24301,(0),null);
var infos_24303 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23346_24301,(1),null);
encode_cols(infos_24303,source_idx_24230,line_24288,col_24302);


var G__24304 = seq__23334_24297;
var G__24305 = chunk__23335_24298;
var G__24306 = count__23336_24299;
var G__24307 = (i__23337_24300 + (1));
seq__23334_24297 = G__24304;
chunk__23335_24298 = G__24305;
count__23336_24299 = G__24306;
i__23337_24300 = G__24307;
continue;
} else {
var temp__5825__auto___24308__$1 = cljs.core.seq(seq__23334_24297);
if(temp__5825__auto___24308__$1){
var seq__23334_24309__$1 = temp__5825__auto___24308__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23334_24309__$1)){
var c__5694__auto___24310 = cljs.core.chunk_first(seq__23334_24309__$1);
var G__24311 = cljs.core.chunk_rest(seq__23334_24309__$1);
var G__24312 = c__5694__auto___24310;
var G__24313 = cljs.core.count(c__5694__auto___24310);
var G__24314 = (0);
seq__23334_24297 = G__24311;
chunk__23335_24298 = G__24312;
count__23336_24299 = G__24313;
i__23337_24300 = G__24314;
continue;
} else {
var vec__23349_24315 = cljs.core.first(seq__23334_24309__$1);
var col_24316 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23349_24315,(0),null);
var infos_24317 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23349_24315,(1),null);
encode_cols(infos_24317,source_idx_24230,line_24288,col_24316);


var G__24318 = cljs.core.next(seq__23334_24309__$1);
var G__24319 = null;
var G__24320 = (0);
var G__24321 = (0);
seq__23334_24297 = G__24318;
chunk__23335_24298 = G__24319;
count__23336_24299 = G__24320;
i__23337_24300 = G__24321;
continue;
}
} else {
}
}
break;
}


var G__24322 = cljs.core.next(seq__23248_24281__$1);
var G__24323 = null;
var G__24324 = (0);
var G__24325 = (0);
seq__23248_24234 = G__24322;
chunk__23249_24235 = G__24323;
count__23250_24236 = G__24324;
i__23251_24237 = G__24325;
continue;
}
} else {
}
}
break;
}


var G__24326 = seq__23011_24225;
var G__24327 = chunk__23012_24226;
var G__24328 = count__23013_24227;
var G__24329 = (i__23014_24228 + (1));
seq__23011_24225 = G__24326;
chunk__23012_24226 = G__24327;
count__23013_24227 = G__24328;
i__23014_24228 = G__24329;
continue;
} else {
var temp__5825__auto___24330 = cljs.core.seq(seq__23011_24225);
if(temp__5825__auto___24330){
var seq__23011_24331__$1 = temp__5825__auto___24330;
if(cljs.core.chunked_seq_QMARK_(seq__23011_24331__$1)){
var c__5694__auto___24332 = cljs.core.chunk_first(seq__23011_24331__$1);
var G__24333 = cljs.core.chunk_rest(seq__23011_24331__$1);
var G__24334 = c__5694__auto___24332;
var G__24335 = cljs.core.count(c__5694__auto___24332);
var G__24336 = (0);
seq__23011_24225 = G__24333;
chunk__23012_24226 = G__24334;
count__23013_24227 = G__24335;
i__23014_24228 = G__24336;
continue;
} else {
var vec__23352_24337 = cljs.core.first(seq__23011_24331__$1);
var source_idx_24338 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23352_24337,(0),null);
var vec__23355_24339 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23352_24337,(1),null);
var __24340 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23355_24339,(0),null);
var lines_24341__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23355_24339,(1),null);
var seq__23358_24351 = cljs.core.seq(lines_24341__$1);
var chunk__23359_24352 = null;
var count__23360_24353 = (0);
var i__23361_24354 = (0);
while(true){
if((i__23361_24354 < count__23360_24353)){
var vec__23409_24355 = chunk__23359_24352.cljs$core$IIndexed$_nth$arity$2(null,i__23361_24354);
var line_24356 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23409_24355,(0),null);
var cols_24357 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23409_24355,(1),null);
var seq__23414_24358 = cljs.core.seq(cols_24357);
var chunk__23415_24359 = null;
var count__23416_24360 = (0);
var i__23417_24361 = (0);
while(true){
if((i__23417_24361 < count__23416_24360)){
var vec__23424_24362 = chunk__23415_24359.cljs$core$IIndexed$_nth$arity$2(null,i__23417_24361);
var col_24363 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23424_24362,(0),null);
var infos_24364 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23424_24362,(1),null);
encode_cols(infos_24364,source_idx_24338,line_24356,col_24363);


var G__24377 = seq__23414_24358;
var G__24378 = chunk__23415_24359;
var G__24379 = count__23416_24360;
var G__24380 = (i__23417_24361 + (1));
seq__23414_24358 = G__24377;
chunk__23415_24359 = G__24378;
count__23416_24360 = G__24379;
i__23417_24361 = G__24380;
continue;
} else {
var temp__5825__auto___24381__$1 = cljs.core.seq(seq__23414_24358);
if(temp__5825__auto___24381__$1){
var seq__23414_24382__$1 = temp__5825__auto___24381__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23414_24382__$1)){
var c__5694__auto___24383 = cljs.core.chunk_first(seq__23414_24382__$1);
var G__24384 = cljs.core.chunk_rest(seq__23414_24382__$1);
var G__24385 = c__5694__auto___24383;
var G__24386 = cljs.core.count(c__5694__auto___24383);
var G__24387 = (0);
seq__23414_24358 = G__24384;
chunk__23415_24359 = G__24385;
count__23416_24360 = G__24386;
i__23417_24361 = G__24387;
continue;
} else {
var vec__23431_24388 = cljs.core.first(seq__23414_24382__$1);
var col_24389 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23431_24388,(0),null);
var infos_24390 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23431_24388,(1),null);
encode_cols(infos_24390,source_idx_24338,line_24356,col_24389);


var G__24392 = cljs.core.next(seq__23414_24382__$1);
var G__24393 = null;
var G__24394 = (0);
var G__24395 = (0);
seq__23414_24358 = G__24392;
chunk__23415_24359 = G__24393;
count__23416_24360 = G__24394;
i__23417_24361 = G__24395;
continue;
}
} else {
}
}
break;
}


var G__24396 = seq__23358_24351;
var G__24397 = chunk__23359_24352;
var G__24398 = count__23360_24353;
var G__24399 = (i__23361_24354 + (1));
seq__23358_24351 = G__24396;
chunk__23359_24352 = G__24397;
count__23360_24353 = G__24398;
i__23361_24354 = G__24399;
continue;
} else {
var temp__5825__auto___24400__$1 = cljs.core.seq(seq__23358_24351);
if(temp__5825__auto___24400__$1){
var seq__23358_24401__$1 = temp__5825__auto___24400__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23358_24401__$1)){
var c__5694__auto___24402 = cljs.core.chunk_first(seq__23358_24401__$1);
var G__24403 = cljs.core.chunk_rest(seq__23358_24401__$1);
var G__24404 = c__5694__auto___24402;
var G__24405 = cljs.core.count(c__5694__auto___24402);
var G__24406 = (0);
seq__23358_24351 = G__24403;
chunk__23359_24352 = G__24404;
count__23360_24353 = G__24405;
i__23361_24354 = G__24406;
continue;
} else {
var vec__23434_24407 = cljs.core.first(seq__23358_24401__$1);
var line_24408 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23434_24407,(0),null);
var cols_24409 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23434_24407,(1),null);
var seq__23437_24410 = cljs.core.seq(cols_24409);
var chunk__23438_24411 = null;
var count__23439_24412 = (0);
var i__23440_24413 = (0);
while(true){
if((i__23440_24413 < count__23439_24412)){
var vec__23447_24414 = chunk__23438_24411.cljs$core$IIndexed$_nth$arity$2(null,i__23440_24413);
var col_24415 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23447_24414,(0),null);
var infos_24416 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23447_24414,(1),null);
encode_cols(infos_24416,source_idx_24338,line_24408,col_24415);


var G__24417 = seq__23437_24410;
var G__24418 = chunk__23438_24411;
var G__24419 = count__23439_24412;
var G__24420 = (i__23440_24413 + (1));
seq__23437_24410 = G__24417;
chunk__23438_24411 = G__24418;
count__23439_24412 = G__24419;
i__23440_24413 = G__24420;
continue;
} else {
var temp__5825__auto___24421__$2 = cljs.core.seq(seq__23437_24410);
if(temp__5825__auto___24421__$2){
var seq__23437_24422__$1 = temp__5825__auto___24421__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23437_24422__$1)){
var c__5694__auto___24423 = cljs.core.chunk_first(seq__23437_24422__$1);
var G__24424 = cljs.core.chunk_rest(seq__23437_24422__$1);
var G__24425 = c__5694__auto___24423;
var G__24426 = cljs.core.count(c__5694__auto___24423);
var G__24427 = (0);
seq__23437_24410 = G__24424;
chunk__23438_24411 = G__24425;
count__23439_24412 = G__24426;
i__23440_24413 = G__24427;
continue;
} else {
var vec__23451_24428 = cljs.core.first(seq__23437_24422__$1);
var col_24429 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23451_24428,(0),null);
var infos_24430 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23451_24428,(1),null);
encode_cols(infos_24430,source_idx_24338,line_24408,col_24429);


var G__24431 = cljs.core.next(seq__23437_24422__$1);
var G__24432 = null;
var G__24433 = (0);
var G__24434 = (0);
seq__23437_24410 = G__24431;
chunk__23438_24411 = G__24432;
count__23439_24412 = G__24433;
i__23440_24413 = G__24434;
continue;
}
} else {
}
}
break;
}


var G__24435 = cljs.core.next(seq__23358_24401__$1);
var G__24436 = null;
var G__24437 = (0);
var G__24438 = (0);
seq__23358_24351 = G__24435;
chunk__23359_24352 = G__24436;
count__23360_24353 = G__24437;
i__23361_24354 = G__24438;
continue;
}
} else {
}
}
break;
}


var G__24439 = cljs.core.next(seq__23011_24331__$1);
var G__24440 = null;
var G__24441 = (0);
var G__24442 = (0);
seq__23011_24225 = G__24439;
chunk__23012_24226 = G__24440;
count__23013_24227 = G__24441;
i__23014_24228 = G__24442;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23455 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22986_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22986_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22987_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22987_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22988_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22988_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23458 = G__23455;
cljs.source_map.goog$module$goog$object.set(G__23458,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23458;
} else {
return G__23455;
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
var vec__23460 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23460,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23460,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23464 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23464,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23464,(1),null);
var G__24452 = cljs.core.next(col_map_seq);
var G__24453 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23464,col,infos,vec__23460,line,col_map){
return (function (v,p__23467){
var map__23468 = p__23467;
var map__23468__$1 = cljs.core.__destructure_map(map__23468);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23468__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23468__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23464,col,infos,vec__23460,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24452;
new_cols = G__24453;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24456 = cljs.core.next(line_map_seq);
var G__24457 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24456;
new_lines = G__24457;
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
var seq__23470_24458 = cljs.core.seq(reverse_map);
var chunk__23471_24459 = null;
var count__23472_24460 = (0);
var i__23473_24461 = (0);
while(true){
if((i__23473_24461 < count__23472_24460)){
var vec__23713_24462 = chunk__23471_24459.cljs$core$IIndexed$_nth$arity$2(null,i__23473_24461);
var line_24463 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23713_24462,(0),null);
var columns_24464 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23713_24462,(1),null);
var seq__23716_24465 = cljs.core.seq(columns_24464);
var chunk__23717_24466 = null;
var count__23718_24467 = (0);
var i__23719_24468 = (0);
while(true){
if((i__23719_24468 < count__23718_24467)){
var vec__23831_24469 = chunk__23717_24466.cljs$core$IIndexed$_nth$arity$2(null,i__23719_24468);
var column_24470 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23831_24469,(0),null);
var column_info_24471 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23831_24469,(1),null);
var seq__23834_24472 = cljs.core.seq(column_info_24471);
var chunk__23835_24473 = null;
var count__23836_24474 = (0);
var i__23837_24475 = (0);
while(true){
if((i__23837_24475 < count__23836_24474)){
var map__23859_24476 = chunk__23835_24473.cljs$core$IIndexed$_nth$arity$2(null,i__23837_24475);
var map__23859_24477__$1 = cljs.core.__destructure_map(map__23859_24476);
var gline_24478 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23859_24477__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24479 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23859_24477__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24480 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23859_24477__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24478], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23834_24472,chunk__23835_24473,count__23836_24474,i__23837_24475,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23859_24476,map__23859_24477__$1,gline_24478,gcol_24479,name_24480,vec__23831_24469,column_24470,column_info_24471,vec__23713_24462,line_24463,columns_24464,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24479], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24463,new cljs.core.Keyword(null,"col","col",-1959363084),column_24470,new cljs.core.Keyword(null,"name","name",1843675177),name_24480], null));
});})(seq__23834_24472,chunk__23835_24473,count__23836_24474,i__23837_24475,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23859_24476,map__23859_24477__$1,gline_24478,gcol_24479,name_24480,vec__23831_24469,column_24470,column_info_24471,vec__23713_24462,line_24463,columns_24464,inverted))
,cljs.core.sorted_map()));


var G__24489 = seq__23834_24472;
var G__24490 = chunk__23835_24473;
var G__24491 = count__23836_24474;
var G__24492 = (i__23837_24475 + (1));
seq__23834_24472 = G__24489;
chunk__23835_24473 = G__24490;
count__23836_24474 = G__24491;
i__23837_24475 = G__24492;
continue;
} else {
var temp__5825__auto___24493 = cljs.core.seq(seq__23834_24472);
if(temp__5825__auto___24493){
var seq__23834_24494__$1 = temp__5825__auto___24493;
if(cljs.core.chunked_seq_QMARK_(seq__23834_24494__$1)){
var c__5694__auto___24495 = cljs.core.chunk_first(seq__23834_24494__$1);
var G__24496 = cljs.core.chunk_rest(seq__23834_24494__$1);
var G__24497 = c__5694__auto___24495;
var G__24498 = cljs.core.count(c__5694__auto___24495);
var G__24499 = (0);
seq__23834_24472 = G__24496;
chunk__23835_24473 = G__24497;
count__23836_24474 = G__24498;
i__23837_24475 = G__24499;
continue;
} else {
var map__23860_24502 = cljs.core.first(seq__23834_24494__$1);
var map__23860_24503__$1 = cljs.core.__destructure_map(map__23860_24502);
var gline_24504 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23860_24503__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24505 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23860_24503__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24506 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23860_24503__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24504], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23834_24472,chunk__23835_24473,count__23836_24474,i__23837_24475,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23860_24502,map__23860_24503__$1,gline_24504,gcol_24505,name_24506,seq__23834_24494__$1,temp__5825__auto___24493,vec__23831_24469,column_24470,column_info_24471,vec__23713_24462,line_24463,columns_24464,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24505], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24463,new cljs.core.Keyword(null,"col","col",-1959363084),column_24470,new cljs.core.Keyword(null,"name","name",1843675177),name_24506], null));
});})(seq__23834_24472,chunk__23835_24473,count__23836_24474,i__23837_24475,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23860_24502,map__23860_24503__$1,gline_24504,gcol_24505,name_24506,seq__23834_24494__$1,temp__5825__auto___24493,vec__23831_24469,column_24470,column_info_24471,vec__23713_24462,line_24463,columns_24464,inverted))
,cljs.core.sorted_map()));


var G__24508 = cljs.core.next(seq__23834_24494__$1);
var G__24509 = null;
var G__24510 = (0);
var G__24511 = (0);
seq__23834_24472 = G__24508;
chunk__23835_24473 = G__24509;
count__23836_24474 = G__24510;
i__23837_24475 = G__24511;
continue;
}
} else {
}
}
break;
}


var G__24512 = seq__23716_24465;
var G__24513 = chunk__23717_24466;
var G__24514 = count__23718_24467;
var G__24515 = (i__23719_24468 + (1));
seq__23716_24465 = G__24512;
chunk__23717_24466 = G__24513;
count__23718_24467 = G__24514;
i__23719_24468 = G__24515;
continue;
} else {
var temp__5825__auto___24516 = cljs.core.seq(seq__23716_24465);
if(temp__5825__auto___24516){
var seq__23716_24517__$1 = temp__5825__auto___24516;
if(cljs.core.chunked_seq_QMARK_(seq__23716_24517__$1)){
var c__5694__auto___24518 = cljs.core.chunk_first(seq__23716_24517__$1);
var G__24519 = cljs.core.chunk_rest(seq__23716_24517__$1);
var G__24520 = c__5694__auto___24518;
var G__24521 = cljs.core.count(c__5694__auto___24518);
var G__24522 = (0);
seq__23716_24465 = G__24519;
chunk__23717_24466 = G__24520;
count__23718_24467 = G__24521;
i__23719_24468 = G__24522;
continue;
} else {
var vec__23861_24523 = cljs.core.first(seq__23716_24517__$1);
var column_24524 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23861_24523,(0),null);
var column_info_24525 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23861_24523,(1),null);
var seq__23865_24527 = cljs.core.seq(column_info_24525);
var chunk__23866_24528 = null;
var count__23867_24529 = (0);
var i__23868_24530 = (0);
while(true){
if((i__23868_24530 < count__23867_24529)){
var map__23875_24531 = chunk__23866_24528.cljs$core$IIndexed$_nth$arity$2(null,i__23868_24530);
var map__23875_24532__$1 = cljs.core.__destructure_map(map__23875_24531);
var gline_24533 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23875_24532__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24534 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23875_24532__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24535 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23875_24532__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24533], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23865_24527,chunk__23866_24528,count__23867_24529,i__23868_24530,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23875_24531,map__23875_24532__$1,gline_24533,gcol_24534,name_24535,vec__23861_24523,column_24524,column_info_24525,seq__23716_24517__$1,temp__5825__auto___24516,vec__23713_24462,line_24463,columns_24464,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24534], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24463,new cljs.core.Keyword(null,"col","col",-1959363084),column_24524,new cljs.core.Keyword(null,"name","name",1843675177),name_24535], null));
});})(seq__23865_24527,chunk__23866_24528,count__23867_24529,i__23868_24530,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23875_24531,map__23875_24532__$1,gline_24533,gcol_24534,name_24535,vec__23861_24523,column_24524,column_info_24525,seq__23716_24517__$1,temp__5825__auto___24516,vec__23713_24462,line_24463,columns_24464,inverted))
,cljs.core.sorted_map()));


var G__24587 = seq__23865_24527;
var G__24588 = chunk__23866_24528;
var G__24589 = count__23867_24529;
var G__24590 = (i__23868_24530 + (1));
seq__23865_24527 = G__24587;
chunk__23866_24528 = G__24588;
count__23867_24529 = G__24589;
i__23868_24530 = G__24590;
continue;
} else {
var temp__5825__auto___24592__$1 = cljs.core.seq(seq__23865_24527);
if(temp__5825__auto___24592__$1){
var seq__23865_24597__$1 = temp__5825__auto___24592__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23865_24597__$1)){
var c__5694__auto___24598 = cljs.core.chunk_first(seq__23865_24597__$1);
var G__24599 = cljs.core.chunk_rest(seq__23865_24597__$1);
var G__24600 = c__5694__auto___24598;
var G__24601 = cljs.core.count(c__5694__auto___24598);
var G__24602 = (0);
seq__23865_24527 = G__24599;
chunk__23866_24528 = G__24600;
count__23867_24529 = G__24601;
i__23868_24530 = G__24602;
continue;
} else {
var map__23895_24603 = cljs.core.first(seq__23865_24597__$1);
var map__23895_24604__$1 = cljs.core.__destructure_map(map__23895_24603);
var gline_24605 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23895_24604__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24606 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23895_24604__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24607 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23895_24604__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24605], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23865_24527,chunk__23866_24528,count__23867_24529,i__23868_24530,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23895_24603,map__23895_24604__$1,gline_24605,gcol_24606,name_24607,seq__23865_24597__$1,temp__5825__auto___24592__$1,vec__23861_24523,column_24524,column_info_24525,seq__23716_24517__$1,temp__5825__auto___24516,vec__23713_24462,line_24463,columns_24464,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24606], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24463,new cljs.core.Keyword(null,"col","col",-1959363084),column_24524,new cljs.core.Keyword(null,"name","name",1843675177),name_24607], null));
});})(seq__23865_24527,chunk__23866_24528,count__23867_24529,i__23868_24530,seq__23716_24465,chunk__23717_24466,count__23718_24467,i__23719_24468,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__23895_24603,map__23895_24604__$1,gline_24605,gcol_24606,name_24607,seq__23865_24597__$1,temp__5825__auto___24592__$1,vec__23861_24523,column_24524,column_info_24525,seq__23716_24517__$1,temp__5825__auto___24516,vec__23713_24462,line_24463,columns_24464,inverted))
,cljs.core.sorted_map()));


var G__24609 = cljs.core.next(seq__23865_24597__$1);
var G__24610 = null;
var G__24611 = (0);
var G__24612 = (0);
seq__23865_24527 = G__24609;
chunk__23866_24528 = G__24610;
count__23867_24529 = G__24611;
i__23868_24530 = G__24612;
continue;
}
} else {
}
}
break;
}


var G__24614 = cljs.core.next(seq__23716_24517__$1);
var G__24615 = null;
var G__24616 = (0);
var G__24617 = (0);
seq__23716_24465 = G__24614;
chunk__23717_24466 = G__24615;
count__23718_24467 = G__24616;
i__23719_24468 = G__24617;
continue;
}
} else {
}
}
break;
}


var G__24619 = seq__23470_24458;
var G__24620 = chunk__23471_24459;
var G__24621 = count__23472_24460;
var G__24622 = (i__23473_24461 + (1));
seq__23470_24458 = G__24619;
chunk__23471_24459 = G__24620;
count__23472_24460 = G__24621;
i__23473_24461 = G__24622;
continue;
} else {
var temp__5825__auto___24624 = cljs.core.seq(seq__23470_24458);
if(temp__5825__auto___24624){
var seq__23470_24626__$1 = temp__5825__auto___24624;
if(cljs.core.chunked_seq_QMARK_(seq__23470_24626__$1)){
var c__5694__auto___24627 = cljs.core.chunk_first(seq__23470_24626__$1);
var G__24628 = cljs.core.chunk_rest(seq__23470_24626__$1);
var G__24629 = c__5694__auto___24627;
var G__24630 = cljs.core.count(c__5694__auto___24627);
var G__24631 = (0);
seq__23470_24458 = G__24628;
chunk__23471_24459 = G__24629;
count__23472_24460 = G__24630;
i__23473_24461 = G__24631;
continue;
} else {
var vec__23898_24632 = cljs.core.first(seq__23470_24626__$1);
var line_24633 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23898_24632,(0),null);
var columns_24634 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23898_24632,(1),null);
var seq__23901_24635 = cljs.core.seq(columns_24634);
var chunk__23902_24636 = null;
var count__23903_24637 = (0);
var i__23904_24638 = (0);
while(true){
if((i__23904_24638 < count__23903_24637)){
var vec__23985_24639 = chunk__23902_24636.cljs$core$IIndexed$_nth$arity$2(null,i__23904_24638);
var column_24640 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23985_24639,(0),null);
var column_info_24641 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23985_24639,(1),null);
var seq__23988_24642 = cljs.core.seq(column_info_24641);
var chunk__23989_24643 = null;
var count__23990_24644 = (0);
var i__23991_24645 = (0);
while(true){
if((i__23991_24645 < count__23990_24644)){
var map__24009_24646 = chunk__23989_24643.cljs$core$IIndexed$_nth$arity$2(null,i__23991_24645);
var map__24009_24647__$1 = cljs.core.__destructure_map(map__24009_24646);
var gline_24648 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24009_24647__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24649 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24009_24647__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24009_24647__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24648], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23988_24642,chunk__23989_24643,count__23990_24644,i__23991_24645,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24009_24646,map__24009_24647__$1,gline_24648,gcol_24649,name_24650,vec__23985_24639,column_24640,column_info_24641,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24649], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24633,new cljs.core.Keyword(null,"col","col",-1959363084),column_24640,new cljs.core.Keyword(null,"name","name",1843675177),name_24650], null));
});})(seq__23988_24642,chunk__23989_24643,count__23990_24644,i__23991_24645,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24009_24646,map__24009_24647__$1,gline_24648,gcol_24649,name_24650,vec__23985_24639,column_24640,column_info_24641,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted))
,cljs.core.sorted_map()));


var G__24651 = seq__23988_24642;
var G__24652 = chunk__23989_24643;
var G__24653 = count__23990_24644;
var G__24654 = (i__23991_24645 + (1));
seq__23988_24642 = G__24651;
chunk__23989_24643 = G__24652;
count__23990_24644 = G__24653;
i__23991_24645 = G__24654;
continue;
} else {
var temp__5825__auto___24655__$1 = cljs.core.seq(seq__23988_24642);
if(temp__5825__auto___24655__$1){
var seq__23988_24656__$1 = temp__5825__auto___24655__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23988_24656__$1)){
var c__5694__auto___24657 = cljs.core.chunk_first(seq__23988_24656__$1);
var G__24658 = cljs.core.chunk_rest(seq__23988_24656__$1);
var G__24659 = c__5694__auto___24657;
var G__24660 = cljs.core.count(c__5694__auto___24657);
var G__24661 = (0);
seq__23988_24642 = G__24658;
chunk__23989_24643 = G__24659;
count__23990_24644 = G__24660;
i__23991_24645 = G__24661;
continue;
} else {
var map__24014_24662 = cljs.core.first(seq__23988_24656__$1);
var map__24014_24663__$1 = cljs.core.__destructure_map(map__24014_24662);
var gline_24664 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24014_24663__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24681 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24014_24663__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24682 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24014_24663__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24664], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23988_24642,chunk__23989_24643,count__23990_24644,i__23991_24645,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24014_24662,map__24014_24663__$1,gline_24664,gcol_24681,name_24682,seq__23988_24656__$1,temp__5825__auto___24655__$1,vec__23985_24639,column_24640,column_info_24641,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24681], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24633,new cljs.core.Keyword(null,"col","col",-1959363084),column_24640,new cljs.core.Keyword(null,"name","name",1843675177),name_24682], null));
});})(seq__23988_24642,chunk__23989_24643,count__23990_24644,i__23991_24645,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24014_24662,map__24014_24663__$1,gline_24664,gcol_24681,name_24682,seq__23988_24656__$1,temp__5825__auto___24655__$1,vec__23985_24639,column_24640,column_info_24641,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted))
,cljs.core.sorted_map()));


var G__24683 = cljs.core.next(seq__23988_24656__$1);
var G__24684 = null;
var G__24685 = (0);
var G__24686 = (0);
seq__23988_24642 = G__24683;
chunk__23989_24643 = G__24684;
count__23990_24644 = G__24685;
i__23991_24645 = G__24686;
continue;
}
} else {
}
}
break;
}


var G__24687 = seq__23901_24635;
var G__24688 = chunk__23902_24636;
var G__24689 = count__23903_24637;
var G__24690 = (i__23904_24638 + (1));
seq__23901_24635 = G__24687;
chunk__23902_24636 = G__24688;
count__23903_24637 = G__24689;
i__23904_24638 = G__24690;
continue;
} else {
var temp__5825__auto___24691__$1 = cljs.core.seq(seq__23901_24635);
if(temp__5825__auto___24691__$1){
var seq__23901_24692__$1 = temp__5825__auto___24691__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23901_24692__$1)){
var c__5694__auto___24693 = cljs.core.chunk_first(seq__23901_24692__$1);
var G__24694 = cljs.core.chunk_rest(seq__23901_24692__$1);
var G__24695 = c__5694__auto___24693;
var G__24696 = cljs.core.count(c__5694__auto___24693);
var G__24697 = (0);
seq__23901_24635 = G__24694;
chunk__23902_24636 = G__24695;
count__23903_24637 = G__24696;
i__23904_24638 = G__24697;
continue;
} else {
var vec__24016_24698 = cljs.core.first(seq__23901_24692__$1);
var column_24699 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24016_24698,(0),null);
var column_info_24700 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24016_24698,(1),null);
var seq__24019_24701 = cljs.core.seq(column_info_24700);
var chunk__24020_24702 = null;
var count__24021_24703 = (0);
var i__24022_24704 = (0);
while(true){
if((i__24022_24704 < count__24021_24703)){
var map__24050_24705 = chunk__24020_24702.cljs$core$IIndexed$_nth$arity$2(null,i__24022_24704);
var map__24050_24706__$1 = cljs.core.__destructure_map(map__24050_24705);
var gline_24707 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24050_24706__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24708 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24050_24706__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24709 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24050_24706__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24707], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24019_24701,chunk__24020_24702,count__24021_24703,i__24022_24704,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24050_24705,map__24050_24706__$1,gline_24707,gcol_24708,name_24709,vec__24016_24698,column_24699,column_info_24700,seq__23901_24692__$1,temp__5825__auto___24691__$1,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24708], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24633,new cljs.core.Keyword(null,"col","col",-1959363084),column_24699,new cljs.core.Keyword(null,"name","name",1843675177),name_24709], null));
});})(seq__24019_24701,chunk__24020_24702,count__24021_24703,i__24022_24704,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24050_24705,map__24050_24706__$1,gline_24707,gcol_24708,name_24709,vec__24016_24698,column_24699,column_info_24700,seq__23901_24692__$1,temp__5825__auto___24691__$1,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted))
,cljs.core.sorted_map()));


var G__24710 = seq__24019_24701;
var G__24711 = chunk__24020_24702;
var G__24712 = count__24021_24703;
var G__24713 = (i__24022_24704 + (1));
seq__24019_24701 = G__24710;
chunk__24020_24702 = G__24711;
count__24021_24703 = G__24712;
i__24022_24704 = G__24713;
continue;
} else {
var temp__5825__auto___24714__$2 = cljs.core.seq(seq__24019_24701);
if(temp__5825__auto___24714__$2){
var seq__24019_24715__$1 = temp__5825__auto___24714__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24019_24715__$1)){
var c__5694__auto___24716 = cljs.core.chunk_first(seq__24019_24715__$1);
var G__24717 = cljs.core.chunk_rest(seq__24019_24715__$1);
var G__24718 = c__5694__auto___24716;
var G__24719 = cljs.core.count(c__5694__auto___24716);
var G__24720 = (0);
seq__24019_24701 = G__24717;
chunk__24020_24702 = G__24718;
count__24021_24703 = G__24719;
i__24022_24704 = G__24720;
continue;
} else {
var map__24064_24721 = cljs.core.first(seq__24019_24715__$1);
var map__24064_24722__$1 = cljs.core.__destructure_map(map__24064_24721);
var gline_24723 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24064_24722__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24724 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24064_24722__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24725 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24064_24722__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24723], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24019_24701,chunk__24020_24702,count__24021_24703,i__24022_24704,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24064_24721,map__24064_24722__$1,gline_24723,gcol_24724,name_24725,seq__24019_24715__$1,temp__5825__auto___24714__$2,vec__24016_24698,column_24699,column_info_24700,seq__23901_24692__$1,temp__5825__auto___24691__$1,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24724], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24633,new cljs.core.Keyword(null,"col","col",-1959363084),column_24699,new cljs.core.Keyword(null,"name","name",1843675177),name_24725], null));
});})(seq__24019_24701,chunk__24020_24702,count__24021_24703,i__24022_24704,seq__23901_24635,chunk__23902_24636,count__23903_24637,i__23904_24638,seq__23470_24458,chunk__23471_24459,count__23472_24460,i__23473_24461,map__24064_24721,map__24064_24722__$1,gline_24723,gcol_24724,name_24725,seq__24019_24715__$1,temp__5825__auto___24714__$2,vec__24016_24698,column_24699,column_info_24700,seq__23901_24692__$1,temp__5825__auto___24691__$1,vec__23898_24632,line_24633,columns_24634,seq__23470_24626__$1,temp__5825__auto___24624,inverted))
,cljs.core.sorted_map()));


var G__24729 = cljs.core.next(seq__24019_24715__$1);
var G__24730 = null;
var G__24731 = (0);
var G__24732 = (0);
seq__24019_24701 = G__24729;
chunk__24020_24702 = G__24730;
count__24021_24703 = G__24731;
i__24022_24704 = G__24732;
continue;
}
} else {
}
}
break;
}


var G__24733 = cljs.core.next(seq__23901_24692__$1);
var G__24734 = null;
var G__24735 = (0);
var G__24736 = (0);
seq__23901_24635 = G__24733;
chunk__23902_24636 = G__24734;
count__23903_24637 = G__24735;
i__23904_24638 = G__24736;
continue;
}
} else {
}
}
break;
}


var G__24750 = cljs.core.next(seq__23470_24626__$1);
var G__24751 = null;
var G__24752 = (0);
var G__24753 = (0);
seq__23470_24458 = G__24750;
chunk__23471_24459 = G__24751;
count__23472_24460 = G__24752;
i__23473_24461 = G__24753;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
