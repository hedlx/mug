goog.provide('mug.domain.params');
mug.domain.params.declared = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
mug.domain.params.overrides = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
mug.domain.params.reset = (function mug$domain$params$reset(values){
cljs.core.reset_BANG_(mug.domain.params.declared,cljs.core.PersistentVector.EMPTY);

return cljs.core.reset_BANG_(mug.domain.params.overrides,values);
});
mug.domain.params.infer = (function mug$domain$params$infer(value,p__21859){
var map__21866 = p__21859;
var map__21866__$1 = cljs.core.__destructure_map(map__21866);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21866__$1,new cljs.core.Keyword(null,"options","options",99638489));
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
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(column - (1)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21870_SHARP_){
return (cljs.core.count(p1__21870_SHARP_) + (1));
}),cljs.core.take.cljs$core$IFn$_invoke$arity$2((line - (1)),clojure.string.split.cljs$core$IFn$_invoke$arity$3(source,/\n/,(-1)))));
});
mug.domain.params.position = (function mug$domain$params$position(text,rdr){
return mug.domain.params.offset(text,cljs.tools.reader.reader_types.get_line_number(rdr),cljs.tools.reader.reader_types.get_column_number(rdr));
});
mug.domain.params.rewrite = (function mug$domain$params$rewrite(source,p__21875,value){
var map__21876 = p__21875;
var map__21876__$1 = cljs.core.__destructure_map(map__21876);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21876__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var span = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21876__$1,new cljs.core.Keyword(null,"span","span",1394872991));
try{var start = mug.domain.params.offset(source,new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(span),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(span));
var text = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(source,start);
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
var _ = cljs.tools.reader.edn.read.cljs$core$IFn$_invoke$arity$1(rdr);
var to = mug.domain.params.position(text,rdr);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(source,(0),(start + from)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([value], 0)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(source,(start + to))));
} else {
return null;
}
}catch (e21877){var _ = e21877;
return null;
}});
