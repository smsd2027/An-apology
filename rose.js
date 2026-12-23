const $=s=>document.querySelector(s);
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);
au.src=MEDIA.song;ph.src=MEDIA.photo;
const go=id=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));if(id)$('#'+id).scrollTop=0};
pin.oninput=()=>{if(pin.value.length<4)return;if(pin.value==='1715'){pin.blur();go('s2')}else{err.textContent='Try again';pin.value=''}};
const F=["Please forgive me baby", "আমাকে ক্ষমা করে দাও সোনা", "मुझे माफ़ कर दो जान", "مجھے معاف کر دو جان", "Perdóname, mi amor", "Pardonne-moi, mon cœur", "Verzeih mir, Schatz", "Perdonami, amore", "Me perdoa, meu bem", "سامحيني يا حبيبتي", "ごめんね、許して", "자기야, 용서해 줘", "宝贝，请原谅我", "Прости меня, родная", "Beni affet bebeğim"];
let t0=0,B=null;
try{B=Bloom}catch(e){}
function frame(now){requestAnimationFrame(frame);if(!B)return;
 const t=t0?(now-t0)/1000:null,z=B.draw(now,t);
 document.querySelectorAll('#top h1,#top p').forEach(e=>e.style.opacity=1-z*1.6);
 if(t>10)$('#next').hidden=false}
const rnd=Math.random;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let started=false;
async function start(){
 if(started)return;started=true;au.play().catch(()=>{});go('s4');
 const b=$('#big');for(let i=0;i<F.length;i++){b.textContent=F[i];await wait(i?420:1600)}
 b.textContent='';for(let i=0;i<F.length;i++){const e=document.createElement('p');e.textContent=F[i];e.style.cssText='margin:2px;font-size:19px;animation:in .6s both;color:'+['#fdeee8','#eab8cd'][i%2];$('#s4').append(e);await wait(120)}
 b.remove();await wait(1400);await document.fonts.load("600 40px 'Playfair Display'");go('top');if(B){B.build();t0=performance.now()}else $('#next').hidden=false;
}
function photo(){t0=0;go('s6')}
if(B)B.size();requestAnimationFrame(frame);addEventListener('resize',()=>B&&B.size());
