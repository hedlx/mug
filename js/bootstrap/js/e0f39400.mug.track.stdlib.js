goog.provide('mug.track.stdlib');
mug.track.stdlib.seconds = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"seconds",new cljs.core.Keyword(null,"params","params",710516235),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return f32(time) / RATE;"], null));
mug.track.stdlib.norm = mug.track.stdlib.seconds();
mug.track.stdlib.sample = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"sample",new cljs.core.Keyword(null,"params","params",710516235),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return time;"], null));
mug.track.stdlib.index = mug.track.stdlib.sample();
mug.track.stdlib.add_real = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"add-real",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return a + b;"], null));
mug.track.stdlib.mul_real = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"mul-real",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return a * b;"], null));
mug.track.stdlib.mod_real = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"mod-real",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return a - b * floor(a / b);"], null));
mug.track.stdlib.add_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"add-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a + b;"], null));
mug.track.stdlib.mul_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"mul-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a * b;"], null));
mug.track.stdlib.mod_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"mod-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return floorMod(a, b);"], null));
mug.track.stdlib.and_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"and-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a & b;"], null));
mug.track.stdlib.or_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"or-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a | b;"], null));
mug.track.stdlib.xor_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"xor-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a ^ b;"], null));
mug.track.stdlib.shr_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"shr-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a >> (u32(b) & 31u);"], null));
mug.track.stdlib.shl_whole = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"shl-whole",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"b",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"i32",new cljs.core.Keyword(null,"code","code",1586293142),"return a << (u32(b) & 31u);"], null));
mug.track.stdlib.whole_QMARK_ = (function mug$track$stdlib$whole_QMARK_(x){
if(typeof x === 'number'){
return (x === (x | (0)));
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("i32",new cljs.core.Keyword(null,"returns","returns",-615452578).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(x)));
}
});
mug.track.stdlib.combine = (function mug$track$stdlib$combine(numbers,wholes,reals,opts){
if(cljs.core.every_QMARK_(cljs.core.number_QMARK_,opts)){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(numbers,opts);
} else {
var pair = (function (p__39538){
var vec__39539 = p__39538;
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539,(1),null);
var both = vec__39539;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(both))){
return a;
} else {
if(((typeof a === 'number') && (typeof b === 'number'))){
return (numbers.cljs$core$IFn$_invoke$arity$2 ? numbers.cljs$core$IFn$_invoke$arity$2(a,b) : numbers.call(null,a,b));
} else {
if(((mug.track.stdlib.whole_QMARK_(a)) && (mug.track.stdlib.whole_QMARK_(b)))){
return (wholes.cljs$core$IFn$_invoke$arity$2 ? wholes.cljs$core$IFn$_invoke$arity$2(a,b) : wholes.call(null,a,b));
} else {
return (reals.cljs$core$IFn$_invoke$arity$2 ? reals.cljs$core$IFn$_invoke$arity$2(a,b) : reals.call(null,a,b));

}
}
}
});
return cljs.core.ffirst(cljs.core.drop_while.cljs$core$IFn$_invoke$arity$2(cljs.core.next,cljs.core.iterate((function (p1__39537_SHARP_){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(pair,cljs.core.partition_all.cljs$core$IFn$_invoke$arity$2((2),p1__39537_SHARP_));
}),opts)));
}
});
mug.track.stdlib.add = mug.track.stdlibm.signal_form((function() { 
var G__39600__delegate = function (opts){
return mug.track.stdlib.combine(cljs.core._PLUS_,mug.track.stdlib.add_whole,mug.track.stdlib.add_real,opts);
};
var G__39600 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39601__i = 0, G__39601__a = new Array(arguments.length -  0);
while (G__39601__i < G__39601__a.length) {G__39601__a[G__39601__i] = arguments[G__39601__i + 0]; ++G__39601__i;}
  opts = new cljs.core.IndexedSeq(G__39601__a,0,null);
} 
return G__39600__delegate.call(this,opts);};
G__39600.cljs$lang$maxFixedArity = 0;
G__39600.cljs$lang$applyTo = (function (arglist__39602){
var opts = cljs.core.seq(arglist__39602);
return G__39600__delegate(opts);
});
G__39600.cljs$core$IFn$_invoke$arity$variadic = G__39600__delegate;
return G__39600;
})()
);
mug.track.stdlib.mul = mug.track.stdlibm.signal_form((function() { 
var G__39603__delegate = function (opts){
return mug.track.stdlib.combine(cljs.core._STAR_,mug.track.stdlib.mul_whole,mug.track.stdlib.mul_real,opts);
};
var G__39603 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39604__i = 0, G__39604__a = new Array(arguments.length -  0);
while (G__39604__i < G__39604__a.length) {G__39604__a[G__39604__i] = arguments[G__39604__i + 0]; ++G__39604__i;}
  opts = new cljs.core.IndexedSeq(G__39604__a,0,null);
} 
return G__39603__delegate.call(this,opts);};
G__39603.cljs$lang$maxFixedArity = 0;
G__39603.cljs$lang$applyTo = (function (arglist__39605){
var opts = cljs.core.seq(arglist__39605);
return G__39603__delegate(opts);
});
G__39603.cljs$core$IFn$_invoke$arity$variadic = G__39603__delegate;
return G__39603;
})()
);
mug.track.stdlib.mod = mug.track.stdlibm.signal_form((function (x,n){
return mug.track.stdlib.combine(cljs.core.mod,mug.track.stdlib.mod_whole,mug.track.stdlib.mod_real,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,n], null));
}));
mug.track.stdlib.bit_and = mug.track.stdlibm.signal_form((function() { 
var G__39606__delegate = function (opts){
return mug.track.stdlib.combine(cljs.core.bit_and,mug.track.stdlib.and_whole,mug.track.stdlib.and_whole,opts);
};
var G__39606 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39607__i = 0, G__39607__a = new Array(arguments.length -  0);
while (G__39607__i < G__39607__a.length) {G__39607__a[G__39607__i] = arguments[G__39607__i + 0]; ++G__39607__i;}
  opts = new cljs.core.IndexedSeq(G__39607__a,0,null);
} 
return G__39606__delegate.call(this,opts);};
G__39606.cljs$lang$maxFixedArity = 0;
G__39606.cljs$lang$applyTo = (function (arglist__39608){
var opts = cljs.core.seq(arglist__39608);
return G__39606__delegate(opts);
});
G__39606.cljs$core$IFn$_invoke$arity$variadic = G__39606__delegate;
return G__39606;
})()
);
mug.track.stdlib.bit_or = mug.track.stdlibm.signal_form((function() { 
var G__39609__delegate = function (opts){
return mug.track.stdlib.combine(cljs.core.bit_or,mug.track.stdlib.or_whole,mug.track.stdlib.or_whole,opts);
};
var G__39609 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39610__i = 0, G__39610__a = new Array(arguments.length -  0);
while (G__39610__i < G__39610__a.length) {G__39610__a[G__39610__i] = arguments[G__39610__i + 0]; ++G__39610__i;}
  opts = new cljs.core.IndexedSeq(G__39610__a,0,null);
} 
return G__39609__delegate.call(this,opts);};
G__39609.cljs$lang$maxFixedArity = 0;
G__39609.cljs$lang$applyTo = (function (arglist__39611){
var opts = cljs.core.seq(arglist__39611);
return G__39609__delegate(opts);
});
G__39609.cljs$core$IFn$_invoke$arity$variadic = G__39609__delegate;
return G__39609;
})()
);
mug.track.stdlib.bit_xor = mug.track.stdlibm.signal_form((function() { 
var G__39612__delegate = function (opts){
return mug.track.stdlib.combine(cljs.core.bit_xor,mug.track.stdlib.xor_whole,mug.track.stdlib.xor_whole,opts);
};
var G__39612 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__39613__i = 0, G__39613__a = new Array(arguments.length -  0);
while (G__39613__i < G__39613__a.length) {G__39613__a[G__39613__i] = arguments[G__39613__i + 0]; ++G__39613__i;}
  opts = new cljs.core.IndexedSeq(G__39613__a,0,null);
} 
return G__39612__delegate.call(this,opts);};
G__39612.cljs$lang$maxFixedArity = 0;
G__39612.cljs$lang$applyTo = (function (arglist__39614){
var opts = cljs.core.seq(arglist__39614);
return G__39612__delegate(opts);
});
G__39612.cljs$core$IFn$_invoke$arity$variadic = G__39612__delegate;
return G__39612;
})()
);
mug.track.stdlib.shr = mug.track.stdlibm.signal_form((function (x,n){
return mug.track.stdlib.combine(cljs.core.bit_shift_right,mug.track.stdlib.shr_whole,mug.track.stdlib.shr_whole,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,n], null));
}));
mug.track.stdlib.shl = mug.track.stdlibm.signal_form((function (x,n){
return mug.track.stdlib.combine(cljs.core.bit_shift_left,mug.track.stdlib.shl_whole,mug.track.stdlib.shl_whole,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,n], null));
}));
mug.track.stdlib.gain = mug.track.stdlibm.signal_form((function() {
var G__39615 = null;
var G__39615__1 = (function (level){
return (function (p1__39545_SHARP_){
return (mug.track.stdlib.gain.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.gain.cljs$core$IFn$_invoke$arity$2(p1__39545_SHARP_,level) : mug.track.stdlib.gain.call(null,p1__39545_SHARP_,level));
});
});
var G__39615__2 = (function (value,level){
return mug.track.stdlib.mul(level,value);
});
G__39615 = function(value,level){
switch(arguments.length){
case 1:
return G__39615__1.call(this,value);
case 2:
return G__39615__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39615.cljs$core$IFn$_invoke$arity$1 = G__39615__1;
G__39615.cljs$core$IFn$_invoke$arity$2 = G__39615__2;
return G__39615;
})()
);
mug.track.stdlib.byte__GT_signal = mug.track.stdlibm.signal_form((function (x){
return mug.track.stdlib.add(mug.track.stdlib.mul(mug.track.stdlib.mod(x,(256)),((1) / (128))),(-1));
}));
mug.track.stdlib.midi = (function mug$track$stdlib$midi(n){
return ((440) * Math.pow((2),((n - (69)) / (12))));
});
mug.track.stdlib.step = (function mug$track$stdlib$step(bpm,division){
return (((240) / bpm) / division);
});
mug.track.stdlib.steady_phase = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"steady-phase",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"freq",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"let cycles = f32((u32(time) + voice.lead) * cyclesPerSample(freq)) * INV_2_32;\n   return fract(cycles + voice.leadFraction * freq / RATE);"], null));
mug.track.stdlib.running_phase = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"linear","linear",872268697),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"p",new cljs.core.Keyword(null,"type","type",1174270348),"u32"], null)], null),new cljs.core.Keyword(null,"from-start","from-start",721298122),true,new cljs.core.Keyword(null,"name","name",1843675177),"running-phase",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"freq",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"returns","returns",-615452578),"u32",new cljs.core.Keyword(null,"code","code",1586293142),"let now = p;\n   p += cyclesPerSample(freq);\n   return now;"], null));
mug.track.stdlib.cycle_of = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"cycle-of",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"p",new cljs.core.Keyword(null,"type","type",1174270348),"u32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return f32(p) * INV_2_32;"], null));
mug.track.stdlib.phase = mug.track.stdlibm.signal_form((function (freq){
if(typeof freq === 'number'){
return mug.track.stdlib.steady_phase(freq);
} else {
return mug.track.stdlib.cycle_of(mug.track.stdlib.running_phase(freq));
}
}));
mug.track.stdlib.sine_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"sine-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"phase",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"shift",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return sin(TAU * fract(phase + shift / TAU));"], null));
mug.track.stdlib.sine = mug.track.stdlibm.signal_form((function() {
var G__39616 = null;
var G__39616__1 = (function (freq){
return (mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.sine.call(null,freq,(0)));
});
var G__39616__2 = (function (freq,shift){
return mug.track.stdlib.sine_wave(mug.track.stdlib.phase(freq),shift);
});
G__39616 = function(freq,shift){
switch(arguments.length){
case 1:
return G__39616__1.call(this,freq);
case 2:
return G__39616__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39616.cljs$core$IFn$_invoke$arity$1 = G__39616__1;
G__39616.cljs$core$IFn$_invoke$arity$2 = G__39616__2;
return G__39616;
})()
);
mug.track.stdlib.saw_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"saw-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"phase",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"shift",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return 2.0 * fract(phase + shift / TAU + 0.5) - 1.0;"], null));
mug.track.stdlib.saw = mug.track.stdlibm.signal_form((function() {
var G__39617 = null;
var G__39617__1 = (function (freq){
return (mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.saw.call(null,freq,(0)));
});
var G__39617__2 = (function (freq,shift){
return mug.track.stdlib.saw_wave(mug.track.stdlib.phase(freq),shift);
});
G__39617 = function(freq,shift){
switch(arguments.length){
case 1:
return G__39617__1.call(this,freq);
case 2:
return G__39617__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39617.cljs$core$IFn$_invoke$arity$1 = G__39617__1;
G__39617.cljs$core$IFn$_invoke$arity$2 = G__39617__2;
return G__39617;
})()
);
mug.track.stdlib.pulse_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"pulse-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"phase",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"width",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"shift",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return select(-1.0, 1.0, fract(phase + shift / TAU) < width);"], null));
mug.track.stdlib.pulse = mug.track.stdlibm.signal_form((function() {
var G__39618 = null;
var G__39618__2 = (function (freq,width){
return (mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.pulse.cljs$core$IFn$_invoke$arity$3(freq,width,(0)) : mug.track.stdlib.pulse.call(null,freq,width,(0)));
});
var G__39618__3 = (function (freq,width,shift){
return mug.track.stdlib.pulse_wave(mug.track.stdlib.phase(freq),width,shift);
});
G__39618 = function(freq,width,shift){
switch(arguments.length){
case 2:
return G__39618__2.call(this,freq,width);
case 3:
return G__39618__3.call(this,freq,width,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39618.cljs$core$IFn$_invoke$arity$2 = G__39618__2;
G__39618.cljs$core$IFn$_invoke$arity$3 = G__39618__3;
return G__39618;
})()
);
mug.track.stdlib.square = mug.track.stdlibm.signal_form((function() {
var G__39619 = null;
var G__39619__1 = (function (freq){
return (mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.square.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.square.call(null,freq,(0)));
});
var G__39619__2 = (function (freq,shift){
return mug.track.stdlib.pulse(freq,0.5,shift);
});
G__39619 = function(freq,shift){
switch(arguments.length){
case 1:
return G__39619__1.call(this,freq);
case 2:
return G__39619__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39619.cljs$core$IFn$_invoke$arity$1 = G__39619__1;
G__39619.cljs$core$IFn$_invoke$arity$2 = G__39619__2;
return G__39619;
})()
);
mug.track.stdlib.triangle_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"triangle-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"phase",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"shift",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return 1.0 - 4.0 * abs(fract(phase + shift / TAU + 0.25) - 0.5);"], null));
mug.track.stdlib.triangle = mug.track.stdlibm.signal_form((function() {
var G__39620 = null;
var G__39620__1 = (function (freq){
return (mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.triangle.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.track.stdlib.triangle.call(null,freq,(0)));
});
var G__39620__2 = (function (freq,shift){
return mug.track.stdlib.triangle_wave(mug.track.stdlib.phase(freq),shift);
});
G__39620 = function(freq,shift){
switch(arguments.length){
case 1:
return G__39620__1.call(this,freq);
case 2:
return G__39620__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39620.cljs$core$IFn$_invoke$arity$1 = G__39620__1;
G__39620.cljs$core$IFn$_invoke$arity$2 = G__39620__2;
return G__39620;
})()
);
mug.track.stdlib.noise_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"noise-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"seed",new cljs.core.Keyword(null,"type","type",1174270348),"i32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return f32(pcgHash(u32(time) ^ pcgHash(u32(seed)))) / 2147483648.0 - 1.0;"], null));
mug.track.stdlib.noise = mug.track.stdlibm.signal_form((function() {
var G__39621 = null;
var G__39621__0 = (function (){
return (mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1 ? mug.track.stdlib.noise.cljs$core$IFn$_invoke$arity$1((0)) : mug.track.stdlib.noise.call(null,(0)));
});
var G__39621__1 = (function (seed){
return mug.track.stdlib.noise_wave(seed);
});
G__39621 = function(seed){
switch(arguments.length){
case 0:
return G__39621__0.call(this);
case 1:
return G__39621__1.call(this,seed);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39621.cljs$core$IFn$_invoke$arity$0 = G__39621__0;
G__39621.cljs$core$IFn$_invoke$arity$1 = G__39621__1;
return G__39621;
})()
);
mug.track.stdlib.tanh_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"tanh-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"drive",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"x",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return tanh(clamp(drive * x, -15.0, 15.0));"], null));
mug.track.stdlib.tanh = mug.track.stdlibm.signal_form((function() {
var G__39622 = null;
var G__39622__1 = (function (input){
return (mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2 ? mug.track.stdlib.tanh.cljs$core$IFn$_invoke$arity$2((1),input) : mug.track.stdlib.tanh.call(null,(1),input));
});
var G__39622__2 = (function (drive,input){
return mug.track.stdlib.tanh_wave(drive,input);
});
G__39622 = function(drive,input){
switch(arguments.length){
case 1:
return G__39622__1.call(this,drive);
case 2:
return G__39622__2.call(this,drive,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39622.cljs$core$IFn$_invoke$arity$1 = G__39622__1;
G__39622.cljs$core$IFn$_invoke$arity$2 = G__39622__2;
return G__39622;
})()
);
mug.track.stdlib.svf = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"linear","linear",872268697),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"band",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"low",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"name","name",1843675177),"svf",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"cutoff",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"q",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"x",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"high",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"let k = 1.0 / max(0.01, q);\n   let g = tan(PI * min(0.49 * RATE, max(1.0, cutoff)) / RATE);\n   let b = (band + g * (x - low)) / (1.0 + g * (g + k));\n   let l = low + g * b;\n   band = 2.0 * b - band;\n   low = 2.0 * l - low;\n   return select(l, x - k * b - l, high > 0.5);"], null));
mug.track.stdlib.lpf = mug.track.stdlibm.signal_form((function() {
var G__39623 = null;
var G__39623__2 = (function (cutoff,input){
return (mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.lpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.lpf.call(null,cutoff,0.7071,input));
});
var G__39623__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(cutoff,q,input,(0));
});
G__39623 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__39623__2.call(this,cutoff,q);
case 3:
return G__39623__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39623.cljs$core$IFn$_invoke$arity$2 = G__39623__2;
G__39623.cljs$core$IFn$_invoke$arity$3 = G__39623__3;
return G__39623;
})()
);
mug.track.stdlib.hpf = mug.track.stdlibm.signal_form((function() {
var G__39624 = null;
var G__39624__2 = (function (cutoff,input){
return (mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3 ? mug.track.stdlib.hpf.cljs$core$IFn$_invoke$arity$3(cutoff,0.7071,input) : mug.track.stdlib.hpf.call(null,cutoff,0.7071,input));
});
var G__39624__3 = (function (cutoff,q,input){
return mug.track.stdlib.svf(cutoff,q,input,(1));
});
G__39624 = function(cutoff,q,input){
switch(arguments.length){
case 2:
return G__39624__2.call(this,cutoff,q);
case 3:
return G__39624__3.call(this,cutoff,q,input);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__39624.cljs$core$IFn$_invoke$arity$2 = G__39624__2;
G__39624.cljs$core$IFn$_invoke$arity$3 = G__39624__3;
return G__39624;
})()
);
mug.track.stdlib.delay = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"delay",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"time",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"x",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return past_x(round(time * RATE) / RATE);"], null));
mug.track.stdlib.stereo = (function mug$track$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.track.stdlib.mono = (function mug$track$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
return mug.track.stdlib.mul(0.5,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mug.track.stdlib.add,signal));
} else {
return signal;
}
});
mug.track.stdlib.pan_left = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"pan-left",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"x",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"position",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return x * cos((position + 1.0) * QUARTER_PI);"], null));
mug.track.stdlib.pan_right = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"pan-right",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"x",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"position",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return x * sin((position + 1.0) * QUARTER_PI);"], null));
mug.track.stdlib.pan = (function mug$track$stdlib$pan(signal,position){
var vec__39558 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39558,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39558,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [mug.track.stdlib.pan_left(left,position),mug.track.stdlib.pan_right(right,position)], null);
});
mug.track.stdlib.grid = (function mug$track$stdlib$grid(len,pattern){
return cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,x){
if((!((x == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(i * len),x], null);
} else {
return null;
}
}),pattern);
});
mug.track.stdlib.gate_wave = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"gate-wave",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"gate",new cljs.core.Keyword(null,"type","type",1174270348),"events"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"let latest = latestEvent(gate);\n   return select(0.0, 1.0, latest >= 0 && eventLength(gate, latest, latest) < eventValue(gate, latest));"], null));
mug.track.stdlib.gate_of = (function mug$track$stdlib$gate_of(events){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([mug.track.stdlib.gate_wave(events),events], 0));
});
mug.track.stdlib.gate = (function mug$track$stdlib$gate(var_args){
var G__39562 = arguments.length;
switch (G__39562) {
case 1:
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 3:
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 2:
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$1 = (function (notes){
return mug.track.stdlib.gate_of(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__39563){
var vec__39564 = p__39563;
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39564,(0),null);
var len = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39564,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [onset,len], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,notes))], null));
}));

(mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$3 = (function (len,pattern,width){
return mug.track.stdlib.gate_of(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.vec((function (){var iter__5649__auto__ = (function mug$track$stdlib$iter__39567(s__39568){
return (new cljs.core.LazySeq(null,(function (){
var s__39568__$1 = s__39568;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__39568__$1);
if(temp__5825__auto__){
var s__39568__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__39568__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39568__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39570 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39569 = (0);
while(true){
if((i__39569 < size__5648__auto__)){
var vec__39571 = cljs.core._nth(c__5647__auto__,i__39569);
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39571,(0),null);
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39571,(1),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = on;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2((0),on);
} else {
return and__5160__auto__;
}
})())){
cljs.core.chunk_append(b__39570,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [onset,(width * len)], null));

var G__39626 = (i__39569 + (1));
i__39569 = G__39626;
continue;
} else {
var G__39627 = (i__39569 + (1));
i__39569 = G__39627;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39570),mug$track$stdlib$iter__39567(cljs.core.chunk_rest(s__39568__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39570),null);
}
} else {
var vec__39574 = cljs.core.first(s__39568__$2);
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39574,(0),null);
var on = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39574,(1),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = on;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2((0),on);
} else {
return and__5160__auto__;
}
})())){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [onset,(width * len)], null),mug$track$stdlib$iter__39567(cljs.core.rest(s__39568__$2)));
} else {
var G__39628 = cljs.core.rest(s__39568__$2);
s__39568__$1 = G__39628;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(mug.track.stdlib.grid(len,pattern));
})()),new cljs.core.Keyword(null,"period","period",-352129191),(len * cljs.core.count(pattern))], null));
}));

(mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$2 = (function (len,pattern){
return mug.track.stdlib.gate.cljs$core$IFn$_invoke$arity$3(len,pattern,0.5);
}));

(mug.track.stdlib.gate.cljs$lang$maxFixedArity = 3);

mug.track.stdlib.since = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"since",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"gate",new cljs.core.Keyword(null,"type","type",1174270348),"events"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"let latest = latestEvent(gate);\n   if (latest < 0) { return LONG_AGO; }\n   return eventLength(gate, latest, latest);"], null));
mug.track.stdlib.adsr = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"store","store",1512230022),true,new cljs.core.Keyword(null,"name","name",1843675177),"adsr",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"a",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"d",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"s",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"r",new cljs.core.Keyword(null,"type","type",1174270348),"f32"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"gate",new cljs.core.Keyword(null,"type","type",1174270348),"events"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return envelope(gate, a, d, s, r);"], null));
mug.track.stdlib.stepped = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"stepped",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"points",new cljs.core.Keyword(null,"type","type",1174270348),"events"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"let latest = latestEvent(points);\n   if (latest < 0) { return 0.0; }\n   return eventValue(points, latest);"], null));
mug.track.stdlib.level = (function mug$track$stdlib$level(notes){
return mug.track.stdlib.stepped(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__39577){
var vec__39578 = p__39577;
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39578,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39578,(1),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39578,(2),null);
var velocity = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39578,(3),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [onset,(((!((velocity == null))))?velocity:(1))], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,notes))], null));
});
mug.track.stdlib.sloped = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"sloped",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"points",new cljs.core.Keyword(null,"type","type",1174270348),"events"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"let latest = latestEvent(points);\n   if (latest < 0) { return eventValue(points, 0); }\n   if (latest == i32(tab[points]) - 1) { return eventValue(points, latest); }\n   let since = samplesSince(points, latest);\n   let length = since - samplesSince(points, latest + 1);\n   return mix(eventValue(points, latest), eventValue(points, latest + 1), since / length);"], null));
mug.track.stdlib.curve = (function mug$track$stdlib$curve(points){
if(cljs.core.empty_QMARK_(points)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("curve: needs at least one point",cljs.core.PersistentArrayMap.EMPTY);
} else {
}

return mug.track.stdlib.sloped(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,points))], null));
});
mug.track.stdlib.played = mug.track.stdlibm.custom(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"played",new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"line",new cljs.core.Keyword(null,"type","type",1174270348),"notes"], null)], null),new cljs.core.Keyword(null,"linear","linear",872268697),null,new cljs.core.Keyword(null,"returns","returns",-615452578),"f32",new cljs.core.Keyword(null,"code","code",1586293142),"return line;"], null));
mug.track.stdlib.play = (function mug$track$stdlib$play(notes,osc,args){
var notes__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__39582){
var vec__39583 = p__39582;
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39583,(0),null);
var freq = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39583,(1),null);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"onset","onset",1812676224),onset,new cljs.core.Keyword(null,"freq","freq",-1855845278),freq,new cljs.core.Keyword(null,"signal","signal",-1984951589),(((freq > (0)))?cljs.core.apply.cljs$core$IFn$_invoke$arity$3(osc,freq,args):null)], null);
}),new cljs.core.Keyword(null,"notes","notes",-1039600523).cljs$core$IFn$_invoke$arity$1(notes));
var side = (function (i){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39581_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(p1__39581_SHARP_,new cljs.core.Keyword(null,"signal","signal",-1984951589),(function (signal){
if(cljs.core.vector_QMARK_(signal)){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(signal,i);
} else {
return signal;
}
}));
}),notes__$1);
});
if(cljs.core.truth_(cljs.core.some(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.vector_QMARK_,new cljs.core.Keyword(null,"signal","signal",-1984951589)),notes__$1))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [side((0)),side((1))], null);
} else {
return notes__$1;
}
});
mug.track.stdlib.seq = (function mug$track$stdlib$seq(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39629 = arguments.length;
var i__5898__auto___39630 = (0);
while(true){
if((i__5898__auto___39630 < len__5897__auto___39629)){
args__5903__auto__.push((arguments[i__5898__auto___39630]));

var G__39631 = (i__5898__auto___39630 + (1));
i__5898__auto___39630 = G__39631;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(mug.track.stdlib.seq.cljs$core$IFn$_invoke$arity$variadic = (function (notes_or_len,args){
var grid_QMARK_ = typeof notes_or_len === 'number';
var vec__39589 = ((grid_QMARK_)?args:cljs.core.cons(null,args));
var seq__39590 = cljs.core.seq(vec__39589);
var first__39591 = cljs.core.first(seq__39590);
var seq__39590__$1 = cljs.core.next(seq__39590);
var pattern = first__39591;
var first__39591__$1 = cljs.core.first(seq__39590__$1);
var seq__39590__$2 = cljs.core.next(seq__39590__$1);
var osc = first__39591__$1;
var args__$1 = seq__39590__$2;
var line = ((grid_QMARK_)?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"notes","notes",-1039600523),mug.track.stdlib.grid(notes_or_len,pattern),new cljs.core.Keyword(null,"period","period",-352129191),(notes_or_len * cljs.core.count(pattern))], null):new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"notes","notes",-1039600523),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__39592){
var vec__39593 = p__39592;
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39593,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39593,(1),null);
var pitch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39593,(2),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [onset,mug.track.stdlib.midi(pitch)], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,notes_or_len))], null));
var notes = mug.track.stdlib.play(line,osc,args__$1);
var wave = (function (p1__39586_SHARP_){
return mug.track.stdlib.played(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(line,new cljs.core.Keyword(null,"notes","notes",-1039600523),p1__39586_SHARP_));
});
if(cljs.core.vector_QMARK_(cljs.core.first(notes))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(wave,notes);
} else {
return wave(notes);
}
}));

(mug.track.stdlib.seq.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(mug.track.stdlib.seq.cljs$lang$applyTo = (function (seq39587){
var G__39588 = cljs.core.first(seq39587);
var seq39587__$1 = cljs.core.next(seq39587);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39588,seq39587__$1);
}));

mug.track.stdlib.line_end = (function mug$track$stdlib$line_end(line){
var vec__39596 = cljs.core.peek(line);
var onset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39596,(0),null);
var len = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39596,(1),null);
if(cljs.core.truth_(onset)){
return (onset + len);
} else {
-Infinity}
});
mug.track.stdlib.voices = (function mug$track$stdlib$voices(notes,n){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (lines,note){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(lines,cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.min_key,(function (p1__39599_SHARP_){
return mug.track.stdlib.line_end((lines.cljs$core$IFn$_invoke$arity$1 ? lines.cljs$core$IFn$_invoke$arity$1(p1__39599_SHARP_) : lines.call(null,p1__39599_SHARP_)));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(n)),cljs.core.conj,note);
}),cljs.core.vec(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(n,cljs.core.PersistentVector.EMPTY)),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,notes));
});
