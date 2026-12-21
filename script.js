// Add your details here
const START="";             // date your story began, e.g. "2025-03-15"
const REASONS={"Your smile":"It fixes my worst days.","The way you care":"You notice what others miss.","Your anger 😅":"Still cute. Still scary.","Just you":"No reason needed."};
const $=id=>document.getElementById(id),S=[...document.querySelectorAll('section')];
let cur=0,p=0,no=0;
function next(){S[cur].classList.remove('on');S[++cur].classList.add('on');scrollTo(0,0)}
document.querySelectorAll('[data-next]').forEach(b=>b.onclick=next);
const pics=[...document.querySelectorAll('#frame img')];
function show(){pics.forEach((im,i)=>im.hidden=i!==p);$('cap').textContent=pics.length?(p+1)+' of '+pics.length:'Your photos will go here.'}
function move(d){if(pics.length){p=(p+d+pics.length)%pics.length;show()}}
$('prev').onclick=()=>move(-1);$('nxt').onclick=()=>move(1);show();
for(const [k,v] of Object.entries(REASONS)){const li=document.createElement('li'),b=document.createElement('button');b.className='ghost';b.textContent=k;b.onclick=()=>b.textContent=v;li.append(b);$('reasons').append(li)}
if(START)$('since').textContent=Math.floor((Date.now()-new Date(START))/864e5)+' days of us, and counting.';
function hearts(){for(let i=0;i<30;i++){const h=document.createElement('span');h.className='fly';h.textContent=['❤️','💕','🌸'][i%3];h.style.cssText=`left:${Math.random()*95}vw;animation-delay:${Math.random()*2}s`;document.body.append(h);setTimeout(()=>h.remove(),8500)}}
$('yes').onclick=()=>{$('no').hidden=true;hearts();next()};
setInterval(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const h=document.createElement('span');h.className='fly';h.textContent=['❤️','✨','🌸'][Math.random()*3|0];h.style.left=Math.random()*95+'vw';document.body.append(h);setTimeout(()=>h.remove(),6000)},900);
function run(e){e.preventDefault();const b=$('no');const room=Math.max(0,Math.min(110,innerWidth-$('yes').getBoundingClientRect().right-b.offsetWidth-28));
b.style.transform=`translate(${Math.random()*room}px,${no%2?-75:85}px)`;
clearTimeout(b.back);b.back=setTimeout(()=>b.style.transform='',1200);
$('say').textContent=['Oops, it ran away! 😜','No is shy today 🙈','Try the pink one ❤️'][no++%3]}
['pointerenter','pointerdown','focus','click'].forEach(t=>$('no').addEventListener(t,run));

$('check').onclick=()=>{/love|pyaar|pyar|prem|ishq|प्रेम|प्यार/i.test($('ans').value)?next():$('hint').textContent='Hint: in English, four letters, starts with L.'};
$('box').onclick=()=>{$('box').textContent='💝';$('gift').textContent='Inside is a promise: one date, your choice, my treat.';$('after').hidden=false};
['💙','💚','💛','❤️','💜'].forEach(c=>{const b=document.createElement('button');b.className='big';b.style.fontSize='2.2rem';b.textContent=c;b.setAttribute('aria-label',c);b.onclick=()=>{if(c==='❤️'){hearts();next()}else $('miss').textContent='Not that one. Try again!'};$('hearts').append(b)});

// Music starts on the first button tap (browsers block it before that)
const music=$('music'),mute=$('mute');music.volume=.6;
S[0].querySelector('button').addEventListener('click',()=>{mute.hidden=false;music.play().catch(()=>{mute.textContent='🔇 Music'})});
mute.onclick=()=>{if(music.paused){music.play();mute.textContent='🔊 Music'}else{music.pause();mute.textContent='🔇 Music'}};
// Automatic slideshow
setInterval(()=>{if($('frame').closest('section').classList.contains('on'))move(1)},3000);
