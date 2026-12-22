
'use strict';
const $=(q,scope=document)=>scope.querySelector(q);
const $$=(q,scope=document)=>[...scope.querySelectorAll(q)];
const book=$('#book'), sheets=$('#sheets'),viewer=$('#viewer'),letter=$('#letter'),cinema=$('#cinema');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const phone=()=>getComputedStyle(document.documentElement).getPropertyValue('--mobile').trim()==='1';
const $icon=(name,cls='icon')=>`<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const t = texts;
const photoText = Object.fromEntries(t.scrapbook.flatMap(chapter => chapter.foto).map(photo => [photo.id, photo]));
const deco=(name,cls)=>$icon(name,'deco '+name+' '+cls);
const art=(name,cls='')=>`<img draggable="false" alt="" class="prop ${cls}" src="art/${name}.webp">`;
const button=(id,txt,icon)=>`<button class="cta" id="${id}">${$icon(icon)}<span>${esc(txt)}</span></button>`;
const grid='<div class="grid-paper"></div>';
const tape='<span aria-hidden="true" class="tape"></span>';
const sparks=deco('spark','s1')+deco('spark','s2');
const pressable=t.navigasi.tab;
const chapters=[0,1,5,6,7];
const pageTitles=t.navigasi.halaman;
let active=0, flipping=false, dialogPhoto=0, videoIndex=0, lit=[true,true], read=false, opening=false;
const descriptions=Array.from({length:14},(_,i)=>photoText[i+1].deskripsi);
const photos=[13,14,9,10,1,2,3,4,5,8,6,7,11,12];
const films=[
 {n:3, duration:22},
 {n:1, duration:17},
 {n:2, duration:38},
 {n:4, duration:20}
].map((f,i)=>({...f,caption:t.video.klip[i].caption,name:t.video.klip[i].nama}));
function texture(){
 const t=document.createElement('canvas'),c=t.getContext('2d');
 t.width=t.height=210;
 const im=c.createImageData(210,210);
 for(let i=0;i<im.data.length;i+=4){
  const val=Math.random();
  im.data[i]=val>.56?253:97;im.data[i+1]=val>.56?245:60;im.data[i+2]=val>.56?243:40;im.data[i+3]=Math.random()*12;
 }
 c.putImageData(im,0,0);
 for(let i=0;i<360;i++){const x=Math.random()*210,y=Math.random()*210;
  c.strokeStyle=i%2?'#af76580f':'#fff4d65e';c.lineWidth=.5+Math.random()*.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.random()*6-3,y+Math.random()*4-2);c.stroke()}
 document.documentElement.style.setProperty('--texture',`url(${t.toDataURL()})`);
}
function polaroid(n,cls,cap='',extra=''){
 return `<button class="polaroid ${cls}" data-photo="${n}" aria-label="${esc(t.kontrol.perbesarFoto)}, ${esc(descriptions[n-1])}"><span class="pic"><img src="media/m${n}.jpg" alt="${esc(descriptions[n-1])}" draggable="false" decoding="async"></span>${cap?`<span class="caption">${cap}</span>`:''}${extra}</button>`;
}
function page(side,content,cla=''){return `<div class="page ${side} ${cla}">${content}</div>`}
function cover(){
 return page('l',`<div class="intro"><img class="hello-bow" src="art/bow.webp" alt="">
 <h1>${esc(t.cover.judul1)} <span>${esc(t.cover.judul2)}</span></h1><div class="nickname">${esc(t.cover.nama)} ${$icon('sketch','sketch')}${$icon('underline','underline')}</div>
 ${button('start',t.cover.tombol,'gift')}</div>
 ${sparks}${deco('spark','s3')}${deco('rays','')}${deco('sketch','h1')}${deco('sketch','h2')}${art('daisy','daisy')}`,'hello')+
 page('r',grid+polaroid(11,'cover-photo',`${esc(t.cover.caption)} ${$icon('sketch','sketch')}`,tape+art('cherries','sticker cherries')+art('heart','red-heart'))+sparks+deco('rays',''),'portrait');
}
function scribble(){return `<svg viewBox="0 0 105 72" class="swirl deco" fill="none" aria-hidden="true"><path d="M2 12q42-17 60 23c12 28-30 39-23 13s47-10 61 19" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"/></svg>`}
function diary(title,copy){return `<div class="diary"><h2>${esc(title)}</h2><p>${esc(copy)}</p></div>`}
function journal(n) {
 const chapter=t.scrapbook[n-1];
 const pic=(id,slot,add=tape)=>polaroid(id,'slot'+slot,esc(photoText[id].caption),add);
 const hearts=deco('sketch','one')+deco('sketch','two');
 const pageTag=`<span class="album-count">${esc(t.navigasi.labelAlbum)} ${n} / 4</span>`;
 switch(n){
 case 1:return page('l',diary(chapter.judul,chapter.ucapan)+
  pic(13,1)+pic(14,2,art('heart','mini-love'))+hearts,'smile')+
  page('r',grid+pic(9,3)+pic(10,4)+art('daisy','petal')+sparks+pageTag,'smile');
 case 2:return page('l',grid+diary(chapter.judul,chapter.ucapan)+pic(2,1,tape)+pic(1,2,art('cherries','sticker cherries'))+sparks,'silly')+
  page('r',pic(3,3,tape)+pic(4,4,tape)+pic(5,5)+hearts+pageTag,'silly');
 case 3:return page('l',diary(chapter.judul,chapter.ucapan)+pic(8,1,tape+art('bow','ribbon'))+hearts,'pretty')+
  page('r',grid+pic(6,2)+pic(7,3)+art('daisy','petal')+sparks+pageTag,'pretty');
 case 4:return page('l',diary(chapter.judul,chapter.ucapan)+
  pic(11,1,tape+art('heart','mini-love'))+sparks,'together')+
  page('r',grid+pic(12,2)+art('bow','ribbon')+hearts+pageTag,'together');
 }
}
function makeSpread(n){
 const spread=document.createElement('div');
 spread.className='spread '+(n===0?'cover':n<=4?'album':n===5?'wish':n===6?'movies':'letter-scene');
 spread.innerHTML=n===0?cover():n<=4?journal(n):n===5?cakePages():n===6?moviePages():letterPages();
 return spread;
}
function indicate(){
 $$('.tab').forEach((el,i)=>{if(i===(active===0?0:active<5?1:active-3))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 $$('.dot').forEach((el,i)=>{if(i===active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 $('#prevPage').disabled=active===0;
 $('#nextPage').ariaLabel=active===7?t.navigasi.kembaliSampul:t.navigasi.berikutnya;
 $('#nextPage').innerHTML=$icon(active===7?'again':'next');
 $('#status').textContent=pageTitles[active]+', halaman '+(active+1)+' dari 8';
}
function bindPage(){
 if(active===5) setCake(false);
 if(active===6) mountFilm();
 if(active===7) opening=false;
}
function goto(n){
 if(n<0||n>7||n===active||flipping||opening||$('dialog[open]')) return;
 const forward=n>active, isSmall=phone();
 const old=$('.spread',sheets),incoming=makeSpread(n);
 if(active===6)releaseFilm();
 active=n; indicate();
 if(motion.matches){sheets.replaceChildren(incoming);bindPage();return}
 flipping=true;
 const turning=document.createElement('div');
 const face=(side,content)=>{const holder=document.createElement('div');holder.className='side '+side+' '+(side==='front'?old:incoming).classList[1];holder.append(content);turning.append(holder)};
 turning.className='turner'+(forward?'':' reverse');
 turning.inert=true; sheets.inert=true;
 if(isSmall){
  if(forward){face('front',old);sheets.append(incoming)}
  else face('front',incoming);
 }else{
  const goingSide=forward?'.r':'.l',nextSide=forward?'.l':'.r';
  face('front',$(goingSide,old));face('back',$(nextSide,incoming));
  old.append($(goingSide,incoming));
 }
 sheets.append(turning);
 const frames=isSmall?[{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(-74deg) translateZ(3cqw)',opacity:.85,offset:.68},{transform:'rotateY(-112deg)',opacity:0}]
 :[0,1,2,3,4].map((v)=>({transform:'rotateY('+((forward?-1:1)*[0,30,90,150,180][v])+'deg) skewY('+[0,-1.8,-3,-1.8,0][v]+'deg)'}));
 const flip=turning.animate(frames,{duration:isSmall?495:720,direction:isSmall&&!forward?'reverse':'normal',easing:'cubic-bezier(.32,.11,.24,1)',fill:'both'});
 flip.onfinish=()=>{
  // Reunite the two real pages after the turn, preserving all media.
  if(!isSmall){incoming.append($(forward?'.r':'.l',old),$('.back .page',turning));if(forward)incoming.prepend($('.l',incoming))}
  sheets.replaceChildren(incoming);sheets.inert=false;
  flipping=false;bindPage();
 };
}
function showPhoto(id){
 dialogPhoto=photos.indexOf(id);$('#photo').src=`media/m${id}.jpg`;$('#photo').alt=descriptions[id-1];
 $('figcaption',viewer).textContent=`${dialogPhoto+1} / ${photos.length}`;
 if(!viewer.open)viewer.showModal();
}
function movePhoto(delta){showPhoto(photos[(dialogPhoto+delta+photos.length)%photos.length])}
function swipe(zone,fn){
 let start=null;
 zone.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.target.closest('input,[data-noswipe],.tab,.cta')){start=null;return}
  start=[e.clientX,e.clientY];
 });
 zone.addEventListener('pointercancel',()=>start=null);
 zone.addEventListener('pointerup',e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
  if(Math.abs(dx)>46&&Math.abs(dx)>1.4*Math.abs(dy)){
   const suppress=evt=>{evt.preventDefault();evt.stopImmediatePropagation()};
   zone.addEventListener('click',suppress,{once:true,capture:true});
   setTimeout(()=>zone.removeEventListener('click',suppress,true),340);
   fn(dx<0?1:-1,e.target);
  }
 });
}
function fillStaticText(){
 document.title=t.cover.judulTab;
 $('.music > span').textContent=t.cover.musik;
 $('.music').title=t.kontrol.putarMusik;
 const labelMap={
  '.music':t.kontrol.putarMusik, '#book':t.kontrol.buku, '.tabs':t.kontrol.bagianBuku,
  '.paginator':t.kontrol.balikHalaman, '#prevPage':t.navigasi.sebelumnya,
  '#nextPage':t.navigasi.berikutnya, '#viewer':t.kontrol.fotoKenangan,
  '#viewer .close':t.kontrol.tutupFoto, '#viewer .light-prev':t.kontrol.fotoSebelumnya,
  '#viewer .light-next':t.kontrol.fotoBerikutnya, '#cinema':t.kontrol.videoPenuh,
  '#cinema .close':t.kontrol.tutupPenuh, '#letter':t.kontrol.suratUntuk,
  '#letter .close':t.kontrol.lipatSurat
 };
 for(const [selector,label] of Object.entries(labelMap)) $(selector).setAttribute('aria-label',label);
 const scroll=$('.letter-scroll');
 const heading=$('h2',scroll), sig=$('.signature',scroll), hug=$('#hug');
 heading.replaceChildren(document.createTextNode(t.surat.judul+' '),heading.querySelector('svg'));
 sig.replaceChildren(document.createTextNode(t.surat.pengirim+' '),sig.querySelector('svg'));
 hug.replaceChildren(hug.querySelector('svg'),document.createTextNode(t.surat.tombolPeluk));
 $$('p',scroll).forEach(p=>p.remove());
 for(const paragraph of t.surat.isi){
  const p=document.createElement('p');p.textContent=paragraph;scroll.insertBefore(p,sig);
 }
}
function init(){
 fillStaticText();
 texture();
 $('.rings').innerHTML='<span class="ring"><i></i></span>'.repeat(9);
 $('.tabs').innerHTML=['home','camera','cake','film','mail'].map((ico,i)=>`<button class="tab" aria-label="${esc(pressable[i])}" data-page="${chapters[i]}">${$icon(ico)}<span aria-hidden="true" class="tip">${esc(pressable[i])}</span></button>`).join('');
 $('#dots').innerHTML=pageTitles.map((name,i)=>`<button class="dot" data-page="${i}" aria-label="${esc(name)}">${$icon('heart')}</button>`).join('');
 sheets.append(makeSpread(0));indicate();
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');
  if(!b)return;
  if(b.dataset.page!=null)goto(+b.dataset.page);
  if(b.dataset.photo)showPhoto(+b.dataset.photo);
  if(b.matches('.close')) b.closest('dialog').close();
  if(b.matches('.light-prev'))movePhoto(-1);
  if(b.matches('.light-next'))movePhoto(1);
  if(b.id==='start')goto(1);
  if(b.id==='prevPage')goto(active-1);
  if(b.id==='nextPage'||b.id==='continue')goto((active+1)%8);
  if(active===5)cakeAction(b);
  if(active===6)filmAction(b);
  if(active===7)letterAction(b);
 });
 for(const dlg of $$('dialog'))dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 window.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'||e.target.closest('input,video'))return;
  const d=e.key==='ArrowLeft'?-1:1;
  if(viewer.open)movePhoto(d);else if(!$('dialog[open]'))goto(active+d);
 });
 swipe(viewer,movePhoto);
 swipe(book,(d,t)=>{
  if(active===6&&t.closest('.reel,.heart-carrousel'))selectFilm(videoIndex+d);
  else goto(active+d);
 });
 const canHover=matchMedia('(hover:hover) and (pointer:fine)');
 book.addEventListener('pointermove',e=>{
  if(!canHover.matches||motion.matches||phone()||flipping)return;
  const r=book.getBoundingClientRect();
  book.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*2.05+'deg');
  book.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*2.5+'deg')
 });
 book.addEventListener('pointerleave',()=>{book.style.removeProperty('--ry');book.style.removeProperty('--rx')});
}


// Angka lilin, sumbu, api dan asap ringan pada lapisan yang terpisah.
function candle(index,num){
 return `<button class="candle c${num}${lit[index]?'':' out'}" data-wick="${index}" aria-label="${esc(t.kontrol.labelLilin)} ${num}">
  <span class="number">${num}</span><i class="wick"></i><i class="fire"><i></i></i><i class="smoke"></i></button>`;
}
function cakePages(){
 return page('l',`<div class="gift-copy" aria-live="polite">${art('bow','headbow')}<h2>${esc(t.kue.judul1)}<br>${esc(t.kue.judul2)} <em>${esc(t.kue.nama)}</em></h2>
 <p>${esc(t.kue.ucapan)}</p>
 ${button('blow',t.kue.tombol,'wind')}<button id="relight" class="sub-action" hidden>${$icon('again')}${esc(t.kue.ulang)}</button></div>
 ${deco('sketch','one')}${art('cherries','sticker bottom-left')}`,'cake-message')+
 page('r',`${grid}<div class="cake-stage"><button id="sweets" aria-label="${esc(t.kontrol.tiupDua)}">
 <img class="pastry" src="art/cake.webp" alt="${esc(t.kontrol.kueAlt)}"></button>
 ${candle(0,1)}${candle(1,6)}</div>${sparks}${deco('spark','s3')}${deco('sketch','one')}${deco('sketch','two')}<div class="cake-caption">${esc(t.kue.caption)} ${$icon('sketch','sketch')}</div>`,'pastry-page');
}
function setCake(celebrate){
 const done=lit.every(v=>!v);
 $('.wish').classList.toggle('blown',done);
 $$('.candle').forEach((el,i)=>{
  el.classList.toggle('out',!lit[i]);el.disabled=!lit[i];
 });
 const heading=$('.cake-message h2'),para=$('.cake-message p'),btn=$('#blow');
 if(done){
  heading.innerHTML=`${esc(t.kue.selesaiJudul1)}<br><em>${esc(t.kue.selesaiJudul2)}</em>`;
  para.textContent=t.kue.selesaiUcapan;
  btn.innerHTML=$icon('film')+esc(t.kue.selesaiTombol);
  $('#sweets').ariaLabel=t.kontrol.nyalakanDua;
  if(celebrate){shower();music.chime()}
 }else{
  heading.innerHTML=`${esc(t.kue.judul1)}<br>${esc(t.kue.judul2)} <em>${esc(t.kue.nama)}</em>`;
  para.textContent=lit.every(Boolean)?t.kue.ucapan:t.kue.satuLilin;
  $('#sweets').ariaLabel=t.kontrol.tiupMenyala;
  btn.innerHTML=$icon('wind')+esc(t.kue.tombol);
 }
 $('#relight').hidden=!done;
}
function cakeAction(b){
 const done=lit.every(v=>!v);
 if(b.dataset.wick!=null)lit[+b.dataset.wick]=false;
 else if(b.id==='relight'||(b.id==='sweets'&&done))lit=[true,true];
 else if(b.id==='blow'&&done){goto(6);return}
 else if(b.id==='blow'||b.id==='sweets')lit=[false,false];
 else return;
 setCake(true);
}
function shower(hearts=false){
 if(motion.matches)return;
 const layer=$('#confetti');
 layer.replaceChildren();
 const palette=['#ff9baf','#ee436b','#fbde7e','#cd609c','#d33854','#fce5e4','#b38dcd'];
 const width=window.innerWidth,height=window.innerHeight;
 const x=width*((hearts||phone()) ? .5 : .68),y=height*(phone() ? .52 : .47);
 for(let n=0;n<(hearts?52:94);n++){
  const bit=document.createElement('i'),size=8+Math.random()*14,vel=(Math.random()-.5)*width*1.45,speed=height*(.8+Math.random()*1.94);
  bit.style.cssText=`left:${x}px;top:${y}px;width:${size}px;color:${palette[n%palette.length]}`;
  if(hearts||n%4===0)bit.innerHTML=$icon('heart');
  else if(n%5===0)bit.innerHTML=$icon('spark');
  else bit.className='paper-bit';
  layer.append(bit);
  const spin=(Math.random()-.5)*(hearts?280:1480);
  const frames=Array.from({length:27},(_,i)=>{
   const t=i/26,dy=height*3.64*t*t-speed*t;
   return {transform:`translate3d(${vel*(1-Math.exp(-1.92*t))*.95+15*Math.sin(n+t*10)}px,${dy}px,0) rotate(${spin*t}deg) rotateY(${(hearts?90:720)*t}deg)`,opacity:Math.min(1,5-5*t)}
  });
  bit.animate(frames,{duration:1450+Math.random()*1340,delay:Math.random()*240,fill:'both',easing:'linear'}).onfinish=()=>bit.remove();
 }
}
function letterPages(){
 return page('l',`<div class="gift-copy">${art('heart','love-prop')}<h2>${esc(t.surat.judul1)}<br><em>${esc(t.surat.judul2)}</em></h2><p>${esc(read?t.surat.pengantarUlang:t.surat.pengantar)}</p>
 ${button('read',read?t.surat.tombolUlang:t.surat.tombolBuka,'mail')}
 <button id="restart" class="sub-action" ${read?'':'hidden'}>${$icon('again')}${esc(t.surat.kembali)}</button>
 </div>${deco('sketch','one')}${art('daisy','bottom-left')}`,'mail-copy')+
 page('r',`${grid}
 <button class="envelope" aria-label="${esc(t.kontrol.segel)}">
  <span class="env-back"></span>
  <span class="env-flap"></span>
  <span class="env-sheet">${esc(t.surat.amplop)} ${$icon('sketch','sketch')}</span>
  <span class="env-sides"></span>
  <span class="env-fold"></span>
  ${art('wax','wax')}
 </button>${sparks}${deco('sketch','one')}${deco('sketch','two')}${art('bow','env-bow')}`,'envelope-page');
}
function letterAction(b){
 if(b.id==='hug'){letter.close('hug');return}
 if(b.id==='restart'){lit=[true,true];videoIndex=0;read=false;goto(0);return}
 if((b.id!=='read'&&!b.matches('.envelope'))||opening||letter.open)return;
 opening=true;
 $('.envelope').classList.add('opening');
 setTimeout(()=>{
  read=true;
  letter.returnValue='';
  letter.showModal();$('.letter-scroll').scrollTop=0;
  opening=false;
 },motion.matches?0:1130);
}
letter.addEventListener('close',()=>{
 $('.envelope')?.classList.remove('opening');
 $('#read span').textContent=t.surat.tombolUlang;$('#restart').hidden=false;
 $('.mail-copy p').textContent=letter.returnValue==='hug'?t.surat.setelahPeluk:t.surat.pengantarUlang;
 if(letter.returnValue==='hug'){shower(true);music.chime()}
});


let player=null,muted=false;
const stamp=t=>'0:'+String(Math.floor(Number.isFinite(t)?t:0)).padStart(2,'0');
function moviePages(){
 const first=films[videoIndex];
 return page('l',`<div class="film-copy">
 ${art('bow','headbow')}<h2>${esc(t.video.judul1)} <em>${esc(t.video.judul2)}</em></h2><p>${esc(first.caption)}</p>
 <div class="heart-carrousel">${films.map((f,i)=>`<button aria-label="${esc(t.kontrol.video)} ${i+1}, ${esc(f.name)}" aria-pressed="${i===videoIndex}" data-movie="${i}" style="--i:${i}"><span><img src="media/poster${f.n}.webp" alt=""></span></button>`).join('')}</div>
 <div class="movie-stepper">
 <button aria-label="${esc(t.kontrol.videoSebelumnya)}" id="filmPrev">${$icon('prev')}</button>
 <span id="filmCount" aria-live="polite">${videoIndex+1} / 4</span>
 <button aria-label="${esc(t.kontrol.videoBerikutnya)}" id="filmNext">${$icon('next')}</button>
 </div></div>
 ${deco('sketch','one')}${deco('spark','s2')}`,'film-title')+
 page('r',`${grid}
 <div class="reel">
  <div class="heart-case">
   <div class="heart-border"></div>
   <div class="heart-crop">
    <img class="blur" src="media/poster${first.n}.webp" alt="">
    <video playsinline preload="none" poster="media/poster${first.n}.webp" aria-label="${esc(t.kontrol.videoKenangan)}" disablepictureinpicture></video>
    <button id="filmToggle" aria-label="${esc(t.kontrol.putarVideo)}"><span>${$icon('play')}</span></button>
   </div>
  </div>
  <div class="playback" data-noswipe>
   <button id="miniPlay" aria-label="${esc(t.kontrol.putar)}">${$icon('play')}</button>
   <span class="clock">0:00</span>
   <input type="range" id="seek" aria-label="${esc(t.kontrol.posisiVideo)}" min="0" max="${first.duration}" step="0.01" value="0">
   <span class="length">${stamp(first.duration)}</span>
   <button id="soundToggle" aria-label="${esc(t.kontrol.bisukan)}">${$icon('sound')}</button>
   <button id="expandFilm" aria-label="${esc(t.kontrol.tampilanPenuh)}">${$icon('expand')}</button>
  </div>
  <p class="film-msg" role="status"></p>
 </div>${sparks}${art('daisy','film-flower')}`,'film-page');
}
function playFilm(){
 if(!player)return;
 if(player.error) player.load();
 $('.film-msg').textContent='';
 player.play().catch(error=>{
  if(error.name!=='AbortError'&&$('.film-msg'))$('.film-msg').textContent=t.video.cobaLagi;
 });
}
function toggleFilm(){if(player.paused)playFilm();else player.pause()}
function controls(){
 if(!player)return;
 const playing=!player.paused;
 music.video(playing);
 $('.heart-case').classList.toggle('playing',playing);
 $('#filmToggle').ariaLabel=playing?t.kontrol.jedaVideo:t.kontrol.putarVideo;
 $('#filmToggle span').innerHTML=$icon(playing?'pause':'play');
 $('#miniPlay').ariaLabel=playing?t.kontrol.jeda:t.kontrol.putar;
 $('#miniPlay').innerHTML=$icon(playing?'pause':'play');
 if(playing)$('.film-msg').textContent='';
}
function timeline(){
 if(!player)return;
 const bar=$('#seek'),dur=Number.isFinite(player.duration)?player.duration:films[videoIndex].duration;
 bar.max=dur;bar.value=player.currentTime||0;
 $('.length').textContent=stamp(dur);
 $('.clock').textContent=stamp(player.currentTime);
 bar.style.setProperty('--now',Math.round(bar.value/dur*100)+'%');
 bar.setAttribute('aria-valuetext',stamp(player.currentTime)+' dari '+stamp(dur));
}
function soundtrack(){
 if(!player)return;
 muted=player.muted;
 $('#soundToggle').ariaLabel=muted?t.kontrol.bunyikan:t.kontrol.bisukan;
 $('#soundToggle').innerHTML=$icon(muted?'muted':'sound');
}
function mountFilm(){
 player=$('video',sheets);
 player.preload='metadata';player.muted=muted;
 player.onpause=controls;player.onplay=controls;player.onvolumechange=soundtrack;
 player.ontimeupdate=timeline;player.onloadedmetadata=timeline;
 player.onerror=()=>{if(player){music.video(false);$('.film-msg').textContent=t.video.gagal}};
 player.onended=()=>{controls(); if(!cinema.open&&videoIndex<films.length-1)selectFilm(videoIndex+1,true)};
 $('#seek').addEventListener('input',e=>{player.currentTime=Number(e.target.value);timeline()});
 selectFilm(videoIndex,false,false);
 soundtrack();
}
function releaseFilm(){
 if(!player)return;
 player.pause();player.removeAttribute('src');player.onerror=null;
 player=null;music.video(false);
}
function selectFilm(idx,autoplay=!player?.paused,turn=true){
 if(!player)return;
 idx=(idx+films.length)%films.length;
 const data=films[idx],delta=(idx-videoIndex+4)%4===3?-1:1;
 videoIndex=idx;
 player.pause();
 $('.film-msg').textContent='';
 player.poster=`media/poster${data.n}.webp`;
 $('.blur').src=player.poster;
 player.setAttribute('aria-label',data.name);
 player.className='clip-'+data.n;
 player.src=`media/v${data.n}.mp4`;
 $('#filmCount').textContent=`${idx+1} / 4`;
 $('.film-copy p').textContent=data.caption;
 $$('.heart-carrousel button').forEach((b,i)=>b.setAttribute('aria-pressed',String(idx===i)));
 if(turn&&!motion.matches){
  $('.heart-case').animate([{transform:`perspective(980px) rotateY(${delta*62}deg) scale(.8) translateX(${delta*9}%)`,opacity:.52},{transform:'perspective(980px) rotateY(0) scale(1)',opacity:1}],{duration:510,easing:'cubic-bezier(.1,.79,.25,1)'});
 }
 timeline();controls();if(autoplay)playFilm();
}
function filmAction(b){
 if(!player)return;
 if(b.id==='filmToggle'||b.id==='miniPlay')toggleFilm();
 if(b.id==='filmPrev'||b.id==='filmNext')selectFilm(videoIndex+(b.id==='filmNext'?1:-1));
 if(b.id==='soundToggle'){player.muted=!player.muted;soundtrack()}
 if(b.dataset.movie!=null){
  if(+b.dataset.movie===videoIndex)toggleFilm();else selectFilm(+b.dataset.movie,true)
 }
 if(b.id==='expandFilm'){
  const paused=player.paused;
  cinema.showModal();$('.film-screen').append(player);player.controls=true;
  if(!paused)playFilm();
 }
}
cinema.addEventListener('close',()=>{
 if(!player)return;
 const paused=player.paused;
 player.controls=false;
 $('.heart-crop').insertBefore(player,$('#filmToggle'));
 if(!paused)playFilm();else controls();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)player?.pause()});
init();

