// Compiled by ClojureScript 1.11.132 {:optimizations :simple}
goog.provide('cljs.repl');
goog.require('cljs.core');
goog.require('cljs.spec.alpha');
goog.require('goog.string');
goog.require('goog.string.format');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__4327){
var map__4328 = p__4327;
var map__4328__$1 = cljs.core.__destructure_map.call(null,map__4328);
var m = map__4328__$1;
var n = cljs.core.get.call(null,map__4328__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.call(null,map__4328__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.call(null,"-------------------------");

cljs.core.println.call(null,(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5825__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5825__auto__)){
var ns = temp__5825__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})());

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.call(null,"Protocol");
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__4329_4357 = cljs.core.seq.call(null,new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__4330_4358 = null;
var count__4331_4359 = (0);
var i__4332_4360 = (0);
while(true){
if((i__4332_4360 < count__4331_4359)){
var f_4361 = cljs.core._nth.call(null,chunk__4330_4358,i__4332_4360);
cljs.core.println.call(null,"  ",f_4361);


var G__4362 = seq__4329_4357;
var G__4363 = chunk__4330_4358;
var G__4364 = count__4331_4359;
var G__4365 = (i__4332_4360 + (1));
seq__4329_4357 = G__4362;
chunk__4330_4358 = G__4363;
count__4331_4359 = G__4364;
i__4332_4360 = G__4365;
continue;
} else {
var temp__5825__auto___4366 = cljs.core.seq.call(null,seq__4329_4357);
if(temp__5825__auto___4366){
var seq__4329_4367__$1 = temp__5825__auto___4366;
if(cljs.core.chunked_seq_QMARK_.call(null,seq__4329_4367__$1)){
var c__5525__auto___4368 = cljs.core.chunk_first.call(null,seq__4329_4367__$1);
var G__4369 = cljs.core.chunk_rest.call(null,seq__4329_4367__$1);
var G__4370 = c__5525__auto___4368;
var G__4371 = cljs.core.count.call(null,c__5525__auto___4368);
var G__4372 = (0);
seq__4329_4357 = G__4369;
chunk__4330_4358 = G__4370;
count__4331_4359 = G__4371;
i__4332_4360 = G__4372;
continue;
} else {
var f_4373 = cljs.core.first.call(null,seq__4329_4367__$1);
cljs.core.println.call(null,"  ",f_4373);


var G__4374 = cljs.core.next.call(null,seq__4329_4367__$1);
var G__4375 = null;
var G__4376 = (0);
var G__4377 = (0);
seq__4329_4357 = G__4374;
chunk__4330_4358 = G__4375;
count__4331_4359 = G__4376;
i__4332_4360 = G__4377;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_4378 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.call(null,arglists_4378);
} else {
cljs.core.prn.call(null,((cljs.core._EQ_.call(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first.call(null,arglists_4378)))?cljs.core.second.call(null,arglists_4378):arglists_4378));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.call(null,"Special Form");

cljs.core.println.call(null," ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m));

if(cljs.core.contains_QMARK_.call(null,m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.call(null,["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join(''));
} else {
return null;
}
} else {
return cljs.core.println.call(null,["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join(''));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.call(null,"Macro");
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.call(null,"Spec");
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.call(null,"REPL Special Function");
} else {
}

cljs.core.println.call(null," ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__4333_4379 = cljs.core.seq.call(null,new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__4334_4380 = null;
var count__4335_4381 = (0);
var i__4336_4382 = (0);
while(true){
if((i__4336_4382 < count__4335_4381)){
var vec__4345_4383 = cljs.core._nth.call(null,chunk__4334_4380,i__4336_4382);
var name_4384 = cljs.core.nth.call(null,vec__4345_4383,(0),null);
var map__4348_4385 = cljs.core.nth.call(null,vec__4345_4383,(1),null);
var map__4348_4386__$1 = cljs.core.__destructure_map.call(null,map__4348_4385);
var doc_4387 = cljs.core.get.call(null,map__4348_4386__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_4388 = cljs.core.get.call(null,map__4348_4386__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println.call(null);

cljs.core.println.call(null," ",name_4384);

cljs.core.println.call(null," ",arglists_4388);

if(cljs.core.truth_(doc_4387)){
cljs.core.println.call(null," ",doc_4387);
} else {
}


var G__4389 = seq__4333_4379;
var G__4390 = chunk__4334_4380;
var G__4391 = count__4335_4381;
var G__4392 = (i__4336_4382 + (1));
seq__4333_4379 = G__4389;
chunk__4334_4380 = G__4390;
count__4335_4381 = G__4391;
i__4336_4382 = G__4392;
continue;
} else {
var temp__5825__auto___4393 = cljs.core.seq.call(null,seq__4333_4379);
if(temp__5825__auto___4393){
var seq__4333_4394__$1 = temp__5825__auto___4393;
if(cljs.core.chunked_seq_QMARK_.call(null,seq__4333_4394__$1)){
var c__5525__auto___4395 = cljs.core.chunk_first.call(null,seq__4333_4394__$1);
var G__4396 = cljs.core.chunk_rest.call(null,seq__4333_4394__$1);
var G__4397 = c__5525__auto___4395;
var G__4398 = cljs.core.count.call(null,c__5525__auto___4395);
var G__4399 = (0);
seq__4333_4379 = G__4396;
chunk__4334_4380 = G__4397;
count__4335_4381 = G__4398;
i__4336_4382 = G__4399;
continue;
} else {
var vec__4349_4400 = cljs.core.first.call(null,seq__4333_4394__$1);
var name_4401 = cljs.core.nth.call(null,vec__4349_4400,(0),null);
var map__4352_4402 = cljs.core.nth.call(null,vec__4349_4400,(1),null);
var map__4352_4403__$1 = cljs.core.__destructure_map.call(null,map__4352_4402);
var doc_4404 = cljs.core.get.call(null,map__4352_4403__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_4405 = cljs.core.get.call(null,map__4352_4403__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println.call(null);

cljs.core.println.call(null," ",name_4401);

cljs.core.println.call(null," ",arglists_4405);

if(cljs.core.truth_(doc_4404)){
cljs.core.println.call(null," ",doc_4404);
} else {
}


var G__4406 = cljs.core.next.call(null,seq__4333_4394__$1);
var G__4407 = null;
var G__4408 = (0);
var G__4409 = (0);
seq__4333_4379 = G__4406;
chunk__4334_4380 = G__4407;
count__4335_4381 = G__4408;
i__4336_4382 = G__4409;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5825__auto__ = cljs.spec.alpha.get_spec.call(null,cljs.core.symbol.call(null,cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name.call(null,n)),cljs.core.name.call(null,nm)));
if(cljs.core.truth_(temp__5825__auto__)){
var fnspec = temp__5825__auto__;
cljs.core.print.call(null,"Spec");

var seq__4353 = cljs.core.seq.call(null,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__4354 = null;
var count__4355 = (0);
var i__4356 = (0);
while(true){
if((i__4356 < count__4355)){
var role = cljs.core._nth.call(null,chunk__4354,i__4356);
var temp__5825__auto___4410__$1 = cljs.core.get.call(null,fnspec,role);
if(cljs.core.truth_(temp__5825__auto___4410__$1)){
var spec_4411 = temp__5825__auto___4410__$1;
cljs.core.print.call(null,["\n ",cljs.core.name.call(null,role),":"].join(''),cljs.spec.alpha.describe.call(null,spec_4411));
} else {
}


var G__4412 = seq__4353;
var G__4413 = chunk__4354;
var G__4414 = count__4355;
var G__4415 = (i__4356 + (1));
seq__4353 = G__4412;
chunk__4354 = G__4413;
count__4355 = G__4414;
i__4356 = G__4415;
continue;
} else {
var temp__5825__auto____$1 = cljs.core.seq.call(null,seq__4353);
if(temp__5825__auto____$1){
var seq__4353__$1 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_.call(null,seq__4353__$1)){
var c__5525__auto__ = cljs.core.chunk_first.call(null,seq__4353__$1);
var G__4416 = cljs.core.chunk_rest.call(null,seq__4353__$1);
var G__4417 = c__5525__auto__;
var G__4418 = cljs.core.count.call(null,c__5525__auto__);
var G__4419 = (0);
seq__4353 = G__4416;
chunk__4354 = G__4417;
count__4355 = G__4418;
i__4356 = G__4419;
continue;
} else {
var role = cljs.core.first.call(null,seq__4353__$1);
var temp__5825__auto___4420__$2 = cljs.core.get.call(null,fnspec,role);
if(cljs.core.truth_(temp__5825__auto___4420__$2)){
var spec_4421 = temp__5825__auto___4420__$2;
cljs.core.print.call(null,["\n ",cljs.core.name.call(null,role),":"].join(''),cljs.spec.alpha.describe.call(null,spec_4421));
} else {
}


var G__4422 = cljs.core.next.call(null,seq__4353__$1);
var G__4423 = null;
var G__4424 = (0);
var G__4425 = (0);
seq__4353 = G__4422;
chunk__4354 = G__4423;
count__4355 = G__4424;
i__4356 = G__4425;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map.call(null,o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__4428 = datafied_throwable;
var map__4428__$1 = cljs.core.__destructure_map.call(null,map__4428);
var via = cljs.core.get.call(null,map__4428__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.call(null,map__4428__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.call(null,map__4428__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__4429 = cljs.core.last.call(null,via);
var map__4429__$1 = cljs.core.__destructure_map.call(null,map__4429);
var type = cljs.core.get.call(null,map__4429__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.call(null,map__4429__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.call(null,map__4429__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__4430 = data;
var map__4430__$1 = cljs.core.__destructure_map.call(null,map__4430);
var problems = cljs.core.get.call(null,map__4430__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.call(null,map__4430__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.call(null,map__4430__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__4431 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first.call(null,via));
var map__4431__$1 = cljs.core.__destructure_map.call(null,map__4431);
var top_data = map__4431__$1;
var source = cljs.core.get.call(null,map__4431__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.call(null,(function (){var G__4432 = phase;
var G__4432__$1 = (((G__4432 instanceof cljs.core.Keyword))?G__4432.fqn:null);
switch (G__4432__$1) {
case "read-source":
var map__4433 = data;
var map__4433__$1 = cljs.core.__destructure_map.call(null,map__4433);
var line = cljs.core.get.call(null,map__4433__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.call(null,map__4433__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__4434 = cljs.core.merge.call(null,new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second.call(null,via)),top_data);
var G__4434__$1 = (cljs.core.truth_(source)?cljs.core.assoc.call(null,G__4434,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__4434);
var G__4434__$2 = (cljs.core.truth_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null).call(null,source))?cljs.core.dissoc.call(null,G__4434__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__4434__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.call(null,G__4434__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__4434__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__4435 = top_data;
var G__4435__$1 = (cljs.core.truth_(source)?cljs.core.assoc.call(null,G__4435,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__4435);
var G__4435__$2 = (cljs.core.truth_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null).call(null,source))?cljs.core.dissoc.call(null,G__4435__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__4435__$1);
var G__4435__$3 = (cljs.core.truth_(type)?cljs.core.assoc.call(null,G__4435__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__4435__$2);
var G__4435__$4 = (cljs.core.truth_(message)?cljs.core.assoc.call(null,G__4435__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__4435__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.call(null,G__4435__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__4435__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__4436 = cljs.core.first.call(null,trace);
var source__$1 = cljs.core.nth.call(null,vec__4436,(0),null);
var method = cljs.core.nth.call(null,vec__4436,(1),null);
var file = cljs.core.nth.call(null,vec__4436,(2),null);
var line = cljs.core.nth.call(null,vec__4436,(3),null);
var G__4439 = top_data;
var G__4439__$1 = (cljs.core.truth_(line)?cljs.core.assoc.call(null,G__4439,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__4439);
var G__4439__$2 = (cljs.core.truth_(file)?cljs.core.assoc.call(null,G__4439__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__4439__$1);
var G__4439__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.call(null,G__4439__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__4439__$2);
var G__4439__$4 = (cljs.core.truth_(type)?cljs.core.assoc.call(null,G__4439__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__4439__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.call(null,G__4439__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__4439__$4;
}

break;
case "execution":
var vec__4440 = cljs.core.first.call(null,trace);
var source__$1 = cljs.core.nth.call(null,vec__4440,(0),null);
var method = cljs.core.nth.call(null,vec__4440,(1),null);
var file = cljs.core.nth.call(null,vec__4440,(2),null);
var line = cljs.core.nth.call(null,vec__4440,(3),null);
var file__$1 = cljs.core.first.call(null,cljs.core.remove.call(null,(function (p1__4427_SHARP_){
var or__5002__auto__ = (p1__4427_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null).call(null,p1__4427_SHARP_);
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__4443 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__4443__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.call(null,G__4443,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__4443);
var G__4443__$2 = (cljs.core.truth_(message)?cljs.core.assoc.call(null,G__4443__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__4443__$1);
var G__4443__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.call(null,G__4443__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__4443__$2);
var G__4443__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.call(null,G__4443__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__4443__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.call(null,G__4443__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__4443__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__4432__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__4447){
var map__4448 = p__4447;
var map__4448__$1 = cljs.core.__destructure_map.call(null,map__4448);
var triage_data = map__4448__$1;
var phase = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.call(null,map__4448__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name.call(null,(function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_.call(null,new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__4449 = phase;
var G__4449__$1 = (((G__4449 instanceof cljs.core.Keyword))?G__4449.fqn:null);
switch (G__4449__$1) {
case "read-source":
return format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause);

break;
case "macro-syntax-check":
return format.call(null,"Syntax error macroexpanding %sat (%s).\n%s",(cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):""),loc,(cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__4450_4459 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__4451_4460 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__4452_4461 = true;
var _STAR_print_fn_STAR__temp_val__4453_4462 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__4452_4461);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__4453_4462);

try{cljs.spec.alpha.explain_out.call(null,cljs.core.update.call(null,spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.call(null,(function (p1__4445_SHARP_){
return cljs.core.dissoc.call(null,p1__4445_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__4451_4460);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__4450_4459);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():format.call(null,"%s\n",cause)));

break;
case "macroexpansion":
return format.call(null,"Unexpected error%s macroexpanding %sat (%s).\n%s\n",cause_type,(cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):""),loc,cause);

break;
case "compile-syntax-check":
return format.call(null,"Syntax error%s compiling %sat (%s).\n%s\n",cause_type,(cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):""),loc,cause);

break;
case "compilation":
return format.call(null,"Unexpected error%s compiling %sat (%s).\n%s\n",cause_type,(cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):""),loc,cause);

break;
case "read-eval-result":
return format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause);

break;
case "print-eval-result":
return format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause);

break;
case "execution":
if(cljs.core.truth_(spec)){
return format.call(null,"Execution error - invalid arguments to %s at (%s).\n%s",symbol,loc,(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__4454_4463 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__4455_4464 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__4456_4465 = true;
var _STAR_print_fn_STAR__temp_val__4457_4466 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__4456_4465);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__4457_4466);

try{cljs.spec.alpha.explain_out.call(null,cljs.core.update.call(null,spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.call(null,(function (p1__4446_SHARP_){
return cljs.core.dissoc.call(null,p1__4446_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__4455_4464);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__4454_4463);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})());
} else {
return format.call(null,"Execution error%s at %s(%s).\n%s\n",cause_type,(cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):""),loc,cause);
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__4449__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str.call(null,cljs.repl.ex_triage.call(null,cljs.repl.Error__GT_map.call(null,error)));
});
