const $=s=>document.querySelector(s);
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);
au.src=MEDIA.song;ph.src=MEDIA.photo;
const go=id=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));if(id)$('#'+id).scrollTop=0};
pin.oninput=()=>{if(pin.value.length<4)return;if(pin.value==='1715'){pin.blur();go('s2')}else{err.textContent='Try again';pin.value=''}};
const F=['Forgive me',"I'm truly sorry",'আমাকে ক্ষমা করো','माफ़ कीजिए','Maaf kijiye','Verzeih mir','Pardonne-moi','Perdóname','Perdonami','Me perdoa','سامحيني','ごめんね','미안해','对不起','Прости меня','Beni affet','Συγχώρεσέ με','Maafkan aku','Xin lỗi em','Samahani'];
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
function word(g,p,px,py,size,alpha){g.save();g.translate(px,py);let a=Math.atan2(Math.sin(p.a),Math.cos(p.a));if(a>1.57)a-=3.14;if(a<-1.57)a+=3.14;g.rotate(a);
 g.globalAlpha=alpha;g.fillStyle=p.col;g.font=`bold ${size}px serif`;g.textAlign='center';g.fillText(p.w,0,size/3);
 g.restore()}
function frame(now){
 requestAnimationFrame(frame);x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 for(const s of S){x.globalAlpha=.3+.7*Math.abs(Math.sin(now/900+s[2]));x.fillStyle='#ffe6f2';x.fillRect(s[0],s[1],s[3],s[3])}
 x.globalAlpha=1;if(!t0)return;const t=(now-t0)/1000,u=Math.min(W,H*.56);
 if(t>7){$('#next').hidden=false}
 // peak: camera dives into the front rose so the words become readable
 zoom=ease((t-7.5)/7);const z=1+zoom*zoom*7,fx=W/2,fy=H*.46-u*.11;
 if(t>5.8&&!zoom){if(!cache){cache=document.createElement('canvas');cache.width=c.width;cache.height=c.height;const g=cache.getContext('2d');g.scale(D,D);for(const p of P)word(g,p,p.x,p.y,p.size*.8,.95)}
  x.shadowColor='#c4749a';x.shadowBlur=18;x.drawImage(cache,0,0,W,H);x.shadowBlur=0;return}
 for(const p of P){const k=ease((t-p.d)/1.8);if(!k)continue;
  let px=p.sx+W/2+(p.x-p.sx-W/2)*k,py=p.sy+H/2+(p.y-p.sy-H/2)*k;
  px=fx+(px-fx)*z+(W/2-fx)*zoom;py=fy+(py-fy)*z+(H/2-fy)*zoom;
  if(px<-90||px>W+90||py<-60||py>H+60)continue;word(x,p,px,py,p.size*.8*Math.pow(z,.5),k*(zoom>.4 && P.indexOf(p)%2?.25:.95))}
 document.querySelectorAll("#top h1,#top p").forEach(e=>e.style.opacity=1-zoom*1.4);
}
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;build()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let started=false;
async function start(){
 if(started)return;started=true;au.play().catch(()=>{});go('s4');
 const b=$('#big');for(let i=0;i<10;i++){b.textContent=F[[0,2,3,5,6,7,10,11,13,0][i]];await wait(i?450:1600)}
 for(let i=0;i<14;i++){const e=b.cloneNode(true);e.removeAttribute('id');e.textContent=F[i];e.style.cssText=`position:absolute;margin:0;font-size:30px;white-space:nowrap;left:${5+rnd()*55}%;top:${5+i*6.3}%;animation:in .6s both`;$('#s4').append(e);await wait(110)}
 await wait(1000);go('top');size();t0=performance.now();
}
function photo(){t0=0;go('s6')}
size();requestAnimationFrame(frame);addEventListener('resize',()=>{if(!t0)size()});
