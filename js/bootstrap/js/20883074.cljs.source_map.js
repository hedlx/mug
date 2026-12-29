goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22779){
var vec__22780 = p__22779;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22780,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22780,(1),null);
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
var vec__22791 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22791,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22791,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22791,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22791,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22791,(4),null);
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
var vec__22809 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22809,(4),null);
var vec__22812 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22812,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22812,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22812,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22812,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22812,(4),null);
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
var map__22819 = segmap;
var map__22819__$1 = cljs.core.__destructure_map(map__22819);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22819__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22819__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22819__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22819__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22819__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22826 = arguments.length;
switch (G__22826) {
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
var vec__22830 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23934 = cljs.core.next(segs__$1);
var G__23935 = nrelseg;
var G__23936 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23934;
relseg__$1 = G__23935;
result__$1 = G__23936;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22830,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22830,(1),null);
var G__23937 = (gline + (1));
var G__23939 = cljs.core.next(lines__$1);
var G__23940 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23941 = result__$1;
gline = G__23937;
lines__$1 = G__23939;
relseg = G__23940;
result = G__23941;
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
var map__22847 = segmap;
var map__22847__$1 = cljs.core.__destructure_map(map__22847);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22847__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22847__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22847__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22847__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22847__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22845_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22845_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22853 = arguments.length;
switch (G__22853) {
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
var G__23951 = cljs.core.next(segs__$1);
var G__23952 = nrelseg;
var G__23953 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23951;
relseg__$1 = G__23952;
result__$1 = G__23953;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22867,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22867,(1),null);
var G__23954 = (gline + (1));
var G__23955 = cljs.core.next(lines__$1);
var G__23956 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23957 = result__$1;
gline = G__23954;
lines__$1 = G__23955;
relseg = G__23956;
result = G__23957;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22886){
var vec__22887 = p__22886;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22890){
var vec__22891 = p__22890;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22891,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22891,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22891,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22891,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22891,(4),null);
var seg = vec__22891;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22895){
var vec__22896 = p__22895;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22896,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22896,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22896,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22896,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22896,(4),null);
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
var seq__22930 = cljs.core.seq(infos);
var chunk__22931 = null;
var count__22932 = (0);
var i__22933 = (0);
while(true){
if((i__22933 < count__22932)){
var info = chunk__22931.cljs$core$IIndexed$_nth$arity$2(null,i__22933);
var segv_23962 = info__GT_segv(info,source_idx,line,col);
var gline_23963 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23964 = cljs.core.count(cljs.core.deref(lines));
if((gline_23963 > (lc_23964 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22930,chunk__22931,count__22932,i__22933,segv_23962,gline_23963,lc_23964,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23963 - (lc_23964 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23962], null));
});})(seq__22930,chunk__22931,count__22932,i__22933,segv_23962,gline_23963,lc_23964,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22930,chunk__22931,count__22932,i__22933,segv_23962,gline_23963,lc_23964,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23963], null),cljs.core.conj,segv_23962);
});})(seq__22930,chunk__22931,count__22932,i__22933,segv_23962,gline_23963,lc_23964,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23966 = seq__22930;
var G__23967 = chunk__22931;
var G__23968 = count__22932;
var G__23969 = (i__22933 + (1));
seq__22930 = G__23966;
chunk__22931 = G__23967;
count__22932 = G__23968;
i__22933 = G__23969;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22930);
if(temp__5825__auto__){
var seq__22930__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22930__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22930__$1);
var G__23970 = cljs.core.chunk_rest(seq__22930__$1);
var G__23971 = c__5694__auto__;
var G__23972 = cljs.core.count(c__5694__auto__);
var G__23973 = (0);
seq__22930 = G__23970;
chunk__22931 = G__23971;
count__22932 = G__23972;
i__22933 = G__23973;
continue;
} else {
var info = cljs.core.first(seq__22930__$1);
var segv_23974 = info__GT_segv(info,source_idx,line,col);
var gline_23975 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23976 = cljs.core.count(cljs.core.deref(lines));
if((gline_23975 > (lc_23976 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22930,chunk__22931,count__22932,i__22933,segv_23974,gline_23975,lc_23976,info,seq__22930__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23975 - (lc_23976 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23974], null));
});})(seq__22930,chunk__22931,count__22932,i__22933,segv_23974,gline_23975,lc_23976,info,seq__22930__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22930,chunk__22931,count__22932,i__22933,segv_23974,gline_23975,lc_23976,info,seq__22930__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23975], null),cljs.core.conj,segv_23974);
});})(seq__22930,chunk__22931,count__22932,i__22933,segv_23974,gline_23975,lc_23976,info,seq__22930__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23977 = cljs.core.next(seq__22930__$1);
var G__23978 = null;
var G__23979 = (0);
var G__23980 = (0);
seq__22930 = G__23977;
chunk__22931 = G__23978;
count__22932 = G__23979;
i__22933 = G__23980;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__22961_23981 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__22962_23982 = null;
var count__22963_23983 = (0);
var i__22964_23984 = (0);
while(true){
if((i__22964_23984 < count__22963_23983)){
var vec__23246_23985 = chunk__22962_23982.cljs$core$IIndexed$_nth$arity$2(null,i__22964_23984);
var source_idx_23986 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23246_23985,(0),null);
var vec__23249_23987 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23246_23985,(1),null);
var __23988 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23249_23987,(0),null);
var lines_23989__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23249_23987,(1),null);
var seq__23253_23997 = cljs.core.seq(lines_23989__$1);
var chunk__23254_23998 = null;
var count__23255_23999 = (0);
var i__23256_24000 = (0);
while(true){
if((i__23256_24000 < count__23255_23999)){
var vec__23312_24001 = chunk__23254_23998.cljs$core$IIndexed$_nth$arity$2(null,i__23256_24000);
var line_24002 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23312_24001,(0),null);
var cols_24003 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23312_24001,(1),null);
var seq__23315_24004 = cljs.core.seq(cols_24003);
var chunk__23316_24005 = null;
var count__23317_24006 = (0);
var i__23318_24007 = (0);
while(true){
if((i__23318_24007 < count__23317_24006)){
var vec__23328_24008 = chunk__23316_24005.cljs$core$IIndexed$_nth$arity$2(null,i__23318_24007);
var col_24009 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23328_24008,(0),null);
var infos_24010 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23328_24008,(1),null);
encode_cols(infos_24010,source_idx_23986,line_24002,col_24009);


var G__24011 = seq__23315_24004;
var G__24012 = chunk__23316_24005;
var G__24013 = count__23317_24006;
var G__24014 = (i__23318_24007 + (1));
seq__23315_24004 = G__24011;
chunk__23316_24005 = G__24012;
count__23317_24006 = G__24013;
i__23318_24007 = G__24014;
continue;
} else {
var temp__5825__auto___24015 = cljs.core.seq(seq__23315_24004);
if(temp__5825__auto___24015){
var seq__23315_24016__$1 = temp__5825__auto___24015;
if(cljs.core.chunked_seq_QMARK_(seq__23315_24016__$1)){
var c__5694__auto___24017 = cljs.core.chunk_first(seq__23315_24016__$1);
var G__24018 = cljs.core.chunk_rest(seq__23315_24016__$1);
var G__24019 = c__5694__auto___24017;
var G__24020 = cljs.core.count(c__5694__auto___24017);
var G__24021 = (0);
seq__23315_24004 = G__24018;
chunk__23316_24005 = G__24019;
count__23317_24006 = G__24020;
i__23318_24007 = G__24021;
continue;
} else {
var vec__23331_24022 = cljs.core.first(seq__23315_24016__$1);
var col_24023 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331_24022,(0),null);
var infos_24024 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23331_24022,(1),null);
encode_cols(infos_24024,source_idx_23986,line_24002,col_24023);


var G__24025 = cljs.core.next(seq__23315_24016__$1);
var G__24026 = null;
var G__24027 = (0);
var G__24028 = (0);
seq__23315_24004 = G__24025;
chunk__23316_24005 = G__24026;
count__23317_24006 = G__24027;
i__23318_24007 = G__24028;
continue;
}
} else {
}
}
break;
}


var G__24029 = seq__23253_23997;
var G__24030 = chunk__23254_23998;
var G__24031 = count__23255_23999;
var G__24032 = (i__23256_24000 + (1));
seq__23253_23997 = G__24029;
chunk__23254_23998 = G__24030;
count__23255_23999 = G__24031;
i__23256_24000 = G__24032;
continue;
} else {
var temp__5825__auto___24033 = cljs.core.seq(seq__23253_23997);
if(temp__5825__auto___24033){
var seq__23253_24034__$1 = temp__5825__auto___24033;
if(cljs.core.chunked_seq_QMARK_(seq__23253_24034__$1)){
var c__5694__auto___24035 = cljs.core.chunk_first(seq__23253_24034__$1);
var G__24036 = cljs.core.chunk_rest(seq__23253_24034__$1);
var G__24037 = c__5694__auto___24035;
var G__24038 = cljs.core.count(c__5694__auto___24035);
var G__24039 = (0);
seq__23253_23997 = G__24036;
chunk__23254_23998 = G__24037;
count__23255_23999 = G__24038;
i__23256_24000 = G__24039;
continue;
} else {
var vec__23334_24040 = cljs.core.first(seq__23253_24034__$1);
var line_24041 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23334_24040,(0),null);
var cols_24042 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23334_24040,(1),null);
var seq__23337_24043 = cljs.core.seq(cols_24042);
var chunk__23338_24044 = null;
var count__23339_24045 = (0);
var i__23340_24046 = (0);
while(true){
if((i__23340_24046 < count__23339_24045)){
var vec__23347_24047 = chunk__23338_24044.cljs$core$IIndexed$_nth$arity$2(null,i__23340_24046);
var col_24048 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23347_24047,(0),null);
var infos_24049 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23347_24047,(1),null);
encode_cols(infos_24049,source_idx_23986,line_24041,col_24048);


var G__24050 = seq__23337_24043;
var G__24051 = chunk__23338_24044;
var G__24052 = count__23339_24045;
var G__24053 = (i__23340_24046 + (1));
seq__23337_24043 = G__24050;
chunk__23338_24044 = G__24051;
count__23339_24045 = G__24052;
i__23340_24046 = G__24053;
continue;
} else {
var temp__5825__auto___24054__$1 = cljs.core.seq(seq__23337_24043);
if(temp__5825__auto___24054__$1){
var seq__23337_24055__$1 = temp__5825__auto___24054__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23337_24055__$1)){
var c__5694__auto___24056 = cljs.core.chunk_first(seq__23337_24055__$1);
var G__24057 = cljs.core.chunk_rest(seq__23337_24055__$1);
var G__24058 = c__5694__auto___24056;
var G__24059 = cljs.core.count(c__5694__auto___24056);
var G__24060 = (0);
seq__23337_24043 = G__24057;
chunk__23338_24044 = G__24058;
count__23339_24045 = G__24059;
i__23340_24046 = G__24060;
continue;
} else {
var vec__23350_24063 = cljs.core.first(seq__23337_24055__$1);
var col_24064 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23350_24063,(0),null);
var infos_24065 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23350_24063,(1),null);
encode_cols(infos_24065,source_idx_23986,line_24041,col_24064);


var G__24068 = cljs.core.next(seq__23337_24055__$1);
var G__24069 = null;
var G__24070 = (0);
var G__24071 = (0);
seq__23337_24043 = G__24068;
chunk__23338_24044 = G__24069;
count__23339_24045 = G__24070;
i__23340_24046 = G__24071;
continue;
}
} else {
}
}
break;
}


var G__24072 = cljs.core.next(seq__23253_24034__$1);
var G__24073 = null;
var G__24074 = (0);
var G__24075 = (0);
seq__23253_23997 = G__24072;
chunk__23254_23998 = G__24073;
count__23255_23999 = G__24074;
i__23256_24000 = G__24075;
continue;
}
} else {
}
}
break;
}


var G__24076 = seq__22961_23981;
var G__24077 = chunk__22962_23982;
var G__24078 = count__22963_23983;
var G__24079 = (i__22964_23984 + (1));
seq__22961_23981 = G__24076;
chunk__22962_23982 = G__24077;
count__22963_23983 = G__24078;
i__22964_23984 = G__24079;
continue;
} else {
var temp__5825__auto___24082 = cljs.core.seq(seq__22961_23981);
if(temp__5825__auto___24082){
var seq__22961_24083__$1 = temp__5825__auto___24082;
if(cljs.core.chunked_seq_QMARK_(seq__22961_24083__$1)){
var c__5694__auto___24084 = cljs.core.chunk_first(seq__22961_24083__$1);
var G__24085 = cljs.core.chunk_rest(seq__22961_24083__$1);
var G__24086 = c__5694__auto___24084;
var G__24087 = cljs.core.count(c__5694__auto___24084);
var G__24088 = (0);
seq__22961_23981 = G__24085;
chunk__22962_23982 = G__24086;
count__22963_23983 = G__24087;
i__22964_23984 = G__24088;
continue;
} else {
var vec__23354_24089 = cljs.core.first(seq__22961_24083__$1);
var source_idx_24090 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23354_24089,(0),null);
var vec__23357_24091 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23354_24089,(1),null);
var __24092 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23357_24091,(0),null);
var lines_24093__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23357_24091,(1),null);
var seq__23360_24094 = cljs.core.seq(lines_24093__$1);
var chunk__23361_24095 = null;
var count__23362_24096 = (0);
var i__23363_24097 = (0);
while(true){
if((i__23363_24097 < count__23362_24096)){
var vec__23403_24098 = chunk__23361_24095.cljs$core$IIndexed$_nth$arity$2(null,i__23363_24097);
var line_24099 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403_24098,(0),null);
var cols_24100 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23403_24098,(1),null);
var seq__23407_24101 = cljs.core.seq(cols_24100);
var chunk__23408_24102 = null;
var count__23409_24103 = (0);
var i__23410_24104 = (0);
while(true){
if((i__23410_24104 < count__23409_24103)){
var vec__23417_24105 = chunk__23408_24102.cljs$core$IIndexed$_nth$arity$2(null,i__23410_24104);
var col_24106 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417_24105,(0),null);
var infos_24107 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417_24105,(1),null);
encode_cols(infos_24107,source_idx_24090,line_24099,col_24106);


var G__24108 = seq__23407_24101;
var G__24109 = chunk__23408_24102;
var G__24110 = count__23409_24103;
var G__24111 = (i__23410_24104 + (1));
seq__23407_24101 = G__24108;
chunk__23408_24102 = G__24109;
count__23409_24103 = G__24110;
i__23410_24104 = G__24111;
continue;
} else {
var temp__5825__auto___24112__$1 = cljs.core.seq(seq__23407_24101);
if(temp__5825__auto___24112__$1){
var seq__23407_24113__$1 = temp__5825__auto___24112__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23407_24113__$1)){
var c__5694__auto___24114 = cljs.core.chunk_first(seq__23407_24113__$1);
var G__24115 = cljs.core.chunk_rest(seq__23407_24113__$1);
var G__24116 = c__5694__auto___24114;
var G__24117 = cljs.core.count(c__5694__auto___24114);
var G__24118 = (0);
seq__23407_24101 = G__24115;
chunk__23408_24102 = G__24116;
count__23409_24103 = G__24117;
i__23410_24104 = G__24118;
continue;
} else {
var vec__23420_24119 = cljs.core.first(seq__23407_24113__$1);
var col_24120 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23420_24119,(0),null);
var infos_24121 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23420_24119,(1),null);
encode_cols(infos_24121,source_idx_24090,line_24099,col_24120);


var G__24122 = cljs.core.next(seq__23407_24113__$1);
var G__24123 = null;
var G__24124 = (0);
var G__24125 = (0);
seq__23407_24101 = G__24122;
chunk__23408_24102 = G__24123;
count__23409_24103 = G__24124;
i__23410_24104 = G__24125;
continue;
}
} else {
}
}
break;
}


var G__24126 = seq__23360_24094;
var G__24127 = chunk__23361_24095;
var G__24128 = count__23362_24096;
var G__24129 = (i__23363_24097 + (1));
seq__23360_24094 = G__24126;
chunk__23361_24095 = G__24127;
count__23362_24096 = G__24128;
i__23363_24097 = G__24129;
continue;
} else {
var temp__5825__auto___24130__$1 = cljs.core.seq(seq__23360_24094);
if(temp__5825__auto___24130__$1){
var seq__23360_24131__$1 = temp__5825__auto___24130__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23360_24131__$1)){
var c__5694__auto___24132 = cljs.core.chunk_first(seq__23360_24131__$1);
var G__24133 = cljs.core.chunk_rest(seq__23360_24131__$1);
var G__24134 = c__5694__auto___24132;
var G__24135 = cljs.core.count(c__5694__auto___24132);
var G__24136 = (0);
seq__23360_24094 = G__24133;
chunk__23361_24095 = G__24134;
count__23362_24096 = G__24135;
i__23363_24097 = G__24136;
continue;
} else {
var vec__23424_24137 = cljs.core.first(seq__23360_24131__$1);
var line_24138 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23424_24137,(0),null);
var cols_24139 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23424_24137,(1),null);
var seq__23428_24140 = cljs.core.seq(cols_24139);
var chunk__23429_24141 = null;
var count__23430_24142 = (0);
var i__23431_24143 = (0);
while(true){
if((i__23431_24143 < count__23430_24142)){
var vec__23438_24146 = chunk__23429_24141.cljs$core$IIndexed$_nth$arity$2(null,i__23431_24143);
var col_24147 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23438_24146,(0),null);
var infos_24148 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23438_24146,(1),null);
encode_cols(infos_24148,source_idx_24090,line_24138,col_24147);


var G__24149 = seq__23428_24140;
var G__24150 = chunk__23429_24141;
var G__24151 = count__23430_24142;
var G__24152 = (i__23431_24143 + (1));
seq__23428_24140 = G__24149;
chunk__23429_24141 = G__24150;
count__23430_24142 = G__24151;
i__23431_24143 = G__24152;
continue;
} else {
var temp__5825__auto___24153__$2 = cljs.core.seq(seq__23428_24140);
if(temp__5825__auto___24153__$2){
var seq__23428_24154__$1 = temp__5825__auto___24153__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23428_24154__$1)){
var c__5694__auto___24155 = cljs.core.chunk_first(seq__23428_24154__$1);
var G__24156 = cljs.core.chunk_rest(seq__23428_24154__$1);
var G__24157 = c__5694__auto___24155;
var G__24158 = cljs.core.count(c__5694__auto___24155);
var G__24159 = (0);
seq__23428_24140 = G__24156;
chunk__23429_24141 = G__24157;
count__23430_24142 = G__24158;
i__23431_24143 = G__24159;
continue;
} else {
var vec__23442_24160 = cljs.core.first(seq__23428_24154__$1);
var col_24161 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23442_24160,(0),null);
var infos_24162 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23442_24160,(1),null);
encode_cols(infos_24162,source_idx_24090,line_24138,col_24161);


var G__24163 = cljs.core.next(seq__23428_24154__$1);
var G__24164 = null;
var G__24165 = (0);
var G__24166 = (0);
seq__23428_24140 = G__24163;
chunk__23429_24141 = G__24164;
count__23430_24142 = G__24165;
i__23431_24143 = G__24166;
continue;
}
} else {
}
}
break;
}


var G__24167 = cljs.core.next(seq__23360_24131__$1);
var G__24168 = null;
var G__24169 = (0);
var G__24170 = (0);
seq__23360_24094 = G__24167;
chunk__23361_24095 = G__24168;
count__23362_24096 = G__24169;
i__23363_24097 = G__24170;
continue;
}
} else {
}
}
break;
}


var G__24171 = cljs.core.next(seq__22961_24083__$1);
var G__24172 = null;
var G__24173 = (0);
var G__24174 = (0);
seq__22961_23981 = G__24171;
chunk__22962_23982 = G__24172;
count__22963_23983 = G__24173;
i__22964_23984 = G__24174;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23445 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22903_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22903_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22904_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22904_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22905_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22905_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23446 = G__23445;
cljs.source_map.goog$module$goog$object.set(G__23446,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23446;
} else {
return G__23445;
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
var vec__23447 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23447,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23447,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23450 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23450,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23450,(1),null);
var G__24179 = cljs.core.next(col_map_seq);
var G__24180 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23450,col,infos,vec__23447,line,col_map){
return (function (v,p__23453){
var map__23454 = p__23453;
var map__23454__$1 = cljs.core.__destructure_map(map__23454);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23454__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23454__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23450,col,infos,vec__23447,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24179;
new_cols = G__24180;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24181 = cljs.core.next(line_map_seq);
var G__24182 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24181;
new_lines = G__24182;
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
var seq__23467_24183 = cljs.core.seq(reverse_map);
var chunk__23468_24184 = null;
var count__23469_24185 = (0);
var i__23470_24186 = (0);
while(true){
if((i__23470_24186 < count__23469_24185)){
var vec__23632_24195 = chunk__23468_24184.cljs$core$IIndexed$_nth$arity$2(null,i__23470_24186);
var line_24196 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23632_24195,(0),null);
var columns_24197 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23632_24195,(1),null);
var seq__23635_24198 = cljs.core.seq(columns_24197);
var chunk__23636_24199 = null;
var count__23637_24200 = (0);
var i__23638_24201 = (0);
while(true){
if((i__23638_24201 < count__23637_24200)){
var vec__23682_24202 = chunk__23636_24199.cljs$core$IIndexed$_nth$arity$2(null,i__23638_24201);
var column_24203 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23682_24202,(0),null);
var column_info_24204 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23682_24202,(1),null);
var seq__23685_24205 = cljs.core.seq(column_info_24204);
var chunk__23686_24206 = null;
var count__23687_24207 = (0);
var i__23688_24208 = (0);
while(true){
if((i__23688_24208 < count__23687_24207)){
var map__23694_24209 = chunk__23686_24206.cljs$core$IIndexed$_nth$arity$2(null,i__23688_24208);
var map__23694_24210__$1 = cljs.core.__destructure_map(map__23694_24209);
var gline_24211 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23694_24210__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24212 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23694_24210__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24213 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23694_24210__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24211], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23685_24205,chunk__23686_24206,count__23687_24207,i__23688_24208,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23694_24209,map__23694_24210__$1,gline_24211,gcol_24212,name_24213,vec__23682_24202,column_24203,column_info_24204,vec__23632_24195,line_24196,columns_24197,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24212], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24196,new cljs.core.Keyword(null,"col","col",-1959363084),column_24203,new cljs.core.Keyword(null,"name","name",1843675177),name_24213], null));
});})(seq__23685_24205,chunk__23686_24206,count__23687_24207,i__23688_24208,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23694_24209,map__23694_24210__$1,gline_24211,gcol_24212,name_24213,vec__23682_24202,column_24203,column_info_24204,vec__23632_24195,line_24196,columns_24197,inverted))
,cljs.core.sorted_map()));


var G__24216 = seq__23685_24205;
var G__24217 = chunk__23686_24206;
var G__24218 = count__23687_24207;
var G__24219 = (i__23688_24208 + (1));
seq__23685_24205 = G__24216;
chunk__23686_24206 = G__24217;
count__23687_24207 = G__24218;
i__23688_24208 = G__24219;
continue;
} else {
var temp__5825__auto___24220 = cljs.core.seq(seq__23685_24205);
if(temp__5825__auto___24220){
var seq__23685_24221__$1 = temp__5825__auto___24220;
if(cljs.core.chunked_seq_QMARK_(seq__23685_24221__$1)){
var c__5694__auto___24222 = cljs.core.chunk_first(seq__23685_24221__$1);
var G__24223 = cljs.core.chunk_rest(seq__23685_24221__$1);
var G__24224 = c__5694__auto___24222;
var G__24225 = cljs.core.count(c__5694__auto___24222);
var G__24226 = (0);
seq__23685_24205 = G__24223;
chunk__23686_24206 = G__24224;
count__23687_24207 = G__24225;
i__23688_24208 = G__24226;
continue;
} else {
var map__23703_24227 = cljs.core.first(seq__23685_24221__$1);
var map__23703_24228__$1 = cljs.core.__destructure_map(map__23703_24227);
var gline_24229 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23703_24228__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23703_24228__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24231 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23703_24228__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24229], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23685_24205,chunk__23686_24206,count__23687_24207,i__23688_24208,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23703_24227,map__23703_24228__$1,gline_24229,gcol_24230,name_24231,seq__23685_24221__$1,temp__5825__auto___24220,vec__23682_24202,column_24203,column_info_24204,vec__23632_24195,line_24196,columns_24197,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24230], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24196,new cljs.core.Keyword(null,"col","col",-1959363084),column_24203,new cljs.core.Keyword(null,"name","name",1843675177),name_24231], null));
});})(seq__23685_24205,chunk__23686_24206,count__23687_24207,i__23688_24208,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23703_24227,map__23703_24228__$1,gline_24229,gcol_24230,name_24231,seq__23685_24221__$1,temp__5825__auto___24220,vec__23682_24202,column_24203,column_info_24204,vec__23632_24195,line_24196,columns_24197,inverted))
,cljs.core.sorted_map()));


var G__24235 = cljs.core.next(seq__23685_24221__$1);
var G__24236 = null;
var G__24237 = (0);
var G__24238 = (0);
seq__23685_24205 = G__24235;
chunk__23686_24206 = G__24236;
count__23687_24207 = G__24237;
i__23688_24208 = G__24238;
continue;
}
} else {
}
}
break;
}


var G__24239 = seq__23635_24198;
var G__24240 = chunk__23636_24199;
var G__24241 = count__23637_24200;
var G__24242 = (i__23638_24201 + (1));
seq__23635_24198 = G__24239;
chunk__23636_24199 = G__24240;
count__23637_24200 = G__24241;
i__23638_24201 = G__24242;
continue;
} else {
var temp__5825__auto___24243 = cljs.core.seq(seq__23635_24198);
if(temp__5825__auto___24243){
var seq__23635_24244__$1 = temp__5825__auto___24243;
if(cljs.core.chunked_seq_QMARK_(seq__23635_24244__$1)){
var c__5694__auto___24245 = cljs.core.chunk_first(seq__23635_24244__$1);
var G__24246 = cljs.core.chunk_rest(seq__23635_24244__$1);
var G__24247 = c__5694__auto___24245;
var G__24248 = cljs.core.count(c__5694__auto___24245);
var G__24249 = (0);
seq__23635_24198 = G__24246;
chunk__23636_24199 = G__24247;
count__23637_24200 = G__24248;
i__23638_24201 = G__24249;
continue;
} else {
var vec__23705_24250 = cljs.core.first(seq__23635_24244__$1);
var column_24251 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23705_24250,(0),null);
var column_info_24252 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23705_24250,(1),null);
var seq__23708_24253 = cljs.core.seq(column_info_24252);
var chunk__23709_24254 = null;
var count__23710_24255 = (0);
var i__23711_24256 = (0);
while(true){
if((i__23711_24256 < count__23710_24255)){
var map__23732_24257 = chunk__23709_24254.cljs$core$IIndexed$_nth$arity$2(null,i__23711_24256);
var map__23732_24258__$1 = cljs.core.__destructure_map(map__23732_24257);
var gline_24259 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23732_24258__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24260 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23732_24258__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24261 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23732_24258__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24259], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23708_24253,chunk__23709_24254,count__23710_24255,i__23711_24256,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23732_24257,map__23732_24258__$1,gline_24259,gcol_24260,name_24261,vec__23705_24250,column_24251,column_info_24252,seq__23635_24244__$1,temp__5825__auto___24243,vec__23632_24195,line_24196,columns_24197,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24260], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24196,new cljs.core.Keyword(null,"col","col",-1959363084),column_24251,new cljs.core.Keyword(null,"name","name",1843675177),name_24261], null));
});})(seq__23708_24253,chunk__23709_24254,count__23710_24255,i__23711_24256,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23732_24257,map__23732_24258__$1,gline_24259,gcol_24260,name_24261,vec__23705_24250,column_24251,column_info_24252,seq__23635_24244__$1,temp__5825__auto___24243,vec__23632_24195,line_24196,columns_24197,inverted))
,cljs.core.sorted_map()));


var G__24262 = seq__23708_24253;
var G__24263 = chunk__23709_24254;
var G__24264 = count__23710_24255;
var G__24265 = (i__23711_24256 + (1));
seq__23708_24253 = G__24262;
chunk__23709_24254 = G__24263;
count__23710_24255 = G__24264;
i__23711_24256 = G__24265;
continue;
} else {
var temp__5825__auto___24266__$1 = cljs.core.seq(seq__23708_24253);
if(temp__5825__auto___24266__$1){
var seq__23708_24267__$1 = temp__5825__auto___24266__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23708_24267__$1)){
var c__5694__auto___24268 = cljs.core.chunk_first(seq__23708_24267__$1);
var G__24269 = cljs.core.chunk_rest(seq__23708_24267__$1);
var G__24270 = c__5694__auto___24268;
var G__24271 = cljs.core.count(c__5694__auto___24268);
var G__24272 = (0);
seq__23708_24253 = G__24269;
chunk__23709_24254 = G__24270;
count__23710_24255 = G__24271;
i__23711_24256 = G__24272;
continue;
} else {
var map__23737_24273 = cljs.core.first(seq__23708_24267__$1);
var map__23737_24274__$1 = cljs.core.__destructure_map(map__23737_24273);
var gline_24275 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23737_24274__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24276 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23737_24274__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24277 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23737_24274__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24275], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23708_24253,chunk__23709_24254,count__23710_24255,i__23711_24256,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23737_24273,map__23737_24274__$1,gline_24275,gcol_24276,name_24277,seq__23708_24267__$1,temp__5825__auto___24266__$1,vec__23705_24250,column_24251,column_info_24252,seq__23635_24244__$1,temp__5825__auto___24243,vec__23632_24195,line_24196,columns_24197,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24276], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24196,new cljs.core.Keyword(null,"col","col",-1959363084),column_24251,new cljs.core.Keyword(null,"name","name",1843675177),name_24277], null));
});})(seq__23708_24253,chunk__23709_24254,count__23710_24255,i__23711_24256,seq__23635_24198,chunk__23636_24199,count__23637_24200,i__23638_24201,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23737_24273,map__23737_24274__$1,gline_24275,gcol_24276,name_24277,seq__23708_24267__$1,temp__5825__auto___24266__$1,vec__23705_24250,column_24251,column_info_24252,seq__23635_24244__$1,temp__5825__auto___24243,vec__23632_24195,line_24196,columns_24197,inverted))
,cljs.core.sorted_map()));


var G__24280 = cljs.core.next(seq__23708_24267__$1);
var G__24281 = null;
var G__24282 = (0);
var G__24283 = (0);
seq__23708_24253 = G__24280;
chunk__23709_24254 = G__24281;
count__23710_24255 = G__24282;
i__23711_24256 = G__24283;
continue;
}
} else {
}
}
break;
}


var G__24284 = cljs.core.next(seq__23635_24244__$1);
var G__24285 = null;
var G__24286 = (0);
var G__24287 = (0);
seq__23635_24198 = G__24284;
chunk__23636_24199 = G__24285;
count__23637_24200 = G__24286;
i__23638_24201 = G__24287;
continue;
}
} else {
}
}
break;
}


var G__24288 = seq__23467_24183;
var G__24289 = chunk__23468_24184;
var G__24290 = count__23469_24185;
var G__24291 = (i__23470_24186 + (1));
seq__23467_24183 = G__24288;
chunk__23468_24184 = G__24289;
count__23469_24185 = G__24290;
i__23470_24186 = G__24291;
continue;
} else {
var temp__5825__auto___24292 = cljs.core.seq(seq__23467_24183);
if(temp__5825__auto___24292){
var seq__23467_24293__$1 = temp__5825__auto___24292;
if(cljs.core.chunked_seq_QMARK_(seq__23467_24293__$1)){
var c__5694__auto___24294 = cljs.core.chunk_first(seq__23467_24293__$1);
var G__24295 = cljs.core.chunk_rest(seq__23467_24293__$1);
var G__24296 = c__5694__auto___24294;
var G__24297 = cljs.core.count(c__5694__auto___24294);
var G__24298 = (0);
seq__23467_24183 = G__24295;
chunk__23468_24184 = G__24296;
count__23469_24185 = G__24297;
i__23470_24186 = G__24298;
continue;
} else {
var vec__23750_24299 = cljs.core.first(seq__23467_24293__$1);
var line_24300 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23750_24299,(0),null);
var columns_24301 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23750_24299,(1),null);
var seq__23753_24302 = cljs.core.seq(columns_24301);
var chunk__23754_24303 = null;
var count__23755_24304 = (0);
var i__23756_24305 = (0);
while(true){
if((i__23756_24305 < count__23755_24304)){
var vec__23805_24306 = chunk__23754_24303.cljs$core$IIndexed$_nth$arity$2(null,i__23756_24305);
var column_24307 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23805_24306,(0),null);
var column_info_24308 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23805_24306,(1),null);
var seq__23808_24309 = cljs.core.seq(column_info_24308);
var chunk__23809_24310 = null;
var count__23810_24311 = (0);
var i__23811_24312 = (0);
while(true){
if((i__23811_24312 < count__23810_24311)){
var map__23827_24313 = chunk__23809_24310.cljs$core$IIndexed$_nth$arity$2(null,i__23811_24312);
var map__23827_24314__$1 = cljs.core.__destructure_map(map__23827_24313);
var gline_24315 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23827_24314__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24316 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23827_24314__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24317 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23827_24314__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24315], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23808_24309,chunk__23809_24310,count__23810_24311,i__23811_24312,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23827_24313,map__23827_24314__$1,gline_24315,gcol_24316,name_24317,vec__23805_24306,column_24307,column_info_24308,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24316], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24300,new cljs.core.Keyword(null,"col","col",-1959363084),column_24307,new cljs.core.Keyword(null,"name","name",1843675177),name_24317], null));
});})(seq__23808_24309,chunk__23809_24310,count__23810_24311,i__23811_24312,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23827_24313,map__23827_24314__$1,gline_24315,gcol_24316,name_24317,vec__23805_24306,column_24307,column_info_24308,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted))
,cljs.core.sorted_map()));


var G__24318 = seq__23808_24309;
var G__24319 = chunk__23809_24310;
var G__24320 = count__23810_24311;
var G__24321 = (i__23811_24312 + (1));
seq__23808_24309 = G__24318;
chunk__23809_24310 = G__24319;
count__23810_24311 = G__24320;
i__23811_24312 = G__24321;
continue;
} else {
var temp__5825__auto___24322__$1 = cljs.core.seq(seq__23808_24309);
if(temp__5825__auto___24322__$1){
var seq__23808_24323__$1 = temp__5825__auto___24322__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23808_24323__$1)){
var c__5694__auto___24324 = cljs.core.chunk_first(seq__23808_24323__$1);
var G__24325 = cljs.core.chunk_rest(seq__23808_24323__$1);
var G__24326 = c__5694__auto___24324;
var G__24327 = cljs.core.count(c__5694__auto___24324);
var G__24328 = (0);
seq__23808_24309 = G__24325;
chunk__23809_24310 = G__24326;
count__23810_24311 = G__24327;
i__23811_24312 = G__24328;
continue;
} else {
var map__23836_24329 = cljs.core.first(seq__23808_24323__$1);
var map__23836_24330__$1 = cljs.core.__destructure_map(map__23836_24329);
var gline_24331 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23836_24330__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24332 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23836_24330__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24333 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23836_24330__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24331], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23808_24309,chunk__23809_24310,count__23810_24311,i__23811_24312,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23836_24329,map__23836_24330__$1,gline_24331,gcol_24332,name_24333,seq__23808_24323__$1,temp__5825__auto___24322__$1,vec__23805_24306,column_24307,column_info_24308,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24332], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24300,new cljs.core.Keyword(null,"col","col",-1959363084),column_24307,new cljs.core.Keyword(null,"name","name",1843675177),name_24333], null));
});})(seq__23808_24309,chunk__23809_24310,count__23810_24311,i__23811_24312,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23836_24329,map__23836_24330__$1,gline_24331,gcol_24332,name_24333,seq__23808_24323__$1,temp__5825__auto___24322__$1,vec__23805_24306,column_24307,column_info_24308,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted))
,cljs.core.sorted_map()));


var G__24334 = cljs.core.next(seq__23808_24323__$1);
var G__24335 = null;
var G__24336 = (0);
var G__24337 = (0);
seq__23808_24309 = G__24334;
chunk__23809_24310 = G__24335;
count__23810_24311 = G__24336;
i__23811_24312 = G__24337;
continue;
}
} else {
}
}
break;
}


var G__24338 = seq__23753_24302;
var G__24339 = chunk__23754_24303;
var G__24340 = count__23755_24304;
var G__24341 = (i__23756_24305 + (1));
seq__23753_24302 = G__24338;
chunk__23754_24303 = G__24339;
count__23755_24304 = G__24340;
i__23756_24305 = G__24341;
continue;
} else {
var temp__5825__auto___24342__$1 = cljs.core.seq(seq__23753_24302);
if(temp__5825__auto___24342__$1){
var seq__23753_24343__$1 = temp__5825__auto___24342__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23753_24343__$1)){
var c__5694__auto___24344 = cljs.core.chunk_first(seq__23753_24343__$1);
var G__24345 = cljs.core.chunk_rest(seq__23753_24343__$1);
var G__24346 = c__5694__auto___24344;
var G__24347 = cljs.core.count(c__5694__auto___24344);
var G__24348 = (0);
seq__23753_24302 = G__24345;
chunk__23754_24303 = G__24346;
count__23755_24304 = G__24347;
i__23756_24305 = G__24348;
continue;
} else {
var vec__23851_24349 = cljs.core.first(seq__23753_24343__$1);
var column_24350 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23851_24349,(0),null);
var column_info_24351 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23851_24349,(1),null);
var seq__23856_24352 = cljs.core.seq(column_info_24351);
var chunk__23857_24353 = null;
var count__23858_24354 = (0);
var i__23859_24355 = (0);
while(true){
if((i__23859_24355 < count__23858_24354)){
var map__23893_24356 = chunk__23857_24353.cljs$core$IIndexed$_nth$arity$2(null,i__23859_24355);
var map__23893_24357__$1 = cljs.core.__destructure_map(map__23893_24356);
var gline_24358 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23893_24357__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24359 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23893_24357__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24360 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23893_24357__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24358], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23856_24352,chunk__23857_24353,count__23858_24354,i__23859_24355,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23893_24356,map__23893_24357__$1,gline_24358,gcol_24359,name_24360,vec__23851_24349,column_24350,column_info_24351,seq__23753_24343__$1,temp__5825__auto___24342__$1,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24359], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24300,new cljs.core.Keyword(null,"col","col",-1959363084),column_24350,new cljs.core.Keyword(null,"name","name",1843675177),name_24360], null));
});})(seq__23856_24352,chunk__23857_24353,count__23858_24354,i__23859_24355,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23893_24356,map__23893_24357__$1,gline_24358,gcol_24359,name_24360,vec__23851_24349,column_24350,column_info_24351,seq__23753_24343__$1,temp__5825__auto___24342__$1,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted))
,cljs.core.sorted_map()));


var G__24362 = seq__23856_24352;
var G__24363 = chunk__23857_24353;
var G__24364 = count__23858_24354;
var G__24365 = (i__23859_24355 + (1));
seq__23856_24352 = G__24362;
chunk__23857_24353 = G__24363;
count__23858_24354 = G__24364;
i__23859_24355 = G__24365;
continue;
} else {
var temp__5825__auto___24366__$2 = cljs.core.seq(seq__23856_24352);
if(temp__5825__auto___24366__$2){
var seq__23856_24367__$1 = temp__5825__auto___24366__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23856_24367__$1)){
var c__5694__auto___24368 = cljs.core.chunk_first(seq__23856_24367__$1);
var G__24369 = cljs.core.chunk_rest(seq__23856_24367__$1);
var G__24370 = c__5694__auto___24368;
var G__24371 = cljs.core.count(c__5694__auto___24368);
var G__24372 = (0);
seq__23856_24352 = G__24369;
chunk__23857_24353 = G__24370;
count__23858_24354 = G__24371;
i__23859_24355 = G__24372;
continue;
} else {
var map__23899_24373 = cljs.core.first(seq__23856_24367__$1);
var map__23899_24374__$1 = cljs.core.__destructure_map(map__23899_24373);
var gline_24375 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23899_24374__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24376 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23899_24374__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24377 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23899_24374__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24375], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23856_24352,chunk__23857_24353,count__23858_24354,i__23859_24355,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23899_24373,map__23899_24374__$1,gline_24375,gcol_24376,name_24377,seq__23856_24367__$1,temp__5825__auto___24366__$2,vec__23851_24349,column_24350,column_info_24351,seq__23753_24343__$1,temp__5825__auto___24342__$1,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24376], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24300,new cljs.core.Keyword(null,"col","col",-1959363084),column_24350,new cljs.core.Keyword(null,"name","name",1843675177),name_24377], null));
});})(seq__23856_24352,chunk__23857_24353,count__23858_24354,i__23859_24355,seq__23753_24302,chunk__23754_24303,count__23755_24304,i__23756_24305,seq__23467_24183,chunk__23468_24184,count__23469_24185,i__23470_24186,map__23899_24373,map__23899_24374__$1,gline_24375,gcol_24376,name_24377,seq__23856_24367__$1,temp__5825__auto___24366__$2,vec__23851_24349,column_24350,column_info_24351,seq__23753_24343__$1,temp__5825__auto___24342__$1,vec__23750_24299,line_24300,columns_24301,seq__23467_24293__$1,temp__5825__auto___24292,inverted))
,cljs.core.sorted_map()));


var G__24379 = cljs.core.next(seq__23856_24367__$1);
var G__24380 = null;
var G__24381 = (0);
var G__24382 = (0);
seq__23856_24352 = G__24379;
chunk__23857_24353 = G__24380;
count__23858_24354 = G__24381;
i__23859_24355 = G__24382;
continue;
}
} else {
}
}
break;
}


var G__24383 = cljs.core.next(seq__23753_24343__$1);
var G__24384 = null;
var G__24385 = (0);
var G__24386 = (0);
seq__23753_24302 = G__24383;
chunk__23754_24303 = G__24384;
count__23755_24304 = G__24385;
i__23756_24305 = G__24386;
continue;
}
} else {
}
}
break;
}


var G__24388 = cljs.core.next(seq__23467_24293__$1);
var G__24389 = null;
var G__24390 = (0);
var G__24391 = (0);
seq__23467_24183 = G__24388;
chunk__23468_24184 = G__24389;
count__23469_24185 = G__24390;
i__23470_24186 = G__24391;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
