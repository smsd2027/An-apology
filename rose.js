const $=s=>document.querySelector(s);
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);
au.src=MEDIA.song;ph.src=MEDIA.photo;
const go=id=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));if(id)$('#'+id).scrollTop=0};
pin.oninput=()=>{if(pin.value.length<4)return;if(pin.value==='1715'){pin.blur();go('s2')}else{err.textContent='Try again';pin.value=''}};
const F=["Please forgive me baby", "আমাকে ক্ষমা করে দাও সোনা", "मुझे माफ़ कर दो जान", "مجھے معاف کر دو جان", "Perdóname, mi amor", "Pardonne-moi, mon cœur", "Verzeih mir, Schatz", "Perdonami, amore", "Me perdoa, meu bem", "سامحيني يا حبيبتي", "ごめんね、許して", "자기야, 용서해 줘", "宝贝，请原谅我", "Прости меня, родная", "Beni affet bebeğim"];
const c=$('#c'),x=c.getContext('2d');let W,H,D,P=[],S=[],t0=0,zoom=0,cache;
const rnd=Math.random,ease=v=>v<0?0:v>1?1:1-(1-v)**3;
function add(px,py,a,col,size,delay){P.push({x:px,y:py,a,col,size,d:delay,w:F[P.length%F.length],sx:(rnd()-.5)*W*1.6,sy:(rnd()-.5)*H*1.4})}
function build(){
 P=[];const u=Math.min(W,H*.56),cx=W/2,cy=H*.46;
 // wrapping paper
 for(let row=0;row<22;row++){const k=row/21,y=cy+u*(.12+k*.5),half=u*(.43-.3*k);
  for(let px=-half;px<half;px+=u*.075)add(cx+px+u*.035,y+Math.abs(px)*-.18,px<0?.5:-.5,row%7?'#8d6179':'#f0c6d8',u*.017,1.2+k)}
 // ribbon
 for(let i=0;i<70;i++){const a=i/70*6.283;add(cx+Math.sin(a)*u*.14,cy+u*.4+Math.sin(a*2)*u*.035,Math.cos(a*2)*.4,'#ffe3ee',u*.018,2.2)}
 const heads=[[-.25,-.23,.16],[.25,-.22,.16],[0,-.38,.17],[-.2,.02,.15],[.21,.03,.15],[0,-.11,.21]];
 heads.forEach(([hx,hy],i)=>{for(let k=0;k<26;k++){const v=k/25;add(cx+u*(hx*(1-v)),cy+u*(hy+(.5-hy)*v),1.3,'#6fb58c',u*.018,v*.8)}});
 // leaves
 [[-.36,-.06,-.6],[.36,-.07,.6],[-.3,-.37,.7],[.3,-.38,-.7],[-.37,.12,.2],[.37,.13,-.2]].forEach(([lx,ly,an])=>{
  for(let r=-4;r<=4;r++){const len=.13*Math.sqrt(1-(r/5)**2);for(let s=-len;s<len;s+=.045){const dx=s,dy=r*.012;
   add(cx+u*(lx+dx*Math.cos(an)-dy*Math.sin(an)),cy+u*(ly+dx*Math.sin(an)+dy*Math.cos(an)),an,Math.abs(r)>2?'#a9e6c2':'#5e9e79',u*.016,.8+rnd()*.5)}}});
 // mauve roses: rings of cupped petals
 heads.forEach(([hx,hy,R],h)=>{for(let l=0;l<7;l++){const r=R*u*(1-l*.135),n=l<5?5:3;
  for(let p=0;p<n;p++){const base=p*6.283/n+l*.9+h,span=6.283/n*1.15,m=Math.max(4,Math.round(r*span/(u*.02)));
   for(let i=0;i<=m;i++){const q=i/m,a=base+q*span,rr=r*(.84+.16*Math.sin(q*3.14));
    for(let in_=0;in_<(l<4?2:1);in_++){const z=rr*(1-in_*.11);
     add(cx+hx*u+Math.cos(a)*z,cy+hy*u+Math.sin(a)*z*.82,a+1.57,in_?['#8a4f6c','#a2607f'][l%2]:['#d597b4','#e8b4cc','#f6d3e3'][(l+p)%3],u*.017,2+(6-l)*.3+h*.12+q*.3)}}}}});
 S=Array.from({length:90},()=>[rnd()*W,rnd()*H,rnd()*6,rnd()*1.8+.4]);cache=null;
}
const SP={};
function sprite(w,col){return SP[w+col]||(SP[w+col]=(()=>{const s=document.createElement('canvas'),g=s.getContext('2d'),f="600 40px 'Playfair Display',serif";g.font=f;s.width=g.measureText(w).width+12;s.height=64;g.font=f;g.fillStyle=col;g.textBaseline='middle';g.fillText(w,6,32);return s})())}
function word(g,p,px,py,size,alpha){const s=sprite(p.w,p.col),k=size/40;let a=Math.atan2(Math.sin(p.a),Math.cos(p.a));if(a>1.57)a-=3.14;if(a<-1.57)a+=3.14;
 g.save();g.translate(px,py);g.rotate(a);g.globalAlpha=alpha;g.drawImage(s,-s.width*k/2,-32*k,s.width*k,64*k);g.restore()}
const fall=Array.from({length:22},(_,i)=>({x:rnd(),y:rnd(),v:.02+rnd()*.035,a:rnd()*6,i}));
function frame(now){
 requestAnimationFrame(frame);x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 for(const s of S){x.globalAlpha=.25+.75*Math.abs(Math.sin(now/900+s[2]));x.fillStyle='#ffe6f2';x.beginPath();x.arc(s[0],(s[1]-now/300*s[3]%H+H)%H,s[3],0,7);x.fill()}
 x.globalAlpha=1;if(!t0)return;const t=(now-t0)/1000,u=Math.min(W,H*.56);
 if(t>7)$('#next').hidden=false;
 zoom=ease((t-9)/7);document.querySelectorAll('#top h1,#top p').forEach(e=>e.style.opacity=1-zoom*1.4);const z=1+zoom*zoom*7,fx=W/2,fy=H*.46-u*.11;
 const halo=x.createRadialGradient(fx,fy,0,fx,fy,u*.75);halo.addColorStop(0,'rgba(190,100,145,'+.28*ease((t-3)/3)+')');halo.addColorStop(1,'rgba(190,100,145,0)');x.fillStyle=halo;x.fillRect(0,0,W,H);
 // falling word petals
 if(t>5)for(const f of fall)word(x,{w:F[f.i%F.length],col:'#c98aa8',a:Math.sin(now/1100+f.a)*.7},(f.x*W+Math.sin(now/1400+f.a)*30),(f.y+now/1000*f.v)%1.1*H-30,9,.55*ease((t-5)/2));
 if(t>6.5&&!zoom){if(!cache){cache=document.createElement('canvas');cache.width=c.width;cache.height=c.height;const g=cache.getContext('2d');g.scale(D,D);for(const p of P)word(g,p,p.x,p.y,p.size*.8,.95)}
  const by=H*.46+u*.6,m=ease((t-6.5)/2);x.save();x.translate(W/2,by);x.rotate(Math.sin((t-6.5)*1.1)*.025*m*ease((9-t)*2));x.translate(-W/2,-by);x.drawImage(cache,0,0,W,H);x.restore();
  for(let i=0;i<14;i++){const p=P[(i*397+Math.floor(now/900)*131)%P.length],r=Math.sin(now%900/900*3.14)*7;x.fillStyle='#fff';x.globalAlpha=.8;x.fillRect(p.x-r,p.y,r*2,1);x.fillRect(p.x,p.y-r,1,r*2)}return}
 P.forEach((p,i)=>{const k=ease((t-p.d)/2.2);if(!k)return;if(zoom>.35&&i%3)return;
  const sw=(1-k)*2.6,ox=W/2,oy=H*.46-u*.1,dx=(p.sx+(p.x-p.sx-ox)*k),dy=(p.sy+(p.y-p.sy-oy)*k);
  let px=ox+(1-k)*0+dx*Math.cos(sw)-dy*Math.sin(sw),py=oy+dx*Math.sin(sw)+dy*Math.cos(sw);
  px=fx+(px-fx)*z+(W/2-fx)*zoom;py=fy+(py-fy)*z+(H/2-fy)*zoom;
  if(px<-200||px>W+200||py<-80||py>H+80)return;word(x,p,px,py,p.size*.8*Math.pow(z,.5),k*.95)})
}
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;build()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let started=false;
async function start(){
 if(started)return;started=true;au.play().catch(()=>{});go('s4');
 const b=$('#big');for(let i=0;i<F.length;i++){b.textContent=F[i];await wait(i?420:1600)}
 b.textContent='';for(let i=0;i<F.length;i++){const e=document.createElement('p');e.textContent=F[i];e.style.cssText='margin:2px;font-size:19px;animation:in .6s both;color:'+['#fdeee8','#eab8cd'][i%2];$('#s4').append(e);await wait(120)}
 b.remove();await wait(1400);await document.fonts.load("600 40px 'Playfair Display'");go('top');size();t0=performance.now();
}
function photo(){t0=0;go('s6')}
size();requestAnimationFrame(frame);addEventListener('resize',()=>{if(!t0)size()});
