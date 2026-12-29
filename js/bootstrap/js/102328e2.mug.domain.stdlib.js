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
var G__21324 = null;
var G__21324__1 = (function (freq){
return (mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.sine.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.sine.call(null,freq,(0)));
});
var G__21324__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.sine$,freq,shift);
});
G__21324 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21324__1.call(this,freq);
case 2:
return G__21324__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21324.cljs$core$IFn$_invoke$arity$1 = G__21324__1;
G__21324.cljs$core$IFn$_invoke$arity$2 = G__21324__2;
return G__21324;
})()
);
mug.domain.stdlib.saw$ = (function mug$domain$stdlib$saw$(freq,shift,fnt){
var nt = mug.domain.stdlib.norm((mug.domain.stdlib.unwrap(fnt) + shift));
var trunc = Math.trunc((0.5 + (nt * freq)));
return (((nt * freq) - trunc) * (2));
});
mug.domain.stdlib.saw = mug.domain.stdlibm.signal_form((function() {
var G__21326 = null;
var G__21326__1 = (function (freq){
return (mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2 ? mug.domain.stdlib.saw.cljs$core$IFn$_invoke$arity$2(freq,(0)) : mug.domain.stdlib.saw.call(null,freq,(0)));
});
var G__21326__2 = (function (freq,shift){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$3(mug.domain.stdlib.saw$,freq,shift);
});
G__21326 = function(freq,shift){
switch(arguments.length){
case 1:
return G__21326__1.call(this,freq);
case 2:
return G__21326__2.call(this,freq,shift);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21326.cljs$core$IFn$_invoke$arity$1 = G__21326__1;
G__21326.cljs$core$IFn$_invoke$arity$2 = G__21326__2;
return G__21326;
})()
);
mug.domain.stdlib.gain = (function mug$domain$stdlib$gain(var_args){
var G__21313 = arguments.length;
switch (G__21313) {
case 2:
return mug.domain.stdlib.gain.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return mug.domain.stdlib.gain.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(mug.domain.stdlib.gain.cljs$core$IFn$_invoke$arity$2 = (function (value,level){
return (level * value);
}));

(mug.domain.stdlib.gain.cljs$core$IFn$_invoke$arity$1 = (function (level){
return (function (p1__21311_SHARP_){
return (level * p1__21311_SHARP_);
});
}));

(mug.domain.stdlib.gain.cljs$lang$maxFixedArity = 2);

mug.domain.stdlib.add = mug.domain.stdlibm.signal_form((function() { 
var G__21333__delegate = function (opts){
return (function (fnt){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21323_SHARP_){
return (p1__21323_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__21323_SHARP_.cljs$core$IFn$_invoke$arity$1(fnt) : p1__21323_SHARP_.call(null,fnt));
}),opts));
});
};
var G__21333 = function (var_args){
var opts = null;
if (arguments.length > 0) {
var G__21334__i = 0, G__21334__a = new Array(arguments.length -  0);
while (G__21334__i < G__21334__a.length) {G__21334__a[G__21334__i] = arguments[G__21334__i + 0]; ++G__21334__i;}
  opts = new cljs.core.IndexedSeq(G__21334__a,0,null);
} 
return G__21333__delegate.call(this,opts);};
G__21333.cljs$lang$maxFixedArity = 0;
G__21333.cljs$lang$applyTo = (function (arglist__21335){
var opts = cljs.core.seq(arglist__21335);
return G__21333__delegate(opts);
});
G__21333.cljs$core$IFn$_invoke$arity$variadic = G__21333__delegate;
return G__21333;
})()
);
