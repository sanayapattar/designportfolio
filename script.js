/* Off-Duty categories + gallery */
var PENCIL=['pencil-1','pencil-2','pencil-3','pencil-4','pencil-5'];
var GRAY=['gray-1','gray-2','gray-3','gray-4','gray-5','gray-6'];
var DIGITAL=['digital-6','digital-2','digital-7','digital-8','digital-4','digital-9','digital-10','digital-1','digital-11','digital-12','digital-5','digital-13','digital-3','digital-14','digital-15','digital-16'];
var POSTERS_IMG=[['poster-jurassic-1','Jurassic Park, by the numbers'],['poster-jurassic-2','Jurassic Park: When Dinosaurs Ruled the Earth'],['poster-eye','An Eye for an Eye'],['poster-closure','Closure'],['poster-continuity','Continuity']];
var LOOKS={
'01':{title:'Parity',kicker:'Look 01 · Web game · UI',link:['Play the live game','https://sanayapattar.github.io/parity/'],
 lead:'A detective game on the web that gives women scientists and inventors back the credit history handed to someone else.',
 facts:[['Project','History of Communication Design · CIA 3'],['Team','Sanaya Pattar, Isha Pathak, Riti Rawat'],['Format','Web game for desktop and phone'],['Content','17 case files, 17 women']],
 sections:[
  {h:'The problem',p:['When our survey asked "who invented this?", people answered Einstein, Newton or Tesla, and almost everyone could name only one woman scientist: Marie Curie. Reading about stolen credit didn\u2019t shock anyone either. People needed to feel it.','Parity is the next stage of our earlier research project, UNCREDITED: 17 discoveries, 17 women whose names got left off.'],imgs:['parity-intro','parity-home'],layout:'two'},
  {h:'Why a game, and why a detective',p:['Every design decision traces back to a research finding. People prefer quizzes and games to reading, so the player investigates and judges the evidence instead of being told the answer. 75% of people were interested but only half said they would finish, so there is a visible goal and a reward at every step. And because facts alone don\u2019t land, each case tells one real story and ends on a reveal.']},
  {h:'The name',p:['In physics, parity is the idea that nature treats left and right the same. In 1956\u201357, Chien-Shiung Wu designed and ran the experiment that proved it can break. Lee and Yang, who proposed the theory, won the 1957 Nobel Prize; Wu was left out.','Parity also means equal standing, which is what the game restores one case at a time. So the first case is the woman behind the word itself.'],imgs:['parity-why'],layout:'one'},
  {h:'How a case plays',p:['Every case follows the same five steps. The scene sets up the story in typewriter text. The myth shows what the history books say. The file asks the player to pull three exhibits (lab notes, papers, journals). Credit Court shows three profiles with names, faces and genders sealed, because credit should follow the work, not the person. Then the reveal: the player scratches off the famous name and hers appears underneath.','Steps two and three are what make it a game rather than an article; the reward at the end is what brings people back.'],imgs:['parity-scene','parity-myth','parity-exhibits','parity-court'],layout:'two'},
  {h:'The reveal',p:['Red is held back for this moment only, so it always means "this is the real answer". The struck-through name, the stamp and the full story of what was taken (and what she won later) land together.'],imgs:['parity-reveal'],layout:'one'},
  {h:'Identity',p:['An archive you get to reopen: a dark records room with cream case-file paper, index cards, stamps and folder tabs, all set in typewriter type. The logo spells PARITY out of periodic-table tiles (P, Ar, I, Ti, Y), so science literally becomes the alphabet.']},
  {h:'Progress, on any screen',p:['The Archive Passport tracks ranks, stamps for every closed case and the new words you have learned, saved in the browser so players can come back. The whole game is built to work on a phone, since most of our audience will meet it there.'],imgs:['parity-passport','parity-m-home','parity-m-case'],layout:'mixed'}
 ]},
'02':{title:'Thermodynamics for a 5-Year-Old',kicker:'Look 02 · Book design · Illustration',
 lead:'A picture book that teaches the laws of thermodynamics to a five-year-old, with a small blue dragon called Boop as the guide.',
 facts:[['Project','Illustrated picture book'],['Reader','Children around five'],['My role','Story, illustration, lettering, layout']],
 sections:[
  {h:'The brief',p:['Explain thermodynamics, one of the driest topics in school science, to a five-year-old, without losing any of the actual science.'],imgs:['book-cover'],layout:'one'},
  {h:'Why a dragon',p:['Thermodynamics is about energy: where it comes from, how it changes and where it goes. A dragon is a creature that literally turns food into fire, so it can act the rules out instead of me explaining them.','On the Rule 1 spread Boop eats his favourite food, the energy becomes fire, and the fire heats his tea. That is "energy can only change form", shown as a story a child can follow with a finger.']},
  {h:'How the book works',p:['One rule per spread, in short sentences and bold comic lettering on warm yellow pages, so the text is easy to read aloud. Boop is painted in soft, textured strokes to feel friendly rather than scary.','Encouraging pages ("We’ve crossed two thermodynamics mountains already!") give a young reader a breather, and a Revision page at the end recaps Rules 0 to 3 with Boop one last time.'],imgs:'BOOK',layout:'grid'}
 ]},
'03':{title:'Everyone Loves Sushi',kicker:'Look 03 · Brand identity · Concept',
 lead:'A brand for a sushi startup in Bandra where the posters, delivery bags and packaging are part of the fun of eating.',
 facts:[['Project','Brand identity concept'],['Brief','A sushi startup built around a visual, interactive experience'],['Deliverables','Logo, posters, delivery-bag prints, packaging'],['My role','Concept, illustration, packaging design']],
 sections:[
  {h:'The brief',p:['Set up a sushi startup that focuses heavily on making the experience visually engaging and interactive.','The name makes the promise: Everyone Loves Sushi. This brand markets itself through the experience rather than through ads, so the design has to live in the things people actually see, touch, open and carry.'],imgs:['sushi-sheet'],layout:'one'},
  {h:'Loud on purpose',p:['Sushi places usually go quiet and minimal. This one goes maximalist, so it stands out on a busy Bandra street. The poster is a close-up of a bite, with the wordmark stacked three times like a chant and the Japanese line 誰もが寿司が大好き ("everyone loves sushi") running down the side. The address and hours sit at the bottom, so the poster does its job as an ad too.','The logo stays simple and hand-made: a stack of illustrated nigiri over a chunky, wobbly wordmark that feels friendly rather than fancy.'],imgs:['sushi-poster','sushi-logo'],layout:'pair'},
  {h:'Drawing the menu',p:['Every item is hand-illustrated once, then reused across the whole brand: the nigiri becomes a repeat pattern and the fish lines up on the packs. The textured, sketchy rendering keeps everything feeling made by hand, which suits a small, playful startup better than glossy food photography.','Early sketches worked out the pack shapes (a box with a round end, and a long triangular tube) next to the fish they would hold.'],imgs:['sushi-nigiri','sushi-fish','sushi-fish-sketch'],layout:'three'},
  {h:'Packaging that’s part of the meal',p:['The packs fold up into a triangular shape, and one side peels away so you can eat straight from the box. Each pack shows what’s inside (nigiri on a textured teal ground, fish on blue with hand-drawn waves) and carries a "Must tries" panel for recommendations and the store number, so opening your order is part of the fun.','The sketches and dielines show how the fold, the triangular end cap and the sticky peel-off side were worked out before the final artwork.'],imgs:['sushi-pack-1','sushi-sketch','sushi-pack-2','sushi-pack-v','sushi-packs'],layout:'pack'},
  {h:'Delivery bags',p:['Two prints in the brand blue: neat rows of maki with chopsticks under the wordmark, and an all-over nigiri pattern. Every delivery then carries the brand across the city, which matters most for a startup with no ad budget.'],imgs:['sushi-bag-1','sushi-bag-2'],layout:'two'}
 ]},
'05':{title:'MeltPlan',kicker:'Look 04 · Branding · LinkedIn',
 lead:'A LinkedIn system for a construction-tech startup, designed so a general contractor scrolling past knows in one glance what MeltPlan does, and that it’s built by people who understand job sites.',
 facts:[['Client','MeltPlan, AI for pre-construction'],['Deliverables','4 profile banners, 6 Featured cards'],['Formats','1584 × 396 and 1200 × 627 px'],['My role','Concept, type, illustration, layout']],
 sections:[
  {h:'The brief',p:['MeltPlan uses AI to help general contractors with estimating, scheduling and bid leveling. Their buyers, pre-construction leads and estimators, spend their time on LinkedIn, so the company page and the founders’ profiles act as the shop window. They needed banners and a Featured row that all read as one brand.']},
  {h:'Why it looks like this',p:['Construction marketing usually leans on stock photos of hard hats. I wanted the visuals to feel drawn by someone who reads plans, so I used line drawings of towers, cranes and grids, as if sketched on a blueprint, set in a deep green taken from MeltPlan’s own palette.','The type is heavy and short so it still reads at thumbnail size. Each banner carries one idea: "Building better buildings, with AI"; "Plan slow, build fast", with a bar showing the one-third / two-thirds time split; the MELT acronym (Material, Equipment, Labor, Time); and "Fewer surprises".'],imgs:['meltplan-banner-1','meltplan-banner-2','meltplan-banner-3','meltplan-banner-4'],layout:'stack'},
  {h:'Process',p:['Round one explored type and form together, and round two started again from a new moodboard. I ran a font study (Big Shoulders, Instrument Serif, Barlow Condensed, Archivo Black) on co-founder Tanmaya Kala’s personal banners, then tested the line art in Midnight, Blueprint, Forest and a navy-and-gold "Cranes" palette, each in light and dark.','The dark brand palette won: it holds up best in LinkedIn’s white feed, and the drawings glow against it.']},
  {h:'Final Featured row',p:['Six cards: the pinned intro post, the demo video, the website, the "Building Fast and Slow" newsletter, Book a call, and The Punch List podcast. They share the logo position, label style and type scale, so the row reads as one set while each card does a different job.'],imgs:['meltplan-card-1','meltplan-card-2','meltplan-card-3','meltplan-card-4','meltplan-card-5','meltplan-card-6'],layout:'two'}
 ]},
'06':{title:'Shreya Pattar',kicker:'Look 05 · Personal branding · LinkedIn',
 lead:'A personal brand for Shreya Pattar, the LinkedIn creator, speaker and agency founder known as "The LinkedIn Girl".',
 facts:[['Client','Shreya Pattar, founder of SPVentures'],['Deliverables','Profile banner, 3 Featured covers'],['Formats','1584 × 396 and 1200 × 627 px'],['My role','Art direction, layout, type']],
 sections:[
  {h:'The brief',p:['Shreya’s profile is her storefront: people land on it after a post does well and decide in seconds whether to follow, hire or book her. The banner had to say who she is, and the Featured row had to turn visitors into bookings.']},
  {h:'Why a spotlight',p:['She is a speaker first, so the banner is a stage: a beam of light from above, Shreya at the mic, and her title set in a display serif with italics for a bit of personality. Her credentials sit on one line (Speaker & Coach · 180+ clients · 90M+ impressions) because proof persuades more than adjectives.','Everything sits clear of the bottom-left corner, where LinkedIn’s profile photo covers the banner, and "Book a call" sits top-left where the eye lands first.'],imgs:['shreya-banner'],layout:'one'},
  {h:'Process',p:['I explored four directions: Keynote, Spotlight, Editorial and a Credentials line. Spotlight was chosen, then tested inside a full-size profile mockup on desktop and phone, because the phone crops banners hard.','The Featured covers were tried at two headline sizes (84 and 72 px) and in a centred, text-only version, since LinkedIn shows them as small thumbnails.'],imgs:['shreya-profile'],layout:'one'},
  {h:'Final Featured covers',p:['Three covers, each with one action: book her as a speaker, hire the agency as ghostwriters, and book a 60-minute authority-building call. They reuse the banner’s blue gradient, grain and serif headlines, so the whole profile feels like one piece.'],imgs:['shreya-card-1','shreya-card-2','shreya-card-3'],layout:'two'}
 ]},
'07':{title:'Scrypther',kicker:'Look 06 · Typeface · Card game',
 lead:'I designed a typeface called Scrypther, then turned the story of how I made it into Letterdex: a 16-card game that teaches first-year design students what typography is.',
 facts:[['Project','Typography EA, B.Des Communication Design'],['Audience','First-year design students, 17 to 19'],['Format','16 two-sided cards, 63 × 88 mm'],['My role','Type design, illustration, writing, print']],
 sections:[
  {h:'The brief',p:['Design a typeface, then teach it to first-year design students in 16 two-sided cards: simple words, about 70% text and 30% pictures, in a 90s Pokémon anime style.'],imgs:['typo-card01'],layout:'narrow'},
  {h:'Why a mantis',p:['The praying mantis hunts with blade-shaped front legs, and Scyther, the mantis Pokémon, exaggerates the same shape. That gave me one rule for every letter: thick base, smooth bend, sharp tip.','One clear rule is what makes 26 different letters feel like a family, and it is easy for a first-year student to spot and remember.'],imgs:['typo-mantis','typo-scyther'],layout:'two'},
  {h:'Sketching and choosing',p:['I drew six tries per letter on grid paper, so the baseline and cap height stayed fixed while the shapes went spiky, curly, round and odd. Every sketch was tested against the blade rule: kept if it passed, dropped if it was too round or too wild (most of the Gs).','Then refinement: B got thicker to match, N’s soft ends became sharp flags, Z borrowed K’s flags, Q keeps its spike on the outside only, and the missing W was built from two crossed Vs. Finally every letter was brought to the same weight.'],imgs:['typo-sketch-1','typo-sketch-2','typo-sketch-3'],layout:'three'},
  {h:'The final typeface',p:['Scrypther: 26 letters, one family, every end a blade.'],imgs:['typo-alphabet'],layout:'mid'},
  {h:'Why cards',p:['Students already know how to read a Pokémon card, so every part of the card carries a piece of the lesson: the stage is the step in the process, Lv and number give the order, the attack says what happened, "New Word" teaches one type term, and the flavour text is something to remember.','The front tells the story from first sketch to "Mega EX". The back shows the full A to Z spread across all 16 cards, and it only lines up when the cards are in the right order. Sort, flip, read: the reveal checks your answer.'],imgs:['typo-cards16'],layout:'one'},
  {h:'Print',p:['Both sides print on one 252 × 352 mm sheet, double-sided, with a riso texture, and are cut into 16 cards by hand.'],imgs:['typo-story','typo-reveal','typo-print'],layout:'three'}
 ]}
};
var BOOK=['book-cover','book-06','book-08','book-07','book-01','book-03','book-05','book-04','book-02','book-09'];
var cats=[["Colour pencil",PENCIL.length,"Colour|pencil",PENCIL],["Digital work",DIGITAL.length,"Digital|work",DIGITAL],["Grayscale studies",GRAY.length,"Grayscale|studies",GRAY],["Posters",POSTERS_IMG.length,"Posters",POSTERS_IMG.map(function(p){return p[0];})]];
var tonesOD=[['#d9c7b0','#7f8f9c'],['#c4a49a','#5f6d58'],['#b9a58f','#55524e'],['#8e9aa6','#2f3438']];
var grid=document.getElementById('offduty-grid'),gal=document.getElementById('gallery'),gg=document.getElementById('gallery-grid');
function imgUrl(n){return 'img/'+n+'.jpg';}
function openGallery(title,imgs,count,desc,wide){
  document.getElementById('gallery-title').textContent=title; gg.innerHTML='';
  document.getElementById('gallery-desc').textContent=desc||'';
  gg.className='gallery-grid'; gg.classList.toggle('imgs',!!imgs); gg.classList.toggle('wide',!!wide);
  if(imgs){ imgs.forEach(function(n){var im=document.createElement('img');im.src=imgUrl(n);im.alt=title;im.loading='lazy';gg.appendChild(im);}); }
  else { for(var k=1;k<=count;k++){var d=document.createElement('div');d.className='label';d.textContent='Work '+k;gg.appendChild(d);} }
  gal.scrollTop=0; gal.classList.add('open');document.body.style.overflow='hidden';
}
cats.forEach(function(c,i){
  var b=document.createElement('button');b.className='od-card';b.style.setProperty('--i',i);
  var th='';for(var k=0;k<4;k++){
    if(c[3]) th+='<i style="background:url('+imgUrl(c[3][k%c[3].length])+') center/cover"></i>';
    else {var t=tonesOD[(i+k)%4];th+='<i style="--c1:'+t[0]+';--c2:'+t[1]+'"></i>';}
  }
  b.innerHTML='<div><div class="od-top label"><span>('+String(i+1).padStart(2,'0')+') · '+c[1]+' works</span><span class="go">View look →</span></div><div class="od-thumbs">'+th+'</div></div>'+
    '<div class="od-name" style="--fs:'+(Math.max.apply(null,c[2].split('|').map(function(w){return w.length;}))>10?'7.4vw':'10.5vw')+'">'+c[2].split('|').map(function(w){return '<span>'+w+'</span>';}).join('')+'</div>';
  b.onclick=function(){openGallery(c[0],c[3],c[1]);};
  grid.appendChild(b);
});
function openCase(L){
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  document.getElementById('gallery-title').textContent=L.title;
  document.getElementById('gallery-desc').textContent=L.kicker;
  gg.className='gallery-grid case';
  var html='<p class="cs-lead">'+esc(L.lead)+'</p>'+(L.link?'<a class="btn solid cs-link" href="'+L.link[1]+'" target="_blank" rel="noopener">'+esc(L.link[0])+' \u2197</a>':'')+'<dl class="cs-facts">'+L.facts.map(function(f){return '<div><dt class="label">'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>';}).join('')+'</dl>';
  L.sections.forEach(function(s,i){
    var imgs=s.imgs==='BOOK'?BOOK:(s.imgs||[]);
    html+='<section class="cs-sec"><div class="cs-text"><span class="label cs-num">'+String(i+1).padStart(2,'0')+'</span><h4>'+esc(s.h)+'</h4>'+s.p.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</div>';
    if(imgs.length) html+='<div class="cs-imgs '+(s.layout||'two')+'">'+imgs.map(function(n){return '<img src="'+imgUrl(n)+'" alt="'+esc(L.title)+'" loading="lazy">';}).join('')+'</div>';
    html+='</section>';
  });
  gg.innerHTML=html; gal.scrollTop=0; gal.classList.add('open'); document.body.style.overflow='hidden';
}
function closeGal(){gal.classList.remove('open');document.body.style.overflow='';}
document.getElementById('gallery-close').onclick=closeGal;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeGal();});




/* Scroll effects: letters rise with scroll, hero shrinks into a card, Off-Duty cards stack */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function split(el){
    var n=0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(c){
        if(c.nodeType===3){
          var frag=document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function(word){
            if(!word) return;
            if(/^\s+$/.test(word)){frag.appendChild(document.createTextNode(' '));return;}
            var w=document.createElement('span');w.className='w';
            word.split('').forEach(function(ch){var s=document.createElement('span');s.className='ch';s.textContent=ch;s.style.setProperty('--n',n++);w.appendChild(s);});
            frag.appendChild(w);
          });
          node.replaceChild(frag,c);
        } else if(c.nodeType===1 && c.tagName!=='BR') walk(c);
      });
    })(el);
    el.classList.add('split'); el.setAttribute('aria-label', el.getAttribute('aria-label')||el.textContent);
    return el.querySelectorAll('.ch');
  }
  split(document.querySelector('.ct-name'));
  if(reduce) return;
  var heads=[].map.call(document.querySelectorAll('.section-title,.gosee-big,.wrap-big'),function(el){return {el:el,chars:split(el)};});
  var hero=document.querySelector('.call-time'), heroIn=hero.querySelectorAll('.inner');
  var cards=[].slice.call(document.querySelectorAll('.od-card')), fan=document.querySelector('.fan');
  var ticking=false;
  function ease(t){return 1-Math.pow(1-t,3);}
  function clamp(v){return v<0?0:v>1?1:v;}
  function update(){
    ticking=false;
    var vh=innerHeight, y=scrollY;
    // hero
    var p=clamp(y/vh);
    hero.style.transform='scale('+(1-.12*p).toFixed(4)+')';
    hero.style.borderRadius=(28*p).toFixed(1)+'px';
    for(var i=0;i<heroIn.length;i++) heroIn[i].style.opacity=(1-.8*p).toFixed(3);
    // headings: letters rise as the heading travels up the screen
    heads.forEach(function(h){
      var r=h.el.getBoundingClientRect(); if(r.bottom<0||r.top>vh) return;
      var q=clamp((vh-r.top)/(vh*.5)), n=h.chars.length;
      for(var k=0;k<n;k++){var t=ease(clamp(q*1.7-k/n*.7));h.chars[k].style.transform='translateY('+((1-t)*105).toFixed(1)+'%)';}
    });
    // Now Casting: the deck fans open as the section scrolls into view
    if(fan){ var fr=fan.getBoundingClientRect(); var op=clamp((vh-fr.top)/(vh*.5+fr.height*.5)); op=op<.5?2*op*op:1-Math.pow(-2*op+2,2)/2; fan.style.setProperty('--open',op.toFixed(3)); }
    // stacked cards: a card shrinks back as the next one slides over it
    for(var j=0;j<cards.length-1;j++){
      var a=cards[j].getBoundingClientRect(), b=cards[j+1].getBoundingClientRect();
      var t2=clamp(1-(b.top-a.top)/a.height);
      cards[j].style.transform='scale('+(1-.06*t2).toFixed(4)+')';
      cards[j].style.filter='brightness('+(1-.08*t2).toFixed(3)+')';
    }
  }
  addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(update);} },{passive:true});
  addEventListener('resize',update); update();
})();

/* Card click: lift + straighten, then open project page */
document.querySelectorAll('.card').forEach(function(card){
  card.addEventListener('click',function(e){
    e.preventDefault();card.classList.add('picked');
    setTimeout(function(){card.classList.remove('picked'); var L=LOOKS[card.dataset.look]; if(L) openCase(L);/* location.href = 'look-'+card.dataset.look+'.html'; */},900);
  });
});

(function () {
  var RADIUS = 170;
  // [pixel size, brightness boost, fully-on inside this fraction of RADIUS, fades to nothing at this fraction]
  var LAYERS = [[2, 2.2, .55, 1], [4, 2.8, .42, .8], [7, 3.4, .28, .62], [11, 4, .08, .44]];

  /* ---------- 1. Call time clock (IST) ---------- */
  var clocks = document.querySelectorAll('.call-time-clock');
  if (clocks.length) {
    var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    var tick = function () { var t = fmt.format(new Date()) + ' IST'; for (var i = 0; i < clocks.length; i++) clocks[i].textContent = t; };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- 2. Gradual pixel lens ---------- */
  var lace = document.querySelector('.call-time .lace');
  if (!lace) return;
  if (window.matchMedia('(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;

  var host = lace.parentElement, ls = getComputedStyle(lace);
  var m = /url\(["']?(.*?)["']?\)/.exec(ls.backgroundImage);
  if (!m) return;
  var bg = getComputedStyle(host).backgroundImage !== 'none' ? null : getComputedStyle(host).backgroundColor;
  if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = '#111111';

  var cv = document.createElement('canvas');
  cv.className = 'lace-lens'; cv.setAttribute('aria-hidden', 'true'); cv.style.zIndex = ls.zIndex;
  lace.parentNode.insertBefore(cv, lace.nextSibling);
  var ctx = cv.getContext('2d');
  var D = RADIUS * 2, tmp = document.createElement('canvas'); tmp.width = tmp.height = D;
  var tctx = tmp.getContext('2d');
  var img = new Image(), layers = [], W = 0, H = 0;

  function layer(block, boost) {
    var sz = ls.backgroundSize.split(' ');
    var tw = parseFloat(sz[0]) || img.naturalWidth;
    var th = (sz[1] && sz[1] !== 'auto') ? parseFloat(sz[1]) : tw * img.naturalHeight / img.naturalWidth;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d');
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, W, H); }
    x.globalAlpha = Math.min(1, (parseFloat(ls.opacity) || 1) * boost);
    for (var yy = 0; yy < H; yy += th) for (var xx = 0; xx < W; xx += tw) x.drawImage(img, xx, yy, tw, th);
    if (block < 2) return c;
    var cw = W, ch = H, gw = Math.ceil(W / block), gh = Math.ceil(H / block);
    while (cw / 2 >= gw) { // halve repeatedly so the thread is averaged, not sampled
      var n = document.createElement('canvas'); n.width = Math.ceil(cw / 2); n.height = Math.ceil(ch / 2);
      n.getContext('2d').drawImage(c, 0, 0, n.width, n.height); c = n; cw = n.width; ch = n.height;
    }
    var s = document.createElement('canvas'); s.width = gw; s.height = gh;
    s.getContext('2d').drawImage(c, 0, 0, gw, gh);
    var out = document.createElement('canvas'); out.width = W; out.height = H;
    var o = out.getContext('2d'); o.imageSmoothingEnabled = false;
    o.drawImage(s, 0, 0, gw * block, gh * block);
    return out;
  }

  function build() {
    W = lace.offsetWidth; H = lace.offsetHeight;
    if (!W || !H || !img.naturalWidth) return;
    cv.width = W; cv.height = H;
    cv.style.left = lace.offsetLeft + 'px'; cv.style.top = lace.offsetTop + 'px';
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    layers = LAYERS.map(function (L) { return layer(L[0], L[1]); });
  }

  img.onload = function () { build(); };
  img.src = m[1];
  if (window.ResizeObserver) new ResizeObserver(function () { build(); draw(); }).observe(lace);

  var tx = 0, ty = 0, x0 = 0, y0 = 0, grow = 0, target = 0, raf = null;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!layers.length || grow < .01) return;
    var sx = Math.round(x0 - RADIUS), sy = Math.round(y0 - RADIUS);
    for (var k = 0; k < layers.length; k++) {
      var L = LAYERS[k];
      tctx.globalCompositeOperation = 'source-over';
      tctx.clearRect(0, 0, D, D);
      tctx.drawImage(layers[k], sx, sy, D, D, 0, 0, D, D);
      var g = tctx.createRadialGradient(RADIUS, RADIUS, Math.max(0, RADIUS * L[2] * grow), RADIUS, RADIUS, Math.max(1, RADIUS * L[3] * grow));
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      tctx.globalCompositeOperation = 'destination-in';
      tctx.fillStyle = g; tctx.fillRect(0, 0, D, D);
      ctx.drawImage(tmp, sx, sy);
    }
  }

  function loop() {
    x0 += (tx - x0) * 0.14; y0 += (ty - y0) * 0.14; grow += (target - grow) * 0.08;
    draw();
    raf = (Math.abs(tx - x0) > .3 || Math.abs(ty - y0) > .3 || Math.abs(target - grow) > .005) ? requestAnimationFrame(loop) : null;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }

  host.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var r = lace.getBoundingClientRect();
    tx = e.clientX - r.left; ty = e.clientY - r.top;
    if (target === 0) { x0 = tx; y0 = ty; target = 1; cv.style.opacity = '1'; }
    kick();
  });
  host.addEventListener('pointerleave', function () { target = 0; kick(); });
})();
