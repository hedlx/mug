goog.provide('mug.domain.params');
mug.domain.params.declared = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
mug.domain.params.overrides = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
mug.domain.params.reset = (function mug$domain$params$reset(values){
cljs.core.reset_BANG_(mug.domain.params.declared,cljs.core.PersistentVector.EMPTY);

return cljs.core.reset_BANG_(mug.domain.params.overrides,values);
});
mug.domain.params.infer = (function mug$domain$params$infer(value,p__21968){
var map__21969 = p__21968;
var map__21969__$1 = cljs.core.__destructure_map(map__21969);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21969__$1,new cljs.core.Keyword(null,"options","options",99638489));
if(cljs.core.truth_(options)){
return new cljs.core.Keyword(null,"select","select",1147833503);
} else {
if(cljs.core.boolean_QMARK_(value)){
return new cljs.core.Keyword(null,"toggle","toggle",1291842030);
} else {
return new cljs.core.Keyword(null,"slider","slider",-472668865);

}
}
});
mug.domain.params.declare_BANG_ = (function mug$domain$params$declare_BANG_(name,value,opts,span){
var value__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(mug.domain.params.overrides),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),value);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mug.domain.params.declared,cljs.core.conj,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),mug.domain.params.infer(value__$1,opts)], null),opts,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),new cljs.core.Keyword(null,"value","value",305978217),value__$1,new cljs.core.Keyword(null,"span","span",1394872991),span], null)], 0)));

return value__$1;
});
mug.domain.params.offset = (function mug$domain$params$offset(source,line,column){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(column - (1)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21971_SHARP_){
return (cljs.core.count(p1__21971_SHARP_) + (1));
}),cljs.core.take.cljs$core$IFn$_invoke$arity$2((line - (1)),clojure.string.split.cljs$core$IFn$_invoke$arity$3(source,/\n/,(-1)))));
});
mug.domain.params.position = (function mug$domain$params$position(text,rdr){
return mug.domain.params.offset(text,cljs.tools.reader.reader_types.get_line_number(rdr),cljs.tools.reader.reader_types.get_column_number(rdr));
});
mug.domain.params.literal_at = (function mug$domain$params$literal_at(source,start,name){
try{var text = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(source,start);
var rdr = cljs.tools.reader.reader_types.indexing_push_back_reader.cljs$core$IFn$_invoke$arity$1(text);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("(",cljs.tools.reader.reader_types.read_char(rdr))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"defparam","defparam",1646841261,null),cljs.tools.reader.edn.read.cljs$core$IFn$_invoke$arity$1(rdr))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(name,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.tools.reader.edn.read.cljs$core$IFn$_invoke$arity$1(rdr))))))))){
while(true){
if(cljs.tools.reader.impl.utils.whitespace_QMARK_(cljs.tools.reader.reader_types.peek_char(rdr))){
cljs.tools.reader.reader_types.read_char(rdr);

continue;
} else {
}
break;
}

var from = mug.domain.params.position(text,rdr);
var value = cljs.tools.reader.edn.read.cljs$core$IFn$_invoke$arity$1(rdr);
var to = mug.domain.params.position(text,rdr);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"from","from",1815293044),(start + from),new cljs.core.Keyword(null,"to","to",192099007),(start + to),new cljs.core.Keyword(null,"value","value",305978217),value], null);
} else {
return null;
}
}catch (e21991){var _ = e21991;
return null;
}});
mug.domain.params.literal_by_span = (function mug$domain$params$literal_by_span(source,p__22026){
var map__22027 = p__22026;
var map__22027__$1 = cljs.core.__destructure_map(map__22027);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22027__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var span = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22027__$1,new cljs.core.Keyword(null,"span","span",1394872991));
return mug.domain.params.literal_at(source,mug.domain.params.offset(source,new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(span),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(span)),name);
});
mug.domain.params.literal_by_name = (function mug$domain$params$literal_by_name(source,name){
var pattern = (""+"(defparam "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name));
var start = clojure.string.index_of.cljs$core$IFn$_invoke$arity$2(source,pattern);
if(cljs.core.truth_((function (){var and__5160__auto__ = start;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(start,clojure.string.last_index_of.cljs$core$IFn$_invoke$arity$2(source,pattern));
} else {
return and__5160__auto__;
}
})())){
return mug.domain.params.literal_at(source,start,name);
} else {
return null;
}
});
mug.domain.params.splice = (function mug$domain$params$splice(source,p__22029,text){
var map__22030 = p__22029;
var map__22030__$1 = cljs.core.__destructure_map(map__22030);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22030__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var to = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22030__$1,new cljs.core.Keyword(null,"to","to",192099007));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(source,(0),from))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(source,to)));
});
mug.domain.params.rewrite = (function mug$domain$params$rewrite(source,name,value){
var temp__5825__auto__ = mug.domain.params.literal_by_name(source,name);
if(cljs.core.truth_(temp__5825__auto__)){
var literal = temp__5825__auto__;
return mug.domain.params.splice(source,literal,cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([value], 0)));
} else {
return null;
}
});
mug.domain.params.values = (function mug$domain$params$values(compiled,declarations,source){
var found = (function (){var iter__5649__auto__ = (function mug$domain$params$values_$_iter__22041(s__22042){
return (new cljs.core.LazySeq(null,(function (){
var s__22042__$1 = s__22042;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__22042__$1);
if(temp__5825__auto__){
var s__22042__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__22042__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__22042__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__22044 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__22043 = (0);
while(true){
if((i__22043 < size__5648__auto__)){
var map__22045 = cljs.core._nth(c__5647__auto__,i__22043);
var map__22045__$1 = cljs.core.__destructure_map(map__22045);
var param = map__22045__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22045__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.chunk_append(b__22044,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [name,mug.domain.params.literal_by_span(compiled,param),mug.domain.params.literal_by_name(source,name)], null));

var G__22073 = (i__22043 + (1));
i__22043 = G__22073;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__22044),mug$domain$params$values_$_iter__22041(cljs.core.chunk_rest(s__22042__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__22044),null);
}
} else {
var map__22046 = cljs.core.first(s__22042__$2);
var map__22046__$1 = cljs.core.__destructure_map(map__22046);
var param = map__22046__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22046__$1,new cljs.core.Keyword(null,"name","name",1843675177));
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [name,mug.domain.params.literal_by_span(compiled,param),mug.domain.params.literal_by_name(source,name)], null),mug$domain$params$values_$_iter__22041(cljs.core.rest(s__22042__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(declarations);
})();
if(cljs.core.every_QMARK_((function (p__22049){
var vec__22050 = p__22049;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22050,(0),null);
var old = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22050,(1),null);
var new$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22050,(2),null);
var and__5160__auto__ = old;
if(cljs.core.truth_(and__5160__auto__)){
return new$;
} else {
return and__5160__auto__;
}
}),found)){
var spliced = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (text,p__22053){
var vec__22055 = p__22053;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22055,(0),null);
var old = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22055,(1),null);
var map__22058 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22055,(2),null);
var map__22058__$1 = cljs.core.__destructure_map(map__22058);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22058__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var to = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22058__$1,new cljs.core.Keyword(null,"to","to",192099007));
return mug.domain.params.splice(text,old,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(source,from,to));
}),compiled,cljs.core.sort_by.cljs$core$IFn$_invoke$arity$3(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"from","from",1815293044),cljs.core.second),cljs.core._GT_,found));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(spliced,source)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__22059){
var vec__22060 = p__22059;
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22060,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22060,(1),null);
var new$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22060,(2),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [name,new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(new$)], null);
})),found);
} else {
return null;
}
} else {
return null;
}
});
