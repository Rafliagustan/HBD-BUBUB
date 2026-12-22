
'use strict';
// Instrumental ringan. Semua nada dibuat lokal setelah tombol musik ditekan.
const music=(()=>{
 let context,master,delayBus,loop,next=0,i=0,on=false,watching=false;
 const toggle=document.querySelector('.music');
 const chords=[[48,55,64],[43,55,62],[43,53,59],[48,55,64],[45,52,60],[41,53,60],[43,50,59],[48,55,64]];
 const tune=[[67,0,0,0,67,67],[69,0,67,0,72,0],[71,0,0,0,67,67],[69,0,67,0,74,0],
  [72,0,0,0,67,67],[79,0,76,0,72,0],[71,0,69,0,77,77],[76,0,72,0,74,0],
  [72,0,0,0,0,0],[71,0,74,0,76,0],[74,0,71,0,67,0],[64,0,67,0,72,0],
  [76,0,0,79,76,0],[77,0,74,0,72,0],[71,0,0,67,69,71],[72,0,0,0,0,0]];
 const events=[];
 tune.forEach((bar,j)=>{
  let notes=chords[j%8];
  bar.forEach((m,k)=>{
   const triplet=k===5&&j<8 ? .35 : 0;
   events.push([j*6+k+triplet,m,k%2===0?notes[k/2]:0]);
  });
 });
 function setup(){
  context=new (window.AudioContext||window.webkitAudioContext)();
  master=context.createGain(); master.gain.value=0;
  const echo=context.createDelay(1),tail=context.createGain(),lowpass=context.createBiquadFilter();
  echo.delayTime.value=.31;tail.gain.value=.23;lowpass.type='lowpass';lowpass.frequency.value=2900;
  delayBus=context.createGain(); delayBus.connect(echo);echo.connect(tail);tail.connect(lowpass);lowpass.connect(master);lowpass.connect(echo);
  master.connect(context.destination);
 }
 function bell(note,t,volume,duration){
  const f=440*2**((note-69)/12);
  const tone=context.createGain();tone.connect(master);tone.connect(delayBus);
  tone.gain.setValueAtTime(0,t);tone.gain.linearRampToValueAtTime(volume,t+.012);
  tone.gain.exponentialRampToValueAtTime(.00005,t+duration);
  [[1,1],[2.005,.28],[3.008,.08],[5.01,.042]].forEach(([partial,amp])=>{
   const o=context.createOscillator(),g=context.createGain();o.type='sine';
   o.frequency.value=f*partial;g.gain.setValueAtTime(amp,t);
   if(partial>1)g.gain.exponentialRampToValueAtTime(.001,t+duration/partial);
   o.connect(g);g.connect(tone);o.start(t);o.stop(t+duration+.03);
  })
 }
 function pump(){
  if(next<context.currentTime)next=context.currentTime+.045;
  while(next<context.currentTime+.26){
   const [tick,mel,bass]=events[i];
   if(mel)bell(mel,next,.165,2.33);
   if(bass)bell(bass,next+.015,.068,2.75);
   i=(i+1)%events.length;
   next+=((i?events[i][0]:events.length)-tick)*.307;
  }
 }
 function update(){
  if(!context)return;
  clearInterval(loop);
  const playing=on&&!watching&&!document.hidden;
  master.gain.setTargetAtTime(playing ? .64 : 0,context.currentTime,.068);
  if(playing){context.resume().catch(()=>{});pump();loop=setInterval(pump,125)}
  toggle.setAttribute('aria-pressed',String(on));
  toggle.title=toggle.ariaLabel=on?texts.kontrol.matikanMusik:texts.kontrol.putarMusik;
  toggle.classList.toggle('ducked',watching);
 }
 toggle.addEventListener('click',()=>{
  try{
   if(!context)setup();
   on=!on;
   if(on&&watching){document.querySelector('video')?.pause();watching=false}
   update();
  }catch{toggle.title=texts.kontrol.musikGagal;toggle.disabled=true}
 });
 document.addEventListener('visibilitychange',update);
 return {video(playing){watching=playing;update()},chime(){if(on&&context)[72,76,79,84].forEach((v,k)=>bell(v,context.currentTime+.09*k,.14,2))}};
})();

