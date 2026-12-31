goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23113){
var vec__23114 = p__23113;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23114,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23114,(1),null);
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
var vec__23128 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23128,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23128,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23128,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23128,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23128,(4),null);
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
var vec__23131 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23131,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23131,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23131,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23131,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23131,(4),null);
var vec__23134 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23134,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23134,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23134,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23134,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23134,(4),null);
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
var map__23138 = segmap;
var map__23138__$1 = cljs.core.__destructure_map(map__23138);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23138__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23138__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23138__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23138__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23138__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__23142 = arguments.length;
switch (G__23142) {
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
var vec__23147 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24017 = cljs.core.next(segs__$1);
var G__24018 = nrelseg;
var G__24019 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24017;
relseg__$1 = G__24018;
result__$1 = G__24019;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23147,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23147,(1),null);
var G__24020 = (gline + (1));
var G__24021 = cljs.core.next(lines__$1);
var G__24022 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24023 = result__$1;
gline = G__24020;
lines__$1 = G__24021;
relseg = G__24022;
result = G__24023;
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
var map__23153 = segmap;
var map__23153__$1 = cljs.core.__destructure_map(map__23153);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23153__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23153__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23153__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23153__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23153__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23152_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23152_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23155 = arguments.length;
switch (G__23155) {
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
var vec__23159 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24030 = cljs.core.next(segs__$1);
var G__24031 = nrelseg;
var G__24032 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24030;
relseg__$1 = G__24031;
result__$1 = G__24032;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23159,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23159,(1),null);
var G__24033 = (gline + (1));
var G__24034 = cljs.core.next(lines__$1);
var G__24035 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24036 = result__$1;
gline = G__24033;
lines__$1 = G__24034;
relseg = G__24035;
result = G__24036;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23162){
var vec__23163 = p__23162;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23163,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23166){
var vec__23167 = p__23166;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23167,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23167,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23167,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23167,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23167,(4),null);
var seg = vec__23167;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23170){
var vec__23171 = p__23170;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171,(4),null);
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
var seq__23178 = cljs.core.seq(infos);
var chunk__23179 = null;
var count__23180 = (0);
var i__23181 = (0);
while(true){
if((i__23181 < count__23180)){
var info = chunk__23179.cljs$core$IIndexed$_nth$arity$2(null,i__23181);
var segv_24041 = info__GT_segv(info,source_idx,line,col);
var gline_24042 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24043 = cljs.core.count(cljs.core.deref(lines));
if((gline_24042 > (lc_24043 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23178,chunk__23179,count__23180,i__23181,segv_24041,gline_24042,lc_24043,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24042 - (lc_24043 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24041], null));
});})(seq__23178,chunk__23179,count__23180,i__23181,segv_24041,gline_24042,lc_24043,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23178,chunk__23179,count__23180,i__23181,segv_24041,gline_24042,lc_24043,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24042], null),cljs.core.conj,segv_24041);
});})(seq__23178,chunk__23179,count__23180,i__23181,segv_24041,gline_24042,lc_24043,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24044 = seq__23178;
var G__24045 = chunk__23179;
var G__24046 = count__23180;
var G__24047 = (i__23181 + (1));
seq__23178 = G__24044;
chunk__23179 = G__24045;
count__23180 = G__24046;
i__23181 = G__24047;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23178);
if(temp__5825__auto__){
var seq__23178__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23178__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23178__$1);
var G__24048 = cljs.core.chunk_rest(seq__23178__$1);
var G__24049 = c__5694__auto__;
var G__24050 = cljs.core.count(c__5694__auto__);
var G__24051 = (0);
seq__23178 = G__24048;
chunk__23179 = G__24049;
count__23180 = G__24050;
i__23181 = G__24051;
continue;
} else {
var info = cljs.core.first(seq__23178__$1);
var segv_24064 = info__GT_segv(info,source_idx,line,col);
var gline_24065 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24066 = cljs.core.count(cljs.core.deref(lines));
if((gline_24065 > (lc_24066 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23178,chunk__23179,count__23180,i__23181,segv_24064,gline_24065,lc_24066,info,seq__23178__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24065 - (lc_24066 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24064], null));
});})(seq__23178,chunk__23179,count__23180,i__23181,segv_24064,gline_24065,lc_24066,info,seq__23178__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23178,chunk__23179,count__23180,i__23181,segv_24064,gline_24065,lc_24066,info,seq__23178__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24065], null),cljs.core.conj,segv_24064);
});})(seq__23178,chunk__23179,count__23180,i__23181,segv_24064,gline_24065,lc_24066,info,seq__23178__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24067 = cljs.core.next(seq__23178__$1);
var G__24068 = null;
var G__24069 = (0);
var G__24070 = (0);
seq__23178 = G__24067;
chunk__23179 = G__24068;
count__23180 = G__24069;
i__23181 = G__24070;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23183_24071 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23184_24072 = null;
var count__23185_24073 = (0);
var i__23186_24074 = (0);
while(true){
if((i__23186_24074 < count__23185_24073)){
var vec__23410_24075 = chunk__23184_24072.cljs$core$IIndexed$_nth$arity$2(null,i__23186_24074);
var source_idx_24076 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23410_24075,(0),null);
var vec__23413_24077 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23410_24075,(1),null);
var __24078 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23413_24077,(0),null);
var lines_24079__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23413_24077,(1),null);
var seq__23416_24080 = cljs.core.seq(lines_24079__$1);
var chunk__23417_24081 = null;
var count__23418_24082 = (0);
var i__23419_24083 = (0);
while(true){
if((i__23419_24083 < count__23418_24082)){
var vec__23466_24084 = chunk__23417_24081.cljs$core$IIndexed$_nth$arity$2(null,i__23419_24083);
var line_24085 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23466_24084,(0),null);
var cols_24086 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23466_24084,(1),null);
var seq__23469_24087 = cljs.core.seq(cols_24086);
var chunk__23470_24088 = null;
var count__23471_24089 = (0);
var i__23472_24090 = (0);
while(true){
if((i__23472_24090 < count__23471_24089)){
var vec__23483_24091 = chunk__23470_24088.cljs$core$IIndexed$_nth$arity$2(null,i__23472_24090);
var col_24092 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23483_24091,(0),null);
var infos_24093 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23483_24091,(1),null);
encode_cols(infos_24093,source_idx_24076,line_24085,col_24092);


var G__24096 = seq__23469_24087;
var G__24097 = chunk__23470_24088;
var G__24098 = count__23471_24089;
var G__24099 = (i__23472_24090 + (1));
seq__23469_24087 = G__24096;
chunk__23470_24088 = G__24097;
count__23471_24089 = G__24098;
i__23472_24090 = G__24099;
continue;
} else {
var temp__5825__auto___24100 = cljs.core.seq(seq__23469_24087);
if(temp__5825__auto___24100){
var seq__23469_24101__$1 = temp__5825__auto___24100;
if(cljs.core.chunked_seq_QMARK_(seq__23469_24101__$1)){
var c__5694__auto___24102 = cljs.core.chunk_first(seq__23469_24101__$1);
var G__24103 = cljs.core.chunk_rest(seq__23469_24101__$1);
var G__24104 = c__5694__auto___24102;
var G__24105 = cljs.core.count(c__5694__auto___24102);
var G__24106 = (0);
seq__23469_24087 = G__24103;
chunk__23470_24088 = G__24104;
count__23471_24089 = G__24105;
i__23472_24090 = G__24106;
continue;
} else {
var vec__23490_24107 = cljs.core.first(seq__23469_24101__$1);
var col_24108 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23490_24107,(0),null);
var infos_24109 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23490_24107,(1),null);
encode_cols(infos_24109,source_idx_24076,line_24085,col_24108);


var G__24110 = cljs.core.next(seq__23469_24101__$1);
var G__24111 = null;
var G__24112 = (0);
var G__24113 = (0);
seq__23469_24087 = G__24110;
chunk__23470_24088 = G__24111;
count__23471_24089 = G__24112;
i__23472_24090 = G__24113;
continue;
}
} else {
}
}
break;
}


var G__24114 = seq__23416_24080;
var G__24115 = chunk__23417_24081;
var G__24116 = count__23418_24082;
var G__24117 = (i__23419_24083 + (1));
seq__23416_24080 = G__24114;
chunk__23417_24081 = G__24115;
count__23418_24082 = G__24116;
i__23419_24083 = G__24117;
continue;
} else {
var temp__5825__auto___24118 = cljs.core.seq(seq__23416_24080);
if(temp__5825__auto___24118){
var seq__23416_24119__$1 = temp__5825__auto___24118;
if(cljs.core.chunked_seq_QMARK_(seq__23416_24119__$1)){
var c__5694__auto___24120 = cljs.core.chunk_first(seq__23416_24119__$1);
var G__24121 = cljs.core.chunk_rest(seq__23416_24119__$1);
var G__24122 = c__5694__auto___24120;
var G__24123 = cljs.core.count(c__5694__auto___24120);
var G__24124 = (0);
seq__23416_24080 = G__24121;
chunk__23417_24081 = G__24122;
count__23418_24082 = G__24123;
i__23419_24083 = G__24124;
continue;
} else {
var vec__23502_24127 = cljs.core.first(seq__23416_24119__$1);
var line_24128 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23502_24127,(0),null);
var cols_24129 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23502_24127,(1),null);
var seq__23509_24130 = cljs.core.seq(cols_24129);
var chunk__23510_24131 = null;
var count__23511_24132 = (0);
var i__23512_24133 = (0);
while(true){
if((i__23512_24133 < count__23511_24132)){
var vec__23521_24134 = chunk__23510_24131.cljs$core$IIndexed$_nth$arity$2(null,i__23512_24133);
var col_24135 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23521_24134,(0),null);
var infos_24136 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23521_24134,(1),null);
encode_cols(infos_24136,source_idx_24076,line_24128,col_24135);


var G__24137 = seq__23509_24130;
var G__24138 = chunk__23510_24131;
var G__24139 = count__23511_24132;
var G__24140 = (i__23512_24133 + (1));
seq__23509_24130 = G__24137;
chunk__23510_24131 = G__24138;
count__23511_24132 = G__24139;
i__23512_24133 = G__24140;
continue;
} else {
var temp__5825__auto___24141__$1 = cljs.core.seq(seq__23509_24130);
if(temp__5825__auto___24141__$1){
var seq__23509_24142__$1 = temp__5825__auto___24141__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23509_24142__$1)){
var c__5694__auto___24143 = cljs.core.chunk_first(seq__23509_24142__$1);
var G__24144 = cljs.core.chunk_rest(seq__23509_24142__$1);
var G__24145 = c__5694__auto___24143;
var G__24146 = cljs.core.count(c__5694__auto___24143);
var G__24147 = (0);
seq__23509_24130 = G__24144;
chunk__23510_24131 = G__24145;
count__23511_24132 = G__24146;
i__23512_24133 = G__24147;
continue;
} else {
var vec__23524_24148 = cljs.core.first(seq__23509_24142__$1);
var col_24149 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23524_24148,(0),null);
var infos_24150 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23524_24148,(1),null);
encode_cols(infos_24150,source_idx_24076,line_24128,col_24149);


var G__24151 = cljs.core.next(seq__23509_24142__$1);
var G__24152 = null;
var G__24153 = (0);
var G__24154 = (0);
seq__23509_24130 = G__24151;
chunk__23510_24131 = G__24152;
count__23511_24132 = G__24153;
i__23512_24133 = G__24154;
continue;
}
} else {
}
}
break;
}


var G__24155 = cljs.core.next(seq__23416_24119__$1);
var G__24156 = null;
var G__24157 = (0);
var G__24158 = (0);
seq__23416_24080 = G__24155;
chunk__23417_24081 = G__24156;
count__23418_24082 = G__24157;
i__23419_24083 = G__24158;
continue;
}
} else {
}
}
break;
}


var G__24159 = seq__23183_24071;
var G__24160 = chunk__23184_24072;
var G__24161 = count__23185_24073;
var G__24162 = (i__23186_24074 + (1));
seq__23183_24071 = G__24159;
chunk__23184_24072 = G__24160;
count__23185_24073 = G__24161;
i__23186_24074 = G__24162;
continue;
} else {
var temp__5825__auto___24163 = cljs.core.seq(seq__23183_24071);
if(temp__5825__auto___24163){
var seq__23183_24172__$1 = temp__5825__auto___24163;
if(cljs.core.chunked_seq_QMARK_(seq__23183_24172__$1)){
var c__5694__auto___24173 = cljs.core.chunk_first(seq__23183_24172__$1);
var G__24174 = cljs.core.chunk_rest(seq__23183_24172__$1);
var G__24175 = c__5694__auto___24173;
var G__24176 = cljs.core.count(c__5694__auto___24173);
var G__24177 = (0);
seq__23183_24071 = G__24174;
chunk__23184_24072 = G__24175;
count__23185_24073 = G__24176;
i__23186_24074 = G__24177;
continue;
} else {
var vec__23528_24178 = cljs.core.first(seq__23183_24172__$1);
var source_idx_24179 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23528_24178,(0),null);
var vec__23531_24180 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23528_24178,(1),null);
var __24181 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23531_24180,(0),null);
var lines_24182__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23531_24180,(1),null);
var seq__23534_24185 = cljs.core.seq(lines_24182__$1);
var chunk__23535_24186 = null;
var count__23536_24187 = (0);
var i__23537_24188 = (0);
while(true){
if((i__23537_24188 < count__23536_24187)){
var vec__23599_24189 = chunk__23535_24186.cljs$core$IIndexed$_nth$arity$2(null,i__23537_24188);
var line_24190 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23599_24189,(0),null);
var cols_24191 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23599_24189,(1),null);
var seq__23602_24192 = cljs.core.seq(cols_24191);
var chunk__23603_24193 = null;
var count__23604_24194 = (0);
var i__23605_24195 = (0);
while(true){
if((i__23605_24195 < count__23604_24194)){
var vec__23621_24196 = chunk__23603_24193.cljs$core$IIndexed$_nth$arity$2(null,i__23605_24195);
var col_24197 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23621_24196,(0),null);
var infos_24198 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23621_24196,(1),null);
encode_cols(infos_24198,source_idx_24179,line_24190,col_24197);


var G__24199 = seq__23602_24192;
var G__24200 = chunk__23603_24193;
var G__24201 = count__23604_24194;
var G__24202 = (i__23605_24195 + (1));
seq__23602_24192 = G__24199;
chunk__23603_24193 = G__24200;
count__23604_24194 = G__24201;
i__23605_24195 = G__24202;
continue;
} else {
var temp__5825__auto___24203__$1 = cljs.core.seq(seq__23602_24192);
if(temp__5825__auto___24203__$1){
var seq__23602_24204__$1 = temp__5825__auto___24203__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23602_24204__$1)){
var c__5694__auto___24205 = cljs.core.chunk_first(seq__23602_24204__$1);
var G__24206 = cljs.core.chunk_rest(seq__23602_24204__$1);
var G__24207 = c__5694__auto___24205;
var G__24208 = cljs.core.count(c__5694__auto___24205);
var G__24209 = (0);
seq__23602_24192 = G__24206;
chunk__23603_24193 = G__24207;
count__23604_24194 = G__24208;
i__23605_24195 = G__24209;
continue;
} else {
var vec__23626_24210 = cljs.core.first(seq__23602_24204__$1);
var col_24211 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23626_24210,(0),null);
var infos_24212 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23626_24210,(1),null);
encode_cols(infos_24212,source_idx_24179,line_24190,col_24211);


var G__24213 = cljs.core.next(seq__23602_24204__$1);
var G__24214 = null;
var G__24215 = (0);
var G__24216 = (0);
seq__23602_24192 = G__24213;
chunk__23603_24193 = G__24214;
count__23604_24194 = G__24215;
i__23605_24195 = G__24216;
continue;
}
} else {
}
}
break;
}


var G__24217 = seq__23534_24185;
var G__24218 = chunk__23535_24186;
var G__24219 = count__23536_24187;
var G__24220 = (i__23537_24188 + (1));
seq__23534_24185 = G__24217;
chunk__23535_24186 = G__24218;
count__23536_24187 = G__24219;
i__23537_24188 = G__24220;
continue;
} else {
var temp__5825__auto___24221__$1 = cljs.core.seq(seq__23534_24185);
if(temp__5825__auto___24221__$1){
var seq__23534_24222__$1 = temp__5825__auto___24221__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23534_24222__$1)){
var c__5694__auto___24223 = cljs.core.chunk_first(seq__23534_24222__$1);
var G__24224 = cljs.core.chunk_rest(seq__23534_24222__$1);
var G__24225 = c__5694__auto___24223;
var G__24226 = cljs.core.count(c__5694__auto___24223);
var G__24227 = (0);
seq__23534_24185 = G__24224;
chunk__23535_24186 = G__24225;
count__23536_24187 = G__24226;
i__23537_24188 = G__24227;
continue;
} else {
var vec__23632_24228 = cljs.core.first(seq__23534_24222__$1);
var line_24229 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23632_24228,(0),null);
var cols_24230 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23632_24228,(1),null);
var seq__23635_24231 = cljs.core.seq(cols_24230);
var chunk__23636_24232 = null;
var count__23637_24233 = (0);
var i__23638_24234 = (0);
while(true){
if((i__23638_24234 < count__23637_24233)){
var vec__23652_24235 = chunk__23636_24232.cljs$core$IIndexed$_nth$arity$2(null,i__23638_24234);
var col_24236 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23652_24235,(0),null);
var infos_24237 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23652_24235,(1),null);
encode_cols(infos_24237,source_idx_24179,line_24229,col_24236);


var G__24238 = seq__23635_24231;
var G__24239 = chunk__23636_24232;
var G__24240 = count__23637_24233;
var G__24241 = (i__23638_24234 + (1));
seq__23635_24231 = G__24238;
chunk__23636_24232 = G__24239;
count__23637_24233 = G__24240;
i__23638_24234 = G__24241;
continue;
} else {
var temp__5825__auto___24242__$2 = cljs.core.seq(seq__23635_24231);
if(temp__5825__auto___24242__$2){
var seq__23635_24253__$1 = temp__5825__auto___24242__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23635_24253__$1)){
var c__5694__auto___24254 = cljs.core.chunk_first(seq__23635_24253__$1);
var G__24255 = cljs.core.chunk_rest(seq__23635_24253__$1);
var G__24256 = c__5694__auto___24254;
var G__24257 = cljs.core.count(c__5694__auto___24254);
var G__24258 = (0);
seq__23635_24231 = G__24255;
chunk__23636_24232 = G__24256;
count__23637_24233 = G__24257;
i__23638_24234 = G__24258;
continue;
} else {
var vec__23655_24259 = cljs.core.first(seq__23635_24253__$1);
var col_24260 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23655_24259,(0),null);
var infos_24261 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23655_24259,(1),null);
encode_cols(infos_24261,source_idx_24179,line_24229,col_24260);


var G__24262 = cljs.core.next(seq__23635_24253__$1);
var G__24263 = null;
var G__24264 = (0);
var G__24265 = (0);
seq__23635_24231 = G__24262;
chunk__23636_24232 = G__24263;
count__23637_24233 = G__24264;
i__23638_24234 = G__24265;
continue;
}
} else {
}
}
break;
}


var G__24266 = cljs.core.next(seq__23534_24222__$1);
var G__24267 = null;
var G__24268 = (0);
var G__24269 = (0);
seq__23534_24185 = G__24266;
chunk__23535_24186 = G__24267;
count__23536_24187 = G__24268;
i__23537_24188 = G__24269;
continue;
}
} else {
}
}
break;
}


var G__24270 = cljs.core.next(seq__23183_24172__$1);
var G__24271 = null;
var G__24272 = (0);
var G__24273 = (0);
seq__23183_24071 = G__24270;
chunk__23184_24072 = G__24271;
count__23185_24073 = G__24272;
i__23186_24074 = G__24273;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23658 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23175_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23175_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23176_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23176_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23177_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23177_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23662 = G__23658;
cljs.source_map.goog$module$goog$object.set(G__23662,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23662;
} else {
return G__23658;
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
var vec__23665 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23665,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23665,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23669 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23669,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23669,(1),null);
var G__24276 = cljs.core.next(col_map_seq);
var G__24277 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23669,col,infos,vec__23665,line,col_map){
return (function (v,p__23673){
var map__23674 = p__23673;
var map__23674__$1 = cljs.core.__destructure_map(map__23674);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23674__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23674__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23669,col,infos,vec__23665,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24276;
new_cols = G__24277;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24303 = cljs.core.next(line_map_seq);
var G__24304 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24303;
new_lines = G__24304;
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
var seq__23677_24307 = cljs.core.seq(reverse_map);
var chunk__23678_24308 = null;
var count__23679_24309 = (0);
var i__23680_24310 = (0);
while(true){
if((i__23680_24310 < count__23679_24309)){
var vec__23840_24311 = chunk__23678_24308.cljs$core$IIndexed$_nth$arity$2(null,i__23680_24310);
var line_24312 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23840_24311,(0),null);
var columns_24313 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23840_24311,(1),null);
var seq__23844_24316 = cljs.core.seq(columns_24313);
var chunk__23845_24317 = null;
var count__23846_24318 = (0);
var i__23847_24319 = (0);
while(true){
if((i__23847_24319 < count__23846_24318)){
var vec__23889_24320 = chunk__23845_24317.cljs$core$IIndexed$_nth$arity$2(null,i__23847_24319);
var column_24321 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23889_24320,(0),null);
var column_info_24322 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23889_24320,(1),null);
var seq__23892_24323 = cljs.core.seq(column_info_24322);
var chunk__23893_24324 = null;
var count__23894_24325 = (0);
var i__23895_24326 = (0);
while(true){
if((i__23895_24326 < count__23894_24325)){
var map__23903_24327 = chunk__23893_24324.cljs$core$IIndexed$_nth$arity$2(null,i__23895_24326);
var map__23903_24328__$1 = cljs.core.__destructure_map(map__23903_24327);
var gline_24329 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23903_24328__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24330 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23903_24328__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24331 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23903_24328__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24329], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23892_24323,chunk__23893_24324,count__23894_24325,i__23895_24326,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23903_24327,map__23903_24328__$1,gline_24329,gcol_24330,name_24331,vec__23889_24320,column_24321,column_info_24322,vec__23840_24311,line_24312,columns_24313,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24330], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24312,new cljs.core.Keyword(null,"col","col",-1959363084),column_24321,new cljs.core.Keyword(null,"name","name",1843675177),name_24331], null));
});})(seq__23892_24323,chunk__23893_24324,count__23894_24325,i__23895_24326,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23903_24327,map__23903_24328__$1,gline_24329,gcol_24330,name_24331,vec__23889_24320,column_24321,column_info_24322,vec__23840_24311,line_24312,columns_24313,inverted))
,cljs.core.sorted_map()));


var G__24335 = seq__23892_24323;
var G__24336 = chunk__23893_24324;
var G__24337 = count__23894_24325;
var G__24338 = (i__23895_24326 + (1));
seq__23892_24323 = G__24335;
chunk__23893_24324 = G__24336;
count__23894_24325 = G__24337;
i__23895_24326 = G__24338;
continue;
} else {
var temp__5825__auto___24340 = cljs.core.seq(seq__23892_24323);
if(temp__5825__auto___24340){
var seq__23892_24341__$1 = temp__5825__auto___24340;
if(cljs.core.chunked_seq_QMARK_(seq__23892_24341__$1)){
var c__5694__auto___24342 = cljs.core.chunk_first(seq__23892_24341__$1);
var G__24344 = cljs.core.chunk_rest(seq__23892_24341__$1);
var G__24345 = c__5694__auto___24342;
var G__24346 = cljs.core.count(c__5694__auto___24342);
var G__24347 = (0);
seq__23892_24323 = G__24344;
chunk__23893_24324 = G__24345;
count__23894_24325 = G__24346;
i__23895_24326 = G__24347;
continue;
} else {
var map__23907_24357 = cljs.core.first(seq__23892_24341__$1);
var map__23907_24358__$1 = cljs.core.__destructure_map(map__23907_24357);
var gline_24359 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23907_24358__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24360 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23907_24358__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24361 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23907_24358__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24359], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23892_24323,chunk__23893_24324,count__23894_24325,i__23895_24326,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23907_24357,map__23907_24358__$1,gline_24359,gcol_24360,name_24361,seq__23892_24341__$1,temp__5825__auto___24340,vec__23889_24320,column_24321,column_info_24322,vec__23840_24311,line_24312,columns_24313,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24360], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24312,new cljs.core.Keyword(null,"col","col",-1959363084),column_24321,new cljs.core.Keyword(null,"name","name",1843675177),name_24361], null));
});})(seq__23892_24323,chunk__23893_24324,count__23894_24325,i__23895_24326,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23907_24357,map__23907_24358__$1,gline_24359,gcol_24360,name_24361,seq__23892_24341__$1,temp__5825__auto___24340,vec__23889_24320,column_24321,column_info_24322,vec__23840_24311,line_24312,columns_24313,inverted))
,cljs.core.sorted_map()));


var G__24362 = cljs.core.next(seq__23892_24341__$1);
var G__24363 = null;
var G__24364 = (0);
var G__24365 = (0);
seq__23892_24323 = G__24362;
chunk__23893_24324 = G__24363;
count__23894_24325 = G__24364;
i__23895_24326 = G__24365;
continue;
}
} else {
}
}
break;
}


var G__24366 = seq__23844_24316;
var G__24367 = chunk__23845_24317;
var G__24368 = count__23846_24318;
var G__24369 = (i__23847_24319 + (1));
seq__23844_24316 = G__24366;
chunk__23845_24317 = G__24367;
count__23846_24318 = G__24368;
i__23847_24319 = G__24369;
continue;
} else {
var temp__5825__auto___24372 = cljs.core.seq(seq__23844_24316);
if(temp__5825__auto___24372){
var seq__23844_24373__$1 = temp__5825__auto___24372;
if(cljs.core.chunked_seq_QMARK_(seq__23844_24373__$1)){
var c__5694__auto___24374 = cljs.core.chunk_first(seq__23844_24373__$1);
var G__24375 = cljs.core.chunk_rest(seq__23844_24373__$1);
var G__24376 = c__5694__auto___24374;
var G__24377 = cljs.core.count(c__5694__auto___24374);
var G__24378 = (0);
seq__23844_24316 = G__24375;
chunk__23845_24317 = G__24376;
count__23846_24318 = G__24377;
i__23847_24319 = G__24378;
continue;
} else {
var vec__23910_24379 = cljs.core.first(seq__23844_24373__$1);
var column_24380 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23910_24379,(0),null);
var column_info_24381 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23910_24379,(1),null);
var seq__23915_24382 = cljs.core.seq(column_info_24381);
var chunk__23916_24383 = null;
var count__23917_24384 = (0);
var i__23918_24385 = (0);
while(true){
if((i__23918_24385 < count__23917_24384)){
var map__23927_24386 = chunk__23916_24383.cljs$core$IIndexed$_nth$arity$2(null,i__23918_24385);
var map__23927_24387__$1 = cljs.core.__destructure_map(map__23927_24386);
var gline_24388 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23927_24387__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24389 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23927_24387__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24390 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23927_24387__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24388], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23915_24382,chunk__23916_24383,count__23917_24384,i__23918_24385,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23927_24386,map__23927_24387__$1,gline_24388,gcol_24389,name_24390,vec__23910_24379,column_24380,column_info_24381,seq__23844_24373__$1,temp__5825__auto___24372,vec__23840_24311,line_24312,columns_24313,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24389], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24312,new cljs.core.Keyword(null,"col","col",-1959363084),column_24380,new cljs.core.Keyword(null,"name","name",1843675177),name_24390], null));
});})(seq__23915_24382,chunk__23916_24383,count__23917_24384,i__23918_24385,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23927_24386,map__23927_24387__$1,gline_24388,gcol_24389,name_24390,vec__23910_24379,column_24380,column_info_24381,seq__23844_24373__$1,temp__5825__auto___24372,vec__23840_24311,line_24312,columns_24313,inverted))
,cljs.core.sorted_map()));


var G__24397 = seq__23915_24382;
var G__24398 = chunk__23916_24383;
var G__24399 = count__23917_24384;
var G__24400 = (i__23918_24385 + (1));
seq__23915_24382 = G__24397;
chunk__23916_24383 = G__24398;
count__23917_24384 = G__24399;
i__23918_24385 = G__24400;
continue;
} else {
var temp__5825__auto___24401__$1 = cljs.core.seq(seq__23915_24382);
if(temp__5825__auto___24401__$1){
var seq__23915_24402__$1 = temp__5825__auto___24401__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23915_24402__$1)){
var c__5694__auto___24403 = cljs.core.chunk_first(seq__23915_24402__$1);
var G__24404 = cljs.core.chunk_rest(seq__23915_24402__$1);
var G__24405 = c__5694__auto___24403;
var G__24406 = cljs.core.count(c__5694__auto___24403);
var G__24407 = (0);
seq__23915_24382 = G__24404;
chunk__23916_24383 = G__24405;
count__23917_24384 = G__24406;
i__23918_24385 = G__24407;
continue;
} else {
var map__23932_24408 = cljs.core.first(seq__23915_24402__$1);
var map__23932_24409__$1 = cljs.core.__destructure_map(map__23932_24408);
var gline_24410 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23932_24409__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24411 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23932_24409__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24412 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23932_24409__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24410], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23915_24382,chunk__23916_24383,count__23917_24384,i__23918_24385,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23932_24408,map__23932_24409__$1,gline_24410,gcol_24411,name_24412,seq__23915_24402__$1,temp__5825__auto___24401__$1,vec__23910_24379,column_24380,column_info_24381,seq__23844_24373__$1,temp__5825__auto___24372,vec__23840_24311,line_24312,columns_24313,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24411], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24312,new cljs.core.Keyword(null,"col","col",-1959363084),column_24380,new cljs.core.Keyword(null,"name","name",1843675177),name_24412], null));
});})(seq__23915_24382,chunk__23916_24383,count__23917_24384,i__23918_24385,seq__23844_24316,chunk__23845_24317,count__23846_24318,i__23847_24319,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23932_24408,map__23932_24409__$1,gline_24410,gcol_24411,name_24412,seq__23915_24402__$1,temp__5825__auto___24401__$1,vec__23910_24379,column_24380,column_info_24381,seq__23844_24373__$1,temp__5825__auto___24372,vec__23840_24311,line_24312,columns_24313,inverted))
,cljs.core.sorted_map()));


var G__24418 = cljs.core.next(seq__23915_24402__$1);
var G__24419 = null;
var G__24420 = (0);
var G__24421 = (0);
seq__23915_24382 = G__24418;
chunk__23916_24383 = G__24419;
count__23917_24384 = G__24420;
i__23918_24385 = G__24421;
continue;
}
} else {
}
}
break;
}


var G__24422 = cljs.core.next(seq__23844_24373__$1);
var G__24423 = null;
var G__24424 = (0);
var G__24425 = (0);
seq__23844_24316 = G__24422;
chunk__23845_24317 = G__24423;
count__23846_24318 = G__24424;
i__23847_24319 = G__24425;
continue;
}
} else {
}
}
break;
}


var G__24426 = seq__23677_24307;
var G__24427 = chunk__23678_24308;
var G__24428 = count__23679_24309;
var G__24429 = (i__23680_24310 + (1));
seq__23677_24307 = G__24426;
chunk__23678_24308 = G__24427;
count__23679_24309 = G__24428;
i__23680_24310 = G__24429;
continue;
} else {
var temp__5825__auto___24430 = cljs.core.seq(seq__23677_24307);
if(temp__5825__auto___24430){
var seq__23677_24431__$1 = temp__5825__auto___24430;
if(cljs.core.chunked_seq_QMARK_(seq__23677_24431__$1)){
var c__5694__auto___24432 = cljs.core.chunk_first(seq__23677_24431__$1);
var G__24433 = cljs.core.chunk_rest(seq__23677_24431__$1);
var G__24434 = c__5694__auto___24432;
var G__24435 = cljs.core.count(c__5694__auto___24432);
var G__24436 = (0);
seq__23677_24307 = G__24433;
chunk__23678_24308 = G__24434;
count__23679_24309 = G__24435;
i__23680_24310 = G__24436;
continue;
} else {
var vec__23934_24437 = cljs.core.first(seq__23677_24431__$1);
var line_24438 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23934_24437,(0),null);
var columns_24439 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23934_24437,(1),null);
var seq__23937_24440 = cljs.core.seq(columns_24439);
var chunk__23938_24441 = null;
var count__23939_24442 = (0);
var i__23940_24443 = (0);
while(true){
if((i__23940_24443 < count__23939_24442)){
var vec__23979_24444 = chunk__23938_24441.cljs$core$IIndexed$_nth$arity$2(null,i__23940_24443);
var column_24445 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23979_24444,(0),null);
var column_info_24446 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23979_24444,(1),null);
var seq__23984_24447 = cljs.core.seq(column_info_24446);
var chunk__23985_24448 = null;
var count__23986_24449 = (0);
var i__23987_24450 = (0);
while(true){
if((i__23987_24450 < count__23986_24449)){
var map__23992_24451 = chunk__23985_24448.cljs$core$IIndexed$_nth$arity$2(null,i__23987_24450);
var map__23992_24452__$1 = cljs.core.__destructure_map(map__23992_24451);
var gline_24453 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23992_24452__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24454 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23992_24452__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24455 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23992_24452__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24453], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23984_24447,chunk__23985_24448,count__23986_24449,i__23987_24450,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23992_24451,map__23992_24452__$1,gline_24453,gcol_24454,name_24455,vec__23979_24444,column_24445,column_info_24446,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24454], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24438,new cljs.core.Keyword(null,"col","col",-1959363084),column_24445,new cljs.core.Keyword(null,"name","name",1843675177),name_24455], null));
});})(seq__23984_24447,chunk__23985_24448,count__23986_24449,i__23987_24450,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23992_24451,map__23992_24452__$1,gline_24453,gcol_24454,name_24455,vec__23979_24444,column_24445,column_info_24446,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted))
,cljs.core.sorted_map()));


var G__24468 = seq__23984_24447;
var G__24469 = chunk__23985_24448;
var G__24470 = count__23986_24449;
var G__24471 = (i__23987_24450 + (1));
seq__23984_24447 = G__24468;
chunk__23985_24448 = G__24469;
count__23986_24449 = G__24470;
i__23987_24450 = G__24471;
continue;
} else {
var temp__5825__auto___24472__$1 = cljs.core.seq(seq__23984_24447);
if(temp__5825__auto___24472__$1){
var seq__23984_24473__$1 = temp__5825__auto___24472__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23984_24473__$1)){
var c__5694__auto___24474 = cljs.core.chunk_first(seq__23984_24473__$1);
var G__24475 = cljs.core.chunk_rest(seq__23984_24473__$1);
var G__24476 = c__5694__auto___24474;
var G__24477 = cljs.core.count(c__5694__auto___24474);
var G__24478 = (0);
seq__23984_24447 = G__24475;
chunk__23985_24448 = G__24476;
count__23986_24449 = G__24477;
i__23987_24450 = G__24478;
continue;
} else {
var map__23993_24479 = cljs.core.first(seq__23984_24473__$1);
var map__23993_24480__$1 = cljs.core.__destructure_map(map__23993_24479);
var gline_24481 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23993_24480__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24482 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23993_24480__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24483 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23993_24480__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24481], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23984_24447,chunk__23985_24448,count__23986_24449,i__23987_24450,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23993_24479,map__23993_24480__$1,gline_24481,gcol_24482,name_24483,seq__23984_24473__$1,temp__5825__auto___24472__$1,vec__23979_24444,column_24445,column_info_24446,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24482], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24438,new cljs.core.Keyword(null,"col","col",-1959363084),column_24445,new cljs.core.Keyword(null,"name","name",1843675177),name_24483], null));
});})(seq__23984_24447,chunk__23985_24448,count__23986_24449,i__23987_24450,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__23993_24479,map__23993_24480__$1,gline_24481,gcol_24482,name_24483,seq__23984_24473__$1,temp__5825__auto___24472__$1,vec__23979_24444,column_24445,column_info_24446,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted))
,cljs.core.sorted_map()));


var G__24484 = cljs.core.next(seq__23984_24473__$1);
var G__24485 = null;
var G__24486 = (0);
var G__24487 = (0);
seq__23984_24447 = G__24484;
chunk__23985_24448 = G__24485;
count__23986_24449 = G__24486;
i__23987_24450 = G__24487;
continue;
}
} else {
}
}
break;
}


var G__24488 = seq__23937_24440;
var G__24489 = chunk__23938_24441;
var G__24490 = count__23939_24442;
var G__24491 = (i__23940_24443 + (1));
seq__23937_24440 = G__24488;
chunk__23938_24441 = G__24489;
count__23939_24442 = G__24490;
i__23940_24443 = G__24491;
continue;
} else {
var temp__5825__auto___24492__$1 = cljs.core.seq(seq__23937_24440);
if(temp__5825__auto___24492__$1){
var seq__23937_24493__$1 = temp__5825__auto___24492__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23937_24493__$1)){
var c__5694__auto___24494 = cljs.core.chunk_first(seq__23937_24493__$1);
var G__24495 = cljs.core.chunk_rest(seq__23937_24493__$1);
var G__24496 = c__5694__auto___24494;
var G__24497 = cljs.core.count(c__5694__auto___24494);
var G__24498 = (0);
seq__23937_24440 = G__24495;
chunk__23938_24441 = G__24496;
count__23939_24442 = G__24497;
i__23940_24443 = G__24498;
continue;
} else {
var vec__23994_24499 = cljs.core.first(seq__23937_24493__$1);
var column_24500 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23994_24499,(0),null);
var column_info_24501 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23994_24499,(1),null);
var seq__23997_24502 = cljs.core.seq(column_info_24501);
var chunk__23998_24503 = null;
var count__23999_24504 = (0);
var i__24000_24505 = (0);
while(true){
if((i__24000_24505 < count__23999_24504)){
var map__24004_24506 = chunk__23998_24503.cljs$core$IIndexed$_nth$arity$2(null,i__24000_24505);
var map__24004_24507__$1 = cljs.core.__destructure_map(map__24004_24506);
var gline_24508 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24004_24507__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24509 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24004_24507__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24510 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24004_24507__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24508], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23997_24502,chunk__23998_24503,count__23999_24504,i__24000_24505,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__24004_24506,map__24004_24507__$1,gline_24508,gcol_24509,name_24510,vec__23994_24499,column_24500,column_info_24501,seq__23937_24493__$1,temp__5825__auto___24492__$1,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24509], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24438,new cljs.core.Keyword(null,"col","col",-1959363084),column_24500,new cljs.core.Keyword(null,"name","name",1843675177),name_24510], null));
});})(seq__23997_24502,chunk__23998_24503,count__23999_24504,i__24000_24505,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__24004_24506,map__24004_24507__$1,gline_24508,gcol_24509,name_24510,vec__23994_24499,column_24500,column_info_24501,seq__23937_24493__$1,temp__5825__auto___24492__$1,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted))
,cljs.core.sorted_map()));


var G__24521 = seq__23997_24502;
var G__24522 = chunk__23998_24503;
var G__24523 = count__23999_24504;
var G__24524 = (i__24000_24505 + (1));
seq__23997_24502 = G__24521;
chunk__23998_24503 = G__24522;
count__23999_24504 = G__24523;
i__24000_24505 = G__24524;
continue;
} else {
var temp__5825__auto___24525__$2 = cljs.core.seq(seq__23997_24502);
if(temp__5825__auto___24525__$2){
var seq__23997_24526__$1 = temp__5825__auto___24525__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23997_24526__$1)){
var c__5694__auto___24527 = cljs.core.chunk_first(seq__23997_24526__$1);
var G__24528 = cljs.core.chunk_rest(seq__23997_24526__$1);
var G__24529 = c__5694__auto___24527;
var G__24530 = cljs.core.count(c__5694__auto___24527);
var G__24531 = (0);
seq__23997_24502 = G__24528;
chunk__23998_24503 = G__24529;
count__23999_24504 = G__24530;
i__24000_24505 = G__24531;
continue;
} else {
var map__24008_24532 = cljs.core.first(seq__23997_24526__$1);
var map__24008_24533__$1 = cljs.core.__destructure_map(map__24008_24532);
var gline_24534 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24008_24533__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24535 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24008_24533__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24536 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24008_24533__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24534], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23997_24502,chunk__23998_24503,count__23999_24504,i__24000_24505,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__24008_24532,map__24008_24533__$1,gline_24534,gcol_24535,name_24536,seq__23997_24526__$1,temp__5825__auto___24525__$2,vec__23994_24499,column_24500,column_info_24501,seq__23937_24493__$1,temp__5825__auto___24492__$1,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24535], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24438,new cljs.core.Keyword(null,"col","col",-1959363084),column_24500,new cljs.core.Keyword(null,"name","name",1843675177),name_24536], null));
});})(seq__23997_24502,chunk__23998_24503,count__23999_24504,i__24000_24505,seq__23937_24440,chunk__23938_24441,count__23939_24442,i__23940_24443,seq__23677_24307,chunk__23678_24308,count__23679_24309,i__23680_24310,map__24008_24532,map__24008_24533__$1,gline_24534,gcol_24535,name_24536,seq__23997_24526__$1,temp__5825__auto___24525__$2,vec__23994_24499,column_24500,column_info_24501,seq__23937_24493__$1,temp__5825__auto___24492__$1,vec__23934_24437,line_24438,columns_24439,seq__23677_24431__$1,temp__5825__auto___24430,inverted))
,cljs.core.sorted_map()));


var G__24542 = cljs.core.next(seq__23997_24526__$1);
var G__24543 = null;
var G__24544 = (0);
var G__24545 = (0);
seq__23997_24502 = G__24542;
chunk__23998_24503 = G__24543;
count__23999_24504 = G__24544;
i__24000_24505 = G__24545;
continue;
}
} else {
}
}
break;
}


var G__24546 = cljs.core.next(seq__23937_24493__$1);
var G__24547 = null;
var G__24548 = (0);
var G__24549 = (0);
seq__23937_24440 = G__24546;
chunk__23938_24441 = G__24547;
count__23939_24442 = G__24548;
i__23940_24443 = G__24549;
continue;
}
} else {
}
}
break;
}


var G__24550 = cljs.core.next(seq__23677_24431__$1);
var G__24551 = null;
var G__24552 = (0);
var G__24553 = (0);
seq__23677_24307 = G__24550;
chunk__23678_24308 = G__24551;
count__23679_24309 = G__24552;
i__23680_24310 = G__24553;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
