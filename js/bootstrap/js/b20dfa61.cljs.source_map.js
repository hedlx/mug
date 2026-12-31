goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__23280){
var vec__23281 = p__23280;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23281,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23281,(1),null);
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
var vec__23285 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23285,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23285,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23285,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23285,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23285,(4),null);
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
var vec__23291 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(4),null);
var vec__23294 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23294,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23294,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23294,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23294,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23294,(4),null);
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
var map__23297 = segmap;
var map__23297__$1 = cljs.core.__destructure_map(map__23297);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23297__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23297__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23297__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23297__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23297__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__23299 = arguments.length;
switch (G__23299) {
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
var vec__23303 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24276 = cljs.core.next(segs__$1);
var G__24277 = nrelseg;
var G__24278 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24276;
relseg__$1 = G__24277;
result__$1 = G__24278;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303,(1),null);
var G__24279 = (gline + (1));
var G__24280 = cljs.core.next(lines__$1);
var G__24281 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24282 = result__$1;
gline = G__24279;
lines__$1 = G__24280;
relseg = G__24281;
result = G__24282;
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
var map__23307 = segmap;
var map__23307__$1 = cljs.core.__destructure_map(map__23307);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23307__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23307__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23307__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23307__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23307__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__23306_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__23306_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__23321 = arguments.length;
switch (G__23321) {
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
var vec__23327 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__24313 = cljs.core.next(segs__$1);
var G__24314 = nrelseg;
var G__24315 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__24313;
relseg__$1 = G__24314;
result__$1 = G__24315;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23327,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23327,(1),null);
var G__24316 = (gline + (1));
var G__24317 = cljs.core.next(lines__$1);
var G__24318 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__24319 = result__$1;
gline = G__24316;
lines__$1 = G__24317;
relseg = G__24318;
result = G__24319;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23330){
var vec__23331 = p__23330;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__23334){
var vec__23335 = p__23334;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(4),null);
var seg = vec__23335;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__23338){
var vec__23339 = p__23338;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23339,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23339,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23339,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23339,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23339,(4),null);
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
var seq__23351 = cljs.core.seq(infos);
var chunk__23352 = null;
var count__23353 = (0);
var i__23354 = (0);
while(true){
if((i__23354 < count__23353)){
var info = chunk__23352.cljs$core$IIndexed$_nth$arity$2(null,i__23354);
var segv_24337 = info__GT_segv(info,source_idx,line,col);
var gline_24338 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24339 = cljs.core.count(cljs.core.deref(lines));
if((gline_24338 > (lc_24339 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23351,chunk__23352,count__23353,i__23354,segv_24337,gline_24338,lc_24339,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24338 - (lc_24339 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24337], null));
});})(seq__23351,chunk__23352,count__23353,i__23354,segv_24337,gline_24338,lc_24339,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23351,chunk__23352,count__23353,i__23354,segv_24337,gline_24338,lc_24339,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24338], null),cljs.core.conj,segv_24337);
});})(seq__23351,chunk__23352,count__23353,i__23354,segv_24337,gline_24338,lc_24339,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24349 = seq__23351;
var G__24350 = chunk__23352;
var G__24351 = count__23353;
var G__24352 = (i__23354 + (1));
seq__23351 = G__24349;
chunk__23352 = G__24350;
count__23353 = G__24351;
i__23354 = G__24352;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23351);
if(temp__5825__auto__){
var seq__23351__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23351__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__23351__$1);
var G__24353 = cljs.core.chunk_rest(seq__23351__$1);
var G__24354 = c__5694__auto__;
var G__24355 = cljs.core.count(c__5694__auto__);
var G__24356 = (0);
seq__23351 = G__24353;
chunk__23352 = G__24354;
count__23353 = G__24355;
i__23354 = G__24356;
continue;
} else {
var info = cljs.core.first(seq__23351__$1);
var segv_24357 = info__GT_segv(info,source_idx,line,col);
var gline_24358 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_24359 = cljs.core.count(cljs.core.deref(lines));
if((gline_24358 > (lc_24359 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23351,chunk__23352,count__23353,i__23354,segv_24357,gline_24358,lc_24359,info,seq__23351__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_24358 - (lc_24359 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_24357], null));
});})(seq__23351,chunk__23352,count__23353,i__23354,segv_24357,gline_24358,lc_24359,info,seq__23351__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__23351,chunk__23352,count__23353,i__23354,segv_24357,gline_24358,lc_24359,info,seq__23351__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24358], null),cljs.core.conj,segv_24357);
});})(seq__23351,chunk__23352,count__23353,i__23354,segv_24357,gline_24358,lc_24359,info,seq__23351__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__24364 = cljs.core.next(seq__23351__$1);
var G__24365 = null;
var G__24366 = (0);
var G__24367 = (0);
seq__23351 = G__24364;
chunk__23352 = G__24365;
count__23353 = G__24366;
i__23354 = G__24367;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__23358_24377 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__23359_24378 = null;
var count__23360_24379 = (0);
var i__23361_24380 = (0);
while(true){
if((i__23361_24380 < count__23360_24379)){
var vec__23598_24381 = chunk__23359_24378.cljs$core$IIndexed$_nth$arity$2(null,i__23361_24380);
var source_idx_24382 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23598_24381,(0),null);
var vec__23601_24383 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23598_24381,(1),null);
var __24384 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23601_24383,(0),null);
var lines_24385__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23601_24383,(1),null);
var seq__23605_24386 = cljs.core.seq(lines_24385__$1);
var chunk__23606_24387 = null;
var count__23607_24388 = (0);
var i__23608_24389 = (0);
while(true){
if((i__23608_24389 < count__23607_24388)){
var vec__23662_24390 = chunk__23606_24387.cljs$core$IIndexed$_nth$arity$2(null,i__23608_24389);
var line_24391 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23662_24390,(0),null);
var cols_24392 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23662_24390,(1),null);
var seq__23667_24393 = cljs.core.seq(cols_24392);
var chunk__23668_24394 = null;
var count__23669_24395 = (0);
var i__23670_24396 = (0);
while(true){
if((i__23670_24396 < count__23669_24395)){
var vec__23682_24397 = chunk__23668_24394.cljs$core$IIndexed$_nth$arity$2(null,i__23670_24396);
var col_24398 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23682_24397,(0),null);
var infos_24399 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23682_24397,(1),null);
encode_cols(infos_24399,source_idx_24382,line_24391,col_24398);


var G__24400 = seq__23667_24393;
var G__24401 = chunk__23668_24394;
var G__24402 = count__23669_24395;
var G__24403 = (i__23670_24396 + (1));
seq__23667_24393 = G__24400;
chunk__23668_24394 = G__24401;
count__23669_24395 = G__24402;
i__23670_24396 = G__24403;
continue;
} else {
var temp__5825__auto___24404 = cljs.core.seq(seq__23667_24393);
if(temp__5825__auto___24404){
var seq__23667_24405__$1 = temp__5825__auto___24404;
if(cljs.core.chunked_seq_QMARK_(seq__23667_24405__$1)){
var c__5694__auto___24406 = cljs.core.chunk_first(seq__23667_24405__$1);
var G__24407 = cljs.core.chunk_rest(seq__23667_24405__$1);
var G__24408 = c__5694__auto___24406;
var G__24409 = cljs.core.count(c__5694__auto___24406);
var G__24410 = (0);
seq__23667_24393 = G__24407;
chunk__23668_24394 = G__24408;
count__23669_24395 = G__24409;
i__23670_24396 = G__24410;
continue;
} else {
var vec__23685_24411 = cljs.core.first(seq__23667_24405__$1);
var col_24412 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23685_24411,(0),null);
var infos_24413 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23685_24411,(1),null);
encode_cols(infos_24413,source_idx_24382,line_24391,col_24412);


var G__24414 = cljs.core.next(seq__23667_24405__$1);
var G__24415 = null;
var G__24416 = (0);
var G__24417 = (0);
seq__23667_24393 = G__24414;
chunk__23668_24394 = G__24415;
count__23669_24395 = G__24416;
i__23670_24396 = G__24417;
continue;
}
} else {
}
}
break;
}


var G__24418 = seq__23605_24386;
var G__24419 = chunk__23606_24387;
var G__24420 = count__23607_24388;
var G__24421 = (i__23608_24389 + (1));
seq__23605_24386 = G__24418;
chunk__23606_24387 = G__24419;
count__23607_24388 = G__24420;
i__23608_24389 = G__24421;
continue;
} else {
var temp__5825__auto___24422 = cljs.core.seq(seq__23605_24386);
if(temp__5825__auto___24422){
var seq__23605_24423__$1 = temp__5825__auto___24422;
if(cljs.core.chunked_seq_QMARK_(seq__23605_24423__$1)){
var c__5694__auto___24424 = cljs.core.chunk_first(seq__23605_24423__$1);
var G__24425 = cljs.core.chunk_rest(seq__23605_24423__$1);
var G__24426 = c__5694__auto___24424;
var G__24427 = cljs.core.count(c__5694__auto___24424);
var G__24428 = (0);
seq__23605_24386 = G__24425;
chunk__23606_24387 = G__24426;
count__23607_24388 = G__24427;
i__23608_24389 = G__24428;
continue;
} else {
var vec__23692_24429 = cljs.core.first(seq__23605_24423__$1);
var line_24430 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23692_24429,(0),null);
var cols_24431 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23692_24429,(1),null);
var seq__23695_24432 = cljs.core.seq(cols_24431);
var chunk__23696_24433 = null;
var count__23697_24434 = (0);
var i__23698_24435 = (0);
while(true){
if((i__23698_24435 < count__23697_24434)){
var vec__23705_24436 = chunk__23696_24433.cljs$core$IIndexed$_nth$arity$2(null,i__23698_24435);
var col_24437 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23705_24436,(0),null);
var infos_24438 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23705_24436,(1),null);
encode_cols(infos_24438,source_idx_24382,line_24430,col_24437);


var G__24439 = seq__23695_24432;
var G__24440 = chunk__23696_24433;
var G__24441 = count__23697_24434;
var G__24442 = (i__23698_24435 + (1));
seq__23695_24432 = G__24439;
chunk__23696_24433 = G__24440;
count__23697_24434 = G__24441;
i__23698_24435 = G__24442;
continue;
} else {
var temp__5825__auto___24443__$1 = cljs.core.seq(seq__23695_24432);
if(temp__5825__auto___24443__$1){
var seq__23695_24444__$1 = temp__5825__auto___24443__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23695_24444__$1)){
var c__5694__auto___24445 = cljs.core.chunk_first(seq__23695_24444__$1);
var G__24446 = cljs.core.chunk_rest(seq__23695_24444__$1);
var G__24447 = c__5694__auto___24445;
var G__24448 = cljs.core.count(c__5694__auto___24445);
var G__24449 = (0);
seq__23695_24432 = G__24446;
chunk__23696_24433 = G__24447;
count__23697_24434 = G__24448;
i__23698_24435 = G__24449;
continue;
} else {
var vec__23709_24452 = cljs.core.first(seq__23695_24444__$1);
var col_24453 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23709_24452,(0),null);
var infos_24454 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23709_24452,(1),null);
encode_cols(infos_24454,source_idx_24382,line_24430,col_24453);


var G__24455 = cljs.core.next(seq__23695_24444__$1);
var G__24456 = null;
var G__24457 = (0);
var G__24458 = (0);
seq__23695_24432 = G__24455;
chunk__23696_24433 = G__24456;
count__23697_24434 = G__24457;
i__23698_24435 = G__24458;
continue;
}
} else {
}
}
break;
}


var G__24460 = cljs.core.next(seq__23605_24423__$1);
var G__24461 = null;
var G__24462 = (0);
var G__24463 = (0);
seq__23605_24386 = G__24460;
chunk__23606_24387 = G__24461;
count__23607_24388 = G__24462;
i__23608_24389 = G__24463;
continue;
}
} else {
}
}
break;
}


var G__24464 = seq__23358_24377;
var G__24465 = chunk__23359_24378;
var G__24466 = count__23360_24379;
var G__24467 = (i__23361_24380 + (1));
seq__23358_24377 = G__24464;
chunk__23359_24378 = G__24465;
count__23360_24379 = G__24466;
i__23361_24380 = G__24467;
continue;
} else {
var temp__5825__auto___24469 = cljs.core.seq(seq__23358_24377);
if(temp__5825__auto___24469){
var seq__23358_24470__$1 = temp__5825__auto___24469;
if(cljs.core.chunked_seq_QMARK_(seq__23358_24470__$1)){
var c__5694__auto___24471 = cljs.core.chunk_first(seq__23358_24470__$1);
var G__24472 = cljs.core.chunk_rest(seq__23358_24470__$1);
var G__24473 = c__5694__auto___24471;
var G__24474 = cljs.core.count(c__5694__auto___24471);
var G__24475 = (0);
seq__23358_24377 = G__24472;
chunk__23359_24378 = G__24473;
count__23360_24379 = G__24474;
i__23361_24380 = G__24475;
continue;
} else {
var vec__23714_24476 = cljs.core.first(seq__23358_24470__$1);
var source_idx_24477 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23714_24476,(0),null);
var vec__23717_24478 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23714_24476,(1),null);
var __24479 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23717_24478,(0),null);
var lines_24480__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23717_24478,(1),null);
var seq__23720_24481 = cljs.core.seq(lines_24480__$1);
var chunk__23721_24482 = null;
var count__23722_24483 = (0);
var i__23723_24484 = (0);
while(true){
if((i__23723_24484 < count__23722_24483)){
var vec__23779_24485 = chunk__23721_24482.cljs$core$IIndexed$_nth$arity$2(null,i__23723_24484);
var line_24486 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23779_24485,(0),null);
var cols_24487 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23779_24485,(1),null);
var seq__23782_24490 = cljs.core.seq(cols_24487);
var chunk__23783_24491 = null;
var count__23784_24492 = (0);
var i__23785_24493 = (0);
while(true){
if((i__23785_24493 < count__23784_24492)){
var vec__23808_24495 = chunk__23783_24491.cljs$core$IIndexed$_nth$arity$2(null,i__23785_24493);
var col_24496 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23808_24495,(0),null);
var infos_24497 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23808_24495,(1),null);
encode_cols(infos_24497,source_idx_24477,line_24486,col_24496);


var G__24498 = seq__23782_24490;
var G__24499 = chunk__23783_24491;
var G__24500 = count__23784_24492;
var G__24501 = (i__23785_24493 + (1));
seq__23782_24490 = G__24498;
chunk__23783_24491 = G__24499;
count__23784_24492 = G__24500;
i__23785_24493 = G__24501;
continue;
} else {
var temp__5825__auto___24502__$1 = cljs.core.seq(seq__23782_24490);
if(temp__5825__auto___24502__$1){
var seq__23782_24504__$1 = temp__5825__auto___24502__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23782_24504__$1)){
var c__5694__auto___24505 = cljs.core.chunk_first(seq__23782_24504__$1);
var G__24506 = cljs.core.chunk_rest(seq__23782_24504__$1);
var G__24507 = c__5694__auto___24505;
var G__24508 = cljs.core.count(c__5694__auto___24505);
var G__24509 = (0);
seq__23782_24490 = G__24506;
chunk__23783_24491 = G__24507;
count__23784_24492 = G__24508;
i__23785_24493 = G__24509;
continue;
} else {
var vec__23814_24510 = cljs.core.first(seq__23782_24504__$1);
var col_24511 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23814_24510,(0),null);
var infos_24512 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23814_24510,(1),null);
encode_cols(infos_24512,source_idx_24477,line_24486,col_24511);


var G__24513 = cljs.core.next(seq__23782_24504__$1);
var G__24514 = null;
var G__24515 = (0);
var G__24516 = (0);
seq__23782_24490 = G__24513;
chunk__23783_24491 = G__24514;
count__23784_24492 = G__24515;
i__23785_24493 = G__24516;
continue;
}
} else {
}
}
break;
}


var G__24517 = seq__23720_24481;
var G__24518 = chunk__23721_24482;
var G__24519 = count__23722_24483;
var G__24520 = (i__23723_24484 + (1));
seq__23720_24481 = G__24517;
chunk__23721_24482 = G__24518;
count__23722_24483 = G__24519;
i__23723_24484 = G__24520;
continue;
} else {
var temp__5825__auto___24521__$1 = cljs.core.seq(seq__23720_24481);
if(temp__5825__auto___24521__$1){
var seq__23720_24522__$1 = temp__5825__auto___24521__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23720_24522__$1)){
var c__5694__auto___24523 = cljs.core.chunk_first(seq__23720_24522__$1);
var G__24524 = cljs.core.chunk_rest(seq__23720_24522__$1);
var G__24525 = c__5694__auto___24523;
var G__24526 = cljs.core.count(c__5694__auto___24523);
var G__24527 = (0);
seq__23720_24481 = G__24524;
chunk__23721_24482 = G__24525;
count__23722_24483 = G__24526;
i__23723_24484 = G__24527;
continue;
} else {
var vec__23820_24528 = cljs.core.first(seq__23720_24522__$1);
var line_24529 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23820_24528,(0),null);
var cols_24530 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23820_24528,(1),null);
var seq__23824_24531 = cljs.core.seq(cols_24530);
var chunk__23825_24532 = null;
var count__23826_24533 = (0);
var i__23827_24534 = (0);
while(true){
if((i__23827_24534 < count__23826_24533)){
var vec__23836_24546 = chunk__23825_24532.cljs$core$IIndexed$_nth$arity$2(null,i__23827_24534);
var col_24547 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23836_24546,(0),null);
var infos_24548 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23836_24546,(1),null);
encode_cols(infos_24548,source_idx_24477,line_24529,col_24547);


var G__24549 = seq__23824_24531;
var G__24550 = chunk__23825_24532;
var G__24551 = count__23826_24533;
var G__24552 = (i__23827_24534 + (1));
seq__23824_24531 = G__24549;
chunk__23825_24532 = G__24550;
count__23826_24533 = G__24551;
i__23827_24534 = G__24552;
continue;
} else {
var temp__5825__auto___24553__$2 = cljs.core.seq(seq__23824_24531);
if(temp__5825__auto___24553__$2){
var seq__23824_24554__$1 = temp__5825__auto___24553__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23824_24554__$1)){
var c__5694__auto___24555 = cljs.core.chunk_first(seq__23824_24554__$1);
var G__24556 = cljs.core.chunk_rest(seq__23824_24554__$1);
var G__24557 = c__5694__auto___24555;
var G__24558 = cljs.core.count(c__5694__auto___24555);
var G__24559 = (0);
seq__23824_24531 = G__24556;
chunk__23825_24532 = G__24557;
count__23826_24533 = G__24558;
i__23827_24534 = G__24559;
continue;
} else {
var vec__23839_24560 = cljs.core.first(seq__23824_24554__$1);
var col_24561 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23839_24560,(0),null);
var infos_24562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23839_24560,(1),null);
encode_cols(infos_24562,source_idx_24477,line_24529,col_24561);


var G__24563 = cljs.core.next(seq__23824_24554__$1);
var G__24564 = null;
var G__24565 = (0);
var G__24566 = (0);
seq__23824_24531 = G__24563;
chunk__23825_24532 = G__24564;
count__23826_24533 = G__24565;
i__23827_24534 = G__24566;
continue;
}
} else {
}
}
break;
}


var G__24567 = cljs.core.next(seq__23720_24522__$1);
var G__24568 = null;
var G__24569 = (0);
var G__24570 = (0);
seq__23720_24481 = G__24567;
chunk__23721_24482 = G__24568;
count__23722_24483 = G__24569;
i__23723_24484 = G__24570;
continue;
}
} else {
}
}
break;
}


var G__24571 = cljs.core.next(seq__23358_24470__$1);
var G__24572 = null;
var G__24573 = (0);
var G__24574 = (0);
seq__23358_24377 = G__24571;
chunk__23359_24378 = G__24572;
count__23360_24379 = G__24573;
i__23361_24380 = G__24574;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23842 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__23342_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__23342_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__23343_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__23343_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__23344_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__23344_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23844 = G__23842;
cljs.source_map.goog$module$goog$object.set(G__23844,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23844;
} else {
return G__23842;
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
var vec__23847 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23847,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23847,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23850 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23850,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23850,(1),null);
var G__24576 = cljs.core.next(col_map_seq);
var G__24577 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23850,col,infos,vec__23847,line,col_map){
return (function (v,p__23853){
var map__23855 = p__23853;
var map__23855__$1 = cljs.core.__destructure_map(map__23855);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23855__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23855__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23850,col,infos,vec__23847,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24576;
new_cols = G__24577;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24578 = cljs.core.next(line_map_seq);
var G__24579 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24578;
new_lines = G__24579;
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
var seq__23870_24580 = cljs.core.seq(reverse_map);
var chunk__23871_24581 = null;
var count__23872_24582 = (0);
var i__23873_24583 = (0);
while(true){
if((i__23873_24583 < count__23872_24582)){
var vec__24050_24584 = chunk__23871_24581.cljs$core$IIndexed$_nth$arity$2(null,i__23873_24583);
var line_24585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24050_24584,(0),null);
var columns_24586 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24050_24584,(1),null);
var seq__24053_24588 = cljs.core.seq(columns_24586);
var chunk__24054_24589 = null;
var count__24055_24590 = (0);
var i__24056_24591 = (0);
while(true){
if((i__24056_24591 < count__24055_24590)){
var vec__24090_24593 = chunk__24054_24589.cljs$core$IIndexed$_nth$arity$2(null,i__24056_24591);
var column_24594 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24090_24593,(0),null);
var column_info_24595 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24090_24593,(1),null);
var seq__24093_24596 = cljs.core.seq(column_info_24595);
var chunk__24094_24597 = null;
var count__24095_24598 = (0);
var i__24096_24599 = (0);
while(true){
if((i__24096_24599 < count__24095_24598)){
var map__24099_24600 = chunk__24094_24597.cljs$core$IIndexed$_nth$arity$2(null,i__24096_24599);
var map__24099_24601__$1 = cljs.core.__destructure_map(map__24099_24600);
var gline_24602 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24099_24601__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24603 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24099_24601__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24604 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24099_24601__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24602], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24093_24596,chunk__24094_24597,count__24095_24598,i__24096_24599,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24099_24600,map__24099_24601__$1,gline_24602,gcol_24603,name_24604,vec__24090_24593,column_24594,column_info_24595,vec__24050_24584,line_24585,columns_24586,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24603], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24585,new cljs.core.Keyword(null,"col","col",-1959363084),column_24594,new cljs.core.Keyword(null,"name","name",1843675177),name_24604], null));
});})(seq__24093_24596,chunk__24094_24597,count__24095_24598,i__24096_24599,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24099_24600,map__24099_24601__$1,gline_24602,gcol_24603,name_24604,vec__24090_24593,column_24594,column_info_24595,vec__24050_24584,line_24585,columns_24586,inverted))
,cljs.core.sorted_map()));


var G__24606 = seq__24093_24596;
var G__24607 = chunk__24094_24597;
var G__24608 = count__24095_24598;
var G__24609 = (i__24096_24599 + (1));
seq__24093_24596 = G__24606;
chunk__24094_24597 = G__24607;
count__24095_24598 = G__24608;
i__24096_24599 = G__24609;
continue;
} else {
var temp__5825__auto___24610 = cljs.core.seq(seq__24093_24596);
if(temp__5825__auto___24610){
var seq__24093_24611__$1 = temp__5825__auto___24610;
if(cljs.core.chunked_seq_QMARK_(seq__24093_24611__$1)){
var c__5694__auto___24612 = cljs.core.chunk_first(seq__24093_24611__$1);
var G__24613 = cljs.core.chunk_rest(seq__24093_24611__$1);
var G__24614 = c__5694__auto___24612;
var G__24615 = cljs.core.count(c__5694__auto___24612);
var G__24616 = (0);
seq__24093_24596 = G__24613;
chunk__24094_24597 = G__24614;
count__24095_24598 = G__24615;
i__24096_24599 = G__24616;
continue;
} else {
var map__24100_24617 = cljs.core.first(seq__24093_24611__$1);
var map__24100_24618__$1 = cljs.core.__destructure_map(map__24100_24617);
var gline_24619 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24100_24618__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24620 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24100_24618__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24621 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24100_24618__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24619], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24093_24596,chunk__24094_24597,count__24095_24598,i__24096_24599,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24100_24617,map__24100_24618__$1,gline_24619,gcol_24620,name_24621,seq__24093_24611__$1,temp__5825__auto___24610,vec__24090_24593,column_24594,column_info_24595,vec__24050_24584,line_24585,columns_24586,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24620], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24585,new cljs.core.Keyword(null,"col","col",-1959363084),column_24594,new cljs.core.Keyword(null,"name","name",1843675177),name_24621], null));
});})(seq__24093_24596,chunk__24094_24597,count__24095_24598,i__24096_24599,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24100_24617,map__24100_24618__$1,gline_24619,gcol_24620,name_24621,seq__24093_24611__$1,temp__5825__auto___24610,vec__24090_24593,column_24594,column_info_24595,vec__24050_24584,line_24585,columns_24586,inverted))
,cljs.core.sorted_map()));


var G__24625 = cljs.core.next(seq__24093_24611__$1);
var G__24626 = null;
var G__24627 = (0);
var G__24628 = (0);
seq__24093_24596 = G__24625;
chunk__24094_24597 = G__24626;
count__24095_24598 = G__24627;
i__24096_24599 = G__24628;
continue;
}
} else {
}
}
break;
}


var G__24629 = seq__24053_24588;
var G__24630 = chunk__24054_24589;
var G__24631 = count__24055_24590;
var G__24632 = (i__24056_24591 + (1));
seq__24053_24588 = G__24629;
chunk__24054_24589 = G__24630;
count__24055_24590 = G__24631;
i__24056_24591 = G__24632;
continue;
} else {
var temp__5825__auto___24633 = cljs.core.seq(seq__24053_24588);
if(temp__5825__auto___24633){
var seq__24053_24634__$1 = temp__5825__auto___24633;
if(cljs.core.chunked_seq_QMARK_(seq__24053_24634__$1)){
var c__5694__auto___24635 = cljs.core.chunk_first(seq__24053_24634__$1);
var G__24636 = cljs.core.chunk_rest(seq__24053_24634__$1);
var G__24637 = c__5694__auto___24635;
var G__24638 = cljs.core.count(c__5694__auto___24635);
var G__24639 = (0);
seq__24053_24588 = G__24636;
chunk__24054_24589 = G__24637;
count__24055_24590 = G__24638;
i__24056_24591 = G__24639;
continue;
} else {
var vec__24103_24640 = cljs.core.first(seq__24053_24634__$1);
var column_24641 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24103_24640,(0),null);
var column_info_24642 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24103_24640,(1),null);
var seq__24110_24643 = cljs.core.seq(column_info_24642);
var chunk__24111_24644 = null;
var count__24112_24645 = (0);
var i__24113_24646 = (0);
while(true){
if((i__24113_24646 < count__24112_24645)){
var map__24121_24647 = chunk__24111_24644.cljs$core$IIndexed$_nth$arity$2(null,i__24113_24646);
var map__24121_24648__$1 = cljs.core.__destructure_map(map__24121_24647);
var gline_24649 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24121_24648__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24121_24648__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24651 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24121_24648__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24649], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24110_24643,chunk__24111_24644,count__24112_24645,i__24113_24646,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24121_24647,map__24121_24648__$1,gline_24649,gcol_24650,name_24651,vec__24103_24640,column_24641,column_info_24642,seq__24053_24634__$1,temp__5825__auto___24633,vec__24050_24584,line_24585,columns_24586,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24650], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24585,new cljs.core.Keyword(null,"col","col",-1959363084),column_24641,new cljs.core.Keyword(null,"name","name",1843675177),name_24651], null));
});})(seq__24110_24643,chunk__24111_24644,count__24112_24645,i__24113_24646,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24121_24647,map__24121_24648__$1,gline_24649,gcol_24650,name_24651,vec__24103_24640,column_24641,column_info_24642,seq__24053_24634__$1,temp__5825__auto___24633,vec__24050_24584,line_24585,columns_24586,inverted))
,cljs.core.sorted_map()));


var G__24654 = seq__24110_24643;
var G__24655 = chunk__24111_24644;
var G__24656 = count__24112_24645;
var G__24657 = (i__24113_24646 + (1));
seq__24110_24643 = G__24654;
chunk__24111_24644 = G__24655;
count__24112_24645 = G__24656;
i__24113_24646 = G__24657;
continue;
} else {
var temp__5825__auto___24658__$1 = cljs.core.seq(seq__24110_24643);
if(temp__5825__auto___24658__$1){
var seq__24110_24659__$1 = temp__5825__auto___24658__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24110_24659__$1)){
var c__5694__auto___24660 = cljs.core.chunk_first(seq__24110_24659__$1);
var G__24663 = cljs.core.chunk_rest(seq__24110_24659__$1);
var G__24664 = c__5694__auto___24660;
var G__24665 = cljs.core.count(c__5694__auto___24660);
var G__24666 = (0);
seq__24110_24643 = G__24663;
chunk__24111_24644 = G__24664;
count__24112_24645 = G__24665;
i__24113_24646 = G__24666;
continue;
} else {
var map__24122_24667 = cljs.core.first(seq__24110_24659__$1);
var map__24122_24668__$1 = cljs.core.__destructure_map(map__24122_24667);
var gline_24669 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24122_24668__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24670 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24122_24668__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24671 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24122_24668__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24669], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24110_24643,chunk__24111_24644,count__24112_24645,i__24113_24646,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24122_24667,map__24122_24668__$1,gline_24669,gcol_24670,name_24671,seq__24110_24659__$1,temp__5825__auto___24658__$1,vec__24103_24640,column_24641,column_info_24642,seq__24053_24634__$1,temp__5825__auto___24633,vec__24050_24584,line_24585,columns_24586,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24670], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24585,new cljs.core.Keyword(null,"col","col",-1959363084),column_24641,new cljs.core.Keyword(null,"name","name",1843675177),name_24671], null));
});})(seq__24110_24643,chunk__24111_24644,count__24112_24645,i__24113_24646,seq__24053_24588,chunk__24054_24589,count__24055_24590,i__24056_24591,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24122_24667,map__24122_24668__$1,gline_24669,gcol_24670,name_24671,seq__24110_24659__$1,temp__5825__auto___24658__$1,vec__24103_24640,column_24641,column_info_24642,seq__24053_24634__$1,temp__5825__auto___24633,vec__24050_24584,line_24585,columns_24586,inverted))
,cljs.core.sorted_map()));


var G__24675 = cljs.core.next(seq__24110_24659__$1);
var G__24676 = null;
var G__24677 = (0);
var G__24678 = (0);
seq__24110_24643 = G__24675;
chunk__24111_24644 = G__24676;
count__24112_24645 = G__24677;
i__24113_24646 = G__24678;
continue;
}
} else {
}
}
break;
}


var G__24679 = cljs.core.next(seq__24053_24634__$1);
var G__24680 = null;
var G__24681 = (0);
var G__24682 = (0);
seq__24053_24588 = G__24679;
chunk__24054_24589 = G__24680;
count__24055_24590 = G__24681;
i__24056_24591 = G__24682;
continue;
}
} else {
}
}
break;
}


var G__24683 = seq__23870_24580;
var G__24684 = chunk__23871_24581;
var G__24685 = count__23872_24582;
var G__24686 = (i__23873_24583 + (1));
seq__23870_24580 = G__24683;
chunk__23871_24581 = G__24684;
count__23872_24582 = G__24685;
i__23873_24583 = G__24686;
continue;
} else {
var temp__5825__auto___24687 = cljs.core.seq(seq__23870_24580);
if(temp__5825__auto___24687){
var seq__23870_24688__$1 = temp__5825__auto___24687;
if(cljs.core.chunked_seq_QMARK_(seq__23870_24688__$1)){
var c__5694__auto___24689 = cljs.core.chunk_first(seq__23870_24688__$1);
var G__24690 = cljs.core.chunk_rest(seq__23870_24688__$1);
var G__24691 = c__5694__auto___24689;
var G__24692 = cljs.core.count(c__5694__auto___24689);
var G__24693 = (0);
seq__23870_24580 = G__24690;
chunk__23871_24581 = G__24691;
count__23872_24582 = G__24692;
i__23873_24583 = G__24693;
continue;
} else {
var vec__24123_24694 = cljs.core.first(seq__23870_24688__$1);
var line_24695 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24123_24694,(0),null);
var columns_24696 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24123_24694,(1),null);
var seq__24127_24697 = cljs.core.seq(columns_24696);
var chunk__24128_24698 = null;
var count__24129_24699 = (0);
var i__24130_24700 = (0);
while(true){
if((i__24130_24700 < count__24129_24699)){
var vec__24187_24701 = chunk__24128_24698.cljs$core$IIndexed$_nth$arity$2(null,i__24130_24700);
var column_24702 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24187_24701,(0),null);
var column_info_24703 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24187_24701,(1),null);
var seq__24192_24704 = cljs.core.seq(column_info_24703);
var chunk__24193_24705 = null;
var count__24194_24706 = (0);
var i__24195_24707 = (0);
while(true){
if((i__24195_24707 < count__24194_24706)){
var map__24203_24708 = chunk__24193_24705.cljs$core$IIndexed$_nth$arity$2(null,i__24195_24707);
var map__24203_24709__$1 = cljs.core.__destructure_map(map__24203_24708);
var gline_24710 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24203_24709__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24711 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24203_24709__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24712 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24203_24709__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24710], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24192_24704,chunk__24193_24705,count__24194_24706,i__24195_24707,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24203_24708,map__24203_24709__$1,gline_24710,gcol_24711,name_24712,vec__24187_24701,column_24702,column_info_24703,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24711], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24695,new cljs.core.Keyword(null,"col","col",-1959363084),column_24702,new cljs.core.Keyword(null,"name","name",1843675177),name_24712], null));
});})(seq__24192_24704,chunk__24193_24705,count__24194_24706,i__24195_24707,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24203_24708,map__24203_24709__$1,gline_24710,gcol_24711,name_24712,vec__24187_24701,column_24702,column_info_24703,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted))
,cljs.core.sorted_map()));


var G__24717 = seq__24192_24704;
var G__24718 = chunk__24193_24705;
var G__24719 = count__24194_24706;
var G__24720 = (i__24195_24707 + (1));
seq__24192_24704 = G__24717;
chunk__24193_24705 = G__24718;
count__24194_24706 = G__24719;
i__24195_24707 = G__24720;
continue;
} else {
var temp__5825__auto___24721__$1 = cljs.core.seq(seq__24192_24704);
if(temp__5825__auto___24721__$1){
var seq__24192_24722__$1 = temp__5825__auto___24721__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24192_24722__$1)){
var c__5694__auto___24723 = cljs.core.chunk_first(seq__24192_24722__$1);
var G__24724 = cljs.core.chunk_rest(seq__24192_24722__$1);
var G__24726 = c__5694__auto___24723;
var G__24727 = cljs.core.count(c__5694__auto___24723);
var G__24728 = (0);
seq__24192_24704 = G__24724;
chunk__24193_24705 = G__24726;
count__24194_24706 = G__24727;
i__24195_24707 = G__24728;
continue;
} else {
var map__24206_24730 = cljs.core.first(seq__24192_24722__$1);
var map__24206_24731__$1 = cljs.core.__destructure_map(map__24206_24730);
var gline_24732 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24206_24731__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24733 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24206_24731__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24734 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24206_24731__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24732], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24192_24704,chunk__24193_24705,count__24194_24706,i__24195_24707,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24206_24730,map__24206_24731__$1,gline_24732,gcol_24733,name_24734,seq__24192_24722__$1,temp__5825__auto___24721__$1,vec__24187_24701,column_24702,column_info_24703,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24733], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24695,new cljs.core.Keyword(null,"col","col",-1959363084),column_24702,new cljs.core.Keyword(null,"name","name",1843675177),name_24734], null));
});})(seq__24192_24704,chunk__24193_24705,count__24194_24706,i__24195_24707,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24206_24730,map__24206_24731__$1,gline_24732,gcol_24733,name_24734,seq__24192_24722__$1,temp__5825__auto___24721__$1,vec__24187_24701,column_24702,column_info_24703,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted))
,cljs.core.sorted_map()));


var G__24736 = cljs.core.next(seq__24192_24722__$1);
var G__24737 = null;
var G__24738 = (0);
var G__24739 = (0);
seq__24192_24704 = G__24736;
chunk__24193_24705 = G__24737;
count__24194_24706 = G__24738;
i__24195_24707 = G__24739;
continue;
}
} else {
}
}
break;
}


var G__24740 = seq__24127_24697;
var G__24741 = chunk__24128_24698;
var G__24742 = count__24129_24699;
var G__24743 = (i__24130_24700 + (1));
seq__24127_24697 = G__24740;
chunk__24128_24698 = G__24741;
count__24129_24699 = G__24742;
i__24130_24700 = G__24743;
continue;
} else {
var temp__5825__auto___24744__$1 = cljs.core.seq(seq__24127_24697);
if(temp__5825__auto___24744__$1){
var seq__24127_24745__$1 = temp__5825__auto___24744__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24127_24745__$1)){
var c__5694__auto___24746 = cljs.core.chunk_first(seq__24127_24745__$1);
var G__24747 = cljs.core.chunk_rest(seq__24127_24745__$1);
var G__24748 = c__5694__auto___24746;
var G__24749 = cljs.core.count(c__5694__auto___24746);
var G__24750 = (0);
seq__24127_24697 = G__24747;
chunk__24128_24698 = G__24748;
count__24129_24699 = G__24749;
i__24130_24700 = G__24750;
continue;
} else {
var vec__24211_24751 = cljs.core.first(seq__24127_24745__$1);
var column_24752 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24211_24751,(0),null);
var column_info_24753 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24211_24751,(1),null);
var seq__24214_24755 = cljs.core.seq(column_info_24753);
var chunk__24215_24756 = null;
var count__24216_24757 = (0);
var i__24217_24758 = (0);
while(true){
if((i__24217_24758 < count__24216_24757)){
var map__24225_24759 = chunk__24215_24756.cljs$core$IIndexed$_nth$arity$2(null,i__24217_24758);
var map__24225_24760__$1 = cljs.core.__destructure_map(map__24225_24759);
var gline_24761 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24225_24760__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24762 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24225_24760__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24763 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24225_24760__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24761], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24214_24755,chunk__24215_24756,count__24216_24757,i__24217_24758,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24225_24759,map__24225_24760__$1,gline_24761,gcol_24762,name_24763,vec__24211_24751,column_24752,column_info_24753,seq__24127_24745__$1,temp__5825__auto___24744__$1,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24762], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24695,new cljs.core.Keyword(null,"col","col",-1959363084),column_24752,new cljs.core.Keyword(null,"name","name",1843675177),name_24763], null));
});})(seq__24214_24755,chunk__24215_24756,count__24216_24757,i__24217_24758,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24225_24759,map__24225_24760__$1,gline_24761,gcol_24762,name_24763,vec__24211_24751,column_24752,column_info_24753,seq__24127_24745__$1,temp__5825__auto___24744__$1,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted))
,cljs.core.sorted_map()));


var G__24766 = seq__24214_24755;
var G__24767 = chunk__24215_24756;
var G__24768 = count__24216_24757;
var G__24769 = (i__24217_24758 + (1));
seq__24214_24755 = G__24766;
chunk__24215_24756 = G__24767;
count__24216_24757 = G__24768;
i__24217_24758 = G__24769;
continue;
} else {
var temp__5825__auto___24770__$2 = cljs.core.seq(seq__24214_24755);
if(temp__5825__auto___24770__$2){
var seq__24214_24771__$1 = temp__5825__auto___24770__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24214_24771__$1)){
var c__5694__auto___24772 = cljs.core.chunk_first(seq__24214_24771__$1);
var G__24773 = cljs.core.chunk_rest(seq__24214_24771__$1);
var G__24774 = c__5694__auto___24772;
var G__24775 = cljs.core.count(c__5694__auto___24772);
var G__24776 = (0);
seq__24214_24755 = G__24773;
chunk__24215_24756 = G__24774;
count__24216_24757 = G__24775;
i__24217_24758 = G__24776;
continue;
} else {
var map__24233_24779 = cljs.core.first(seq__24214_24771__$1);
var map__24233_24780__$1 = cljs.core.__destructure_map(map__24233_24779);
var gline_24781 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24233_24780__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24782 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24233_24780__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24783 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24233_24780__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24781], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__24214_24755,chunk__24215_24756,count__24216_24757,i__24217_24758,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24233_24779,map__24233_24780__$1,gline_24781,gcol_24782,name_24783,seq__24214_24771__$1,temp__5825__auto___24770__$2,vec__24211_24751,column_24752,column_info_24753,seq__24127_24745__$1,temp__5825__auto___24744__$1,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24782], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24695,new cljs.core.Keyword(null,"col","col",-1959363084),column_24752,new cljs.core.Keyword(null,"name","name",1843675177),name_24783], null));
});})(seq__24214_24755,chunk__24215_24756,count__24216_24757,i__24217_24758,seq__24127_24697,chunk__24128_24698,count__24129_24699,i__24130_24700,seq__23870_24580,chunk__23871_24581,count__23872_24582,i__23873_24583,map__24233_24779,map__24233_24780__$1,gline_24781,gcol_24782,name_24783,seq__24214_24771__$1,temp__5825__auto___24770__$2,vec__24211_24751,column_24752,column_info_24753,seq__24127_24745__$1,temp__5825__auto___24744__$1,vec__24123_24694,line_24695,columns_24696,seq__23870_24688__$1,temp__5825__auto___24687,inverted))
,cljs.core.sorted_map()));


var G__24784 = cljs.core.next(seq__24214_24771__$1);
var G__24785 = null;
var G__24786 = (0);
var G__24787 = (0);
seq__24214_24755 = G__24784;
chunk__24215_24756 = G__24785;
count__24216_24757 = G__24786;
i__24217_24758 = G__24787;
continue;
}
} else {
}
}
break;
}


var G__24788 = cljs.core.next(seq__24127_24745__$1);
var G__24789 = null;
var G__24790 = (0);
var G__24791 = (0);
seq__24127_24697 = G__24788;
chunk__24128_24698 = G__24789;
count__24129_24699 = G__24790;
i__24130_24700 = G__24791;
continue;
}
} else {
}
}
break;
}


var G__24792 = cljs.core.next(seq__23870_24688__$1);
var G__24793 = null;
var G__24794 = (0);
var G__24795 = (0);
seq__23870_24580 = G__24792;
chunk__23871_24581 = G__24793;
count__23872_24582 = G__24794;
i__23873_24583 = G__24795;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
