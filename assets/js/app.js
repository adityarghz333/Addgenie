/* ADDGENIE site logic. Content lives in content.js */
(function(){
'use strict';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var uid=0;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},3200)}
function ph(v,l){return v?esc(v):'<span class="ph">[Add '+l+']</span>'}

/* ---------- the genie: one original character, layered pseudo-3D SVG ---------- */
function shoe(p,mirror){
 return '<g'+(mirror?' transform="translate(600 0) scale(-1 1)"':'')+'>'+
 '<path d="M228 742L288 742L292 770C296 782 300 790 296 796L196 796C186 796 184 786 192 780C206 774 218 764 228 742Z" fill="url(#'+p+'shoe)"/>'+
 '<path d="M190 796L298 796L298 808C298 812 294 814 290 814L200 814C192 814 188 806 190 796Z" fill="#E9E4D8"/>'+
 '<path d="M192 806L296 806" stroke="#C7A6FF" stroke-width="3"/>'+
 '<path d="M236 786C256 780 276 776 290 768" stroke="#C7A6FF" stroke-width="5" stroke-linecap="round" fill="none"/>'+
 '<path d="M238 752L268 748M240 762L270 758M244 772L272 768" stroke="#8C887E" stroke-width="2.5" stroke-linecap="round"/>'+
 '<rect x="230" y="738" width="58" height="12" rx="5" fill="#1b1b21"/>'+
 '<ellipse cx="214" cy="784" rx="16" ry="5" fill="#fff" opacity=".55"/>'+
 '</g>';
}
function genieSVG(view){
 var p='g'+(++uid);
 return '<svg class="gsvg" viewBox="'+(view||'0 0 600 900')+'" role="img" aria-label="The AddGenie mascot: a blue genie in a black oversized hoodie, silver chain and sneakers, floating in purple smoke">'+
 '<defs>'+
 '<radialGradient id="'+p+'skin" cx=".32" cy=".25" r=".95"><stop offset="0" stop-color="#B9D3FA"/><stop offset=".42" stop-color="#6C95E4"/><stop offset=".82" stop-color="#3A4DB6"/><stop offset="1" stop-color="#262A78"/></radialGradient>'+
 '<linearGradient id="'+p+'skinL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8FB3F2"/><stop offset="1" stop-color="#3A4DB6"/></linearGradient>'+
 '<linearGradient id="'+p+'hood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c2c35"/><stop offset=".55" stop-color="#15151a"/><stop offset="1" stop-color="#0a0a0d"/></linearGradient>'+
 '<linearGradient id="'+p+'sleeve" gradientUnits="userSpaceOnUse" x1="170" y1="340" x2="430" y2="490"><stop offset="0" stop-color="#31313b"/><stop offset=".55" stop-color="#17171c"/><stop offset="1" stop-color="#0b0b0e"/></linearGradient>'+
 '<linearGradient id="'+p+'pants" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#202028"/><stop offset=".5" stop-color="#15151a"/><stop offset="1" stop-color="#0d0d10"/></linearGradient>'+
 '<linearGradient id="'+p+'shoe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F4EC"/><stop offset="1" stop-color="#CBC5B8"/></linearGradient>'+
 '<linearGradient id="'+p+'silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#A9AAB8"/><stop offset="1" stop-color="#E4E4EE"/></linearGradient>'+
 '<linearGradient id="'+p+'smoke" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9B72E8" stop-opacity=".95"/><stop offset="1" stop-color="#C7A6FF" stop-opacity=".25"/></linearGradient>'+
 '<radialGradient id="'+p+'floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#C7A6FF" stop-opacity=".85"/><stop offset="1" stop-color="#C7A6FF" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="'+p+'shade" x1="0" y1="0" x2="1" y2="1"><stop offset=".4" stop-color="#0A0540" stop-opacity="0"/><stop offset="1" stop-color="#0A0540" stop-opacity=".55"/></linearGradient>'+
 '<filter id="'+p+'glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<filter id="'+p+'blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>'+
 '</defs>'+
 /* floor smoke */
 '<ellipse cx="300" cy="826" rx="280" ry="58" fill="url(#'+p+'floor)" filter="url(#'+p+'blur)"/>'+
 '<ellipse cx="180" cy="836" rx="90" ry="30" fill="#9B72E8" opacity=".5" filter="url(#'+p+'blur)"/><ellipse cx="430" cy="840" rx="100" ry="30" fill="#C7A6FF" opacity=".45" filter="url(#'+p+'blur)"/>'+
 '<path class="wisp" d="M120 810C170 780 210 820 260 790" fill="none" stroke="#C7A6FF" stroke-width="3" stroke-linecap="round" opacity=".6"/>'+
 '<path class="wisp" style="animation-delay:-2s" d="M340 800C390 830 430 780 490 810" fill="none" stroke="#C7A6FF" stroke-width="3" stroke-linecap="round" opacity=".6"/>'+
 /* legs */
 '<path d="M215 552L385 552L390 640L374 745L318 745L305 642L295 642L282 745L226 745L210 640Z" fill="url(#'+p+'pants)"/>'+
 '<path d="M300 642L300 745" stroke="#000" stroke-opacity=".35" stroke-width="3"/>'+
 '<rect x="226" y="728" width="56" height="18" fill="#0b0b0e"/><rect x="318" y="728" width="56" height="18" fill="#0b0b0e"/>'+
 shoe(p,false)+shoe(p,true)+
 /* hood back */
 '<path d="M198 300C198 238 244 226 300 226C356 226 402 238 402 300C402 332 360 346 300 346C240 346 198 332 198 300Z" fill="url(#'+p+'hood)"/>'+
 '<path d="M230 300C230 262 262 250 300 250C338 250 370 262 370 300" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="10"/>'+
 /* torso */
 '<path d="M178 340C178 298 226 280 300 280C374 280 422 298 422 340L446 560C446 578 440 584 430 588L170 588C160 584 154 578 154 560Z" fill="url(#'+p+'hood)"/>'+
 '<path d="M205 500L395 500L414 570L186 570Z" fill="#fff" fill-opacity=".04" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>'+
 '<path d="M154 576L446 576C446 604 396 630 300 630C204 630 154 604 154 576Z" fill="#0c0c0f"/>'+
 '<path d="M190 580V622M226 584V626M262 586V629M300 586V630M338 586V629M374 584V626M410 580V622" stroke="#fff" stroke-opacity=".08" stroke-width="3"/>'+
 '<path d="M422 340L446 560" stroke="#C7A6FF" stroke-opacity=".6" stroke-width="3" fill="none" filter="url(#'+p+'glow)"/>'+
 '<text x="300" y="548" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="22" letter-spacing="5" fill="#D6B77A">ADDGENIE</text>'+
 '<ellipse cx="300" cy="298" rx="76" ry="24" fill="none" stroke="#1f1f27" stroke-width="16"/><ellipse cx="300" cy="298" rx="76" ry="24" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="2"/>'+
 /* drawstrings */
 '<path d="M278 318L272 404M322 318L330 410" stroke="#F3F0E8" stroke-width="3.5" stroke-linecap="round" fill="none"/>'+
 '<rect x="268" y="402" width="8" height="14" rx="3" fill="#D6B77A"/><rect x="326" y="408" width="8" height="14" rx="3" fill="#D6B77A"/>'+
 /* chain */
 '<path d="M246 314C258 380 342 380 354 314" fill="none" stroke="url(#'+p+'silver)" stroke-width="6" stroke-dasharray="8 2.500" stroke-linecap="round"/>'+
 '<path d="M288 372C288 364 312 364 312 372C312 384 300 388 300 388C288 388 288 380 288 372Z" fill="url(#'+p+'silver)" stroke="#6b6b7a" stroke-width="1"/><path d="M312 372L320 366" stroke="url(#'+p+'silver)" stroke-width="4" stroke-linecap="round"/>'+
 /* arms crossed: genie's left arm under, right arm over */
 '<path d="M190 345C176 390 172 440 178 478L362 445" fill="none" stroke="url(#'+p+'sleeve)" stroke-width="62" stroke-linecap="round" stroke-linejoin="round"/>'+
 '<path d="M184 360C172 400 170 440 176 470" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="5" stroke-linecap="round"/>'+
 '<path d="M334 450L356 446" stroke="#0e0e12" stroke-width="58" stroke-linecap="round"/><path d="M342 421L350 475" stroke="#fff" stroke-opacity=".08" stroke-width="3"/>'+
 '<ellipse cx="386" cy="440" rx="26" ry="21" transform="rotate(-10 386 440)" fill="url(#'+p+'skinL)"/>'+
 '<path d="M410 345C424 390 428 440 422 478L238 445" fill="none" stroke="url(#'+p+'sleeve)" stroke-width="62" stroke-linecap="round" stroke-linejoin="round"/>'+
 '<path d="M418 360C430 400 432 440 426 470" fill="none" stroke="#C7A6FF" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" filter="url(#'+p+'glow)"/>'+
 '<path d="M412 352C424 392 426 436 422 466M300 462L250 452" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="5" stroke-linecap="round"/>'+
 '<path d="M266 450L244 446" stroke="#0e0e12" stroke-width="58" stroke-linecap="round"/><path d="M258 421L250 475" stroke="#fff" stroke-opacity=".08" stroke-width="3"/>'+
 '<ellipse cx="214" cy="440" rx="26" ry="21" transform="rotate(10 214 440)" fill="url(#'+p+'skinL)"/>'+
 '<path d="M204 430C208 426 214 426 218 430M222 428C226 424 232 426 234 430" stroke="#1a2268" stroke-opacity=".5" stroke-width="2.500" fill="none" stroke-linecap="round"/>'+
 '<circle cx="224" cy="452" r="7" fill="none" stroke="url(#'+p+'silver)" stroke-width="3.500"/>'+
 /* head */
 '<g class="g-head">'+
 '<g class="g-hair">'+
  '<path fill="url(#'+p+'smoke)" opacity=".7" filter="url(#'+p+'blur)" d="M258 112C236 74 284 62 274 20C316 44 304 72 322 84C342 58 332 38 354 26C362 66 342 94 342 112Z"/>'+
  '<path fill="url(#'+p+'smoke)" d="M262 110C246 82 280 70 272 38C300 54 296 74 308 84C322 66 320 52 336 44C340 74 326 94 330 110Z"><animate attributeName="d" dur="6s" repeatCount="indefinite" values="M262 110C246 82 280 70 272 38C300 54 296 74 308 84C322 66 320 52 336 44C340 74 326 94 330 110Z;M262 110C252 84 270 66 286 32C296 56 310 70 312 86C328 70 340 56 330 40C340 74 332 94 330 110Z;M262 110C246 82 280 70 272 38C300 54 296 74 308 84C322 66 320 52 336 44C340 74 326 94 330 110Z"/></path>'+
 '</g>'+
 '<ellipse cx="231" cy="190" rx="11" ry="18" fill="url(#'+p+'skinL)"/><ellipse cx="369" cy="190" rx="11" ry="18" fill="url(#'+p+'skin)"/>'+
 '<circle cx="230" cy="216" r="11" fill="none" stroke="url(#'+p+'silver)" stroke-width="3.500"/><circle cx="370" cy="216" r="11" fill="none" stroke="url(#'+p+'silver)" stroke-width="3.500"/>'+
 '<path d="M230 182C230 112 265 84 300 84C335 84 370 112 370 182C370 236 340 276 300 282C260 276 230 236 230 182Z" fill="url(#'+p+'skin)"/>'+
 '<path d="M230 182C230 112 265 84 300 84C335 84 370 112 370 182C370 236 340 276 300 282C260 276 230 236 230 182Z" fill="url(#'+p+'shade)"/>'+
 '<ellipse cx="258" cy="124" rx="24" ry="13" fill="#fff" opacity=".22" transform="rotate(-24 258 124)"/>'+
 '<path d="M300 84C335 84 370 112 370 182C370 236 340 276 300 282" fill="none" stroke="#C7A6FF" stroke-opacity=".7" stroke-width="3" filter="url(#'+p+'glow)"/>'+
 '<path d="M246 150L290 156" stroke="#0c0c1a" stroke-width="6.500" stroke-linecap="round"/>'+
 '<path d="M316 142C328 128 348 128 362 138" fill="none" stroke="#0c0c1a" stroke-width="6.500" stroke-linecap="round"/>'+
 '<ellipse cx="268" cy="172" rx="16" ry="7" fill="#EEE8FF"/><circle cx="271" cy="173" r="6.500" fill="#C7A6FF" filter="url(#'+p+'glow)"/><circle cx="271" cy="173" r="3" fill="#16102e"/>'+
 '<path d="M250 172C258 160 278 159 286 170" fill="none" stroke="#0c0c1a" stroke-width="4.500" stroke-linecap="round"/>'+
 '<ellipse cx="333" cy="166" rx="16" ry="8.500" fill="#EEE8FF"/><circle cx="337" cy="167" r="6.500" fill="#C7A6FF" filter="url(#'+p+'glow)"/><circle cx="337" cy="167" r="3" fill="#16102e"/>'+
 '<path d="M316 165C324 154 346 154 352 164" fill="none" stroke="#0c0c1a" stroke-width="4.500" stroke-linecap="round"/>'+
 '<path d="M300 180C296 198 292 206 302 210" fill="none" stroke="#1a1f66" stroke-opacity=".5" stroke-width="3.500" stroke-linecap="round"/>'+
 '<path d="M264 240C282 252 314 252 338 228" fill="none" stroke="#0c0c1a" stroke-width="5" stroke-linecap="round"/>'+
 '<path d="M338 228C343 226 345 222 346 217" fill="none" stroke="#0c0c1a" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>'+
 '<ellipse cx="252" cy="222" rx="12" ry="7" fill="#C7A6FF" opacity=".16"/><ellipse cx="350" cy="214" rx="12" ry="7" fill="#C7A6FF" opacity=".16"/>'+
 '</g>'+
 '<path class="tw" d="M96 190L100 202L112 206L100 210L96 222L92 210L80 206L92 202Z" fill="#D6B77A"/>'+
 '<path class="tw" style="animation-delay:1.2s" d="M500 260L503 269L512 272L503 275L500 284L497 275L488 272L497 269Z" fill="#C7A6FF"/>'+
 '<path class="tw" style="animation-delay:2.2s" d="M470 110L473 118L481 121L473 124L470 132L467 124L459 121L467 118Z" fill="#F3F0E8"/>'+
 '<path class="tw" style="animation-delay:.6s" d="M120 560L123 568L131 571L123 574L120 582L117 574L109 571L117 568Z" fill="#F3F0E8"/>'+
 '</svg>';
}
function mini(){return genieSVG('205 60 190 240')}

/* ---------- services data ---------- */
var A='stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
var L='stroke="#C7A6FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
var ART={
 perf:'<svg viewBox="0 0 200 160" aria-hidden="true"><path d="M20 140H184" '+A+'/><rect x="34" y="96" width="22" height="44" '+A+'/><rect x="70" y="72" width="22" height="68" '+A+'/><rect x="106" y="48" width="22" height="92" '+A+'/><rect x="142" y="22" width="22" height="118" '+A+'/><path d="M30 80L84 52L118 34L160 10" '+L+'/><circle cx="160" cy="10" r="5" fill="#C7A6FF"/></svg>',
 fin:'<svg viewBox="0 0 200 160" aria-hidden="true"><circle cx="100" cy="80" r="62" '+A+'/><ellipse cx="100" cy="80" rx="26" ry="62" '+A+'/><path d="M38 80H162M50 50H150M50 110H150" '+A+'/><circle cx="52" cy="46" r="6" fill="#C7A6FF"/><circle cx="148" cy="62" r="6" fill="#C7A6FF"/><circle cx="118" cy="132" r="6" fill="#C7A6FF"/><path d="M52 46L100 80L148 62M100 80L118 132" '+L+'/></svg>',
 cre:'<svg viewBox="0 0 200 160" aria-hidden="true"><rect x="62" y="12" width="76" height="136" rx="14" '+A+'/><path d="M88 62L116 80L88 98Z" '+A+'/><path d="M20 40V20H40M180 40V20H160M20 120v20h20M180 120v20h-20" '+L+'/><path d="M82 126H118" '+A+'/></svg>',
 inf:'<svg viewBox="0 0 200 160" aria-hidden="true"><circle cx="56" cy="62" r="20" '+A+'/><path d="M18 128c0-22 16-34 38-34s38 12 38 34" '+A+'/><circle cx="144" cy="62" r="20" '+A+'/><path d="M106 128c0-22 16-34 38-34s38 12 38 34" '+A+'/><path d="M100 20L106 34L121 36L110 46L113 61L100 53L87 61L90 46L79 36L94 34Z" '+L+'/></svg>',
 grow:'<svg viewBox="0 0 200 160" aria-hidden="true"><path d="M16 144H48V112H84V80H120V48H156V16" '+A+'/><path d="M156 16H184M156 16V44" '+L+'/><path d="M30 100L66 64L100 70" '+L+'/><circle cx="30" cy="100" r="5" fill="#C7A6FF"/><circle cx="66" cy="64" r="5" fill="#C7A6FF"/></svg>'
};
var ALLSVC=SERVICES.map(function(s){return s.name});
var state={wishes:{},services:{}};

/* ---------- build ---------- */
function build(){
 $$('[data-genie]').forEach(function(el){el.innerHTML=genieSVG(el.closest('.crop')?'0 0 600 760':null)});
 $('#mascotBtn').innerHTML=mini();
 var items=ALLSVC.concat(CONTENT.ticker);
 var g=items.map(function(m){return '<span>'+esc(m)+'</span><i></i>'}).join('');
 $('#tick').innerHTML='<div class="tick-g">'+g+'</div><div class="tick-g">'+g+'</div>';
 var h='';
 SERVICES.forEach(function(s,i){
  var num=('0'+(i+1)).slice(-2),body;
  if(s.fin){
   var F=CONTENT.fin;
   body='<div class="svc-copy"><p class="lead">'+esc(F.lead)+'</p><p>'+esc(F.p1)+'</p><p>'+esc(F.p2)+'</p>'+
   '<div class="kicker" style="margin-top:12px">'+esc(F.specTitle)+'</div><ol class="spec">'+FIN_SPEC.map(function(x,j){return '<li><b>0'+(j+1)+'</b><h4>'+esc(x[0])+'</h4><p>'+esc(x[1])+'</p></li>'}).join('')+'</ol>'+
   '<div class="kicker" style="margin-top:12px">'+esc(F.approachTitle)+'</div><p>'+esc(F.a1)+'</p><p>'+esc(F.a2)+'</p>'+
   '<p class="lead">'+esc(F.close)+'</p><div class="row"><button type="button" class="btn addbtn" data-add="'+esc(s.name)+'" aria-pressed="false">Add to my wish</button></div></div>';
  }else{
   body='<div class="svc-copy"><p class="lead">'+esc(s.lead)+'</p><ul class="tags">'+s.tags.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul><div class="row"><button type="button" class="btn addbtn" data-add="'+esc(s.name)+'" aria-pressed="false">Add to my wish</button></div></div>';
  }
  h+='<div class="svc"><h3><button type="button" class="svc-h" id="sh'+i+'" aria-expanded="'+(i===0?'true':'false')+'" aria-controls="sb'+i+'"><span class="n">'+num+'</span><span class="t">'+esc(s.name)+'</span><span class="pl" aria-hidden="true"></span></button></h3>'+
  '<div class="svc-b'+(i===0?' open':'')+'" id="sb'+i+'" role="region" aria-labelledby="sh'+i+'"><div class="svc-in"><div class="svc-grid">'+body+'<div class="art" aria-hidden="true">'+ART[s.id]+'</div></div></div></div></div>';
 });
 $('#svcList').innerHTML=h;
 $('#wishes').innerHTML=WISHES.map(function(w,i){return '<button type="button" class="wchip" data-w="'+w.k+'" aria-pressed="false"><span class="k">0'+(i+1)+'</span><span class="w">'+esc(w.label)+'</span></button>'}).join('');
 renderForm();
 $('#foot').innerHTML=footer();
}
function footer(){
 var soc=Object.keys(CONFIG.social).map(function(k){var u=CONFIG.social[k];return u&&/^https:\/\//.test(u)?'<li><a href="'+esc(u)+'" target="_blank" rel="noopener">'+k+'</a></li>':'<li><span class="ph">[Add '+k+']</span></li>'}).join('');
 return '<div class="wrap"><div class="fgrid"><div><a class="logo" href="#top" data-go="top" style="font-size:44px">ADD<i>GENIE</i></a><p class="tagline" style="margin-top:14px;max-width:26em">'+esc(CONTENT.brand.tagline)+'</p></div>'+
 '<div><h4>Explore</h4><ul><li><a href="#world" data-go="world">World</a></li><li><a href="#services" data-go="services">Services</a></li><li><a href="#approach" data-go="approach">Approach</a></li><li><a href="#work" data-go="work">Work</a></li><li><a href="#wish" data-go="wish">Contact</a></li></ul></div>'+
 '<div><h4>Follow</h4><ul>'+soc+'</ul></div>'+
 '<div><h4>Contact</h4><ul><li>'+ph(CONFIG.phone,'phone')+'</li><li>'+ph(CONFIG.email,'email')+'</li><li>'+ph(CONFIG.address,'address')+'</li></ul></div></div>'+
 '<div class="fbar"><span>&copy; 2026 ADDGENIE. All rights reserved.</span><span>Digital Growth &amp; Performance Marketing Agency</span></div></div>';
}

/* ---------- wish + form ---------- */
function covered(name){return WISHES.some(function(w){return state.wishes[w.k]&&w.svc.indexOf(name)>-1})}
function renderForm(){
 var chips=ALLSVC.map(function(n){return '<button type="button" class="chip" data-svc="'+esc(n)+'" aria-pressed="false">'+esc(n)+'</button>'}).join('');
 $('#formWrap').innerHTML='<form class="fform" id="wishForm" novalidate><div class="two"><div class="fld"><label for="f-name">Name</label><input id="f-name" autocomplete="name" required><div class="err" id="e-name"></div></div><div class="fld"><label for="f-email">Work email</label><input id="f-email" type="email" autocomplete="email" required><div class="err" id="e-email"></div></div></div>'+
 '<div class="two"><div class="fld"><label for="f-phone">Phone or WhatsApp</label><input id="f-phone" type="tel" autocomplete="tel"></div><div class="fld"><label for="f-brand">Brand or website</label><input id="f-brand" autocomplete="organization"></div></div>'+
 '<div class="fld"><span class="lbl" id="l-svc" style="font:700 11px/1.4 var(--f-b);letter-spacing:.22em;text-transform:uppercase;color:var(--gold)">Services of interest</span><div class="chips" role="group" aria-labelledby="l-svc">'+chips+'</div><div class="err" id="e-svc"></div></div>'+
 '<div class="fld"><label for="f-msg">Tell me more</label><textarea id="f-msg"></textarea></div><div class="hp" aria-hidden="true"><label>Leave this empty<input id="f-bot" name="bot-field" tabindex="-1" autocomplete="off"></label></div><button type="submit" class="btn gold">Send my wish &rarr;</button></form>';
 $('#wishForm').addEventListener('submit',submit);
 syncUI();
}
function syncUI(){
 $$('[data-w]').forEach(function(b){b.setAttribute('aria-pressed',state.wishes[b.getAttribute('data-w')]?'true':'false')});
 $$('[data-svc]').forEach(function(b){b.setAttribute('aria-pressed',state.services[b.getAttribute('data-svc')]?'true':'false')});
 $$('[data-add]').forEach(function(b){var on=!!state.services[b.getAttribute('data-add')];b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'Added to my wish':'Add to my wish'});
 var ws=WISHES.filter(function(w){return state.wishes[w.k]}),ss=ALLSVC.filter(function(n){return state.services[n]});
 $('#sumW').textContent=ws.length?ws.map(function(w){return w.label}).join(', '):'None yet';
 $('#sumS').textContent=ss.length?ss.join(', '):'None yet';
 $('#sumQ').textContent=ws.length?ws[ws.length-1].q:'Pick a wish above and I\'ll suggest where to start.';
}
function toggleWish(k){
 var w=WISHES.filter(function(x){return x.k===k})[0];
 if(state.wishes[k]){delete state.wishes[k];w.svc.forEach(function(n){if(!covered(n))delete state.services[n]})}
 else{state.wishes[k]=true;w.svc.forEach(function(n){state.services[n]=true})}
 syncUI();
}
function openWA(text){
 var n=(CONFIG.whatsapp||'').replace(/\D/g,'');
 if(!n){toast('WhatsApp opens here once the agency number is added.');return}
 window.open('https://wa.me/'+n+'?text='+encodeURIComponent(text),'_blank','noopener');
}
function submit(e){
 e.preventDefault();
 var name=$('#f-name').value.trim(),email=$('#f-email').value.trim(),phone=$('#f-phone').value.trim(),brand=$('#f-brand').value.trim(),msg=$('#f-msg').value.trim();
 var ss=ALLSVC.filter(function(n){return state.services[n]}),ws=WISHES.filter(function(w){return state.wishes[w.k]}).map(function(w){return w.label});
 var bad=false;
 $('#e-name').textContent=name?'':'Please tell me your name.';if(!name)bad=true;
 var ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);$('#e-email').textContent=ok?'':'Please enter a valid work email.';if(!ok)bad=true;
 $('#e-svc').textContent=(ss.length||ws.length)?'':'Pick a wish above or at least one service.';if(!ss.length&&!ws.length)bad=true;
 if(bad){var f=$('.err:not(:empty)',$('#wishForm'));if(f){var i=f.parentNode.querySelector('input,button');if(i)i.focus()}return}
 var text='Hi ADDGENIE, I would like to talk business.\n\nName: '+name+'\nEmail: '+email+(phone?'\nPhone: '+phone:'')+(brand?'\nBrand / website: '+brand:'')+(ws.length?'\nWishes: '+ws.join(', '):'')+(ss.length?'\nServices: '+ss.join(', '):'')+(msg?'\nDetails: '+msg:'');

 var btn=$('#wishForm button[type=submit]');btn.disabled=true;btn.textContent='Sending...';
 var data=new URLSearchParams({'form-name':'enquiry','bot-field':($('#f-bot')||{}).value||'',name:name,email:email,phone:phone,brand:brand,wishes:ws.join(', '),services:ss.join(', '),message:msg});
 fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:data.toString()})
  .then(function(r){if(!r.ok)throw new Error('form');showDone(true)})
  .catch(function(){showDone(false)});
 function showDone(sent){
  var w=$('#formWrap'),first=esc(name.split(' ')[0]);
  if(sent){
   w.innerHTML='<div class="fform result"><div class="kicker" style="color:var(--gold)">Wish received</div><h3 class="disp" style="font-size:clamp(32px,4vw,52px);color:var(--lav)">Thank you, '+first+'.</h3><p style="color:var(--mu)">Your enquiry has reached the AddGenie team. We will get back to you on the email you gave us.</p><div class="row"><button type="button" class="btn gold" id="sendWA">Follow up on WhatsApp</button><button type="button" class="btn line" id="editT">Send another wish</button></div></div>';
  }else{
   w.innerHTML='<div class="fform result"><div class="kicker" style="color:var(--gold)">One more step</div><h3 class="disp" style="font-size:clamp(32px,4vw,52px);color:var(--lav)">Almost there, '+first+'.</h3><p style="color:var(--mu)">We could not send your enquiry automatically. Send it on WhatsApp or copy it into an email instead.</p><textarea id="outTxt" readonly aria-label="Your enquiry">'+esc(text)+'</textarea><div class="row"><button type="button" class="btn gold" id="sendWA">Send on WhatsApp</button><button type="button" class="btn line" id="copyT">Copy enquiry</button><button type="button" class="btn line" id="editT">Edit my wish</button></div></div>';
   $('#copyT').addEventListener('click',function(){var ta=$('#outTxt');var fb=function(){ta.focus();ta.select();toast('Press copy on your keyboard.')};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast('Copied. Paste it into an email.')},fb)}else fb()});
  }
  $('#sendWA').addEventListener('click',function(){openWA(text)});
  $('#editT').addEventListener('click',function(){renderForm()});
  w.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
 }
}


function getC(path){return path.split('.').reduce(function(o,k){return o&&o[k]},CONTENT)}
function applyContent(){
 $$('[data-c]').forEach(function(el){var v=getC(el.getAttribute('data-c'));if(typeof v==='string')el.textContent=v});
 $('#tl').innerHTML=CONTENT.approach.steps.map(function(st){return '<li class="rv"><span class="num" aria-hidden="true">'+esc(st.n)+'</span><h3>'+esc(st.title)+'</h3><p class="serif">'+esc(st.line)+'</p><p>'+esc(st.text)+'</p></li>'}).join('');
 $('#scroller').innerHTML=CONTENT.work.cases.map(function(c){return '<li><article class="case"><div class="shot">[Add campaign visual]</div><h3>'+esc(c.client)+'</h3><dl><div><dt>Challenge</dt><dd>'+esc(c.challenge)+'</dd></div><div><dt>Strategy</dt><dd>'+esc(c.strategy)+'</dd></div><div><dt>Results</dt><dd>'+esc(c.results)+'</dd></div></dl></article></li>'}).join('');
}
/* genie spin with circular smoke */
function initSpin(){
 var cfg=CONTENT.spin;if(!cfg||!cfg.enabled||reduce)return;
 var stages=$$('.stage').filter(function(st){return st.querySelector('[data-genie]')});
 stages.forEach(function(st){
  ['back','front'].forEach(function(k){
   var v=document.createElement('div');v.className='vx '+k;v.setAttribute('aria-hidden','true');
   var r=document.createElement('div');r.className='vr';var h='';
   for(var i=0;i<14;i++)h+='<i style="--a:'+(i*360/14)+'deg;--s:'+(44+(i%3)*24)+'px"></i>';
   r.innerHTML=h;v.appendChild(r);
   if(k==='back')st.insertBefore(v,st.firstChild);else st.appendChild(v);
  });
  st._vis=true;
 });
 if('IntersectionObserver' in window){var vio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting})},{threshold:.15});stages.forEach(function(st){vio.observe(st)})}
 function fire(){
  if(document.hidden)return;
  stages.forEach(function(st){
   if(!st._vis)return;
   var svg=st.querySelector('.gsvg');if(!svg||!svg.animate)return;
   st.style.setProperty('--R',(st.getBoundingClientRect().width*.4)+'px');
   if(cfg.smoke!==false){$$('.vx',st).forEach(function(v){v.style.setProperty('--vd',(cfg.durationMs*1.5)+'ms');v.classList.remove('go');void v.offsetWidth;v.classList.add('go')})}
   svg.animate([{transform:'perspective(1100px) rotateY(0deg) scale(1)'},{transform:'perspective(1100px) rotateY(180deg) scale(1.05)',offset:.5},{transform:'perspective(1100px) rotateY(360deg) scale(1)'}],{duration:cfg.durationMs,easing:'cubic-bezier(.6,.05,.25,1)'});
  });
 }
 setTimeout(function(){fire();setInterval(fire,cfg.everyMs)},cfg.firstDelayMs||2400);
}
/* ---------- events ---------- */
function go(id,focus){
 var t=document.getElementById(id);if(!t)return;
 t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
 $('#links').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
 if(focus)setTimeout(function(){var f=$('#f-name');if(f)f.focus({preventScroll:true})},700);
}
document.addEventListener('click',function(e){
 var a=e.target.closest('[data-go]');
 if(a){e.preventDefault();go(a.getAttribute('data-go'),a.hasAttribute('data-focus')||a.getAttribute('data-go')==='wish');return}
 var h=e.target.closest('.svc-h');
 if(h){
  var open=h.getAttribute('aria-expanded')==='true';
  $$('.svc-h').forEach(function(x){x.setAttribute('aria-expanded','false');document.getElementById(x.getAttribute('aria-controls')).classList.remove('open')});
  if(!open){h.setAttribute('aria-expanded','true');document.getElementById(h.getAttribute('aria-controls')).classList.add('open')}
  return;
 }
 var ad=e.target.closest('[data-add]');
 if(ad){var n=ad.getAttribute('data-add');if(state.services[n])delete state.services[n];else state.services[n]=true;syncUI();toast(state.services[n]?'Added to your wish. Find it in the form below.':'Removed from your wish.');return}
 var w=e.target.closest('[data-w]');
 if(w){toggleWish(w.getAttribute('data-w'));return}
 var s=e.target.closest('[data-svc]');
 if(s){var nm=s.getAttribute('data-svc');if(state.services[nm])delete state.services[nm];else state.services[nm]=true;$('#e-svc').textContent='';syncUI();return}
 var t=e.target.closest('[data-tip]');
 if(t){var on=t.classList.contains('on');$$('[data-tip]').forEach(function(x){x.classList.remove('on')});if(!on)t.classList.add('on');return}
 if(e.target.closest('[data-wa]')){openWA('Hi ADDGENIE, I would like to talk business.');return}
});
$('#menuBtn').addEventListener('click',function(){var l=$('#links'),o=l.classList.toggle('open');this.setAttribute('aria-expanded',o?'true':'false');this.setAttribute('aria-label',o?'Close menu':'Open menu')});
$('#wa').addEventListener('click',function(){openWA('Hi ADDGENIE, I would like to talk business.')});
$('#mascotBtn').addEventListener('click',function(){go('wish',true)});
var sc=$('#scroller');
function step(d){sc.scrollBy({left:d*(sc.firstElementChild.offsetWidth+20),behavior:reduce?'auto':'smooth'})}
$('#prev').addEventListener('click',function(){step(-1)});$('#next').addEventListener('click',function(){step(1)});
sc.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){step(1);e.preventDefault()}if(e.key==='ArrowLeft'){step(-1);e.preventDefault()}});

/* mascot quips per section */
var mT=null;
function say(t){var m=$('#mascot');$('#mascotBub').textContent=t;m.classList.add('talk');clearTimeout(mT);mT=setTimeout(function(){m.classList.remove('talk')},4500)}
if('IntersectionObserver' in window){
 var qio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.target.getAttribute('data-quip'))say(e.target.getAttribute('data-quip'))})},{threshold:.35});
 $$('[data-quip]').forEach(function(s){qio.observe(s)});
}
/* reveal */
function observe(){
 var items=$$('.rv');
 if(!('IntersectionObserver' in window)||reduce){items.forEach(function(e){e.classList.add('in')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
 items.forEach(function(e){io.observe(e)});
}
/* timeline progress */
var tl=$('#tl');
function tlp(){var r=tl.getBoundingClientRect(),v=(window.innerHeight*.85-r.top)/(window.innerHeight*.45);tl.style.setProperty('--p',Math.max(0,Math.min(1,v)).toFixed(3))}
window.addEventListener('scroll',tlp,{passive:true});
/* parallax */
document.addEventListener('pointermove',function(e){
 if(reduce)return;
 var px=(e.clientX/window.innerWidth-.5)*2,py=(e.clientY/window.innerHeight-.5)*2;
 $$('[data-stage]').forEach(function(s){s.style.setProperty('--px',px.toFixed(3));s.style.setProperty('--py',py.toFixed(3))});
});

applyContent();build();observe();tlp();initSpin();
})();
