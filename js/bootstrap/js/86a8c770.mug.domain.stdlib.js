goog.provide('mug.domain.stdlib');
mug.domain.stdlib.rate = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((8000));
mug.domain.stdlib.norm = (function mug$domain$stdlib$norm(t){
return (t / cljs.core.deref(mug.domain.stdlib.rate));
});
mug.domain.stdlib.byte__GT_signal = (function mug$domain$stdlib$byte__GT_signal(x){
return ((cljs.core.mod(x,(256)) - (128)) / (128));
});
mug.domain.stdlib.unwrap = (function mug$domain$stdlib$unwrap(fnt){
return (fnt.cljs$core$IFn$_invoke$arity$0 ? fnt.cljs$core$IFn$_invoke$arity$0() : fnt.call(null));
});
mug.domain.stdlib.sine$ = (function mug$domain$stdlib$sine$(freq,shift,fnt){
var nt = mug.domain.stdlib.norm(mug.domain.stdlib.unwrap(fnt));
return Math.sin((((((2) * Math.PI) * nt) * freq) + shift));
});
mug.domain.stdlib.sine = mug.domain.stdlibm.signal_form((function() {
var G__21526 = null;
var G__21526__1 = (function (freq){
return (mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.sine.call(null,freq,(0)));
});
var G__21526__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.sine$,freq,shift);
});
G__21526 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21526__1.call(this,freq);
case 2:
return G__21526__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21526.cljs$core$IFn$_invoke$arity$1 = G__21526__1;
G__21526.cljs$core$IFn$_invoke$arity$2 = G__21526__2;
return G__21526;
})()
);
mug.domain.stdlib.saw$ = (function mug$domain$stdlib$saw$(freq,shift,fnt){
var nt = mug.domain.stdlib.norm((mug.domain.stdlib.unwrap(fnt) + shift));
var trunc = Math.trunc((0.5 + (nt * freq)));
return (((nt * freq) - trunc) * (2));
});
mug.domain.stdlib.saw = mug.domain.stdlibm.signal_form((function() {
var G__21548 = null;
var G__21548__1 = (function (freq){
return (mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.saw.call(null,freq,(0)));
});
var G__21548__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.saw$,freq,shift);
});
G__21548 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21548__1.call(this,freq);
case 2:
return G__21548__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21548.cljs$core$IFn$_invoke$arity$1 = G__21548__1;
G__21548.cljs$core$IFn$_invoke$arity$2 = G__21548__2;
return G__21548;
})()
);
mug.domain.stdlib.gain = mug.domain.stdlibm.signal_form((function() {
var G__21553 = null;
var G__21553__1 = (function (level){
return (function (p1__21496_SHARP_){
return (level * p1__21496_SHARP_);
});
});
var G__21553__2 = (function (value,level){
if(cljs.core.fn_QMARK_(value)){
return (function (p1__21495_SHARP_){
return (level * (value.cljs$core$IFn$_invoke$arity$1 ? value.cljs$core$IFn$_invoke$arity$1(p1__21495_SHARP_) : value.call(null,p1__21495_SHARP_)));
});
} else {
return (level * value);
}
});
G__21553 = function(value,level){
switch(arguments.length){
case 1:
return G__21553__1.call(this,value);
case 2:
return G__21553__2.call(this,value,level);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21553.cljs$core$IFn$_invoke$arity$1 = G__21553__1;
G__21553.cljs$core$IFn$_invoke$arity$2 = G__21553__2;
return G__21553;
})()
);
mug.domain.stdlib.add = mug.domain.stdlibm.signal_form((function() { 
var G__21566__delegate = function (opts){
return (function (fnt){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21500_SHARP_){
return (p1__21500_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__21500_SHARP_.cljs$core$IFn$_invoke$arity$1(fnt) : p1__21500_SHARP_.call(null,fnt));
}),opts));
});
};
var G__21566 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21567__i = 0, G__21567__a = new Array(arguments.length -  0);
while (G__21567__i < G__21567__a.length) {G__21567__a[G__21567__i] = arguments[G__21567__i + 0]; ++G__21567__i;}
  opts = new cljs.core.IndexedSeq(G__21567__a,0,null);
} 
return G__21566__delegate.call(this,opts);};
G__21566.cljs$lang$maxFixedArity = 0;
G__21566.cljs$lang$applyTo = (function (arglist__21568){
var opts = cljs.core.seq(arglist__21568);
return G__21566__delegate(opts);
});
G__21566.cljs$core$IFn$_invoke$arity$variadic = G__21566__delegate;
return G__21566;
})()
);
mug.domain.stdlib.stereo = (function mug$domain$stdlib$stereo(left,right){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [left,right], null);
});
mug.domain.stdlib.mono = (function mug$domain$stdlib$mono(signal){
if(cljs.core.vector_QMARK_(signal)){
var vec__21505 = signal;
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21505,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21505,(1),null);
return (function (fnt){
return (((left.cljs$core$IFn$_invoke$arity$1 ? left.cljs$core$IFn$_invoke$arity$1(fnt) : left.call(null,fnt)) + (right.cljs$core$IFn$_invoke$arity$1 ? right.cljs$core$IFn$_invoke$arity$1(fnt) : right.call(null,fnt))) / (2));
});
} else {
return signal;
}
});
mug.domain.stdlib.angle = (function mug$domain$stdlib$angle(position,fnt){
return ((((cljs.core.fn_QMARK_(position))?(position.cljs$core$IFn$_invoke$arity$1 ? position.cljs$core$IFn$_invoke$arity$1(fnt) : position.call(null,fnt)):position) + (1)) * (Math.PI / (4)));
});
mug.domain.stdlib.pan = (function mug$domain$stdlib$pan(signal,position){
var vec__21514 = ((cljs.core.vector_QMARK_(signal))?signal:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [signal,signal], null));
var left = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21514,(0),null);
var right = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21514,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (fnt){
return ((left.cljs$core$IFn$_invoke$arity$1 ? left.cljs$core$IFn$_invoke$arity$1(fnt) : left.call(null,fnt)) * Math.cos(mug.domain.stdlib.angle(position,fnt)));
}),(function (fnt){
return ((right.cljs$core$IFn$_invoke$arity$1 ? right.cljs$core$IFn$_invoke$arity$1(fnt) : right.call(null,fnt)) * Math.sin(mug.domain.stdlib.angle(position,fnt)));
})], null);
});
