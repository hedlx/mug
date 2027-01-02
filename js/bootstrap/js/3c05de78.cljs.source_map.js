goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__21507){
var vec__21508 = p__21507;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21508,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21508,(1),null);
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
var vec__21511 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21511,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21511,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21511,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21511,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21511,(4),null);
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
var vec__21519 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21519,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21519,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21519,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21519,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21519,(4),null);
var vec__21522 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21522,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21522,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21522,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21522,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21522,(4),null);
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
var map__21525 = segmap;
var map__21525__$1 = cljs.core.__destructure_map(map__21525);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21525__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21525__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21525__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21525__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21525__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__21535 = arguments.length;
switch (G__21535) {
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
var vec__21549 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__22340 = cljs.core.next(segs__$1);
var G__22341 = nrelseg;
var G__22342 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__22340;
relseg__$1 = G__22341;
result__$1 = G__22342;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21549,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21549,(1),null);
var G__22344 = (gline + (1));
var G__22345 = cljs.core.next(lines__$1);
var G__22346 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__22347 = result__$1;
gline = G__22344;
lines__$1 = G__22345;
relseg = G__22346;
result = G__22347;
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
var map__21554 = segmap;
var map__21554__$1 = cljs.core.__destructure_map(map__21554);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21554__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21554__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21554__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21554__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21554__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__21553_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__21553_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__21557 = arguments.length;
switch (G__21557) {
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
var vec__21563 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__22353 = cljs.core.next(segs__$1);
var G__22354 = nrelseg;
var G__22355 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__22353;
relseg__$1 = G__22354;
result__$1 = G__22355;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21563,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21563,(1),null);
var G__22357 = (gline + (1));
var G__22358 = cljs.core.next(lines__$1);
var G__22359 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__22360 = result__$1;
gline = G__22357;
lines__$1 = G__22358;
relseg = G__22359;
result = G__22360;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__21566){
var vec__21567 = p__21566;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21567,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21567,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21567,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21567,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21567,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__21571){
var vec__21572 = p__21571;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21572,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21572,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21572,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21572,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21572,(4),null);
var seg = vec__21572;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__21575){
var vec__21576 = p__21575;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21576,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21576,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21576,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21576,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21576,(4),null);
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
var seq__21583 = cljs.core.seq(infos);
var chunk__21584 = null;
var count__21585 = (0);
var i__21586 = (0);
while(true){
if((i__21586 < count__21585)){
var info = chunk__21584.cljs$core$IIndexed$_nth$arity$2(null,i__21586);
var segv_22373 = info__GT_segv(info,source_idx,line,col);
var gline_22374 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_22375 = cljs.core.count(cljs.core.deref(lines));
if((gline_22374 > (lc_22375 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21583,chunk__21584,count__21585,i__21586,segv_22373,gline_22374,lc_22375,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_22374 - (lc_22375 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_22373], null));
});})(seq__21583,chunk__21584,count__21585,i__21586,segv_22373,gline_22374,lc_22375,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21583,chunk__21584,count__21585,i__21586,segv_22373,gline_22374,lc_22375,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22374], null),cljs.core.conj,segv_22373);
});})(seq__21583,chunk__21584,count__21585,i__21586,segv_22373,gline_22374,lc_22375,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__22377 = seq__21583;
var G__22378 = chunk__21584;
var G__22379 = count__21585;
var G__22380 = (i__21586 + (1));
seq__21583 = G__22377;
chunk__21584 = G__22378;
count__21585 = G__22379;
i__21586 = G__22380;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21583);
if(temp__5825__auto__){
var seq__21583__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21583__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21583__$1);
var G__22381 = cljs.core.chunk_rest(seq__21583__$1);
var G__22382 = c__5694__auto__;
var G__22383 = cljs.core.count(c__5694__auto__);
var G__22384 = (0);
seq__21583 = G__22381;
chunk__21584 = G__22382;
count__21585 = G__22383;
i__21586 = G__22384;
continue;
} else {
var info = cljs.core.first(seq__21583__$1);
var segv_22386 = info__GT_segv(info,source_idx,line,col);
var gline_22387 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_22388 = cljs.core.count(cljs.core.deref(lines));
if((gline_22387 > (lc_22388 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21583,chunk__21584,count__21585,i__21586,segv_22386,gline_22387,lc_22388,info,seq__21583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_22387 - (lc_22388 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_22386], null));
});})(seq__21583,chunk__21584,count__21585,i__21586,segv_22386,gline_22387,lc_22388,info,seq__21583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21583,chunk__21584,count__21585,i__21586,segv_22386,gline_22387,lc_22388,info,seq__21583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22387], null),cljs.core.conj,segv_22386);
});})(seq__21583,chunk__21584,count__21585,i__21586,segv_22386,gline_22387,lc_22388,info,seq__21583__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__22390 = cljs.core.next(seq__21583__$1);
var G__22391 = null;
var G__22392 = (0);
var G__22393 = (0);
seq__21583 = G__22390;
chunk__21584 = G__22391;
count__21585 = G__22392;
i__21586 = G__22393;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__21587_22394 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__21588_22395 = null;
var count__21589_22396 = (0);
var i__21590_22397 = (0);
while(true){
if((i__21590_22397 < count__21589_22396)){
var vec__21789_22399 = chunk__21588_22395.cljs$core$IIndexed$_nth$arity$2(null,i__21590_22397);
var source_idx_22400 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21789_22399,(0),null);
var vec__21792_22401 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21789_22399,(1),null);
var __22402 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21792_22401,(0),null);
var lines_22403__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21792_22401,(1),null);
var seq__21796_22404 = cljs.core.seq(lines_22403__$1);
var chunk__21797_22405 = null;
var count__21798_22406 = (0);
var i__21799_22407 = (0);
while(true){
if((i__21799_22407 < count__21798_22406)){
var vec__21846_22408 = chunk__21797_22405.cljs$core$IIndexed$_nth$arity$2(null,i__21799_22407);
var line_22409 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21846_22408,(0),null);
var cols_22410 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21846_22408,(1),null);
var seq__21849_22411 = cljs.core.seq(cols_22410);
var chunk__21850_22412 = null;
var count__21851_22413 = (0);
var i__21852_22414 = (0);
while(true){
if((i__21852_22414 < count__21851_22413)){
var vec__21859_22416 = chunk__21850_22412.cljs$core$IIndexed$_nth$arity$2(null,i__21852_22414);
var col_22417 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21859_22416,(0),null);
var infos_22418 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21859_22416,(1),null);
encode_cols(infos_22418,source_idx_22400,line_22409,col_22417);


var G__22419 = seq__21849_22411;
var G__22420 = chunk__21850_22412;
var G__22421 = count__21851_22413;
var G__22422 = (i__21852_22414 + (1));
seq__21849_22411 = G__22419;
chunk__21850_22412 = G__22420;
count__21851_22413 = G__22421;
i__21852_22414 = G__22422;
continue;
} else {
var temp__5825__auto___22423 = cljs.core.seq(seq__21849_22411);
if(temp__5825__auto___22423){
var seq__21849_22424__$1 = temp__5825__auto___22423;
if(cljs.core.chunked_seq_QMARK_(seq__21849_22424__$1)){
var c__5694__auto___22425 = cljs.core.chunk_first(seq__21849_22424__$1);
var G__22426 = cljs.core.chunk_rest(seq__21849_22424__$1);
var G__22427 = c__5694__auto___22425;
var G__22428 = cljs.core.count(c__5694__auto___22425);
var G__22429 = (0);
seq__21849_22411 = G__22426;
chunk__21850_22412 = G__22427;
count__21851_22413 = G__22428;
i__21852_22414 = G__22429;
continue;
} else {
var vec__21865_22431 = cljs.core.first(seq__21849_22424__$1);
var col_22432 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21865_22431,(0),null);
var infos_22433 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21865_22431,(1),null);
encode_cols(infos_22433,source_idx_22400,line_22409,col_22432);


var G__22434 = cljs.core.next(seq__21849_22424__$1);
var G__22435 = null;
var G__22436 = (0);
var G__22437 = (0);
seq__21849_22411 = G__22434;
chunk__21850_22412 = G__22435;
count__21851_22413 = G__22436;
i__21852_22414 = G__22437;
continue;
}
} else {
}
}
break;
}


var G__22438 = seq__21796_22404;
var G__22439 = chunk__21797_22405;
var G__22440 = count__21798_22406;
var G__22441 = (i__21799_22407 + (1));
seq__21796_22404 = G__22438;
chunk__21797_22405 = G__22439;
count__21798_22406 = G__22440;
i__21799_22407 = G__22441;
continue;
} else {
var temp__5825__auto___22442 = cljs.core.seq(seq__21796_22404);
if(temp__5825__auto___22442){
var seq__21796_22443__$1 = temp__5825__auto___22442;
if(cljs.core.chunked_seq_QMARK_(seq__21796_22443__$1)){
var c__5694__auto___22444 = cljs.core.chunk_first(seq__21796_22443__$1);
var G__22445 = cljs.core.chunk_rest(seq__21796_22443__$1);
var G__22446 = c__5694__auto___22444;
var G__22448 = cljs.core.count(c__5694__auto___22444);
var G__22449 = (0);
seq__21796_22404 = G__22445;
chunk__21797_22405 = G__22446;
count__21798_22406 = G__22448;
i__21799_22407 = G__22449;
continue;
} else {
var vec__21870_22452 = cljs.core.first(seq__21796_22443__$1);
var line_22453 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21870_22452,(0),null);
var cols_22454 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21870_22452,(1),null);
var seq__21873_22456 = cljs.core.seq(cols_22454);
var chunk__21874_22457 = null;
var count__21875_22458 = (0);
var i__21876_22459 = (0);
while(true){
if((i__21876_22459 < count__21875_22458)){
var vec__21884_22460 = chunk__21874_22457.cljs$core$IIndexed$_nth$arity$2(null,i__21876_22459);
var col_22461 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21884_22460,(0),null);
var infos_22462 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21884_22460,(1),null);
encode_cols(infos_22462,source_idx_22400,line_22453,col_22461);


var G__22464 = seq__21873_22456;
var G__22465 = chunk__21874_22457;
var G__22466 = count__21875_22458;
var G__22467 = (i__21876_22459 + (1));
seq__21873_22456 = G__22464;
chunk__21874_22457 = G__22465;
count__21875_22458 = G__22466;
i__21876_22459 = G__22467;
continue;
} else {
var temp__5825__auto___22468__$1 = cljs.core.seq(seq__21873_22456);
if(temp__5825__auto___22468__$1){
var seq__21873_22469__$1 = temp__5825__auto___22468__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21873_22469__$1)){
var c__5694__auto___22470 = cljs.core.chunk_first(seq__21873_22469__$1);
var G__22471 = cljs.core.chunk_rest(seq__21873_22469__$1);
var G__22472 = c__5694__auto___22470;
var G__22473 = cljs.core.count(c__5694__auto___22470);
var G__22474 = (0);
seq__21873_22456 = G__22471;
chunk__21874_22457 = G__22472;
count__21875_22458 = G__22473;
i__21876_22459 = G__22474;
continue;
} else {
var vec__21891_22476 = cljs.core.first(seq__21873_22469__$1);
var col_22477 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21891_22476,(0),null);
var infos_22478 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21891_22476,(1),null);
encode_cols(infos_22478,source_idx_22400,line_22453,col_22477);


var G__22479 = cljs.core.next(seq__21873_22469__$1);
var G__22480 = null;
var G__22481 = (0);
var G__22482 = (0);
seq__21873_22456 = G__22479;
chunk__21874_22457 = G__22480;
count__21875_22458 = G__22481;
i__21876_22459 = G__22482;
continue;
}
} else {
}
}
break;
}


var G__22484 = cljs.core.next(seq__21796_22443__$1);
var G__22485 = null;
var G__22486 = (0);
var G__22487 = (0);
seq__21796_22404 = G__22484;
chunk__21797_22405 = G__22485;
count__21798_22406 = G__22486;
i__21799_22407 = G__22487;
continue;
}
} else {
}
}
break;
}


var G__22488 = seq__21587_22394;
var G__22489 = chunk__21588_22395;
var G__22490 = count__21589_22396;
var G__22491 = (i__21590_22397 + (1));
seq__21587_22394 = G__22488;
chunk__21588_22395 = G__22489;
count__21589_22396 = G__22490;
i__21590_22397 = G__22491;
continue;
} else {
var temp__5825__auto___22492 = cljs.core.seq(seq__21587_22394);
if(temp__5825__auto___22492){
var seq__21587_22493__$1 = temp__5825__auto___22492;
if(cljs.core.chunked_seq_QMARK_(seq__21587_22493__$1)){
var c__5694__auto___22494 = cljs.core.chunk_first(seq__21587_22493__$1);
var G__22496 = cljs.core.chunk_rest(seq__21587_22493__$1);
var G__22497 = c__5694__auto___22494;
var G__22498 = cljs.core.count(c__5694__auto___22494);
var G__22499 = (0);
seq__21587_22394 = G__22496;
chunk__21588_22395 = G__22497;
count__21589_22396 = G__22498;
i__21590_22397 = G__22499;
continue;
} else {
var vec__21894_22500 = cljs.core.first(seq__21587_22493__$1);
var source_idx_22501 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21894_22500,(0),null);
var vec__21897_22502 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21894_22500,(1),null);
var __22503 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21897_22502,(0),null);
var lines_22504__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21897_22502,(1),null);
var seq__21900_22508 = cljs.core.seq(lines_22504__$1);
var chunk__21901_22509 = null;
var count__21902_22510 = (0);
var i__21903_22511 = (0);
while(true){
if((i__21903_22511 < count__21902_22510)){
var vec__21953_22512 = chunk__21901_22509.cljs$core$IIndexed$_nth$arity$2(null,i__21903_22511);
var line_22513 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21953_22512,(0),null);
var cols_22514 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21953_22512,(1),null);
var seq__21956_22515 = cljs.core.seq(cols_22514);
var chunk__21957_22516 = null;
var count__21958_22517 = (0);
var i__21959_22518 = (0);
while(true){
if((i__21959_22518 < count__21958_22517)){
var vec__21969_22520 = chunk__21957_22516.cljs$core$IIndexed$_nth$arity$2(null,i__21959_22518);
var col_22521 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21969_22520,(0),null);
var infos_22522 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21969_22520,(1),null);
encode_cols(infos_22522,source_idx_22501,line_22513,col_22521);


var G__22524 = seq__21956_22515;
var G__22525 = chunk__21957_22516;
var G__22526 = count__21958_22517;
var G__22527 = (i__21959_22518 + (1));
seq__21956_22515 = G__22524;
chunk__21957_22516 = G__22525;
count__21958_22517 = G__22526;
i__21959_22518 = G__22527;
continue;
} else {
var temp__5825__auto___22528__$1 = cljs.core.seq(seq__21956_22515);
if(temp__5825__auto___22528__$1){
var seq__21956_22529__$1 = temp__5825__auto___22528__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21956_22529__$1)){
var c__5694__auto___22530 = cljs.core.chunk_first(seq__21956_22529__$1);
var G__22531 = cljs.core.chunk_rest(seq__21956_22529__$1);
var G__22532 = c__5694__auto___22530;
var G__22533 = cljs.core.count(c__5694__auto___22530);
var G__22534 = (0);
seq__21956_22515 = G__22531;
chunk__21957_22516 = G__22532;
count__21958_22517 = G__22533;
i__21959_22518 = G__22534;
continue;
} else {
var vec__21972_22535 = cljs.core.first(seq__21956_22529__$1);
var col_22536 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21972_22535,(0),null);
var infos_22537 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21972_22535,(1),null);
encode_cols(infos_22537,source_idx_22501,line_22513,col_22536);


var G__22540 = cljs.core.next(seq__21956_22529__$1);
var G__22541 = null;
var G__22542 = (0);
var G__22543 = (0);
seq__21956_22515 = G__22540;
chunk__21957_22516 = G__22541;
count__21958_22517 = G__22542;
i__21959_22518 = G__22543;
continue;
}
} else {
}
}
break;
}


var G__22544 = seq__21900_22508;
var G__22545 = chunk__21901_22509;
var G__22546 = count__21902_22510;
var G__22547 = (i__21903_22511 + (1));
seq__21900_22508 = G__22544;
chunk__21901_22509 = G__22545;
count__21902_22510 = G__22546;
i__21903_22511 = G__22547;
continue;
} else {
var temp__5825__auto___22548__$1 = cljs.core.seq(seq__21900_22508);
if(temp__5825__auto___22548__$1){
var seq__21900_22549__$1 = temp__5825__auto___22548__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21900_22549__$1)){
var c__5694__auto___22550 = cljs.core.chunk_first(seq__21900_22549__$1);
var G__22551 = cljs.core.chunk_rest(seq__21900_22549__$1);
var G__22552 = c__5694__auto___22550;
var G__22553 = cljs.core.count(c__5694__auto___22550);
var G__22554 = (0);
seq__21900_22508 = G__22551;
chunk__21901_22509 = G__22552;
count__21902_22510 = G__22553;
i__21903_22511 = G__22554;
continue;
} else {
var vec__21977_22555 = cljs.core.first(seq__21900_22549__$1);
var line_22556 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21977_22555,(0),null);
var cols_22557 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21977_22555,(1),null);
var seq__21980_22558 = cljs.core.seq(cols_22557);
var chunk__21981_22559 = null;
var count__21982_22560 = (0);
var i__21983_22561 = (0);
while(true){
if((i__21983_22561 < count__21982_22560)){
var vec__21990_22563 = chunk__21981_22559.cljs$core$IIndexed$_nth$arity$2(null,i__21983_22561);
var col_22564 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21990_22563,(0),null);
var infos_22565 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21990_22563,(1),null);
encode_cols(infos_22565,source_idx_22501,line_22556,col_22564);


var G__22567 = seq__21980_22558;
var G__22568 = chunk__21981_22559;
var G__22569 = count__21982_22560;
var G__22570 = (i__21983_22561 + (1));
seq__21980_22558 = G__22567;
chunk__21981_22559 = G__22568;
count__21982_22560 = G__22569;
i__21983_22561 = G__22570;
continue;
} else {
var temp__5825__auto___22577__$2 = cljs.core.seq(seq__21980_22558);
if(temp__5825__auto___22577__$2){
var seq__21980_22578__$1 = temp__5825__auto___22577__$2;
if(cljs.core.chunked_seq_QMARK_(seq__21980_22578__$1)){
var c__5694__auto___22579 = cljs.core.chunk_first(seq__21980_22578__$1);
var G__22580 = cljs.core.chunk_rest(seq__21980_22578__$1);
var G__22581 = c__5694__auto___22579;
var G__22582 = cljs.core.count(c__5694__auto___22579);
var G__22583 = (0);
seq__21980_22558 = G__22580;
chunk__21981_22559 = G__22581;
count__21982_22560 = G__22582;
i__21983_22561 = G__22583;
continue;
} else {
var vec__21995_22584 = cljs.core.first(seq__21980_22578__$1);
var col_22585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21995_22584,(0),null);
var infos_22586 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21995_22584,(1),null);
encode_cols(infos_22586,source_idx_22501,line_22556,col_22585);


var G__22587 = cljs.core.next(seq__21980_22578__$1);
var G__22588 = null;
var G__22589 = (0);
var G__22590 = (0);
seq__21980_22558 = G__22587;
chunk__21981_22559 = G__22588;
count__21982_22560 = G__22589;
i__21983_22561 = G__22590;
continue;
}
} else {
}
}
break;
}


var G__22591 = cljs.core.next(seq__21900_22549__$1);
var G__22592 = null;
var G__22593 = (0);
var G__22594 = (0);
seq__21900_22508 = G__22591;
chunk__21901_22509 = G__22592;
count__21902_22510 = G__22593;
i__21903_22511 = G__22594;
continue;
}
} else {
}
}
break;
}


var G__22595 = cljs.core.next(seq__21587_22493__$1);
var G__22596 = null;
var G__22597 = (0);
var G__22598 = (0);
seq__21587_22394 = G__22595;
chunk__21588_22395 = G__22596;
count__21589_22396 = G__22597;
i__21590_22397 = G__22598;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__21998 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__21579_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__21579_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__21580_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__21580_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21581_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__21581_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__22001 = G__21998;
cljs.source_map.goog$module$goog$object.set(G__22001,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__22001;
} else {
return G__21998;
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
var vec__22004 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22004,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22004,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__22007 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22007,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22007,(1),null);
var G__22604 = cljs.core.next(col_map_seq);
var G__22605 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__22007,col,infos,vec__22004,line,col_map){
return (function (v,p__22010){
var map__22011 = p__22010;
var map__22011__$1 = cljs.core.__destructure_map(map__22011);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22011__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22011__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__22007,col,infos,vec__22004,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__22604;
new_cols = G__22605;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__22607 = cljs.core.next(line_map_seq);
var G__22608 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__22607;
new_lines = G__22608;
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
var seq__22012_22609 = cljs.core.seq(reverse_map);
var chunk__22013_22610 = null;
var count__22014_22611 = (0);
var i__22015_22612 = (0);
while(true){
if((i__22015_22612 < count__22014_22611)){
var vec__22168_22613 = chunk__22013_22610.cljs$core$IIndexed$_nth$arity$2(null,i__22015_22612);
var line_22614 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22168_22613,(0),null);
var columns_22615 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22168_22613,(1),null);
var seq__22172_22616 = cljs.core.seq(columns_22615);
var chunk__22173_22617 = null;
var count__22174_22618 = (0);
var i__22175_22619 = (0);
while(true){
if((i__22175_22619 < count__22174_22618)){
var vec__22201_22620 = chunk__22173_22617.cljs$core$IIndexed$_nth$arity$2(null,i__22175_22619);
var column_22621 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22201_22620,(0),null);
var column_info_22622 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22201_22620,(1),null);
var seq__22205_22624 = cljs.core.seq(column_info_22622);
var chunk__22206_22625 = null;
var count__22207_22626 = (0);
var i__22208_22627 = (0);
while(true){
if((i__22208_22627 < count__22207_22626)){
var map__22218_22628 = chunk__22206_22625.cljs$core$IIndexed$_nth$arity$2(null,i__22208_22627);
var map__22218_22629__$1 = cljs.core.__destructure_map(map__22218_22628);
var gline_22630 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22218_22629__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22631 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22218_22629__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22632 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22218_22629__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22630], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22205_22624,chunk__22206_22625,count__22207_22626,i__22208_22627,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22218_22628,map__22218_22629__$1,gline_22630,gcol_22631,name_22632,vec__22201_22620,column_22621,column_info_22622,vec__22168_22613,line_22614,columns_22615,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22631], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22614,new cljs.core.Keyword(null,"col","col",-1959363084),column_22621,new cljs.core.Keyword(null,"name","name",1843675177),name_22632], null));
});})(seq__22205_22624,chunk__22206_22625,count__22207_22626,i__22208_22627,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22218_22628,map__22218_22629__$1,gline_22630,gcol_22631,name_22632,vec__22201_22620,column_22621,column_info_22622,vec__22168_22613,line_22614,columns_22615,inverted))
,cljs.core.sorted_map()));


var G__22634 = seq__22205_22624;
var G__22635 = chunk__22206_22625;
var G__22636 = count__22207_22626;
var G__22637 = (i__22208_22627 + (1));
seq__22205_22624 = G__22634;
chunk__22206_22625 = G__22635;
count__22207_22626 = G__22636;
i__22208_22627 = G__22637;
continue;
} else {
var temp__5825__auto___22638 = cljs.core.seq(seq__22205_22624);
if(temp__5825__auto___22638){
var seq__22205_22639__$1 = temp__5825__auto___22638;
if(cljs.core.chunked_seq_QMARK_(seq__22205_22639__$1)){
var c__5694__auto___22640 = cljs.core.chunk_first(seq__22205_22639__$1);
var G__22641 = cljs.core.chunk_rest(seq__22205_22639__$1);
var G__22642 = c__5694__auto___22640;
var G__22643 = cljs.core.count(c__5694__auto___22640);
var G__22644 = (0);
seq__22205_22624 = G__22641;
chunk__22206_22625 = G__22642;
count__22207_22626 = G__22643;
i__22208_22627 = G__22644;
continue;
} else {
var map__22225_22645 = cljs.core.first(seq__22205_22639__$1);
var map__22225_22646__$1 = cljs.core.__destructure_map(map__22225_22645);
var gline_22647 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22225_22646__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22648 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22225_22646__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22649 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22225_22646__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22647], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22205_22624,chunk__22206_22625,count__22207_22626,i__22208_22627,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22225_22645,map__22225_22646__$1,gline_22647,gcol_22648,name_22649,seq__22205_22639__$1,temp__5825__auto___22638,vec__22201_22620,column_22621,column_info_22622,vec__22168_22613,line_22614,columns_22615,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22648], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22614,new cljs.core.Keyword(null,"col","col",-1959363084),column_22621,new cljs.core.Keyword(null,"name","name",1843675177),name_22649], null));
});})(seq__22205_22624,chunk__22206_22625,count__22207_22626,i__22208_22627,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22225_22645,map__22225_22646__$1,gline_22647,gcol_22648,name_22649,seq__22205_22639__$1,temp__5825__auto___22638,vec__22201_22620,column_22621,column_info_22622,vec__22168_22613,line_22614,columns_22615,inverted))
,cljs.core.sorted_map()));


var G__22651 = cljs.core.next(seq__22205_22639__$1);
var G__22652 = null;
var G__22653 = (0);
var G__22654 = (0);
seq__22205_22624 = G__22651;
chunk__22206_22625 = G__22652;
count__22207_22626 = G__22653;
i__22208_22627 = G__22654;
continue;
}
} else {
}
}
break;
}


var G__22656 = seq__22172_22616;
var G__22657 = chunk__22173_22617;
var G__22658 = count__22174_22618;
var G__22659 = (i__22175_22619 + (1));
seq__22172_22616 = G__22656;
chunk__22173_22617 = G__22657;
count__22174_22618 = G__22658;
i__22175_22619 = G__22659;
continue;
} else {
var temp__5825__auto___22660 = cljs.core.seq(seq__22172_22616);
if(temp__5825__auto___22660){
var seq__22172_22661__$1 = temp__5825__auto___22660;
if(cljs.core.chunked_seq_QMARK_(seq__22172_22661__$1)){
var c__5694__auto___22662 = cljs.core.chunk_first(seq__22172_22661__$1);
var G__22663 = cljs.core.chunk_rest(seq__22172_22661__$1);
var G__22664 = c__5694__auto___22662;
var G__22665 = cljs.core.count(c__5694__auto___22662);
var G__22666 = (0);
seq__22172_22616 = G__22663;
chunk__22173_22617 = G__22664;
count__22174_22618 = G__22665;
i__22175_22619 = G__22666;
continue;
} else {
var vec__22229_22667 = cljs.core.first(seq__22172_22661__$1);
var column_22668 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22229_22667,(0),null);
var column_info_22669 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22229_22667,(1),null);
var seq__22232_22670 = cljs.core.seq(column_info_22669);
var chunk__22233_22671 = null;
var count__22234_22672 = (0);
var i__22235_22673 = (0);
while(true){
if((i__22235_22673 < count__22234_22672)){
var map__22242_22674 = chunk__22233_22671.cljs$core$IIndexed$_nth$arity$2(null,i__22235_22673);
var map__22242_22675__$1 = cljs.core.__destructure_map(map__22242_22674);
var gline_22676 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22242_22675__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22677 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22242_22675__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22678 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22242_22675__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22676], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22232_22670,chunk__22233_22671,count__22234_22672,i__22235_22673,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22242_22674,map__22242_22675__$1,gline_22676,gcol_22677,name_22678,vec__22229_22667,column_22668,column_info_22669,seq__22172_22661__$1,temp__5825__auto___22660,vec__22168_22613,line_22614,columns_22615,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22677], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22614,new cljs.core.Keyword(null,"col","col",-1959363084),column_22668,new cljs.core.Keyword(null,"name","name",1843675177),name_22678], null));
});})(seq__22232_22670,chunk__22233_22671,count__22234_22672,i__22235_22673,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22242_22674,map__22242_22675__$1,gline_22676,gcol_22677,name_22678,vec__22229_22667,column_22668,column_info_22669,seq__22172_22661__$1,temp__5825__auto___22660,vec__22168_22613,line_22614,columns_22615,inverted))
,cljs.core.sorted_map()));


var G__22681 = seq__22232_22670;
var G__22682 = chunk__22233_22671;
var G__22683 = count__22234_22672;
var G__22684 = (i__22235_22673 + (1));
seq__22232_22670 = G__22681;
chunk__22233_22671 = G__22682;
count__22234_22672 = G__22683;
i__22235_22673 = G__22684;
continue;
} else {
var temp__5825__auto___22685__$1 = cljs.core.seq(seq__22232_22670);
if(temp__5825__auto___22685__$1){
var seq__22232_22686__$1 = temp__5825__auto___22685__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22232_22686__$1)){
var c__5694__auto___22687 = cljs.core.chunk_first(seq__22232_22686__$1);
var G__22688 = cljs.core.chunk_rest(seq__22232_22686__$1);
var G__22689 = c__5694__auto___22687;
var G__22690 = cljs.core.count(c__5694__auto___22687);
var G__22691 = (0);
seq__22232_22670 = G__22688;
chunk__22233_22671 = G__22689;
count__22234_22672 = G__22690;
i__22235_22673 = G__22691;
continue;
} else {
var map__22245_22692 = cljs.core.first(seq__22232_22686__$1);
var map__22245_22693__$1 = cljs.core.__destructure_map(map__22245_22692);
var gline_22694 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22245_22693__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22695 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22245_22693__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22696 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22245_22693__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22694], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22232_22670,chunk__22233_22671,count__22234_22672,i__22235_22673,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22245_22692,map__22245_22693__$1,gline_22694,gcol_22695,name_22696,seq__22232_22686__$1,temp__5825__auto___22685__$1,vec__22229_22667,column_22668,column_info_22669,seq__22172_22661__$1,temp__5825__auto___22660,vec__22168_22613,line_22614,columns_22615,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22695], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22614,new cljs.core.Keyword(null,"col","col",-1959363084),column_22668,new cljs.core.Keyword(null,"name","name",1843675177),name_22696], null));
});})(seq__22232_22670,chunk__22233_22671,count__22234_22672,i__22235_22673,seq__22172_22616,chunk__22173_22617,count__22174_22618,i__22175_22619,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22245_22692,map__22245_22693__$1,gline_22694,gcol_22695,name_22696,seq__22232_22686__$1,temp__5825__auto___22685__$1,vec__22229_22667,column_22668,column_info_22669,seq__22172_22661__$1,temp__5825__auto___22660,vec__22168_22613,line_22614,columns_22615,inverted))
,cljs.core.sorted_map()));


var G__22698 = cljs.core.next(seq__22232_22686__$1);
var G__22700 = null;
var G__22701 = (0);
var G__22702 = (0);
seq__22232_22670 = G__22698;
chunk__22233_22671 = G__22700;
count__22234_22672 = G__22701;
i__22235_22673 = G__22702;
continue;
}
} else {
}
}
break;
}


var G__22703 = cljs.core.next(seq__22172_22661__$1);
var G__22704 = null;
var G__22705 = (0);
var G__22706 = (0);
seq__22172_22616 = G__22703;
chunk__22173_22617 = G__22704;
count__22174_22618 = G__22705;
i__22175_22619 = G__22706;
continue;
}
} else {
}
}
break;
}


var G__22707 = seq__22012_22609;
var G__22708 = chunk__22013_22610;
var G__22709 = count__22014_22611;
var G__22710 = (i__22015_22612 + (1));
seq__22012_22609 = G__22707;
chunk__22013_22610 = G__22708;
count__22014_22611 = G__22709;
i__22015_22612 = G__22710;
continue;
} else {
var temp__5825__auto___22711 = cljs.core.seq(seq__22012_22609);
if(temp__5825__auto___22711){
var seq__22012_22712__$1 = temp__5825__auto___22711;
if(cljs.core.chunked_seq_QMARK_(seq__22012_22712__$1)){
var c__5694__auto___22713 = cljs.core.chunk_first(seq__22012_22712__$1);
var G__22714 = cljs.core.chunk_rest(seq__22012_22712__$1);
var G__22715 = c__5694__auto___22713;
var G__22716 = cljs.core.count(c__5694__auto___22713);
var G__22717 = (0);
seq__22012_22609 = G__22714;
chunk__22013_22610 = G__22715;
count__22014_22611 = G__22716;
i__22015_22612 = G__22717;
continue;
} else {
var vec__22246_22718 = cljs.core.first(seq__22012_22712__$1);
var line_22719 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22246_22718,(0),null);
var columns_22720 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22246_22718,(1),null);
var seq__22249_22723 = cljs.core.seq(columns_22720);
var chunk__22250_22724 = null;
var count__22251_22725 = (0);
var i__22252_22726 = (0);
while(true){
if((i__22252_22726 < count__22251_22725)){
var vec__22281_22728 = chunk__22250_22724.cljs$core$IIndexed$_nth$arity$2(null,i__22252_22726);
var column_22729 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22281_22728,(0),null);
var column_info_22730 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22281_22728,(1),null);
var seq__22284_22731 = cljs.core.seq(column_info_22730);
var chunk__22285_22732 = null;
var count__22286_22733 = (0);
var i__22287_22734 = (0);
while(true){
if((i__22287_22734 < count__22286_22733)){
var map__22292_22735 = chunk__22285_22732.cljs$core$IIndexed$_nth$arity$2(null,i__22287_22734);
var map__22292_22736__$1 = cljs.core.__destructure_map(map__22292_22735);
var gline_22737 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22292_22736__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22738 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22292_22736__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22739 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22292_22736__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22737], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22284_22731,chunk__22285_22732,count__22286_22733,i__22287_22734,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22292_22735,map__22292_22736__$1,gline_22737,gcol_22738,name_22739,vec__22281_22728,column_22729,column_info_22730,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22738], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22719,new cljs.core.Keyword(null,"col","col",-1959363084),column_22729,new cljs.core.Keyword(null,"name","name",1843675177),name_22739], null));
});})(seq__22284_22731,chunk__22285_22732,count__22286_22733,i__22287_22734,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22292_22735,map__22292_22736__$1,gline_22737,gcol_22738,name_22739,vec__22281_22728,column_22729,column_info_22730,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted))
,cljs.core.sorted_map()));


var G__22747 = seq__22284_22731;
var G__22748 = chunk__22285_22732;
var G__22749 = count__22286_22733;
var G__22750 = (i__22287_22734 + (1));
seq__22284_22731 = G__22747;
chunk__22285_22732 = G__22748;
count__22286_22733 = G__22749;
i__22287_22734 = G__22750;
continue;
} else {
var temp__5825__auto___22751__$1 = cljs.core.seq(seq__22284_22731);
if(temp__5825__auto___22751__$1){
var seq__22284_22752__$1 = temp__5825__auto___22751__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22284_22752__$1)){
var c__5694__auto___22753 = cljs.core.chunk_first(seq__22284_22752__$1);
var G__22755 = cljs.core.chunk_rest(seq__22284_22752__$1);
var G__22756 = c__5694__auto___22753;
var G__22757 = cljs.core.count(c__5694__auto___22753);
var G__22758 = (0);
seq__22284_22731 = G__22755;
chunk__22285_22732 = G__22756;
count__22286_22733 = G__22757;
i__22287_22734 = G__22758;
continue;
} else {
var map__22293_22759 = cljs.core.first(seq__22284_22752__$1);
var map__22293_22760__$1 = cljs.core.__destructure_map(map__22293_22759);
var gline_22761 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22293_22760__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22762 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22293_22760__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22763 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22293_22760__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22761], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22284_22731,chunk__22285_22732,count__22286_22733,i__22287_22734,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22293_22759,map__22293_22760__$1,gline_22761,gcol_22762,name_22763,seq__22284_22752__$1,temp__5825__auto___22751__$1,vec__22281_22728,column_22729,column_info_22730,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22762], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22719,new cljs.core.Keyword(null,"col","col",-1959363084),column_22729,new cljs.core.Keyword(null,"name","name",1843675177),name_22763], null));
});})(seq__22284_22731,chunk__22285_22732,count__22286_22733,i__22287_22734,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22293_22759,map__22293_22760__$1,gline_22761,gcol_22762,name_22763,seq__22284_22752__$1,temp__5825__auto___22751__$1,vec__22281_22728,column_22729,column_info_22730,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted))
,cljs.core.sorted_map()));


var G__22771 = cljs.core.next(seq__22284_22752__$1);
var G__22772 = null;
var G__22773 = (0);
var G__22774 = (0);
seq__22284_22731 = G__22771;
chunk__22285_22732 = G__22772;
count__22286_22733 = G__22773;
i__22287_22734 = G__22774;
continue;
}
} else {
}
}
break;
}


var G__22781 = seq__22249_22723;
var G__22782 = chunk__22250_22724;
var G__22783 = count__22251_22725;
var G__22784 = (i__22252_22726 + (1));
seq__22249_22723 = G__22781;
chunk__22250_22724 = G__22782;
count__22251_22725 = G__22783;
i__22252_22726 = G__22784;
continue;
} else {
var temp__5825__auto___22785__$1 = cljs.core.seq(seq__22249_22723);
if(temp__5825__auto___22785__$1){
var seq__22249_22786__$1 = temp__5825__auto___22785__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22249_22786__$1)){
var c__5694__auto___22787 = cljs.core.chunk_first(seq__22249_22786__$1);
var G__22789 = cljs.core.chunk_rest(seq__22249_22786__$1);
var G__22790 = c__5694__auto___22787;
var G__22791 = cljs.core.count(c__5694__auto___22787);
var G__22792 = (0);
seq__22249_22723 = G__22789;
chunk__22250_22724 = G__22790;
count__22251_22725 = G__22791;
i__22252_22726 = G__22792;
continue;
} else {
var vec__22294_22793 = cljs.core.first(seq__22249_22786__$1);
var column_22794 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22294_22793,(0),null);
var column_info_22795 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22294_22793,(1),null);
var seq__22297_22796 = cljs.core.seq(column_info_22795);
var chunk__22298_22797 = null;
var count__22299_22798 = (0);
var i__22300_22799 = (0);
while(true){
if((i__22300_22799 < count__22299_22798)){
var map__22303_22800 = chunk__22298_22797.cljs$core$IIndexed$_nth$arity$2(null,i__22300_22799);
var map__22303_22801__$1 = cljs.core.__destructure_map(map__22303_22800);
var gline_22802 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22303_22801__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22803 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22303_22801__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22804 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22303_22801__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22802], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22297_22796,chunk__22298_22797,count__22299_22798,i__22300_22799,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22303_22800,map__22303_22801__$1,gline_22802,gcol_22803,name_22804,vec__22294_22793,column_22794,column_info_22795,seq__22249_22786__$1,temp__5825__auto___22785__$1,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22803], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22719,new cljs.core.Keyword(null,"col","col",-1959363084),column_22794,new cljs.core.Keyword(null,"name","name",1843675177),name_22804], null));
});})(seq__22297_22796,chunk__22298_22797,count__22299_22798,i__22300_22799,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22303_22800,map__22303_22801__$1,gline_22802,gcol_22803,name_22804,vec__22294_22793,column_22794,column_info_22795,seq__22249_22786__$1,temp__5825__auto___22785__$1,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted))
,cljs.core.sorted_map()));


var G__22806 = seq__22297_22796;
var G__22807 = chunk__22298_22797;
var G__22808 = count__22299_22798;
var G__22809 = (i__22300_22799 + (1));
seq__22297_22796 = G__22806;
chunk__22298_22797 = G__22807;
count__22299_22798 = G__22808;
i__22300_22799 = G__22809;
continue;
} else {
var temp__5825__auto___22810__$2 = cljs.core.seq(seq__22297_22796);
if(temp__5825__auto___22810__$2){
var seq__22297_22811__$1 = temp__5825__auto___22810__$2;
if(cljs.core.chunked_seq_QMARK_(seq__22297_22811__$1)){
var c__5694__auto___22812 = cljs.core.chunk_first(seq__22297_22811__$1);
var G__22813 = cljs.core.chunk_rest(seq__22297_22811__$1);
var G__22814 = c__5694__auto___22812;
var G__22815 = cljs.core.count(c__5694__auto___22812);
var G__22816 = (0);
seq__22297_22796 = G__22813;
chunk__22298_22797 = G__22814;
count__22299_22798 = G__22815;
i__22300_22799 = G__22816;
continue;
} else {
var map__22304_22818 = cljs.core.first(seq__22297_22811__$1);
var map__22304_22819__$1 = cljs.core.__destructure_map(map__22304_22818);
var gline_22820 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22304_22819__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22821 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22304_22819__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22822 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22304_22819__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22820], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22297_22796,chunk__22298_22797,count__22299_22798,i__22300_22799,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22304_22818,map__22304_22819__$1,gline_22820,gcol_22821,name_22822,seq__22297_22811__$1,temp__5825__auto___22810__$2,vec__22294_22793,column_22794,column_info_22795,seq__22249_22786__$1,temp__5825__auto___22785__$1,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22821], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22719,new cljs.core.Keyword(null,"col","col",-1959363084),column_22794,new cljs.core.Keyword(null,"name","name",1843675177),name_22822], null));
});})(seq__22297_22796,chunk__22298_22797,count__22299_22798,i__22300_22799,seq__22249_22723,chunk__22250_22724,count__22251_22725,i__22252_22726,seq__22012_22609,chunk__22013_22610,count__22014_22611,i__22015_22612,map__22304_22818,map__22304_22819__$1,gline_22820,gcol_22821,name_22822,seq__22297_22811__$1,temp__5825__auto___22810__$2,vec__22294_22793,column_22794,column_info_22795,seq__22249_22786__$1,temp__5825__auto___22785__$1,vec__22246_22718,line_22719,columns_22720,seq__22012_22712__$1,temp__5825__auto___22711,inverted))
,cljs.core.sorted_map()));


var G__22824 = cljs.core.next(seq__22297_22811__$1);
var G__22825 = null;
var G__22826 = (0);
var G__22827 = (0);
seq__22297_22796 = G__22824;
chunk__22298_22797 = G__22825;
count__22299_22798 = G__22826;
i__22300_22799 = G__22827;
continue;
}
} else {
}
}
break;
}


var G__22828 = cljs.core.next(seq__22249_22786__$1);
var G__22829 = null;
var G__22830 = (0);
var G__22831 = (0);
seq__22249_22723 = G__22828;
chunk__22250_22724 = G__22829;
count__22251_22725 = G__22830;
i__22252_22726 = G__22831;
continue;
}
} else {
}
}
break;
}


var G__22833 = cljs.core.next(seq__22012_22712__$1);
var G__22834 = null;
var G__22835 = (0);
var G__22836 = (0);
seq__22012_22609 = G__22833;
chunk__22013_22610 = G__22834;
count__22014_22611 = G__22835;
i__22015_22612 = G__22836;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
