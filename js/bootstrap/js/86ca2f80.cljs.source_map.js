goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23101){
var vec__23102 = p__23101;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23102,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23102,(1),null);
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
var vec__23119 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23119,(4),null);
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
var vec__23135 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23135,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23135,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23135,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23135,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23135,(4),null);
var vec__23138 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23138,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23138,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23138,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23138,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23138,(4),null);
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
var map__23149 = segmap;
var map__23149__$1 = cljs.core.__destructure_map(map__23149);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23149__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23149__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23149__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23149__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23149__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__23162 = arguments.length;
switch (G__23162) {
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
var vec__23181 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24580 = cljs.core.next(segs__$1);
var G__24581 = nrelseg;
var G__24582 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24580;
relseg__$1 = G__24581;
result__$1 = G__24582;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23181,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23181,(1),null);
var G__24583 = (gline + (1));
var G__24584 = cljs.core.next(lines__$1);
var G__24585 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24586 = result__$1;
gline = G__24583;
lines__$1 = G__24584;
relseg = G__24585;
result = G__24586;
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
var map__23197 = segmap;
var map__23197__$1 = cljs.core.__destructure_map(map__23197);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23197__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23197__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23197__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23197__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23197__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23194_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23194_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23201 = arguments.length;
switch (G__23201) {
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
var vec__23218 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24599 = cljs.core.next(segs__$1);
var G__24600 = nrelseg;
var G__24601 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24599;
relseg__$1 = G__24600;
result__$1 = G__24601;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23218,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23218,(1),null);
var G__24602 = (gline + (1));
var G__24603 = cljs.core.next(lines__$1);
var G__24604 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24605 = result__$1;
gline = G__24602;
lines__$1 = G__24603;
relseg = G__24604;
result = G__24605;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23229){
var vec__23230 = p__23229;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23230,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23230,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23230,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23230,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23230,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23237){
var vec__23238 = p__23237;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23238,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23238,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23238,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23238,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23238,(4),null);
var seg = vec__23238;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23247){
var vec__23248 = p__23247;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23248,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23248,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23248,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23248,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23248,(4),null);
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
var seq__23269 = cljs.core.seq(infos);
var chunk__23270 = null;
var count__23271 = (0);
var i__23272 = (0);
while(true){
if((i__23272 < count__23271)){
var info = chunk__23270.cljs$core$IIndexed$_nth$arity$2(null,i__23272);
var segv_24617 = info__GT_segv(info,source_idx,line,col);
var gline_24618 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24619 = cljs.core.count(cljs.core.deref(lines));
if((gline_24618 > (lc_24619 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23269,chunk__23270,count__23271,i__23272,segv_24617,gline_24618,lc_24619,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24618 - (lc_24619 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24617], null));
});})(seq__23269,chunk__23270,count__23271,i__23272,segv_24617,gline_24618,lc_24619,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23269,chunk__23270,count__23271,i__23272,segv_24617,gline_24618,lc_24619,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24618], null),cljs.core.conj,segv_24617);
});})(seq__23269,chunk__23270,count__23271,i__23272,segv_24617,gline_24618,lc_24619,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24623 = seq__23269;
var G__24624 = chunk__23270;
var G__24625 = count__23271;
var G__24626 = (i__23272 + (1));
seq__23269 = G__24623;
chunk__23270 = G__24624;
count__23271 = G__24625;
i__23272 = G__24626;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23269);
if(temp__5825__auto__){
var seq__23269__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23269__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23269__$1);
var G__24630 = cljs.core.chunk_rest(seq__23269__$1);
var G__24631 = c__5694__auto__;
var G__24632 = cljs.core.count(c__5694__auto__);
var G__24633 = (0);
seq__23269 = G__24630;
chunk__23270 = G__24631;
count__23271 = G__24632;
i__23272 = G__24633;
continue;
} else {
var info = cljs.core.first(seq__23269__$1);
var segv_24634 = info__GT_segv(info,source_idx,line,col);
var gline_24635 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24636 = cljs.core.count(cljs.core.deref(lines));
if((gline_24635 > (lc_24636 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23269,chunk__23270,count__23271,i__23272,segv_24634,gline_24635,lc_24636,info,seq__23269__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24635 - (lc_24636 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24634], null));
});})(seq__23269,chunk__23270,count__23271,i__23272,segv_24634,gline_24635,lc_24636,info,seq__23269__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23269,chunk__23270,count__23271,i__23272,segv_24634,gline_24635,lc_24636,info,seq__23269__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24635], null),cljs.core.conj,segv_24634);
});})(seq__23269,chunk__23270,count__23271,i__23272,segv_24634,gline_24635,lc_24636,info,seq__23269__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24637 = cljs.core.next(seq__23269__$1);
var G__24638 = null;
var G__24639 = (0);
var G__24640 = (0);
seq__23269 = G__24637;
chunk__23270 = G__24638;
count__23271 = G__24639;
i__23272 = G__24640;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23286_24641 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23287_24642 = null;
var count__23288_24643 = (0);
var i__23289_24644 = (0);
while(true){
if((i__23289_24644 < count__23288_24643)){
var vec__23489_24645 = chunk__23287_24642.cljs$core$IIndexed$_nth$arity$2(null,i__23289_24644);
var source_idx_24646 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23489_24645,(0),null);
var vec__23492_24647 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23489_24645,(1),null);
var __24648 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23492_24647,(0),null);
var lines_24649__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23492_24647,(1),null);
var seq__23495_24650 = cljs.core.seq(lines_24649__$1);
var chunk__23496_24651 = null;
var count__23497_24652 = (0);
var i__23498_24653 = (0);
while(true){
if((i__23498_24653 < count__23497_24652)){
var vec__23543_24654 = chunk__23496_24651.cljs$core$IIndexed$_nth$arity$2(null,i__23498_24653);
var line_24655 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23543_24654,(0),null);
var cols_24656 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23543_24654,(1),null);
var seq__23546_24657 = cljs.core.seq(cols_24656);
var chunk__23547_24658 = null;
var count__23548_24659 = (0);
var i__23549_24660 = (0);
while(true){
if((i__23549_24660 < count__23548_24659)){
var vec__23561_24665 = chunk__23547_24658.cljs$core$IIndexed$_nth$arity$2(null,i__23549_24660);
var col_24666 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23561_24665,(0),null);
var infos_24667 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23561_24665,(1),null);
encode_cols(infos_24667,source_idx_24646,line_24655,col_24666);


var G__24668 = seq__23546_24657;
var G__24669 = chunk__23547_24658;
var G__24670 = count__23548_24659;
var G__24671 = (i__23549_24660 + (1));
seq__23546_24657 = G__24668;
chunk__23547_24658 = G__24669;
count__23548_24659 = G__24670;
i__23549_24660 = G__24671;
continue;
} else {
var temp__5825__auto___24672 = cljs.core.seq(seq__23546_24657);
if(temp__5825__auto___24672){
var seq__23546_24673__$1 = temp__5825__auto___24672;
if(cljs.core.chunked_seq_QMARK_(seq__23546_24673__$1)){
var c__5694__auto___24674 = cljs.core.chunk_first(seq__23546_24673__$1);
var G__24675 = cljs.core.chunk_rest(seq__23546_24673__$1);
var G__24676 = c__5694__auto___24674;
var G__24677 = cljs.core.count(c__5694__auto___24674);
var G__24678 = (0);
seq__23546_24657 = G__24675;
chunk__23547_24658 = G__24676;
count__23548_24659 = G__24677;
i__23549_24660 = G__24678;
continue;
} else {
var vec__23566_24679 = cljs.core.first(seq__23546_24673__$1);
var col_24680 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566_24679,(0),null);
var infos_24681 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23566_24679,(1),null);
encode_cols(infos_24681,source_idx_24646,line_24655,col_24680);


var G__24684 = cljs.core.next(seq__23546_24673__$1);
var G__24685 = null;
var G__24686 = (0);
var G__24687 = (0);
seq__23546_24657 = G__24684;
chunk__23547_24658 = G__24685;
count__23548_24659 = G__24686;
i__23549_24660 = G__24687;
continue;
}
} else {
}
}
break;
}


var G__24689 = seq__23495_24650;
var G__24690 = chunk__23496_24651;
var G__24691 = count__23497_24652;
var G__24692 = (i__23498_24653 + (1));
seq__23495_24650 = G__24689;
chunk__23496_24651 = G__24690;
count__23497_24652 = G__24691;
i__23498_24653 = G__24692;
continue;
} else {
var temp__5825__auto___24693 = cljs.core.seq(seq__23495_24650);
if(temp__5825__auto___24693){
var seq__23495_24694__$1 = temp__5825__auto___24693;
if(cljs.core.chunked_seq_QMARK_(seq__23495_24694__$1)){
var c__5694__auto___24695 = cljs.core.chunk_first(seq__23495_24694__$1);
var G__24696 = cljs.core.chunk_rest(seq__23495_24694__$1);
var G__24697 = c__5694__auto___24695;
var G__24698 = cljs.core.count(c__5694__auto___24695);
var G__24699 = (0);
seq__23495_24650 = G__24696;
chunk__23496_24651 = G__24697;
count__23497_24652 = G__24698;
i__23498_24653 = G__24699;
continue;
} else {
var vec__23569_24700 = cljs.core.first(seq__23495_24694__$1);
var line_24701 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23569_24700,(0),null);
var cols_24702 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23569_24700,(1),null);
var seq__23572_24703 = cljs.core.seq(cols_24702);
var chunk__23573_24704 = null;
var count__23574_24705 = (0);
var i__23575_24706 = (0);
while(true){
if((i__23575_24706 < count__23574_24705)){
var vec__23596_24707 = chunk__23573_24704.cljs$core$IIndexed$_nth$arity$2(null,i__23575_24706);
var col_24708 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23596_24707,(0),null);
var infos_24709 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23596_24707,(1),null);
encode_cols(infos_24709,source_idx_24646,line_24701,col_24708);


var G__24711 = seq__23572_24703;
var G__24712 = chunk__23573_24704;
var G__24713 = count__23574_24705;
var G__24714 = (i__23575_24706 + (1));
seq__23572_24703 = G__24711;
chunk__23573_24704 = G__24712;
count__23574_24705 = G__24713;
i__23575_24706 = G__24714;
continue;
} else {
var temp__5825__auto___24715__$1 = cljs.core.seq(seq__23572_24703);
if(temp__5825__auto___24715__$1){
var seq__23572_24716__$1 = temp__5825__auto___24715__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23572_24716__$1)){
var c__5694__auto___24717 = cljs.core.chunk_first(seq__23572_24716__$1);
var G__24718 = cljs.core.chunk_rest(seq__23572_24716__$1);
var G__24719 = c__5694__auto___24717;
var G__24720 = cljs.core.count(c__5694__auto___24717);
var G__24721 = (0);
seq__23572_24703 = G__24718;
chunk__23573_24704 = G__24719;
count__23574_24705 = G__24720;
i__23575_24706 = G__24721;
continue;
} else {
var vec__23600_24722 = cljs.core.first(seq__23572_24716__$1);
var col_24723 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23600_24722,(0),null);
var infos_24724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23600_24722,(1),null);
encode_cols(infos_24724,source_idx_24646,line_24701,col_24723);


var G__24725 = cljs.core.next(seq__23572_24716__$1);
var G__24726 = null;
var G__24727 = (0);
var G__24728 = (0);
seq__23572_24703 = G__24725;
chunk__23573_24704 = G__24726;
count__23574_24705 = G__24727;
i__23575_24706 = G__24728;
continue;
}
} else {
}
}
break;
}


var G__24729 = cljs.core.next(seq__23495_24694__$1);
var G__24730 = null;
var G__24731 = (0);
var G__24732 = (0);
seq__23495_24650 = G__24729;
chunk__23496_24651 = G__24730;
count__23497_24652 = G__24731;
i__23498_24653 = G__24732;
continue;
}
} else {
}
}
break;
}


var G__24733 = seq__23286_24641;
var G__24734 = chunk__23287_24642;
var G__24735 = count__23288_24643;
var G__24736 = (i__23289_24644 + (1));
seq__23286_24641 = G__24733;
chunk__23287_24642 = G__24734;
count__23288_24643 = G__24735;
i__23289_24644 = G__24736;
continue;
} else {
var temp__5825__auto___24738 = cljs.core.seq(seq__23286_24641);
if(temp__5825__auto___24738){
var seq__23286_24742__$1 = temp__5825__auto___24738;
if(cljs.core.chunked_seq_QMARK_(seq__23286_24742__$1)){
var c__5694__auto___24743 = cljs.core.chunk_first(seq__23286_24742__$1);
var G__24744 = cljs.core.chunk_rest(seq__23286_24742__$1);
var G__24745 = c__5694__auto___24743;
var G__24746 = cljs.core.count(c__5694__auto___24743);
var G__24747 = (0);
seq__23286_24641 = G__24744;
chunk__23287_24642 = G__24745;
count__23288_24643 = G__24746;
i__23289_24644 = G__24747;
continue;
} else {
var vec__23622_24748 = cljs.core.first(seq__23286_24742__$1);
var source_idx_24749 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23622_24748,(0),null);
var vec__23625_24750 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23622_24748,(1),null);
var __24751 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23625_24750,(0),null);
var lines_24752__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23625_24750,(1),null);
var seq__23628_24753 = cljs.core.seq(lines_24752__$1);
var chunk__23629_24754 = null;
var count__23630_24755 = (0);
var i__23631_24756 = (0);
while(true){
if((i__23631_24756 < count__23630_24755)){
var vec__23679_24757 = chunk__23629_24754.cljs$core$IIndexed$_nth$arity$2(null,i__23631_24756);
var line_24758 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23679_24757,(0),null);
var cols_24759 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23679_24757,(1),null);
var seq__23682_24760 = cljs.core.seq(cols_24759);
var chunk__23683_24761 = null;
var count__23684_24762 = (0);
var i__23685_24763 = (0);
while(true){
if((i__23685_24763 < count__23684_24762)){
var vec__23696_24764 = chunk__23683_24761.cljs$core$IIndexed$_nth$arity$2(null,i__23685_24763);
var col_24765 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23696_24764,(0),null);
var infos_24766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23696_24764,(1),null);
encode_cols(infos_24766,source_idx_24749,line_24758,col_24765);


var G__24767 = seq__23682_24760;
var G__24768 = chunk__23683_24761;
var G__24769 = count__23684_24762;
var G__24770 = (i__23685_24763 + (1));
seq__23682_24760 = G__24767;
chunk__23683_24761 = G__24768;
count__23684_24762 = G__24769;
i__23685_24763 = G__24770;
continue;
} else {
var temp__5825__auto___24771__$1 = cljs.core.seq(seq__23682_24760);
if(temp__5825__auto___24771__$1){
var seq__23682_24772__$1 = temp__5825__auto___24771__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23682_24772__$1)){
var c__5694__auto___24773 = cljs.core.chunk_first(seq__23682_24772__$1);
var G__24774 = cljs.core.chunk_rest(seq__23682_24772__$1);
var G__24775 = c__5694__auto___24773;
var G__24776 = cljs.core.count(c__5694__auto___24773);
var G__24777 = (0);
seq__23682_24760 = G__24774;
chunk__23683_24761 = G__24775;
count__23684_24762 = G__24776;
i__23685_24763 = G__24777;
continue;
} else {
var vec__23703_24778 = cljs.core.first(seq__23682_24772__$1);
var col_24779 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23703_24778,(0),null);
var infos_24780 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23703_24778,(1),null);
encode_cols(infos_24780,source_idx_24749,line_24758,col_24779);


var G__24781 = cljs.core.next(seq__23682_24772__$1);
var G__24782 = null;
var G__24783 = (0);
var G__24784 = (0);
seq__23682_24760 = G__24781;
chunk__23683_24761 = G__24782;
count__23684_24762 = G__24783;
i__23685_24763 = G__24784;
continue;
}
} else {
}
}
break;
}


var G__24789 = seq__23628_24753;
var G__24790 = chunk__23629_24754;
var G__24791 = count__23630_24755;
var G__24792 = (i__23631_24756 + (1));
seq__23628_24753 = G__24789;
chunk__23629_24754 = G__24790;
count__23630_24755 = G__24791;
i__23631_24756 = G__24792;
continue;
} else {
var temp__5825__auto___24793__$1 = cljs.core.seq(seq__23628_24753);
if(temp__5825__auto___24793__$1){
var seq__23628_24794__$1 = temp__5825__auto___24793__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23628_24794__$1)){
var c__5694__auto___24795 = cljs.core.chunk_first(seq__23628_24794__$1);
var G__24796 = cljs.core.chunk_rest(seq__23628_24794__$1);
var G__24797 = c__5694__auto___24795;
var G__24798 = cljs.core.count(c__5694__auto___24795);
var G__24799 = (0);
seq__23628_24753 = G__24796;
chunk__23629_24754 = G__24797;
count__23630_24755 = G__24798;
i__23631_24756 = G__24799;
continue;
} else {
var vec__23706_24800 = cljs.core.first(seq__23628_24794__$1);
var line_24801 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23706_24800,(0),null);
var cols_24802 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23706_24800,(1),null);
var seq__23709_24803 = cljs.core.seq(cols_24802);
var chunk__23710_24804 = null;
var count__23711_24805 = (0);
var i__23712_24806 = (0);
while(true){
if((i__23712_24806 < count__23711_24805)){
var vec__23733_24807 = chunk__23710_24804.cljs$core$IIndexed$_nth$arity$2(null,i__23712_24806);
var col_24808 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23733_24807,(0),null);
var infos_24809 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23733_24807,(1),null);
encode_cols(infos_24809,source_idx_24749,line_24801,col_24808);


var G__24810 = seq__23709_24803;
var G__24811 = chunk__23710_24804;
var G__24812 = count__23711_24805;
var G__24813 = (i__23712_24806 + (1));
seq__23709_24803 = G__24810;
chunk__23710_24804 = G__24811;
count__23711_24805 = G__24812;
i__23712_24806 = G__24813;
continue;
} else {
var temp__5825__auto___24814__$2 = cljs.core.seq(seq__23709_24803);
if(temp__5825__auto___24814__$2){
var seq__23709_24815__$1 = temp__5825__auto___24814__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23709_24815__$1)){
var c__5694__auto___24816 = cljs.core.chunk_first(seq__23709_24815__$1);
var G__24817 = cljs.core.chunk_rest(seq__23709_24815__$1);
var G__24818 = c__5694__auto___24816;
var G__24819 = cljs.core.count(c__5694__auto___24816);
var G__24820 = (0);
seq__23709_24803 = G__24817;
chunk__23710_24804 = G__24818;
count__23711_24805 = G__24819;
i__23712_24806 = G__24820;
continue;
} else {
var vec__23740_24821 = cljs.core.first(seq__23709_24815__$1);
var col_24822 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23740_24821,(0),null);
var infos_24823 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23740_24821,(1),null);
encode_cols(infos_24823,source_idx_24749,line_24801,col_24822);


var G__24825 = cljs.core.next(seq__23709_24815__$1);
var G__24826 = null;
var G__24827 = (0);
var G__24828 = (0);
seq__23709_24803 = G__24825;
chunk__23710_24804 = G__24826;
count__23711_24805 = G__24827;
i__23712_24806 = G__24828;
continue;
}
} else {
}
}
break;
}


var G__24829 = cljs.core.next(seq__23628_24794__$1);
var G__24830 = null;
var G__24831 = (0);
var G__24832 = (0);
seq__23628_24753 = G__24829;
chunk__23629_24754 = G__24830;
count__23630_24755 = G__24831;
i__23631_24756 = G__24832;
continue;
}
} else {
}
}
break;
}


var G__24833 = cljs.core.next(seq__23286_24742__$1);
var G__24834 = null;
var G__24835 = (0);
var G__24836 = (0);
seq__23286_24641 = G__24833;
chunk__23287_24642 = G__24834;
count__23288_24643 = G__24835;
i__23289_24644 = G__24836;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23744 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23255_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23255_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23256_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23256_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23257_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23257_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23756 = G__23744;
cljs.source_map.goog$module$goog$object.set(G__23756,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23756;
} else {
return G__23744;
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
var vec__23761 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23761,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23761,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23766 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23766,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23766,(1),null);
var G__24844 = cljs.core.next(col_map_seq);
var G__24845 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23766,col,infos,vec__23761,line,col_map){
return (function (v,p__23769){
var map__23770 = p__23769;
var map__23770__$1 = cljs.core.__destructure_map(map__23770);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23770__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23770__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23766,col,infos,vec__23761,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24844;
new_cols = G__24845;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24846 = cljs.core.next(line_map_seq);
var G__24847 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24846;
new_lines = G__24847;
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
var seq__23771_24848 = cljs.core.seq(reverse_map);
var chunk__23772_24849 = null;
var count__23773_24850 = (0);
var i__23774_24851 = (0);
while(true){
if((i__23774_24851 < count__23773_24850)){
var vec__24173_24852 = chunk__23772_24849.cljs$core$IIndexed$_nth$arity$2(null,i__23774_24851);
var line_24853 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24173_24852,(0),null);
var columns_24854 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24173_24852,(1),null);
var seq__24176_24855 = cljs.core.seq(columns_24854);
var chunk__24177_24856 = null;
var count__24178_24857 = (0);
var i__24179_24858 = (0);
while(true){
if((i__24179_24858 < count__24178_24857)){
var vec__24269_24859 = chunk__24177_24856.cljs$core$IIndexed$_nth$arity$2(null,i__24179_24858);
var column_24860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24269_24859,(0),null);
var column_info_24861 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24269_24859,(1),null);
var seq__24272_24862 = cljs.core.seq(column_info_24861);
var chunk__24273_24863 = null;
var count__24274_24864 = (0);
var i__24275_24865 = (0);
while(true){
if((i__24275_24865 < count__24274_24864)){
var map__24282_24868 = chunk__24273_24863.cljs$core$IIndexed$_nth$arity$2(null,i__24275_24865);
var map__24282_24869__$1 = cljs.core.__destructure_map(map__24282_24868);
var gline_24870 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24282_24869__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24871 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24282_24869__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24872 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24282_24869__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24870], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24272_24862,chunk__24273_24863,count__24274_24864,i__24275_24865,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24282_24868,map__24282_24869__$1,gline_24870,gcol_24871,name_24872,vec__24269_24859,column_24860,column_info_24861,vec__24173_24852,line_24853,columns_24854,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24871], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24853,new cljs.core.Keyword(null,"col","col",-1959363084),column_24860,new cljs.core.Keyword(null,"name","name",1843675177),name_24872], null));
});})(seq__24272_24862,chunk__24273_24863,count__24274_24864,i__24275_24865,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24282_24868,map__24282_24869__$1,gline_24870,gcol_24871,name_24872,vec__24269_24859,column_24860,column_info_24861,vec__24173_24852,line_24853,columns_24854,inverted))
,cljs.core.sorted_map()));


var G__24879 = seq__24272_24862;
var G__24880 = chunk__24273_24863;
var G__24881 = count__24274_24864;
var G__24882 = (i__24275_24865 + (1));
seq__24272_24862 = G__24879;
chunk__24273_24863 = G__24880;
count__24274_24864 = G__24881;
i__24275_24865 = G__24882;
continue;
} else {
var temp__5825__auto___24884 = cljs.core.seq(seq__24272_24862);
if(temp__5825__auto___24884){
var seq__24272_24885__$1 = temp__5825__auto___24884;
if(cljs.core.chunked_seq_QMARK_(seq__24272_24885__$1)){
var c__5694__auto___24886 = cljs.core.chunk_first(seq__24272_24885__$1);
var G__24887 = cljs.core.chunk_rest(seq__24272_24885__$1);
var G__24888 = c__5694__auto___24886;
var G__24889 = cljs.core.count(c__5694__auto___24886);
var G__24890 = (0);
seq__24272_24862 = G__24887;
chunk__24273_24863 = G__24888;
count__24274_24864 = G__24889;
i__24275_24865 = G__24890;
continue;
} else {
var map__24283_24891 = cljs.core.first(seq__24272_24885__$1);
var map__24283_24892__$1 = cljs.core.__destructure_map(map__24283_24891);
var gline_24893 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24283_24892__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24894 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24283_24892__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24895 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24283_24892__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24893], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24272_24862,chunk__24273_24863,count__24274_24864,i__24275_24865,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24283_24891,map__24283_24892__$1,gline_24893,gcol_24894,name_24895,seq__24272_24885__$1,temp__5825__auto___24884,vec__24269_24859,column_24860,column_info_24861,vec__24173_24852,line_24853,columns_24854,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24894], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24853,new cljs.core.Keyword(null,"col","col",-1959363084),column_24860,new cljs.core.Keyword(null,"name","name",1843675177),name_24895], null));
});})(seq__24272_24862,chunk__24273_24863,count__24274_24864,i__24275_24865,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24283_24891,map__24283_24892__$1,gline_24893,gcol_24894,name_24895,seq__24272_24885__$1,temp__5825__auto___24884,vec__24269_24859,column_24860,column_info_24861,vec__24173_24852,line_24853,columns_24854,inverted))
,cljs.core.sorted_map()));


var G__24896 = cljs.core.next(seq__24272_24885__$1);
var G__24897 = null;
var G__24898 = (0);
var G__24899 = (0);
seq__24272_24862 = G__24896;
chunk__24273_24863 = G__24897;
count__24274_24864 = G__24898;
i__24275_24865 = G__24899;
continue;
}
} else {
}
}
break;
}


var G__24900 = seq__24176_24855;
var G__24901 = chunk__24177_24856;
var G__24902 = count__24178_24857;
var G__24903 = (i__24179_24858 + (1));
seq__24176_24855 = G__24900;
chunk__24177_24856 = G__24901;
count__24178_24857 = G__24902;
i__24179_24858 = G__24903;
continue;
} else {
var temp__5825__auto___24904 = cljs.core.seq(seq__24176_24855);
if(temp__5825__auto___24904){
var seq__24176_24905__$1 = temp__5825__auto___24904;
if(cljs.core.chunked_seq_QMARK_(seq__24176_24905__$1)){
var c__5694__auto___24906 = cljs.core.chunk_first(seq__24176_24905__$1);
var G__24908 = cljs.core.chunk_rest(seq__24176_24905__$1);
var G__24909 = c__5694__auto___24906;
var G__24910 = cljs.core.count(c__5694__auto___24906);
var G__24911 = (0);
seq__24176_24855 = G__24908;
chunk__24177_24856 = G__24909;
count__24178_24857 = G__24910;
i__24179_24858 = G__24911;
continue;
} else {
var vec__24304_24915 = cljs.core.first(seq__24176_24905__$1);
var column_24916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24304_24915,(0),null);
var column_info_24917 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24304_24915,(1),null);
var seq__24311_24918 = cljs.core.seq(column_info_24917);
var chunk__24312_24919 = null;
var count__24313_24920 = (0);
var i__24314_24921 = (0);
while(true){
if((i__24314_24921 < count__24313_24920)){
var map__24339_24922 = chunk__24312_24919.cljs$core$IIndexed$_nth$arity$2(null,i__24314_24921);
var map__24339_24923__$1 = cljs.core.__destructure_map(map__24339_24922);
var gline_24924 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24339_24923__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24925 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24339_24923__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24926 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24339_24923__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24924], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24311_24918,chunk__24312_24919,count__24313_24920,i__24314_24921,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24339_24922,map__24339_24923__$1,gline_24924,gcol_24925,name_24926,vec__24304_24915,column_24916,column_info_24917,seq__24176_24905__$1,temp__5825__auto___24904,vec__24173_24852,line_24853,columns_24854,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24925], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24853,new cljs.core.Keyword(null,"col","col",-1959363084),column_24916,new cljs.core.Keyword(null,"name","name",1843675177),name_24926], null));
});})(seq__24311_24918,chunk__24312_24919,count__24313_24920,i__24314_24921,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24339_24922,map__24339_24923__$1,gline_24924,gcol_24925,name_24926,vec__24304_24915,column_24916,column_info_24917,seq__24176_24905__$1,temp__5825__auto___24904,vec__24173_24852,line_24853,columns_24854,inverted))
,cljs.core.sorted_map()));


var G__24930 = seq__24311_24918;
var G__24931 = chunk__24312_24919;
var G__24932 = count__24313_24920;
var G__24933 = (i__24314_24921 + (1));
seq__24311_24918 = G__24930;
chunk__24312_24919 = G__24931;
count__24313_24920 = G__24932;
i__24314_24921 = G__24933;
continue;
} else {
var temp__5825__auto___24935__$1 = cljs.core.seq(seq__24311_24918);
if(temp__5825__auto___24935__$1){
var seq__24311_24936__$1 = temp__5825__auto___24935__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24311_24936__$1)){
var c__5694__auto___24937 = cljs.core.chunk_first(seq__24311_24936__$1);
var G__24938 = cljs.core.chunk_rest(seq__24311_24936__$1);
var G__24939 = c__5694__auto___24937;
var G__24940 = cljs.core.count(c__5694__auto___24937);
var G__24941 = (0);
seq__24311_24918 = G__24938;
chunk__24312_24919 = G__24939;
count__24313_24920 = G__24940;
i__24314_24921 = G__24941;
continue;
} else {
var map__24343_24942 = cljs.core.first(seq__24311_24936__$1);
var map__24343_24943__$1 = cljs.core.__destructure_map(map__24343_24942);
var gline_24944 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24343_24943__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24945 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24343_24943__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24946 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24343_24943__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24944], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24311_24918,chunk__24312_24919,count__24313_24920,i__24314_24921,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24343_24942,map__24343_24943__$1,gline_24944,gcol_24945,name_24946,seq__24311_24936__$1,temp__5825__auto___24935__$1,vec__24304_24915,column_24916,column_info_24917,seq__24176_24905__$1,temp__5825__auto___24904,vec__24173_24852,line_24853,columns_24854,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24945], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24853,new cljs.core.Keyword(null,"col","col",-1959363084),column_24916,new cljs.core.Keyword(null,"name","name",1843675177),name_24946], null));
});})(seq__24311_24918,chunk__24312_24919,count__24313_24920,i__24314_24921,seq__24176_24855,chunk__24177_24856,count__24178_24857,i__24179_24858,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24343_24942,map__24343_24943__$1,gline_24944,gcol_24945,name_24946,seq__24311_24936__$1,temp__5825__auto___24935__$1,vec__24304_24915,column_24916,column_info_24917,seq__24176_24905__$1,temp__5825__auto___24904,vec__24173_24852,line_24853,columns_24854,inverted))
,cljs.core.sorted_map()));


var G__24947 = cljs.core.next(seq__24311_24936__$1);
var G__24948 = null;
var G__24949 = (0);
var G__24950 = (0);
seq__24311_24918 = G__24947;
chunk__24312_24919 = G__24948;
count__24313_24920 = G__24949;
i__24314_24921 = G__24950;
continue;
}
} else {
}
}
break;
}


var G__24951 = cljs.core.next(seq__24176_24905__$1);
var G__24952 = null;
var G__24953 = (0);
var G__24954 = (0);
seq__24176_24855 = G__24951;
chunk__24177_24856 = G__24952;
count__24178_24857 = G__24953;
i__24179_24858 = G__24954;
continue;
}
} else {
}
}
break;
}


var G__24955 = seq__23771_24848;
var G__24956 = chunk__23772_24849;
var G__24957 = count__23773_24850;
var G__24958 = (i__23774_24851 + (1));
seq__23771_24848 = G__24955;
chunk__23772_24849 = G__24956;
count__23773_24850 = G__24957;
i__23774_24851 = G__24958;
continue;
} else {
var temp__5825__auto___24959 = cljs.core.seq(seq__23771_24848);
if(temp__5825__auto___24959){
var seq__23771_24960__$1 = temp__5825__auto___24959;
if(cljs.core.chunked_seq_QMARK_(seq__23771_24960__$1)){
var c__5694__auto___24961 = cljs.core.chunk_first(seq__23771_24960__$1);
var G__24962 = cljs.core.chunk_rest(seq__23771_24960__$1);
var G__24963 = c__5694__auto___24961;
var G__24964 = cljs.core.count(c__5694__auto___24961);
var G__24965 = (0);
seq__23771_24848 = G__24962;
chunk__23772_24849 = G__24963;
count__23773_24850 = G__24964;
i__23774_24851 = G__24965;
continue;
} else {
var vec__24369_24966 = cljs.core.first(seq__23771_24960__$1);
var line_24967 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24369_24966,(0),null);
var columns_24968 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24369_24966,(1),null);
var seq__24374_24969 = cljs.core.seq(columns_24968);
var chunk__24375_24970 = null;
var count__24376_24971 = (0);
var i__24377_24972 = (0);
while(true){
if((i__24377_24972 < count__24376_24971)){
var vec__24470_24973 = chunk__24375_24970.cljs$core$IIndexed$_nth$arity$2(null,i__24377_24972);
var column_24974 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24470_24973,(0),null);
var column_info_24975 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24470_24973,(1),null);
var seq__24474_24976 = cljs.core.seq(column_info_24975);
var chunk__24475_24977 = null;
var count__24476_24978 = (0);
var i__24477_24979 = (0);
while(true){
if((i__24477_24979 < count__24476_24978)){
var map__24496_24980 = chunk__24475_24977.cljs$core$IIndexed$_nth$arity$2(null,i__24477_24979);
var map__24496_24981__$1 = cljs.core.__destructure_map(map__24496_24980);
var gline_24982 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24496_24981__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24983 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24496_24981__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24984 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24496_24981__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24982], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24474_24976,chunk__24475_24977,count__24476_24978,i__24477_24979,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24496_24980,map__24496_24981__$1,gline_24982,gcol_24983,name_24984,vec__24470_24973,column_24974,column_info_24975,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24983], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24967,new cljs.core.Keyword(null,"col","col",-1959363084),column_24974,new cljs.core.Keyword(null,"name","name",1843675177),name_24984], null));
});})(seq__24474_24976,chunk__24475_24977,count__24476_24978,i__24477_24979,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24496_24980,map__24496_24981__$1,gline_24982,gcol_24983,name_24984,vec__24470_24973,column_24974,column_info_24975,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted))
,cljs.core.sorted_map()));


var G__24988 = seq__24474_24976;
var G__24989 = chunk__24475_24977;
var G__24990 = count__24476_24978;
var G__24991 = (i__24477_24979 + (1));
seq__24474_24976 = G__24988;
chunk__24475_24977 = G__24989;
count__24476_24978 = G__24990;
i__24477_24979 = G__24991;
continue;
} else {
var temp__5825__auto___24992__$1 = cljs.core.seq(seq__24474_24976);
if(temp__5825__auto___24992__$1){
var seq__24474_24993__$1 = temp__5825__auto___24992__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24474_24993__$1)){
var c__5694__auto___24994 = cljs.core.chunk_first(seq__24474_24993__$1);
var G__24995 = cljs.core.chunk_rest(seq__24474_24993__$1);
var G__24996 = c__5694__auto___24994;
var G__24997 = cljs.core.count(c__5694__auto___24994);
var G__24998 = (0);
seq__24474_24976 = G__24995;
chunk__24475_24977 = G__24996;
count__24476_24978 = G__24997;
i__24477_24979 = G__24998;
continue;
} else {
var map__24508_25003 = cljs.core.first(seq__24474_24993__$1);
var map__24508_25004__$1 = cljs.core.__destructure_map(map__24508_25003);
var gline_25005 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24508_25004__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25006 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24508_25004__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25007 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24508_25004__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25005], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24474_24976,chunk__24475_24977,count__24476_24978,i__24477_24979,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24508_25003,map__24508_25004__$1,gline_25005,gcol_25006,name_25007,seq__24474_24993__$1,temp__5825__auto___24992__$1,vec__24470_24973,column_24974,column_info_24975,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25006], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24967,new cljs.core.Keyword(null,"col","col",-1959363084),column_24974,new cljs.core.Keyword(null,"name","name",1843675177),name_25007], null));
});})(seq__24474_24976,chunk__24475_24977,count__24476_24978,i__24477_24979,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24508_25003,map__24508_25004__$1,gline_25005,gcol_25006,name_25007,seq__24474_24993__$1,temp__5825__auto___24992__$1,vec__24470_24973,column_24974,column_info_24975,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted))
,cljs.core.sorted_map()));


var G__25009 = cljs.core.next(seq__24474_24993__$1);
var G__25010 = null;
var G__25011 = (0);
var G__25012 = (0);
seq__24474_24976 = G__25009;
chunk__24475_24977 = G__25010;
count__24476_24978 = G__25011;
i__24477_24979 = G__25012;
continue;
}
} else {
}
}
break;
}


var G__25013 = seq__24374_24969;
var G__25014 = chunk__24375_24970;
var G__25015 = count__24376_24971;
var G__25016 = (i__24377_24972 + (1));
seq__24374_24969 = G__25013;
chunk__24375_24970 = G__25014;
count__24376_24971 = G__25015;
i__24377_24972 = G__25016;
continue;
} else {
var temp__5825__auto___25017__$1 = cljs.core.seq(seq__24374_24969);
if(temp__5825__auto___25017__$1){
var seq__24374_25018__$1 = temp__5825__auto___25017__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24374_25018__$1)){
var c__5694__auto___25019 = cljs.core.chunk_first(seq__24374_25018__$1);
var G__25020 = cljs.core.chunk_rest(seq__24374_25018__$1);
var G__25021 = c__5694__auto___25019;
var G__25022 = cljs.core.count(c__5694__auto___25019);
var G__25023 = (0);
seq__24374_24969 = G__25020;
chunk__24375_24970 = G__25021;
count__24376_24971 = G__25022;
i__24377_24972 = G__25023;
continue;
} else {
var vec__24509_25024 = cljs.core.first(seq__24374_25018__$1);
var column_25025 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24509_25024,(0),null);
var column_info_25026 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24509_25024,(1),null);
var seq__24512_25027 = cljs.core.seq(column_info_25026);
var chunk__24513_25028 = null;
var count__24514_25029 = (0);
var i__24515_25030 = (0);
while(true){
if((i__24515_25030 < count__24514_25029)){
var map__24552_25032 = chunk__24513_25028.cljs$core$IIndexed$_nth$arity$2(null,i__24515_25030);
var map__24552_25033__$1 = cljs.core.__destructure_map(map__24552_25032);
var gline_25034 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24552_25033__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25035 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24552_25033__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25036 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24552_25033__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25034], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24512_25027,chunk__24513_25028,count__24514_25029,i__24515_25030,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24552_25032,map__24552_25033__$1,gline_25034,gcol_25035,name_25036,vec__24509_25024,column_25025,column_info_25026,seq__24374_25018__$1,temp__5825__auto___25017__$1,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25035], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24967,new cljs.core.Keyword(null,"col","col",-1959363084),column_25025,new cljs.core.Keyword(null,"name","name",1843675177),name_25036], null));
});})(seq__24512_25027,chunk__24513_25028,count__24514_25029,i__24515_25030,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24552_25032,map__24552_25033__$1,gline_25034,gcol_25035,name_25036,vec__24509_25024,column_25025,column_info_25026,seq__24374_25018__$1,temp__5825__auto___25017__$1,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted))
,cljs.core.sorted_map()));


var G__25038 = seq__24512_25027;
var G__25039 = chunk__24513_25028;
var G__25040 = count__24514_25029;
var G__25041 = (i__24515_25030 + (1));
seq__24512_25027 = G__25038;
chunk__24513_25028 = G__25039;
count__24514_25029 = G__25040;
i__24515_25030 = G__25041;
continue;
} else {
var temp__5825__auto___25042__$2 = cljs.core.seq(seq__24512_25027);
if(temp__5825__auto___25042__$2){
var seq__24512_25043__$1 = temp__5825__auto___25042__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24512_25043__$1)){
var c__5694__auto___25044 = cljs.core.chunk_first(seq__24512_25043__$1);
var G__25045 = cljs.core.chunk_rest(seq__24512_25043__$1);
var G__25046 = c__5694__auto___25044;
var G__25047 = cljs.core.count(c__5694__auto___25044);
var G__25048 = (0);
seq__24512_25027 = G__25045;
chunk__24513_25028 = G__25046;
count__24514_25029 = G__25047;
i__24515_25030 = G__25048;
continue;
} else {
var map__24553_25049 = cljs.core.first(seq__24512_25043__$1);
var map__24553_25050__$1 = cljs.core.__destructure_map(map__24553_25049);
var gline_25051 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24553_25050__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_25052 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24553_25050__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_25053 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24553_25050__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_25051], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24512_25027,chunk__24513_25028,count__24514_25029,i__24515_25030,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24553_25049,map__24553_25050__$1,gline_25051,gcol_25052,name_25053,seq__24512_25043__$1,temp__5825__auto___25042__$2,vec__24509_25024,column_25025,column_info_25026,seq__24374_25018__$1,temp__5825__auto___25017__$1,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_25052], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24967,new cljs.core.Keyword(null,"col","col",-1959363084),column_25025,new cljs.core.Keyword(null,"name","name",1843675177),name_25053], null));
});})(seq__24512_25027,chunk__24513_25028,count__24514_25029,i__24515_25030,seq__24374_24969,chunk__24375_24970,count__24376_24971,i__24377_24972,seq__23771_24848,chunk__23772_24849,count__23773_24850,i__23774_24851,map__24553_25049,map__24553_25050__$1,gline_25051,gcol_25052,name_25053,seq__24512_25043__$1,temp__5825__auto___25042__$2,vec__24509_25024,column_25025,column_info_25026,seq__24374_25018__$1,temp__5825__auto___25017__$1,vec__24369_24966,line_24967,columns_24968,seq__23771_24960__$1,temp__5825__auto___24959,inverted))
,cljs.core.sorted_map()));


var G__25055 = cljs.core.next(seq__24512_25043__$1);
var G__25056 = null;
var G__25057 = (0);
var G__25058 = (0);
seq__24512_25027 = G__25055;
chunk__24513_25028 = G__25056;
count__24514_25029 = G__25057;
i__24515_25030 = G__25058;
continue;
}
} else {
}
}
break;
}


var G__25059 = cljs.core.next(seq__24374_25018__$1);
var G__25060 = null;
var G__25061 = (0);
var G__25062 = (0);
seq__24374_24969 = G__25059;
chunk__24375_24970 = G__25060;
count__24376_24971 = G__25061;
i__24377_24972 = G__25062;
continue;
}
} else {
}
}
break;
}


var G__25063 = cljs.core.next(seq__23771_24960__$1);
var G__25064 = null;
var G__25065 = (0);
var G__25066 = (0);
seq__23771_24848 = G__25063;
chunk__23772_24849 = G__25064;
count__23773_24850 = G__25065;
i__23774_24851 = G__25066;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
