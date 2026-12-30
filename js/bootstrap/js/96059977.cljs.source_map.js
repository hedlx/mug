goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__21537){
var vec__21542 = p__21537;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21542,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21542,(1),null);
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
var vec__21545 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21545,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21545,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21545,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21545,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21545,(4),null);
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
var vec__21554 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21554,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21554,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21554,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21554,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21554,(4),null);
var vec__21557 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21557,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21557,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21557,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21557,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21557,(4),null);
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
var map__21570 = segmap;
var map__21570__$1 = cljs.core.__destructure_map(map__21570);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21570__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21570__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21570__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21570__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21570__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__21573 = arguments.length;
switch (G__21573) {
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
var vec__21577 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__22400 = cljs.core.next(segs__$1);
var G__22401 = nrelseg;
var G__22402 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__22400;
relseg__$1 = G__22401;
result__$1 = G__22402;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21577,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21577,(1),null);
var G__22403 = (gline + (1));
var G__22404 = cljs.core.next(lines__$1);
var G__22405 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__22406 = result__$1;
gline = G__22403;
lines__$1 = G__22404;
relseg = G__22405;
result = G__22406;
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
var map__21585 = segmap;
var map__21585__$1 = cljs.core.__destructure_map(map__21585);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21585__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21585__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21585__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21585__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21585__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__21582_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__21582_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__21590 = arguments.length;
switch (G__21590) {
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
var vec__21601 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__22423 = cljs.core.next(segs__$1);
var G__22424 = nrelseg;
var G__22425 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__22423;
relseg__$1 = G__22424;
result__$1 = G__22425;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21601,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21601,(1),null);
var G__22427 = (gline + (1));
var G__22428 = cljs.core.next(lines__$1);
var G__22429 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__22430 = result__$1;
gline = G__22427;
lines__$1 = G__22428;
relseg = G__22429;
result = G__22430;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__21607){
var vec__21608 = p__21607;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21608,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__21611){
var vec__21612 = p__21611;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21612,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21612,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21612,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21612,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21612,(4),null);
var seg = vec__21612;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__21617){
var vec__21618 = p__21617;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21618,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21618,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21618,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21618,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21618,(4),null);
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
var seq__21626 = cljs.core.seq(infos);
var chunk__21627 = null;
var count__21628 = (0);
var i__21629 = (0);
while(true){
if((i__21629 < count__21628)){
var info = chunk__21627.cljs$core$IIndexed$_nth$arity$2(null,i__21629);
var segv_22452 = info__GT_segv(info,source_idx,line,col);
var gline_22453 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_22454 = cljs.core.count(cljs.core.deref(lines));
if((gline_22453 > (lc_22454 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21626,chunk__21627,count__21628,i__21629,segv_22452,gline_22453,lc_22454,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_22453 - (lc_22454 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_22452], null));
});})(seq__21626,chunk__21627,count__21628,i__21629,segv_22452,gline_22453,lc_22454,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21626,chunk__21627,count__21628,i__21629,segv_22452,gline_22453,lc_22454,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22453], null),cljs.core.conj,segv_22452);
});})(seq__21626,chunk__21627,count__21628,i__21629,segv_22452,gline_22453,lc_22454,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__22457 = seq__21626;
var G__22458 = chunk__21627;
var G__22459 = count__21628;
var G__22460 = (i__21629 + (1));
seq__21626 = G__22457;
chunk__21627 = G__22458;
count__21628 = G__22459;
i__21629 = G__22460;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__21626);
if(temp__5825__auto__){
var seq__21626__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21626__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__21626__$1);
var G__22463 = cljs.core.chunk_rest(seq__21626__$1);
var G__22464 = c__5694__auto__;
var G__22465 = cljs.core.count(c__5694__auto__);
var G__22466 = (0);
seq__21626 = G__22463;
chunk__21627 = G__22464;
count__21628 = G__22465;
i__21629 = G__22466;
continue;
} else {
var info = cljs.core.first(seq__21626__$1);
var segv_22467 = info__GT_segv(info,source_idx,line,col);
var gline_22468 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_22469 = cljs.core.count(cljs.core.deref(lines));
if((gline_22468 > (lc_22469 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21626,chunk__21627,count__21628,i__21629,segv_22467,gline_22468,lc_22469,info,seq__21626__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_22468 - (lc_22469 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_22467], null));
});})(seq__21626,chunk__21627,count__21628,i__21629,segv_22467,gline_22468,lc_22469,info,seq__21626__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__21626,chunk__21627,count__21628,i__21629,segv_22467,gline_22468,lc_22469,info,seq__21626__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22468], null),cljs.core.conj,segv_22467);
});})(seq__21626,chunk__21627,count__21628,i__21629,segv_22467,gline_22468,lc_22469,info,seq__21626__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__22471 = cljs.core.next(seq__21626__$1);
var G__22472 = null;
var G__22473 = (0);
var G__22474 = (0);
seq__21626 = G__22471;
chunk__21627 = G__22472;
count__21628 = G__22473;
i__21629 = G__22474;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__21632_22475 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__21633_22476 = null;
var count__21634_22477 = (0);
var i__21635_22478 = (0);
while(true){
if((i__21635_22478 < count__21634_22477)){
var vec__21833_22480 = chunk__21633_22476.cljs$core$IIndexed$_nth$arity$2(null,i__21635_22478);
var source_idx_22481 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21833_22480,(0),null);
var vec__21836_22482 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21833_22480,(1),null);
var __22483 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21836_22482,(0),null);
var lines_22484__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21836_22482,(1),null);
var seq__21839_22485 = cljs.core.seq(lines_22484__$1);
var chunk__21840_22486 = null;
var count__21841_22487 = (0);
var i__21842_22488 = (0);
while(true){
if((i__21842_22488 < count__21841_22487)){
var vec__21889_22489 = chunk__21840_22486.cljs$core$IIndexed$_nth$arity$2(null,i__21842_22488);
var line_22490 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21889_22489,(0),null);
var cols_22491 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21889_22489,(1),null);
var seq__21893_22492 = cljs.core.seq(cols_22491);
var chunk__21894_22493 = null;
var count__21895_22494 = (0);
var i__21896_22495 = (0);
while(true){
if((i__21896_22495 < count__21895_22494)){
var vec__21907_22496 = chunk__21894_22493.cljs$core$IIndexed$_nth$arity$2(null,i__21896_22495);
var col_22497 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21907_22496,(0),null);
var infos_22498 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21907_22496,(1),null);
encode_cols(infos_22498,source_idx_22481,line_22490,col_22497);


var G__22500 = seq__21893_22492;
var G__22501 = chunk__21894_22493;
var G__22502 = count__21895_22494;
var G__22503 = (i__21896_22495 + (1));
seq__21893_22492 = G__22500;
chunk__21894_22493 = G__22501;
count__21895_22494 = G__22502;
i__21896_22495 = G__22503;
continue;
} else {
var temp__5825__auto___22504 = cljs.core.seq(seq__21893_22492);
if(temp__5825__auto___22504){
var seq__21893_22505__$1 = temp__5825__auto___22504;
if(cljs.core.chunked_seq_QMARK_(seq__21893_22505__$1)){
var c__5694__auto___22506 = cljs.core.chunk_first(seq__21893_22505__$1);
var G__22507 = cljs.core.chunk_rest(seq__21893_22505__$1);
var G__22508 = c__5694__auto___22506;
var G__22509 = cljs.core.count(c__5694__auto___22506);
var G__22510 = (0);
seq__21893_22492 = G__22507;
chunk__21894_22493 = G__22508;
count__21895_22494 = G__22509;
i__21896_22495 = G__22510;
continue;
} else {
var vec__21911_22511 = cljs.core.first(seq__21893_22505__$1);
var col_22512 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21911_22511,(0),null);
var infos_22513 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21911_22511,(1),null);
encode_cols(infos_22513,source_idx_22481,line_22490,col_22512);


var G__22516 = cljs.core.next(seq__21893_22505__$1);
var G__22517 = null;
var G__22518 = (0);
var G__22519 = (0);
seq__21893_22492 = G__22516;
chunk__21894_22493 = G__22517;
count__21895_22494 = G__22518;
i__21896_22495 = G__22519;
continue;
}
} else {
}
}
break;
}


var G__22526 = seq__21839_22485;
var G__22527 = chunk__21840_22486;
var G__22528 = count__21841_22487;
var G__22529 = (i__21842_22488 + (1));
seq__21839_22485 = G__22526;
chunk__21840_22486 = G__22527;
count__21841_22487 = G__22528;
i__21842_22488 = G__22529;
continue;
} else {
var temp__5825__auto___22530 = cljs.core.seq(seq__21839_22485);
if(temp__5825__auto___22530){
var seq__21839_22531__$1 = temp__5825__auto___22530;
if(cljs.core.chunked_seq_QMARK_(seq__21839_22531__$1)){
var c__5694__auto___22533 = cljs.core.chunk_first(seq__21839_22531__$1);
var G__22534 = cljs.core.chunk_rest(seq__21839_22531__$1);
var G__22535 = c__5694__auto___22533;
var G__22536 = cljs.core.count(c__5694__auto___22533);
var G__22537 = (0);
seq__21839_22485 = G__22534;
chunk__21840_22486 = G__22535;
count__21841_22487 = G__22536;
i__21842_22488 = G__22537;
continue;
} else {
var vec__21915_22538 = cljs.core.first(seq__21839_22531__$1);
var line_22539 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21915_22538,(0),null);
var cols_22540 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21915_22538,(1),null);
var seq__21918_22541 = cljs.core.seq(cols_22540);
var chunk__21919_22542 = null;
var count__21920_22543 = (0);
var i__21921_22544 = (0);
while(true){
if((i__21921_22544 < count__21920_22543)){
var vec__21928_22551 = chunk__21919_22542.cljs$core$IIndexed$_nth$arity$2(null,i__21921_22544);
var col_22552 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21928_22551,(0),null);
var infos_22553 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21928_22551,(1),null);
encode_cols(infos_22553,source_idx_22481,line_22539,col_22552);


var G__22561 = seq__21918_22541;
var G__22562 = chunk__21919_22542;
var G__22563 = count__21920_22543;
var G__22564 = (i__21921_22544 + (1));
seq__21918_22541 = G__22561;
chunk__21919_22542 = G__22562;
count__21920_22543 = G__22563;
i__21921_22544 = G__22564;
continue;
} else {
var temp__5825__auto___22565__$1 = cljs.core.seq(seq__21918_22541);
if(temp__5825__auto___22565__$1){
var seq__21918_22566__$1 = temp__5825__auto___22565__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21918_22566__$1)){
var c__5694__auto___22567 = cljs.core.chunk_first(seq__21918_22566__$1);
var G__22568 = cljs.core.chunk_rest(seq__21918_22566__$1);
var G__22569 = c__5694__auto___22567;
var G__22570 = cljs.core.count(c__5694__auto___22567);
var G__22571 = (0);
seq__21918_22541 = G__22568;
chunk__21919_22542 = G__22569;
count__21920_22543 = G__22570;
i__21921_22544 = G__22571;
continue;
} else {
var vec__21933_22572 = cljs.core.first(seq__21918_22566__$1);
var col_22573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21933_22572,(0),null);
var infos_22574 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21933_22572,(1),null);
encode_cols(infos_22574,source_idx_22481,line_22539,col_22573);


var G__22575 = cljs.core.next(seq__21918_22566__$1);
var G__22576 = null;
var G__22577 = (0);
var G__22578 = (0);
seq__21918_22541 = G__22575;
chunk__21919_22542 = G__22576;
count__21920_22543 = G__22577;
i__21921_22544 = G__22578;
continue;
}
} else {
}
}
break;
}


var G__22579 = cljs.core.next(seq__21839_22531__$1);
var G__22580 = null;
var G__22581 = (0);
var G__22582 = (0);
seq__21839_22485 = G__22579;
chunk__21840_22486 = G__22580;
count__21841_22487 = G__22581;
i__21842_22488 = G__22582;
continue;
}
} else {
}
}
break;
}


var G__22583 = seq__21632_22475;
var G__22584 = chunk__21633_22476;
var G__22585 = count__21634_22477;
var G__22586 = (i__21635_22478 + (1));
seq__21632_22475 = G__22583;
chunk__21633_22476 = G__22584;
count__21634_22477 = G__22585;
i__21635_22478 = G__22586;
continue;
} else {
var temp__5825__auto___22588 = cljs.core.seq(seq__21632_22475);
if(temp__5825__auto___22588){
var seq__21632_22589__$1 = temp__5825__auto___22588;
if(cljs.core.chunked_seq_QMARK_(seq__21632_22589__$1)){
var c__5694__auto___22590 = cljs.core.chunk_first(seq__21632_22589__$1);
var G__22591 = cljs.core.chunk_rest(seq__21632_22589__$1);
var G__22592 = c__5694__auto___22590;
var G__22593 = cljs.core.count(c__5694__auto___22590);
var G__22594 = (0);
seq__21632_22475 = G__22591;
chunk__21633_22476 = G__22592;
count__21634_22477 = G__22593;
i__21635_22478 = G__22594;
continue;
} else {
var vec__21936_22595 = cljs.core.first(seq__21632_22589__$1);
var source_idx_22596 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21936_22595,(0),null);
var vec__21939_22597 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21936_22595,(1),null);
var __22598 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21939_22597,(0),null);
var lines_22599__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21939_22597,(1),null);
var seq__21942_22601 = cljs.core.seq(lines_22599__$1);
var chunk__21943_22602 = null;
var count__21944_22603 = (0);
var i__21945_22604 = (0);
while(true){
if((i__21945_22604 < count__21944_22603)){
var vec__21987_22605 = chunk__21943_22602.cljs$core$IIndexed$_nth$arity$2(null,i__21945_22604);
var line_22606 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21987_22605,(0),null);
var cols_22607 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21987_22605,(1),null);
var seq__21990_22608 = cljs.core.seq(cols_22607);
var chunk__21991_22609 = null;
var count__21992_22610 = (0);
var i__21993_22611 = (0);
while(true){
if((i__21993_22611 < count__21992_22610)){
var vec__22001_22612 = chunk__21991_22609.cljs$core$IIndexed$_nth$arity$2(null,i__21993_22611);
var col_22613 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22001_22612,(0),null);
var infos_22614 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22001_22612,(1),null);
encode_cols(infos_22614,source_idx_22596,line_22606,col_22613);


var G__22615 = seq__21990_22608;
var G__22616 = chunk__21991_22609;
var G__22617 = count__21992_22610;
var G__22618 = (i__21993_22611 + (1));
seq__21990_22608 = G__22615;
chunk__21991_22609 = G__22616;
count__21992_22610 = G__22617;
i__21993_22611 = G__22618;
continue;
} else {
var temp__5825__auto___22619__$1 = cljs.core.seq(seq__21990_22608);
if(temp__5825__auto___22619__$1){
var seq__21990_22620__$1 = temp__5825__auto___22619__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21990_22620__$1)){
var c__5694__auto___22624 = cljs.core.chunk_first(seq__21990_22620__$1);
var G__22625 = cljs.core.chunk_rest(seq__21990_22620__$1);
var G__22626 = c__5694__auto___22624;
var G__22627 = cljs.core.count(c__5694__auto___22624);
var G__22628 = (0);
seq__21990_22608 = G__22625;
chunk__21991_22609 = G__22626;
count__21992_22610 = G__22627;
i__21993_22611 = G__22628;
continue;
} else {
var vec__22004_22629 = cljs.core.first(seq__21990_22620__$1);
var col_22630 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22004_22629,(0),null);
var infos_22631 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22004_22629,(1),null);
encode_cols(infos_22631,source_idx_22596,line_22606,col_22630);


var G__22632 = cljs.core.next(seq__21990_22620__$1);
var G__22633 = null;
var G__22634 = (0);
var G__22635 = (0);
seq__21990_22608 = G__22632;
chunk__21991_22609 = G__22633;
count__21992_22610 = G__22634;
i__21993_22611 = G__22635;
continue;
}
} else {
}
}
break;
}


var G__22636 = seq__21942_22601;
var G__22637 = chunk__21943_22602;
var G__22638 = count__21944_22603;
var G__22639 = (i__21945_22604 + (1));
seq__21942_22601 = G__22636;
chunk__21943_22602 = G__22637;
count__21944_22603 = G__22638;
i__21945_22604 = G__22639;
continue;
} else {
var temp__5825__auto___22640__$1 = cljs.core.seq(seq__21942_22601);
if(temp__5825__auto___22640__$1){
var seq__21942_22643__$1 = temp__5825__auto___22640__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21942_22643__$1)){
var c__5694__auto___22644 = cljs.core.chunk_first(seq__21942_22643__$1);
var G__22645 = cljs.core.chunk_rest(seq__21942_22643__$1);
var G__22646 = c__5694__auto___22644;
var G__22647 = cljs.core.count(c__5694__auto___22644);
var G__22648 = (0);
seq__21942_22601 = G__22645;
chunk__21943_22602 = G__22646;
count__21944_22603 = G__22647;
i__21945_22604 = G__22648;
continue;
} else {
var vec__22007_22649 = cljs.core.first(seq__21942_22643__$1);
var line_22650 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22007_22649,(0),null);
var cols_22651 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22007_22649,(1),null);
var seq__22011_22652 = cljs.core.seq(cols_22651);
var chunk__22012_22653 = null;
var count__22013_22654 = (0);
var i__22014_22655 = (0);
while(true){
if((i__22014_22655 < count__22013_22654)){
var vec__22021_22656 = chunk__22012_22653.cljs$core$IIndexed$_nth$arity$2(null,i__22014_22655);
var col_22657 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22021_22656,(0),null);
var infos_22658 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22021_22656,(1),null);
encode_cols(infos_22658,source_idx_22596,line_22650,col_22657);


var G__22659 = seq__22011_22652;
var G__22660 = chunk__22012_22653;
var G__22661 = count__22013_22654;
var G__22662 = (i__22014_22655 + (1));
seq__22011_22652 = G__22659;
chunk__22012_22653 = G__22660;
count__22013_22654 = G__22661;
i__22014_22655 = G__22662;
continue;
} else {
var temp__5825__auto___22664__$2 = cljs.core.seq(seq__22011_22652);
if(temp__5825__auto___22664__$2){
var seq__22011_22665__$1 = temp__5825__auto___22664__$2;
if(cljs.core.chunked_seq_QMARK_(seq__22011_22665__$1)){
var c__5694__auto___22666 = cljs.core.chunk_first(seq__22011_22665__$1);
var G__22667 = cljs.core.chunk_rest(seq__22011_22665__$1);
var G__22668 = c__5694__auto___22666;
var G__22669 = cljs.core.count(c__5694__auto___22666);
var G__22670 = (0);
seq__22011_22652 = G__22667;
chunk__22012_22653 = G__22668;
count__22013_22654 = G__22669;
i__22014_22655 = G__22670;
continue;
} else {
var vec__22025_22671 = cljs.core.first(seq__22011_22665__$1);
var col_22672 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22025_22671,(0),null);
var infos_22673 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22025_22671,(1),null);
encode_cols(infos_22673,source_idx_22596,line_22650,col_22672);


var G__22682 = cljs.core.next(seq__22011_22665__$1);
var G__22683 = null;
var G__22684 = (0);
var G__22685 = (0);
seq__22011_22652 = G__22682;
chunk__22012_22653 = G__22683;
count__22013_22654 = G__22684;
i__22014_22655 = G__22685;
continue;
}
} else {
}
}
break;
}


var G__22686 = cljs.core.next(seq__21942_22643__$1);
var G__22687 = null;
var G__22688 = (0);
var G__22689 = (0);
seq__21942_22601 = G__22686;
chunk__21943_22602 = G__22687;
count__21944_22603 = G__22688;
i__21945_22604 = G__22689;
continue;
}
} else {
}
}
break;
}


var G__22690 = cljs.core.next(seq__21632_22589__$1);
var G__22691 = null;
var G__22692 = (0);
var G__22693 = (0);
seq__21632_22475 = G__22690;
chunk__21633_22476 = G__22691;
count__21634_22477 = G__22692;
i__21635_22478 = G__22693;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__22028 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__21621_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__21621_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__21622_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__21622_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21623_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__21623_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__22030 = G__22028;
cljs.source_map.goog$module$goog$object.set(G__22030,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__22030;
} else {
return G__22028;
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
var vec__22034 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22034,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22034,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__22037 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22037,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22037,(1),null);
var G__22695 = cljs.core.next(col_map_seq);
var G__22696 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__22037,col,infos,vec__22034,line,col_map){
return (function (v,p__22040){
var map__22041 = p__22040;
var map__22041__$1 = cljs.core.__destructure_map(map__22041);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22041__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22041__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__22037,col,infos,vec__22034,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__22695;
new_cols = G__22696;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__22698 = cljs.core.next(line_map_seq);
var G__22699 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__22698;
new_lines = G__22699;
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
var seq__22042_22702 = cljs.core.seq(reverse_map);
var chunk__22043_22703 = null;
var count__22044_22704 = (0);
var i__22045_22705 = (0);
while(true){
if((i__22045_22705 < count__22044_22704)){
var vec__22188_22706 = chunk__22043_22703.cljs$core$IIndexed$_nth$arity$2(null,i__22045_22705);
var line_22707 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22188_22706,(0),null);
var columns_22708 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22188_22706,(1),null);
var seq__22191_22709 = cljs.core.seq(columns_22708);
var chunk__22192_22710 = null;
var count__22193_22711 = (0);
var i__22194_22712 = (0);
while(true){
if((i__22194_22712 < count__22193_22711)){
var vec__22233_22713 = chunk__22192_22710.cljs$core$IIndexed$_nth$arity$2(null,i__22194_22712);
var column_22714 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22233_22713,(0),null);
var column_info_22715 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22233_22713,(1),null);
var seq__22237_22717 = cljs.core.seq(column_info_22715);
var chunk__22238_22718 = null;
var count__22239_22719 = (0);
var i__22240_22720 = (0);
while(true){
if((i__22240_22720 < count__22239_22719)){
var map__22246_22721 = chunk__22238_22718.cljs$core$IIndexed$_nth$arity$2(null,i__22240_22720);
var map__22246_22722__$1 = cljs.core.__destructure_map(map__22246_22721);
var gline_22723 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22246_22722__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22724 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22246_22722__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22725 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22246_22722__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22723], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22237_22717,chunk__22238_22718,count__22239_22719,i__22240_22720,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22246_22721,map__22246_22722__$1,gline_22723,gcol_22724,name_22725,vec__22233_22713,column_22714,column_info_22715,vec__22188_22706,line_22707,columns_22708,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22724], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22707,new cljs.core.Keyword(null,"col","col",-1959363084),column_22714,new cljs.core.Keyword(null,"name","name",1843675177),name_22725], null));
});})(seq__22237_22717,chunk__22238_22718,count__22239_22719,i__22240_22720,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22246_22721,map__22246_22722__$1,gline_22723,gcol_22724,name_22725,vec__22233_22713,column_22714,column_info_22715,vec__22188_22706,line_22707,columns_22708,inverted))
,cljs.core.sorted_map()));


var G__22728 = seq__22237_22717;
var G__22729 = chunk__22238_22718;
var G__22730 = count__22239_22719;
var G__22731 = (i__22240_22720 + (1));
seq__22237_22717 = G__22728;
chunk__22238_22718 = G__22729;
count__22239_22719 = G__22730;
i__22240_22720 = G__22731;
continue;
} else {
var temp__5825__auto___22732 = cljs.core.seq(seq__22237_22717);
if(temp__5825__auto___22732){
var seq__22237_22733__$1 = temp__5825__auto___22732;
if(cljs.core.chunked_seq_QMARK_(seq__22237_22733__$1)){
var c__5694__auto___22734 = cljs.core.chunk_first(seq__22237_22733__$1);
var G__22735 = cljs.core.chunk_rest(seq__22237_22733__$1);
var G__22736 = c__5694__auto___22734;
var G__22737 = cljs.core.count(c__5694__auto___22734);
var G__22738 = (0);
seq__22237_22717 = G__22735;
chunk__22238_22718 = G__22736;
count__22239_22719 = G__22737;
i__22240_22720 = G__22738;
continue;
} else {
var map__22248_22740 = cljs.core.first(seq__22237_22733__$1);
var map__22248_22741__$1 = cljs.core.__destructure_map(map__22248_22740);
var gline_22742 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22248_22741__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22743 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22248_22741__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22744 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22248_22741__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22742], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22237_22717,chunk__22238_22718,count__22239_22719,i__22240_22720,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22248_22740,map__22248_22741__$1,gline_22742,gcol_22743,name_22744,seq__22237_22733__$1,temp__5825__auto___22732,vec__22233_22713,column_22714,column_info_22715,vec__22188_22706,line_22707,columns_22708,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22743], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22707,new cljs.core.Keyword(null,"col","col",-1959363084),column_22714,new cljs.core.Keyword(null,"name","name",1843675177),name_22744], null));
});})(seq__22237_22717,chunk__22238_22718,count__22239_22719,i__22240_22720,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22248_22740,map__22248_22741__$1,gline_22742,gcol_22743,name_22744,seq__22237_22733__$1,temp__5825__auto___22732,vec__22233_22713,column_22714,column_info_22715,vec__22188_22706,line_22707,columns_22708,inverted))
,cljs.core.sorted_map()));


var G__22746 = cljs.core.next(seq__22237_22733__$1);
var G__22747 = null;
var G__22748 = (0);
var G__22749 = (0);
seq__22237_22717 = G__22746;
chunk__22238_22718 = G__22747;
count__22239_22719 = G__22748;
i__22240_22720 = G__22749;
continue;
}
} else {
}
}
break;
}


var G__22750 = seq__22191_22709;
var G__22751 = chunk__22192_22710;
var G__22752 = count__22193_22711;
var G__22753 = (i__22194_22712 + (1));
seq__22191_22709 = G__22750;
chunk__22192_22710 = G__22751;
count__22193_22711 = G__22752;
i__22194_22712 = G__22753;
continue;
} else {
var temp__5825__auto___22754 = cljs.core.seq(seq__22191_22709);
if(temp__5825__auto___22754){
var seq__22191_22755__$1 = temp__5825__auto___22754;
if(cljs.core.chunked_seq_QMARK_(seq__22191_22755__$1)){
var c__5694__auto___22756 = cljs.core.chunk_first(seq__22191_22755__$1);
var G__22758 = cljs.core.chunk_rest(seq__22191_22755__$1);
var G__22759 = c__5694__auto___22756;
var G__22760 = cljs.core.count(c__5694__auto___22756);
var G__22761 = (0);
seq__22191_22709 = G__22758;
chunk__22192_22710 = G__22759;
count__22193_22711 = G__22760;
i__22194_22712 = G__22761;
continue;
} else {
var vec__22249_22762 = cljs.core.first(seq__22191_22755__$1);
var column_22763 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22249_22762,(0),null);
var column_info_22764 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22249_22762,(1),null);
var seq__22252_22765 = cljs.core.seq(column_info_22764);
var chunk__22253_22766 = null;
var count__22254_22767 = (0);
var i__22255_22768 = (0);
while(true){
if((i__22255_22768 < count__22254_22767)){
var map__22258_22769 = chunk__22253_22766.cljs$core$IIndexed$_nth$arity$2(null,i__22255_22768);
var map__22258_22770__$1 = cljs.core.__destructure_map(map__22258_22769);
var gline_22771 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22258_22770__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22772 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22258_22770__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22773 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22258_22770__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22771], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22252_22765,chunk__22253_22766,count__22254_22767,i__22255_22768,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22258_22769,map__22258_22770__$1,gline_22771,gcol_22772,name_22773,vec__22249_22762,column_22763,column_info_22764,seq__22191_22755__$1,temp__5825__auto___22754,vec__22188_22706,line_22707,columns_22708,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22772], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22707,new cljs.core.Keyword(null,"col","col",-1959363084),column_22763,new cljs.core.Keyword(null,"name","name",1843675177),name_22773], null));
});})(seq__22252_22765,chunk__22253_22766,count__22254_22767,i__22255_22768,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22258_22769,map__22258_22770__$1,gline_22771,gcol_22772,name_22773,vec__22249_22762,column_22763,column_info_22764,seq__22191_22755__$1,temp__5825__auto___22754,vec__22188_22706,line_22707,columns_22708,inverted))
,cljs.core.sorted_map()));


var G__22776 = seq__22252_22765;
var G__22777 = chunk__22253_22766;
var G__22778 = count__22254_22767;
var G__22779 = (i__22255_22768 + (1));
seq__22252_22765 = G__22776;
chunk__22253_22766 = G__22777;
count__22254_22767 = G__22778;
i__22255_22768 = G__22779;
continue;
} else {
var temp__5825__auto___22781__$1 = cljs.core.seq(seq__22252_22765);
if(temp__5825__auto___22781__$1){
var seq__22252_22783__$1 = temp__5825__auto___22781__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22252_22783__$1)){
var c__5694__auto___22784 = cljs.core.chunk_first(seq__22252_22783__$1);
var G__22785 = cljs.core.chunk_rest(seq__22252_22783__$1);
var G__22786 = c__5694__auto___22784;
var G__22787 = cljs.core.count(c__5694__auto___22784);
var G__22788 = (0);
seq__22252_22765 = G__22785;
chunk__22253_22766 = G__22786;
count__22254_22767 = G__22787;
i__22255_22768 = G__22788;
continue;
} else {
var map__22264_22789 = cljs.core.first(seq__22252_22783__$1);
var map__22264_22790__$1 = cljs.core.__destructure_map(map__22264_22789);
var gline_22791 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22264_22790__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22792 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22264_22790__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22793 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22264_22790__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22791], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22252_22765,chunk__22253_22766,count__22254_22767,i__22255_22768,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22264_22789,map__22264_22790__$1,gline_22791,gcol_22792,name_22793,seq__22252_22783__$1,temp__5825__auto___22781__$1,vec__22249_22762,column_22763,column_info_22764,seq__22191_22755__$1,temp__5825__auto___22754,vec__22188_22706,line_22707,columns_22708,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22792], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22707,new cljs.core.Keyword(null,"col","col",-1959363084),column_22763,new cljs.core.Keyword(null,"name","name",1843675177),name_22793], null));
});})(seq__22252_22765,chunk__22253_22766,count__22254_22767,i__22255_22768,seq__22191_22709,chunk__22192_22710,count__22193_22711,i__22194_22712,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22264_22789,map__22264_22790__$1,gline_22791,gcol_22792,name_22793,seq__22252_22783__$1,temp__5825__auto___22781__$1,vec__22249_22762,column_22763,column_info_22764,seq__22191_22755__$1,temp__5825__auto___22754,vec__22188_22706,line_22707,columns_22708,inverted))
,cljs.core.sorted_map()));


var G__22795 = cljs.core.next(seq__22252_22783__$1);
var G__22796 = null;
var G__22797 = (0);
var G__22798 = (0);
seq__22252_22765 = G__22795;
chunk__22253_22766 = G__22796;
count__22254_22767 = G__22797;
i__22255_22768 = G__22798;
continue;
}
} else {
}
}
break;
}


var G__22799 = cljs.core.next(seq__22191_22755__$1);
var G__22800 = null;
var G__22801 = (0);
var G__22802 = (0);
seq__22191_22709 = G__22799;
chunk__22192_22710 = G__22800;
count__22193_22711 = G__22801;
i__22194_22712 = G__22802;
continue;
}
} else {
}
}
break;
}


var G__22803 = seq__22042_22702;
var G__22804 = chunk__22043_22703;
var G__22805 = count__22044_22704;
var G__22806 = (i__22045_22705 + (1));
seq__22042_22702 = G__22803;
chunk__22043_22703 = G__22804;
count__22044_22704 = G__22805;
i__22045_22705 = G__22806;
continue;
} else {
var temp__5825__auto___22807 = cljs.core.seq(seq__22042_22702);
if(temp__5825__auto___22807){
var seq__22042_22808__$1 = temp__5825__auto___22807;
if(cljs.core.chunked_seq_QMARK_(seq__22042_22808__$1)){
var c__5694__auto___22809 = cljs.core.chunk_first(seq__22042_22808__$1);
var G__22810 = cljs.core.chunk_rest(seq__22042_22808__$1);
var G__22811 = c__5694__auto___22809;
var G__22812 = cljs.core.count(c__5694__auto___22809);
var G__22813 = (0);
seq__22042_22702 = G__22810;
chunk__22043_22703 = G__22811;
count__22044_22704 = G__22812;
i__22045_22705 = G__22813;
continue;
} else {
var vec__22269_22814 = cljs.core.first(seq__22042_22808__$1);
var line_22815 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22269_22814,(0),null);
var columns_22816 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22269_22814,(1),null);
var seq__22272_22819 = cljs.core.seq(columns_22816);
var chunk__22273_22820 = null;
var count__22274_22821 = (0);
var i__22275_22822 = (0);
while(true){
if((i__22275_22822 < count__22274_22821)){
var vec__22311_22823 = chunk__22273_22820.cljs$core$IIndexed$_nth$arity$2(null,i__22275_22822);
var column_22824 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22311_22823,(0),null);
var column_info_22825 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22311_22823,(1),null);
var seq__22314_22826 = cljs.core.seq(column_info_22825);
var chunk__22315_22827 = null;
var count__22316_22828 = (0);
var i__22317_22829 = (0);
while(true){
if((i__22317_22829 < count__22316_22828)){
var map__22329_22830 = chunk__22315_22827.cljs$core$IIndexed$_nth$arity$2(null,i__22317_22829);
var map__22329_22831__$1 = cljs.core.__destructure_map(map__22329_22830);
var gline_22832 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22329_22831__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22833 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22329_22831__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22834 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22329_22831__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22832], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22314_22826,chunk__22315_22827,count__22316_22828,i__22317_22829,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22329_22830,map__22329_22831__$1,gline_22832,gcol_22833,name_22834,vec__22311_22823,column_22824,column_info_22825,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22833], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22815,new cljs.core.Keyword(null,"col","col",-1959363084),column_22824,new cljs.core.Keyword(null,"name","name",1843675177),name_22834], null));
});})(seq__22314_22826,chunk__22315_22827,count__22316_22828,i__22317_22829,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22329_22830,map__22329_22831__$1,gline_22832,gcol_22833,name_22834,vec__22311_22823,column_22824,column_info_22825,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted))
,cljs.core.sorted_map()));


var G__22835 = seq__22314_22826;
var G__22836 = chunk__22315_22827;
var G__22837 = count__22316_22828;
var G__22838 = (i__22317_22829 + (1));
seq__22314_22826 = G__22835;
chunk__22315_22827 = G__22836;
count__22316_22828 = G__22837;
i__22317_22829 = G__22838;
continue;
} else {
var temp__5825__auto___22839__$1 = cljs.core.seq(seq__22314_22826);
if(temp__5825__auto___22839__$1){
var seq__22314_22840__$1 = temp__5825__auto___22839__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22314_22840__$1)){
var c__5694__auto___22842 = cljs.core.chunk_first(seq__22314_22840__$1);
var G__22843 = cljs.core.chunk_rest(seq__22314_22840__$1);
var G__22844 = c__5694__auto___22842;
var G__22845 = cljs.core.count(c__5694__auto___22842);
var G__22846 = (0);
seq__22314_22826 = G__22843;
chunk__22315_22827 = G__22844;
count__22316_22828 = G__22845;
i__22317_22829 = G__22846;
continue;
} else {
var map__22332_22847 = cljs.core.first(seq__22314_22840__$1);
var map__22332_22848__$1 = cljs.core.__destructure_map(map__22332_22847);
var gline_22849 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22332_22848__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22850 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22332_22848__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22851 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22332_22848__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22849], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22314_22826,chunk__22315_22827,count__22316_22828,i__22317_22829,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22332_22847,map__22332_22848__$1,gline_22849,gcol_22850,name_22851,seq__22314_22840__$1,temp__5825__auto___22839__$1,vec__22311_22823,column_22824,column_info_22825,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22850], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22815,new cljs.core.Keyword(null,"col","col",-1959363084),column_22824,new cljs.core.Keyword(null,"name","name",1843675177),name_22851], null));
});})(seq__22314_22826,chunk__22315_22827,count__22316_22828,i__22317_22829,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22332_22847,map__22332_22848__$1,gline_22849,gcol_22850,name_22851,seq__22314_22840__$1,temp__5825__auto___22839__$1,vec__22311_22823,column_22824,column_info_22825,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted))
,cljs.core.sorted_map()));


var G__22852 = cljs.core.next(seq__22314_22840__$1);
var G__22853 = null;
var G__22854 = (0);
var G__22855 = (0);
seq__22314_22826 = G__22852;
chunk__22315_22827 = G__22853;
count__22316_22828 = G__22854;
i__22317_22829 = G__22855;
continue;
}
} else {
}
}
break;
}


var G__22856 = seq__22272_22819;
var G__22857 = chunk__22273_22820;
var G__22858 = count__22274_22821;
var G__22859 = (i__22275_22822 + (1));
seq__22272_22819 = G__22856;
chunk__22273_22820 = G__22857;
count__22274_22821 = G__22858;
i__22275_22822 = G__22859;
continue;
} else {
var temp__5825__auto___22860__$1 = cljs.core.seq(seq__22272_22819);
if(temp__5825__auto___22860__$1){
var seq__22272_22861__$1 = temp__5825__auto___22860__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22272_22861__$1)){
var c__5694__auto___22862 = cljs.core.chunk_first(seq__22272_22861__$1);
var G__22864 = cljs.core.chunk_rest(seq__22272_22861__$1);
var G__22865 = c__5694__auto___22862;
var G__22866 = cljs.core.count(c__5694__auto___22862);
var G__22867 = (0);
seq__22272_22819 = G__22864;
chunk__22273_22820 = G__22865;
count__22274_22821 = G__22866;
i__22275_22822 = G__22867;
continue;
} else {
var vec__22340_22868 = cljs.core.first(seq__22272_22861__$1);
var column_22869 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22340_22868,(0),null);
var column_info_22870 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22340_22868,(1),null);
var seq__22345_22871 = cljs.core.seq(column_info_22870);
var chunk__22346_22872 = null;
var count__22347_22873 = (0);
var i__22348_22874 = (0);
while(true){
if((i__22348_22874 < count__22347_22873)){
var map__22355_22875 = chunk__22346_22872.cljs$core$IIndexed$_nth$arity$2(null,i__22348_22874);
var map__22355_22876__$1 = cljs.core.__destructure_map(map__22355_22875);
var gline_22877 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22355_22876__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22878 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22355_22876__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22879 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22355_22876__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22877], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22345_22871,chunk__22346_22872,count__22347_22873,i__22348_22874,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22355_22875,map__22355_22876__$1,gline_22877,gcol_22878,name_22879,vec__22340_22868,column_22869,column_info_22870,seq__22272_22861__$1,temp__5825__auto___22860__$1,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22878], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22815,new cljs.core.Keyword(null,"col","col",-1959363084),column_22869,new cljs.core.Keyword(null,"name","name",1843675177),name_22879], null));
});})(seq__22345_22871,chunk__22346_22872,count__22347_22873,i__22348_22874,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22355_22875,map__22355_22876__$1,gline_22877,gcol_22878,name_22879,vec__22340_22868,column_22869,column_info_22870,seq__22272_22861__$1,temp__5825__auto___22860__$1,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted))
,cljs.core.sorted_map()));


var G__22885 = seq__22345_22871;
var G__22886 = chunk__22346_22872;
var G__22887 = count__22347_22873;
var G__22888 = (i__22348_22874 + (1));
seq__22345_22871 = G__22885;
chunk__22346_22872 = G__22886;
count__22347_22873 = G__22887;
i__22348_22874 = G__22888;
continue;
} else {
var temp__5825__auto___22889__$2 = cljs.core.seq(seq__22345_22871);
if(temp__5825__auto___22889__$2){
var seq__22345_22890__$1 = temp__5825__auto___22889__$2;
if(cljs.core.chunked_seq_QMARK_(seq__22345_22890__$1)){
var c__5694__auto___22891 = cljs.core.chunk_first(seq__22345_22890__$1);
var G__22893 = cljs.core.chunk_rest(seq__22345_22890__$1);
var G__22894 = c__5694__auto___22891;
var G__22895 = cljs.core.count(c__5694__auto___22891);
var G__22896 = (0);
seq__22345_22871 = G__22893;
chunk__22346_22872 = G__22894;
count__22347_22873 = G__22895;
i__22348_22874 = G__22896;
continue;
} else {
var map__22357_22898 = cljs.core.first(seq__22345_22890__$1);
var map__22357_22899__$1 = cljs.core.__destructure_map(map__22357_22898);
var gline_22900 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22357_22899__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_22901 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22357_22899__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_22902 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22357_22899__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_22900], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__22345_22871,chunk__22346_22872,count__22347_22873,i__22348_22874,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22357_22898,map__22357_22899__$1,gline_22900,gcol_22901,name_22902,seq__22345_22890__$1,temp__5825__auto___22889__$2,vec__22340_22868,column_22869,column_info_22870,seq__22272_22861__$1,temp__5825__auto___22860__$1,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_22901], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_22815,new cljs.core.Keyword(null,"col","col",-1959363084),column_22869,new cljs.core.Keyword(null,"name","name",1843675177),name_22902], null));
});})(seq__22345_22871,chunk__22346_22872,count__22347_22873,i__22348_22874,seq__22272_22819,chunk__22273_22820,count__22274_22821,i__22275_22822,seq__22042_22702,chunk__22043_22703,count__22044_22704,i__22045_22705,map__22357_22898,map__22357_22899__$1,gline_22900,gcol_22901,name_22902,seq__22345_22890__$1,temp__5825__auto___22889__$2,vec__22340_22868,column_22869,column_info_22870,seq__22272_22861__$1,temp__5825__auto___22860__$1,vec__22269_22814,line_22815,columns_22816,seq__22042_22808__$1,temp__5825__auto___22807,inverted))
,cljs.core.sorted_map()));


var G__22908 = cljs.core.next(seq__22345_22890__$1);
var G__22909 = null;
var G__22910 = (0);
var G__22911 = (0);
seq__22345_22871 = G__22908;
chunk__22346_22872 = G__22909;
count__22347_22873 = G__22910;
i__22348_22874 = G__22911;
continue;
}
} else {
}
}
break;
}


var G__22912 = cljs.core.next(seq__22272_22861__$1);
var G__22913 = null;
var G__22914 = (0);
var G__22915 = (0);
seq__22272_22819 = G__22912;
chunk__22273_22820 = G__22913;
count__22274_22821 = G__22914;
i__22275_22822 = G__22915;
continue;
}
} else {
}
}
break;
}


var G__22916 = cljs.core.next(seq__22042_22808__$1);
var G__22917 = null;
var G__22918 = (0);
var G__22919 = (0);
seq__22042_22702 = G__22916;
chunk__22043_22703 = G__22917;
count__22044_22704 = G__22918;
i__22045_22705 = G__22919;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
