// Compiled by ClojureScript 1.11.132 {:optimizations :simple}
goog.provide('text2whatsapp.core');
goog.require('cljs.core');
goog.require('clojure.string');
text2whatsapp.core.input_el = document.getElementById("input");
text2whatsapp.core.output_el = document.getElementById("output");
text2whatsapp.core.selection = (function text2whatsapp$core$selection(){
var start = text2whatsapp.core.input_el.selectionStart;
var end = text2whatsapp.core.input_el.selectionEnd;
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"start","start",-355208981),start,new cljs.core.Keyword(null,"end","end",-268185958),end,new cljs.core.Keyword(null,"text","text",-1790561697),cljs.core.subs.call(null,text2whatsapp.core.input_el.value,start,end)], null);
});
text2whatsapp.core.apply_format = (function text2whatsapp$core$apply_format(wrapper){
var map__3369 = text2whatsapp.core.selection.call(null);
var map__3369__$1 = cljs.core.__destructure_map.call(null,map__3369);
var start = cljs.core.get.call(null,map__3369__$1,new cljs.core.Keyword(null,"start","start",-355208981));
var end = cljs.core.get.call(null,map__3369__$1,new cljs.core.Keyword(null,"end","end",-268185958));
var text = cljs.core.get.call(null,map__3369__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var value = text2whatsapp.core.input_el.value;
if((cljs.core.count.call(null,text) > (0))){
(text2whatsapp.core.input_el.value = [cljs.core.subs.call(null,value,(0),start),cljs.core.str.cljs$core$IFn$_invoke$arity$1(wrapper),cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),cljs.core.str.cljs$core$IFn$_invoke$arity$1(wrapper),cljs.core.subs.call(null,value,end)].join(''));

return text2whatsapp.core.input_el.dispatchEvent((new Event("input")));
} else {
return null;
}
});
text2whatsapp.core.format_bullet = (function text2whatsapp$core$format_bullet(){
var lines = clojure.string.split_lines.call(null,text2whatsapp.core.input_el.value);
(text2whatsapp.core.input_el.value = clojure.string.join.call(null,"\n",cljs.core.map.call(null,(function (p1__3370_SHARP_){
return ["\u2022 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__3370_SHARP_)].join('');
}),lines)));

return text2whatsapp.core.input_el.dispatchEvent((new Event("input")));
});
text2whatsapp.core.whatsapp_convert = (function text2whatsapp$core$whatsapp_convert(text){
return text;
});
text2whatsapp.core.update_output = (function text2whatsapp$core$update_output(){
return (text2whatsapp.core.output_el.textContent = text2whatsapp.core.whatsapp_convert.call(null,text2whatsapp.core.input_el.value));
});
text2whatsapp.core.input_el.addEventListener("input",text2whatsapp.core.update_output);
var seq__3371_3379 = cljs.core.seq.call(null,document.querySelectorAll(".toolbar button"));
var chunk__3372_3380 = null;
var count__3373_3381 = (0);
var i__3374_3382 = (0);
while(true){
if((i__3374_3382 < count__3373_3381)){
var btn_3383 = cljs.core._nth.call(null,chunk__3372_3380,i__3374_3382);
btn_3383.addEventListener("click",((function (seq__3371_3379,chunk__3372_3380,count__3373_3381,i__3374_3382,btn_3383){
return (function (){
var G__3377 = btn_3383.getAttribute("data-format");
switch (G__3377) {
case "bold":
return text2whatsapp.core.apply_format.call(null,"*");

break;
case "italic":
return text2whatsapp.core.apply_format.call(null,"_");

break;
case "strike":
return text2whatsapp.core.apply_format.call(null,"~");

break;
case "mono":
return text2whatsapp.core.apply_format.call(null,"```");

break;
case "bullet":
return text2whatsapp.core.format_bullet.call(null);

break;
default:
return null;

}
});})(seq__3371_3379,chunk__3372_3380,count__3373_3381,i__3374_3382,btn_3383))
);


var G__3385 = seq__3371_3379;
var G__3386 = chunk__3372_3380;
var G__3387 = count__3373_3381;
var G__3388 = (i__3374_3382 + (1));
seq__3371_3379 = G__3385;
chunk__3372_3380 = G__3386;
count__3373_3381 = G__3387;
i__3374_3382 = G__3388;
continue;
} else {
var temp__5825__auto___3389 = cljs.core.seq.call(null,seq__3371_3379);
if(temp__5825__auto___3389){
var seq__3371_3390__$1 = temp__5825__auto___3389;
if(cljs.core.chunked_seq_QMARK_.call(null,seq__3371_3390__$1)){
var c__5525__auto___3391 = cljs.core.chunk_first.call(null,seq__3371_3390__$1);
var G__3392 = cljs.core.chunk_rest.call(null,seq__3371_3390__$1);
var G__3393 = c__5525__auto___3391;
var G__3394 = cljs.core.count.call(null,c__5525__auto___3391);
var G__3395 = (0);
seq__3371_3379 = G__3392;
chunk__3372_3380 = G__3393;
count__3373_3381 = G__3394;
i__3374_3382 = G__3395;
continue;
} else {
var btn_3396 = cljs.core.first.call(null,seq__3371_3390__$1);
btn_3396.addEventListener("click",((function (seq__3371_3379,chunk__3372_3380,count__3373_3381,i__3374_3382,btn_3396,seq__3371_3390__$1,temp__5825__auto___3389){
return (function (){
var G__3378 = btn_3396.getAttribute("data-format");
switch (G__3378) {
case "bold":
return text2whatsapp.core.apply_format.call(null,"*");

break;
case "italic":
return text2whatsapp.core.apply_format.call(null,"_");

break;
case "strike":
return text2whatsapp.core.apply_format.call(null,"~");

break;
case "mono":
return text2whatsapp.core.apply_format.call(null,"```");

break;
case "bullet":
return text2whatsapp.core.format_bullet.call(null);

break;
default:
return null;

}
});})(seq__3371_3379,chunk__3372_3380,count__3373_3381,i__3374_3382,btn_3396,seq__3371_3390__$1,temp__5825__auto___3389))
);


var G__3398 = cljs.core.next.call(null,seq__3371_3390__$1);
var G__3399 = null;
var G__3400 = (0);
var G__3401 = (0);
seq__3371_3379 = G__3398;
chunk__3372_3380 = G__3399;
count__3373_3381 = G__3400;
i__3374_3382 = G__3401;
continue;
}
} else {
}
}
break;
}
document.getElementById("copy").addEventListener("click",(function (){
return navigator.clipboard.writeText(text2whatsapp.core.output_el.textContent);
}));
