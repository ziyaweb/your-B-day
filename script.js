const musicBtn=document.getElementById('musicBtn');
const surpriseBtn=document.getElementById('surpriseBtn');
const confettiBtn=document.getElementById('confettiBtn');
const toast=document.getElementById('toast');
let audioCtx=null, timer=null, playing=false;

function note(freq,time,duration=.16){
  if(!audioCtx)return;
  const o=audioCtx.createOscillator(), g=audioCtx.createGain();
  o.type='sine'; o.frequency.value=freq; g.gain.setValueAtTime(0,time); g.gain.linearRampToValueAtTime(.045,time+.02); g.gain.exponentialRampToValueAtTime(.001,time+duration); o.connect(g);g.connect(audioCtx.destination);o.start(time);o.stop(time+duration+.02);
}
function startMusic(){
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  const melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,523.25];
  let i=0;
  timer=setInterval(()=>{if(!playing)return; const t=audioCtx.currentTime; note(melody[i%melody.length],t,.22); note(melody[(i+4)%melody.length]/2,t,.32); i++;},280);
}
musicBtn.addEventListener('click',()=>{
  if(!playing){
    if(!audioCtx) startMusic(); else if(audioCtx.state==='suspended') audioCtx.resume();
    playing=true; musicBtn.classList.add('playing'); musicBtn.innerHTML='♫ <span>playing...</span>';
    showToast('🎶 little birthday music is playing');
  }else{
    playing=false; musicBtn.classList.remove('playing'); musicBtn.innerHTML='♫ <span>music</span>';
    showToast('music paused ♡');
  }
});
function showToast(text){toast.textContent=text;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}
function makeConfetti(count=90){
  const wrap=document.querySelector('.confetti');
  const shapes=['#3f83f8','#ffe47a','#ff9ecb','#081b3a','#bde8ff','#ffffff'];
  for(let i=0;i<count;i++){
    const p=document.createElement('i');p.className='confetti-piece';p.style.left=Math.random()*100+'vw';p.style.top=(-10-Math.random()*20)+'vh';p.style.background=shapes[i%shapes.length];p.style.transform=`rotate(${Math.random()*180}deg)`;p.style.animationDelay=(Math.random()*.5)+'s';p.style.animationDuration=(2+Math.random()*1.8)+'s';wrap.appendChild(p);setTimeout(()=>p.remove(),5000);
  }
}
surpriseBtn.addEventListener('click',()=>{document.body.classList.add('surprise');makeConfetti(55);showToast('💙 SURPRISE! Salsa is officially 19! ✨');setTimeout(()=>document.body.classList.remove('surprise'),800)});
confettiBtn.addEventListener('click',()=>{makeConfetti(130);showToast('🎉 happy 19th, Salsa!');});

document.querySelectorAll('section').forEach(el=>el.classList.add('reveal'));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Birthday countdown to the next December 20.
const heroText=document.querySelector('.hero-text');
const countdown=document.createElement('div');countdown.className='countdown';countdown.innerHTML='<span><b id="cdDays">—</b><small>days</small></span><span><b id="cdHours">—</b><small>hours</small></span><span><b id="cdMin">—</b><small>min</small></span><span><b id="cdSec">—</b><small>sec</small></span>';
heroText.after(countdown);
const cdStyle=document.createElement('style');cdStyle.textContent='.countdown{display:flex;gap:8px;margin-top:22px}.countdown span{min-width:68px;padding:9px 10px;border-radius:16px;background:#fff;border:1px solid rgba(8,27,58,.07);box-shadow:0 8px 20px rgba(8,27,58,.06);text-align:center}.countdown b{display:block;font:800 24px/1 "Baloo 2";color:#081b3a}.countdown small{font-size:9px;color:#8b95a7;text-transform:uppercase;letter-spacing:.08em}.countdown span:nth-child(2) b{color:#3f83f8}.countdown span:nth-child(3) b{color:#ff6cae}.countdown span:nth-child(4) b{color:#d19b00}@media(max-width:800px){.countdown{justify-content:center}}';document.head.appendChild(cdStyle);
function tick(){const now=new Date();let target=new Date(now.getFullYear(),11,20,0,0,0);if(now>target)target=new Date(now.getFullYear()+1,11,20,0,0,0);let s=Math.max(0,target-now);const d=Math.floor(s/86400000);s%=86400000;const h=Math.floor(s/3600000);s%=3600000;const m=Math.floor(s/60000);const sec=Math.floor((s%60000)/1000);cdDays.textContent=d;cdHours.textContent=h;cdMin.textContent=m;cdSec.textContent=sec}tick();setInterval(tick,1000);
