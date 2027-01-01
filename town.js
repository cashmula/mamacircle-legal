// Draws the snowy town on a canvas: draw(p, T), p from 0 (night, 03:12) to 1
// (morning, 11:00), T in seconds. Used by home.js and sky.js.
(()=>{const R=matchMedia("(prefers-reduced-motion:reduce)").matches
const rnd=s=>()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s))^s>>>14)>>>0
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=(c,a=1)=>`rgba(${c.map(Math.round).join()},${a})`
const key=(t,...k)=>{const n=k.length-1,i=Math.min(n-1,Math.floor(t*n));return mix(k[i],k[i+1],t*n-i)}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function Town(cv,seed){const g=cv.getContext("2d");let W,H,B=[],st=[],fl=[],trees=[],S=1
function build(){const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);S=Math.max(.62,Math.min(1.25,W/1440))*(cv.dataset.seed?.74:1);const r0=rnd(seed),r=()=>(r0()%1e6)/1e6
st=[...Array(150)].map(()=>[r()*W,r()*H*.6,r()*1.2+.3,r()*6]);fl=[...Array(W<700?60:130)].map(()=>[r(),r(),r()*1.8+.7,r()*6]);B=[];trees=[]
for(let L=0;L<3;L++){const base=H*[.745,.835,.93][L],sc=S*[.58,.8,1.12][L];let x=-60*r();while(x<W+60){const block=r()<[.62,.5,.42][L],w=(block?150+r()*120:84+r()*46)*sc,fl_=block?3+Math.floor(r()*3):2,fh=34*sc,h=fl_*fh+16*sc,roof=block?(r()<.5?0:26*sc):(40+r()*16)*sc
const b={L,x,w,h,base,roof,block,t:Math.floor(r()*5),win:[],ch:r()<.7?r()*.5+.2:0};const cols=Math.max(2,Math.round(w/(31*sc))),cw=w/cols
for(let f=0;f<fl_;f++)for(let c=0;c<cols;c++)b.win.push({x:x+cw*(c+.5)-7.5*sc,y:base-h+12*sc+f*fh,w:15*sc,h:20*sc,on:r(),hue:r(),p:r()*6,who:L==2&&r()<.16})
B.push(b);x+=w+(r()<.35?(26+r()*44)*sc:3*sc);if(r()<.5)trees.push({L,x:x-14*sc,y:base+3,h:(64+r()*60)*sc})}}}
const wall=[["#33444f","#a98d78"],["#3b3a47","#b56a5c"],["#2f4547","#d9b97e"],["#3a4450","#ece3d0"],["#2b3c49","#8ea6a5"]].map(p=>p.map(hex))
function pram(x,y,s,coat,dir,ph){const c=css(coat);g.save();g.translate(x,y);g.scale(s*dir,s);g.lineCap="round";g.lineJoin="round"
g.strokeStyle="#2b2530";g.lineWidth=7;const k=Math.sin(ph)*8;g.beginPath();g.moveTo(-3,-38);g.lineTo(-3-k,-2);g.moveTo(4,-38);g.lineTo(4+k,-2);g.stroke()
g.fillStyle=c;g.beginPath();g.moveTo(-11,-88);g.quadraticCurveTo(0,-95,11,-88);g.lineTo(18,-34);g.quadraticCurveTo(0,-28,-17,-34);g.closePath();g.fill()
g.fillStyle="#d9a98a";g.beginPath();g.arc(1,-102,10,0,7);g.fill();g.fillStyle="#6e3b45";g.beginPath();g.arc(0,-105,11,Math.PI*.98,Math.PI*2.02);g.fill();g.beginPath();g.arc(-1,-118,4.5,0,7);g.fill()
g.strokeStyle=c;g.lineWidth=8;g.beginPath();g.moveTo(6,-80);g.quadraticCurveTo(18,-62,34,-60);g.stroke()
g.strokeStyle="#2b2530";g.lineWidth=3.2;g.beginPath();g.moveTo(34,-62);g.lineTo(48,-44);g.lineTo(84,-12);g.moveTo(84,-40);g.lineTo(52,-12);g.stroke()
g.fillStyle="#24434f";g.beginPath();g.moveTo(44,-56);g.lineTo(96,-56);g.quadraticCurveTo(94,-30,70,-30);g.quadraticCurveTo(46,-30,44,-56);g.fill();g.beginPath();g.moveTo(70,-56);g.arc(70,-56,26,-Math.PI/2-.1,0);g.closePath();g.fill()
for(const X of[52,86]){g.fillStyle="#2b2530";g.beginPath();g.arc(X,-9,9,0,7);g.fill();g.fillStyle="#dfe7ea";g.beginPath();g.arc(X,-9,4,0,7);g.fill()}g.restore()}
let sink=0,hide=0;function draw(p,T){const n=1-ss(.3,.85,p),light=ss(0,.42,p),off=ss(.62,.95,p)
const top=key(p,[9,22,32],[18,42,58],[92,112,142],[168,201,218]),mid=key(p,[20,48,62],[52,72,92],[226,164,150],[226,236,238]),low=key(p,[38,74,86],[122,96,104],[255,206,158],[255,240,218])
let G=g.createLinearGradient(0,0,0,H*.8);G.addColorStop(0,css(top));G.addColorStop(.55,css(mid));G.addColorStop(1,css(low));g.fillStyle=G;g.fillRect(0,0,W,H)
for(const s of st){g.globalAlpha=n*(.5+.4*Math.sin(T*1.1+s[3]));g.fillStyle="#fff";g.beginPath();g.arc(s[0],s[1],s[2],0,7);g.fill()}g.globalAlpha=1
const moon=n*(1-hide);const mx=W*(W<700?.84:.8),my=H*((W<700?.55:.25)-.1*p);if(moon>.02){G=g.createRadialGradient(mx,my,10,mx,my,190*S);G.addColorStop(0,`rgba(255,240,214,${.28*moon})`);G.addColorStop(1,"rgba(255,240,214,0)");g.fillStyle=G;g.fillRect(0,0,W,H);g.fillStyle=`rgba(255,244,224,${moon})`;g.beginPath();g.arc(mx,my,34*S,0,7);g.fill()}
if(p>.45){const sy=H*(.84-.3*ss(.5,1,p)),a=ss(.5,.85,p);G=g.createRadialGradient(W*.66,sy,8,W*.66,sy,420*S);G.addColorStop(0,`rgba(255,236,196,${a})`);G.addColorStop(.14,`rgba(255,222,170,${a*.6})`);G.addColorStop(1,"rgba(255,222,170,0)");g.fillStyle=G;g.fillRect(0,0,W,H)}
g.save();g.translate(0,sink*H)
;[[.55,.1,[17,42,54],[172,192,202]],[.63,.065,[21,48,58],[196,210,216]]].forEach(([y,a,c,d],i)=>{g.fillStyle=css(mix(d,c,n));g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,H*(y-a*(Math.sin(x/W*5.2+i*2.3+seed)*.5+Math.sin(x/W*11+i)*.24)));g.lineTo(W,H);g.fill()})
for(let L=0;L<3;L++){const fog=mix(key(p,[26,56,68],[74,82,98],[214,172,166],[222,232,236]),[0,0,0],0),f=[.5,.24,0][L]
const gy=H*[.745,.835,.93][L];g.fillStyle=css(mix(mix([228,236,240],[44,74,88],n),fog,f));g.beginPath();g.moveTo(0,H);g.lineTo(0,gy);for(let x=0;x<=W+30;x+=30)g.lineTo(x,gy+Math.sin(x/170+L*2)*4*S);g.lineTo(W,H);g.fill()
for(const t of trees)if(t.L==L){for(let k=0;k<4;k++){const y=t.y-t.h*(.16+k*.21),w=t.h*(.3-k*.06);g.fillStyle=css(mix(mix([62,92,84],[14,38,44],n),fog,f));g.beginPath();g.moveTo(t.x-w,y);g.lineTo(t.x,y-t.h*.31);g.lineTo(t.x+w,y);g.fill();g.fillStyle=css(mix(mix([246,250,251],[94,124,136],n),fog,f),.9);g.beginPath();g.moveTo(t.x-w*.42,y-t.h*.18);g.lineTo(t.x,y-t.h*.31);g.lineTo(t.x+w*.42,y-t.h*.18);g.quadraticCurveTo(t.x,y-t.h*.13,t.x-w*.42,y-t.h*.18);g.fill()}}
for(const b of B)if(b.L==L){const c=mix(mix(wall[b.t][1],wall[b.t][0],n),fog,f),top=b.base-b.h,sn=css(mix(mix([250,252,253],[122,150,162],n),fog,f*.7));g.fillStyle=css(c);g.fillRect(b.x,top,b.w,b.h+8)
g.fillStyle=`rgba(0,0,0,${.1+.06*n})`;g.fillRect(b.x+b.w*.94,top,b.w*.06,b.h+6)
if(b.ch){const cx=b.x+b.w*b.ch,ch=b.roof?b.roof*.95:15*S;g.fillStyle=css(mix(c,[40,30,34],.45));g.fillRect(cx,top-ch-6*S,10*S,ch+6*S);g.fillStyle=sn;g.fillRect(cx-1,top-ch-9*S,12*S,4*S)}
if(b.roof){g.fillStyle=sn;g.beginPath();if(b.block){g.moveTo(b.x-5*S,top+2);g.lineTo(b.x+b.w*.07,top-b.roof);g.lineTo(b.x+b.w*.93,top-b.roof);g.lineTo(b.x+b.w+5*S,top+2)}else{g.moveTo(b.x-7*S,top+2);g.lineTo(b.x+b.w/2,top-b.roof);g.lineTo(b.x+b.w+7*S,top+2)}g.fill();if(!b.block){g.fillStyle=css(c);g.beginPath();g.moveTo(b.x+5*S,top+2);g.lineTo(b.x+b.w/2,top-b.roof+9*S);g.lineTo(b.x+b.w-5*S,top+2);g.fill()}}else{g.fillStyle=sn;g.fillRect(b.x-3*S,top-5*S,b.w+6*S,8*S)}
for(const q of b.win){const lit=ss(q.on*.86,q.on*.86+.05,.07+light*.62)*(1-off*.85),fk=.93+.07*Math.sin(T*.7+q.p);g.fillStyle=css(mix(mix([92,118,130],[19,36,46],n),fog,f));g.fillRect(q.x,q.y,q.w,q.h)
if(lit>.01){const wc=q.hue<.7?[255,206,128]:q.hue<.9?[255,178,120]:[255,232,190];if(n>.15){const R_=q.w*2.5;G=g.createRadialGradient(q.x+q.w/2,q.y+q.h/2,2,q.x+q.w/2,q.y+q.h/2,R_);G.addColorStop(0,css(wc,.36*lit*n*fk));G.addColorStop(1,css(wc,0));g.fillStyle=G;g.fillRect(q.x-R_,q.y-R_,R_*2+q.w,R_*2+q.h)}
g.fillStyle=css(mix(wc,fog,f*.35),lit*fk);g.fillRect(q.x,q.y,q.w,q.h)
if(q.who&&lit>.5){const X=q.x+q.w*.48,Y=q.y+q.h,u=q.w/15;g.fillStyle="rgba(70,34,38,.88)";g.beginPath();g.arc(X,Y-12*u,3.1*u,0,7);g.fill();g.beginPath();g.moveTo(X-5*u,Y);g.quadraticCurveTo(X-5*u,Y-9*u,X,Y-9*u);g.quadraticCurveTo(X+6*u,Y-8*u,X+5*u,Y);g.fill();g.beginPath();g.ellipse(X+3.6*u,Y-6.6*u,2.3*u,1.9*u,-.5,0,7);g.fill()}}
g.strokeStyle=css(mix(mix([250,250,248],[58,80,90],n),fog,f),.85);g.lineWidth=1.3*S;g.strokeRect(q.x,q.y,q.w,q.h);g.beginPath();g.moveTo(q.x+q.w/2,q.y);g.lineTo(q.x+q.w/2,q.y+q.h);g.stroke()}}}
g.restore();const wk=ss(.66,1,p),by=H*.985,sz=Math.max(.95,S*1.3);if(wk>0&&seed==7){const c=W*.5,gap=W*.56*(1-wk);pram(c-122*sz-gap,by,sz,[214,104,92],1,wk*26);pram(c+122*sz+gap,by,sz,[221,170,74],-1,wk*26+1)}
g.fillStyle="#fff";for(const s of fl){const y=((s[1]+T*.016*s[2])%1)*H,x=((s[0]+Math.sin(T*.3+s[3])*.012+1)%1)*W;g.globalAlpha=.72;g.beginPath();g.arc(x,y,s[2],0,7);g.fill()}g.globalAlpha=1}
build();return{build,draw,cv,set sink(v){sink=v},set hide(v){hide=v},wins:()=>B.filter(b=>b.L>0).flatMap(b=>b.win.map(w=>[w.x+w.w/2,w.y+w.h/2,w.on,w.w])).filter(w=>w[0]>4&&w[0]<W-4)}}
window.Town=Town;window.smooth=ss})();
