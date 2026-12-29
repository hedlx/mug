goog.provide('cljs.source_map');
goog.scope(function(){
  cljs.source_map.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__22702){
var vec__22703 = p__22702;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22703,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22703,(1),null);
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
var vec__22711 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22711,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22711,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22711,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22711,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22711,(4),null);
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
var vec__22734 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22734,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22734,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22734,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22734,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22734,(4),null);
var vec__22737 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22737,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22737,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22737,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22737,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22737,(4),null);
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
var map__22750 = segmap;
var map__22750__$1 = cljs.core.__destructure_map(map__22750);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22750__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22750__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22750__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22750__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22750__$1,new cljs.core.Keyword(null,"name","name",1843675177));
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
var G__22752 = arguments.length;
switch (G__22752) {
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
var vec__22765 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23915 = cljs.core.next(segs__$1);
var G__23916 = nrelseg;
var G__23917 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23915;
relseg__$1 = G__23916;
result__$1 = G__23917;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22765,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22765,(1),null);
var G__23918 = (gline + (1));
var G__23919 = cljs.core.next(lines__$1);
var G__23920 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23921 = result__$1;
gline = G__23918;
lines__$1 = G__23919;
relseg = G__23920;
result = G__23921;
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
var map__22769 = segmap;
var map__22769__$1 = cljs.core.__destructure_map(map__22769);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22769__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22769__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22769__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22769__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22769__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2((function (p1__22768_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__22768_SHARP_,d__$1);
}),cljs.core.PersistentVector.EMPTY));
}),cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__22775 = arguments.length;
switch (G__22775) {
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
var vec__22784 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__23925 = cljs.core.next(segs__$1);
var G__23926 = nrelseg;
var G__23927 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__23925;
relseg__$1 = G__23926;
result__$1 = G__23927;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22784,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22784,(1),null);
var G__23930 = (gline + (1));
var G__23931 = cljs.core.next(lines__$1);
var G__23932 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__23933 = result__$1;
gline = G__23930;
lines__$1 = G__23931;
relseg = G__23932;
result = G__23933;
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22793){
var vec__22794 = p__22793;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22794,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22794,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22794,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22794,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22794,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
}));

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cols__$1,p__22797){
var vec__22798 = p__22797;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22798,(4),null);
var seg = vec__22798;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,(function (p__22801){
var vec__22802 = p__22801;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22802,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22802,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22802,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22802,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22802,(4),null);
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
var seq__22812 = cljs.core.seq(infos);
var chunk__22813 = null;
var count__22814 = (0);
var i__22815 = (0);
while(true){
if((i__22815 < count__22814)){
var info = chunk__22813.cljs$core$IIndexed$_nth$arity$2(null,i__22815);
var segv_23938 = info__GT_segv(info,source_idx,line,col);
var gline_23939 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23940 = cljs.core.count(cljs.core.deref(lines));
if((gline_23939 > (lc_23940 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22812,chunk__22813,count__22814,i__22815,segv_23938,gline_23939,lc_23940,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23939 - (lc_23940 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23938], null));
});})(seq__22812,chunk__22813,count__22814,i__22815,segv_23938,gline_23939,lc_23940,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22812,chunk__22813,count__22814,i__22815,segv_23938,gline_23939,lc_23940,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23939], null),cljs.core.conj,segv_23938);
});})(seq__22812,chunk__22813,count__22814,i__22815,segv_23938,gline_23939,lc_23940,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23944 = seq__22812;
var G__23945 = chunk__22813;
var G__23946 = count__22814;
var G__23947 = (i__22815 + (1));
seq__22812 = G__23944;
chunk__22813 = G__23945;
count__22814 = G__23946;
i__22815 = G__23947;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22812);
if(temp__5825__auto__){
var seq__22812__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22812__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__22812__$1);
var G__23948 = cljs.core.chunk_rest(seq__22812__$1);
var G__23949 = c__5694__auto__;
var G__23950 = cljs.core.count(c__5694__auto__);
var G__23951 = (0);
seq__22812 = G__23948;
chunk__22813 = G__23949;
count__22814 = G__23950;
i__22815 = G__23951;
continue;
} else {
var info = cljs.core.first(seq__22812__$1);
var segv_23952 = info__GT_segv(info,source_idx,line,col);
var gline_23953 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_23954 = cljs.core.count(cljs.core.deref(lines));
if((gline_23953 > (lc_23954 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22812,chunk__22813,count__22814,i__22815,segv_23952,gline_23953,lc_23954,info,seq__22812__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_23953 - (lc_23954 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_23952], null));
});})(seq__22812,chunk__22813,count__22814,i__22815,segv_23952,gline_23953,lc_23954,info,seq__22812__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__22812,chunk__22813,count__22814,i__22815,segv_23952,gline_23953,lc_23954,info,seq__22812__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_23953], null),cljs.core.conj,segv_23952);
});})(seq__22812,chunk__22813,count__22814,i__22815,segv_23952,gline_23953,lc_23954,info,seq__22812__$1,temp__5825__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__23955 = cljs.core.next(seq__22812__$1);
var G__23956 = null;
var G__23957 = (0);
var G__23958 = (0);
seq__22812 = G__23955;
chunk__22813 = G__23956;
count__22814 = G__23957;
i__22815 = G__23958;
continue;
}
} else {
return null;
}
}
break;
}
});
var seq__22818_23959 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__22819_23960 = null;
var count__22820_23961 = (0);
var i__22821_23962 = (0);
while(true){
if((i__22821_23962 < count__22820_23961)){
var vec__23049_23966 = chunk__22819_23960.cljs$core$IIndexed$_nth$arity$2(null,i__22821_23962);
var source_idx_23967 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23049_23966,(0),null);
var vec__23052_23968 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23049_23966,(1),null);
var __23969 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23052_23968,(0),null);
var lines_23970__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23052_23968,(1),null);
var seq__23055_23977 = cljs.core.seq(lines_23970__$1);
var chunk__23056_23978 = null;
var count__23057_23979 = (0);
var i__23058_23980 = (0);
while(true){
if((i__23058_23980 < count__23057_23979)){
var vec__23114_23983 = chunk__23056_23978.cljs$core$IIndexed$_nth$arity$2(null,i__23058_23980);
var line_23984 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23114_23983,(0),null);
var cols_23985 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23114_23983,(1),null);
var seq__23117_23986 = cljs.core.seq(cols_23985);
var chunk__23118_23987 = null;
var count__23119_23988 = (0);
var i__23120_23989 = (0);
while(true){
if((i__23120_23989 < count__23119_23988)){
var vec__23143_23990 = chunk__23118_23987.cljs$core$IIndexed$_nth$arity$2(null,i__23120_23989);
var col_23991 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143_23990,(0),null);
var infos_23992 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23143_23990,(1),null);
encode_cols(infos_23992,source_idx_23967,line_23984,col_23991);


var G__23993 = seq__23117_23986;
var G__23994 = chunk__23118_23987;
var G__23995 = count__23119_23988;
var G__23996 = (i__23120_23989 + (1));
seq__23117_23986 = G__23993;
chunk__23118_23987 = G__23994;
count__23119_23988 = G__23995;
i__23120_23989 = G__23996;
continue;
} else {
var temp__5825__auto___23997 = cljs.core.seq(seq__23117_23986);
if(temp__5825__auto___23997){
var seq__23117_23998__$1 = temp__5825__auto___23997;
if(cljs.core.chunked_seq_QMARK_(seq__23117_23998__$1)){
var c__5694__auto___23999 = cljs.core.chunk_first(seq__23117_23998__$1);
var G__24000 = cljs.core.chunk_rest(seq__23117_23998__$1);
var G__24001 = c__5694__auto___23999;
var G__24002 = cljs.core.count(c__5694__auto___23999);
var G__24003 = (0);
seq__23117_23986 = G__24000;
chunk__23118_23987 = G__24001;
count__23119_23988 = G__24002;
i__23120_23989 = G__24003;
continue;
} else {
var vec__23147_24004 = cljs.core.first(seq__23117_23998__$1);
var col_24005 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23147_24004,(0),null);
var infos_24006 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23147_24004,(1),null);
encode_cols(infos_24006,source_idx_23967,line_23984,col_24005);


var G__24007 = cljs.core.next(seq__23117_23998__$1);
var G__24008 = null;
var G__24009 = (0);
var G__24010 = (0);
seq__23117_23986 = G__24007;
chunk__23118_23987 = G__24008;
count__23119_23988 = G__24009;
i__23120_23989 = G__24010;
continue;
}
} else {
}
}
break;
}


var G__24012 = seq__23055_23977;
var G__24013 = chunk__23056_23978;
var G__24014 = count__23057_23979;
var G__24015 = (i__23058_23980 + (1));
seq__23055_23977 = G__24012;
chunk__23056_23978 = G__24013;
count__23057_23979 = G__24014;
i__23058_23980 = G__24015;
continue;
} else {
var temp__5825__auto___24017 = cljs.core.seq(seq__23055_23977);
if(temp__5825__auto___24017){
var seq__23055_24019__$1 = temp__5825__auto___24017;
if(cljs.core.chunked_seq_QMARK_(seq__23055_24019__$1)){
var c__5694__auto___24020 = cljs.core.chunk_first(seq__23055_24019__$1);
var G__24021 = cljs.core.chunk_rest(seq__23055_24019__$1);
var G__24022 = c__5694__auto___24020;
var G__24023 = cljs.core.count(c__5694__auto___24020);
var G__24024 = (0);
seq__23055_23977 = G__24021;
chunk__23056_23978 = G__24022;
count__23057_23979 = G__24023;
i__23058_23980 = G__24024;
continue;
} else {
var vec__23151_24025 = cljs.core.first(seq__23055_24019__$1);
var line_24026 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23151_24025,(0),null);
var cols_24027 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23151_24025,(1),null);
var seq__23154_24028 = cljs.core.seq(cols_24027);
var chunk__23155_24029 = null;
var count__23156_24030 = (0);
var i__23157_24031 = (0);
while(true){
if((i__23157_24031 < count__23156_24030)){
var vec__23168_24032 = chunk__23155_24029.cljs$core$IIndexed$_nth$arity$2(null,i__23157_24031);
var col_24033 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23168_24032,(0),null);
var infos_24034 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23168_24032,(1),null);
encode_cols(infos_24034,source_idx_23967,line_24026,col_24033);


var G__24037 = seq__23154_24028;
var G__24038 = chunk__23155_24029;
var G__24039 = count__23156_24030;
var G__24040 = (i__23157_24031 + (1));
seq__23154_24028 = G__24037;
chunk__23155_24029 = G__24038;
count__23156_24030 = G__24039;
i__23157_24031 = G__24040;
continue;
} else {
var temp__5825__auto___24041__$1 = cljs.core.seq(seq__23154_24028);
if(temp__5825__auto___24041__$1){
var seq__23154_24042__$1 = temp__5825__auto___24041__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23154_24042__$1)){
var c__5694__auto___24043 = cljs.core.chunk_first(seq__23154_24042__$1);
var G__24044 = cljs.core.chunk_rest(seq__23154_24042__$1);
var G__24045 = c__5694__auto___24043;
var G__24046 = cljs.core.count(c__5694__auto___24043);
var G__24047 = (0);
seq__23154_24028 = G__24044;
chunk__23155_24029 = G__24045;
count__23156_24030 = G__24046;
i__23157_24031 = G__24047;
continue;
} else {
var vec__23171_24048 = cljs.core.first(seq__23154_24042__$1);
var col_24049 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171_24048,(0),null);
var infos_24050 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23171_24048,(1),null);
encode_cols(infos_24050,source_idx_23967,line_24026,col_24049);


var G__24053 = cljs.core.next(seq__23154_24042__$1);
var G__24054 = null;
var G__24055 = (0);
var G__24056 = (0);
seq__23154_24028 = G__24053;
chunk__23155_24029 = G__24054;
count__23156_24030 = G__24055;
i__23157_24031 = G__24056;
continue;
}
} else {
}
}
break;
}


var G__24058 = cljs.core.next(seq__23055_24019__$1);
var G__24059 = null;
var G__24060 = (0);
var G__24061 = (0);
seq__23055_23977 = G__24058;
chunk__23056_23978 = G__24059;
count__23057_23979 = G__24060;
i__23058_23980 = G__24061;
continue;
}
} else {
}
}
break;
}


var G__24062 = seq__22818_23959;
var G__24063 = chunk__22819_23960;
var G__24064 = count__22820_23961;
var G__24065 = (i__22821_23962 + (1));
seq__22818_23959 = G__24062;
chunk__22819_23960 = G__24063;
count__22820_23961 = G__24064;
i__22821_23962 = G__24065;
continue;
} else {
var temp__5825__auto___24066 = cljs.core.seq(seq__22818_23959);
if(temp__5825__auto___24066){
var seq__22818_24067__$1 = temp__5825__auto___24066;
if(cljs.core.chunked_seq_QMARK_(seq__22818_24067__$1)){
var c__5694__auto___24068 = cljs.core.chunk_first(seq__22818_24067__$1);
var G__24069 = cljs.core.chunk_rest(seq__22818_24067__$1);
var G__24070 = c__5694__auto___24068;
var G__24071 = cljs.core.count(c__5694__auto___24068);
var G__24072 = (0);
seq__22818_23959 = G__24069;
chunk__22819_23960 = G__24070;
count__22820_23961 = G__24071;
i__22821_23962 = G__24072;
continue;
} else {
var vec__23174_24073 = cljs.core.first(seq__22818_24067__$1);
var source_idx_24074 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23174_24073,(0),null);
var vec__23177_24075 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23174_24073,(1),null);
var __24076 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23177_24075,(0),null);
var lines_24077__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23177_24075,(1),null);
var seq__23181_24078 = cljs.core.seq(lines_24077__$1);
var chunk__23182_24079 = null;
var count__23183_24080 = (0);
var i__23184_24081 = (0);
while(true){
if((i__23184_24081 < count__23183_24080)){
var vec__23258_24082 = chunk__23182_24079.cljs$core$IIndexed$_nth$arity$2(null,i__23184_24081);
var line_24083 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23258_24082,(0),null);
var cols_24084 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23258_24082,(1),null);
var seq__23261_24085 = cljs.core.seq(cols_24084);
var chunk__23262_24086 = null;
var count__23263_24087 = (0);
var i__23264_24088 = (0);
while(true){
if((i__23264_24088 < count__23263_24087)){
var vec__23272_24089 = chunk__23262_24086.cljs$core$IIndexed$_nth$arity$2(null,i__23264_24088);
var col_24090 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23272_24089,(0),null);
var infos_24091 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23272_24089,(1),null);
encode_cols(infos_24091,source_idx_24074,line_24083,col_24090);


var G__24092 = seq__23261_24085;
var G__24093 = chunk__23262_24086;
var G__24094 = count__23263_24087;
var G__24095 = (i__23264_24088 + (1));
seq__23261_24085 = G__24092;
chunk__23262_24086 = G__24093;
count__23263_24087 = G__24094;
i__23264_24088 = G__24095;
continue;
} else {
var temp__5825__auto___24096__$1 = cljs.core.seq(seq__23261_24085);
if(temp__5825__auto___24096__$1){
var seq__23261_24097__$1 = temp__5825__auto___24096__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23261_24097__$1)){
var c__5694__auto___24098 = cljs.core.chunk_first(seq__23261_24097__$1);
var G__24099 = cljs.core.chunk_rest(seq__23261_24097__$1);
var G__24100 = c__5694__auto___24098;
var G__24101 = cljs.core.count(c__5694__auto___24098);
var G__24102 = (0);
seq__23261_24085 = G__24099;
chunk__23262_24086 = G__24100;
count__23263_24087 = G__24101;
i__23264_24088 = G__24102;
continue;
} else {
var vec__23277_24103 = cljs.core.first(seq__23261_24097__$1);
var col_24104 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23277_24103,(0),null);
var infos_24105 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23277_24103,(1),null);
encode_cols(infos_24105,source_idx_24074,line_24083,col_24104);


var G__24106 = cljs.core.next(seq__23261_24097__$1);
var G__24107 = null;
var G__24108 = (0);
var G__24109 = (0);
seq__23261_24085 = G__24106;
chunk__23262_24086 = G__24107;
count__23263_24087 = G__24108;
i__23264_24088 = G__24109;
continue;
}
} else {
}
}
break;
}


var G__24110 = seq__23181_24078;
var G__24111 = chunk__23182_24079;
var G__24112 = count__23183_24080;
var G__24113 = (i__23184_24081 + (1));
seq__23181_24078 = G__24110;
chunk__23182_24079 = G__24111;
count__23183_24080 = G__24112;
i__23184_24081 = G__24113;
continue;
} else {
var temp__5825__auto___24114__$1 = cljs.core.seq(seq__23181_24078);
if(temp__5825__auto___24114__$1){
var seq__23181_24115__$1 = temp__5825__auto___24114__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23181_24115__$1)){
var c__5694__auto___24116 = cljs.core.chunk_first(seq__23181_24115__$1);
var G__24117 = cljs.core.chunk_rest(seq__23181_24115__$1);
var G__24118 = c__5694__auto___24116;
var G__24119 = cljs.core.count(c__5694__auto___24116);
var G__24120 = (0);
seq__23181_24078 = G__24117;
chunk__23182_24079 = G__24118;
count__23183_24080 = G__24119;
i__23184_24081 = G__24120;
continue;
} else {
var vec__23280_24121 = cljs.core.first(seq__23181_24115__$1);
var line_24122 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23280_24121,(0),null);
var cols_24123 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23280_24121,(1),null);
var seq__23283_24124 = cljs.core.seq(cols_24123);
var chunk__23284_24125 = null;
var count__23285_24126 = (0);
var i__23286_24127 = (0);
while(true){
if((i__23286_24127 < count__23285_24126)){
var vec__23293_24128 = chunk__23284_24125.cljs$core$IIndexed$_nth$arity$2(null,i__23286_24127);
var col_24129 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23293_24128,(0),null);
var infos_24130 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23293_24128,(1),null);
encode_cols(infos_24130,source_idx_24074,line_24122,col_24129);


var G__24131 = seq__23283_24124;
var G__24132 = chunk__23284_24125;
var G__24133 = count__23285_24126;
var G__24134 = (i__23286_24127 + (1));
seq__23283_24124 = G__24131;
chunk__23284_24125 = G__24132;
count__23285_24126 = G__24133;
i__23286_24127 = G__24134;
continue;
} else {
var temp__5825__auto___24135__$2 = cljs.core.seq(seq__23283_24124);
if(temp__5825__auto___24135__$2){
var seq__23283_24136__$1 = temp__5825__auto___24135__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23283_24136__$1)){
var c__5694__auto___24137 = cljs.core.chunk_first(seq__23283_24136__$1);
var G__24139 = cljs.core.chunk_rest(seq__23283_24136__$1);
var G__24140 = c__5694__auto___24137;
var G__24141 = cljs.core.count(c__5694__auto___24137);
var G__24142 = (0);
seq__23283_24124 = G__24139;
chunk__23284_24125 = G__24140;
count__23285_24126 = G__24141;
i__23286_24127 = G__24142;
continue;
} else {
var vec__23303_24144 = cljs.core.first(seq__23283_24136__$1);
var col_24145 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303_24144,(0),null);
var infos_24146 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23303_24144,(1),null);
encode_cols(infos_24146,source_idx_24074,line_24122,col_24145);


var G__24148 = cljs.core.next(seq__23283_24136__$1);
var G__24149 = null;
var G__24150 = (0);
var G__24151 = (0);
seq__23283_24124 = G__24148;
chunk__23284_24125 = G__24149;
count__23285_24126 = G__24150;
i__23286_24127 = G__24151;
continue;
}
} else {
}
}
break;
}


var G__24152 = cljs.core.next(seq__23181_24115__$1);
var G__24153 = null;
var G__24154 = (0);
var G__24155 = (0);
seq__23181_24078 = G__24152;
chunk__23182_24079 = G__24153;
count__23183_24080 = G__24154;
i__23184_24081 = G__24155;
continue;
}
} else {
}
}
break;
}


var G__24156 = cljs.core.next(seq__22818_24067__$1);
var G__24157 = null;
var G__24158 = (0);
var G__24159 = (0);
seq__22818_23959 = G__24156;
chunk__22819_23960 = G__24157;
count__22820_23961 = G__24158;
i__22821_23962 = G__24159;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__23306 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?(function (p1__22805_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__22805_SHARP_)+"?rel="+cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf()));
}):cljs.core.identity),(function (p1__22810_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__22810_SHARP_,/\//));
}));
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__22811_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__22811_SHARP_);
}),cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__23310 = G__23306;
cljs.source_map.goog$module$goog$object.set(G__23310,"sourcesContent",cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts)));

return G__23310;
} else {
return G__23306;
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
var vec__23332 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23332,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23332,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__23335 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23335,(1),null);
var G__24171 = cljs.core.next(col_map_seq);
var G__24172 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__23335,col,infos,vec__23332,line,col_map){
return (function (v,p__23338){
var map__23339 = p__23338;
var map__23339__$1 = cljs.core.__destructure_map(map__23339);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23339__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23339__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__23335,col,infos,vec__23332,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__24171;
new_cols = G__24172;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__24178 = cljs.core.next(line_map_seq);
var G__24179 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__24178;
new_lines = G__24179;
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
var seq__23340_24181 = cljs.core.seq(reverse_map);
var chunk__23341_24182 = null;
var count__23342_24183 = (0);
var i__23343_24184 = (0);
while(true){
if((i__23343_24184 < count__23342_24183)){
var vec__23631_24185 = chunk__23341_24182.cljs$core$IIndexed$_nth$arity$2(null,i__23343_24184);
var line_24186 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23631_24185,(0),null);
var columns_24187 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23631_24185,(1),null);
var seq__23634_24189 = cljs.core.seq(columns_24187);
var chunk__23635_24190 = null;
var count__23636_24191 = (0);
var i__23637_24192 = (0);
while(true){
if((i__23637_24192 < count__23636_24191)){
var vec__23706_24196 = chunk__23635_24190.cljs$core$IIndexed$_nth$arity$2(null,i__23637_24192);
var column_24197 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23706_24196,(0),null);
var column_info_24198 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23706_24196,(1),null);
var seq__23709_24199 = cljs.core.seq(column_info_24198);
var chunk__23710_24200 = null;
var count__23711_24201 = (0);
var i__23712_24202 = (0);
while(true){
if((i__23712_24202 < count__23711_24201)){
var map__23731_24203 = chunk__23710_24200.cljs$core$IIndexed$_nth$arity$2(null,i__23712_24202);
var map__23731_24204__$1 = cljs.core.__destructure_map(map__23731_24203);
var gline_24205 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23731_24204__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24206 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23731_24204__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24207 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23731_24204__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24205], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23709_24199,chunk__23710_24200,count__23711_24201,i__23712_24202,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23731_24203,map__23731_24204__$1,gline_24205,gcol_24206,name_24207,vec__23706_24196,column_24197,column_info_24198,vec__23631_24185,line_24186,columns_24187,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24206], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24186,new cljs.core.Keyword(null,"col","col",-1959363084),column_24197,new cljs.core.Keyword(null,"name","name",1843675177),name_24207], null));
});})(seq__23709_24199,chunk__23710_24200,count__23711_24201,i__23712_24202,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23731_24203,map__23731_24204__$1,gline_24205,gcol_24206,name_24207,vec__23706_24196,column_24197,column_info_24198,vec__23631_24185,line_24186,columns_24187,inverted))
,cljs.core.sorted_map()));


var G__24216 = seq__23709_24199;
var G__24217 = chunk__23710_24200;
var G__24218 = count__23711_24201;
var G__24219 = (i__23712_24202 + (1));
seq__23709_24199 = G__24216;
chunk__23710_24200 = G__24217;
count__23711_24201 = G__24218;
i__23712_24202 = G__24219;
continue;
} else {
var temp__5825__auto___24220 = cljs.core.seq(seq__23709_24199);
if(temp__5825__auto___24220){
var seq__23709_24221__$1 = temp__5825__auto___24220;
if(cljs.core.chunked_seq_QMARK_(seq__23709_24221__$1)){
var c__5694__auto___24222 = cljs.core.chunk_first(seq__23709_24221__$1);
var G__24223 = cljs.core.chunk_rest(seq__23709_24221__$1);
var G__24224 = c__5694__auto___24222;
var G__24225 = cljs.core.count(c__5694__auto___24222);
var G__24226 = (0);
seq__23709_24199 = G__24223;
chunk__23710_24200 = G__24224;
count__23711_24201 = G__24225;
i__23712_24202 = G__24226;
continue;
} else {
var map__23732_24227 = cljs.core.first(seq__23709_24221__$1);
var map__23732_24228__$1 = cljs.core.__destructure_map(map__23732_24227);
var gline_24229 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23732_24228__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23732_24228__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24231 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23732_24228__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24229], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23709_24199,chunk__23710_24200,count__23711_24201,i__23712_24202,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23732_24227,map__23732_24228__$1,gline_24229,gcol_24230,name_24231,seq__23709_24221__$1,temp__5825__auto___24220,vec__23706_24196,column_24197,column_info_24198,vec__23631_24185,line_24186,columns_24187,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24230], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24186,new cljs.core.Keyword(null,"col","col",-1959363084),column_24197,new cljs.core.Keyword(null,"name","name",1843675177),name_24231], null));
});})(seq__23709_24199,chunk__23710_24200,count__23711_24201,i__23712_24202,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23732_24227,map__23732_24228__$1,gline_24229,gcol_24230,name_24231,seq__23709_24221__$1,temp__5825__auto___24220,vec__23706_24196,column_24197,column_info_24198,vec__23631_24185,line_24186,columns_24187,inverted))
,cljs.core.sorted_map()));


var G__24232 = cljs.core.next(seq__23709_24221__$1);
var G__24233 = null;
var G__24234 = (0);
var G__24235 = (0);
seq__23709_24199 = G__24232;
chunk__23710_24200 = G__24233;
count__23711_24201 = G__24234;
i__23712_24202 = G__24235;
continue;
}
} else {
}
}
break;
}


var G__24238 = seq__23634_24189;
var G__24239 = chunk__23635_24190;
var G__24240 = count__23636_24191;
var G__24241 = (i__23637_24192 + (1));
seq__23634_24189 = G__24238;
chunk__23635_24190 = G__24239;
count__23636_24191 = G__24240;
i__23637_24192 = G__24241;
continue;
} else {
var temp__5825__auto___24242 = cljs.core.seq(seq__23634_24189);
if(temp__5825__auto___24242){
var seq__23634_24243__$1 = temp__5825__auto___24242;
if(cljs.core.chunked_seq_QMARK_(seq__23634_24243__$1)){
var c__5694__auto___24244 = cljs.core.chunk_first(seq__23634_24243__$1);
var G__24245 = cljs.core.chunk_rest(seq__23634_24243__$1);
var G__24246 = c__5694__auto___24244;
var G__24247 = cljs.core.count(c__5694__auto___24244);
var G__24248 = (0);
seq__23634_24189 = G__24245;
chunk__23635_24190 = G__24246;
count__23636_24191 = G__24247;
i__23637_24192 = G__24248;
continue;
} else {
var vec__23733_24249 = cljs.core.first(seq__23634_24243__$1);
var column_24250 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23733_24249,(0),null);
var column_info_24251 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23733_24249,(1),null);
var seq__23736_24252 = cljs.core.seq(column_info_24251);
var chunk__23737_24253 = null;
var count__23738_24254 = (0);
var i__23739_24255 = (0);
while(true){
if((i__23739_24255 < count__23738_24254)){
var map__23765_24256 = chunk__23737_24253.cljs$core$IIndexed$_nth$arity$2(null,i__23739_24255);
var map__23765_24257__$1 = cljs.core.__destructure_map(map__23765_24256);
var gline_24258 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23765_24257__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24259 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23765_24257__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24260 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23765_24257__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24258], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23736_24252,chunk__23737_24253,count__23738_24254,i__23739_24255,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23765_24256,map__23765_24257__$1,gline_24258,gcol_24259,name_24260,vec__23733_24249,column_24250,column_info_24251,seq__23634_24243__$1,temp__5825__auto___24242,vec__23631_24185,line_24186,columns_24187,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24259], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24186,new cljs.core.Keyword(null,"col","col",-1959363084),column_24250,new cljs.core.Keyword(null,"name","name",1843675177),name_24260], null));
});})(seq__23736_24252,chunk__23737_24253,count__23738_24254,i__23739_24255,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23765_24256,map__23765_24257__$1,gline_24258,gcol_24259,name_24260,vec__23733_24249,column_24250,column_info_24251,seq__23634_24243__$1,temp__5825__auto___24242,vec__23631_24185,line_24186,columns_24187,inverted))
,cljs.core.sorted_map()));


var G__24266 = seq__23736_24252;
var G__24267 = chunk__23737_24253;
var G__24268 = count__23738_24254;
var G__24269 = (i__23739_24255 + (1));
seq__23736_24252 = G__24266;
chunk__23737_24253 = G__24267;
count__23738_24254 = G__24268;
i__23739_24255 = G__24269;
continue;
} else {
var temp__5825__auto___24271__$1 = cljs.core.seq(seq__23736_24252);
if(temp__5825__auto___24271__$1){
var seq__23736_24272__$1 = temp__5825__auto___24271__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23736_24272__$1)){
var c__5694__auto___24273 = cljs.core.chunk_first(seq__23736_24272__$1);
var G__24274 = cljs.core.chunk_rest(seq__23736_24272__$1);
var G__24275 = c__5694__auto___24273;
var G__24276 = cljs.core.count(c__5694__auto___24273);
var G__24277 = (0);
seq__23736_24252 = G__24274;
chunk__23737_24253 = G__24275;
count__23738_24254 = G__24276;
i__23739_24255 = G__24277;
continue;
} else {
var map__23766_24278 = cljs.core.first(seq__23736_24272__$1);
var map__23766_24279__$1 = cljs.core.__destructure_map(map__23766_24278);
var gline_24280 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23766_24279__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24281 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23766_24279__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24282 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23766_24279__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24280], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23736_24252,chunk__23737_24253,count__23738_24254,i__23739_24255,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23766_24278,map__23766_24279__$1,gline_24280,gcol_24281,name_24282,seq__23736_24272__$1,temp__5825__auto___24271__$1,vec__23733_24249,column_24250,column_info_24251,seq__23634_24243__$1,temp__5825__auto___24242,vec__23631_24185,line_24186,columns_24187,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24281], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24186,new cljs.core.Keyword(null,"col","col",-1959363084),column_24250,new cljs.core.Keyword(null,"name","name",1843675177),name_24282], null));
});})(seq__23736_24252,chunk__23737_24253,count__23738_24254,i__23739_24255,seq__23634_24189,chunk__23635_24190,count__23636_24191,i__23637_24192,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23766_24278,map__23766_24279__$1,gline_24280,gcol_24281,name_24282,seq__23736_24272__$1,temp__5825__auto___24271__$1,vec__23733_24249,column_24250,column_info_24251,seq__23634_24243__$1,temp__5825__auto___24242,vec__23631_24185,line_24186,columns_24187,inverted))
,cljs.core.sorted_map()));


var G__24288 = cljs.core.next(seq__23736_24272__$1);
var G__24289 = null;
var G__24290 = (0);
var G__24291 = (0);
seq__23736_24252 = G__24288;
chunk__23737_24253 = G__24289;
count__23738_24254 = G__24290;
i__23739_24255 = G__24291;
continue;
}
} else {
}
}
break;
}


var G__24292 = cljs.core.next(seq__23634_24243__$1);
var G__24293 = null;
var G__24294 = (0);
var G__24295 = (0);
seq__23634_24189 = G__24292;
chunk__23635_24190 = G__24293;
count__23636_24191 = G__24294;
i__23637_24192 = G__24295;
continue;
}
} else {
}
}
break;
}


var G__24296 = seq__23340_24181;
var G__24297 = chunk__23341_24182;
var G__24298 = count__23342_24183;
var G__24299 = (i__23343_24184 + (1));
seq__23340_24181 = G__24296;
chunk__23341_24182 = G__24297;
count__23342_24183 = G__24298;
i__23343_24184 = G__24299;
continue;
} else {
var temp__5825__auto___24300 = cljs.core.seq(seq__23340_24181);
if(temp__5825__auto___24300){
var seq__23340_24301__$1 = temp__5825__auto___24300;
if(cljs.core.chunked_seq_QMARK_(seq__23340_24301__$1)){
var c__5694__auto___24302 = cljs.core.chunk_first(seq__23340_24301__$1);
var G__24303 = cljs.core.chunk_rest(seq__23340_24301__$1);
var G__24304 = c__5694__auto___24302;
var G__24305 = cljs.core.count(c__5694__auto___24302);
var G__24306 = (0);
seq__23340_24181 = G__24303;
chunk__23341_24182 = G__24304;
count__23342_24183 = G__24305;
i__23343_24184 = G__24306;
continue;
} else {
var vec__23767_24307 = cljs.core.first(seq__23340_24301__$1);
var line_24308 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23767_24307,(0),null);
var columns_24309 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23767_24307,(1),null);
var seq__23770_24310 = cljs.core.seq(columns_24309);
var chunk__23771_24311 = null;
var count__23772_24312 = (0);
var i__23773_24313 = (0);
while(true){
if((i__23773_24313 < count__23772_24312)){
var vec__23819_24314 = chunk__23771_24311.cljs$core$IIndexed$_nth$arity$2(null,i__23773_24313);
var column_24315 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23819_24314,(0),null);
var column_info_24316 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23819_24314,(1),null);
var seq__23822_24317 = cljs.core.seq(column_info_24316);
var chunk__23823_24318 = null;
var count__23824_24319 = (0);
var i__23825_24320 = (0);
while(true){
if((i__23825_24320 < count__23824_24319)){
var map__23837_24321 = chunk__23823_24318.cljs$core$IIndexed$_nth$arity$2(null,i__23825_24320);
var map__23837_24322__$1 = cljs.core.__destructure_map(map__23837_24321);
var gline_24323 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23837_24322__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24324 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23837_24322__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24325 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23837_24322__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24323], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23822_24317,chunk__23823_24318,count__23824_24319,i__23825_24320,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23837_24321,map__23837_24322__$1,gline_24323,gcol_24324,name_24325,vec__23819_24314,column_24315,column_info_24316,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24324], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24308,new cljs.core.Keyword(null,"col","col",-1959363084),column_24315,new cljs.core.Keyword(null,"name","name",1843675177),name_24325], null));
});})(seq__23822_24317,chunk__23823_24318,count__23824_24319,i__23825_24320,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23837_24321,map__23837_24322__$1,gline_24323,gcol_24324,name_24325,vec__23819_24314,column_24315,column_info_24316,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted))
,cljs.core.sorted_map()));


var G__24329 = seq__23822_24317;
var G__24330 = chunk__23823_24318;
var G__24331 = count__23824_24319;
var G__24332 = (i__23825_24320 + (1));
seq__23822_24317 = G__24329;
chunk__23823_24318 = G__24330;
count__23824_24319 = G__24331;
i__23825_24320 = G__24332;
continue;
} else {
var temp__5825__auto___24333__$1 = cljs.core.seq(seq__23822_24317);
if(temp__5825__auto___24333__$1){
var seq__23822_24334__$1 = temp__5825__auto___24333__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23822_24334__$1)){
var c__5694__auto___24335 = cljs.core.chunk_first(seq__23822_24334__$1);
var G__24336 = cljs.core.chunk_rest(seq__23822_24334__$1);
var G__24337 = c__5694__auto___24335;
var G__24338 = cljs.core.count(c__5694__auto___24335);
var G__24339 = (0);
seq__23822_24317 = G__24336;
chunk__23823_24318 = G__24337;
count__23824_24319 = G__24338;
i__23825_24320 = G__24339;
continue;
} else {
var map__23838_24345 = cljs.core.first(seq__23822_24334__$1);
var map__23838_24346__$1 = cljs.core.__destructure_map(map__23838_24345);
var gline_24347 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23838_24346__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24348 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23838_24346__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24349 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23838_24346__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24347], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23822_24317,chunk__23823_24318,count__23824_24319,i__23825_24320,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23838_24345,map__23838_24346__$1,gline_24347,gcol_24348,name_24349,seq__23822_24334__$1,temp__5825__auto___24333__$1,vec__23819_24314,column_24315,column_info_24316,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24348], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24308,new cljs.core.Keyword(null,"col","col",-1959363084),column_24315,new cljs.core.Keyword(null,"name","name",1843675177),name_24349], null));
});})(seq__23822_24317,chunk__23823_24318,count__23824_24319,i__23825_24320,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23838_24345,map__23838_24346__$1,gline_24347,gcol_24348,name_24349,seq__23822_24334__$1,temp__5825__auto___24333__$1,vec__23819_24314,column_24315,column_info_24316,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted))
,cljs.core.sorted_map()));


var G__24350 = cljs.core.next(seq__23822_24334__$1);
var G__24351 = null;
var G__24352 = (0);
var G__24353 = (0);
seq__23822_24317 = G__24350;
chunk__23823_24318 = G__24351;
count__23824_24319 = G__24352;
i__23825_24320 = G__24353;
continue;
}
} else {
}
}
break;
}


var G__24354 = seq__23770_24310;
var G__24355 = chunk__23771_24311;
var G__24356 = count__23772_24312;
var G__24357 = (i__23773_24313 + (1));
seq__23770_24310 = G__24354;
chunk__23771_24311 = G__24355;
count__23772_24312 = G__24356;
i__23773_24313 = G__24357;
continue;
} else {
var temp__5825__auto___24358__$1 = cljs.core.seq(seq__23770_24310);
if(temp__5825__auto___24358__$1){
var seq__23770_24359__$1 = temp__5825__auto___24358__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23770_24359__$1)){
var c__5694__auto___24360 = cljs.core.chunk_first(seq__23770_24359__$1);
var G__24361 = cljs.core.chunk_rest(seq__23770_24359__$1);
var G__24362 = c__5694__auto___24360;
var G__24363 = cljs.core.count(c__5694__auto___24360);
var G__24364 = (0);
seq__23770_24310 = G__24361;
chunk__23771_24311 = G__24362;
count__23772_24312 = G__24363;
i__23773_24313 = G__24364;
continue;
} else {
var vec__23845_24365 = cljs.core.first(seq__23770_24359__$1);
var column_24366 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23845_24365,(0),null);
var column_info_24367 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23845_24365,(1),null);
var seq__23850_24368 = cljs.core.seq(column_info_24367);
var chunk__23851_24369 = null;
var count__23852_24370 = (0);
var i__23853_24371 = (0);
while(true){
if((i__23853_24371 < count__23852_24370)){
var map__23856_24373 = chunk__23851_24369.cljs$core$IIndexed$_nth$arity$2(null,i__23853_24371);
var map__23856_24374__$1 = cljs.core.__destructure_map(map__23856_24373);
var gline_24375 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23856_24374__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24376 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23856_24374__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24377 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23856_24374__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24375], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23850_24368,chunk__23851_24369,count__23852_24370,i__23853_24371,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23856_24373,map__23856_24374__$1,gline_24375,gcol_24376,name_24377,vec__23845_24365,column_24366,column_info_24367,seq__23770_24359__$1,temp__5825__auto___24358__$1,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24376], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24308,new cljs.core.Keyword(null,"col","col",-1959363084),column_24366,new cljs.core.Keyword(null,"name","name",1843675177),name_24377], null));
});})(seq__23850_24368,chunk__23851_24369,count__23852_24370,i__23853_24371,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23856_24373,map__23856_24374__$1,gline_24375,gcol_24376,name_24377,vec__23845_24365,column_24366,column_info_24367,seq__23770_24359__$1,temp__5825__auto___24358__$1,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted))
,cljs.core.sorted_map()));


var G__24384 = seq__23850_24368;
var G__24385 = chunk__23851_24369;
var G__24386 = count__23852_24370;
var G__24387 = (i__23853_24371 + (1));
seq__23850_24368 = G__24384;
chunk__23851_24369 = G__24385;
count__23852_24370 = G__24386;
i__23853_24371 = G__24387;
continue;
} else {
var temp__5825__auto___24388__$2 = cljs.core.seq(seq__23850_24368);
if(temp__5825__auto___24388__$2){
var seq__23850_24391__$1 = temp__5825__auto___24388__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23850_24391__$1)){
var c__5694__auto___24392 = cljs.core.chunk_first(seq__23850_24391__$1);
var G__24393 = cljs.core.chunk_rest(seq__23850_24391__$1);
var G__24394 = c__5694__auto___24392;
var G__24395 = cljs.core.count(c__5694__auto___24392);
var G__24396 = (0);
seq__23850_24368 = G__24393;
chunk__23851_24369 = G__24394;
count__23852_24370 = G__24395;
i__23853_24371 = G__24396;
continue;
} else {
var map__23862_24397 = cljs.core.first(seq__23850_24391__$1);
var map__23862_24398__$1 = cljs.core.__destructure_map(map__23862_24397);
var gline_24399 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23862_24398__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_24400 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23862_24398__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_24401 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23862_24398__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_24399], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__23850_24368,chunk__23851_24369,count__23852_24370,i__23853_24371,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23862_24397,map__23862_24398__$1,gline_24399,gcol_24400,name_24401,seq__23850_24391__$1,temp__5825__auto___24388__$2,vec__23845_24365,column_24366,column_info_24367,seq__23770_24359__$1,temp__5825__auto___24358__$1,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_24400], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_24308,new cljs.core.Keyword(null,"col","col",-1959363084),column_24366,new cljs.core.Keyword(null,"name","name",1843675177),name_24401], null));
});})(seq__23850_24368,chunk__23851_24369,count__23852_24370,i__23853_24371,seq__23770_24310,chunk__23771_24311,count__23772_24312,i__23773_24313,seq__23340_24181,chunk__23341_24182,count__23342_24183,i__23343_24184,map__23862_24397,map__23862_24398__$1,gline_24399,gcol_24400,name_24401,seq__23850_24391__$1,temp__5825__auto___24388__$2,vec__23845_24365,column_24366,column_info_24367,seq__23770_24359__$1,temp__5825__auto___24358__$1,vec__23767_24307,line_24308,columns_24309,seq__23340_24301__$1,temp__5825__auto___24300,inverted))
,cljs.core.sorted_map()));


var G__24402 = cljs.core.next(seq__23850_24391__$1);
var G__24403 = null;
var G__24404 = (0);
var G__24405 = (0);
seq__23850_24368 = G__24402;
chunk__23851_24369 = G__24403;
count__23852_24370 = G__24404;
i__23853_24371 = G__24405;
continue;
}
} else {
}
}
break;
}


var G__24406 = cljs.core.next(seq__23770_24359__$1);
var G__24407 = null;
var G__24408 = (0);
var G__24409 = (0);
seq__23770_24310 = G__24406;
chunk__23771_24311 = G__24407;
count__23772_24312 = G__24408;
i__23773_24313 = G__24409;
continue;
}
} else {
}
}
break;
}


var G__24410 = cljs.core.next(seq__23340_24301__$1);
var G__24411 = null;
var G__24412 = (0);
var G__24413 = (0);
seq__23340_24181 = G__24410;
chunk__23341_24182 = G__24411;
count__23342_24183 = G__24412;
i__23343_24184 = G__24413;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
